import { CalendarClock } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Button from '@/components/ui/button';
import { Link } from 'react-router-dom';

/**
 * Generic placeholder for an admin console section that lands in a later
 * phase. Each admin sub-page passes its own title and message.
 */
const AdminSection = ({ section, subtitle, message }) => (
  <DashboardLayout role="admin" title={section} subtitle={subtitle}>
    <Badge tone="amber">Coming in a later phase</Badge>

    <EmptyState
      icon={<CalendarClock className="h-6 w-6" />}
      title={section}
      message={
        message ||
        'This management area is part of a later phase. The console layout and navigation are previews; the live admin tooling arrives as its phase completes.'
      }
      action={
        <Link to="/admin/dashboard">
          <Button variant="outline">Back to admin dashboard</Button>
        </Link>
      }
    />
  </DashboardLayout>
);

export default AdminSection;
