import { NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/lib/auth';
import { assertSameOrigin } from '@/lib/security';

export async function POST(request: Request) {
  try {
    if (!assertSameOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const res = NextResponse.json(
      { ok: true },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
    res.cookies.set(SESSION_COOKIE, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 0,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
