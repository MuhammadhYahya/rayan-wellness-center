import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, PenLine, Star } from 'lucide-react';

import Footer from '@/components/layout/Footer';
import GoogleReviewsWidget from '@/components/reviews/GoogleReviewsWidget';
import RevealGrid from '@/components/reviews/RevealGrid';
import ReviewCard from '@/components/reviews/ReviewCard';
import ReviewSubmissionForm from '@/components/reviews/ReviewSubmissionForm';
import ReviewsFilter from '@/components/reviews/ReviewsFilter';
import { getApprovedReviews, getServices } from '@/lib/sanity/queries';
import { hasSanityWriteToken } from '@/lib/sanity/client';
import { shareTags } from '@/lib/seo';
import { BUSINESS_NAME, GOOGLE_REVIEW_URL } from '@/lib/site';

const TITLE = 'Client Reviews & Testimonials';
const DESCRIPTION =
  'Read real stories from clients who experienced massage therapy, sports recovery and yoga sessions at Rayan\'s Recovery & Wellness Center in Matugama, Sri Lanka.';

export const metadata: Metadata = {
  // Own address for Google (otherwise the page inherits the home page's "/").
  alternates: { canonical: '/reviews' },
  title: TITLE,
  description: DESCRIPTION,
  // Link preview on WhatsApp, Facebook, etc.
  ...shareTags({ title: `${TITLE} | ${BUSINESS_NAME}`, description: DESCRIPTION, path: '/reviews' }),
};

// The average is only shown once there are enough reviews for it to mean something.
const MIN_REVIEWS_FOR_AVERAGE = 3;

type ReviewsPageProps = {
  searchParams?: Promise<{ service?: string }>;
};

function GoogleG({ className = 'h-[1.125rem] w-[1.125rem]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.4-.4-2s.1-1.4.4-2V7.1H2a11 11 0 0 0 0 9.8L5.7 14z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2 7.1L5.7 10c.9-2.6 3.4-4.6 6.3-4.6z" />
    </svg>
  );
}

export default async function ReviewsPage({ searchParams }: ReviewsPageProps) {
  const [reviews, services, params] = await Promise.all([
    getApprovedReviews(),
    getServices(),
    searchParams ? searchParams : Promise.resolve(undefined),
  ]);

  const selectedService = params?.service ?? '';
  const filteredReviews = selectedService
    ? reviews.filter((review) => review.service?.slug === selectedService)
    : reviews;

  // Filter chips: only treatments that have reviews, most reviewed first.
  const counts = new Map<string, number>();
  for (const review of reviews) {
    const slug = review.service?.slug;
    if (slug) counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }
  const filterOptions = services
    .filter((service) => counts.has(service.slug))
    .map((service) => ({ slug: service.slug, title: service.title, count: counts.get(service.slug) ?? 0 }))
    .sort((a, b) => b.count - a.count);

  // Average of every approved review on this website (not just the filtered ones).
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;
  const showAverage = reviews.length >= MIN_REVIEWS_FOR_AVERAGE;

  const isReviewSubmissionEnabled = hasSanityWriteToken();

  return (
    <main className="min-h-screen bg-ivory">
      {/* Page intro (the fixed header is 4rem / 5rem tall, so the top padding includes it) */}
      <section aria-labelledby="reviews-title" className="bg-forest pb-12 pt-[6.5rem] text-ivory lg:pb-[4.5rem] lg:pt-32">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="text-[0.8125rem] text-ivory-muted">
            <Link href="/" className="hover:text-ivory">
              Home
            </Link>{' '}
            / <span aria-current="page" className="text-ivory">Reviews</span>
          </nav>

          <div className="mt-7 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20">
            <div className="text-center lg:text-left">
              <h1
                id="reviews-title"
                className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.12] text-ivory"
              >
                Real stories of <em className="text-leaf">recovery</em>
              </h1>
              <p className="mx-auto mt-[1.125rem] max-w-[34rem] text-[clamp(1.0625rem,1.3vw,1.1875rem)] font-light leading-[1.8] text-[#d5d6cd] lg:mx-0">
                Honest feedback from people who experienced healing with us.
              </p>
            </div>

            <div className="border-t border-line-dark pt-6">
              {showAverage ? (
                <div className="flex items-center justify-center gap-4 lg:justify-start">
                  <span className="font-display text-[3.5rem] leading-none text-ivory">{average.toFixed(1)}</span>
                  <span className="text-left">
                    <span className="flex gap-0.5" role="img" aria-label={`Average ${average.toFixed(1)} out of 5 stars`}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          aria-hidden="true"
                          className={`h-5 w-5 ${i < Math.round(average) ? 'fill-leaf text-leaf' : 'text-line-dark'}`}
                        />
                      ))}
                    </span>
                    <span className="mt-1.5 block text-[0.8125rem] leading-[1.4] text-ivory-muted">
                      average from {reviews.length} reviews on this website
                    </span>
                  </span>
                </div>
              ) : null}
              <div className={`flex flex-col gap-3 sm:flex-row sm:justify-center lg:flex-wrap lg:justify-start ${showAverage ? 'mt-6' : ''}`}>
                <a href="#submit-review" className="btn btn-primary">
                  <PenLine className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                  Write a review
                </a>
                {GOOGLE_REVIEW_URL ? (
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost-dark"
                  >
                    <GoogleG className="" />
                    Review us on Google
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google reviews (SociableKit), above the on-site reviews and their filter */}
      <section aria-labelledby="google-reviews-title" className="bg-white pb-16 pt-10 lg:pb-[5.5rem] lg:pt-12">
        <div className="site-container">
          <div className="flex flex-col items-center gap-5 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-moss">On Google</p>
              <h2
                id="google-reviews-title"
                className="mt-2 font-display text-[clamp(1.875rem,3.2vw,2.625rem)] leading-[1.15] text-forest"
              >
                What people say on Google
              </h2>
            </div>
            {GOOGLE_REVIEW_URL ? (
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light"
              >
                <GoogleG className="" />
                See all on Google
              </a>
            ) : null}
          </div>
          <div className="mt-8">
            <GoogleReviewsWidget />
          </div>
        </div>
      </section>

      {/* Reviews on this website */}
      <section aria-labelledby="site-reviews-title" className="py-12 lg:pb-20 lg:pt-16">
        <div className="site-container">
          <h2 id="site-reviews-title" className="sr-only">
            Reviews on this website
          </h2>
          {filterOptions.length > 0 ? (
            <div className="flex flex-col gap-4">
              <ReviewsFilter options={filterOptions} total={reviews.length} selectedService={selectedService} />
              <p className="text-center text-[0.9375rem] text-ink-muted lg:text-left" aria-live="polite">
                {selectedService
                  ? `Showing ${filteredReviews.length} of ${reviews.length} reviews`
                  : `Showing all ${reviews.length} reviews`}
              </p>
            </div>
          ) : null}

          {filteredReviews.length > 0 ? (
            // Cards are the same size everywhere; a short last row is centred, not left with a gap.
            <RevealGrid key={selectedService || 'all'} className="mt-8 flex flex-wrap justify-center gap-6">
              {filteredReviews.map((review) => (
                <div
                  key={review._id}
                  data-reveal
                  className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </RevealGrid>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-line bg-white py-20 text-center">
              <p className="font-display text-2xl text-forest">No reviews yet</p>
              <p className="mt-3 text-ink-muted">Be the first to share your experience.</p>
            </div>
          )}
        </div>
      </section>

      {/* Write a review */}
      <section id="submit-review" aria-labelledby="write-title" className="scroll-mt-20 py-16 lg:py-[5.5rem]">
        <div className="site-container">
          <div className="mx-auto max-w-[52rem]">
            <div className="text-center">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-moss">Your turn</p>
              <h2
                id="write-title"
                className="mt-2 font-display text-[clamp(1.875rem,3.2vw,2.625rem)] leading-[1.15] text-forest"
              >
                Had a session with Rayan?
              </h2>
              <p className="mx-auto mt-3 max-w-[34rem] text-[1.0625rem] leading-[1.8] text-ink-muted">
                Tell future clients what helped you most. It takes about two minutes.
              </p>
              <ul className="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-2 text-[0.9375rem] text-ink-muted">
                <li className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sage" />
                  Shown on the site after a quick check
                </li>
                <li className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sage" />
                  Your email and phone are never shown
                </li>
              </ul>
              {GOOGLE_REVIEW_URL ? (
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-moss underline underline-offset-4 hover:text-forest"
                >
                  Prefer Google? Review us there
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <div className="mt-10">
              <ReviewSubmissionForm services={services} isSubmissionEnabled={isReviewSubmissionEnabled} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
