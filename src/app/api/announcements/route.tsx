import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Announcement from '@/lib/models/Announcement';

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
    
    const announcements = await Announcement.find({
      $or: [
        { branch: targetBranch },
        { branch: 'All' },
      ],
      isActive: true,
    }).sort('-createdAt');
    
    return NextResponse.json({ announcements });
    
  } catch (error) {
    console.error('Get announcements error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}