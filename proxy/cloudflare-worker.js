/**
 * Cloudflare Worker — Gemini API Proxy for Portfolio Chatbot
 * ---------------------------------------------------------------------------
 * Keeps your GEMINI_API_KEY on the server as an environment secret.
 *
 * Environment Variables (set in Cloudflare Dashboard or `wrangler secret put`):
 *   - GEMINI_API_KEY  (Required) Your Google AI Studio / Gemini API key
 *   - ALLOWED_ORIGIN  (Optional) Your portfolio origin, e.g. "https://samikshashelar078.github.io"
 *                     Defaults to "*" during initial setup; set to your exact domain in production!
 */

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const ALLOWED_MODELS = new Set(['gemini-3.5-flash-lite', 'gemini-3.8-flash']);

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || '*';
    const corsHeaders = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405, corsHeaders);
    }

    if (!env.GEMINI_API_KEY) {
      return jsonResponse({ error: 'Server missing GEMINI_API_KEY secret' }, 500, corsHeaders);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400, corsHeaders);
    }

    if (!Array.isArray(body?.contents) || body.contents.length === 0) {
      return jsonResponse({ error: 'Missing contents array' }, 400, corsHeaders);
    }

    const model = ALLOWED_MODELS.has(body.model) ? body.model : DEFAULT_MODEL;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const geminiPayload = {
      systemInstruction: body.systemInstruction,
      contents: body.contents.slice(-16), // Cap conversation window
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 450,
      },
    };

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': env.GEMINI_API_KEY,
      },
      body: JSON.stringify(geminiPayload),
    });

    const data = await upstream.text();
    return new Response(data, {
      status: upstream.status,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
      },
    });
  },
};

function jsonResponse(obj, status, headers) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      ...headers,
      'Content-Type': 'application/json',
    },
  });
}
