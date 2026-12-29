import { cn } from '../../lib/utils';

/**
 * Reusable badge / status pill (DESIGN.md: radius 999px).
 * Tones: neutral | success | warning | error | info | amber | teal
 */
const tones = {
  neutral: 'bg-surface-secondary text-text-secondary',
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning',
  error: 'bg-error-bg text-error',
  info: 'bg-info-bg text-info',
  amber: 'bg-accent-amber/15 text-accent-amber',
  teal: 'bg-secondary-teal/10 text-secondary-teal',
};

const Badge = ({ tone = 'neutral', className, children }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-badge px-3 py-1 text-xs font-semibold',
      tones[tone] || tones.neutral,
      className
    )}
  >
    {children}
  </span>
);

export default Badge;
