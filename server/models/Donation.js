import mongoose from 'mongoose';

/**
 * Donation — financial giving: tithes, offerings, pledges, special funds.
 * The finance module reports on this collection.
 */
const donationSchema = new mongoose.Schema(
  {
    donor: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    donorName: { type: String }, // for anonymous / non-member gifts
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },
    fund: {
      type: String,
      enum: ['tithe', 'offering', 'building', 'missions', 'charity', 'pledge', 'other'],
      default: 'offering',
    },
    method: {
      type: String,
      enum: ['cash', 'card', 'bank_transfer', 'mobile_money', 'cheque', 'online'],
      default: 'cash',
    },
    date: { type: Date, required: true, default: Date.now },
    reference: { type: String }, // transaction / receipt reference
    isRecurring: { type: Boolean, default: false },
    note: { type: String },
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Donation = mongoose.model('Donation', donationSchema);
export default Donation;
