import type { Article } from './insights';

/**
 * Samir Shalabi's articles on investment from the UAE and the Gulf.
 *
 * ACCURACY: facts checked on 2.12.2026 against primary sources where
 * available (UAE MoFA Belgrade mission page, Serbian trade ministry page on
 * the CEPA, Belgrade Waterfront and PPF/United Group announcements, Serbian
 * MFA country pages, UAE Ministry of Finance on Ministerial Decision
 * 116/2023, ADGM) and otherwise against named media reports. Treaty
 * withholding rates are as summarised by PwC Worldwide Tax Summaries
 * (reviewed August 2026). Statements about how deals are usually structured
 * are reasoning, not reports of the firm's own transactions.
 */

export const gulfEn: Article[] = [
  {
    slug: 'gulf-investment-in-serbia',
    date: '2026-11-13',
    author: 'samir-shalabi',
    title: 'Gulf Capital in Serbia: Who Invests and in What',
    description:
      'Investment from the UAE and the Gulf in Serbia: Belgrade Waterfront, Al Dahra, e& and SBB, the CEPA in force since June 2025, and what it means for owners.',
    keywords: [
      'UAE investment in Serbia',
      'Gulf investors Serbia',
      'Serbia UAE CEPA',
      'Middle East investors Western Balkans',
      'Abu Dhabi investment Serbia',
      'Saudi investment Serbia',
    ],
    cover: {
      src: '/images/team/samir-shalabi-hefestos-capital.jpg',
      alt: 'Samir Shalabi, Middle East Representative of Hefestos Capital',
      caption: 'Samir Shalabi, Middle East Representative of Hefestos Capital.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'In thirteen years capital from the United Arab Emirates has reached most of Serbia’s large sectors: real estate, agriculture, aviation, energy, ports and telecoms. Most of it arrived through agreements between governments and with state-linked companies, and very little of it through purchases of private Serbian businesses. A Serbian owner who expects interest from Abu Dhabi or Dubai should start from that fact. The framework, meanwhile, has widened. The Comprehensive Economic Partnership Agreement (CEPA) between Serbia and the UAE, signed in Belgrade on 5 October 2024, has been in force since 1 June 2025, and the investment protection and double taxation treaties date from 2013.' },
      { kind: 'h2', text: 'How the money came' },
      { kind: 'p', text: 'The starting point was the economic cooperation agreement of 17 February 2013. In the same year Al Dahra announced a €300 million investment in eight Serbian agricultural companies, Etihad Airways took 49% of Jat Airways, which became Air Serbia, and Mubadala signed memoranda on semiconductors, renewable energy, data centres and aerostructures. In March 2014 the Abu Dhabi Department of Finance lent the Republic of Serbia $1 billion. In April 2015 Eagle Hills and the Serbian government signed the Belgrade Waterfront joint venture, with a development value of $3 billion and Eagle Hills holding 68%. In 2018 Al Dahra bought the agricultural assets of PKB for about €105 million.' },
      { kind: 'p', text: 'The UAE foreign ministry’s list of Emirati investors in Serbia adds Masdar in the Čibuk wind farms, DP World at the port of Novi Sad, Metito in a public-private partnership in Zrenjanin, and several smaller names. Not every investment stayed. After the state recapitalised Air Serbia in 2020, Etihad’s stake fell to 18%, and in 2023 Serbia bought out the rest and became the sole owner.' },
      {
        kind: 'table',
        caption: 'Selected Gulf investments and loans in Serbia',
        head: ['Investor', 'Project', 'Year', 'Reported amount'],
        rows: [
          ['Al Dahra', 'Eight agricultural companies (announced)', '2013', '€300 million'],
          ['Etihad Airways', '49% of Jat Airways, later Air Serbia', '2013', '$40 million convertible loan; exited 2023'],
          ['Abu Dhabi Department of Finance', 'Loan to the Republic of Serbia', '2014', '$1 billion'],
          ['Eagle Hills', 'Belgrade Waterfront joint venture, 68%', '2015', '$3 billion development value'],
          ['Al Dahra', 'Agricultural assets of PKB', '2018', 'about €105 million'],
          ['Saudi Fund for Development', 'Three loans: irrigation, BIO4 Campus, power transmission', 'to 2024', '$205 million'],
          ['e& PPF Telecom', '100% of SBB', '2025', '€825 million, cash-free and debt-free'],
        ],
        note: 'Sources: company announcements, the UAE Ministry of Foreign Affairs, the Government of Serbia, Khaleej Times, SeeNews, The National, Asharq Al-Awsat. An announced amount is not necessarily the amount invested.',
      },
      { kind: 'h2', text: 'The pattern behind the list' },
      { kind: 'p', text: 'Most of this capital is state-owned or state-linked. Etihad, Masdar, Mubadala and the Abu Dhabi Department of Finance belong to the emirate, and since August 2021 half of Al Dahra has been owned by ADQ, Abu Dhabi’s holding company. Eagle Hills is private, but the Waterfront is a joint venture with the Republic of Serbia. The sectors follow the investors’ own strategies at home: food security, the energy transition, logistics and, most recently, digital infrastructure. In September 2025 e& agreed with the Serbian government to triple the country’s data-centre capacity to 40 MW, a few months after e& PPF Telecom, the group formed by the UAE’s e& and the Czech PPF, completed its €825 million purchase of SBB.' },
      { kind: 'p', text: 'The private route is still narrow. We could find no published example of a Gulf family office, or of a holding company in Abu Dhabi Global Market (ADGM) or the Dubai International Financial Centre (DIFC), buying a private Serbian company. The largest transaction now on the table again involves a state: in January 2026 MOL signed a binding heads of agreement to buy the Russian owners’ 56.15% stake in NIS, with ADNOC possibly joining later as a minority shareholder. At the time of writing the sale had not closed. The sanctions side of that deal is covered in [Alexey Kichaykin’s article](insights/sanctions-and-ma-in-serbia).' },
      { kind: 'h2', text: 'What the CEPA changed' },
      { kind: 'p', text: 'The CEPA is a trade agreement. According to Serbia’s trade minister, more than 60% of products became duty-free on the Serbian side on entry into force, about 80% will be within three years and the rest by the fifth year. Serbia opened professional, computer, courier, distribution, education, environmental and tourism services, aircraft maintenance, telecoms and road transport; the UAE also opened medical and dental services. The agreement has no investment chapter. Investment protection rests on the separate bilateral treaty, in force since 25 December 2014.' },
      {
        kind: 'bars',
        title: 'Serbian products duty-free for UAE goods under the CEPA',
        unit: '%',
        items: [
          { label: 'On entry into force, June 2025', value: 60 },
          { label: 'Within three years', value: 80 },
          { label: 'By the fifth year', value: 100 },
        ],
        note: 'Approximate shares as stated by Serbia’s trade minister in June 2025.',
      },
      { kind: 'p', text: 'Trade is still small against the investment figures. Total trade with the UAE was €147 million in 2023, of which Serbian exports were about €111 million, up 35% on the year before. With Saudi Arabia it was €107.2 million in 2025, almost evenly split between exports and imports. Serbia and Saudi Arabia signed an air transport agreement in July 2025 that allows direct flights between Belgrade and Riyadh, and Saudi Arabia has confirmed a large pavilion at EXPO 2027 in Belgrade.' },
      { kind: 'h2', text: 'What it means for a Serbian owner' },
      { kind: 'p', text: 'A state-linked investor has to justify each deal through its own approval process, and a €5 million acquisition costs it almost as much internal work as a €50 million one. Gulf capital therefore looks at size first. A company below that scale is more likely to meet a Gulf buyer as a supplier, a distributor or a partner in a project that one of the large investors is already running in Serbia, and the CEPA makes that route cheaper for goods and services.' },
      { kind: 'p', text: 'For a company that does fit, the questions come in a predictable order: audited financial statements, preferably under IFRS; a clean ownership chain up to the individuals; key documents in English; and a clear answer on how the investor will hold the stake and what happens to dividends. That last point is covered in the article on [holding structure and tax for Gulf investors](insights/gulf-investor-structure-and-tax-serbia).' },
      { kind: 'h2', text: 'Where next' },
      { kind: 'links', items: [
        { label: 'Selling to a Gulf investor: holding structure and tax', to: 'insights/gulf-investor-structure-and-tax-serbia' },
        { label: 'Fund or strategic buyer: what differs', to: 'insights/fund-or-strategic-buyer-what-differs' },
        { label: 'Preparing a company for sale', to: 'insights/prepare-company-for-sale' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
      ] },
    ],
    faq: [
      { question: 'When did the Serbia–UAE CEPA enter into force?', answer: 'On 1 June 2025. It was signed in Belgrade on 5 October 2024.' },
      { question: 'Does Serbia have an investment protection treaty with the UAE?', answer: 'Yes. The bilateral investment treaty was signed on 17 February 2013 and has been in force since 25 December 2014. Serbia also has one with Qatar, in force since 2017, but none with Saudi Arabia.' },
      { question: 'Which are the largest UAE investments in Serbia?', answer: 'Belgrade Waterfront (Eagle Hills, $3 billion development value), the purchase of SBB by e& PPF Telecom (€825 million), Al Dahra’s agricultural investments including the PKB assets (about €105 million), and the $1 billion loan from Abu Dhabi to the Republic of Serbia in 2014.' },
    ],
  },
  {
    slug: 'gulf-investor-structure-and-tax-serbia',
    date: '2026-12-01',
    author: 'samir-shalabi',
    title: 'Selling to a Gulf Investor: Holding Structure and Tax',
    description:
      'How a Gulf investor holds a Serbian company: the UAE holding, 9% corporate tax and participation exemption, treaty rates on dividends and investment protection.',
    keywords: [
      'UAE holding company Serbia',
      'Serbia UAE double tax treaty',
      'dividend withholding tax Serbia',
      'UAE participation exemption',
      'Gulf investor Serbia structure',
      'ADGM holding company',
    ],
    cover: {
      src: '/images/team/samir-shalabi-bliski-istok.jpg',
      alt: 'Samir Shalabi, Middle East Representative of Hefestos Capital',
      caption: 'Samir Shalabi, Middle East Representative of Hefestos Capital.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'An investor from the Gulf buying into a Serbian company has to decide early where the holding company will sit, because the answer changes how much of each dividend leaves Serbia. For an Emirati investor the obvious place is a company in the UAE, and the tax treaty explains why. For a Saudi investor it is less obvious, because Serbia has no tax treaty with Saudi Arabia. For the Serbian seller the question matters too: it shapes the buyer’s return, and through it the price.' },
      { kind: 'h2', text: 'Dividends leaving Serbia' },
      { kind: 'p', text: 'Serbia withholds 20% on dividends, interest and royalties paid to non-residents, unless a treaty provides otherwise. The treaty with the UAE was signed on 13 January 2013 and has applied since 2014. It reduces the rate on dividends to 5% for a company holding at least 5% of the Serbian company, to 0% for government entities, and to 10% in other cases. Qatar and Kuwait have treaties with similar rates. Saudi Arabia, Oman and Bahrain have none, so a shareholder resident there bears the full 20%.' },
      {
        kind: 'table',
        caption: 'Withholding tax on payments from Serbia to Gulf residents',
        head: ['Recipient’s country', 'Dividends', 'Interest', 'Royalties'],
        rows: [
          ['United Arab Emirates', '0%, 5% or 10%', '0% or 10%', '10%'],
          ['Qatar', '5% or 10%', '0% or 10%', '10%'],
          ['Kuwait', '5% or 10%', '0% or 10%', '10%'],
          ['Saudi Arabia, Oman, Bahrain (no treaty)', '20%', '20%', '20%'],
        ],
        note: 'Treaty rates as summarised by PwC Worldwide Tax Summaries, reviewed August 2026. The lower rates depend on conditions in each treaty, such as the size of the holding or a government recipient.',
      },
      { kind: 'p', text: 'The treaty rate is applied by the Serbian company when it pays, and only if the recipient documents that it is resident in the treaty country and is the beneficial owner of the income. In practice that means a certificate of tax residence from the UAE obtained before the first distribution. A holding company with no staff, no office and no decisions taken in the UAE is the case tax authorities look at most closely.' },
      { kind: 'h2', text: 'What happens in the UAE' },
      { kind: 'p', text: 'Since financial years starting on or after 1 June 2023 the UAE taxes company profits at 9% above AED 375,000, with 0% below that. Groups with revenue of €750 million or more are subject to a 15% domestic minimum top-up tax from 2025. Dividends and capital gains from a foreign subsidiary are exempt under the participation exemption (Ministerial Decision 116/2023) if the holding is at least 5%, or cost at least AED 4 million, it has been held for 12 months, and the subsidiary is taxed at a rate of at least 9%. Serbia’s 15% corporate income tax meets that last test.' },
      { kind: 'p', text: 'An example: a Serbian company pays a €1 million dividend. A UAE holding company with 5% or more receives €950,000 after Serbian withholding and pays nothing further in the UAE. A UAE company with a smaller holding receives €900,000. A shareholder in a country without a treaty receives €800,000, before any tax in its own country.' },
      {
        kind: 'bars',
        title: 'A €1 million dividend from Serbia: what reaches the shareholder (€ thousand)',
        unit: '€k',
        items: [
          { label: 'UAE company holding 5% or more', value: 950 },
          { label: 'UAE company holding less than 5%', value: 900 },
          { label: 'Shareholder in a country without a treaty', value: 800 },
        ],
        note: 'After Serbian withholding tax only. The UAE figures assume the participation exemption applies.',
      },
      { kind: 'p', text: 'How a later sale of the Serbian company would be taxed depends on the treaty and on who sells. That question is cheaper to answer when the holding is set up than at exit.' },
      { kind: 'h2', text: 'Investment protection' },
      { kind: 'p', text: 'Serbia’s bilateral investment treaty with the UAE was signed on 17 February 2013 and has been in force since 25 December 2014; the one with Qatar has been in force since 20 June 2017. There is none with Saudi Arabia. Treaties of this kind protect the investor against expropriation without compensation and against unfair treatment by the state, and they generally give access to international arbitration. Protection depends on the investor’s nationality under the treaty, which is another reason to settle the holding structure before signing.' },
      { kind: 'h2', text: 'Governing law and documents' },
      { kind: 'p', text: 'ADGM applies English common law directly, under its 2015 regulations, so a buyer holding through ADGM works in a familiar legal environment when it proposes a share purchase agreement governed by English law with arbitration. Serbian law still governs the transfer of a share in a Serbian d.o.o.: the written agreement with certified signatures and registration with the Business Registers Agency, described in the article on [the share transfer procedure](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'What the Serbian seller should prepare' },
      { kind: 'ul', items: [
        'Audited financial statements for at least the last three years, and an explanation of differences from IFRS where the statements are prepared under Serbian rules.',
        'The founding act, the register extract and the main contracts in English.',
        'An ownership chain traced to the individuals, which the buyer’s compliance team will ask for before anything else.',
        'A view on dividends: how much the company can distribute after the sale, and when, since that is what the buyer’s return is built on.',
      ] },
      { kind: 'h2', text: 'Where next' },
      { kind: 'links', items: [
        { label: 'Gulf capital in Serbia: who invests and in what', to: 'insights/gulf-investment-in-serbia' },
        { label: 'Tax on selling a company in Serbia', to: 'insights/tax-on-selling-a-company' },
        { label: 'Due diligence: what buyers look for', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'M&A advisory in Serbia', to: 'ma-advisory-serbia' },
      ] },
      { kind: 'p', text: 'This article describes the general framework and is not tax advice. Treaty conditions and the UAE rules should be checked with tax advisers in both countries before a structure is chosen.' },
    ],
    faq: [
      { question: 'What is the withholding tax on dividends from Serbia to the UAE?', answer: 'Under the Serbia–UAE tax treaty, 5% for a company holding at least 5%, 0% for government entities and 10% otherwise, against the domestic rate of 20%.' },
      { question: 'Are dividends from a Serbian subsidiary taxed in the UAE?', answer: 'Not if the participation exemption applies: a holding of at least 5% (or at least AED 4 million in cost), held for 12 months, in a subsidiary taxed at 9% or more. Serbia’s 15% corporate income tax meets that test.' },
      { question: 'Does Serbia have a tax treaty with Saudi Arabia?', answer: 'No. Dividends, interest and royalties paid from Serbia to a Saudi resident are subject to the domestic withholding rate of 20%.' },
    ],
  },
];

export const gulfSr: Article[] = [
  {
    slug: 'gulf-investment-in-serbia',
    date: '2026-11-13',
    author: 'samir-shalabi',
    title: 'Kapital iz Zaliva u Srbiji: ko ulaže i u šta',
    description:
      'Ulaganja iz Emirata i Zaliva u Srbiju: Beograd na vodi, Al Dahra, e& i SBB, sporazum o ekonomskom partnerstvu od juna 2025. i šta to znači za vlasnike firmi.',
    keywords: [
      'investitori iz Emirata',
      'ulaganja UAE u Srbiju',
      'sporazum Srbija UAE',
      'investitori sa Bliskog istoka',
      'arapski investitori Srbija',
      'Saudijska Arabija ulaganja Srbija',
    ],
    cover: {
      src: '/images/team/samir-shalabi-hefestos-capital.jpg',
      alt: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok',
      caption: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'Za trinaest godina kapital iz Ujedinjenih Arapskih Emirata stigao je u većinu velikih sektora u Srbiji: nekretnine, poljoprivredu, avio-saobraćaj, energetiku, luke i telekomunikacije. Najveći deo došao je kroz sporazume između država i sa kompanijama povezanim sa državom, a vrlo malo kroz kupovinu privatnih srpskih firmi. Vlasnik koji očekuje interesovanje iz Abu Dabija ili Dubaija treba da pođe od te činjenice. Okvir se u međuvremenu proširio. Sveobuhvatni sporazum o ekonomskom partnerstvu (CEPA) između Srbije i UAE, potpisan u Beogradu 5. oktobra 2024, primenjuje se od 1. juna 2025, a sporazumi o zaštiti ulaganja i izbegavanju dvostrukog oporezivanja potiču iz 2013.' },
      { kind: 'h2', text: 'Kako je novac stizao' },
      { kind: 'p', text: 'Početak je sporazum o ekonomskoj saradnji od 17. februara 2013. Iste godine Al Dahra je najavila ulaganje od 300 miliona evra u osam srpskih poljoprivrednih preduzeća, Etihad je preuzeo 49% Jat Airwaysa, koji je postao Air Serbia, a Mubadala je potpisala memorandume o poluprovodnicima, obnovljivoj energiji, data centrima i delovima za avione. U martu 2014. Odeljenje za finansije Abu Dabija odobrilo je Republici Srbiji zajam od milijardu dolara. U aprilu 2015. Eagle Hills i Vlada Srbije potpisali su ugovor o zajedničkom ulaganju u Beograd na vodi, sa razvojnom vrednošću od tri milijarde dolara i udelom Eagle Hillsa od 68%. Al Dahra je 2018. kupila poljoprivrednu imovinu PKB-a za oko 105 miliona evra.' },
      { kind: 'p', text: 'Spisak emiratskih investitora u Srbiji koji vodi ministarstvo spoljnih poslova UAE dodaje Masdar u vetroparkovima Čibuk, DP World u luci Novi Sad, Metito u javno-privatnom partnerstvu u Zrenjaninu i nekoliko manjih imena. Nisu sva ulaganja ostala. Posle dokapitalizacije Air Serbije 2020. udeo Etihada pao je na 18%, a 2023. država je otkupila ostatak i postala jedini vlasnik.' },
      {
        kind: 'table',
        caption: 'Izabrana ulaganja i zajmovi iz Zaliva u Srbiji',
        head: ['Investitor', 'Projekat', 'Godina', 'Objavljeni iznos'],
        rows: [
          ['Al Dahra', 'Osam poljoprivrednih preduzeća (najava)', '2013', '300 miliona evra'],
          ['Etihad Airways', '49% Jat Airwaysa, kasnije Air Serbia', '2013', 'konvertibilni zajam od 40 miliona dolara; izlazak 2023'],
          ['Odeljenje za finansije Abu Dabija', 'Zajam Republici Srbiji', '2014', '1 milijarda dolara'],
          ['Eagle Hills', 'Zajedničko ulaganje Beograd na vodi, 68%', '2015', 'razvojna vrednost 3 milijarde dolara'],
          ['Al Dahra', 'Poljoprivredna imovina PKB-a', '2018', 'oko 105 miliona evra'],
          ['Saudijski fond za razvoj', 'Tri zajma: navodnjavanje, BIO4 kampus, prenosna mreža', 'do 2024', '205 miliona dolara'],
          ['e& PPF Telecom', '100% SBB-a', '2025', '825 miliona evra, bez gotovine i duga'],
        ],
        note: 'Izvori: saopštenja kompanija, ministarstvo spoljnih poslova UAE, Vlada Srbije, Khaleej Times, SeeNews, The National, Asharq Al-Awsat. Najavljeni iznos nije nužno i uloženi iznos.',
      },
      { kind: 'h2', text: 'Obrazac iza spiska' },
      { kind: 'p', text: 'Najveći deo ovog kapitala je državni ili povezan sa državom. Etihad, Masdar, Mubadala i Odeljenje za finansije Abu Dabija pripadaju emiratu, a od avgusta 2021. polovina Al Dahre je u vlasništvu ADQ-a, holdinga Abu Dabija. Eagle Hills je privatna kompanija, ali je Beograd na vodi zajedničko ulaganje sa Republikom Srbijom. Sektori prate strategije investitora kod kuće: sigurnost hrane, energetsku tranziciju, logistiku i, odnedavno, digitalnu infrastrukturu. U septembru 2025. e& se dogovorio sa Vladom Srbije da utrostruči kapacitet data centara u zemlji na 40 MW, nekoliko meseci pošto je e& PPF Telecom, grupa koju čine emiratski e& i češki PPF, završio kupovinu SBB-a za 825 miliona evra.' },
      { kind: 'p', text: 'Privatni put je i dalje uzak. Nismo našli nijedan objavljen primer da je porodični investicioni ured iz Zaliva, ili holding iz Abu Dhabi Global Marketa (ADGM) ili Dubai International Financial Centrea (DIFC), kupio privatnu srpsku firmu. I najveća transakcija koja je sada na stolu uključuje državu: u januaru 2026. MOL je potpisao obavezujući predugovor o kupovini udela ruskih vlasnika od 56,15% u NIS-u, uz mogućnost da ADNOC kasnije uđe kao manjinski akcionar. U trenutku pisanja prodaja nije bila završena. O sankcijskoj strani tog posla piše [Alexey Kichaykin](insights/sanctions-and-ma-in-serbia).' },
      { kind: 'h2', text: 'Šta je promenio sporazum o partnerstvu' },
      { kind: 'p', text: 'CEPA je trgovinski sporazum. Prema rečima ministra trgovine, na srpskoj strani više od 60% proizvoda oslobođeno je carine od stupanja na snagu, oko 80% biće u roku od tri godine, a ostatak do pete godine. Srbija je otvorila stručne, računarske, kurirske, distributivne, obrazovne, ekološke i turističke usluge, održavanje vazduhoplova, telekomunikacije i drumski prevoz, a UAE i medicinske i stomatološke usluge. Sporazum nema poglavlje o ulaganjima. Zaštita ulaganja počiva na posebnom bilateralnom sporazumu, koji je na snazi od 25. decembra 2014.' },
      {
        kind: 'bars',
        title: 'Proizvodi iz UAE oslobođeni srpske carine po sporazumu',
        unit: '%',
        items: [
          { label: 'Od stupanja na snagu, jun 2025', value: 60 },
          { label: 'U roku od tri godine', value: 80 },
          { label: 'Do pete godine', value: 100 },
        ],
        note: 'Približni udeli prema izjavi ministra trgovine iz juna 2025.',
      },
      { kind: 'p', text: 'Trgovina je i dalje mala u poređenju sa ulaganjima. Ukupna razmena sa UAE iznosila je 147 miliona evra u 2023, od čega je srpski izvoz bio oko 111 miliona, 35% više nego godinu ranije. Sa Saudijskom Arabijom razmena je 2025. iznosila 107,2 miliona evra, skoro podjednako podeljena na izvoz i uvoz. Srbija i Saudijska Arabija potpisale su u julu 2025. sporazum o vazdušnom saobraćaju koji omogućava direktne letove Beograd–Rijad, a Saudijska Arabija je potvrdila veliki paviljon na EXPO 2027 u Beogradu.' },
      { kind: 'h2', text: 'Šta to znači za srpskog vlasnika' },
      { kind: 'p', text: 'Investitor povezan sa državom svaku transakciju mora da obrazloži kroz sopstveni postupak odobravanja, a akvizicija od 5 miliona evra košta ga skoro isto internog rada kao ona od 50 miliona. Kapital iz Zaliva zato prvo gleda veličinu. Firma ispod tog nivoa će investitora iz Zaliva pre sresti kao dobavljač, distributer ili partner u projektu koji neki od velikih investitora već vodi u Srbiji, a sporazum o partnerstvu taj put čini jeftinijim za robu i usluge.' },
      { kind: 'p', text: 'Za firmu koja se uklapa, pitanja dolaze predvidivim redom: revidirani finansijski izveštaji, po mogućstvu po MSFI; čist vlasnički lanac do fizičkih lica; ključna dokumenta na engleskom; i jasan odgovor kako će investitor držati udeo i šta se dešava sa dividendama. O tome poslednjem je tekst o [holding strukturi i porezu za investitore iz Zaliva](insights/gulf-investor-structure-and-tax-serbia).' },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Prodaja investitoru iz Zaliva: struktura i porez', to: 'insights/gulf-investor-structure-and-tax-serbia' },
        { label: 'Fond ili strateški kupac', to: 'insights/fund-or-strategic-buyer-what-differs' },
        { label: 'Kako pripremiti firmu za prodaju', to: 'insights/prepare-company-for-sale' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
      ] },
    ],
    faq: [
      { question: 'Od kada važi sporazum o ekonomskom partnerstvu Srbije i UAE?', answer: 'Od 1. juna 2025. Potpisan je u Beogradu 5. oktobra 2024.' },
      { question: 'Da li Srbija ima sporazum o zaštiti ulaganja sa UAE?', answer: 'Ima. Bilateralni sporazum o ulaganjima potpisan je 17. februara 2013. i na snazi je od 25. decembra 2014. Srbija ima takav sporazum i sa Katarom, na snazi od 2017, ali ne i sa Saudijskom Arabijom.' },
      { question: 'Koja su najveća ulaganja iz UAE u Srbiji?', answer: 'Beograd na vodi (Eagle Hills, razvojna vrednost 3 milijarde dolara), kupovina SBB-a od strane e& PPF Telecoma (825 miliona evra), ulaganja Al Dahre u poljoprivredu uključujući imovinu PKB-a (oko 105 miliona evra) i zajam Abu Dabija Republici Srbiji od milijardu dolara iz 2014.' },
    ],
  },
  {
    slug: 'gulf-investor-structure-and-tax-serbia',
    date: '2026-12-01',
    author: 'samir-shalabi',
    title: 'Prodaja investitoru iz Zaliva: struktura i porez',
    description:
      'Kako investitor iz Zaliva drži srpsku firmu: holding u UAE, porez od 9% i izuzeće za učešća, ugovorne stope na dividende i zaštita ulaganja.',
    keywords: [
      'holding u Emiratima',
      'ugovor o izbegavanju dvostrukog oporezivanja UAE',
      'porez po odbitku na dividende',
      'investitor iz Emirata',
      'ADGM holding',
      'prodaja firme stranom investitoru',
    ],
    cover: {
      src: '/images/team/samir-shalabi-bliski-istok.jpg',
      alt: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok',
      caption: 'Samir Shalabi, predstavnik Hefestos Capital-a za Bliski istok.',
      person: 'samir-shalabi',
    },
    body: [
      { kind: 'p', text: 'Investitor iz Zaliva koji ulaže u srpsku firmu mora rano da odluči gde će biti holding, jer od toga zavisi koliko od svake dividende napušta Srbiju. Za investitora iz Emirata očigledan izbor je društvo u UAE, a ugovor o izbegavanju dvostrukog oporezivanja objašnjava zašto. Za investitora iz Saudijske Arabije izbor je manje očigledan, jer Srbija sa njom nema takav ugovor. Pitanje je bitno i za srpskog prodavca: od njega zavisi kupčev prinos, a preko prinosa i cena.' },
      { kind: 'h2', text: 'Dividende koje napuštaju Srbiju' },
      { kind: 'p', text: 'Srbija na dividende, kamate i autorske naknade isplaćene nerezidentima obračunava porez po odbitku od 20%, osim ako ugovor ne predviđa drugačije. Ugovor sa UAE potpisan je 13. januara 2013. i primenjuje se od 2014. Stopu na dividende smanjuje na 5% za društvo koje drži najmanje 5% srpske firme, na 0% za državne subjekte i na 10% u ostalim slučajevima. Katar i Kuvajt imaju ugovore sa sličnim stopama. Saudijska Arabija, Oman i Bahrein nemaju, pa akcionar koji je tamo rezident snosi punih 20%.' },
      {
        kind: 'table',
        caption: 'Porez po odbitku na isplate iz Srbije rezidentima Zaliva',
        head: ['Država primaoca', 'Dividende', 'Kamate', 'Autorske naknade'],
        rows: [
          ['Ujedinjeni Arapski Emirati', '0%, 5% ili 10%', '0% ili 10%', '10%'],
          ['Katar', '5% ili 10%', '0% ili 10%', '10%'],
          ['Kuvajt', '5% ili 10%', '0% ili 10%', '10%'],
          ['Saudijska Arabija, Oman, Bahrein (bez ugovora)', '20%', '20%', '20%'],
        ],
        note: 'Ugovorne stope prema pregledu PwC Worldwide Tax Summaries, avgust 2026. Niže stope zavise od uslova iz svakog ugovora, kao što su veličina učešća ili državni primalac.',
      },
      { kind: 'p', text: 'Ugovornu stopu primenjuje srpska firma pri isplati, i to samo ako primalac dokaže da je rezident države ugovornice i stvarni vlasnik prihoda. U praksi to znači potvrdu o poreskoj rezidentnosti iz UAE pribavljenu pre prve isplate. Holding bez zaposlenih, bez kancelarije i bez odluka donetih u UAE je slučaj koji poreski organi najpažljivije gledaju.' },
      { kind: 'h2', text: 'Šta se dešava u UAE' },
      { kind: 'p', text: 'Za poslovne godine koje počinju 1. juna 2023. ili kasnije, UAE oporezuje dobit društava stopom od 9% iznad 375.000 dirhama, a ispod toga stopom od 0%. Grupe sa prihodom od 750 miliona evra ili više od 2025. plaćaju i domaći minimalni porez do 15%. Dividende i kapitalni dobici od stranog zavisnog društva oslobođeni su po pravilu o izuzeću za učešća (ministarska odluka 116/2023) ako je učešće najmanje 5% ili je koštalo najmanje 4 miliona dirhama, ako se drži 12 meseci i ako zavisno društvo plaća porez po stopi od najmanje 9%. Srpski porez na dobit od 15% taj uslov ispunjava.' },
      { kind: 'p', text: 'Primer: srpska firma isplaćuje dividendu od milion evra. Holding iz UAE sa učešćem od 5% ili više dobija 950.000 evra posle srpskog poreza po odbitku i u UAE ne plaća ništa dalje. Društvo iz UAE sa manjim učešćem dobija 900.000 evra. Akcionar iz države bez ugovora dobija 800.000 evra, pre bilo kakvog poreza u svojoj zemlji.' },
      {
        kind: 'bars',
        title: 'Dividenda od milion evra iz Srbije: koliko stiže do akcionara (hiljade evra)',
        unit: 'hilj. €',
        items: [
          { label: 'Društvo iz UAE sa 5% ili više', value: 950 },
          { label: 'Društvo iz UAE sa manje od 5%', value: 900 },
          { label: 'Akcionar iz države bez ugovora', value: 800 },
        ],
        note: 'Samo posle srpskog poreza po odbitku. Iznosi za UAE pretpostavljaju da se primenjuje izuzeće za učešća.',
      },
      { kind: 'p', text: 'Kako bi se oporezovala kasnija prodaja srpske firme zavisi od ugovora i od toga ko prodaje. To pitanje je jeftinije rešiti kada se holding osniva nego pri izlasku.' },
      { kind: 'h2', text: 'Zaštita ulaganja' },
      { kind: 'p', text: 'Bilateralni sporazum o ulaganjima sa UAE potpisan je 17. februara 2013. i na snazi je od 25. decembra 2014, a sporazum sa Katarom od 20. juna 2017. Sa Saudijskom Arabijom takvog sporazuma nema. Ovakvi sporazumi štite investitora od eksproprijacije bez naknade i od nepravičnog postupanja države i po pravilu daju pristup međunarodnoj arbitraži. Zaštita zavisi od državne pripadnosti investitora po sporazumu, što je još jedan razlog da se holding struktura reši pre potpisivanja.' },
      { kind: 'h2', text: 'Merodavno pravo i dokumenta' },
      { kind: 'p', text: 'ADGM neposredno primenjuje englesko precedentno pravo, na osnovu propisa iz 2015, pa kupac koji drži udeo preko ADGM-a radi u poznatom pravnom okruženju kada predloži ugovor o kupoprodaji po engleskom pravu sa arbitražom. Prenos udela u srpskom d.o.o. i dalje uređuje srpsko pravo: pisani ugovor sa overenim potpisima i upis u Agenciji za privredne registre, kako je opisano u tekstu o [proceduri prenosa udela](insights/selling-a-doo-share-transfer-procedure).' },
      { kind: 'h2', text: 'Šta srpski prodavac treba da pripremi' },
      { kind: 'ul', items: [
        'Revidirane finansijske izveštaje za najmanje tri poslednje godine i objašnjenje razlika u odnosu na MSFI ako su izveštaji sastavljeni po domaćim propisima.',
        'Osnivački akt, izvod iz registra i glavne ugovore na engleskom.',
        'Vlasnički lanac do fizičkih lica, koji će kupčeva služba za usklađenost tražiti pre svega ostalog.',
        'Procenu dividendi: koliko firma može da raspodeli posle prodaje i kada, jer se na tome gradi kupčev prinos.',
      ] },
      { kind: 'h2', text: 'Gde dalje' },
      { kind: 'links', items: [
        { label: 'Kapital iz Zaliva u Srbiji: ko ulaže i u šta', to: 'insights/gulf-investment-in-serbia' },
        { label: 'Porez pri prodaji firme u Srbiji', to: 'insights/tax-on-selling-a-company' },
        { label: 'Dubinska analiza: šta kupci proveravaju', to: 'insights/due-diligence-what-buyers-look-for' },
        { label: 'M&A savetovanje u Srbiji', to: 'ma-advisory-serbia' },
      ] },
      { kind: 'p', text: 'Tekst opisuje opšti okvir i nije poreski savet. Uslove iz ugovora i pravila UAE treba proveriti sa poreskim savetnicima u obe zemlje pre izbora strukture.' },
    ],
    faq: [
      { question: 'Koliki je porez po odbitku na dividende iz Srbije u UAE?', answer: 'Po ugovoru o izbegavanju dvostrukog oporezivanja, 5% za društvo sa učešćem od najmanje 5%, 0% za državne subjekte i 10% u ostalim slučajevima, umesto domaće stope od 20%.' },
      { question: 'Da li se dividende iz srpske firme oporezuju u UAE?', answer: 'Ne, ako se primenjuje izuzeće za učešća: učešće od najmanje 5% (ili trošak sticanja od najmanje 4 miliona dirhama), držano 12 meseci, u društvu koje plaća porez od najmanje 9%. Srpski porez na dobit od 15% taj uslov ispunjava.' },
      { question: 'Da li Srbija ima ugovor o izbegavanju dvostrukog oporezivanja sa Saudijskom Arabijom?', answer: 'Nema. Na dividende, kamate i autorske naknade isplaćene iz Srbije rezidentu Saudijske Arabije plaća se domaći porez po odbitku od 20%.' },
    ],
  },
];
