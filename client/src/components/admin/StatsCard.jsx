import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from '@/components/ui/card';

/**
 * KPI stat card for dashboards. `delta` renders a small up/down indicator.
 */
const StatsCard = ({ icon, label, value, delta, deltaLabel, mock = false }) => (
  <Card className="flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <span className="flex h-11 w-11 items-center justify-center rounded-card bg-info-bg text-primary-blue">
        {icon}
      </span>
      {mock && (
        <span className="rounded-badge bg-accent-amber/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-amber">
          Demo
        </span>
      )}
    </div>
    <div>
      <p className="text-xs font-medium text-text-secondary">{label}</p>
      <p className="mt-1 text-2xl font-bold text-text-primary">{value}</p>
      {delta != null && (
        <p className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${delta >= 0 ? 'text-success' : 'text-error'}`}>
          {delta >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
          {delta >= 0 ? '+' : ''}{delta}%
          {deltaLabel && <span className="font-normal text-text-muted">{deltaLabel}</span>}
        </p>
      )}
    </div>
  </Card>
);

export default StatsCard;
