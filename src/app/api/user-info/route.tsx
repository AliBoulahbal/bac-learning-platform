import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.deviceId) {
      return NextResponse.json(
        { msg: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    await connectDB();
    
    const { firstName, lastName, branch } = await request.json();
    
    if (!firstName || !lastName || !branch) {
      return NextResponse.json(
        { msg: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    const user = await User.findOneAndUpdate(
      { deviceId: session.user.deviceId },
      {
        firstName,
        lastName,
        branch,
        updatedAt: new Date(),
      },
      { new: true }
    );
    
    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      deviceId: user.deviceId,
      userid: user.userId,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      otp: user.otp,
      branch: user.branch,
      createdAt: user.createdAt,
    });
    
  } catch (error) {
    console.error('Update user error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}