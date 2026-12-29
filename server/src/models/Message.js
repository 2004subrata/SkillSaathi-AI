import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
      index: true,
    },
    sender: {
      type: String,
      enum: ['user', 'assistant', 'system'],
      required: true,
    },
    senderUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    content: {
      type: String,
      required: [true, 'Message content is required'],
    },
    language: {
      type: String,
      required: true,
    },
    concernCategory: String,
    sentimentLabel: {
      type: String,
      enum: ['positive', 'neutral', 'concerned', 'unknown'],
    },
    evidence: [
      {
        sourceId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'DataSource',
        },
        outcomeId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'CareerOutcome',
        },
        courseId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Course',
        },
      },
    ],
  },
  {
    timestamps: true,
    collection: 'messages',
  }
)

// Documented compound index (DATABASE_SCHEMA.md §16.8): read a conversation's messages in order
messageSchema.index({ conversationId: 1, createdAt: 1, _id: 1 })

const Message = mongoose.model('Message', messageSchema)
export default Message
