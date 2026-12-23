import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL, LOCALES, NAV_PATHS, PERSON_PROFILES } from '@/lib/site';
import { getArticles } from '@/lib/insights';
import { getContent } from '@/lib/content';

// Image sitemap, written at build to /image-sitemap.xml and listed in
// robots.txt. Next 14.2 cannot put <image:image> entries in sitemap.xml, so
// the pictures get their own file: it tells Google which page each photograph
// belongs to, which is what lets a portrait rank in Google Images for the
// name on that page.
export const dynamic = 'force-static';

function pageUrl(locale: string, segment: string): string {
  const clean = segment.replace(/^\/+|\/+$/g, '');
  return new URL(clean ? `/${locale}/${clean}/` : `/${locale}/`, SITE_URL).toString();
}

const abs = (src: string) => new URL(src, SITE_URL).toString();

// Every file in /images/team whose name starts with the person's slug, so a
// photograph added to public/ is listed without touching this file.
const TEAM_DIR = path.join(process.cwd(), 'public', 'images', 'team');
const teamFiles = fs.readdirSync(TEAM_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const photosOf = (slug: string) =>
  teamFiles.filter((f) => f === `${slug}.jpg` || f.startsWith(`${slug}-`)).map((f) => `/images/team/${f}`);

export function GET(): Response {
  const entries: { loc: string; images: string[] }[] = [];

  for (const locale of LOCALES) {
    // Home page: the company logo, so Google has a raster logo to show for
    // the brand name instead of picking a team portrait.
    entries.push({ loc: pageUrl(locale, ''), images: ['/images/hefestos-capital-logo.png', '/og/hefestos-capital.png'] });
    const people = getContent(locale).management.people;
    entries.push({
      loc: pageUrl(locale, NAV_PATHS.management),
      images: people.flatMap((p) => (p.photo ? [p.photo] : [])),
    });

    for (const [slug, profile] of Object.entries(PERSON_PROFILES)) {
      entries.push({ loc: pageUrl(locale, profile.path), images: photosOf(slug) });
    }

    for (const a of getArticles(locale)) {
      if (!a.cover) continue;
      const inBody = a.body.flatMap((b) => (b.kind === 'image' ? [b.src] : []));
      entries.push({ loc: pageUrl(locale, `${NAV_PATHS.insights}/${a.slug}`), images: [a.cover.src, ...inBody] });
    }
  }

  const body = entries
    .filter((e) => e.images.length)
    .map(
      (e) =>
        `<url>\n<loc>${e.loc}</loc>\n` +
        [...new Set(e.images)].map((src) => `<image:image><image:loc>${abs(src)}</image:loc></image:image>\n`).join('') +
        '</url>\n',
    )
    .join('');

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    body +
    '</urlset>\n';

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
