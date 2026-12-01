import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { AiFillTikTok } from 'react-icons/ai';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

import {
  BUSINESS_NAME,
  DEVELOPER_NAME,
  DEVELOPER_WHATSAPP_URL,
  EMAIL,
  LOCATION,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SOCIAL_LINKS,
} from '@/lib/site';
import { getFooterServices } from '@/lib/sanity/queries';
import { displayTitle, serviceAnchor } from '@/lib/service-display';
import Logo from './Logo';

const socials = [
  { href: SOCIAL_LINKS.facebook, label: 'Facebook', Icon: FaFacebookF },
  { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: FaInstagram },
  { href: SOCIAL_LINKS.tiktok, label: 'TikTok', Icon: AiFillTikTok },
];

// The "Our services" list comes from Sanity, so a service added there appears here
// on its own. Each name links to that service on the Services page. Only a few
// show here (full list is on the Services page) so this column stays about the
// same height as "Quick links" and "Contact us".
const FOOTER_SERVICES_SHOWN = 3;

export default async function Footer() {
  const services = await getFooterServices();
  const shownServices = services.slice(0, FOOTER_SERVICES_SHOWN);

  return (
    <footer id="site-footer" className="border-t border-line-dark bg-forest pb-[6.5rem] pt-[3.75rem] text-ivory lg:pb-7">
      <div className="site-container">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-10 lg:grid-cols-[1.3fr_0.8fr_1fr_1.5fr] lg:gap-12">
          <div className="col-span-2 sm:col-span-1">
            <Logo />
            <p className="mt-5 max-w-[26rem] text-[0.9375rem] leading-[1.75] text-ivory-muted">
              Expert healing, compassionate care.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-sage">Quick links</h2>
            <ul className="mt-[1.125rem] grid grid-cols-2 grid-rows-4 grid-flow-col gap-x-5 gap-y-3 text-[0.9375rem] leading-normal">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-sage">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-sage">Our services</h2>
            <ul className="mt-[1.125rem] space-y-3 text-[0.9375rem] leading-normal">
              {shownServices.length > 0 ? (
                shownServices.map((service) => (
                  <li key={service._id}>
                    <Link href={`/services#${serviceAnchor(service)}`} className="transition-colors hover:text-sage">
                      {displayTitle(service.title)}
                    </Link>
                  </li>
                ))
              ) : (
                <li>
                  <Link href="/services" className="transition-colors hover:text-sage">
                    View all treatments
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 font-medium text-sage transition-colors hover:text-white"
                >
                  See more
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-sage">Contact us</h2>
            <ul className="mt-[1.125rem] space-y-3.5 text-[0.9375rem] leading-normal">
              <li>
                <a href={`tel:${PHONE_TEL}`} className="flex items-start gap-2.5 transition-colors hover:text-sage">
                  <Phone className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-sage" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex min-w-0 items-start gap-2.5 [overflow-wrap:anywhere] transition-colors hover:text-sage"
                >
                  <Mail className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-sage" aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 text-sage" aria-hidden="true" />
                {LOCATION}
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright sits above the line; the developer credit is below it. Both centred. */}
        <p className="mt-12 pb-5 text-center text-sm text-ivory-muted">
          © {new Date().getFullYear()} {BUSINESS_NAME} · {LOCATION}
        </p>
        <p className="border-t border-line-dark pt-5 text-center text-[0.8125rem] text-ivory-muted">
          Developed by{' '}
          <a
            href={DEVELOPER_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ivory underline-offset-4 transition-colors hover:text-sage hover:underline"
          >
            {DEVELOPER_NAME}
          </a>
        </p>
      </div>
    </footer>
  );
}
