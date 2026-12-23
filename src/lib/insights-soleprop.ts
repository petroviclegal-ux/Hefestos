import type { Article } from './insights';

/**
 * Alexey Kichaykin on selling a sole proprietorship (preduzetnik, preduzetnička
 * radnja) in Serbia: what can and cannot be sold, debts, employees, and the
 * route through conversion into a d.o.o. followed by a share sale.
 *
 * ACCURACY: Zakon o privrednim društvima read on paragraf.rs (text saved
 * 21.12.2026): čl. 26, 30, 83, 85, 86, 89, 91, 92, 145. Relied on as verified
 * for insights-team.ts (paragraf.rs, 2.12.2026) and not re-read for this
 * article: ZOO čl. 452; Zakon o radu čl. 147 and 151; Zakon o PDV čl. 6;
 * Zakon o porezima na imovinu čl. 30 (2.5%). The 15% capital gains rate is
 * taken from tax-on-selling-a-company. No rate is given for the preduzetnik's
 * income tax on an asset sale; readers are sent to a tax adviser.
 *
 * Inference flagged to counsel:
 * 1. That čl. 26 (a naziv cannot be transferred except through a status
 *    change), applied to preduzetnici through čl. 86, prevents the seller from
 *    transferring the naziv of the radnja, and that a buyer can register the
 *    same naziv once the seller no longer uses it (čl. 86 st. 5).
 * 2. That the takeover of "sva prava i obaveze" under čl. 92 carries leases,
 *    customer contracts and employment contracts into the d.o.o. without
 *    counterparty consent, subject to change-of-control or change-of-form
 *    clauses in the contracts themselves.
 * 3. That čl. 30 st. 2 (consent to keep a member's personal name in the
 *    naziv after the member leaves) applies to a d.o.o. formed under čl. 92
 *    whose naziv carries the former preduzetnik's name.
 * 4. That the acquisition cost of a share obtained through čl. 92 and the
 *    start of the holding period for the capital gains exemption need a tax
 *    ruling or adviser's confirmation (stated in the text as an open point).
 * 5. That the tax result of an asset sale depends on whether the preduzetnik
 *    keeps books or is taxed at a flat rate (paušal), and on VAT status.
 * Worked example uses invented figures and says so.
 */

const COVER = '/images/team/alexey-kichaykin-hefestos-capital.jpg';

export const solePropEn: Article[] = [
  {
    slug: 'selling-a-sole-proprietorship-serbia',
    date: '2026-05-27',
    author: 'alexey-kichaykin',
    title: 'Selling a Sole Proprietorship in Serbia (Preduzetnik)',
    description:
      'How to sell a sole proprietorship (preduzetnik) in Serbia: what can be transferred, who keeps the debts, converting to a d.o.o. and selling the share.',
    keywords: [
      'selling a sole proprietorship in Serbia',
      'sell preduzetnik business Serbia',
      'preduzetnik to d.o.o. conversion',
      'transfer of sole proprietorship Serbia',
      'buying a small business in Serbia',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital',
      caption: 'Alexey Kichaykin, Chief Executive Officer of Hefestos Capital.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'A preduzetnik is a natural person registered to carry on a business for income (Art. 83 of the Companies Act). The business has no legal personality of its own, so there is no share to transfer. A sole proprietorship is therefore sold in one of two ways: the owner sells the assets the business runs on, or converts it into a d.o.o. and sells the share. The choice depends on what the buyer wants to take over and how closely the business is tied to the owner’s name and licences.' },
      { kind: 'h2', text: 'What cannot be sold' },
      { kind: 'p', text: 'The registration does not pass. A preduzetnik loses that status on deletion from the register (Art. 91), and a buyer registers a business of their own. The business name must contain the owner’s first name and surname, the designation “preduzetnik” or “pr” and the seat (Art. 86), and the rule that a naziv cannot be transferred except through a status change applies to sole proprietors as well (Art. 26 read with Art. 86). A buyer can register the recognisable part of the name, say “Golden Wheat Bakery”, in their own business name once the seller stops using it. A registered trademark is assigned by separate contract and recorded in the trademark register.' },
      { kind: 'h2', text: 'What an asset sale covers' },
      { kind: 'p', text: 'The contract covers a set of things and rights, each passing to the buyer on its own:' },
      { kind: 'ul', items: [
        'Equipment, vehicles and tools, listed with their condition.',
        'Stock, counted on the handover date.',
        'The lease, only with the landlord’s consent; a new lease is more common.',
        'Customer and supplier contracts, only with the other party’s consent.',
        'Trademark, domain, phone number and social media accounts.',
        'Goodwill, handed over through a transition period and the seller’s non-compete.',
      ] },
      { kind: 'p', text: 'Permits and licences issued to a preduzetnik are personal, and the buyer obtains new ones. Where the activity requires personal qualifications, the buyer or their manager must have them, the same condition the Act sets for a preduzetnik’s manager (Art. 89). In regulated activities this usually takes longest.' },
      { kind: 'p', text: 'An example with invented figures: a hair salon has equipment worth €12,000 and stock of €3,000, and the buyer pays €40,000. The other €25,000 buys the clientele and the location, and keeps its value only if clients do not follow the seller, which is why the seller usually works alongside the buyer for some months and agrees not to open the same business nearby. How the price is reached is covered in [how to value a business](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'The owner keeps the debts' },
      { kind: 'p', text: 'A preduzetnik is liable for all obligations of the business with all of their property, and that liability survives deletion from the register (Art. 85). Closing the business does not release the owner from tax debts, loans or supplier invoices. The buyer has an exposure of their own: whoever acquires a business or part of it under a contract is jointly liable with the seller for its debts up to the value of the assets acquired, and a clause excluding that has no effect against creditors (Art. 452 of the Law on Obligations). A buyer of the whole business asks for a list of liabilities, a tax clearance certificate and part of the price in escrow. More in [share deal or asset deal](insights/share-deal-or-asset-deal-in-serbia).' },
      { kind: 'h2', text: 'Employees' },
      { kind: 'p', text: 'In an asset sale the Labour Act applies: where the sale is a change of employer, the successor takes over the employment contracts in force on that date (Art. 147), and both employers inform the representative union at least 15 days in advance (Art. 151). Whether a given sale is a change of employer depends on the facts. Staff the buyer does not take must have their employment ended by the seller before deregistration, and obligations to them stay with the seller (Art. 85).' },
      { kind: 'h2', text: 'Converting into a d.o.o. and selling the share' },
      { kind: 'p', text: 'Article 92 lets a preduzetnik decide to continue the business as a company, applying the rules on forming it. The register then deletes the preduzetnik and registers the company at the same time, and the company takes over all rights and obligations arising from the business up to its formation. A d.o.o. needs share capital of at least 100 dinars (Art. 145) unless a special law requires more.' },
      { kind: 'p', text: 'The share is then sold by a transfer agreement and registration, as described in [selling a d.o.o.](insights/selling-a-doo-share-transfer-procedure). Contracts, staff and equipment stay in the same entity, so the buyer does not renegotiate with each landlord and supplier. Loans and leases sometimes contain change-of-owner or change-of-form clauses and should be read before converting.' },
      { kind: 'p', text: 'The old liabilities stay in two places. The natural person remains liable with all of their property for obligations arising before deletion (Art. 92(3)), and the company that took them over carries them into the buyer’s hands, so buyers ask for the usual due diligence, warranties and escrow. If the naziv contains the seller’s personal name, the company may keep it after the seller leaves only with the seller’s consent (Art. 30), best given in the sale agreement.' },
      { kind: 'h2', text: 'Transfer within the family' },
      { kind: 'p', text: 'An heir with legal capacity may continue the preduzetnik’s business during the preduzetnik’s lifetime under a contract of assignment and distribution of property during lifetime, and must report this to the register within 60 days (Art. 91). If the activity requires personal qualifications, the heir must have them.' },
      { kind: 'h2', text: 'Tax' },
      { kind: 'p', text: 'On a share sale a natural person pays 15% capital gains tax, as explained in [tax on selling a company](insights/tax-on-selling-a-company); the acquisition cost of a share obtained by conversion, and when the holding period starts, should be confirmed with a tax adviser before converting. On an asset sale the result depends on whether the preduzetnik keeps books or pays flat-rate tax, and on VAT registration. A transfer of the whole business, or of an independent part, to a VAT payer that continues the activity is not a supply for VAT (Art. 6 of the VAT Act). Real estate transferred outside VAT generally carries 2.5% transfer tax. The seller’s income tax depends on figures only their accountant has, so we do not state it.' },
      { kind: 'h2', text: 'The two routes compared' },
      {
        kind: 'table',
        caption: 'Asset sale by the preduzetnik vs conversion to a d.o.o. and share sale',
        head: ['Issue', 'Asset sale', 'Conversion, then share sale'],
        rows: [
          ['What the buyer acquires', 'Individual assets and rights', 'A share in a company that runs the business'],
          ['Leases and customer contracts', 'Pass only with each counterparty’s consent', 'Taken over by the company (Art. 92), subject to the contracts’ own clauses'],
          ['Debts of the business', 'Stay with the seller; the buyer of the whole business is jointly liable up to the value acquired (ZOO Art. 452)', 'Taken over by the company; the seller remains personally liable for debts up to deletion (Art. 92)'],
          ['Employees', 'Pass if the sale is a change of employer (Labour Act Art. 147)', 'Stay with the company'],
          ['Business name', 'Contains the seller’s name and does not pass (Arts 26 and 86)', 'The company keeps its naziv; the seller’s personal name only with consent (Art. 30)'],
          ['Permits', 'The buyer obtains new ones', 'Depends on the permit; check before converting'],
          ['Tax', 'Depends on bookkeeping and VAT status; ask a tax adviser', '15% capital gains on the share; acquisition cost to be confirmed'],
        ],
        note: 'Article numbers refer to the Companies Act unless stated otherwise.',
      },
      { kind: 'h2', text: 'Step by step' },
      { kind: 'ul', items: [
        'List what the business consists of: equipment, stock, contracts, permits, employees and liabilities.',
        'Read the lease and the main customer contracts for consent requirements and for clauses triggered by a change of owner or legal form.',
        'Value the business and choose the structure together with a tax adviser.',
        'For the d.o.o. route: decision to continue the business as a company, founding act and registration (Art. 92).',
        'Letter of intent, then the buyer’s due diligence.',
        'Sale agreement: price, handover, transition period, non-compete, warranties on liabilities, escrow.',
        'Handover and notices to employees, customers and suppliers; in an asset sale, deregistration once obligations are settled (Art. 91).',
      ] },
      { kind: 'p', text: 'The wider sale process is described in [how to sell a company](insights/how-to-sell-a-company). Where the value of the business justifies an adviser, Hefestos Capital runs the sale from valuation to signing, as on [selling a company in Serbia](prodaja-firme).' },
      { kind: 'h2', text: 'Further reading' },
      { kind: 'links', items: [
        { label: 'Selling a company in Serbia', to: 'prodaja-firme' },
        { label: 'Business valuation', to: 'procena-vrednosti-firme' },
        { label: 'Share deal or asset deal in Serbia', to: 'insights/share-deal-or-asset-deal-in-serbia' },
        { label: 'Selling a Serbian d.o.o.: the share transfer procedure', to: 'insights/selling-a-doo-share-transfer-procedure' },
      ] },
      { kind: 'p', text: 'This article describes the statutory rules and is not legal or tax advice on a particular sale.' },
    ],
    faq: [
      { question: 'Can a sole proprietorship in Serbia be sold?', answer: 'Not as an entity with a share, because a preduzetnik is a natural person. The owner sells the business assets, or first converts the business into a d.o.o. under Article 92 of the Companies Act and then sells the share.' },
      { question: 'Who pays the debts of a sole proprietorship after it is sold?', answer: 'The owner, with all of their property, even after deletion from the register (Arts 85 and 92). A buyer of the whole business is jointly liable for its debts up to the value of the assets acquired (Art. 452 of the Law on Obligations).' },
      { question: 'Can the buyer keep the name of the business?', answer: 'The registered business name contains the owner’s name and does not pass to the buyer. The distinctive part can be used in the buyer’s own name once the seller stops using it, and a registered trademark is assigned separately.' },
      { question: 'How does a preduzetnik become a d.o.o.?', answer: 'By a decision to continue the business as a company. The register deletes the preduzetnik and registers the company at the same time, and the company takes over the rights and obligations of the business (Art. 92). Minimum share capital is 100 dinars.' },
    ],
  },
];

export const solePropSr: Article[] = [
  {
    slug: 'selling-a-sole-proprietorship-serbia',
    date: '2026-05-27',
    author: 'alexey-kichaykin',
    title: 'Prodaja preduzetničke radnje: kako prodati radnju',
    description:
      'Kako prodati preduzetničku radnju: šta se može preneti, ko odgovara za dugove, prelazak preduzetnika u doo i prodaja udela, plan korak po korak.',
    keywords: [
      'prodaja preduzetničke radnje',
      'prodaja radnje',
      'kako prodati radnju',
      'prodaja preduzetnika',
      'prenos preduzetničke radnje',
      'preduzetnik u doo',
    ],
    cover: {
      src: COVER,
      alt: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a',
      caption: 'Alexey Kichaykin, izvršni direktor Hefestos Capital-a.',
      person: 'alexey-kichaykin',
    },
    body: [
      { kind: 'p', text: 'Preduzetnik je poslovno sposobno fizičko lice koje obavlja delatnost radi ostvarivanja prihoda i registrovano je kao takvo (član 83 Zakona o privrednim društvima). Radnja nema pravni subjektivitet odvojen od vlasnika, pa u njoj nema udela koji bi se preneo. Prodaja radnje se zato izvodi na jedan od dva načina: vlasnik proda imovinu od koje posao živi, ili radnju prvo pretvori u d.o.o. pa proda udeo. Izbor zavisi od toga šta kupac želi da preuzme i koliko je posao vezan za vlasnikovo ime i lične dozvole.' },
      { kind: 'h2', text: 'Šta se ne može prodati' },
      { kind: 'p', text: 'Registracija ne prelazi na drugo lice. Preduzetnik gubi to svojstvo brisanjem iz registra (član 91), a kupac registruje sopstvenu radnju ili društvo. Poslovno ime preduzetnika obavezno sadrži njegovo ime i prezime, oznaku „preduzetnik“ ili „pr“ i mesto sedišta (član 86), a na preduzetnika se shodno primenjuje i pravilo da se naziv ne može preneti na drugog, osim kao posledica statusne promene (član 26 u vezi sa članom 86). Prepoznatljiv deo imena, recimo „Pekara Zlatni klas“, kupac može da registruje u svom poslovnom imenu kada ga prodavac više ne koristi. Registrovan žig se prenosi posebnim ugovorom i prenos se upisuje u registar žigova.' },
      { kind: 'h2', text: 'Šta obuhvata prodaja imovine' },
      { kind: 'p', text: 'Predmet ugovora je skup stvari i prava, od kojih svako prelazi na kupca posebno:' },
      { kind: 'ul', items: [
        'Oprema, vozila i alat, sa spiskom serijskih brojeva i stanja.',
        'Zalihe robe i materijala, po popisu na dan primopredaje.',
        'Zakup poslovnog prostora, koji prelazi na kupca samo uz saglasnost zakupodavca; češće se zaključuje novi ugovor.',
        'Ugovori sa kupcima i dobavljačima, takođe samo uz saglasnost druge strane.',
        'Žig, domen, broj telefona i nalozi na društvenim mrežama, svaki po sopstvenim pravilima.',
        'Gudvil: klijentela, ugled i znanje kako se posao vodi, koji se kupcu predaju kroz period uvođenja i zabranu konkurencije za prodavca.',
      ] },
      { kind: 'p', text: 'Dozvole i licence izdate preduzetniku su lične, pa ih kupac pribavlja na svoje ime. Gde delatnost traži posebne lične kvalifikacije, mora da ih ima kupac ili njegov poslovođa, isto kao što zakon traži za poslovođu preduzetnika (član 89). U regulisanim delatnostima to je obično najduži deo prodaje.' },
      { kind: 'p', text: 'Primer sa izmišljenim brojevima: frizerski salon ima opremu procenjenu na 12.000 evra i zalihe od 3.000 evra, a kupac plaća 40.000 evra. Preostalih 25.000 evra plaća se za klijentelu i lokaciju, i ta vrednost opstaje samo ako klijenti ne odu za prodavcem. Zato se ugovorom obično predviđa da prodavac nekoliko meseci radi uz kupca i da na određenom području i u određenom periodu ne otvara isti posao. Kako se dolazi do cene objašnjeno je u tekstu o [proceni vrednosti firme](insights/how-to-value-a-business).' },
      { kind: 'h2', text: 'Dugovi ostaju vlasniku' },
      { kind: 'p', text: 'Preduzetnik za sve obaveze iz delatnosti odgovara celokupnom svojom imovinom, i ta odgovornost ne prestaje brisanjem iz registra (član 85). Zatvaranje radnje ne oslobađa vlasnika poreskog duga, kredita ni računa dobavljača. Kupac ima sopstveni rizik: ko ugovorom preuzme imovinsku celinu ili njen deo odgovara za dugove koji se na nju odnose, solidarno sa prodavcem, do vrednosti preuzete aktive, a ugovorno isključenje te odgovornosti nema dejstva prema poveriocima (član 452 Zakona o obligacionim odnosima). Kupac cele radnje zato traži spisak obaveza, uverenje Poreske uprave o izmirenim porezima i deo cene na eskrou računu. Više u tekstu [prodaja udela ili prodaja imovine](insights/share-deal-or-asset-deal-in-serbia).' },
      { kind: 'h2', text: 'Zaposleni' },
      { kind: 'p', text: 'Kod prodaje imovine primenjuje se Zakon o radu: ako je prodaja promena poslodavca, poslodavac sledbenik preuzima ugovore o radu koji važe na dan promene (član 147), a oba poslodavca obaveštavaju reprezentativni sindikat najmanje 15 dana ranije (član 151). Da li konkretna prodaja jeste promena poslodavca zavisi od činjenica. Zaposlenima koje kupac ne preuzima prodavac okončava radni odnos pre brisanja radnje, a obaveze prema njima ostaju njegove (član 85).' },
      { kind: 'h2', text: 'Prelazak preduzetnika u doo, pa prodaja udela' },
      { kind: 'p', text: 'Član 92 omogućava preduzetniku da donese odluku o nastavku obavljanja delatnosti u formi privrednog društva, uz shodnu primenu pravila o osnivanju te forme. Na osnovu te odluke registar istovremeno briše preduzetnika i registruje osnivanje društva, koje preuzima sva prava i obaveze preduzetnika nastale iz poslovanja do trenutka osnivanja. Za d.o.o. je dovoljan osnovni kapital od 100 dinara (član 145), osim ako poseban zakon za delatnost traži više.' },
      { kind: 'p', text: 'Udeo se zatim prodaje ugovorom o prenosu i upisom u registar, po postupku opisanom u tekstu o [prodaji doo firme](insights/selling-a-doo-share-transfer-procedure). Ugovori, zaposleni i oprema ostaju u istom pravnom licu, pa kupac ne pregovara iznova sa svakim zakupodavcem i dobavljačem. Krediti i zakupi ponekad imaju odredbe o promeni vlasnika ili pravne forme, i njih treba pročitati pre prelaska.' },
      { kind: 'p', text: 'Stare obaveze ostaju na dva mesta. Fizičko lice i dalje odgovara celokupnom svojom imovinom za obaveze nastale do brisanja preduzetnika (član 92 stav 3), a društvo koje ih je preuzelo nosi ih i u rukama kupca, pa kupac traži uobičajenu dubinsku analizu, garancije i eskrou. Ako naziv društva sadrži lično ime prodavca, društvo ga posle njegovog izlaska može zadržati samo uz njegovu saglasnost (član 30), koju je najbolje dati u ugovoru o prodaji.' },
      { kind: 'h2', text: 'Prenos u porodici' },
      { kind: 'p', text: 'Poslovno sposoban naslednik može nastaviti obavljanje delatnosti preduzetnika i za njegovog života, na osnovu ugovora o ustupanju i raspodeli imovine za života, i dužan je da to prijavi registru u roku od 60 dana (član 91). Ako delatnost traži posebne lične kvalifikacije, naslednik mora da ih ispunjava.' },
      { kind: 'h2', text: 'Porez' },
      { kind: 'p', text: 'Kod prodaje udela fizičko lice plaća 15% poreza na kapitalni dobitak, o čemu više u tekstu o [porezu pri prodaji firme](insights/tax-on-selling-a-company); nabavnu cenu udela stečenog prelaskom i početak perioda vlasništva treba potvrditi sa poreskim savetnikom pre prelaska. Kod prodaje imovine rezultat zavisi od toga da li preduzetnik vodi poslovne knjige ili plaća porez paušalno, i da li je u sistemu PDV. Prenos celog posla ili njegovog samostalnog dela obvezniku PDV koji nastavlja istu delatnost ne smatra se prometom za potrebe PDV (član 6 Zakona o PDV). Nepokretnost prenesena van sistema PDV po pravilu nosi porez na prenos apsolutnih prava od 2,5%. Porez na dohodak prodavca zavisi od brojeva koje ima samo njegov knjigovođa, pa ga ovde ne navodimo.' },
      { kind: 'h2', text: 'Dva puta uporedo' },
      {
        kind: 'table',
        caption: 'Prodaja imovine preduzetnika i prelazak u d.o.o. sa prodajom udela',
        head: ['Pitanje', 'Prodaja imovine', 'Prelazak u d.o.o., pa prodaja udela'],
        rows: [
          ['Šta kupac stiče', 'Pojedinačne stvari i prava', 'Udeo u društvu koje vodi posao'],
          ['Zakup i ugovori sa kupcima', 'Prelaze samo uz saglasnost svake druge strane', 'Preuzima ih društvo (član 92), uz odredbe samih ugovora'],
          ['Dugovi radnje', 'Ostaju prodavcu; kupac cele radnje odgovara solidarno do vrednosti preuzete imovine (ZOO član 452)', 'Preuzima ih društvo; prodavac lično odgovara za dugove do brisanja (član 92)'],
          ['Zaposleni', 'Prelaze ako je prodaja promena poslodavca (Zakon o radu član 147)', 'Ostaju u društvu'],
          ['Poslovno ime', 'Sadrži ime prodavca i ne prelazi (članovi 26 i 86)', 'Društvo zadržava naziv; lično ime prodavca samo uz saglasnost (član 30)'],
          ['Dozvole', 'Kupac pribavlja nove', 'Zavisi od dozvole; proveriti pre prelaska'],
          ['Porez', 'Zavisi od knjigovodstva i PDV statusa; pitati poreskog savetnika', '15% na kapitalni dobitak od udela; nabavnu cenu potvrditi'],
        ],
        note: 'Članovi se odnose na Zakon o privrednim društvima, osim gde je naveden drugi zakon.',
      },
      { kind: 'h2', text: 'Plan korak po korak' },
      { kind: 'ul', items: [
        'Popisati od čega se posao sastoji: oprema, zalihe, ugovori, dozvole, zaposleni i obaveze.',
        'Pročitati ugovor o zakupu i ugovore sa glavnim kupcima: šta traži saglasnost, a šta se aktivira promenom vlasnika ili pravne forme.',
        'Proceniti vrednost i izabrati strukturu, zajedno sa poreskim savetnikom.',
        'Za put preko d.o.o.: odluka o nastavku delatnosti u formi društva, osnivački akt i registracija (član 92).',
        'Pismo o namerama, zatim kupčeva dubinska analiza.',
        'Ugovor o prodaji: cena, primopredaja, period uvođenja, zabrana konkurencije, garancije za obaveze, eskrou.',
        'Primopredaja i obaveštenja zaposlenima, kupcima i dobavljačima; kod prodaje imovine odjava radnje kada su obaveze izmirene (član 91).',
      ] },
      { kind: 'p', text: 'Širi tok prodaje opisan je u tekstu [kako prodati firmu](insights/how-to-sell-a-company). Kada vrednost posla opravdava savetnika, Hefestos Capital vodi prodaju od procene do potpisivanja, kao kod [prodaje firme](prodaja-firme).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Prodaja firme u Srbiji', to: 'prodaja-firme' },
        { label: 'Procena vrednosti firme', to: 'procena-vrednosti-firme' },
        { label: 'Prodaja udela ili prodaja imovine firme', to: 'insights/share-deal-or-asset-deal-in-serbia' },
        { label: 'Prodaja DOO firme: postupak prenosa udela', to: 'insights/selling-a-doo-share-transfer-procedure' },
      ] },
      { kind: 'p', text: 'Tekst opisuje zakonska pravila i nije pravni ni poreski savet za konkretnu prodaju.' },
    ],
    faq: [
      { question: 'Može li se prodati preduzetnička radnja?', answer: 'Ne kao celina sa udelom, jer je preduzetnik fizičko lice. Vlasnik prodaje imovinu posla, ili radnju prvo pretvori u d.o.o. po članu 92 Zakona o privrednim društvima, pa proda udeo.' },
      { question: 'Ko plaća dugove radnje posle prodaje?', answer: 'Preduzetnik, celokupnom svojom imovinom, i posle brisanja iz registra (članovi 85 i 92). Kupac cele radnje za njene dugove odgovara solidarno sa prodavcem, do vrednosti preuzete imovine (član 452 Zakona o obligacionim odnosima).' },
      { question: 'Može li kupac da zadrži ime radnje?', answer: 'Poslovno ime sadrži ime i prezime preduzetnika i ne prelazi na kupca. Prepoznatljiv deo imena kupac može da koristi u svom poslovnom imenu kada ga prodavac više ne koristi, a registrovan žig se prenosi posebno.' },
      { question: 'Kako preduzetnik prelazi u doo?', answer: 'Odlukom o nastavku delatnosti u formi privrednog društva. Registar istovremeno briše preduzetnika i registruje društvo, koje preuzima prava i obaveze iz poslovanja (član 92). Najmanji osnovni kapital je 100 dinara.' },
    ],
  },
];
