import { Inbox, Clock } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Button from '@/components/ui/button';
import { Link } from 'react-router-dom';

/**
 * Counsellor dashboard (preview). Live request assignment and notes
 * arrive when counselling workflows go live in a later phase.
 */
export default function CounsellorDashboard() {
  return (
    <DashboardLayout
      role="counsellor"
      title="Counsellor workspace"
      subtitle="Your assigned families and open requests."
    >
      <Badge tone="amber">Coming in a later phase</Badge>

      <EmptyState
        icon={<Inbox className="h-6 w-6" />}
        title="No assigned requests yet"
        message="Once request assignment is live, families that ask for human guidance will appear here with their shared profile and course shortlist."
        action={
          <Link to="/counsellor/requests">
            <Button variant="outline">View the requests queue</Button>
          </Link>
        }
      />

      <Card>
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card bg-info-bg text-primary-blue">
            <Clock className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-text-primary">Your role</h2>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">
              Verified counsellors step in when a family asks for expert
              opinion on courses, budgets, or local job options. Replies are
              plain-language and reference the shared profile, so the whole
              family can follow along.
            </p>
          </div>
        </div>
      </Card>
    </DashboardLayout>
  );
}
