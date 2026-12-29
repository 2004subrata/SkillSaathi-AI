import { Clock, MapPin, Wallet, Star } from 'lucide-react';
import Card from '@/components/ui/card';
import Badge from '../common/Badge';

/**
 * Course listing card (DESIGN.md career components).
 * Mock data fields; real data arrives with backend work in later phases.
 */
const CourseCard = ({
  title,
  provider,
  category,
  duration,
  location,
  cost,
  rating,
  onAction,
  actionLabel = 'View details',
}) => (
  <Card className="flex flex-col gap-4">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        {provider && <p className="mt-0.5 text-xs text-text-secondary">{provider}</p>}
      </div>
      {rating && (
        <span className="flex items-center gap-1 text-sm font-semibold text-text-primary">
          <Star className="h-4 w-4 fill-accent-amber text-accent-amber" />
          {rating}
        </span>
      )}
    </div>

    <div className="flex flex-wrap gap-2">
      {category && <Badge tone="info">{category}</Badge>}
      {duration && (
        <Badge tone="neutral">
          <Clock className="h-3 w-3" /> {duration}
        </Badge>
      )}
      {location && (
        <Badge tone="teal">
          <MapPin className="h-3 w-3" /> {location}
        </Badge>
      )}
      {cost && (
        <Badge tone="amber">
          <Wallet className="h-3 w-3" /> {cost}
        </Badge>
      )}
    </div>

    {onAction && (
      <button
        type="button"
        onClick={onAction}
        className="mt-auto w-full rounded-btn border-2 border-primary-blue px-4 py-2.5 text-sm font-semibold text-primary-blue transition-colors hover:bg-info-bg/50"
      >
        {actionLabel}
      </button>
    )}
  </Card>
);

export default CourseCard;
