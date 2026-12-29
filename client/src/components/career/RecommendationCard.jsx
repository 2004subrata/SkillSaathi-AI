import { Sparkles } from 'lucide-react';
import Card from '@/components/ui/card';
import Badge from '../common/Badge';
import Button from '@/components/ui/button';

/**
 * AI recommendation card with confidence indicator (DESIGN.md).
 * `confidence` is a 0–100 percentage shown as a labelled bar.
 */
const RecommendationCard = ({
  title,
  description,
  confidence,
  reasons = [],
  onAction,
  actionLabel = 'Why this match?',
  mock = false,
}) => (
  <Card className="flex flex-col gap-4">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card bg-info-bg text-primary-blue">
          <Sparkles className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-text-primary">{title}</h3>
          {description && (
            <p className="mt-1 text-sm text-text-secondary">{description}</p>
          )}
        </div>
      </div>
      {mock && <Badge tone="amber">Demo data</Badge>}
    </div>

    {confidence != null && (
      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-text-secondary">Match confidence</span>
          <span className="font-bold text-success">{confidence}%</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-surface-secondary"
          role="progressbar"
          aria-valuenow={confidence}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Match confidence"
        >
          <div
            className="h-full rounded-full bg-success"
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    )}

    {reasons.length > 0 && (
      <ul className="space-y-1.5">
        {reasons.map((r) => (
          <li key={r} className="flex items-start gap-2 text-sm text-text-secondary">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary-teal" />
            {r}
          </li>
        ))}
      </ul>
    )}

    {onAction && (
      <Button variant="outline" size="sm" onClick={onAction} className="self-start">
        {actionLabel}
      </Button>
    )}
  </Card>
);

export default RecommendationCard;
