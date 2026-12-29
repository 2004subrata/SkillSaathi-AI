import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/common/Badge';
import RecommendationCard from '../../components/career/RecommendationCard';
import { mockRecommendations, MOCK_FLAG } from '../../data/mockData';

/**
 * Student recommendations list (preview with sample data).
 * The personalization engine that produces live matches is a later phase.
 */
export default function Recommendations() {
  return (
    <DashboardLayout
      role="student"
      title="Your recommendations"
      subtitle="Sample matches based on a demo profile."
    >
      <div className="flex items-center gap-3">
        {MOCK_FLAG && <Badge tone="amber">Demo data</Badge>}
        <p className="text-sm text-text-muted">
          Live, personalised recommendations arrive in a later phase.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {mockRecommendations.map((r) => (
          <RecommendationCard
            key={r.id}
            title={r.title}
            description={r.description}
            confidence={r.confidence}
            reasons={r.reasons}
            mock
            onAction={() => {}}
          />
        ))}
      </div>
    </DashboardLayout>
  );
}
