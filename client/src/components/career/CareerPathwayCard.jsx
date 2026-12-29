import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import Card from '@/components/ui/card';
import Badge from '../common/Badge';

/**
 * Career pathway step card: an ordered path (study → certification → role).
 * `steps`: [{ title, description, completed? }]
 */
const CareerPathwayCard = ({ title, summary, steps = [], onExplore, actionLabel = 'Explore pathway' }) => (
  <Card className="flex flex-col gap-5">
    <div>
      <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
      {summary && <p className="mt-1 text-sm text-text-secondary">{summary}</p>}
    </div>

    <ol className="space-y-0">
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-3 pb-5 last:pb-0">
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[11px] top-6 h-[calc(100%-16px)] w-px bg-border"
            />
          )}
          <span
            className={`z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              step.completed
                ? 'bg-success-bg text-success'
                : 'border-2 border-border bg-surface text-text-muted'
            }`}
          >
            {step.completed ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Circle className="h-3 w-3" />
            )}
          </span>
          <div className="min-w-0 pt-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-text-primary">{step.title}</p>
              {step.duration && <Badge tone="neutral">{step.duration}</Badge>}
            </div>
            {step.description && (
              <p className="mt-0.5 text-xs text-text-secondary">{step.description}</p>
            )}
          </div>
        </li>
      ))}
    </ol>

    {onExplore && (
      <button
        type="button"
        onClick={onExplore}
        className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary-blue hover:opacity-80"
      >
        {actionLabel} <ArrowRight className="h-4 w-4" />
      </button>
    )}
  </Card>
);

export default CareerPathwayCard;
