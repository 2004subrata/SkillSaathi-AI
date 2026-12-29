import { CalendarClock } from 'lucide-react';
import DashboardLayout from '../layout/DashboardLayout';
import Badge from './Badge';
import EmptyState from './EmptyState';
import { MOCK_FLAG } from '../../data/mockData';

/**
 * Clearly-labelled placeholder for a workspace section that lands in a later
 * phase. Keeps navigation free of dead ends while the demo build previews
 * the layout, sidebar, and loading/empty states.
 */
const WorkspacePreview = ({ title, subtitle, section, message }) => (
  <DashboardLayout title={title} subtitle={subtitle}>
    {MOCK_FLAG && <Badge tone="amber">Demo build</Badge>}
    <EmptyState
      icon={<CalendarClock className="h-6 w-6" />}
      title={section}
      message={
        message ||
        'This section is part of a later phase. The layout, navigation, and role workspaces shown here are previews — the live feature arrives as its phase completes.'
      }
    />
  </DashboardLayout>
);

export default WorkspacePreview;
