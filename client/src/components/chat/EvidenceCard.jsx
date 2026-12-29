import { FileText, ExternalLink } from 'lucide-react';

/**
 * Source citation block shown under AI answers (DESIGN.md "evidence source section").
 */
const EvidenceCard = ({ source, url, note }) => (
  <div className="flex w-full max-w-[85%] items-start gap-3 rounded-card border border-border bg-surface-secondary/60 p-3 sm:max-w-[75%]">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-info-bg text-primary-blue">
      <FileText className="h-4 w-4" />
    </div>
    <div className="min-w-0">
      <p className="text-xs font-semibold text-text-primary">{source || 'Source'}</p>
      {note && <p className="mt-0.5 text-xs text-text-secondary">{note}</p>}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary-blue hover:underline"
        >
          <ExternalLink className="h-3 w-3" /> View source
        </a>
      )}
    </div>
  </div>
);

export default EvidenceCard;
