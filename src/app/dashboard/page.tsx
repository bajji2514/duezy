'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DashboardStats } from '@/types';
import { BarChart3, TrendingUp, AlertCircle, CheckCircle, Plus } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { userId, isLoaded } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push('/sign-in');
    }
  }, [isLoaded, userId, router]);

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

  if (!isLoaded || isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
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
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                  ${stats?.totalOutstanding.toFixed(2) || '0.00'}
                </p>
              </div>
              <div className="bg-primary-100 dark:bg-primary-900/20 p-3 rounded-lg">
                <BarChart3 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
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
                <p className="text-3xl font-bold text-danger-600 dark:text-danger-400 mt-2">
                  {stats?.overdueCount || 0}
                </p>
              </div>
              <div className="bg-danger-100 dark:bg-danger-900/20 p-3 rounded-lg">
                <AlertCircle className="w-6 h-6 text-danger-600 dark:text-danger-400" />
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
                <p className="text-3xl font-bold text-success-600 dark:text-success-400 mt-2">
                  ${stats?.paidThisMonth.toFixed(2) || '0.00'}
                </p>
              </div>
              <div className="bg-success-100 dark:bg-success-900/20 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-success-600 dark:text-success-400" />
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
                <Link href="/invoices" className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium flex items-center gap-2">
                  View All Invoices →
                </Link>
              </li>
              <li>
                <Link href="/clients" className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium flex items-center gap-2">
                  Manage Clients →
                </Link>
              </li>
              <li>
                <Link href="/settings/reminders" className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium flex items-center gap-2">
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
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex-shrink-0 font-semibold text-xs">
                  1
                </span>
                <span className="text-slate-700 dark:text-slate-300">
                  Create your first client
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex-shrink-0 font-semibold text-xs">
                  2
                </span>
                <span className="text-slate-700 dark:text-slate-300">
                  Create and send an invoice
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex-shrink-0 font-semibold text-xs">
                  3
                </span>
                <span className="text-slate-700 dark:text-slate-300">
                  Set up automated reminders
                </span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
