import 'server-only';

interface LeadAlertPayload {
  propertyTitle: string;
  name: string;
  phone: string;
  email?: string;
  viewingDate?: string;
  viewingType?: 'in-person' | 'video';
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function sendLeadTelegramAlert(payload: LeadAlertPayload): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const lines = [
    '🏛️ <b>New Lead — DAR Real Estate</b>',
    `<b>Property:</b> ${escapeHtml(payload.propertyTitle)}`,
    `<b>Client:</b> ${escapeHtml(payload.name)}`,
    `<b>Phone:</b> ${escapeHtml(payload.phone)}`,
  ];

  if (payload.email) lines.push(`<b>Email:</b> ${escapeHtml(payload.email)}`);
  if (payload.viewingDate) lines.push(`<b>Viewing Date:</b> ${escapeHtml(payload.viewingDate)}`);
  if (payload.viewingType) {
    lines.push(
      `<b>Type:</b> ${payload.viewingType === 'video' ? 'Video Tour' : 'In-Person'}`
    );
  }
  if (payload.message) lines.push(`<b>Message:</b> ${escapeHtml(payload.message)}`);

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Never block or fail lead submission if Telegram is unreachable
  }
}
