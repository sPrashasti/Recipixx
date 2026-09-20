/* Server-side proxy for the Edamam Recipe Search API v2.
   Keeps EDAMAM_APP_ID / EDAMAM_APP_KEY out of the browser bundle.

   The diet + cuisine mapping lives here (rather than in the browser) so the
   only values ever forwarded upstream come from these fixed tables. */

'use strict';

const { guard, str, int, upstreamError, missingConfig } = require('./_shared');

const UPSTREAM = 'https://api.edamam.com/api/recipes/v2';

// Edamam "health" labels we support, keyed by our own diet filter values.
const HEALTH_BY_DIET = {
  vegetarian: 'vegetarian',
  vegan: 'vegan',
  'gluten-free': 'gluten-free',
  // Edamam has no Jain filter — we narrow to vegetarian and filter the rest
  // client-side, exactly as before.
  jain: 'vegetarian',
};

// Our cuisine chips -> Edamam cuisineType values.
const CUISINE_TYPE = {
  indian: 'Indian',
  chinese: 'Chinese',
  italian: 'Italian',
  japanese: 'Japanese',
  french: 'French',
  mexican: 'Mexican',
  mediterranean: 'Mediterranean',
  'middle eastern': 'Middle Eastern',
  american: 'American',
  korean: 'South East Asian',
  thai: 'South East Asian',
  vietnamese: 'South East Asian',
  greek: 'Mediterranean',
  african: 'African',
};

module.exports = async function handler(req, res) {
  if (!guard(req, res)) return;

  const appId = process.env.EDAMAM_APP_ID;
  const appKey = process.env.EDAMAM_APP_KEY;
  if (!appId || !appKey) return missingConfig(res, 'Edamam');

  const q = req.query || {};
  const query = str(q.q);
  const diet = str(q.diet, 40).toLowerCase();
  const cuisine = str(q.cuisine, 60).toLowerCase();

  if (!query && !cuisine) {
    res.status(400).json({ error: 'A search term or cuisine is required' });
    return;
  }

  const params = new URLSearchParams({
    type: 'public',
    q: query,
    app_id: appId,
    app_key: appKey,
    from: String(int(q.from, { min: 0, max: 100, fallback: 0 })),
  });

  const health = HEALTH_BY_DIET[diet];
  if (health) params.append('health', health);

  const cuisineType = CUISINE_TYPE[cuisine];
  if (cuisineType) params.append('cuisineType', cuisineType);

  // Some Edamam plans require this header; supplied via env var when needed.
  const headers = { Accept: 'application/json' };
  if (process.env.EDAMAM_ACCOUNT_USER) {
    headers['Edamam-Account-User'] = process.env.EDAMAM_ACCOUNT_USER;
  }

  try {
    const upstream = await fetch(`${UPSTREAM}?${params.toString()}`, {
      headers,
      signal: AbortSignal.timeout(12000),
    });

    if (!upstream.ok) return upstreamError(res, upstream.status, 'Edamam');

    const data = await upstream.json();
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800');
    res.status(200).json(data);
  } catch (err) {
    console.error('[recipixx] Edamam search failed:', err && err.name);
    res.status(502).json({ error: 'Edamam is unavailable' });
  }
};
