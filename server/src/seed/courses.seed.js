import dotenv from 'dotenv'
import mongoose from 'mongoose'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Course from '../models/Course.js'

// Load environment variables from the server root .env (independent of CWD)
const serverRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
dotenv.config({ path: path.join(serverRoot, '.env') })

const seedCourses = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/skillsaathi_ai'
  console.log(`🚀 Connecting to: ${uri}`)

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 })
    console.log('✅ Connected to database for seeding')

    const existingCount = await Course.countDocuments({})
    if (existingCount > 0) {
      console.log(`✅ ${existingCount} courses already exist. Skipping seed.`)
      process.exit(0)
    }

    const courses = [
      {
        name: 'Electrician',
        sector: 'Electrical',
        trade: 'Electrician',
        nsqfLevel: 4,
        duration: { value: 2, unit: 'years' },
        eligibility: {
          minimumQualification: '10th',
          minimumAge: 14,
          requirements: ['Must meet the official admission criteria']
        },
        skills: ['Electrical Installation', 'Electrical Maintenance', 'Electrical Safety'],
        jobRoles: ['Electrician', 'Maintenance Technician', 'Electrical Assistant'],
        progressionPaths: [{
          title: 'Advanced Electrical Training',
          description: 'Further specialised technical education',
          qualificationCode: null
        }],
        description: 'Training in electrical installation, maintenance and safety.',
        languages: ['en', 'bn', 'hi'],
        status: 'active'
      },
      {
        name: 'Computer Hardware Technician',
        sector: 'Information Technology',
        trade: 'Computer Hardware Technician',
        nsqfLevel: 4,
        duration: { value: 1, unit: 'years' },
        eligibility: {
          minimumQualification: '10th',
          minimumAge: 14,
          requirements: ['Basic computer literacy']
        },
        skills: ['Computer Assembly', 'Hardware Troubleshooting', 'Peripheral Installation'],
        jobRoles: ['Hardware Technician', 'Computer Operator', 'IT Support Associate'],
        progressionPaths: [{
          title: 'Advanced Networking',
          description: 'Further skill development in networking and system administration',
          qualificationCode: null
        }],
        description: 'Training in computer hardware maintenance, troubleshooting, and assembly.',
        languages: ['en', 'bn', 'hi'],
        status: 'active'
      },
      {
        name: 'Electronics Technician',
        sector: 'Electronics',
        trade: 'Electronics Technician',
        nsqfLevel: 4,
        duration: { value: 2, unit: 'years' },
        eligibility: {
          minimumQualification: '10th',
          minimumAge: 14,
          requirements: ['Basic electronics knowledge recommended']
        },
        skills: ['Circuit Design', 'Equipment Repair', 'Testing and Measurement'],
        jobRoles: ['Electronics Technician', 'Field Service Technician', 'Maintenance Engineer'],
        progressionPaths: [{
          title: 'Advanced Electronics',
          description: 'Further specialised technical education',
          qualificationCode: null
        }],
        description: 'Training in electronics repair, circuit design, and equipment maintenance.',
        languages: ['en', 'bn', 'hi'],
        status: 'active'
      },
      {
        name: 'Fitter',
        sector: 'Mechanical',
        trade: 'Fitter',
        nsqfLevel: 4,
        duration: { value: 2, unit: 'years' },
        eligibility: {
          minimumQualification: '10th',
          minimumAge: 14,
          requirements: ['Must meet the official admission criteria']
        },
        skills: ['Mechanical Assembly', 'Precision Fitting', 'Maintenance and Repair'],
        jobRoles: ['Fitter', 'Maintenance Technician', 'Mechanical Assistant'],
        progressionPaths: [{
          title: 'Advanced Mechanical Training',
          description: 'Further specialised technical education',
          qualificationCode: null
        }],
        description: 'Training in mechanical assembly, fitting and maintenance.',
        languages: ['en', 'bn', 'hi'],
        status: 'active'
      }
    ]

    await Course.insertMany(courses)
    console.log('✅ Sample courses seeded successfully')
    await mongoose.disconnect()
    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding courses:', error.message)
    process.exit(1)
  }
}

seedCourses()
