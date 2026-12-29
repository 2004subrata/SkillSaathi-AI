import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true,
      index: { unique: true, sparse: true },
    },
    phone: {
      type: String,
      trim: true,
      sparse: true,
      index: { unique: true, sparse: true },
    },
    passwordHash: {
      type: String,
      select: false,
    },
    role: {
      type: String,
      enum: ['student', 'parent', 'counsellor', 'admin'],
      default: 'student',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'suspended'],
      default: 'active',
      required: true,
      index: true,
    },
    preferredLanguage: {
      type: String,
      enum: ['en', 'bn', 'hi', 'or', 'ta', 'te', 'mr', 'gu'],
      default: 'en',
      required: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: 'users',
  }
)

const User = mongoose.model('User', userSchema)
export default User
