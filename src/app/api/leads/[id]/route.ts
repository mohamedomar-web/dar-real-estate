import { NextResponse } from 'next/server';
import { updateLeadStatus } from '@/lib/leadStore';
import { getSession } from '@/lib/auth';
import { assertSameOrigin, getClientIpHash, readJsonBody } from '@/lib/security';
import { rateLimit } from '@/lib/rateLimit';
import { leadStatusSchema } from '@/lib/validation';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!assertSameOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const ipHash = getClientIpHash(request);
    const rl = await rateLimit(`patch:${ipHash}`, 30, 5 * 60);
    if (!rl.ok) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429, headers: { 'Retry-After': String(rl.retryAfter) } }
      );
    }

    const { id } = await params;
    const bodyRes = await readJsonBody(request, 4096);
    if (bodyRes.error) {
      return NextResponse.json({ error: bodyRes.error }, { status: bodyRes.status });
    }
    const statusVal =
      typeof bodyRes.data === 'object' && bodyRes.data !== null && 'status' in bodyRes.data
        ? (bodyRes.data as { status?: unknown }).status
        : undefined;
    const parsed = leadStatusSchema.safeParse(statusVal);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const updated = await updateLeadStatus(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}
