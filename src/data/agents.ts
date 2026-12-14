import type { Agent } from '@/types/property';

export const agents: Agent[] = [
  {
    id: 'agent-1',
    name: { ar: 'عمر المنصوري', en: 'Omar Al Mansoori' },
    role: { ar: 'مستشار عقارات فاخرة — دبي', en: 'Senior Luxury Advisor — Dubai' },
    phone: '+971 50 412 8890',
    whatsapp: '971504128890',
    email: 'omar@dar-realestate.ae',
    initials: 'OM',
  },
  {
    id: 'agent-2',
    name: { ar: 'سارة الهاشمي', en: 'Sara Al Hashimi' },
    role: { ar: 'مديرة مبيعات الفلل — نخلة جميرا', en: 'Villa Specialist — Palm Jumeirah' },
    phone: '+971 50 789 3310',
    whatsapp: '971507893310',
    email: 'sara@dar-realestate.ae',
    initials: 'SH',
  },
  {
    id: 'agent-3',
    name: { ar: 'خالد النعيمي', en: 'Khalid Al Nuaimi' },
    role: { ar: 'مستشار استثماري — أبوظبي والشارقة', en: 'Investment Advisor — Abu Dhabi & Sharjah' },
    phone: '+971 52 604 1120',
    whatsapp: '971526041120',
    email: 'khalid@dar-realestate.ae',
    initials: 'KN',
  },
  {
    id: 'agent-4',
    name: { ar: 'فهد الدوسري', en: 'Fahad Al Dosari' },
    role: { ar: 'مستشار عقاري — الرياض وجدة', en: 'Senior Advisor — Riyadh & Jeddah' },
    phone: '+966 50 482 9910',
    whatsapp: '966504829910',
    email: 'fahad@dar-realestate.ae',
    initials: 'FD',
  },
];

export function getAgentById(id: string): Agent {
  return agents.find((a) => a.id === id) ?? agents[0];
}
