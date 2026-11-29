'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Review cards gently fade and rise into place as they scroll into view.
// - Cards already on screen when the page opens are left alone (no flash).
// - Cards that arrive together come in one after another (a short stagger).
// - No movement for people who turned on "reduce motion" on their device,
//   and without JavaScript every card simply shows.
export default function RevealGrid({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = Array.from(grid.querySelectorAll<HTMLElement>('[data-reveal]'));
    const below = items.filter((item) => item.getBoundingClientRect().top > window.innerHeight);
    below.forEach((item) => item.classList.add('reveal-pending'));

    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter((entry) => entry.isIntersecting);
        arriving.forEach((entry, index) => {
          const item = entry.target as HTMLElement;
          item.style.transitionDelay = `${Math.min(index, 3) * 90}ms`;
          item.classList.add('reveal-in');
          observer.unobserve(item);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    below.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      below.forEach((item) => item.classList.remove('reveal-pending', 'reveal-in'));
    };
  }, [children]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
