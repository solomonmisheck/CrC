import mongoose from 'mongoose';

/**
 * Group — small groups, ministries, departments, choirs, cell groups, etc.
 */
const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['ministry', 'small_group', 'department', 'committee', 'class', 'other'],
      default: 'small_group',
    },
    description: { type: String },
    leader: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Member' }],
    meetingDay: { type: String }, // e.g. "Wednesday"
    meetingTime: { type: String }, // e.g. "18:00"
    location: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Group = mongoose.model('Group', groupSchema);
export default Group;
