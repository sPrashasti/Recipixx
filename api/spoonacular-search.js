/* Server-side proxy for Spoonacular complexSearch.
   Keeps SPOONACULAR_API_KEY out of the browser bundle. */

'use strict';

const { guard, str, int, upstreamError, missingConfig } = require('./_shared');

const UPSTREAM = 'https://api.spoonacular.com/recipes/complexSearch';

module.exports = async function handler(req, res) {
  if (!guard(req, res)) return;

  const apiKey = process.env.SPOONACULAR_API_KEY;
  if (!apiKey) return missingConfig(res, 'Spoonacular');

  const q = req.query || {};

  // Allowlist: only these parameters are ever forwarded upstream.
  const params = new URLSearchParams({
    apiKey,
    query: str(q.query),
    number: String(int(q.number, { min: 1, max: 100, fallback: 12 })),
    offset: String(int(q.offset, { min: 0, max: 900, fallback: 0 })),
    addRecipeInformation: 'true',
    fillIngredients: 'true',
    addRecipeInstructions: 'true',
  });

  const cuisine = str(q.cuisine, 60);
  const diet = str(q.diet, 40);
  const type = str(q.type, 40);
  const excludeIngredients = str(q.excludeIngredients, 600);

  if (cuisine) params.set('cuisine', cuisine);
  if (diet) params.set('diet', diet);
  if (type) params.set('type', type);
  if (excludeIngredients) params.set('excludeIngredients', excludeIngredients);

  try {
    const upstream = await fetch(`${UPSTREAM}?${params.toString()}`, {
      signal: AbortSignal.timeout(12000),
    });

    if (!upstream.ok) return upstreamError(res, upstream.status, 'Spoonacular');

    const data = await upstream.json();
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800');
    res.status(200).json(data);
  } catch (err) {
    console.error('[recipixx] Spoonacular search failed:', err && err.name);
    res.status(502).json({ error: 'Spoonacular is unavailable' });
  }
};
