/* Server-side proxy for a single Spoonacular recipe's information endpoint.
   Keeps SPOONACULAR_API_KEY out of the browser bundle. */

'use strict';

const { guard, int, upstreamError, missingConfig } = require('./_shared');

module.exports = async function handler(req, res) {
  if (!guard(req, res)) return;

  const apiKey = process.env.SPOONACULAR_API_KEY;
  if (!apiKey) return missingConfig(res, 'Spoonacular');

  // Recipe ids are numeric; parsing as an integer prevents the caller from
  // steering the upstream path (path traversal / SSRF onto another endpoint).
  const id = int((req.query || {}).id, { min: 1, max: 99999999, fallback: 0 });
  if (!id) {
    res.status(400).json({ error: 'A numeric recipe id is required' });
    return;
  }

  const params = new URLSearchParams({ apiKey, includeNutrition: 'false' });

  try {
    const upstream = await fetch(
      `https://api.spoonacular.com/recipes/${id}/information?${params.toString()}`,
      { signal: AbortSignal.timeout(12000) }
    );

    if (!upstream.ok) return upstreamError(res, upstream.status, 'Spoonacular');

    const data = await upstream.json();
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json(data);
  } catch (err) {
    console.error('[recipixx] Spoonacular details failed:', err && err.name);
    res.status(502).json({ error: 'Spoonacular is unavailable' });
  }
};
