import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, MapPin, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import PageContainer from '../../components/common/PageContainer';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';
import Modal from '@/components/ui/dialog';
import CourseCard from '../../components/career/CourseCard';
import { mockCourses, MOCK_FLAG } from '../../data/mockData';

const CATEGORIES = ['All', 'Technology', 'Marketing', 'Creative'];

/**
 * Career / course explorer (public + authenticated).
 * Filter UI with mock data; search, category filter, and detail modal work client-side.
 */
export default function CareerExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [costBand, setCostBand] = useState('any');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const results = useMemo(() => {
    return mockCourses.filter((c) => {
      if (category !== 'All' && c.category !== category) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !c.title.toLowerCase().includes(q) &&
          !c.category.toLowerCase().includes(q)
        )
          return false;
      }
      if (costBand !== 'any') {
        const amount = parseInt(c.cost.replace(/[^\d]/g, ''), 10);
        if (costBand === 'low' && amount > 10000) return false;
        if (costBand === 'mid' && (amount <= 10000 || amount > 20000)) return false;
        if (costBand === 'high' && amount <= 20000) return false;
      }
      return true;
    });
  }, [query, category, costBand]);

  const openCourse = (c) => {
    setLoading(true);
    // Simulated fetch to demo the loading state — no network call.
    setTimeout(() => {
      setSelected(c);
      setLoading(false);
    }, 600);
  };

  return (
    <PageContainer>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-text-primary">Career Explorer</h1>
            {MOCK_FLAG && <Badge tone="amber">Demo data</Badge>}
          </div>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Browse vocational courses and career paths. Sample listings are
            shown for preview — live course data arrives in a later phase.
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card className="my-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="course-search" className="sr-only">Search courses</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
              <input
                id="course-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses or categories…"
                className="h-11 w-full rounded-input border border-border bg-surface pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/30"
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-badge border px-3.5 py-2 text-xs font-semibold transition-colors',
                  category === c
                    ? 'border-primary-blue bg-info-bg text-primary-blue'
                    : 'border-border text-text-secondary hover:border-primary-blue/50'
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            <label htmlFor="cost-filter" className="text-xs font-medium text-text-secondary">
              Cost
            </label>
            <select
              id="cost-filter"
              value={costBand}
              onChange={(e) => setCostBand(e.target.value)}
              className="h-10 flex-1 rounded-input border border-border bg-surface px-3 text-sm text-text-primary focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/30"
            >
              <option value="any">Any cost</option>
              <option value="low">Under ₹10,000</option>
              <option value="mid">₹10,000 – ₹20,000</option>
              <option value="high">₹20,000+</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Results */}
      {loading ? (
        <Loader label="Loading courses…" fullScreen={false} />
      ) : results.length === 0 ? (
        <EmptyState
          icon={<X className="h-6 w-6" />}
          title="No courses match your filters"
          message="Try a different keyword, category, or cost range."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setCostBand('any');
              }}
              className="rounded-btn bg-primary-blue px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <CourseCard key={c.id} {...c} onAction={() => openCourse(c)} />
          ))}
        </div>
      )}

      {/* Detail modal (mock) */}
      {selected && !loading && (
        <Modal
          open={!!selected}
          onClose={() => setSelected(null)}
          title={selected.title}
          description={`Provider: ${selected.provider}`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge tone="info">{selected.category}</Badge>
              <Badge tone="neutral">{selected.duration}</Badge>
              <Badge tone="teal">{selected.location}</Badge>
              <Badge tone="amber">{selected.cost}</Badge>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                About this course
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                {selected.title} is a hands-on programme in the {selected.category.toLowerCase()}{' '}
                field. It is offered in a {selected.duration} format at{' '}
                {selected.location}. Sample details — live syllabus, provider
                verification, and placement data will be shown here once the
                backend is connected.
              </p>
            </div>
            <div className="rounded-card bg-success-bg p-3.5 text-sm text-success">
              <strong>Sample rating:</strong> {selected.rating} / 5 · Demo data —
              live ratings are not connected yet.
            </div>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <MapPin className="h-3.5 w-3.5" /> Availability shown per location
              will appear here in a later phase.
            </div>
          </div>
        </Modal>
      )}
    </PageContainer>
  );
}
