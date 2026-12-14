import { NextResponse } from 'next/server';
import { SESSION_COOKIE, checkPassword, createSession } from '@/lib/auth';
import { assertSameOrigin, getClientIpHash, readJsonBody } from '@/lib/security';
import { rateLimit } from '@/lib/rateLimit';
import { loginSchema } from '@/lib/validation';

export async function POST(request: Request) {
  try {
    if (!assertSameOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const ipHash = getClientIpHash(request);
    const rl = await rateLimit(`login:${ipHash}`, 5, 15 * 60);
    if (!rl.ok) {
      return NextResponse.json(
        { error: 'Too many attempts' },
        { status: 429, headers: { 'Retry-After': String(rl.retryAfter) } }
      );
    }

    const bodyRes = await readJsonBody(request, 4096);
    if (bodyRes.error) {
      return NextResponse.json({ error: bodyRes.error }, { status: bodyRes.status });
    }
    const parsed = loginSchema.safeParse(bodyRes.data);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const role = checkPassword(parsed.data.password);
    if (!role) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = await createSession(role);
    const res = NextResponse.json(
      { role },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 8,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
