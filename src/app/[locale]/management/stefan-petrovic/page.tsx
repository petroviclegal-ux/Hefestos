import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section, CTALink } from '@/components/ui';
import { BreadcrumbBar } from '@/components/PageHero';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { profilePageSchema } from '@/lib/structured-data';
import { getContent } from '@/lib/content';
import { getArticles, articleAuthor } from '@/lib/insights';
import { getMessages, href } from '@/lib/i18n';
import {
  LOCALES,
  NAV_PATHS,
  DEFAULT_LOCALE,
  PERSON_PROFILES,
  isLocale,
  type Locale,
} from '@/lib/site';

/**
 * Profile page for Stefan Petrović: the page a search for his name should
 * land on, and the one his byline on every signed article points to.
 *
 * Every photograph here is named after him, captioned, and emitted as an
 * ImageObject `about` his Person entity (same `@id` as the team page and the
 * interview), with his confirmed LinkedIn and PGP Legal profiles as `sameAs`.
 *
 * ACCURACY: facts confirmed by him on 2.12.2026 (lawyer; partner at Hefestos
 * Capital and at PGP Legal) or published on his own LinkedIn profile (Faculty
 * of Law, University of Belgrade; the student commercial law competition run
 * with the Faculty). Event names and the Zlatibor date come from the stage
 * branding in the photographs he supplied.
 */

const SLUG = 'stefan-petrovic';
const PROFILE = PERSON_PROFILES[SLUG];

const PHOTOS = {
  portrait: '/images/team/stefan-petrovic-advokat-partner.jpg',
  desk: '/images/team/stefan-petrovic-advokat-pgp-legal.jpg',
  mindClub: '/images/team/stefan-petrovic-legal-mind-club-2026.jpg',
  proForum: '/images/team/stefan-petrovic-legal-pro-forum-2025.jpg',
  panel: '/images/team/stefan-petrovic-panel-legal-pro-forum.jpg',
  standing: '/images/team/stefan-petrovic-advokat-hefestos-capital.jpg',
  armsCrossed: '/images/team/stefan-petrovic-advokat-za-privredno-pravo.jpg',
  laptop: '/images/team/stefan-petrovic-advokat-partner-hefestos.jpg',
  formal: '/images/team/stefan-petrovic-advokat-portret.jpg',
  speaking: '/images/team/stefan-petrovic-advokat-restrukturiranje.jpg',
};

type Copy = {
  seoTitle: string;
  description: string;
  role: string;
  extra: string;
  portraitAlt: string;
  portraitCaption: string;
  gallery: { src: string; alt: string; caption: string }[];
  galleryHeading: string;
  articlesHeading: string;
  allArticles: string;
  interview: string;
  profilesHeading: string;
  linkedin: string;
  pgp: string;
  ctaHeading: string;
  ctaBody: string;
};

const COPY: Record<Locale, Copy> = {
  sr: {
    seoTitle: 'Stefan Petrović, advokat i partner',
    description:
      'Stefan Petrović, advokat i partner u Hefestos Capital-u i advokatskoj kancelariji PGP Legal u Beogradu. Spajanja i akvizicije i prodaja firmi.',
    role: 'Advokat i partner, Hefestos Capital',
    extra:
      'Govorio je na Legal Pro Forumu 2025 na Zlatiboru i na Legal Mind Clubu 2026. Sa Pravnim fakultetom Univerziteta u Beogradu i kancelarijom PGP Legal organizuje studentsko takmičenje iz privrednog prava.',
    portraitAlt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u',
    portraitCaption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
    gallery: [
      {
        src: PHOTOS.standing,
        alt: 'Stefan Petrović, advokat i partner, ispred zbirke starih akcija',
        caption: 'Stefan Petrović ispred zbirke starih srpskih akcija.',
      },
      {
        src: PHOTOS.armsCrossed,
        alt: 'Stefan Petrović, advokat i partner, pored zastave Srbije',
        caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
      },
      {
        src: PHOTOS.laptop,
        alt: 'Stefan Petrović, advokat i partner, za stolom sa laptopom',
        caption: 'Stefan Petrović, advokat i partner.',
      },
      {
        src: PHOTOS.formal,
        alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u, portret',
        caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
      },
      {
        src: PHOTOS.speaking,
        alt: 'Stefan Petrović, advokat i partner, govori za mikrofonom',
        caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
      },
      {
        src: PHOTOS.mindClub,
        alt: 'Stefan Petrović govori na panelu Legal Mind Club 2026',
        caption: 'Stefan Petrović na panelu Legal Mind Club 2026.',
      },
      {
        src: PHOTOS.proForum,
        alt: 'Stefan Petrović na Legal Pro Forumu 2025 na Zlatiboru',
        caption: 'Stefan Petrović na Legal Pro Forumu 2025, Zlatibor, 19–22. oktobar 2025.',
      },
      {
        src: PHOTOS.panel,
        alt: 'Stefan Petrović, advokat, na panelu Legal Pro Foruma 2025',
        caption: 'Stefan Petrović na panelu Legal Pro Foruma 2025.',
      },
      {
        src: PHOTOS.desk,
        alt: 'Stefan Petrović, advokat i partner u PGP Legal',
        caption: 'Stefan Petrović, advokat i partner u advokatskoj kancelariji PGP Legal.',
      },
    ],
    galleryHeading: 'Fotografije',
    articlesHeading: 'Tekstovi Stefana Petrovića',
    allArticles: 'Sve analize',
    interview: 'Intervju: pouke prve polovine 2026.',
    profilesHeading: 'Profili',
    linkedin: 'LinkedIn',
    pgp: 'PGP Legal',
    ctaHeading: 'Razgovor o transakciji',
    ctaBody: 'Za poverljiv razgovor o prodaji, kupovini ili prikupljanju kapitala.',
  },
  en: {
    seoTitle: 'Stefan Petrović, Lawyer and Partner',
    description:
      'Stefan Petrović, lawyer and partner at Hefestos Capital and at the Belgrade law firm PGP Legal. Mergers and acquisitions, company sales, special situations.',
    role: 'Lawyer and Partner, Hefestos Capital',
    extra:
      'He has spoken at Legal Pro Forum 2025 on Zlatibor and at Legal Mind Club 2026. With the University of Belgrade Faculty of Law and PGP Legal he runs a student competition in commercial law.',
    portraitAlt: 'Stefan Petrović, lawyer and partner at Hefestos Capital',
    portraitCaption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
    gallery: [
      {
        src: PHOTOS.standing,
        alt: 'Stefan Petrović, lawyer and partner, in front of a collection of historic share certificates',
        caption: 'Stefan Petrović in front of the collection of historic Serbian share certificates.',
      },
      {
        src: PHOTOS.armsCrossed,
        alt: 'Stefan Petrović, lawyer and partner, standing beside the Serbian flag',
        caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
      },
      {
        src: PHOTOS.laptop,
        alt: 'Stefan Petrović, lawyer and partner, at a desk with a laptop',
        caption: 'Stefan Petrović, lawyer and partner.',
      },
      {
        src: PHOTOS.formal,
        alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital, portrait',
        caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
      },
      {
        src: PHOTOS.speaking,
        alt: 'Stefan Petrović, lawyer and partner, speaking at a microphone',
        caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
      },
      {
        src: PHOTOS.mindClub,
        alt: 'Stefan Petrović speaking on a Legal Mind Club 2026 panel',
        caption: 'Stefan Petrović on a Legal Mind Club 2026 panel.',
      },
      {
        src: PHOTOS.proForum,
        alt: 'Stefan Petrović at Legal Pro Forum 2025 on Zlatibor',
        caption: 'Stefan Petrović at Legal Pro Forum 2025, Zlatibor, 19–22 October 2025.',
      },
      {
        src: PHOTOS.panel,
        alt: 'Stefan Petrović, lawyer, on a Legal Pro Forum 2025 panel',
        caption: 'Stefan Petrović on a Legal Pro Forum 2025 panel.',
      },
      {
        src: PHOTOS.desk,
        alt: 'Stefan Petrović, lawyer and partner at PGP Legal',
        caption: 'Stefan Petrović, lawyer and partner at the law firm PGP Legal.',
      },
    ],
    galleryHeading: 'Photographs',
    articlesHeading: 'Articles by Stefan Petrović',
    allArticles: 'All insights',
    interview: 'Interview: lessons from the first half of 2026',
    profilesHeading: 'Profiles',
    linkedin: 'LinkedIn',
    pgp: 'PGP Legal',
    ctaHeading: 'Discuss a transaction',
    ctaBody: 'For a confidential conversation about a sale, an acquisition or a capital raise.',
  },
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const copy = COPY[locale];
  return buildMetadata({
    locale,
    segment: PROFILE.path,
    title: copy.seoTitle,
    description: copy.description,
    keywords: ['Stefan Petrović', 'Stefan Petrović advokat', 'Hefestos Capital', 'PGP Legal'],
    ogImage: PHOTOS.proForum,
  });
}

export default function StefanPetrovicPage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const t = getMessages(locale);
  const copy = COPY[locale];
  const person = getContent(locale).management.people.find((p) => p.slug === SLUG);
  if (!person) notFound();

  const path = href(locale, PROFILE.path);
  const signed = getArticles(locale).filter((a) => articleAuthor(a) === SLUG);
  const interview = getArticles(locale).find((a) => a.about?.slug === SLUG);

  return (
    <>
      <BreadcrumbBar>
        <Breadcrumbs
          items={[
            { name: t.common.home, path: href(locale) },
            { name: t.nav.management, path: href(locale, NAV_PATHS.management) },
            { name: person.name, path },
          ]}
        />
      </BreadcrumbBar>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PHOTOS.portrait}
                alt={copy.portraitAlt}
                width={800}
                height={1200}
                className="aspect-[2/3] w-full max-w-md object-cover"
                loading="eager"
                decoding="async"
              />
              <figcaption className="mt-3 text-xs font-sans uppercase tracking-[0.14em] text-ink/45">
                {copy.portraitCaption}
              </figcaption>
            </figure>

            <div>
              <h1 className="font-serif text-4xl text-ink sm:text-5xl">{person.name}</h1>
              <p className="mt-3 text-sm font-sans uppercase tracking-[0.16em] text-maroon">{copy.role}</p>
              <div className="mt-8 space-y-5">
                {person.bio.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-ink/75">
                    {p}
                  </p>
                ))}
                <p className="text-lg leading-relaxed text-ink/75">{copy.extra}</p>
              </div>

              <h2 className="mt-10 text-xs font-sans uppercase tracking-[0.24em] text-ink/50">
                {copy.profilesHeading}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-6 text-sm">
                <li>
                  <a href={PROFILE.sameAs[0]} rel="me noopener" target="_blank" className="text-maroon hover:underline">
                    {copy.linkedin}
                  </a>
                </li>
                <li>
                  <a href={PROFILE.sameAs[1]} rel="me noopener" target="_blank" className="text-maroon hover:underline">
                    {copy.pgp}
                  </a>
                </li>
                {interview ? (
                  <li>
                    <Link
                      href={`${href(locale, NAV_PATHS.insights)}${interview.slug}/`}
                      className="text-maroon hover:underline"
                    >
                      {copy.interview}
                    </Link>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-bone-200/50">
        <Container>
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.galleryHeading}</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {copy.gallery.map((g) => (
              <figure key={g.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.src}
                  alt={g.alt}
                  className={`w-full object-cover ${g.src === PHOTOS.desk || g.src === PHOTOS.standing || g.src === PHOTOS.formal ? 'aspect-[3/2] object-top' : 'aspect-[3/2]'}`}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="mt-3 text-sm leading-relaxed text-ink/60">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.articlesHeading}</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {signed.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`${href(locale, NAV_PATHS.insights)}${a.slug}/`}
                  className="font-serif text-lg text-ink transition-colors hover:text-maroon"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <CTALink href={href(locale, NAV_PATHS.insights)} variant="ghost">
              {copy.allArticles}
            </CTALink>
          </div>
        </Container>
      </Section>

      <Section className="bg-ink text-bone">
        <Container>
          <div className="max-w-prose">
            <h2 className="font-serif text-3xl text-bone">{copy.ctaHeading}</h2>
            <p className="mt-5 leading-relaxed text-bone/75">{copy.ctaBody}</p>
            <div className="mt-10">
              <CTALink href={href(locale, NAV_PATHS.contact)} tone="light" variant="solid">
                {t.common.getInTouch}
              </CTALink>
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={profilePageSchema({
          slug: SLUG,
          name: person.name,
          jobTitle: person.role,
          description: person.bio[0],
          path,
          images: [
            { src: PHOTOS.portrait, caption: copy.portraitCaption },
            ...copy.gallery.map((g) => ({ src: g.src, caption: g.caption })),
            ...(person.photo ? [{ src: person.photo, caption: person.name }] : []),
          ],
          alumniOf:
            locale === 'sr'
              ? 'Pravni fakultet Univerziteta u Beogradu'
              : 'University of Belgrade Faculty of Law',
          alsoWorksFor: { name: 'PGP Legal', url: 'https://pgplegal.rs/' },
        })}
      />
    </>
  );
}
