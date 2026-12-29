import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe, Menu, X, GraduationCap } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Public site Navbar (DESIGN.md): logo, Home, Career Explorer, About,
 * language selector, and Login / Profile CTA. Collapses to a menu on mobile.
 */
const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Career Explorer', to: '/career-explorer' },
  { label: 'About', to: '/about' },
];

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'bn', label: 'বাংলা' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, role, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const roleLabel = { student: 'Student', parent: 'Parent', counsellor: 'Counsellor', admin: 'Admin' }[role];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-primary-navy"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-btn bg-primary-blue text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-lg leading-none">
            SkillSaathi <span className="text-primary-blue">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-primary-blue"
            >
              {link.label}
            </Link>
          ))}

          {/* Language selector */}
          <div className="flex items-center gap-1 rounded-badge border border-border bg-surface-secondary px-2 py-1">
            <Globe className="h-4 w-4 text-text-muted" />
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                aria-pressed={language === lang.code}
                className={cn(
                  'rounded-badge px-2 py-0.5 text-xs font-semibold transition-colors',
                  language === lang.code
                    ? 'bg-primary-blue text-white'
                    : 'text-text-secondary hover:text-primary-blue'
                )}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {user ? (
            <div className="flex items-center gap-3">
              <Link to={`/${role}/dashboard`} className="text-sm font-semibold text-primary-blue hover:opacity-80">
                My {roleLabel ? `${roleLabel} Dashboard` : 'Dashboard'}
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="text-sm font-medium text-text-muted hover:text-error"
              >
                Log out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-btn bg-primary-blue px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Log In
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-lg p-2 text-text-secondary md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-border bg-surface px-4 pb-4 pt-3 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-text-primary hover:bg-surface-secondary"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-1 rounded-badge border border-border bg-surface-secondary px-2 py-1.5 w-fit">
              <Globe className="h-4 w-4 text-text-muted" />
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={language === lang.code}
                  className={cn(
                    'rounded-badge px-2.5 py-1 text-sm font-semibold',
                    language === lang.code ? 'bg-primary-blue text-white' : 'text-text-secondary'
                  )}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate('/');
                }}
                className="px-3 text-left text-base font-medium text-text-primary hover:bg-surface-secondary"
              >
                My Dashboard
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="rounded-btn bg-primary-blue px-4 py-2.5 text-center text-base font-semibold text-white"
              >
                Log In
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
