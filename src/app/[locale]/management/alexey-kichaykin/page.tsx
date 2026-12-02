import type { Metadata } from 'next';
import { PersonProfile, type ProfileCopy } from '@/components/PersonProfile';
import { buildMetadata } from '@/lib/seo';
import { LOCALES, DEFAULT_LOCALE, PERSON_PROFILES, isLocale, type Locale } from '@/lib/site';

/**
 * Profile page for Alexey Kichaykin, CEO. Bio from content.ts (the firm's own
 * published text). No `sameAs` until he confirms which external profiles are his.
 */

const SLUG = 'alexey-kichaykin';
const COVER = '/images/team/alexey-kichaykin-hefestos-capital.jpg';

const META: Record<Locale, { title: string; description: string }> = {
  sr: {
    title: 'Alexey Kichaykin, izvršni direktor',
    description:
      'Alexey Kichaykin, izvršni direktor Hefestos Capital-a, više od 20 godina u investicionom bankarstvu. Analize o sankcijama i transakcijama u Srbiji.',
  },
  en: {
    title: 'Alexey Kichaykin, Chief Executive Officer',
    description:
      'Alexey Kichaykin, CEO of Hefestos Capital, with over 20 years in investment banking. Analysis of sanctions and their effect on M&A in Serbia.',
  },
};

const COPY: Record<Locale, ProfileCopy> = {
  sr: {
    role: 'Izvršni direktor, Hefestos Capital',
    portrait: {
      src: '/images/team/alexey-kichaykin.jpg',
      width: 853,
      height: 1280,
      alt: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a',
      caption: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a.',
    },
    articlesHeading: 'Tekstovi Alexeya Kichaykina',
    allArticles: 'Sve analize',
    ctaHeading: 'Razgovor o transakciji',
    ctaBody: 'Za poverljiv razgovor o prodaji, kupovini ili prikupljanju kapitala.',
  },
  en: {
    role: 'Chief Executive Officer, Hefestos Capital',
    portrait: {
      src: '/images/team/alexey-kichaykin.jpg',
      width: 853,
      height: 1280,
      alt: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital',
      caption: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital.',
    },
    articlesHeading: 'Articles by Alexey Kichaykin',
    allArticles: 'All insights',
    ctaHeading: 'Discuss a transaction',
    ctaBody: 'For a confidential conversation about a sale, an acquisition or a capital raise.',
  },
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  return buildMetadata({
    locale,
    segment: PERSON_PROFILES[SLUG].path,
    title: META[locale].title,
    description: META[locale].description,
    keywords: ['Alexey Kichaykin', 'Hefestos Capital', 'sanctions', 'M&A Serbia'],
    ogImage: COVER,
  });
}

export default function Page({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  return <PersonProfile slug={SLUG} locale={locale} copy={COPY[locale]} />;
}
