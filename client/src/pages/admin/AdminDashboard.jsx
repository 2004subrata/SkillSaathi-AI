import { Users, Inbox, HeartHandshake, Star } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatsCard from '../../components/admin/StatsCard';
import ConcernChart from '../../components/admin/ConcernChart';
import SentimentChart from '../../components/admin/SentimentChart';
import EngagementChart from '../../components/admin/EngagementChart';
import Badge from '../../components/common/Badge';
import {
  mockAdminStats,
  mockParentalConcerns,
  mockSentiment,
  mockEngagement,
} from '../../data/mockData';

const STAT_ICONS = [
  <Users key="users" className="h-5 w-5" />,
  <Inbox key="inbox" className="h-5 w-5" />,
  <HeartHandshake key="heart" className="h-5 w-5" />,
  <Star key="star" className="h-5 w-5" />,
];

/**
 * Admin dashboard (UI only — Phase 3 preview).
 * All figures are clearly-labelled demo data; real analytics land in a later phase.
 */
export default function AdminDashboard() {
  return (
    <DashboardLayout
      role="admin"
      title="Admin overview"
      subtitle="Platform activity at a glance — preview with sample data."
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-text-primary">
          This week at a glance
        </h2>
        <Badge tone="amber">Demo data</Badge>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {mockAdminStats.map((s, i) => (
          <StatsCard
            key={s.label}
            icon={STAT_ICONS[i] || null}
            label={s.label}
            value={s.value}
            delta={s.delta}
            deltaLabel={s.deltaLabel}
            mock={s.mock}
          />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ConcernChart title="Top parental concerns" data={mockParentalConcerns} />
        <SentimentChart title="Family sentiment mix" data={mockSentiment} />
      </div>

      <EngagementChart title="Course interest by category" data={mockEngagement} />
    </DashboardLayout>
  );
}
