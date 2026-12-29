import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AuthContextProvider } from './context/AuthContext'
import { LanguageContextProvider } from './context/LanguageContext'
import { ChatContextProvider } from './context/ChatContext'
import { useAuth } from './hooks/useAuth'
import { useLanguage } from './hooks/useLanguage'

// Public routes (no authentication required)
const PublicRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
      </Routes>
    </Router>
  )
}

// Protected routes (require authentication)
const ProtectedRoutes = ({children}) => {
  const { user, status, role } = useAuth()

  if (!user) {
    return <LoginPage />
  }

  // Role-specific routing
  const roleRoutes = {
    student: '/student/dashboard',
    parent: '/parent/dashboard',
    counsellor: '/counsellor/dashboard',
    admin: '/admin/dashboard',
  }

  const defaultRoute = roleRoutes[role] || '/student/dashboard'

  return (
    <Router>
      <Routes>
        <Route path="/student/dashboard" element={children} />
        <Route path="/parent/dashboard" element={children} />
        <Route path="/counsellor/dashboard" element={children} />
        <Route path="/admin/dashboard" element={children} />
        <Route path="/career-explorer" element={<CareerExplorerPage />} />
        <Route path="/counselling" element={<CounsellingPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/family/:conversationId" element={<FamilyConversationPage />} />
      </Routes>
    </Router>
  )
}

// Role-specific routing
const RoleRoutes = ({children, role}) => {
  const rolePathMap = {
    student: '/student',
    parent: '/parent',
    counsellor: '/counsellor',
    admin: '/admin',
  }

  const path = rolePathMap[role] || '/student'

  return (
    <Router>
      <Routes>
        <Route path={path} element={children} />
      </Routes>
    </Router>
  )
}

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-navy mb-4">
          SkillSaathi AI
        </h1>
        <p className="text-lg text-text-gray mb-8">
          Your Skills. Your Future. Your Family's Confidence.
        </p>
        <div className="space-y-3">
          <Link to="/login" className="inline-block px-6 py-3 bg-primary-blue text-white rounded btn hover:bg-primary-blue/90 transition-colors">
            Log In
          </Link>
          <Link to="/register" className="inline-block px-6 py-3 bg-white text-primary-navy rounded btn border-2 border-primary-blue hover:bg-primary-blue/10 transition-colors">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6 bg-white rounded card p-8 shadow soft">
        <h2 className="text-2xl font-bold text-primary-navy">Log In</h2>
        {/* Login form will be added in Phase 3-5 */}
        <p className="text-sm text-text-gray">
          Please log in to continue with SkillSaathi AI.
        </p>
      </div>
    </div>
  )
}

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6 bg-white rounded card p-8 shadow soft">
        <h2 className="text-2xl font-bold text-primary-navy">Sign Up</h2>
        {/* Registration form will be added in Phase 3-5 */}
        <p className="text-sm text-text-gray">
          Create an account to access SkillSaathi AI features.
        </p>
      </div>
    </div>
  )
}

// Root App component
const App = () => {
  return (
    <AuthContextProvider>
      <LanguageContextProvider>
        <ChatContextProvider>
          <PublicRoutes />
        </ChatContextProvider>
      </LanguageContextProvider>
    </AuthContextProvider>
  )
}

export default App
