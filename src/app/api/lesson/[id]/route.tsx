import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Content from '@/lib/models/Content';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { msg: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    await connectDB();
    
    const { id } = params;
    const body = await request.json();
    const lessonId = body?.lessonId;
    
    const targetLessonId = id || lessonId;
    
    if (!targetLessonId) {
      return NextResponse.json(
        { msg: 'Lesson ID is required' },
        { status: 400 }
      );
    }
    
    const content = await Content.find({
      lessonId: targetLessonId,
    }).sort('order');
    
    return NextResponse.json({ content });
    
  } catch (error) {
    console.error('Get lesson content error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}