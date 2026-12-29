import { TrendingUp } from 'lucide-react';
import Card from '@/components/ui/card';

/**
 * Career outcome stat card (salary, placement rate, demand trend).
 */
const OutcomeCard = ({ label, value, trend, icon: Icon = TrendingUp, tone = 'success' }) => {
  const toneClasses = {
    success: 'bg-success-bg text-success',
    info: 'bg-info-bg text-primary-blue',
    warning: 'bg-warning-bg text-warning',
    teal: 'bg-secondary-teal/10 text-secondary-teal',
  };
  return (
    <Card className="flex items-center gap-4">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-card ${toneClasses[tone] || toneClasses.success}`}>
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-text-secondary">{label}</p>
        <p className="text-xl font-bold text-text-primary">{value}</p>
        {trend && <p className="text-xs text-text-muted">{trend}</p>}
      </div>
    </Card>
  );
};

export default OutcomeCard;
