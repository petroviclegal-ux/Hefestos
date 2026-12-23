import { DEFAULT_AUTHOR, type Locale } from './site';
import { saleEn, saleSr } from './insights-sale';
import { teamEn, teamSr } from './insights-team';
import { gulfEn, gulfSr } from './insights-gulf';
import { sanctionsEn, sanctionsSr } from './insights-sanctions';
import { ownersEn, ownersSr } from './insights-owners';
import { partnersEn, partnersSr } from './insights-partners';
import { mergerEn, mergerSr } from './insights-merger';
import { forSaleEn, forSaleSr } from './insights-forsale';
import { investorEn, investorSr } from './insights-investor';
import { jvEn, jvSr } from './insights-jv';

/**
 * Bilingual "Insights" articles — the site's SEO content engine. Each article
 * exists in both locales under the same slug so hreflang alternates line up.
 *
 * Content is original, general-education advisory writing (no invented claims
 * about specific Hefestos deals or clients). Add new articles by appending to
 * both the `en` and `sr` arrays with matching slugs.
 */

/**
 * Body blocks. Text in `p`, `ul` items, table cells and FAQ answers may carry
 * inline links written as [anchor text](segment), where the segment is
 * locale-neutral ('prodaja-firme', 'insights/how-to-sell-a-company') and gets
 * the locale prefix at render time. Contextual links with descriptive anchors
 * are what tell a search engine which page answers which query, so use them
 * inside the prose rather than only in link lists.
 */
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h2'; text: string }
  | { kind: 'h3'; text: string }
  /**
   * A photograph inside the body, for a second picture beyond the cover.
   * Listed in /image-sitemap.xml with the article.
   */
  | { kind: 'image'; src: string; alt: string; caption?: string }
  | { kind: 'ul'; items: string[] }
  /**
   * A list of internal links. `to` is a locale-neutral segment — 'services',
   * or 'insights/how-to-sell-a-company' — and the locale prefix is added when
   * the block is rendered, so the same data serves both languages.
   */
  | { kind: 'links'; items: { label: string; to: string }[] }
  /** A data table. `note` renders under it as the source or caveat line. */
  | { kind: 'table'; caption: string; head: string[]; rows: string[][]; note?: string }
  /** Horizontal Gantt chart: phases with a start and end on a shared scale. */
  | {
      kind: 'timeline';
      title: string;
      unit: string;
      items: { label: string; start: number; end: number }[];
      note?: string;
    }
  /** Horizontal bar chart of single values. */
  | { kind: 'bars'; title: string; unit: string; items: { label: string; value: number }[]; note?: string }
  /**
   * Bridge (waterfall) chart. Plain items move the running total by `value`;
   * an item with `total: true` is drawn from zero and resets the running
   * total to its value, so the chart can show a subtotal and carry on.
   */
  | {
      kind: 'bridge';
      title: string;
      unit: string;
      items: { label: string; value: number; total?: boolean }[];
      note?: string;
    };

export type ArticleFaq = { question: string; answer: string };

export type Article = {
  slug: string;
  date: string; // ISO
  title: string;
  description: string;
  keywords: string[];
  /**
   * Cover photograph. Give every new article one — it is the thumbnail on the
   * Insights index and the Open Graph card when the article is shared.
   *
   * Put the file in /public/images/insights, cropped to 3:2 at 1200x800 —
   * even across the index grid, and the width Open Graph wants. Abstract
   * architectural imagery in the muted house palette, matching the existing
   * set. Next.js image optimisation is off under static export, so the file
   * is served as-is: keep it near 100 KB.
   *
   * `alt` is empty for decorative imagery — the card already carries the title
   * as text, and repeating it only adds noise for a screen reader. Set a real
   * alt, and a `caption`, when the photograph carries meaning of its own: a
   * portrait of a named person, for instance. A caption also renders the image
   * as a figure at the top of the article body.
   */
  cover?: {
    src: string;
    alt: string;
    caption?: string;
    /**
     * Slug of the person shown in the photograph, as in content.ts. Emitted
     * as the ImageObject's `about`, which ties the picture to that person's
     * entity rather than leaving it as decoration on a page naming them.
     */
    person?: string;
  };
  /**
   * Articles are signed by DEFAULT_AUTHOR (site.ts). Set to false for firm
   * publications that nobody signs personally, such as a market review.
   * Interviews (`about`) never carry a byline.
   */
  byline?: false;
  /**
   * Slug of the person who signs the article, when it is not DEFAULT_AUTHOR.
   * Must have an entry in PERSON_PROFILES (site.ts) so the byline has a
   * profile page to point to.
   */
  author?: string;
  /**
   * For an interview: the person the article is about. `slug` must match that
   * person's slug in content.ts, which is what ties the cover photograph here
   * to their portrait on the team page as one and the same individual.
   */
  about?: { slug: string; name: string; jobTitle: string };
  /**
   * Date of the last substantive revision, ISO. Emitted as dateModified so a
   * rewritten article is not presented as unchanged since first publication.
   */
  updated?: string;
  body: Block[];
  /**
   * Questions answered at the end of the article, rendered visibly and as
   * FAQPage structured data. Write them as the question an owner would type.
   */
  faq?: ArticleFaq[];
};

const en: Article[] = [
  {
    slug: 'how-to-sell-a-company',
    date: '2026-01-15',
    title: 'How to Sell a Company: The M&A Process Explained',
    description:
      'A step-by-step guide to selling a business — from preparation and valuation to running a competitive process and closing the deal.',
    keywords: [
      'how to sell a company',
      'selling a business',
      'M&A process',
      'sell-side advisory',
      'business sale',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-pro-forum-2025.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Selling a company is one of the most significant financial events in an owner’s life. Done well, a structured sale process maximises value, protects confidentiality and gets the transaction across the line on the best available terms. Done poorly, it can destroy value and consume years. This guide sets out the core stages of a professionally-run sell-side process.' },
      { kind: 'h2', text: '1. Preparation and positioning' },
      { kind: 'p', text: 'Before approaching any buyer, a company should be prepared for sale. That means cleaning up financials, resolving legal and tax issues, documenting recurring revenue and margins, and building an equity story that explains why the business is valuable and where its growth comes from. Preparation typically begins six to twelve months before going to market.' },
      { kind: 'h2', text: '2. Valuation' },
      { kind: 'p', text: 'A credible valuation anchors the process. Advisers typically triangulate between comparable company multiples, precedent transactions and a discounted cash flow analysis to establish a defensible value range — and, just as importantly, to identify the levers that move it.' },
      { kind: 'h2', text: '3. Building the buyer universe' },
      { kind: 'p', text: 'The right buyer is rarely the first one to call. A good adviser maps the full universe of strategic acquirers, private equity funds and family offices — domestic and cross-border — and runs a disciplined, competitive process that creates tension between credible bidders.' },
      { kind: 'h2', text: '4. Marketing materials and outreach' },
      { kind: 'ul', items: [
        'A teaser — a short, anonymous summary used for first contact',
        'An information memorandum — the detailed sale document',
        'A non-disclosure agreement executed before any confidential information is shared',
      ] },
      { kind: 'h2', text: '5. Offers, due diligence and closing' },
      { kind: 'p', text: 'Indicative offers narrow the field; shortlisted buyers conduct due diligence and submit binding bids. The final stage is negotiating the sale and purchase agreement — price, structure, warranties, earn-outs and conditions — and moving to signing and completion. Experienced advice at this stage protects the seller from value leakage in the fine print.' },
      { kind: 'h2', text: 'The value of an independent adviser' },
      { kind: 'p', text: 'An independent M&A adviser runs the process so owners can keep running the business, maintains competitive tension, and brings the experience to anticipate where deals stall. If you are considering a sale, the earliest conversations are the most valuable — they cost nothing and shape everything that follows.' },
      { kind: 'p', text: 'An overview with a timeline chart, buyer types, a valuation example and the tax rules is on [selling a company in Serbia](prodaja-firme), and the legal steps in [the share transfer procedure](insights/selling-a-doo-share-transfer-procedure).' },
    ],
  },
  {
    slug: 'what-does-an-ma-advisor-do',
    date: '2026-01-27',
    title: 'What an M&A Advisor Does, and When to Hire One',
    description:
      'M&A advisors guide companies through mergers, acquisitions and capital raises. Here is what they do and when engaging one pays for itself.',
    keywords: [
      'M&A advisor',
      'investment bank',
      'corporate finance advisor',
      'sell-side',
      'buy-side',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-restrukturiranje.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'An M&A advisor (or investment bank) guides companies, shareholders and investors through mergers, acquisitions, capital raises and other strategic transactions. Their role is part strategist, part project manager and part negotiator — and a good one earns their fee many times over.' },
      { kind: 'h2', text: 'Core responsibilities' },
      { kind: 'ul', items: [
        'Advising on strategy: whether, when and how to transact',
        'Valuation and financial analysis',
        'Preparing marketing materials and the equity story',
        'Identifying and approaching counterparties',
        'Running a competitive, confidential process',
        'Negotiating price, structure and terms',
        'Coordinating due diligence, lawyers and closing',
      ] },
      { kind: 'h2', text: 'When to engage an advisor' },
      { kind: 'p', text: 'The best time to engage an advisor is earlier than most owners think — ideally well before a transaction is imminent. Early involvement allows time to prepare the business, optimise timing and approach the market from a position of strength rather than necessity.' },
      { kind: 'h2', text: 'Advisor vs. business broker' },
      { kind: 'p', text: 'For larger, more complex transactions, an M&A advisor differs from a business broker in the depth of analysis, the breadth of the buyer network, and the ability to run a competitive process across borders. The right choice depends on the size and complexity of the deal.' },
      { kind: 'p', text: 'How to choose [a sell-side adviser](insights/how-to-choose-an-ma-advisor) and what to ask before a mandate is covered separately, and the whole sale on [selling a company in Serbia](prodaja-firme).' },
    ],
  },
  {
    slug: 'how-to-value-a-business',
    date: '2026-02-10',
    updated: '2026-11-25',
    title: 'How to Value a Business: Methods, Example and Cost',
    description:
      'Valuing a business for sale: EBITDA multiples, DCF and asset methods, a worked example, what moves the multiple and what a valuation costs.',
    keywords: [
      'business valuation',
      'how to value a business',
      'what is my company worth',
      'EBITDA multiple',
      'valuation methods',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-hefestos-capital.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'In a sale, a company is worth the price a buyer pays for the shares, which seldom matches the equity on the balance sheet. The buyer pays for the cash flow the business generates, adjusted for the risk it takes on. Valuation therefore starts from earnings, and the balance sheet is used to get from enterprise value to the price of the shares.' },
      { kind: 'h2', text: 'Three methods and when each is used' },
      {
        kind: 'table',
        caption: 'Business valuation methods',
        head: ['Method', 'How it works', 'When it is used', 'Weakness'],
        rows: [
          ['Market multiple', 'Normalised EBITDA times a multiple from comparable deals or listed companies', 'Profitable mid-sized companies; the main method in negotiation', 'Few published Serbian deal data, so regional and European comparables are adjusted'],
          ['Discounted cash flow (DCF)', 'Present value of expected cash flows at a rate reflecting risk', 'Growing companies, projects, a check on the multiple', 'Sensitive to growth and discount rate assumptions'],
          ['Asset-based', 'Fair value of assets less liabilities', 'Holding companies, property-heavy firms, liquidation', 'Ignores the company’s earning power'],
        ],
      },
      { kind: 'p', text: 'The methods are combined. The multiple gives the range buyers move in, the DCF shows whether that range is justified for this company, and the asset method sets a floor where the company holds substantial assets.' },
      { kind: 'h2', text: 'Example: from EBITDA to the price of the shares' },
      { kind: 'p', text: 'Take a company with reported EBITDA of EUR 800 thousand. Before any multiple is applied, earnings are normalised: the owner’s personal costs are taken out, related-party dealings are restated at market terms and one-off items are removed.' },
      {
        kind: 'bridge',
        title: 'Example: from reported to normalised EBITDA, EUR thousand',
        unit: 'EUR k',
        items: [
          { label: 'Reported EBITDA', value: 800, total: true },
          { label: 'Owner’s personal costs run through the company', value: 90 },
          { label: 'Rent paid to the owner, restated at market rate', value: -40 },
          { label: 'One-off cost of a lawsuit', value: 60 },
          { label: 'Salary of a director replacing the owner', value: -50 },
          { label: 'Normalised EBITDA', value: 860, total: true },
        ],
        note: 'Invented figures for illustration.',
      },
      {
        kind: 'table',
        caption: 'Example: from normalised EBITDA to the price of the shares',
        head: ['Item', 'EUR thousand'],
        rows: [
          ['Normalised EBITDA', '860'],
          ['Multiple, assumed for the example', '× 5.5'],
          ['Enterprise value', '4,730'],
          ['Net debt: borrowings less cash', '− 1,200'],
          ['Equity value, the price of 100% of the shares', '3,530'],
        ],
        note: 'The multiple in the example is not market data.',
      },
      { kind: 'p', text: 'Two things follow. Every EBITDA adjustment moves the price by its amount times the multiple, so EUR 60 thousand of adjustments is worth EUR 330 thousand. And net debt on the completion date sets the price of the shares: a company that draws a loan for an investment or pays a dividend just before the sale gets a lower equity price although its enterprise value has not changed. A normal level of [working capital](insights/working-capital-as-a-source-of-cash) is agreed as well, and any shortfall on completion changes the price.' },
      { kind: 'h2', text: 'What moves the multiple' },
      { kind: 'ul', items: [
        'Owner dependence. Where the owner personally holds the largest customers, the multiple is lower, because the buyer cannot tell whether they will stay.',
        'Customer concentration. Where one customer accounts for a third of revenue or more, the risk shows in the price or in the structure, usually through an earn-out.',
        'Recurring revenue. Multi-year contracts and steady growth are worth more than the same profit earned on one-off jobs.',
        'Reporting quality. Audited statements and orderly documents reduce the risk a buyer prices in.',
        'Buyers in the process. Competition between two or three serious bidders lifts the price more than any single adjustment.',
      ] },
      { kind: 'h2', text: 'What a valuation costs' },
      { kind: 'p', text: 'It depends on the purpose. A valuation done by an adviser within a sale mandate is part of its fee and sets a realistic range before going to market. A valuation for tax, court or accounting purposes is a separate service with a formal report, priced per engagement by company size and complexity. For an owner only starting to think about a sale, the most useful output is an indicative range with the adjustments and assumptions spelled out, because it shows what to fix to move the range up. See also [normalised EBITDA](insights/normalised-ebitda-adjustments-buyers-accept) and [selling a company in Serbia](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'What is my company worth?',
        answer: 'For a profitable mid-sized company the starting point is normalised EBITDA times a multiple for the sector and size, less net debt. The multiple depends on growth, owner dependence, customer concentration and the number of buyers in the process, so a realistic range comes only after earnings are normalised.',
      },
      {
        question: 'Is company value the same as balance sheet equity?',
        answer: 'Rarely. Book equity records what was invested and retained; the sale price depends on the cash flow the business generates and the risk the buyer takes on.',
      },
    ],
  },
  {
    slug: 'prepare-company-for-sale',
    date: '2026-02-25',
    title: 'How to Prepare Your Company for Sale',
    description:
      'The preparation that happens before a company goes to market often determines the final price. Here is what to get right, and when to start.',
    keywords: [
      'prepare company for sale',
      'sell a business',
      'exit planning',
      'business readiness',
      'M&A preparation',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-za-privredno-pravo.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Most owners think about the sale process — the buyers, the negotiation, the price. But the work that most reliably increases value happens earlier, in the six to twelve months before a company goes to market. Preparation is where value is created; the process is where it is captured.' },
      { kind: 'h2', text: 'Put the financials in order' },
      { kind: 'p', text: 'Buyers pay for clarity. Clean, consistent management accounts, a credible budget, and a clear view of recurring versus one-off revenue all reduce perceived risk — and reduced risk is a higher price. Resolving accounting inconsistencies before diligence begins avoids surprises that erode trust later.' },
      { kind: 'h2', text: 'Reduce dependence on the owner' },
      { kind: 'p', text: 'A business that cannot run without its founder is worth less than one that can. Delegating key relationships, documenting processes and building a capable management team all make the company more transferable — and therefore more valuable.' },
      { kind: 'h2', text: 'Address the obvious risks' },
      { kind: 'ul', items: [
        'Customer concentration — a single client that is too large a share of revenue',
        'Unresolved legal, tax or regulatory issues',
        'Expiring contracts or key-supplier dependencies',
        'Gaps in intellectual property or ownership documentation',
      ] },
      { kind: 'h2', text: 'Build the equity story' },
      { kind: 'p', text: 'Finally, a company needs a clear narrative: why it is valuable, where growth comes from, and why it is the right asset for the right buyer. A well-prepared equity story lets a competitive process do its work. Starting these conversations early — even years ahead of a sale — is the single best investment an owner can make in the eventual outcome.' },
      { kind: 'p', text: 'Where preparation sits in the whole sale, and how long it takes, is shown in the timeline on [selling a company in Serbia](prodaja-firme).' },
    ],
  },
  {
    slug: 'due-diligence-what-buyers-look-for',
    date: '2026-03-11',
    updated: '2026-11-25',
    title: 'Due Diligence When Selling a Company: What Buyers Check',
    description:
      'What a buyer checks in due diligence when you sell a company: finance, tax, contracts, people, assets. Typical findings and how to prepare. With a table.',
    keywords: [
      'due diligence selling a company',
      'due diligence',
      'vendor due diligence',
      'data room',
      'sell-side preparation',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-pro-forum-2025.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Due diligence is the buyer’s examination of the company after an offer is accepted and before the agreement is signed. It usually takes six to ten weeks and is the most demanding part of the process for the seller, because the buyer has exclusivity and can turn any finding into a lower price, a warranty or a condition.' },
      { kind: 'p', text: 'The buyer brings financial, legal and tax teams, and for industrial businesses technical or environmental ones too. All of them work from what the seller places in the virtual data room and from answers to written questions.' },
      { kind: 'h2', text: 'What is checked' },
      {
        kind: 'table',
        caption: 'Due diligence areas and typical findings in private companies',
        head: ['Area', 'What the buyer checks', 'Typical finding'],
        rows: [
          ['Finance', 'Quality of earnings, normalised EBITDA, working capital, net debt', 'Owner costs in the results, unexplained swings in working capital'],
          ['Tax', 'Returns, transfer pricing, VAT, payroll taxes', 'Related-party dealings without transfer pricing documentation'],
          ['Contracts', 'Key customers and suppliers, change of control clauses, exclusivity', 'Oral arrangements with large customers, contracts expiring soon after completion'],
          ['People', 'Employment contracts, engagements outside employment, key staff', 'People in permanent roles engaged outside an employment contract'],
          ['Assets', 'Title to property and equipment, permits, pledges', 'Buildings without occupancy permits, owner’s property used without a lease'],
          ['Disputes and compliance', 'Litigation, inspections, sector regulation', 'Open disputes with no provision in the accounts'],
        ],
      },
      { kind: 'p', text: 'Most findings come from the way a private company is run: efficiently for the owner, without paperwork nobody asked for. The buyer reads the same items as risks it is taking on.' },
      { kind: 'h2', text: 'How a finding becomes price' },
      { kind: 'p', text: 'A buyer uses a finding in one of four ways: it cuts the price, asks for a specific warranty, holds part of the price in escrow for a period, or requires the issue fixed before completion. The seller has most room when it knows about the issue before the buyer finds it, because it can then explain it, size it and offer a solution. How warranties, escrow and price adjustments are drafted is covered in [the share purchase agreement](insights/sale-agreement-warranties-escrow-price-adjustments).' },
      { kind: 'h2', text: 'Vendor due diligence' },
      { kind: 'p', text: 'In larger deals the seller commissions its own review from an independent firm before going to market and gives it to buyers. Buyers check it, but it shortens their work, and the seller knows in advance what will be raised and has time to deal with it. For smaller companies an orderly data room and a list of known issues with explanations do much the same job.' },
      { kind: 'h2', text: 'How to prepare' },
      { kind: 'ul', items: [
        'Build the data room before the first buyer contact, in the structure buyers use in their request lists.',
        'Reconcile the last three years of financial statements with the management accounts the owner uses.',
        'Have contracts with customers and suppliers that carry a significant share of revenue in writing.',
        'Check title and permits for the property the company uses.',
        'Name one person in the company to answer questions, so that few people know about the sale.',
      ] },
      { kind: 'p', text: 'The order of preparation is in [how to prepare a company for sale](insights/prepare-company-for-sale), and where due diligence sits in the whole process on [selling a company in Serbia](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'How long does due diligence take when selling a company?',
        answer: 'Usually six to ten weeks from the data room opening, longer for groups with several subsidiaries, substantial property or a regulated activity.',
      },
      {
        question: 'Who pays for due diligence?',
        answer: 'The buyer pays its own advisers. The seller bears the cost of its own preparation and of any vendor due diligence it commissions.',
      },
    ],
  },
  {
    slug: 'sell-side-vs-buy-side',
    date: '2026-03-25',
    title: 'Sell-Side vs. Buy-Side M&A: What’s the Difference?',
    description:
      'Sell-side and buy-side advisory sit on opposite ends of a transaction. Understanding each clarifies what an adviser actually does for you.',
    keywords: ['sell-side', 'buy-side', 'M&A advisory', 'mergers and acquisitions', 'deal process'],
    cover: { src: '/images/team/stefan-petrovic-panel-legal-pro-forum.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'In every acquisition there are two sides — a seller and a buyer — and an adviser typically represents one of them. The distinction between sell-side and buy-side work shapes the entire mandate: the objectives, the process, and how success is measured.' },
      { kind: 'h2', text: 'Sell-side advisory' },
      { kind: 'p', text: 'On the sell-side, the adviser represents the company or its shareholders. The goal is to maximise value and certainty of completion. That means preparing the business, positioning the equity story, identifying and approaching the right buyers, and running a competitive process that creates tension between bidders.' },
      { kind: 'h2', text: 'Buy-side advisory' },
      { kind: 'p', text: 'On the buy-side, the adviser represents an acquirer looking to grow through acquisition. The work is different: defining acquisition criteria, mapping and approaching targets — often ones that are not for sale — assessing value, and structuring an offer that wins the deal without overpaying.' },
      { kind: 'h2', text: 'Why it matters to you' },
      { kind: 'p', text: 'Knowing which side an adviser sits on tells you whose interests they serve. A good adviser is transparent about their role and never on both sides of the same transaction. Whether you are selling or acquiring, the right representation is one of the most important decisions in the process.' },
      { kind: 'p', text: 'What sell-side work looks like from preparation to completion is set out on [selling a company in Serbia](prodaja-firme).' },
    ],
  },
  {
    slug: 'how-long-to-sell-a-company',
    date: '2026-04-08',
    updated: '2026-11-25',
    title: 'How Long Does It Take to Sell a Company? Phases and Timing',
    description:
      'Selling a company takes six to twelve months. The phases and how long each takes, what drags a sale out and what shortens it. With a timeline chart.',
    keywords: [
      'how long to sell a company',
      'M&A timeline',
      'sale process timing',
      'selling a business timeline',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-akcije.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'For a prepared mid-sized company a sale takes six to twelve months from decision to completion. The range is wide because the timing depends most on the state the company is in when it goes to market and on whether the deal needs a regulator’s approval.' },
      {
        kind: 'timeline',
        title: 'Example timeline for selling a mid-sized company',
        unit: 'months',
        items: [
          { label: 'Preparing financials, documents and materials', start: 0, end: 3 },
          { label: 'Buyer outreach and indicative offers', start: 3, end: 5 },
          { label: 'Management meetings and binding offers', start: 5, end: 6 },
          { label: 'Due diligence', start: 6, end: 8 },
          { label: 'Negotiating the share purchase agreement', start: 7, end: 9 },
          { label: 'Signing, certification, payment, APR registration', start: 9, end: 10 },
        ],
        note: 'Illustration for a prepared company with no regulatory approvals.',
      },
      { kind: 'h2', text: 'Preparation: up to three months' },
      { kind: 'p', text: 'Earnings are normalised, documents put in order, the teaser and information memorandum written and the buyer list built. Without audited statements, with oral contracts or with unclear title to property, preparation takes longer. It cannot be skipped: what is not done before the buyer arrives is done during due diligence, under pressure and at a discount. The order is set out in [how to prepare a company for sale](insights/prepare-company-for-sale).' },
      { kind: 'h2', text: 'Buyer outreach and offers: two to three months' },
      { kind: 'p', text: 'Buyers receive an anonymous teaser, sign a [confidentiality agreement](insights/confidentiality-agreement-in-a-sale-process) and get the memorandum. Indicative offers arrive four to six weeks later, followed by management meetings and binding offers from a shortlist of two to four. Every buyer works to the same timetable, because offers can only be compared if they arrive together. The chosen buyer and the seller then sign a [letter of intent](insights/letter-of-intent-what-binds-you).' },
      { kind: 'h2', text: 'Due diligence and the agreement: two to four months' },
      { kind: 'p', text: 'The chosen buyer gets exclusivity and runs [due diligence](insights/due-diligence-what-buyers-look-for), usually for six to ten weeks. Negotiation of the agreement starts while it is under way. Signing, certification and registration with the APR complete the deal where there are no conditions to satisfy first; the legal steps are in [the share transfer procedure](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'What drags a sale out' },
      {
        kind: 'table',
        caption: 'Factors that lengthen a company sale',
        head: ['Factor', 'Effect on timing'],
        rows: [
          ['Competition clearance', 'Signing and completion are separated until clearance arrives'],
          ['Untidy documents found in due diligence', 'More questions and another round of price negotiation'],
          ['A single buyer in the process', 'The buyer sets the pace'],
          ['Buyer financing with a bank loan', 'The bank runs its own checks before approval'],
          ['Several shareholders', 'Decisions take longer; pre-emption adds 30 days, up to 90 under the founding act'],
        ],
      },
      { kind: 'h2', text: 'What shortens it' },
      { kind: 'p', text: 'Preparation before the first buyer contact saves the most time: a data room built in advance, financials reconciled with management accounts and known issues explained before the buyer finds them. The other accelerator is competition, because a buyer that knows it has a rival keeps to the timetable. The whole process is set out on [selling a company in Serbia](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'How long does it take to sell a company?',
        answer: 'For a prepared mid-sized company, six to twelve months from decision to completion; longer where competition clearance is needed or problems in the documents surface in due diligence.',
      },
      {
        question: 'Can a company be sold in three months?',
        answer: 'Rarely, and only where the buyer is known from the start, the documents are in order and no approvals are needed. A quick sale to a single buyer is usually paid for with a lower price, because there is no competition.',
      },
    ],
  },
  {
    slug: 'earn-outs-explained',
    date: '2026-04-22',
    title: 'Earn-Outs Explained: Bridging the Valuation Gap',
    description:
      'When buyer and seller disagree on value, an earn-out can bridge the gap — tying part of the price to future performance. Here is how they work.',
    keywords: ['earn-out', 'deferred consideration', 'valuation gap', 'M&A structuring', 'sale agreement'],
    cover: { src: '/images/team/stefan-petrovic-panel-legal-pro-forum.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Buyers and sellers often disagree on value: the seller is confident about the future, the buyer is cautious. An earn-out is a common way to bridge that gap — a portion of the purchase price is deferred and paid only if the business hits agreed targets after completion.' },
      { kind: 'h2', text: 'How an earn-out works' },
      { kind: 'p', text: 'Part of the consideration is paid upfront; the remainder becomes payable over a defined period — usually one to three years — if the business achieves specified metrics, most often revenue or EBITDA. It lets the buyer pay for performance and the seller share in the upside they believe in.' },
      { kind: 'h2', text: 'Where earn-outs go wrong' },
      { kind: 'ul', items: [
        'Vague or poorly defined targets that invite disputes',
        'The seller losing control of the levers that drive the metric',
        'Accounting definitions that shift the goalposts',
        'Misaligned incentives during the earn-out period',
      ] },
      { kind: 'h2', text: 'Getting it right' },
      { kind: 'p', text: 'A well-drafted earn-out is precise about the metric, the measurement, and how the business will be run during the period. Experienced advice at the negotiation stage is what turns an earn-out from a source of future conflict into a fair bridge between two views of value.' },
    ],
  },
  {
    slug: 'growth-capital-equity-vs-debt',
    date: '2026-05-06',
    title: 'Financing Growth: Equity or Debt?',
    description:
      'Growing companies can raise equity, debt, or a mix of both. Each has a cost and a consequence. Here is how to think about the choice.',
    keywords: ['growth capital', 'equity vs debt', 'raising capital', 'company financing', 'capital structure'],
    cover: { src: '/images/team/stefan-petrovic-advokat-partner-hefestos.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'When a company needs capital to grow, acquire or expand, it broadly has two options: raise equity by bringing in investors, or raise debt by borrowing. Most companies use a mix. The right balance depends on the business, its stage and its appetite for risk.' },
      { kind: 'h2', text: 'Equity' },
      { kind: 'p', text: 'Raising equity means selling a stake in the business. There are no repayments and the capital is patient, which suits earlier-stage or higher-risk growth. The cost is dilution — the owner gives up a share of ownership and future value, and often a say in how the business is run.' },
      { kind: 'h2', text: 'Debt' },
      { kind: 'p', text: 'Debt is borrowed and repaid with interest. It does not dilute ownership, which is its main appeal, but it must be serviced regardless of performance and it adds financial risk. Debt suits businesses with stable, predictable cash flows.' },
      { kind: 'h2', text: 'Finding the right mix' },
      { kind: 'p', text: 'The best capital structure balances cost, control and risk against the company’s plans. An adviser helps model the options, approach the right investors and lenders, and negotiate terms — so growth is funded without compromising the business.' },
    ],
  },
  {
    slug: 'how-to-choose-an-ma-advisor',
    date: '2026-05-20',
    updated: '2026-11-25',
    title: 'How to Choose an M&A Adviser to Sell Your Company',
    description:
      'Choosing a sell-side adviser: M&A adviser, broker or lawyer, what to ask before signing a mandate, how fees work and the warning signs. With a comparison table.',
    keywords: [
      'how to choose an M&A adviser',
      'sell-side adviser',
      'M&A adviser',
      'business broker vs M&A adviser',
      'investment bank',
    ],
    cover: {
      src: '/images/team/stefan-petrovic-legal-mind-club-2026.jpg',
      alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital, speaking on a Legal Mind Club 2026 panel',
      caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital, on a Legal Mind Club 2026 panel.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'A sell-side adviser runs a transaction the owner does once in a lifetime and the buyer often does several times a year. That gap in experience is why the adviser exists, and it is also the test for choosing one: how much of the buyer’s experience and negotiating position the adviser can make up for on the seller’s side. This article sets out who offers the role, how they differ and what to check before signing a mandate.' },
      { kind: 'h2', text: 'Who offers to sell your company' },
      {
        kind: 'table',
        caption: 'M&A adviser, broker, lawyer and audit firm in a company sale',
        head: ['Who', 'What they do', 'How they charge', 'When it makes sense'],
        rows: [
          ['M&A adviser or investment bank', 'Runs the whole process: valuation, materials, buyer list, competitive process, price and structure negotiation', 'Initial or monthly amount plus a success fee as a percentage of price', 'A company valued on cash flow, with several possible buyers, especially from abroad'],
          ['Business broker', 'Advertises the company and introduces buyer and seller', 'Usually a commission on the price', 'Small firms, shops and premises, local buyers'],
          ['Lawyer', 'Share purchase agreement, warranties, corporate approvals, legal due diligence', 'Hourly or by phase', 'Always, as part of the team alongside the adviser running the process'],
          ['Audit or consulting firm', 'Financial due diligence, standards-based valuation, tax structure', 'Per engagement', 'In support of the process; the large firms also lead transactions, mostly larger ones'],
        ],
      },
      { kind: 'p', text: 'A broker and an M&A adviser differ in whether there is a process. A broker waits for a buyer to answer the advertisement. An M&A adviser builds a list of several dozen possible buyers in advance, approaches them at once and takes them through the same timetable, so offers arrive together and can be compared. Where a company genuinely has several possible buyers, that competition is the largest single source of difference in price.' },
      { kind: 'h2', text: 'What to check before signing a mandate' },
      { kind: 'p', text: 'A mandate gives the adviser the exclusive right to run the sale for a set period, usually six to twelve months, with a right to a fee after it ends if the deal closes with a buyer it introduced. Before signing, get written answers to these questions.' },
      { kind: 'ul', items: [
        'Who personally runs the transaction day to day, and how many other mandates that person is running.',
        'Which transactions of similar size and sector the adviser has closed in recent years, and how many processes it started without closing.',
        'How many buyers it proposes to approach and from which countries, and whether it has a relationship with any of them that could affect its advice.',
        'How the transaction value for the success fee is defined: whether it includes assumed debt, earn-outs and deferred payments.',
        'How long the tail period after termination lasts and which buyers it covers.',
        'Which expenses are charged separately and whether they are capped.',
      ] },
      { kind: 'p', text: 'The answers to the first two say more than any presentation. An adviser that cannot name a comparable deal, or whose partner hands the work to a junior team after signing, will run the process differently from the way it was pitched. Fee structures are covered in [what it costs to sell a company](insights/how-much-does-it-cost-to-sell-a-company).' },
      { kind: 'h2', text: 'The adviser’s interest and the owner’s' },
      { kind: 'p', text: 'An adviser is paid mostly through the success fee, so it wants the deal to close. That usually suits the owner, though not always: sometimes the right answer is to turn every offer down and wait. That is why mandates add a higher rate on value above an agreed threshold, and why the adviser must have no relationship with a buyer that could colour its recommendation. An adviser connected to any bidder should say so before the mandate is signed.' },
      { kind: 'h2', text: 'Warning signs' },
      { kind: 'ul', items: [
        'A price promised before the adviser has seen the financial statements. A valuation without data is there to win the mandate.',
        'A high initial fee with a low success fee. The adviser is then paid for its time whatever the outcome.',
        'A buyer list of one, whom the adviser “already knows”. Without competition the buyer sets the price.',
        'Vagueness about who will work on the deal once the mandate is signed.',
        'Pressure to sign quickly, before the owner has spoken to another adviser.',
      ] },
      { kind: 'h2', text: 'The first conversation' },
      { kind: 'p', text: 'A serious adviser asks more than it answers in a first meeting: why the owner is selling, how dependent the business is on them, who the largest customers and suppliers are, the state of the documentation and what the owner wants afterwards. From those answers follow whether the timing is right, how much preparation is needed and a realistic range of value. The whole sale process is set out on [selling a company in Serbia](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'What is the difference between an M&A adviser and a business broker?',
        answer: 'A broker advertises a company and introduces buyer and seller, mostly for small businesses. An M&A adviser runs a structured process with several buyers at once, prepares the valuation and materials, and negotiates price and terms.',
      },
      {
        question: 'Do I need a lawyer as well as an M&A adviser?',
        answer: 'Yes. The adviser runs the process and the price negotiation; the lawyer handles the share purchase agreement, warranties and corporate approvals. They work together with a clear split of tasks.',
      },
    ],
  },
  {
    slug: 'ma-market-review-h1-2026',
    byline: false,
    date: '2026-08-03',
    title: 'M&A Market Review, H1 2026: Southeast Europe',
    description:
      'Half-year review of the M&A market in Southeast Europe with a focus on Serbia: the NIS and Addiko deals, the macro picture and four lessons.',
    keywords: [
      'M&A Serbia',
      'mergers and acquisitions Southeast Europe',
      'NIS MOL',
      'Addiko RBI NLB',
      'M&A market review 2026',
    ],
    cover: { src: '/images/insights/market-review.jpg', alt: '' },
    body: [
      { kind: 'p', text: 'This is the first Half-Year Market Review from Hefestos Capital, covering mergers and acquisitions in Southeast Europe — with a focus on Serbia — for January to June 2026. It was a half-year in which the two largest domestic transactions were announced, contested, extended, and, by period-end, still not closed.' },
      { kind: 'p', text: 'A note on data: aggregate figures on the number and value of transactions in Central and Southeast Europe for the first half of 2026 had not been published at the time of writing. We could fill that gap with an estimate. We will not. Instead, this review relies on what has been published and is verifiable — official statistics, parties’ announcements, regulatory notices and stock-exchange filings. Where a number does not exist, we say so.' },

      { kind: 'h2', text: 'The half-year in six sentences' },
      { kind: 'ul', items: [
        'The two most important transactions affecting Serbia entered July unclosed — the sale of the Russian stake in NIS to Hungary’s MOL, and the takeover of Addiko Bank.',
        'On NIS, the deadline to conclude negotiations was moved at least three times; the framework agreement was signed in mid-January and the US OFAC licence repeatedly extended.',
        'On Addiko, the lower offer won: Slovenia’s NLB offered €37.00 per share, Austria’s RBI €26.50 — and RBI crossed its acceptance threshold with 56.16%.',
        'Serbia’s economy grew, but more slowly than it appears: Q1 GDP rose 3.2% year-on-year but only 0.2% quarter-on-quarter (seasonally adjusted) — the weakest reading in a year.',
        'Foreign investment inflows kept falling: net FDI for the first four months was €357m, down 43.7% year-on-year.',
        'Serbian companies emerged as buyers — the most interesting pattern of the half-year.',
      ] },

      { kind: 'h2', text: 'The world: concentration' },
      { kind: 'p', text: 'The global market continued its 2025 pattern: value rising, deal count not following. Global deal value in 2026 is up more than 20% (as reported by Reuters). The clearest illustration comes from technology: in the first five months of 2026, deal value in technology, media and telecoms rose 48% year-on-year to $472bn — while deal count in the same period fell about 9%. Transactions above $5bn accounted for close to half of total global value. In other words: the market is growing, but growing at the top.' },
      { kind: 'p', text: 'What this means for a company from Serbia: when global value is pushed up by a few dozen enormous deals, it does not become easier to sell a company with €5m of revenue. It only means the headlines are more optimistic than the reality in the mid-market. The more useful figure for an owner is the other one — deal count is falling. Buyers do fewer transactions, choose more carefully and walk away faster. When selection is sharp, readiness is the price of entry.' },

      { kind: 'h2', text: 'Serbia: the macro picture' },
      { kind: 'ul', items: [
        'GDP growth, Q1 2026: +3.2% year-on-year (+0.2% quarter-on-quarter, seasonally adjusted)',
        'Private consumption, Q1: +4.8% (2.9pp contribution); investment only +1.4%',
        'Inflation, May 2026: 3.5% — above the EU average, a fourth month of acceleration',
        'FDI inflow, Jan–Apr: €600m (down 43.7% YoY); net FDI €357m',
        '2026 growth forecasts: 2% (Vienna Institute / wiiw) to around 3% (Quarterly Monitor)',
      ] },
      { kind: 'p', text: 'The 3.2% headline sounds strong and was presented that way. The fuller picture is more moderate: seasonally adjusted, growth over the previous quarter was just 0.2% — the weakest result in a year — and is in good part a low-base effect from 2025, when the economy slowed to 2.0%. Growth was carried by private consumption, with investment rising only 1.4%. An economy that grows on consumption rather than investment usually has a capacity problem for the next cycle.' },
      { kind: 'p', text: 'Why falling FDI is not the same as falling M&A: foreign direct investment includes greenfield construction, recapitalisations and intercompany loans — far more than the purchase of existing companies. A fall in FDI speaks mainly to greenfield: less is being built new. For an owner considering a sale, that is a paradoxically neutral — sometimes favourable — signal. When building from scratch is more expensive and riskier, buying an established, running business becomes relatively more attractive, provided that business is ready for scrutiny.' },

      { kind: 'h2', text: 'The NIS case: geopolitics' },
      { kind: 'p', text: 'The largest transaction touching Serbia’s economy this half-year did not play out between a buyer and a seller alone. It involved a buyer, a seller, the Government of Serbia and the United States Treasury.' },
      { kind: 'ul', items: [
        '19 January 2026 — MOL signs the main terms of a binding framework agreement with Gazprom Neft to buy a 56.15% stake in NIS, subject to regulatory approvals; the US OFAC issues an operating licence enabling crude supply to the Pančevo refinery, later extended several times.',
        'March–May 2026 — the filing deadline moves from 22 May to 6 June; negotiations between MOL and the Serbian state stall in early May, with the energy minister stating the state is not satisfied with the proposal.',
        'June 2026 — MOL requests a further extension; on 11 June it reports that shareholder-agreement talks with the government concluded, while talks with the seller and the competent institutions continue.',
      ] },
      { kind: 'p', text: 'Status at period-end: not closed; the transaction value was not publicly disclosed. Separately, a Serbian company (KFT Senator Treasury, owned by Ranko Mimović) emerged as a second interested buyer, reportedly offering €2bn (about $2.33bn) for the 56.15% stake — with no public confirmation that the sellers accepted or that formal negotiations were under way.' },
      { kind: 'p', text: 'Three lessons. First: a signed framework agreement is not a transaction. It is a statement of intent with binding elements, and between it and a transfer of ownership stand approvals, conditions and deadlines that can move indefinitely. Second: when a third party that is neither buyer nor seller — a regulator, a state, a foreign administration — takes part, it becomes a third negotiator, with a veto and no duty to the parties’ agenda. Third, and most important for ordinary companies: time is a line item in the price. Every month a company operates under uncertainty spends its value — through departing people, deferred investment and cautious suppliers.' },

      { kind: 'h2', text: 'The Addiko case: the higher price lost' },
      { kind: 'p', text: 'The most instructive transaction of the half-year for anyone selling a company. Two buyers, an open contest, and victory for the offer that was about 28% lower per share.' },
      { kind: 'ul', items: [
        'April 2026 — RBI announces a voluntary public offer, acceptance threshold above 75%, at €23.05 per share.',
        '14 May 2026 — RBI publishes the offer at a raised €26.50 per share.',
        'June–July 2026 — NLB submits and raises a competing offer to €37.00 per share; the Austrian takeover commission allows RBI to lower its threshold from 75% to above 50%.',
        '29 July 2026 — on expiry, RBI has collected 10,831,435 shares (56.16%), above its 55% threshold, at €26.50 per share.',
      ] },
      { kind: 'p', text: 'Why the lower offer won: by lowering its success threshold, RBI made its offer more certain — a shareholder who accepts knows the deal will probably happen. A shareholder choosing between two offers compares not just the figures, but the price multiplied by the probability the deal actually closes. Shareholder structure also mattered: several large holders deposited their shares with RBI early, and among those who accepted were four members of the Management Board and one member of the Supervisory Board.' },
      { kind: 'p', text: 'The translation: this is not a story about banks but about every sale. When two offers reach the table, the higher one is not automatically better. The decisive questions: does the buyer have committed financing? How many conditions must be met before payment? How much of the price is paid upfront? What happens if the regulator does not approve? Owners in Serbia routinely choose the biggest number on the page.' },

      { kind: 'h2', text: 'Serbia as a buyer' },
      { kind: 'p', text: 'The most interesting pattern of the half-year does not fit the usual story of foreign companies buying domestic firms.' },
      { kind: 'ul', items: [
        'BDS Co (part of the Sport Vision group) launched a takeover of Poland’s Marketing Investment Group across eight European countries — Bulgaria, Croatia, Czechia, Hungary, Romania, Serbia, Slovakia and Slovenia.',
        'Nelt Group announced €400m of investment over five years in logistics, acquisitions and digitalisation — with about half earmarked for acquiring other companies.',
        'MK Group acquired Zrenjanin-based Dijamant, within the broader restructuring of Croatia’s Fortenova group (whose operating-company sales since 2021 total around €1.2bn, and could approach €2bn with expected deals).',
      ] },
      { kind: 'p', text: 'Why this is good news for sellers: a market with only foreign buyers is a market with one type of buyer. When domestic and regional consolidators appear, the number of potential buyers for the same company rises — and price is set by the number of interested parties. A domestic buyer also has a practical advantage: it knows the terrain, completes diligence faster, and is less deterred by local specifics that look like risk to a foreign investor.' },

      { kind: 'h2', text: 'Transactions in focus' },
      { kind: 'ul', items: [
        'NIS (56.15% stake) — MOL / Gazprom Neft, Serbian government as shareholder — negotiations ongoing, deadlines moved repeatedly — value not disclosed.',
        'Addiko Bank AG — RBI (contest with NLB) — acceptance threshold crossed, closing subject to regulatory approval — €26.50 per share.',
        'Marketing Investment Group — BDS Co (Sport Vision), eight countries — process launched, in regulatory review — value not disclosed.',
        'Jat Tehnika — Avio Network (99.38% stake) — closed May 2026 — value not disclosed.',
        'Imlek — consortium of AJFH Holdings and management (from MidEurope) — closed 27 April 2026 — value not disclosed.',
        'SBB — e& / PPF Telecom — merged into Yettel Serbia, April 2026 — €825m (2025).',
        'Addiko banks in Serbia, BiH and Montenegro — planned carve-out and sale to Alta Group — planned for H2 2027 — value not disclosed.',
      ] },

      { kind: 'h2', text: 'Four lessons from the half-year' },
      { kind: 'p', text: '1. Announced and closed are two different things. The half-year’s two biggest transactions were announced, and neither closed on time. For the media, a deal is news the day it is announced. For a seller, it becomes real the day the money lands — and between those two dates passed, in these cases, more months than anyone had planned.' },
      { kind: 'p', text: '2. Terms are part of the price. Addiko showed that an offer 40% higher per share can lose to a more certain one. The same logic applies at every level: earn-outs, deferred payments, conditional approvals and warranties are not technical details but reductions in price that do not show in the number on paper.' },
      { kind: 'p', text: '3. Uncertainty is structured. When regulatory or political risk cannot be removed, serious buyers do not ignore it — they build it into the contract through deadlines, break conditions and the sharing of waiting costs. A seller who does not negotiate this at the start pays for it at the end.' },
      { kind: 'p', text: '4. The buyer pool is widening. Domestic and regional consolidators — from MK Group and Nelt to BDS Co, now entering eight markets — are increasingly present. For an owner, that is the most concrete good news of the half-year: more buyers mean a better negotiating position, and a better negotiating position is the one thing that reliably raises price.' },

      { kind: 'h2', text: 'What we are watching to year-end' },
      { kind: 'ul', items: [
        'Will the NIS transaction close in 2026? The outcome bears on the energy sector and on the perceived predictability of the whole market.',
        'How will the carve-out of Addiko’s regional banks proceed? The takeover is planned for Q4 2026 and the sale of the carved-out banks for H2 2027.',
        'Is the fall in FDI stabilising? The full-year 2026 figure will show whether this is a cyclical correction or an exhausted growth model.',
        'How far will domestic consolidators go? If Nelt’s and BDS Co’s plans are realised, 2026 could be the first year Serbian companies buy abroad more than is sold in Serbia.',
        'What will the structure of prices look like? We track the rising share of deferred and conditional payments as the main signal of risk moving from buyer to seller.',
      ] },
      { kind: 'p', text: 'This document is informational only. It does not constitute investment advice, a recommendation to buy or sell any asset, or a legal opinion; the data is drawn from the public sources cited in the original edition and has not been independently audited. Sources include the Statistical Office of Serbia, MAT, the Quarterly Monitor, the Vienna Institute (wiiw), the European Commission and the National Bank of Serbia; announcements by MOL, Raiffeisen Bank International and PPF Group; Deutsche Börse and Austrian Takeover Commission filings; EY M&A activity insights (June 2026); Reuters; and reporting by Bloomberg Adria, Biznis.rs and regional business media.' },
    ],
  },
  {
    slug: 'selling-a-family-business',
    date: '2026-06-17',
    title: 'Selling a Family Business: Succession and Sale',
    description:
      'Selling a family business is not only a transaction but a transition. Here is how to balance value and legacy — and prepare for both.',
    keywords: [
      'selling a family business',
      'family business succession',
      'family company sale',
      'business exit',
      'succession planning',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-hefestos-capital.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Family businesses are different. A sale is not only a transaction but the transition of something built over a lifetime, often across generations. The financial questions are the same as in any sale; the human ones are not — and they shape both the decision and the process.' },
      { kind: 'h2', text: 'Why a family business is different' },
      { kind: 'p', text: 'For most owners, the company is bound up with identity, reputation in the community, and long-standing relationships with employees who can feel like family. These attachments are real and legitimate, and they belong in the conversation alongside the numbers. Ignoring them tends to produce a worse outcome, not a more rational one.' },
      { kind: 'h2', text: 'The succession question' },
      { kind: 'p', text: 'Often the trigger for a sale is succession: there is no next generation willing or able to take over, or there are several heirs with different visions for the business. A well-run sale can be the cleanest way to secure the value the family has built, provide fairly for each member, and avoid a conflict that could damage both the company and the relationships around it.' },
      { kind: 'h2', text: 'Preparing a family business for sale' },
      { kind: 'ul', items: [
        'Reduce dependence on the founder — delegate key relationships and document how the business runs.',
        'Professionalise management and reporting, so the numbers withstand scrutiny.',
        'Separate personal and business finances and assets — a common issue in family firms.',
        'Resolve ownership questions among family members before going to market, not during.',
      ] },
      { kind: 'h2', text: 'Choosing the right buyer' },
      { kind: 'p', text: 'Price is not the only factor. Many family owners care deeply about what happens next — to the employees, the brand and the place the company holds in its community. A strategic buyer, a financial sponsor, or a partial sale each carry different implications for continuity. The right process surfaces those differences early, so the choice is made with eyes open.' },
      { kind: 'h2', text: 'Structuring for continuity' },
      { kind: 'p', text: 'A sale does not have to be all-or-nothing. Partial sales, earn-outs, a defined transition period in which the owner stays on, or a management buyout can bridge the gap between exit and legacy — letting an owner realise value while the business, and the people in it, are handed over carefully.' },
      { kind: 'p', text: 'An experienced adviser helps balance value and legacy, runs a confidential process, and manages the family dynamics that a purely financial adviser might overlook. As with any sale, the earliest conversations — often years ahead of a transaction — are the most valuable.' },
      { kind: 'p', text: 'A transfer of shares between spouses or relatives in the direct line creates no capital gain (Art. 72a of the Personal Income Tax Act); see [tax on selling a company in Serbia](insights/tax-on-selling-a-company).' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-sell-a-company',
    date: '2026-06-03',
    title: 'How Much Does It Cost to Sell a Company? M&A Fees Explained',
    description:
      'Retainers, success fees, legal and due diligence costs — what selling a business actually costs, and how to structure fees so incentives are aligned.',
    keywords: [
      'cost to sell a company',
      'M&A advisory fees',
      'success fee',
      'retainer fee',
      'transaction costs',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-mind-club-2026.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'It is one of the first questions owners ask, and one of the last they get a straight answer to. The cost of selling a company is usually lower than owners fear and far less important than what a well-run process delivers — but it should be understood in full, and in writing, before any mandate is signed.' },
      { kind: 'h2', text: 'What you are actually paying for' },
      { kind: 'p', text: 'A sale has two kinds of cost: the adviser who runs the process, and the specialists who make the transaction legally and financially sound. The first is largely success-based, so most of it is only paid if the deal completes. The second is incurred regardless — which is why sequencing the work properly matters.' },
      { kind: 'h2', text: 'The adviser’s fee: retainer and success fee' },
      { kind: 'p', text: 'M&A advisory fees are almost always split into a retainer and a success fee. The retainer is a modest monthly or upfront amount that funds the preparation phase — financial analysis, valuation, marketing materials, buyer mapping — and signals commitment on both sides. In most mandates it is credited against the success fee at completion.' },
      { kind: 'p', text: 'The success fee is the substance of the arrangement: a percentage of transaction value, payable only when the deal closes. It is what aligns the adviser with the seller — the adviser is paid for a completed transaction at the best achievable price, not for activity.' },
      { kind: 'h2', text: 'How large is a success fee?' },
      { kind: 'p', text: 'Success fees move inversely to deal size. A EUR 5 million sale requires much the same work as a EUR 50 million one, so smaller transactions carry a higher percentage. In the mid-market, success fees commonly fall in the low-to-mid single-digit percentage range, tapering towards one to two per cent on larger deals. Many mandates add an incentive tier — a higher rate on value achieved above an agreed threshold — which rewards the adviser precisely for the outperformance the seller cares about.' },
      { kind: 'h2', text: 'The other costs of a transaction' },
      { kind: 'ul', items: [
        'Legal counsel — negotiating the sale and purchase agreement, corporate housekeeping and regulatory clearances; typically the second-largest line item.',
        'Financial and tax due diligence, or vendor due diligence prepared on the seller’s side to pre-empt buyer findings.',
        'Accounting or audit work to bring historic financials to a standard buyers will accept.',
        'Practical process costs — the virtual data room, translation of documents, notary and registration fees.',
        'Merger control filing fees where the transaction requires competition clearance.',
      ] },
      { kind: 'h2', text: 'Why the cheapest adviser is rarely the cheapest outcome' },
      { kind: 'p', text: 'The difference between two fee quotes is usually a fraction of a percentage point of transaction value. The difference between a process with three credible bidders and a process with one is frequently ten to thirty per cent of the price — and the terms behind the headline number, where value quietly leaks through warranties, escrow and working capital adjustments. Fees are worth negotiating; they are not worth optimising at the expense of process quality.' },
      { kind: 'h2', text: 'How to keep costs under control' },
      { kind: 'p', text: 'Agree the whole fee structure at the outset, in writing: how transaction value is defined (cash, debt, earn-out and deferred consideration all matter), what expenses are recoverable and whether they are capped, and the length of the tail period after termination. Scope legal work in phases rather than open-ended. Above all, prepare early — the single biggest driver of transaction cost is not the fee schedule but delay, and delay comes from documents that were never in order.' },
      { kind: 'p', text: 'A credible adviser will explain their fees plainly and be comfortable with the questions above. If you are weighing up a sale, the first conversations — about timing, readiness and what the process would realistically cost — are free, and they are the ones that shape everything after.' },
      { kind: 'p', text: 'The tax the seller pays on the gain is a separate cost, covered in [tax on selling a company in Serbia](insights/tax-on-selling-a-company). The whole sale is set out on [selling a company in Serbia](prodaja-firme).' },
    ],
  },
  {
    slug: 'restructuring-or-selling-a-company-under-pressure',
    date: '2026-06-30',
    title: 'Restructuring or Selling a Company Under Pressure',
    description:
      'Refinancing, recapitalisation, a partial sale or a full exit: the realistic options for a company under pressure, and why acting early pays.',
    keywords: [
      'company restructuring',
      'financial restructuring',
      'distressed M&A',
      'debt refinancing',
      'selling a company in difficulty',
      'turnaround advisory',
    ],
    cover: { src: '/images/team/stefan-petrovic-hefestos-capital-beograd.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Few owners call an adviser on a good day. By the time pressure is visible in the cash flow, the number of available options has already started to fall — and it keeps falling. Knowing what those options are, and the order in which they close, is often the difference between a restructuring that works and a forced sale at the bottom of the cycle.' },
      { kind: 'h2', text: 'The signs that options are narrowing' },
      { kind: 'ul', items: [
        'Covenant headroom disappearing, and refinancing conversations becoming harder each time.',
        'Working capital absorbing more cash each quarter than the business generates.',
        'Supplier terms shortening while customer concentration rises.',
        'Capital expenditure deferred repeatedly to protect liquidity.',
        'A shareholder or generational deadlock that stops decisions from being made at all.',
      ] },
      { kind: 'p', text: 'None of these is terminal on its own. Together they signal that the company is moving towards the point where someone else — a bank, a creditor, a court — begins to make the decisions instead of the owner.' },
      { kind: 'h2', text: 'Operational or financial: two different problems' },
      { kind: 'p', text: 'Operational restructuring addresses a business that does not earn enough: the cost base, the product or client portfolio, non-core assets, working capital discipline. Financial restructuring addresses a business that works but a capital structure that does not — too much debt, the wrong maturities, the wrong currency, facilities that were never matched to the cash the company actually produces. Most real situations are a mix of both, and treating a balance-sheet problem as an operating one, or the reverse, wastes the scarcest resource in any of these cases: time.' },
      { kind: 'h2', text: 'Refinancing and recapitalisation' },
      { kind: 'p', text: 'Where the underlying business is sound, the first route is repairing the balance sheet — refinancing existing debt over longer maturities, replacing short-term facilities, bringing in new lenders or mezzanine capital, or recapitalising with shareholder funds. Lenders negotiate against a credible plan and reliable numbers, and the quality of the information put in front of them frequently matters as much as the underlying position. Approaching them with a documented plan is a different conversation from approaching them after a payment has been missed.' },
      { kind: 'h2', text: 'Bringing in a partner: the partial sale' },
      { kind: 'p', text: 'Selling a minority or majority stake to a strategic or financial investor brings capital and, often, capability — management depth, market access, procurement scale. For an owner who does not want to exit, a partial sale can recapitalise the business while retaining upside in what comes next. A credible new shareholder also changes how lenders, suppliers and key customers see the company, which can be worth as much as the money itself.' },
      { kind: 'h2', text: 'Selling the company, including in a distressed process' },
      { kind: 'p', text: 'A sale is a legitimate restructuring tool, not an admission of failure. But timing dominates the outcome. A company sold while it still has liquidity, an intact management team and a genuine choice of buyers is valued as a business. The same company sold three quarters later, in a process driven by creditors, is valued as a collection of assets. Distressed processes run faster, attract fewer bidders, and push more risk and more warranty exposure onto the seller.' },
      { kind: 'h2', text: 'Formal reorganisation' },
      { kind: 'p', text: 'Where consensual routes are exhausted, formal procedures exist. In Serbia, a pre-packaged reorganisation plan — unapred pripremljen plan reorganizacije, or UPPR — allows a debtor to agree restructuring terms with creditors and have them confirmed by the court, binding dissenting creditors within the same class. It is prepared alongside legal counsel and a financial adviser, and it is a genuine solution for some companies. It is also more restrictive, more public and more expensive than an agreement reached a year earlier.' },
      { kind: 'h2', text: 'Sequence and timing' },
      { kind: 'p', text: 'Every option above is available at the beginning. Each one closes at a different point as liquidity, information quality and negotiating leverage erode. Owners also tend to underestimate how long each route takes: a refinancing is a matter of months, a capital raise or a sale process typically six to twelve, while a creditor’s patience is measured in weeks. Starting a twelve-month process with six months of cash is what turns a solvable situation into a distressed one.' },
      { kind: 'p', text: 'The most valuable conversation is the one that happens before the situation becomes urgent — while refinancing, a partial sale and a full sale are all still genuinely on the table, and the choice between them still belongs to the owner. Advice on special situations is confidential by nature, and an initial discussion commits you to nothing.' },
    ],
  },
  {
    slug: 'interview-stefan-petrovic-h1-2026-market-review',
    date: '2026-08-25',
    title: 'Interview with Stefan Petrović: Lessons from H1 2026',
    description:
      'Partner Stefan Petrović on the H1 2026 market review: why the higher offer lost at Addiko, what delay costs, and why domestic buyers matter.',
    keywords: [
      'Stefan Petrović interview',
      'Hefestos Capital',
      'M&A Serbia',
      'Addiko takeover RBI NLB',
      'NIS MOL',
      'selling a company Serbia',
    ],
    cover: {
      src: '/images/insights/stefan-petrovic-interview.jpg',
      alt: 'Stefan Petrović, Partner at Hefestos Capital',
      caption: 'Stefan Petrović, Partner, Hefestos Capital',
    },
    about: { slug: 'stefan-petrovic', name: 'Stefan Petrović', jobTitle: 'Partner' },
    body: [
      { kind: 'p', text: 'In August, Hefestos Capital published its first Half-Year Market Review, covering mergers and acquisitions in Southeast Europe from January to June 2026. We sat down with Stefan Petrović, Partner, to ask what that half-year means for an owner weighing a sale, and what the region’s two largest transactions teach a company that will never appear on a front page.' },
      { kind: 'h2', text: 'The review opens by refusing to estimate the data that had not been published. Why make a point of that?' },
      { kind: 'p', text: 'Because the alternative is how most market commentary gets written. Aggregate half-year figures for the region were not out when we wrote, and we could have produced a number nobody would ever check. The moment you do that once, everything else you publish is worth less. An owner deciding whether to sell a company built over twenty years deserves to know which of our statements are verifiable and which are opinion. Where the number does not exist, we say so. I would apply the same test to any adviser who quotes you a market multiple — ask where it comes from.' },
      { kind: 'h2', text: 'The clearest lesson of the half-year looks like Addiko: the lower offer won. How does that translate to a company with five million euros of revenue?' },
      { kind: 'p', text: 'Almost directly. NLB offered thirty-seven euros a share, RBI twenty-six fifty, and RBI collected the shares. There is a rational calculation behind that. A shareholder weighs the price against the probability that the money actually arrives, and RBI had improved those odds by lowering its acceptance threshold. The same calculation runs through every transaction, at every size. When two offers land on the table for a mid-market company, what decides the outcome is whether the buyer has committed financing, how many conditions stand between signing and payment, how much of the price is paid on day one, and what happens if a regulator says no. In my experience owners here read the headline number and stop reading. Those terms end up determining what they are actually paid.' },
      { kind: 'h2', text: 'On NIS, deadlines moved at least three times. What does delay actually cost?' },
      { kind: 'p', text: 'It comes out of the price, even if it never shows up as a cost anywhere in the documents. A company operating under public uncertainty spends its own value while it waits — key people update their CVs, investment decisions are postponed, suppliers quietly shorten terms, competitors use the story in sales meetings. The seller’s negotiating position weakens alongside all of that, because a buyer who knows you have been in a process for fourteen months knows exactly how badly you want it to end. NIS is an extreme case, with a government and a foreign administration at the table, but the same thing happens in a small transaction that drags on because the financials were never in order.' },
      { kind: 'h2', text: 'Global deal value is up more than twenty per cent while deal count is falling. Good news or bad news here?' },
      { kind: 'p', text: 'Neither, and it is routinely misread. The value figure is being pushed up by a few dozen enormous transactions — in technology, value rose nearly fifty per cent while the number of deals fell. That tells you the market is growing at the top, which does nothing for a company with five million euros of revenue trying to find a buyer. The more useful number for our clients rarely gets quoted: deal count is down. Buyers are doing fewer transactions, selecting harder and walking away faster. With that kind of selection, a company that is not ready simply does not get looked at.' },
      { kind: 'h2', text: 'Foreign investment inflows fell almost forty-four per cent. Should an owner planning a sale be worried?' },
      { kind: 'p', text: 'Less than the headline suggests, because FDI and M&A measure different things. Foreign direct investment includes greenfield construction, recapitalisations and intercompany loans, far more than the purchase of existing companies. A fall speaks mainly to greenfield: less is being built new. For someone selling a running business that is close to neutral, and it can even help. When building from scratch is more expensive and slower, buying something that already works becomes more attractive by comparison — provided it survives scrutiny once a buyer opens the books.' },
      { kind: 'h2', text: 'The review calls domestic buyers the most interesting pattern of the half-year. Why does that matter more than the headline deals?' },
      { kind: 'p', text: 'Because it changes the arithmetic of every sale process in this market. For years the story was foreign companies buying domestic ones, which leaves you with one type of buyer and one type of negotiation. Now MK Group is acquiring, Nelt has announced four hundred million euros of investment with roughly half earmarked for acquisitions, and BDS Co has launched a takeover across eight European countries. What sets the price is how many parties genuinely want the company; a valuation model only tells you where to start. A regional buyer also has a practical edge: it knows the terrain, completes diligence faster, and is not frightened by local specifics that read as risk to someone in Vienna or Munich. For owners, that is the most concrete good news of the half-year.' },
      { kind: 'h2', text: 'One thing an owner should take from this half-year into a decision this autumn?' },
      { kind: 'p', text: 'Separate announced from closed in your own thinking, and then act early. The two biggest transactions in the region were announced and neither closed on time. A deal makes the news the day it is signed, and it becomes real the day the money lands. A great deal can be lost between those two dates. The practical consequence is that preparation has to start before you need it — cleaning up the financials, reducing dependence on the owner, resolving shareholder questions. That work costs comparatively little relative to what it protects. I have never met an owner who regretted being ready a year too early.' },
      { kind: 'h2', text: 'And what are you watching to year-end?' },
      { kind: 'p', text: 'Whether NIS closes in 2026, because it bears on how predictable this market looks from outside. How the carve-out of Addiko’s regional banks proceeds. Whether the fall in foreign investment stabilises or turns out to be an exhausted growth model. And above all how prices are being structured — what share of the consideration is deferred, conditional or tied to an earn-out. When that share grows, risk is moving from the buyer to the seller, and it is the number I would watch most closely if I were selling next year.' },
      { kind: 'p', text: 'The Half-Year Market Review discussed in this interview is published in full in our Insights section. The views expressed here are general commentary on public information and do not constitute investment advice or a recommendation in relation to any company or security.' },
    ],
  },
  {
    slug: 'sale-agreement-warranties-escrow-price-adjustments',
    date: '2026-08-11',
    title: 'The Sale Agreement: Warranties, Escrow and Price Adjustments',
    description:
      'The headline price is agreed early; what reaches the seller gets settled in the agreement. A guide to the price bridge, warranties and escrow.',
    keywords: [
      'share purchase agreement',
      'SPA warranties and indemnities',
      'escrow',
      'completion accounts locked box',
      'working capital adjustment',
      'selling a company',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-mind-club-2026.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Owners spend months on the number in the offer letter and a few weeks on the document that determines what they are actually paid. The gap between those two figures is rarely small, and it is created almost entirely in the sale and purchase agreement — in the price mechanism, the warranties and the money held back after completion. This is a guide to the mechanics, written for sellers rather than for lawyers.' },
      { kind: 'h2', text: 'From the offer to the amount you receive' },
      { kind: 'p', text: 'Offers are usually made on an enterprise value basis, meaning a value for the business itself, before its financing. What arrives in the shareholder’s account is the equity value, and the route from one to the other is known as the price bridge.' },
      { kind: 'ul', items: [
        'Enterprise value, as agreed with the buyer.',
        'Less net financial debt — loans, leases, factoring and anything the buyer treats as debt-like, including unpaid taxes, unfunded bonuses and shareholder loans.',
        'Plus or minus the difference between working capital at completion and the agreed normal level.',
        'Less amounts held in escrow or deferred, which are received later or not at all.',
        'Less transaction costs and, depending on the jurisdiction and structure, tax on the gain.',
      ] },
      { kind: 'p', text: 'Each of these lines is negotiable, and each is negotiated after the headline number has been agreed, when the seller has already committed emotionally to the sale. That sequencing is the single most important thing to understand about how sale prices erode.' },
      { kind: 'h2', text: 'Locked box or completion accounts' },
      { kind: 'p', text: 'Two mechanisms fix the moment at which the price is calculated. Under a locked box, the price is set on the basis of a historic balance sheet — often the last audited year end — and the seller undertakes that no value has leaked out of the company since that date other than in agreed, permitted ways. The buyer usually pays interest on the price for the period between that date and completion.' },
      { kind: 'p', text: 'Under completion accounts, the price is provisional at closing and adjusted afterwards, once accounts are drawn up as at the completion date. A locked box gives the seller certainty on the day, provided the historic balance sheet is clean and the leakage definition is tight. Completion accounts reflect the actual position on the day, at the cost of a post-closing negotiation that the buyer usually controls, because the buyer prepares the accounts and by then owns the finance function.' },
      { kind: 'h2', text: 'The working capital target' },
      { kind: 'p', text: 'This is where value moves most quietly. The buyer proposes a normal level of working capital the business should be handed over with, and the price is adjusted by the difference between that target and the actual figure at completion. If the target is set half a million euros above the genuine average, the price falls by half a million euros, and nothing in the headline number changes.' },
      { kind: 'p', text: 'Sellers should insist on a target derived from a documented twelve-month average, adjusted for seasonality, with one-off items and any period distorted by the sale process excluded. A business that collects most of its receivables in December and is sold in October will hand over an unusually low working capital position for reasons that have nothing to do with performance, and the calculation should say so.' },
      { kind: 'h2', text: 'Warranties, disclosure and indemnities' },
      { kind: 'p', text: 'Warranties are statements of fact about the company — that the accounts are accurate, that the tax filings are complete, that there is no undisclosed litigation, that the key contracts are in force. If a warranty turns out to be wrong, the buyer can claim against the seller. Anything the seller discloses in writing before signing is carved out of that protection, which is why the disclosure letter matters as much as the warranty schedule.' },
      { kind: 'p', text: 'Four numbers frame the seller’s exposure, and they are worth negotiating as a package rather than one at a time.' },
      { kind: 'ul', items: [
        'The cap — the maximum aggregate claim, commonly a percentage of the price for general warranties, with tax and title warranties often capped higher.',
        'The de minimis — the size below which an individual claim cannot be brought at all.',
        'The basket or threshold — the aggregate level claims must reach before any of them can be recovered.',
        'The survival period — how long each category of warranty stays live, typically shorter for commercial warranties than for tax.',
      ] },
      { kind: 'p', text: 'Where diligence has surfaced a specific known problem, the buyer will ask for an indemnity instead, which pays out on the loss without the seller being able to argue about materiality. Indemnities are the right place to spend negotiating effort: a warranty cap protects against the unknown, while an indemnity is a known cost that has been moved onto the seller. Where the parties want to close the gap without the seller carrying it, warranty and indemnity insurance is available in this region and is increasingly used on mid-market deals.' },
      { kind: 'h2', text: 'Escrow and deferred consideration' },
      { kind: 'p', text: 'Part of the price is often held in an escrow account for a defined period, to be released if no warranty claim is made, or applied against one if it is. Sums held in escrow have been agreed but not received, and the seller carries the risk of the release conditions until the period expires. The points to negotiate are the amount, the length, what triggers a release, who pays the escrow agent, and whether the interest accrues to the seller.' },
      { kind: 'p', text: 'Deferred consideration and earn-outs work on the same principle — payment conditional on something happening later. We have written separately about earn-outs; the discipline is the same in both cases, which is to treat conditional money as a discount to the price until the condition is met.' },
      { kind: 'h2', text: 'The gap between signing and completion' },
      { kind: 'p', text: 'Most transactions do not sign and complete on the same day. Merger control clearance, third-party consents, bank waivers and change-of-control provisions in key customer contracts all take time, and the agreement has to say who bears which risk while they run. Buyers ask for material adverse change protection and for covenants restricting how the business is run in the interim. Sellers should ask what happens if a condition is never satisfied, whether there is a long-stop date, and whether anything is payable if the buyer walks away for a reason within its own control.' },
      { kind: 'h2', text: 'What to settle before exclusivity' },
      { kind: 'ul', items: [
        'The price mechanism — locked box or completion accounts — stated in the letter of intent, with the reference date named.',
        'The definition of net debt, including which items the buyer intends to treat as debt-like.',
        'The basis on which the working capital target will be calculated, in writing, before the exclusivity period begins.',
        'The expected shape of the warranty package: cap, escrow amount and duration, as indicative ranges.',
      ] },
      { kind: 'p', text: 'Everything above is easier to agree while the buyer is still competing for the company. Once exclusivity is granted, the seller has surrendered the only leverage that reliably moves these terms, and each of them is worth a percentage of the price. This is general commentary and not legal or tax advice; the mechanics vary by jurisdiction and by structure, and every sale agreement should be negotiated with counsel and an adviser who have seen the same clauses fail before.' },
      { kind: 'p', text: 'The sequence from the offer to the other members to APR registration is in [the share transfer procedure](insights/selling-a-doo-share-transfer-procedure).' },
    ],
  },
  {
    slug: 'how-to-buy-a-company-acquisition-process',
    date: '2026-08-19',
    title: 'How to Buy a Company: Running a Disciplined Acquisition',
    description:
      'Buy-side M&A: the acquisition thesis, approaching targets that are not for sale, diligence that earns its cost, and price discipline.',
    keywords: [
      'how to buy a company',
      'buy-side M&A',
      'acquisition process',
      'target search',
      'acquisition financing',
      'company acquisition',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-partner-hefestos.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Most acquisitions begin the wrong way round. A broker sends a teaser, the numbers look reasonable, and a company that had no acquisition plan finds itself six weeks into a process it did not choose. A buy-side mandate reverses that sequence: decide what the acquisition has to achieve, then go looking for the company that achieves it. This guide covers the process from that decision through to the first year of ownership.' },
      { kind: 'h2', text: 'Start with the acquisition thesis' },
      { kind: 'p', text: 'Before any target is named, a buyer should be able to state in two sentences what the acquisition is for: capacity that would take three years to build, access to a market where distribution is the barrier, a team that cannot be hired, a product that closes a gap in the range, or consolidation of a fragmented sector where scale changes the margin. A useful test is to price the alternative. If the same result can be built internally for half the money and eighteen months of patience, the acquisition has to justify the difference.' },
      { kind: 'p', text: 'The thesis then does real work throughout the process. It sets the criteria for screening targets, it tells you which diligence findings are fatal and which are noise, and it gives a defensible answer to the question of how much this particular company is worth to you as opposed to what it would fetch on the open market.' },
      { kind: 'h2', text: 'Building the target list' },
      { kind: 'p', text: 'Companies that are formally for sale are the small and visible part of the market. They arrive through advisers, in competitive processes, priced by that competition. The more interesting targets are the ones whose owners have never taken a call about selling — a founder in their sixties with no successor, a family holding a strong regional business, a corporate parent quietly reviewing a non-core division.' },
      { kind: 'p', text: 'Reaching them is a separate discipline. A screened list, filtered by the thesis criteria, is followed by an approach that is discreet and specific — an owner is far more likely to engage with a buyer who explains why this business in particular than with a generic expression of interest. This is where a buy-side adviser earns most of their fee: originating conversations that were not on the market, and holding them confidentially while they mature. Many of these approaches lead nowhere for two years and then lead somewhere.' },
      { kind: 'h2', text: 'From first contact to the letter of intent' },
      { kind: 'p', text: 'Early conversations are about fit and intent before they are about price. Once both sides want to continue, the buyer submits an indicative offer: a value range, the assumptions behind it, the proposed structure, the diligence required and a timetable. It is conditional on everything that has not yet been verified.' },
      { kind: 'p', text: 'Exclusivity is the currency at this stage. A seller grants it to a buyer who has shown seriousness, and in exchange the buyer commits time and money to diligence. Sellers should give it late and narrowly; buyers should ask for enough time to complete the work properly, because a diligence period that expires mid-process hands the seller the leverage back.' },
      { kind: 'h2', text: 'Diligence that earns its cost' },
      { kind: 'p', text: 'Diligence is not a documentation exercise. It is a series of specific questions the thesis has already generated, and the ones that most often change a price are these.' },
      { kind: 'ul', items: [
        'Revenue quality — how much is recurring, how concentrated is the customer base, and what happens to the top three relationships when the owner leaves.',
        'Owner dependence — whether the pricing decisions, key relationships and technical knowledge live in one person’s head.',
        'Normalised earnings — which costs the current owner does not bear and a new owner will, from market-rate management salaries to arm’s-length rent.',
        'Working capital — the genuine seasonal cycle, and how much cash the business needs to run at the size you intend to run it.',
        'Tax and employment exposures — historic filings, contractor arrangements, unpaid contributions, anything a tax authority may revisit.',
        'Related-party transactions — supply, property and services provided by companies the owner also controls, and what those cost at market.',
      ] },
      { kind: 'p', text: 'Findings fall into three groups: things that reduce the price, things that need a specific indemnity in the agreement, and things that end the process. Deciding in advance which category a given problem falls into keeps the negotiation rational once you are attached to the deal.' },
      { kind: 'h2', text: 'Paying for it' },
      { kind: 'p', text: 'Structure follows cash generation. Acquisition debt is serviced by the target’s own cash flow, so the amount is set by how stable that cash flow is through a downturn rather than by what a lender will lend in a good year. A vendor loan or deferred consideration keeps the seller financially interested during the transition. An earn-out bridges a genuine disagreement about future performance, and works only where the metric is simple, verifiable and outside the buyer’s discretion to influence — we have written about earn-outs separately.' },
      { kind: 'p', text: 'The structure also signals something to the seller. A buyer who proposes a large deferred component is asking the seller to finance part of the purchase and to carry part of the risk, which is a legitimate position, provided it is priced accordingly rather than presented as a headline number that will never be paid in full.' },
      { kind: 'h2', text: 'Price discipline' },
      { kind: 'p', text: 'Set the walk-away number before negotiations start, write down the assumptions it rests on, and revisit it only when one of those assumptions is shown to be wrong. Prices drift upward late in a process for reasons that have nothing to do with value: months of work already spent, a competing bidder, the fatigue of starting again. Acquisitions that damage the buyer are rarely bad businesses bought carefully; they are decent businesses bought at a price set by momentum.' },
      { kind: 'h2', text: 'The year after completion' },
      { kind: 'p', text: 'The value in the thesis is realised after closing or it is not realised at all. That means a written integration plan before signing, agreed retention arrangements for the people the business depends on, and clarity from day one about what changes and what stays. Cultural questions in owner-managed companies are practical rather than abstract: who now approves a discount, who signs off on hiring, how quickly decisions get made compared with the way they were made before.' },
      { kind: 'p', text: 'A buy-side adviser runs the search, manages the approach and the process, coordinates diligence and negotiates on the buyer’s behalf, which lets the management team continue running the business while it happens. If you are considering an acquisition, the most useful early conversation is about the thesis and the realistic target universe — before any specific company is on the table.' },
    ],
  },
  {
    slug: 'corporate-finance-advisory-explained',
    date: '2026-07-14',
    title: 'Corporate Finance Advisory: What It Covers',
    description:
      'What corporate finance decides: investment, funding and returns to owners, and the trigger events that make a company reach for an adviser.',
    keywords: [
      'corporate finance',
      'corporate finance advisory',
      'investment banking Serbia',
      'capital structure',
      'raising capital',
      'company valuation',
    ],
    cover: { src: '/images/team/stefan-petrovic-hefestos-capital-beograd.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Corporate finance sounds like a department in a large company. It is better understood as a set of decisions that every business makes, whether or not anyone in it uses the term: what to put money into, where that money comes from, and what happens to the profit once it arrives. A company with two hundred employees and no finance director still makes all three decisions, usually implicitly, and usually without ever testing them against an alternative.' },
      { kind: 'h2', text: 'The three questions' },
      { kind: 'p', text: 'Everything in the discipline reduces to three questions, and they are worth stating plainly because most business decisions are one of them in disguise.' },
      { kind: 'ul', items: [
        'What do we invest in — a new line, a second facility, an acquisition, a market entry — and what return does it have to earn to be worth doing.',
        'How do we fund it — retained profit, bank debt, new equity, a partner — and what does each of those cost, in money and in control.',
        'What do we do with the surplus — reinvest, pay down debt, distribute to owners — and on what basis do we choose.',
      ] },
      { kind: 'p', text: 'A company answers these every year by default. The value of answering them deliberately is that the alternatives become visible: the second facility competes with the acquisition, the bank loan competes with the minority investor, and the comparison can be made before the money is committed rather than after.' },
      { kind: 'h2', text: 'Valuation runs underneath all three' },
      { kind: 'p', text: 'Each of the three questions rests on a view of what something is worth — the project, the target, the company itself. That is why valuation is the first piece of work in most corporate finance mandates, and why a defensible valuation range is more useful than a single number. The range shows which assumptions carry the weight, and those assumptions are usually where a negotiation is actually won or lost.' },
      { kind: 'h2', text: 'Funding: equity, debt, and the ground between them' },
      { kind: 'p', text: 'Debt is cheaper and it is repaid on a schedule that does not care how the year went. Equity costs more and shares the risk, but it dilutes ownership and brings a shareholder with expectations of their own. Between the two sit mezzanine capital, convertible instruments, vendor loans and minority investments with defined exit rights, and the practical work is matching the instrument to the cash the business actually produces rather than to the cash the plan projects.' },
      { kind: 'h2', text: 'Buying and selling' },
      { kind: 'p', text: 'Mergers and acquisitions are the visible part of corporate finance, and the part where process design has the largest effect on outcome. On a sale, the number of credible bidders sets the price more reliably than any valuation model. On an acquisition, the discipline is in defining what the deal has to achieve before a target is chosen, and in walking away when the price stops matching that.' },
      { kind: 'h2', text: 'Capital structure and refinancing' },
      { kind: 'p', text: 'A capital structure is a set of decisions taken years apart, often by different people, under conditions that no longer hold. Short-term facilities that were meant to be temporary get rolled indefinitely. Debt is held in one currency while revenue arrives in another. Maturities cluster in the same quarter. Reviewing the structure while the company is performing is inexpensive; reviewing it during a covenant discussion with a lender is not.' },
      { kind: 'h2', text: 'When a private company actually calls someone' },
      { kind: 'p', text: 'In practice, owners engage a corporate finance adviser at identifiable moments rather than as a matter of routine.' },
      { kind: 'ul', items: [
        'Succession is approaching and no member of the next generation intends to run the business.',
        'An unsolicited approach arrives from a competitor or a fund, and there is no way to judge whether the number is serious.',
        'An investment is too large for the balance sheet and the bank has said no, or said yes on terms that transfer the risk.',
        'A shareholder wants out, and the remaining owners need a way to price and fund the exit.',
        'Expansion into another market raises a build-or-buy question with no obvious answer.',
        'A larger company proposes a partnership, and the governance terms matter more than the headline.',
      ] },
      { kind: 'p', text: 'What these share is that each carries a decision that is hard to reverse and difficult to price from inside the company. That is the point at which an outside view earns its cost, and it is also the point at which most owners have already spent months deciding informally.' },
      { kind: 'h2', text: 'What an adviser adds' },
      { kind: 'p', text: 'An adviser brings a defensible valuation, access to counterparties beyond the owner’s own network, a structured process that creates competition rather than reacting to a single interested party, and the negotiating distance to press on terms without damaging a relationship the owner has to live with afterwards. The practical benefit that owners mention most often afterwards is simpler: the management team kept running the business while the transaction was run by someone else.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'Our corporate finance services', to: 'services' },
        { label: 'Sectors we cover', to: 'sectors' },
        { label: 'How to value a business', to: 'insights/how-to-value-a-business' },
        { label: 'Financing growth: equity or debt?', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'How to sell a company', to: 'insights/how-to-sell-a-company' },
        { label: 'How to buy a company', to: 'insights/how-to-buy-a-company-acquisition-process' },
      ] },
      { kind: 'p', text: 'If one of the trigger events above is on your horizon, the useful conversation happens before the decision is taken rather than after. It costs nothing and it usually changes the range of options still available.' },
    ],
  },
  {
    slug: 'normalised-ebitda-adjustments-buyers-accept',
    date: '2026-09-01',
    title: 'Normalised EBITDA: Which Adjustments a Buyer Accepts',
    description:
      'Buyer and seller almost never compute the same EBITDA. Which adjustments survive diligence, which the buyer strikes out, and what the gap is worth in price.',
    keywords: [
      'normalised EBITDA',
      'EBITDA adjustments',
      'add-backs',
      'adjusted EBITDA',
      'EBITDA multiple',
      'business valuation',
      'selling a business',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-akcije.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Price in a negotiation is almost always expressed as a multiple of EBITDA. The trap is that buyer and seller rarely compute the same EBITDA. In the mid-market the gap between the two figures routinely runs to fifteen or thirty per cent, and it is then multiplied, which turns it into a difference in price several times larger.' },
      { kind: 'h2', text: 'Why earnings are normalised at all' },
      { kind: 'p', text: 'EBITDA is earnings before interest, tax, depreciation and amortisation. In an owner-managed company, reported EBITDA reflects the owner’s decisions about how they take money out of the business and which costs they keep inside it, rather than the economics of the activity itself. The buyer is not acquiring those decisions. They are acquiring the business as it will run once they own it, with management paid at market rates and personal costs removed. Normalisation is the process of getting from the reported figure to that one.' },
      { kind: 'h2', text: 'Adjustments a buyer usually accepts' },
      { kind: 'ul', items: [
        'Owner’s salary restated to what a hired director doing the same job would cost. If the owner takes EUR 20,000 a year and the role costs EUR 60,000, EBITDA is adjusted down by 40,000. It works the other way too, where the owner draws well above the market rate.',
        'Rent paid to a related party restated to market, supported by a valuer’s opinion or comparable listings in the same area.',
        'One-off costs that will not recur: a concluded lawsuit, a plant relocation, redundancy payments from a single restructuring, the cost of a project that was abandoned.',
        'Costs that are not business costs: a car used by a family member, private travel, memberships, assets not used in the operation.',
        'One-off income in the other direction: an insurance recovery, the sale of a fixed asset, a grant that will not repeat. These adjustments reduce EBITDA and sellers routinely forget them.',
      ] },
      { kind: 'h2', text: 'Adjustments a buyer strikes out' },
      { kind: 'p', text: 'The most commonly rejected adjustment reads "this cost will not exist after the sale". Savings that arise because the buyer has its own procurement, accounting or logistics are real, but the buyer creates them, so the buyer does not pay for them in advance.' },
      { kind: 'p', text: 'The second group is costs that have been cut and will have to come back. Maintenance deferred for two years, marketing at a third of its usual level, vacancies left unfilled. In the accounts this looks like higher profit, but the buyer restores the line to a sustainable level and reads it as a signal that investment will be needed immediately after completion.' },
      { kind: 'p', text: 'The third is claimed lost revenue without evidence. "Without the downturn we would have sold another million" is not an adjustment. If there is a signed contract that was terminated or an order that was cancelled, there is a conversation to be had. Without that, there is not.' },
      { kind: 'h2', text: 'An adjustment you cannot document does not exist' },
      { kind: 'p', text: 'In diligence every adjustment is defended with a document rather than an explanation. The owner’s salary needs a market pay survey or a comparable director’s contract. Rent needs a valuation. A lawsuit needs the judgment and the legal invoices. Personal costs need bank statements with the entries marked. Assembling that material takes weeks and is done before the buyer enters the data room, because an adjustment first raised mid-diligence loses credibility whether or not it is correct.' },
      { kind: 'h2', text: 'What it is worth in money' },
      { kind: 'p', text: 'A company reports EBITDA of EUR 400,000. The owner takes a salary EUR 40,000 below market, rent on a warehouse owned by the family is EUR 30,000 above market, last year carried a one-off legal cost of EUR 60,000, and two cars not used in the business run at EUR 20,000 a year. The net adjustment is EUR 110,000 upward, so normalised EBITDA is EUR 510,000. At a multiple of five, the difference in enterprise value is EUR 550,000. Same company, same cash flow, presented differently.' },
      { kind: 'h2', text: 'What to do before the buyer arrives' },
      { kind: 'p', text: 'The better outcome is not persuading a buyer of the adjustments but having none to make. Where the owner’s salary is brought to market, the rent put on arm’s-length terms and personal costs moved out of the company a year or two before a sale, the accounts the buyer receives already show the normalised picture. The discussion then covers what the business is rather than what it would have been, which is always the stronger position.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'How to value a business', to: 'insights/how-to-value-a-business' },
        { label: 'How to prepare your company for sale', to: 'insights/prepare-company-for-sale' },
        { label: 'Due diligence: what buyers look for', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'The sale agreement: warranties, escrow and price adjustments', to: 'insights/sale-agreement-warranties-escrow-price-adjustments' },
      ] },
      { kind: 'p', text: 'If a sale is on the horizon within two years, normalisation is work worth starting now, because every adjustment is multiplied. A conversation about what is currently depressing EBITDA in your accounts commits you to nothing.' },
    ],
  },
  {
    slug: 'working-capital-as-a-source-of-cash',
    date: '2026-07-28',
    title: 'Working Capital as a Source of Cash',
    description:
      'How much cash sits trapped in stock and receivables, how the cash conversion cycle is measured, and which measures release it without new borrowing.',
    keywords: [
      'working capital',
      'cash conversion cycle',
      'receivables collection',
      'free up cash',
      'company liquidity',
      'financial advisory',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-osnivaci-doo.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'When a company needs money, the first instinct is to look outside it, to a bank or an investor. In most businesses that carry stock and sell on credit, a significant amount is already inside, tied up in receivables and goods. That money is cheaper than any loan, because it carries no interest, needs no security and dilutes nobody. It only has to be released.' },
      { kind: 'h2', text: 'What working capital is' },
      { kind: 'p', text: 'Net working capital is the difference between the short-term assets that circulate through the business and the short-term amounts owed to suppliers. For cash management purposes it is calculated as stock plus trade receivables less trade payables. All three are the same thing seen from different sides: money that has left the account and not yet come back, offset by money you are holding that belongs to a supplier.' },
      { kind: 'h2', text: 'The cash conversion cycle' },
      { kind: 'p', text: 'A more useful measure than the amount is the number of days. The cash conversion cycle adds the average days to collect a receivable and the average days stock sits on the shelf, then subtracts the average days you take to pay suppliers. The result says how many days the company funds someone else’s business out of its own pocket.' },
      { kind: 'p', text: 'A company with EUR 6 million of revenue collects in 75 days on average, holds stock for 60 and pays suppliers in 45. The cycle is 90 days. At roughly EUR 16,400 of daily turnover, that means about EUR 1.5 million is permanently tied up. Shortening the cycle by fifteen days releases close to EUR 250,000 in cash, once, without a single conversation with a lender.' },
      { kind: 'h2', text: 'Where the cash comes back fastest' },
      { kind: 'p', text: 'Collection is almost always the largest item and the quickest to fix. In practice that means a named person is responsible for collection, the customer is called before the due date rather than after, the terms in the contract match the terms on the invoice, and there is a rule for when deliveries stop. Companies that introduce only the last of those typically shorten collection by ten to twenty days within a quarter.' },
      { kind: 'p', text: 'Stock is cleared by turnover rather than by value. Every warehouse holds a group of lines that account for a small share of sales and a large share of the money tied up. That group is sold once at a discount instead of being held for years in the hope of a full price.' },
      { kind: 'p', text: 'With suppliers the point is matching terms rather than paying late. If you collect in 75 days and pay in 45, the gap is funded from your own account. Suppliers often accept longer terms once they get a predictable payment schedule in place of occasional delays.' },
      { kind: 'h2', text: 'What that cash actually costs' },
      { kind: 'p', text: 'None of this is free. A discount for early payment reduces margin. Clearing slow stock books a loss. Pressure on a supplier can return as worse purchase terms or lower priority in delivery. The comparison is straightforward: if a working capital facility costs eight per cent a year, then a two per cent discount for payment thirty days early costs roughly twenty-four per cent annualised and is more expensive than the loan. A half per cent discount is cheaper. The arithmetic is done measure by measure rather than as a policy.' },
      { kind: 'h2', text: 'Why it also matters when the company is sold' },
      { kind: 'p', text: 'A buyer does not take the company empty. They expect a normal level of working capital to come with the business, and the difference between that level and the actual position at completion adjusts the price. A company that collects everything and empties the warehouse just before a sale does not get a better price, because the target is set against a twelve-month average. A permanently shorter cycle does pay, and twice over: the released cash stays with the owner, and the higher cash flow feeds into the valuation.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'What corporate finance advisory covers', to: 'insights/corporate-finance-advisory-explained' },
        { label: 'Financing growth: equity or debt?', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'Normalised EBITDA and adjustments', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
        { label: 'Restructuring or selling under pressure', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
      ] },
      { kind: 'p', text: 'The first step is to calculate your own cycle from last year’s accounts and see how many days, and how much money, are involved. It is a few hours of work and the figure is usually larger than owners expect.' },
    ],
  },
  {
    slug: 'acquisition-finance-what-banks-require',
    date: '2026-09-07',
    title: 'Acquisition Finance: What Banks Require',
    description:
      'An acquisition loan is repaid out of the target’s own cash flow. How much banks lend, how much equity they expect, and how that sets the ceiling on price.',
    keywords: [
      'acquisition finance',
      'loan to buy a business',
      'leveraged buyout',
      'debt to EBITDA',
      'buy-side M&A',
      'vendor loan',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-hefestos-capital.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Buyers rarely pay for an acquisition entirely in cash. Part is borrowed, and that loan is not serviced by the buyer’s existing business but by the cash flow of the company being acquired. The bank therefore examines the target rather than the buyer’s enthusiasm, and how much it will lend sets the practical ceiling on the price the buyer can offer.' },
      { kind: 'h2', text: 'What the loan is repaid from' },
      { kind: 'p', text: 'The measure is the ratio of net debt to the target’s EBITDA after the transaction. For stable businesses with predictable cash flow, banks in Serbia commonly go to two and a half or three times EBITDA, and higher only where security is strong or the sector is unusually resilient. Terms differ between lenders and move with the market, so treat this as a planning range rather than an offer.' },
      { kind: 'p', text: 'The amount is set by what the cash flow looks like in a bad year, not a good one. A company whose EBITDA over three years runs EUR 900,000, then 1,200,000, then 800,000 will not be lent against an average of a million but against something closer to the lower figure. Pronounced seasonality or customer concentration pushes the amount down further.' },
      { kind: 'h2', text: 'How much of their own money the buyer puts in' },
      { kind: 'p', text: 'Equity contribution usually runs from thirty to fifty per cent of the price. That is how the bank tests seriousness and buys itself room for the value to fall while the loan stays covered. A buyer looking for ninety per cent financing will generally hear no, whatever the quality of the target.' },
      { kind: 'h2', text: 'Security, and one legal obstacle' },
      { kind: 'p', text: 'Lenders typically take a pledge over the shares being acquired, a mortgage over property, an assignment of receivables and a personal guarantee from the buyer. There is also an obstacle buyers often discover too late: financial assistance rules restrict the extent to which the target’s own assets can secure a loan taken to buy its shares. The structure can be solved, but with counsel and before the letter of intent is signed, because it affects how much the bank can lend at all.' },
      { kind: 'h2', text: 'The covenants that come with the loan' },
      { kind: 'ul', items: [
        'A ceiling on net debt to EBITDA, tested quarterly.',
        'Debt service cover, usually requiring cash flow to exceed the instalment by twenty to thirty per cent.',
        'A restriction on distributions to owners until debt falls below an agreed level.',
        'Reporting obligations to a deadline, often monthly for the first year.',
        'Lender consent for new borrowing, further acquisitions and larger capital spending.',
      ] },
      { kind: 'p', text: 'A breached covenant does not automatically accelerate the loan, but it gives the bank the right to reopen terms. The thresholds are therefore negotiated with headroom against the plan rather than tight to it.' },
      { kind: 'h2', text: 'How this sets the maximum price' },
      { kind: 'p', text: 'The target has EBITDA of EUR 800,000. The bank agrees to three times, so EUR 2.4 million of debt. The buyer has EUR 1.6 million of equity available. The maximum price is EUR 4 million, which is five times EBITDA. If the seller wants six times, or EUR 4.8 million, the EUR 800,000 gap has to come from more buyer equity, a vendor loan or deferred consideration. Where none of those is available there is no transaction, however much the parties agree about the quality of the business.' },
      { kind: 'h2', text: 'The vendor loan as a bridge' },
      { kind: 'p', text: 'Where bank debt and buyer equity do not cover the price, the seller often finances part of it by leaving an amount to be paid over two or three years. That loan ranks behind the bank, so it is repaid only after the bank is, which makes it riskier and usually more expensive. For the seller it also signals confidence in the business being sold, and for the buyer it closes the funding gap.' },
      { kind: 'h2', text: 'What to prepare before approaching a bank' },
      { kind: 'p', text: 'Lenders ask for three years of the target’s accounts, a normalised EBITDA with the adjustments explained, a three to five year projection showing repayment, the diligence reports and a draft sale agreement. A conversation without that material costs weeks, which is expensive inside a timetable. Running two or three banks in parallel is good practice, because terms differ more than buyers expect.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'How to buy a company: the acquisition process', to: 'insights/how-to-buy-a-company-acquisition-process' },
        { label: 'Normalised EBITDA and adjustments', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
        { label: 'Financing growth: equity or debt?', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'Our services', to: 'services' },
      ] },
      { kind: 'p', text: 'This is a general account of market practice rather than legal or tax advice; security structures and financial assistance rules need to be checked with counsel in each transaction. If you are considering an acquisition, the first step is to work out what the financing allows, because that decides the range in which negotiating a price makes sense at all.' },
    ],
  },
  {
    slug: 'buying-out-of-bankruptcy-what-you-get',
    date: '2026-09-11',
    title: 'Buying Out of Bankruptcy: What the Buyer Actually Gets',
    description:
      'Why the price is lower in a bankruptcy sale, what is and is not included, how the auction runs, and the checks a buyer must complete before paying a deposit.',
    keywords: [
      'buying out of bankruptcy',
      'distressed asset sale',
      'insolvency auction',
      'bankruptcy estate',
      'distressed M&A',
      'asset purchase',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-osnivaci-doo.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Bankruptcy sales draw buyers with the promise of a low price. The price is lower, but for reasons that can be listed, and those reasons are the whole subject. A buyer who understands them gets a good deal. A buyer who looks only at the valuation and the opening price often acquires a problem worth more than the discount.' },
      { kind: 'h2', text: 'Two different things sold under the same name' },
      { kind: 'p', text: 'In most cases what is sold in bankruptcy is assets rather than a company. Buyers acquire property, equipment, stock, sometimes a business unit as a set of things that can work together. The legal entity stays in bankruptcy and is eventually struck off. The buyer does not become the owner of the debtor, so does not inherit its debts, but also does not receive what was attached to that entity: contracts, licences, trading history, tax position.' },
      { kind: 'p', text: 'Taking over the company itself is possible through a reorganisation plan, where debts are restructured and the business continues to exist. That is a different procedure with different deadlines and different risks, and it is normally started before the bankruptcy reaches the stage of realising assets. Confusing the two routes is the most common error in a first conversation.' },
      { kind: 'h2', text: 'What the buyer does not get' },
      { kind: 'p', text: 'No warranties. In an ordinary transaction the seller states that the books are accurate, that there are no hidden liabilities and that the equipment works, and if that proves wrong the buyer has a claim. In bankruptcy none of that exists. Assets are sold as they stand and the administrator does not answer for their condition. The entire verification risk sits with the buyer, and that is the main reason the price is lower.' },
      { kind: 'p', text: 'The practical consequence is that all the diligence happens before the auction, at the buyer’s own cost, with no certainty of being the winning bidder. Buyers who skip it because the asset is "cheap anyway" usually pay the difference later.' },
      { kind: 'h2', text: 'How the sale runs' },
      { kind: 'p', text: 'Sales are usually conducted by public auction or by inviting sealed bids, advertised with a set opening price. A deposit is paid to take part, and the deadline for the balance is short, measured in days or weeks rather than months. The contract terms are not negotiated; the text is fixed and identical for everyone. If the first sale fails, another follows, normally at a lower opening price.' },
      { kind: 'p', text: 'That timetable rules out buyers who would borrow, because a bank cannot process an application inside it and has no security until the buyer owns the asset. Bankruptcy buyers generally pay from their own funds, which narrows the field further and keeps prices down.' },
      { kind: 'h2', text: 'What to check before paying the deposit' },
      { kind: 'ul', items: [
        'Encumbrances over the assets and whether the sale clears them. This is the first question for counsel and everything else depends on the answer.',
        'Whether the assets are in the debtor’s possession or held by a third party, and what it takes to obtain possession.',
        'Tenants in the property, the terms of their leases, and whether those bind the buyer.',
        'Registration of title, access rights, and whether what is built matches the documentation.',
        'Operating permits, and whether they transfer to the buyer at all or have to be obtained afresh.',
        'Ground conditions at production sites, where remediation can cost more than the assets.',
        'Employees, where a working business unit is being bought, and what happens to their entitlements.',
      ] },
      { kind: 'h2', text: 'Why the price departs from the valuation' },
      { kind: 'p', text: 'A valuation in bankruptcy sets the opening price for the advertisement rather than a market value. Three things push the outcome down: the sale has to complete to a deadline, the buyer gets no protection, and the field of bidders is narrow because it requires cash and knowledge of these particular assets. For specialised equipment or sites with no alternative use the gap can be wide. For liquid assets such as city-centre offices or a vehicle fleet it is far narrower than buyers expect.' },
      { kind: 'h2', text: 'When this makes sense' },
      { kind: 'p', text: 'The best buyer in a bankruptcy is one from the same industry, who knows what the equipment does, can judge its condition by looking at it and has somewhere to use it from day one. For that buyer the discount is a real gain. Buying as a financial play, with no plan for the assets and no familiarity with them, is considerably riskier, because reselling into the same narrow field of buyers is usually slow.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'How to buy a company: the acquisition process', to: 'insights/how-to-buy-a-company-acquisition-process' },
        { label: 'Acquisition finance: what banks require', to: 'insights/acquisition-finance-what-banks-require' },
        { label: 'Restructuring or selling under pressure', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
        { label: 'Our services', to: 'services' },
      ] },
      { kind: 'p', text: 'This describes market practice and is not legal advice. Encumbrances, possession and the transfer of permits are settled with counsel on the specific file, before bidding. If you are considering a purchase out of bankruptcy, it is worth establishing before the advertisement whether those assets actually solve the problem you have, because once the deposit is paid there is no way back.' },
    ],
  },
  {
    slug: 'fund-or-strategic-buyer-what-differs',
    date: '2026-09-18',
    title: 'Fund or Strategic Buyer: What Actually Differs',
    description:
      'When two offers arrive the gap is rarely price. What each buyer asks of the owner afterwards, and how certain each is to close.',
    keywords: [
      'private equity',
      'strategic buyer',
      'selling to a fund',
      'majority stake sale',
      'equity rollover',
      'selling a business',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-osnivaci-doo.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'When two serious offers arrive in a sale process, one from a trade buyer and one from a private equity fund, owners compare the numbers out of habit. The number is the least interesting part. What actually differs is what is asked of the owner after signing, what happens to the company and the people in it, and how likely the transaction is to close at all.' },
      { kind: 'h2', text: 'Who these two buyers are' },
      { kind: 'p', text: 'A strategic buyer operates in the same or an adjacent industry. It buys to gain something for its existing business: a market, a product, capacity, a team, customers. It keeps the company permanently and usually merges it into its own operation.' },
      { kind: 'p', text: 'A private equity fund buys in order to sell. Its business is to raise the value of the company over three to seven years and exit, either to a trade buyer or to another fund. The fund does not run the company day to day; it sets targets, reporting and capital, while the operation stays with management.' },
      { kind: 'h2', text: 'Why the prices differ' },
      { kind: 'p', text: 'A strategic buyer can pay more, because its arithmetic includes what only comes into existence on combination: joint purchasing, one back office, selling both ranges to the same customers. Part of that benefit it is willing to share with the seller. A fund has nothing to combine, so it works purely from the return on its investment and will not pay in advance for value it still has to create.' },
      { kind: 'p', text: 'That does not mean the trade offer is always better. Funds have committed capital, decide faster and more often pay the whole amount in cash at completion, while strategic buyers more often propose deferred consideration, an earn-out or an exchange for their own shares.' },
      { kind: 'h2', text: 'What is asked of the owner afterwards' },
      { kind: 'p', text: 'This is the difference owners notice last and feel most. A strategic buyer typically wants a transition period of six months to a year, long enough to hand over relationships and knowledge, after which the owner leaves entirely.' },
      { kind: 'p', text: 'A fund usually wants the opposite. It expects the owner to stay and run the business for three to five years and to retain a minority stake, often ten to twenty per cent, sold only when the fund exits. For an owner who is tired, that is bad news. For an owner in their fifties who believes in the business, it frequently produces the better total outcome, because that retained stake is sold at a higher value than today.' },
      { kind: 'h2', text: 'What happens to the company' },
      { kind: 'p', text: 'A strategic buyer integrates. The brand fades into theirs over time, systems change, and duplicated positions are removed. For back-office staff that is a concrete risk, and owners who care about their people should raise it during negotiations rather than after.' },
      { kind: 'p', text: 'A fund keeps the company standalone, because it sells it whole. The name and the team generally stay. In return come the things owner-managed companies are unused to: monthly reporting to a deadline, a business plan that has to be defended, a board that meets, bank covenants, and an exit plan from day one.' },
      { kind: 'h2', text: 'Certainty of closing, and confidentiality' },
      { kind: 'p', text: 'A fund has money and a team that does nothing else, so it runs a fast and predictable process, but it often conditions its offer on bank financing. A strategic buyer need not borrow, but decides more slowly, needs approval from its board or parent, and where it comes from the same industry, diligence means a competitor sees your customers, margins and contracts. If the deal fails, that information stays with them. This is why the most sensitive material is opened last with a trade buyer, and only against a binding offer.' },
      { kind: 'h2', text: 'The question that settles it' },
      { kind: 'p', text: 'Not which buyer pays more, but what the owner wants to be doing for the next three years. Someone who wants out and wants it finished takes the strategic buyer. Someone willing to go through one more growth cycle, with less personal risk and capital behind them, usually earns more in total with a fund. A well-run process brings both types to the same table, precisely so that the choice is a real one rather than a consequence of who called first.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'How to sell a company', to: 'insights/how-to-sell-a-company' },
        { label: 'Earn-outs explained', to: 'insights/earn-outs-explained' },
        { label: 'The sale agreement: warranties and adjustments', to: 'insights/sale-agreement-warranties-escrow-price-adjustments' },
        { label: 'M&A market review', to: 'insights/ma-market-review-h1-2026' },
      ] },
      { kind: 'p', text: 'If an offer is already on the table, it is worth seeing what the other kind of buyer looks like for the same company before replying. That view commits you to nothing and changes the negotiating position more than any argument about price.' },
    ],
  },
  {
    slug: 'company-account-frozen-what-happens-next',
    date: '2026-09-21',
    title: 'A Frozen Company Account: What Happens and How Long You Have',
    description:
      'How a frozen account works in practice, how to establish who froze it and why, what happens to wages and suppliers, and how much time realistically remains.',
    keywords: [
      'frozen company account',
      'enforced collection',
      'company in distress',
      'creditor enforcement',
      'liquidity crisis',
      'distressed company',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-akcije.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'A frozen account is a consequence rather than a cause. Someone has started enforced collection, and from that moment the company no longer controls its own money. Owners usually turn straight to the question of how to lift the freeze, when it is more useful first to understand how the mechanism works, because that determines what can be done at all and how much time genuinely remains.' },
      { kind: 'h2', text: 'What a freeze means in practice' },
      { kind: 'p', text: 'Everything that arrives in the account goes to settle claims, in a prescribed order rather than one you choose. You cannot pay the supplier you depend on, cannot settle the obligation that matters most commercially, and cannot decide what goes first. Incoming money is consumed by whatever sits in the queue. The company still trades, invoices and collects, but that money passes through the account and disappears.' },
      { kind: 'p', text: 'The freeze is public. The National Bank of Serbia keeps a register of enforced collection and anyone can check whether a company is frozen, for how much and for how many days. Your customers, suppliers and banks therefore see it the moment you do. In practice the information travels faster than owners expect, and that is where the real damage starts.' },
      { kind: 'h2', text: 'What to establish first' },
      { kind: 'p', text: 'Before any action, you need to know who initiated the enforcement, on what basis, and the exact amount. The difference matters. A freeze over a single disputed invoice for twenty thousand euros is handled differently from one based on a tax assessment or a secured loan that has fallen due. It is equally important to check whether several claims sit in the queue, because clearing the first means nothing if three more stand behind it.' },
      { kind: 'p', text: 'Where the basis is disputed there are legal routes to challenge the enforcement, but they take time, and the freeze runs alongside them. The decision to litigate rather than settle is taken with counsel and against a clear calculation of how long the business can hold out.' },
      { kind: 'h2', text: 'Wages, taxes and people' },
      { kind: 'p', text: 'Wages and the related taxes and contributions have their own position in the prescribed order of settlement, so salaries can generally still be paid during a freeze, though not always in the way or at the pace the company is used to. The exact order and conditions are prescribed and are a question for counsel or the accountant on the specific case, because an error here creates a new liability instead of resolving an existing one.' },
      { kind: 'p', text: 'Regardless of the rules, people leave. Employees learn about a freeze immediately, because it shows up in their pay, and the best of them have somewhere to go. Losing key people is a loss that money does not later repair and it usually outlasts the debt itself.' },
      { kind: 'h2', text: 'How much time you really have' },
      { kind: 'p', text: 'There is a statutory period after which a continuous freeze leads to compulsory liquidation, and that period should be checked for the specific situation. For most companies it is theoretical, because the commercial clock runs much faster than the legal one.' },
      { kind: 'p', text: 'Within the first few weeks suppliers move to payment in advance or stop delivering. In the second month customers start looking for alternatives, because uncertainty of supply costs them more than changing supplier does. Somewhere in that window the first people leave. A company that could legally survive for years loses its trade in one or two quarters. The calculation is therefore made against how long your customers and suppliers stay with you, not against the statutory deadline.' },
      { kind: 'h2', text: 'What can be done while the freeze runs' },
      { kind: 'ul', items: [
        'Settlement with the creditor who started the enforcement, usually a payment plan against suspension of enforcement. This is the fastest route and worth trying before anything else.',
        'Selling assets not needed for the operation, to settle in one payment. It needs consent and careful structuring, but is often the only source of cash that exists.',
        'Set-off and assignment of receivables where mutual debt exists, reducing obligations without money passing through the frozen account.',
        'A partner coming in, or a recapitalisation, where someone believes in the business and is prepared to enter the situation as it stands.',
      ] },
      { kind: 'p', text: 'What generally does not work is new borrowing. Banks do not lend to companies under a freeze, and the offers that appear under the heading of finance to clear a freeze come on terms that postpone and enlarge the problem. Routing trade through a related company does not work either over any length of time, because it carries its own legal consequences and usually makes every later solution harder.' },
      { kind: 'h2', text: 'When the conversation should change' },
      { kind: 'p', text: 'If the freeze has run for more than two months, if new claims have joined the queue behind the first, or if the amount exceeds what the business can generate in a year, the question is no longer how to lift the freeze but what to do with the company while there is still something to sell. We have written separately about those options, from refinancing and a partial sale to reorganisation.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'Restructuring or selling under pressure', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
        { label: 'Working capital as a source of cash', to: 'insights/working-capital-as-a-source-of-cash' },
        { label: 'Buying out of bankruptcy', to: 'insights/buying-out-of-bankruptcy-what-you-get' },
        { label: 'Our services', to: 'services' },
      ] },
      { kind: 'p', text: 'This describes how matters run in practice and is not legal advice. The basis of enforcement, the order of settlement and the deadlines are checked with counsel on the specific file. Where a company is frozen, the most useful thing to do in the first week is establish every creditor in the queue and how much time you have, because everything else is decided on those two facts.' },
    ],
  },
  {
    slug: 'collecting-debt-from-a-distressed-company',
    date: '2026-09-28',
    title: 'Collecting From a Customer in Distress',
    description:
      'What can realistically be recovered from a debtor in distress, what the receivable is worth, and when to stop spending on collection.',
    keywords: [
      'debt collection from a company',
      'distressed debtor',
      'bad debt recovery',
      'writing off receivables',
      'creditor claim',
      'receivables',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-restrukturiranje.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'A customer has stopped paying and the amount is large enough to hurt. The first question asked is how to collect, but the more useful one is what the receivable is actually worth and how much money and time is worth spending on it. The answer depends on the state the debtor is in, and that can be established in half an hour, for free.' },
      { kind: 'h2', text: 'Establish the debtor’s position first' },
      { kind: 'p', text: 'The National Bank of Serbia register of enforced collection shows whether a company’s account is frozen, for how much and for how many days. The Business Registers Agency shows whether bankruptcy or liquidation has been opened and who represents the company. Both are public. Almost everything else follows from those two facts: a company frozen for three days is a different case from one frozen for eight months, and a company in bankruptcy is a third case under entirely different rules.' },
      { kind: 'p', text: 'Where the freeze has run a long time and the amount is growing, the probability of being paid falls every month, however undisputed your invoice is.' },
      { kind: 'h2', text: 'When the debtor’s account is frozen' },
      { kind: 'p', text: 'Starting enforcement puts your claim into the queue. Everything arriving in the debtor’s account is consumed in a prescribed order rather than one you choose. In practice your recovery depends on two things: how many creditors stand ahead of you, and whether the debtor still has any income at all. A company that is frozen but still trading and invoicing pays down gradually. A company that has stopped has nothing to pay anyone with.' },
      { kind: 'p', text: 'At this stage a settlement is often better than enforcement. A debtor who sees a way to keep trading will more readily agree to a payment plan or a set-off than watch everything disappear into the queue. A settlement backed by security, a promissory note or a pledge, produces a better outcome than a position in the line.' },
      { kind: 'h2', text: 'When the debtor is in bankruptcy' },
      { kind: 'p', text: 'Expectations change fundamentally here. Claims are filed to a deadline and ranked by category. Creditors holding security, a mortgage or a pledge, are paid from that asset. Unsecured suppliers generally stand well behind them and recover a small share, and recovery takes years regardless.' },
      { kind: 'p', text: 'The deadline for filing a claim is strict and missing it cannot be repaired. It is the one item here where nothing is weighed or postponed; it goes to counsel immediately. Everything else can wait a week. This cannot.' },
      { kind: 'h2', text: 'What the receivable is worth' },
      { kind: 'p', text: 'A receivable from a frozen or bankrupt company sits in the books at its full amount and is worth a fraction of it. There is a market for such claims, through assignment at a discount, and the price on it is the most honest valuation you will get. If someone offers fifteen thousand euros for a hundred thousand euro claim, that tells you what recovery really looks like, even if you decline.' },
      { kind: 'p', text: 'The decision is commercial rather than emotional. Litigating carries legal fees, court costs and years, with an uncertain result. Assignment gives a smaller amount now and frees up the time of the people who would otherwise chase it.' },
      { kind: 'h2', text: 'When to stop spending on collection' },
      { kind: 'p', text: 'A rule that is easy to apply: when the expected cost of collection exceeds the realistically expected recovery, the file is closed. Add to the cost the time of your own people, which is rarely counted and is not free. Receivables are then written off, subject to the accounting and tax conditions, and it is worth checking what is required for the write-off to be recognised for tax, because that is often learned too late. Watch the limitation period as well, since a time-barred claim loses all value, including its resale value.' },
      { kind: 'h2', text: 'How this is prevented' },
      { kind: 'ul', items: [
        'Checking the enforced collection register before granting a customer credit terms, and periodically for existing customers.',
        'An exposure limit per customer, expressed as an amount, not exceeded without a decision.',
        'A rule for when deliveries stop, written down and applied without exceptions.',
        'Security from larger customers, a note or a deposit, agreed while the relationship is good.',
      ] },
      { kind: 'p', text: 'The most expensive mistake is continuing to supply a customer who is late, in the hope of being paid once things improve for them. That is how a small receivable becomes a large one.' },
      { kind: 'h2', text: 'When this becomes your problem' },
      { kind: 'p', text: 'If one customer accounts for more than a fifth of your receivables and their account is frozen, this stops being a collection question and becomes a question about your own liquidity. At that point the calculation is how long your company can run without that money and what changes in the plan, and the conversation moves from collection to managing your own cash flow.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'A frozen company account: what happens next', to: 'insights/company-account-frozen-what-happens-next' },
        { label: 'Working capital as a source of cash', to: 'insights/working-capital-as-a-source-of-cash' },
        { label: 'Buying out of bankruptcy', to: 'insights/buying-out-of-bankruptcy-what-you-get' },
        { label: 'Restructuring or selling under pressure', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
      ] },
      { kind: 'p', text: 'This describes practice and is not legal advice. Filing deadlines, ranking of claims and write-off conditions are checked with counsel and your accountant on the specific case. Where exposure to a single customer is large enough to change your plan, it is worth calculating early what happens if none of that money arrives.' },
    ],
  },
  {
    slug: 'closing-a-company-or-selling-it',
    date: '2026-10-08',
    title: 'Closing a Company or Selling It: Which Pays More',
    description:
      'Liquidation realises assets at the lowest prices; a sale realises everything else the business has. How to compare the two outcomes before the decision is made.',
    keywords: [
      'closing a company',
      'voluntary liquidation',
      'winding up a business',
      'selling instead of closing',
      'liquidation value',
      'selling a business',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-pgp-legal.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'The decision to close a company is rarely taken for financial reasons. The owner is tired, there is nobody to take over, the business has shrunk or the industry has moved. Liquidation looks like a tidy ending, and owners often start it without once checking whether anyone would buy the company. That check takes two or three weeks and costs nothing, while the difference in outcome is frequently several times over.' },
      { kind: 'h2', text: 'What liquidation produces' },
      { kind: 'p', text: 'In a liquidation assets are sold off individually, receivables collected or written off, liabilities settled, and whatever remains belongs to the owner. Equipment fetches second-hand prices rather than book value. Stock goes at a discount because it is sold against a deadline. The procedure has its own costs and runs for months.' },
      { kind: 'p', text: 'What matters most is what liquidation pays nothing at all for. The customer base, the contracts, the name, trained people, standing with suppliers, permits. Everything that makes the company earn disappears without a cent, because what is sold is things rather than a business.' },
      { kind: 'h2', text: 'What a sale produces' },
      { kind: 'p', text: 'A buyer pays not for the assets but for the earnings those assets produce together with everything else. That is why even a small company with modest assets, if it has steady customers and sound profits, is worth a multiple of the sum of its things.' },
      { kind: 'p', text: 'Take a company with EUR 200,000 of annual earnings before interest, tax and depreciation. Equipment is EUR 150,000 in the books, stock EUR 100,000, receivables EUR 200,000 and trade payables EUR 180,000. In liquidation the equipment realistically sells for about EUR 60,000, the stock for EUR 50,000, perhaps EUR 170,000 of receivables is collected, EUR 180,000 of payables is settled and about EUR 15,000 goes on the procedure. The owner is left with close to EUR 85,000.' },
      { kind: 'p', text: 'The same company sold at a multiple of four on the same earnings gives an enterprise value of EUR 800,000. Even after adjusting for net debt and working capital, the owner leaves with an amount measured in hundreds of thousands rather than tens. The difference is not negotiating skill but what is being sold in the first place.' },
      { kind: 'h2', text: 'When a sale genuinely is not possible' },
      { kind: 'p', text: 'There are cases where liquidation is the right answer and there is no point losing time. A company where all the work hangs on the owner personally, and leaves with them, has nothing to transfer. The same applies where a permit or licence is tied to a person, where the market has gone, or where the business has lost money for years with no visible way to change that. In those situations the only question is how to close with the least cost in the shortest time.' },
      { kind: 'h2', text: 'If the account is frozen' },
      { kind: 'p', text: 'Here the routes separate. Voluntary liquidation assumes the company can settle all its obligations. A company that cannot does not close through liquidation but through a different procedure, and attempting a shortcut creates liability for those who decided it. That question goes to counsel before any filing. It is also worth knowing that a frozen company which still has customers and equipment sometimes achieves a better outcome by selling the business as a unit than through any form of closure.' },
      { kind: 'h2', text: 'What can be sold when the whole company cannot' },
      { kind: 'p', text: 'Between selling the company and liquidating it lies ground owners often miss. A customer base with contracts has value to a competitor in the same field. Equipment that works as a unit is worth more than the individual machines. A lease on a good location transfers. A team that works well together is sometimes the reason someone buys, even when they buy nothing else. Each of those sales produces more than a liquidation sell-off.' },
      { kind: 'h2', text: 'The order that saves money' },
      { kind: 'p', text: 'Establish first whether the company has a buyer and at what price, then decide. The reverse order does not exist, because liquidation cannot be undone and the business dies while you think about it: people leave, customers find alternatives, and what had value disappears within a few months. If it turns out there is no buyer, nothing is lost but a few weeks, and the decision to close is made with a clear conscience.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'How to value a business', to: 'insights/how-to-value-a-business' },
        { label: 'How to sell a company', to: 'insights/how-to-sell-a-company' },
        { label: 'Selling a family business', to: 'insights/selling-a-family-business' },
        { label: 'Restructuring or selling under pressure', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
      ] },
      { kind: 'p', text: 'This compares commercial outcomes and is not legal or tax advice; the liquidation procedure, its conditions and tax consequences are checked with counsel and your accountant. If you are thinking about closing, the cheapest thing you can do first is find out what the company is worth to somebody else.' },
      { kind: 'p', text: 'What a sale looks like when it is the better option, from preparation to APR registration, is set out on [selling a company in Serbia](prodaja-firme).' },
    ],
  },
  {
    slug: 'letter-of-intent-what-binds-you',
    date: '2026-10-21',
    title: 'The Letter of Intent: What Binds You and What Does Not',
    description:
      'Which provisions of a letter of intent actually bind, why exclusivity is the expensive concession, and what must be in the text before signing.',
    keywords: [
      'letter of intent',
      'LOI',
      'exclusivity period',
      'non-binding offer',
      'heads of terms',
      'selling a business',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-pgp-legal.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'A letter of intent arrives after the first conversations and looks like a formality. It says it is non-binding, so it is read quickly and signed quickly, in the wish to move things along. In practice it is the document that sets the rules for the entire process that follows, and parts of it bind completely.' },
      { kind: 'h2', text: 'What it usually contains' },
      { kind: 'p', text: 'The subject of the transaction and exactly what is being bought. A price or a range, with the assumptions behind it. The proposed payment structure. Conditions to be satisfied. The scope and deadline of diligence. A timetable to signing. Exclusivity. Confidentiality. Allocation of costs. Letters vary in length, but almost every one covers those nine items.' },
      { kind: 'h2', text: 'What binds and what does not' },
      { kind: 'p', text: 'The price and the intention to transact do not bind. The buyer is not obliged to buy, the seller is not obliged to sell, and the price normally changes after diligence. That is why the letter carries its non-binding label.' },
      { kind: 'p', text: 'What does bind, usually set out expressly in a clause near the end, are the provisions on confidentiality, exclusivity, costs, governing law and dispute resolution, and sometimes a fee if one side withdraws for a reason within its own control. Which provisions bind depends on the drafting and on the applicable law, so the letter goes to counsel before signature however harmless it looks.' },
      { kind: 'h2', text: 'Exclusivity is what the seller actually gives' },
      { kind: 'p', text: 'By signing exclusivity the seller undertakes not to talk to anyone else for the agreed period. That removes the one thing that reliably holds a price up, which is the existence of another interested party. The buyer knows this. Once exclusivity is granted their negotiating position is materially better than it was before.' },
      { kind: 'p', text: 'Exclusivity is therefore granted short, thirty to sixty days, and extended only where the buyer has genuinely progressed within it. An extension without completed steps is a sign the buyer is stalling. It also helps to state in the letter what the buyer has to achieve during that period for an extension to be considered at all.' },
      { kind: 'h2', text: 'A price that is not a price' },
      { kind: 'p', text: 'The figure in the letter is indicative and conditional on diligence. The gap between it and the final price is where owners are most often disappointed, and it rarely arises from bad faith on the buyer’s side. It arises because the letter states only a number and not how that number becomes an amount in a bank account.' },
      { kind: 'p', text: 'The letter should therefore fix the price mechanism and not just the price: whether a locked box or completion accounts apply and the reference date, what is treated as debt, and the basis on which the working capital target is calculated. Those three items are agreed easily while the buyer does not yet have exclusivity, and with difficulty afterwards.' },
      { kind: 'h2', text: 'What to insist goes into the text' },
      { kind: 'ul', items: [
        'The price mechanism and the reference date, named expressly.',
        'The definition of net debt, including items the buyer intends to treat that way.',
        'The basis for calculating the working capital target.',
        'The scope of diligence and the date it ends, so it cannot expand indefinitely.',
        'The length of exclusivity and the conditions for extending it.',
        'Who bears which costs if the transaction does not happen.',
        'What happens to confidential material if the process stops.',
      ] },
      { kind: 'h2', text: 'The mistakes that cost money' },
      { kind: 'p', text: 'The most expensive is exclusivity with no end date, or one that renews automatically. The second is a price agreed without a mechanism, because every later argument is fought over that. The third is allowing the scope of diligence to grow week by week, which drags the process out while the seller’s position weakens. The fourth is cutting off every other interested party rather than leaving the door open in case this buyer walks away.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'The sale agreement: warranties, escrow and price adjustments', to: 'insights/sale-agreement-warranties-escrow-price-adjustments' },
        { label: 'How to sell a company', to: 'insights/how-to-sell-a-company' },
        { label: 'Due diligence: what buyers look for', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'How long does it take to sell a company', to: 'insights/how-long-to-sell-a-company' },
      ] },
      { kind: 'p', text: 'This describes practice and is not legal advice; which provisions bind is assessed by counsel on the specific text. If a letter of intent has arrived, it is worth reading it as a document about the process rather than a document about price, because the price is negotiated afterwards under the conditions that letter has just set.' },
    ],
  },
  {
    slug: 'confidentiality-agreement-in-a-sale-process',
    date: '2026-11-04',
    title: 'The Confidentiality Agreement in a Sale Process',
    description:
      'Which NDA provisions actually protect a seller, why the non-solicit often matters more than confidentiality itself, and how disclosure is staged.',
    keywords: [
      'confidentiality agreement',
      'NDA',
      'non-disclosure agreement',
      'non-solicit',
      'trade secrets',
      'selling a business',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-za-privredno-pravo.jpg', alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital', caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'The confidentiality agreement is the first document signed in a sale and usually the least read. It gets signed so the conversation can start, most often on a form the buyer brought. That piece of paper is the only thing standing between you and a competitor who has just seen your margins by customer.' },
      { kind: 'h2', text: 'What an NDA actually does' },
      { kind: 'p', text: 'It does not prevent disclosure. It gives you a claim after disclosure has already happened, and proving the loss from leaked information is difficult and slow. The practical value lies in two other things: it deters, because a signed document changes how serious counterparties behave, and it defines precisely what counts as confidential, which removes the later argument about that.' },
      { kind: 'p', text: 'Real protection therefore comes not from the text but from what you release and when. The text is the precondition; the sequence of disclosure is the protection.' },
      { kind: 'h2', text: 'The provisions that decide the outcome' },
      { kind: 'ul', items: [
        'The definition of confidential information. It should cover what is said as well as what is marked, because the most sensitive things are said in a meeting.',
        'Permitted purpose. The information is used solely to evaluate this transaction. Without that, a buyer can argue it is using the material legitimately, in its own business.',
        'Who may see the material. The buyer’s advisers, lawyers and financiers, with an obligation that they are bound by the same terms.',
        'A non-solicit covering employees, usually twelve to twenty-four months.',
        'A restriction on approaching your customers and suppliers on the back of what was learned in the process.',
        'The duration of the obligation, commonly three to five years, with longer protection for anything amounting to a trade secret.',
        'An obligation to return or destroy material if the deal does not happen, including copies held by advisers.',
        'Who the counterparty is. Where a subsidiary with no assets signs, the obligation is effectively worthless; ask for the parent to sign or guarantee.',
      ] },
      { kind: 'h2', text: 'The non-solicit often matters more than confidentiality' },
      { kind: 'p', text: 'Where the process involves a competitor, the greatest value they can take away is not the figures but the names. Who runs sales, who holds the relationship with the three largest customers, what those people earn. That cannot be unlearned and remains useful to them even if the deal collapses. The non-solicit therefore protects more in practice than confidentiality of data does, and it is the clause most often missing from a buyer’s form.' },
      { kind: 'h2', text: 'Liquidated damages' },
      { kind: 'p', text: 'Because loss is hard to prove, agreements usually set a fixed sum payable on breach. That avoids the argument about quantum and makes the obligation enforceable in practice rather than only on paper. Whether such a clause is valid, and at what level, depends on the circumstances and the governing law, so counsel assesses it on the specific text.' },
      { kind: 'h2', text: 'Staged disclosure' },
      { kind: 'p', text: 'A signed agreement is the first step rather than the protection itself. The protection is the sequence. First a short anonymous description without the company name. After confidentiality is signed, the identity is revealed and the information memorandum follows. The data room opens in phases, and the most sensitive material, customer names, prices by customer and margins by product, comes last and only against a binding offer.' },
      { kind: 'p', text: 'With a buyer from the same industry that sequence tightens further. Some information is given only in aggregate, without names, or opened only to a named group on the buyer’s side who do not work in the operating business. It slows the process down and is worth every day lost.' },
      { kind: 'h2', text: 'When confidentiality is not enough' },
      { kind: 'p', text: 'If the only serious buyer is a direct competitor, no agreement undoes the fact that they will see how the business works. The decision then is not about the wording but about whether to enter that conversation at all, and what you lose if it ends without a deal. A competitive process with several interested parties helps twice over here, because it raises the price and reduces dependence on any one counterparty.' },
      { kind: 'h2', text: 'Where to go next' },
      { kind: 'links', items: [
        { label: 'The letter of intent: what binds you', to: 'insights/letter-of-intent-what-binds-you' },
        { label: 'How to sell a company', to: 'insights/how-to-sell-a-company' },
        { label: 'Due diligence: what buyers look for', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'Fund or strategic buyer', to: 'insights/fund-or-strategic-buyer-what-differs' },
      ] },
      { kind: 'p', text: 'This describes practice and is not legal advice; the validity and effect of individual clauses are assessed by counsel. If a buyer’s form has arrived, the most useful check is whether it contains a non-solicit and a permitted purpose clause at all, because those are the two most often left out.' },
    ],
  },
];

const sr: Article[] = [
  {
    slug: 'how-to-sell-a-company',
    date: '2026-01-15',
    title: 'Kako prodati firmu: procedura i tok procesa',
    description:
      'Vodič korak po korak kroz prodaju kompanije — od pripreme i procene vrednosti do vođenja konkurentnog procesa i zatvaranja transakcije.',
    keywords: [
      'kako prodati firmu',
      'prodaja firme',
      'prodaja firme doo',
      'prodaja firme procedura',
      'prodaja firme u Srbiji',
      'spajanja i preuzimanja',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-pro-forum-2025.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Prodaja kompanije je jedan od najznačajnijih finansijskih događaja u životu vlasnika. Dobro vođen, strukturiran proces prodaje maksimizuje vrednost, štiti poverljivost i dovodi transakciju do cilja pod najboljim mogućim uslovima. Loše vođen, može uništiti vrednost i potrošiti godine. Ovaj vodič opisuje osnovne faze profesionalno vođenog procesa prodaje.' },
      { kind: 'h2', text: '1. Priprema i pozicioniranje' },
      { kind: 'p', text: 'Pre kontaktiranja bilo kog kupca, kompaniju treba pripremiti za prodaju. To znači srediti finansije, rešiti pravna i poreska pitanja, dokumentovati ponavljajuće prihode i marže i izgraditi priču o vrednosti koja objašnjava zašto je posao vredan i odakle dolazi rast. Priprema obično počinje šest do dvanaest meseci pre izlaska na tržište.' },
      { kind: 'h2', text: '2. Procena vrednosti' },
      { kind: 'p', text: 'Verodostojna procena vrednosti je temelj procesa. Savetnici obično kombinuju multiplikatore uporedivih kompanija, prethodne transakcije i analizu diskontovanih novčanih tokova kako bi utvrdili branjiv raspon vrednosti — i, jednako važno, prepoznali poluge koje ga pomeraju.' },
      { kind: 'h2', text: '3. Mapiranje kruga kupaca' },
      { kind: 'p', text: 'Pravi kupac retko je onaj koji se prvi javi. Dobar savetnik mapira ceo krug strateških kupaca, private equity fondova i porodičnih kancelarija — domaćih i inostranih — i vodi disciplinovan, konkurentan proces koji stvara tenziju između ozbiljnih ponuđača.' },
      { kind: 'h2', text: '4. Marketing materijali i kontaktiranje' },
      { kind: 'ul', items: [
        'Teaser — kratak, anoniman rezime za prvi kontakt',
        'Informacioni memorandum — detaljan prodajni dokument',
        'Ugovor o poverljivosti (NDA) potpisan pre deljenja poverljivih informacija',
      ] },
      { kind: 'h2', text: '5. Ponude, dubinska analiza i zatvaranje' },
      { kind: 'p', text: 'Indikativne ponude sužavaju krug; odabrani kupci sprovode dubinsku analizu (due diligence) i podnose obavezujuće ponude. Poslednja faza je pregovaranje ugovora o kupoprodaji — cena, struktura, garancije, earn-out i uslovi — i prelazak na potpisivanje i realizaciju. Iskusan savet u ovoj fazi štiti prodavca od gubitka vrednosti u sitnim slovima.' },
      { kind: 'h2', text: 'Vrednost nezavisnog savetnika' },
      { kind: 'p', text: 'Nezavisni M&A savetnik vodi proces kako bi vlasnici mogli da nastave da vode posao, održava konkurentnu tenziju i donosi iskustvo da predvidi gde transakcije zapinju. Ako razmišljate o prodaji, najraniji razgovori su najvredniji — ne koštaju ništa, a oblikuju sve što sledi.' },
      { kind: 'p', text: 'Pregled prodaje sa grafikonom toka, tipovima kupaca, primerom procene i poreskim pravilima je na stranici [prodaja firme u Srbiji](prodaja-firme), a pravni koraci u tekstu [prodaja doo firme: procedura prenosa udela](insights/selling-a-doo-share-transfer-procedure).' },
    ],
  },
  {
    slug: 'what-does-an-ma-advisor-do',
    date: '2026-01-27',
    title: 'Šta radi M&A savetnik i kada ga angažovati',
    description:
      'M&A savetnici vode kompanije kroz spajanja, akvizicije i prikupljanje kapitala. Evo šta rade i kada se njihov angažman isplati.',
    keywords: [
      'M&A savetnik',
      'savetnik za prodaju firme',
      'spajanja i preuzimanja',
      'prodaja firme',
      'posrednik u prodaji firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-restrukturiranje.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'M&A savetnik (ili investiciona banka) vodi kompanije, akcionare i investitore kroz spajanja, akvizicije, prikupljanje kapitala i druge strateške transakcije. Njegova uloga je delom strateg, delom vođa projekta, a delom pregovarač — i dobar savetnik višestruko opravda svoju naknadu.' },
      { kind: 'h2', text: 'Osnovne odgovornosti' },
      { kind: 'ul', items: [
        'Savetovanje o strategiji: da li, kada i kako sprovesti transakciju',
        'Procena vrednosti i finansijska analiza',
        'Priprema marketing materijala i priče o vrednosti',
        'Identifikacija i kontaktiranje druge strane',
        'Vođenje konkurentnog, poverljivog procesa',
        'Pregovaranje cene, strukture i uslova',
        'Koordinacija dubinske analize, advokata i zatvaranja',
      ] },
      { kind: 'h2', text: 'Kada angažovati savetnika' },
      { kind: 'p', text: 'Najbolji trenutak za angažovanje savetnika je ranije nego što većina vlasnika misli — idealno mnogo pre nego što transakcija postane neizbežna. Rano uključivanje ostavlja vremena da se posao pripremi, optimizuje tajming i tržištu pristupi sa pozicije snage, a ne nužde.' },
      { kind: 'h2', text: 'Savetnik naspram posrednika' },
      { kind: 'p', text: 'Za veće i složenije transakcije, M&A savetnik se razlikuje od poslovnog posrednika po dubini analize, širini mreže kupaca i sposobnosti da vodi konkurentan proces preko granica. Pravi izbor zavisi od veličine i složenosti transakcije.' },
      { kind: 'p', text: 'Kako se bira [savetnik za prodaju firme](insights/how-to-choose-an-ma-advisor) i šta ga pitati pre mandata, opisuje poseban tekst, a ceo tok prodaje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
  },
  {
    slug: 'how-to-value-a-business',
    date: '2026-02-10',
    updated: '2026-11-25',
    title: 'Procena vrednosti firme: metode, primer i cena procene',
    description:
      'Procena vrednosti firme: EBITDA multiplikator, DCF i imovinska metoda, primer sa brojevima, šta pomera cenu i koliko košta procena. Koliko vredi moja firma.',
    keywords: [
      'procena vrednosti firme',
      'koliko vredi moja firma',
      'procena vrednosti firme cena',
      'procena vrednosti preduzeća',
      'metode procene vrednosti',
      'EBITDA multiplikator',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-hefestos-capital.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Vrednost firme u prodaji je cena koju kupac plaća za udeo, i ona retko odgovara kapitalu iz bilansa. Kupac plaća za novčani tok koji firma donosi, korigovan za rizik koji preuzima. Procena zato počinje od rezultata, a bilans služi da se iz vrednosti preduzeća izvede cena udela.' },
      { kind: 'h2', text: 'Tri metode i kada se koja koristi' },
      {
        kind: 'table',
        caption: 'Metode procene vrednosti firme',
        head: ['Metoda', 'Kako radi', 'Kada se koristi', 'Slabost'],
        rows: [
          ['Tržišni multiplikator', 'Normalizovana EBITDA puta multiplikator iz uporedivih transakcija ili kotiranih firmi', 'Profitabilne firme srednje veličine; glavna metoda u pregovorima', 'Malo javnih podataka o transakcijama u Srbiji, pa se koriste regionalni i evropski uporedivi podaci uz korekcije'],
          ['Diskontovani novčani tok (DCF)', 'Sadašnja vrednost očekivanih novčanih tokova, diskontovana stopom koja odražava rizik', 'Firme u rastu, projekti, provera rezultata multiplikatora', 'Rezultat je osetljiv na pretpostavke o rastu i diskontnoj stopi'],
          ['Imovinska metoda', 'Fer vrednost imovine umanjena za obaveze', 'Holding firme, firme sa mnogo nekretnina, likvidacija', 'Ne meri sposobnost firme da zarađuje'],
        ],
      },
      { kind: 'p', text: 'U praksi se metode kombinuju. Multiplikator daje raspon u kome se kupci kreću, DCF pokazuje da li je taj raspon opravdan za konkretnu firmu, a imovinska metoda postavlja donju granicu kada firma ima značajnu imovinu.' },
      { kind: 'h2', text: 'Primer: od EBITDA do cene udela' },
      { kind: 'p', text: 'Uzmimo firmu sa prijavljenom EBITDA od 800 hiljada evra. Pre bilo kog multiplikatora rezultat se normalizuje: izdvajaju se lični troškovi vlasnika, transakcije sa povezanim licima svode se na tržišne uslove i izbacuju jednokratne stavke.' },
      {
        kind: 'bridge',
        title: 'Primer: od prijavljene do normalizovane EBITDA, u hiljadama evra',
        unit: 'hilj. €',
        items: [
          { label: 'Prijavljena EBITDA', value: 800, total: true },
          { label: 'Lični troškovi vlasnika koji prolaze kroz firmu', value: 90 },
          { label: 'Zakup prostora od vlasnika, sveden na tržišnu cenu', value: -40 },
          { label: 'Jednokratni trošak sudskog spora', value: 60 },
          { label: 'Zarada direktora koji zamenjuje vlasnika', value: -50 },
          { label: 'Normalizovana EBITDA', value: 860, total: true },
        ],
        note: 'Izmišljeni brojevi radi ilustracije.',
      },
      {
        kind: 'table',
        caption: 'Primer: od normalizovane EBITDA do cene udela',
        head: ['Stavka', 'Iznos, hilj. €'],
        rows: [
          ['Normalizovana EBITDA', '860'],
          ['Multiplikator, pretpostavka za primer', '× 5,5'],
          ['Vrednost preduzeća', '4.730'],
          ['Neto dug: krediti umanjeni za gotovinu', '− 1.200'],
          ['Vrednost kapitala, odnosno cena 100% udela', '3.530'],
        ],
        note: 'Broj iz primera nije tržišni podatak.',
      },
      { kind: 'p', text: 'Iz primera slede dve stvari. Svaka korekcija EBITDA pomera cenu za iznos pomnožen multiplikatorom, pa korekcije od ukupno 60 hiljada evra vrede 330 hiljada. A cenu udela određuje neto dug na dan zatvaranja: firma koja pred prodaju povuče kredit za investiciju ili isplati dividendu dobija nižu cenu za kapital, iako joj se vrednost preduzeća nije promenila. Uz to se ugovara normalan nivo [obrtnog kapitala](insights/working-capital-as-a-source-of-cash), i odstupanje od njega na dan zatvaranja menja cenu.' },
      { kind: 'h2', text: 'Šta pomera multiplikator' },
      { kind: 'p', text: 'Firme iz istog sektora u istoj godini dobijaju različite multiplikatore, u zavisnosti od nekoliko stvari koje kupac procenjuje.' },
      { kind: 'ul', items: [
        'Zavisnost od vlasnika. Firma u kojoj vlasnik lično drži najveće kupce dobija niži multiplikator, jer kupac ne zna da li ti kupci ostaju.',
        'Koncentracija kupaca. Kada jedan kupac nosi trećinu prihoda ili više, rizik se odražava u ceni ili u strukturi, najčešće kroz earn-out.',
        'Ponovljivost prihoda. Višegodišnji ugovori i stabilan rast vrede više od istog rezultata ostvarenog jednokratnim poslovima.',
        'Kvalitet izveštaja. Revidirani izveštaji i uredna dokumentacija smanjuju rizik koji kupac ugrađuje u cenu.',
        'Broj kupaca u procesu. Konkurencija dva ili tri ozbiljna ponuđača podiže cenu više od bilo koje pojedinačne korekcije.',
      ] },
      { kind: 'h2', text: 'Koliko košta procena vrednosti' },
      { kind: 'p', text: 'Cena procene zavisi od namene. Procena koju savetnik radi u okviru mandata za prodaju uključena je u njegovu naknadu i služi da se postavi realan raspon pre izlaska na tržište. Procena za poreske, sudske ili računovodstvene potrebe posebna je usluga sa formalnim izveštajem i naplaćuje se po angažmanu, prema veličini firme i složenosti.' },
      { kind: 'p', text: 'Vlasniku koji tek razmišlja o prodaji najviše koristi okvirna procena raspona, sa jasno navedenim korekcijama i pretpostavkama, jer pokazuje šta treba urediti pre prodaje da bi raspon bio viši. Korekcije koje kupci prihvataju opisuje tekst [normalizovana EBITDA](insights/normalised-ebitda-adjustments-buyers-accept), a ceo tok prodaje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'Koliko vredi moja firma?',
        answer: 'Za profitabilnu firmu srednje veličine polazna tačka je normalizovana EBITDA pomnožena multiplikatorom za delatnost i veličinu, umanjena za neto dug. Multiplikator zavisi od rasta, zavisnosti od vlasnika, koncentracije kupaca i broja kupaca u procesu, pa se realan raspon dobija tek posle normalizacije rezultata.',
      },
      {
        question: 'Koja metoda procene vrednosti firme je najbolja?',
        answer: 'Metode se kombinuju. Tržišni multiplikator je glavna metoda u pregovorima, DCF proverava da li je rezultat opravdan, a imovinska metoda postavlja donju granicu kod firmi sa značajnom imovinom.',
      },
      {
        question: 'Da li je vrednost firme isto što i kapital iz bilansa?',
        answer: 'Retko. Knjigovodstveni kapital pokazuje istorijski uloženo i zadržano, a cena u prodaji zavisi od novčanog toka koji firma donosi i od rizika koji kupac preuzima.',
      },
    ],
  },
  {
    slug: 'prepare-company-for-sale',
    date: '2026-02-25',
    title: 'Kako pripremiti firmu za prodaju',
    description:
      'Priprema koja prethodi izlasku na tržište često određuje konačnu cenu. Šta treba urediti na vreme i kada početi.',
    keywords: [
      'priprema firme za prodaju',
      'kako prodati firmu',
      'prodaja firme doo',
      'prodaja firme procedura',
      'prodaja firme u Srbiji',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-za-privredno-pravo.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Većina vlasnika razmišlja o samom procesu prodaje — o kupcima, pregovorima i ceni. Međutim, posao koji najpouzdanije podiže vrednost odvija se ranije, šest do dvanaest meseci pre izlaska na tržište. Vrednost se stvara u pripremi, a u procesu se samo realizuje.' },
      { kind: 'h2', text: 'Uredite finansije' },
      { kind: 'p', text: 'Kupci plaćaju jasnoću. Uredni i dosledni upravljački izveštaji, verodostojan plan poslovanja i jasan pregled ponavljajućih naspram jednokratnih prihoda smanjuju percepciju rizika — a niži rizik znači višu cenu. Otklanjanje računovodstvenih nedoslednosti pre početka dubinske analize sprečava neprijatna iznenađenja.' },
      { kind: 'h2', text: 'Smanjite zavisnost od vlasnika' },
      { kind: 'p', text: 'Kompanija koja ne može da funkcioniše bez osnivača vredi manje od one koja može. Prenošenje ključnih odnosa, dokumentovanje procesa i izgradnja sposobnog menadžmenta čine kompaniju lakšom za prenos — a time i vrednijom.' },
      { kind: 'h2', text: 'Rešite očigledne rizike' },
      { kind: 'ul', items: [
        'Koncentracija kupaca — jedan klijent koji čini prevelik udeo u prihodu',
        'Nerešena pravna, poreska ili regulatorna pitanja',
        'Ugovori pred istekom ili zavisnost od ključnih dobavljača',
        'Nedostaci u dokumentaciji o vlasništvu ili intelektualnoj svojini',
      ] },
      { kind: 'h2', text: 'Izgradite priču o vrednosti' },
      { kind: 'p', text: 'Na kraju, kompaniji je potrebna jasna priča: zašto je vredna, odakle dolazi rast i zašto je pravi izbor za pravog kupca. Dobro pripremljena priča o vrednosti omogućava da konkurentan proces odradi svoje. Započinjanje ovih priprema na vreme — i godinama pre prodaje — najbolja je investicija u konačan ishod.' },
      { kind: 'p', text: 'Gde priprema staje u ceo tok prodaje i koliko traje, prikazuje grafikon na stranici [prodaja firme u Srbiji](prodaja-firme).' },
    ],
  },
  {
    slug: 'due-diligence-what-buyers-look-for',
    date: '2026-03-11',
    updated: '2026-11-25',
    title: 'Dubinska analiza (due diligence) pri prodaji firme',
    description:
      'Šta kupac proverava u dubinskoj analizi pri prodaji firme: finansije, porez, ugovori, zaposleni, imovina. Tipični nalazi i kako se pripremiti. Sa tabelom.',
    keywords: [
      'due diligence prodaja firme',
      'dubinska analiza',
      'due diligence',
      'dubinsko snimanje',
      'vendor due diligence',
      'data room',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-pro-forum-2025.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Dubinska analiza je provera firme koju kupac sprovodi posle prihvaćene ponude, a pre potpisa ugovora. Traje najčešće šest do deset nedelja i za prodavca je najzahtevniji deo procesa, jer kupac u tom periodu ima ekskluzivitet i svaki nalaz može da pretvori u nižu cenu, garanciju ili uslov.' },
      { kind: 'p', text: 'Kupac angažuje finansijski, pravni i poreski tim, a kod industrijskih firmi i tehnički ili ekološki. Svi rade na osnovu dokumentacije koju prodavac postavi u virtuelnu sobu podataka (data room) i odgovora na pisana pitanja.' },
      { kind: 'h2', text: 'Šta se proverava' },
      {
        kind: 'table',
        caption: 'Oblasti dubinske analize i tipični nalazi kod privatnih firmi',
        head: ['Oblast', 'Šta kupac proverava', 'Tipičan nalaz'],
        rows: [
          ['Finansije', 'Kvalitet zarade, normalizovana EBITDA, obrtni kapital, neto dug', 'Troškovi vlasnika u rezultatu, oscilacije obrtnog kapitala koje niko nije objasnio'],
          ['Porez', 'Poreske prijave, transferne cene, PDV, zarade i doprinosi', 'Transakcije sa povezanim licima bez dokumentacije o transfernim cenama'],
          ['Ugovori', 'Ključni kupci i dobavljači, klauzule o promeni kontrole, ekskluziviteti', 'Usmeni dogovori sa velikim kupcima, ugovori koji ističu ubrzo posle zatvaranja'],
          ['Zaposleni', 'Ugovori o radu, angažovanja van radnog odnosa, ključni ljudi', 'Saradnici na stalnim poslovima angažovani van radnog odnosa'],
          ['Imovina', 'Vlasništvo nad nekretninama i opremom, dozvole, zaloge', 'Objekti bez upotrebne dozvole, nekretnina na vlasniku koju firma koristi bez ugovora'],
          ['Sporovi i usklađenost', 'Sudski postupci, inspekcije, propisi za delatnost', 'Nezavršeni sporovi za koje u bilansu nema rezervisanja'],
        ],
      },
      { kind: 'p', text: 'Većina nalaza potiče iz načina na koji se privatna firma vodi: efikasno za vlasnika i bez dokumentacije koju niko nije tražio. Kupac iste stavke čita kao rizike koje preuzima.' },
      { kind: 'h2', text: 'Kako nalaz postaje cena' },
      { kind: 'p', text: 'Kupac nalaz koristi na jedan od četiri načina: smanjuje cenu, traži posebnu garanciju prodavca za taj rizik, zadržava deo cene na escrow računu određeni period ili traži da se problem reši pre zatvaranja. Prodavac ima najviše prostora kada je nalaz poznat pre nego što ga kupac otkrije, jer ga tada može objasniti, kvantifikovati i ponuditi rešenje. Kako se garancije, escrow i korekcije cene pišu u ugovoru, opisuje tekst [ugovor o prodaji udela u doo](insights/sale-agreement-warranties-escrow-price-adjustments).' },
      { kind: 'h2', text: 'Vendor due diligence: analiza koju naručuje prodavac' },
      { kind: 'p', text: 'Kod većih transakcija prodavac pre izlaska na tržište naručuje sopstvenu analizu od nezavisne kuće i daje je kupcima. Kupac je proverava, ali mu ona skraćuje posao, a prodavac unapred zna šta će biti otvoreno i ima vremena da to reši. Kod manjih firmi sličan efekat daje interna priprema: uredna soba podataka i spisak poznatih problema sa objašnjenjima.' },
      { kind: 'h2', text: 'Kako se pripremiti' },
      { kind: 'ul', items: [
        'Sobu podataka složiti pre prvog kontakta sa kupcima, po strukturi koju kupci koriste u spisku zahteva.',
        'Finansijske izveštaje za poslednje tri godine uskladiti sa upravljačkim izveštajima koje vlasnik koristi.',
        'Ugovore sa kupcima i dobavljačima koji nose značajan deo prihoda imati u pisanoj formi.',
        'Proveriti vlasništvo i dozvole za nekretnine koje firma koristi.',
        'Odrediti jednu osobu u firmi koja odgovara na pitanja, tako da broj ljudi koji znaju za prodaju ostane mali.',
      ] },
      { kind: 'p', text: 'Redosled pripreme opisuje tekst [kako pripremiti firmu za prodaju](insights/prepare-company-for-sale), a mesto dubinske analize u celom toku prodaje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'Koliko traje due diligence pri prodaji firme?',
        answer: 'Najčešće šest do deset nedelja od otvaranja sobe podataka, duže kod firmi sa više zavisnih društava, mnogo nekretnina ili regulisanom delatnošću.',
      },
      {
        question: 'Ko plaća dubinsku analizu?',
        answer: 'Kupac plaća svoje savetnike. Prodavac snosi trošak sopstvene pripreme i, ako ga naručuje, vendor due diligence.',
      },
      {
        question: 'Šta je data room?',
        answer: 'Virtuelna soba podataka: zaštićen prostor na internetu u kome prodavac kupcu daje na uvid dokumentaciju firme, uz evidenciju ko je šta otvorio.',
      },
    ],
  },
  {
    slug: 'sell-side-vs-buy-side',
    date: '2026-03-25',
    title: 'Prodaja ili kupovina firme: razlika u ulozi savetnika',
    description:
      'Savetovanje na strani prodavca i na strani kupca nalaze se na suprotnim krajevima transakcije. Razumevanje razlike pojašnjava šta savetnik zaista radi za vas.',
    keywords: ['sell-side', 'buy-side', 'M&A savetovanje', 'spajanja i akvizicije', 'proces transakcije'],
    cover: { src: '/images/team/stefan-petrovic-panel-legal-pro-forum.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'U svakoj akviziciji postoje dve strane — prodavac i kupac — a savetnik po pravilu zastupa jednu od njih. Razlika između rada na strani prodavca (sell-side) i na strani kupca (buy-side) oblikuje ceo mandat: ciljeve, proces i način na koji se meri uspeh.' },
      { kind: 'h2', text: 'Savetovanje na strani prodavca' },
      { kind: 'p', text: 'Na strani prodavca, savetnik zastupa kompaniju ili njene vlasnike. Cilj je maksimizovati vrednost i izvesnost realizacije. To podrazumeva pripremu poslovanja, uobličavanje priče o vrednosti, identifikaciju i kontaktiranje pravih kupaca i vođenje konkurentnog procesa koji stvara tenziju među ponuđačima.' },
      { kind: 'h2', text: 'Savetovanje na strani kupca' },
      { kind: 'p', text: 'Na strani kupca, savetnik zastupa kupca koji želi da raste kroz akvizicije. Posao je drugačiji: definisanje kriterijuma za akviziciju, mapiranje i pristup ciljnim kompanijama — često onima koje nisu na prodaju — procena vrednosti i strukturiranje ponude koja obezbeđuje transakciju bez preplaćivanja.' },
      { kind: 'h2', text: 'Zašto je to važno za vas' },
      { kind: 'p', text: 'To koju stranu savetnik zastupa govori vam čije interese štiti. Dobar savetnik je transparentan u pogledu svoje uloge i nikada nije na obe strane iste transakcije. Bilo da prodajete ili kupujete, izbor pravog zastupnika jedna je od najvažnijih odluka u procesu.' },
      { kind: 'p', text: 'Kako izgleda rad savetnika na strani prodavca, od pripreme do zatvaranja, opisuje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
  },
  {
    slug: 'how-long-to-sell-a-company',
    date: '2026-04-08',
    updated: '2026-11-25',
    title: 'Koliko traje prodaja firme: faze i rokovi',
    description:
      'Prodaja firme traje šest do dvanaest meseci. Faze i rokovi za svaku od njih, šta proces produžava i kako se skraćuje. Sa vremenskim grafikonom.',
    keywords: [
      'koliko traje prodaja firme',
      'trajanje prodaje firme',
      'rokovi prodaje firme',
      'proces prodaje kompanije',
      'prodaja preduzeća',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-akcije.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Za pripremljenu firmu srednje veličine prodaja traje šest do dvanaest meseci od odluke do zatvaranja. Raspon je širok jer rok najviše zavisi od stanja u kome firma izlazi na tržište i od toga da li transakcija traži odobrenje nekog organa.' },
      {
        kind: 'timeline',
        title: 'Primer toka prodaje firme srednje veličine',
        unit: 'meseci',
        items: [
          { label: 'Priprema finansija, dokumentacije i materijala', start: 0, end: 3 },
          { label: 'Kontakt sa kupcima i indikativne ponude', start: 3, end: 5 },
          { label: 'Sastanci sa menadžmentom i obavezujuće ponude', start: 5, end: 6 },
          { label: 'Dubinska analiza', start: 6, end: 8 },
          { label: 'Pregovori o ugovoru o prenosu udela', start: 7, end: 9 },
          { label: 'Potpis, overa, plaćanje i registracija u APR', start: 9, end: 10 },
        ],
        note: 'Ilustracija za pripremljenu firmu, bez regulatornih odobrenja.',
      },
      { kind: 'h2', text: 'Priprema: do tri meseca' },
      { kind: 'p', text: 'U ovoj fazi se normalizuju finansijski rezultati, sređuje dokumentacija, pišu teaser i informacioni memorandum i sastavlja lista kupaca. Kod firme bez revidiranih izveštaja, sa usmenim ugovorima ili sa nekretninama čije vlasništvo nije uređeno, priprema traje duže. Taj rad se ne može preskočiti: ako se ne uradi pre kupca, radi se tokom dubinske analize, pod pritiskom i uz popuste u ceni. Redosled opisuje tekst [kako pripremiti firmu za prodaju](insights/prepare-company-for-sale).' },
      { kind: 'h2', text: 'Kontakt sa kupcima i ponude: dva do tri meseca' },
      { kind: 'p', text: 'Kupci dobijaju anonimni teaser, potpisuju [ugovor o poverljivosti](insights/confidentiality-agreement-in-a-sale-process) i dobijaju memorandum. Posle četiri do šest nedelja stižu indikativne ponude, a sa užim krugom od dva do četiri kupca slede sastanci sa menadžmentom i obavezujuće ponude. Svi kupci idu kroz iste rokove, jer se ponude mogu porediti samo ako stignu istovremeno. Izabrani kupac i prodavac potpisuju [pismo o namerama](insights/letter-of-intent-what-binds-you).' },
      { kind: 'h2', text: 'Dubinska analiza i ugovor: dva do četiri meseca' },
      { kind: 'p', text: 'Izabrani kupac dobija ekskluzivitet i sprovodi [dubinsku analizu](insights/due-diligence-what-buyers-look-for), najčešće šest do deset nedelja. Pregovori o ugovoru počinju dok analiza traje. Potpis, overa ugovora i registracija promene u APR zatvaraju posao kada nema uslova koji moraju biti ispunjeni pre zatvaranja; pravni koraci su u tekstu [prodaja doo firme: procedura prenosa udela](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Šta produžava prodaju' },
      {
        kind: 'table',
        caption: 'Faktori koji produžavaju prodaju firme',
        head: ['Faktor', 'Uticaj na rok'],
        rows: [
          ['Odobrenje Komisije za zaštitu konkurencije', 'Potpis i zatvaranje se razdvajaju dok odobrenje ne stigne'],
          ['Nesređena dokumentacija otkrivena u dubinskoj analizi', 'Dodatna pitanja i nova runda pregovora o ceni'],
          ['Samo jedan kupac u procesu', 'Kupac određuje tempo i rokove'],
          ['Kupac finansira kupovinu kreditom', 'Banka kupca sprovodi sopstvenu proveru pre odobrenja'],
          ['Više vlasnika', 'Odluke traju duže; pravo preče kupovine dodaje 30 dana, ili do 90 po osnivačkom aktu'],
        ],
      },
      { kind: 'h2', text: 'Kako se rok skraćuje' },
      { kind: 'p', text: 'Najviše vremena štedi priprema pre prvog kontakta sa kupcima: soba podataka složena unapred, finansije usklađene sa upravljačkim izveštajima i poznati problemi objašnjeni pre nego što ih kupac pronađe. Drugi ubrzivač je konkurencija, jer se kupac koji zna da ima konkurenta drži rokova. Ceo tok prodaje opisuje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'Koliko traje prodaja firme u Srbiji?',
        answer: 'Za pripremljenu firmu srednje veličine šest do dvanaest meseci od odluke do zatvaranja. Duže traje kada je potrebno odobrenje Komisije za zaštitu konkurencije ili kada se problemi u dokumentaciji otkriju tek u dubinskoj analizi.',
      },
      {
        question: 'Može li se firma prodati za tri meseca?',
        answer: 'Retko, i samo kada je kupac poznat od početka, dokumentacija uredna i nema regulatornih odobrenja. Brza prodaja jednom kupcu po pravilu se plaća nižom cenom, jer izostaje konkurencija.',
      },
    ],
  },
  {
    slug: 'earn-outs-explained',
    date: '2026-04-22',
    title: 'Earn-out klauzule: kako premostiti razliku u ceni',
    description:
      'Kada se kupac i prodavac ne slažu oko vrednosti, earn-out može da premosti razliku — vezujući deo cene za buduće rezultate. Evo kako funkcioniše.',
    keywords: ['earn-out', 'odloženo plaćanje', 'razlika u proceni', 'M&A strukturiranje', 'ugovor o prodaji'],
    cover: { src: '/images/team/stefan-petrovic-panel-legal-pro-forum.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Kupci i prodavci se često ne slažu oko vrednosti: prodavac je siguran u budućnost, kupac je oprezan. Earn-out je čest način da se ta razlika premosti — deo kupoprodajne cene se odlaže i plaća samo ako poslovanje ostvari dogovorene ciljeve nakon realizacije.' },
      { kind: 'h2', text: 'Kako earn-out funkcioniše' },
      { kind: 'p', text: 'Deo naknade se plaća odmah; ostatak postaje plativ tokom određenog perioda — obično jedne do tri godine — ako poslovanje ostvari definisane pokazatelje, najčešće prihod ili EBITDA. To omogućava kupcu da plati za rezultat, a prodavcu da učestvuje u vrednosti u koju veruje.' },
      { kind: 'h2', text: 'Gde earn-out može da zapne' },
      { kind: 'ul', items: [
        'Nejasno ili loše definisani ciljevi koji vode sporovima',
        'Prodavac gubi kontrolu nad polugama koje pokreću pokazatelj',
        'Računovodstvene definicije koje pomeraju kriterijume',
        'Neusklađeni podsticaji tokom earn-out perioda',
      ] },
      { kind: 'h2', text: 'Kako ga dobro postaviti' },
      { kind: 'p', text: 'Dobro sastavljen earn-out precizan je u pogledu pokazatelja, načina merenja i toga kako će se poslovanje voditi tokom perioda. Iskusno savetovanje u fazi pregovora pretvara earn-out iz izvora budućih sporova u pravednu premoštavajuću strukturu između dva viđenja vrednosti.' },
    ],
  },
  {
    slug: 'growth-capital-equity-vs-debt',
    date: '2026-05-06',
    title: 'Finansiranje rasta: dokapitalizacija ili kredit',
    description:
      'Dokapitalizacija, bankarski kredit ili kombinacija. Šta svaki izvor finansiranja košta, šta traži zauzvrat i kako izabrati prema novčanom toku firme.',
    keywords: ['kapital za rast', 'vlasnički vs dužnički', 'prikupljanje kapitala', 'finansiranje kompanije', 'struktura kapitala'],
    cover: { src: '/images/team/stefan-petrovic-advokat-partner-hefestos.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Kada je kompaniji potreban kapital za rast, akviziciju ili ekspanziju, u osnovi ima dve opcije: prikupiti vlasnički kapital uvođenjem investitora ili prikupiti dužnički kapital zaduživanjem. Većina kompanija koristi kombinaciju. Prava ravnoteža zavisi od poslovanja, njegove faze i sklonosti riziku.' },
      { kind: 'h2', text: 'Vlasnički kapital' },
      { kind: 'p', text: 'Prikupljanje vlasničkog kapitala znači prodaju udela u kompaniji. Nema otplata i kapital je „strpljiv", što odgovara ranijim fazama ili rastu sa višim rizikom. Cena je razvodnjavanje — vlasnik ustupa deo vlasništva i buduće vrednosti, a često i deo uticaja na vođenje poslovanja.' },
      { kind: 'h2', text: 'Dužnički kapital' },
      { kind: 'p', text: 'Dug se pozajmljuje i otplaćuje sa kamatom. Ne razvodnjava vlasništvo, što je njegova glavna prednost, ali se mora servisirati bez obzira na rezultate i povećava finansijski rizik. Dug odgovara poslovanjima sa stabilnim i predvidivim novčanim tokovima.' },
      { kind: 'h2', text: 'Pronalaženje prave kombinacije' },
      { kind: 'p', text: 'Najbolja struktura kapitala balansira cenu, kontrolu i rizik u odnosu na planove kompanije. Savetnik pomaže da se opcije modeliraju, pristupi pravim investitorima i kreditorima i ispregovaraju uslovi — kako bi rast bio finansiran bez ugrožavanja poslovanja.' },
    ],
  },
  {
    slug: 'how-to-choose-an-ma-advisor',
    date: '2026-05-20',
    updated: '2026-11-25',
    title: 'Savetnik za prodaju firme: kako ga izabrati',
    description:
      'Kako izabrati savetnika za prodaju firme: M&A savetnik, broker ili advokat, šta pitati pre mandata, kako se naplaćuje i znaci upozorenja. Sa tabelom.',
    keywords: [
      'savetnik za prodaju firme',
      'prodaja firme savetnik',
      'izbor M&A savetnika',
      'M&A savetnik',
      'biznis broker',
      'investiciona banka',
    ],
    cover: {
      src: '/images/team/stefan-petrovic-legal-mind-club-2026.jpg',
      alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u, govori na panelu Legal Mind Club 2026',
      caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u, na panelu Legal Mind Club 2026.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'Savetnik za prodaju firme vodi posao koji vlasnik radi jednom u životu, a kupac često više puta godišnje. Ta razlika u iskustvu je razlog da savetnik uopšte postoji, i ujedno merilo po kome se bira: koliko od iskustva i pregovaračke pozicije kupca savetnik može da nadoknadi prodavcu. Ovaj tekst opisuje ko se nudi za tu ulogu, po čemu se razlikuju i šta proveriti pre potpisa mandata.' },
      { kind: 'h2', text: 'Ko se nudi kao savetnik za prodaju' },
      { kind: 'p', text: 'Pod sličnim nazivima rade četiri vrste firmi, sa različitim poslom i različitim načinom naplate.' },
      {
        kind: 'table',
        caption: 'M&A savetnik, broker, advokat i revizor u prodaji firme',
        head: ['Ko', 'Šta radi', 'Kako se naplaćuje', 'Kada ima smisla'],
        rows: [
          ['M&A savetnik ili investiciona banka', 'Vodi ceo proces: procena, materijali, lista kupaca, konkurentan proces, pregovori o ceni i strukturi', 'Početni ili mesečni iznos i naknada za uspeh kao procenat cene', 'Firma čija se vrednost računa iz novčanog toka, sa više mogućih kupaca, posebno iz inostranstva'],
          ['Biznis broker', 'Oglašava firmu i povezuje kupca i prodavca', 'Najčešće provizija od cene', 'Male firme, radnje i lokali, kupci iz okruženja'],
          ['Advokat', 'Ugovor o prenosu udela, garancije, korporativne saglasnosti, pravna dubinska analiza', 'Po satu ili po fazama', 'Uvek, kao deo tima uz savetnika koji vodi proces'],
          ['Revizorska ili konsultantska kuća', 'Finansijska dubinska analiza, procena po standardima, poreska struktura', 'Po angažmanu', 'Kao podrška procesu; velike kuće vode i transakcije, uglavnom većih vrednosti'],
        ],
      },
      { kind: 'p', text: 'Broker i M&A savetnik se razlikuju po tome da li postoji proces. Broker čeka kupca koji se javi na oglas. M&A savetnik unapred sastavlja listu od nekoliko desetina mogućih kupaca, kontaktira ih istovremeno i vodi kroz iste rokove, tako da ponude stižu u isto vreme i mogu da se porede. Kod firme za koju realno postoji više kupaca, ta konkurencija je najveći pojedinačni izvor razlike u ceni.' },
      { kind: 'h2', text: 'Šta proveriti pre potpisa mandata' },
      { kind: 'p', text: 'Mandat je ugovor kojim savetnik dobija isključivo pravo da vodi prodaju određeni period, najčešće šest do dvanaest meseci, uz pravo na naknadu i posle isteka ako se transakcija zatvori sa kupcem koga je on doveo. Pre potpisa vredi dobiti pisane odgovore na sledeća pitanja.' },
      { kind: 'ul', items: [
        'Ko lično vodi transakciju iz dana u dan, i koliko drugih mandata ta osoba vodi istovremeno.',
        'Koje transakcije slične veličine i iz sličnog sektora je savetnik zatvorio u poslednjih nekoliko godina, i koliko pokrenutih procesa nije zatvoreno.',
        'Koliko kupaca predlaže da se kontaktira i iz kojih zemalja, i da li sa nekim od njih ima odnos koji bi mogao da utiče na savet.',
        'Kako je definisana vrednost transakcije na koju se računa naknada za uspeh: da li uključuje preuzeti dug, earn-out i odložena plaćanja.',
        'Koliko traje period posle raskida mandata u kome savetnik zadržava pravo na naknadu, i na koje kupce se odnosi.',
        'Koje troškove savetnik naplaćuje posebno i da li su ograničeni.',
      ] },
      { kind: 'p', text: 'Odgovori na prva dva pitanja govore više od prezentacije. Savetnik koji ne može da navede sličnu transakciju, ili čiji partner posle potpisa prepušta posao mlađem timu, vodiće proces drugačije od onoga kako je predstavljen. Strukturu naknada detaljno opisuje tekst [koliko košta prodaja firme](insights/how-much-does-it-cost-to-sell-a-company).' },
      { kind: 'h2', text: 'Interes savetnika i interes vlasnika' },
      { kind: 'p', text: 'Savetnik se najvećim delom plaća kroz naknadu za uspeh, pa mu je u interesu da se transakcija zatvori. Vlasniku je to najčešće u interesu, ali ne uvek: ponekad je bolje odbiti sve ponude i sačekati. Zato mandati uvode viši procenat na vrednost iznad dogovorenog praga, i zato je bitno da savetnik nema odnos sa kupcem koji bi mogao da utiče na preporuku. Savetnik koji je povezan sa nekim od kupaca dužan je da to kaže pre potpisa mandata.' },
      { kind: 'h2', text: 'Znaci upozorenja' },
      { kind: 'ul', items: [
        'Obećana cena pre nego što je savetnik video finansijske izveštaje. Procena bez podataka služi da se dobije mandat.',
        'Visok početni iznos uz nisku naknadu za uspeh. Savetnik je tada plaćen za utrošeno vreme, bez obzira na ishod.',
        'Na listi je samo jedan kupac, koga savetnik „već poznaje”. Bez konkurencije cenu određuje kupac.',
        'Nejasno je ko će raditi na transakciji posle potpisa mandata.',
        'Pritisak da se mandat potpiše brzo, pre nego što vlasnik razgovara sa još jednim savetnikom.',
      ] },
      { kind: 'h2', text: 'Prvi razgovor' },
      { kind: 'p', text: 'Ozbiljan savetnik na prvom razgovoru postavlja više pitanja nego što daje odgovora: o razlogu prodaje, o tome koliko firma zavisi od vlasnika, o najvećim kupcima i dobavljačima, o stanju dokumentacije i o tome šta vlasnik želi posle prodaje. Iz tih odgovora proizlazi da li je trenutak dobar, koliko pripreme treba i koji je realan raspon vrednosti. Ceo tok prodaje opisuje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
    faq: [
      {
        question: 'Koja je razlika između M&A savetnika i biznis brokera?',
        answer: 'Broker oglašava firmu i povezuje kupca i prodavca, najčešće kod malih firmi. M&A savetnik vodi strukturisan proces sa više kupaca istovremeno, priprema procenu i materijale i pregovara o ceni i ugovoru.',
      },
      {
        question: 'Koliko košta savetnik za prodaju firme?',
        answer: 'Po pravilu početni ili mesečni iznos i naknada za uspeh kao procenat cene, plativa samo ako se transakcija zatvori. Procenat opada sa veličinom transakcije. Više u tekstu [koliko košta prodaja firme](insights/how-much-does-it-cost-to-sell-a-company).',
      },
      {
        question: 'Da li mi treba i advokat ako imam M&A savetnika?',
        answer: 'Da. Savetnik vodi proces i pregovore o ceni, advokat ugovor o prenosu udela, garancije i korporativne saglasnosti. Rade zajedno, sa jasnom podelom posla.',
      },
    ],
  },
  {
    slug: 'ma-market-review-h1-2026',
    byline: false,
    date: '2026-08-03',
    title: 'Pregled tržišta M&A, prva polovina 2026',
    description:
      'Polugodišnji pregled tržišta spajanja i preuzimanja u Jugoistočnoj Evropi: slučajevi NIS i Addiko, makroekonomski okvir i pouke za vlasnike.',
    keywords: [
      'spajanja i preuzimanja Srbija',
      'M&A Srbija',
      'NIS MOL',
      'Addiko RBI NLB',
      'pregled tržišta 2026',
    ],
    cover: { src: '/images/insights/market-review.jpg', alt: '' },
    body: [
      { kind: 'p', text: 'Ovo je prvi polugodišnji pregled tržišta Hefestos Capital-a, o spajanjima i preuzimanjima u Jugoistočnoj Evropi — sa fokusom na Srbiju — za period januar–jun 2026. Bilo je to polugodište u kome su dve najveće domaće transakcije bile objavljene, osporene, produžavane i, na kraju polugodišta, i dalje nezatvorene.' },
      { kind: 'p', text: 'Napomena o podacima: zbirni podaci o broju i vrednosti transakcija u Centralnoj i Jugoistočnoj Evropi za prvu polovinu 2026. u trenutku pisanja nisu objavljeni. Tu prazninu mogli bismo da popunimo procenom. Nećemo. Umesto toga, ovaj pregled se oslanja na ono što jeste objavljeno i proverljivo: zvaničnu statistiku, saopštenja učesnika transakcija, regulatorna obaveštenja i berzanske objave. Tamo gde broja nema, tako i piše.' },

      { kind: 'h2', text: 'Polugodište u šest rečenica' },
      { kind: 'ul', items: [
        'Dve najvažnije transakcije koje utiču na Srbiju ušle su u jul nezatvorene — prodaja ruskog udela u NIS-u mađarskom MOL-u i preuzimanje Addiko banke.',
        'Kod NIS-a je rok za završetak pregovora pomeran najmanje tri puta; okvirni sporazum potpisan je sredinom januara, a licenca američkog OFAC-a više puta produžavana.',
        'Kod Addika je pobedila niža ponuda: slovenačka NLB nudila je 37,00 evra po akciji, austrijski RBI 26,50 — a RBI je prešao prag uspešnosti sa 56,16% akcija.',
        'Srpska privreda je rasla, ali sporije nego što izgleda: rast BDP-a u prvom kvartalu iznosio je 3,2% međugodišnje, ali desezonirano svega 0,2% u odnosu na prethodni kvartal — najslabiji rezultat u godinu dana.',
        'Priliv stranih investicija nastavio je da pada: neto priliv SDI za prva četiri meseca iznosio je 357 miliona evra, pad od 43,7% međugodišnje.',
        'Srpske kompanije su se pojavile kao kupci — najzanimljiviji obrazac polugodišta.',
      ] },

      { kind: 'h2', text: 'Svet: koncentracija' },
      { kind: 'p', text: 'Globalno tržište nastavilo je obrazac iz 2025: vrednost raste, broj poslova ne prati. Prema podacima koje prenosi Reuters, globalna vrednost transakcija u 2026. beleži rast veći od 20%. Najjasnija ilustracija dolazi iz tehnološkog sektora: u prvih pet meseci 2026. vrednost transakcija u tehnologiji, medijima i telekomunikacijama porasla je za 48% međugodišnje, na 472 milijarde dolara — dok je broj poslova u istom periodu pao za oko 9%. Transakcije vrednije od pet milijardi dolara činile su blizu polovine ukupne globalne vrednosti. Drugim rečima: tržište raste, ali raste na vrhu.' },
      { kind: 'p', text: 'Šta ovo znači za firmu iz Srbije: kada se globalna vrednost gura naviše kroz nekoliko desetina ogromnih poslova, to ne znači da je lakše prodati firmu od pet miliona evra prihoda. Znači samo da su naslovi optimističniji od stvarnosti u srednjem segmentu. Za vlasnika je korisniji drugi podatak: broj poslova pada. Kupci rade manje transakcija, biraju pažljivije i odustaju brže. Kada je selekcija oštra, uslov za ulazak u razgovor je dobra pripremljenost.' },

      { kind: 'h2', text: 'Srbija: makroekonomski okvir' },
      { kind: 'ul', items: [
        'Rast BDP-a, K1 2026: +3,2% međugodišnje (+0,2% desezonirano u odnosu na K4 2025)',
        'Privatna potrošnja, K1: +4,8% (doprinos 2,9 procentnih poena); investicije svega +1,4%',
        'Inflacija, maj 2026: 3,5% — iznad proseka EU, četvrti mesec ubrzanja',
        'Priliv SDI, jan–apr: 600 mln € (pad od 43,7% međugodišnje); neto SDI 357 mln €',
        'Projekcije rasta za 2026: 2% (Bečki institut / wiiw) do oko 3% (Kvartalni monitor)',
      ] },
      { kind: 'p', text: 'Podatak od 3,2% zvuči snažno i tako je i medijski predstavljen. Detaljnija slika je umerenija: desezonirano, rast u odnosu na prethodni kvartal iznosio je svega 0,2% — najslabiji rezultat u poslednjih godinu dana — i dobrim delom je posledica niske baze iz 2025, kada je privreda usporila na 2,0%. Rast je nosila privatna potrošnja, dok su investicije rasle svega 1,4%. Privreda koja raste potrošnjom a ne investicijama uglavnom ima problem kapaciteta za sledeći ciklus.' },
      { kind: 'p', text: 'Zašto pad SDI nije isto što i pad M&A aktivnosti: strane direktne investicije obuhvataju i izgradnju novih fabrika, dokapitalizacije i međukompanijske kredite — dakle mnogo više od kupovine postojećih firmi. Pad SDI govori pre svega o grinfild ulaganjima: manje se otvara novo. Za vlasnika koji razmišlja o prodaji, to je paradoksalno neutralna, ponekad i povoljna vest. Kada je skuplje i rizičnije graditi od nule, kupovina postojeće, uhodane firme postaje relativno privlačnija opcija — pod uslovom da je ta firma spremna za proveru.' },

      { kind: 'h2', text: 'Slučaj NIS: geopolitika' },
      { kind: 'p', text: 'Najveća transakcija koja se tiče srpske privrede u ovom polugodištu nije se odvijala samo između kupca i prodavca. Uključivala je kupca, prodavca, Vladu Srbije i Ministarstvo finansija Sjedinjenih Država.' },
      { kind: 'ul', items: [
        '19. januar 2026 — MOL saopštava da je potpisao glavne odredbe obavezujućeg okvirnog sporazuma sa Gazprom Neftom o kupovini udela od 56,15% u NIS-u, uz uslov regulatornih odobrenja; američki OFAC izdaje licencu za rad koja omogućava priliv sirove nafte u Rafineriju u Pančevu, i potom je više puta produžava.',
        'Mart–maj 2026 — rok za podnošenje dokumentacije pomera se sa 22. maja na 6. jun; pregovori MOL-a i države Srbije zapinju početkom maja, uz izjavu ministarke energetike da država nije zadovoljna dobijenim predlogom.',
        'Jun 2026 — MOL traži dodatan rok; 11. juna kompanija saopštava da su pregovori sa Vladom o akcionarskom ugovoru uspešno okončani, dok pregovori sa prodavcem i nadležnim institucijama i dalje traju.',
      ] },
      { kind: 'p', text: 'Status na kraju polugodišta: nije zatvoreno; vrednost transakcije nije javno objavljena. Uz to, kao drugi zainteresovani kupac javila se srpska firma KFT Senator Treasury, u vlasništvu Ranka Mimovića, sa ponudom koja je, prema izjavi ponuđača, iznosila dve milijarde evra (približno 2,33 milijarde dolara) za udeo od 56,15% — bez javne potvrde da su prodavci ponudu prihvatili niti da se o njoj vode formalni pregovori.' },
      { kind: 'p', text: 'Tri pouke. Prva: potpisan okvirni sporazum nije transakcija. On je izjava namere sa obavezujućim elementima, a između njega i prenosa vlasništva stoje odobrenja, uslovi i rokovi koji se mogu pomerati u nedogled. Druga: kada u transakciji učestvuje treća strana koja nije ni kupac ni prodavac — regulator, država, strana administracija — ona faktički postaje treći pregovarač, sa pravom veta i bez obaveze da poštuje agendu ugovornih strana. Treća, i najvažnija za obične firme: vreme je stavka u ceni. Svaki mesec u kome firma posluje pod neizvesnošću troši njenu vrednost — kroz odlazak ljudi, odložene investicije i oprezne dobavljače.' },

      { kind: 'h2', text: 'Slučaj Addiko: viša cena je izgubila' },
      { kind: 'p', text: 'Najpoučnija transakcija polugodišta za svakog ko prodaje firmu. Dva kupca, otvorena borba, i pobeda ponude koja je bila za oko 28% niža po akciji.' },
      { kind: 'ul', items: [
        'April 2026 — RBI objavljuje nameru dobrovoljne javne ponude, prag prihvatanja postavljen na preko 75%, po ceni od 23,05 € po akciji.',
        '14. maj 2026 — RBI objavljuje ponudu uz povišenu cenu od 26,50 € po akciji.',
        'Jun–jul 2026 — NLB podnosi i podiže konkurentsku ponudu na 37,00 € po akciji; austrijska Komisija za preuzimanja odobrava RBI-ju snižavanje praga sa 75% na preko 50%.',
        '29. jul 2026 — istekom roka, RBI je prikupio 10.831.435 akcija (56,16%), iznad praga od 55%, po ceni od 26,50 € po akciji.',
      ] },
      { kind: 'p', text: 'Zašto je niža ponuda pobedila: snižavanjem praga uspešnosti RBI je svoju ponudu učinio izvesnijom — akcionar koji je prihvati zna da će se transakcija verovatno i dogoditi. Akcionar koji bira između dve ponude ne poredi samo cifre, već i ponuđenu cenu pomnoženu verovatnoćom da će posao uopšte biti zaključen. Uticala je i struktura akcionara: nekoliko krupnih vlasnika deponovalo je akcije kod RBI-ja rano, a među onima koji su prihvatili ponudu bila su i četiri člana Uprave i jedan član Nadzornog odbora.' },
      { kind: 'p', text: 'Prevod: ovo nije priča o bankama nego o svakoj prodaji. Kad na sto stignu dve ponude, ona veća nije automatski bolja. Odlučujuća pitanja: ima li kupac obezbeđeno finansiranje? Koliko uslova mora biti ispunjeno pre isplate? Koliki deo cene se plaća odmah? Šta se dešava ako regulator ne odobri transakciju? Vlasnici u Srbiji redovno biraju najveći broj iz ponude.' },

      { kind: 'h2', text: 'Srbija kao kupac' },
      { kind: 'p', text: 'Najzanimljiviji obrazac ovog polugodišta ne uklapa se u uobičajenu priču o tome kako strane kompanije kupuju domaće firme.' },
      { kind: 'ul', items: [
        'Kompanija BDS Co (u okviru grupacije Sport Vision) pokrenula je preuzimanje poljske grupe Marketing Investment Group u osam evropskih država — Bugarskoj, Hrvatskoj, Češkoj, Mađarskoj, Rumuniji, Srbiji, Slovačkoj i Sloveniji.',
        'Nelt Group najavila je investicije od 400 miliona evra u narednih pet godina u logistiku, akvizicije i digitalizaciju — pri čemu bi polovina iznosa bila namenjena preuzimanju drugih firmi.',
        'MK Grupa preuzela je zrenjaninski Dijamant, u okviru šireg restrukturiranja hrvatske Fortenova grupe (čije su prodaje operativnih kompanija od 2021. vredne oko 1,2 milijarde evra, a mogle bi se približiti dvema milijardama).',
      ] },
      { kind: 'p', text: 'Zašto je ovo dobra vest za one koji prodaju: tržište na kome postoje samo strani kupci je tržište sa jednim tipom kupca. Kad se pojave i domaći i regionalni konsolidatori, broj potencijalnih kupaca za istu firmu raste — a cena se formira brojem zainteresovanih. Domaći kupac ima i praktičnu prednost: poznaje teren, brže završava proveru i manje se plaši lokalnih specifičnosti koje stranom investitoru deluju kao rizik.' },

      { kind: 'h2', text: 'Transakcije u fokusu' },
      { kind: 'ul', items: [
        'NIS (udeo 56,15%) — MOL / Gazprom Neft, Vlada Srbije kao akcionar — pregovori u toku, rokovi pomerani više puta — vrednost nije objavljena.',
        'Addiko Bank AG — RBI (nadmetanje sa NLB) — prag prihvatanja pređen, zatvaranje uslovljeno regulatornim odobrenjima — 26,50 € / akcija.',
        'Marketing Investment Group — BDS Co (Sport Vision), osam zemalja — proces pokrenut, u regulatornoj proceduri — vrednost nije objavljena.',
        'Jat Tehnika — Avio Network (99,38% udela) — zatvoreno u maju 2026 — vrednost nije objavljena.',
        'Imlek — konzorcijum AJFH Holdings i menadžment (od MidEurope) — zatvoreno 27. aprila 2026 — vrednost nije objavljena.',
        'SBB — e& / PPF Telecom — pripojen Yettelu Srbija u aprilu 2026 — 825 mln € (2025).',
        'Addiko banke u Srbiji, BiH i Crnoj Gori — predviđeno izdvajanje i prodaja Alta Grupi — planirano za drugu polovinu 2027 — vrednost nije objavljena.',
      ] },

      { kind: 'h2', text: 'Četiri pouke iz ovog polugodišta' },
      { kind: 'p', text: '1. Objavljeno i zatvoreno su dve različite stvari. Dve najveće transakcije polugodišta bile su objavljene, a nijedna zatvorena u roku. Za medije je transakcija vest onog dana kada se najavi. Za prodavca ona postaje stvarna onog dana kada novac legne — a između ta dva datuma prošlo je, u ovim slučajevima, više meseci nego što je iko planirao.' },
      { kind: 'p', text: '2. Uslovi su deo cene. Addiko je pokazao da ponuda za 40% viša po akciji može da izgubi od izvesnije. Ista logika važi na svakom nivou: earn-out, odloženo plaćanje, uslovljena odobrenja i garancije nisu tehnički detalji nego umanjenja cene koja se ne vide u broju na papiru.' },
      { kind: 'p', text: '3. Neizvesnost se strukturira. Kada regulatorni ili politički rizik ne može da se ukloni, ozbiljni kupci ga ne ignorišu — ugrađuju ga u ugovor kroz rokove, uslove za raskid i podelu troškova čekanja. Prodavac koji o tome ne pregovara na početku, plaća ga na kraju.' },
      { kind: 'p', text: '4. Krug kupaca se širi. Domaći i regionalni konsolidatori sve su prisutniji — od MK Grupe i Nelta do BDS Co, koji izlazi na osam tržišta. Za vlasnika je to najkonkretnija dobra vest ovog polugodišta: više kupaca znači bolju pregovaračku poziciju, a bolja pregovaračka pozicija je jedina stvar koja pouzdano diže cenu.' },

      { kind: 'h2', text: 'Šta pratimo do kraja godine' },
      { kind: 'ul', items: [
        'Hoće li se transakcija oko NIS-a zatvoriti u 2026? Od ishoda zavisi ne samo energetski sektor nego i percepcija predvidivosti celog tržišta.',
        'Kako će teći izdvajanje Addikovih banaka u regionu? Preuzimanje je planirano za četvrti kvartal 2026, a prodaja izdvojenih banaka za drugu polovinu 2027.',
        'Da li se pad stranih direktnih investicija zaustavlja? Podatak za celu 2026. pokazaće da li je reč o cikličnoj korekciji ili o iscrpljenom modelu rasta.',
        'Koliko će daleko otići domaći konsolidatori? Ako se najave Nelta i potez BDS Co realizuju, 2026. bi mogla biti prva godina u kojoj srpske kompanije kupuju napolju više nego što se u Srbiji prodaje.',
        'Kakva će biti struktura cena? Rast udela odloženih i uslovljenih plaćanja pratimo kao glavni pokazatelj toga koliko se rizik seli sa kupca na prodavca.',
      ] },
      { kind: 'p', text: 'Ovaj dokument je informativnog karaktera. Ne predstavlja investicioni savet, preporuku za kupovinu ili prodaju bilo koje imovine, niti pravno mišljenje; podaci su preuzeti iz javno dostupnih izvora navedenih u originalnom izdanju i nisu nezavisno revidirani. Izvori uključuju Republički zavod za statistiku, MAT, Kvartalni monitor, Bečki institut (wiiw), Evropsku komisiju i Narodnu banku Srbije; saopštenja MOL-a, Raiffeisen Bank International i PPF Group; objave na Nemačkoj berzi i obaveštenja austrijske Komisije za preuzimanja; EY M&A activity insights (jun 2026); Reuters; i izveštavanje Bloomberg Adrije, Biznis.rs i regionalnih poslovnih medija.' },
    ],
  },
  {
    slug: 'selling-a-family-business',
    date: '2026-06-17',
    title: 'Prodaja porodične firme: nasleđivanje i tranzicija',
    description:
      'Prodaja porodične firme nije samo transakcija, već i tranzicija. Evo kako uskladiti vrednost i nasleđe — i pripremiti se za oboje.',
    keywords: [
      'prodaja porodične firme',
      'nasleđivanje firme',
      'prodaja firme doo',
      'porodični biznis',
      'planiranje nasleđivanja',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-hefestos-capital.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Porodične firme su drugačije. Prodaja nije samo transakcija, već tranzicija nečega što je građeno čitavog života, često kroz generacije. Finansijska pitanja ista su kao u svakoj prodaji; ljudska nisu — a upravo ona oblikuju i odluku i sam proces.' },
      { kind: 'h2', text: 'Zašto je porodična firma drugačija' },
      { kind: 'p', text: 'Za većinu vlasnika, kompanija je nerazdvojiva od identiteta, ugleda u zajednici i dugogodišnjih odnosa sa zaposlenima koji često deluju kao deo porodice. Te veze su stvarne i legitimne i pripadaju razgovoru jednako kao i brojke. Njihovo zanemarivanje po pravilu vodi lošijem, a ne racionalnijem ishodu.' },
      { kind: 'h2', text: 'Pitanje nasleđivanja' },
      { kind: 'p', text: 'Povod za prodaju često je nasleđivanje: nema naredne generacije koja želi ili može da preuzme posao, ili postoji više naslednika sa različitim viđenjima budućnosti firme. Dobro vođena prodaja može biti najčistiji način da se osigura vrednost koju je porodica izgradila, da se svaki član pravično obezbedi i da se izbegne sukob koji bi mogao da naškodi i kompaniji i odnosima oko nje.' },
      { kind: 'h2', text: 'Kako pripremiti porodičnu firmu za prodaju' },
      { kind: 'ul', items: [
        'Smanjite zavisnost od osnivača — prenesite ključne odnose i dokumentujte način na koji poslovanje funkcioniše.',
        'Profesionalizujte menadžment i izveštavanje, kako bi brojke izdržale proveru.',
        'Razdvojite lične i poslovne finansije i imovinu — čest problem u porodičnim firmama.',
        'Rešite pitanja vlasništva unutar porodice pre izlaska na tržište, a ne tokom procesa.',
      ] },
      { kind: 'h2', text: 'Izbor pravog kupca' },
      { kind: 'p', text: 'Cena nije jedini faktor. Mnogim porodičnim vlasnicima je veoma stalo do toga šta sledi — do zaposlenih, brenda i mesta koje kompanija ima u svojoj sredini. Strateški kupac, finansijski investitor ili delimična prodaja nose različite posledice po kontinuitet. Dobro vođen proces te razlike iznosi na videlo na vreme, pa se odluka donosi otvorenih očiju.' },
      { kind: 'h2', text: 'Strukturiranje radi kontinuiteta' },
      { kind: 'p', text: 'Prodaja ne mora biti „sve ili ništa". Delimična prodaja, earn-out, definisan prelazni period u kome vlasnik ostaje u firmi, ili menadžment otkup (MBO) mogu premostiti razliku između izlaska i nasleđa — omogućavajući vlasniku da realizuje vrednost dok se posao, i ljudi u njemu, pažljivo predaju.' },
      { kind: 'p', text: 'Iskusan savetnik pomaže da se usklade vrednost i nasleđe, vodi poverljiv proces i upravlja porodičnom dinamikom koju bi čisto finansijski savetnik mogao da previdi. Kao i u svakoj prodaji, najraniji razgovori — često godinama pre transakcije — najvredniji su.' },
      { kind: 'p', text: 'Prenos udela između bračnih drugova i krvnih srodnika u pravoj liniji ne stvara kapitalni dobitak (član 72a Zakona o porezu na dohodak građana); detalji su u tekstu [porez pri prodaji firme](insights/tax-on-selling-a-company).' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-sell-a-company',
    date: '2026-06-03',
    title: 'Koliko košta prodaja firme: naknade i troškovi',
    description:
      'Retainer, uspešnica, pravni troškovi i due diligence — koliko zaista košta prodaja kompanije i kako strukturirati naknade da interesi budu usklađeni.',
    keywords: [
      'koliko košta prodaja firme',
      'prodaja doo firme cena',
      'procena vrednosti firme cena',
      'naknade M&A savetnika',
      'troškovi prodaje firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-mind-club-2026.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'To je jedno od prvih pitanja koje vlasnici postave, a jedno od poslednjih na koje dobiju jasan odgovor. Trošak prodaje kompanije po pravilu je manji nego što vlasnici očekuju i mnogo manje bitan od onoga što dobro vođen proces donosi — ali treba da bude u potpunosti razjašnjen, i to pisano, pre nego što se potpiše bilo kakav mandat.' },
      { kind: 'h2', text: 'Šta se zapravo plaća' },
      { kind: 'p', text: 'Prodaja nosi dve vrste troška: savetnika koji vodi proces i stručnjake koji transakciju čine pravno i finansijski čvrstom. Prvi je pretežno vezan za uspeh, pa se najveći deo plaća samo ako se posao zaključi. Drugi nastaje bez obzira na ishod — zbog čega je pravilan redosled aktivnosti važan.' },
      { kind: 'h2', text: 'Naknada savetnika: retainer i uspešnica' },
      { kind: 'p', text: 'Naknade M&A savetnika gotovo uvek se dele na retainer i naknadu za uspeh (success fee). Retainer je umeren mesečni ili inicijalni iznos koji finansira fazu pripreme — finansijsku analizu, procenu vrednosti, izradu prodajnih materijala i mapiranje kupaca — i predstavlja signal ozbiljnosti sa obe strane. U većini mandata se pri zaključenju transakcije uračunava u naknadu za uspeh.' },
      { kind: 'p', text: 'Naknada za uspeh je suština aranžmana: procenat od vrednosti transakcije, plativ tek kada se posao zatvori. Upravo ona usklađuje interese savetnika i prodavca — savetnik se plaća za zaključenu transakciju po najboljoj ostvarivoj ceni, a ne za aktivnost.' },
      { kind: 'h2', text: 'Koliko iznosi naknada za uspeh' },
      { kind: 'p', text: 'Naknada za uspeh kreće se obrnuto srazmerno veličini posla. Prodaja od 5 miliona evra traži gotovo isti obim rada kao i ona od 50 miliona, pa manje transakcije nose viši procenat. U srednjem segmentu tržišta uspešnica se najčešće kreće u rasponu nižih do srednjih jednocifrenih procenata, spuštajući se ka jedan do dva odsto kod većih transakcija. Mnogi mandati uvode i podsticajni sloj — višu stopu na vrednost ostvarenu iznad dogovorenog praga — koji savetnika nagrađuje upravo za rezultat iznad očekivanja, do koga je prodavcu i stalo.' },
      { kind: 'h2', text: 'Ostali troškovi transakcije' },
      { kind: 'ul', items: [
        'Advokati — pregovaranje ugovora o kupoprodaji udela, uređivanje korporativne dokumentacije i regulatorna odobrenja; po pravilu druga najveća stavka.',
        'Finansijski i poreski due diligence, ili vendor due diligence koji priprema sam prodavac kako bi predupredio nalaze kupca.',
        'Računovodstveni ili revizorski rad kojim se istorijski finansijski izveštaji dovode na nivo prihvatljiv kupcima.',
        'Praktični troškovi procesa — virtuelna soba podataka, prevodi dokumentacije, notarske i takse za registraciju.',
        'Takse za prijavu koncentracije kada transakcija zahteva odobrenje organa za zaštitu konkurencije.',
      ] },
      { kind: 'h2', text: 'Zašto najjeftiniji savetnik retko donosi najjeftiniji ishod' },
      { kind: 'p', text: 'Razlika između dve ponude za naknadu obično je delić procenta vrednosti transakcije. Razlika između procesa sa tri ozbiljna ponuđača i procesa sa jednim često je deset do trideset odsto cene — kao i uslovi iza same cifre, gde vrednost tiho curi kroz garancije, escrow i korekcije obrtnog kapitala. O naknadama vredi pregovarati; ne vredi ih optimizovati na štetu kvaliteta procesa.' },
      { kind: 'h2', text: 'Kako držati troškove pod kontrolom' },
      { kind: 'p', text: 'Dogovorite celu strukturu naknada na početku i u pisanoj formi: kako se definiše vrednost transakcije (gotovina, dug, earn-out i odloženo plaćanje — sve to je bitno), koji su troškovi nadoknadivi i da li su ograničeni, i koliko traje takozvani tail period nakon raskida mandata. Pravni rad ugovorite po fazama, a ne otvoreno. Pre svega, pripremajte se na vreme — najveći pojedinačni uzročnik troška nije cenovnik naknada, već kašnjenje, a kašnjenje nastaje iz dokumentacije koja nikada nije bila sređena.' },
      { kind: 'p', text: 'Ozbiljan savetnik svoje naknade objašnjava jednostavno i nema problem sa gore navedenim pitanjima. Ako razmišljate o prodaji, prvi razgovori — o trenutku, spremnosti i realnom trošku procesa — ne koštaju ništa, a oblikuju sve što sledi.' },
      { kind: 'p', text: 'Porez koji prodavac plaća na dobitak od prodaje udela je poseban trošak, opisan u tekstu [porez pri prodaji firme](insights/tax-on-selling-a-company). Ceo tok prodaje opisuje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
  },
  {
    slug: 'restructuring-or-selling-a-company-under-pressure',
    date: '2026-06-30',
    title: 'Firma u blokadi ili dugovima: restrukturiranje ili prodaja',
    description:
      'Firma u blokadi ili sa dugovima ima više izlaza od stečaja. Refinansiranje, dokapitalizacija, prodaja, i zašto rana reakcija čuva vrednost.',
    keywords: [
      'prodaja firme u blokadi',
      'prodaja firme u dugovima',
      'firma u blokadi šta dalje',
      'restrukturiranje firme',
      'restrukturiranje kredita pravnog lica',
      'izlazak iz blokade',
    ],
    cover: { src: '/images/team/stefan-petrovic-hefestos-capital-beograd.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Malo vlasnika pozove savetnika na dobar dan. U trenutku kada se pritisak vidi u novčanom toku, broj raspoloživih opcija već je počeo da se smanjuje — i nastavlja da se smanjuje. Razumevanje koje su to opcije i kojim redom se zatvaraju često pravi razliku između restrukturiranja koje uspe i prinudne prodaje na dnu ciklusa.' },
      { kind: 'h2', text: 'Znaci da se prostor za manevar sužava' },
      { kind: 'ul', items: [
        'Sve manji prostor u odnosu na ugovorene kreditne kovenante, uz sve teže razgovore o refinansiranju.',
        'Obrtni kapital koji svakog kvartala vezuje više gotovine nego što poslovanje stvara.',
        'Skraćivanje rokova plaćanja kod dobavljača uz istovremeni rast koncentracije kupaca.',
        'Ulaganja koja se iz kvartala u kvartal odlažu da bi se sačuvala likvidnost.',
        'Blokada između vlasnika ili generacija u porodici, zbog koje odluke izostaju.',
      ] },
      { kind: 'p', text: 'Nijedan od ovih znakova sam po sebi nije poguban. Zajedno, međutim, govore da se kompanija približava tački u kojoj odluke umesto vlasnika počinje da donosi neko drugi — banka, poverilac ili sud.' },
      { kind: 'h2', text: 'Operativno i finansijsko restrukturiranje su dva različita problema' },
      { kind: 'p', text: 'Operativno restrukturiranje se bavi poslovanjem koje ne zarađuje dovoljno: troškovnom osnovom, portfoliom proizvoda i kupaca, neosnovnom imovinom i disciplinom u upravljanju obrtnim kapitalom. Finansijsko restrukturiranje se bavi poslovanjem koje funkcioniše, ali kapitalnom strukturom koja ne funkcioniše — previše duga, pogrešna ročnost, pogrešna valuta, krediti koji nikada nisu bili usklađeni sa gotovinom koju kompanija zaista stvara. Većina stvarnih situacija je kombinacija oba, a tretiranje problema bilansa kao operativnog problema, ili obrnuto, troši ono čega u ovakvim slučajevima ima najmanje: vreme.' },
      { kind: 'h2', text: 'Refinansiranje i dokapitalizacija' },
      { kind: 'p', text: 'Kada je samo poslovanje zdravo, prvi put je popravka bilansa — refinansiranje postojećeg duga na duže rokove, zamena kratkoročnih kredita, uvođenje novih kreditora ili mezanin kapitala, ili dokapitalizacija sredstvima vlasnika. Kreditori pregovaraju na osnovu verodostojnog plana i pouzdanih brojki, a kvalitet informacija koje se pred njih iznesu često je jednako važan kao i samo stanje. Obratiti im se sa dokumentovanim planom potpuno je drugačiji razgovor od obraćanja nakon što je rata već propuštena.' },
      { kind: 'h2', text: 'Ulazak partnera: delimična prodaja' },
      { kind: 'p', text: 'Prodaja manjinskog ili većinskog udela strateškom ili finansijskom investitoru donosi kapital, a često i sposobnosti — dubinu menadžmenta, pristup tržištima, snagu u nabavci. Vlasniku koji ne želi da izađe iz posla, delimična prodaja omogućava da rekapitalizuje kompaniju i zadrži učešće u onome što sledi. Ozbiljan novi suvlasnik menja i način na koji kompaniju vide kreditori, dobavljači i ključni kupci, što ume da vredi koliko i sam novac.' },
      { kind: 'h2', text: 'Prodaja kompanije, uključujući i prodaju pod pritiskom' },
      { kind: 'p', text: 'Prodaja je legitiman instrument restrukturiranja, a ne priznanje neuspeha. Ali ishod presudno zavisi od trenutka. Kompanija koja se prodaje dok još ima likvidnost, netaknut menadžerski tim i stvaran izbor kupaca vrednuje se kao poslovanje. Ista ta kompanija, prodata tri kvartala kasnije u procesu koji vode poverioci, vrednuje se kao skup imovine. Procesi pod pritiskom teku brže, privlače manje ponuđača i prebacuju više rizika i više odgovornosti po osnovu garancija na prodavca.' },
      { kind: 'h2', text: 'Formalna reorganizacija' },
      { kind: 'p', text: 'Kada su sporazumna rešenja iscrpljena, postoje i formalni postupci. U Srbiji unapred pripremljen plan reorganizacije (UPPR) omogućava dužniku da uslove restrukturiranja dogovori sa poveriocima i da ih sud potvrdi, čime plan obavezuje i poverioce iz iste klase koji su glasali protiv. Priprema se uz advokate i finansijskog savetnika i za pojedine kompanije predstavlja stvarno rešenje. Istovremeno je restriktivniji, javniji i skuplji od dogovora postignutog godinu dana ranije.' },
      { kind: 'h2', text: 'Redosled i vreme' },
      { kind: 'p', text: 'Na početku su sve navedene opcije otvorene. Svaka se zatvara u drugom trenutku, kako se troše likvidnost, kvalitet informacija i pregovaračka pozicija. Vlasnici po pravilu potcenjuju i koliko koji put traje: refinansiranje se meri mesecima, prikupljanje kapitala ili prodaja obično traju od šest do dvanaest meseci, dok se strpljenje poverioca meri nedeljama. Započeti dvanaestomesečni proces sa gotovinom za šest meseci upravo je ono što rešivu situaciju pretvara u situaciju pod pritiskom.' },
      { kind: 'p', text: 'Najvredniji razgovor je onaj koji se vodi pre nego što situacija postane hitna — dok su refinansiranje, delimična prodaja i potpuna prodaja još uvek stvarno na stolu, a izbor između njih još uvek pripada vlasniku. Savetovanje u specijalnim situacijama po prirodi je poverljivo, a prvi razgovor ni na šta ne obavezuje.' },
    ],
  },
  {
    slug: 'interview-stefan-petrovic-h1-2026-market-review',
    date: '2026-08-25',
    title: 'Intervju sa Stefanom Petrovićem: pouke prve polovine 2026',
    description:
      'Partner Stefan Petrović o pregledu tržišta za prvu polovinu 2026: zašto je kod Addika izgubila viša ponuda i šta menjaju domaći kupci.',
    keywords: [
      'intervju Stefan Petrović',
      'Hefestos Capital',
      'M&A Srbija',
      'Addiko preuzimanje RBI NLB',
      'NIS MOL',
      'prodaja kompanije Srbija',
    ],
    cover: {
      src: '/images/insights/stefan-petrovic-interview.jpg',
      alt: 'Stefan Petrović, partner u Hefestos Capital-u',
      caption: 'Stefan Petrović, partner, Hefestos Capital',
    },
    about: { slug: 'stefan-petrovic', name: 'Stefan Petrović', jobTitle: 'Partner' },
    body: [
      { kind: 'p', text: 'Hefestos Capital je u avgustu objavio svoj prvi polugodišnji pregled tržišta spajanja i preuzimanja u Jugoistočnoj Evropi, za period januar–jun 2026. Razgovarali smo sa Stefanom Petrovićem, partnerom, o tome šta to polugodište znači za vlasnika koji razmišlja o prodaji i čemu dve najveće transakcije u regionu uče kompaniju koja nikada neće biti na naslovnoj strani.' },
      { kind: 'h2', text: 'Pregled na samom početku odbija da proceni podatke koji nisu objavljeni. Zašto to naglašavate?' },
      { kind: 'p', text: 'Zato što je alternativa način na koji se piše većina tržišnih komentara. Zbirni polugodišnji podaci za region u trenutku pisanja nisu bili objavljeni i mogli smo da izvedemo broj koji niko nikada ne bi proverio. Onog trenutka kada to jednom uradite, sve ostalo što objavite vredi manje. Vlasnik koji odlučuje da li da proda kompaniju građenu dvadeset godina zaslužuje da zna šta je od naših tvrdnji proverljivo, a šta je mišljenje. Tamo gde broja nema, tako i piše. Isti test bih primenio na svakog savetnika koji vam citira tržišni multiplikator — pitajte odakle mu.' },
      { kind: 'h2', text: 'Najjasnija pouka polugodišta deluje kao Addiko: pobedila je niža ponuda. Kako se to prevodi na kompaniju sa pet miliona evra prihoda?' },
      { kind: 'p', text: 'Gotovo doslovno. NLB je nudio trideset sedam evra po akciji, RBI dvadeset šest i po, a akcije je prikupio RBI. Iza toga stoji sasvim racionalan račun. Akcionar meri cenu prema verovatnoći da novac zaista stigne, a RBI je tu verovatnoću podigao time što je spustio prag uspešnosti. Isti račun se provlači kroz svaku transakciju, bez obzira na veličinu. Kada na sto za kompaniju srednje veličine stignu dve ponude, ishod određuje to da li kupac ima obezbeđeno finansiranje, koliko uslova stoji između potpisa i plaćanja, koliki deo cene se plaća prvog dana i šta se dešava ako regulator ne odobri. Po mom iskustvu, vlasnici kod nas pročitaju iznos i tu prestanu da čitaju. A upravo ti uslovi na kraju određuju koliko će zaista biti isplaćeno.' },
      { kind: 'h2', text: 'Kod NIS-a je rok pomeran najmanje tri puta. Koliko zapravo košta odugovlačenje?' },
      { kind: 'p', text: 'To se plaća iz cene, iako nigde u dokumentima ne stoji kao trošak. Kompanija koja posluje u javnoj neizvesnosti troši sopstvenu vrednost dok čeka — ključni ljudi ažuriraju biografije, investicione odluke se odlažu, dobavljači tiho skraćuju rokove, konkurencija tu priču koristi na sastancima sa kupcima. Uporedo sa svim tim slabi i pregovaračka pozicija prodavca, jer kupac koji zna da ste četrnaest meseci u procesu tačno zna koliko želite da se to završi. NIS je ekstreman slučaj, sa državom i stranom administracijom za stolom, ali isto se dešava i u maloj transakciji koja se oteže zato što finansijski izveštaji nikada nisu bili sređeni.' },
      { kind: 'h2', text: 'Globalna vrednost transakcija raste preko dvadeset odsto, a broj transakcija pada. Da li je to dobra ili loša vest za nas?' },
      { kind: 'p', text: 'Ni jedno ni drugo, i po pravilu se pogrešno čita. Vrednost naviše guraju desetine ogromnih transakcija — u tehnologiji je vrednost porasla skoro pedeset odsto, dok je broj transakcija pao. To vam govori da tržište raste na vrhu, što kompaniji sa pet miliona evra prihoda ne znači ništa kada traži kupca. Korisniji broj za naše klijente retko se citira: broj transakcija opada. Kupci rade manje poslova, biraju oštrije i brže odustaju. Uz takvu selekciju, kompaniju koja nije spremna jednostavno niko i ne pogleda.' },
      { kind: 'h2', text: 'Priliv stranih ulaganja pao je skoro četrdeset četiri odsto. Treba li vlasnik koji planira prodaju da brine?' },
      { kind: 'p', text: 'Manje nego što naslov sugeriše, jer SDI i M&A mere različite stvari. Strane direktne investicije obuhvataju grinfild gradnju, dokapitalizacije i pozajmice unutar grupe, dakle daleko više od kupovine postojećih kompanija. Pad govori pre svega o grinfildu: manje se gradi novo. Za nekoga ko prodaje poslovanje koje radi, to je gotovo neutralno, a ume i da pomogne. Kada je graditi od nule skuplje i sporije, kupovina nečega što već funkcioniše postaje privlačnija u poređenju — pod uslovom da to izdrži proveru kada kupac otvori knjige.' },
      { kind: 'h2', text: 'U pregledu se domaći kupci navode kao najzanimljiviji obrazac polugodišta. Zašto je to važnije od velikih transakcija iz naslova?' },
      { kind: 'p', text: 'Zato što menja aritmetiku svakog prodajnog procesa na ovom tržištu. Godinama je priča bila da strane kompanije kupuju domaće, a to vam ostavlja jedan tip kupca i jedan tip pregovora. Sada MK Group kupuje, Nelt je najavio četiristo miliona evra ulaganja sa otprilike polovinom namenjenom akvizicijama, a BDS Co je pokrenuo preuzimanje u osam evropskih zemalja. Cenu određuje koliko strana stvarno želi kompaniju; model procene vam samo kaže odakle da krenete. Regionalni kupac ima i praktičnu prednost: poznaje teren, brže završava dubinsku analizu i ne plaše ga lokalne specifičnosti koje nekome u Beču ili Minhenu deluju kao rizik. Za vlasnike je to najkonkretnija dobra vest polugodišta.' },
      { kind: 'h2', text: 'Jedna stvar koju vlasnik treba da ponese iz ovog polugodišta u odluku ove jeseni?' },
      { kind: 'p', text: 'Razdvojite objavljeno od zatvorenog u sopstvenoj glavi, a onda krenite na vreme. Dve najveće transakcije u regionu bile su objavljene i nijedna nije zatvorena u roku. Posao dospeva u vesti onog dana kada se potpiše, a stvaran postaje onog dana kada novac legne. Između ta dva datuma može se izgubiti mnogo. Praktična posledica je da priprema mora da počne pre nego što vam zatreba: sređivanje finansija, smanjivanje zavisnosti od vlasnika, rešavanje vlasničkih pitanja. Taj posao košta srazmerno malo u odnosu na ono što štiti. Nisam sreo vlasnika koji je zažalio što je bio spreman godinu dana prerano.' },
      { kind: 'h2', text: 'Šta pratite do kraja godine?' },
      { kind: 'p', text: 'Da li će NIS biti zatvoren u 2026, jer to govori koliko ovo tržište spolja deluje predvidivo. Kako će teći izdvajanje i prodaja Addikovih regionalnih banaka. Da li se pad stranih ulaganja stabilizuje ili se pokazuje kao iscrpljen model rasta. I pre svega kako se cene strukturiraju — koliki je deo naknade odložen, uslovljen ili vezan za earn-out. Kada taj udeo raste, rizik prelazi sa kupca na prodavca, i to je broj koji bih najpažljivije pratio da prodajem sledeće godine.' },
      { kind: 'p', text: 'Polugodišnji pregled tržišta o kome je reč u ovom intervjuu objavljen je u celini u našoj sekciji Analize. Iznesena mišljenja predstavljaju opšti komentar na javno dostupne informacije i ne čine investicioni savet niti preporuku u vezi sa bilo kojom kompanijom ili hartijom od vrednosti.' },
    ],
  },
  {
    slug: 'sale-agreement-warranties-escrow-price-adjustments',
    date: '2026-08-11',
    title: 'Ugovor o prodaji udela u doo: garancije i cena',
    description:
      'Cena iz ponude dogovara se rano; ono što stigne na račun prodavca određuje se u ugovoru. Vodič kroz most cene, obrtni kapital, garancije prodavca i escrow.',
    keywords: [
      'ugovor o prodaji udela',
      'ugovor o prodaji udela doo',
      'prodaja udela u doo',
      'garancije prodavca',
      'escrow',
      'korekcija cene',
    ],
    cover: { src: '/images/team/stefan-petrovic-legal-mind-club-2026.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Vlasnici mesecima razgovaraju o iznosu iz ponude, a nekoliko nedelja o dokumentu koji određuje koliko će im zaista biti isplaćeno. Razlika između te dve cifre retko je mala, a nastaje gotovo u celosti u ugovoru o kupoprodaji udela — u mehanizmu cene, garancijama prodavca i novcu koji se zadržava nakon zatvaranja. Ovo je vodič kroz tu mehaniku, pisan za prodavce, a ne za pravnike.' },
      { kind: 'h2', text: 'Od ponude do iznosa koji dobijate' },
      { kind: 'p', text: 'Ponude se najčešće daju na osnovu vrednosti preduzeća (enterprise value), dakle vrednosti samog poslovanja pre načina na koji je finansirano. Na račun vlasnika stiže vrednost kapitala (equity value), a put od jedne do druge cifre naziva se most cene.' },
      { kind: 'ul', items: [
        'Vrednost preduzeća, kako je dogovorena sa kupcem.',
        'Umanjena za neto finansijski dug — kredite, lizing, faktoring i sve što kupac tretira kao dugu slično, uključujući neplaćene poreze, nerezervisane bonuse i pozajmice vlasnika.',
        'Uvećana ili umanjena za razliku između obrtnog kapitala na dan zatvaranja i dogovorenog normalnog nivoa.',
        'Umanjena za iznose zadržane na escrow računu ili odložene, koji se primaju kasnije ili nikako.',
        'Umanjena za troškove transakcije i, u zavisnosti od jurisdikcije i strukture, za porez na ostvareni dobitak.',
      ] },
      { kind: 'p', text: 'Svaka od ovih stavki je predmet pregovora, i o svakoj se pregovara pošto je glavni iznos već dogovoren, kada se prodavac emotivno već opredelio za prodaju. Taj redosled je najvažnija stvar koju treba razumeti o tome kako se prodajna cena topi.' },
      { kind: 'h2', text: 'Locked box ili obračun na dan zatvaranja' },
      { kind: 'p', text: 'Dva mehanizma određuju trenutak na koji se cena obračunava. Kod locked box pristupa cena se utvrđuje na osnovu istorijskog bilansa — često poslednjeg revidiranog godišnjeg — a prodavac se obavezuje da od tog datuma iz kompanije nije izašla vrednost osim na unapred dogovorene, dozvoljene načine. Kupac po pravilu plaća kamatu na cenu za period između tog datuma i zatvaranja.' },
      { kind: 'p', text: 'Kod obračuna na dan zatvaranja cena je pri zatvaranju privremena i naknadno se koriguje, kada se sastavi bilans na taj dan. Locked box prodavcu daje izvesnost na dan potpisa, pod uslovom da je istorijski bilans čist i da je definicija odliva vrednosti precizna. Obračun na dan zatvaranja odražava stvarno stanje tog dana, po cenu naknadnih pregovora koje uglavnom kontroliše kupac, jer on sastavlja obračun i do tada već upravlja finansijskom službom.' },
      { kind: 'h2', text: 'Ciljni nivo obrtnog kapitala' },
      { kind: 'p', text: 'Ovde se vrednost pomera najtiše. Kupac predlaže normalan nivo obrtnog kapitala sa kojim poslovanje treba da bude predato, a cena se koriguje za razliku između tog cilja i stvarnog stanja na dan zatvaranja. Ako je cilj postavljen pola miliona evra iznad stvarnog proseka, cena pada za pola miliona evra, a u glavnom iznosu se ništa ne menja.' },
      { kind: 'p', text: 'Prodavci treba da insistiraju na cilju izvedenom iz dokumentovanog dvanaestomesečnog proseka, korigovanog za sezonalnost, uz isključivanje jednokratnih stavki i svakog perioda iskrivljenog samim prodajnim procesom. Firma koja najveći deo potraživanja naplaćuje u decembru, a prodaje se u oktobru, predaće neuobičajeno nizak obrtni kapital iz razloga koji nemaju veze sa poslovanjem, i obračun to mora da uvaži.' },
      { kind: 'h2', text: 'Garancije, obelodanjivanje i posebna obeštećenja' },
      { kind: 'p', text: 'Garancije su izjave o činjenicama u vezi sa kompanijom — da su finansijski izveštaji tačni, da su poreske prijave potpune, da nema neobjavljenih sporova, da su ključni ugovori na snazi. Ako se garancija pokaže netačnom, kupac može da potražuje od prodavca. Sve što prodavac pisano obelodani pre potpisivanja izuzima se iz te zaštite, zbog čega pismo o obelodanjivanju znači jednako koliko i sam spisak garancija.' },
      { kind: 'p', text: 'Izloženost prodavca određuju četiri broja, o kojima vredi pregovarati kao o paketu, a ne jedan po jedan.' },
      { kind: 'ul', items: [
        'Gornja granica odgovornosti — najviši ukupni iznos potraživanja, obično procenat cene za opšte garancije, dok su poreske i vlasničke garancije često ograničene na viši iznos.',
        'De minimis — iznos ispod kojeg pojedinačno potraživanje uopšte ne može da se podnese.',
        'Prag ukupnih potraživanja — nivo koji potraživanja zajedno moraju da dostignu pre nego što bilo koje može da se naplati.',
        'Rok trajanja garancija — koliko dugo koja kategorija ostaje na snazi, po pravilu kraće za poslovne nego za poreske garancije.',
      ] },
      { kind: 'p', text: 'Kada dubinska analiza otkrije konkretan poznat problem, kupac umesto garancije traži posebno obeštećenje (indemnity), koje se isplaćuje po nastanku štete, bez mogućnosti prodavca da spori značajnost. Na obeštećenjima vredi utrošiti pregovarački napor: granica odgovornosti po garancijama štiti od nepoznatog, dok je obeštećenje poznat trošak koji je prebačen na prodavca. Kada strane žele da premoste razliku, a da je prodavac ne nosi, u regionu je dostupno i osiguranje garancija i obeštećenja (W&I), koje se sve češće koristi u srednjem segmentu tržišta.' },
      { kind: 'h2', text: 'Escrow i odloženo plaćanje' },
      { kind: 'p', text: 'Deo cene se često drži na escrow računu određeni period, da bi bio oslobođen ako nema potraživanja po garancijama, ili upotrebljen za njegovo namirenje ako ga bude. Iznosi na escrow računu su dogovoreni, ali nisu primljeni, i prodavac nosi rizik uslova oslobađanja do isteka roka. Pregovara se o iznosu, dužini, tome šta pokreće oslobađanje, ko plaća escrow agenta i kome pripada kamata.' },
      { kind: 'p', text: 'Odloženo plaćanje i earn-out počivaju na istom principu — isplata uslovljena time da se nešto kasnije dogodi. O earn-out klauzulama pisali smo posebno; disciplina je u oba slučaja ista, a to je da se uslovljeni novac tretira kao umanjenje cene sve dok se uslov ne ispuni.' },
      { kind: 'h2', text: 'Period između potpisivanja i zatvaranja' },
      { kind: 'p', text: 'Većina transakcija se ne potpisuje i ne zatvara istog dana. Odobrenje koncentracije, saglasnosti trećih lica, saglasnosti banaka i klauzule o promeni kontrole u ugovorima sa ključnim kupcima traže vreme, a ugovor mora da propiše ko snosi koji rizik dok to traje. Kupci traže zaštitu od bitno nepovoljnih promena i obaveze o načinu vođenja poslovanja u međuvremenu. Prodavci treba da pitaju šta se dešava ako neki uslov nikada ne bude ispunjen, postoji li krajnji rok i da li se bilo šta plaća ako kupac odustane iz razloga koji je u njegovoj sferi kontrole.' },
      { kind: 'h2', text: 'Šta rešiti pre davanja ekskluziviteta' },
      { kind: 'ul', items: [
        'Mehanizam cene — locked box ili obračun na dan zatvaranja — naveden u pismu o namerama, sa imenovanim referentnim datumom.',
        'Definiciju neto duga, uključujući stavke koje kupac namerava da tretira kao dugu slične.',
        'Osnov po kome će se računati ciljni obrtni kapital, pisano, pre početka perioda ekskluziviteta.',
        'Očekivani obim garancijskog paketa: granicu odgovornosti, iznos i trajanje escrow-a, makar kao okvirne raspone.',
      ] },
      { kind: 'p', text: 'O svemu navedenom lakše je postići dogovor dok se kupac još nadmeće za kompaniju. Kada se ekskluzivitet jednom da, prodavac se odrekao jedine poluge koja pouzdano pomera ove uslove, a svaki od njih vredi procenat cene. Ovo je opšti komentar, a ne pravni ili poreski savet; mehanika se razlikuje po jurisdikciji i strukturi, i svaki ugovor o kupoprodaji treba pregovarati uz advokate i savetnika koji su te iste klauzule već videli kako otkazuju.' },
      { kind: 'p', text: 'Redosled od ponude ostalim članovima do registracije u APR prikazuje tekst [prodaja doo firme: procedura prenosa udela](insights/selling-a-doo-share-transfer-procedure).' },
    ],
  },
  {
    slug: 'how-to-buy-a-company-acquisition-process',
    date: '2026-08-19',
    title: 'Kako kupiti firmu: proces akvizicije',
    description:
      'M&A sa kupovne strane — akvizaciona teza, pristup kompanijama koje nisu na prodaju, dubinska analiza koja se isplati i disciplina u ceni.',
    keywords: [
      'kako kupiti firmu',
      'kako kupiti firmu u Srbiji',
      'kupovina firme',
      'kupovina firme doo',
      'akvizicija firme',
      'kupovina udela u doo',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-partner-hefestos.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Većina akvizicija počinje obrnutim redosledom. Posrednik pošalje kratak profil, brojke deluju razumno, i kompanija koja nije imala nikakav plan kupovine nađe se šest nedelja duboko u procesu koji nije birala. Mandat sa kupovne strane taj redosled okreće: prvo se odluči šta akvizicija treba da postigne, pa se onda traži kompanija koja to postiže. Ovaj vodič prati proces od te odluke do prve godine vlasništva.' },
      { kind: 'h2', text: 'Počnite od akvizacione teze' },
      { kind: 'p', text: 'Pre nego što se pomene ijedna ciljna kompanija, kupac treba da ume u dve rečenice da kaže čemu akvizicija služi: kapacitetu za koji bi trebalo tri godine izgradnje, izlasku na tržište gde je distribucija prepreka, timu koji se ne može zaposliti, proizvodu koji zatvara prazninu u asortimanu, ili konsolidaciji rascepkanog sektora u kome obim menja maržu. Koristan test je da se proceni alternativa. Ako se isti rezultat može izgraditi interno za upola novca i osamnaest meseci strpljenja, akvizicija mora da opravda razliku.' },
      { kind: 'p', text: 'Teza zatim radi konkretan posao kroz ceo proces. Ona postavlja kriterijume za filtriranje ciljnih kompanija, govori vam koji su nalazi dubinske analize pogubni a koji su šum, i daje branjiv odgovor na pitanje koliko baš ta kompanija vredi vama, nasuprot tome koliko bi postigla na otvorenom tržištu.' },
      { kind: 'h2', text: 'Sastavljanje liste ciljnih kompanija' },
      { kind: 'p', text: 'Kompanije koje su formalno na prodaju čine mali i vidljivi deo tržišta. Do njih se stiže preko savetnika, u konkurentnim procesima, po ceni koju ta konkurencija i formira. Zanimljivije su one čiji vlasnici nikada nisu primili poziv o prodaji — osnivač u šezdesetim bez naslednika, porodica sa snažnim regionalnim poslom, korporativni vlasnik koji tiho preispituje neosnovnu delatnost.' },
      { kind: 'p', text: 'Doći do njih je posebna disciplina. Nakon filtrirane liste po kriterijumima iz teze sledi pristup koji je diskretan i konkretan — vlasnik će mnogo pre ući u razgovor sa kupcem koji objasni zašto baš njegov posao, nego sa uopštenim izrazom interesovanja. Tu savetnik sa kupovne strane opravdava najveći deo svoje naknade: pokreće razgovore kojih na tržištu nije bilo i vodi ih poverljivo dok sazrevaju. Mnogi takvi pristupi dve godine ne vode nikuda, a onda povedu.' },
      { kind: 'h2', text: 'Od prvog kontakta do pisma o namerama' },
      { kind: 'p', text: 'Rani razgovori tiču se usklađenosti i namere pre nego cene. Kada obe strane žele da nastave, kupac podnosi indikativnu ponudu: raspon vrednosti, pretpostavke na kojima počiva, predloženu strukturu, potrebnu dubinsku analizu i vremenski okvir. Ponuda je uslovljena svime što još nije provereno.' },
      { kind: 'p', text: 'Ekskluzivitet je valuta u toj fazi. Prodavac ga daje kupcu koji je pokazao ozbiljnost, a kupac zauzvrat ulaže vreme i novac u dubinsku analizu. Prodavci treba da ga daju kasno i usko; kupci treba da traže dovoljno vremena da posao urade kako valja, jer rok za analizu koji istekne usred procesa vraća polugu prodavcu.' },
      { kind: 'h2', text: 'Dubinska analiza koja se isplati' },
      { kind: 'p', text: 'Dubinska analiza nije vežba iz prikupljanja dokumentacije. To je niz konkretnih pitanja koja je teza već postavila, a ona koja najčešće menjaju cenu su sledeća.' },
      { kind: 'ul', items: [
        'Kvalitet prihoda — koliko je ponavljajućeg, koliko je koncentrisana baza kupaca i šta se dešava sa prva tri odnosa kada vlasnik ode.',
        'Zavisnost od vlasnika — da li odluke o cenama, ključni odnosi i tehničko znanje žive u glavi jedne osobe.',
        'Normalizovana dobit — koje troškove sadašnji vlasnik ne snosi a novi hoće, od tržišnih plata menadžmenta do zakupa po tržišnim uslovima.',
        'Obrtni kapital — stvaran sezonski ciklus i koliko gotovine posao traži da bi radio u obimu u kome nameravate da ga vodite.',
        'Poreska i radno-pravna izloženost — istorijske prijave, angažovanje van radnog odnosa, neplaćeni doprinosi, sve čemu se poreski organ može vratiti.',
        'Transakcije sa povezanim licima — nabavka, nekretnine i usluge koje pružaju firme u vlasništvu istog vlasnika, i koliko to košta po tržišnim cenama.',
      ] },
      { kind: 'p', text: 'Nalazi se dele u tri grupe: ono što smanjuje cenu, ono što traži posebno obeštećenje u ugovoru, i ono što prekida proces. Unapred odlučeno u koju grupu koji problem spada čuva racionalnost pregovora onda kada ste se već vezali za transakciju.' },
      { kind: 'h2', text: 'Kako se to plaća' },
      { kind: 'p', text: 'Struktura prati stvaranje gotovine. Akvizacioni kredit se otplaćuje iz novčanog toka same ciljne kompanije, pa iznos određuje koliko je taj tok stabilan u lošoj godini, a ne koliko bi banka pozajmila u dobroj. Pozajmica prodavca ili odloženo plaćanje zadržava prodavca finansijski zainteresovanim tokom tranzicije. Earn-out premošćava stvarno neslaganje oko budućih rezultata i funkcioniše samo tamo gde je pokazatelj jednostavan, proverljiv i van uticaja kupca — o earn-out klauzulama pisali smo posebno.' },
      { kind: 'p', text: 'Struktura prodavcu i poručuje nešto. Kupac koji predlaže veliku odloženu komponentu traži od prodavca da finansira deo kupovine i da ponese deo rizika, što je legitimna pozicija, pod uslovom da je i cenovno vrednovana, a ne predstavljena kao glavni iznos koji nikada neće biti isplaćen u celosti.' },
      { kind: 'h2', text: 'Disciplina u ceni' },
      { kind: 'p', text: 'Utvrdite iznos preko koga ne idete pre nego što pregovori počnu, zapišite pretpostavke na kojima počiva, i menjajte ga samo kada se neka od tih pretpostavki pokaže netačnom. Cene rastu kasno u procesu iz razloga koji sa vrednošću nemaju veze: meseci već uloženog rada, konkurentski ponuđač, umor od pomisli da se kreće iz početka. Akvizicije koje naškode kupcu retko su loši poslovi kupljeni pažljivo; to su pristojni poslovi kupljeni po ceni koju je odredio zalet.' },
      { kind: 'h2', text: 'Godina posle zatvaranja' },
      { kind: 'p', text: 'Vrednost iz teze ostvaruje se nakon zatvaranja ili se ne ostvaruje uopšte. To znači pisani plan integracije pre potpisivanja, dogovorene aranžmane o zadržavanju ljudi od kojih posao zavisi, i jasnoću od prvog dana o tome šta se menja a šta ostaje. Pitanja korporativne kulture u firmama koje vodi vlasnik praktična su, a ne apstraktna: ko sada odobrava rabat, ko potpisuje zapošljavanje, koliko brzo se donose odluke u odnosu na ranije.' },
      { kind: 'p', text: 'Savetnik sa kupovne strane vodi pretragu, upravlja pristupom i procesom, koordinira dubinsku analizu i pregovara u ime kupca, čime menadžment tim nastavlja da vodi posao dok se to odvija. Ako razmišljate o akviziciji, najkorisniji rani razgovor je o tezi i realnom krugu ciljnih kompanija — pre nego što se ijedna konkretna firma nađe na stolu.' },
    ],
  },
  {
    slug: 'corporate-finance-advisory-explained',
    date: '2026-07-14',
    title: 'Korporativne finansije: šta obuhvataju',
    description:
      'O čemu korporativne finansije zapravo odlučuju — ulaganja, izvori finansiranja i prinos vlasnicima — i povodi zbog kojih privatna firma poziva savetnika.',
    keywords: [
      'korporativne finansije',
      'savetovanje pri prodaji firme',
      'dokapitalizacija firme',
      'struktura kapitala',
      'procena vrednosti firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-hefestos-capital-beograd.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Korporativne finansije zvuče kao sektor u velikoj kompaniji. Bolje ih je razumeti kao skup odluka koje donosi svaka firma, bez obzira na to da li iko u njoj koristi taj izraz: u šta uložiti novac, odakle taj novac dolazi i šta se dešava sa dobiti kada se pojavi. Kompanija sa dvesta zaposlenih i bez finansijskog direktora i dalje donosi sve tri odluke, najčešće prećutno i najčešće bez ijednog poređenja sa alternativom.' },
      { kind: 'h2', text: 'Tri pitanja' },
      { kind: 'p', text: 'Sve u ovoj oblasti svodi se na tri pitanja, a vredi ih izreći otvoreno, jer je većina poslovnih odluka jedno od njih u prerušenom obliku.' },
      { kind: 'ul', items: [
        'U šta ulažemo — novu liniju, drugi pogon, akviziciju, izlazak na tržište — i koliki prinos to mora da donese da bi imalo smisla.',
        'Iz čega to finansiramo — iz zadržane dobiti, bankarskog kredita, novog kapitala, ulaska partnera — i koliko svaka od tih opcija košta, u novcu i u kontroli.',
        'Šta radimo sa viškom — reinvestiramo, otplaćujemo dug, isplaćujemo vlasnicima — i na osnovu čega biramo.',
      ] },
      { kind: 'p', text: 'Firma na ova pitanja odgovara svake godine, htela to ili ne. Vrednost svesnog odgovaranja je u tome što alternative postaju vidljive: drugi pogon se takmiči sa akvizicijom, bankarski kredit sa manjinskim investitorom, a poređenje se pravi pre nego što je novac vezan, a ne posle.' },
      { kind: 'h2', text: 'Procena vrednosti stoji ispod sva tri pitanja' },
      { kind: 'p', text: 'Svako od tri pitanja počiva na stavu o tome koliko nešto vredi — projekat, ciljna kompanija ili sama firma. Zato je procena vrednosti prvi posao u većini mandata, i zato je branjiv raspon vrednosti korisniji od jedne cifre. Raspon pokazuje koje pretpostavke nose najveću težinu, a upravo se na tim pretpostavkama pregovori dobijaju ili gube.' },
      { kind: 'h2', text: 'Finansiranje: kapital, dug i prostor između' },
      { kind: 'p', text: 'Dug je jeftiniji i otplaćuje se po planu koji ne mari kakva je godina bila. Vlasnički kapital košta više i deli rizik, ali razvodnjava vlasništvo i dovodi suvlasnika sa sopstvenim očekivanjima. Između to dvoje stoje mezanin kapital, konvertibilni instrumenti, pozajmice prodavca i manjinska ulaganja sa definisanim pravima izlaska, a praktičan posao je uskladiti instrument sa gotovinom koju posao stvarno stvara, a ne sa onom koju plan projektuje.' },
      { kind: 'h2', text: 'Kupovina i prodaja' },
      { kind: 'p', text: 'Spajanja i preuzimanja su vidljivi deo korporativnih finansija i deo u kome oblik procesa najviše utiče na ishod. Pri prodaji, broj ozbiljnih ponuđača određuje cenu pouzdanije od bilo kog modela procene. Pri kupovini, disciplina je u tome da se pre izbora mete definiše šta transakcija treba da postigne, i da se odustane kada cena prestane tome da odgovara.' },
      { kind: 'h2', text: 'Struktura kapitala i refinansiranje' },
      { kind: 'p', text: 'Struktura kapitala je skup odluka donetih godinama jedna od druge, često od strane različitih ljudi, pod okolnostima koje više ne važe. Kratkoročni krediti koji su trebali da budu privremeni obnavljaju se unedogled. Dug stoji u jednoj valuti, a prihod stiže u drugoj. Rokovi dospeća se gomilaju u istom kvartalu. Preispitivanje strukture dok kompanija dobro posluje jeftino je; preispitivanje tokom razgovora sa bankom o prekršenim kovenantima nije.' },
      { kind: 'h2', text: 'Kada privatna firma zaista pozove nekoga' },
      { kind: 'p', text: 'U praksi vlasnici angažuju savetnika u prepoznatljivim trenucima, a ne kao stvar rutine.' },
      { kind: 'ul', items: [
        'Bliži se nasleđivanje, a niko iz naredne generacije ne namerava da vodi posao.',
        'Stiže nezatražena ponuda konkurenta ili fonda, a nema načina da se proceni da li je iznos ozbiljan.',
        'Ulaganje je preveliko za bilans, a banka je rekla ne, ili je rekla da pod uslovima koji prebacuju rizik.',
        'Suvlasnik želi da izađe, a preostali vlasnici treba da odrede cenu i obezbede sredstva za taj izlazak.',
        'Širenje na drugo tržište otvara pitanje graditi ili kupiti, bez očiglednog odgovora.',
        'Veća kompanija predlaže partnerstvo, a uslovi upravljanja znače više od glavnog iznosa.',
      ] },
      { kind: 'p', text: 'Zajedničko im je to što svaki nosi odluku koju je teško poništiti i teško proceniti iznutra. To je trenutak u kome pogled sa strane opravdava svoju cenu, a ujedno i trenutak u kome je većina vlasnika već mesecima odlučivala neformalno.' },
      { kind: 'h2', text: 'Šta savetnik donosi' },
      { kind: 'p', text: 'Savetnik donosi branjivu procenu vrednosti, pristup sagovornicima izvan vlasnikove mreže kontakata, uređen proces koji stvara konkurenciju umesto da reaguje na jednog zainteresovanog, i pregovaračku distancu koja omogućava pritisak na uslove bez štete po odnos sa kojim vlasnik posle mora da živi. Praktičnu korist koju vlasnici najčešće pominju posle jednostavnija je: menadžment je nastavio da vodi posao dok je transakciju vodio neko drugi.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Naše usluge u korporativnim finansijama', to: 'services' },
        { label: 'Sektori kojima se bavimo', to: 'sectors' },
        { label: 'Kako proceniti vrednost kompanije', to: 'insights/how-to-value-a-business' },
        { label: 'Finansiranje rasta: kapital ili dug?', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'Kako prodati kompaniju', to: 'insights/how-to-sell-a-company' },
        { label: 'Kako kupiti kompaniju', to: 'insights/how-to-buy-a-company-acquisition-process' },
      ] },
      { kind: 'p', text: 'Ako je neki od navedenih povoda pred vama, koristan razgovor se vodi pre nego što odluka bude doneta, a ne posle. Ne košta ništa i po pravilu menja opseg opcija koje su još uvek otvorene.' },
    ],
  },
  {
    slug: 'normalised-ebitda-adjustments-buyers-accept',
    date: '2026-09-01',
    title: 'Normalizovana EBITDA: koje korekcije kupac prihvata',
    description:
      'Kupac i prodavac skoro nikada ne računaju istu EBITDA. Koje korekcije prolaze u dubinskoj analizi, koje kupac briše i koliko ta razlika vredi u ceni.',
    keywords: [
      'normalizovana EBITDA',
      'korekcije EBITDA',
      'EBITDA prodaja firme',
      'šta je EBITDA',
      'multiplikator EBITDA',
      'procena vrednosti firme',
      'dobit pre kamata poreza i amortizacije',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-akcije.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Cena firme se u pregovorima gotovo uvek izražava kao multiplikator EBITDA. Zamka je u tome što prodavac i kupac skoro nikada ne računaju istu EBITDA. Razlika između te dve cifre u srednjem segmentu tržišta redovno iznosi petnaest do trideset odsto, a onda se množi multiplikatorom, pa se pretvara u razliku u ceni koja je višestruko veća.' },
      { kind: 'h2', text: 'Zašto se dobit uopšte normalizuje' },
      { kind: 'p', text: 'EBITDA je dobit pre kamata, poreza i amortizacije. Kod firme koju vodi vlasnik, prikazana EBITDA odražava vlasnikove odluke o tome kako uzima novac iz posla i koje troškove drži unutra, a ne ekonomiku same delatnosti. Kupac ne kupuje te odluke. On kupuje poslovanje kakvo će biti kada ga preuzme, sa menadžmentom koji plaća po tržišnim uslovima i bez troškova koji su lični. Normalizacija je postupak kojim se od prikazane dobiti dolazi do te cifre.' },
      { kind: 'h2', text: 'Korekcije koje kupac po pravilu prihvata' },
      { kind: 'ul', items: [
        'Plata vlasnika svedena na tržišnu platu direktora koji bi radio isti posao. Ako vlasnik uzima 20.000 evra godišnje, a direktor na tom mestu košta 60.000, EBITDA se koriguje naniže za 40.000. Radi i u suprotnom smeru, kada vlasnik uzima znatno više od tržišnog nivoa.',
        'Zakup od povezanog lica sveden na tržišnu cenu, uz nalaz procenitelja ili uporedive ponude iz istog kraja.',
        'Jednokratni troškovi koji se neće ponoviti: sudski spor koji je okončan, selidba pogona, otpremnine iz jednokratnog smanjenja broja zaposlenih, troškovi neuspelog projekta.',
        'Troškovi koji nisu poslovni: vozilo koje koristi član porodice, privatna putovanja, članarine, imovina koja se ne koristi u poslovanju.',
        'Jednokratni prihodi u drugom smeru: naplaćena šteta od osiguranja, prodaja osnovnog sredstva, subvencija koja se ne ponavlja. Ove korekcije snižavaju EBITDA i prodavci ih po pravilu zaborave.',
      ] },
      { kind: 'h2', text: 'Korekcije koje kupac briše' },
      { kind: 'p', text: 'Najčešće odbijena korekcija glasi „posle prodaje ovaj trošak neće postojati". Uštede koje nastaju zato što kupac ima svoju nabavku, svoje računovodstvo ili svoju logistiku jesu stvarne, ali ih stvara kupac, pa ih ne plaća unapred prodavcu.' },
      { kind: 'p', text: 'Druga grupa su troškovi koji su smanjeni, a moraće da se vrate. Održavanje odloženo dve godine, marketing spušten na trećinu uobičajenog nivoa, neispunjena radna mesta. To u izveštaju izgleda kao viša dobit, ali kupac tu stavku vraća na održiv nivo i još je gleda kao signal da će mu odmah po preuzimanju trebati dodatna ulaganja.' },
      { kind: 'p', text: 'Treća su tvrdnje o izgubljenom prihodu bez dokaza. „Da nije bilo krize, prodali bismo još milion" nije korekcija. Ako postoji potpisan ugovor koji je raskinut ili narudžbenica koja je otkazana, razgovor je moguć. Bez toga nema.' },
      { kind: 'h2', text: 'Korekcija koja se ne vidi na papiru ne postoji' },
      { kind: 'p', text: 'U dubinskoj analizi svaka korekcija se brani dokumentom, ne objašnjenjem. Za platu vlasnika treba nalaz o tržišnim platama ili ugovor sa uporedivim direktorom. Za zakup, procena. Za spor, presuda i račun advokata. Za lične troškove, izvod sa označenim stavkama. Priprema tog materijala traje nedeljama i radi se pre nego što kupac uđe u sobu podataka, jer korekcija koju prodavac prvi put pominje usred analize gubi verodostojnost bez obzira na to da li je tačna.' },
      { kind: 'h2', text: 'Koliko to vredi u novcu' },
      { kind: 'p', text: 'Firma prikazuje EBITDA od 400.000 evra. Vlasnik uzima platu 40.000 evra ispod tržišne, zakup magacina od sopstvene firme je 30.000 evra iznad tržišnog, prošle godine je plaćen jednokratni spor od 60.000, a u troškovima su dva vozila koja se ne koriste u poslu, 20.000 godišnje. Neto korekcija je 110.000 evra naviše, dakle normalizovana EBITDA je 510.000. Pri multiplikatoru pet, razlika u vrednosti preduzeća je 550.000 evra. To je ista firma, isti novčani tok, samo drugačije prikazan.' },
      { kind: 'h2', text: 'Šta uraditi pre nego što kupac dođe' },
      { kind: 'p', text: 'Najbolji ishod nije ubediti kupca u korekcije, nego ih ne morati praviti. Ako se plata vlasnika svede na tržišnu, zakup uredi po tržišnim uslovima, a lični troškovi izmeste iz firme godinu do dve pre prodaje, izveštaji koje kupac dobije već pokazuju normalizovanu sliku. Tada se ne pregovara o tome šta bi bilo, nego se gleda ono što jeste, a to je uvek bolja pozicija.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kako proceniti vrednost firme', to: 'insights/how-to-value-a-business' },
        { label: 'Kako pripremiti firmu za prodaju', to: 'insights/prepare-company-for-sale' },
        { label: 'Dubinska analiza: šta kupci proveravaju', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'Ugovor o prodaji udela u doo', to: 'insights/sale-agreement-warranties-escrow-price-adjustments' },
      ] },
      { kind: 'p', text: 'Ako planirate prodaju u naredne dve godine, normalizacija je posao koji se isplati raditi odmah, jer se svaka korekcija množi multiplikatorom. Razgovor o tome šta u vašim izveštajima trenutno snižava EBITDA ne obavezuje ni na šta.' },
    ],
  },
  {
    slug: 'working-capital-as-a-source-of-cash',
    date: '2026-07-28',
    title: 'Obrtni kapital kao izvor gotovine u firmi',
    description:
      'Koliko novca stoji vezano u zalihama i potraživanjima, kako se meri ciklus konverzije gotovine i koje mere oslobađaju gotovinu bez novog zaduženja.',
    keywords: [
      'obrtni kapital',
      'obrtni kapital formula',
      'ciklus konverzije gotovine',
      'naplata potraživanja',
      'likvidnost firme',
      'finansijsko savetovanje',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-osnivaci-doo.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Kada firmi zatreba novac, prvi refleks je da se traži spolja, od banke ili investitora. Kod većine kompanija koje posluju sa zalihama i odloženim plaćanjem, značajan iznos već stoji unutra, vezan u potraživanjima i robi. Taj novac je jeftiniji od svakog kredita, jer nema kamatu, nema sredstvo obezbeđenja i ne razvodnjava vlasništvo. Treba ga samo osloboditi.' },
      { kind: 'h2', text: 'Šta je obrtni kapital' },
      { kind: 'p', text: 'Neto obrtni kapital je razlika između kratkoročne imovine koja se vrti u poslu i kratkoročnih obaveza prema dobavljačima. U praktičnom obliku, za potrebe upravljanja gotovinom, računa se kao zalihe uvećane za potraživanja od kupaca i umanjene za obaveze prema dobavljačima. Sve troje su zapravo isto: novac koji je izašao iz kase i još se nije vratio, uvećan za novac koji je kod vas a pripada dobavljaču.' },
      { kind: 'h2', text: 'Ciklus konverzije gotovine' },
      { kind: 'p', text: 'Korisnija mera od samog iznosa je broj dana. Ciklus konverzije gotovine sabira prosečan broj dana naplate potraživanja i prosečan broj dana koliko roba stoji na zalihama, pa oduzima prosečan broj dana koliko vi plaćate dobavljaču. Rezultat govori koliko dana firma sopstvenim novcem finansira tuđi posao.' },
      { kind: 'p', text: 'Firma sa šest miliona evra prihoda naplaćuje u proseku za 75 dana, drži zalihe 60 dana, a dobavljačima plaća za 45. Ciklus je 90 dana. Uz dnevni promet od oko 16.400 evra, to znači da je oko 1,5 milion evra trajno vezano. Skraćenje ciklusa za petnaest dana oslobađa blizu 250.000 evra gotovine, jednokratno i bez ijednog razgovora sa bankom.' },
      { kind: 'h2', text: 'Gde se gotovina najbrže oslobađa' },
      { kind: 'p', text: 'Naplata je gotovo uvek najveća stavka i najbrža za popravku. Konkretno to znači da postoji imenovana osoba odgovorna za naplatu, da se kupac zove pre roka dospeća a ne posle, da su rokovi u ugovoru isti kao rokovi u fakturi, i da postoji pravilo kada se isporuka zaustavlja. Firme koje uvedu samo poslednje pravilo obično skrate naplatu za deset do dvadeset dana u roku od jednog kvartala.' },
      { kind: 'p', text: 'Zalihe se čiste po obrtu, ne po vrednosti. U svakom skladištu postoji grupa artikala koja čini mali deo prometa i veliki deo vezanog novca. Ta grupa se rasprodaje po nižoj ceni jednom, umesto da se drži godinama u očekivanju pune cene.' },
      { kind: 'p', text: 'Kod dobavljača se ne radi o odugovlačenju plaćanja, nego o usklađivanju rokova. Ako naplaćujete za 75 dana a plaćate za 45, razlika se finansira iz vaše kase. Dobavljači to često prihvate kada dobiju predvidiv raspored plaćanja umesto povremenog kašnjenja.' },
      { kind: 'h2', text: 'Koliko taj novac zapravo košta' },
      { kind: 'p', text: 'Ništa u ovome nije besplatno. Rabat za brzu naplatu smanjuje maržu. Rasprodaja spore robe knjiži gubitak. Pritisak na dobavljača ume da se vrati kroz lošije uslove nabavke ili niži prioritet u isporuci. Poređenje je jednostavno: ako kredit za obrtna sredstva košta osam odsto godišnje, onda rabat od dva odsto za plaćanje trideset dana ranije košta oko dvadeset četiri odsto na godišnjem nivou i skuplji je od kredita. Rabat od pola procenta je jeftiniji. Račun se radi po svakoj meri posebno, a ne paušalno.' },
      { kind: 'h2', text: 'Zašto to postaje pitanje i pri prodaji firme' },
      { kind: 'p', text: 'Kupac ne preuzima firmu praznu. On očekuje da uz posao dobije i normalan nivo obrtnog kapitala, a razlika između tog nivoa i stvarnog stanja na dan zatvaranja koriguje cenu. Firma koja je pred prodaju naglo naplatila sve i ispraznila zalihe ne dobija bolju cenu, jer se korekcija računa u odnosu na dvanaestomesečni prosek. Trajno kraći ciklus ipak vredi, i to dvostruko: oslobođena gotovina ostaje vlasniku, a viši novčani tok ulazi u procenu vrednosti.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Korporativne finansije: šta obuhvataju', to: 'insights/corporate-finance-advisory-explained' },
        { label: 'Finansiranje rasta: dokapitalizacija ili kredit', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'Normalizovana EBITDA i korekcije', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
        { label: 'Firma u blokadi ili dugovima', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
      ] },
      { kind: 'p', text: 'Prvi korak je izračunati sopstveni ciklus iz prošlogodišnjih izveštaja i videti koliko dana i koliko novca je u pitanju. To je posao od nekoliko sati i po pravilu daje veći iznos nego što vlasnici očekuju.' },
    ],
  },
  {
    slug: 'acquisition-finance-what-banks-require',
    date: '2026-09-07',
    title: 'Kredit za kupovinu firme: šta banke traže',
    description:
      'Kredit za akviziciju otplaćuje se iz novčanog toka kupljene firme. Koliko banke pozajmljuju, koliko sopstvenog novca traže i kako to određuje najvišu cenu.',
    keywords: [
      'kredit za kupovinu firme',
      'otkup firme',
      'akvizaciono finansiranje',
      'finansijski leveridž',
      'kredit za firmu doo',
      'kupovina firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-hefestos-capital.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Kupci retko plaćaju akviziciju u celosti sopstvenim novcem. Deo se pozajmljuje, a taj kredit se ne otplaćuje iz kupčevog postojećeg posla nego iz novčanog toka firme koja se kupuje. Zbog toga banka gleda metu, a ne kupčev entuzijazam, i zbog toga koliko banka pozajmi u praksi postavlja gornju granicu cene koju kupac može da ponudi.' },
      { kind: 'h2', text: 'Iz čega se kredit vraća' },
      { kind: 'p', text: 'Merilo je odnos neto duga i EBITDA ciljne firme posle transakcije. Banke u Srbiji za stabilna poslovanja sa predvidivim tokom po pravilu idu do dva i po ili tri puta EBITDA, izuzetno više kada postoji jako obezbeđenje ili kada je delatnost izrazito otporna. Uslovi se razlikuju od banke do banke i menjaju se sa tržištem, pa ovo treba shvatiti kao okvir za planiranje, a ne kao ponudu.' },
      { kind: 'p', text: 'Iznos određuje kako novčani tok izgleda u lošoj godini, ne u dobroj. Firma čija EBITDA u poslednje tri godine ide 900.000, 1.200.000 pa 800.000 evra neće biti kreditirana po prosečnih milion, nego bliže donjoj cifri. Kod izražene sezonalnosti ili koncentracije kupaca banka dodatno spušta iznos.' },
      { kind: 'h2', text: 'Koliko svog novca kupac mora da uloži' },
      { kind: 'p', text: 'Učešće sopstvenim kapitalom se najčešće kreće od trideset do pedeset odsto cene. Banka time proverava ozbiljnost i obezbeđuje sebi prostor da vrednost padne a kredit i dalje bude pokriven. Kupac koji traži finansiranje od devedeset odsto po pravilu čuje ne, bez obzira na kvalitet mete.' },
      { kind: 'h2', text: 'Obezbeđenje i jedna pravna prepreka' },
      { kind: 'p', text: 'Standardno se traži zaloga na udelima koji se kupuju, hipoteka na nepokretnostima, cesija potraživanja i lično jemstvo kupca. Postoji i prepreka koju kupci često otkriju prekasno: pravila o finansijskoj pomoći ograničavaju mogućnost da ciljna firma svojom imovinom obezbeđuje kredit uzet za kupovinu sopstvenih udela. Struktura se rešava, ali uz advokate i pre nego što se potpiše pismo o namerama, jer utiče na to koliko banka uopšte može da pozajmi.' },
      { kind: 'h2', text: 'Kovenanti koji dolaze uz kredit' },
      { kind: 'ul', items: [
        'Odnos neto duga i EBITDA koji ne sme da pređe dogovorenu granicu, meren kvartalno.',
        'Pokriće otplate iz novčanog toka, obično uz zahtev da tok bude bar dvadeset do trideset odsto veći od rate.',
        'Ograničenje isplate dobiti vlasnicima dok se kredit ne spusti ispod dogovorenog nivoa.',
        'Obaveza dostavljanja izveštaja u roku, često mesečno prvih godinu dana.',
        'Saglasnost banke za nova zaduženja, dalje akvizicije i veća ulaganja.',
      ] },
      { kind: 'p', text: 'Prekršen kovenant ne znači automatski da kredit dospeva, ali daje banci pravo da traži izmenu uslova. Zato se granice pregovaraju sa rezervom u odnosu na plan, a ne tik uz njega.' },
      { kind: 'h2', text: 'Kako to određuje najvišu cenu' },
      { kind: 'p', text: 'Meta ima EBITDA od 800.000 evra. Banka pristaje na tri puta, dakle 2,4 miliona kredita. Kupac raspolaže sa 1,6 miliona sopstvenih sredstava. Najviša cena je četiri miliona, što je pet puta EBITDA. Ako prodavac traži šest puta, odnosno 4,8 miliona, razlika od 800.000 mora da dođe iz dodatnog kapitala kupca, iz pozajmice prodavca ili iz odloženog plaćanja. Ako nijedno nije moguće, posla nema, bez obzira na to koliko se strane slažu oko kvaliteta firme.' },
      { kind: 'h2', text: 'Pozajmica prodavca kao most' },
      { kind: 'p', text: 'Kada banka i kupčev kapital ne pokriju cenu, prodavac često finansira deo tako što ostavi iznos da mu se isplati kroz dve do tri godine. Ta pozajmica je podređena bankarskom kreditu, što znači da se naplaćuje tek posle njega, pa nosi viši rizik i po pravilu višu kamatu. Za prodavca je to i signal poverenja u posao koji prodaje, a kupcu popunjava rupu u finansiranju.' },
      { kind: 'h2', text: 'Šta pripremiti pre razgovora sa bankom' },
      { kind: 'p', text: 'Banka traži finansijske izveštaje mete za tri godine, normalizovanu EBITDA sa objašnjenim korekcijama, projekciju za tri do pet godina koja pokazuje otplatu, nalaze dubinske analize i nacrt ugovora o kupoprodaji. Razgovor bez tog materijala gubi nedelje, a u transakciji sa rokovima to je skupo. Dobra praksa je paralelno voditi razgovor sa dve ili tri banke, jer se uslovi razlikuju više nego što kupci očekuju.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kako kupiti firmu: proces akvizicije', to: 'insights/how-to-buy-a-company-acquisition-process' },
        { label: 'Normalizovana EBITDA i korekcije', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
        { label: 'Finansiranje rasta: dokapitalizacija ili kredit', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'Naše usluge', to: 'services' },
      ] },
      { kind: 'p', text: 'Ovo je opšti prikaz tržišne prakse, a ne pravni ili poreski savet; struktura obezbeđenja i pravila o finansijskoj pomoći traže proveru advokata u svakoj konkretnoj transakciji. Ako razmišljate o kupovini, prvi korak je izračunati koliko finansiranje uopšte dozvoljava, jer to određuje u kom rasponu cena ima smisla pregovarati.' },
    ],
  },
  {
    slug: 'buying-out-of-bankruptcy-what-you-get',
    date: '2026-09-11',
    title: 'Kupovina iz stečaja: šta kupac zaista dobija',
    description:
      'Zašto je cena u stečaju niža, šta se kupuje a šta ne, kako teče nadmetanje i koje provere kupac mora da obavi pre nego što uplati depozit.',
    keywords: [
      'kupovina firme u stečaju',
      'prodaja imovine u stečaju',
      'otkup firme u blokadi',
      'stečajni dužnik',
      'javno nadmetanje',
      'kupovina imovine',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-osnivaci-doo.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Prodaje u stečaju privlače kupce obećanjem niske cene. Cena jeste niža, ali iz razloga koji se mogu nabrojati, a upravo ti razlozi čine celu temu. Kupac koji ih razume pravi dobar posao. Kupac koji gleda samo procenu vrednosti i početnu cenu često kupi problem koji je skuplji od uštede.' },
      { kind: 'h2', text: 'Dve različite stvari koje se zovu istim imenom' },
      { kind: 'p', text: 'U najvećem broju slučajeva u stečaju se prodaje imovina, ne firma. Kupuju se nepokretnosti, oprema, zalihe, ponekad poslovna celina kao skup stvari koje zajedno mogu da rade. Pravno lice ostaje u stečaju i na kraju se briše. Kupac ne postaje vlasnik dužnika, pa ne preuzima njegove dugove, ali ne dobija ni ono što je uz to pravno lice bilo vezano: ugovore, licence, istoriju poslovanja, poreski položaj.' },
      { kind: 'p', text: 'Preuzimanje samog privrednog društva iz stečaja moguće je kroz plan reorganizacije, gde se dugovi restrukturiraju a firma nastavlja da postoji. To je drugačiji postupak, sa drugačijim rokovima i drugačijim rizicima, i po pravilu se pokreće pre nego što stečaj uđe u fazu unovčenja imovine. Mešanje ta dva puta je najčešća greška u prvom razgovoru.' },
      { kind: 'h2', text: 'Šta kupac ne dobija' },
      { kind: 'p', text: 'Ne dobija garancije. U redovnoj transakciji prodavac izjavljuje da su knjige tačne, da nema skrivenih obaveza i da oprema radi, a ako nije tako, kupac ima pravo na naknadu. U stečaju toga nema. Kupuje se u zatečenom stanju, a stečajni upravnik ne odgovara za svojstva onoga što prodaje. Sav rizik provere je na kupcu, i to je glavni razlog zašto je cena niža.' },
      { kind: 'p', text: 'Praktična posledica je da se ceo posao dubinske analize obavlja pre nadmetanja, o sopstvenom trošku, bez ikakve izvesnosti da ćete uopšte biti najbolji ponuđač. Kupci koji to preskoče zato što je „ionako jeftino" najčešće i plate razliku kasnije.' },
      { kind: 'h2', text: 'Kako teče prodaja' },
      { kind: 'p', text: 'Prodaja se najčešće sprovodi javnim nadmetanjem ili prikupljanjem ponuda, uz oglas i unapred određenu početnu cenu. Za učešće se uplaćuje depozit, a rok za uplatu ostatka cene je kratak i meri se danima ili nedeljama, ne mesecima. O uslovima ugovora se ne pregovara; tekst je unapred određen i isti za sve. Ako prva prodaja ne uspe, sledi nova, obično sa nižom početnom cenom.' },
      { kind: 'p', text: 'Ta dinamika isključuje kupce koji bi se finansirali kreditom, jer banka ne stiže da obradi zahtev u tom roku, a nema ni redovnog obezbeđenja pre nego što kupac postane vlasnik. Kupci iz stečaja po pravilu plaćaju sopstvenim sredstvima, što dodatno smanjuje broj ponuđača i drži cenu nisko.' },
      { kind: 'h2', text: 'Šta proveriti pre uplate depozita' },
      { kind: 'ul', items: [
        'Tereti na imovini i da li se prodajom brišu. Ovo je prvo pitanje za advokata i od njega zavisi sve ostalo.',
        'Da li je imovina u državini stečajnog dužnika ili je drži neko treći, i šta je potrebno da se u posed stupi.',
        'Zakupci u objektu, uslovi njihovih ugovora i da li obavezuju kupca.',
        'Uknjižba, pristupni put, i da li je izgrađeno stanje usklađeno sa dokumentacijom.',
        'Dozvole vezane za delatnost i da li se uopšte prenose na kupca ili se pribavljaju iznova.',
        'Stanje zemljišta kod proizvodnih lokacija, jer trošak sanacije ume da prevaziđe cenu imovine.',
        'Zaposleni, ako se kupuje poslovna celina koja radi, i šta se dešava sa njihovim pravima.',
      ] },
      { kind: 'h2', text: 'Zašto cena odstupa od procene' },
      { kind: 'p', text: 'Procena u stečaju je polazna osnova za oglas, ne merilo tržišne vrednosti. Na nju deluju tri stvari koje je snižavaju: prodaja mora da se završi u roku, kupac ne dobija nikakvu zaštitu, a krug ponuđača je uzak jer traži gotovinu i poznavanje baš te imovine. Kod specijalizovane opreme ili lokacija bez alternativne namene razlika ume da bude velika. Kod likvidne imovine, kao što su poslovni prostor u centru grada ili vozni park, razlika je mnogo manja nego što kupci očekuju.' },
      { kind: 'h2', text: 'Kada ovo ima smisla' },
      { kind: 'p', text: 'Najbolji kupac u stečaju je onaj iz iste delatnosti, koji zna šta ta oprema radi, ume da proceni njeno stanje pogledom i ima gde da je upotrebi od prvog dana. Za njega je popust stvarna zarada. Kupovina kao finansijska špekulacija, bez plana upotrebe i bez poznavanja imovine, znatno je rizičnija, jer je preprodaja u istom krugu kupaca po pravilu spora.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kako kupiti firmu: proces akvizicije', to: 'insights/how-to-buy-a-company-acquisition-process' },
        { label: 'Kredit za kupovinu firme', to: 'insights/acquisition-finance-what-banks-require' },
        { label: 'Firma u blokadi ili dugovima', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
        { label: 'Naše usluge', to: 'services' },
      ] },
      { kind: 'p', text: 'Ovaj tekst opisuje tržišnu praksu i nije pravni savet. Pitanja tereta, državine i prenosa dozvola rešavaju se sa advokatom na konkretnom predmetu, pre nadmetanja. Ako razmatrate kupovinu iz stečaja, korisno je pre oglasa proveriti da li vam ta imovina uopšte rešava problem koji imate, jer posle uplate depozita povratka nema.' },
    ],
  },
  {
    slug: 'fund-or-strategic-buyer-what-differs',
    date: '2026-09-18',
    title: 'Fond ili strateški kupac: šta se stvarno razlikuje',
    description:
      'Kada stignu dve ponude, razlika je retko samo u ceni. Šta svaki kupac traži od vlasnika posle prodaje i šta radi sa firmom.',
    keywords: [
      'private equity',
      'private equity šta je',
      'investicioni fond kupovina firme',
      'strateški kupac',
      'prodaja većinskog udela',
      'prodaja firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-osnivaci-doo.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Kada u procesu prodaje stignu dve ozbiljne ponude, jedna od strateškog kupca a druga od investicionog fonda, vlasnici ih po navici porede po iznosu. Iznos je najmanje zanimljiv deo. Ono što se stvarno razlikuje je šta se od vlasnika traži posle potpisa, šta se dešava sa firmom i sa ljudima, i koliko je verovatno da će posao uopšte biti zatvoren.' },
      { kind: 'h2', text: 'Ko su ta dva kupca' },
      { kind: 'p', text: 'Strateški kupac posluje u istoj ili srodnoj delatnosti. Kupuje da bi nešto dobio za svoj postojeći posao: tržište, proizvod, proizvodni kapacitet, tim, kupce. Firmu zadržava trajno i najčešće je spaja sa svojim poslovanjem.' },
      { kind: 'p', text: 'Investicioni fond, ono što se u pretrazi najčešće traži kao private equity, kupuje da bi prodao. Njegov posao je da u roku od tri do sedam godina poveća vrednost firme i izađe, bilo prodajom strateškom kupcu bilo drugom fondu. Fond ne vodi firmu iz dana u dan; postavlja ciljeve, izveštavanje i kapital, a poslovanje ostaje na menadžmentu.' },
      { kind: 'h2', text: 'Zašto se cene razlikuju' },
      { kind: 'p', text: 'Strateški kupac ume da plati više, jer u računicu unosi ono što tek nastaje spajanjem: zajednička nabavka, jedna administracija, ukrštena prodaja istim kupcima. Deo te koristi je spreman da podeli sa prodavcem. Fond nema šta da spoji, pa računa isključivo prinos na uloženo, i ne plaća unapred vrednost koju tek treba da stvori.' },
      { kind: 'p', text: 'To ne znači da strateški uvek daje bolju ponudu. Fondovi imaju obezbeđen kapital, odlučuju brže i češće plaćaju ceo iznos u gotovini na zatvaranju, dok strateški kupci češće nude odloženo plaćanje, earn-out ili razmenu za sopstvene udele.' },
      { kind: 'h2', text: 'Šta se traži od vlasnika posle prodaje' },
      { kind: 'p', text: 'Ovo je razlika koju vlasnici najkasnije uoče, a najviše ih pogađa. Strateški kupac obično traži prelazni period od šest meseci do godinu dana, koliko da se prenesu odnosi i znanje, i posle toga vlasnik izlazi u potpunosti.' },
      { kind: 'p', text: 'Fond po pravilu traži suprotno. Očekuje da vlasnik ostane da vodi firmu tri do pet godina i da zadrži manjinski udeo, često deset do dvadeset odsto, koji se prodaje tek pri izlasku fonda. Za vlasnika koji je umoran to je loša vest. Za vlasnika koji je u pedesetim i veruje u posao to ume da bude bolji ukupan ishod, jer se taj zadržani udeo prodaje po višoj vrednosti nego danas.' },
      { kind: 'h2', text: 'Šta se dešava sa firmom' },
      { kind: 'p', text: 'Strateški kupac integriše. Ime brenda vremenom nestaje ili postaje deo njegovog, sistemi se menjaju, a pozicije koje se dupliraju se ukidaju. Za zaposlene u administraciji to je konkretan rizik, i vlasnici kojima je stalo do ljudi treba to da otvore u pregovorima, a ne posle.' },
      { kind: 'p', text: 'Fond zadržava firmu samostalnom, jer je prodaje kao celinu. Ime i tim po pravilu ostaju. Zauzvrat dolazi ono što firme koje vodi vlasnik ne poznaju: mesečno izveštavanje sa rokom, poslovni plan koji se brani, bord koji se sastaje, kovenanti prema banci i jasan plan izlaska od prvog dana.' },
      { kind: 'h2', text: 'Izvesnost zatvaranja i poverljivost' },
      { kind: 'p', text: 'Fond ima novac i tim koji ništa drugo i ne radi, pa proces vodi brzo i predvidivo, ali ponudu često uslovljava bankarskim finansiranjem. Strateški kupac ne mora da se zadužuje, ali odlučuje sporije, traži odobrenja svog borda ili matične kuće, a ako je iz iste delatnosti, dubinska analiza znači da konkurent dobija uvid u vaše kupce, marže i ugovore. Ako posao propadne, ta informacija ostaje kod njega. Zato se sa strateškim kupcem najosetljiviji podaci otvaraju poslednji i tek uz obavezujuću ponudu.' },
      { kind: 'h2', text: 'Pitanje koje presuđuje' },
      { kind: 'p', text: 'Ne koji kupac daje više, nego šta vlasnik želi da radi naredne tri godine. Ko hoće da izađe i da se time završi, bira strateškog. Ko je spreman da još jednom prođe kroz rast, ali sa manjim rizikom i sa kapitalom iza sebe, sa fondom najčešće ukupno zaradi više. Dobro vođen proces dovodi oba tipa kupca za isti sto, upravo zato da bi ta odluka bila stvarna, a ne posledica toga ko se prvi javio.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kako prodati firmu: procedura i tok procesa', to: 'insights/how-to-sell-a-company' },
        { label: 'Earn-out klauzule', to: 'insights/earn-outs-explained' },
        { label: 'Ugovor o prodaji udela u doo', to: 'insights/sale-agreement-warranties-escrow-price-adjustments' },
        { label: 'Pregled tržišta M&A', to: 'insights/ma-market-review-h1-2026' },
      ] },
      { kind: 'p', text: 'Ako već imate ponudu na stolu, korisno je pre odgovora videti kako izgleda druga vrsta kupca za istu firmu. Taj pogled ne obavezuje ni na šta, a menja pregovaračku poziciju više nego bilo koji argument o ceni.' },
    ],
  },
  {
    slug: 'company-account-frozen-what-happens-next',
    date: '2026-09-21',
    title: 'Firma u blokadi: šta se dešava i koliko vremena imate',
    description:
      'Kako blokada računa praktično radi, kako da proverite ko je i zbog čega blokirao, šta se dešava sa platama i dobavljačima, i koliko vremena realno ostaje.',
    keywords: [
      'firma u blokadi šta dalje',
      'blokada računa firme',
      'izlazak iz blokade',
      'prinudna naplata',
      'koliko dugo firma može biti u blokadi',
      'firma u blokadi provera',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-akcije.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Blokada računa je posledica, ne uzrok. Neko je pokrenuo prinudnu naplatu i od tog trenutka firma više ne raspolaže sopstvenim novcem. Vlasnici se tada najčešće bave pitanjem kako da se blokada skine, a korisnije je prvo razumeti kako mehanizam radi, jer od toga zavisi šta se uopšte može uraditi i koliko vremena stvarno ostaje.' },
      { kind: 'h2', text: 'Šta blokada praktično znači' },
      { kind: 'p', text: 'Sve što stigne na račun odlazi na namirenje, redosledom koji je propisan, a ne po vašem izboru. Ne možete da platite dobavljača koji vam je ključan, ne možete da izmirite obavezu koja vam je poslovno najvažnija, i ne možete da odlučite šta ide prvo. Priliv se troši na ono što je u redu čekanja. Firma i dalje posluje, izdaje fakture i naplaćuje, ali taj novac prolazi kroz račun i nestaje.' },
      { kind: 'p', text: 'Blokada je javna. Narodna banka Srbije vodi registar prinudne naplate i svako može da proveri da li je neka firma blokirana, koliki je iznos i koliko dana traje. To znači da vaši kupci, dobavljači i banke to vide istog trenutka kada i vi. U praksi se ta informacija proširi brže nego što vlasnici očekuju, i upravo tu počinje stvarna šteta.' },
      { kind: 'h2', text: 'Prvo što treba utvrditi' },
      { kind: 'p', text: 'Pre bilo kakve akcije treba znati ko je blokirao, po kom osnovu i koliki je tačan iznos. Razlika je velika. Blokada po osnovu jedne sporne fakture od dvadeset hiljada evra rešava se drugačije od blokade po osnovu poreskog rešenja ili dospelog kredita sa sredstvom obezbeđenja. Isto tako treba proveriti ima li više osnova u redu čekanja, jer skidanje prvog ne znači ništa ako iza njega stoje još tri.' },
      { kind: 'p', text: 'Ako je osnov sporan, postoje pravni putevi da se izvršenje ospori, ali oni traju, a blokada za to vreme traje sa njima. Odluka da se ide u spor umesto u nagodbu donosi se sa advokatom i sa jasnom računicom koliko firma može da izdrži.' },
      { kind: 'h2', text: 'Plate, porezi i zaposleni' },
      { kind: 'p', text: 'Isplata zarada i pripadajućih poreza i doprinosa ima svoje mesto u propisanom redosledu namirenja, pa se plate u blokadi po pravilu mogu isplaćivati, ali ne uvek onako i onim tempom kako je firma navikla. Tačan redosled i uslovi su propisani i to je pitanje za advokata ili računovođu na konkretnom slučaju, jer greška ovde stvara novu obavezu umesto da reši postojeću.' },
      { kind: 'p', text: 'Nezavisno od pravila, ljudi odlaze. Zaposleni saznaju za blokadu odmah, jer se vidi na isplati, i najbolji među njima imaju gde da odu. Odliv ključnih ljudi je gubitak koji se posle ne nadoknađuje novcem i po pravilu je trajniji od samog duga.' },
      { kind: 'h2', text: 'Koliko vremena realno imate' },
      { kind: 'p', text: 'Postoji zakonski rok posle kog neprekidna blokada vodi u prinudnu likvidaciju, i taj rok treba proveriti za konkretnu situaciju. Ali on je za većinu firmi teorijski, jer poslovni sat radi mnogo brže od pravnog.' },
      { kind: 'p', text: 'U prvih nekoliko nedelja dobavljači prelaze na plaćanje unapred ili prekidaju isporuku. U drugom mesecu kupci počinju da traže alternativu, jer ih neizvesnost isporuke košta više od promene dobavljača. Negde u tom periodu odlaze prvi ljudi. Firma koja bi pravno mogla da izdrži godinama praktično gubi poslovanje za jedan do dva kvartala. Zato se računica ne pravi prema zakonskom roku nego prema tome koliko dugo vaši kupci i dobavljači ostaju uz vas.' },
      { kind: 'h2', text: 'Šta se može uraditi dok blokada traje' },
      { kind: 'ul', items: [
        'Nagodba sa poveriocem koji je pokrenuo naplatu, najčešće kroz plan otplate uz obustavu izvršenja. Ovo je najbrži put i vredi ga pokušati pre svega ostalog.',
        'Prodaja imovine koja nije neophodna za poslovanje, radi jednokratnog namirenja. Traži saglasnost i pažljivu strukturu, ali je često jedini izvor gotovine koji postoji.',
        'Kompenzacija i ustupanje potraživanja tamo gde postoji uzajamni dug, čime se obaveze smanjuju bez prolaska novca kroz blokiran račun.',
        'Ulazak partnera ili dokapitalizacija, ako postoji neko ko veruje u posao i spreman je da uđe u situaciju kakva jeste.',
      ] },
      { kind: 'p', text: 'Ono što po pravilu ne radi je novi kredit. Banke ne odobravaju finansiranje firmi u blokadi, a ponude koje se pojave pod imenom „kredit za izlazak iz blokade" dolaze uz uslove koji problem odlažu i uvećavaju. Ne radi dugoročno ni preusmeravanje posla na povezanu firmu, jer nosi sopstvene pravne posledice i po pravilu otežava svako kasnije rešenje.' },
      { kind: 'h2', text: 'Kada je vreme za drugačiji razgovor' },
      { kind: 'p', text: 'Ako blokada traje duže od dva meseca, ako iza prvog osnova stoje novi, ili ako je iznos veći od onoga što posao može da stvori u godini dana, pitanje više nije kako izaći iz blokade nego šta uraditi sa firmom dok još ima šta da se prodaje. O tim opcijama, od refinansiranja i delimične prodaje do reorganizacije, pisali smo posebno.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Firma u blokadi ili dugovima: restrukturiranje ili prodaja', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
        { label: 'Obrtni kapital kao izvor gotovine', to: 'insights/working-capital-as-a-source-of-cash' },
        { label: 'Kupovina iz stečaja', to: 'insights/buying-out-of-bankruptcy-what-you-get' },
        { label: 'Naše usluge', to: 'services' },
      ] },
      { kind: 'p', text: 'Ovaj tekst opisuje kako stvari teku u praksi i nije pravni savet. Osnov izvršenja, redosled namirenja i rokovi proveravaju se sa advokatom na konkretnom predmetu. Ako je firma u blokadi, najkorisnije je u prvoj nedelji utvrditi ko su svi poverioci u redu čekanja i koliko vremena imate, jer se sve ostalo odlučuje na osnovu ta dva podatka.' },
    ],
  },
  {
    slug: 'collecting-debt-from-a-distressed-company',
    date: '2026-09-28',
    title: 'Kako naplatiti dug od firme u blokadi ili stečaju',
    description:
      'Šta se realno može naplatiti od dužnika u blokadi ili stečaju, koliko to potraživanje vredi i kada prestati trošiti na naplatu.',
    keywords: [
      'kako naplatiti dug od firme',
      'kako naplatiti dug od firme u blokadi',
      'kako naplatiti dug od firme u stečaju',
      'nenaplativa potraživanja',
      'otpis potraživanja',
      'naplata potraživanja',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-restrukturiranje.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Kupac je prestao da plaća i iznos je dovoljno veliki da vam smeta. Pitanje koje se prvo postavlja je kako naplatiti, ali korisnije je pitati koliko to potraživanje uopšte vredi i koliko novca i vremena ima smisla uložiti u naplatu. Odgovor se razlikuje u zavisnosti od toga u kakvom je stanju dužnik, i to se utvrđuje za pola sata, besplatno.' },
      { kind: 'h2', text: 'Prvo utvrdite u kakvom je stanju dužnik' },
      { kind: 'p', text: 'Registar prinudne naplate Narodne banke Srbije pokazuje da li je firma u blokadi, koliki je iznos i koliko dana traje. Registar Agencije za privredne registre pokazuje da li je nad njom otvoren stečaj ili likvidacija i ko je zastupa. Oba su javna. Iz ta dva podatka izvlači se skoro sve ostalo: firma koja je u blokadi tri dana je drugačiji slučaj od firme koja je u blokadi osam meseci, a firma u stečaju je treći slučaj u kome važe sasvim druga pravila.' },
      { kind: 'p', text: 'Ako blokada traje dugo i iznos raste, verovatnoća da ćete biti naplaćeni opada svakog meseca, bez obzira na to koliko je vaše potraživanje nesporno.' },
      { kind: 'h2', text: 'Kada je dužnik u blokadi' },
      { kind: 'p', text: 'Pokretanjem izvršenja vaše potraživanje ulazi u red čekanja. Sve što stigne na račun dužnika troši se redosledom koji je propisan, a ne po vašem izboru. Praktično to znači da vaša naplata zavisi od dve stvari: koliko ima poverilaca ispred vas i da li dužnik uopšte još ima priliv. Firma koja je blokirana ali i dalje radi i fakturiše naplaćuje se postepeno. Firma koja je stala nema iz čega da plati nikome.' },
      { kind: 'p', text: 'Zbog toga je u ovoj fazi nagodba često bolja od izvršenja. Dužnik koji vidi mogućnost da nastavi posao pre će pristati na plan otplate ili na kompenzaciju nego da gleda kako mu sve ide u red čekanja. Nagodba uz obezbeđenje, na primer menicu ili zalogu, daje bolji ishod od mesta u redu.' },
      { kind: 'h2', text: 'Kada je dužnik u stečaju' },
      { kind: 'p', text: 'Ovde se očekivanja menjaju iz osnova. Potraživanje se prijavljuje u roku i razvrstava se u isplatni red prema vrsti. Poverioci sa sredstvom obezbeđenja, hipotekom ili zalogom, namiruju se iz te imovine. Dobavljači bez obezbeđenja po pravilu stoje daleko iza njih i naplaćuju mali deo, a nezavisno od toga naplata traje godinama.' },
      { kind: 'p', text: 'Rok za prijavu potraživanja je strog i njegov propust se ne popravlja. To je jedina stvar u ovom tekstu kod koje se ne čeka i ne razmišlja, nego se odmah ide kod advokata. Sve ostalo trpi nedelju dana, ovo ne.' },
      { kind: 'h2', text: 'Koliko to potraživanje vredi' },
      { kind: 'p', text: 'Potraživanje od firme u blokadi ili stečaju u knjigama stoji u punom iznosu, a vredi delić toga. Postoji i tržište za takva potraživanja, kroz ustupanje uz diskont, i cena na njemu je najiskrenija procena koju možete dobiti. Ako vam neko za potraživanje od sto hiljada evra nudi petnaest, to je poruka o tome kakav je stvaran izgled naplate, čak i ako ponudu odbijete.' },
      { kind: 'p', text: 'Odluka je poslovna, ne emotivna. Naplata u sudskom postupku nosi troškove advokata, takse i godine, a rezultat je neizvestan. Ustupanje daje manji iznos odmah i oslobađa vreme ljudi koji bi se time bavili.' },
      { kind: 'h2', text: 'Kada prestati trošiti na naplatu' },
      { kind: 'p', text: 'Pravilo koje se lako primenjuje: kada očekivani trošak naplate pređe realno očekivanu naplatu, postupak se zatvara. Tome treba dodati i vreme sopstvenih ljudi, koje se retko računa a nije besplatno. Potraživanja se posle toga otpisuju, uz uslove koje propisuju računovodstvena i poreska pravila, i tu vredi proveriti šta je potrebno da bi otpis bio poreski priznat, jer se to često sazna prekasno. Pazite i na zastarelost, jer potraživanje koje zastari gubi svaku vrednost, uključujući i onu prodajnu.' },
      { kind: 'h2', text: 'Kako se ovo sprečava' },
      { kind: 'ul', items: [
        'Provera registra prinudne naplate pre nego što se kupcu odobri odloženo plaćanje, i povremeno kod postojećih kupaca.',
        'Limit izloženosti po kupcu, izražen u iznosu, koji se ne prelazi bez odluke.',
        'Pravilo kada se isporuka zaustavlja, zapisano i primenjeno bez izuzetaka.',
        'Sredstva obezbeđenja kod većih kupaca, menica ili avans, ugovorena dok je odnos dobar.',
      ] },
      { kind: 'p', text: 'Najskuplja greška je nastavljanje isporuke kupcu koji kasni, u nadi da će naplata doći kada mu krene. Tada se malo potraživanje pretvara u veliko.' },
      { kind: 'h2', text: 'Kada ovo postaje vaš problem' },
      { kind: 'p', text: 'Ako jedan kupac čini više od petine vaših potraživanja i uđe u blokadu, to više nije pitanje naplate nego pitanje vaše likvidnosti. U tom trenutku se računa koliko vaša firma može da izdrži bez tog novca i šta se menja u planu, a razgovor prelazi sa naplate na upravljanje sopstvenim novčanim tokom.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Firma u blokadi: šta se dešava i koliko vremena imate', to: 'insights/company-account-frozen-what-happens-next' },
        { label: 'Obrtni kapital kao izvor gotovine', to: 'insights/working-capital-as-a-source-of-cash' },
        { label: 'Kupovina iz stečaja', to: 'insights/buying-out-of-bankruptcy-what-you-get' },
        { label: 'Firma u blokadi ili dugovima: restrukturiranje ili prodaja', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
      ] },
      { kind: 'p', text: 'Ovaj tekst opisuje praksu i nije pravni savet. Rokovi za prijavu potraživanja, isplatni redovi i uslovi otpisa proveravaju se sa advokatom i računovođom na konkretnom slučaju. Ako je izloženost prema jednom kupcu dovoljno velika da vam menja plan, korisno je što ranije izračunati šta se dešava ako od tog novca ne bude ništa.' },
    ],
  },
  {
    slug: 'closing-a-company-or-selling-it',
    date: '2026-10-08',
    title: 'Gašenje firme ili prodaja: šta se više isplati',
    description:
      'Likvidacijom se unovčava imovina po najnižim cenama, a prodajom i sve ostalo što firma ima. Kako uporediti ta dva ishoda pre nego što se odluka donese.',
    keywords: [
      'gašenje firme',
      'likvidacija doo',
      'zatvaranje firme',
      'gašenje firme u blokadi',
      'likvidacija doo cena',
      'prodaja firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-pgp-legal.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Odluka da se firma ugasi retko se donosi iz finansijskih razloga. Vlasnik je umoran, nema ko da nastavi, posao se smanjio ili se promenila delatnost. Likvidacija deluje kao uredan kraj, i često se krene u nju a da se nijednom nije proverilo da li bi neko tu firmu kupio. Ta provera traje dve do tri nedelje i ne košta ništa, a razlika u ishodu zna da bude višestruka.' },
      { kind: 'h2', text: 'Šta se dobija likvidacijom' },
      { kind: 'p', text: 'U likvidaciji se imovina rasprodaje pojedinačno, potraživanja naplaćuju ili otpisuju, obaveze izmiruju, a vlasniku pripada ono što ostane. Oprema se prodaje po cenama korišćene opreme, a ne po knjigovodstvenoj vrednosti. Zalihe idu uz popust jer se prodaju pod rokom. Postupak ima svoje troškove i traje mesecima.' },
      { kind: 'p', text: 'Ključno je ono što se u likvidaciji ne naplaćuje uopšte. Baza kupaca, ugovori, ime, obučeni ljudi, pozicija kod dobavljača, dozvole. Sve ono zbog čega firma zarađuje nestaje bez ijednog dinara, jer se prodaju stvari, a ne poslovanje.' },
      { kind: 'h2', text: 'Šta se dobija prodajom' },
      { kind: 'p', text: 'Kupac ne plaća imovinu nego zaradu koju ta imovina stvara zajedno sa svim ostalim. Zato i mala firma sa skromnom imovinom, ako ima stabilne kupce i urednu dobit, vredi višestruko više nego zbir svojih stvari.' },
      { kind: 'p', text: 'Uzmimo firmu sa 200.000 evra godišnje dobiti pre kamata, poreza i amortizacije. Oprema joj je u knjigama 150.000, zalihe 100.000, potraživanja 200.000, a obaveze prema dobavljačima 180.000. U likvidaciji se oprema realno proda za oko 60.000, zalihe za 50.000, naplati se možda 170.000 potraživanja, isplati 180.000 obaveza i potroši oko 15.000 na sam postupak. Vlasniku ostaje blizu 85.000 evra.' },
      { kind: 'p', text: 'Ista firma prodata po multiplikatoru četiri na istu dobit daje vrednost preduzeća od 800.000 evra. I posle korekcija za neto dug i obrtni kapital, vlasnik izlazi sa iznosom koji se meri stotinama hiljada, a ne desetinama. Razlika nije u pregovaračkoj veštini nego u tome šta se uopšte prodaje.' },
      { kind: 'h2', text: 'Kada prodaja stvarno nije moguća' },
      { kind: 'p', text: 'Ima slučajeva u kojima je likvidacija ispravan odgovor i nema smisla gubiti vreme. Firma u kojoj sav posao visi o vlasniku lično, pa sa njim i odlazi, nema šta da se prenese. Isto važi kada je dozvola ili licenca vezana za osobu, kada je tržište nestalo, ili kada firma godinama posluje sa gubitkom bez vidljivog načina da se to promeni. U tim situacijama pitanje je samo kako ugasiti firmu uz najmanji trošak i u najkraćem roku.' },
      { kind: 'h2', text: 'Ako je firma u blokadi' },
      { kind: 'p', text: 'Ovde se put razdvaja. Dobrovoljna likvidacija pretpostavlja da firma može da izmiri sve obaveze. Firma koja to ne može ne gasi se likvidacijom nego ide drugim postupkom, a pokušaj da se ipak ide prečicom stvara odgovornost za one koji su odlučivali. To je pitanje koje ide advokatu pre bilo kakvog podneska. Vredi znati i da blokirana firma koja i dalje ima kupce i opremu ponekad ima bolji ishod kroz prodaju poslovne celine nego kroz bilo koji oblik gašenja.' },
      { kind: 'h2', text: 'Šta se može prodati kada cela firma ne može' },
      { kind: 'p', text: 'Između prodaje cele firme i likvidacije postoji prostor koji vlasnici često previde. Baza kupaca sa ugovorima ima vrednost za konkurenta u istoj delatnosti. Oprema koja radi kao celina vredi više od pojedinačnih mašina. Zakup dobre lokacije se prenosi. Tim koji je uigran ume da bude razlog da neko kupi, i kada ne kupuje ništa drugo. Svaka od tih prodaja donosi više od rasprodaje u likvidaciji.' },
      { kind: 'h2', text: 'Redosled koji čuva novac' },
      { kind: 'p', text: 'Prvo se proveri da li firma ima kupca i po kojoj ceni, pa se tek onda odlučuje. Obrnut redosled ne postoji, jer je likvidacija nepovratna, a posao umire dok se razmišlja: ljudi odlaze, kupci nalaze druge, a ono što je imalo vrednost nestaje za nekoliko meseci. Ako se ispostavi da kupca nema, ništa nije izgubljeno osim nekoliko nedelja, a odluka o gašenju se donosi sa mirnom savešću.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kako proceniti vrednost firme', to: 'insights/how-to-value-a-business' },
        { label: 'Kako prodati firmu: procedura i tok procesa', to: 'insights/how-to-sell-a-company' },
        { label: 'Prodaja porodične firme: nasleđivanje i tranzicija', to: 'insights/selling-a-family-business' },
        { label: 'Firma u blokadi ili dugovima', to: 'insights/restructuring-or-selling-a-company-under-pressure' },
      ] },
      { kind: 'p', text: 'Ovaj tekst poredi poslovne ishode i nije pravni ni poreski savet; postupak likvidacije, uslovi i poreske posledice proveravaju se sa advokatom i računovođom. Ako razmišljate o gašenju, najjeftinije što možete da uradite je da pre toga saznate koliko firma vredi nekom drugom.' },
      { kind: 'p', text: 'Kako izgleda prodaja kada je ona bolja opcija, od pripreme do registracije u APR, opisuje stranica [prodaja firme u Srbiji](prodaja-firme).' },
    ],
  },
  {
    slug: 'letter-of-intent-what-binds-you',
    date: '2026-10-21',
    title: 'Pismo o namerama: šta obavezuje a šta ne',
    description:
      'Koje odredbe pisma o namerama stvarno obavezuju, zašto je ekskluzivitet najskuplja stvar koju prodavac daje, i šta mora da uđe u tekst pre potpisa.',
    keywords: [
      'pismo o namerama',
      'pismo o namerama primer',
      'LOI',
      'ekskluzivitet',
      'neobavezujuća ponuda',
      'prodaja firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-pgp-legal.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Pismo o namerama stiže posle prvih razgovora i izgleda kao formalnost. Piše da nije obavezujuće, pa se čita površno i potpisuje brzo, u želji da se posao pomeri napred. U stvarnosti to je dokument koji postavlja pravila celog procesa koji sledi, a neki njegovi delovi obavezuju potpuno.' },
      { kind: 'h2', text: 'Šta obično stoji u njemu' },
      { kind: 'p', text: 'Predmet transakcije i šta se tačno kupuje. Cena ili raspon cene, uz pretpostavke na kojima počiva. Predložena struktura plaćanja. Uslovi koji moraju biti ispunjeni. Obim i rok dubinske analize. Vremenski okvir do potpisivanja ugovora. Ekskluzivitet. Poverljivost. Raspodela troškova. Pisma se razlikuju po dužini, ali ovih devet stavki ima gotovo svako.' },
      { kind: 'h2', text: 'Šta obavezuje a šta ne' },
      { kind: 'p', text: 'Ne obavezuju cena i sama namera da se posao zaključi. Kupac nije dužan da kupi, prodavac nije dužan da proda, i cena se posle dubinske analize po pravilu menja. Zato pismo i nosi oznaku da nije obavezujuće.' },
      { kind: 'p', text: 'Obavezuju, i to najčešće izričito napisano u jednoj klauzuli pri kraju, odredbe o poverljivosti, ekskluzivitetu, snošenju troškova, merodavnom pravu i rešavanju sporova, a ponekad i naknada ako jedna strana odustane iz razloga koji je u njenoj kontroli. Koje odredbe obavezuju zavisi od formulacije i od prava koje se primenjuje, pa pismo pre potpisa čita advokat, bez obzira na to koliko deluje bezazleno.' },
      { kind: 'h2', text: 'Ekskluzivitet je ono što prodavac zaista daje' },
      { kind: 'p', text: 'Potpisom ekskluziviteta prodavac se obavezuje da u dogovorenom periodu ne razgovara ni sa kim drugim. Time nestaje jedina stvar koja pouzdano održava cenu, a to je postojanje drugog zainteresovanog. Kupac to zna. Posle dobijenog ekskluziviteta njegov pregovarački položaj je bitno bolji nego pre.' },
      { kind: 'p', text: 'Zato se ekskluzivitet daje kratko, trideset do šezdeset dana, i produžava samo ako je kupac u tom roku stvarno napredovao. Produžetak bez ispunjenih koraka je signal da kupac odugovlači. Korisno je i da se u pismu navede šta kupac mora da uradi u tom periodu, da bi produžetak uopšte došao u obzir.' },
      { kind: 'h2', text: 'Cena koja nije cena' },
      { kind: 'p', text: 'Iznos iz pisma je indikativan i uslovljen dubinskom analizom. Razlika između te cifre i konačne cene je mesto gde vlasnici najčešće budu razočarani, i ona retko nastaje zbog nepoštenja kupca. Nastaje zato što u pismu piše samo broj, a ne i kako se od tog broja dolazi do iznosa na računu.' },
      { kind: 'p', text: 'Zbog toga u pismo treba da uđe mehanizam cene, a ne samo cena: da li se primenjuje locked box ili obračun na dan zatvaranja i koji je referentni datum, šta se sve tretira kao dug, i na kojoj osnovi se računa ciljni obrtni kapital. Te tri stavke se dogovaraju lako dok kupac još nema ekskluzivitet, a teško posle.' },
      { kind: 'h2', text: 'Šta tražiti da uđe u tekst' },
      { kind: 'ul', items: [
        'Mehanizam cene i referentni datum, imenovani izričito.',
        'Definicija neto duga, uključujući stavke koje kupac namerava tako da tretira.',
        'Osnov za obračun ciljnog obrtnog kapitala.',
        'Obim dubinske analize i rok do kada traje, da se ne bi širila unedogled.',
        'Trajanje ekskluziviteta i uslovi pod kojima se produžava.',
        'Ko snosi koje troškove ako do posla ne dođe.',
        'Šta se dešava sa poverljivim podacima ako se proces prekine.',
      ] },
      { kind: 'h2', text: 'Greške koje koštaju' },
      { kind: 'p', text: 'Najskuplja je ekskluzivitet bez roka ili sa rokom koji se automatski produžava. Druga je dogovorena cena bez mehanizma, jer se sve kasnije svađe vode oko toga. Treća je dopustiti da se obim analize širi iz nedelje u nedelju, čime se proces oteže dok prodavčeva pregovaračka pozicija slabi. Četvrta je prekinuti svaki kontakt sa ostalim zainteresovanima umesto da se ostavi otvorena mogućnost povratka, za slučaj da ovaj kupac odustane.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Ugovor o prodaji udela u doo: garancije, escrow i korekcija cene', to: 'insights/sale-agreement-warranties-escrow-price-adjustments' },
        { label: 'Kako prodati firmu: procedura i tok procesa', to: 'insights/how-to-sell-a-company' },
        { label: 'Dubinska analiza: šta kupci proveravaju', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'Koliko traje prodaja firme', to: 'insights/how-long-to-sell-a-company' },
      ] },
      { kind: 'p', text: 'Ovaj tekst opisuje praksu i nije pravni savet; koje odredbe obavezuju procenjuje advokat na konkretnom tekstu. Ako vam je pismo o namerama stiglo, vredi ga pročitati kao dokument o procesu, a ne kao dokument o ceni, jer se o ceni posle pregovara pod uslovima koje je upravo to pismo postavilo.' },
    ],
  },
  {
    slug: 'confidentiality-agreement-in-a-sale-process',
    date: '2026-11-04',
    title: 'Ugovor o poverljivosti kod prodaje firme',
    description:
      'Koje odredbe NDA zaista štite prodavca, zašto je zabrana preuzimanja ljudi često važnija od same poverljivosti, i kako se podaci otkrivaju po fazama.',
    keywords: [
      'ugovor o poverljivosti',
      'NDA ugovor',
      'ugovor o poverljivosti informacija',
      'poslovna tajna',
      'poverljivost u prodaji firme',
      'prodaja firme',
    ],
    cover: { src: '/images/team/stefan-petrovic-advokat-za-privredno-pravo.jpg', alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u', caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.', person: 'stefan-petrovic' },
    body: [
      { kind: 'p', text: 'Ugovor o poverljivosti je prvi dokument koji se potpisuje u prodaji firme i obično najmanje čitani. Potpisuje se da bi razgovor mogao da počne, najčešće na obrascu koji je doneo kupac. Taj papir je jedino što stoji između vas i konkurenta koji je upravo video vaše marže po kupcu.' },
      { kind: 'h2', text: 'Šta NDA zaista radi' },
      { kind: 'p', text: 'Ne sprečava otkrivanje. Daje vam pravo da nešto tražite pošto se otkrivanje već dogodilo, a dokazivanje štete od procurele informacije je teško i sporo. Praktična vrednost leži u dve druge stvari: odvraća, jer potpisani dokument menja ponašanje ozbiljnih sagovornika, i precizno određuje šta se uopšte smatra poverljivim, čime se uklanja kasnija rasprava o tome.' },
      { kind: 'p', text: 'Zbog toga stvarna zaštita ne dolazi od teksta nego od toga šta pustite i kada. Tekst je uslov, redosled otkrivanja je zaštita.' },
      { kind: 'h2', text: 'Odredbe koje odlučuju' },
      { kind: 'ul', items: [
        'Definicija poverljive informacije. Treba da obuhvati i usmeno saopšteno, ne samo dokumente označene kao poverljive, jer se najosetljivije stvari kažu na sastanku.',
        'Svrha korišćenja. Podaci se koriste isključivo radi procene ove transakcije. Bez te odredbe kupac može da tvrdi da ih koristi legitimno, u sopstvenom poslu.',
        'Krug lica koja smeju da vide podatke. Savetnici, advokati i finansijeri kupca, uz obavezu da i oni budu vezani istim obavezama.',
        'Zabrana preuzimanja zaposlenih, obično dvanaest do dvadeset četiri meseca.',
        'Zabrana direktnog kontaktiranja vaših kupaca i dobavljača povodom saznanja iz procesa.',
        'Rok trajanja obaveze, najčešće tri do pet godina, uz duži rok za ono što ima karakter poslovne tajne.',
        'Obaveza vraćanja ili uništenja materijala ako do posla ne dođe, uključujući kopije kod savetnika.',
        'Ko je ugovorna strana. Ako potpisuje zavisno društvo bez imovine, obaveza praktično ne postoji; traži se potpis matične kompanije ili njeno jemstvo.',
      ] },
      { kind: 'h2', text: 'Zabrana preuzimanja ljudi je često važnija od poverljivosti' },
      { kind: 'p', text: 'Kada proces vodi konkurent, najveća vrednost koju odatle može da ponese nisu brojke nego imena. Ko vodi prodaju, ko drži odnos sa tri najveća kupca, koliko ti ljudi zarađuju. Te informacije se ne mogu zaboraviti i korisne su mu i ako posao propadne. Zato odredba o zabrani preuzimanja zaposlenih u praksi štiti više od same poverljivosti podataka, a najčešće je ona koja na kupčevom obrascu nedostaje.' },
      { kind: 'h2', text: 'Ugovorna kazna' },
      { kind: 'p', text: 'Pošto je štetu teško dokazati, u ugovor se po pravilu unosi unapred određena naknada za slučaj povrede. Time se izbegava rasprava o visini štete i obaveza postaje izvršiva u praksi, a ne samo na papiru. Da li je i u kom iznosu takva odredba punovažna zavisi od okolnosti i od prava koje se primenjuje, pa to procenjuje advokat na konkretnom tekstu.' },
      { kind: 'h2', text: 'Otkrivanje po fazama' },
      { kind: 'p', text: 'Potpisan ugovor je prvi korak, a ne zaštita sama po sebi. Zaštita je u redosledu. Prvo ide kratak anoniman opis bez imena firme. Posle potpisivanja poverljivosti otkriva se identitet i daje informacioni memorandum. U sobu podataka ulazi se po fazama, a ono najosetljivije, imena kupaca, cene po kupcu i marže po proizvodu, otvara se poslednje i tek uz obavezujuću ponudu.' },
      { kind: 'p', text: 'Kod kupca iz iste delatnosti taj redosled se zateže dodatno. Neki podaci se daju samo u zbirnom obliku, bez imena, ili se otvaraju samo imenovanom krugu ljudi kod kupca koji ne rade u operativi. To usporava proces i vredi svaki izgubljeni dan.' },
      { kind: 'h2', text: 'Kada poverljivost nije dovoljna' },
      { kind: 'p', text: 'Ako je jedini ozbiljan kupac vaš direktan konkurent, nijedan ugovor ne poništava činjenicu da će videti kako posao funkcioniše. Tada se odluka ne donosi oko teksta ugovora nego oko toga da li uopšte ulazite u taj razgovor, i šta gubite ako se završi bez posla. Konkurentan proces sa više zainteresovanih tu pomaže dvostruko, jer podiže cenu i smanjuje zavisnost od jednog sagovornika.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Pismo o namerama: šta obavezuje a šta ne', to: 'insights/letter-of-intent-what-binds-you' },
        { label: 'Kako prodati firmu: procedura i tok procesa', to: 'insights/how-to-sell-a-company' },
        { label: 'Dubinska analiza: šta kupci proveravaju', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'Fond ili strateški kupac', to: 'insights/fund-or-strategic-buyer-what-differs' },
      ] },
      { kind: 'p', text: 'Ovaj tekst opisuje praksu i nije pravni savet; punovažnost pojedinih odredbi i njihovo dejstvo procenjuje advokat. Ako vam je stigao obrazac kupca, najkorisnije je proveriti da li u njemu uopšte postoje zabrana preuzimanja zaposlenih i ograničenje svrhe korišćenja, jer to su dve odredbe koje se najčešće izostavljaju.' },
    ],
  },
];

const byLocale: Record<Locale, Article[]> = {
  en: [...en, ...saleEn, ...teamEn, ...gulfEn, ...sanctionsEn, ...ownersEn, ...partnersEn, ...mergerEn, ...forSaleEn, ...investorEn, ...jvEn],
  sr: [...sr, ...saleSr, ...teamSr, ...gulfSr, ...sanctionsSr, ...ownersSr, ...partnersSr, ...mergerSr, ...forSaleSr, ...investorSr, ...jvSr],
};

/** Slug of the person who signs an article, or undefined for unsigned ones. */
export function articleAuthor(a: Article): string | undefined {
  if (a.about || a.byline === false) return undefined;
  return a.author ?? DEFAULT_AUTHOR;
}

export function getArticles(locale: Locale): Article[] {
  return [...byLocale[locale]].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(locale: Locale, slug: string): Article | undefined {
  return byLocale[locale].find((a) => a.slug === slug);
}

/** Words too common to say anything about what an article is about. */
const STOPWORDS = new Set([
  'the', 'and', 'for', 'what', 'when', 'how', 'your', 'with', 'from', 'that',
  'kako', 'kada', 'koliko', 'firme', 'firmu', 'firma', 'sta', 'šta', 'koji',
  'srbiji', 'srbija', 'cena', 'procedura',
]);

function topicTokens(keywords: string[]): Set<string> {
  const out = new Set<string>();
  for (const k of keywords) {
    for (const w of k.toLowerCase().split(/[^0-9a-zà-ž&-]+/)) {
      if (w.length >= 4 && !STOPWORDS.has(w)) out.add(w);
    }
  }
  return out;
}

/**
 * The articles most closely related to `slug`, most related first.
 *
 * This used to be the newest two articles, which meant all 56 article pages
 * linked to the same two and every other article received no internal link at
 * all. Internal links are how a page passes on whatever standing the domain
 * has, so the articles that rank on page one were the ones getting none of it.
 *
 * Relatedness is scored on the keywords the articles already carry: an exact
 * shared keyword counts for three, a shared significant word for one. Ties go
 * to the nearest article in publication order, which keeps the inbound links
 * spread across the whole set rather than piling onto a handful.
 */
export function relatedArticles(locale: Locale, slug: string, count = 4): Article[] {
  const all = getArticles(locale);
  const selfIndex = all.findIndex((a) => a.slug === slug);
  if (selfIndex === -1) return all.slice(0, count);

  const self = all[selfIndex];
  const myKeywords = new Set(self.keywords.map((k) => k.toLowerCase().trim()));
  const myTokens = topicTokens(self.keywords);

  return all
    .map((a, i) => {
      if (a.slug === slug) return null;
      let score = 0;
      for (const k of a.keywords) if (myKeywords.has(k.toLowerCase().trim())) score += 3;
      for (const w of topicTokens(a.keywords)) if (myTokens.has(w)) score += 1;
      return { a, score, distance: Math.abs(i - selfIndex) };
    })
    .filter((x): x is { a: Article; score: number; distance: number } => x !== null)
    .sort((x, y) => y.score - x.score || x.distance - y.distance)
    .slice(0, count)
    .map((x) => x.a);
}

/** All slugs (shared across locales) for generateStaticParams. */
export function allArticleSlugs(): string[] {
  return byLocale.en.map((a) => a.slug);
}
