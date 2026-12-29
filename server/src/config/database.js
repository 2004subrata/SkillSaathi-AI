import mongoose from 'mongoose'

const connectDB = async () => {
  // Allow skipping DB connection in test/dev environment if SKIP_MONGO_CONNECT is set
  if (process.env.SKIP_MONGO_CONNECT === 'true') {
    console.log('⚠️ SKIP_MONGO_CONNECT is set to true. Skipping MongoDB Atlas connection.')
    return null
  }

  const mongoURI = process.env.MONGODB_URI

  if (!mongoURI) {
    console.warn('⚠️ MONGODB_URI environment variable is not defined. Skipping connection.')
    return null
  }

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    })

    console.log(`✅ MongoDB Connected: ${conn.connection.host} / Database: ${conn.connection.name}`)
    return conn
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`)
    console.warn('⚠️ Continuing server execution with database disconnected.')
    return null
  }
}

export default connectDB
