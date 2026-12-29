import { useState } from 'react';
import { TrendingUp, Briefcase, IndianRupee } from 'lucide-react';
import { cn } from '../../lib/utils';
import PageContainer from '../../components/common/PageContainer';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import CareerPathwayCard from '../../components/career/CareerPathwayCard';
import OutcomeCard from '../../components/career/OutcomeCard';
import {
  mockPathways,
  mockOutcomes,
  MOCK_FLAG,
} from '../../data/mockData';

/**
 * Career pathways overview — sample pathways shown as step-by-step cards.
 */
export default function CareerPathway() {
  const [active, setActive] = useState(mockPathways[0].id);
  const current = mockPathways.find((p) => p.id === active);

  return (
    <PageContainer>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-text-primary">Career Pathways</h1>
            {MOCK_FLAG && <Badge tone="amber">Demo data</Badge>}
          </div>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Step-by-step routes from training to a working role. Sample
            pathways are shown for preview — personalised pathway generation
            arrives in a later phase.
          </p>
        </div>
      </div>

      {/* Pathway switcher */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Select a pathway">
        {mockPathways.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active === p.id}
            onClick={() => setActive(p.id)}
            className={cn(
              'rounded-badge border px-4 py-2.5 text-sm font-semibold transition-colors',
              active === p.id
                ? 'border-primary-blue bg-primary-blue text-white'
                : 'border-border bg-surface text-text-secondary hover:border-primary-blue/50'
            )}
          >
            {p.title}
          </button>
        ))}
      </div>

      {current && (
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <CareerPathwayCard
              title={current.title}
              summary={current.summary}
              steps={current.steps}
            />
          </div>
          <div className="space-y-5 lg:col-span-2">
            <Card>
              <h2 className="text-base font-semibold text-text-primary">Typical outcomes</h2>
              <p className="mt-1 text-xs text-text-muted">
                Sample figures — live outcome data is not connected yet.
              </p>
              <div className="mt-4 space-y-4">
                {mockOutcomes.map((o) => (
                  <OutcomeCard
                    key={o.label}
                    label={o.label}
                    value={o.value}
                    trend={o.trend}
                    tone={o.tone}
                    icon={{ wallet: IndianRupee, briefcase: Briefcase, trending: TrendingUp }[o.icon] || TrendingUp}
                  />
                ))}
              </div>
            </Card>
            <Card>
              <h2 className="text-base font-semibold text-text-primary">Good to know</h2>
              <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                <li>· Pathway steps can run in parallel in some cases.</li>
                <li>· Costs shown are indicative, not provider-quoted.</li>
                <li>· Placement figures are learner-reported samples.</li>
              </ul>
            </Card>
          </div>
        </div>
      )}
    </PageContainer>
  );
}
