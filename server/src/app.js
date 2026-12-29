import 'dotenv/config'
import connectDB from './config/database.js'

// Route imports
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import courseRoutes from './routes/course.routes.js'
import outcomeRoutes from './routes/outcome.routes.js'
import chatRoutes from './routes/chat.routes.js'
import recommendationRoutes from './routes/recommendation.routes.js'
import pathwayRoutes from './routes/pathway.routes.js'
import counsellorRoutes from './routes/counsellor.routes.js'
import feedbackRoutes from './routes/feedback.routes.js'
import analyticsRoutes from './routes/analytics.routes.js'

import helmet from 'helmet'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'

// Global error handling middleware
import errorMiddleware from './middleware/error.middleware.js'

const app = express()

// Security headers
app.use(helmet())

// CORS configuration - allow only explicitly trusted origins with credentials
const allowedOrigins = process.env.CLIENT_URL
  ? [process.env.CLIENT_URL]
  : ['http://localhost:5173']

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' }
})
app.use(limiter)

// Body parsing
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true, limit: '10kb' }))
app.use(cookieParser())

// Initialize database connection
connectDB()

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, message: 'API is healthy', timestamp: new Date().toISOString() })
})

// API routes prefix
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/user', userRoutes)
app.use('/api/v1/courses', courseRoutes)
app.use('/api/v1/outcomes', outcomeRoutes)
app.use('/api/v1/chat', chatRoutes)
app.use('/api/v1/recommendations', recommendationRoutes)
app.use('/api/v1/pathway', pathwayRoutes)
app.use('/api/v1/counsellor', counsellorRoutes)
app.use('/api/v1/feedback', feedbackRoutes)
app.use('/api/v1/analytics', analyticsRoutes)

// 404 handler for API routes
app.use('/api/v1/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' })
})

// Global error handling middleware
app.use(errorMiddleware)

// Server listen
const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
  console.log(`🚀 SkillSaathi AI Backend running on port ${PORT}`)
  console.log(`📍 Health check: http://localhost:${PORT}/api/v1/health`)
})

// Unhandled promise rejection handler
process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled Promise Rejection:', reason)
  process.exit(1)
})

// Exit handling
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM received. Shutting down gracefully...')
  server.close(() => {
    console.log('💥 Process terminated')
  })
})

process.on('SIGINT', () => {
  console.log('🛑 SIGINT received. Shutting down gracefully...')
  process.exit(1)
})
