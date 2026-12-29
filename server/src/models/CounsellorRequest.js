import mongoose from 'mongoose'

const counsellorRequestSchema = new mongoose.Schema(
  {
    requesterUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
    },
    concernCategory: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    preferredContactMethod: {
      type: String,
      enum: ['phone', 'email'],
      required: true,
    },
    contactDetails: {
      phone: String,
      email: String,
    },
    consentToContact: {
      type: Boolean,
      required: true,
    },
    assignedCounsellorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    status: {
      type: String,
      enum: ['pending', 'assigned', 'in_progress', 'resolved', 'cancelled'],
      default: 'pending',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: 'counsellorrequests',
  }
)

// Documented compound indexes (DATABASE_SCHEMA.md §16.9): work queue and counsellor assignment views
counsellorRequestSchema.index({ status: 1, createdAt: -1 })
counsellorRequestSchema.index({ assignedCounsellorId: 1, status: 1, createdAt: -1 })

const CounsellorRequest = mongoose.model('CounsellorRequest', counsellorRequestSchema)
export default CounsellorRequest
