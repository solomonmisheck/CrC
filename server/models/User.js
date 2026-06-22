import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * User — a system login account. Distinct from Member (a congregation record).
 * Roles drive the role-based access control across the API.
 */
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 6, select: false },
    role: {
      type: String,
      enum: ['admin', 'pastor', 'staff', 'finance', 'leader', 'member'],
      default: 'member',
    },
    phone: { type: String, trim: true },
    // Optional link to a congregation member profile
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Hash the password before saving whenever it is modified.
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method to compare a plaintext password with the stored hash.
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
