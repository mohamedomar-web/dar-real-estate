import type { LocalizedText } from '@/types/property';

export interface OffPlanProject {
  id: string;
  slug: string;
  title: LocalizedText;
  developer: LocalizedText;
  location: LocalizedText;
  startingPriceAed: number;
  paymentPlan: string;
  downPaymentPct: number;
  duringConstructionPct: number;
  onHandoverPct: number;
  handover: string;
  expectedRoi: string;
  image: string;
  highlights: LocalizedText[];
}

export const offPlanProjects: OffPlanProject[] = [
  {
    id: 'op-1',
    slug: 'creek-waters-residences',
    title: {
      ar: 'كريك ووترز ريزيدنسز',
      en: 'Creek Waters Residences',
    },
    developer: { ar: 'إعمار العقارية', en: 'Emaar Properties' },
    location: { ar: 'خور دبي، دبي', en: 'Dubai Creek Harbour, Dubai' },
    startingPriceAed: 1950000,
    paymentPlan: '80/20',
    downPaymentPct: 10,
    duringConstructionPct: 70,
    onHandoverPct: 20,
    handover: 'Q4 2027',
    expectedRoi: '7.8%',
    image: '/images/apartment-1.webp',
    highlights: [
      { ar: 'إطلالة مباشرة على خور دبي وبرج خليفة', en: 'Direct Dubai Creek & Burj Khalifa views' },
      { ar: 'مرسى يخوت خاص وممشى بحري', en: 'Private yacht marina & waterfront promenade' },
      { ar: 'أقساط مرنة حتى التسليم', en: 'Flexible installments until handover' },
    ],
  },
  {
    id: 'op-2',
    slug: 'palm-jebel-ali-villas',
    title: {
      ar: 'فلل نخلة جبل علي الشاطئية',
      en: 'Palm Jebel Ali Beach Villas',
    },
    developer: { ar: 'نخيل للتطوير', en: 'Nakheel' },
    location: { ar: 'نخلة جبل علي، دبي', en: 'Palm Jebel Ali, Dubai' },
    startingPriceAed: 18500000,
    paymentPlan: '80/20',
    downPaymentPct: 20,
    duringConstructionPct: 60,
    onHandoverPct: 20,
    handover: 'Q2 2028',
    expectedRoi: '8.4%',
    image: '/images/villa-2.webp',
    highlights: [
      { ar: 'شاطئ خاص بطول 80 متر لكل فيلا', en: 'Private beachfront access for every villa' },
      { ar: 'تصميم معماري فائق الفخامة 6 غرف', en: 'Ultra-luxury 6BR architectural layouts' },
      { ar: 'عائد رأسمالي مرتفع عند الإطلاق', en: 'High capital appreciation potential' },
    ],
  },
  {
    id: 'op-3',
    slug: 'saadiyat-lagoons-wilds',
    title: {
      ar: 'سعديات لاجونز — ذا وايلدز',
      en: 'Saadiyat Lagoons — The Wilds',
    },
    developer: { ar: 'الدار العقارية', en: 'Aldar Properties' },
    location: { ar: 'جزيرة السعديات، أبوظبي', en: 'Saadiyat Island, Abu Dhabi' },
    startingPriceAed: 6200000,
    paymentPlan: '60/40',
    downPaymentPct: 10,
    duringConstructionPct: 50,
    onHandoverPct: 40,
    handover: 'Q1 2027',
    expectedRoi: '7.2%',
    image: '/images/villa-1.webp',
    highlights: [
      { ar: 'محاطة بمحمية القرم الطبيعية', en: 'Surrounded by natural mangrove reserves' },
      { ar: 'مواد بناء مستدامة وصديقة للبيئة', en: 'Sustainable eco-friendly villa finishes' },
      { ar: '40% عند الاستلام بدون فوائد', en: '40% on handover with zero interest' },
    ],
  },
  {
    id: 'op-4',
    slug: 'aljada-the-gate-sharjah',
    title: {
      ar: 'ذا جيت — الجادة',
      en: 'The Gate at Aljada',
    },
    developer: { ar: 'أرادَ للتطوير', en: 'Arada' },
    location: { ar: 'الجادة، الشارقة', en: 'Aljada, Sharjah' },
    startingPriceAed: 890000,
    paymentPlan: '45/55',
    downPaymentPct: 5,
    duringConstructionPct: 40,
    onHandoverPct: 55,
    handover: 'Q3 2026',
    expectedRoi: '8.1%',
    image: '/images/townhouse-1.webp',
    highlights: [
      { ar: 'دفعة أولى 5% فقط للتملك', en: 'Only 5% down payment to book' },
      { ar: 'منطقة ذكية متكاملة الخدمات', en: 'Smart community with retail & schools' },
      { ar: 'قريب من مطار الشارقة الدولي', en: 'Minutes from Sharjah International Airport' },
    ],
  },
];
