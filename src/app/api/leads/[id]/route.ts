import { NextResponse } from 'next/server';
import { updateLeadStatus, type LeadStatus } from '@/lib/leadStore';
import { isAdminAuthenticated } from '@/lib/auth';

const VALID_STATUSES: LeadStatus[] = ['new', 'contacted', 'viewing', 'closed'];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const status = body.status as LeadStatus;

  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  const updated = await updateLeadStatus(id, status);
  if (!updated) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
  }

  return NextResponse.json({ lead: updated });
}
