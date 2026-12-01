// GET /api/google-reviews
//
// Fetches the business's Google rating and reviews from the Google Places API (New),
// so the API key never reaches the browser.
//
// Needs two settings in Azure (Static Web App > Settings > Environment variables):
//   GOOGLE_PLACES_API_KEY  - a Google Cloud API key with "Places API (New)" enabled
//   GOOGLE_PLACE_ID        - the Google Place ID of the Ground Cover business listing
//
// Google only returns up to 5 reviews (the ones it ranks most relevant).

const { app } = require('@azure/functions');

const CACHE_MS = 60 * 60 * 1000; // re-ask Google at most once an hour per server instance
let cache = { at: 0, body: null };

const FIELDS = ['rating', 'userRatingCount', 'googleMapsUri', 'googleMapsLinks', 'reviews'].join(',');

app.http('googleReviews', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'google-reviews',
  handler: async (request, context) => {
    const key = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID;
    if (!key || !placeId) {
      return { status: 503, jsonBody: { error: 'Google reviews are not configured' } };
    }

    if (cache.body && Date.now() - cache.at < CACHE_MS) {
      return { status: 200, jsonBody: cache.body, headers: { 'Cache-Control': 'public, max-age=3600' } };
    }

    try {
      const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
        headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS },
      });
      if (!res.ok) {
        context.error(`Places API error ${res.status}: ${await res.text()}`);
        return { status: 502, jsonBody: { error: 'Could not load Google reviews' } };
      }
      const place = await res.json();

      const body = {
        rating: place.rating ?? null,
        total: place.userRatingCount ?? 0,
        url: place.googleMapsLinks?.reviewsUri || place.googleMapsUri || '',
        reviews: (place.reviews || []).map((r) => ({
          name: r.authorAttribution?.displayName || 'Google user',
          profileUrl: r.authorAttribution?.uri || '',
          photo: r.authorAttribution?.photoUri || '',
          rating: r.rating ?? 5,
          date: r.relativePublishTimeDescription || '',
          text: r.originalText?.text || r.text?.text || '',
        })).filter((r) => r.text),
      };

      cache = { at: Date.now(), body };
      return { status: 200, jsonBody: body, headers: { 'Cache-Control': 'public, max-age=3600' } };
    } catch (err) {
      context.error(err);
      return { status: 502, jsonBody: { error: 'Could not load Google reviews' } };
    }
  },
});
