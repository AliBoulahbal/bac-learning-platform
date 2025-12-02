import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import Token from '@/lib/models/Token';
import Contract from '@/lib/models/Contract';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const { deviceId, soldToken } = await request.json();
    
    // Validation
    if (!deviceId || !soldToken) {
      return NextResponse.json(
        { status: 'BAD REQUEST' },
        { status: 400 }
      );
    }
    
    // Vérifier le format du token
    if (soldToken.length !== 8 && soldToken.length !== 10) {
      return NextResponse.json(
        { status: 'INVALID SOLD TOKEN' },
        { status: 400 }
      );
    }
    
    // Vérifier si le token existe
    const token = await Token.findOne({ 
      soldToken: soldToken.toUpperCase() 
    });
    
    if (!token) {
      return NextResponse.json(
        { status: 'INVALID SOLD TOKEN' },
        { status: 400 }
      );
    }
    
    // Vérifier si le token est déjà utilisé
    if (token.isConsumed) {
      if (token.deviceId === deviceId) {
        return NextResponse.json(
          { status: 'ALREADY HAVE AN ACCOUNT' },
          { status: 400 }
        );
      }
      return NextResponse.json(
        { status: 'INVALID SOLD TOKEN' },
        { status: 400 }
      );
    }
    
    // Vérifier si le token a expiré
    if (token.expiresAt && new Date() > token.expiresAt) {
      return NextResponse.json(
        { status: 'EXPIRED CONTRACT' },
        { status: 400 }
      );
    }
    
    // Vérifier si l'utilisateur existe déjà avec ce deviceId
    const existingUser = await User.findOne({ deviceId });
    if (existingUser) {
      return NextResponse.json(
        { status: 'ALREADY HAVE AN ACCOUNT' },
        { status: 400 }
      );
    }
    
    // Créer l'utilisateur
    const user = await User.create({
      deviceId,
      soldToken: soldToken.toUpperCase(),
      isTokenConsumed: true,
      branch: 'General',
      userType: 1,
    });
    
    // Marquer le token comme consommé
    token.deviceId = deviceId;
    token.isConsumed = true;
    token.consumedAt = new Date();
    await token.save();
    
    // Créer le contrat
    const contractEndDate = new Date();
    contractEndDate.setFullYear(contractEndDate.getFullYear() + 1); // 1 an
    
    const contract = await Contract.create({
      userId: user._id,
      tokenId: token._id,
      endDate: contractEndDate,
    });
    
    // Mettre à jour l'utilisateur avec le contrat
    user.contractEndDate = contractEndDate;
    user.isContractActive = true;
    await user.save();
    
    return NextResponse.json({
      status: 'CREATED',
      userInfo: `#${user.firstName}#${user.lastName}#${user.branch}#${user.userType}`
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}