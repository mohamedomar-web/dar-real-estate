import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getAdminPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = String(body.password || '');

    if (password !== getAdminPassword()) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, 'authenticated', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
