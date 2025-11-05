
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { cache } from 'react';
import 'server-only';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key-that-is-at-least-32-chars-long';
const COOKIE_NAME = 'session';

export type SessionPayload = {
  userId: string;
  role: 'admin' | 'editor' | 'viewer';
  iat: number;
  exp: number;
};

export const getSession = cache(async () => {
  const sessionCookie = cookies().get(COOKIE_NAME)?.value;
  if (!sessionCookie) {
    return null;
  }

  try {
    const payload = jwt.verify(sessionCookie, JWT_SECRET) as SessionPayload;
    return payload;
  } catch (error) {
    // Invalid token
    return null;
  }
});

export async function createSession(userId: string, role: 'admin' | 'editor' | 'viewer') {
  const payload = { userId, role };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

  cookies().set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function deleteSession() {
  cookies().delete(COOKIE_NAME);
}
