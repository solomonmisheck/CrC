import asyncHandler from 'express-async-handler';
import Member from '../models/Member.js';
import Donation from '../models/Donation.js';
import Attendance from '../models/Attendance.js';
import Event from '../models/Event.js';
import PrayerRequest from '../models/PrayerRequest.js';
import Group from '../models/Group.js';

// @desc    Aggregate headline statistics for the dashboard
// @route   GET /api/dashboard/stats
// @access  Private
export const getDashboardStats = asyncHandler(async (req, res) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalMembers,
    newThisMonth,
    activeGroups,
    upcomingEvents,
    openPrayers,
    givingThisMonthAgg,
    givingByFund,
    recentAttendance,
  ] = await Promise.all([
    Member.countDocuments(),
    Member.countDocuments({ joinDate: { $gte: startOfMonth } }),
    Group.countDocuments({ isActive: true }),
    Event.countDocuments({ startDate: { $gte: now } }),
    PrayerRequest.countDocuments({ status: { $in: ['open', 'praying'] } }),
    Donation.aggregate([
      { $match: { date: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]),
    Donation.aggregate([
      { $match: { date: { $gte: startOfMonth } } },
      { $group: { _id: '$fund', total: { $sum: '$amount' } } },
      { $sort: { total: -1 } },
    ]),
    Attendance.find().sort('-date').limit(8).select('date totalCount serviceName'),
  ]);

  res.json({
    totalMembers,
    newThisMonth,
    activeGroups,
    upcomingEvents,
    openPrayers,
    givingThisMonth: givingThisMonthAgg[0]?.total || 0,
    givingByFund,
    attendanceTrend: recentAttendance.reverse(),
  });
});
