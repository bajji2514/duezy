'use client';

import { useAuth } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { AuthenticatedLayout } from '@/components/invoicehound/layout/authenticated-layout';
import { DashboardStats } from '@/types';
import { BarChart3, TrendingUp, AlertCircle, CheckCircle, Plus } from 'lucide-react';
import { DashboardSkeleton } from '@/components/invoicehound/ui/skeleton';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const { userId } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetchStats();
    }
  }, [userId]);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthenticatedLayout>
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Welcome back! Here's your invoice overview.
            </p>
          </div>
          <Link href="/invoices/new" className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New Invoice
          </Link>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <DashboardSkeleton />
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Total Outstanding */}
              <div className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Total Outstanding
                    </p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                      {formatCurrency(stats?.totalOutstanding || 0)}
                    </p>
                  </div>
                  <div className="bg-indigo-100 dark:bg-indigo-900/20 p-3 rounded-lg">
                    <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Awaiting payment
                </p>
              </div>

              {/* Overdue Count */}
              <div className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Overdue Invoices
                    </p>
                    <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-2">
                      {stats?.overdueCount || 0}
                    </p>
                  </div>
                  <div className="bg-red-100 dark:bg-red-900/20 p-3 rounded-lg">
                    <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Need immediate attention
                </p>
              </div>

              {/* Paid This Month */}
              <div className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Paid This Month
                    </p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
                      {formatCurrency(stats?.paidThisMonth || 0)}
                    </p>
                  </div>
                  <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  This calendar month
                </p>
              </div>

              {/* Reminders Sent */}
              <div className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Reminders Sent
                    </p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                      {stats?.remindersSentCount || 0}
                    </p>
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  This month
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Quick Actions
                </h2>
                <ul className="space-y-3">
                  <li>
                    <Link href="/invoices" className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium flex items-center gap-2">
                      View All Invoices →
                    </Link>
                  </li>
                  <li>
                    <Link href="/clients" className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium flex items-center gap-2">
                      Manage Clients →
                    </Link>
                  </li>
                  <li>
                    <Link href="/reminders" className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium flex items-center gap-2">
                      Configure Reminders →
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Getting Started
                </h2>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 flex-shrink-0 font-semibold text-xs">
                      1
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      Create your first client
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 flex-shrink-0 font-semibold text-xs">
                      2
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      Create and send an invoice
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 flex-shrink-0 font-semibold text-xs">
                      3
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      Set up automated reminders
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}
      </main>
    </AuthenticatedLayout>
  );
}
