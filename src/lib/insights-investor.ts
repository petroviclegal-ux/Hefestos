import type { Article } from './insights';

/**
 * Stefan Petrović on finding an investor for a private company in Serbia:
 * who invests, what each type asks for, what to prepare, how the process runs
 * and what goes into the shareholders' agreement.
 *
 * ACCURACY: provisions read in the ZPD text saved from paragraf.rs (scratchpad
 * law/zpd.txt) on 23.12.2026: ZPD čl. 12, 146, 152, 161, 162, 167, 170, 200,
 * 211, 218, 221, 226, 228, 229, 232, 433, 470. Inferences flagged to counsel:
 * (1) that čl. 152 lets the founding act of a d.o.o. give an investor a
 * preferential dividend or a priority on liquidation; (2) that drag-along and
 * lock-up clauses placed in the founding act rest on čl. 170 and bind future
 * members, and how far a court will enforce a drag-along against a member who
 * refuses to sign. Stakes, horizons and the process schedule in the table and
 * timeline are general practice, not market statistics; partner to confirm.
 * The return example uses invented figures and says so. No deals, clients or
 * investor names are mentioned.
 */

const COVER = '/images/team/samir-shalabi-hefestos-capital.jpg';

export const investorEn: Article[] = [
  {
    slug: 'finding-an-investor-for-a-company-serbia',
    date: '2026-08-05',
    author: 'stefan-petrovic',
    title: 'Raising Capital in Serbia: Finding the Right Investor',
    description:
      'Raising capital in Serbia: strategic partner, fund, family office, angel or bank, what each asks for, what to prepare and what to agree with the investor.',
    keywords: [
      'raising capital in Serbia',
      'find an investor Serbia',
      'investor for a company Serbia',
      'private equity Serbia',
      'strategic partner Serbia',
      'shareholders agreement Serbia',
    ],
    cover: {
      src: COVER,
      alt: 'Samir Shalabi, Middle East Representative of Hefestos Capital',
      caption: 'Samir Shalabi, Middle East Representative of Hefestos Capital.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'An investor buys a share of a company’s future cash flow and pays for it with money and with conditions. Owners looking for one usually think about the amount and the percentage. The investor thinks first about how and when it gets its money back, and every condition it asks for follows from that answer. Below: who invests in private companies in Serbia, what each type asks for, what to prepare, how the process runs and what ends up in the shareholders’ agreement.' },
      { kind: 'h2', text: 'Who invests, and what each wants' },
      { kind: 'p', text: 'A strategic partner is a company in the same or an adjacent industry. It invests for something its own business gains: a market, a product, capacity or customers. It often starts with a minority and an option to take the majority later, and it has no exit date because it intends to stay.' },
      { kind: 'p', text: 'A private equity fund invests in order to sell. The fund has a fixed life and must return money to its own investors, so it plans the exit from the first day, usually three to seven years out. It takes the majority or a large minority and asks for a board seat, vetoes, monthly reporting and the right to sell the whole company when it exits. Management usually stays.' },
      { kind: 'p', text: 'A family office invests one family’s money and has no fund deadline, so its horizon can be open. Terms are negotiated case by case and the decision often rests with one or two people. A business angel is an individual investing personal money, usually in a young company, for a small minority. A bank takes no stake: it lends against collateral and covenants and is repaid from operating cash flow, as described in [what banks require](insights/acquisition-finance-what-banks-require).' },
      {
        kind: 'table',
        caption: 'Investor types compared',
        head: ['Investor type', 'Typical stake', 'What they require', 'Horizon'],
        rows: [
          ['Strategic partner', 'Minority with an option to buy control, or majority', 'Access to a market, product or customers; a route to control', 'Indefinite'],
          ['Private equity fund', 'Majority or a large minority', 'Board seat, vetoes, monthly reporting, drag-along, management stays', '3 to 7 years'],
          ['Family office', 'Minority or majority', 'Reporting and vetoes on key decisions, agreed case by case', 'Often open-ended'],
          ['Business angel', 'Small minority', 'Information rights, tag-along, sometimes an advisory role', 'Until the next round or a sale'],
          ['Bank', 'None', 'Collateral, covenants, debt service from operating cash flow', 'Loan maturity'],
        ],
        note: 'General practice. Terms differ by investor and by transaction.',
      },
      { kind: 'p', text: 'The cost of equity against debt is covered in [growth capital: equity or debt](insights/growth-capital-equity-vs-debt), how a fund and a trade owner behave after closing in [fund or strategic buyer](insights/fund-or-strategic-buyer-what-differs), and investors from the Gulf in [Gulf capital in Serbia](insights/gulf-investment-in-serbia).' },
      { kind: 'h2', text: 'How a fund calculates' },
      { kind: 'p', text: 'A fund prices from the exit backwards. An example with invented figures, ignoring debt: a fund pays €3 million for 30% of a company, which puts the company at €10 million after the investment. It plans to sell in five years and wants 2.5 times its money back, €7.5 million. For its 30% to be worth that, the whole company must be worth €25 million at exit. If buyers then pay seven times EBITDA, the company must earn about €3.6 million of EBITDA. Today it earns €1.5 million, so the plan has to show growth of about 19% a year.' },
      { kind: 'p', text: 'The business plan is where the owner shows that path, and the fund tests every assumption in it. A strategic partner adds what the combination brings to its own business, which is why it can sometimes pay more and why it asks for a route to control.' },
      { kind: 'h2', text: 'What to prepare' },
      { kind: 'p', text: 'Most later delays in a deal come from what is skipped here.' },
      { kind: 'ul', items: [
        'Financial statements for the last three years, audited where possible, and monthly management accounts for the current year.',
        'Normalised EBITDA: profit cleaned of the owner’s private costs, one-off items and related-party dealings at non-market prices. What investors accept is set out in [normalised EBITDA adjustments](insights/normalised-ebitda-adjustments-buyers-accept).',
        'A three- to five-year business plan with assumptions an outsider can check: prices, volumes, capacity, hiring and capital expenditure.',
        'Clean ownership: the members registered with the Business Registers Agency are the real owners, there are no unwritten arrangements with former partners, and property, trademarks and software are held by the company.',
        'Key contracts reviewed for change-of-control and exclusivity clauses that a new shareholder would trigger.',
      ] },
      { kind: 'p', text: 'The founding act needs a separate reading, because it decides how an investor can come in. If the investor buys an existing share, the other members have a statutory right of first refusal: the seller must offer them the share in writing with all essential terms, and they have 30 days to accept, or up to 90 if the founding act says so (Arts 161 and 162). The founding act may also require the company’s consent for any transfer to an outsider (Art. 167). If the investor pays new money into the company, members have pre-emption rights unless the founding act excludes them (Art. 146), and the procedure is set out in [capital increase in a d.o.o.](insights/capital-increase-in-a-serbian-doo).' },
      { kind: 'h2', text: 'How the process runs' },
      { kind: 'p', text: 'A run process puts several investors on the same schedule, so their offers arrive together and can be compared. The steps:' },
      { kind: 'ul', items: [
        'Teaser: one or two pages without the company’s name, sent to investors chosen in advance by type, sector and ticket size.',
        'Confidentiality agreement, signed before anything identifying is disclosed. What it should contain is in [the NDA in a sale process](insights/confidentiality-agreement-in-a-sale-process).',
        'Information memorandum: the business, the market, the numbers and the plan, for investors who signed.',
        'Term sheet: the offer with valuation, stake, structure and main rights. It is largely non-binding, apart from exclusivity and confidentiality, as explained in [the letter of intent](insights/letter-of-intent-what-binds-you).',
        'Due diligence: financial, tax and legal review by the chosen investor.',
        'Signing and closing: the investment or share purchase agreement, the shareholders’ agreement, the amended founding act and registration.',
      ] },
      {
        kind: 'timeline',
        title: 'Indicative schedule of a capital raise',
        unit: 'months',
        items: [
          { label: 'Preparation: numbers, plan, materials', start: 0, end: 2 },
          { label: 'Teaser and confidentiality agreements', start: 2, end: 3 },
          { label: 'Information memorandum and term sheets', start: 3, end: 5 },
          { label: 'Due diligence', start: 5, end: 7 },
          { label: 'Documentation, signing and registration', start: 7, end: 9 },
        ],
        note: 'Indicative, from practice. The real length depends on the company, the investor and the quality of preparation.',
      },
      { kind: 'h2', text: 'What goes into the shareholders’ agreement' },
      { kind: 'p', text: 'The term sheet settles the price. The shareholders’ agreement settles what the investor can do afterwards. It binds only those who sign it, so any rule that must bind the company and future members also goes into the founding act, which the meeting amends and registers (Art. 12).' },
      { kind: 'h3', text: 'Board seat' },
      { kind: 'p', text: 'A d.o.o. has one or more directors, and where there are several they represent the company jointly unless the founding act provides otherwise (Arts 218 and 221). An investor that appoints a second director with joint representation co-signs every significant act. The other route is two-tier management, where a supervisory board sets business strategy and appoints the director (Art. 232). That board has at least three members, an odd number, and none of them may be employed by the company (Arts 228, 229 and 433), so the investor typically holds one seat out of three or two out of five.' },
      { kind: 'h3', text: 'Vetoes and information' },
      { kind: 'p', text: 'Some vetoes come from the Act. A member with more than a third of all votes blocks capital changes, status changes and profit distribution, which need two-thirds unless the founding act sets another majority (Art. 211). The meeting must approve acquiring or disposing of assets worth 30% or more of the book value of total assets, a test that also covers loans and guarantees (Arts 200 and 470). Investors add their own list: the annual budget, borrowing above a set amount, new shareholders, related-party dealings and top management pay. A member’s rights follow its share unless the founding act provides otherwise (Art. 152), which is where a preferential dividend is written if the investor asks for one. The director must inform any member holding at least 10% of capital of extraordinary circumstances without delay (Art. 226), and investors add monthly reporting.' },
      { kind: 'h3', text: 'Tag-along, drag-along and exit' },
      { kind: 'p', text: 'Tag-along lets the minority sell on the same terms when the majority sells. Drag-along obliges the minority to join when the majority, or the fund, sells the whole company, and a fund will not invest without it because buyers at exit want 100%. The Act lets the founding act add restrictions on transfer beyond the statutory ones (Art. 170), and practice writes lock-up periods and these rights into both documents. The exit clause says what happens if no sale takes place by a set date: the investor may sell its share back to the owner, a strategic partner may buy the rest, or either side may start a sale of the whole company. The price formula for each option is agreed at signing, when nobody yet knows which side will use it.' },
      { kind: 'h2', text: 'Before the first meeting' },
      { kind: 'p', text: 'Two answers are needed before anyone is contacted: what exactly the money is for, and whether the owner accepts that the company may be sold in five years. A fund’s money comes with that horizon. Owners who reject it should talk to a strategic partner, a family office or a bank. Hefestos Capital runs capital raising for companies as part of its [M&A advisory work](ma-advisory-serbia), and owners weighing a full exit can read about [selling a company in Serbia](prodaja-firme).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Growth capital: equity or debt', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'Capital increase in a Serbian d.o.o.', to: 'insights/capital-increase-in-a-serbian-doo' },
        { label: 'Fund or strategic buyer: what differs', to: 'insights/fund-or-strategic-buyer-what-differs' },
        { label: 'Gulf capital in Serbia', to: 'insights/gulf-investment-in-serbia' },
        { label: 'Acquisition finance: what banks require', to: 'insights/acquisition-finance-what-banks-require' },
        { label: 'Normalised EBITDA adjustments', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
        { label: 'Confidentiality agreement in a sale process', to: 'insights/confidentiality-agreement-in-a-sale-process' },
        { label: 'Letter of intent: what binds you', to: 'insights/letter-of-intent-what-binds-you' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
      ] },
      { kind: 'p', text: 'This article describes general practice and the statutory rules and is not legal or investment advice on a particular transaction.' },
    ],
    faq: [
      { question: 'How do I find an investor for a company in Serbia?', answer: 'Prepare three years of financial statements, normalised EBITDA and a business plan, then approach several suitable investors at once with an anonymous teaser, sign confidentiality agreements, send an information memorandum and compare the term sheets that come back.' },
      { question: 'What stake does an investor take?', answer: 'The stake equals the investment divided by the company’s value after the investment. Funds usually take the majority or a large minority, angels a small minority. Above a third of the votes, an investor can block capital changes and profit distribution under Article 211 of the Companies Act.' },
      { question: 'What is the difference between a strategic partner and a private equity fund?', answer: 'A strategic partner invests for what the company adds to its own business and intends to stay. A fund invests to sell, usually within three to seven years, and asks for drag-along so it can sell the whole company at exit.' },
      { question: 'Do the other members have to agree when an investor buys a share?', answer: 'They have a right of first refusal for 30 days, or up to 90 if the founding act says so (Arts 161 and 162), and the founding act may require the company’s consent (Art. 167). A capital increase needs two-thirds of all votes unless the founding act sets another majority (Art. 211).' },
    ],
  },
];

export const investorSr: Article[] = [
  {
    slug: 'finding-an-investor-for-a-company-serbia',
    date: '2026-08-05',
    author: 'stefan-petrovic',
    title: 'Kako naći investitora za firmu: ko ulaže i šta traži',
    description:
      'Investitor za firmu u Srbiji: strateški partner, fond, family office ili banka, šta ko traži, šta pripremiti i šta ugovoriti sa investitorom.',
    keywords: [
      'investitor za firmu',
      'kako naći investitora',
      'prikupljanje kapitala',
      'strateški partner',
      'private equity Srbija',
      'ulaganje u firmu',
      'ugovor članova društva',
    ],
    cover: {
      src: COVER,
      alt: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok',
      caption: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'Investitor kupuje deo budućeg novčanog toka firme i plaća ga novcem i uslovima. Vlasnik koji traži investitora obično razmišlja o iznosu i procentu. Investitor prvo razmišlja o tome kako će i kada povratiti novac, a svaki uslov koji postavlja proizlazi iz tog odgovora. Ovaj tekst opisuje ko ulaže u privatne firme u Srbiji, šta koji tip investitora traži, šta treba pripremiti, kako teče postupak i šta na kraju piše u ugovoru članova društva.' },
      { kind: 'h2', text: 'Ko ulaže i šta želi' },
      { kind: 'p', text: 'Strateški partner je firma iz iste ili srodne delatnosti. Ulaže zbog onoga što dobija njen postojeći posao: tržište, proizvod, kapacitet ili kupce. Često počinje manjinskim udelom uz opciju da kasnije preuzme većinu, i nema rok za izlazak jer namerava da ostane.' },
      { kind: 'p', text: 'Fond privatnog kapitala (private equity) ulaže da bi prodao. Fond ima ograničen vek i mora da vrati novac svojim ulagačima, pa izlazak planira od prvog dana, obično za tri do sedam godina. Uzima većinu ili veliki manjinski udeo i traži mesto u upravi, pravo veta, mesečno izveštavanje i pravo da pri izlasku proda celu firmu. Menadžment po pravilu ostaje.' },
      { kind: 'p', text: 'Family office ulaže novac jedne porodice i nema rok fonda, pa mu horizont može biti otvoren. Uslovi se dogovaraju od slučaja do slučaja, a odluku često donose jedna ili dve osobe. Poslovni anđeo je pojedinac koji ulaže sopstveni novac, obično u mladu firmu, za mali manjinski udeo. Banka ne uzima udeo: daje kredit uz obezbeđenje i finansijske uslove (kovenante) i naplaćuje se iz novčanog toka iz poslovanja, kako je opisano u tekstu o tome [šta banke traže](insights/acquisition-finance-what-banks-require).' },
      {
        kind: 'table',
        caption: 'Tipovi investitora uporedo',
        head: ['Tip investitora', 'Uobičajen udeo', 'Šta traži', 'Horizont'],
        rows: [
          ['Strateški partner', 'Manjina uz opciju preuzimanja kontrole, ili većina', 'Pristup tržištu, proizvodu ili kupcima; put do kontrole', 'Neograničen'],
          ['Fond privatnog kapitala', 'Većina ili veliki manjinski udeo', 'Mesto u upravi, veto, mesečni izveštaji, drag-along, menadžment ostaje', '3 do 7 godina'],
          ['Family office', 'Manjina ili većina', 'Izveštavanje i veto na ključne odluke, po dogovoru', 'Često otvoren'],
          ['Poslovni anđeo', 'Mali manjinski udeo', 'Pravo na informacije, tag-along, ponekad savetodavna uloga', 'Do sledeće runde ili prodaje'],
          ['Banka', 'Nema', 'Obezbeđenje, kovenante, otplata iz novčanog toka', 'Rok otplate kredita'],
        ],
        note: 'Opšta praksa. Uslovi se razlikuju od investitora do investitora i od transakcije do transakcije.',
      },
      { kind: 'p', text: 'Cena kapitala u odnosu na kredit obrađena je u tekstu [finansiranje rasta: dokapitalizacija ili kredit](insights/growth-capital-equity-vs-debt), ponašanje fonda i strateškog vlasnika posle zaključenja u tekstu [fond ili strateški kupac](insights/fund-or-strategic-buyer-what-differs), a investitori iz Zaliva u tekstu [kapital iz Zaliva u Srbiji](insights/gulf-investment-in-serbia).' },
      { kind: 'h2', text: 'Kako fond računa' },
      { kind: 'p', text: 'Fond računa unazad, od izlaska. Primer sa izmišljenim brojevima, bez duga: fond plaća 3 miliona evra za 30% firme, pa firma posle ulaganja vredi 10 miliona evra. Planira prodaju za pet godina i želi da povrati 2,5 puta uloženo, odnosno 7,5 miliona evra. Da bi njegovih 30% toliko vredelo, cela firma pri izlasku mora da vredi 25 miliona evra. Ako kupci tada plaćaju sedam puta EBITDA, firma mora da ostvaruje oko 3,6 miliona evra EBITDA. Danas ostvaruje 1,5 miliona, pa plan mora da pokaže rast od oko 19% godišnje.' },
      { kind: 'p', text: 'Biznis plan je dokument u kome vlasnik pokazuje taj put, a fond proverava svaku pretpostavku u njemu. Strateški partner istoj računici dodaje ono što spajanje donosi njegovom poslu, zbog čega ponekad može da plati više i zbog čega traži put do kontrole.' },
      { kind: 'h2', text: 'Šta pripremiti' },
      { kind: 'p', text: 'Priprema traje koliko i sam postupak, a većina kasnijih zastoja potiče od onoga što je ovde preskočeno.' },
      { kind: 'ul', items: [
        'Finansijski izveštaji za poslednje tri godine, po mogućstvu revidirani, i mesečni upravljački izveštaji za tekuću godinu.',
        'Normalizovana EBITDA: dobit očišćena od privatnih troškova vlasnika, jednokratnih stavki i poslova sa povezanim licima po netržišnim cenama. Koje korekcije investitori prihvataju opisano je u tekstu o [normalizovanoj EBITDA](insights/normalised-ebitda-adjustments-buyers-accept).',
        'Biznis plan za tri do pet godina, sa pretpostavkama koje neko spolja može da proveri: cene, količine, kapacitet, zapošljavanje i investicije.',
        'Čisto vlasništvo: članovi upisani u Agenciji za privredne registre su stvarni vlasnici, ne postoje nepisani dogovori sa bivšim ortacima, a nepokretnosti, žigovi i softver glase na firmu.',
        'Pregled ključnih ugovora zbog klauzula o promeni kontrole i ekskluzivnosti koje bi novi član aktivirao.',
      ] },
      { kind: 'p', text: 'Osnivački akt treba pročitati posebno, jer od njega zavisi kako investitor može da uđe. Ako investitor kupuje postojeći udeo, ostali članovi imaju zakonsko pravo preče kupovine: prenosilac im udeo nudi pisano, sa svim bitnim elementima ugovora, a oni imaju 30 dana da prihvate, ili do 90 dana ako tako određuje osnivački akt (članovi 161 i 162). Osnivački akt može i da uslovi svaki prenos udela licu koje nije član saglasnošću društva (član 167). Ako investitor uplaćuje nov novac u firmu, članovi imaju pravo prečeg upisa, osim ako je osnivačkim aktom drugačije određeno (član 146), a postupak je opisan u tekstu o [dokapitalizaciji DOO](insights/capital-increase-in-a-serbian-doo).' },
      { kind: 'h2', text: 'Kako teče postupak' },
      { kind: 'p', text: 'Organizovan postupak dovodi više investitora na isti raspored, pa ponude stižu zajedno i mogu da se uporede. Koraci su:' },
      { kind: 'ul', items: [
        'Teaser: jedna ili dve strane bez imena firme, poslate investitorima izabranim unapred prema tipu, delatnosti i veličini ulaganja.',
        'Ugovor o poverljivosti (NDA), potpisan pre nego što se otkrije bilo šta po čemu se firma prepoznaje. Šta treba da sadrži opisano je u tekstu o [ugovoru o poverljivosti](insights/confidentiality-agreement-in-a-sale-process).',
        'Informacioni memorandum: delatnost, tržište, brojevi i plan, za investitore koji su potpisali NDA.',
        'Term sheet: ponuda sa vrednošću firme, udelom, strukturom i glavnim pravima. Uglavnom ne obavezuje, osim odredbi o ekskluzivnosti i poverljivosti, kako je objašnjeno u tekstu o [pismu o namerama](insights/letter-of-intent-what-binds-you).',
        'Dubinska analiza (due diligence): finansijska, poreska i pravna provera koju sprovodi izabrani investitor.',
        'Potpisivanje i zaključenje: ugovor o ulaganju ili o prenosu udela, ugovor članova društva, izmenjen osnivački akt i registracija.',
      ] },
      {
        kind: 'timeline',
        title: 'Orijentacioni raspored prikupljanja kapitala',
        unit: 'meseci',
        items: [
          { label: 'Priprema: brojevi, plan, materijali', start: 0, end: 2 },
          { label: 'Teaser i ugovori o poverljivosti', start: 2, end: 3 },
          { label: 'Informacioni memorandum i term sheet ponude', start: 3, end: 5 },
          { label: 'Dubinska analiza', start: 5, end: 7 },
          { label: 'Dokumentacija, potpisivanje i registracija', start: 7, end: 9 },
        ],
        note: 'Orijentaciono, iz prakse. Stvarno trajanje zavisi od firme, investitora i kvaliteta pripreme.',
      },
      { kind: 'h2', text: 'Šta piše u ugovoru članova društva' },
      { kind: 'p', text: 'Term sheet određuje cenu. Ugovor članova društva (shareholders’ agreement) određuje šta investitor može posle toga. On obavezuje samo one koji su ga potpisali, pa svako pravilo koje treba da obaveže društvo i buduće članove ide i u osnivački akt, koji menja skupština i koji se registruje (član 12).' },
      { kind: 'h3', text: 'Mesto u upravi' },
      { kind: 'p', text: 'DOO ima jednog ili više direktora, a kada ih je više, zastupaju društvo zajednički, osim ako osnivački akt određuje drugačije (članovi 218 i 221). Investitor koji imenuje drugog direktora sa zajedničkim zastupanjem supotpisuje svaki značajniji posao. Drugi put je dvodomno upravljanje, u kome nadzorni odbor određuje poslovnu strategiju i imenuje direktora (član 232). Nadzorni odbor ima najmanje tri člana, uvek neparan broj, i nijedan od njih ne sme biti zaposlen u društvu (članovi 228, 229 i 433), pa investitor obično ima jedno mesto od tri ili dva od pet.' },
      { kind: 'h3', text: 'Pravo veta i informacije' },
      { kind: 'p', text: 'Deo prava veta daje sam zakon. Član sa više od trećine ukupnih glasova blokira promene kapitala, statusne promene i raspodelu dobiti, za koje je potrebno dve trećine glasova, osim ako osnivački akt određuje drugu većinu (član 211). Skupština mora da odobri sticanje ili raspolaganje imovinom vrednom 30% ili više knjigovodstvene vrednosti ukupne imovine, što obuhvata i kredite i jemstva (članovi 200 i 470). Investitori tome dodaju sopstveni spisak: godišnji budžet, zaduživanje preko određenog iznosa, nove članove, poslove sa povezanim licima i zarade najvišeg menadžmenta. Prava člana srazmerna su njegovom udelu, osim ako osnivački akt određuje drugačije (član 152), i tu se upisuje prioritetna dividenda ako je investitor traži. Direktor je dužan da bez odlaganja obavesti svakog člana sa najmanje 10% kapitala o vanrednim okolnostima (član 226); investitori tome dodaju mesečne izveštaje u zadatom roku.' },
      { kind: 'h3', text: 'Tag-along, drag-along i izlazak' },
      { kind: 'p', text: 'Tag-along daje manjinskom članu pravo da proda pod istim uslovima kada prodaje većinski. Drag-along obavezuje manjinu da se priključi kada većinski član, ili fond, prodaje celu firmu, i fond bez njega ne ulaže jer kupac pri izlasku želi 100%. Zakon dozvoljava da osnivački akt predvidi i druga ograničenja prenosa udela (član 170), pa se u praksi zabrana prodaje u određenom periodu (lock-up) i ova prava upisuju u oba dokumenta. Klauzula o izlasku kaže šta se dešava ako do određenog datuma ne dođe do prodaje: investitor može da proda udeo nazad vlasniku, strateški partner može da otkupi ostatak, ili bilo koja strana može da pokrene prodaju cele firme. Formula za cenu svake opcije ugovara se pri potpisivanju, kada još niko ne zna koja će je strana koristiti.' },
      { kind: 'h2', text: 'Pre prvog sastanka' },
      { kind: 'p', text: 'Pre nego što se ijedan investitor kontaktira, potrebna su dva odgovora: za šta tačno služi novac i da li vlasnik prihvata da firma za pet godina bude prodata. Novac fonda dolazi sa tim horizontom. Vlasnik koji ga ne prihvata treba da razgovara sa strateškim partnerom, family office-om ili bankom. Hefestos Capital vodi prikupljanje kapitala za firme u okviru [M&A savetovanja](ma-advisory-serbia), a vlasnici koji razmišljaju o potpunom izlasku mogu da pročitaju više o [prodaji firme](prodaja-firme).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Finansiranje rasta: dokapitalizacija ili kredit', to: 'insights/growth-capital-equity-vs-debt' },
        { label: 'Dokapitalizacija DOO: postupak, odluka i udeo investitora', to: 'insights/capital-increase-in-a-serbian-doo' },
        { label: 'Fond ili strateški kupac: šta se stvarno razlikuje', to: 'insights/fund-or-strategic-buyer-what-differs' },
        { label: 'Kapital iz Zaliva u Srbiji', to: 'insights/gulf-investment-in-serbia' },
        { label: 'Kredit za kupovinu firme: šta banke traže', to: 'insights/acquisition-finance-what-banks-require' },
        { label: 'Normalizovana EBITDA: koje korekcije kupac prihvata', to: 'insights/normalised-ebitda-adjustments-buyers-accept' },
        { label: 'Ugovor o poverljivosti kod prodaje firme', to: 'insights/confidentiality-agreement-in-a-sale-process' },
        { label: 'Pismo o namerama: šta obavezuje a šta ne', to: 'insights/letter-of-intent-what-binds-you' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
        { label: 'Prodaja firme', to: 'prodaja-firme' },
      ] },
      { kind: 'p', text: 'Tekst opisuje opštu praksu i zakonska pravila i nije pravni ni investicioni savet za konkretnu transakciju.' },
    ],
    faq: [
      { question: 'Kako naći investitora za firmu u Srbiji?', answer: 'Pripremite finansijske izveštaje za tri godine, normalizovanu EBITDA i biznis plan, pa se istovremeno obratite većem broju odgovarajućih investitora anonimnim teaserom, potpišite ugovore o poverljivosti, pošaljite informacioni memorandum i uporedite term sheet ponude koje stignu.' },
      { question: 'Koliki udeo uzima investitor?', answer: 'Udeo je jednak iznosu ulaganja podeljenom vrednošću firme posle ulaganja. Fondovi obično uzimaju većinu ili veliki manjinski udeo, poslovni anđeli mali manjinski udeo. Sa više od trećine glasova investitor može da blokira promene kapitala i raspodelu dobiti po članu 211 Zakona o privrednim društvima.' },
      { question: 'Koja je razlika između strateškog partnera i fonda privatnog kapitala?', answer: 'Strateški partner ulaže zbog onoga što firma donosi njegovom poslu i namerava da ostane. Fond ulaže da bi prodao, obično u roku od tri do sedam godina, i traži drag-along kako bi pri izlasku mogao da proda celu firmu.' },
      { question: 'Da li ostali članovi moraju da se saglase kada investitor kupuje udeo?', answer: 'Imaju pravo preče kupovine u roku od 30 dana, ili do 90 dana ako tako određuje osnivački akt (članovi 161 i 162), a osnivački akt može da traži i saglasnost društva (član 167). Za dokapitalizaciju je potrebno dve trećine svih glasova, osim ako osnivački akt određuje drugu većinu (član 211).' },
    ],
  },
];
