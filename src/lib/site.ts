/**
 * Central site configuration and verified company facts for Hefestos Capital.
 *
 * ACCURACY POLICY: Every fact below is taken from Hefestos Capital's own
 * published materials (hefcap.com). Do NOT invent additional facts (named
 * deals, client names, team members, regulatory claims). Items that still need
 * the client to confirm are marked `TODO(client)`.
 */

// Canonical production domain — apex (non-www), matching the Netlify primary
// domain. `www.hefcap.com` redirects here.
export const SITE_URL = 'https://hefcap.com';

export const LOCALES = ['en', 'sr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Locale-neutral, verified company facts. */
export const site = {
  name: 'Hefestos Capital',
  legalName: 'Hefestos Capital',
  url: SITE_URL,
  foundedYear: 2001,

  // Headline metrics as published by the firm.
  stats: {
    professionals: '30+',
    projects: '600+',
    transactions: '400+',
    transactionValue: '$22bn+',
  },

  address: {
    line1: 'Bulevar Mihajla Pupina 115v',
    line2: '11070 Belgrade',
    city: 'Belgrade',
    country: 'Serbia',
    // Structured for JSON-LD PostalAddress.
    streetAddress: 'Bulevar Mihajla Pupina 115v',
    postalCode: '11070',
    addressLocality: 'Belgrade',
    addressRegion: 'Belgrade',
    addressCountry: 'RS',
    full: 'Bulevar Mihajla Pupina 115v, 11070 Belgrade, Serbia',
  },

  contact: {
    email: 'office@hefcap.com',
    phone: '+381 11 30 20 010',
    phoneHref: '+381113020010',
    // TODO(client): confirm official LinkedIn company page URL.
    linkedin: '',
  },

  /**
   * Public profiles that are definitely this firm, emitted as `sameAs` on the
   * Organization. This is what ties hefcap.com to the entity Google already
   * knows from elsewhere; without it the domain and the company are two
   * unconnected things as far as the index is concerned.
   *
   * ACCURACY: add a URL only once it has been opened and confirmed to be this
   * firm. A wrong entry is worse than an empty list, because it asserts that
   * hefcap.com is some other company.
   *
   * TODO(client): LinkedIn company page, Crunchbase, any chamber or
   * association listing. Note that crunchbase.com/organization/hefestos-capital
   * currently resolves to a different company, so it must not go in here.
   */
  profiles: [] as readonly string[],

  // Google Maps embed centred on the New Belgrade (Novi Beograd) address.
  mapEmbedUrl:
    'https://www.google.com/maps?q=Bulevar%20Mihajla%20Pupina%20115v%2C%20Belgrade%2C%20Serbia&output=embed',
  mapLinkUrl:
    'https://maps.google.com/?q=Bulevar+Mihajla+Pupina+115v,+11070+Belgrade,+Serbia',
} as const;

/** The order of primary navigation items (labels are localised in i18n.ts). */
export const NAV_KEYS = [
  'about',
  'services',
  'trackRecord',
  'sectors',
  'management',
  'insights',
  'contact',
] as const;
export type NavKey = (typeof NAV_KEYS)[number];

/**
 * Standalone landing pages: real pages with their own URL that are reached
 * from the body of the site rather than from the primary navigation.
 *
 * The nav is deliberately left at seven items. These segments are shared by
 * both locales, exactly as the nav segments are, so every URL keeps a valid
 * hreflang pair and the Serbian version of the page targets the Serbian
 * phrasing of the same service.
 */
export const LANDING_PATHS = {
  maAdvisorySerbia: 'ma-advisory-serbia',
  // A Serbian segment in both locales: the page exists for the query
  // "prodaja firme", and the URL is what the Serbian result displays.
  sellACompany: 'prodaja-firme',
  // Same reasoning, for the query "kupovina firme".
  buyACompany: 'kupovina-firme',
  // For the query "procena vrednosti firme".
  valuation: 'procena-vrednosti-firme',
} as const;

/**
 * People with a profile page of their own. The profile is the page a search
 * for the person's name should land on; the team page links to it and every
 * article they sign carries a byline pointing at it.
 *
 * ACCURACY: `sameAs` lists only profiles the person has confirmed as theirs.
 * A wrong entry tells Google a namesake is the same individual.
 */
export const PERSON_PROFILES: Record<
  string,
  { path: string; sameAs: readonly string[]; role: Record<Locale, string> }
> = {
  'stefan-petrovic': {
    path: 'management/stefan-petrovic',
    sameAs: [
      'https://www.linkedin.com/in/stefan-petrovi%C4%87-19b670178/',
      'https://pgplegal.rs/autor/stefan-petrovic/',
    ],
    role: { sr: 'advokat i partner', en: 'lawyer and partner' },
  },
  // TODO(client): add LinkedIn or other profiles once each person confirms them.
  'alexey-kichaykin': {
    path: 'management/alexey-kichaykin',
    sameAs: [],
    role: { sr: 'izvršni direktor', en: 'chief executive officer' },
  },
  'samir-shalabi': {
    path: 'management/samir-shalabi',
    sameAs: [],
    role: { sr: 'predstavnik za Bliski istok', en: 'Middle East representative' },
  },
};

/** Who signs an article unless it says otherwise (see Article.byline). */
export const DEFAULT_AUTHOR = 'stefan-petrovic';

/** Maps a nav key to its (locale-prefixed) path segment. */
export const NAV_PATHS: Record<NavKey, string> = {
  about: 'about',
  services: 'services',
  trackRecord: 'track-record',
  sectors: 'sectors',
  management: 'management',
  insights: 'insights',
  contact: 'contact',
};
