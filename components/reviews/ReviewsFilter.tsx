import Link from 'next/link';

import { displayTitle } from '@/lib/service-display';

type ReviewsFilterProps = {
  /** Treatments that have at least one review, with how many. */
  options: { slug: string; title: string; count: number }[];
  total: number;
  selectedService: string;
};

// Filter chips: "All" plus only the treatments that have reviews, each with its
// count, so a filter never leads to an empty page. Phones: one row you can swipe.
// Laptops: the chips wrap. The list stays where it is when a chip is tapped.
export default function ReviewsFilter({ options, total, selectedService }: ReviewsFilterProps) {
  const chip = (active: boolean) =>
    `inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-[1.125rem] text-sm font-medium transition ${
      active
        ? 'border-forest bg-forest text-ivory'
        : 'border-line bg-white text-forest hover:border-sage'
    }`;
  const count = (active: boolean) =>
    `rounded-full px-2 py-0.5 text-xs ${active ? 'bg-line-dark text-ivory-muted' : 'bg-[#eef1ea] text-ink-muted'}`;

  return (
    <nav
      aria-label="Filter reviews by treatment"
      className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-wrap lg:overflow-visible"
    >
      <Link
        href="/reviews"
        scroll={false}
        aria-current={!selectedService ? 'true' : undefined}
        className={chip(!selectedService)}
      >
        All <span className={count(!selectedService)}>{total}</span>
      </Link>
      {options.map((option) => {
        const active = selectedService === option.slug;
        return (
          <Link
            key={option.slug}
            href={`/reviews?service=${encodeURIComponent(option.slug)}`}
            scroll={false}
            aria-current={active ? 'true' : undefined}
            className={chip(active)}
          >
            {displayTitle(option.title)} <span className={count(active)}>{option.count}</span>
          </Link>
        );
      })}
    </nav>
  );
}
