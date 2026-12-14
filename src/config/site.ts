export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971504128890',
  phoneDisplay: '+971 4 000 0000',
  email: 'hello@dar-realestate.ae',
} as const;
