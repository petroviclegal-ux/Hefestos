import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Section, Eyebrow, CTALink } from '@/components/ui';
import { PageHero, BreadcrumbBar } from '@/components/PageHero';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Reveal } from '@/components/Reveal';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { faqSchema } from '@/lib/structured-data';
import { getArticle } from '@/lib/insights';
import { getMessages, href } from '@/lib/i18n';
import {
  LOCALES,
  NAV_PATHS,
  LANDING_PATHS,
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
} from '@/lib/site';

/**
 * Buy-side landing page: "kupovina firme" / "buying a company in Serbia".
 *
 * Why this page exists: the site had a pillar for selling a company and one
 * for M&A advisory, but nothing a search for buying a company could land on.
 * Search Console showed "kupovina firme" at an average position of 26 with
 * the sell page answering it.
 *
 * ACCURACY: firm facts are only those already published on the site. The
 * completion steps are procedural steps that exist in Serbian law; the page
 * states no thresholds, rates or statutory deadlines and links to the
 * articles that do. No named deals, clients or results.
 */

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const isSr = locale === 'sr';
  return buildMetadata({
    locale,
    segment: LANDING_PATHS.buyACompany,
    absoluteTitle: true,
    title: isSr
      ? 'Kupovina firme u Srbiji: savetnik za kupovinu kompanije'
      : 'Buying a Company in Serbia: Buy-Side M&A Adviser',
    description: isSr
      ? 'Kupovina firme u Srbiji: kako se nalazi firma na prodaju, procena, dubinska analiza, ugovor o prenosu udela i zatvaranje. Hefestos Capital, M&A savetnik od 2001.'
      : 'Buying a company in Serbia: finding targets, valuation, due diligence, the share transfer and completion. Hefestos Capital, buy-side M&A adviser since 2001.',
    keywords: isSr
      ? [
          'kupovina firme',
          'kupovina firme u Srbiji',
          'kupovina kompanije',
          'firme na prodaju',
          'akvizicija firme',
          'savetnik za kupovinu firme',
        ]
      : [
          'buying a company in Serbia',
          'acquire a company in Serbia',
          'buy-side M&A Serbia',
          'acquisition Serbia',
          'companies for sale Serbia',
        ],
  });
}

const READING = [
  'buying-an-existing-company-serbia',
  'companies-for-sale-in-serbia',
  'price-of-a-doo-company-serbia',
  'change-of-ownership-doo-apr',
  'merger-of-companies-serbia',
  'joint-venture-in-serbia',
  'share-deal-or-asset-deal-in-serbia',
  'due-diligence-what-buyers-look-for',
  'how-to-value-a-business',
  'letter-of-intent-what-binds-you',
  'sale-agreement-warranties-escrow-price-adjustments',
  'acquisition-finance-what-banks-require',
  'merger-control-filing-in-serbia',
  'buying-out-of-bankruptcy-what-you-get',
  'buying-from-a-russian-owned-seller-serbia',
] as const;

type Copy = {
  eyebrow: string;
  h1: string;
  lede: string;
  crumb: string;
  clientsHeading: string;
  clients: { title: string; body: string }[];
  stepsHeading: string;
  stepsIntro: string;
  steps: { title: string; body: string }[];
  hiddenHeading: string;
  hidden: string[];
  checksHeading: string;
  checks: { title: string; body: string }[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  readingHeading: string;
  ctaHeading: string;
  ctaBody: string;
};

const COPY: Record<Locale, Copy> = {
  sr: {
    eyebrow: 'Akvizicije u Srbiji i regionu',
    h1: 'Kupovina firme u Srbiji',
    lede:
      'Savetujemo kupce pri kupovini firme u Srbiji: od izbora ciljne firme i prvog kontakta sa vlasnikom do procene, dubinske analize, ugovora o prenosu udela i upisa u APR. Na strani kupca radimo iz Beograda od 2001.',
    crumb: 'Kupovina firme',
    clientsHeading: 'Za koje kupce radimo',
    clients: [
      {
        title: 'Strateški kupci iz inostranstva',
        body: 'Kompanije koje ulaze na tržište Srbije kupovinom postojeće firme umesto osnivanja nove, jer kupuju kupce, zaposlene, dozvole i lokaciju odjednom.',
      },
      {
        title: 'Domaće firme koje rastu akvizicijama',
        body: 'Kupovina konkurenta, dobavljača ili firme u susednoj delatnosti, kada je brže i jeftinije kupiti tržišni udeo nego ga graditi.',
      },
      {
        title: 'Investicioni fondovi',
        body: 'Fondovi koji traže platformu u Srbiji ili dodatnu akviziciju za postojeću firmu iz portfolija, uz finansiranje dela cene kreditom.',
      },
      {
        title: 'Kupci u posebnim situacijama',
        body: 'Kupovina iz stečaja, od prodavca pod sankcijama ili od vlasnika pod pritiskom poverilaca, gde rok i rizik određuju strukturu više od cene.',
      },
    ],
    stepsHeading: 'Kako teče kupovina firme',
    stepsIntro:
      'Kupovina firme srednje veličine u Srbiji od prvog kontakta do zatvaranja najčešće traje od šest do dvanaest meseci. Najviše vremena odlazi na pronalaženje prave firme i na dubinsku analizu.',
    steps: [
      {
        title: 'Kriterijumi',
        body: 'Delatnost, veličina prihoda i EBITDA, geografija, udeo koji se kupuje i raspon cene. Što su kriterijumi uži, to je pretraga brža, a razgovor sa vlasnikom ozbiljniji.',
      },
      {
        title: 'Pretraga i pristup vlasniku',
        body: 'Pravimo listu firmi koje odgovaraju kriterijumima i kontaktiramo vlasnike direktno, bez otkrivanja imena kupca u prvom krugu. Većina firmi koje vredi kupiti nije javno na prodaji.',
      },
      {
        title: 'Poverljivost i prvi podaci',
        body: 'Posle potpisanog ugovora o poverljivosti kupac dobija finansijske izveštaje i osnovne podatke o poslovanju, dovoljno za prvu procenu vrednosti.',
      },
      {
        title: 'Procena i pismo o namerama',
        body: 'Normalizujemo EBITDA, procenjujemo vrednost i predlažemo strukturu. Pismo o namerama utvrđuje raspon cene, način plaćanja, ekskluzivnost i rok za dubinsku analizu.',
      },
      {
        title: 'Dubinska analiza',
        body: 'Finansijska, poreska, pravna i poslovna provera. Koordiniramo revizore i advokate i prevodimo nalaze u cenu, garancije i uslove za zatvaranje.',
      },
      {
        title: 'Ugovor',
        body: 'Pregovori o ceni, korekciji cene po obrtnom kapitalu i neto dugu, garancijama prodavca, zadržanom delu cene ili escrow računu i, kada se procene razilaze, o earn-outu.',
      },
      {
        title: 'Zatvaranje',
        body: 'Overa potpisa na ugovoru o prenosu udela kod javnog beležnika, upis promene vlasnika u Agenciji za privredne registre, odobrenje Komisije za zaštitu konkurencije kada su prihodi strana iznad zakonskih pragova i plaćanje cene.',
      },
    ],
    hiddenHeading: 'Zašto se dobre firme ne nalaze na oglasima',
    hidden: [
      'Vlasnik zdrave firme u Srbiji retko oglašava da prodaje, jer se ta vest brzo proširi do zaposlenih, kupaca i konkurenata. Firme koje se nude javno su zato češće one koje vlasnik već dugo pokušava da proda, ili one u kojima postoji problem koji se vidi tek u dubinskoj analizi.',
      'Zato kupovinu vodimo kao ciljanu pretragu. Sa vlasnikom razgovaramo pre nego što je on uopšte odlučio da prodaje, objašnjavamo ko je kupac i zašto, i tek tada otvaramo pitanje cene. Takav razgovor traje duže od odgovora na oglas, ali je firma na kraju bolja, a kupac nema konkurenciju u istom procesu.',
    ],
    checksHeading: 'Šta kupac iz inostranstva najčešće ne očekuje',
    checks: [
      {
        title: 'Rezultat koji knjige ne pokazuju',
        body: 'Kroz bilans privatne firme prolaze troškovi vlasnika, zakup od povezanog lica i plate ispod ili iznad tržišnih. Cena se računa od normalizovanog rezultata, ne od onog u bilansu.',
      },
      {
        title: 'Zavisnost od vlasnika',
        body: 'Kada vlasnik lično drži najveće kupce i donosi sve odluke, kupac kupuje i rizik da posao ode sa njim. To se rešava prelaznim periodom, earn-outom ili zadržavanjem manjinskog udela vlasnika.',
      },
      {
        title: 'Pravo preče kupovine i saglasnosti',
        body: 'Kod d.o.o. sa više članova ostali članovi po pravilu imaju pravo preče kupovine. Ugovori sa bankama, zakupodavcima i ključnim kupcima često traže saglasnost za promenu vlasnika.',
      },
      {
        title: 'Udeli ili imovina',
        body: 'Kupovinom udela kupac preuzima firmu sa svim obavezama, i onim koje nisu u bilansu. Kupovinom imovine bira šta preuzima, ali prenos dozvola, ugovora i zaposlenih traje duže i nosi drugačije poreze.',
      },
    ],
    faqHeading: 'Česta pitanja o kupovini firme',
    faq: [
      {
        question: 'Kako naći firmu na prodaju u Srbiji?',
        answer:
          'Oglasi i berze firmi pokazuju mali deo tržišta, i to češće slabiji deo. Kupci koji kupe dobru firmu najčešće je pronađu direktnim pristupom vlasnicima firmi koje odgovaraju njihovim kriterijumima, preko savetnika koji poznaje tržište i vodi taj kontakt poverljivo.',
      },
      {
        question: 'Koliko traje kupovina firme u Srbiji?',
        answer:
          'Od prvog kontakta sa vlasnikom do zatvaranja realno je šest do dvanaest meseci za firmu srednje veličine. Sam prenos udela posle potpisivanja traje kraće, ali kada je potrebno odobrenje Komisije za zaštitu konkurencije, ono ulazi u rok za zatvaranje.',
      },
      {
        question: 'Može li stranac da kupi firmu u Srbiji?',
        answer:
          'Može. Strano lice kupuje udeo ili akcije srpske firme pod istim uslovima kao domaće, a promena vlasnika upisuje se u Agenciji za privredne registre. Posebna pravila važe za pojedina dobra koja firma drži, na primer poljoprivredno zemljište, i za delatnosti kojima je potrebna dozvola.',
      },
      {
        question: 'Da li je bolje kupiti udeo ili imovinu firme?',
        answer:
          'Zavisi od toga koliko se obaveza firme može proveriti. Kupovina udela je brža i zadržava ugovore i dozvole, ali kupac preuzima i nepoznate obaveze, pa se štiti garancijama i zadržanim delom cene. Kupovina imovine je čistija, ali sporija i poreski drugačija. Razlike su detaljno opisane u tekstu o prodaji udela ili imovine.',
      },
      {
        question: 'Koliko košta savetnik na strani kupca?',
        answer:
          'Najčešće je to mesečna naknada za pretragu i analizu i provizija na uspeh koja se plaća samo ako do kupovine dođe. Odnos ta dva dela zavisi od obima pretrage i veličine transakcije i dogovara se pre početka rada.',
      },
    ],
    readingHeading: 'Detaljnije o pojedinim koracima',
    ctaHeading: 'Razgovor o kriterijumima',
    ctaBody:
      'Prvi razgovor je poverljiv i bez obaveze. Dovoljno je da znate šta tražite i u kom rasponu cene. Reći ćemo vam koliko takvih firmi realno postoji i kako bi pretraga izgledala.',
  },
  en: {
    eyebrow: 'Acquisitions in Serbia and the region',
    h1: 'Buying a Company in Serbia',
    lede:
      'We advise buyers acquiring a company in Serbia, from choosing a target and the first approach to its owner through valuation, due diligence, the share transfer agreement and registration. We have acted for buyers from Belgrade since 2001.',
    crumb: 'Buying a company',
    clientsHeading: 'The buyers we act for',
    clients: [
      {
        title: 'Strategic buyers from abroad',
        body: 'Companies entering the Serbian market by acquiring an existing business instead of setting one up, because they buy customers, staff, permits and a location at once.',
      },
      {
        title: 'Serbian companies growing by acquisition',
        body: 'Buying a competitor, a supplier or a business in an adjacent line, when buying market share is faster and cheaper than building it.',
      },
      {
        title: 'Investment funds',
        body: 'Funds looking for a platform in Serbia or a bolt-on for an existing portfolio company, with part of the price financed by debt.',
      },
      {
        title: 'Buyers in special situations',
        body: 'Acquisitions out of bankruptcy, from a sanctioned seller or from an owner under creditor pressure, where timing and risk shape the structure more than the price does.',
      },
    ],
    stepsHeading: 'How buying a company works',
    stepsIntro:
      'Buying a mid-sized Serbian company usually takes six to twelve months from first contact to completion. Most of that time goes on finding the right company and on due diligence.',
    steps: [
      {
        title: 'Criteria',
        body: 'Sector, revenue and EBITDA range, geography, the stake being bought and the price range. The narrower the criteria, the faster the search and the more serious the conversation with the owner.',
      },
      {
        title: 'Search and approach',
        body: 'We build a list of companies that fit and approach their owners directly, without naming the buyer in the first round. Most companies worth buying are not openly for sale.',
      },
      {
        title: 'Confidentiality and first data',
        body: 'Once a confidentiality agreement is signed, the buyer receives financial statements and core business data, enough for a first view on value.',
      },
      {
        title: 'Valuation and letter of intent',
        body: 'We normalise EBITDA, value the business and propose a structure. The letter of intent sets the price range, payment terms, exclusivity and the due diligence timetable.',
      },
      {
        title: 'Due diligence',
        body: 'Financial, tax, legal and commercial review. We coordinate the auditors and lawyers and turn their findings into price, warranties and conditions to completion.',
      },
      {
        title: 'The agreement',
        body: 'Negotiating the price, the adjustment for working capital and net debt, the seller’s warranties, a retention or escrow and, where views on value differ, an earn-out.',
      },
      {
        title: 'Completion',
        body: 'Notarial certification of signatures on the share transfer agreement, registration of the new owner with the Business Registers Agency, competition clearance where the parties’ revenues exceed the statutory thresholds, and payment of the price.',
      },
    ],
    hiddenHeading: 'Why good companies are not on listing sites',
    hidden: [
      'The owner of a healthy Serbian company rarely advertises a sale, because word reaches staff, customers and competitors quickly. Companies offered publicly are therefore more often ones the owner has been trying to sell for a long time, or ones with a problem that only shows in due diligence.',
      'We therefore run an acquisition as a targeted search. We speak to owners before they have decided to sell, explain who the buyer is and why, and only then raise price. That conversation takes longer than answering a listing, but the company is better and the buyer faces no competition in the same process.',
    ],
    checksHeading: 'What buyers from abroad least expect',
    checks: [
      {
        title: 'Earnings the accounts do not show',
        body: 'The accounts of a private company carry owner costs, rent paid to a related party and salaries above or below market. Price is set on normalised earnings, not on the reported figure.',
      },
      {
        title: 'Owner dependency',
        body: 'Where the owner personally holds the largest customers and makes every decision, the buyer also buys the risk that the business leaves with them. A transition period, an earn-out or a retained minority stake deals with it.',
      },
      {
        title: 'Pre-emption rights and consents',
        body: 'In a d.o.o. with several members the others usually have a right of first refusal. Contracts with banks, landlords and key customers often require consent to a change of owner.',
      },
      {
        title: 'Shares or assets',
        body: 'Buying shares means taking the company with all its liabilities, including those off the balance sheet. Buying assets lets the buyer choose what it takes, but moving permits, contracts and staff takes longer and is taxed differently.',
      },
    ],
    faqHeading: 'Frequently asked questions about buying a company',
    faq: [
      {
        question: 'How do I find a company for sale in Serbia?',
        answer:
          'Listings and business-for-sale sites show a small part of the market, and more often the weaker part. Buyers who end up with a good company usually find it by approaching the owners of companies that fit their criteria directly, through an adviser who knows the market and keeps that contact confidential.',
      },
      {
        question: 'How long does it take to buy a company in Serbia?',
        answer:
          'Six to twelve months from first contact with the owner to completion is realistic for a mid-sized business. The share transfer itself is quicker once signed, but where competition clearance is needed it sets the completion timetable.',
      },
      {
        question: 'Can a foreign company buy a Serbian company?',
        answer:
          'Yes. A foreign buyer acquires shares in a Serbian company on the same terms as a domestic one, and the change of owner is registered with the Business Registers Agency. Separate rules apply to certain assets the company may hold, such as agricultural land, and to licensed activities.',
      },
      {
        question: 'Is it better to buy the shares or the assets?',
        answer:
          'It depends on how far the company’s liabilities can be verified. A share deal is faster and keeps contracts and permits in place, but the buyer takes on unknown liabilities and protects itself with warranties and a retention. An asset deal is cleaner but slower and taxed differently. The article on share deals and asset deals sets out the differences.',
      },
      {
        question: 'What does a buy-side adviser charge?',
        answer:
          'Usually a monthly retainer for the search and analysis and a success fee payable only if an acquisition completes. How the two are weighted depends on the scope of the search and the size of the transaction, and is agreed before work starts.',
      },
    ],
    readingHeading: 'The individual steps in more depth',
    ctaHeading: 'A conversation about your criteria',
    ctaBody:
      'The first conversation is confidential and carries no obligation. It is enough to know what you are looking for and in what price range. We will tell you how many such companies realistically exist and what a search would look like.',
  },
};

export default function BuyACompanyPage({ params }: { params: { locale: string } }) {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const t = getMessages(locale);
  const copy = COPY[locale];
  const reading = READING.map((slug) => getArticle(locale, slug)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a),
  );

  return (
    <>
      <PageHero
        image="/images/insight-valuation.jpg"
        alt=""
        eyebrow={copy.eyebrow}
        title={copy.h1}
        lede={copy.lede}
      />
      <BreadcrumbBar>
        <Breadcrumbs
          items={[
            { name: t.common.home, path: href(locale) },
            { name: t.nav.services, path: href(locale, NAV_PATHS.services) },
            { name: copy.crumb, path: href(locale, LANDING_PATHS.buyACompany) },
          ]}
        />
      </BreadcrumbBar>

      {/* WHO WE ACT FOR */}
      <Section>
        <Container>
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.clientsHeading}</h2>
          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {copy.clients.map((item, i) => (
              <Reveal key={item.title} delay={i * 50} className="bg-bone p-8">
                <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* STEPS */}
      <Section className="bg-bone-200/50">
        <Container>
          <div className="max-w-prose">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.stepsHeading}</h2>
            <p className="mt-6 leading-relaxed text-ink/75">{copy.stepsIntro}</p>
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {copy.steps.map((step, i) => (
              <li key={step.title} className="bg-bone p-8">
                <span className="font-sans text-xs uppercase tracking-[0.14em] text-maroon">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif text-xl text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* HIDDEN MARKET */}
      <Section className="bg-ink text-bone">
        <Container>
          <div className="max-w-prose">
            <Eyebrow className="text-maroon-light">{copy.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-serif text-2xl text-bone sm:text-3xl">{copy.hiddenHeading}</h2>
            <div className="mt-8 space-y-6">
              {copy.hidden.map((p, i) => (
                <p key={i} className="leading-relaxed text-bone/75">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* CHECKS */}
      <Section>
        <Container>
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.checksHeading}</h2>
          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {copy.checks.map((item) => (
              <div key={item.title} className="bg-bone p-8">
                <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <CTALink href={href(locale, LANDING_PATHS.maAdvisorySerbia)} variant="ghost">
              {t.common.maInSerbia}
            </CTALink>
            <CTALink href={href(locale, LANDING_PATHS.sellACompany)} variant="ghost">
              {t.common.sellACompany}
            </CTALink>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section className="bg-bone-200/50">
        <Container>
          <div className="max-w-prose">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.faqHeading}</h2>
            <div className="mt-10">
              <FAQ items={copy.faq} />
            </div>
          </div>
        </Container>
      </Section>
      <JsonLd data={faqSchema(copy.faq)} />

      {/* RELATED READING */}
      {reading.length > 0 ? (
        <Section>
          <Container>
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.readingHeading}</h2>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {reading.map((a) => (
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
          </Container>
        </Section>
      ) : null}

      {/* CTA */}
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
    </>
  );
}
