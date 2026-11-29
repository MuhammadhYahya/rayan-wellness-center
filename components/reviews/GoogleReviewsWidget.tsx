'use client';

import { useEffect, useRef, useState } from 'react';

// SociableKit Google reviews widget (free plan). Its loader script finds
// `.sk-ww-google-reviews` elements and mounts the widget into them. The look,
// filters and pulling in new reviews ("Request sync") are all handled in the
// SociableKit dashboard; no code change needed.
const SOCIABLEKIT_EMBED_ID = '25732672';
const SOCIABLEKIT_SRC = 'https://widgets.sociablekit.com/google-reviews/widget.js';

// How often to check whether the widget has finished drawing, and how long to
// wait before showing it anyway (so a slow SociableKit never hides it forever).
const CHECK_EVERY_MS = 200;
const GIVE_UP_AFTER_MS = 60_000;

// SociableKit draws inside a shadow root on the embed element and shows its own
// spinner there while it fetches the reviews. It's ready once that spinner is
// gone and the reviews take up real space.
function hasRendered(host: Element | null) {
  const root = host?.shadowRoot;
  if (!host || !root) return false;
  if (root.querySelector('.sk-widget-loader')) return false;
  return host.getBoundingClientRect().height > 120;
}

export default function GoogleReviewsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Run the loader on every mount: it only scans the page when it runs, so
    // after a client-side navigation it has to run again to find this widget.
    const script = document.createElement('script');
    script.src = SOCIABLEKIT_SRC;
    script.async = true;
    container.appendChild(script);

    // Keep the skeleton up until the widget has drawn. Two passing checks in a
    // row, so its styles have applied too and it doesn't flash unstyled.
    const host = container.querySelector('.sk-ww-google-reviews');
    const startedAt = Date.now();
    let passedLastCheck = false;
    const timer = window.setInterval(() => {
      const rendered = hasRendered(host);
      if ((rendered && passedLastCheck) || Date.now() - startedAt > GIVE_UP_AFTER_MS) {
        window.clearInterval(timer);
        setReady(true);
      }
      passedLastCheck = rendered;
    }, CHECK_EVERY_MS);

    return () => {
      window.clearInterval(timer);
      script.remove();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative" aria-busy={!ready}>
      {ready ? null : <ReviewsSkeleton />}
      {/* While loading, the widget is laid out (so it can measure itself) but invisible. */}
      <div
        className={`transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'pointer-events-none absolute inset-x-0 top-0 opacity-0'
        }`}
      >
        <div className="sk-ww-google-reviews" data-embed-id={SOCIABLEKIT_EMBED_ID} />
      </div>
    </div>
  );
}

// Grey placeholder cards in the shape of the review cards: 1 on phones,
// 2 on tablets, 3 on laptops.
function ReviewsSkeleton() {
  return (
    <div role="status" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">Loading Google reviews…</span>
      {[0, 1, 2].map((card) => (
        <div
          key={card}
          aria-hidden="true"
          className={`h-[17rem] rounded-xl border border-line bg-white p-6 ${
            card === 1 ? 'hidden sm:block' : card === 2 ? 'hidden lg:block' : ''
          }`}
        >
          <div className="flex animate-pulse flex-col gap-5 motion-reduce:animate-none">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 rounded-full bg-line" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-2/5 rounded bg-line" />
                <div className="h-3 w-1/4 rounded bg-line/70" />
              </div>
            </div>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3, 4].map((star) => (
                <div key={star} className="h-4 w-4 rounded-sm bg-line" />
              ))}
            </div>
            <div className="space-y-2.5">
              <div className="h-3 w-full rounded bg-line/70" />
              <div className="h-3 w-11/12 rounded bg-line/70" />
              <div className="h-3 w-4/5 rounded bg-line/70" />
              <div className="h-3 w-3/5 rounded bg-line/70" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
