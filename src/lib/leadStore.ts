import 'server-only';
import mongoose, { Schema, model, models } from 'mongoose';
import type { SessionRole } from '@/lib/auth';

export type LeadStatus = 'new' | 'contacted' | 'viewing' | 'closed';

export interface Lead {
  id: string;
  propertyId: string;
  name: string;
  phone: string;
  email: string;
  viewingDate: string;
  viewingType?: 'in-person' | 'video';
  message: string;
  status: LeadStatus;
  createdAt: string;
  isSample: boolean;
}

mongoose.set('sanitizeFilter', true);

const seedLeads: Omit<Lead, 'id'>[] = [
  {
    propertyId: 'prop-01',
    name: 'فيصل العتيبي',
    phone: '+971 50 321 4455',
    email: 'faisal@example.com',
    viewingDate: '2026-12-18',
    message: 'أرغب في معاينة الشقة هذا الأسبوع.',
    status: 'new',
    createdAt: '2026-12-14T10:15:00Z',
    isSample: true,
  },
  {
    propertyId: 'prop-02',
    name: 'Alexander Reed',
    phone: '+971 52 889 1200',
    email: 'a.reed@example.com',
    viewingDate: '2026-12-20',
    message: 'Interested in private viewing and payment schedule.',
    status: 'viewing',
    createdAt: '2026-12-13T14:30:00Z',
    isSample: true,
  },
  {
    propertyId: 'prop-03',
    name: 'مريم الكتبي',
    phone: '+971 55 901 7732',
    email: 'mariam@example.com',
    viewingDate: '2026-12-19',
    message: 'هل يوجد مرونة في السعر عند الدفع النقدي؟',
    status: 'contacted',
    createdAt: '2026-12-12T09:00:00Z',
    isSample: true,
  },
  {
    propertyId: 'prop-05',
    name: 'Dr. Hisham Mansour',
    phone: '+971 50 442 1980',
    email: 'hisham@example.com',
    viewingDate: '2026-12-16',
    message: 'Looking to relocate family in January.',
    status: 'closed',
    createdAt: '2026-12-10T16:45:00Z',
    isSample: true,
  },
  {
    propertyId: 'prop-06',
    name: 'أحمد السويدي',
    phone: '+971 56 112 3344',
    email: 'ahmed.s@example.com',
    viewingDate: '2026-12-17',
    message: 'أبحث عن إيجار سنوي بشيكين.',
    status: 'viewing',
    createdAt: '2026-12-11T11:20:00Z',
    isSample: true,
  },
  {
    propertyId: 'prop-04',
    name: 'Claire Bennett',
    phone: '+971 58 700 4411',
    email: 'claire.b@example.com',
    viewingDate: '',
    message: 'Please share floor plan and service charges.',
    status: 'contacted',
    createdAt: '2026-12-09T08:10:00Z',
    isSample: true,
  },
  {
    propertyId: 'prop-08',
    name: 'يوسف الزهراني',
    phone: '+966 50 551 9920',
    email: 'yousef@example.com',
    viewingDate: '',
    message: 'أرغب في تفاصيل خطة السداد 60/40.',
    status: 'new',
    createdAt: '2026-12-14T07:50:00Z',
    isSample: true,
  },
  {
    propertyId: 'prop-14',
    name: 'Elena Rostova',
    phone: '+971 50 998 2211',
    email: 'elena@example.com',
    viewingDate: '2026-12-22',
    message: 'Would like to schedule a sunset viewing.',
    status: 'closed',
    createdAt: '2026-12-08T17:05:00Z',
    isSample: true,
  },
];

const globalForLeads = globalThis as unknown as {
  __darLeads?: Lead[];
  __darMongoPromise?: Promise<typeof mongoose> | null;
};

if (!globalForLeads.__darLeads) {
  globalForLeads.__darLeads = seedLeads.map((item, idx) => ({
    ...item,
    id: `lead-${idx + 1}`,
  }));
}

const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

const LeadSchema = new Schema(
  {
    propertyId: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: '' },
    viewingDate: { type: String, default: '' },
    viewingType: { type: String, enum: ['in-person', 'video'], default: 'in-person' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'viewing', 'closed'],
      default: 'new',
    },
    isSample: { type: Boolean, default: false },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + NINETY_DAYS_MS),
    },
  },
  { timestamps: true }
);
LeadSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const LeadModel = models.Lead || model('Lead', LeadSchema);

export async function ensureMongo(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return false;

  if (mongoose.connection.readyState === 1) return true;

  if (!globalForLeads.__darMongoPromise) {
    globalForLeads.__darMongoPromise = mongoose.connect(uri, {
      dbName: 'dar',
      serverSelectionTimeoutMS: 5000,
    });
  }

  try {
    await globalForLeads.__darMongoPromise;
    return true;
  } catch (err) {
    globalForLeads.__darMongoPromise = null;
    throw err;
  }
}

function maskPhone(phone: string): string {
  const trimmed = phone.trim();
  if (trimmed.length <= 4) return '****';
  const start = trimmed.slice(0, Math.min(7, trimmed.length - 2));
  const end = trimmed.slice(-2);
  return `${start} *** **${end}`;
}

function maskEmail(email: string): string {
  if (!email) return '';
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  return `${local.slice(0, 1)}***@${domain}`;
}

export function maskLead(lead: Lead): Lead {
  return {
    ...lead,
    phone: maskPhone(lead.phone),
    email: maskEmail(lead.email),
    message:
      lead.message.length > 40 ? `${lead.message.slice(0, 40)}…` : lead.message,
  };
}

export async function getAllLeads(): Promise<Lead[]> {
  if (await ensureMongo()) {
    const count = await LeadModel.countDocuments();
    if (count === 0) {
      await LeadModel.insertMany(seedLeads);
    }
    const docs = await LeadModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      propertyId: String(d.propertyId),
      name: String(d.name),
      phone: String(d.phone),
      email: String(d.email ?? ''),
      viewingDate: String(d.viewingDate ?? ''),
      message: String(d.message ?? ''),
      status: (d.status as LeadStatus) || 'new',
      createdAt: d.createdAt
        ? new Date(d.createdAt).toISOString()
        : new Date().toISOString(),
      isSample: Boolean(d.isSample),
    }));
  }

  return [...(globalForLeads.__darLeads ?? [])].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getLeadsForRole(role: SessionRole): Promise<Lead[]> {
  const leads = await getAllLeads();
  return role === 'owner' ? leads : leads.map(maskLead);
}

export async function createLead(
  input: Omit<Lead, 'id' | 'status' | 'createdAt' | 'isSample'>
): Promise<Lead> {
  if (await ensureMongo()) {
    const doc = await LeadModel.create({
      ...input,
      status: 'new',
      isSample: false,
    });
    return {
      id: String(doc._id),
      propertyId: doc.propertyId,
      name: doc.name,
      phone: doc.phone,
      email: doc.email ?? '',
      viewingDate: doc.viewingDate ?? '',
      message: doc.message ?? '',
      status: 'new',
      createdAt: new Date(doc.createdAt).toISOString(),
      isSample: false,
    };
  }

  const newLead: Lead = {
    ...input,
    id: `lead-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
    isSample: false,
  };
  globalForLeads.__darLeads = [newLead, ...(globalForLeads.__darLeads ?? [])];
  return newLead;
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<Lead | null> {
  if (await ensureMongo()) {
    if (!mongoose.isValidObjectId(id)) return null;
    const doc = await LeadModel.findByIdAndUpdate(id, { status }, { new: true }).lean();
    if (!doc) return null;
    return {
      id: String(doc._id),
      propertyId: String(doc.propertyId),
      name: String(doc.name),
      phone: String(doc.phone),
      email: String(doc.email ?? ''),
      viewingDate: String(doc.viewingDate ?? ''),
      message: String(doc.message ?? ''),
      status: doc.status as LeadStatus,
      createdAt: doc.createdAt
        ? new Date(doc.createdAt).toISOString()
        : new Date().toISOString(),
      isSample: Boolean(doc.isSample),
    };
  }

  const list = globalForLeads.__darLeads ?? [];
  const idx = list.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], status };
  return list[idx];
}
