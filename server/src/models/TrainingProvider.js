import mongoose from 'mongoose'

const trainingProviderSchema = new mongoose.Schema(
  {
    providerCode: {
      type: String,
      index: { unique: true, sparse: true },
    },
    name: {
      type: String,
      required: [true, 'Provider name is required'],
      index: 'text',
    },
    providerType: {
      type: String,
      enum: ['government', 'private', 'industrial', 'other'],
      required: true,
    },
    address: {
      state: { type: String, index: true },
      district: { type: String, index: true },
      city: String,
      pincode: String,
      fullAddress: String,
    },
    contact: {
      email: String,
      phone: String,
    },
    website: String,
    recognitionDetails: {
      authority: String,
      referenceNumber: String,
      verificationStatus: {
        type: String,
        default: 'pending',
      },
    },
    status: {
      type: String,
      default: 'active',
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'trainingproviders',
  }
)

const TrainingProvider = mongoose.model('TrainingProvider', trainingProviderSchema)
export default TrainingProvider
