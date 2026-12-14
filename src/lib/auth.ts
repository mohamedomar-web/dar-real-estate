import 'server-only';
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'dar_session';
export type SessionRole = 'owner' | 'demo';

const globalForAuth = globalThis as unknown as {
  __darDevSecret?: Uint8Array;
  __darDevSecretWarned?: boolean;
};

function getSessionSecret(): Uint8Array {
  const envSecret = process.env.SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) {
    return new TextEncoder().encode(envSecret);
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET environment variable is required in production.');
  }

  if (!globalForAuth.__darDevSecret) {
    globalForAuth.__darDevSecret = crypto.randomBytes(48);
    if (!globalForAuth.__darDevSecretWarned) {
      globalForAuth.__darDevSecretWarned = true;
      console.warn('[auth] SESSION_SECRET not set; using ephemeral dev secret.');
    }
  }
  return globalForAuth.__darDevSecret;
}

function sha256(value: string): Buffer {
  return crypto.createHash('sha256').update(value).digest();
}

function safeEqual(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256(a), sha256(b));
}

export function checkPassword(input: string): SessionRole | null {
  const adminPass = process.env.ADMIN_PASSWORD;
  if (adminPass && adminPass.length > 0 && safeEqual(input, adminPass)) {
    return 'owner';
  }

  const demoPass = process.env.DEMO_PASSWORD || 'demo1234';
  if (safeEqual(input, demoPass)) {
    return 'demo';
  }

  return null;
}

export async function createSession(role: SessionRole): Promise<string> {
  return new SignJWT({ role })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(getSessionSecret());
}

export async function getSession(): Promise<{ role: SessionRole } | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getSessionSecret(), {
      algorithms: ['HS256'],
    });

    if (payload.role === 'owner' || payload.role === 'demo') {
      return { role: payload.role };
    }
    return null;
  } catch {
    return null;
  }
}
