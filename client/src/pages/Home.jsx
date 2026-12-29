import { Link } from 'react-router-dom';
import {
  BrainCircuit,
  Users,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Sparkles,
  BarChart3,
  Languages,
} from 'lucide-react';
import PageContainer from '../components/common/PageContainer';
import Card from '@/components/ui/card';
import Badge from '../components/common/Badge';

const FEATURES = [
  {
    icon: BrainCircuit,
    title: 'AI career guidance',
    text: 'Get personalised course and pathway suggestions from your skills, interests, and budget.',
  },
  {
    icon: MessageCircle,
    title: 'Family counselling',
    text: 'Share one profile with family and talk through options together with counsellor support.',
  },
  {
    icon: Users,
    title: 'Verified counsellors',
    text: 'Escalate to trained vocational counsellors when you need a human expert opinion.',
  },
  {
    icon: ShieldCheck,
    title: 'Real course data',
    text: 'Explore courses with provider, duration, cost, and local placement context.',
  },
  {
    icon: BarChart3,
    title: 'Outcome insights',
    text: 'Understand what past learners report about salaries and placements, not just promises.',
  },
  {
    icon: Languages,
    title: 'In your language',
    text: 'Available in English, हिंदी, and বাংলা so families everywhere can follow along.',
  },
];

const STEPS = [
  { n: '1', title: 'Create your profile', text: 'Tell us your studies, interests, and where you are based.' },
  { n: '2', title: 'Explore matched paths', text: 'See courses and career pathways tailored to your profile.' },
  { n: '3', title: 'Decide with family', text: 'Share the profile, compare options, and talk it through with a counsellor if you need to.' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-info-bg/60 to-page-bg">
        <PageContainer className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="info" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" /> For students &amp; families across India
            </Badge>
            <h1 className="text-text-primary">
              Your Skills. Your Future.{' '}
              <span className="text-primary-blue">Your Family's Confidence.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-text-secondary sm:text-lg">
              SkillSaathi AI helps students discover vocational courses and career
              pathways that fit their skills, budget, and location — and helps
              families make those decisions with real evidence, not guesswork.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-btn bg-primary-blue px-6 py-3.5 text-base font-semibold text-white shadow-soft transition-opacity hover:opacity-90 sm:w-auto"
              >
                Get started free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/career-explorer"
                className="inline-flex h-13 w-full items-center justify-center rounded-btn border-2 border-primary-blue bg-surface px-6 py-3.5 text-base font-semibold text-primary-navy transition-colors hover:bg-info-bg/40 sm:w-auto"
              >
                Explore careers
              </Link>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              Demo interface — features will go live as later phases complete.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Features */}
      <section aria-labelledby="features-heading">
        <PageContainer>
          <div className="mb-8 max-w-2xl">
            <h2 id="features-heading" className="text-text-primary">
              Everything a family needs to choose well
            </h2>
            <p className="mt-2 text-text-secondary">
              One profile that works for the student, the parents, and the
              counsellor.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Card key={f.title} className="flex flex-col gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-card bg-info-bg text-primary-blue">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold text-text-primary">{f.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{f.text}</p>
              </Card>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="bg-surface">
        <PageContainer>
          <div className="mb-8 max-w-2xl">
            <h2 id="how-heading" className="text-text-primary">How it works</h2>
            <p className="mt-2 text-text-secondary">
              Three steps, from profile to decision.
            </p>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-4 rounded-card border border-border bg-page-bg p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-blue text-base font-bold text-white">
                  {s.n}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-text-primary">{s.title}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      {/* CTA */}
      <section>
        <PageContainer>
          <div className="rounded-panel bg-primary-navy p-8 text-center sm:p-12">
            <h2 className="text-white">Ready to map a realistic career path?</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/70 sm:text-base">
              Join today, complete the short profile, and start exploring
              pathways with your family.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex h-12 items-center justify-center rounded-btn bg-accent-amber px-6 py-3 text-base font-bold text-primary-navy transition-opacity hover:opacity-90 sm:w-auto w-full"
              >
                Create your free profile
              </Link>
              <Link
                to="/login"
                className="inline-flex h-12 w-full items-center justify-center rounded-btn border-2 border-white/40 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                Log in
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
