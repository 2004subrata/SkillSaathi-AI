import { MapPin } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import Button from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { mockStudent, MOCK_FLAG } from '../../data/mockData';

/**
 * Student profile preview (demo profile, read-only in this build).
 * Real profile editing lands with authentication in a later phase.
 */
export default function Profile() {
  const s = mockStudent;
  return (
    <DashboardLayout role="student" title="My profile" subtitle="Your profile drives your recommendations.">
      {MOCK_FLAG && <Badge tone="amber">Demo data</Badge>}

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-text-primary">About me</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-text-muted">Name</dt>
              <dd className="mt-0.5 font-medium text-text-primary">{s.name}</dd>
            </div>
            <div>
              <dt className="text-text-muted">Education</dt>
              <dd className="mt-0.5 font-medium text-text-primary">{s.education}</dd>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-text-muted" aria-hidden="true" />
              <dt className="text-text-muted">Location</dt>
              <dd className="mt-0 font-medium text-text-primary">
                {s.district}, {s.state}
              </dd>
            </div>
          </dl>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-text-primary">Interests</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {s.interests.map((i) => (
              <Badge key={i} tone="info">{i}</Badge>
            ))}
          </div>
          <h2 className="mt-6 text-base font-semibold text-text-primary">Strengths</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {s.strengths.map((i) => (
              <Badge key={i} tone="teal">{i}</Badge>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-text-primary">Profile completion</h2>
            <p className="mt-1 text-sm text-text-secondary">
              This sample profile is {s.onboardingProgress}% complete. The
              onboarding wizard refills it in a later phase.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/onboarding">Open onboarding</Link>
          </Button>
        </div>
      </Card>
    </DashboardLayout>
  );
}
