import { useState } from 'react';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { cn } from '../../lib/utils';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

/**
 * Dashboard shell: top navbar + collapsible role sidebar + page content.
 * On mobile the sidebar is an off-canvas drawer.
 */
const DashboardLayout = ({ children, title, subtitle, role }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />
      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop sidebar */}
        <Sidebar role={role} className="hidden w-64 shrink-0 lg:block lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]" />

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-primary-navy/40"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <Sidebar role={role} className="absolute left-0 top-0 h-full animate-fade-in" />
            <button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setMobileOpen(false)}
              className="absolute right-4 top-4 rounded-btn bg-surface p-2 shadow-soft"
            >
              <PanelLeftClose className="h-5 w-5 text-text-secondary" />
            </button>
          </div>
        )}

        {/* Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Mobile sidebar toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="mb-4 inline-flex items-center gap-2 rounded-btn border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary lg:hidden"
          >
            <PanelLeftOpen className="h-4 w-4" />
            Menu
          </button>

          {(title || subtitle) && (
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">
                {title}
              </h1>
              {subtitle && <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>}
            </div>
          )}

          <div className={cn('space-y-6')}>{children}</div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
