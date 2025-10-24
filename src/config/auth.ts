import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '@/models/db';
import { users, sessions, accounts, verificationTokens } from '@/models/schema';

// Type definitions for Better Auth callbacks
interface User {
  email: string;
  id?: string;
  name?: string;
}

interface Account {
  provider: string;
  id?: string;
}

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      users,
      sessions,
      accounts,
      verificationTokens,
    },
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  socialProviders: {
    google: {
      clientId: process.env['GOOGLE_CLIENT_ID']!,
      clientSecret: process.env['GOOGLE_CLIENT_SECRET']!,
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
    },
  },
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ['google'],
    },
  },
  auth: {
    secret: process.env['BETTER_AUTH_SECRET']!,
    baseURL: process.env['BETTER_AUTH_URL'] || 'http://localhost:3000',
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
  },
  callbacks: {
    signIn: async ({ user, account }: { user: User; account: Account | null }) => {
      // Custom logic after sign in
      console.log(`User ${user.email} signed in with ${account?.provider}`);
      return true;
    },
    signUp: async ({ user }: { user: User }) => {
      // Custom logic after sign up
      console.log(`New user ${user.email} signed up`);
      return true;
    },
  },
});

export type Auth = typeof auth;