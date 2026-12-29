import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Compass,
  TrendingUp,
  Target,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import Button from '@/components/ui/button';
import RecommendationCard from '../../components/career/RecommendationCard';
import OutcomeCard from '../../components/career/OutcomeCard';
import {
  mockStudent,
  mockRecommendations,
  mockOutcomes,
  MOCK_FLAG,
} from '../../data/mockData';

const OUTCOME_ICONS = { wallet: Target, briefcase: TrendingUp, trending: Compass };

export default function StudentDashboard() {
  const s = mockStudent;
  return (
    <DashboardLayout
      role="student"
      title="Hi, Ananya 👋"
      subtitle="Here is where your journey stands right now."
    >
      {/* Onboarding progress */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-text-primary">
                Profile completion
              </h2>
              <Badge tone="amber">Demo data</Badge>
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              Finish your profile to unlock sharper recommendations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="h-2.5 w-40 overflow-hidden rounded-full bg-surface-secondary sm:w-56"
              role="progressbar"
              aria-valuenow={s.onboardingProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-success"
                style={{ width: `${s.onboardingProgress}%` }}
              />
            </div>
            <span className="text-sm font-bold text-success">{s.onboardingProgress}%</span>
          </div>
        </div>
      </Card>

      {/* Quick actions */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Link to="/counselling" className="focus-visible:outline-2 focus-visible:outline-primary-blue">
          <Card className="h-full flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-card bg-info-bg text-primary-blue">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-text-primary">Talk to the AI counsellor</h3>
                <p className="text-sm text-text-secondary">Ask anything about courses and paths.</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="self-start">Start a session</Button>
          </Card>
        </Link>
        <Link to="/career-explorer" className="focus-visible:outline-2 focus-visible:outline-primary-blue">
          <Card className="h-full flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-card bg-secondary-teal/10 text-secondary-teal">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-text-primary">Explore courses</h3>
                <p className="text-sm text-text-secondary">Browse by category, cost, and location.</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="self-start">Browse courses</Button>
          </Card>
        </Link>
      </div>

      {/* Recommendations (mock) */}
      <section aria-labelledby="recs-heading">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 id="recs-heading" className="text-lg font-semibold text-text-primary">
              Suggested for you
            </h2>
            {MOCK_FLAG && <Badge tone="amber">Demo data</Badge>}
          </div>
          <Link to="/student/recommendations" className="text-sm font-semibold text-primary-blue hover:underline">
            See all
          </Link>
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
      </section>

      {/* Outcomes snapshot */}
      <section aria-label="Outcome highlights" className="grid gap-5 sm:grid-cols-3">
        {mockOutcomes.map((o) => (
          <OutcomeCard
            key={o.label}
            label={o.label}
            value={o.value}
            trend={o.trend}
            icon={OUTCOME_ICONS[o.icon] || TrendingUp}
            tone={o.tone}
          />
        ))}
      </section>
    </DashboardLayout>
  );
}
