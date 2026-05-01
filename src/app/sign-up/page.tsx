'use client';

import { SignUp } from '@clerk/nextjs';
import { dark } from '@clerk/themes';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <SignUp
          appearance={{
            baseTheme: typeof window !== 'undefined' && document.documentElement.classList.contains('dark') ? dark : undefined,
            elements: {
              formButtonPrimary: 'btn-primary w-full',
              formFieldInput: 'input-field',
              formFieldLabel: 'label-text',
              dividerLine: 'bg-slate-200 dark:bg-slate-700',
              dividerText: 'text-slate-500 dark:text-slate-400',
              socialButtonsBlockButton: 'btn-secondary w-full',
              card: 'card',
            },
          }}
          redirectUrl="/onboarding"
        />
      </div>
    </div>
  );
}
