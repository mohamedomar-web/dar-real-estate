import { NextResponse } from 'next/server';
import { createLead, getLeadsForRole } from '@/lib/leadStore';
import { getSession } from '@/lib/auth';
import { assertSameOrigin, getClientIpHash, readJsonBody } from '@/lib/security';
import { rateLimit } from '@/lib/rateLimit';
import { leadInputSchema } from '@/lib/validation';
import { sendLeadTelegramAlert } from '@/lib/telegram';
import { properties } from '@/data/properties';

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const leads = await getLeadsForRole(session.role);
    return NextResponse.json(
      { leads },
      { headers: { 'Cache-Control': 'no-store, private' } }
    );
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}

export async function POST(request: Request) {
  try {
    if (!assertSameOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const ipHash = getClientIpHash(request);
    const rl = await rateLimit(`lead:${ipHash}`, 5, 10 * 60);
    if (!rl.ok) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429, headers: { 'Retry-After': String(rl.retryAfter) } }
      );
    }

    const bodyRes = await readJsonBody(request, 16384);
    if (bodyRes.error) {
      return NextResponse.json({ error: bodyRes.error }, { status: bodyRes.status });
    }
    const parsed = leadInputSchema.safeParse(bodyRes.data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', fields: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Honeypot triggered: return fake 201 without storing
    if (parsed.data.website && parsed.data.website.trim() !== '') {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    await createLead({
      propertyId: parsed.data.propertyId,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || '',
      viewingDate: parsed.data.viewingDate || '',
      viewingType: parsed.data.viewingType || 'in-person',
      message: parsed.data.message || '',
    });

    const prop = properties.find((p) => p.id === parsed.data.propertyId);
    await sendLeadTelegramAlert({
      propertyTitle: prop ? prop.title.en : parsed.data.propertyId,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      viewingDate: parsed.data.viewingDate,
      viewingType: parsed.data.viewingType,
      message: parsed.data.message,
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}
