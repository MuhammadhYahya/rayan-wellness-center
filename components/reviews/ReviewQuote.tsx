'use client';

import { useEffect, useRef, useState } from 'react';

// A review's words, cut to 6 lines so the cards stay close to the same size.
// "Read more" appears only when the text is actually longer than that.
export default function ReviewQuote({ text }: { text: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [isLong, setIsLong] = useState(false);

  useEffect(() => {
    const quote = ref.current;
    if (!quote) return;
    const measure = () => {
      if (!expanded) setIsLong(quote.scrollHeight > quote.clientHeight + 1);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [expanded]);

  return (
    <div className="mt-4 flex-1">
      <blockquote
        ref={ref}
        className={`text-[1.0625rem] leading-relaxed text-forest/80 ${expanded ? '' : 'line-clamp-6'}`}
      >
        “{text}”
      </blockquote>
      {isLong ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-moss underline underline-offset-4 hover:text-forest"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      ) : null}
    </div>
  );
}
