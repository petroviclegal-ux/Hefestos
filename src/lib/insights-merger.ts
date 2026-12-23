import type { Article } from './insights';

/**
 * Stefan Petrović on statutory mergers of Serbian companies: merger by
 * absorption (pripajanje) and merger by formation of a new company
 * (spajanje), and how a merger differs from an acquisition by share purchase.
 *
 * ACCURACY: provisions read in the Paragraf Lex text of the Zakon o
 * privrednim društvima on 23.12.2026: ZPD čl. 211, 474, 475, 476, 477,
 * 483–487, 490, 491, 493–511, 514, 514a, 514b. Merger control thresholds are
 * not stated; the article links to merger-control-filing-in-serbia.
 * Inferences flagged to counsel: (1) that the čl. 475 deadlines for
 * dissenting shareholders (15 days to request, 60 days to pay) apply to d.o.o.
 * members through čl. 477, which applies those rules "shodno" unless the
 * founding act provides otherwise; (2) that the court-appointed auditor's
 * report must be finished before the one-month inspection period, because
 * čl. 496 opens the čl. 490 documents, which include that report, to members
 * for at least a month before the meeting; (3) čl. 511 says the interim
 * measure banning the status change is ordered "na zahtev društva"; the
 * article states only that the court may order it, without saying who asks.
 * The remark that a share purchase is often followed by an absorption is a
 * description of deal structure, not a statutory rule. Tax consequences of a
 * status change are not covered. Worked examples use invented figures and
 * say so.
 */

const COVER = '/images/team/stefan-petrovic-advokat-akcije.jpg';

export const mergerEn: Article[] = [
  {
    slug: 'merger-of-companies-serbia',
    date: '2026-06-10',
    author: 'stefan-petrovic',
    title: 'Merger of Companies in Serbia: Statutory Merger Procedure',
    description:
      'Statutory merger in Serbia: the merger agreement, the court-appointed auditor, 60-day publication, creditor rights and how it differs from a share deal.',
    keywords: [
      'merger of companies in Serbia',
      'statutory merger Serbia',
      'merger by absorption Serbia',
      'status change Serbia',
      'mergers and acquisitions Serbia',
    ],
    cover: {
      src: COVER,
      alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital',
      caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'In Serbian company law a merger is a status change (statusna promena): a company transfers its assets and liabilities to another company, and its members receive shares in the company that takes them over (Art. 483 of the Companies Act). The transferring company is deleted from the register without liquidation. Nobody pays a seller. In an acquisition a buyer pays for the shares and the company carries on unchanged.' },
      { kind: 'h2', text: 'Absorption and merger by formation' },
      { kind: 'p', text: 'The Act lists four status changes: merger by absorption (pripajanje), merger by formation of a new company (spajanje), division and spin-off (Art. 485). In an absorption, one or more companies transfer everything to an existing company and cease to exist (Art. 486). In a merger by formation, two or more companies set up a new company, transfer everything to it, and all of them cease (Art. 487). Absorption is usually simpler: the surviving company keeps its registration and contracts, and only the absorbed company’s assets move.' },
      { kind: 'p', text: 'A d.o.o. can merge with an a.d. A company in liquidation or bankruptcy cannot take part, unless the merger is a reorganisation measure under the Bankruptcy Act (Art. 484). A status change may not breach competition law (Art. 483); whether it must be notified to the Commission depends on turnover thresholds, explained in [merger control in Serbia](insights/merger-control-filing-in-serbia).' },
      { kind: 'h2', text: 'Merger and acquisition compared' },
      {
        kind: 'table',
        caption: 'Absorption, merger by formation and share purchase',
        head: ['', 'Absorption (pripajanje)', 'Merger by formation (spajanje)', 'Share purchase (acquisition)'],
        rows: [
          ['What passes', 'All assets and liabilities of the absorbed company', 'All assets and liabilities of every merging company', 'The shares; the company keeps its assets and liabilities'],
          ['What the owners receive', 'Shares in the absorbing company, plus cash of up to 10% of their nominal value', 'Shares in the new company, plus cash of up to 10% of their nominal value', 'The purchase price, paid by the buyer'],
          ['The company afterwards', 'Absorbed company deleted without liquidation', 'All merging companies deleted', 'Continues under a new owner'],
          ['Decision in a d.o.o.', 'Two-thirds of all members’ votes in each company', 'Two-thirds of all members’ votes in each company', 'Agreement between seller and buyer'],
          ['Creditors', 'May ask for protection within 30 days of publication', 'May ask for protection within 30 days of publication', 'Keep the same debtor'],
        ],
        note: 'Arts 211, 483, 486, 487, 505 and 509 of the Companies Act. The founding act may set another majority, but not below a simple majority of all votes.',
      },
      { kind: 'p', text: 'The two are often combined: a buyer acquires 100% of a target in a [share deal](insights/share-deal-or-asset-deal-in-serbia), pays the price there, and later absorbs the target through the simplified procedure described below.' },
      { kind: 'h2', text: 'Documents' },
      { kind: 'p', text: 'The management of each company prepares the draft merger agreement, financial statements with an auditor’s opinion as at a date no more than six months before the meeting that decides on the merger, an auditor’s report on the merger, a directors’ report and the proposed decision (Art. 490). Within six months of the year end the last annual statements will do; after that, audited half-year statements.' },
      { kind: 'p', text: 'The agreement states at least the exchange ratio and any cash payment, the assets and liabilities transferred, the accounting cut-off date and the terms on which employees continue to work, with the list of members and the shares each receives attached (Art. 491). It is signed in writing, with signatures certified.' },
      { kind: 'p', text: 'The auditor is appointed by the court in non-contentious proceedings at a company’s request and must deliver the report within the period the court sets, at most two months from appointment (Art. 493). The report gives an opinion on whether the exchange ratio is fair and reasonable and names the valuation methods and weights used. With unanimous consent most of this can be dropped: all members of a company can waive its financial statements and directors’ report, and outside public joint stock companies all members of every participant can waive the auditor’s report (Art. 490).' },
      { kind: 'h2', text: 'Publication and the minimum periods' },
      { kind: 'p', text: 'The draft agreement is published on the company’s website, if it has one, and filed with the business register for publication at least 60 days before the meeting (Art. 495). Publication counts as notice to creditors. Known creditors with claims of at least RSD 2,000,000 also receive a written notice no later than 30 days before the meeting (Art. 497). Members must be able to inspect the documents, together with the last three annual statements of every participating company, for at least one month before the meeting (Art. 496).' },
      {
        kind: 'timeline',
        title: 'Statutory periods, counted from publication of the draft',
        unit: 'days',
        items: [
          { label: 'Draft published; meeting no earlier than day 60', start: 0, end: 60 },
          { label: 'Creditors ask for protection; members sue for a top-up', start: 0, end: 30 },
          { label: 'Written notice to creditors with claims of RSD 2m or more, at the latest', start: 0, end: 30 },
          { label: 'Documents open for inspection, at least one month', start: 30, end: 60 },
          { label: 'Meetings decide', start: 60, end: 61 },
          { label: 'Dissenting members request buy-out, then are paid', start: 61, end: 136 },
        ],
        note: 'Arts 495 to 497, 507 and 509 of the Companies Act; buy-out periods from Art. 475, which Art. 477 applies to d.o.o. members. The court-appointed auditor has up to two months and must finish before the inspection period. Registration follows the buy-out.',
      },
      { kind: 'h2', text: 'The decision' },
      { kind: 'p', text: 'In a d.o.o. the meeting decides on a status change by two-thirds of the votes of all members. The founding act may set a different majority, though not lower than a simple majority of all votes (Art. 211). In a joint stock company the threshold is three-quarters of the votes of shareholders present, unless the articles require more (Art. 498). The absorbing company amends its founding act and increases its capital at the same meeting. The agreement takes effect once the meetings of all participants have approved it (Art. 499). A merger decision can be challenged in court, but not on the ground of the exchange ratio (Art. 500).' },
      { kind: 'h2', text: 'Members who disagree' },
      { kind: 'p', text: 'A member who voted against may require the company to buy its share at the price set in the merger decision, and may sue if it considers that price below market value (Art. 508, with Arts 474 and 476). Registration waits until every dissenting member has been paid (Art. 504), so a large dissenting stake delays the merger and costs cash.' },
      { kind: 'p', text: 'A member who stays in but thinks the ratio shortchanged it can sue the absorbing company for a top-up within 30 days of publication (Art. 507). The court may award at most 10% of the nominal value of the member’s exchanged shares, and the absorbing company must then pay the proportional amount to every member whose shares of the same class were exchanged. Cash that the agreement itself pays to members is capped at 10% of the total nominal value of the shares they receive (Art. 483).' },
      { kind: 'p', text: 'An example with invented figures: Company B, with registered capital of RSD 500,000 and a value of €1,000,000, is absorbed by Company A. B’s members receive shares in A with a total nominal value of RSD 400,000. The agreement may pay them at most RSD 40,000 in cash, and a court top-up cannot exceed RSD 50,000 across all of them. Both caps run on nominal value, so the ratio is worth negotiating before the vote, and a member who still disagrees afterwards does better with the buy-out right.' },
      { kind: 'h2', text: 'Creditors' },
      { kind: 'p', text: 'A creditor whose claim arose before registration and who considers that the merger puts payment at risk may, within 30 days of publication, ask for protection: a pledge or guarantee, changed terms or termination of its contract, separate management of the transferring company’s assets until it is paid, or another measure that leaves it no worse off than before (Art. 509). The right exists only where the companies’ financial position makes protection necessary. Secured creditors and creditors in the first or second payment rank under the Bankruptcy Act do not have it (Art. 510). If protection is not given within 15 days of the request, the creditor may sue, and the court may order an interim measure banning the status change (Art. 511). A lender that sues can stop the timetable, so the main lenders are best approached before publication.' },
      { kind: 'h2', text: 'Registration and its effects' },
      { kind: 'p', text: 'The merger is registered for both companies after the agreement takes effect, and the absorbed company is deleted (Art. 504). On the registration date its assets and liabilities pass to the absorbing company, which becomes the new debtor; its members become members of the absorbing company, its shares are cancelled, and its employees continue working in the absorbing company (Art. 505). Mutual claims between the two companies are extinguished. Licences, concessions and other privileges pass unless the rules under which they were granted say otherwise. Real estate passes by entry in the real estate cadastre on the basis of the merger agreement.' },
      { kind: 'p', text: 'Directors are jointly liable to members for damage caused intentionally or through gross negligence in the merger, with a three-year deadline from publication of the registration (Art. 514).' },
      { kind: 'h2', text: 'Simplified procedure inside a group' },
      { kind: 'p', text: 'Where the absorbing company holds at least 90% of the absorbed company’s capital, its own meeting does not need to decide, provided it published the draft at least one month before the absorbed company’s meeting, kept the documents open for that month, and shareholders with at least 5% of its capital did not demand a meeting (Art. 501). The absorbed company then needs neither the auditor’s report on the merger nor the directors’ report. If the parent is the sole member, the agreement contains no share exchange and the parent’s capital is not increased (Arts 491 and 503). Cross-border mergers with EU and EEA companies have their own rules (Arts 514a and 514b).' },
      { kind: 'h2', text: 'Before the draft is published' },
      { kind: 'p', text: 'The statutory periods fix the calendar, counted back from the meeting. What is left to negotiate is the exchange ratio, which rests on a [valuation of both companies](insights/how-to-value-a-business) and on what [due diligence](insights/due-diligence-what-buyers-look-for) shows. The alternatives to a merger are on [M&A advisory in Serbia](ma-advisory-serbia), [buying a company](kupovina-firme) and [selling a company](prodaja-firme).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Share deal or asset deal: selling a business in Serbia', to: 'insights/share-deal-or-asset-deal-in-serbia' },
        { label: 'Merger control in Serbia: when a deal needs clearance', to: 'insights/merger-control-filing-in-serbia' },
        { label: 'Due diligence: what buyers check', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'How to value a business', to: 'insights/how-to-value-a-business' },
        { label: 'Capital increase in a Serbian d.o.o.', to: 'insights/capital-increase-in-a-serbian-doo' },
        { label: 'Leaving or expelling a member of a d.o.o.', to: 'insights/member-exit-and-expulsion-doo-serbia' },
        { label: 'Tax on selling a company in Serbia', to: 'insights/tax-on-selling-a-company' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
        { label: 'Buying a company in Serbia', to: 'kupovina-firme' },
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
      ] },
      { kind: 'p', text: 'This article describes the statutory rules and is not legal advice on a particular transaction.' },
    ],
    faq: [
      { question: 'What is the difference between merger by absorption and merger by formation?', answer: 'In an absorption one or more companies transfer everything to an existing company and cease to exist (Art. 486 of the Companies Act). In a merger by formation two or more companies set up a new company and all of them cease (Art. 487).' },
      { question: 'How does a merger differ from an acquisition?', answer: 'In a merger the owners of the absorbed company receive shares in the absorbing company, with cash limited to 10% of their nominal value, and the absorbed company is deleted. In an acquisition a buyer pays the seller for the shares and the company continues with a new owner.' },
      { question: 'What majority approves a merger in a d.o.o.?', answer: 'Two-thirds of the votes of all members, in each participating company. The founding act may set another majority, but not lower than a simple majority of all votes (Art. 211).' },
      { question: 'How long does a merger take?', answer: 'The draft must be published at least 60 days before the meeting, and the court-appointed auditor has up to two months. If members dissent, they must be paid before registration, which under Art. 475 can take up to 75 days after the meeting.' },
    ],
  },
];

export const mergerSr: Article[] = [
  {
    slug: 'merger-of-companies-serbia',
    date: '2026-06-10',
    author: 'stefan-petrovic',
    title: 'Spajanje i pripajanje firmi: postupak i prava poverilaca',
    description:
      'Spajanje i pripajanje društava po ZPD: ugovor o statusnoj promeni, revizor, objava 60 dana pre skupštine, prava poverilaca i razlika od kupovine firme.',
    keywords: [
      'spajanje firmi',
      'pripajanje firme',
      'spajanje i pripajanje',
      'spajanja i akvizicije',
      'statusne promene',
      'pripajanje društva',
      'ugovor o statusnoj promeni',
    ],
    cover: {
      src: COVER,
      alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u',
      caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'U Zakonu o privrednim društvima spajanje i pripajanje su statusne promene: društvo prenosi imovinu i obaveze na drugo društvo, a njegovi članovi dobijaju udele ili akcije u društvu koje ih preuzima (član 483). Društvo prenosilac se briše iz registra bez likvidacije. Niko ne plaća prodavcu. Kod akvizicije kupac plaća udele, a firma posluje dalje nepromenjena.' },
      { kind: 'h2', text: 'Pripajanje i spajanje' },
      { kind: 'p', text: 'Zakon poznaje četiri statusne promene: pripajanje, spajanje, podelu i izdvajanje (član 485). Kod pripajanja jedno ili više društava prenosi celokupnu imovinu i obaveze na postojeće društvo i prestaje da postoji (član 486). Kod spajanja dva ili više društava osnivaju novo društvo, prenose na njega sve i sva prestaju (član 487). Pripajanje je obično jednostavnije: društvo sticalac zadržava matični broj i ugovore, a seli se samo imovina društva koje se pripaja.' },
      { kind: 'p', text: 'D.o.o. se može pripojiti akcionarskom društvu. Društvo u likvidaciji ili stečaju ne može da učestvuje, osim ako je statusna promena mera reorganizacije po zakonu o stečaju (član 484). Statusna promena ne sme da bude suprotna propisima o zaštiti konkurencije (član 483); da li spajanje firmi mora da se prijavi Komisiji zavisi od pragova prihoda, o čemu je tekst o [prijavi koncentracije](insights/merger-control-filing-in-serbia).' },
      { kind: 'h2', text: 'Spajanje i akvizicija uporedo' },
      {
        kind: 'table',
        caption: 'Pripajanje, spajanje i kupovina udela',
        head: ['', 'Pripajanje', 'Spajanje', 'Kupovina udela (akvizicija)'],
        rows: [
          ['Šta prelazi', 'Celokupna imovina i obaveze društva koje se pripaja', 'Celokupna imovina i obaveze svih društava koja se spajaju', 'Udeli; firma zadržava svoju imovinu i obaveze'],
          ['Šta dobijaju vlasnici', 'Udele u društvu sticaocu, uz novac do 10% njihove nominalne vrednosti', 'Udele u novom društvu, uz novac do 10% njihove nominalne vrednosti', 'Kupoprodajnu cenu od kupca'],
          ['Šta biva sa firmom', 'Društvo koje se pripaja briše se bez likvidacije', 'Sva društva koja se spajaju brišu se', 'Posluje dalje sa novim vlasnikom'],
          ['Odluka u d.o.o.', 'Dve trećine glasova svih članova u svakom društvu', 'Dve trećine glasova svih članova u svakom društvu', 'Ugovor prodavca i kupca'],
          ['Poverioci', 'Mogu da traže zaštitu u roku od 30 dana od objave', 'Mogu da traže zaštitu u roku od 30 dana od objave', 'Dužnik im ostaje isti'],
        ],
        note: 'Članovi 211, 483, 486, 487, 505 i 509 Zakona o privrednim društvima. Osnivački akt može predvideti drugu većinu, ali ne manju od obične većine glasova svih članova.',
      },
      { kind: 'p', text: 'Spajanja i akvizicije se često kombinuju: kupac [kupi 100% udela](insights/share-deal-or-asset-deal-in-serbia) u ciljnoj firmi, tu plati cenu, a kasnije je pripoji pojednostavljenim postupkom opisanim niže.' },
      { kind: 'h2', text: 'Akti i dokumenti' },
      { kind: 'p', text: 'Uprava svakog društva priprema nacrt ugovora o statusnoj promeni, finansijske izveštaje sa mišljenjem revizora sa stanjem najviše šest meseci pre dana skupštine koja odlučuje o statusnoj promeni, izveštaj revizora o statusnoj promeni, izveštaj direktora i predlog odluke (član 490). U prvih šest meseci posle kraja poslovne godine dovoljni su poslednji godišnji izveštaji, a posle toga polugodišnji, sa mišljenjem revizora.' },
      { kind: 'p', text: 'Ugovor sadrži naročito srazmeru zamene udela i eventualno novčano plaćanje, imovinu i obaveze koje se prenose, datum od koga se transakcije društva prenosioca računovodstveno smatraju transakcijama društva sticaoca i uslove pod kojima zaposleni nastavljaju rad, a uz njega ide spisak članova sa udelima koje svaki stiče (član 491). Zaključuje se u pisanoj formi, uz overu potpisa.' },
      { kind: 'p', text: 'Revizora na zahtev društva imenuje sud u vanparničnom postupku, a revizor izveštaj mora da dostavi u roku koji odredi sud, najduže dva meseca od imenovanja (član 493). U izveštaju daje mišljenje o tome da li je srazmera zamene pravična i primerena i navodi primenjene metode procene i pondere. Uz jednoglasnu saglasnost veći deo ovoga otpada: svi članovi društva mogu da se odreknu finansijskih izveštaja i izveštaja direktora, a van javnih akcionarskih društava svi članovi svih učesnika i izveštaja revizora (član 490).' },
      { kind: 'h2', text: 'Objava i zakonski rokovi' },
      { kind: 'p', text: 'Nacrt ugovora društvo objavljuje na svojoj internet stranici, ako je ima, i dostavlja registru privrednih subjekata radi objave najkasnije 60 dana pre skupštine (član 495). Objavom se smatra da su obavešteni i poverioci. Poznatim poveriocima sa potraživanjem od najmanje 2.000.000 dinara društvo šalje i pisano obaveštenje najkasnije 30 dana pre skupštine (član 497). Članovima mora biti omogućen uvid u dokumente, zajedno sa godišnjim finansijskim izveštajima svih društava učesnika za poslednje tri godine, najmanje mesec dana pre skupštine (član 496).' },
      {
        kind: 'timeline',
        title: 'Zakonski rokovi, računato od objave nacrta ugovora',
        unit: 'dana',
        items: [
          { label: 'Nacrt objavljen; skupština najranije 60. dana', start: 0, end: 60 },
          { label: 'Poverioci traže zaštitu; članovi tuže za doplatu', start: 0, end: 30 },
          { label: 'Pisano obaveštenje poveriocima sa 2 miliona dinara i više, najkasnije', start: 0, end: 30 },
          { label: 'Uvid u dokumente, najmanje mesec dana', start: 30, end: 60 },
          { label: 'Skupštine odlučuju', start: 60, end: 61 },
          { label: 'Nesaglasni članovi traže otkup, zatim isplata', start: 61, end: 136 },
        ],
        note: 'Članovi 495 do 497, 507 i 509 Zakona o privrednim društvima; rokovi za otkup iz člana 475, koji član 477 primenjuje i na članove d.o.o. Revizor koga imenuje sud ima najviše dva meseca i mora da završi pre perioda uvida. Registracija sledi posle isplate.',
      },
      { kind: 'h2', text: 'Odluka o statusnoj promeni' },
      { kind: 'p', text: 'U d.o.o. skupština odlučuje o statusnoj promeni većinom od dve trećine glasova svih članova. Osnivački akt može predvideti drugu većinu, ali ne manju od obične većine glasova svih članova (član 211). U akcionarskom društvu potrebna je tročetvrtinska većina glasova prisutnih akcionara, ako statutom nije određena veća (član 498). Društvo sticalac na istoj sednici menja osnivački akt i povećava kapital. Ugovor stupa na snagu kada ga odobre skupštine svih društava učesnika (član 499). Odluka se može pobijati tužbom, ali ne zbog utvrđene srazmere zamene (član 500).' },
      { kind: 'h2', text: 'Članovi koji se ne slažu' },
      { kind: 'p', text: 'Član koji je glasao protiv može da traži da mu društvo otkupi udeo po ceni utvrđenoj odlukom o statusnoj promeni, a ako smatra da cena ne odgovara tržišnoj vrednosti, može da podnese tužbu (član 508, u vezi sa članovima 474 i 476). Registracija čeka da svi nesaglasni članovi budu isplaćeni (član 504), pa veliki nesaglasni udeo odlaže pripajanje i košta novca.' },
      { kind: 'p', text: 'Član koji ostaje, a smatra da je oštećen srazmerom zamene, može u roku od 30 dana od objave da tuži društvo sticaoca za doplatu (član 507). Sud može da dosudi najviše 10% nominalne vrednosti njegovih zamenjenih udela, a društvo sticalac tada srazmeran iznos duguje svim članovima čiji su udeli iste vrste i klase zamenjeni. Novac koji sam ugovor isplaćuje članovima ograničen je na 10% ukupne nominalne vrednosti udela koje stiču (član 483).' },
      { kind: 'p', text: 'Primer sa izmišljenim brojevima: društvo B, sa osnovnim kapitalom od 500.000 dinara i vrednošću od 1.000.000 evra, pripaja se društvu A. Članovi društva B stiču udele u A ukupne nominalne vrednosti 400.000 dinara. Ugovor im može isplatiti najviše 40.000 dinara u novcu, a doplata koju dosudi sud ne može preći 50.000 dinara za sve njih zajedno. Oba ograničenja vezana su za nominalnu vrednost, pa se o srazmeri isplati pregovarati pre glasanja, a član koji se i posle toga ne slaže bolje prolazi sa pravom na otkup.' },
      { kind: 'h2', text: 'Poverioci' },
      { kind: 'p', text: 'Poverilac čije je potraživanje nastalo pre registracije i koji smatra da će statusna promena ugroziti njegovu naplatu može u roku od 30 dana od objave da traži zaštitu: zalogu ili jemstvo, izmenu uslova ili raskid ugovora, odvojeno upravljanje imovinom društva prenosioca do namirenja, ili drugu meru koja ga ne dovodi u lošiji položaj nego pre statusne promene (član 509). Pravo postoji samo ako finansijsko stanje društava čini zaštitu neophodnom. Nemaju ga obezbeđeni poverioci, ni poverioci iz prvog i drugog isplatnog reda po zakonu o stečaju (član 510). Ako zaštitu ne dobije u roku od 15 dana od zahteva, poverilac može da podnese tužbu, a sud može da odredi privremenu meru zabrane sprovođenja statusne promene (član 511). Banka koja podnese tužbu može da zaustavi ceo raspored, pa je sa glavnim poveriocima najbolje razgovarati pre objave.' },
      { kind: 'h2', text: 'Registracija i pravne posledice' },
      { kind: 'p', text: 'Statusna promena se registruje za oba društva posle stupanja ugovora na snagu, a društvo koje se pripaja briše se iz registra (član 504). Danom registracije njegova imovina i obaveze prelaze na društvo sticaoca, koje postaje novi dužnik; njegovi članovi postaju članovi društva sticaoca, njegovi udeli se poništavaju, a zaposleni nastavljaju rad u društvu sticaocu (član 505). Uzajamna potraživanja dva društva se gase. Dozvole, koncesije i druge povlastice prelaze, osim ako propisi po kojima su date određuju drugačije. Nepokretnosti prelaze upisom u katastar, na osnovu ugovora o statusnoj promeni.' },
      { kind: 'p', text: 'Direktori solidarno odgovaraju članovima za štetu prouzrokovanu namerno ili krajnjom nepažnjom pri statusnoj promeni, a tužba se podnosi u roku od tri godine od objave registracije (član 514).' },
      { kind: 'h2', text: 'Pojednostavljeni postupak u grupi' },
      { kind: 'p', text: 'Kada društvo sticalac ima najmanje 90% osnovnog kapitala društva koje se pripaja, njegova skupština ne mora da odlučuje, ako je objavilo nacrt najkasnije mesec dana pre skupštine društva prenosioca, omogućilo uvid tokom tog meseca i ako akcionari sa najmanje 5% kapitala nisu zahtevali sazivanje skupštine (član 501). Društvu prenosiocu tada ne trebaju izveštaj revizora o statusnoj promeni ni izveštaj direktora. Ako je matično društvo jedini član, ugovor ne sadrži podatke o zameni udela, a kapital matičnog društva se ne povećava (članovi 491 i 503). Prekogranično pripajanje i spajanje sa društvima iz EU i EEP ima posebna pravila (članovi 514a i 514b).' },
      { kind: 'h2', text: 'Pre objave nacrta' },
      { kind: 'p', text: 'Zakonski rokovi određuju kalendar, računato unazad od skupštine. Pregovara se o srazmeri zamene, koja počiva na [proceni vrednosti oba društva](insights/how-to-value-a-business) i na onome što pokaže [dubinska analiza](insights/due-diligence-what-buyers-look-for). Druge puteve opisuju stranice [M&A savetovanje u Srbiji](ma-advisory-serbia), [kupovina firme](kupovina-firme) i [prodaja firme](prodaja-firme).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Prodaja udela ili prodaja imovine firme', to: 'insights/share-deal-or-asset-deal-in-serbia' },
        { label: 'Prijava koncentracije: kada prodaja čeka Komisiju', to: 'insights/merger-control-filing-in-serbia' },
        { label: 'Dubinska analiza (due diligence) pri prodaji firme', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'Procena vrednosti firme', to: 'insights/how-to-value-a-business' },
        { label: 'Dokapitalizacija DOO', to: 'insights/capital-increase-in-a-serbian-doo' },
        { label: 'Istupanje i isključenje člana DOO', to: 'insights/member-exit-and-expulsion-doo-serbia' },
        { label: 'Porez pri prodaji firme', to: 'insights/tax-on-selling-a-company' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
        { label: 'Kupovina firme u Srbiji', to: 'kupovina-firme' },
        { label: 'Prodaja firme u Srbiji', to: 'prodaja-firme' },
      ] },
      { kind: 'p', text: 'Tekst opisuje zakonska pravila i nije pravni savet za konkretnu transakciju.' },
    ],
    faq: [
      { question: 'Koja je razlika između spajanja i pripajanja firmi?', answer: 'Kod pripajanja jedno ili više društava prenosi sve na postojeće društvo i prestaje da postoji (član 486 Zakona o privrednim društvima). Kod spajanja dva ili više društava osnivaju novo društvo i sva prestaju (član 487).' },
      { question: 'Po čemu se pripajanje razlikuje od kupovine firme?', answer: 'Kod pripajanja vlasnici društva koje se pripaja dobijaju udele u društvu sticaocu, uz novac najviše do 10% njihove nominalne vrednosti, a njihovo društvo se briše. Kod kupovine kupac prodavcu plaća udele, a firma posluje dalje sa novim vlasnikom.' },
      { question: 'Kojom većinom se odlučuje o pripajanju u d.o.o.?', answer: 'Dvotrećinskom većinom glasova svih članova, u svakom društvu učesniku. Osnivački akt može predvideti drugu većinu, ali ne manju od obične većine glasova svih članova (član 211).' },
      { question: 'Koliko traje spajanje ili pripajanje firme?', answer: 'Nacrt ugovora mora biti objavljen najmanje 60 dana pre skupštine, a revizor koga imenuje sud ima najviše dva meseca. Ako ima nesaglasnih članova, oni moraju biti isplaćeni pre registracije, što po članu 475 može trajati do 75 dana posle skupštine.' },
    ],
  },
];
