import { NextRequest, NextResponse } from 'next/server';
import { getWeeklySummary } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { weekLogs, profile } = await req.json();
    
    if (!profile || !weekLogs) {
      return NextResponse.json({ error: 'Missing required data' }, { status: 400 });
    }

    const summary = await getWeeklySummary(weekLogs, profile);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Error generating summary:', error);
    return NextResponse.json({ error: 'Failed to generate summary' }, { status: 500 });
  }
}
