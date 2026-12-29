import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthContextProvider } from './context/AuthContext';
import { LanguageContextProvider } from './context/LanguageContext';
import { ChatContextProvider } from './context/ChatContext';
import PublicLayout from './components/layout/PublicLayout';

// Public pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import About from './pages/About';
import NotFound from './pages/NotFound';
import CareerExplorer from './pages/career/CareerExplorer';
import CareerPathway from './pages/career/CareerPathway';

// Dashboard / feature pages (each carries its own role-aware shell)
import StudentDashboard from './pages/student/StudentDashboard';
import Recommendations from './pages/student/Recommendations';
import Profile from './pages/student/Profile';
import ParentDashboard from './pages/parent/ParentDashboard';
import CounsellorSupport from './pages/parent/CounsellorSupport';
import CounsellingPage from './pages/counselling/CounsellingPage';
import Feedback from './pages/feedback/Feedback';
import CounsellorDashboard from './pages/counsellor/CounsellorDashboard';
import CounsellorRequests from './pages/counsellor/CounsellorRequests';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminSection from './pages/admin/AdminSection';

/**
 * Phase 3 routing (PHASES.md §5.D).
 * - PublicLayout wraps the marketing/auth pages (navbar + footer).
 * - Dashboard routes render freely in this demo build: authentication is a
 *   later phase, so role workspaces are reachable for preview. Each page
 *   carries its own DashboardLayout (role sidebar + navbar) and clearly
 *   labels any demo data.
 * - Unknown paths fall through to the not-found page.
 */
const App = () => (
  <AuthContextProvider>
    <LanguageContextProvider>
      <ChatContextProvider>
        <BrowserRouter>
          <Routes>
            {/* Public site shell */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/career-explorer" element={<CareerExplorer />} />
              <Route path="/career-pathway" element={<CareerPathway />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Role dashboards (preview — auth arrives in a later phase) */}
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/recommendations" element={<Recommendations />} />
            <Route path="/student/profile" element={<Profile />} />
            <Route path="/parent/dashboard" element={<ParentDashboard />} />
            <Route
              path="/parent/counsellor-support"
              element={<CounsellorSupport />}
            />
            <Route path="/counselling" element={<CounsellingPage />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/counsellor/dashboard" element={<CounsellorDashboard />} />
            <Route path="/counsellor/requests" element={<CounsellorRequests />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route
              path="/admin/users"
              element={
                <AdminSection
                  section="User management"
                  subtitle="Manage students, parents, counsellors, and admins."
                />
              }
            />
            <Route
              path="/admin/courses"
              element={
                <AdminSection
                  section="Course catalogue"
                  subtitle="Curate and verify the courses shown in the explorer."
                />
              }
            />
            <Route
              path="/admin/providers"
              element={
                <AdminSection
                  section="Training providers"
                  subtitle="Onboard and verify partner institutes."
                />
              }
            />
            <Route
              path="/admin/outcomes"
              element={
                <AdminSection
                  section="Career outcomes"
                  subtitle="Track learner-reported salaries and placements."
                />
              }
            />
            <Route
              path="/admin/requests"
              element={
                <AdminSection
                  section="Counselling requests"
                  subtitle="Assign open requests to verified counsellors."
                />
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <AdminSection
                  section="Analytics"
                  subtitle="Platform-wide engagement and concern trends."
                />
              }
            />
          </Routes>
        </BrowserRouter>
      </ChatContextProvider>
    </LanguageContextProvider>
  </AuthContextProvider>
);

export default App;
