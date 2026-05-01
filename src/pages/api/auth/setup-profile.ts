import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { profileSchema } from '@/lib/validations';

export async function POST(request: NextRequest) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validatedData = profileSchema.parse(body);

    // Get the user's email from Clerk
    const clerkUser = await auth();
    
    // Create or update user in database
    const user = await prisma.user.upsert({
      where: { clerkId: userId },
      update: {
        businessName: validatedData.businessName,
        businessAddress: validatedData.businessAddress,
        preferredCurrency: validatedData.preferredCurrency,
      },
      create: {
        clerkId: userId,
        email: clerkUser.sessionClaims?.email || '',
        businessName: validatedData.businessName,
        businessAddress: validatedData.businessAddress,
        preferredCurrency: validatedData.preferredCurrency,
      },
    });

    // Initialize reminder preferences if they don't exist
    await prisma.reminderPreference.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        reminder1DaysBefore: 3,
        reminder2OnDueDate: true,
        reminder3DaysAfter: 7,
        reminderFrequency: 7,
        reminderTone: 'PROFESSIONAL',
        emailEnabled: true,
        smsEnabled: false,
      },
    });

    // Initialize free subscription
    await prisma.subscription.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        plan: 'FREE',
        status: 'ACTIVE',
      },
    });

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Setup profile error:', error);
    return NextResponse.json(
      { error: 'Failed to setup profile' },
      { status: 500 }
    );
  }
}
