'use client';

import { useAuth } from '@clerk/nextjs';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { CheckCircle, ArrowRight, Zap, BarChart3, Bell, CreditCard } from 'lucide-react';

export default function LandingPage() {
  const { isLoaded, userId } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && userId) {
      router.push('/dashboard');
    }
  }, [isLoaded, userId, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-primary-600" />
            <span className="font-bold text-xl text-slate-900 dark:text-white">InvoiceHound</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition">
              Features
            </a>
            <a href="#pricing" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition">
              Pricing
            </a>
            <Link href="/sign-in" className="btn-secondary">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Stop chasing payments.
            <br />
            Let InvoiceHound do it.
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            Automated invoice reminders, payment tracking, and beautiful client portals. Never lose a payment again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sign-up" className="btn-primary py-3 px-8 text-lg inline-flex items-center gap-2">
              Start Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/sign-in" className="btn-secondary py-3 px-8 text-lg">
              Sign In
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <section id="features" className="grid md:grid-cols-3 gap-8 my-24">
          <div className="card">
            <Bell className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Automated Reminders
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Send email and SMS reminders automatically. Configure when and how often.
            </p>
          </div>

          <div className="card">
            <BarChart3 className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Live Dashboard
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              See at a glance: outstanding invoices, overdue count, and payment trends.
            </p>
          </div>

          <div className="card">
            <CreditCard className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Client Portal
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Share a payment link. Clients pay via Stripe. You get notified instantly.
            </p>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="my-24">
          <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Simple, Transparent Pricing
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Tier */}
            <div className="card border-2 border-slate-200 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Free</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Always free to start</p>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                $0<span className="text-lg font-normal text-slate-600 dark:text-slate-400">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">5 invoices/month</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">3 clients</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Email reminders only</span>
                </li>
              </ul>
              <button className="btn-secondary w-full">Get Started</button>
            </div>

            {/* Pro Tier */}
            <div className="card border-2 border-primary-600 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Pro</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">For growing freelancers</p>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                $9<span className="text-lg font-normal text-slate-600 dark:text-slate-400">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Unlimited invoices</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Unlimited clients</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Email + SMS reminders</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Client payment portal</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">PDF export</span>
                </li>
              </ul>
              <button className="btn-primary w-full">Start Free Trial</button>
            </div>

            {/* Business Tier */}
            <div className="card border-2 border-slate-200 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Business</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">For agencies & teams</p>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                $29<span className="text-lg font-normal text-slate-600 dark:text-slate-400">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Everything in Pro</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Custom branding</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Team members (up to 5)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Advanced reports & CSV</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">Priority support</span>
                </li>
              </ul>
              <button className="btn-secondary w-full">Learn More</button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-center text-slate-600 dark:text-slate-400">
            &copy; 2024 InvoiceHound. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
