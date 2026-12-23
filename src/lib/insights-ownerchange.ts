import type { Article } from './insights';

/**
 * Stefan Petrović on registering a change of ownership of a d.o.o. with the
 * Business Registers Agency (APR) after a share sale: the filings, the
 * documents, fees, timing, foreign buyers, rejections and the beneficial
 * ownership register. The share transfer agreement itself is covered in
 * selling-a-doo-share-transfer-procedure and is not repeated here.
 *
 * ACCURACY: sources opened and read on 23.12.2026 unless stated otherwise.
 * - Zakon o privrednim društvima (ZPD), text from paragraf.rs saved
 *   21.12.2026: čl. 12, 141, 142, 143, 167, 175, 179.
 * - Zakon o postupku registracije u Agenciji za privredne registre (ZPR),
 *   "Sl. glasnik RS" 99/2011, 83/2014, 31/2019 i 105/2021, paragraf.rs:
 *   čl. 3, 5a, 6, 9, 10, 11a, 14, 15, 17, 19, 22, 25.
 * - Zakon o centralnoj evidenciji stvarnih vlasnika, "Sl. glasnik RS"
 *   19/2025, 51/2025 i 60/2025 - ispr., paragraf.rs: čl. 3, 6, 7, 8, 9, 19,
 *   27 (applies from 1.10.2025).
 * - APR, uputstvo za promene privrednih društava,
 *   apr.gov.rs/registri/privredna-drustva/uputstva/promene-.2031.html:
 *   forms (Obavezni podaci + Dodatak 12, 14/15; Dodatak 28; Dodatak 06),
 *   documents, constitutive effect, founding act amendment not registrable
 *   together with a member change, acquirer signs amendments only after
 *   registration, apostille rule, tax-audit block on member changes.
 * - APR, naknade za privredna društva,
 *   apr.gov.rs/registri/privredna-drustva/naknade.2044.html: change
 *   application 4.000 dinara; +3.000 per further item in one application;
 *   +500 per member or co-owner registered; late-filing surcharge 6.260
 *   dinara, not charged for member changes. The page names no legal act
 *   number and no effective date. Re-check before each update.
 * Notary and translation fees were not verified and are given without
 * numbers.
 *
 * Inference flagged to counsel:
 * - "From 4,500 dinara" for a sale to one buyer assumes deleting the seller
 *   is not charged as a separate item; the fee page does not say.
 * - Attaching the company's consent (ZPD čl. 167) where the founding act
 *   requires it: APR's document list does not name it; the recommendation
 *   rests on ZPR čl. 14 item 7.
 * - The seller, while still the member, appointing the buyer's director
 *   before closing follows from APR's statement that new members cannot
 *   decide before registration; it is practice, not a stated APR rule.
 * - The timeline converts working days to calendar days with no holidays.
 * - That the APR filing waits for merger clearance where a filing is
 *   required rests on the existing merger-control article.
 */

const COVER = '/images/team/stefan-petrovic-advokat-pgp-legal.jpg';

export const ownerChangeEn: Article[] = [
  {
    slug: 'change-of-ownership-doo-apr',
    date: '2026-04-01',
    author: 'stefan-petrovic',
    title: 'Registering a Share Transfer in Serbia: Change of Ownership',
    description:
      'Registering a change of ownership of a Serbian d.o.o. with the APR: documents, the 4,000 dinar fee, five working days, foreign buyers, beneficial owners.',
    keywords: [
      'change of ownership of a Serbian company',
      'registering a share transfer Serbia',
      'APR share transfer registration',
      'change of members d.o.o. Serbia',
      'beneficial ownership register Serbia',
      'Serbian Business Registers Agency',
    ],
    cover: {
      src: COVER,
      alt: 'Stefan Petrović, lawyer and partner at Hefestos Capital',
      caption: 'Stefan Petrović, lawyer and partner at Hefestos Capital.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'A share in a Serbian d.o.o. is sold at a notary’s office, but the buyer becomes its owner only when the Business Registers Agency (APR) records the change. Under Article 143 of the Companies Act membership is acquired on the day ownership of the share is registered, and the APR’s own guidance states that registering a change of member has constitutive effect. Until that day the buyer cannot take decisions in the company, appoint a director or sign amendments to the founding act. How the agreement is reached, with the pre-emption right and the company’s consent, is set out in [selling a d.o.o.: the share transfer procedure](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'What is registered, and in what order' },
      { kind: 'p', text: 'After a sale the register must show the new member and its share. The founding act almost always changes as well, because under Article 141 it lists every member and its share in percent. Often the director changes too, when the buyer brings in its own manager. These are separate registrations, and the APR does not take them together.' },
      { kind: 'p', text: 'The change of member goes first. The APR states that a founding act amendment cannot be registered at the same time as a change of members, and that the acquirer may be named in and sign the amendments only after it has been registered as a member. The amendments therefore follow in a second application, once the buyer is on the register. After every amendment the legal representative must prepare and sign a consolidated text of the founding act (Art. 12), and that text is registered too.' },
      { kind: 'p', text: 'For the director there are two routes. The seller, while still the member, can adopt a decision before closing appointing the director the buyer has nominated, filed with or right after the change of member. Or the buyer appoints its director itself once registered. The resignation of the outgoing director may be filed by that director personally (Art. 5a of the Law on the Registration Procedure with the APR).' },
      { kind: 'p', text: 'Registration also starts a clock for the seller: a member that transferred its share before meeting an obligation to make additional payments remains jointly liable with the buyer for it for three years from the day the transfer is registered (Art. 179 of the Companies Act).' },
      { kind: 'h2', text: 'Documents for the change of member' },
      { kind: 'p', text: 'The application is made on the APR’s Obavezni podaci form with Annex 12 (members and shares), plus Annex 14 or 15 if the share capital changes as well.' },
      {
        kind: 'table',
        caption: 'Document checklist for registering a change of owner',
        head: ['Document', 'Note', 'Basis'],
        rows: [
          ['Registration application (Obavezni podaci + Annex 12)', 'Signed by the company’s representative, the transferor or the acquirer, or an attorney-in-fact', 'ZPR Arts. 5a, 6'],
          ['Share transfer agreement with certified signatures', 'Or another act that is the basis for the transfer, such as a final probate decision', 'ZPD Art. 175; APR guidance'],
          ['Proof of the new member’s identity', 'Copy of ID card for a Serbian individual; passport or foreigner’s ID card for a foreign individual; register extract for a foreign company', 'APR guidance'],
          ['Proof of fee payment', '4,000 dinars plus 500 dinars per member registered', 'APR fee schedule'],
          ['Translation by a sworn court interpreter', 'For every document in a foreign language', 'ZPR Art. 6'],
          ['Apostille', 'On a document certified abroad, unless a treaty with that country provides otherwise', 'APR guidance'],
        ],
        note: 'ZPD: Companies Act. ZPR: Law on the Registration Procedure with the APR. The founding act amendment (Annex 28) and the change of director (Annex 06) are filed separately.',
      },
      { kind: 'p', text: 'Where the founding act requires the company’s prior consent to a transfer (Art. 167 of the Companies Act), the APR’s list does not name that decision. We attach it anyway, or proof that 30 days passed without a refusal, because the registrar compares the application with the registered founding act (Art. 14 ZPR).' },
      { kind: 'p', text: 'A change may be filed on paper or electronically (Art. 9 ZPR); only the incorporation of a company must be filed electronically. For an electronic filing, a lawyer can digitise and certify the notarised paper agreement, provided the same lawyer signs the application with an electronic signature (Art. 11a).' },
      { kind: 'h2', text: 'Fees' },
      { kind: 'p', text: 'According to the fee schedule on the APR website, a timely application to change registered data costs 4,000 dinars. Where the application registers a change of members, 500 dinars is added per member or co-owner registered, and each further change requested in the same application adds 3,000 dinars. A sale of the whole share to one buyer therefore starts at 4,500 dinars. The 6,260 dinar surcharge for late filing does not apply to a change of member, because that change takes effect only on registration. The founding act amendment is different: it must be filed within 15 days of the decision (Art. 10 ZPR), after which the surcharge is due.' },
      { kind: 'h2', text: 'How long it takes' },
      { kind: 'p', text: 'The registrar decides within five working days of receiving the application (Art. 15 ZPR). If the registrar does not decide in time, the application is deemed approved, except in cases the law excludes (Art. 19). The decision is published together with the registration and has effect towards third parties from the following day (Art. 22).' },
      {
        kind: 'timeline',
        title: 'Registration after signing, statutory outer limits',
        unit: 'days',
        items: [
          { label: 'Agreement signed and certified, application filed', start: 0, end: 1 },
          { label: 'APR decides on the change of member, five working days', start: 1, end: 8 },
          { label: 'Founding act amendment adopted and filed, within 15 days', start: 8, end: 23 },
          { label: 'APR decides on the amendment', start: 23, end: 30 },
          { label: 'Beneficial owner recorded, within 30 days of registration', start: 8, end: 38 },
        ],
        note: 'Calendar days, assuming no public holidays and complete documents. A rejected application adds up to 30 days for refiling.',
      },
      { kind: 'h2', text: 'When the buyer is a foreign person' },
      { kind: 'p', text: 'A foreign individual provides a copy of a passport or foreigner’s ID card, a foreign company an extract from its home register. Every document in a foreign language must come with a translation by a sworn court interpreter. A document certified abroad, including an agreement the buyer signed before its own notary, becomes a foreign public document and must carry an apostille where the country is party to the Hague Convention; otherwise full legalisation is required, unless a bilateral treaty provides otherwise. The apostille on the foreign register extract should be obtained before signing, since the application cannot pass without it.' },
      { kind: 'p', text: 'Where the buyer is a foreign company, the beneficial ownership register records the individuals behind it, with a copy of their passport or foreign ID card (Art. 6 of the Law on the Central Register of Beneficial Owners). If the seller is a Russian-owned company, screening and payment are settled before the APR stage, as explained in [buying from a Russian-owned seller](insights/buying-from-a-russian-owned-seller-serbia). Where the acquisition of control must be notified to the Commission for Protection of Competition, closing and the APR filing wait for clearance; see [merger control in Serbia](insights/merger-control-filing-in-serbia).' },
      { kind: 'h2', text: 'Why the APR rejects an application' },
      { kind: 'p', text: 'The registrar checks form and whether the data match, without examining whether the agreement is valid (Arts. 3 and 14 ZPR). In a change of owner that looks like this:' },
      { kind: 'ul', items: [
        'An agreement without certified signatures, or certified abroad without an apostille.',
        'A foreign-language document without a sworn translation.',
        'Data in the application that do not match the register: a different name or ID number for the seller, a share larger than the one registered, percentages that do not add up to 100% after the transfer.',
        'A founding act amendment signed by the buyer before it is registered as a member, or filed in the same application as the change of member.',
        'No proof of fee payment, or the wrong amount paid.',
        'An application filed by someone not authorised to file it, such as a former director or an attorney-in-fact without a power of attorney.',
      ] },
      { kind: 'p', text: 'One obstacle lies outside the parties’ control. From the moment the APR receives notice from the Tax Administration that a tax audit will be carried out in the company, it cannot register changes to the data on its members. A buyer checks this before signing.' },
      { kind: 'p', text: 'Where a defect can be cured, the registrar rejects the application and states what is missing (Art. 17 ZPR). A new application filed within 30 days of publication of that decision, quoting its number, pays half the fee and carries only the missing documents; this right can be used once. The decision can be appealed to the minister, through the APR, within 30 days of publication (Art. 25).' },
      { kind: 'h2', text: 'The beneficial ownership register' },
      { kind: 'p', text: 'A new Law on the Central Register of Beneficial Owners has applied since 1 October 2025. A beneficial owner is an individual who directly or indirectly holds 25% or more of the shares or voting rights, or has a dominant influence over the company’s business (Art. 3). A change in the ownership structure is a ground for a new entry (Art. 7), which the company’s representative must make within 30 days, uploading at the same time the documents on which the beneficial owner was identified (Art. 8). The entry is made through the APR portal with a qualified electronic signature. The APR takes over data on members itself, but beneficial owner data are entered by the company.' },
      { kind: 'p', text: 'A company that misses the deadline faces a fine of 500,000 to 2,000,000 dinars, and the responsible person 50,000 to 150,000 dinars (Art. 19). A year after the entry the company must also check and confirm that the data are accurate (Art. 9).' },
      { kind: 'p', text: 'None of this applies when the buyer takes over assets and the company keeps its owner; the difference is explained in [share deal or asset deal](insights/share-deal-or-asset-deal-in-serbia). The seller’s capital gains tax return runs from receipt of the price, independently of registration, as described in [tax on selling a company](insights/tax-on-selling-a-company).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
        { label: 'Buying a company in Serbia', to: 'kupovina-firme' },
        { label: 'Selling a d.o.o.: the share transfer procedure', to: 'insights/selling-a-doo-share-transfer-procedure' },
        { label: 'Merger control in Serbia', to: 'insights/merger-control-filing-in-serbia' },
      ] },
      { kind: 'p', text: 'This article describes the rules and the APR’s published practice and is not legal advice on a particular transaction.' },
    ],
    faq: [
      { question: 'How much does it cost to register a change of ownership of a d.o.o.?', answer: 'The APR fee is 4,000 dinars plus 500 dinars per member registered, and 3,000 dinars for each further change in the same application, according to the fee schedule on the APR website. Notary certification and translations are paid separately.' },
      { question: 'How long does the APR take to register a share transfer?', answer: 'The registrar decides within five working days of receiving the application (Art. 15 of the Law on the Registration Procedure with the APR). If it does not decide in time, the application is deemed approved, with exceptions set by law.' },
      { question: 'Who files the application for a change of owner?', answer: 'The company’s legal representative, an attorney-in-fact, or, for a share transfer, the transferor or the acquirer of the share (Art. 5a).' },
      { question: 'Does the founding act change after a sale of shares?', answer: 'Yes, because it lists the members and their shares. The amendment is filed in a separate application after the change of member is registered, with a consolidated text signed by the legal representative.' },
    ],
  },
];

export const ownerChangeSr: Article[] = [
  {
    slug: 'change-of-ownership-doo-apr',
    date: '2026-04-01',
    author: 'stefan-petrovic',
    title: 'Promena vlasnika firme u APR-u: registracija prenosa udela',
    description:
      'Promena vlasnika doo u APR-u posle prenosa udela: dokumenta, naknada od 4.000 dinara, rok od pet radnih dana, strani kupac i evidencija stvarnih vlasnika.',
    keywords: [
      'promena vlasnika firme',
      'promena vlasnika doo',
      'promena osnivača doo APR',
      'prenos udela APR',
      'registracija promene vlasnika',
      'promena člana društva',
      'evidencija stvarnih vlasnika',
    ],
    cover: {
      src: COVER,
      alt: 'Stefan Petrović, advokat i partner u Hefestos Capital-u',
      caption: 'Stefan Petrović, advokat i partner u Hefestos Capital-u.',
      person: 'stefan-petrovic',
    },
    body: [
      { kind: 'p', text: 'Udeo u doo se prodaje kod javnog beležnika, ali kupac postaje vlasnik tek kada promenu upiše Agencija za privredne registre. Po članu 143 Zakona o privrednim društvima svojstvo člana se stiče danom registracije vlasništva nad udelom, a APR u svom uputstvu navodi da registracija promene člana ima konstitutivno dejstvo. Do tog dana kupac ne može da donosi odluke u firmi, da imenuje direktora niti da potpiše izmene osnivačkog akta. Kako se dolazi do ugovora, sa pravom preče kupovine i saglasnošću društva, opisano je u tekstu [prodaja doo firme: procedura prenosa udela](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Šta se registruje i kojim redom' },
      { kind: 'p', text: 'Posle prodaje se u registru menja podatak o članu i njegovom udelu. Gotovo uvek se menja i osnivački akt, jer po članu 141 sadrži podatke o svakom članu i njegov udeo u procentima. Često se menja i direktor, kada kupac dovodi svog čoveka. To su odvojene registracije i APR ih ne prima zajedno.' },
      { kind: 'p', text: 'Prvo ide promena člana. APR izričito navodi da se izmena osnivačkog akta ne može sprovesti istovremeno sa registracijom promene članova, i da sticalac udela može biti naveden u izmenama osnivačkog akta i potpisati ih tek kada je registrovan kao član. Izmene zato dolaze drugom prijavom, kada kupac već stoji u registru. Posle svake izmene zakonski zastupnik je dužan da sačini i potpiše prečišćen tekst osnivačkog akta (član 12), koji se takođe registruje.' },
      { kind: 'p', text: 'Za direktora postoje dva puta. Prodavac, dok je još član, može pre zatvaranja da donese odluku o imenovanju direktora koga je kupac predložio, pa se ta promena prijavljuje uz promenu člana ili odmah posle nje. Drugi put je da kupac imenuje direktora sam, posle registracije. Ostavku direktora koji odlazi može da prijavi i sam taj direktor (član 5a Zakona o postupku registracije u Agenciji za privredne registre).' },
      { kind: 'p', text: 'Registracija pokreće i jedan rok za prodavca: član koji je preneo udeo pre nego što je izvršio obavezu dodatne uplate odgovara za nju solidarno sa kupcem tri godine od dana registracije prenosa (član 179 Zakona o privrednim društvima).' },
      { kind: 'h2', text: 'Dokumentacija za promenu člana' },
      { kind: 'p', text: 'Prijava se podnosi na APR-ovom obrascu Obavezni podaci, uz Dodatak 12 (članovi i udeli), a ako se menja i osnovni kapital, uz Dodatak 14 ili 15.' },
      {
        kind: 'table',
        caption: 'Spisak dokumenata za registraciju promene vlasnika doo',
        head: ['Dokument', 'Napomena', 'Osnov'],
        rows: [
          ['Registraciona prijava (Obavezni podaci + Dodatak 12)', 'Potpisuje zastupnik društva, prenosilac ili sticalac udela, ili punomoćnik', 'ZPR čl. 5a i 6'],
          ['Ugovor o prenosu udela sa overenim potpisima', 'Ili drugi akt koji je osnov prenosa, na primer pravnosnažno rešenje o nasleđivanju', 'ZPD čl. 175; uputstvo APR'],
          ['Dokaz o identitetu novog člana', 'Fotokopija lične karte za domaće lice; pasoša ili lične karte stranca za strano fizičko lice; izvod iz registra za strano pravno lice', 'Uputstvo APR'],
          ['Dokaz o uplati naknade', '4.000 dinara i 500 dinara po članu koji se registruje', 'Naknade APR'],
          ['Prevod ovlašćenog sudskog tumača', 'Za svaki dokument na stranom jeziku', 'ZPR čl. 6'],
          ['Apostil', 'Na ispravi overenoj u inostranstvu, osim ako ugovor sa tom državom određuje drugačije', 'Uputstvo APR'],
        ],
        note: 'ZPD: Zakon o privrednim društvima. ZPR: Zakon o postupku registracije u Agenciji za privredne registre. Izmena osnivačkog akta (Dodatak 28) i promena direktora (Dodatak 06) prijavljuju se posebno.',
      },
      { kind: 'p', text: 'Kada osnivački akt traži prethodnu saglasnost društva za prenos (član 167 Zakona o privrednim društvima), APR tu odluku ne navodi među prilozima. Mi je ipak prilažemo, ili dokaz da je prošlo 30 dana bez uskraćivanja, jer registrator upoređuje prijavu sa registrovanim osnivačkim aktom (član 14 ZPR).' },
      { kind: 'p', text: 'Promena se prijavljuje u papirnoj ili elektronskoj formi (član 9 ZPR); samo osnivanje društva ide isključivo elektronski. Za elektronsku prijavu advokat može da digitalizuje i overi ugovor koji je potpisan na papiru kod beležnika, pod uslovom da isti advokat svojim elektronskim potpisom potpiše i prijavu (član 11a).' },
      { kind: 'h2', text: 'Naknade' },
      { kind: 'p', text: 'Po cenovniku na sajtu APR-a, naknada za blagovremeno podnetu prijavu promene podataka iznosi 4.000 dinara. Kada se traži registracija promene članova, plaća se još 500 dinara po članu ili suvlasniku koji se registruje, a svaka dodatna promena u istoj prijavi podiže naknadu za 3.000 dinara. Kod prodaje celog udela jednom kupcu račun zato počinje od 4.500 dinara. Dodatna naknada od 6.260 dinara za neblagovremenu prijavu se za promenu člana ne plaća, jer ta promena nastaje tek danom registracije. Kod izmene osnivačkog akta je drugačije: prijava se podnosi u roku od 15 dana od donošenja odluke (član 10 ZPR), a posle toga se plaća i dodatna naknada.' },
      { kind: 'h2', text: 'Koliko traje' },
      { kind: 'p', text: 'Registrator odlučuje u roku od pet radnih dana od prijema prijave (član 15 ZPR). Ako registrator ne odluči u roku, smatra se da je prijava usvojena, osim u slučajevima koje zakon izuzima (član 19). Rešenje se objavljuje istovremeno sa registracijom, a prema trećim licima deluje od narednog dana (član 22).' },
      {
        kind: 'timeline',
        title: 'Registracija posle potpisa, najduži zakonski rokovi',
        unit: 'dana',
        items: [
          { label: 'Potpis i overa ugovora, podnošenje prijave', start: 0, end: 1 },
          { label: 'APR odlučuje o promeni člana, pet radnih dana', start: 1, end: 8 },
          { label: 'Odluka o izmeni osnivačkog akta i prijava, u roku od 15 dana', start: 8, end: 23 },
          { label: 'APR odlučuje o izmeni osnivačkog akta', start: 23, end: 30 },
          { label: 'Upis stvarnog vlasnika, u roku od 30 dana od registracije', start: 8, end: 38 },
        ],
        note: 'Kalendarski dani, bez praznika i uz urednu dokumentaciju. Odbačena prijava dodaje do 30 dana za ponovno podnošenje.',
      },
      { kind: 'h2', text: 'Kada je kupac stranac' },
      { kind: 'p', text: 'Strano fizičko lice prilaže kopiju pasoša ili lične karte stranca, a strano pravno lice izvod iz matičnog registra. Svaki dokument na stranom jeziku ide uz prevod ovlašćenog sudskog tumača. Isprava overena u inostranstvu, uključujući i ugovor koji je kupac potpisao kod svog beležnika, postaje strana javna isprava i mora imati apostil kada je država potpisnica Haške konvencije; za ostale države traži se puna legalizacija, osim ako bilateralni ugovor određuje drugačije. Apostil na izvodu iz stranog registra treba pribaviti pre potpisa, jer bez njega prijava ne može da prođe.' },
      { kind: 'p', text: 'Kada je kupac strano pravno lice, u evidenciju stvarnih vlasnika se upisuju fizička lica iza njega, uz kopiju pasoša ili strane lične karte (član 6 Zakona o centralnoj evidenciji stvarnih vlasnika). Ako je prodavac firma u ruskom vlasništvu, provere i način plaćanja rešavaju se pre APR-a, o čemu je tekst [kupovina firme od prodavca u ruskom vlasništvu](insights/buying-from-a-russian-owned-seller-serbia). Kada sticanje kontrole mora da se prijavi Komisiji za zaštitu konkurencije, zatvaranje pa i prijava APR-u čekaju odobrenje, što objašnjava tekst o [prijavi koncentracije](insights/merger-control-filing-in-serbia).' },
      { kind: 'h2', text: 'Zašto APR odbacuje prijavu' },
      { kind: 'p', text: 'Registrator proverava formu i da li se podaci slažu, bez ispitivanja punovažnosti ugovora (članovi 3 i 14 ZPR). Kod promene vlasnika to izgleda ovako:' },
      { kind: 'ul', items: [
        'Ugovor bez overenih potpisa, ili overen u inostranstvu bez apostila.',
        'Dokument na stranom jeziku bez prevoda sudskog tumača.',
        'Podaci u prijavi se ne slažu sa registrom: drugačije ime ili matični broj prodavca, udeo veći od upisanog, procenti koji posle prenosa ne daju 100%.',
        'Izmena osnivačkog akta koju kupac potpisuje pre nego što je registrovan kao član, ili koja je podneta u istoj prijavi sa promenom člana.',
        'Nema dokaza o uplati naknade ili je uplaćen pogrešan iznos.',
        'Prijavu je podnelo lice koje za to nije ovlašćeno, na primer bivši direktor ili punomoćnik bez punomoćja.',
      ] },
      { kind: 'p', text: 'Jedna prepreka je van kontrole stranaka. Od trenutka kada APR dobije obaveštenje Poreske uprave da će se u firmi vršiti poreska kontrola, ne može da registruje promenu podataka o članu. Kupac to proverava pre potpisa.' },
      { kind: 'p', text: 'Kada nedostatak može da se otkloni, registrator rešenjem odbacuje prijavu i navodi šta nedostaje (član 17 ZPR). Nova prijava podneta u roku od 30 dana od objavljivanja tog rešenja, uz poziv na njegov broj, plaća polovinu naknade i nosi samo dokumente koji su nedostajali; to pravo se koristi jednom. Na rešenje se može izjaviti žalba ministru, preko APR-a, u roku od 30 dana od objavljivanja (član 25).' },
      { kind: 'h2', text: 'Evidencija stvarnih vlasnika' },
      { kind: 'p', text: 'Od 1. oktobra 2025. primenjuje se novi Zakon o centralnoj evidenciji stvarnih vlasnika. Stvarni vlasnik je fizičko lice koje posredno ili neposredno ima 25% ili više udela ili prava glasa, ili preovlađujući uticaj na vođenje poslova (član 3). Promena vlasničke strukture je osnov za novi upis (član 7), koji zastupnik firme mora da izvrši u roku od 30 dana i da istovremeno učita dokumente na osnovu kojih je stvarni vlasnik određen (član 8). Upis se radi preko portala APR-a, kvalifikovanim elektronskim potpisom. Podatke o članovima APR preuzima sam, ali podatke o stvarnom vlasniku upisuje firma.' },
      { kind: 'p', text: 'Firmi koja propusti rok preti kazna od 500.000 do 2.000.000 dinara, a odgovornom licu od 50.000 do 150.000 dinara (član 19). Godinu dana posle upisa firma mora i da proveri i potvrdi tačnost podataka (član 9).' },
      { kind: 'p', text: 'Ništa od ovoga se ne radi kada kupac preuzima imovinu a firma zadržava vlasnika; razlika je objašnjena u tekstu [prodaja udela ili prodaja imovine firme](insights/share-deal-or-asset-deal-in-serbia). Rok za poresku prijavu prodavca teče od naplate cene, nezavisno od registracije, kako opisuje tekst [porez pri prodaji firme](insights/tax-on-selling-a-company).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Prodaja firme u Srbiji', to: 'prodaja-firme' },
        { label: 'Kupovina firme u Srbiji', to: 'kupovina-firme' },
        { label: 'Prodaja DOO firme: procedura prenosa udela', to: 'insights/selling-a-doo-share-transfer-procedure' },
        { label: 'Prijava koncentracije', to: 'insights/merger-control-filing-in-serbia' },
      ] },
      { kind: 'p', text: 'Tekst opisuje propise i objavljenu praksu APR-a i nije pravni savet za konkretnu transakciju.' },
    ],
    faq: [
      { question: 'Koliko košta promena vlasnika doo u APR-u?', answer: 'Naknada APR-a je 4.000 dinara i 500 dinara po članu koji se registruje, uz 3.000 dinara za svaku dodatnu promenu u istoj prijavi, prema cenovniku na sajtu APR-a. Overa kod beležnika i prevodi plaćaju se posebno.' },
      { question: 'Koliko traje promena vlasnika firme u APR-u?', answer: 'Registrator odlučuje u roku od pet radnih dana od prijema prijave (član 15 Zakona o postupku registracije u Agenciji za privredne registre). Ako ne odluči u roku, smatra se da je prijava usvojena, uz izuzetke koje propisuje zakon.' },
      { question: 'Ko podnosi prijavu za promenu vlasnika doo?', answer: 'Zakonski zastupnik društva, punomoćnik, ili kod prenosa udela sam prenosilac ili sticalac udela (član 5a).' },
      { question: 'Da li se posle prodaje udela menja osnivački akt?', answer: 'Da, jer sadrži podatke o članovima i njihovim udelima. Izmena se podnosi posebnom prijavom posle registracije promene člana, uz prečišćen tekst koji potpisuje zakonski zastupnik.' },
    ],
  },
];
