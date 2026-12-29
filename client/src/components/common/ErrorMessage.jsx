import { AlertTriangle, RefreshCw } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Error display with optional retry action.
 */
const ErrorMessage = ({
  title = 'Something went wrong',
  message,
  onRetry,
  className,
}) => (
  <div
    role="alert"
    className={cn(
      'flex flex-col items-center gap-3 rounded-card border border-error/20 bg-error-bg px-6 py-8 text-center',
      className
    )}
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error/10 text-error">
      <AlertTriangle className="h-6 w-6" />
    </div>
    <div>
      <h3 className="text-base font-semibold text-text-primary">{title}</h3>
      {message && (
        <p className="mt-1 text-sm text-text-secondary">{message}</p>
      )}
    </div>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-2 rounded-btn bg-primary-blue px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
      >
        <RefreshCw className="h-4 w-4" /> Try again
      </button>
    )}
  </div>
);

export default ErrorMessage;
