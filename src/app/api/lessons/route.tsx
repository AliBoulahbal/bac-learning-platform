import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Lesson from '@/lib/models/Lesson';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.branch) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    await connectDB();
    
    const { branch, subject, unit } = await request.json();
    
    // Utiliser la branche de la session si non fournie
    const targetBranch = branch || session.user.branch;
    
    if (!targetBranch || !subject || !unit) {
      return NextResponse.json(
        { error: 'Branch, subject, and unit are required' },
        { status: 400 }
      );
    }
    
    const lessons = await Lesson.find({
      branch: targetBranch,
      subject,
      unit,
      isPublished: true,
    }).sort('order');
    
    return NextResponse.json(lessons);
    
  } catch (error) {
    console.error('Get lessons error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}