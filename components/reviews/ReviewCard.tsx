import Image from 'next/image';
import { Star } from 'lucide-react';

import type { Review } from '@/lib/sanity/types';
import { displayTitle } from '@/lib/service-display';

import ReviewQuote from './ReviewQuote';

// One review: the client's photo (or the first letter of their name) on top,
// then name, stars, role, treatment and their words. Same card on phone and laptop.
export default function ReviewCard({ review }: { review: Review }) {
  // Names and treatments typed in ALL CAPS are shown in normal case.
  const name = displayTitle(review.name.trim());
  const service = review.service?.title ? displayTitle(review.service.title) : null;

  return (
    <article className="flex h-full flex-col rounded-3xl border border-sage/10 bg-white p-6 text-left shadow-sm transition duration-300 lg:hover:-translate-y-1 lg:hover:shadow-[0_1.25rem_3rem_rgba(26,46,26,0.10)]">
      {review.imageUrl ? (
        <div className="relative mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-3xl border border-sage/20 bg-[#e9ece4] shadow-md">
          <Image
            src={review.imageUrl}
            alt={`${name} at Rayan's Recovery & Wellness Center`}
            fill
            sizes="160px"
            className="object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="mx-auto flex h-40 w-40 shrink-0 items-center justify-center rounded-3xl bg-forest/10 font-display text-5xl text-forest"
        >
          {name.charAt(0).toUpperCase()}
        </div>
      )}

      <div className="mt-6 flex items-start justify-between gap-4">
        <p className="text-xl font-semibold leading-snug text-forest">{name}</p>
        <div className="flex shrink-0 gap-0.5 pt-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className={`h-5 w-5 ${i < review.rating ? 'fill-sage text-sage' : 'text-sage/30'}`}
            />
          ))}
        </div>
      </div>
      {review.role ? <p className="mt-1 text-base text-moss">{review.role}</p> : null}
      {service ? <p className="mt-1 text-sm text-ink-muted">{service}</p> : null}

      <ReviewQuote text={review.quote.trim()} />
    </article>
  );
}
