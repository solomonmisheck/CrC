import mongoose from 'mongoose';

/**
 * Volunteer schedule — assigns members to serving roles for an event/service.
 * Drives the rostering / serving-teams module (ushers, worship, media, etc.).
 */
const volunteerSchema = new mongoose.Schema(
  {
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
    role: { type: String, required: true }, // e.g. "Usher", "Worship Leader", "Camera"
    team: { type: String }, // e.g. "Media", "Hospitality"
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
    serviceDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['scheduled', 'confirmed', 'declined', 'completed', 'no_show'],
      default: 'scheduled',
    },
    notes: { type: String },
    assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Volunteer = mongoose.model('Volunteer', volunteerSchema);
export default Volunteer;
