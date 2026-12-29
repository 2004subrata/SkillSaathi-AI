import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import PageContainer from '../components/common/PageContainer';
import Button from '@/components/ui/button';
import { MOCK_FLAG } from '../data/mockData';

/**
 * 404 — public, reachable via the wildcard route.
 */
export default function NotFound() {
  return (
    <PageContainer className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-info-bg text-primary-blue">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-text-muted">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-text-primary">
          We could not find that page
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
          The link may be outdated, or the address was mistyped. Try one of the
          routes below instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link to="/">Go to the home page</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/career-explorer">Explore courses</Link>
          </Button>
        </div>
        {MOCK_FLAG && (
          <p className="mt-8 text-xs text-text-muted">
            This is a demo build — some deeper routes land in later phases.
          </p>
        )}
      </div>
    </PageContainer>
  );
}
