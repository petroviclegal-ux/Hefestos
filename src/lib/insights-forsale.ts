import type { Article } from './insights';

/**
 * Stefan Petrović on where companies for sale in Serbia are actually found,
 * why listings show the weaker part of the market, how to screen an offered
 * company in public registers before the first meeting, and how a direct
 * approach to owners works. Written for the "firme na prodaju" / "companies
 * for sale in Serbia" query cluster. The buy-side process itself (criteria to
 * completion) stays on /kupovina-firme/, which this article links to.
 *
 * ACCURACY: registers checked online on 23.12.2026.
 * - apr.gov.rs home page lists, among others, the registers "Privredna
 *   društva", "Finansijski izveštaji", "Založno pravo", "Sudske zabrane",
 *   "Stečajne mase" and the "Centralna evidencija stvarnih vlasnika", with
 *   searches at pretraga.apr.gov.rs. Financial statements are published as
 *   complete and arithmetically correct or as incomplete (APR guidance).
 * - nbs.rs, Enforced collection page: the "Debtors in enforced collection"
 *   service shows whether a company is blocked, the blockade amount and the
 *   number of days of insolvency, with data as of the previous business day;
 *   through the NBS web service it costs four dinars per registration number.
 *   The NBS web application "Регистар дужника у принудној наплати" searches
 *   by registration number (matični broj) or tax number (PIB). The result
 *   columns were not viewed.
 * - alsu.gov.rs: sections "Стечајни поступци" (debtor, court, administrator)
 *   and "Продаја имовине стечајних дужника" (sale notices).
 * Inference flagged to counsel: the end-of-June deadline for regular annual
 * financial statements (confirmed from press reports, statute not read);
 * the name of the Tax Administration certificate of settled obligations;
 * that a tax debt appears in the NBS register only once the Tax
 * Administration enforces; that sale of a bankrupt debtor as a legal entity
 * is available (relies on the linked bankruptcy article); that part of the
 * listings offer dormant shell companies; that buyers answering listings
 * often look for a price below value. Statements on the quality of listed
 * companies are professional judgment, not market statistics. The search
 * funnel example uses invented figures and says so.
 */

const COVER = '/images/team/alexey-kichaykin-hefestos-capital.jpg';

export const forSaleEn: Article[] = [
  {
    slug: 'companies-for-sale-in-serbia',
    date: '2026-07-08',
    author: 'alexey-kichaykin',
    title: 'Companies for Sale in Serbia: Where to Find and How to Check',
    description:
      'Where to find companies for sale in Serbia, what listings leave out, how to check one in APR, NBS and bankruptcy registers, and how to approach owners.',
    keywords: [
      'companies for sale in Serbia',
      'business for sale Serbia',
      'buy a company in Serbia',
      'check a Serbian company',
      'Serbian business register search',
      'company account blocked Serbia check',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital',
      caption: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'A search for companies for sale in Serbia usually ends on listing sites: classified ad portals, business-for-sale marketplaces, posts by brokers. Those sites carry only part of what is actually for sale, and the part where weak offers outnumber good ones by more than elsewhere in the market. The acquisition itself, from valuation to registration of the new owner, is described on [buying a company in Serbia](kupovina-firme).' },
      { kind: 'h2', text: 'Where companies for sale are found' },
      { kind: 'p', text: 'There are four sources, and the quality of what each offers differs.' },
      { kind: 'ul', items: [
        'Listings and business-for-sale sites. Cheap and fast to search, but every listing is posted by an owner willing to make the sale public. Some listings offer a dormant company with a trading history, a tax number and references, and no staff or revenue.',
        'Brokers, accountants, banks and lawyers. An owner thinking about a sale tells their accountant or bank first. That information circulates in a small circle and rarely reaches a buyer nobody there knows.',
        'Bankruptcy sales. The Agency for Licensing of Bankruptcy Administrators (ALSU) publishes on its website a list of bankruptcy proceedings and notices of sales of bankrupt debtors’ assets. The buyer acquires assets, or the bankrupt debtor as a legal entity, under the rules set out in [buying out of bankruptcy](insights/buying-out-of-bankruptcy-what-you-get).',
        'A direct approach to the owners of companies the buyer has chosen. The slowest route. The buyer knows from the start that the company fits its criteria, and the open question is whether the owner wants to sell.',
      ] },
      { kind: 'h2', text: 'Why listings show the weaker part of the market' },
      { kind: 'p', text: 'The owner of a healthy company has good reasons to keep a sale quiet. Staff who hear the company is for sale start looking for other jobs, competitors mention it to customers, and the bank starts asking questions. An owner who lists anyway is usually under time pressure, or has already tried to sell through acquaintances without result.' },
      { kind: 'p', text: 'Good companies do appear in listings. A listed company should still be checked harder, and before anything is signed other than a confidentiality agreement. The asking price is a signal as well. When a listing gives a lump sum with no revenue or earnings figures, the seller has usually not had the business valued, and the price talk will start from a number with no basis behind it. How a price is built from earnings is covered in [how to value a business](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'The first hour: checking public registers' },
      { kind: 'p', text: 'The company’s registration number is enough to start. The registers below are public and searchable online.' },
      {
        kind: 'table',
        caption: 'Public registers to check before the first meeting',
        head: ['Register', 'What it shows', 'What to look for'],
        rows: [
          ['APR, Companies (Privredna društva)', 'Founders, representatives, capital, registered activity and status', 'Status other than active (liquidation, bankruptcy), recent changes of director or owner, who may sign for the company'],
          ['APR, Financial Statements', 'Published annual financial statements', 'Three-year trend in revenue and result, a loss larger than equity, a statement published as incomplete'],
          ['APR, Pledges (Založno pravo)', 'Registered pledges over movables and rights', 'A pledge over equipment, inventory or the share being bought'],
          ['APR, Court Bans (Sudske zabrane)', 'Registered court bans', 'A ban on disposing of assets or of the share'],
          ['APR, Central Records of Beneficial Owners', 'The individuals who ultimately control the company', 'Whether the beneficial owner is the person negotiating the sale'],
          ['NBS, Register of debtors in enforced collection', 'Whether the account is blocked, the blockade amount, the number of days of insolvency', 'Any blockade at all, and the days of insolvency; data are as of the previous business day'],
          ['ALSU, Bankruptcy proceedings and sales of bankrupt debtors’ assets', 'Bankrupt debtors with their court and administrator; sale notices', 'Whether a key customer or supplier is in bankruptcy; for a bankruptcy purchase, the terms of the sale'],
        ],
        note: 'Registers and their content as shown on apr.gov.rs, nbs.rs and alsu.gov.rs in December 2026. The NBS web service for many companies at once costs four dinars per registration number.',
      },
      { kind: 'p', text: 'Look at no fewer than three years of financial statements. Falling revenue alongside rising receivables, or a loss that has wiped out the capital, is a question for the seller before going further. Regular annual statements are filed with the APR by the end of June of the following year, so the latest public balance sheet can be well over a year old; for the current year the buyer asks the seller for a trial balance and management accounts.' },
      { kind: 'h2', text: 'Four red flags' },
      { kind: 'h3', text: 'A blocked account' },
      { kind: 'p', text: 'A company whose account is blocked cannot dispose of its money freely, and every customer payment goes to creditors in the statutory order. If the blockade is in the past, the questions are who started the enforcement and whether the claim was settled or only postponed. What a blockade means for the business is covered in [company account frozen](insights/company-account-frozen-what-happens-next).' },
      { kind: 'h3', text: 'Tax debt' },
      { kind: 'p', text: 'A debt to the Tax Administration shows in the NBS register only once the Tax Administration starts enforced collection. Until then it is visible only in the company’s books. The buyer therefore asks for a recent Tax Administration certificate of settled tax obligations and a list of tax audits for the years not yet time-barred, with any assessments. In a share purchase the tax debt stays in the company and passes to the new owner with it.' },
      { kind: 'h3', text: 'Owner dependency' },
      { kind: 'p', text: 'An owner who personally holds the largest customers or personally guarantees the company’s loans is selling a business that partly leaves with them. In the first conversation, ask how much revenue the five largest customers bring, who negotiates with them and who signs the contracts.' },
      { kind: 'h3', text: 'Related-party arrangements' },
      { kind: 'p', text: 'A company that operates from premises the owner owns, sells through a relative’s company or buys from a supplier the owner holds a stake in reports a result that depends on those contracts. After the sale the owner has no reason to keep them on the same terms. The accounts show this only indirectly, for instance as high rent in a company with no property. The buyer asks for a list of every related-party contract and recalculates the result at market terms. Everything the buyer later reviews in depth is listed in [due diligence](insights/due-diligence-what-buyers-look-for).' },
      { kind: 'h2', text: 'How a direct approach to owners works' },
      { kind: 'p', text: 'It starts from criteria: sector, revenue range, region, the stake being bought. A long list of companies that fit is drawn from the activities registered with the APR and the published financial statements, then narrowed by hand, company by company, on results, ownership and the registers in the table above.' },
      { kind: 'p', text: 'The owner gets a letter or a personal call with a short message: there is a buyer for a company like theirs, the buyer’s name is disclosed after a confidentiality agreement, and the conversation commits them to nothing. A common answer is that the company is not for sale. Some owners add that they would talk in a few years, and that answer is recorded, because circumstances change: succession, health, a competitor’s offer.' },
      {
        kind: 'bars',
        title: 'Example search for a building materials distributor, number of companies',
        unit: 'companies',
        items: [
          { label: 'Long list from registers', value: 40 },
          { label: 'Left after manual review', value: 18 },
          { label: 'Owners who agreed to talk', value: 6 },
          { label: 'Sent data after an NDA', value: 2 },
        ],
        note: 'Invented figures, for a buyer looking for a distributor in Vojvodina with revenue of €3 to 10 million.',
      },
      { kind: 'p', text: 'From the first letter to a letter of intent takes several months, longer than answering a listing, and at the end the buyer is negotiating for a company it picked itself. What the confidentiality agreement should contain is covered in [the confidentiality agreement](insights/confidentiality-agreement-in-a-sale-process), and the steps after the letter of intent in [how to buy a company](insights/how-to-buy-a-company-acquisition-process).' },
      { kind: 'h2', text: 'For owners selling a company' },
      { kind: 'p', text: 'An owner who is thinking of listing the company should know what a listing sets off. Buyers who answer listings often hope for a price below value, and news of the sale reaches staff and customers before a serious buyer appears. The alternative is for an adviser to prepare the data and approach a chosen group of buyers under confidentiality agreements, so the seller knows who has seen the company’s figures. That process is described on [selling a company in Serbia](prodaja-firme), and the choice of structure in [share deal or asset deal](insights/share-deal-or-asset-deal-in-serbia).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Buying a company in Serbia', to: 'kupovina-firme' },
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
        { label: 'Due diligence: what buyers look for', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'Buying out of bankruptcy', to: 'insights/buying-out-of-bankruptcy-what-you-get' },
        { label: 'Share deal or asset deal in Serbia', to: 'insights/share-deal-or-asset-deal-in-serbia' },
      ] },
      { kind: 'p', text: 'This article describes practice and public registers and is not legal advice on a particular acquisition.' },
    ],
    faq: [
      { question: 'Where can I find companies for sale in Serbia?', answer: 'On listing and business-for-sale sites, through brokers, accountants and banks, in bankruptcy sales published by ALSU, and by approaching the owners of companies that fit your criteria directly. Listings are the easiest to search and carry the smallest and weakest part of the market.' },
      { question: 'How do I check a Serbian company before buying it?', answer: 'With its registration number, in the APR registers of companies, financial statements, pledges, court bans and beneficial owners, and in the NBS register of debtors in enforced collection. Tax debt that is not yet enforced does not show there, so ask the seller for a recent Tax Administration certificate.' },
      { question: 'How can I see whether a company’s account is blocked?', answer: 'In the NBS register of debtors in enforced collection, searched by registration number or tax number. It shows whether the account is blocked, the blockade amount and the number of days of insolvency, as of the previous business day.' },
      { question: 'Is it safe to buy a company from a listing?', answer: 'It can be, with stricter checks: the public registers before the first meeting, a confidentiality agreement before any data, and due diligence before signing. A dormant company with a trading history carries every liability from that history.' },
    ],
  },
];

export const forSaleSr: Article[] = [
  {
    slug: 'companies-for-sale-in-serbia',
    date: '2026-07-08',
    author: 'alexey-kichaykin',
    title: 'Firme na prodaju u Srbiji: gde ih naći i kako ih proveriti',
    description:
      'Gde kupci nalaze firme na prodaju u Srbiji, šta oglasi ne pokazuju, kako proveriti firmu u APR, NBS i stečajnim registrima i kako se pristupa vlasniku.',
    keywords: [
      'firme na prodaju',
      'firma na prodaju',
      'kupujem firmu',
      'prodajem firmu',
      'firme na prodaju Srbija',
      'provera firme APR',
      'provera blokade firme',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a',
      caption: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'Ko pretražuje firme na prodaju najčešće završi na oglasima: portali za male oglase, berze firmi, objave posrednika. Tamo je samo deo firmi koje su u Srbiji stvarno na prodaji, i to deo u kome je slabih ponuda srazmerno više nego na ostatku tržišta. Sama kupovina, od procene vrednosti do upisa novog vlasnika, opisana je na stranici [kupovina firme u Srbiji](kupovina-firme).' },
      { kind: 'h2', text: 'Gde se firme na prodaju zaista nalaze' },
      { kind: 'p', text: 'Postoje četiri izvora, i kvalitet ponude se među njima razlikuje.' },
      { kind: 'ul', items: [
        'Oglasi i berze firmi. Pretraga je jeftina i brza, ali svaki oglas postavlja vlasnik koji je spreman da vest o prodaji postane javna. Deo oglasa nudi praznu firmu sa istorijom poslovanja, PIB-om i referencama, bez zaposlenih i bez prihoda.',
        'Posrednici, računovođe, banke i advokati. Vlasnik koji razmišlja o prodaji to prvo kaže svom računovođi ili banci. Ta informacija kruži u uskom krugu i retko stigne do kupca koga tamo niko ne poznaje.',
        'Stečajne prodaje. Agencija za licenciranje stečajnih upravnika (ALSU) na svom sajtu objavljuje spisak stečajnih postupaka i oglase za prodaju imovine stečajnih dužnika. Kupuje se imovina ili stečajni dužnik kao pravno lice, po pravilima opisanim u tekstu o [kupovini iz stečaja](insights/buying-out-of-bankruptcy-what-you-get).',
        'Direktan pristup vlasnicima firmi koje je kupac sam odabrao. Najsporiji put. Kupac od početka zna da firma odgovara njegovim kriterijumima, a otvoreno je samo pitanje da li vlasnik želi da proda.',
      ] },
      { kind: 'h2', text: 'Zašto oglasi pokazuju slabiji deo tržišta' },
      { kind: 'p', text: 'Vlasnik zdrave firme ima dobre razloge da prodaju ne oglašava. Zaposleni koji čuju da se firma prodaje počinju da traže drugi posao, konkurenti to pominju kupcima, a banka počinje da postavlja pitanja. Vlasnik koji ipak postavi oglas najčešće je pod vremenskim pritiskom, ili je prodaju već pokušao preko poznanika, bez uspeha.' },
      { kind: 'p', text: 'Dobre firme se pojavljuju i na oglasima. Oglašenu firmu ipak treba proveriti strože, i to pre nego što se potpiše bilo šta osim ugovora o poverljivosti. Tražena cena je takođe signal. Kada oglas navodi ukupan iznos bez podataka o prihodu i rezultatu, prodavac obično nije radio procenu vrednosti, pa razgovor o ceni kreće od broja iza koga nema računice. Kako se cena izvodi iz rezultata opisano je u tekstu o [proceni vrednosti firme](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'Prvih sat vremena: provera u javnim registrima' },
      { kind: 'p', text: 'Za početak je dovoljan matični broj firme. Registri iz tabele su javni i pretražuju se preko interneta.' },
      {
        kind: 'table',
        caption: 'Javni registri koje treba proveriti pre prvog sastanka',
        head: ['Registar', 'Šta pokazuje', 'Na šta obratiti pažnju'],
        rows: [
          ['APR, Privredna društva', 'Osnivači, zastupnici, kapital, upisana delatnost i status', 'Status različit od aktivnog (likvidacija, stečaj), skorašnje promene direktora ili vlasnika, ko sme da potpisuje za firmu'],
          ['APR, Finansijski izveštaji', 'Javno objavljeni godišnji finansijski izveštaji', 'Kretanje prihoda i rezultata za tri godine, gubitak veći od kapitala, izveštaj objavljen kao nepotpun'],
          ['APR, Založno pravo', 'Upisane zaloge na pokretnim stvarima i pravima', 'Zaloga na opremi, zalihama ili udelu koji se kupuje'],
          ['APR, Sudske zabrane', 'Upisane sudske zabrane', 'Zabrana raspolaganja imovinom ili udelom'],
          ['APR, Centralna evidencija stvarnih vlasnika', 'Fizička lica koja stvarno kontrolišu firmu', 'Da li je stvarni vlasnik osoba koja pregovara o prodaji'],
          ['NBS, Registar dužnika u prinudnoj naplati', 'Da li je račun blokiran, iznos blokade, broj dana nelikvidnosti', 'Bilo kakva blokada i broj dana nelikvidnosti; podaci su sa stanjem od prethodnog radnog dana'],
          ['ALSU, Stečajni postupci i Prodaja imovine stečajnih dužnika', 'Stečajni dužnici sa sudom i stečajnim upravnikom; oglasi prodaje', 'Da li je neki ključni kupac ili dobavljač u stečaju; kod kupovine iz stečaja, uslovi prodaje'],
        ],
        note: 'Registri i njihov sadržaj kako su prikazani na apr.gov.rs, nbs.rs i alsu.gov.rs u decembru 2026. NBS veb-servis za proveru većeg broja firmi naplaćuje 4 dinara po matičnom broju.',
      },
      { kind: 'p', text: 'Finansijski izveštaji se gledaju za najmanje tri godine. Pad prihoda uz rast potraživanja od kupaca, ili gubitak koji je pojeo kapital, pitanje je za prodavca pre nego što se ide dalje. Redovni godišnji izveštaj predaje se APR-u do kraja juna naredne godine, pa poslednji javni bilans može biti star i više od godinu dana. Za tekuću godinu kupac od prodavca traži bruto bilans i interne izveštaje.' },
      { kind: 'h2', text: 'Četiri crvene zastavice' },
      { kind: 'h3', text: 'Blokiran račun' },
      { kind: 'p', text: 'Firma čiji je račun blokiran ne raspolaže slobodno svojim novcem, a svaka uplata kupca odlazi poveriocima po propisanom redosledu. Ako je blokada bila ranije, pitanje je ko je pokrenuo naplatu i da li je dug izmiren ili samo odložen. Šta blokada znači za poslovanje opisano je u tekstu [firma u blokadi](insights/company-account-frozen-what-happens-next).' },
      { kind: 'h3', text: 'Poreski dug' },
      { kind: 'p', text: 'Dug prema Poreskoj upravi vidi se u registru NBS tek kada Poreska uprava pokrene prinudnu naplatu. Do tada se vidi samo u knjigama firme. Kupac zato od prodavca traži sveže uverenje Poreske uprave o izmirenim poreskim obavezama i spisak poreskih kontrola za godine koje još nisu zastarele, sa rešenjima ako ih ima. Kod kupovine udela poreski dug ostaje u firmi i sa njom prelazi na novog vlasnika.' },
      { kind: 'h3', text: 'Zavisnost od vlasnika' },
      { kind: 'p', text: 'Vlasnik koji lično drži najveće kupce ili lično jemči za kredite firme prodaje posao koji delom odlazi sa njim. U prvom razgovoru treba pitati koliko prihoda donosi pet najvećih kupaca, ko sa njima pregovara i ko potpisuje ugovore. Odgovori se proveravaju kasnije; u ovoj fazi služe da se odluči da li uopšte ići dalje.' },
      { kind: 'h3', text: 'Ugovori sa povezanim licima' },
      { kind: 'p', text: 'Firma koja radi u prostoru vlasnika, prodaje preko firme njegovog srodnika ili kupuje od dobavljača u kome vlasnik ima udeo iskazuje rezultat koji zavisi od tih ugovora. Posle prodaje vlasnik više nema razlog da ih zadrži pod istim uslovima. U bilansu se to vidi samo posredno, na primer kao visok trošak zakupa u firmi bez nekretnina. Kupac traži spisak svih ugovora sa povezanim licima i preračunava rezultat po tržišnim uslovima. Sve što kupac kasnije detaljno proverava navedeno je u tekstu o [dubinskoj analizi](insights/due-diligence-what-buyers-look-for).' },
      { kind: 'h2', text: 'Kako izgleda direktan pristup vlasniku' },
      { kind: 'p', text: 'Počinje se od kriterijuma: delatnost, raspon prihoda, region, udeo koji se kupuje. Iz delatnosti upisanih u APR i javno objavljenih finansijskih izveštaja pravi se široka lista firmi koje odgovaraju, a zatim se ručno sužava, firmu po firmu, prema rezultatu, vlasničkoj strukturi i podacima iz registara iz tabele.' },
      { kind: 'p', text: 'Vlasniku se piše ili ga se lično zove, sa kratkom porukom: postoji kupac za firmu poput njegove, ime kupca se otkriva posle potpisanog ugovora o poverljivosti, a razgovor ga ni na šta ne obavezuje. Čest odgovor je da firma nije na prodaji. Neki vlasnici dodaju da bi razgovarali za nekoliko godina, i taj odgovor se beleži, jer se okolnosti menjaju: nasledstvo, zdravlje, ponuda konkurenta.' },
      {
        kind: 'bars',
        title: 'Primer pretrage za distributera građevinskog materijala, broj firmi',
        unit: 'firmi',
        items: [
          { label: 'Široka lista iz registara', value: 40 },
          { label: 'Posle ručne provere', value: 18 },
          { label: 'Vlasnici koji su pristali na razgovor', value: 6 },
          { label: 'Dostavili podatke posle NDA', value: 2 },
        ],
        note: 'Izmišljeni brojevi, za kupca koji traži distributera u Vojvodini sa prihodom od 3 do 10 miliona evra.',
      },
      { kind: 'p', text: 'Od prvog pisma do pisma o namerama prođe nekoliko meseci, više nego kod odgovora na oglas, a kupac na kraju pregovara o firmi koju je sam izabrao. Šta treba da sadrži ugovor o poverljivosti opisano je u tekstu o [ugovoru o poverljivosti](insights/confidentiality-agreement-in-a-sale-process), a koraci posle pisma o namerama u tekstu [kako kupiti firmu](insights/how-to-buy-a-company-acquisition-process).' },
      { kind: 'h2', text: 'Za vlasnike koji prodaju firmu' },
      { kind: 'p', text: 'Vlasnik koji razmišlja o oglasu „prodajem firmu“ treba da zna šta oglas pokreće. Kupci koji se javljaju na oglase često računaju na cenu ispod vrednosti, a vest o prodaji stiže do zaposlenih i kupaca pre nego što se pojavi ozbiljan kupac. Druga mogućnost je da savetnik pripremi podatke i obrati se odabranom krugu kupaca pod ugovorom o poverljivosti, tako da prodavac zna ko je video brojeve firme. Taj postupak opisan je na stranici [prodaja firme](prodaja-firme), a izbor strukture u tekstu o [prodaji udela ili imovine](insights/share-deal-or-asset-deal-in-serbia).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kupovina firme u Srbiji', to: 'kupovina-firme' },
        { label: 'Prodaja firme u Srbiji', to: 'prodaja-firme' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
        { label: 'Dubinska analiza: šta kupac proverava', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'Kupovina iz stečaja', to: 'insights/buying-out-of-bankruptcy-what-you-get' },
        { label: 'Prodaja udela ili imovine', to: 'insights/share-deal-or-asset-deal-in-serbia' },
      ] },
      { kind: 'p', text: 'Tekst opisuje praksu i javne registre i nije pravni savet za konkretnu kupovinu.' },
    ],
    faq: [
      { question: 'Gde mogu da nađem firme na prodaju u Srbiji?', answer: 'Na oglasima i berzama firmi, preko posrednika, računovođa i banaka, u stečajnim prodajama koje objavljuje ALSU i direktnim pristupom vlasnicima firmi koje odgovaraju vašim kriterijumima. Oglasi se najlakše pretražuju, a na njima je najmanji i najslabiji deo tržišta.' },
      { question: 'Kako da proverim firmu pre kupovine?', answer: 'Po matičnom broju, u registrima APR (privredna društva, finansijski izveštaji, založno pravo, sudske zabrane, stvarni vlasnici) i u registru dužnika u prinudnoj naplati NBS. Poreski dug koji još nije u prinudnoj naplati se tamo ne vidi, pa od prodavca treba tražiti sveže uverenje Poreske uprave.' },
      { question: 'Kako da proverim da li je firma u blokadi?', answer: 'U registru dužnika u prinudnoj naplati Narodne banke Srbije, pretragom po matičnom ili poreskom broju. Registar pokazuje da li je račun blokiran, iznos blokade i broj dana nelikvidnosti, sa stanjem od prethodnog radnog dana.' },
      { question: 'Da li je bezbedno kupiti firmu sa oglasa?', answer: 'Može biti, uz strožu proveru: javni registri pre prvog sastanka, ugovor o poverljivosti pre bilo kakvih podataka i dubinska analiza pre potpisivanja. Prazna firma sa istorijom poslovanja nosi i sve obaveze iz te istorije.' },
    ],
  },
];
