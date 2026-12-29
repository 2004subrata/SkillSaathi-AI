import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import PageContainer from '../components/common/PageContainer';
import Input from '@/components/ui/input';
import Select from '@/components/ui/select';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { value: 'student', label: 'I am a student' },
  { value: 'parent', label: 'I am a parent / guardian' },
  { value: 'counsellor', label: 'I am a counsellor' },
];

export default function Register() {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      await register(data);
      navigate('/onboarding');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-text-primary">Create your profile</h1>
          <p className="mt-1 text-sm text-text-secondary">
            One profile for you — and the people who help you decide.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 p-2 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            type="text"
            name="name"
            label="Full name"
            placeholder="Your name"
            autoComplete="name"
            required
          />
          <Input
            type="email"
            name="email"
            label="Email address"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          <Input
            type="tel"
            name="phone"
            label="Phone (optional)"
            placeholder="+91 98765 43210"
            autoComplete="tel"
          />
          <Select name="role" label="I am joining as" defaultValue="student">
            {ROLES.map((r) => (
              <Select.Item key={r.value} value={r.value}>
                {r.label}
              </Select.Item>
            ))}
          </Select>
          <Input
            type="password"
            name="password"
            label="Password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            required
          />
          <label className="flex items-start gap-2.5 text-sm text-text-secondary">
            <input
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 rounded border-border text-primary-blue focus:ring-primary-blue/30"
            />
            I agree to the terms of use.
          </label>
          <Button type="submit" className="w-full">Create account</Button>
        </form>

        <div className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary-blue hover:underline">
            Log in
          </Link>
        </div>
      </Card>
    </PageContainer>
  );
}
