import { Link } from 'react-router-dom';
import {
  Users,
  LifeBuoy,
  Search,
  HeartHandshake,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import Button from '@/components/ui/button';
import EmptyState from '../../components/common/EmptyState';
import { mockParent } from '../../data/mockData';

export default function ParentDashboard() {
  const p = mockParent;
  return (
    <DashboardLayout
      role="parent"
      title="Family dashboard"
      subtitle="Track your child's progress and decide together."
    >
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-info-bg text-primary-blue">
              <Users className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-text-primary">{p.child}</h2>
              <p className="text-sm text-text-secondary">
                Profile linked • {p.state}, {p.district}
              </p>
            </div>
          </div>
          <Badge tone="amber">Demo data</Badge>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Your top concerns
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.topConcerns.map((c) => (
              <Badge key={c} tone="info">{c}</Badge>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2">
        <Card className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-card bg-secondary-teal/10 text-secondary-teal">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-text-primary">Family counselling</h3>
              <p className="text-sm text-text-secondary">Discuss options with the whole family.</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="self-start" asChild>
            <Link to="/counselling">Open family session</Link>
          </Button>
        </Card>

        <Card className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-card bg-info-bg text-primary-blue">
              <LifeBuoy className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-text-primary">Counsellor support</h3>
              <p className="text-sm text-text-secondary">Book a verified counsellor when you need one.</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="self-start">Request a counsellor</Button>
        </Card>
      </div>

      {/* Empty state example (loading/empty requirement) */}
      <EmptyState
        icon={<Search className="h-6 w-6" />}
        title="No shared recommendations yet"
        message="When your child explores courses, shared picks will appear here so your family can review them together."
      />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-text-primary">Leave feedback</h2>
            <p className="mt-1 text-sm text-text-secondary">
              Tell us what helped and what to improve — we read every response.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="primary" size="sm" asChild>
              <Link to="/feedback">Write feedback</Link>
            </Button>
          </div>
        </div>
      </Card>
    </DashboardLayout>
  );
}
