import { NextRequest, NextResponse } from 'next/server';
import { getSuggestions } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { profile, todaysMeals, remainingMacros } = await req.json();
    
    if (!profile || !remainingMacros) {
      return NextResponse.json({ error: 'Missing required data' }, { status: 400 });
    }

    const suggestions = await getSuggestions(profile, todaysMeals || [], remainingMacros);

    return NextResponse.json(suggestions);
  } catch (error) {
    console.error('Error generating suggestions:', error);
    return NextResponse.json({ error: 'Failed to generate suggestions' }, { status: 500 });
  }
}
