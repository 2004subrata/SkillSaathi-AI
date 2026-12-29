import { useState } from 'react';
import { Send, Info, Star } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '@/components/ui/card';
import Badge from '../../components/common/Badge';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { MOCK_FLAG } from '../../data/mockData';

const RATINGS = [
  { value: '5', label: 'Excellent' },
  { value: '4', label: 'Very good' },
  { value: '3', label: 'Good' },
  { value: '2', label: 'Fair' },
  { value: '1', label: 'Needs work' },
];

/**
 * Feedback form (UI only). Submitting shows a "not live yet" notice —
 * real feedback submission lands in a later phase.
 */
export default function Feedback() {
  const [rating, setRating] = useState('5');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <DashboardLayout
      role="parent"
      title="Share feedback"
      subtitle="Help us improve the way we guide families."
    >
      <Card>
        <div className="mb-5 flex items-start gap-3 rounded-card border border-info/20 bg-info-bg p-3.5 text-sm text-info">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            This form is a preview. Feedback is not sent anywhere yet —
            live submission arrives in a later phase.
          </p>
        </div>

        {submitted ? (
          <div className="py-6 text-center">
            <Badge tone="success">Thank you</Badge>
            <h2 className="mt-4 text-lg font-semibold text-text-primary">
              Your rating and notes were noted (locally only)
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
              Nothing was stored or sent. Once feedback submission goes live,
              it will be attached to your profile so counsellors can follow up.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <fieldset>
              <legend className="mb-3 block text-sm font-semibold text-text-primary">
                Overall experience
              </legend>
              <div className="flex flex-wrap gap-2">
                {RATINGS.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    aria-pressed={rating === r.value}
                    onClick={() => setRating(r.value)}
                    className={`inline-flex items-center gap-2 rounded-btn border px-3.5 py-2 text-sm font-semibold transition-colors ${
                      rating === r.value
                        ? 'border-primary-blue bg-info-bg text-primary-blue'
                        : 'border-border bg-surface text-text-secondary hover:border-primary-blue/50'
                    }`}
                  >
                    <Star className="h-4 w-4" />
                    {r.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <Input
                label="Anything we should know?"
                name="notes"
                placeholder="What helped? What was confusing?"
                hint="Optional. Do not include personal or payment details."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit">
                <Send className="h-4 w-4" /> Submit feedback
              </Button>
              {MOCK_FLAG && <Badge tone="amber">Demo build</Badge>}
            </div>
          </form>
        )}
      </Card>
    </DashboardLayout>
  );
}
