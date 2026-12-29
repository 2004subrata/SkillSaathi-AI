import { cn } from '../../lib/utils';
import EvidenceCard from './EvidenceCard';

/**
 * A single chat bubble (DESIGN.md chat spec).
 * - role="user": right-aligned, bg #E8F0FB, text #17324D
 * - role="assistant": left-aligned, white bubble, border #E3EAF1
 * Optional `evidence` renders below the bubble via EvidenceCard.
 */
const ChatMessage = ({ role, content, typing = false, evidence, className }) => {
  const isUser = role === 'user';

  if (typing) {
    return (
      <div className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
        <div className="flex items-center gap-1.5 rounded-card bg-surface border border-border px-4 py-3">
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-2', isUser ? 'items-end' : 'items-start', className)}>
      <div
        className={cn(
          'max-w-[85%] whitespace-pre-wrap rounded-card px-4 py-3 text-sm leading-relaxed sm:max-w-[75%]',
          isUser
            ? 'bg-chat-user text-primary-navy'
            : 'border border-border bg-surface text-text-primary'
        )}
      >
        {content}
      </div>
      {evidence && <EvidenceCard {...evidence} />}
    </div>
  );
};

export default ChatMessage;
