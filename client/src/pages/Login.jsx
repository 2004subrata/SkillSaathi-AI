import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Info } from 'lucide-react';
import PageContainer from '../components/common/PageContainer';
import Input from '@/components/ui/input';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';

/**
 * Login page (UI only — real authentication lands in a later phase).
 * Form does NOT call the backend; submitting shows a clear "not live yet" note.
 */
export default function Login() {
  const [showPw, setShowPw] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-text-primary">Welcome back</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Log in to your SkillSaathi AI profile
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Input
              type="email"
              name="email"
              label="Email address"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
          <div>
            <div className="relative">
              <Input
                type={showPw ? 'text' : 'password'}
                name="password"
                label="Password"
                placeholder="••••••••"
                autoComplete="current-password"
                className="pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute bottom-2.5 right-3 text-text-muted hover:text-text-secondary"
              >
                {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-text-secondary">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border text-primary-blue focus:ring-primary-blue/30"
              />
              Remember me
            </label>
            <a href="#" className="font-medium text-primary-blue hover:underline">
              Forgot password?
            </a>
          </div>
          <Button type="submit" className="w-full">Log in</Button>
        </form>

        {submitted && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-card border border-info/20 bg-info-bg p-3 text-sm text-info"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Sign-in is not live yet in this demo. Authentication and account
              flow arrive in a later phase.
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2">
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          <span className="text-xs text-text-muted">New here?</span>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>
        <Link
          to="/register"
          className="mt-4 block text-center text-sm font-semibold text-primary-blue hover:underline"
        >
          Create an account
        </Link>
      </Card>
    </PageContainer>
  );
}
