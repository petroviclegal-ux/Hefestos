import type { Article } from './insights';

/**
 * Alexey Kichaykin on buying an existing ("ready-made", often dormant or small)
 * d.o.o. instead of founding a new one: why buyers do it, what liabilities
 * come with the company, the one-hour register check plus the documents to
 * ask the seller for, what the share transfer agreement must contain, and
 * when a new d.o.o. is simply cheaper. Written for the "kupovina gotove
 * firme" / "kupovina doo firme" / "buying an existing company in Serbia"
 * query cluster. The register table itself lives in
 * companies-for-sale-in-serbia and is only summarised and linked here.
 *
 * ACCURACY: Zakon o privrednim društvima read in the local paragraf.rs copy
 * (saved 21.12.2026): čl. 11 (certified signatures on the founding act),
 * 18 (abuse of limited liability), 139 (members not liable except čl. 18
 * and 548), 143 (membership from registration), 145 (minimum capital 100
 * dinara), 160 (free transfer), 161 and 162 (pre-emption, 30 days, up to 90
 * by founding act), 163 (claim to annul: 30 days from learning, at most six
 * months from registration), 175 (written form, certified signatures;
 * transferor and acquirer jointly liable for unpaid contribution and
 * additional payments as of the transfer date), 546 st. 1 t. 10 and st. 2
 * (two consecutive years without annual financial statements: forced
 * liquidation ground that cannot be cured), 547 (APR publishes a notice for
 * 30 days before opening forced liquidation on an incurable ground), 548
 * (controlling member of a d.o.o. liable without limit after deletion;
 * claims time-barred three years after deletion).
 * Inference flagged to counsel: that public procurers and banks rely on
 * prior-year revenue and references; that some licences require approval
 * or notification of a change of owner (depends on the sector statute,
 * none read); that customer and loan contracts often carry change-of-control
 * clauses; that the NBS register shows past days of insolvency (relies on
 * the companies-for-sale article); that public registers do not show
 * guarantees, bills of exchange (menice) or tax debt not yet enforced; that
 * other members may waive pre-emption in a written statement (practice).
 * The tax limitation period is deliberately not stated. The red-flag table
 * is professional judgment, not statistics. The escrow example uses
 * invented figures and says so.
 */

const COVER = '/images/team/alexey-kichaykin-sankcije.jpg';

export const readyMadeEn: Article[] = [
  {
    slug: 'buying-an-existing-company-serbia',
    date: '2026-06-24',
    author: 'alexey-kichaykin',
    title: 'Buying an Existing Company in Serbia: What You Inherit',
    description:
      'Buying an existing d.o.o. in Serbia: why buyers do it, which liabilities come with it, a one-hour check and what the share transfer agreement must contain.',
    keywords: [
      'buying an existing company in Serbia',
      'buy a ready-made company Serbia',
      'buy a d.o.o. in Serbia',
      'shelf company Serbia',
      'company for sale Serbia',
      'share transfer agreement Serbia',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital',
      caption: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'Buying a ready-made company means taking over an existing limited liability company (d.o.o.) instead of founding one. The buyer gets the registration and tax numbers, the bank account, a history in the registers and whatever the company has acquired. Legally it is a share transfer: the company stays the same legal entity with every obligation it has, including those the new owner does not know about. The transfer procedure is described in [selling a d.o.o.](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Why buyers want an existing company' },
      { kind: 'p', text: 'The reasons buyers give are concrete:' },
      { kind: 'ul', items: [
        'Age and trading history. Public procurers and large customers ask for revenue and references from previous years.',
        'Credit. Banks lend on the basis of financial statements for past years, so a new company finds it hard to borrow in its first year or two without the owner’s personal security.',
        'Permits and licences issued to the legal entity, which take months to obtain.',
        'Existing contracts with customers and suppliers, a lease, employees.',
        'The company is already registered for VAT and has a working bank account.',
      ] },
      { kind: 'p', text: 'Each advantage exists only if the company actually traded. References cover work performed, and a bank looks at revenue and profit, so a dormant company brings little beyond its founding date. Some permit regulations require approval or notification of a change of owner, and customer and loan contracts often let the other side terminate when control changes.' },
      { kind: 'h2', text: 'What you actually inherit' },
      { kind: 'p', text: 'Members of a d.o.o. are not liable for the company’s obligations, except for abuse of limited liability under Article 18 and after the company is deleted under Article 548 of the Companies Act (Art. 139). The company itself stays liable for everything it owes, whoever owns it. Every debt that surfaces after closing reduces the value of what the buyer paid for.' },
      { kind: 'p', text: 'The obligations buyers most often discover late:' },
      { kind: 'ul', items: [
        'Tax: debt the Tax Administration has not yet enforced, and the outcome of audits for years that are not time-barred.',
        'Current and former employees: unpaid salaries and contributions, severance, employment claims.',
        'Lawsuits and enforcement proceedings against the company.',
        'Guarantees, sureties and bills of exchange (menice) the company gave for someone else’s debts, most often for loans to related companies.',
        'Contractual penalties and warranty claims from work done earlier.',
        'Unpaid capital contributions and additional payments, for which seller and buyer are jointly liable as of the transfer date (Art. 175).',
      ] },
      { kind: 'h3', text: 'Dormant companies' },
      { kind: 'p', text: 'Two consecutive years without filed annual financial statements is a ground for forced liquidation (Art. 546(1)(10)) that the Act says cannot be cured (Art. 546(2)). The APR first publishes a notice on its website (Art. 547). Once the company is deleted, its controlling member is liable for its obligations without limit, and creditors have three years from deletion to claim (Art. 548). A buyer who has become the sole member steps into exactly that position.' },
      { kind: 'h2', text: 'A one-hour check' },
      { kind: 'p', text: 'The registration number is enough for the public registers: the APR registers of companies, financial statements, pledges, court bans and beneficial owners, the NBS register of debtors in enforced collection, and the ALSU list of bankruptcy proceedings. What each shows is set out in a table in [companies for sale in Serbia](insights/companies-for-sale-in-serbia). For a ready-made company the registers tell you whether to continue the conversation. They do not show unenforced debts, guarantees or lawsuits.' },
      { kind: 'p', text: 'The buyer therefore asks the seller for documents:' },
      { kind: 'ul', items: [
        'a recent Tax Administration certificate of settled tax obligations and a list of tax audits with any assessments;',
        '12 months of statements for every bank account and a bank confirmation of loans, guarantees and bills of exchange;',
        'every contract in force, including loans, leasing and sureties;',
        'a list of current and former employees with payroll and contribution records;',
        'a list of lawsuits and enforcement proceedings, and a trial balance for the current year.',
      ] },
      { kind: 'p', text: 'For a company that has traded in earnest this grows into due diligence, covered in [what buyers look for](insights/due-diligence-what-buyers-look-for).' },
      { kind: 'h2', text: 'Red flags' },
      {
        kind: 'table',
        caption: 'Warning signs in a ready-made company',
        head: ['Sign', 'What it may hide', 'What to request'],
        rows: [
          ['No financial statements filed for the last two years', 'A forced liquidation ground that cannot be cured (Art. 546)', 'APR record of filed statements; if they are missing, do not buy'],
          ['Past days of insolvency in the NBS register', 'A creditor paid in part, with the rest still owed; a new enforcement', 'Proof the debt was settled and a list of all creditors'],
          ['Several changes of owner or director in a short time', 'A company being resold while its liabilities stay inside; an earlier sale without an offer to other members', 'The earlier share transfer agreements and the reason for each change'],
          ['A loss larger than capital', 'Debt to the owner, suppliers or the state that the company cannot repay', 'A list of all liabilities with due dates and the loan agreements'],
          ['Large receivables in a company with no turnover', 'Uncollectable or fictitious receivables, sometimes a trace of fictitious invoices', 'Open item statements from debtors and proof of collection after the balance sheet date'],
          ['The seller delays the tax certificate', 'Tax debt or an audit in progress', 'A recent certificate and a list of audits for years not time-barred'],
          ['The registered beneficial owner is not the person selling', 'A seller without authority to sell, or one holding the share for someone else', 'Proof of ownership and the beneficial owner’s written consent'],
          ['A pledge or court ban on the share', 'A share that cannot be freely transferred', 'Deletion of the pledge or ban before the price is paid'],
        ],
        note: 'A guide for the first conversation. It does not replace due diligence.',
      },
      { kind: 'p', text: 'What a current blockade means for the business is covered in [company account frozen](insights/company-account-frozen-what-happens-next).' },
      { kind: 'h2', text: 'What the share transfer agreement must contain' },
      { kind: 'p', text: 'The agreement is in writing with certified signatures (Art. 175), and the buyer becomes a member on registration with the APR (Art. 143). Where there are other members, the seller must first offer them the share unless pre-emption is excluded (Arts 161 and 162). A member left out may sue to annul the agreement within 30 days of learning of it, and at most six months after registration (Art. 163). The buyer asks for proof of the offer, or the other members’ written statement that they will not buy.' },
      { kind: 'p', text: 'Protection against past liabilities sits in four provisions:' },
      { kind: 'ul', items: [
        'Seller’s warranties: accurate financial statements, taxes and contributions paid, capital paid in, no lawsuits, guarantees or bills of exchange beyond those scheduled.',
        'Indemnity: the seller compensates the buyer for any liability arising before closing, whenever it is discovered, for a period long enough to cover tax audits.',
        'Retained price: part of the price goes into an escrow account at a bank or is paid later, so the buyer has something to claim against.',
        'Personal security from the individual behind the seller where the seller is a company with no other assets.',
      ] },
      { kind: 'p', text: 'An example with invented figures: a buyer pays €30,000 for a company with a permit and two customer contracts. The agreement provides that €18,000 is paid on registration and €12,000 stays in escrow for 24 months. If a €5,000 tax debt from earlier years appears meanwhile, the bank pays it to the buyer and the rest to the seller at the end. Without the retained amount the buyer would have to sue. Negotiating warranties, caps and escrow is covered in [the sale agreement](insights/sale-agreement-warranties-escrow-price-adjustments), and the full route in [how to buy a company](insights/how-to-buy-a-company-acquisition-process).' },
      { kind: 'h2', text: 'When a new d.o.o. is cheaper' },
      { kind: 'p', text: 'The share capital of a d.o.o. can be as low as 100 dinars (Art. 145). Founding takes a founding act with certified signatures (Art. 11) and registration with the APR. A new company has no past, so there is nothing to check. If the buyer needs a company in order to start trading, with an account and a tax number, a new one is cheaper and safer than any ready-made company without turnover.' },
      { kind: 'p', text: 'A ready-made company makes sense when it holds something that cannot be built quickly: a permit, contracts, references from real work, a trained team. The price should follow that value. A company with both turnover and debts is a full acquisition, with due diligence and a valuation.' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Buying a company in Serbia', to: 'kupovina-firme' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
        { label: 'Companies for sale in Serbia: where to find and how to check', to: 'insights/companies-for-sale-in-serbia' },
        { label: 'Due diligence: what buyers look for', to: 'insights/due-diligence-what-buyers-look-for' },
      ] },
      { kind: 'p', text: 'This article describes the statutory rules and practice and is not legal advice on a particular acquisition.' },
    ],
    faq: [
      { question: 'What does buying a ready-made company in Serbia mean?', answer: 'Buying the share in an existing d.o.o. instead of founding a new one. The company keeps its registration number, tax number, account, contracts and every obligation it has.' },
      { question: 'Is the buyer of an existing company liable for its old debts?', answer: 'The company remains liable for all its debts after the change of owner, so they reduce the value of what the buyer paid for. The member is not personally liable except for abuse of limited liability and after deletion of the company, when a controlling member is liable without limit (Arts 18, 139 and 548 of the Companies Act).' },
      { question: 'How do I check a company before buying it?', answer: 'Start with the APR registers, the NBS register of debtors in enforced collection and the ALSU bankruptcy list. Then ask the seller for a recent tax certificate, 12 months of bank statements, all contracts, a list of lawsuits and payroll records, because the registers do not show unenforced tax debt or guarantees.' },
      { question: 'Is it cheaper to buy a ready-made company or found a new one?', answer: 'A new d.o.o. needs 100 dinars of share capital and registration with the APR, and it has no history to check. Buying pays off only when the company holds something that takes long to build, such as a permit, contracts or real references.' },
    ],
  },
];

export const readyMadeSr: Article[] = [
  {
    slug: 'buying-an-existing-company-serbia',
    date: '2026-06-24',
    author: 'alexey-kichaykin',
    title: 'Kupovina gotove firme: šta nasleđujete i kako da proverite',
    description:
      'Kupovina gotove doo firme: zašto se kupuje, koje dugove nasleđujete, provera za sat vremena i šta ugovor o prenosu udela mora da sadrži.',
    keywords: [
      'kupovina gotove firme',
      'kupovina firme',
      'kupovina doo firme',
      'kupujem firmu',
      'firma na prodaju',
      'gotova firma na prodaju',
      'gotova doo firma',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a',
      caption: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'Kupovina gotove firme znači preuzimanje društva s ograničenom odgovornošću koje već postoji, umesto osnivanja novog. Kupac dobija matični broj, PIB, tekući račun, istoriju u registrima i ono što je firma do tada stekla. Pravno je to prenos udela: firma ostaje isto pravno lice i zadržava sve svoje obaveze, uključujući i one za koje novi vlasnik na dan kupovine ne zna. Sam prenos, korak po korak, opisan je u tekstu o [prodaji doo firme](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Zašto se kupuje gotova firma' },
      { kind: 'p', text: 'Razlozi koje kupci navode su konkretni:' },
      { kind: 'ul', items: [
        'Starost i istorija poslovanja. Naručioci u javnim nabavkama i veliki kupci traže prihod i reference iz prethodnih godina.',
        'Kredit. Banke odobravaju kredite na osnovu finansijskih izveštaja za ranije godine, pa nova firma prvu godinu ili dve teško dobija pozajmicu bez ličnog obezbeđenja vlasnika.',
        'Dozvole i licence koje glase na pravno lice, a čije pribavljanje traje mesecima.',
        'Postojeći ugovori sa kupcima i dobavljačima, zakup prostora, zaposleni.',
        'Firma je već u sistemu PDV-a i ima otvoren račun u banci.',
      ] },
      { kind: 'p', text: 'Svaka od ovih prednosti postoji samo ako je firma zaista radila. Reference se odnose na posao koji je firma izvršila, a banka gleda prihod i rezultat, pa uspavana firma bez prometa donosi malo više od datuma osnivanja. Kod dozvola treba pročitati propis koji uređuje svaku od njih: neki traže odobrenje ili prijavu promene vlasnika. Ugovori sa kupcima i bankama često sadrže odredbu koja drugoj strani daje pravo na raskid kada se promeni kontrola nad firmom.' },
      { kind: 'h2', text: 'Šta zapravo nasleđujete' },
      { kind: 'p', text: 'Članovi d.o.o. ne odgovaraju za obaveze društva, osim kod zloupotrebe ograničene odgovornosti iz člana 18 i posle brisanja društva iz člana 548 Zakona o privrednim društvima (član 139). Firma sama ostaje odgovorna za sve što duguje, i promena vlasnika tu ništa ne menja. Kupac plaća udeo u firmi zajedno sa njenim dugovima, i svaki dug koji se pojavi posle zatvaranja umanjuje vrednost onoga što je kupio.' },
      { kind: 'p', text: 'Obaveze koje kupci najčešće otkriju kasno:' },
      { kind: 'ul', items: [
        'Porez: dug koji Poreska uprava još nije prinudno naplaćivala i rezultat kontrole za godine koje nisu zastarele.',
        'Zaposleni i bivši zaposleni: neisplaćene zarade i doprinosi, otpremnine, radni sporovi.',
        'Sudski sporovi i izvršni postupci protiv firme.',
        'Jemstva, garancije i menice koje je firma dala za tuđe obaveze, najčešće za kredite povezanih firmi.',
        'Ugovorne kazne i reklamacije iz ranije izvršenih poslova.',
        'Neuplaćen ulog i dodatne uplate: za njih po članu 175 prodavac i kupac odgovaraju solidarno, prema stanju na dan prenosa.',
      ] },
      { kind: 'h3', text: 'Uspavane firme' },
      { kind: 'p', text: 'Firma koja dve uzastopne godine nije predala godišnje finansijske izveštaje ispunjava razlog za prinudnu likvidaciju (član 546 stav 1 tačka 10), a zakon taj razlog svrstava među one koji se ne mogu otkloniti (član 546 stav 2). APR o takvoj firmi objavljuje obaveštenje na svom sajtu pre pokretanja postupka (član 547). Ako firma bude brisana, kontrolni član d.o.o. za njene obaveze odgovara neograničeno solidarno i posle brisanja, a potraživanja poverilaca prema njemu zastarevaju tri godine od brisanja (član 548). Kupac koji je u međuvremenu postao jedini član preuzima upravo taj položaj.' },
      { kind: 'h2', text: 'Provera za sat vremena' },
      { kind: 'p', text: 'Sa matičnim brojem firme prva provera se radi u javnim registrima: u APR-u registar privrednih društava i finansijski izveštaji, založno pravo, sudske zabrane i evidencija stvarnih vlasnika; u Narodnoj banci Srbije registar dužnika u prinudnoj naplati; na sajtu ALSU stečajni postupci. Šta svaki registar pokazuje i na šta treba obratiti pažnju, sa tabelom, opisano je u tekstu [firme na prodaju u Srbiji](insights/companies-for-sale-in-serbia). Kod gotove firme registri odgovaraju na jedno pitanje: da li ima smisla nastaviti razgovor. Dugove koji nisu u prinudnoj naplati, jemstva i sporove registri ne pokazuju.' },
      { kind: 'p', text: 'Zato kupac od prodavca traži dokumenta:' },
      { kind: 'ul', items: [
        'sveže uverenje Poreske uprave o izmirenim poreskim obavezama i spisak poreskih kontrola sa rešenjima;',
        'izvode sa svih računa firme za poslednjih 12 meseci i potvrdu banke o kreditima, garancijama i menicama;',
        'sve ugovore koji su na snazi, uključujući kredite, lizing, zakup i jemstva;',
        'spisak zaposlenih i bivših zaposlenih sa obračunima zarada i doprinosa;',
        'spisak sporova i izvršnih postupaka, i bruto bilans za tekuću godinu.',
      ] },
      { kind: 'p', text: 'Kod firme koja je ozbiljnije poslovala ovo prerasta u dubinsku analizu, o kojoj je više u tekstu [šta kupac proverava](insights/due-diligence-what-buyers-look-for).' },
      { kind: 'h2', text: 'Crvene zastavice' },
      {
        kind: 'table',
        caption: 'Znaci upozorenja kod gotove firme',
        head: ['Znak', 'Šta može da krije', 'Šta tražiti'],
        rows: [
          ['Nisu predati finansijski izveštaji za poslednje dve godine', 'Razlog za prinudnu likvidaciju koji se ne može otkloniti (član 546)', 'Podatke iz APR-a o predatim izveštajima; ako izveštaji nedostaju, ne kupovati'],
          ['Raniji dani nelikvidnosti u registru NBS', 'Poverilac koji je naplatio deo, a ostatak se i dalje duguje; novo izvršenje', 'Dokaz o izmirenju duga i spisak svih poverilaca'],
          ['Više promena vlasnika ili direktora u kratkom roku', 'Firma se preprodaje, a obaveze ostaju u njoj; ranija prodaja bez ponude ostalim članovima', 'Ugovore o ranijim prenosima udela i razlog svake promene'],
          ['Gubitak veći od kapitala', 'Dug prema vlasniku, dobavljačima ili državi koji firma ne može da vrati', 'Spisak svih obaveza sa rokovima dospeća i ugovore o pozajmicama'],
          ['Velika potraživanja od kupaca u firmi bez prometa', 'Nenaplativa ili fiktivna potraživanja, ponekad trag fiktivnih faktura', 'Izvode otvorenih stavki (IOS) i dokaz o naplati posle datuma bilansa'],
          ['Prodavac odlaže dostavljanje poreskog uverenja', 'Poreski dug ili kontrola u toku', 'Sveže uverenje i spisak kontrola za godine koje nisu zastarele'],
          ['Stvarni vlasnik u evidenciji nije osoba koja prodaje', 'Prodavac nije ovlašćen da proda, ili drži udeo za drugoga', 'Dokaz o vlasništvu i pisanu saglasnost stvarnog vlasnika'],
          ['Zaloga ili sudska zabrana na udelu', 'Udeo se ne može slobodno preneti', 'Brisanje zaloge ili zabrane pre isplate cene'],
        ],
        note: 'Pregled za prvi razgovor. Ne zamenjuje dubinsku analizu.',
      },
      { kind: 'p', text: 'Aktuelna blokada računa je razlog da se stane i pogleda cela slika; šta ona znači za poslovanje opisano je u tekstu [firma u blokadi](insights/company-account-frozen-what-happens-next).' },
      { kind: 'h2', text: 'Šta ugovor o prenosu udela mora da sadrži' },
      { kind: 'p', text: 'Ugovor se zaključuje u pisanoj formi, sa overenim potpisima prodavca i kupca (član 175), a kupac postaje član danom registracije u APR-u (član 143). Kada firma ima više članova, prodavac udeo prvo mora da ponudi ostalima, osim ako je pravo preče kupovine isključeno (članovi 161 i 162). Član kome ponuda nije dostavljena može tužbom da traži poništaj ugovora, u roku od 30 dana od saznanja, a najkasnije šest meseci od registracije prenosa (član 163). Kupac zato traži dokaz da je ponuda poslata, ili pisanu izjavu ostalih članova da udeo neće kupiti.' },
      { kind: 'p', text: 'Zaštita od obaveza iz prošlosti stoji u četiri odredbe:' },
      { kind: 'ul', items: [
        'Garancije prodavca: finansijski izveštaji su tačni, porezi i doprinosi plaćeni, nema sporova, jemstava ni menica osim onih iz priloga ugovora, ulog je uplaćen.',
        'Obeštećenje: prodavac kupcu nadoknađuje svaku obavezu koja potiče iz perioda pre zatvaranja, bez obzira na to kada je otkrivena, u roku dovoljno dugom da pokrije poreske kontrole.',
        'Zadržani deo cene: deo cene ide na escrow račun kod banke ili se isplaćuje kasnije, pa kupac ima iz čega da se naplati.',
        'Lično obezbeđenje fizičkog lica koje stoji iza prodavca, kada je prodavac firma bez druge imovine.',
      ] },
      { kind: 'p', text: 'Primer sa izmišljenim brojevima: kupac plaća 30.000 evra za firmu sa dozvolom i dva ugovora sa kupcima. Ugovor predviđa da se 18.000 evra isplati po registraciji, a 12.000 evra stoji na escrow računu 24 meseca. Ako se u tom roku pojavi poreski dug od 5.000 evra iz ranijih godina, banka taj iznos isplaćuje kupcu, a ostatak prodavcu po isteku roka. Bez zadržanog dela cene kupac bi istih 5.000 evra morao da utužuje. Kako se pregovaraju garancije, ograničenje odgovornosti i escrow objašnjava tekst [ugovor o prodaji udela](insights/sale-agreement-warranties-escrow-price-adjustments), a ceo tok kupovine tekst [kako kupiti firmu](insights/how-to-buy-a-company-acquisition-process).' },
      { kind: 'h2', text: 'Kada je nova firma jeftinija' },
      { kind: 'p', text: 'Osnovni kapital d.o.o. može biti 100 dinara (član 145). Za osnivanje su potrebni osnivački akt sa overenim potpisima (član 11) i registracija u APR-u. Nova firma nema prošlost, pa nema ni šta da se proverava. Ako je kupcu firma potrebna da bi počeo da radi, sa računom i PIB-om, nova je jeftinija i sigurnija od svake gotove firme bez prometa.' },
      { kind: 'p', text: 'Gotova firma ima smisla kada u njoj postoji nešto što se ne može brzo napraviti: dozvola, ugovori, reference iz stvarno izvršenih poslova, uigran tim. Cena se tada određuje prema toj vrednosti, a provera traje onoliko koliko je potrebno. Firma koja ima i promet i dugove predmet je prave akvizicije, sa dubinskom analizom i procenom vrednosti.' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kupovina firme u Srbiji', to: 'kupovina-firme' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
        { label: 'Firme na prodaju u Srbiji: gde ih naći i kako ih proveriti', to: 'insights/companies-for-sale-in-serbia' },
        { label: 'Dubinska analiza: šta kupac proverava', to: 'insights/due-diligence-what-buyers-look-for' },
      ] },
      { kind: 'p', text: 'Tekst opisuje zakonska pravila i praksu i nije pravni savet za konkretnu kupovinu.' },
    ],
    faq: [
      { question: 'Šta je kupovina gotove firme?', answer: 'Kupovina udela u postojećem d.o.o. umesto osnivanja novog. Firma zadržava matični broj, PIB, račun, ugovore i sve obaveze koje ima.' },
      { question: 'Da li kupac gotove firme odgovara za njene stare dugove?', answer: 'Firma ostaje odgovorna za sve svoje dugove i posle promene vlasnika, pa oni umanjuju vrednost onoga što je kupac platio. Član lično ne odgovara, osim kod zloupotrebe ograničene odgovornosti i posle brisanja firme, kada kontrolni član odgovara neograničeno (članovi 18, 139 i 548 Zakona o privrednim društvima).' },
      { question: 'Kako da proverim firmu pre kupovine?', answer: 'Prvo u registrima APR-a, u registru dužnika u prinudnoj naplati NBS i na spisku stečajnih postupaka ALSU. Zatim od prodavca tražite sveže poresko uverenje, izvode sa računa za 12 meseci, sve ugovore, spisak sporova i obračune zarada, jer registri ne pokazuju poreski dug koji nije u prinudnoj naplati niti jemstva.' },
      { question: 'Šta je jeftinije: kupiti gotovu ili osnovati novu firmu?', answer: 'Za novi d.o.o. dovoljan je osnovni kapital od 100 dinara i registracija u APR-u, a nova firma nema istoriju koju treba proveravati. Kupovina se isplati samo kada firma ima nešto čije stvaranje traje dugo: dozvolu, ugovore ili stvarne reference.' },
    ],
  },
];
