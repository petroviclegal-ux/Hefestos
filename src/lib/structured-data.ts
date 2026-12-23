import { site, PERSON_PROFILES, type Locale } from './site';
import { absoluteUrl } from './seo';
import { getContent, type Faq } from './content';

/**
 * Central builders for JSON-LD structured data, keeping name, address and
 * contact details consistent with the verified company facts. Descriptions use
 * advisory/consulting language only.
 */

export function organizationSchema(locale: Locale) {
  const c = getContent(locale);
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'FinancialService'],
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl('/images/hefestos-capital-logo.png'),
    image: absoluteUrl('/og/hefestos-capital.png'),
    description: c.home.heroLead,
    foundingDate: String(site.foundedYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetAddress,
      postalCode: site.address.postalCode,
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      addressCountry: site.address.addressCountry,
    },
    email: site.contact.email,
    telephone: site.contact.phone,
    areaServed: [
      { '@type': 'Place', name: 'Europe' },
      { '@type': 'Place', name: 'Asia' },
      { '@type': 'Place', name: 'Africa' },
    ],
    knowsAbout: [
      'Mergers and Acquisitions',
      'Investment Banking',
      'Corporate Finance',
      'Capital Raising',
      'Joint Ventures',
    ],
    ...(() => {
      const sameAs = [site.contact.linkedin, ...site.profiles].filter(Boolean);
      return sameAs.length ? { sameAs } : {};
    })(),
  };
}

export function professionalServiceSchema(locale: Locale) {
  const c = getContent(locale);
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'FinancialService'],
    '@id': `${site.url}/#service`,
    name: site.name,
    url: site.url,
    image: absoluteUrl('/og/hefestos-capital.png'),
    description: c.services.lead,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetAddress,
      postalCode: site.address.postalCode,
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      addressCountry: site.address.addressCountry,
    },
    telephone: site.contact.phone,
    email: site.contact.email,
    serviceType: c.services.items.map((s) => s.title),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  /** Last substantive revision; falls back to datePublished. */
  dateModified?: string;
  locale: Locale;
  /** Optional cover image path, e.g. '/images/insights/foo.jpg'. */
  image?: string;
  /** Caption for the cover image, if it has one. */
  imageCaption?: string;
  /**
   * The person the article is about — an interview subject. Emitted as a
   * Person carrying the cover photograph, under the same `@id` as that
   * person's entry on the team page, so the two portraits resolve to one
   * individual instead of two namesakes.
   */
  about?: { slug: string; name: string; jobTitle: string };
  /** Slug of the person the cover photograph shows, when it is not `about`. */
  imagePerson?: string;
  /**
   * The person who signs the article. Emitted as a Person under the same
   * `@id` as their profile and team entry, so every signed article adds to
   * one individual rather than to an anonymous organisation byline.
   */
  author?: { slug: string; name: string; jobTitle: string; url: string; image?: string };
}) {
  const pictured = input.about?.slug ?? input.imagePerson;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    inLanguage: input.locale,
    ...(input.image
      ? {
          image: [
            {
              '@type': 'ImageObject',
              contentUrl: absoluteUrl(input.image),
              url: absoluteUrl(input.image),
              ...(input.imageCaption ? { caption: input.imageCaption } : {}),
              representativeOfPage: true,
              ...(pictured ? { about: { '@id': personId(pictured) } } : {}),
            },
          ],
        }
      : {}),
    ...(input.about
      ? {
          about: {
            '@type': 'Person',
            '@id': personId(input.about.slug),
            name: input.about.name,
            jobTitle: input.about.jobTitle,
            ...(input.image ? { image: absoluteUrl(input.image) } : {}),
            worksFor: { '@type': 'Organization', name: site.name, url: site.url },
          },
        }
      : {}),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: input.author
      ? {
          '@type': 'Person',
          '@id': personId(input.author.slug),
          name: input.author.name,
          jobTitle: input.author.jobTitle,
          url: absoluteUrl(input.author.url),
          ...(input.author.image ? { image: absoluteUrl(input.author.image) } : {}),
          ...(PERSON_PROFILES[input.author.slug]?.sameAs.length
            ? { sameAs: [...PERSON_PROFILES[input.author.slug].sameAs] }
            : {}),
          worksFor: { '@type': 'Organization', name: site.name, url: site.url },
        }
      : { '@type': 'Organization', name: site.name, url: site.url },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/images/hefestos-capital-logo.png') },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(input.path) },
  };
}

/**
 * Stable entity id for a person, used everywhere that person is referenced.
 *
 * Without a shared `@id`, the portrait on the team page and the portrait on an
 * interview describe two people who happen to have the same name. Anchored on
 * the English team page in both locales, because the id identifies the person
 * rather than the page they appear on.
 */
export function personId(slug: string): string {
  return `${absoluteUrl('/en/management/')}#${slug}`;
}

/**
 * Person entries for the team page — one per named individual, each with the
 * portrait as `image`.
 *
 * Alt text describes a picture; it does not tell a search engine whose face is
 * in it. Naming the file as the `image` of a Person with this name and job
 * title is what lets the photograph be indexed as a picture *of that person*
 * rather than as decoration on a page that happens to mention them.
 */
export function personSchema(input: {
  people: { slug: string; name: string; role: string; photo?: string; bio: string[] }[];
  /** Locale-prefixed path of the page the people appear on. */
  path: string;
}) {
  return input.people.map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(p.slug),
    name: p.name,
    jobTitle: p.role,
    description: p.bio[0],
    ...(p.photo ? { image: absoluteUrl(p.photo) } : {}),
    ...(PERSON_PROFILES[p.slug]
      ? {
          url: absoluteUrl(`/en/${PERSON_PROFILES[p.slug].path}/`),
          sameAs: [...PERSON_PROFILES[p.slug].sameAs],
        }
      : {}),
    worksFor: { '@type': 'Organization', name: site.name, url: site.url },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(input.path) },
  }));
}

/**
 * ProfilePage for one person: the page a search for their name should land
 * on. Carries every photograph of them on the site as an ImageObject that is
 * `about` the person, their confirmed external profiles as `sameAs`, and both
 * organisations they work for.
 */
export function profilePageSchema(input: {
  slug: string;
  name: string;
  jobTitle: string;
  description: string;
  path: string;
  images: { src: string; caption: string }[];
  alumniOf?: string;
  alsoWorksFor?: { name: string; url: string };
}) {
  const profile = PERSON_PROFILES[input.slug];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': absoluteUrl(input.path),
    url: absoluteUrl(input.path),
    mainEntity: {
      '@type': 'Person',
      '@id': personId(input.slug),
      name: input.name,
      jobTitle: input.jobTitle,
      description: input.description,
      url: absoluteUrl(input.path),
      image: input.images.map((img) => ({
        '@type': 'ImageObject',
        contentUrl: absoluteUrl(img.src),
        url: absoluteUrl(img.src),
        caption: img.caption,
        about: { '@id': personId(input.slug) },
      })),
      worksFor: [
        { '@type': 'Organization', name: site.name, url: site.url },
        ...(input.alsoWorksFor
          ? [{ '@type': 'Organization', name: input.alsoWorksFor.name, url: input.alsoWorksFor.url }]
          : []),
      ],
      ...(input.alumniOf
        ? { alumniOf: { '@type': 'CollegeOrUniversity', name: input.alumniOf } }
        : {}),
      ...(profile ? { sameAs: [...profile.sameAs] } : {}),
    },
  };
}
