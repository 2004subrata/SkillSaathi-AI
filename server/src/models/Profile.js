import mongoose from 'mongoose'

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      unique: true,
      required: true,
      index: true,
    },
    education: {
      qualification: String,
      stream: String,
      completionYear: Number,
    },
    location: {
      state: { type: String, index: true },
      district: { type: String, index: true },
      city: String,
      pincode: String,
    },
    interests: [String],
    careerGoals: [String],
    incomeBracket: {
      type: String,
      enum: ['below_1_lakh', '1_to_3_lakh', '3_to_5_lakh', '5_to_8_lakh', 'above_8_lakh', 'prefer_not_to_say'],
    },
    workPreference: [String],
    preferredLanguage: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'profiles',
  }
)

const Profile = mongoose.model('Profile', profileSchema)
export default Profile
