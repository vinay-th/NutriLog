import { NextRequest, NextResponse } from 'next/server';
import { analyzeNutrition } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { description } = await req.json();
    if (!description) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    const nutrition = await analyzeNutrition(description);

    return NextResponse.json(nutrition);
  } catch (error) {
    console.error('Error analyzing meal:', error);
    return NextResponse.json({ error: 'Failed to analyze meal' }, { status: 500 });
  }
}
