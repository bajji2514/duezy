'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  BarChart3, 
  FileText, 
  Users, 
  Bell, 
  PieChart, 
  Settings,
  Zap,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { name: 'Invoices', href: '/invoices', icon: FileText },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Reminders', href: '/reminders', icon: Bell },
  { name: 'Reports', href: '/reports', icon: PieChart },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:flex md:flex-col fixed left-0 top-0 h-screen bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-all duration-300 z-40',
          isOpen ? 'w-64' : 'w-20'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 dark:border-slate-700">
          {isOpen && (
            <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
              <Zap className="w-6 h-6 text-indigo-600" />
              <span className="text-slate-900 dark:text-white">InvoiceHound</span>
            </Link>
          )}
          {!isOpen && (
            <Link href="/dashboard">
              <Zap className="w-6 h-6 text-indigo-600" />
            </Link>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            {isOpen ? (
              <ChevronDown className="w-4 h-4 text-slate-600 dark:text-slate-400 rotate-90" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-600 dark:text-slate-400" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors whitespace-nowrap',
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span className="text-sm font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Upgrade CTA */}
        <div className="px-3 py-4 border-t border-slate-200 dark:border-slate-700">
          <Link
            href="/upgrade"
            className={cn(
              'flex items-center gap-3 px-3 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors',
              !isOpen && 'justify-center'
            )}
          >
            <ArrowUpRight className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="text-sm">Upgrade</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay + Toggle */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 z-30">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
          <Zap className="w-6 h-6 text-indigo-600" />
          <span className="text-slate-900 dark:text-white">InvoiceHound</span>
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-around z-30">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors',
                active
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-600 dark:text-slate-400'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium hidden">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
