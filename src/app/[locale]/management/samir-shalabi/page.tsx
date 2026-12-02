import type { Metadata } from 'next';
import { PersonProfile, type ProfileCopy } from '@/components/PersonProfile';
import { buildMetadata } from '@/lib/seo';
import { LOCALES, DEFAULT_LOCALE, PERSON_PROFILES, isLocale, type Locale } from '@/lib/site';

/**
 * Profile page for Samir Shalabi, Middle East Representative. His team entry
 * has no bio, so `intro` states only his role and what he writes about.
 * Photographs supplied by the firm on 2.12.2026.
 */

const SLUG = 'samir-shalabi';
const DESK = '/images/team/samir-shalabi-hefestos-capital.jpg';

const META: Record<Locale, { title: string; description: string }> = {
  sr: {
    title: 'Samir Shalabi, predstavnik za Bliski istok',
    description:
      'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok. Analize o ulaganjima iz Emirata i zemalja Zaliva u Srbiju.',
  },
  en: {
    title: 'Samir Shalabi, Middle East Representative',
    description:
      'Samir Shalabi, Middle East Representative of Hefestos Capital. Analysis of investment from the UAE and the Gulf into Serbia.',
  },
};

const COPY: Record<Locale, ProfileCopy> = {
  sr: {
    role: 'Predstavnik za Bliski istok, Hefestos Capital',
    intro: [
      'Samir Shalabi predstavlja Hefestos Capital na Bliskom istoku. Piše o ulaganjima iz Ujedinjenih Arapskih Emirata i drugih zemalja Zaliva u Srbiju i o tome kako se srpske kompanije pripremaju za investitore iz tog regiona.',
    ],
    portrait: {
      src: '/images/team/samir-shalabi.jpg',
      width: 900,
      height: 1125,
      alt: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok',
      caption: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok.',
    },
    gallery: [
      {
        src: DESK,
        alt: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok, za radnim stolom',
        caption: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok.',
      },
    ],
    galleryHeading: 'Fotografije',
    articlesHeading: 'Tekstovi Samira Shalabija',
    allArticles: 'Sve analize',
    ctaHeading: 'Razgovor o transakciji',
    ctaBody: 'Za poverljiv razgovor o ulaganju, prodaji ili kupovini kompanije.',
  },
  en: {
    role: 'Middle East Representative, Hefestos Capital',
    intro: [
      'Samir Shalabi represents Hefestos Capital in the Middle East. He writes about investment from the United Arab Emirates and the wider Gulf into Serbia, and about how Serbian companies prepare for investors from the region.',
    ],
    portrait: {
      src: '/images/team/samir-shalabi.jpg',
      width: 900,
      height: 1125,
      alt: 'Samir Shalabi, Middle East Representative of Hefestos Capital',
      caption: 'Samir Shalabi, Middle East Representative of Hefestos Capital.',
    },
    gallery: [
      {
        src: DESK,
        alt: 'Samir Shalabi, Middle East Representative of Hefestos Capital, at his desk',
        caption: 'Samir Shalabi, Middle East Representative of Hefestos Capital.',
      },
    ],
    galleryHeading: 'Photographs',
    articlesHeading: 'Articles by Samir Shalabi',
    allArticles: 'All insights',
    ctaHeading: 'Discuss a transaction',
    ctaBody: 'For a confidential conversation about an investment, a sale or an acquisition.',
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
    keywords: ['Samir Shalabi', 'Hefestos Capital', 'Middle East', 'UAE Serbia investment'],
    ogImage: DESK,
  });
}

export default function Page({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  return <PersonProfile slug={SLUG} locale={locale} copy={COPY[locale]} />;
}
