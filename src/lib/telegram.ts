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

export async function sendLeadTelegramAlert(payload: LeadAlertPayload): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const lines = [
    '🏛️ *New Lead — DAR Real Estate*',
    `*Property:* ${payload.propertyTitle}`,
    `*Client:* ${payload.name}`,
    `*Phone:* ${payload.phone}`,
  ];

  if (payload.email) lines.push(`*Email:* ${payload.email}`);
  if (payload.viewingDate) lines.push(`*Viewing Date:* ${payload.viewingDate}`);
  if (payload.viewingType) {
    lines.push(`*Type:* ${payload.viewingType === 'video' ? 'Video Tour' : 'In-Person'}`);
  }
  if (payload.message) lines.push(`*Message:* ${payload.message}`);

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'Markdown',
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Never block or fail lead submission if Telegram is unreachable
  }
}
