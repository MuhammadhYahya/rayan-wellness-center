// app/page.tsx
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import ServicesGrid from '@/components/home/ServicesGrid';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import SectionHeading from '@/components/home/SectionHeading';
import GoogleIcon from '@/components/icons/GoogleIcon';
import GoogleReviewsWidget from '@/components/reviews/GoogleReviewsWidget';
import GalleryPreview from '@/components/home/GalleryPreview';
import Footer from '@/components/layout/Footer';
import { getCertificateCount, getServices } from '@/lib/sanity/queries';
import {
  BUSINESS_NAME,
  EMAIL,
  GOOGLE_REVIEW_URL,
  PHONE_TEL,
  SITE_URL,
  SOCIAL_LINKS,
} from '@/lib/site';

export default async function Home() {
  const [services, certificateCount] = await Promise.all([
    getServices(),
    getCertificateCount(),
  ]);

  // Structured data so Google understands the business (name, place, contact, services).
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: BUSINESS_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/assets/images/hero-bg.jpg`,
    logo: `${SITE_URL}/assets/logo.png`,
    telephone: PHONE_TEL,
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Keeranthidiya',
      addressRegion: 'Western Province',
      addressCountry: 'LK',
    },
    sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram, SOCIAL_LINKS.tiktok],
    makesOffer: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title },
    })),
  };

  return (
    <main className="min-h-screen overflow-hidden bg-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <Stats certificateCount={certificateCount} />
      <ServicesGrid services={services} />
      <WhyChooseUs certificateCount={certificateCount} />
      {/* Reviews: links sit beside the heading on desktop, under the reviews on phones. */}
      <section aria-labelledby="reviews-title" className="bg-ivory py-[4.5rem] lg:py-28">
        <div className="site-container">
          <SectionHeading
            id="reviews-title"
            eyebrow="Client stories"
            title="What Our Clients Say"
            action={<ReviewLinks />}
          />

          <div className="mt-11 lg:mt-12">
            <GoogleReviewsWidget />
          </div>

          <ReviewLinks className="mt-8 justify-center lg:hidden" />
        </div>
      </section>

      <GalleryPreview />
      <Footer />
    </main>
  );
}

// "See our reviews on Google" + "Read client reviews", shown as one quiet row.
function ReviewLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      {GOOGLE_REVIEW_URL ? (
        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-5 py-2.5 text-[0.9375rem] font-medium text-forest transition-colors hover:border-moss"
        >
          <GoogleIcon className="h-[1.125rem] w-[1.125rem]" />
          See our reviews on Google
        </a>
      ) : null}
      <Link
        href="/reviews"
        className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-moss transition-colors hover:text-forest"
      >
        Read client reviews
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
