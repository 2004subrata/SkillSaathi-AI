import mongoose from 'mongoose'

const courseSchema = new mongoose.Schema(
  {
    qualificationCode: String,
    name: {
      type: String,
      required: [true, 'Course name is required'],
      index: 'text',
    },
    sector: {
      type: String,
      required: [true, 'Sector is required'],
      index: true,
    },
    trade: {
      type: String,
      required: [true, 'Trade is required'],
      index: true,
    },
    nsqfLevel: {
      type: Number,
      index: true,
    },
    duration: {
      value: Number,
      unit: String,
    },
    eligibility: {
      minimumQualification: String,
      minimumAge: Number,
      requirements: [String],
    },
    skills: [String],
    jobRoles: [String],
    progressionPaths: [
      {
        title: String,
        description: String,
        qualificationCode: String,
      },
    ],
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    languages: [String],
    status: {
      type: String,
      default: 'active',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: 'courses',
  }
)

const Course = mongoose.model('Course', courseSchema)
export default Course
