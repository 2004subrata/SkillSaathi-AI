import mongoose from 'mongoose'

const courseOfferingSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true,
    },
    providerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TrainingProvider',
      required: true,
      index: true,
    },
    location: {
      state: String,
      district: { type: String, index: true },
      city: String,
    },
    batchDetails: {
      batchName: String,
      startDate: Date,
      endDate: Date,
    },
    fee: {
      amount: Number,
      currency: {
        type: String,
        default: 'INR',
      },
      feeType: {
        type: String,
        default: 'not_available',
      },
    },
    availabilityStatus: {
      type: String,
      enum: ['available', 'upcoming', 'closed', 'inactive'],
      default: 'available',
      required: true,
      index: true,
    },
    eligibilityOverride: {
      additionalRequirements: [String],
    },
    sourceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DataSource',
    },
  },
  {
    timestamps: true,
    collection: 'courseofferings',
  }
)

// Documented compound index (DATABASE_SCHEMA.md §16.5): common local course discovery
courseOfferingSchema.index({ courseId: 1, providerId: 1, availabilityStatus: 1 })

const CourseOffering = mongoose.model('CourseOffering', courseOfferingSchema)
export default CourseOffering
