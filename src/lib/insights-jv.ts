import type { Article } from './insights';

/**
 * Stefan Petrović on joint ventures in Serbia: contractual venture or a
 * jointly owned d.o.o., contributions and their valuation, governance and
 * deadlock, the founding act against the members' (shareholders') agreement,
 * exit mechanisms and when merger control applies.
 *
 * ACCURACY: Companies Act (ZPD) provisions read in the paragraf.rs text on
 * 23.12.2026: čl. 11, 13, 15, 45, 46, 48, 50, 51, 52, 54, 59, 66, 93, 96, 140,
 * 141, 142, 145, 161, 162, 163, 165, 167, 170, 175, 188, 192, 198, 199, 208,
 * 211, 214, 219, 220. Competition Act (Zakon o zaštiti konkurencije) čl. 17
 * and 63 are cited as verified for the merger control article
 * (insights-team.ts, checked 2.12.2026); thresholds deliberately not stated
 * here. The worked example uses invented figures and says so.
 *
 * Inference flagged to counsel:
 * - that a company resolution passed in line with the founding act is valid
 *   even if it breaches the members' agreement, leaving only a contractual
 *   claim between the partners (follows from čl. 15, not stated in it);
 * - that the founding act is publicly accessible in the APR register (Law on
 *   Registration, not read for this article);
 * - that a tag-along right can be written into the founding act as an "other
 *   restriction on transfer" under čl. 170, and that a lock-up fits the same
 *   provision;
 * - that a share transfer contract signed and certified in advance and held
 *   in escrow is a workable way to secure execution of a call or put option,
 *   and that otherwise the remedy is a judgment replacing the contract.
 */

const COVER = '/images/team/stefan-petrovic-advokat-pgp-legal.jpg';

export const jvEn: Article[] = [
  {
    slug: 'joint-venture-in-serbia',
    date: '2026-09-09',
    author: 'stefan-petrovic',
    title: 'Joint Venture in Serbia: Contract or Jointly Owned d.o.o.',
    description:
      'Joint venture in Serbia: contract or joint d.o.o., in-kind contributions, reserved matters, deadlock, founding act vs shareholders’ agreement and exit.',
    keywords: [
      'joint venture in Serbia',
      'shareholders agreement Serbia',
      'joint venture agreement Serbia',
      'strategic alliance Serbia',
      'founding act d.o.o.',
      'in-kind contribution valuation Serbia',
    ],
    cover: {
      src: COVER,
      alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital',
      caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'A joint venture in Serbia is either a contract between partners who keep their businesses separate or a company they own together, nearly always a limited liability company (d.o.o.). In the second case the main legal question is which rules go into the founding act (osnivački akt), which binds the company and every later member, and which go into the shareholders’ agreement, which binds only its signatories (Art. 15 of the Companies Act).' },
      { kind: 'h2', text: 'Contract or company' },
      { kind: 'p', text: 'A contractual joint venture creates no new legal person. Each partner signs with third parties in its own name and keeps its own assets and staff; the agreement splits costs, revenue and risk, and that split binds only the partners. It suits a project with an end date, such as a joint tender bid or a single construction contract.' },
      { kind: 'p', text: 'A jointly owned d.o.o. fits a venture that needs its own staff, licences, financing or brand. Minimum capital is RSD 100 (Art. 145), and members arrange their relations freely unless the Act provides otherwise (Art. 140). A partnership (ortačko društvo) accepts work and services as a contribution (Art. 96), and its partners answer for its debts jointly and without limit (Art. 93).' },
      { kind: 'h2', text: 'Contributions and how they are valued' },
      { kind: 'p', text: 'Contributions are in cash or in kind and are expressed in dinars; an in-kind contribution consists of things and rights (Art. 45). A partner whose real input is know-how or management time brings it in through a licence or services agreement with the joint company. In a two-member venture the other partner approves that agreement alone, because a member does not vote on a transaction in which it has a personal interest (Arts 66 and 214).' },
      { kind: 'p', text: 'The value of an in-kind contribution is set either by agreement of all members or by an appraisal (Art. 50). Agreement is quick and free, and carries a risk that lasts five years. If the company later cannot pay its debts in the ordinary course, any creditor may ask the court to establish what the contribution was worth when it was made; the member who contributed it bears the burden of proof and pays the company the shortfall (Art. 59).' },
      { kind: 'p', text: 'An appraisal is made by a court expert, an auditor or another authorised valuer, may not be more than a year old on the day of contribution (Art. 51). It must state the methods used and whether the value at least equals the nominal value of the share acquired (Art. 52). If the asset loses value before it goes in, a new appraisal is made and the member pays the difference in cash (Art. 54). The founding act sets the deadline for contributions, at most five years from registration (Art. 46), and may add a contractual penalty for a late in-kind contribution (Art. 48).' },
      { kind: 'p', text: 'An example with invented figures: partner A contributes a production hall appraised at the dinar equivalent of €1,200,000 and partner B pays in €800,000. A holds 60% and B 40%. If they want equal say despite unequal capital, the founding act can provide it.' },
      { kind: 'h2', text: 'Governance and reserved matters' },
      { kind: 'p', text: 'The founding act chooses one-tier management, with the meeting and one or more directors, or two-tier, with a supervisory board (Art. 198). Votes may be weighted differently from shares, but no member can be left without one (Art. 199). The first director can be named in the founding act (Art. 219), and the meeting may remove a director without giving reasons unless the founding act requires them (Art. 220).' },
      { kind: 'p', text: 'Capital changes, status changes, liquidation, profit distribution and acquisition of own shares need two-thirds of all members’ votes, and the founding act may require more for any decision (Art. 211). Quorum is a simple majority of all votes, falling to one-third at a reconvened meeting unless the founding act sets more (Art. 208). Without a higher quorum, a 40% partner can pass an ordinary resolution alone if the majority partner stays away. An amendment that reduces a member’s rights, such as the majorities, the right of first refusal or the member’s right to nominate directors, needs that member’s consent (Art. 142).' },
      { kind: 'p', text: 'The reserved matters belong in the founding act, each with its majority: budget and business plan, borrowing above a set amount, contracts with either partner’s group, sale of key assets, admission of new members.' },
      { kind: 'h3', text: 'Deadlock' },
      { kind: 'p', text: 'The Act has no tie-breaker for a d.o.o. owned 50/50; it only requires both members to sign the resolutions (Art. 211). The documents should provide escalation to the parents’ chief executives, mediation within a fixed period, and then a buy-sell clause under which one partner names a price and the other chooses whether to buy or sell at it. Without one, the fallback is leaving for a justified reason, such as being substantially prevented from exercising one’s rights (Art. 188), with the court setting compensation at market value (Art. 192), as described in [leaving or expelling a member](insights/member-exit-and-expulsion-doo-serbia).' },
      { kind: 'h2', text: 'Founding act or shareholders’ agreement' },
      { kind: 'p', text: 'For a d.o.o. the Act calls the shareholders’ agreement a members’ agreement (ugovor članova), and it takes effect only between its signatories (Art. 15). The founding act binds every later member from the day membership is acquired and is registered (Art. 11). Its mandatory content includes each member’s contribution with the value of in-kind contributions, the contribution deadline, each member’s percentage and the powers of the bodies (Art. 141). Without provisions on name, contributions, capital or main activity it is void (Art. 13).' },
      { kind: 'p', text: 'Whatever has to hold against the company, its director, a future buyer of a share or a court goes into the founding act. Terms the partners prefer to keep out of the public register go into the agreement.' },
      {
        kind: 'table',
        caption: 'What goes where in a Serbian joint venture d.o.o.',
        head: ['Topic', 'Founding act', 'Shareholders’ agreement'],
        rows: [
          ['Contributions, shares, deadlines', 'Mandatory (Art. 141)', 'Funding plan beyond capital'],
          ['Majorities and reserved matters', 'Binding on the company and future members (Arts 11 and 211)', 'Voting undertakings between the partners'],
          ['Right to nominate directors', 'Cannot be cut without the member’s consent (Art. 142)', 'Who nominates whom, and how to vote'],
          ['Right of first refusal, consent, lock-up', 'Arts 161 to 170', 'Procedure details'],
          ['Call and put options, drag-along, tag-along', 'Tag-along possibly as a transfer restriction (Art. 170)', 'Main place for all of them'],
          ['Deadlock, non-compete, exclusivity, price formulas', 'Usually not', 'Main place'],
          ['Binding on', 'Company, all present and future members', 'Only the signatories'],
        ],
        note: 'Article numbers refer to the Companies Act (Zakon o privrednim društvima).',
      },
      { kind: 'p', text: 'Where the two documents conflict, the founding act governs the company and the agreement gives a claim only against the partner who breached it. Each partner should therefore undertake in the agreement to vote for amending the founding act whenever the agreement requires it.' },
      { kind: 'h2', text: 'Exit' },
      { kind: 'p', text: 'Members have a right of first refusal over a share offered to an outsider unless the founding act excludes it (Art. 161). The offer is written and contains all essential terms; acceptance follows in writing within 30 days, or up to 90 if the founding act says so (Art. 162). If nobody accepts, the seller has 90 days to sell to a third party on terms no better than the offer (Art. 165). A bypassed member can sue to annul the transfer or take the share within 30 days of learning of it, and at most six months after registration (Art. 163). The founding act may also require the company’s consent (Art. 167) and set other restrictions, such as a lock-up period (Art. 170). The procedure is in [selling a d.o.o.](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'p', text: 'Call and put options, tag-along and drag-along have no statutory regime for a d.o.o. and live in the shareholders’ agreement. A share passes only by a written contract with certified signatures (Art. 175), so a partner that refuses to sign after an option is exercised must be sued for a judgment replacing the contract. A transfer contract signed in advance and held in escrow shortens that, and so does a price formula fixed at the outset with the methods in [how to value a business](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'Merger control' },
      { kind: 'p', text: 'Creating a joint venture that performs on a lasting basis all the functions of an independent business is a concentration under Article 17 of the Competition Act. If the turnover thresholds are met, all participants file together within 15 days of signing the agreement (Art. 63). The thresholds and the procedure are in [merger control filing in Serbia](insights/merger-control-filing-in-serbia).' },
      { kind: 'h2', text: 'Order of work' },
      { kind: 'p', text: 'The term sheet, the shareholders’ agreement and the founding act are drafted together. A partner joining an existing company enters through a [capital increase](insights/capital-increase-in-a-serbian-doo). For a foreign partner the investor type shapes the exit clauses: see [fund or strategic buyer](insights/fund-or-strategic-buyer-what-differs) and [Gulf investment in Serbia](insights/gulf-investment-in-serbia). Hefestos Capital advises on joint ventures within its [M&A advisory](ma-advisory-serbia) work and on acquisitions through [buying a company](kupovina-firme).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Merger control filing in Serbia', to: 'insights/merger-control-filing-in-serbia' },
        { label: 'Leaving or expelling a member of a d.o.o.', to: 'insights/member-exit-and-expulsion-doo-serbia' },
        { label: 'Capital increase in a Serbian d.o.o.', to: 'insights/capital-increase-in-a-serbian-doo' },
        { label: 'Selling a d.o.o.: the share transfer procedure', to: 'insights/selling-a-doo-share-transfer-procedure' },
        { label: 'How to value a business', to: 'insights/how-to-value-a-business' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
        { label: 'Buying a company in Serbia', to: 'kupovina-firme' },
      ] },
      { kind: 'p', text: 'This article describes the statutory rules and is not legal advice on a particular joint venture.' },
    ],
    faq: [
      { question: 'Is a shareholders’ agreement enforceable in Serbia?', answer: 'Yes, between the members who signed it (Art. 15 of the Companies Act). It does not bind the company or a later member, so rules that must hold against them go into the founding act.' },
      { question: 'How is an in-kind contribution to a Serbian d.o.o. valued?', answer: 'By agreement of all members or by an appraisal no older than one year (Arts 50 and 51). If the value was agreed and the company later cannot pay its debts, a creditor may ask the court to check it within five years (Art. 59).' },
      { question: 'What happens in a 50/50 joint venture deadlock?', answer: 'The Companies Act has no tie-breaker, so the founding act and the agreement must provide one, usually escalation followed by a buy-sell clause. Otherwise a partner may leave for a justified reason and claim market value through the court (Arts 188 and 192).' },
      { question: 'Does a joint venture in Serbia need merger clearance?', answer: 'A joint venture that performs all the functions of an independent business on a lasting basis is a concentration. It is notified when the turnover thresholds are met, by all participants together, within 15 days of signing.' },
    ],
  },
];

export const jvSr: Article[] = [
  {
    slug: 'joint-venture-in-serbia',
    date: '2026-09-09',
    author: 'stefan-petrovic',
    title: 'Zajedničko ulaganje (joint venture) u Srbiji: ugovor i doo',
    description:
      'Zajedničko ulaganje u Srbiji: ugovor ili zajednički doo, nenovčani ulog, upravljanje, osnivački akt i ugovor članova, pravo preče kupovine i izlazak.',
    keywords: [
      'zajedničko ulaganje',
      'joint venture Srbija',
      'ugovor o zajedničkom ulaganju',
      'strateško partnerstvo',
      'ugovor između članova',
      'ugovor članova društva',
      'procena nenovčanog uloga',
    ],
    cover: {
      src: COVER,
      alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u',
      caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'Zajedničko ulaganje, u praksi i joint venture ili strateško partnerstvo, u Srbiji je ili ugovor između partnera koji zadržavaju odvojena poslovanja, ili društvo koje zajedno osnivaju, gotovo uvek društvo s ograničenom odgovornošću. U drugom slučaju glavno pravno pitanje je šta ide u osnivački akt, koji obavezuje društvo i svakog budućeg člana, a šta u ugovor između članova, koji obavezuje samo potpisnike (član 15 Zakona o privrednim društvima).' },
      { kind: 'h2', text: 'Ugovor ili društvo' },
      { kind: 'p', text: 'Ugovorno zajedničko ulaganje ne stvara novo pravno lice. Svaki partner ugovara sa trećim licima u svoje ime i zadržava svoju imovinu i zaposlene; ugovor o zajedničkom ulaganju deli troškove, prihode i rizik, a ta podela važi samo između partnera. Odgovara projektu koji ima kraj, kao što je zajednička ponuda na tenderu ili jedan građevinski ugovor.' },
      { kind: 'p', text: 'Zajednički doo odgovara poslu kome trebaju sopstveni zaposleni, dozvole, finansiranje ili brend. Minimalni osnovni kapital je 100 dinara (član 145), a članovi svoje odnose uređuju slobodno, ako zakonom nije drugačije uređeno (član 140). Ortačko društvo prima ulog u radu i uslugama (član 96), a ortaci za njegove obaveze odgovaraju solidarno i neograničeno (član 93).' },
      { kind: 'h2', text: 'Ulozi i njihova procena' },
      { kind: 'p', text: 'Ulozi su novčani ili nenovčani i izražavaju se u dinarima; nenovčani ulog čine stvari i prava (član 45). Partner čiji je stvarni doprinos znanje ili rad uprave unosi ga kroz ugovor o licenci ili o uslugama sa zajedničkim društvom. U društvu sa dva člana taj ugovor sam odobrava drugi partner, jer član ne glasa o poslu u kome ima lični interes (članovi 66 i 214).' },
      { kind: 'p', text: 'Vrednost nenovčanog uloga utvrđuju sporazumno svi članovi ili se ona procenjuje (član 50). Sporazum je brz i ne košta ništa, ali nosi rizik koji traje pet godina. Ako društvo kasnije ne može da izmiruje obaveze u redovnom toku poslovanja, svaki poverilac može da traži da sud utvrdi koliko je ulog vredeo u vreme unošenja; teret dokazivanja je na članu koji ga je uneo, i on društvu doplaćuje razliku (član 59).' },
      { kind: 'p', text: 'Procenu vrši sudski veštak, revizor ili drugo ovlašćeno lice, ne sme biti starija od godinu dana na dan unosa (član 51). Mora da navede korišćene metode i da li je procenjena vrednost najmanje jednaka nominalnoj vrednosti udela koji se stiče (član 52). Ako imovina izgubi na vrednosti pre unosa, radi se nova procena, a član razliku doplaćuje u novcu (član 54). Osnivački akt određuje rok za unos uloga, najviše pet godina od registracije (član 46), i može predvideti ugovornu kaznu za zakasneli nenovčani ulog (član 48).' },
      { kind: 'p', text: 'Primer sa izmišljenim brojevima: partner A unosi proizvodnu halu procenjenu na dinarsku protivvrednost 1.200.000 evra, a partner B uplaćuje 800.000 evra. A ima 60%, B 40%. Ako žele jednak uticaj uprkos nejednakom kapitalu, to može da uredi osnivački akt.' },
      { kind: 'h2', text: 'Upravljanje i posebna pitanja' },
      { kind: 'p', text: 'Osnivački akt bira jednodomno upravljanje, sa skupštinom i jednim ili više direktora, ili dvodomno, sa nadzornim odborom (član 198). Glasovi mogu da odstupe od srazmere udela, ali nijedan član ne može ostati bez prava glasa (član 199). Prvi direktor može biti imenovan osnivačkim aktom (član 219), a skupština direktora razrešava bez navođenja razloga, osim ako osnivački akt to izričito traži (član 220).' },
      { kind: 'p', text: 'O promeni kapitala, statusnim promenama, likvidaciji, raspodeli dobiti i sticanju sopstvenih udela odlučuje se dvotrećinskom većinom glasova svih članova, a osnivački akt za bilo koju odluku može tražiti i više (član 211). Kvorum čini obična većina svih glasova, a na ponovljenoj sednici trećina, osim ako osnivački akt određuje više (član 208). Bez većeg kvoruma, partner sa 40% može sam da donese redovnu odluku ako većinski partner ne dođe na ponovljenu sednicu. Izmena osnivačkog akta kojom se umanjuju prava člana, na primer većina za odlučivanje, pravo preče kupovine ili pravo da predlaže direktore, traži njegovu saglasnost (član 142).' },
      { kind: 'p', text: 'Posebna pitanja treba nabrojati u osnivačkom aktu, svako sa svojom većinom: budžet i plan poslovanja, zaduženje iznad određenog iznosa, ugovori sa grupom bilo kog partnera, prodaja ključne imovine, prijem novih članova.' },
      { kind: 'h3', text: 'Blokada odlučivanja' },
      { kind: 'p', text: 'Zakon ne predviđa odlučujući glas u doo sa dva člana od po 50%; propisuje samo da odluke potpisuju oba člana (član 211). Dokumenti zato treba da predvide upućivanje spora generalnim direktorima matičnih društava, medijaciju u ograničenom roku i na kraju klauzulu po kojoj jedan partner predloži cenu, a drugi bira da li po njoj kupuje ili prodaje. Bez takve klauzule ostaje istupanje iz opravdanog razloga, na primer kada je član u značajnoj meri onemogućen da ostvaruje prava (član 188), uz naknadu koju sud određuje prema tržišnoj vrednosti udela (član 192), kako je opisano u tekstu o [istupanju i isključenju člana](insights/member-exit-and-expulsion-doo-serbia).' },
      { kind: 'h2', text: 'Osnivački akt ili ugovor članova' },
      { kind: 'p', text: 'Zakon ugovor između članova doo naziva ugovor članova i propisuje da proizvodi dejstvo isključivo između potpisnika (član 15). Osnivački akt obavezuje i svakog budućeg člana od dana sticanja tog svojstva i registruje se (član 11). Obavezno sadrži, između ostalog, ulog svakog člana sa vrednošću nenovčanog uloga, rok za unos, procenat udela i nadležnosti organa (član 141), a bez odredaba o poslovnom imenu, ulozima, kapitalu ili pretežnoj delatnosti ništav je (član 13).' },
      { kind: 'p', text: 'Sve što mora da važi prema društvu, direktoru, budućem kupcu udela ili sudu ide u osnivački akt. Uslovi koje partneri ne žele u javnom registru idu u ugovor članova.' },
      {
        kind: 'table',
        caption: 'Šta gde ide kod zajedničkog doo',
        head: ['Pitanje', 'Osnivački akt', 'Ugovor članova'],
        rows: [
          ['Ulozi, udeli, rokovi', 'Obavezno (član 141)', 'Finansiranje preko osnovnog kapitala'],
          ['Većine i posebna pitanja', 'Obavezuje društvo i buduće članove (članovi 11 i 211)', 'Obaveza partnera da glasaju na određeni način'],
          ['Pravo predlaganja direktora', 'Ne menja se bez saglasnosti člana (član 142)', 'Ko koga predlaže i kako se glasa'],
          ['Pravo preče kupovine, saglasnost, zabrana prodaje', 'Članovi 161 do 170', 'Detalji postupka'],
          ['Opcije kupovine i prodaje, drag-along, tag-along', 'Tag-along eventualno kao ograničenje prenosa (član 170)', 'Glavno mesto za sve'],
          ['Blokada, zabrana konkurencije, ekskluzivnost, formule za cenu', 'Obično ne', 'Glavno mesto'],
          ['Koga obavezuje', 'Društvo, sadašnje i buduće članove', 'Samo potpisnike'],
        ],
        note: 'Članovi se odnose na Zakon o privrednim društvima.',
      },
      { kind: 'p', text: 'Kada su dva dokumenta u sukobu, za društvo važi osnivački akt, a ugovor članova daje zahtev samo prema partneru koji ga je prekršio. Zato svaki partner u ugovoru treba da preuzme obavezu da glasa za izmenu osnivačkog akta kad god to ugovor traži.' },
      { kind: 'h2', text: 'Izlazak iz zajedničkog ulaganja' },
      { kind: 'p', text: 'Članovi imaju pravo preče kupovine udela koji se prenosi trećem licu, osim ako ga isključuje osnivački akt ili zakon (član 161). Ponuda je pisana i sadrži sve bitne elemente ugovora; prihvat stiže pisano u roku od 30 dana, ili do 90 dana ako tako određuje osnivački akt (član 162). Ako niko ne prihvati, prenosilac ima 90 dana da udeo proda trećem licu pod uslovima koji nisu povoljniji od ponuđenih (član 165). Zaobiđeni član može tužbom da traži poništaj ugovora ili prenos udela na sebe, u roku od 30 dana od saznanja, a najkasnije šest meseci od registracije prenosa (član 163). Osnivački akt može da traži i saglasnost društva (član 167) i da uvede druga ograničenja, kao što je zabrana prodaje u određenom periodu (član 170). Postupak je opisan u tekstu o [prodaji doo firme](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'p', text: 'Opcije kupovine i prodaje (call i put), tag-along i drag-along nemaju zakonski režim za doo i ugovaraju se u ugovoru članova. Udeo se prenosi samo ugovorom u pisanoj formi sa overenim potpisima (član 175), pa partnera koji posle iskorišćene opcije odbije da potpiše treba tužiti da presuda zameni ugovor. To se skraćuje ugovorom o prenosu potpisanim unapred i deponovanim kod trećeg lica, kao i formulom za cenu dogovorenom na početku, po metodama iz teksta o [proceni vrednosti firme](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'Kontrola koncentracija' },
      { kind: 'p', text: 'Osnivanje zajedničkog ulaganja koje trajno obavlja sve funkcije samostalnog učesnika na tržištu je koncentracija po članu 17 Zakona o zaštiti konkurencije. Ako su pragovi prihoda ispunjeni, svi učesnici zajedno podnose prijavu u roku od 15 dana od zaključenja ugovora (član 63). Pragovi i postupak opisani su u tekstu o [prijavi koncentracije](insights/merger-control-filing-in-serbia).' },
      { kind: 'h2', text: 'Redosled posla' },
      { kind: 'p', text: 'Pismo o namerama, ugovor članova i osnivački akt pišu se zajedno. Partner koji ulazi u postojeće društvo to radi [dokapitalizacijom](insights/capital-increase-in-a-serbian-doo). Kod stranog partnera vrsta investitora određuje klauzule o izlasku, o čemu su tekstovi [fond ili strateški kupac](insights/fund-or-strategic-buyer-what-differs) i [investicije iz Zaliva u Srbiji](insights/gulf-investment-in-serbia). Hefestos Capital zajednička ulaganja vodi u okviru [M&A savetovanja](ma-advisory-serbia), a preuzimanja kroz [kupovinu firme](kupovina-firme).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Prijava koncentracije u Srbiji', to: 'insights/merger-control-filing-in-serbia' },
        { label: 'Istupanje i isključenje člana DOO', to: 'insights/member-exit-and-expulsion-doo-serbia' },
        { label: 'Dokapitalizacija DOO', to: 'insights/capital-increase-in-a-serbian-doo' },
        { label: 'Prodaja DOO firme: postupak prenosa udela', to: 'insights/selling-a-doo-share-transfer-procedure' },
        { label: 'Procena vrednosti firme', to: 'insights/how-to-value-a-business' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
        { label: 'Kupovina firme', to: 'kupovina-firme' },
      ] },
      { kind: 'p', text: 'Tekst opisuje zakonska pravila i nije pravni savet za konkretno zajedničko ulaganje.' },
    ],
    faq: [
      { question: 'Da li je ugovor članova doo obavezujući?', answer: 'Jeste, između članova koji su ga zaključili (član 15 Zakona o privrednim društvima). Ne obavezuje društvo ni budućeg člana, pa pravila koja moraju da važe i prema njima idu u osnivački akt.' },
      { question: 'Kako se procenjuje nenovčani ulog u doo?', answer: 'Sporazumom svih članova ili procenom koja nije starija od godinu dana (članovi 50 i 51). Ako je vrednost utvrđena sporazumno, a društvo kasnije ne može da plaća obaveze, poverilac može u roku od pet godina da traži da je sud proveri (član 59).' },
      { question: 'Šta se dešava kada se partneri sa po 50% blokiraju?', answer: 'Zakon nema odlučujući glas, pa rešenje moraju da predvide osnivački akt i ugovor članova, obično upućivanje na više nivoe pa klauzulu o kupovini ili prodaji. U suprotnom partner može da istupi iz opravdanog razloga i preko suda traži naknadu po tržišnoj vrednosti udela (članovi 188 i 192).' },
      { question: 'Da li zajedničko ulaganje mora da se prijavi Komisiji za zaštitu konkurencije?', answer: 'Zajedničko ulaganje koje trajno obavlja sve funkcije samostalnog učesnika na tržištu je koncentracija. Prijavljuju ga svi učesnici zajedno kada su ispunjeni pragovi prihoda, u roku od 15 dana od zaključenja ugovora.' },
    ],
  },
];
