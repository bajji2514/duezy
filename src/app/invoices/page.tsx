'use client';

import { AuthenticatedLayout } from '@/components/invoicehound/layout/authenticated-layout';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function InvoicesPage() {
  return (
    <AuthenticatedLayout>
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Invoices</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage and track all your invoices.
            </p>
          </div>
          <Link href="/invoices/new" className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New Invoice
          </Link>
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
