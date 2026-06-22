import mongoose from 'mongoose';

/**
 * Announcement — church-wide communication / bulletin board entries.
 */
const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    audience: {
      type: String,
      enum: ['all', 'members', 'leaders', 'staff', 'group'],
      default: 'all',
    },
    group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' }, // when audience = group
    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal',
    },
    publishDate: { type: Date, default: Date.now },
    expiryDate: { type: Date },
    isPublished: { type: Boolean, default: true },
    channels: [{ type: String, enum: ['app', 'email', 'sms'] }], // delivery channels
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Announcement = mongoose.model('Announcement', announcementSchema);
export default Announcement;
