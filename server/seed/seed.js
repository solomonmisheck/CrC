/**
 * Seed script — populates the database with an admin user and sample data.
 * Run with:  npm run seed        (from the server/ directory)
 *
 * WARNING: this clears the collections it seeds. Do not run against production.
 */
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Member from '../models/Member.js';
import Group from '../models/Group.js';
import Event from '../models/Event.js';
import Donation from '../models/Donation.js';
import Attendance from '../models/Attendance.js';
import Sermon from '../models/Sermon.js';
import PrayerRequest from '../models/PrayerRequest.js';
import Announcement from '../models/Announcement.js';

dotenv.config();

const run = async () => {
  await connectDB();
  console.log('🌱 Seeding database...');

  // Clear existing data in the seeded collections.
  await Promise.all([
    User.deleteMany(),
    Member.deleteMany(),
    Group.deleteMany(),
    Event.deleteMany(),
    Donation.deleteMany(),
    Attendance.deleteMany(),
    Sermon.deleteMany(),
    PrayerRequest.deleteMany(),
    Announcement.deleteMany(),
  ]);

  // Admin login account
  const admin = await User.create({
    name: 'Church Admin',
    email: 'admin@church.org',
    password: 'admin123',
    role: 'admin',
  });

  // Sample members
  const members = await Member.create([
    { firstName: 'John', lastName: 'Doe', email: 'john@example.com', gender: 'male', membershipStatus: 'member', baptized: true },
    { firstName: 'Mary', lastName: 'Smith', email: 'mary@example.com', gender: 'female', membershipStatus: 'member' },
    { firstName: 'Peter', lastName: 'Okello', email: 'peter@example.com', gender: 'male', membershipStatus: 'regular' },
    { firstName: 'Grace', lastName: 'Achieng', email: 'grace@example.com', gender: 'female', membershipStatus: 'visitor' },
  ]);

  // Sample group / ministry
  const choir = await Group.create({
    name: 'Worship Team',
    type: 'ministry',
    description: 'Leads the congregation in worship every Sunday.',
    leader: members[1]._id,
    members: [members[0]._id, members[1]._id],
    meetingDay: 'Thursday',
    meetingTime: '18:00',
  });

  // Sample event
  await Event.create({
    title: 'Sunday Worship Service',
    category: 'service',
    description: 'Weekly main service.',
    startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    location: 'Main Sanctuary',
    organizer: members[0]._id,
    group: choir._id,
    isRecurring: true,
    recurrenceRule: 'WEEKLY',
  });

  // Sample donations
  await Donation.create([
    { donor: members[0]._id, amount: 200, fund: 'tithe', method: 'cash', recordedBy: admin._id },
    { donor: members[1]._id, amount: 50, fund: 'offering', method: 'mobile_money', recordedBy: admin._id },
    { donorName: 'Anonymous', amount: 500, fund: 'building', method: 'bank_transfer', recordedBy: admin._id },
  ]);

  // Sample attendance
  await Attendance.create({
    serviceName: 'Sunday Worship Service',
    date: new Date(),
    presentMembers: [members[0]._id, members[1]._id],
    counts: { adults: 120, youth: 40, children: 30, visitors: 12 },
    recordedBy: admin._id,
  });

  // Sample sermon
  await Sermon.create({
    title: 'Walking in Faith',
    speaker: 'Pastor James',
    series: 'Foundations',
    scripture: 'Hebrews 11:1-6',
    description: 'An encouraging message on living by faith.',
    date: new Date(),
  });

  // Sample prayer request
  await PrayerRequest.create({
    requestedBy: members[2]._id,
    title: 'Healing for my mother',
    details: 'Please pray for my mother who is unwell.',
    category: 'health',
  });

  // Sample announcement
  await Announcement.create({
    title: 'Welcome to our new Church Management System!',
    body: 'We are excited to launch our new digital platform.',
    audience: 'all',
    priority: 'high',
    channels: ['app', 'email'],
    author: admin._id,
  });

  console.log('✅ Seed complete.');
  console.log('   Admin login -> email: admin@church.org  password: admin123');
  process.exit(0);
};

run().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
