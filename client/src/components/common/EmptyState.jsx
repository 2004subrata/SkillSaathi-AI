import { cn } from '../../lib/utils';

/**
 * Empty-state placeholder with icon, title, message, and optional action.
 */
const EmptyState = ({
  icon,
  title,
  message,
  action,
  className,
}) => (
  <div
    className={cn(
      'flex flex-col items-center justify-center rounded-card border border-dashed border-border bg-surface-secondary/50 px-6 py-12 text-center',
      className
    )}
  >
    {icon && (
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-info-bg text-primary-blue">
        {icon}
      </div>
    )}
    {title && (
      <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
    )}
    {message && (
      <p className="mt-2 max-w-md text-sm text-text-secondary">{message}</p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
