import mongoose, { Schema, model, models } from 'mongoose';

export type LeadStatus = 'new' | 'contacted' | 'viewing' | 'closed';

export interface Lead {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  phone: string;
  email: string;
  viewingDate: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
}

const seedLeads: Lead[] = [
  {
    id: 'lead-1',
    propertyId: 'prop-01',
    propertyTitle: 'شقة فاخرة 3 غرف نوم بإطلالة بانورامية على المارينا',
    name: 'فيصل العتيبي',
    phone: '+971 50 321 4455',
    email: 'faisal@example.com',
    viewingDate: '2026-12-18',
    message: 'أرغب في معاينة الشقة هذا الأسبوع.',
    status: 'new',
    createdAt: '2026-12-14T10:15:00Z',
  },
  {
    id: 'lead-2',
    propertyId: 'prop-02',
    propertyTitle: 'Signature 5BR Beachfront Villa in Palm Jumeirah',
    name: 'Alexander Reed',
    phone: '+971 52 889 1200',
    email: 'a.reed@example.com',
    viewingDate: '2026-12-20',
    message: 'Interested in private viewing and payment schedule.',
    status: 'viewing',
    createdAt: '2026-12-13T14:30:00Z',
  },
  {
    id: 'lead-3',
    propertyId: 'prop-03',
    propertyTitle: 'بنتهاوس 4 غرف نوم مطل على برج خليفة',
    name: 'مريم الكتبي',
    phone: '+971 55 901 7732',
    email: 'mariam@example.com',
    viewingDate: '2026-12-19',
    message: 'هل يوجد مرونة في السعر عند الدفع النقدي؟',
    status: 'contacted',
    createdAt: '2026-12-12T09:00:00Z',
  },
  {
    id: 'lead-4',
    propertyId: 'prop-05',
    propertyTitle: 'Contemporary 5BR Villa on Saadiyat Island',
    name: 'Dr. Hisham Mansour',
    phone: '+971 50 442 1980',
    email: 'hisham@example.com',
    viewingDate: '2026-12-16',
    message: 'Looking to relocate family in January.',
    status: 'closed',
    createdAt: '2026-12-10T16:45:00Z',
  },
  {
    id: 'lead-5',
    propertyId: 'prop-06',
    propertyTitle: 'شقة 2 غرفتين نوم مطلة على قناة دبي المائية',
    name: 'أحمد السويدي',
    phone: '+971 56 112 3344',
    email: 'ahmed.s@example.com',
    viewingDate: '2026-12-17',
    message: 'أبحث عن إيجار سنوي بشيكين.',
    status: 'viewing',
    createdAt: '2026-12-11T11:20:00Z',
  },
  {
    id: 'lead-6',
    propertyId: 'prop-04',
    propertyTitle: 'Family 4BR Townhouse in Arabian Ranches',
    name: 'Claire Bennett',
    phone: '+971 58 700 4411',
    email: 'claire.b@example.com',
    viewingDate: '',
    message: 'Please share floor plan and service charges.',
    status: 'contacted',
    createdAt: '2026-12-09T08:10:00Z',
  },
  {
    id: 'lead-7',
    propertyId: 'prop-08',
    propertyTitle: 'استوديو عصري في قرية جميرا الدائرية (قيد الإنشاء)',
    name: 'يوسف الزهراني',
    phone: '+966 50 551 9920',
    email: 'yousef@example.com',
    viewingDate: '',
    message: 'أرغب في تفاصيل خطة السداد 60/40.',
    status: 'new',
    createdAt: '2026-12-14T07:50:00Z',
  },
  {
    id: 'lead-8',
    propertyId: 'prop-14',
    propertyTitle: '4BR Waterfront Penthouse in Dubai Marina',
    name: 'Elena Rostova',
    phone: '+971 50 998 2211',
    email: 'elena@example.com',
    viewingDate: '2026-12-22',
    message: 'Would like to schedule a sunset viewing.',
    status: 'closed',
    createdAt: '2026-12-08T17:05:00Z',
  },
];

const globalForLeads = globalThis as unknown as {
  __darLeads?: Lead[];
  __darMongooseConnected?: boolean;
};

if (!globalForLeads.__darLeads) {
  globalForLeads.__darLeads = [...seedLeads];
}

const LeadSchema = new Schema(
  {
    propertyId: { type: String, required: true },
    propertyTitle: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: '' },
    viewingDate: { type: String, default: '' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'viewing', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

const LeadModel = models.Lead || model('Lead', LeadSchema);

async function connectMongoIfConfigured(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return false;
  if (globalForLeads.__darMongooseConnected && mongoose.connection.readyState === 1) {
    return true;
  }
  await mongoose.connect(uri);
  globalForLeads.__darMongooseConnected = true;
  return true;
}

export async function getAllLeads(): Promise<Lead[]> {
  if (await connectMongoIfConfigured()) {
    const docs = await LeadModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      propertyId: String(d.propertyId),
      propertyTitle: String(d.propertyTitle),
      name: String(d.name),
      phone: String(d.phone),
      email: String(d.email ?? ''),
      viewingDate: String(d.viewingDate ?? ''),
      message: String(d.message ?? ''),
      status: (d.status as LeadStatus) || 'new',
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : new Date().toISOString(),
    }));
  }

  return [...(globalForLeads.__darLeads ?? [])].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createLead(
  input: Omit<Lead, 'id' | 'status' | 'createdAt'>
): Promise<Lead> {
  if (await connectMongoIfConfigured()) {
    const doc = await LeadModel.create({ ...input, status: 'new' });
    return {
      id: String(doc._id),
      propertyId: doc.propertyId,
      propertyTitle: doc.propertyTitle,
      name: doc.name,
      phone: doc.phone,
      email: doc.email ?? '',
      viewingDate: doc.viewingDate ?? '',
      message: doc.message ?? '',
      status: 'new',
      createdAt: new Date(doc.createdAt).toISOString(),
    };
  }

  const newLead: Lead = {
    ...input,
    id: `lead-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  globalForLeads.__darLeads = [newLead, ...(globalForLeads.__darLeads ?? [])];
  return newLead;
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<Lead | null> {
  if (await connectMongoIfConfigured()) {
    const doc = await LeadModel.findByIdAndUpdate(id, { status }, { new: true }).lean();
    if (!doc) return null;
    return {
      id: String(doc._id),
      propertyId: String(doc.propertyId),
      propertyTitle: String(doc.propertyTitle),
      name: String(doc.name),
      phone: String(doc.phone),
      email: String(doc.email ?? ''),
      viewingDate: String(doc.viewingDate ?? ''),
      message: String(doc.message ?? ''),
      status: doc.status as LeadStatus,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
    };
  }

  const list = globalForLeads.__darLeads ?? [];
  const idx = list.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], status };
  return list[idx];
}
