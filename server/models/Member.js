import mongoose from 'mongoose';

/**
 * Member — a person who belongs to (or is connected with) the church.
 * This is the heart of the directory / pastoral-care module.
 */
const memberSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    dateOfBirth: { type: Date },
    maritalStatus: {
      type: String,
      enum: ['single', 'married', 'divorced', 'widowed', 'other'],
    },
    address: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    photoUrl: { type: String },
    // Membership lifecycle
    membershipStatus: {
      type: String,
      enum: ['visitor', 'regular', 'member', 'inactive', 'transferred'],
      default: 'visitor',
    },
    joinDate: { type: Date, default: Date.now },
    baptized: { type: Boolean, default: false },
    baptismDate: { type: Date },
    family: { type: mongoose.Schema.Types.ObjectId, ref: 'Family' },
    groups: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Group' }],
    occupation: { type: String },
    notes: { type: String },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

// Virtual convenience field for the full name.
memberSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});
memberSchema.set('toJSON', { virtuals: true });
memberSchema.set('toObject', { virtuals: true });

const Member = mongoose.model('Member', memberSchema);
export default Member;
