import type { Article } from './insights';

/**
 * Alexey Kichaykin on choosing the moment to sell a company: the signals an
 * owner can read, why a sale at the peak of results earns a better multiple
 * than a sale under pressure, how long preparation takes, and what a forced
 * sale does to price. Written for the queries "kada prodati firmu", "kako
 * prodati firmu", "prodaja firme (doo) iskustva", "when to sell a company".
 *
 * ACCURACY: no market statistics are given. Thresholds (a customer at a third
 * of revenue, an owner around 60, 12 to 24 months of preparation) are the
 * author's professional judgment and are phrased as such. The valuation
 * example (6x EUR 1.0m against 4.5x EUR 0.8m) uses invented figures and says
 * so. The six-to-twelve-month process length is taken from the existing
 * how-long-to-sell-a-company article. The NBS publishes a searchable register
 * of accounts in forced collection (blokada), which is why a blocked account
 * is visible to buyers. Inference flagged to counsel: that heirs of a
 * deceased sole or majority member cannot transfer the share until the
 * inheritance decision is final and the share is registered in their name
 * with the APR, and that in the meantime nobody can take the member's
 * decisions. Statements about what "we see" in practice are general
 * professional observations, not claims about named deals or clients.
 */

const COVER = '/images/team/alexey-kichaykin-investiciono-bankarstvo.jpg';

export const whenToSellEn: Article[] = [
  {
    slug: 'when-to-sell-a-company',
    date: '2026-01-21',
    author: 'alexey-kichaykin',
    title: 'When to Sell a Company: Signals and Timing in Serbia',
    description:
      'When to sell a company in Serbia: signals of a good moment, why a sale at the peak earns a higher multiple and how long preparation takes. With a table.',
    keywords: [
      'when to sell a company',
      'when to sell my business Serbia',
      'how to sell a company Serbia',
      'right time to sell a business',
      'selling a company Serbia',
      'exit timing',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital',
      caption: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'The best moment to sell a company is one the owner chooses, while results are still rising and there is time to turn down a weak offer. A buyer pays for future earnings and judges them from the last two or three years. A company with growing EBITDA and clean numbers gets a higher multiple and more bidders. Sold two years later, after results dip or under pressure, it goes to a buyer who knows the seller has no alternative.' },
      { kind: 'h2', text: 'When to sell a company: the signals worth watching' },
      { kind: 'p', text: 'One signal rarely settles the timing. The decision is made when several line up.' },
      { kind: 'h3', text: 'Growth is levelling off' },
      { kind: 'p', text: 'When revenue stalls after several years of double-digit growth, the buyer sees it in the first spreadsheet. The multiple depends heavily on how much growth the buyer expects after the acquisition. Selling while growth still shows in the latest results lets the owner charge for it. After two flat years, the buyer treats the plateau as the new normal.' },
      { kind: 'h3', text: 'Owner age and succession' },
      { kind: 'p', text: 'An owner around 60 with no heir willing and able to run the business can build a management team to replace him or her, or sell. Both take several years. Buyers ask in the first meeting who runs the company a year after closing. When the answer is "the owner, if willing to stay", the price splits into an amount paid at closing and an earn-out tied to later results. Family succession is covered in [selling a family business](insights/selling-a-family-business).' },
      { kind: 'h3', text: 'Dependence on one customer' },
      { kind: 'p', text: 'If one customer brings a third of revenue or more, the buyer works out what remains if that contract goes. The fix is a written multi-year contract or a broader customer base, and both take time. If the largest customer’s contract renews in a year, the sale is better planned for after the renewal, with the new contract in the data room.' },
      { kind: 'h3', text: 'Buyer appetite and the cost of money' },
      { kind: 'p', text: 'Multiples move with the market. When strategic buyers in a sector are expanding across the region, or funds have capital to deploy, the same company draws more bidders. Prices in sales of private Serbian companies are rarely published, so appetite is read from talks with buyers and comparable regional deals. Interest rates act on price through financing: a buyer who pays part of the price with a loan can offer less when the loan costs more, because the same cash flow services a smaller debt.' },
      { kind: 'h3', text: 'Large capex ahead' },
      { kind: 'p', text: 'A company that needs a new line, building or fleet within two years can invest and then sell, or sell first. A buyer who knows about the coming outlay deducts it from the price, because nobody has seen the earnings it will produce. If the investment is already made and showing results, the seller is paid for both. The worst window lies between the two: the money is spent and the effect is not yet in the numbers.' },
      { kind: 'h3', text: 'Strong last two or three years' },
      { kind: 'p', text: 'Three years of rising EBITDA, with the latest year the best, give the seller the strongest position, because the buyer’s analyst and the bank financing the buyer start from the same figures. When the latest year is weaker than the one before, the price discussion opens with an explanation, and buyers pay less for an explanation than for a result.' },
      {
        kind: 'table',
        caption: 'Signals for selling a company and their effect on price',
        head: ['Signal', 'What it means for price', 'What to do'],
        rows: [
          ['Growth slowing after several good years', 'The buyer pays for growth it still sees in the figures; after two flat years it assumes none', 'Start preparing while growth shows in the latest results'],
          ['Owner without a successor, company depends on him or her', 'Part of the price moves into an earn-out, or the price falls', 'Appoint a managing director and hand over key relationships 12 to 24 months before the sale'],
          ['One customer at a third of revenue or more', 'The buyer values the company without that contract or holds back part of the price', 'Sign a written multi-year contract before going to market'],
          ['Several active buyers in the sector, financing available', 'More bidders, and competition lifts the price', 'Do not delay the sale waiting for an even better year'],
          ['Rising interest rates', 'Financial buyers who use debt offer less', 'Focus on strategic buyers who pay from their own funds'],
          ['Large investment needed within two years', 'The buyer deducts the investment from the price', 'Sell before the investment, or after it is producing results'],
          ['Three years of rising EBITDA, latest the best', 'The strongest position for the multiple', 'Go to market with audited figures for that year'],
          ['Blocked account, owner’s illness, partner dispute', 'The buyer knows about the pressure and uses it in price and terms', 'Remove the cause before selling, or run the sale with an adviser and several buyers'],
        ],
        note: 'The author’s professional judgment from practice; no market statistics.',
      },
      { kind: 'h2', text: 'Why selling at the peak earns a better multiple' },
      { kind: 'p', text: 'The price of a company is most often normalised EBITDA times a multiple, less net debt. When results rise, the buyer applies a higher multiple to a higher figure. When they fall, both figures drop together, so the price falls faster than the results.' },
      { kind: 'p', text: 'An example with invented figures: a company with EBITDA of €1,000,000 in a growth year might draw offers of about six times EBITDA, €6,000,000 in total. If the owner waits two years, EBITDA slips to €800,000 and buyers, seeing the decline, offer four and a half times: €3,600,000. Results fell by 20% and the price by 40%.' },
      {
        kind: 'bars',
        title: 'Example: value of the same company at two moments (€ thousand)',
        unit: '€k',
        items: [
          { label: 'Sale in a growth year (6 × 1,000)', value: 6000 },
          { label: 'Sale two years later (4.5 × 800)', value: 3600 },
        ],
        note: 'Invented figures for illustration, before net debt. The real multiple depends on sector, size and buyer.',
      },
      { kind: 'p', text: 'How multiples are set and how enterprise value becomes a share price is explained in [how to value a business](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'How to sell a company: preparation takes 12 to 24 months' },
      { kind: 'p', text: 'The sale itself, from first contact with buyers to signing, takes six to twelve months, as set out in [how long it takes to sell a company](insights/how-long-to-sell-a-company). Proper preparation takes longer, because the buyer reviews three years of results and reads changes made a month before launch as cosmetics.' },
      { kind: 'ul', items: [
        'Financials: reconcile management accounts with statutory accounts, separate owner costs and one-off items, and ideally have audited statements for the last two years.',
        'Normalised EBITDA: calculate it in advance and document every adjustment, because the buyer accepts only what it can verify ([which adjustments a buyer accepts](insights/normalised-ebitda-adjustments-buyers-accept)).',
        'Owner dependency: appoint a managing director or managers who run sales and operations, and move key customer relationships to them.',
        'Ownership and contracts: register the property the company uses, put relations with the largest customers and suppliers in writing, and settle owner loans and related-party arrangements.',
      ] },
      {
        kind: 'timeline',
        title: 'Preparing and selling a company, indicative',
        unit: 'months',
        items: [
          { label: 'Clean-up of financials and normalised EBITDA', start: 0, end: 12 },
          { label: 'Reducing owner dependency', start: 0, end: 24 },
          { label: 'Tidying ownership and contracts', start: 6, end: 18 },
          { label: 'Sale process to signing', start: 18, end: 28 },
        ],
        note: 'Indicative schedule from practice; the length depends on the state of the company at the start.',
      },
      { kind: 'p', text: 'The full checklist is in [how to prepare your company for sale](insights/prepare-company-for-sale). For timing, start while results are good, so the company reaches the market with growth still in the latest figures.' },
      { kind: 'h2', text: 'What happens to price when a sale is forced' },
      { kind: 'p', text: 'A seller under pressure loses the two things that lift price most: time to bring several buyers into competition and the ability to walk away. Buyers find out quickly. A blocked account shows in the National Bank of Serbia’s public register of accounts in forced collection, and an owner’s illness or a partner dispute comes to light in due diligence at the latest.' },
      { kind: 'p', text: 'Blocked account: the buyer takes over the debt that caused the block, deducts it from the price and often asks for part of the price in escrow for liabilities that have not yet surfaced. The longer the block lasts, the fewer suppliers and staff stay, and the more the buyer pays for assets instead of a business. What a block triggers under the law is described in [company account frozen: what happens next](insights/company-account-frozen-what-happens-next), and the choice between restructuring and a sale in [restructuring or selling a company under pressure](insights/restructuring-or-selling-a-company-under-pressure).' },
      { kind: 'p', text: 'Illness or death of the owner: a company that depends on its owner loses value the day he or she stops working. If the owner dies, the heirs as a rule cannot transfer the share until the inheritance proceedings end and the share is registered in their name, and meanwhile nobody may be able to take the owner’s decisions. A sale agreed while the owner can still take part in the handover usually achieves a better price than one the heirs organise later.' },
      { kind: 'p', text: 'Partner dispute: buyers are reluctant to enter a company whose owners cannot agree, so in a dispute the company most often goes to one of the partners, at a price set by whoever has more time and money. If the dispute reaches court, the court sets compensation for the share under the Companies Act, as described in [leaving or expelling a member of a d.o.o.](insights/member-exit-and-expulsion-doo-serbia). Where no sale is possible, the last comparison is with liquidation, covered in [closing a company or selling it](insights/closing-a-company-or-selling-it).' },
      { kind: 'h2', text: 'Selling a d.o.o.: lessons from practice' },
      { kind: 'p', text: 'Owners who ask about others’ experience want to know where they went wrong. The mistakes we see repeat:' },
      { kind: 'ul', items: [
        'Waiting for one more good year: the owner turns down a serious buyer expecting a better result, and the next year brings a decline or the departure of a key manager.',
        'Going to market with one buyer, usually the one who called first, with no competition to test the price.',
        'Selling without prepared numbers, so normalised EBITDA is negotiated in due diligence, when the buyer has exclusivity and turns every finding into a lower price.',
        'Telling staff and customers too early, before a signed letter of intent, so the business weakens while the sale is still uncertain.',
      ] },
      { kind: 'p', text: 'The stages of a sale are covered in [how to sell a company](insights/how-to-sell-a-company), and the legal steps for a d.o.o. in [the share transfer procedure](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
        { label: 'Business valuation in Serbia', to: 'procena-vrednosti-firme' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
        { label: 'How to prepare your company for sale', to: 'insights/prepare-company-for-sale' },
        { label: 'How long it takes to sell a company', to: 'insights/how-long-to-sell-a-company' },
        { label: 'Normalised EBITDA: which adjustments a buyer accepts', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
      ] },
      { kind: 'p', text: 'This article sets out the author’s professional view and is not legal or investment advice on a particular situation.' },
    ],
    faq: [
      { question: 'When is the right time to sell a company?', answer: 'While the last two or three years of results are rising and the owner has time to turn down an offer that does not suit him or her. A sale under pressure, after results have fallen or because of a blocked account, illness or a dispute, as a rule brings a lower price and worse terms.' },
      { question: 'How far ahead should a sale be prepared?', answer: 'In our judgment 12 to 24 months before going to market, because buyers review three years of results. The sale process itself then takes another six to twelve months.' },
      { question: 'What mistakes do owners make when selling a company?', answer: 'The most frequent are waiting for one more good year and negotiating with a single buyer who faces no competition. Another is going to market without a prepared normalised EBITDA, which then gets argued in due diligence, when the buyer already has exclusivity.' },
      { question: 'What happens to the price in a forced sale?', answer: 'The buyer knows the seller cannot walk away and uses it: debts are deducted, part of the price goes into escrow and fewer buyers compete. The longer the pressure lasts, the more the price reflects assets instead of the business.' },
    ],
  },
];

export const whenToSellSr: Article[] = [
  {
    slug: 'when-to-sell-a-company',
    date: '2026-01-21',
    author: 'alexey-kichaykin',
    title: 'Kada prodati firmu: signali i pravi trenutak za prodaju',
    description:
      'Kada prodati firmu: signali dobrog trenutka, zašto prodaja na vrhuncu rezultata donosi viši multiplikator i koliko traje priprema. Sa tabelom.',
    keywords: [
      'kada prodati firmu',
      'kako prodati firmu',
      'prodaja firme iskustva',
      'prodaja firme doo iskustva',
      'pravi trenutak za prodaju firme',
      'prodaja firme Srbija',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a',
      caption: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'Najbolji trenutak za prodaju firme je onaj koji vlasnik sam izabere, dok rezultati još rastu i dok ima vremena da odbije ponudu koja mu ne odgovara. Kupac plaća buduću zaradu, a o njoj zaključuje iz poslednje dve ili tri godine. Firma koja ulazi u prodaju sa rastućom EBITDA i urednim brojevima dobija viši multiplikator i više zainteresovanih kupaca. Ista firma prodata godinu ili dve kasnije, posle pada rezultata ili pod pritiskom, ide kupcu koji zna da prodavac nema izbora.' },
      { kind: 'h2', text: 'Kada prodati firmu: signali koje treba pratiti' },
      { kind: 'p', text: 'Jedan signal sam retko odlučuje o trenutku. Odluka se donosi kada se poklopi nekoliko njih, a vlasnik to obično primeti tek kada ih stavi jedan pored drugog.' },
      { kind: 'h3', text: 'Rast se usporava' },
      { kind: 'p', text: 'Kada firma nekoliko godina raste dvocifrenim stopama, a onda prihod stane, kupac to vidi u prvoj tabeli koju dobije. Multiplikator koji kupac plaća u velikoj meri zavisi od toga koliko rasta očekuje posle preuzimanja. Prodaja dok se rast još vidi u poslednjim rezultatima omogućava vlasniku da taj rast naplati. Kada plato traje dve godine, kupac ga uzima kao novo normalno stanje.' },
      { kind: 'h3', text: 'Godine vlasnika i nasleđivanje' },
      { kind: 'p', text: 'Vlasnik od oko 60 godina koji nema naslednika spremnog i sposobnog da vodi firmu ima dva puta: da izgradi menadžment koji će firmu voditi umesto njega ili da je proda. Oba traju nekoliko godina. Kupci u prvom razgovoru postavljaju isto pitanje: ko vodi firmu godinu dana posle zatvaranja. Kada je odgovor „vlasnik, ako pristane da ostane”, cena se deli na iznos koji se plaća pri zatvaranju i earn-out koji zavisi od kasnijih rezultata. Pitanja porodične sukcesije obrađena su u tekstu o [prodaji porodične firme](insights/selling-a-family-business).' },
      { kind: 'h3', text: 'Zavisnost od jednog kupca' },
      { kind: 'p', text: 'Ako jedan kupac nosi trećinu prihoda ili više, kupac firme računa šta ostaje ako taj ugovor ode. Rešenje je pisani višegodišnji ugovor ili šira baza kupaca, a za oba treba vremena. Vlasnik koji zna da se ugovor sa najvećim kupcem obnavlja za godinu dana ima dobar razlog da prodaju planira posle obnove, sa novim ugovorom u sobi podataka.' },
      { kind: 'h3', text: 'Apetit kupaca i cena novca' },
      { kind: 'p', text: 'Multiplikatori se menjaju sa tržištem. Kada strateški kupci u nekoj delatnosti šire prisustvo u regionu, ili kada fondovi imaju kapital koji treba da ulože, za istu firmu se javlja više ponuđača. Cene u prodajama privatnih firmi u Srbiji retko se objavljuju, pa se apetit procenjuje iz razgovora sa kupcima i iz uporedivih transakcija u regionu. Kamatne stope deluju na cenu preko finansiranja: kupac koji deo cene plaća kreditom može da ponudi manje kada je kredit skuplji, jer isti novčani tok servisira manji dug.' },
      { kind: 'h3', text: 'Veliko ulaganje pred vratima' },
      { kind: 'p', text: 'Firma kojoj za dve godine treba nova linija, hala ili vozni park može da investira pa da prodaje, ili da proda pre investicije. Kupac koji zna za predstojeće ulaganje odbija ga od cene, jer zaradu iz nove investicije još niko nije video. Ako je ulaganje već napravljeno i daje rezultate, prodavac naplaćuje oboje. Najgori trenutak je između: novac je potrošen, a efekat se još ne vidi u brojevima.' },
      { kind: 'h3', text: 'Dobre poslednje dve ili tri godine' },
      { kind: 'p', text: 'Kupac gleda trend. Tri godine rasta EBITDA, sa poslednjom godinom kao najboljom, daju prodavcu najjaču poziciju, jer i kupčev analitičar i banka koja kreditira kupca polaze od istih brojeva. Kada je poslednja godina slabija od prethodne, razgovor o ceni počinje objašnjenjem, a objašnjenje kupci plaćaju manje od rezultata.' },
      {
        kind: 'table',
        caption: 'Signali za prodaju firme i njihov uticaj na cenu',
        head: ['Signal', 'Šta znači za cenu', 'Šta uraditi'],
        rows: [
          ['Rast se usporava posle više dobrih godina', 'Kupac plaća rast koji još vidi u brojevima; posle dve godine platoa računa bez rasta', 'Pokrenuti pripremu dok se rast vidi u poslednjim rezultatima'],
          ['Vlasnik bez naslednika, firma zavisi od njega', 'Deo cene prelazi u earn-out ili se cena smanjuje', 'Postaviti direktora i preneti ključne odnose 12 do 24 meseca pre prodaje'],
          ['Jedan kupac nosi trećinu prihoda ili više', 'Kupac firme računa vrednost bez tog ugovora ili zadržava deo cene', 'Potpisati pisani višegodišnji ugovor pre izlaska na tržište'],
          ['Više aktivnih kupaca u delatnosti, dostupno finansiranje', 'Više ponuđača, konkurencija podiže cenu', 'Ne odlagati prodaju čekajući još bolju godinu'],
          ['Rast kamatnih stopa', 'Finansijski kupci koji koriste kredit nude manje', 'Usmeriti se na strateške kupce koji plaćaju iz sopstvenih sredstava'],
          ['Veliko ulaganje potrebno u naredne dve godine', 'Kupac odbija iznos ulaganja od cene', 'Prodati pre ulaganja ili posle, kada ulaganje već daje rezultat'],
          ['Tri godine rasta EBITDA, poslednja najbolja', 'Najjača pozicija za multiplikator', 'Izaći na tržište sa revidiranim brojevima za tu godinu'],
          ['Blokada računa, bolest vlasnika, spor ortaka', 'Kupac zna za pritisak i koristi ga u ceni i uslovima', 'Otkloniti uzrok pre prodaje ili prodaju voditi uz savetnika i sa više kupaca'],
        ],
        note: 'Profesionalna procena autora na osnovu prakse, bez statističkih podataka o tržištu.',
      },
      { kind: 'h2', text: 'Zašto prodaja na vrhuncu donosi bolji multiplikator' },
      { kind: 'p', text: 'Cena firme se najčešće računa kao normalizovana EBITDA pomnožena multiplikatorom, uz oduzimanje neto duga. Kada rezultati rastu, kupac primenjuje viši multiplikator na veći broj. Kada padaju, oba broja idu nadole zajedno, pa cena pada brže od rezultata.' },
      { kind: 'p', text: 'Primer sa izmišljenim brojevima: firma sa EBITDA od 1.000.000 evra u godini rasta mogla bi da dobije ponude od oko šest puta EBITDA, ukupno 6.000.000 evra. Ako vlasnik sačeka dve godine, EBITDA padne na 800.000 evra, a kupci zbog pada ponude četiri i po puta, odnosno 3.600.000 evra. Rezultat je pao za 20%, a cena za 40%.' },
      {
        kind: 'bars',
        title: 'Primer: vrednost iste firme u dva trenutka (hiljade evra)',
        unit: 'hilj. €',
        items: [
          { label: 'Prodaja u godini rasta (6 × 1.000)', value: 6000 },
          { label: 'Prodaja dve godine kasnije (4,5 × 800)', value: 3600 },
        ],
        note: 'Izmišljeni brojevi radi ilustracije, pre neto duga. Stvarni multiplikator zavisi od delatnosti, veličine firme i kupca.',
      },
      { kind: 'p', text: 'Kako se određuje multiplikator i kako se od vrednosti preduzeća dolazi do cene udela, objašnjava tekst [procena vrednosti firme](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'Kako prodati firmu: priprema traje 12 do 24 meseca' },
      { kind: 'p', text: 'Sam proces prodaje, od prvog kontakta sa kupcima do potpisa, traje šest do dvanaest meseci, kako je opisano u tekstu [koliko traje prodaja firme](insights/how-long-to-sell-a-company). Priprema pre toga traje duže kada se radi kako treba, jer kupac gleda tri godine rezultata, a promene napravljene mesec dana pre izlaska na tržište čita kao šminku.' },
      { kind: 'ul', items: [
        'Finansije: uskladiti upravljačke izveštaje sa zvaničnim, izdvojiti troškove vlasnika i jednokratne stavke i, ako je moguće, imati revidirane izveštaje za poslednje dve godine.',
        'Normalizovana EBITDA: obračunati je unapred i dokumentovati svaku korekciju, jer kupac priznaje samo ono što može da proveri ([koje korekcije kupac prihvata](insights/normalised-ebitda-adjustments-buyers-accept)).',
        'Zavisnost od vlasnika: postaviti direktora ili rukovodioce koji vode prodaju i proizvodnju i preneti na njih odnose sa ključnim kupcima.',
        'Vlasništvo i ugovori: upisati nekretnine koje firma koristi, pismeno urediti odnose sa najvećim kupcima i dobavljačima i zatvoriti pozajmice vlasnika i poslove sa povezanim licima.',
      ] },
      {
        kind: 'timeline',
        title: 'Priprema i prodaja firme, okvirno',
        unit: 'meseci',
        items: [
          { label: 'Uređenje finansija i normalizovana EBITDA', start: 0, end: 12 },
          { label: 'Smanjenje zavisnosti od vlasnika', start: 0, end: 24 },
          { label: 'Uređenje vlasništva i ugovora', start: 6, end: 18 },
          { label: 'Proces prodaje do potpisa', start: 18, end: 28 },
        ],
        note: 'Okvirni raspored iz prakse; trajanje zavisi od stanja firme na početku.',
      },
      { kind: 'p', text: 'Ceo spisak je u tekstu [kako pripremiti firmu za prodaju](insights/prepare-company-for-sale). Za izbor trenutka bitno je da priprema počne dok su rezultati dobri, kako bi firma izašla na tržište dok je rast još u poslednjim brojevima.' },
      { kind: 'h2', text: 'Šta se dešava sa cenom kada je prodaja prinudna' },
      { kind: 'p', text: 'Prodavac pod pritiskom gubi dve stvari koje najviše podižu cenu: vreme da više kupaca dovede u konkurenciju i mogućnost da se povuče. Kupci to brzo saznaju. Blokada računa vidi se u javnoj evidenciji Narodne banke Srbije o dužnicima u prinudnoj naplati, a bolest vlasnika ili spor ortaka izađu na videlo najkasnije u dubinskoj analizi.' },
      { kind: 'p', text: 'Blokada računa: kupac preuzima dug zbog kog je račun blokiran, odbija ga od cene i često traži deo cene na escrow računu za obaveze koje se još nisu pojavile. Što blokada duže traje, to manje dobavljača i zaposlenih ostaje, i kupac sve više plaća imovinu umesto poslovanja. Šta blokada pokreće po zakonu, opisano je u tekstu [firma u blokadi: šta sledi](insights/company-account-frozen-what-happens-next), a izbor između restrukturiranja i prodaje u tekstu [restrukturiranje ili prodaja pod pritiskom](insights/restructuring-or-selling-a-company-under-pressure).' },
      { kind: 'p', text: 'Bolest ili smrt vlasnika: firma koja zavisi od vlasnika gubi vrednost onog dana kada on prestane da radi. Ako vlasnik umre, naslednici po pravilu ne mogu da prenesu udeo dok se ne okonča ostavinski postupak i udeo ne upiše na njih, a firma za to vreme često nema nikoga ko može da donosi vlasničke odluke. Prodaja dogovorena dok je vlasnik zdrav i može da učestvuje u primopredaji po pravilu donosi bolju cenu od prodaje koju kasnije organizuju naslednici.' },
      { kind: 'p', text: 'Spor ortaka: kupci nerado ulaze u firmu čiji vlasnici ne mogu da se dogovore, pa se u sporu firma najčešće prodaje jednom od ortaka, po ceni koju određuje onaj ko ima više vremena i novca. Kada spor stigne do suda, naknadu za udeo određuje sud po pravilima Zakona o privrednim društvima, kako je opisano u tekstu o [istupanju i isključenju člana doo](insights/member-exit-and-expulsion-doo-serbia). Kada prodaja nije moguća, ostaje poređenje sa gašenjem, o čemu govori tekst [gašenje firme ili prodaja](insights/closing-a-company-or-selling-it).' },
      { kind: 'h2', text: 'Prodaja firme doo: iskustva iz prakse' },
      { kind: 'p', text: 'Vlasnici koji pitaju za tuđa iskustva obično žele da znaju gde su drugi pogrešili. Greške koje viđamo ponavljaju se:' },
      { kind: 'ul', items: [
        'Čekanje još jedne dobre godine: vlasnik odbije ozbiljnog kupca jer očekuje bolji rezultat, a sledeća godina donese pad ili odlazak ključnog rukovodioca.',
        'Izlazak na tržište sa jednim kupcem, obično onim koji se prvi javio, bez konkurencije koja bi proverila njegovu cenu.',
        'Prodaja bez pripremljenih brojeva, pa se o normalizovanoj EBITDA pregovara tek u dubinskoj analizi, kada kupac ima ekskluzivitet i svaki nalaz pretvara u nižu cenu.',
        'Prerano obaveštavanje zaposlenih i kupaca, pre potpisanog pisma o namerama, pa poslovanje slabi dok je prodaja još neizvesna.',
      ] },
      { kind: 'p', text: 'Faze prodaje opisane su u tekstu [kako prodati firmu](insights/how-to-sell-a-company), a pravni koraci za doo u tekstu o [postupku prenosa udela](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Prodaja firme u Srbiji', to: 'prodaja-firme' },
        { label: 'Procena vrednosti firme', to: 'procena-vrednosti-firme' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
        { label: 'Kako pripremiti firmu za prodaju', to: 'insights/prepare-company-for-sale' },
        { label: 'Koliko traje prodaja firme', to: 'insights/how-long-to-sell-a-company' },
        { label: 'Normalizovana EBITDA: koje korekcije kupac prihvata', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
      ] },
      { kind: 'p', text: 'Tekst iznosi profesionalno mišljenje autora i nije pravni ni investicioni savet za konkretnu situaciju.' },
    ],
    faq: [
      { question: 'Kada prodati firmu?', answer: 'Dok poslednje dve ili tri godine rezultata rastu i dok vlasnik ima vremena da odbije ponudu koja mu ne odgovara. Prodaja pod pritiskom, posle pada rezultata ili zbog blokade, bolesti ili spora, po pravilu donosi nižu cenu i lošije uslove.' },
      { question: 'Koliko unapred treba pripremiti prodaju firme?', answer: 'Po našoj proceni 12 do 24 meseca pre izlaska na tržište, jer kupci gledaju tri godine rezultata. Sam proces prodaje posle toga traje još šest do dvanaest meseci.' },
      { question: 'Koje greške vlasnici prave pri prodaji firme?', answer: 'Najčešće čekaju još jednu dobru godinu ili pregovaraju sa jednim kupcem koji nema konkurenciju. Česta je i prodaja bez pripremljene normalizovane EBITDA, o kojoj se onda pregovara u dubinskoj analizi, kada kupac već ima ekskluzivitet.' },
      { question: 'Šta se dešava sa cenom kada se firma prodaje pod pritiskom?', answer: 'Kupac zna da prodavac ne može da odustane i to koristi: dugovi se odbijaju od cene, deo cene ide na escrow račun, a ponuđača je manje. Što pritisak duže traje, cena više odražava imovinu nego poslovanje.' },
    ],
  },
];
