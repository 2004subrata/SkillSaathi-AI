import mongoose from 'mongoose'

const dataSourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Source title is required'],
    },
    publisher: {
      type: String,
      required: [true, 'Publisher is required'],
    },
    sourceType: {
      type: String,
      enum: ['official_government', 'training_provider_report', 'official_qualification', 'survey', 'research_report', 'other'],
      required: true,
    },
    sourceUrl: String,
    publishedAt: Date,
    accessedAt: {
      type: Date,
      required: true,
    },
    reportingPeriod: {
      start: Date,
      end: Date,
    },
    methodology: String,
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      required: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: Date,
    notes: String,
  },
  {
    timestamps: true,
    collection: 'datasources',
  }
)

const DataSource = mongoose.model('DataSource', dataSourceSchema)
export default DataSource
