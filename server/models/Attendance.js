import mongoose from 'mongoose';

/**
 * Attendance — records who attended a given service or event.
 * Supports both per-member records and an aggregate head-count.
 */
const attendanceSchema = new mongoose.Schema(
  {
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
    serviceName: { type: String }, // when not tied to a formal Event
    date: { type: Date, required: true, default: Date.now },
    // Individual check-ins
    presentMembers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Member' }],
    // Aggregate counts for quick service statistics
    counts: {
      adults: { type: Number, default: 0 },
      youth: { type: Number, default: 0 },
      children: { type: Number, default: 0 },
      visitors: { type: Number, default: 0 },
    },
    totalCount: { type: Number, default: 0 },
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    notes: { type: String },
  },
  { timestamps: true }
);

// Auto-compute the total before saving.
attendanceSchema.pre('save', function (next) {
  const { adults, youth, children, visitors } = this.counts || {};
  const aggregate = (adults || 0) + (youth || 0) + (children || 0) + (visitors || 0);
  this.totalCount = Math.max(aggregate, this.presentMembers.length);
  next();
});

const Attendance = mongoose.model('Attendance', attendanceSchema);
export default Attendance;
