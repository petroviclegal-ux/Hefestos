import type { Article } from './insights';

/**
 * Samir Shalabi on how the price of a d.o.o. is set in a sale: enterprise
 * value, the bridge to the price of the shares, the EBITDA multiple, why
 * registered capital says nothing about price, shell companies, and what the
 * owner keeps after tax and costs.
 *
 * ACCURACY: capital gains rules (15%, indexed purchase price, ten-year
 * exemption, 30-day return; ZPDG Arts 72, 72a, 74, 77, 95) are taken as stated
 * in insights/tax-on-selling-a-company. The RSD 100 minimum share capital of a
 * d.o.o. (ZPD Art. 145) matches insights-jv.ts; it was not re-read on
 * paragraf.rs for this article. No market
 * multiples are given; the multiple and every figure in the worked example are
 * invented and say so, and the adviser and legal cost line is arbitrary and
 * reflects no one’s fee. The example computes tax on sale price less indexed
 * purchase price and does not assume transaction costs reduce the taxable
 * gain. Inference flagged to counsel: that a smaller company gets a lower
 * multiple than a larger one in the same sector (professional judgment); that
 * a shell d.o.o. sells close to the cost of founding a new company, with a
 * premium for a longer history where a bank or business partner requires one
 * (professional judgment); that liquidation is often the simpler exit for the
 * owner of a shell.
 */

const COVER = '/images/team/samir-shalabi-investitori.jpg';

export const dooValueEn: Article[] = [
  {
    slug: 'price-of-a-doo-company-serbia',
    date: '2026-03-04',
    author: 'samir-shalabi',
    title: 'Price of a d.o.o. in Serbia: How Much Is Your Company Worth',
    description:
      'How the price of a Serbian d.o.o. is set: EBITDA and the multiple, net debt, debt-like items, working capital, tax and what the owner keeps. Example.',
    keywords: [
      'how much is my company worth Serbia',
      'price of a d.o.o.',
      'company valuation Serbia',
      'selling a d.o.o. price',
      'enterprise value equity value',
      'net debt working capital adjustment',
    ],
    cover: {
      src: COVER,
      alt: 'Samir Shalabi, Middle East Representative of Hefestos Capital',
      caption: 'Samir Shalabi, Middle East Representative of Hefestos Capital.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'An owner who asks what the company is worth usually has one number in mind. In the sale of a Serbian d.o.o. there are at least two: the enterprise value agreed in the offer, and the price paid for the shares. The step from one to the other follows rules that can be checked in advance, and after tax and costs the owner keeps a third, smaller amount. This article follows that route through one example with invented figures.' },
      { kind: 'h2', text: 'Enterprise value and the price of the shares' },
      { kind: 'p', text: 'The buyer first values the business: how much cash it generates and how secure that cash is. That figure is the enterprise value, and it does not depend on how the company is financed. The buyer then buys the shares, and with them takes over every debt the company has. Net debt is therefore deducted from enterprise value to arrive at equity value, the price paid for 100% of the shares. Two companies with the same business and the same enterprise value can have very different share prices if one carries a million euros of bank debt and the other holds a million euros in its account.' },
      { kind: 'h2', text: 'The EBITDA multiple, and why a small company gets a lower one' },
      { kind: 'p', text: 'For a profitable company, enterprise value is most often calculated as normalised EBITDA times a multiple. Normalising means taking out the owner’s personal costs, one-off items and related-party dealings that are off market terms. Which adjustments a buyer accepts is covered in [normalised EBITDA](insights/normalised-ebitda-adjustments-buyers-accept), and the valuation methods in [how to value a business](insights/how-to-value-a-business).' },
      { kind: 'p', text: 'The multiple expresses the risk the buyer sees. Published data on multiples in Serbian sales of small companies barely exist, so any figure presented as the market multiple deserves a question about its source. What practice does show is the direction: a smaller company usually gets a lower multiple than a larger one in the same sector. In a company with 15 employees the owner typically holds the main customers and suppliers personally, and the buyer cannot tell what stays when the owner leaves. A small company more often depends on two or three customers that bring most of the revenue. It also has less room to absorb the loss of a single contract, so the buyer asks for a higher return on its money. Part of that risk is moved into the structure of the price, through an [earn-out](insights/earn-outs-explained) or a retained portion.' },
      { kind: 'h2', text: 'From enterprise value to the price of the shares' },
      { kind: 'p', text: 'Between the figure in the offer and the amount that reaches the seller’s account sit several items. Each is negotiated separately, after the headline figure has been agreed.' },
      { kind: 'ul', items: [
        'Net financial debt: bank loans, leases, factoring and shareholder loans, less cash in the account.',
        'Items the buyer treats as debt: taxes and contributions due and unpaid, salaries and bonuses for a past period not yet paid out, a dividend declared and not paid, the estimated cost of a lawsuit the company is likely to lose.',
        'The working capital adjustment: the difference between working capital at completion and the normal level agreed with the buyer. A shortfall reduces the price; an excess increases it.',
      ] },
      { kind: 'p', text: 'Most money is lost on the second and third items, because the seller often does not see them until the buyer has finished due diligence. A tax liability from an audit in progress, or a claim by a former employee, enters the price at the buyer’s estimate unless the seller has quantified and explained it first. How these items are defined in the agreement, and what is held back in escrow, is covered in [the sale agreement](insights/sale-agreement-warranties-escrow-price-adjustments).' },
      { kind: 'h2', text: 'Registered capital and book value say nothing about price' },
      { kind: 'p', text: 'The share capital registered with the Business Registers Agency (APR) shows what the founders contributed at incorporation. The law requires at least RSD 100 for a d.o.o., so most companies carry a token figure regardless of what they are worth. Equity on the balance sheet comes closer, because it includes retained profit, yet it too measures what was invested and kept in the past. A company with €300,000 of equity can be worth three million if it earns a steady profit, and a company with the same equity and a loss can be worth less than its assets. Book value carries weight only where the value lies in the assets, as with a company holding property.' },
      { kind: 'h2', text: 'A shell company with no business' },
      { kind: 'p', text: 'A d.o.o. with no employees, contracts or revenue has no EBITDA to apply a multiple to. The buyer compares the price with the cost and time of founding a new company, and in our experience the price of a shell rarely moves far from that cost. Some buyers pay a little more for a longer history when they need it for a bank or a business partner. Such a buyer also takes on everything that happened in the company before, including liabilities the tax authority can still assess within the limitation period, so it asks for a tax certificate, an APR extract and access to the books before buying. For the owner of a shell, liquidation is often a simpler exit than looking for a buyer.' },
      { kind: 'h2', text: 'Example: from EBITDA to what the owner keeps' },
      { kind: 'p', text: 'The company has one founder, an individual, who set it up seven years ago with share capital of €1,000. Normalised EBITDA is €400,000. All figures are invented, and the multiple is an assumption for the example, not market data.' },
      {
        kind: 'table',
        caption: 'Worked example: price of a d.o.o. and the net amount to the owner',
        head: ['Item', 'EUR'],
        rows: [
          ['Normalised EBITDA', '400,000'],
          ['Multiple, assumed for the example', '× 4.5'],
          ['Enterprise value', '1,800,000'],
          ['Bank loans and leases', '− 560,000'],
          ['Cash in the account', '+ 210,000'],
          ['Unpaid corporate income tax for the prior year', '− 45,000'],
          ['Unpaid bonuses for the prior year', '− 25,000'],
          ['Estimated cost of a lawsuit', '− 30,000'],
          ['Working capital: 260,000 at completion against an agreed 300,000', '− 40,000'],
          ['Price of 100% of the shares', '1,310,000'],
          ['Purchase price after indexation (assumed cumulative index 1.30)', '1,300'],
          ['Capital gain', '1,308,700'],
          ['Capital gains tax at 15%', '− 196,305'],
          ['Adviser and lawyer, assumed for the example', '− 50,000'],
          ['Kept by the owner', '1,063,695'],
        ],
        note: 'Invented figures. The adviser and lawyer amount is arbitrary and reflects no one’s fee. Tax is calculated on the sale price less the indexed purchase price.',
      },
      {
        kind: 'bars',
        title: 'From enterprise value to what the owner keeps (€ thousand)',
        unit: '€k',
        items: [
          { label: 'Enterprise value', value: 1800 },
          { label: 'Price of 100% of the shares', value: 1310 },
          { label: 'Kept by the owner', value: 1064 },
        ],
        note: 'The same invented example as in the table.',
      },
      { kind: 'p', text: 'Of the €1.8 million in the offer, the owner keeps a little over one million. The largest single deduction is net debt, which was known from the start. The debt-like items and the working capital adjustment together take €140,000, and they are what gets negotiated in the final weeks. Had the founder held the share for ten years or more, no capital gain would arise and the tax would be zero (Art. 72a of the Personal Income Tax Act). The rules and the 30-day return are in [tax on selling a company](insights/tax-on-selling-a-company), and the kinds of cost in [how much it costs to sell a company](insights/how-much-does-it-cost-to-sell-a-company).' },
      { kind: 'h2', text: 'What an owner can do before the sale' },
      { kind: 'p', text: 'The price of the shares can be tested before any buyer is approached. An owner who lists every loan, lease, tax liability and dispute, and calculates average working capital over the last twelve months, enters the negotiation with a figure the buyer cannot easily push down without reasons. The same goes for owner dependence: a company whose main customer relationships moved to a director a year before the sale has an argument for a higher multiple. The transfer itself, from the pre-emption right to APR registration, is set out in [selling a d.o.o.](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Business valuation', to: 'procena-vrednosti-firme' },
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
      ] },
      { kind: 'p', text: 'This article is a general overview and is not legal or tax advice on a particular sale.' },
    ],
    faq: [
      { question: 'How much is my company worth?', answer: 'For a profitable company the starting point is normalised EBITDA times a multiple that reflects size, owner dependence and customer concentration. Net debt and items the buyer treats as debt are deducted from that enterprise value, and working capital is adjusted. The result is the price of 100% of the shares.' },
      { question: 'Is the price of a d.o.o. the same as its share capital?', answer: 'No. Share capital shows what was contributed at incorporation, and the legal minimum for a d.o.o. is RSD 100. The price depends on the profit the company earns and on its debts.' },
      { question: 'What is a d.o.o. with no business worth?', answer: 'A company with no employees, contracts or revenue usually sells at a price close to the cost of founding a new one, sometimes with a premium for a longer history. The buyer takes on all of the company’s past liabilities, so it checks the tax position and the books first.' },
      { question: 'What tax do I pay when I sell my d.o.o.?', answer: 'An individual pays 15% on the capital gain, the difference between the sale price and the indexed purchase price of the share. No capital gain arises on a share held continuously for at least ten years. The return is filed within 30 days of receiving the proceeds.' },
    ],
  },
];

export const dooValueSr: Article[] = [
  {
    slug: 'price-of-a-doo-company-serbia',
    date: '2026-03-04',
    author: 'samir-shalabi',
    title: 'Prodaja DOO firme: cena i koliko vredi vaša firma',
    description:
      'Kako se određuje cena pri prodaji doo firme: EBITDA i multiplikator, neto dug, obrtni kapital, porez i koliko vlasniku ostaje. Primer sa brojevima.',
    keywords: [
      'prodaja doo firme cena',
      'koliko vredi firma',
      'koliko vredi moja firma',
      'vrednost firme',
      'cena firme',
      'prodaja doo firme',
    ],
    cover: {
      src: COVER,
      alt: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok',
      caption: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'Vlasnik koji pita koliko vredi njegova firma obično ima na umu jedan broj. Kod prodaje doo firme postoje najmanje dva: vrednost preduzeća, o kojoj se dogovara u ponudi, i cena udela, koja se isplaćuje vlasniku. Put od jednog do drugog ide po pravilima koja se mogu unapred proveriti, a posle poreza i troškova vlasniku ostaje treći, manji iznos. Ovaj tekst prolazi kroz taj put na jednom primeru sa izmišljenim brojevima.' },
      { kind: 'h2', text: 'Vrednost preduzeća i cena udela' },
      { kind: 'p', text: 'Kupac najpre procenjuje posao: koliko novca firma donosi i koliko je taj novac siguran. Taj broj je vrednost preduzeća (enterprise value) i ne zavisi od toga kako je firma finansirana. Kupac zatim kupuje udeo, a sa udelom preuzima i sve dugove firme. Zato se od vrednosti preduzeća oduzima neto dug i dobija vrednost kapitala (equity value), odnosno cena koja se plaća za 100% udela. Dve firme sa istim poslovanjem i istom vrednošću preduzeća mogu imati vrlo različitu cenu udela ako jedna duguje banci milion evra, a druga ima milion evra na računu.' },
      { kind: 'h2', text: 'Multiplikator EBITDA i zašto mala firma dobija niži' },
      { kind: 'p', text: 'Kod profitabilne firme vrednost preduzeća se najčešće računa kao normalizovana EBITDA pomnožena multiplikatorom. Normalizacija znači da se iz rezultata izbace lični troškovi vlasnika, jednokratne stavke i poslovi sa povezanim licima van tržišnih uslova. Koje korekcije kupac prihvata opisano je u tekstu o [normalizovanoj EBITDA](insights/normalised-ebitda-adjustments-buyers-accept), a metode procene u tekstu [procena vrednosti firme](insights/how-to-value-a-business).' },
      { kind: 'p', text: 'Multiplikator izražava rizik koji kupac vidi. Javnih podataka o multiplikatorima u prodajama malih firmi u Srbiji gotovo da nema, pa za svaki broj koji neko navodi kao tržišni treba pitati odakle je. Praksa pokazuje smer: manja firma po pravilu dobija niži multiplikator od veće firme iz iste delatnosti. U firmi sa 15 zaposlenih vlasnik obično lično drži najveće kupce i dobavljače, i kupac ne zna šta ostaje kada vlasnik ode. Mala firma češće zavisi od dva ili tri kupca koji nose većinu prihoda. Ima i manje prostora da izdrži gubitak jednog ugovora, pa kupac traži veći prinos na uloženi novac. Deo tog rizika kupci prebacuju u strukturu cene, kroz [earn-out](insights/earn-outs-explained) ili zadržani deo cene.' },
      { kind: 'h2', text: 'Od vrednosti preduzeća do cene udela' },
      { kind: 'p', text: 'Između broja iz ponude i iznosa koji stigne na račun prodavca nalazi se nekoliko stavki. O svakoj se pregovara posebno, posle dogovora o glavnom broju.' },
      { kind: 'ul', items: [
        'Neto finansijski dug: krediti, lizing, faktoring i pozajmice vlasnika, umanjeni za gotovinu na računu.',
        'Stavke koje kupac tretira kao dug: dospeli a neplaćeni porezi i doprinosi, zarade i bonusi za protekli period koji još nisu isplaćeni, izglasana a neisplaćena dividenda, procenjeni trošak sudskog spora koji firma verovatno gubi.',
        'Korekcija obrtnog kapitala: razlika između obrtnog kapitala na dan zatvaranja i normalnog nivoa dogovorenog sa kupcem. Manjak smanjuje cenu, višak je povećava.',
      ] },
      { kind: 'p', text: 'Najviše novca se izgubi na drugoj i trećoj stavci, jer ih prodavac često ne vidi dok kupac ne završi dubinsku analizu. Poreska obaveza iz kontrole koja je u toku ili tužba bivšeg zaposlenog ulaze u cenu po proceni kupca, osim ako ih prodavac pre toga sam obračuna i obrazloži. Kako se ove stavke definišu u ugovoru i šta se zadržava na escrow računu opisano je u tekstu o [ugovoru o prodaji udela](insights/sale-agreement-warranties-escrow-price-adjustments).' },
      { kind: 'h2', text: 'Osnovni kapital i knjigovodstvena vrednost ne govore ništa o ceni' },
      { kind: 'p', text: 'Osnovni kapital upisan u APR pokazuje koliko su osnivači uložili pri osnivanju. Zakon za doo traži najmanje 100 dinara, pa većina firmi ima simboličan osnovni kapital, koliko god vredela. Kapital iz bilansa je bliži stvarnosti jer obuhvata zadržanu dobit, ali i on meri ono što je uloženo i zadržano u prošlosti. Firma sa 300.000 evra kapitala u bilansu može da vredi tri miliona ako donosi stabilnu dobit, a firma sa istim kapitalom i gubitkom može da vredi manje od svoje imovine. Knjigovodstvena vrednost ima težinu samo kada je vrednost firme u imovini, na primer kod firme koja drži nekretnine.' },
      { kind: 'h2', text: 'Prazna firma bez poslovanja' },
      { kind: 'p', text: 'Doo koja nema zaposlene, ugovore ni prihod nema ni EBITDA na koju bi se primenio multiplikator. Kupac tada upoređuje cenu sa troškom i vremenom potrebnim da osnuje novu firmu, i po našem iskustvu cena prazne firme retko se mnogo udaljava od tog troška. Neki kupci plate nešto više za firmu sa dužom istorijom, kada im je ta istorija potrebna zbog banke ili poslovnog partnera. Takav kupac preuzima i sve što se u firmi ranije dešavalo, uključujući obaveze koje poreska uprava još može da utvrdi u roku zastarelosti, pa pre kupovine traži poresko uverenje, izvod iz APR i uvid u knjige. Vlasniku prazne firme likvidacija je često jednostavniji izlaz od traženja kupca.' },
      { kind: 'h2', text: 'Primer: od EBITDA do iznosa koji ostaje vlasniku' },
      { kind: 'p', text: 'Firma ima jednog osnivača, fizičko lice, koji ju je osnovao pre sedam godina sa osnovnim kapitalom od 1.000 evra. Normalizovana EBITDA je 400.000 evra. Svi brojevi su izmišljeni, a multiplikator je pretpostavka za primer i nije tržišni podatak.' },
      {
        kind: 'table',
        caption: 'Primer: cena doo firme i neto iznos za vlasnika',
        head: ['Stavka', 'Iznos, evra'],
        rows: [
          ['Normalizovana EBITDA', '400.000'],
          ['Multiplikator, pretpostavka za primer', '× 4,5'],
          ['Vrednost preduzeća', '1.800.000'],
          ['Krediti i lizing', '− 560.000'],
          ['Gotovina na računu', '+ 210.000'],
          ['Neplaćeni porez na dobit za prethodnu godinu', '− 45.000'],
          ['Neisplaćeni bonusi za prethodnu godinu', '− 25.000'],
          ['Procenjeni trošak sudskog spora', '− 30.000'],
          ['Obrtni kapital: 260.000 na dan zatvaranja prema dogovorenih 300.000', '− 40.000'],
          ['Cena 100% udela', '1.310.000'],
          ['Nabavna cena udela posle indeksacije (pretpostavljen kumulativni indeks 1,30)', '1.300'],
          ['Kapitalni dobitak', '1.308.700'],
          ['Porez na kapitalni dobitak, 15%', '− 196.305'],
          ['Savetnik i advokat, pretpostavka za primer', '− 50.000'],
          ['Ostaje vlasniku', '1.063.695'],
        ],
        note: 'Izmišljeni brojevi. Iznos za savetnika i advokata je proizvoljan i ne odražava ničiju tarifu. Porez je obračunat na razliku između prodajne i indeksirane nabavne cene.',
      },
      {
        kind: 'bars',
        title: 'Od vrednosti preduzeća do iznosa koji ostaje vlasniku (hiljade evra)',
        unit: 'hilj. €',
        items: [
          { label: 'Vrednost preduzeća', value: 1800 },
          { label: 'Cena 100% udela', value: 1310 },
          { label: 'Ostaje vlasniku', value: 1064 },
        ],
        note: 'Isti izmišljeni primer kao u tabeli.',
      },
      { kind: 'p', text: 'Od 1,8 miliona evra iz ponude vlasniku ostaje nešto više od milion. Najveći pojedinačni odbitak je neto dug, koji je bio poznat od početka. Stavke koje kupac tretira kao dug i korekcija obrtnog kapitala zajedno odnose 140.000 evra, i o njima se pregovara u poslednjim nedeljama. Da je osnivač udeo držao deset godina ili duže, kapitalni dobitak ne bi nastao i porez bi bio nula (član 72a Zakona o porezu na dohodak građana). Pravila i rok od 30 dana za prijavu opisani su u tekstu o [porezu na prodaju firme](insights/tax-on-selling-a-company), a vrste troškova u tekstu [koliko košta prodaja firme](insights/how-much-does-it-cost-to-sell-a-company).' },
      { kind: 'h2', text: 'Šta vlasnik može da uradi pre prodaje' },
      { kind: 'p', text: 'Cena udela može se proveriti pre prvog razgovora sa kupcem. Vlasnik koji sam sastavi spisak svih kredita, lizinga, poreskih obaveza i sporova, i izračuna prosečan obrtni kapital za poslednjih dvanaest meseci, ulazi u pregovore sa brojem koji kupac teško može da spusti bez obrazloženja. Isto važi za zavisnost od vlasnika: firma u kojoj su odnosi sa najvećim kupcima godinu dana pre prodaje preneti na direktora ima argument za viši multiplikator. Sam prenos udela, od prava preče kupovine do registracije u APR, opisan je u tekstu o [prodaji doo firme](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Procena vrednosti firme', to: 'procena-vrednosti-firme' },
        { label: 'Prodaja firme u Srbiji', to: 'prodaja-firme' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
      ] },
      { kind: 'p', text: 'Tekst daje opšti pregled i nije pravni ni poreski savet za konkretnu prodaju.' },
    ],
    faq: [
      { question: 'Koliko vredi moja firma?', answer: 'Kod profitabilne firme polazna tačka je normalizovana EBITDA pomnožena multiplikatorom koji odražava veličinu, zavisnost od vlasnika i koncentraciju kupaca. Od tako dobijene vrednosti preduzeća oduzimaju se neto dug i stavke koje kupac tretira kao dug, a obrtni kapital se koriguje. Rezultat je cena 100% udela.' },
      { question: 'Da li je cena doo firme jednaka osnovnom kapitalu?', answer: 'Ne. Osnovni kapital pokazuje koliko je uloženo pri osnivanju, a zakonski minimum za doo je 100 dinara. Cena zavisi od dobiti koju firma donosi i od njenih dugova.' },
      { question: 'Koliko vredi doo firma bez poslovanja?', answer: 'Firma bez zaposlenih, ugovora i prihoda obično se prodaje po ceni bliskoj trošku osnivanja nove firme, ponekad uz doplatu za dužu istoriju. Kupac preuzima sve ranije obaveze firme, pa pre kupovine proverava poreski status i knjige.' },
      { question: 'Koliki porez plaćam kada prodam doo firmu?', answer: 'Fizičko lice plaća 15% na kapitalni dobitak, odnosno na razliku između prodajne cene i indeksirane nabavne cene udela. Ako je udeo držan neprekidno najmanje deset godina, kapitalni dobitak ne nastaje. Prijava se podnosi u roku od 30 dana od prijema novca.' },
    ],
  },
];
