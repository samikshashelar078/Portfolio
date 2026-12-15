/**
 * Netlify Function — Gemini API Proxy for Portfolio Chatbot
 * ---------------------------------------------------------------------------
 * Place this file at `netlify/functions/chat.js` when deploying on Netlify,
 * set GEMINI_API_KEY in Netlify Site Settings -> Environment Variables,
 * and set `CHATBOT_CONFIG.proxyUrl = '/.netlify/functions/chat'` in `js/data.js`.
 */

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const ALLOWED_MODELS = new Set(['gemini-3.5-flash-lite', 'gemini-3.8-flash']);

export async function handler(event) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
  const headers = {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Missing GEMINI_API_KEY' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  if (!Array.isArray(body.contents) || body.contents.length === 0) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Missing contents' }) };
  }

  const model = ALLOWED_MODELS.has(body.model) ? body.model : DEFAULT_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const upstream = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      systemInstruction: body.systemInstruction,
      contents: body.contents.slice(-16),
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 450,
      },
    }),
  });

  const text = await upstream.text();
  return {
    statusCode: upstream.status,
    headers,
    body: text,
  };
}
