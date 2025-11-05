export const runtime = 'nodejs';

function getEnv(name) {
  const val = process.env[name];
  if (!val) return null;
  return val;
}

async function sendTelegramMessage(token, payload) {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    // 10s timeout safeguard via AbortController
    signal: AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`sendMessage failed: ${res.status} ${text}`);
  }
  return res.json();
}

function buildAutoReply(message) {
  if (!message || typeof message !== 'string') return 'Thanks for your message!';
  const text = message.toLowerCase();
  if (text.includes('hi') || text.includes('hello')) {
    return 'Hello! How can I help you today?';
  }
  if (text.includes('help')) {
    return 'I am here to help. Ask me anything!';
  }
  return `You said: ${message}`;
}

export async function GET() {
  return new Response('OK', { status: 200 });
}

export async function POST(request) {
  try {
    const botToken = getEnv('TELEGRAM_BOT_TOKEN');
    const secretToken = getEnv('TELEGRAM_SECRET_TOKEN');

    // Optional header validation if secret token is configured
    if (secretToken) {
      const header = request.headers.get('x-telegram-bot-api-secret-token');
      if (header !== secretToken) {
        return new Response('Unauthorized', { status: 401 });
      }
    }

    if (!botToken) {
      return new Response('Missing TELEGRAM_BOT_TOKEN', { status: 500 });
    }

    const update = await request.json();

    // Message updates
    const message = update?.message;
    const chatId = message?.chat?.id;
    const incomingText = message?.text ?? '';

    if (!chatId) {
      // Non-message updates can be ignored safely
      return new Response('No actionable update', { status: 200 });
    }

    const replyText = buildAutoReply(incomingText);

    await sendTelegramMessage(botToken, {
      chat_id: chatId,
      text: replyText,
      reply_parameters: message?.message_id ? { message_id: message.message_id } : undefined,
    });

    return new Response('OK', { status: 200 });
  } catch (err) {
    // Avoid leaking internals to clients
    return new Response('Error', { status: 200 });
  }
}
