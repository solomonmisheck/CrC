import mongoose from 'mongoose';

/**
 * Family / Household — groups members for pastoral care and giving statements.
 */
const familySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true }, // e.g. "The Okello Family"
    headOfHousehold: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Member' }],
    address: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    homePhone: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

const Family = mongoose.model('Family', familySchema);
export default Family;
