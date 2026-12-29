import { Users } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { MOCK_FLAG } from '../../data/mockData';

/**
 * Counsellor request queue (preview). Individual request detail
 * (/counsellor/requests/:id) is intentionally out of scope for this phase.
 */
export default function CounsellorRequests() {
  return (
    <DashboardLayout
      role="counsellor"
      title="Assigned requests"
      subtitle="Families that asked for human guidance."
    >
      <div className="flex items-center gap-3">
        <Badge tone="amber">Coming in a later phase</Badge>
        {MOCK_FLAG && (
          <span className="text-sm text-text-muted">
            The queue and per-request views arrive together.
          </span>
        )}
      </div>

      <EmptyState
        icon={<Users className="h-6 w-6" />}
        title="Nothing to review yet"
        message="New counselling requests will list here with the family's shared profile, budget, and the courses they are comparing."
      />
    </DashboardLayout>
  );
}
