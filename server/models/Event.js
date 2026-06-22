import mongoose from 'mongoose';

/**
 * Event — services, conferences, meetings, outreach and any calendar entry.
 */
const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String },
    category: {
      type: String,
      enum: ['service', 'meeting', 'conference', 'outreach', 'youth', 'social', 'other'],
      default: 'service',
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    location: { type: String },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' },
    isRecurring: { type: Boolean, default: false },
    recurrenceRule: { type: String }, // e.g. "WEEKLY", "MONTHLY"
    registeredMembers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Member' }],
    capacity: { type: Number },
    bannerUrl: { type: String },
  },
  { timestamps: true }
);

const Event = mongoose.model('Event', eventSchema);
export default Event;
