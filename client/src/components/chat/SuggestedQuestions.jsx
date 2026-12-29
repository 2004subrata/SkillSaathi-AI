import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Quick-start question chips for the counselling chat.
 */
const SuggestedQuestions = ({ questions = [], onSelect, className }) => {
  if (!questions.length) return null;
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {questions.map((q) => (
        <button
          key={q}
          type="button"
          onClick={() => onSelect?.(q)}
          className="group inline-flex items-center gap-1.5 rounded-badge border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-primary-blue hover:bg-info-bg/50 hover:text-primary-blue"
        >
          {q}
          <ChevronRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
        </button>
      ))}
    </div>
  );
};

export default SuggestedQuestions;
