import type { Article } from './insights';

/**
 * Stefan Petrović on selling and buying a company whose bank account is
 * blocked: share sale or asset sale, what the buyer inherits, how the price
 * is set, clawback in a later bankruptcy, liability that survives the sale,
 * why buyers buy such companies, buyer checks, and the alternatives. Written
 * for the "prodaja firme u blokadi" / "kupovina firme u blokadi" / "zašto se
 * kupuju firme u blokadi" query cluster.
 *
 * ACCURACY: provisions read on 23.12.2026 in the paragraf.rs texts saved for
 * this session: ZPD čl. 18, 63, 64, 77, 161, 162, 175; Zakon o stečaju čl. 11,
 * 119, 120, 122, 123, 125, 127, 128, 132, 135, 136. Read online on paragraf.rs
 * the same day: Zakon o poreskom postupku i poreskoj administraciji čl. 29
 * st. 6 (APR may not register changes of founder/member data from the Tax
 * Administration's notice of a tax control until notice that it is finished,
 * nor while the PIB is temporarily revoked), confirmed by the APR notice
 * apr.gov.rs/registers/companies/instructions/changes.4345.html; Zakon o
 * porezu na dobit pravnih lica čl. 32 (losses carried forward at most five
 * years) and čl. 33. ZOO čl. 452 and the transfer tax point rely on the
 * linked share-deal-or-asset-deal-in-serbia article. NBS and APR register
 * contents rely on the header of insights-forsale.ts.
 *
 * Inferences flagged to counsel:
 * - That neither a blocked account nor a tax debt as such prevents APR from
 *   registering a share transfer. No such bar was found in the ZPD, in ZPPPA
 *   čl. 29 or in the APR notice; the Law on the Registration Procedure was
 *   not read in full.
 * - That the share transfer contract itself is outside Bankruptcy Act
 *   clawback because the company is not a party (čl. 119 and 128 speak of
 *   acts of the debtor). A claim by the seller's personal creditors under the
 *   ZOO is not discussed.
 * - That čl. 18 ZPD liability survives the member's sale of its share.
 * - That a buyer with a significant share becomes a related party (čl. 125
 *   t. 3) for loans made after closing, and the reading of čl. 123 st. 3 on
 *   security for related-party loans.
 * - Whether a tax loss can be used after a change of owner and activity:
 *   only čl. 32 and 33 were read, čl. 32a and the rest of the Act were not.
 * - The name of the Tax Administration certificate of settled obligations.
 * - That change-of-control and blockade termination clauses are common in
 *   loan agreements and licences (professional judgment, no statistic).
 * The price example uses invented figures and says so.
 */

const SPEAKING = '/images/team/stefan-petrovic-advokat-restrukturiranje.jpg';

export const blockedSaleEn: Article[] = [
  {
    slug: 'selling-a-company-with-a-blocked-account',
    date: '2026-02-04',
    author: 'stefan-petrovic',
    title: 'Selling a Company with a Frozen Bank Account in Serbia',
    description:
      'Can a Serbian company with a frozen account be sold? Share or asset sale, what the buyer inherits, pricing, clawback risk in bankruptcy and buyer checks.',
    keywords: [
      'selling a company with a frozen bank account Serbia',
      'sale of a blocked company Serbia',
      'buying a company with a blocked account Serbia',
      'company with frozen account Serbia',
      'share sale distressed company Serbia',
    ],
    cover: {
      src: SPEAKING,
      alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital',
      caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'A company whose bank account is blocked can be sold. The blockade freezes the company’s money, the share in a d.o.o. belongs to the owner, and the Companies Act does not tie a share transfer to the state of the company’s account. The questions are what exactly is sold and who answers for what afterwards, and the price follows from both.' },
      { kind: 'h2', text: 'Share sale: the debts stay with the company' },
      { kind: 'p', text: 'In a share sale the buyer becomes the owner of the legal entity with everything it holds and owes. The debt behind the blockade, tax liabilities and overdue supplier invoices remain the company’s obligations, and the blockade lasts until the debt is paid or the creditor stops enforcement. Creditors need not consent to a share transfer, but loan agreements often contain a change-of-control clause that lets the bank call the loan.' },
      { kind: 'p', text: 'The procedure is that of any share transfer: a written contract with certified signatures (Art. 175 of the Companies Act), an offer to the other members, who have 30 days to exercise pre-emption unless the founding act allows up to 90 (Arts 161 and 162), and registration with the Business Registers Agency (APR). The seller stays jointly liable with the buyer for any unpaid contribution (Art. 175). See [selling a d.o.o.](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'p', text: 'As far as we could establish, neither the blockade nor a tax debt as such stops APR from registering the new owner. Under Article 29 of the Law on Tax Procedure and Tax Administration, APR cannot register changes to member data from the Tax Administration’s notice of a tax control until the control ends, or while the company’s tax number is temporarily revoked. The buyer therefore asks before signing whether a control has been announced.' },
      { kind: 'h2', text: 'Asset sale out of a blocked company' },
      { kind: 'p', text: 'Alternatively, the company sells the business or individual assets and the debts stay in the entity the seller keeps. The buyer’s payment lands on the blocked account and goes to the enforcing creditors.' },
      { kind: 'p', text: 'For the buyer this carries two risks. A buyer of a business as a whole is liable for its debts up to the value of the assets acquired (Art. 452 of the Law on Obligations, see [share deal or asset deal](insights/share-deal-or-asset-deal-in-serbia)). And the sale is a transaction of the company itself, so it can be challenged if bankruptcy follows. A sale below value made in the six months before the bankruptcy petition, while the company could not pay and the buyer knew it, can be set aside; knowledge is presumed where the account had been continuously blocked for at least 30 days (Art. 122 of the Bankruptcy Act). A transaction made with intent to harm creditors can be challenged up to five years back, and intent is presumed where the company received no or negligible consideration (Art. 123). A buyer of assets from a blocked company should pay market price and keep a valuation that shows it.' },
      { kind: 'h2', text: 'Clawback and the share sale' },
      { kind: 'p', text: 'Clawback under the Bankruptcy Act targets acts of the bankrupt debtor (Art. 128). The company is not a party to the share transfer contract, so the transfer itself is not challenged on that basis. A trustee examines the company’s own acts around the deal: repaying the seller’s shareholder loan before closing, security for the loan that funds the price, a car or property moved to the seller as part of the bargain. The owner is a related party (Art. 125), deemed to have known the company could not pay (Art. 120), and repaying a loan to a related party in the last year before bankruptcy opens is deemed intentional harm to creditors (Art. 123). Periods and conditions are in [director and owner liability](insights/director-and-owner-liability-near-insolvency).' },
      { kind: 'p', text: 'The same rule reaches the buyer, who as holder of a significant share is a related party. If it lends the company money to clear the blockade and bankruptcy opens within a year, repayment can be challenged, and security the company gave for the loan in that period has no legal effect in the bankruptcy (Art. 123). A capital increase avoids that, but equity ranks last.' },
      { kind: 'h2', text: 'The seller and the director after the sale' },
      { kind: 'p', text: 'Selling the share does not erase what happened before. A member who drained assets for its own benefit while it knew or should have known the company would not be able to pay is liable for the company’s obligations, and a creditor may sue up to five years after the abuse (Art. 18 of the Companies Act). A director answers to the company for breach of the duty of care, also up to five years (Arts 63, 64 and 77). Handing a blocked company to a buyer with no intention or money to run it changes none of those deadlines.' },
      { kind: 'h2', text: 'How the price is set' },
      { kind: 'p', text: 'The starting point is enterprise value, from which net debt is deducted. In a blocked company net debt is wider than usual: the blockade amount, tax debt not yet under enforcement, overdue supplier payables, default interest, and a reserve for due diligence findings such as an open tax control. Where debt exceeds enterprise value, the price of the share is symbolic, and the deal works only if the buyer can repay the debt from operations or reschedule it.' },
      {
        kind: 'table',
        caption: 'Example: from enterprise value to the price of the share',
        head: ['Item', 'Amount'],
        rows: [
          ['Enterprise value (EBITDA €400,000 × 5)', '€2,000,000'],
          ['Bank loan', '−€800,000'],
          ['Blockade amount (of which tax €150,000)', '−€250,000'],
          ['Overdue supplier payables', '−€300,000'],
          ['Reserve for due diligence findings', '−€150,000'],
          ['Price of 100% of the share', '€500,000'],
        ],
        note: 'Invented figures. Part of the price is usually held in escrow against the reserved risks, and the money to clear the blockade goes into the company at closing.',
      },
      { kind: 'h2', text: 'Why buyers buy blocked companies' },
      { kind: 'p', text: 'A buyer pays for what is tied to the legal entity and moves with difficulty in an asset sale: licences issued to the company, contracts with customers and suppliers, references for public tenders, real estate owned by the company, whose transfer through a share carries no 2.5% transfer tax. Some buyers count on tax losses, which can be carried forward for at most five years (Art. 32 of the Corporate Income Tax Law); whether a new owner can use them is a question for a tax adviser. And a blocked company is cheaper, because an owner under pressure has little time and few buyers.' },
      { kind: 'p', text: 'The risks match. The buyer takes on every debt, including those it cannot see: tax for years not yet time-barred, lawsuits, guarantees given for other people’s loans. A licence or key contract may terminate on a change of owner or on a blockade, taking with it the value the buyer paid for. And the company stays blocked until the debt is paid.' },
      { kind: 'h2', text: 'Buying a blocked company: checks before signing' },
      { kind: 'ul', items: [
        'National Bank of Serbia register of debtors in enforced collection: the blockade amount and number of days, with data as of the previous business day. The grounds and the creditors are requested from the seller, with the enforcement orders.',
        'Tax Administration: a current certificate of settled tax obligations, tax controls for years not yet time-barred, and whether a control has been announced, since an announced control stops registration of the new owner.',
        'APR: the pledge register, for a pledge over the share or the company’s movable assets, and the register of court bans, as well as whether bankruptcy or liquidation has been opened.',
        'Loan agreements, licences and key contracts: change-of-control clauses and termination rights triggered by a blockade.',
      ] },
      { kind: 'p', text: 'The general first-hour screening in public registers is set out in [companies for sale in Serbia](insights/companies-for-sale-in-serbia).' },
      { kind: 'h2', text: 'When another route is better' },
      { kind: 'p', text: 'Where debt so far exceeds value that no price closes the gap, a share sale rarely solves anything. A pre-packaged reorganisation plan lets the company reschedule or partly write off debt with a majority in each creditor class, and the plan can provide for debt-to-equity conversion or a new investor ([UPPR in Serbia](insights/pre-packaged-reorganisation-plan-uppr-serbia)). Out-of-court options are compared in [restructuring or selling under pressure](insights/restructuring-or-selling-a-company-under-pressure).' },
      { kind: 'p', text: 'A buyer can also wait for bankruptcy. With the creditors’ committee’s consent, the trustee may sell the bankrupt debtor as a legal entity (Art. 135); the bankruptcy is then closed as to the company, and neither the company nor its buyer answers for claims that arose before that (Art. 136). The buyer gets the entity without its old debts, but through an auction, a tender or a direct agreement (Art. 132), on the bankruptcy’s timetable. See [buying out of bankruptcy](insights/buying-out-of-bankruptcy-what-you-get), and for the first weeks of a blockade, [company account frozen](insights/company-account-frozen-what-happens-next).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
        { label: 'Buying a company in Serbia', to: 'kupovina-firme' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
      ] },
      { kind: 'p', text: 'This article describes the statutory rules and is not legal advice on a particular transaction.' },
    ],
    faq: [
      { question: 'Can a company with a blocked bank account be sold in Serbia?', answer: 'Yes. The owner can transfer the share while the account is blocked. APR cannot register the change of member while an announced tax control is under way or the company’s tax number is temporarily revoked (Art. 29 of the Law on Tax Procedure and Tax Administration).' },
      { question: 'What does the buyer take on when buying a blocked company?', answer: 'In a share purchase, every obligation of the company: the debt behind the blockade, tax debt, supplier payables and lawsuits. The blockade continues until the debt is paid or enforcement is stopped.' },
      { question: 'Why do buyers buy companies with blocked accounts?', answer: 'For what stays with the legal entity, such as licences, contracts, tender references and real estate, and for the lower price. The buyer also inherits all debts, including undisclosed ones.' },
      { question: 'Can the sale be undone if the company later goes bankrupt?', answer: 'Clawback under the Bankruptcy Act targets the company’s own acts, such as an asset sale below value or repayment of a loan to the owner. A share transfer is a contract between seller and buyer, but payments the company makes around the deal can be challenged.' },
    ],
  },
];

export const blockedSaleSr: Article[] = [
  {
    slug: 'selling-a-company-with-a-blocked-account',
    date: '2026-02-04',
    author: 'stefan-petrovic',
    title: 'Prodaja firme u blokadi: kada je moguća i šta kupac preuzima',
    description:
      'Da li se može prodati firma u blokadi: prodaja udela ili imovine, šta kupac preuzima, kako se računa cena, pobijanje u stečaju i provere pre kupovine.',
    keywords: [
      'prodaja firme u blokadi',
      'kupovina firme u blokadi',
      'zašto se kupuju firme u blokadi',
      'zasto se kupuju firme u blokadi',
      'firme u blokadi',
      'da li se može prodati firma u blokadi',
      'prodaja udela firme u blokadi',
    ],
    cover: {
      src: SPEAKING,
      alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u',
      caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'Firma čiji je račun u blokadi može da se proda. Blokada zamrzava novac firme, udeo u d.o.o. pripada vlasniku, a Zakon o privrednim društvima prenos udela ne vezuje za stanje na računu društva. Pitanja su šta se tačno prodaje i ko posle za šta odgovara, a od toga zavisi i cena.' },
      { kind: 'h2', text: 'Prodaja udela: dugovi ostaju u firmi' },
      { kind: 'p', text: 'Kod prodaje udela kupac postaje vlasnik pravnog lica sa svim što ono ima i duguje. Dug zbog koga je račun blokiran, poreske obaveze i neplaćene fakture dobavljača ostaju obaveze firme, a blokada traje dok se dug ne izmiri ili dok poverilac ne obustavi naplatu. Saglasnost poverilaca za prenos udela nije potrebna, ali ugovori o kreditu često sadrže klauzulu o promeni kontrole koja banci daje pravo da kredit proglasi dospelim.' },
      { kind: 'p', text: 'Postupak je isti kao kod svakog prenosa udela: ugovor u pisanoj formi sa overenim potpisima (član 175 Zakona o privrednim društvima), ponuda ostalim članovima, koji pravo preče kupovine koriste u roku od 30 dana, osim ako osnivački akt dozvoli do 90 (članovi 161 i 162), i registracija u Agenciji za privredne registre. Prodavac ostaje solidarno odgovoran sa kupcem za neuplaćeni ulog (član 175). Videti [prodaja doo firme](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'p', text: 'Koliko smo mogli da utvrdimo, ni blokada ni poreski dug sami po sebi ne sprečavaju APR da upiše novog vlasnika. Po članu 29 Zakona o poreskom postupku i poreskoj administraciji, APR ne može da registruje promene podataka o članu od obaveštenja Poreske uprave da će vršiti poresku kontrolu do njenog završetka, kao ni dok traje privremeno oduzimanje PIB-a. Kupac zato pre potpisivanja pita da li je kontrola najavljena.' },
      { kind: 'h2', text: 'Prodaja imovine iz firme u blokadi' },
      { kind: 'p', text: 'Druga mogućnost je da firma proda posao ili pojedinu imovinu, a da dugovi ostanu u pravnom licu koje prodavac zadržava. Novac kupca stiže na blokiran račun i odlazi poveriocima po propisanom redosledu.' },
      { kind: 'p', text: 'Za kupca tu postoje dva rizika. Kupac posla u celini odgovara za njegove dugove do vrednosti preuzete aktive (član 452 Zakona o obligacionim odnosima, videti [prodaja udela ili prodaja imovine](insights/share-deal-or-asset-deal-in-serbia)). Pored toga, prodaja je pravni posao same firme i može se pobijati ako usledi stečaj. Prodaja ispod vrednosti zaključena u poslednjih šest meseci pre predloga za stečaj, dok firma nije mogla da plaća a kupac je to znao, može se oboriti; znanje se pretpostavlja kada je račun bio u neprekidnoj blokadi najmanje 30 dana (član 122 Zakona o stečaju). Posao zaključen sa namerom oštećenja poverilaca pobija se do pet godina unazad, a namera se pretpostavlja kada firma nije dobila naknadu ili je dobila neznatnu (član 123). Kupac imovine od firme u blokadi zato plaća tržišnu cenu i čuva procenu kojom to može da pokaže.' },
      { kind: 'h2', text: 'Pobijanje i prodaja udela' },
      { kind: 'p', text: 'Pobijanje iz Zakona o stečaju odnosi se na radnje stečajnog dužnika (član 128). Firma nije strana u ugovoru o prenosu udela, pa se sam prenos tim putem ne pobija. Stečajni upravnik preispituje radnje firme oko prodaje: vraćanje pozajmice prodavcu pre zatvaranja, obezbeđenje za kredit kojim kupac plaća udeo, vozilo ili nepokretnost prenetu na prodavca kao deo dogovora. Vlasnik je povezano lice (član 125), smatra se da je znao za nesposobnost plaćanja (član 120), a vraćanje zajma povezanom licu u poslednjoj godini pre otvaranja stečaja smatra se namernim oštećenjem poverilaca (član 123). Rokovi i uslovi su u tekstu o [odgovornosti direktora i vlasnika](insights/director-and-owner-liability-near-insolvency).' },
      { kind: 'p', text: 'Isto pravilo pogađa kupca, koji kao imalac značajnog učešća postaje povezano lice. Ako firmi pozajmi novac da izađe iz blokade, a stečaj se otvori u narednih godinu dana, vraćanje pozajmice može se pobijati, a obezbeđenje koje mu je firma za nju dala u tom periodu u stečaju nema pravno dejstvo (član 123). Dokapitalizacija to izbegava, ali se kapital u stečaju namiruje poslednji.' },
      { kind: 'h2', text: 'Prodavac i direktor posle prodaje' },
      { kind: 'p', text: 'Prodaja udela ne briše ono što se desilo pre nje. Član koji je umanjio imovinu firme u svoju korist iako je znao ili morao znati da ona neće moći da plaća odgovara za obaveze društva, a poverilac ga može tužiti do pet godina od zloupotrebe (član 18 Zakona o privrednim društvima). Direktor društvu odgovara za povredu dužnosti pažnje, takođe do pet godina (članovi 63, 64 i 77). Predaja firme u blokadi licu koje nema ni nameru ni novac da je vodi nijedan od tih rokova ne menja.' },
      { kind: 'h2', text: 'Kako se određuje cena' },
      { kind: 'p', text: 'Polazi se od vrednosti poslovanja (enterprise value), od koje se oduzima neto dug. Kod firme u blokadi neto dug je širi nego obično: iznos blokade, poreski dug koji još nije u prinudnoj naplati, dospele obaveze prema dobavljačima, zatezna kamata i rezerva za nalaze dubinske analize, kao što je otvorena poreska kontrola. Kada je dug veći od vrednosti poslovanja, cena udela je simbolična, a posao ima smisla samo ako kupac može dug da otplati iz poslovanja ili da ga reprogramira.' },
      {
        kind: 'table',
        caption: 'Primer: od vrednosti poslovanja do cene udela',
        head: ['Stavka', 'Iznos'],
        rows: [
          ['Vrednost poslovanja (EBITDA 400.000 evra × 5)', '2.000.000 evra'],
          ['Kredit banke', '−800.000 evra'],
          ['Iznos blokade (od toga porez 150.000 evra)', '−250.000 evra'],
          ['Dospele obaveze prema dobavljačima', '−300.000 evra'],
          ['Rezerva za nalaze dubinske analize', '−150.000 evra'],
          ['Cena za 100% udela', '500.000 evra'],
        ],
        note: 'Izmišljeni brojevi. Deo cene se obično drži na eskrou računu za rizike za koje je napravljena rezerva, a novac za skidanje blokade ulazi u firmu na dan zatvaranja.',
      },
      { kind: 'h2', text: 'Zašto se kupuju firme u blokadi' },
      { kind: 'p', text: 'Kupac plaća ono što je vezano za pravno lice i što se prodajom imovine teško prenosi: licence izdate firmi, ugovore sa kupcima i dobavljačima, reference za javne nabavke, nepokretnosti u vlasništvu firme, čiji prenos kroz udeo ne nosi porez na prenos apsolutnih prava od 2,5%. Neki kupci računaju i na poreski gubitak, koji se prenosi na buduću dobit najduže pet godina (član 32 Zakona o porezu na dobit pravnih lica); da li novi vlasnik može da ga iskoristi pitanje je za poreskog savetnika. Firma u blokadi je i jeftinija, jer vlasnik pod pritiskom ima malo vremena i malo kupaca.' },
      { kind: 'p', text: 'Rizici su tome srazmerni. Kupac preuzima sve dugove, i one koje ne vidi: poreske obaveze za godine koje nisu zastarele, sporove, jemstva data za tuđe kredite. Licenca ili ključni ugovor mogu da prestanu pri promeni vlasnika ili zbog blokade, a sa njima i vrednost zbog koje je firma kupljena. Firma pritom ostaje u blokadi dok se dug ne plati.' },
      { kind: 'h2', text: 'Kupovina firme u blokadi: provere pre potpisa' },
      { kind: 'ul', items: [
        'Registar dužnika u prinudnoj naplati Narodne banke Srbije: iznos blokade i broj dana, sa podacima od prethodnog radnog dana. Osnov i poverioce kupac traži od prodavca, zajedno sa rešenjima o izvršenju.',
        'Poreska uprava: sveže uverenje o izmirenim poreskim obavezama, poreske kontrole za godine koje nisu zastarele i podatak da li je kontrola najavljena, jer najavljena kontrola zaustavlja upis novog vlasnika.',
        'APR: registar založnog prava, zbog zaloge na udelu ili na pokretnoj imovini firme, registar sudskih zabrana, i podatak da li je otvoren stečaj ili likvidacija.',
        'Ugovori o kreditu, licence i ključni ugovori: odredbe o promeni kontrole i pravo na raskid zbog blokade.',
      ] },
      { kind: 'p', text: 'Opšta provera firme u javnim registrima opisana je u tekstu [firme na prodaju u Srbiji](insights/companies-for-sale-in-serbia).' },
      { kind: 'h2', text: 'Kada je bolji drugi put' },
      { kind: 'p', text: 'Kada je dug toliko veći od vrednosti da nijedna cena ne zatvara računicu, prodaja udela retko išta rešava. Unapred pripremljen plan reorganizacije omogućava firmi da dug reprogramira ili delom otpiše uz većinu u svakoj klasi poverilaca, a plan može da predvidi i pretvaranje potraživanja u kapital ili ulazak novog investitora ([UPPR korak po korak](insights/pre-packaged-reorganisation-plan-uppr-serbia)). Rešenja van suda upoređena su u tekstu [restrukturiranje ili prodaja pod pritiskom](insights/restructuring-or-selling-a-company-under-pressure).' },
      { kind: 'p', text: 'Kupac može i da sačeka stečaj. Uz saglasnost odbora poverilaca stečajni upravnik može da proda stečajnog dužnika kao pravno lice (član 135); stečaj se tada prema firmi obustavlja, a za potraživanja nastala do obustave ne odgovaraju ni firma ni njen kupac (član 136). Kupac dobija pravno lice bez starih dugova, ali kroz javno nadmetanje, prikupljanje ponuda ili neposrednu pogodbu (član 132), u rokovima stečaja. Više u tekstu [kupovina iz stečaja](insights/buying-out-of-bankruptcy-what-you-get), a o prvim nedeljama blokade u tekstu [firma u blokadi: šta se dešava](insights/company-account-frozen-what-happens-next).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Prodaja firme u Srbiji', to: 'prodaja-firme' },
        { label: 'Kupovina firme u Srbiji', to: 'kupovina-firme' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
      ] },
      { kind: 'p', text: 'Tekst opisuje zakonska pravila i nije pravni savet za konkretnu transakciju.' },
    ],
    faq: [
      { question: 'Da li se može prodati firma u blokadi?', answer: 'Može. Vlasnik udeo prenosi i dok je račun blokiran. APR ne može da upiše promenu člana dok traje najavljena poreska kontrola ili privremeno oduzimanje PIB-a (član 29 Zakona o poreskom postupku i poreskoj administraciji).' },
      { question: 'Šta kupac preuzima kada kupi firmu u blokadi?', answer: 'Kod kupovine udela sve obaveze firme: dug zbog koga je račun blokiran, poreski dug, obaveze prema dobavljačima i sporove. Blokada traje dok se dug ne izmiri ili dok se naplata ne obustavi.' },
      { question: 'Zašto se kupuju firme u blokadi?', answer: 'Zbog onoga što ostaje uz pravno lice, kao što su licence, ugovori, reference za javne nabavke i nepokretnosti, i zbog niže cene. Kupac pritom preuzima sve dugove, i one koji nisu prikazani.' },
      { question: 'Može li se prodaja firme u blokadi oboriti u stečaju?', answer: 'Pobijanje iz Zakona o stečaju odnosi se na radnje same firme, na primer prodaju imovine ispod vrednosti ili vraćanje zajma vlasniku. Prenos udela je ugovor prodavca i kupca, ali plaćanja koja firma izvrši oko prodaje mogu se pobijati.' },
    ],
  },
];
