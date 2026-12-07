export interface ReviewSlot {
  id: string;
  reviewerName: string;
  initials: string;
  locality: string;
  rating: number | null;
  relativeDate: string;
  reviewText: string;
  isPlaceholder: boolean;
}

/**
 * Populate VERIFIED_REVIEWS only with authentic, supplied Google Business Profile reviews.
 * Keep this empty until genuine customer reviews are provided.
 */
export const VERIFIED_REVIEWS: ReviewSlot[] = [];

/**
 * Eight clearly labelled review slots rendered ONLY during local development preview.
 * Never published as real Google reviews in production HTML.
 */
export const PREVIEW_REVIEW_SLOTS: ReviewSlot[] = Array.from({ length: 8 }, (_, idx) => ({
  id: `review-slot-${idx + 1}`,
  reviewerName: `Verified Review Slot ${idx + 1}`,
  initials: `R${idx + 1}`,
  locality: 'Byculla / Sandhurst Road (Preview Slot)',
  rating: null,
  relativeDate: 'Development Preview Only',
  reviewText:
    'Development preview slot reserved for an authentic, verified Google Business Profile customer review once supplied by the business owner.',
  isPlaceholder: true,
}));
