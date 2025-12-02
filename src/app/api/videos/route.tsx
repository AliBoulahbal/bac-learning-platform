import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Content from '@/lib/models/Content';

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
    
    const { branch } = await request.json();
    
    const targetBranch = branch || session.user.branch;
    
    if (!targetBranch) {
      return NextResponse.json(
        { msg: 'Branch is required' },
        { status: 400 }
      );
    }
    
    const videos = await Content.find({
      type: 'video',
      branch: targetBranch,
    }).sort('order');
    
    return NextResponse.json({ Videos: videos });
    
  } catch (error) {
    console.error('Get videos error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}