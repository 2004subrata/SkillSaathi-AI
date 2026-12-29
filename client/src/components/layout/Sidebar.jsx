import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageCircle,
  Search,
  Sparkles,
  Route,
  User,
  Users,
  BookOpen,
  Building2,
  Target,
  MessageSquare,
  BarChart3,
  HandHeart,
  LifeBuoy,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';

/**
 * Role-specific navigation definitions (DESIGN.md section "Role Sidebars").
 */
const ROLE_NAV = {
  student: [
    { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
    { label: 'AI Counselling', to: '/counselling', icon: MessageCircle },
    { label: 'Explore Courses', to: '/career-explorer', icon: Search },
    { label: 'Recommendations', to: '/student/recommendations', icon: Sparkles },
    { label: 'Career Pathways', to: '/career-pathway', icon: Route },
    { label: 'My Profile', to: '/student/profile', icon: User },
  ],
  parent: [
    { label: 'Dashboard', to: '/parent/dashboard', icon: LayoutDashboard },
    { label: 'Family Counselling', to: '/counselling', icon: MessageCircle },
    { label: 'Career Explorer', to: '/career-explorer', icon: Search },
    { label: 'Counsellor Support', to: '/parent/counsellor-support', icon: LifeBuoy },
    { label: 'Feedback', to: '/feedback', icon: FileText },
  ],
  counsellor: [
    { label: 'Dashboard', to: '/counsellor/dashboard', icon: LayoutDashboard },
    { label: 'Assigned Requests', to: '/counsellor/requests', icon: Users },
    { label: 'Request Details', to: '/counsellor/requests/:requestId', icon: FileText, placeholder: true },
  ],
  admin: [
    { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Users', to: '/admin/users', icon: Users },
    { label: 'Courses', to: '/admin/courses', icon: BookOpen },
    { label: 'Training Providers', to: '/admin/providers', icon: Building2 },
    { label: 'Career Outcomes', to: '/admin/outcomes', icon: Target },
    { label: 'Counselling Requests', to: '/admin/requests', icon: MessageSquare },
    { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  ],
};

const ROLE_TITLES = {
  student: 'Student Workspace',
  parent: 'Family Workspace',
  counsellor: 'Counsellor Workspace',
  admin: 'Admin Console',
};

/**
 * Role-aware sidebar for dashboard pages.
 * `placeholder` entries are rendered as disabled items (their pages are built later).
 *
 * `role` may be passed by the page to select which workspace nav to show.
 * When omitted it falls back to the authenticated role from `useAuth()`
 * (which is `null` until Phase 4 auth lands), defaulting to the student view.
 */
const Sidebar = ({ className, role: roleProp }) => {
  const { user, role: authRole } = useAuth();
  const role = roleProp ?? authRole;
  const items = ROLE_NAV[role] || ROLE_NAV.student;
  const title = ROLE_TITLES[role] || ROLE_TITLES.student;

  return (
    <aside
      className={cn(
        'flex h-full w-full flex-col border-r border-border bg-surface',
        className
      )}
      aria-label={title}
    >
      <div className="flex items-center gap-3 px-5 py-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-btn bg-primary-blue text-white">
          <GraduationCap className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-bold text-text-primary">SkillSaathi AI</p>
          <p className="text-xs text-text-muted">{title}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {items.map((item) => {
          const Icon = item.icon;
          if (item.placeholder) {
            return (
              <span
                key={item.label}
                aria-disabled="true"
                title="Coming in a later phase"
                className="flex cursor-not-allowed items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium text-text-muted opacity-60"
              >
                <Icon className="h-5 w-5 shrink-0" />
                {item.label}
                <span className="ml-auto rounded-badge bg-surface-secondary px-2 py-0.5 text-[10px] font-semibold text-text-muted">
                  Soon
                </span>
              </span>
            );
          }
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to.endsWith('/dashboard')}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-info-bg text-primary-blue'
                    : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary'
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      {user && (
        <div className="border-t border-border px-5 py-4">
          <p className="truncate text-sm font-semibold text-text-primary">{user.name}</p>
          <p className="text-xs capitalize text-text-muted">{role}</p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
