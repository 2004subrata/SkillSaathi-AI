import express from 'express'
import User from '../models/User.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { csrfProtection, generateCSRFToken } from '../middleware/csrf.middleware.js'

const router = express.Router()

// Auth middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
  try {
    let token

    // Check for token in Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1]
    }

    // Check for token in cookies
    if (!token && req.cookies && req.cookies.token) {
      token = req.cookies.token
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided, authorization denied'
      })
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'skillsaathi-secret-key'
    )

    // Attach user info to request
    req.user = decoded
    next()
  } catch (error) {
    console.error('Auth middleware error:', error)
    res.status(401).json({
      success: false,
      message: 'Token is not valid, authorization denied'
    })
  }
}

// Register a new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, role, preferredLanguage } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required'
      })
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { phone }]
    }).lean()

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email or phone already exists'
      })
    }

    // Hash password
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    // Create new user
    const user = await User.create({
      name,
      email,
      phone: phone || '',
      passwordHash,
      role: role || 'student',
      preferredLanguage: preferredLanguage || 'en'
    })

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'skillsaathi-secret-key',
      { expiresIn: '7d' }
    )

    // Remove password hash from response
    const userResponse = user.toObject()
    delete userResponse.passwordHash

    // Set JWT as HttpOnly cookie
    // SameSite=None + Secure required for cross-domain (Vercel + Render)
    // SameSite=strict for localhost development
    const isProduction = process.env.NODE_ENV === 'production';
    const cookieSameSite = isProduction ? 'none' : 'strict';
    const cookieSecure = isProduction ? true : false;

    res.status(201).cookie('token', token, {
      httpOnly: true,
      sameSite: cookieSameSite,
      secure: cookieSecure,
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    }).json({
      success: true,
      message: 'User registered successfully',
      user: userResponse
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error during registration'
    })
  }
})

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      })
    }

    // Find user by email
    const user = await User.findOne({ email }).lean()

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash)

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'skillsaathi-secret-key',
      { expiresIn: '7d' }
    )

    // Remove password hash from response
    const userResponse = { ...user }
    delete userResponse.passwordHash

    // Set JWT as HttpOnly cookie
    // SameSite=None + Secure required for cross-domain (Vercel + Render)
    // SameSite=strict for localhost development
    const isProduction = process.env.NODE_ENV === 'production';
    const cookieSameSite = isProduction ? 'none' : 'strict';
    const cookieSecure = isProduction ? true : false;

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: cookieSameSite,
      secure: cookieSecure,
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    }).json({
      success: true,
      message: 'Login successful',
      user: userResponse
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error during login'
    })
  }
})

// Get current user (protected route)
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId

    const user = await User.findById(userId).select('-passwordHash').lean()

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.json({
      success: true,
      user
    })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// Logout user - clear the authentication cookie
router.post('/logout', (req, res) => {
  // Same cookie policy as login/register for consistency
  const isProduction = process.env.NODE_ENV === 'production';
  res.clearCookie('token', {
    httpOnly: true,
    sameSite: isProduction ? 'none' : 'strict',
    secure: isProduction
  });
  res.json({
    success: true,
    message: 'Logged out successfully'
  })
})

// Get CSRF token for state-changing requests
router.get('/csrf-token', generateCSRFToken)

export default router
