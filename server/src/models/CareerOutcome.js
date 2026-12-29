import mongoose from 'mongoose'

const careerOutcomeSchema = new mongoose.Schema(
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
      index: true,
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
    },
    location: {
      state: String,
      district: { type: String, index: true },
    },
    reportingPeriod: {
      start: Date,
      end: Date,
    },
    placement: {
      enrolledCount: Number,
      placedCount: Number,
      placementRate: Number,
      definition: String,
    },
    earnings: {
      minimum: Number,
      maximum: Number,
      currency: {
        type: String,
        default: 'INR',
      },
      frequency: String,
      statisticType: String,
      populationDescription: String,
    },
    sampleSize: Number,
    methodology: String,
    sourceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DataSource',
      required: true,
      index: true,
    },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'estimated', 'rejected'],
      default: 'pending',
      required: true,
      index: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: Date,
  },
  {
    timestamps: true,
    collection: 'careeroutcomes',
  }
)

// Documented compound index (DATABASE_SCHEMA.md §16.6): course/provider outcome retrieval with recency
careerOutcomeSchema.index({
  courseId: 1,
  providerId: 1,
  verificationStatus: 1,
  'reportingPeriod.end': -1,
})

const CareerOutcome = mongoose.model('CareerOutcome', careerOutcomeSchema)
export default CareerOutcome
