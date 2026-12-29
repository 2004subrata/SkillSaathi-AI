import mongoose from 'mongoose'

const conversationSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    participants: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        role: {
          type: String,
          enum: ['student', 'parent', 'counsellor', 'admin'],
          required: true,
        },
      },
    ],
    learnerProfileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Profile',
    },
    mode: {
      type: String,
      enum: ['student', 'parent', 'family'],
      required: true,
    },
    language: {
      type: String,
      required: true,
    },
    concernCategories: [String],
    status: {
      type: String,
      enum: ['active', 'completed', 'archived'],
      default: 'active',
      required: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    lastMessageAt: Date,
  },
  {
    timestamps: true,
    collection: 'conversations',
  }
)

// Documented compound index (DATABASE_SCHEMA.md §16.7): list a user's conversations, newest first
conversationSchema.index({ 'participants.userId': 1, updatedAt: -1 })

const Conversation = mongoose.model('Conversation', conversationSchema)
export default Conversation
