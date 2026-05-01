'use client';

import { AuthenticatedLayout } from '@/components/invoicehound/layout/authenticated-layout';

export default function UpgradePage() {
  return (
    <AuthenticatedLayout>
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Upgrade Plan</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Choose the perfect plan for your business.
            </p>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card text-center">
          <p className="text-slate-600 dark:text-slate-400">
            Coming soon...
          </p>
        </div>
      </main>
    </AuthenticatedLayout>
  );
}
