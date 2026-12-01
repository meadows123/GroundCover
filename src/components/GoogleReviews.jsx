import React, { useEffect, useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { googleReviews, googleReviewsUrl } from '@/data/googleReviews';

const GoogleG = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const Stars = ({ rating, size = 'w-4 h-4' }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className={`${size} ${i <= Math.round(rating) ? 'fill-[#FBBC04] text-[#FBBC04]' : 'fill-gray-200 text-gray-200'}`}
      />
    ))}
  </div>
);

const ReviewCard = ({ review, hidden }) => (
  <figure
    aria-hidden={hidden || undefined}
    className="flex-none w-[300px] sm:w-[360px] bg-white rounded-3xl border border-gray-100 shadow-lg p-6 flex flex-col gap-4"
  >
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 min-w-0">
        {review.photo ? (
          <img src={review.photo} alt="" referrerPolicy="no-referrer" loading="lazy" className="flex-none w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="flex-none w-10 h-10 rounded-full bg-[#5B8B6B] text-white font-bold flex items-center justify-center">
            {review.name.trim().charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <figcaption className="font-semibold text-slate-800 truncate">
            {review.profileUrl ? (
              <a href={review.profileUrl} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} className="hover:underline">
                {review.name}
              </a>
            ) : (
              review.name
            )}
          </figcaption>
          {review.date && <p className="text-xs text-gray-500">{review.date}</p>}
        </div>
      </div>
      <GoogleG />
    </div>
    <Stars rating={review.rating} />
    <blockquote className="m-0 text-[#4a4a3f] leading-relaxed line-clamp-6">{review.text}</blockquote>
  </figure>
);

// Reviews pasted into src/data/googleReviews.js, used until (or if) the live feed can't be reached.
const fallback = googleReviews.length
  ? {
      rating: googleReviews.reduce((sum, r) => sum + r.rating, 0) / googleReviews.length,
      total: googleReviews.length,
      url: googleReviewsUrl,
      reviews: googleReviews,
    }
  : null;

const GoogleReviews = () => {
  const [data, setData] = useState(fallback);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/google-reviews')
      .then((res) => (res.ok ? res.json() : null))
      .then((live) => {
        if (!cancelled && live?.reviews?.length) setData(live);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!data?.reviews?.length) return null;

  const { reviews, url } = data;
  const average = data.rating ?? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const total = data.total || reviews.length;
  // Roughly 9 seconds per card keeps the banner readable whatever the number of reviews.
  const duration = Math.max(30, reviews.length * 9);

  return (
    <section className="py-20 bg-gradient-to-br from-[#F5F5EB] to-white overflow-hidden" aria-label="Google reviews">
      <style>{`
        @keyframes gc-reviews-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .gc-reviews-track { animation: gc-reviews-scroll var(--gc-duration) linear infinite; }
        .gc-reviews:hover .gc-reviews-track,
        .gc-reviews:focus-within .gc-reviews-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .gc-reviews-track { animation: none; }
          .gc-reviews { overflow-x: auto; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-5">
          What Our Clients Say
        </h2>
        <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-white rounded-full shadow-md px-5 py-2.5">
          <GoogleG className="w-6 h-6" />
          <span className="text-xl font-bold text-slate-800">{average.toFixed(1)}</span>
          <Stars rating={average} size="w-5 h-5" />
          <span className="text-sm text-gray-500">
            {total} Google review{total === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      <div className="gc-reviews relative">
        {/* Soft fade at both edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-24 bg-gradient-to-r from-[#F5F5EB] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="gc-reviews-track flex w-max gap-6 py-4 px-3" style={{ '--gc-duration': `${duration}s` }}>
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={i} review={review} hidden={i >= reviews.length} />
          ))}
        </div>
      </div>

      {url && (
        <div className="text-center mt-10">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-[#5B8B6B] hover:text-[#7A5E3A] transition-colors"
          >
            See all reviews on Google
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </section>
  );
};

export default GoogleReviews;
