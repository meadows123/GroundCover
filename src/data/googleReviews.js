// Backup Google reviews for the sliding banner on the Gallery page.
//
// The banner normally loads reviews live from Google via /api/google-reviews.
// Anything listed here is shown only if the live feed isn't set up or can't be
// reached. Copy each review from Google exactly as written. If this list is
// empty and the live feed is unavailable, the banner stays hidden.
//
// Example entry:
//   { name: 'Jane Smith', rating: 5, date: 'March 2026', text: 'Great job on our garden...' },

export const googleReviewsUrl = ''; // link to your Google reviews, e.g. https://g.page/r/XXXX/review

export const googleReviews = [];
