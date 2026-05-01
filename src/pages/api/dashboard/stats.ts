import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import type { DashboardStats } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user by clerk ID
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Get total outstanding
    const outstandingInvoices = await prisma.invoice.findMany({
      where: {
        userId: user.id,
        status: { in: ['SENT', 'OVERDUE'] },
      },
      select: { amount: true },
    });

    const totalOutstanding = outstandingInvoices.reduce(
      (sum, inv) => sum + parseFloat(inv.amount.toString()),
      0
    );

    // Get overdue count
    const overdueCount = await prisma.invoice.count({
      where: {
        userId: user.id,
        status: 'OVERDUE',
        dueDate: { lt: now },
      },
    });

    // Get paid this month
    const paidThisMonth = await prisma.invoice.findMany({
      where: {
        userId: user.id,
        status: 'PAID',
        paidAt: {
          gte: startOfMonth,
          lte: now,
        },
      },
      select: { amount: true },
    });

    const paidThisMonthTotal = paidThisMonth.reduce(
      (sum, inv) => sum + parseFloat(inv.amount.toString()),
      0
    );

    // Get reminders sent count this month
    const remindersSentCount = await prisma.reminder.count({
      where: {
        invoice: { userId: user.id },
        sentAt: {
          gte: startOfMonth,
          lte: now,
        },
      },
    });

    // Calculate average payment days
    const paidInvoices = await prisma.invoice.findMany({
      where: {
        userId: user.id,
        status: 'PAID',
        paidAt: { not: null },
      },
      select: {
        issueDate: true,
        paidAt: true,
      },
    });

    let averagePaymentDays = 0;
    if (paidInvoices.length > 0) {
      const totalDays = paidInvoices.reduce((sum, inv) => {
        if (!inv.paidAt) return sum;
        const days = Math.floor(
          (inv.paidAt.getTime() - inv.issueDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        return sum + days;
      }, 0);
      averagePaymentDays = Math.round(totalDays / paidInvoices.length);
    }

    // Calculate total revenue
    const allPaidInvoices = await prisma.invoice.findMany({
      where: {
        userId: user.id,
        status: 'PAID',
      },
      select: { amount: true },
    });

    const totalRevenue = allPaidInvoices.reduce(
      (sum, inv) => sum + parseFloat(inv.amount.toString()),
      0
    );

    const stats: DashboardStats = {
      totalOutstanding,
      overdueCount,
      paidThisMonth: paidThisMonthTotal,
      remindersSentCount,
      totalRevenue,
      averagePaymentDays,
    };

    return NextResponse.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
