import { cn } from '../../lib/utils';

/**
 * Loading spinner / skeleton.
 * - `variant="spinner"`: centered animated spinner (default)
 * - `variant="skeleton"`: grey block placeholder
 * - `label` shown alongside spinner for accessibility.
 */
const Loader = ({ label = 'Loading…', variant = 'spinner', fullScreen = false, className }) => {
  if (variant === 'skeleton') {
    return (
      <div
        role="status"
        aria-label={label}
        className={cn(
          'animate-pulse rounded-lg bg-surface-secondary',
          className
        )}
      />
    );
  }

  const spinner = (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3',
        fullScreen && 'fixed inset-0 z-40 bg-page-bg/80',
        className
      )}
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-info-bg border-t-primary-blue" />
      <p className="text-sm font-medium text-text-secondary">{label}</p>
    </div>
  );

  return fullScreen ? spinner : spinner;
};

export default Loader;
