import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import PageContainer from '../components/common/PageContainer';
import Input from '@/components/ui/input';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = e.target.elements;

    try {
      await login(email.value, password.value);
      navigate('/student/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    }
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

        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 p-2 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Input
              type="email"
              name="email"
              label="Email address"
              placeholder="you@example.com"
              autoComplete="email"
              required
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
                required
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
          <Button type="submit" className="w-full">Log in</Button>
        </form>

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
