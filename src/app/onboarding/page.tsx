'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@clerk/nextjs';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight } from 'lucide-react';

const onboardingSchema = z.object({
  businessName: z.string().optional(),
  businessAddress: z.string().optional(),
  preferredCurrency: z.string().optional().default('USD'),
});

type OnboardingFormData = z.infer<typeof onboardingSchema>;

export default function OnboardingPage() {
  const { userId, isLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
  });

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push('/sign-up');
    }
  }, [isLoaded, userId, router]);

  const onSubmit = async (data: OnboardingFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/setup-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to complete onboarding');
      }

      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="card max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Welcome, {user?.firstName}!
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Let's set up your business profile. You can update these anytime.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="rounded-lg bg-danger-50 dark:bg-danger-900/20 p-4 text-danger-700 dark:text-danger-400">
                {error}
              </div>
            )}

            <div>
              <label className="label-text">Business Name</label>
              <input
                type="text"
                placeholder="Your business name"
                {...register('businessName')}
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Business Address</label>
              <textarea
                placeholder="Your business address"
                {...register('businessAddress')}
                className="input-field resize-none"
                rows={3}
              />
            </div>

            <div>
              <label className="label-text">Preferred Currency</label>
              <select
                {...register('preferredCurrency')}
                className="input-field"
              >
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="INR">INR - Indian Rupee</option>
                <option value="AUD">AUD - Australian Dollar</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? 'Setting up...' : 'Continue'} <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              className="btn-secondary w-full py-3"
            >
              Skip for now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
