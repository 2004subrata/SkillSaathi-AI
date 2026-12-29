import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Compass, Gauge, Wallet, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import PageContainer from '../components/common/PageContainer';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import Badge from '../components/common/Badge';
import Select from '@/components/ui/select';

/**
 * Onboarding wizard (UI only). Steps: interests → strengths → budget & location.
 * No data is sent to the backend; finishing shows a "profile saved locally only" note.
 */
const STEP_DEFS = [
  {
    id: 'interests',
    icon: Compass,
    title: 'What interests you?',
    text: 'Pick as many as you like — this shapes your first career matches.',
  },
  {
    id: 'strengths',
    icon: Gauge,
    title: 'What are you good at?',
    text: 'A quick self-check. Be honest — the best path fits your real strengths.',
  },
  {
    id: 'practical',
    icon: Wallet,
    title: 'Budget, time, and location',
    text: 'Helps us filter courses you can realistically take.',
  },
];

const INTERESTS = [
  'Graphic Design',
  'Coding / Web',
  'Digital Marketing',
  'Data & Analytics',
  'Healthcare Support',
  'Skilled Trades',
  'Content Writing',
  'Business / Sales',
];

const STRENGTHS = [
  'Visual thinking',
  'Working with numbers',
  'Fast learner',
  'Teamwork',
  'Independent focus',
  'Communication',
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState([]);
  const [strengths, setStrengths] = useState([]);
  const [done, setDone] = useState(false);
  const def = STEP_DEFS[step];

  const toggle = (list, setList, item) =>
    setList((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  const next = () => {
    if (step < STEP_DEFS.length - 1) setStep(step + 1);
    else setDone(true);
  };

  if (done) {
    return (
      <PageContainer className="flex min-h-[70vh] items-center justify-center">
        <Card className="w-full max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-success-bg text-success">
            <Check className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold text-text-primary">Profile preview ready</h1>
          <p className="mt-2 text-sm text-text-secondary">
            You picked <strong>{interests.length}</strong> interests and{' '}
            <strong>{strengths.length}</strong> strengths.
          </p>
          <Badge tone="amber" className="mt-4">Demo data — saved locally only</Badge>
          <div className="mt-6 flex flex-col gap-3">
            <Link to="/" className="w-full">
              <Button variant="primary" className="w-full">Go to home</Button>
            </Link>
            <Button variant="ghost" onClick={() => setDone(false)}>Start over</Button>
          </div>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-xl">
        {/* Progress */}
        <ol className="mb-6 flex items-center gap-2" aria-label="Onboarding progress">
          {STEP_DEFS.map((s, i) => (
            <li key={s.id} className="flex flex-1 items-center gap-2">
              <span
                aria-current={i === step ? 'step' : undefined}
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                  i < step
                    ? 'bg-success-bg text-success'
                    : i === step
                      ? 'bg-primary-blue text-white'
                      : 'bg-surface-secondary text-text-muted'
                )}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              {i < STEP_DEFS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn('h-0.5 flex-1 rounded', i < step ? 'bg-success' : 'bg-border')}
                />
              )}
            </li>
          ))}
        </ol>

        <Card>
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card bg-info-bg text-primary-blue">
              <def.icon className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-text-primary">{def.title}</h1>
              <p className="mt-1 text-sm text-text-secondary">{def.text}</p>
            </div>
          </div>

          <div className="mt-6">
            {step === 0 && (
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={interests.includes(i)}
                    onClick={() => toggle(interests, setInterests, i)}
                    className={cn(
                      'rounded-badge border px-3.5 py-2 text-sm font-medium transition-colors',
                      interests.includes(i)
                        ? 'border-primary-blue bg-info-bg text-primary-blue'
                        : 'border-border bg-surface text-text-secondary hover:border-primary-blue/50'
                    )}
                  >
                    {i}
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {STRENGTHS.map((s) => (
                  <label
                    key={s}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-card border p-3.5 text-sm font-medium transition-colors',
                      strengths.includes(s)
                        ? 'border-primary-blue bg-info-bg/50 text-primary-blue'
                        : 'border-border text-text-secondary hover:border-primary-blue/50'
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={strengths.includes(s)}
                      onChange={() => toggle(strengths, setStrengths, s)}
                      className="h-4 w-4 rounded border-border text-primary-blue"
                    />
                    {s}
                  </label>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <Select name="budget" label="Monthly budget for courses" defaultValue="moderate">
                  <Select.Item value="low">Under ₹3,000</Select.Item>
                  <Select.Item value="moderate">₹3,000 – ₹8,000</Select.Item>
                  <Select.Item value="high">₹8,000+</Select.Item>
                  <Select.Item value="family">Family will decide together</Select.Item>
                </Select>
                <Select name="commitment" label="Time you can commit" defaultValue="evenings">
                  <Select.Item value="weekdays">Weekdays</Select.Item>
                  <Select.Item value="evenings">Evenings / weekends</Select.Item>
                  <Select.Item value="fulltime">Full time</Select.Item>
                </Select>
                <div>
                  <label className="block text-sm font-medium text-text-secondary">
                    <span className="mb-1.5 flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" /> Location
                    </span>
                    <input
                      type="text"
                      name="location"
                      placeholder="State / city, e.g. Bihar, Patna"
                      className="h-11 w-full rounded-input border border-border bg-surface px-4 text-base text-text-primary placeholder:text-text-muted focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/30"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button size="sm" onClick={next}>
              {step === STEP_DEFS.length - 1 ? 'Finish' : 'Continue'}{' '}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
