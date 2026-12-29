import { LifeBuoy, Clock } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Button from '@/components/ui/button';
import { Link } from 'react-router-dom';

/**
 * Counsellor support (preview). Requesting a counsellor session is a later
 * phase; this page previews the layout and empty state only.
 */
export default function CounsellorSupport() {
  return (
    <DashboardLayout
      role="parent"
      title="Counsellor support"
      subtitle="Ask a trained vocational counsellor to review your family's options."
    >
      <Badge tone="amber">Coming in a later phase</Badge>

      <EmptyState
        icon={<LifeBuoy className="h-6 w-6" />}
        title="No active counsellor request"
        message="When this feature goes live, you will request a session here and follow the counsellor's notes. Until then, the AI counselling chat is available."
        action={
          <Link to="/counselling">
            <Button variant="outline">Open AI counselling</Button>
          </Link>
        }
      />

      <Card>
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card bg-warning-bg text-warning">
            <Clock className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-text-primary">What to expect</h2>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">
              A verified counsellor reviews your shared profile, course shortlist,
              and budget, then replies with plain-language guidance. Typical
              response time is within two working days once this phase is live.
            </p>
          </div>
        </div>
      </Card>
    </DashboardLayout>
  );
}
