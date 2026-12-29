import { Compass, HeartHandshake, ShieldCheck, Languages } from 'lucide-react';
import PageContainer from '../components/common/PageContainer';
import Card from '@/components/ui/card';
import Badge from '../components/common/Badge';
import Button from '@/components/ui/button';
import { Link } from 'react-router-dom';

const VALUES = [
  {
    icon: Compass,
    title: 'Clarity first',
    body: 'Every recommendation explains its reasons in plain language, so families can judge it — not just trust a black box.',
  },
  {
    icon: HeartHandshake,
    title: 'Family-centred',
    body: 'Career choices in India are family decisions. Parents, students, and counsellors share one conversation thread.',
  },
  {
    icon: ShieldCheck,
    title: 'Trustworthy by design',
    body: 'Live AI answers will cite their sources and carry disclaimers. Nothing here is presented as financial or legal advice.',
  },
  {
    icon: Languages,
    title: 'Regional from the start',
    body: 'English, Hindi, and Bengali support, with more languages planned for later phases.',
  },
];

/**
 * Static "About" page — public, no demo data involved.
 */
export default function About() {
  return (
    <PageContainer>
      <div className="max-w-2xl">
        <Badge tone="info">About this platform</Badge>
        <h1 className="mt-3 text-3xl font-bold text-text-primary sm:text-4xl">
          Career guidance, made simple for Indian families
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary">
          SkillSaathi AI helps students after Class 10 or 12 — and the parents
          beside them — understand vocational training options: what courses
          fit, what they cost, and where they lead. Today this site is a
          preview: the AI counselling, personalized recommendations, and
          analytics shown in the dashboards use clearly-labelled sample data
          while real functionality arrives in later phases.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {VALUES.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <span className="flex h-10 w-10 items-center justify-center rounded-card bg-info-bg text-primary-blue">
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-base font-semibold text-text-primary">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{body}</p>
          </Card>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button asChild size="md">
          <Link to="/register">Get started</Link>
        </Button>
        <Button asChild variant="outline" size="md">
          <Link to="/career-explorer">Browse sample courses</Link>
        </Button>
      </div>
    </PageContainer>
  );
}
