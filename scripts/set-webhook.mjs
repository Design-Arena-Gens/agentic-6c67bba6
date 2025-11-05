#!/usr/bin/env node
import process from 'node:process';

const token = process.env.TELEGRAM_BOT_TOKEN;
const secret = process.env.TELEGRAM_SECRET_TOKEN;
const baseUrl = process.env.WEB_BASE_URL || process.env.VERCEL_URL || '';

if (!token) {
  console.error('Missing TELEGRAM_BOT_TOKEN');
  process.exit(1);
}

if (!baseUrl) {
  console.error('Missing WEB_BASE_URL or VERCEL_URL');
  process.exit(1);
}

const url = baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`;
const webhook = `${url.replace(/\/$/, '')}/api/telegram`;

const payload = new URLSearchParams({
  url: webhook,
});
if (secret) payload.set('secret_token', secret);

const endpoint = `https://api.telegram.org/bot${token}/setWebhook?${payload.toString()}`;

const res = await fetch(endpoint, { method: 'GET' });
if (!res.ok) {
  const text = await res.text().catch(() => '');
  console.error('Failed to set webhook:', res.status, text);
  process.exit(1);
}

const json = await res.json();
if (!json.ok) {
  console.error('Telegram error:', JSON.stringify(json));
  process.exit(1);
}

console.log('Webhook set to', webhook);
