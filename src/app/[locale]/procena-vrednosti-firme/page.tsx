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
 * Service landing page: "procena vrednosti firme" / "company valuation in
 * Serbia".
 *
 * Why this page exists: Search Console showed "procena vrednosti firme" at an
 * average position of 19 with the how-to-value-a-business article answering
 * it. An article ranks for the explanation; this page answers the commercial
 * side of the same queries ("procena vrednosti preduzeća", "koliko vredi
 * firma", "procena firme cena") and hands the detail to the articles.
 *
 * ACCURACY: firm facts are only those already published on the site (since
 * 2001, 400+ closed transactions, valuation as part of M&A, partnership and
 * special situations mandates). What the client receives is described from
 * the how-to-value-a-business article and the buy-side page. Statutory points
 * (Arts. 50, 51 and 192 of the Companies Act) repeat what the
 * capital-increase and member-exit articles already state. The fee answer
 * repeats the article: included in a sale mandate, otherwise charged per
 * engagement. No fees, durations, deals, clients or results are stated.
 */

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const isSr = locale === 'sr';
  return buildMetadata({
    locale,
    segment: LANDING_PATHS.valuation,
    absoluteTitle: true,
    title: isSr
      ? 'Procena vrednosti firme u Srbiji: metode i savetnik | Hefestos'
      : 'Company Valuation in Serbia: Methods and Adviser | Hefestos',
    description: isSr
      ? 'Procena vrednosti firme u Srbiji: DCF, multiplikatori, neto imovina, normalizovana EBITDA i neto dug. Hefestos Capital, savetnik u transakcijama od 2001.'
      : 'Company valuation in Serbia: DCF, trading and deal multiples, net asset value, normalised EBITDA and net debt. Hefestos Capital, M&A adviser since 2001.',
    keywords: isSr
      ? [
          'procena vrednosti firme',
          'procena vrednosti preduzeća',
          'koliko vredi firma',
          'koliko vredi moja firma',
          'vrednost firme',
          'procena firme cena',
          'procena vrednosti kapitala',
        ]
      : [
          'company valuation Serbia',
          'business valuation Serbia',
          'valuation of a Serbian company',
          'what is my company worth',
          'EBITDA multiple Serbia',
        ],
    ogImage: '/images/insights/valuation.jpg',
  });
}

const READING = [
  'how-to-value-a-business',
  'normalised-ebitda-adjustments-buyers-accept',
  'price-of-a-doo-company-serbia',
  'when-to-sell-a-company',
  'how-to-sell-a-company',
  'earn-outs-explained',
  'capital-increase-in-a-serbian-doo',
  'member-exit-and-expulsion-doo-serbia',
] as const;

type Copy = {
  eyebrow: string;
  h1: string;
  lede: string;
  crumb: string;
  whoHeading: string;
  who: { title: string; body: string }[];
  methodsHeading: string;
  methodsIntro: string;
  fitsLabel: string;
  methods: { title: string; body: string; fits: string }[];
  basisHeading: string;
  basis: string[];
  purposeHeading: string;
  purposeIntro: string;
  purposes: { title: string; body: string }[];
  purposeNote: string;
  deliverHeading: string;
  deliver: string[];
  docsHeading: string;
  docs: string[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  readingHeading: string;
  ctaHeading: string;
  ctaBody: string;
};

const COPY: Record<Locale, Copy> = {
  sr: {
    eyebrow: 'Procena vrednosti preduzeća',
    h1: 'Procena vrednosti firme',
    lede:
      'Procena vrednosti firme odgovara na pitanje koliko vredi firma u konkretnoj situaciji: pred prodaju, pred ponudu za kupovinu, pri ulasku investitora ili izlasku člana iz društva. Hefestos Capital savetuje u transakcijama iz Beograda od 2001. godine i zatvorio je više od 400 transakcija.',
    crumb: 'Procena vrednosti firme',
    whoHeading: 'Kome je potrebna procena vrednosti',
    who: [
      {
        title: 'Vlasniku pred prodaju',
        body: 'Procena pre prvog kontakta sa kupcem daje realan raspon cene i pokazuje koje korekcije rezultata treba dokumentovati. Vlasnik koji izađe na tržište bez nje prvu cifru čuje od kupca, i od te cifre se dalje pregovara.',
      },
      {
        title: 'Kupcu pred ponudu',
        body: 'Kupac procenjuje firmu pre pisma o namerama, koje utvrđuje raspon cene i strukturu plaćanja. Nalazi dubinske analize posle toga menjaju i procenu i ugovor.',
      },
      {
        title: 'Partnerima u otkupu ili sporu',
        body: 'Kada o naknadi za istupanje člana iz opravdanog razloga odlučuje sud, polazi od tržišne vrednosti udela na dan podnošenja tužbe i ne ide ispod srazmernog dela neto imovine, osim ako osnivački akt predviđa drugi način (član 192 Zakona o privrednim društvima).',
      },
      {
        title: 'Pri ulasku investitora',
        body: 'U dokapitalizaciji vrednost firme pre ulaganja određuje koliki udeo investitor dobija. Za uplatu od 500 hiljada evra on dobija trećinu firme koja pre ulaganja vredi milion evra, a sedminu firme koja vredi tri miliona.',
      },
      {
        title: 'Za finansiranje kod banke',
        body: 'Banka koja kreditira kupovinu firme proverava da li cena odgovara novčanom toku iz koga će se kredit otplaćivati. Kupac istu procenu koristi dva puta: u pregovorima sa prodavcem i u zahtevu za kredit.',
      },
      {
        title: 'U nasleđu i sporazumnom izlasku člana',
        body: 'Kada naslednici dele udeo ili jedan od njih isplaćuje ostale, potreban im je dogovor o vrednosti udela. Isto pitanje otvara sporazumni izlazak člana, kada mu društvo ili ostali članovi isplaćuju udeo.',
      },
    ],
    methodsHeading: 'Metode procene vrednosti i kada se koja koristi',
    methodsIntro:
      'U praksi se metode kombinuju. Multiplikatori daju raspon u kome se kupci kreću, DCF pokazuje da li je taj raspon opravdan za konkretnu firmu, a neto imovina postavlja donju granicu kada firma ima značajnu imovinu.',
    fitsLabel: 'Kada se koristi:',
    methods: [
      {
        title: 'Diskontovani novčani tok (DCF)',
        body: 'Sadašnja vrednost novčanih tokova iz plana poslovanja, diskontovanih stopom koja odražava rizik firme i zemlje. Rezultat je osetljiv na pretpostavke o rastu i diskontnoj stopi, pa se uz njega prikazuje kako se vrednost menja kada se te pretpostavke pomere.',
        fits: 'firme u rastu čija sadašnja EBITDA ne pokazuje buduću zaradu, projekti, provera rezultata multiplikatora.',
      },
      {
        title: 'Multiplikatori uporedivih kompanija',
        body: 'Odnos vrednosti preduzeća i EBITDA kotiranih kompanija iz iste delatnosti, primenjen na normalizovanu EBITDA firme. Uporedivih kotiranih kompanija iz Srbije retko ima dovoljno, pa se koriste regionalne i evropske, uz korekciju za veličinu, rast i rizik zemlje.',
        fits: 'profitabilne firme srednje veličine u delatnostima koje imaju kotirane predstavnike.',
      },
      {
        title: 'Multiplikatori iz transakcija',
        body: 'Cene plaćene za uporedive firme u zaključenim transakcijama, izražene kao višestruki iznos EBITDA. Bliže su ceni koju kupac stvarno plaća za kontrolni udeo. Javnih podataka o cenama u srpskim transakcijama ima malo, pa se koriste regionalne transakcije uz korekcije.',
        fits: 'prodaja ili kupovina kontrolnog udela; glavna metoda u pregovorima.',
      },
      {
        title: 'Neto imovina',
        body: 'Fer vrednost imovine umanjena za obaveze. Sposobnost firme da zarađuje ova metoda ne meri, pa se kod profitabilne firme koristi samo kao donja granica.',
        fits: 'holding firme, firme čiju vrednost čine nekretnine, likvidacija.',
      },
    ],
    basisHeading: 'Na čemu se procena zasniva',
    basis: [
      'Polazna tačka je normalizovana EBITDA: rezultat iz poslovanja očišćen od stavki koje se posle transakcije neće ponoviti ili koje odstupaju od tržišnih uslova. Tipične korekcije su lični troškovi vlasnika koji prolaze kroz firmu, zakup prostora od vlasnika sveden na tržišnu cenu, jednokratni trošak sudskog spora i zarada direktora koji bi zamenio vlasnika. Svaka korekcija se množi multiplikatorom, pa korekcije od 60 hiljada evra uz multiplikator 5,5 pomeraju vrednost za 330 hiljada. Kupac zato prihvata samo korekcije koje može da proveri.',
      'Multiplikator primenjen na normalizovanu EBITDA daje vrednost preduzeća. Cenu udela daje tek oduzimanje neto duga, odnosno kredita umanjenih za gotovinu, na dan zatvaranja. Firma koja pred prodaju povuče kredit za investiciju ili isplati dividendu dobija nižu cenu za udeo, iako joj se vrednost preduzeća nije promenila.',
      'Treća stavka je obrtni kapital. Strane ugovaraju normalan nivo obrtnog kapitala sa kojim se firma predaje, a cena se koriguje za razliku između tog nivoa i stanja na dan zatvaranja. Ako je normalan nivo postavljen pola miliona evra iznad stvarnog proseka, cena pada za pola miliona, a glavni iznos u ugovoru ostaje isti.',
    ],
    purposeHeading: 'Procena za prodaju i formalni izveštaj o proceni',
    purposeIntro:
      'Ista firma može imati dve procene različite namene, i one se razlikuju po tome ko ih čita i ko sme da ih potpiše.',
    purposes: [
      {
        title: 'Procena za transakciju',
        body: 'Služi prodavcu ili kupcu da zna raspon u kome se cena realno kreće i na kojim korekcijama će se pregovarati. Rezultat je raspon sa navedenim pretpostavkama, i ostaje interni dokument strane za koju je rađen. Procena koju savetnik radi u okviru mandata za prodaju uključena je u njegovu naknadu.',
      },
      {
        title: 'Formalni izveštaj o proceni',
        body: 'Traži se kada vrednost mora da prihvati treće lice: registar kod nenovčanog uloga, sud, poreski organ ili revizor. Za nenovčani ulog u d.o.o., kada ga članovi ne vrednuju sporazumno, Zakon o privrednim društvima traži procenu ovlašćenog sudskog veštaka, revizora ili drugog ovlašćenog stručnog lica, staru najviše godinu dana od unosa uloga (članovi 50 i 51).',
      },
    ],
    purposeNote:
      'Forma izveštaja, ko ga potpisuje i na koji datum se vrednost utvrđuje zavise od namene. Zato se namena utvrđuje pre početka rada, a kada je u pitanju sud ili registracija, uz advokata.',
    deliverHeading: 'Šta dobijate',
    deliver: [
      'Normalizovanu EBITDA, sa svakom korekcijom obrazloženom i povezanom sa dokumentom koji je potvrđuje.',
      'Raspon vrednosti preduzeća po metodama koje odgovaraju firmi i nameni, sa pretpostavkama na kojima raspon počiva.',
      'Prelaz od vrednosti preduzeća do cene udela, preko neto duga i normalnog nivoa obrtnog kapitala.',
      'Pregled stavki koje snižavaju raspon i mogu se urediti pre prodaje: zavisnost od vlasnika, koncentracija kupaca, ugovori sa povezanim licima.',
      'Kod kupovine, procenu povezanu sa predlogom strukture i cene za pismo o namerama.',
    ],
    docsHeading: 'Šta nam je potrebno od vas',
    docs: [
      'Finansijski izveštaji za poslednje tri godine, revidirani ako postoje.',
      'Bruto bilans i interni izveštaji za tekuću godinu.',
      'Plan poslovanja ili budžet; za DCF je neophodan.',
      'Spisak kredita, lizinga i drugih finansijskih obaveza, sa stanjem gotovine.',
      'Prihodi po kupcima i najvažniji ugovori sa kupcima i dobavljačima.',
      'Transakcije sa povezanim licima i lični troškovi vlasnika koji prolaze kroz firmu.',
      'Nekretnine i značajna oprema, sa podatkom da li su na firmi ili na vlasniku.',
    ],
    faqHeading: 'Česta pitanja o proceni vrednosti firme',
    faq: [
      {
        question: 'Koliko košta procena vrednosti firme?',
        answer:
          'Zavisi od namene. Procena koju radimo u okviru mandata za prodaju firme uključena je u naknadu za taj mandat. Samostalna procena, a posebno ona sa formalnim izveštajem za sudske, poreske ili računovodstvene potrebe, naplaćuje se po angažmanu, prema veličini firme i složenosti. Iznos se dogovara pre početka rada, kada su poznati namena i obim dokumentacije.',
      },
      {
        question: 'Koliko traje procena vrednosti firme?',
        answer:
          'Najviše zavisi od toga koliko su podaci uređeni i koliko brzo stižu. Firma sa urednim izveštajima, bruto bilansom za tekuću godinu i dokumentovanim korekcijama dolazi do raspona brže od firme u kojoj se lični troškovi vlasnika i poslovi sa povezanim licima tek izdvajaju iz knjiga. Formalni izveštaj traje duže od procene za pregovore, jer svaka pretpostavka mora biti dokumentovana u propisanoj formi. Rok se dogovara posle prvog pregleda dokumentacije.',
      },
      {
        question: 'Kako se računa koliko vredi firma?',
        answer:
          'Za profitabilnu firmu srednje veličine polazna tačka je normalizovana EBITDA pomnožena multiplikatorom za delatnost i veličinu, umanjena za neto dug na dan zatvaranja. Multiplikator zavisi od rasta, zavisnosti od vlasnika, koncentracije kupaca i broja kupaca u procesu, pa se realan raspon dobija tek posle normalizacije rezultata.',
      },
      {
        question: 'Koja metoda procene vrednosti preduzeća je najbolja?',
        answer:
          'Ona koja odgovara firmi i nameni, a najčešće kombinacija. Za profitabilnu firmu u prodaji glavna metoda su multiplikatori iz transakcija i uporedivih kompanija, a DCF proverava rezultat. Kod holding firme ili firme čiju vrednost čine nekretnine polazi se od neto imovine. Firma u brzom rastu, čija sadašnja EBITDA ne pokazuje buduću zaradu, procenjuje se pre svega DCF metodom.',
      },
      {
        question: 'Da li je vrednost firme isto što i kapital iz bilansa?',
        answer:
          'Retko. Knjigovodstveni kapital pokazuje istorijski uloženo i zadržano, a cena u transakciji zavisi od novčanog toka koji firma donosi i od rizika koji kupac preuzima. Firma sa malim kapitalom i stabilnom EBITDA može vredeti višestruko više od kapitala, a firma sa mnogo imovine i slabim rezultatom manje od njega.',
      },
    ],
    readingHeading: 'Detaljnije o proceni i ceni firme',
    ctaHeading: 'Razgovor o vrednosti vaše firme',
    ctaBody:
      'Prvi razgovor je poverljiv i bez obaveze. Za njega su dovoljni poslednji finansijski izveštaji i okvirni podaci o tekućoj godini. Reći ćemo vam koja metoda odgovara nameni procene i šta je potrebno da bi raspon bio pouzdan.',
  },
  en: {
    eyebrow: 'Business valuation',
    h1: 'Company valuation in Serbia',
    lede:
      'A company valuation answers what a business is worth in a specific situation: before a sale, before an offer to buy, when an investor comes in or a member leaves. Hefestos Capital has advised on transactions from Belgrade since 2001 and has closed more than 400 of them.',
    crumb: 'Company valuation',
    whoHeading: 'Who needs a valuation',
    who: [
      {
        title: 'An owner before a sale',
        body: 'A valuation before the first buyer contact gives a realistic price range and shows which earnings adjustments need documenting. An owner who goes to market without one hears the first number from the buyer, and the negotiation starts from that number.',
      },
      {
        title: 'A buyer before an offer',
        body: 'The buyer values the company before the letter of intent, which sets the price range and the payment structure. Due diligence findings then change both the valuation and the agreement.',
      },
      {
        title: 'Partners in a buy-out or a dispute',
        body: 'Where a court sets the compensation for a member leaving for a justified reason, it starts from the market value of the share on the date the claim is filed and does not go below the member’s proportionate share of net assets, unless the founding act provides another method (Art. 192 of the Companies Act).',
      },
      {
        title: 'An investor coming in',
        body: 'In a capital increase the pre-money value decides what stake the investor receives. For EUR 500 thousand an investor gets a third of a company worth EUR 1 million before the investment, and a seventh of one worth EUR 3 million.',
      },
      {
        title: 'Bank financing',
        body: 'A bank lending for an acquisition checks whether the price matches the cash flow that will repay the loan. The buyer uses the same valuation twice: in the negotiation with the seller and in the loan application.',
      },
      {
        title: 'Inheritance and an agreed member exit',
        body: 'When heirs divide a share, or one of them pays out the others, they need to agree on its value. An agreed exit raises the same question, when the company or the remaining members pay out the leaving member’s share.',
      },
    ],
    methodsHeading: 'Valuation methods and when each fits',
    methodsIntro:
      'In practice the methods are combined. Multiples give the range buyers move in, DCF shows whether that range is justified for this company, and net asset value sets a floor where the company holds substantial assets.',
    fitsLabel: 'When it fits:',
    methods: [
      {
        title: 'Discounted cash flow (DCF)',
        body: 'The present value of the cash flows in the business plan, discounted at a rate that reflects company and country risk. The result is sensitive to the growth and discount rate assumptions, so it is shown alongside how value changes when those assumptions move.',
        fits: 'growing companies whose current EBITDA does not show future earnings, projects, a check on the multiples.',
      },
      {
        title: 'Comparable company multiples',
        body: 'The ratio of enterprise value to EBITDA for listed companies in the same sector, applied to the company’s normalised EBITDA. Serbia rarely has enough comparable listed companies, so regional and European ones are used, adjusted for size, growth and country risk.',
        fits: 'profitable mid-sized companies in sectors with listed peers.',
      },
      {
        title: 'Transaction multiples',
        body: 'Prices paid for comparable companies in completed deals, expressed as a multiple of EBITDA. They come closer to what a buyer actually pays for a controlling stake. Published prices for Serbian deals are scarce, so regional transactions are used with adjustments.',
        fits: 'the sale or purchase of a controlling stake; the main method in negotiation.',
      },
      {
        title: 'Net asset value',
        body: 'The fair value of assets less liabilities. The method does not measure the company’s earning power, so for a profitable business it serves only as a floor.',
        fits: 'holding companies, property-heavy companies, liquidation.',
      },
    ],
    basisHeading: 'What the valuation is built on',
    basis: [
      'The starting point is normalised EBITDA: operating profit cleaned of items that will not recur after the transaction or that depart from market terms. Typical adjustments are the owner’s personal costs run through the company, rent paid to the owner restated at market rate, the one-off cost of a lawsuit and the salary of a director who would replace the owner. Each adjustment is multiplied by the multiple, so EUR 60 thousand of adjustments at a multiple of 5.5 moves value by EUR 330 thousand. A buyer therefore accepts only adjustments it can verify.',
      'The multiple applied to normalised EBITDA gives enterprise value. The price of the shares follows only once net debt, borrowings less cash on the completion date, is deducted. A company that draws a loan for an investment or pays a dividend just before a sale gets a lower price for its shares although its enterprise value has not changed.',
      'The third element is working capital. The parties agree a normal level of working capital the business is handed over with, and the price is adjusted by the difference between that level and the figure at completion. If the normal level is set half a million euros above the genuine average, the price falls by half a million and the headline number in the agreement stays the same.',
    ],
    purposeHeading: 'A valuation for a sale and a formal valuation report',
    purposeIntro:
      'The same company can have two valuations made for different purposes, and they differ in who reads them and who may sign them.',
    purposes: [
      {
        title: 'A valuation for a transaction',
        body: 'It tells the seller or the buyer the range the price can realistically move in and which adjustments will be negotiated. The result is a range with its assumptions stated, and it stays an internal document of the party it was made for. A valuation done by the adviser within a sale mandate is included in the adviser’s fee.',
      },
      {
        title: 'A formal valuation report',
        body: 'It is needed when a third party has to accept the value: the registry for an in-kind contribution, a court, the tax authority or an auditor. For an in-kind contribution to a d.o.o., where the members do not agree the value among themselves, the Companies Act requires an appraisal by an authorised court expert, an auditor or another licensed expert, no more than a year old at the time of contribution (Arts. 50 and 51).',
      },
    ],
    purposeNote:
      'The form of the report, who signs it and the date at which value is set all depend on the purpose. The purpose is therefore settled before work starts, together with counsel where a court or a registration is involved.',
    deliverHeading: 'What you receive',
    deliver: [
      'Normalised EBITDA, with every adjustment explained and tied to the document that supports it.',
      'An enterprise value range from the methods that suit the company and the purpose, with the assumptions behind it.',
      'The bridge from enterprise value to the price of the shares, through net debt and the normal level of working capital.',
      'A list of items that lower the range and can be addressed before a sale: owner dependence, customer concentration, related-party contracts.',
      'On an acquisition, a valuation tied to a proposed structure and price for the letter of intent.',
    ],
    docsHeading: 'What we need from you',
    docs: [
      'Financial statements for the last three years, audited where available.',
      'A trial balance and management accounts for the current year.',
      'A business plan or budget; a DCF cannot be done without one.',
      'A list of loans, leases and other financial liabilities, with the cash position.',
      'Revenue by customer and the main contracts with customers and suppliers.',
      'Related-party transactions and the owner’s personal costs run through the company.',
      'Property and significant equipment, and whether each is owned by the company or the owner.',
    ],
    faqHeading: 'Frequently asked questions about company valuation',
    faq: [
      {
        question: 'How much does a company valuation cost?',
        answer:
          'It depends on the purpose. A valuation we do within a sale mandate is included in the fee for that mandate. A standalone valuation, and especially one with a formal report for court, tax or accounting purposes, is charged per engagement according to the size of the company and the complexity. The amount is agreed before work starts, once the purpose and the scope of the documents are known.',
      },
      {
        question: 'How long does a company valuation take?',
        answer:
          'Mostly it depends on how orderly the data is and how quickly it arrives. A company with clean statements, a current-year trial balance and documented adjustments reaches a range faster than one where the owner’s personal costs and related-party dealings still have to be separated out of the books. A formal report takes longer than a valuation for negotiation, because every assumption has to be documented in the required form. The timetable is agreed after a first review of the documents.',
      },
      {
        question: 'How do you work out what a company is worth?',
        answer:
          'For a profitable mid-sized company the starting point is normalised EBITDA times a multiple for the sector and size, less net debt on the completion date. The multiple depends on growth, owner dependence, customer concentration and the number of buyers in the process, so a realistic range only emerges once earnings are normalised.',
      },
      {
        question: 'Which business valuation method is best?',
        answer:
          'The one that suits the company and the purpose, and usually a combination. For a profitable company being sold, transaction and comparable company multiples are the main method and DCF checks the result. For a holding company or one whose value lies in property, the starting point is net asset value. A fast-growing company whose current EBITDA does not show future earnings is valued mainly by DCF.',
      },
      {
        question: 'Is company value the same as balance sheet equity?',
        answer:
          'Seldom. Book equity shows what was invested and retained in the past, while the price in a transaction depends on the cash flow the business generates and the risk the buyer takes on. A company with little equity and steady EBITDA can be worth several times its equity, and one with large assets and weak results less than its equity.',
      },
    ],
    readingHeading: 'More on valuation and price',
    ctaHeading: 'A conversation about what your company is worth',
    ctaBody:
      'The first conversation is confidential and carries no obligation. The latest financial statements and rough figures for the current year are enough for it. We will tell you which method suits the purpose of the valuation and what is needed for a reliable range.',
  },
};

export default function ValuationPage({ params }: { params: { locale: string } }) {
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
            { name: copy.crumb, path: href(locale, LANDING_PATHS.valuation) },
          ]}
        />
      </BreadcrumbBar>

      {/* WHO NEEDS A VALUATION */}
      <Section>
        <Container>
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.whoHeading}</h2>
          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {copy.who.map((item, i) => (
              <Reveal key={item.title} delay={i * 50} className="bg-bone p-8">
                <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* METHODS */}
      <Section className="bg-bone-200/50">
        <Container>
          <div className="max-w-prose">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.methodsHeading}</h2>
            <p className="mt-6 leading-relaxed text-ink/75">{copy.methodsIntro}</p>
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {copy.methods.map((method, i) => (
              <li key={method.title} className="bg-bone p-8">
                <span className="font-sans text-xs uppercase tracking-[0.14em] text-maroon">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif text-xl text-ink">{method.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{method.body}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  <span className="font-medium text-ink">{copy.fitsLabel}</span> {method.fits}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* WHAT THE VALUATION IS BUILT ON */}
      <Section className="bg-ink text-bone">
        <Container>
          <div className="max-w-prose">
            <Eyebrow className="text-maroon-light">{copy.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-serif text-2xl text-bone sm:text-3xl">{copy.basisHeading}</h2>
            <div className="mt-8 space-y-6">
              {copy.basis.map((p, i) => (
                <p key={i} className="leading-relaxed text-bone/75">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* SALE VALUATION VS FORMAL REPORT */}
      <Section>
        <Container>
          <div className="max-w-prose">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.purposeHeading}</h2>
            <p className="mt-6 leading-relaxed text-ink/75">{copy.purposeIntro}</p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {copy.purposes.map((item) => (
              <div key={item.title} className="bg-bone p-8">
                <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-prose text-sm leading-relaxed text-ink/65">{copy.purposeNote}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <CTALink href={href(locale, LANDING_PATHS.sellACompany)} variant="ghost">
              {t.common.sellACompany}
            </CTALink>
            <CTALink href={href(locale, LANDING_PATHS.buyACompany)} variant="ghost">
              {t.common.buyACompany}
            </CTALink>
          </div>
        </Container>
      </Section>

      {/* WHAT YOU RECEIVE / WHAT WE NEED */}
      <Section className="bg-bone-200/50">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.deliverHeading}</h2>
              <ul className="mt-8 space-y-4">
                {copy.deliver.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-maroon pl-4 text-sm leading-relaxed text-ink/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-ink sm:text-3xl">{copy.docsHeading}</h2>
              <ul className="mt-8 space-y-4">
                {copy.docs.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-ink/20 pl-4 text-sm leading-relaxed text-ink/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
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
        <Section className="bg-bone-200/50">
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
