import mongoose from 'mongoose';

/**
 * PrayerRequest — congregation prayer needs and the pastoral-care follow-up.
 */
const prayerRequestSchema = new mongoose.Schema(
  {
    requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    requesterName: { type: String }, // for anonymous requests
    title: { type: String, required: true, trim: true },
    details: { type: String },
    category: {
      type: String,
      enum: ['health', 'family', 'financial', 'spiritual', 'thanksgiving', 'other'],
      default: 'other',
    },
    isAnonymous: { type: Boolean, default: false },
    isPrivate: { type: Boolean, default: false }, // visible only to pastoral staff
    status: {
      type: String,
      enum: ['open', 'praying', 'answered', 'closed'],
      default: 'open',
    },
    prayerCount: { type: Number, default: 0 }, // "I prayed" counter
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    followUpNotes: { type: String },
  },
  { timestamps: true }
);

const PrayerRequest = mongoose.model('PrayerRequest', prayerRequestSchema);
export default PrayerRequest;
