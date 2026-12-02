import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section, CTALink } from '@/components/ui';
import { BreadcrumbBar } from '@/components/PageHero';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { profilePageSchema } from '@/lib/structured-data';
import { getContent } from '@/lib/content';
import { getArticles, articleAuthor } from '@/lib/insights';
import { getMessages, href } from '@/lib/i18n';
import { NAV_PATHS, PERSON_PROFILES, type Locale } from '@/lib/site';

/**
 * Profile page for one person with an entry in PERSON_PROFILES: portrait,
 * bio, optional photographs, and every article they sign. Emits ProfilePage
 * JSON-LD with each photograph as an ImageObject `about` the person.
 *
 * Bio paragraphs come from content.ts; `intro` is for a person whose team
 * entry has no bio, and must say nothing beyond what the firm has confirmed.
 */

export type ProfileCopy = {
  role: string;
  intro?: string[];
  portrait: { src: string; width: number; height: number; alt: string; caption: string };
  gallery?: { src: string; alt: string; caption: string }[];
  galleryHeading?: string;
  articlesHeading: string;
  allArticles: string;
  ctaHeading: string;
  ctaBody: string;
};

export function PersonProfile({
  slug,
  locale,
  copy,
}: {
  slug: string;
  locale: Locale;
  copy: ProfileCopy;
}) {
  const t = getMessages(locale);
  const profile = PERSON_PROFILES[slug];
  const person = getContent(locale).management.people.find((p) => p.slug === slug);
  if (!person || !profile) notFound();

  const path = href(locale, profile.path);
  const signed = getArticles(locale).filter((a) => articleAuthor(a) === slug);
  const paragraphs = [...person.bio, ...(copy.intro ?? [])];
  const gallery = copy.gallery ?? [];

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
                src={copy.portrait.src}
                alt={copy.portrait.alt}
                width={copy.portrait.width}
                height={copy.portrait.height}
                className="w-full max-w-md object-cover"
                loading="eager"
                decoding="async"
              />
              <figcaption className="mt-3 text-xs font-sans uppercase tracking-[0.14em] text-ink/45">
                {copy.portrait.caption}
              </figcaption>
            </figure>

            <div>
              <h1 className="font-serif text-4xl text-ink sm:text-5xl">{person.name}</h1>
              <p className="mt-3 text-sm font-sans uppercase tracking-[0.16em] text-maroon">{copy.role}</p>
              <div className="mt-8 space-y-5">
                {paragraphs.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-ink/75">
                    {p}
                  </p>
                ))}
              </div>
              {profile.sameAs.length ? (
                <ul className="mt-8 flex flex-wrap gap-6 text-sm">
                  {profile.sameAs.map((u) => (
                    <li key={u}>
                      <a href={u} rel="me noopener" target="_blank" className="text-maroon hover:underline">
                        {new URL(u).hostname.replace(/^www\./, '')}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      {gallery.length ? (
        <Section className="bg-bone-200/50">
          <Container>
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.galleryHeading}</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {gallery.map((g) => (
                <figure key={g.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.alt} className="aspect-[3/2] w-full object-cover" loading="lazy" decoding="async" />
                  <figcaption className="mt-3 text-sm leading-relaxed text-ink/60">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {signed.length ? (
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
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{a.description}</p>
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
      ) : null}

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
          slug,
          name: person.name,
          jobTitle: person.role,
          description: paragraphs[0] ?? copy.role,
          path,
          images: [
            { src: copy.portrait.src, caption: copy.portrait.caption },
            ...gallery.map((g) => ({ src: g.src, caption: g.caption })),
            ...(person.photo && person.photo !== copy.portrait.src
              ? [{ src: person.photo, caption: person.name }]
              : []),
          ],
        })}
      />
    </>
  );
}
