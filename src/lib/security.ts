import 'server-only';
import crypto from 'node:crypto';
import { siteConfig } from '@/config/site';

export function assertSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;

  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }

  const requestHost = request.headers.get('host')?.toLowerCase();
  let siteHost = '';
  try {
    siteHost = new URL(siteConfig.siteUrl).host.toLowerCase();
  } catch {
    siteHost = '';
  }

  return originHost === requestHost || (siteHost !== '' && originHost === siteHost);
}

export function getClientIpHash(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const rawIp = forwarded
    ? forwarded.split(',')[0].trim()
    : request.headers.get('x-real-ip')?.trim() || 'local';

  return crypto.createHash('sha256').update(rawIp).digest('hex').slice(0, 24);
}
