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

export async function readJsonBody(
  request: Request,
  maxBytes = 16384
): Promise<{ data?: unknown; error?: string; status?: number }> {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return { error: 'Unsupported Media Type', status: 415 };
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return { error: 'Invalid request body', status: 400 };
  }

  if (Buffer.byteLength(raw, 'utf8') > maxBytes) {
    return { error: 'Payload too large', status: 413 };
  }

  try {
    return { data: JSON.parse(raw) };
  } catch {
    return { error: 'Invalid JSON', status: 400 };
  }
}
