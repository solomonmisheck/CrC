import mongoose from 'mongoose';

/**
 * ChildCheckin — secure children's-ministry check-in / check-out records.
 * A unique security code links the child to the authorised guardian.
 */
const childCheckinSchema = new mongoose.Schema(
  {
    child: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
    guardian: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    guardianName: { type: String },
    classroom: { type: String }, // e.g. "Nursery", "Grade 1-2"
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
    securityCode: { type: String, required: true }, // matched at pick-up
    checkInTime: { type: Date, default: Date.now },
    checkOutTime: { type: Date },
    checkedInBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    checkedOutBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    allergies: { type: String },
    notes: { type: String },
    status: {
      type: String,
      enum: ['checked_in', 'checked_out'],
      default: 'checked_in',
    },
  },
  { timestamps: true }
);

const ChildCheckin = mongoose.model('ChildCheckin', childCheckinSchema);
export default ChildCheckin;
