import mongoose from 'mongoose'

const feedbackSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    role: {
      type: String,
      enum: ['student', 'parent', 'counsellor', 'admin'],
      required: true,
    },
    confidenceBefore: {
      type: Number,
      min: 1,
      max: 5,
    },
    confidenceAfter: {
      type: Number,
      min: 1,
      max: 5,
    },
    concernCategories: [String],
    usefulnessRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    comments: String,
  },
  {
    timestamps: true,
    collection: 'feedback',
  }
)

// Documented compound indexes (DATABASE_SCHEMA.md §16.10): per-conversation feedback and recent role-level reviews
feedbackSchema.index({ conversationId: 1, userId: 1 })
feedbackSchema.index({ createdAt: -1, role: 1 })

const Feedback = mongoose.model('Feedback', feedbackSchema)
export default Feedback
