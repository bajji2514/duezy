import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'InvoiceHound - Invoice Reminder for Freelancers',
  description: 'Stop chasing payments. Let InvoiceHound send automated invoice reminders.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
