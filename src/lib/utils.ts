import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes intelligently
 * Prevents conflicting Tailwind classes from appearing in final output
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency with locale awareness
 * Examples: $1,234.56 (USD), ₹12,34,567 (INR)
 */
export function formatCurrency(
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format date with locale awareness
 */
export function formatDate(
  date: Date | string,
  locale: string = 'en-US',
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, options || {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d);
}

/**
 * Calculate days between two dates
 */
export function daysBetween(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
}

/**
 * Check if a date is overdue
 */
export function isOverdue(dueDate: Date): boolean {
  return new Date() > new Date(dueDate);
}

/**
 * Generate a random ID (shorter than uuid, but safe for URLs)
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

/**
 * Truncate text to a maximum length
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Convert cents to dollars (or other currency minor units)
 */
export function centsToUnit(cents: number): number {
  return cents / 100;
}

/**
 * Convert dollars to cents (or other currency major to minor units)
 */
export function unitToCents(units: number): number {
  return Math.round(units * 100);
}

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Get invoice status color
 */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    DRAFT: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
    SENT: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400',
    OVERDUE: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
    PAID: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
    CANCELLED: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400',
  };
  return colors[status] || colors.DRAFT;
}

/**
 * Get invoice status badge text
 */
export function getStatusBadgeText(status: string): string {
  const texts: Record<string, string> = {
    DRAFT: 'Draft',
    SENT: 'Sent',
    OVERDUE: 'Overdue',
    PAID: 'Paid',
    CANCELLED: 'Cancelled',
  };
  return texts[status] || status;
}

/**
 * Debounce function for search and API calls
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
) {
  let timeoutId: NodeJS.Timeout;
  
  return function debounced(...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}
