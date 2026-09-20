/* ==========================================================================
   Shared helpers for Recipixx serverless API proxies.
   Files prefixed with "_" are not exposed as routes by Vercel.

   These proxies exist so that the Spoonacular / Edamam credentials stay on
   the server. The browser never sees them.
   ========================================================================== */

'use strict';

// Best-effort, per-instance rate limiting. Serverless instances are recycled
// and can run in parallel, so this is a guard against casual abuse and
// runaway loops burning the API quota — not a hard global limit.
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 40;
const buckets = new Map();

function clientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) return xff.split(',')[0].trim();
  const real = req.headers['x-real-ip'];
  if (typeof real === 'string' && real.length > 0) return real;
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function rateLimit(req, res, max = RATE_LIMIT_MAX) {
  const now = Date.now();
  const key = clientIp(req);

  // Opportunistic cleanup so the map cannot grow without bound.
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (now - v.start > RATE_LIMIT_WINDOW_MS) buckets.delete(k);
    }
  }

  let bucket = buckets.get(key);
  if (!bucket || now - bucket.start > RATE_LIMIT_WINDOW_MS) {
    bucket = { start: now, count: 0 };
    buckets.set(key, bucket);
  }
  bucket.count += 1;

  res.setHeader('X-RateLimit-Limit', String(max));
  res.setHeader('X-RateLimit-Remaining', String(Math.max(0, max - bucket.count)));

  if (bucket.count > max) {
    const retryAfter = Math.ceil((bucket.start + RATE_LIMIT_WINDOW_MS - now) / 1000);
    res.setHeader('Retry-After', String(retryAfter));
    res.status(429).json({ error: 'Too many requests. Please slow down.' });
    return false;
  }
  return true;
}

// Browsers omit Origin on same-origin GETs and always send it cross-origin,
// so this stops other sites using our proxy (and our quota) as a free API
// without affecting our own front end or plain curl checks.
function rejectCrossOrigin(req, res) {
  const origin = req.headers.origin;
  if (!origin) return false;
  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch (_) {
    res.status(403).json({ error: 'Forbidden' });
    return true;
  }
  if (originHost !== req.headers.host) {
    res.status(403).json({ error: 'Forbidden' });
    return true;
  }
  return false;
}

// Only GET, only same-origin, only within the rate limit.
function guard(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed' });
    return false;
  }
  if (rejectCrossOrigin(req, res)) return false;
  if (!rateLimit(req, res)) return false;
  return true;
}

// Trim an untrusted query-string value to a short, single-line string.
function str(value, maxLength = 120) {
  if (Array.isArray(value)) value = value[0];
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

// Parse an untrusted query-string value as a bounded integer.
function int(value, { min, max, fallback }) {
  if (Array.isArray(value)) value = value[0];
  const n = Number.parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

// Never forward an upstream error body to the browser: it can contain the
// request URL (and therefore our API key) or other provider internals.
function upstreamError(res, status, provider) {
  if (status === 402 || status === 429) {
    res.status(429).json({ error: `${provider} quota exceeded`, quota: true });
    return;
  }
  res.status(502).json({ error: `${provider} is unavailable` });
}

function missingConfig(res, provider) {
  // Log server-side for the Vercel function logs; stay vague to the client.
  console.error(`[recipixx] ${provider} credentials are not configured`);
  res.status(503).json({ error: `${provider} search is not configured` });
}

module.exports = { guard, str, int, upstreamError, missingConfig };
