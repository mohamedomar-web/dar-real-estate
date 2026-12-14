import { z } from 'zod';
import { properties } from '@/data/properties';

const validPropertyIds = new Set(properties.map((p) => p.id));

export const leadStatusSchema = z.enum(['new', 'contacted', 'viewing', 'closed']);

export const loginSchema = z.object({
  password: z.string().min(1).max(200),
});

export const leadInputSchema = z.object({
  propertyId: z.string().refine((id) => validPropertyIds.has(id), {
    message: 'Invalid property',
  }),
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{8,20}$/, 'Invalid phone format'),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((val) => val === '' || z.string().email().safeParse(val).success, {
      message: 'Invalid email address',
    })
    .optional()
    .default(''),
  viewingDate: z
    .string()
    .trim()
    .refine((val) => {
      if (val === '') return true;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;
      const date = new Date(`${val}T00:00:00Z`);
      if (Number.isNaN(date.getTime())) return false;
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      const maxDate = new Date(today);
      maxDate.setUTCDate(maxDate.getUTCDate() + 365);
      return date >= today && date <= maxDate;
    }, 'Invalid viewing date')
    .optional()
    .default(''),
  message: z.string().trim().max(1000).optional().default(''),
  viewingType: z.enum(['in-person', 'video']).optional().default('in-person'),
  website: z.string().optional().default(''),
});
