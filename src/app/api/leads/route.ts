import { NextResponse } from 'next/server';
import { createLead, getAllLeads } from '@/lib/leadStore';
import { isAdminAuthenticated } from '@/lib/auth';

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const leads = await getAllLeads();
  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { propertyId, propertyTitle, name, phone, email, viewingDate, message } = body;

    if (!name || !phone || !propertyId) {
      return NextResponse.json(
        { error: 'Name, phone, and propertyId are required' },
        { status: 400 }
      );
    }

    const lead = await createLead({
      propertyId: String(propertyId),
      propertyTitle: String(propertyTitle || 'Property Inquiry'),
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: String(email || '').trim(),
      viewingDate: String(viewingDate || ''),
      message: String(message || '').trim(),
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
