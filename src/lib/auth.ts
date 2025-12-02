import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        deviceId: { label: 'Device ID', type: 'text' },
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        await connectDB();
        
        let user;
        
        if (credentials?.deviceId) {
          user = await User.findOne({ deviceId: credentials.deviceId });
        } else if (credentials?.email) {
          user = await User.findOne({ email: credentials.email.toLowerCase() });
        }
        
        if (!user) {
          throw new Error('User not found');
        }
        
        return {
          id: user._id.toString(),
          deviceId: user.deviceId,
          name: `${user.firstName} ${user.lastName}`.trim() || user.deviceId,
          email: user.email || `${user.deviceId}@bac-learning.com`,
          image: user.image,
          role: user.userType.toString(),
          branch: user.branch,
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.deviceId = user.deviceId;
        token.role = user.role;
        token.branch = user.branch;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.deviceId = token.deviceId as string;
        session.user.role = token.role as string;
        session.user.branch = token.branch as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/login',
    signUp: '/auth/register',
    error: '/auth/error',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET,
};