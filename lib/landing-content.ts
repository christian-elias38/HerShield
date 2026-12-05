import { Lang } from "./translations";

export interface LandingRichContent {
  aboutExtended: string[];
  aboutHighlights: string[];
  aboutPillars: { label: string; href: string }[];
  whatEyebrow: string;
  whatCards: {
    title: string;
    desc: string;
    bullets: string[];
  }[];
  howEyebrow: string;
  howTitle: string;
  howSteps: { step: string; title: string; desc: string; href: string }[];
  exploreLabel: string;
  pathCards: {
    chooseRespectTitle: string;
    chooseRespectDesc: string;
    cityDesc: string;
    safetyDesc: string;
    allyDesc: string;
  };
  privacyEyebrow: string;
  privacyTitle: string;
  privacyCards: { title: string; desc: string }[];
  faqEyebrow: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  chooseRespectTitle: string;
  chooseRespectSubtitle: string;
}

export const LANDING_RICH_CONTENT: Record<Lang, LandingRichContent> = {
  en: {
    aboutExtended: [
      "Built for the BRUH-ENAT Women's Tech Innovation Hackathon 2026 (Track 02: Preventing GBV & Raising Awareness), HerShield bridges the gap between knowing harm is wrong and knowing how to act safely in the moment.",
      "Designed for women, girls, teenage boys, and young people, HerShield turns real-world digital and campus challenges—like group-chat harassment, password coercion, fake accounts, and bystander pressure—into interactive, nonviolent practice.",
    ],
    aboutHighlights: [
      "100% Privacy-First & Guest Mode ready",
      "Fictional scenarios with zero trauma disclosure",
      "Multilingual support: English, አማርኛ & Afaan Oromoo",
    ],
    aboutPillars: [
      { label: "Recognize Harmful Behaviors", href: "/prevention-cycle" },
      { label: "Learn Consent & Digital Rights", href: "/resources" },
      { label: "Play Educational Scenarios", href: "/missions" },
      { label: "Become an Active Ally", href: "/ally-mode" },
      { label: "Access Support & Resources", href: "/resources" },
    ],
    whatEyebrow: "WHAT HERSHIELD DOES",
    whatCards: [
      {
        title: "Stops Technology-Facilitated GBV",
        desc: "Teaches young people to recognize cyberstalking, non-consensual photo sharing, password coercion, and group-chat pile-ons before they escalate.",
        bullets: [
          "Non-consensual image sharing",
          "Digital coercion & location tracking",
          "Fake accounts & impersonation",
        ],
      },
      {
        title: "Builds Active, Safe Bystanders",
        desc: "Equips teenage boys, girls, and classmates to challenge harmful peer pressure calmly and support affected friends without taking control away from them.",
        bullets: [
          "Calm de-escalation scripts",
          "Listening without victim-blaming",
          "Consent-led peer support",
        ],
      },
      {
        title: "Adaptive AI & Digital Empowerment",
        desc: "Combines an educational AI assistant, a 7-point Digital Safety Checkup, and real skill analytics that recommend what to practice next.",
        bullets: [
          "Instant Q&A in 3 languages",
          "Password, 2FA & privacy checkup",
          "Real persisted skill analytics",
        ],
      },
    ],
    howEyebrow: "HOW IT WORKS",
    howTitle: "Learn by Practicing Real Moments",
    howSteps: [
      {
        step: "01",
        title: "Enter Fictional, Realistic Spaces",
        desc: "Step into HerShield City, Choose Respect, or group-chat missions modeled after everyday campus and online situations.",
        href: "/game",
      },
      {
        step: "02",
        title: "Make Real Bystander Choices",
        desc: "Decide how to respond to peer pressure, password demands, rumors, or online harassment without putting anyone at risk.",
        href: "/missions",
      },
      {
        step: "03",
        title: "See Consequences & Safer Options",
        desc: "Every decision explains who is affected, what risks exist, and how to support someone on their own terms.",
        href: "/prevention-cycle",
      },
      {
        step: "04",
        title: "Build Real, Measurable Habits",
        desc: "Track your actual skill growth in Consent, Empathy, Non-escalation, Digital Safety, and Accountability.",
        href: "/dashboard",
      },
    ],
    exploreLabel: "Explore",
    pathCards: {
      chooseRespectTitle: "Choose Respect",
      chooseRespectDesc: "Interactive path board game.",
      cityDesc: "Explore a safe 3D digital world.",
      safetyDesc: "Protect your privacy online.",
      allyDesc: "Stand up and support others.",
    },
    privacyEyebrow: "BUILT FOR SAFETY & INCLUSION",
    privacyTitle: "Privacy-First & Accessible to Everyone",
    privacyCards: [
      {
        title: "Guest Mode & Zero Disclosure",
        desc: "Explore every mission, game, and AI tool without creating an account. We never ask you to share personal stories.",
      },
      {
        title: "Instant Quick Exit (Esc)",
        desc: "Press Escape or click Esc anytime in the header to immediately leave to a neutral weather search page.",
      },
      {
        title: "English • አማርኛ • Afaan Oromoo",
        desc: "Switch languages anywhere in the app—both the interface and the AI Assistant adapt automatically.",
      },
    ],
    faqEyebrow: "COMMON QUESTIONS",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "Do I need an account to use HerShield?",
        a: "No. Guest Mode works immediately without an account, email, or login. If you want to sync progress across devices, you can optionally create an account.",
      },
      {
        q: "Does HerShield ask me to share personal experiences?",
        a: "Never. HerShield is strictly educational and uses fictional characters and scenarios so young people can practice safely without disclosing personal trauma.",
      },
      {
        q: "Who is HerShield built for?",
        a: "HerShield is designed for women, girls, teenage boys, and young people—empowering everyone to recognize technology-facilitated GBV and become responsible allies.",
      },
      {
        q: "What languages are supported?",
        a: "HerShield supports English, Amharic (አማርኛ), and Afaan Oromo (Afaan Oromoo) across the interface and the AI Assistant.",
      },
      {
        q: "Is HerShield an emergency or counseling service?",
        a: "No. HerShield is an educational prevention platform. If you or someone you know is in immediate danger, please contact local emergency services or a trusted counselor.",
      },
    ],
    chooseRespectTitle: "Choose Respect",
    chooseRespectSubtitle:
      "Learn, decide, and prevent harm along an interactive path. Practice gender equality, digital consent, and safe bystander choices—solo or with a friend.",
  },
  am: {
    aboutExtended: [
      "ለBRUH-ENAT የሴቶች ቴክ ፈጠራ ሃካቶን 2026 (ትራክ 02፦ የፆታ ጥቃትን መከላከል እና ግንዛቤ ማሳደግ) የተገነባው HerShield፣ ጉዳትን ከማወቅ ባለፈ በወቅቱ እንዴት በደህንነት እርምጃ መውሰድ እንደሚቻል ያስተምራል።",
      "ለሴቶች፣ ለልጃገረዶች፣ ለወጣት ወንዶች እና ለወጣቶች የተዘጋጀው HerShield የቡድን ውይይት ማዋከብን፣ የይለፍ ቃል ማስገደድን፣ የውሸት መለያዎችን እና የጓደኛ ግፊትን በበይነተገናኝ ሁኔታ እንዲለማመዱ ያደርጋል።",
    ],
    aboutHighlights: [
      "100% ግላዊነት የሚጠበቅ እና ያለ መለያ የሚሰራ",
      "የግል ታሪክ ሳይጠየቅ በልቦለድ ታሪኮች መማር",
      "በEnglish፣ በአማርኛ እና በAfaan Oromoo የሚሰራ",
    ],
    aboutPillars: [
      { label: "ጎጂ ባህሪያትን መለየት", href: "/prevention-cycle" },
      { label: "ፈቃድ እና ዲጂታል መብቶችን መማር", href: "/resources" },
      { label: "ትምህርታዊ ተልዕኮዎችን መጫወት", href: "/missions" },
      { label: "ንቁ አጋር (Ally) መሆን", href: "/ally-mode" },
      { label: "ድጋፍ እና መረጃዎችን ማግኘት", href: "/resources" },
    ],
    whatEyebrow: "HERSHIELD ምን ይሰራል",
    whatCards: [
      {
        title: "በቴክኖሎጂ የሚፈጸም ጥቃትን ያስቆማል",
        desc: "ወጣቶች የሳይበር ስቶኪንግን፣ ያለ ፈቃድ ፎቶ ማጋራትን፣ የይለፍ ቃል ማስገደድን እና በቡድን ማሸማቀቅን አስቀድመው እንዲለዩ ያስተምራል።",
        bullets: [
          "ያለ ፈቃድ ፎቶ ማጋራትን መከላከል",
          "ዲጂታል ማስገደድ እና የቦታ ክትትልን መለየት",
          "የውሸት መለያዎችን እና ማስመሰልን መቋቋም",
        ],
      },
      {
        title: "ንቁ እና ደህንነታቸው የተጠበቀ አጋሮችን ይገነባል",
        desc: "ወጣት ወንዶች እና ሴቶች የጓደኛ ግፊትን በተረጋጋ ሁኔታ እንዲቃወሙ እና የተጎዱ ጓደኞችን ቁጥጥር ሳይወስዱ እንዲደግፉ ያበረታታል።",
        bullets: [
          "ግጭትን የማያባብሱ ምላሾች",
          "ተጎጂውን ሳይወቅሱ ማዳመጥ",
          "በፈቃድ ላይ የተመሰረተ ድጋፍ",
        ],
      },
      {
        title: "ብልህ AI እና ዲጂታል ማብቃት",
        desc: "ትምህርታዊ AI ረዳትን፣ ባለ 7 ነጥብ የዲጂታል ደህንነት ፍተሻን እና ቀጣይ ምን መለማመድ እንዳለብዎት የሚመክር እውነተኛ ትንታኔን ያጣምራል።",
        bullets: [
          "በ3 ቋንቋዎች ፈጣን ጥያቄ እና መልስ",
          "የይለፍ ቃል፣ 2FA እና የግላዊነት ፍተሻ",
          "በSQLite የተመዘገበ እውነተኛ የክህሎት እድገት",
        ],
      },
    ],
    howEyebrow: "እንዴት ይሰራል",
    howTitle: "እውነተኛ ሁኔታዎችን በመለማመድ ይማሩ",
    howSteps: [
      {
        step: "01",
        title: "በልቦለድ እና በተጨባጭ ቦታዎች ይግቡ",
        desc: "በግቢ እና በመስመር ላይ ሁኔታዎች ላይ የተመሰረቱትን HerShield ከተማን፣ Choose Respect ን እና ተልዕኮዎችን ይቀላቀሉ።",
        href: "/game",
      },
      {
        step: "02",
        title: "የአጋርነት ምርጫዎችን ያድርጉ",
        desc: "ለጓደኛ ግፊት፣ ለይለፍ ቃል ጥያቄ ወይም ለመስመር ላይ ማዋከብ ማንንም አደጋ ላይ ሳይጥሉ እንዴት ምላሽ እንደሚሰጡ ይወስኑ።",
        href: "/missions",
      },
      {
        step: "03",
        title: "ውጤቱን እና ደህንነቱ የተጠበቀውን አማራጭ ይመልከቱ",
        desc: "እያንዳንዱ ውሳኔ ማን እንደሚጎዳ፣ ምን አደጋ እንዳለ እና ሌሎችን በራሳቸው ምርጫ እንዴት መደገፍ እንደሚቻል ያሳያል።",
        href: "/prevention-cycle",
      },
      {
        step: "04",
        title: "ዘላቂ ክህሎቶችን ይገንቡ",
        desc: "በፈቃድ፣ በርኅራኄ፣ በሰላማዊ ምላሽ እና በዲጂታል ደህንነት ላይ ያለዎትን እድገት ይከታተሉ።",
        href: "/dashboard",
      },
    ],
    exploreLabel: "ያስሱ",
    pathCards: {
      chooseRespectTitle: "ክብርን ይምረጡ (Choose Respect)",
      chooseRespectDesc: "በይነተገናኝ የመንገድ ጨዋታ።",
      cityDesc: "ደህንነቱ የተጠበቀ የ3D ዓለምን ያስሱ።",
      safetyDesc: "ግላዊነትዎን በመስመር ላይ ይጠብቁ።",
      allyDesc: "ለሌሎች ይቁሙ እና ይደግፉ።",
    },
    privacyEyebrow: "ለደህንነት እና ለአካታችነት የተገነባ",
    privacyTitle: "ግላዊነት ቅድሚያ የሚሰጠው እና ለሁሉም ክፍት",
    privacyCards: [
      {
        title: "የእንግዳ ሁነታ እና ዜሮ የግል መረጃ",
        desc: "መለያ ሳይፈጥሩ ሁሉንም ተልዕኮዎች፣ ጨዋታዎች እና AI መሳሪያዎች ይጠቀሙ። የግል ታሪክዎን እንዲያጋሩ በፍጹም አንጠይቅም።",
      },
      {
        title: "ፈጣን መውጫ (Esc)",
        desc: "በማንኛውም ጊዜ Esc ን ይጫኑ ወይም ከላይ ያለውን ቁልፍ በመንካት ወዲያውኑ ወደ ሌላ ገጽ ይውጡ።",
      },
      {
        title: "English • አማርኛ • Afaan Oromoo",
        desc: "በማንኛውም ገጽ ላይ ቋንቋውን ይቀይሩ—ሙሉ ገጹ እና AI ረዳቱ ወዲያውኑ ይቀየራሉ።",
      },
    ],
    faqEyebrow: "የተለመዱ ጥያቄዎች",
    faqTitle: "በተደጋጋሚ የሚጠየቁ ጥያቄዎች",
    faqs: [
      {
        q: "HerShield ን ለመጠቀም መለያ መፍጠር አለብኝ?",
        a: "አይደለም። የእንግዳ ሁነታ ያለ መለያ ወዲያውኑ ይሰራል። እድገትዎን በተለያዩ መሳሪያዎች ለማስቀመጥ ከፈለጉ ብቻ መለያ መፍጠር ይችላሉ።",
      },
      {
        q: "HerShield የግል ታሪኬን እንዳጋራ ይጠይቀኛል?",
        a: "በፍጹም። HerShield ትምህርታዊ ብቻ ነው፤ ወጣቶች ያለ ስጋት እንዲለማመዱ ልቦለድ ገጸ-ባህሪያትን ይጠቀማል።",
      },
      {
        q: "HerShield ለማን ነው የተዘጋጀው?",
        a: "ለሴቶች፣ ለልጃገረዶች፣ ለወጣት ወንዶች እና ለወጣቶች ሁሉ የተዘጋጀ ሲሆን ሁሉም አጋር እንዲሆኑ ያበረታታል።",
      },
      {
        q: "የትኞቹ ቋንቋዎች ይደገፋሉ?",
        a: "English፣ አማርኛ እና Afaan Oromoo በመላው መድረኩ እና በAI ረዳቱ ይደገፋሉ።",
      },
      {
        q: "HerShield የአደጋ ጊዜ ወይም የሕክምና አገልግሎት ይሰጣል?",
        a: "አይሰጥም። HerShield የመከላከል ትምህርት መድረክ ነው። በአስቸኳይ አደጋ ላይ ከሆኑ እባክዎ የአካባቢዎን የአደጋ ጊዜ አገልግሎት ያግኙ።",
      },
    ],
    chooseRespectTitle: "ክብርን ይምረጡ (Choose Respect)",
    chooseRespectSubtitle:
      "በይነተገናኝ መንገድ ላይ እየተጓዙ ይማሩ፣ ይወስኑ እና ጉዳትን ይከላከሉ። የፆታ እኩልነትን፣ ዲጂታል ፈቃድን እና የአጋርነት ምርጫዎችን ይለማመዱ።",
  },
  om: {
    aboutExtended: [
      "BRUH-ENAT Women's Tech Innovation Hackathon 2026 (Track 02: Ittisa GBV fi Hubannoo Cimsuu) tiif kan hojjetame HerShield, miidhaa beekuu qofa osoo hin taane yeroo muddatu akkamitti nagaan tarkaanfii akka fudhatamu barsiisa.",
      "Dubartoota, shamarran, dargaggoota dhiiraa fi dargaggoota hundaaf kan qophaa'e HerShield, rakkoolee dijitaalaa fi mooraa barnootaa—kan akka doorsisa garee haasaa, dirqisiisuu jecha iccitii, fi dhiibbaa hiriyaa—shaakala hirmaachisaa ta'een dhiyeessa.",
    ],
    aboutHighlights: [
      "Iccitiin 100% kan eegame fi Haala Keessummaan kan hojjetu",
      "Seenaa asoosamaa muuxannoo dhuunfaa hin gaafanne",
      "Afaanota sadiin: English, አማርኛ fi Afaan Oromoo",
    ],
    aboutPillars: [
      { label: "Amala Miidhaa Adda Baasuu", href: "/prevention-cycle" },
      { label: "Hayyama fi Mirga Dijitaalaa Barachuu", href: "/resources" },
      { label: "Ergamoota Barnootaa Taphachuu", href: "/missions" },
      { label: "Deeggartuu Dammaqaa Ta'uu", href: "/ally-mode" },
      { label: "Deeggarsa fi Qabeenya Argachuu", href: "/resources" },
    ],
    whatEyebrow: "MAAL HOJJETA HERSHIELD",
    whatCards: [
      {
        title: "Miidhaa Saalaa Teeknooloojiin Deeggarame Dhaaba",
        desc: "Dargaggoonni cyberstalking, suuraa hayyama malee qooduu, dirqisiisuu jecha iccitii fi doorsisa garee haasaa osoo hin babal'atin akka adda baasan barsiisa.",
        bullets: [
          "Suuraa hayyama malee qooduu ittisuu",
          "Dirqisiisuu dijitaalaa fi hordoffii bakkaa hubachuu",
          "Herrega sobaa fi fakkeessuu mormuu",
        ],
      },
      {
        title: "Deeggartoota Nageenya Qaban Ijaara",
        desc: "Dargaggoonni dhiiraa fi shamarran dhiibbaa hiriyaa tasgabbiidhaan akka mormanii fi hiriyoota miidhaman to'annoo osoo hin fudhatin akka deeggaran gargaara.",
        bullets: [
          "Deebii tasgabbaa'aa waldhabdee hin hammeessine",
          "Nama miidhame komachuu malee dhaggeeffachuu",
          "Deeggarsa hayyama irratti hundaa'e",
        ],
      },
      {
        title: "Gargaaraa AI fi Humna Dijitaalaa",
        desc: "Gargaaraa AI barnootaa, sakatta'iinsa nageenya dijitaalaa qabxii 7 qabuu fi xiinxala dhugaa waan itti aansee shaakaluu qabdu siif gorsu walitti fida.",
        bullets: [
          "Gaaffii fi deebii battalaa afaanota 3n",
          "Sakatta'iinsa jecha iccitii, 2FA fi iccitii",
          "Guddina dandeettii SQLite keessatti galmaa'e",
        ],
      },
    ],
    howEyebrow: "AKKAMITTI HOJJETA",
    howTitle: "Haalawwan Dhugaa Shaakaluun Baradhu",
    howSteps: [
      {
        step: "01",
        title: "Iddoowwan Asoosamaa Seeni",
        desc: "Magaalaa HerShield, Choose Respect, ykn ergamoota garee haasaa haala mooraa fi toora interneetii irraa fudhataman seeni.",
        href: "/game",
      },
      {
        step: "02",
        title: "Filannoo Deeggartuu Godhi",
        desc: "Dhiibbaa hiriyaa, gaaffii jecha iccitii ykn doorsisa toora interneetiif nama kamiyyuu balaa keessa osoo hin galchin akkamitti akka deebistu murteessi.",
        href: "/missions",
      },
      {
        step: "03",
        title: "Bu'aa fi Filannoo Nageenyaa Ilaali",
        desc: "Murtoon hundi eenyu akka miidhamu, balaan maal akka ta'e fi akkamitti fedhii nama sanaatiin deeggaruun akka danda'amu ibsa.",
        href: "/prevention-cycle",
      },
      {
        step: "04",
        title: "Amala Gaarii Safaramu Ijaari",
        desc: "Guddina dandeettii kee hayyama, gara-laafina, tasgabbii fi nageenya dijitaalaa irratti hordofi.",
        href: "/dashboard",
      },
    ],
    exploreLabel: "Qoradhu",
    pathCards: {
      chooseRespectTitle: "Kabaja Filadhu (Choose Respect)",
      chooseRespectDesc: "Tapha daandii hirmaachisaa.",
      cityDesc: "Addunyaa dijitaalaa 3D nagaa qoradhu.",
      safetyDesc: "Iccitii kee toora interneetii eegi.",
      allyDesc: "Namootaaf dhaabbadhuu deeggari.",
    },
    privacyEyebrow: "NAGEENYA FI HAMMATAMAA TA'UUF KAN IJAARAME",
    privacyTitle: "Iccitiin Dursa Qaba & Hundaaf Banaa Dha",
    privacyCards: [
      {
        title: "Haala Keessummaa & Odeeffannoo Dhuunfaa Malee",
        desc: "Herrega osoo hin uumin ergamoota, taphoota fi meeshaalee AI hunda fayyadami. Seenaa dhuunfaa kee akka qooddu hin gaafannu.",
      },
      {
        title: "Bahiinsa Ariifataa (Esc)",
        desc: "Yeroo barbaaddetti Esc tuqi ykn qabduu gubbaa cuqaasuun battalumatti gara fuula biraatti bahi.",
      },
      {
        title: "English • አማርኛ • Afaan Oromoo",
        desc: "Fuula kamiyyuu irratti afaan jijjiiri—fuulli hundii fi Gargaaraan AI battalumatti jijjiiramu.",
      },
    ],
    faqEyebrow: "GAAFFILEE YEROO HEDDUU GAAFATAMAN",
    faqTitle: "Gaaffilee Yeroo Baay'ee Gaafataman",
    faqs: [
      {
        q: "HerShield fayyadamuuf herrega uumuu nan qabaa?",
        a: "Lakki. Haalli Keessummaa herrega malee battalumatti hojjeta. Guddina kee meeshaa biraa irratti kuusuu yoo barbaadde qofa herrega uumuu dandeessa.",
      },
      {
        q: "HerShield muuxannoo dhuunfaa koo akkan qoodu na gaafataa?",
        a: "Gonkumaa. HerShield barnootaa qofa dha; dargaggoonni nagaan akka shaakalaniif namoota asoosamaa fayyadama.",
      },
      {
        q: "HerShield eenyuuf ijaarame?",
        a: "Dubartoota, shamarran, dargaggoota dhiiraa fi dargaggoota hundaaf kan qophaa'e yoo ta'u, hundi isaanii deeggartuu gaarii akka ta'an jajjabeessa.",
      },
      {
        q: "Afaanota kamtu deeggarama?",
        a: "English, አማርኛ fi Afaan Oromoo waltajjii guutuu fi Gargaaraa AI keessatti ni deeggaramu.",
      },
      {
        q: "HerShield tajaajila hatattamaa ykn gorsaa ni kennaa?",
        a: "Lakki. HerShield waltajjii barnoota ittisaati. Yoo balaa hatattamaa keessa jirta ta'e tajaajila hatattamaa naannoo keetii qunnami.",
      },
    ],
    chooseRespectTitle: "Kabaja Filadhu (Choose Respect)",
    chooseRespectSubtitle:
      "Daandii hirmaachisaa irratti baradhu, murteessi, miidhaas ittisi. Walqixxummaa saalaa, hayyama dijitaalaa fi filannoo deeggartuu shaakali.",
  },
};
