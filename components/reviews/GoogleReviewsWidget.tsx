'use client';

import { useEffect, useRef } from 'react';

// SociableKit Google reviews widget (free plan). Its loader script finds
// `.sk-ww-google-reviews` elements and mounts the widget into them. The look,
// filters and pulling in new reviews ("Request sync") are all handled in the
// SociableKit dashboard; no code change needed.
const SOCIABLEKIT_EMBED_ID = '25732672';
const SOCIABLEKIT_SRC = 'https://widgets.sociablekit.com/google-reviews/widget.js';

export default function GoogleReviewsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Run the loader on every mount: it only scans the page when it runs, so
    // after a client-side navigation it has to run again to find this widget.
    const script = document.createElement('script');
    script.src = SOCIABLEKIT_SRC;
    script.async = true;
    container.appendChild(script);

    return () => script.remove();
  }, []);

  return (
    <div ref={containerRef}>
      <div className="sk-ww-google-reviews" data-embed-id={SOCIABLEKIT_EMBED_ID} />
    </div>
  );
}
