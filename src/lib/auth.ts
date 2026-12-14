import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'dar_admin_session';

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'demo1234';
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return token === 'authenticated';
}
