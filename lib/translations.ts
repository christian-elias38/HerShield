export type Lang = "en" | "am" | "om";

export const LANGUAGE_LABELS: Record<Lang, { name: string; native: string }> = {
  en: { name: "English", native: "English" },
  am: { name: "Amharic", native: "አማርኛ" },
  om: { name: "Afaan Oromo", native: "Afaan Oromoo" },
};

export interface Translations {
  brand: string;
  tagline: string;
  quickExit: string;
  quickExitNote: string;
  nav: {
    dashboard: string;
    missions: string;
    game: string;
    analytics: string;
    preventionCycle: string;
    aiAssistant: string;
    digitalSafety: string;
    allyMode: string;
    resources: string;
    profile: string;
    settings: string;
    signIn: string;
    createAccount: string;
    signOut: string;
    guestMode: string;
  };
  landing: {
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    exploreBtn: string;
    enterCityBtn: string;
    safetyBtn: string;
    createAccountBtn: string;
    whyTitle: string;
    whyBody: string;
    pillarsTitle: string;
    privacyFooter: string;
    eduFooter: string;
  };
  dashboard: {
    welcome: string;
    subtitle: string;
    emptyAnalytics: string;
    startFirstMission: string;
    recommendedNext: string;
  };
  stats: {
    completedMissions: string;
    learningPoints: string;
    skillsPracticed: string;
    learningProgress: string;
    scenarioAccuracy: string;
    learningStreak: string;
    days: string;
  };
  charts: {
    weeklyActivity: string;
    skillsProgress: string;
    missionCompletion: string;
    performanceTrend: string;
    completed: string;
    pending: string;
    timeframeWeek: string;
    timeframeMonth: string;
    timeframeAll: string;
  };
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    languagePref: string;
    rememberMe: string;
    forgotPassword: string;
    termsLabel: string;
    signInBtn: string;
    registerBtn: string;
    continueGuest: string;
    noAccount: string;
    haveAccount: string;
  };
  ai: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    clearChat: string;
    newChat: string;
    copy: string;
    copied: string;
    retry: string;
    fallbackBanner: string;
    liveBanner: string;
    privacyNote: string;
    typing: string;
  };
  common: {
    loading: string;
    errorGeneric: string;
    save: string;
    saved: string;
    back: string;
    playNow: string;
    start: string;
    complete: string;
    searchPlaceholder: string;
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    brand: "HerShield",
    tagline: "From Awareness to Action. From Reaction to Prevention.",
    quickExit: "Quick Exit (Esc)",
    quickExitNote: "Quick exit takes you to a neutral page immediately. It does not erase browser history.",
    nav: {
      dashboard: "Dashboard",
      missions: "Missions",
      game: "HerShield City",
      analytics: "Analytics",
      preventionCycle: "Prevention Cycle",
      aiAssistant: "AI Assistant",
      digitalSafety: "Digital Safety",
      allyMode: "Ally Mode",
      resources: "Resources",
      profile: "Profile",
      settings: "Settings",
      signIn: "Sign In",
      createAccount: "Create Account",
      signOut: "Sign Out",
      guestMode: "Guest Mode",
    },
    landing: {
      eyebrow: "BRUH-ENAT WOMEN'S TECH INNOVATION HACKATHON 2026 • TRACK 02",
      heroTitle: "Play the Change. Stop the Harm. Protect Each Other.",
      heroSubtitle:
        "An interactive, privacy-first platform where young people practice recognizing technology-facilitated gender-based violence, respecting consent, and supporting peers safely.",
      exploreBtn: "Explore HerShield",
      enterCityBtn: "Enter HerShield City",
      safetyBtn: "Learn Digital Safety",
      createAccountBtn: "Create Account",
      whyTitle: "From Awareness to Action",
      whyBody:
        "Reading a pamphlet rarely changes how we respond when a friend pressures us in a group chat. Practicing the moment does. HerShield combines an interactive 3D city, branching missions, a multilingual AI assistant, and real skill analytics.",
      pillarsTitle: "Everything inside HerShield",
      privacyFooter:
        "Privacy First: Guest mode works without an account. We never ask users to disclose personal experiences of GBV.",
      eduFooter:
        "HerShield is educational and does not provide emergency, medical, or legal services. All game characters and scenarios are fictional.",
    },
    dashboard: {
      welcome: "Your Learning Dashboard",
      subtitle: "Track real mission completions, skill mastery, and personalized next steps.",
      emptyAnalytics: "Your learning journey starts here. Complete your first mission to see your progress.",
      startFirstMission: "Start your first mission",
      recommendedNext: "Recommended for you",
    },
    stats: {
      completedMissions: "Completed Missions",
      learningPoints: "Learning Points",
      skillsPracticed: "Prevention Skills Practiced",
      learningProgress: "Learning Progress",
      scenarioAccuracy: "Scenario Accuracy",
      learningStreak: "Learning Streak",
      days: "days",
    },
    charts: {
      weeklyActivity: "Weekly Learning Activity",
      skillsProgress: "Prevention Skills Progress",
      missionCompletion: "Mission Completion",
      performanceTrend: "Learning Performance Trend",
      completed: "Completed",
      pending: "Pending",
      timeframeWeek: "7 Days",
      timeframeMonth: "30 Days",
      timeframeAll: "All Time",
    },
    auth: {
      loginTitle: "Welcome back to HerShield",
      loginSubtitle: "Sign in to sync your learning progress across sessions.",
      registerTitle: "Create your HerShield account",
      registerSubtitle: "No personal experiences required. Your privacy comes first.",
      fullName: "Full name",
      email: "Email address",
      password: "Password",
      confirmPassword: "Confirm password",
      languagePref: "Preferred language",
      rememberMe: "Keep me signed in on this device",
      forgotPassword: "Forgot password?",
      termsLabel: "I understand HerShield is an educational platform and agree to the privacy notice.",
      signInBtn: "Sign In",
      registerBtn: "Create Account",
      continueGuest: "Continue in Guest Mode",
      noAccount: "New to HerShield?",
      haveAccount: "Already have an account?",
    },
    ai: {
      title: "HerShield AI Assistant",
      subtitle: "Ask about GBV prevention, digital rights, online safety, or general educational topics.",
      placeholder: "Ask any question in English, አማርኛ, or Afaan Oromoo...",
      send: "Send",
      clearChat: "Clear chat",
      newChat: "New conversation",
      copy: "Copy",
      copied: "Copied",
      retry: "Retry",
      fallbackBanner: "Demo Fallback Mode: No external LLM API key is configured. Responses below are generated by HerShield's built-in educational fallback engine, not a live external LLM.",
      liveBanner: "Connected to live server-side AI endpoint. Your selected language is applied automatically.",
      privacyNote: "Conversations are not stored in the database by default. Never share sensitive personal details.",
      typing: "Thinking...",
    },
    common: {
      loading: "Loading...",
      errorGeneric: "Something went wrong. Please try again.",
      save: "Save changes",
      saved: "Saved",
      back: "Back",
      playNow: "Play now",
      start: "Start",
      complete: "Complete",
      searchPlaceholder: "Search missions, skills, resources...",
    },
  },
  am: {
    brand: "HerShield",
    tagline: "ከግንዛቤ ወደ ተግባር። ከምላሽ ወደ መከላከል።",
    quickExit: "ፈጣን መውጫ (Esc)",
    quickExitNote: "ፈጣን መውጫ ወዲያውኑ ወደ ሌላ ገጽ ይወስድዎታል። የአሳሽ ታሪክን አያጠፋም።",
    nav: {
      dashboard: "ዳሽቦርድ",
      missions: "ተልዕኮዎች",
      game: "HerShield ከተማ",
      analytics: "ትንታኔ",
      preventionCycle: "የመከላከል ዑደት",
      aiAssistant: "AI ረዳት",
      digitalSafety: "ዲጂታል ደህንነት",
      allyMode: "የአጋር ሁነታ",
      resources: "መረጃዎች",
      profile: "መገለጫ",
      settings: "ቅንብሮች",
      signIn: "ግባ",
      createAccount: "መለያ ፍጠር",
      signOut: "ውጣ",
      guestMode: "የእንግዳ ሁነታ",
    },
    landing: {
      eyebrow: "BRUH-ENAT የሴቶች ቴክ ፈጠራ ሃካቶን 2026 • ትራክ 02",
      heroTitle: "ለውጡን ይጫወቱ። ጉዳቱን ያቁሙ። እርስ በርስ ይጠባበቁ።",
      heroSubtitle:
        "ወጣቶች በቴክኖሎጂ የሚፈጸም የፆታ ጥቃትን መለየት፣ ፈቃድን ማክበር እና ጓደኞቻቸውን በደህንነት መደገፍ የሚለማመዱበት መድረክ።",
      exploreBtn: "HerShield ን ያስሱ",
      enterCityBtn: "HerShield ከተማ ይግቡ",
      safetyBtn: "ዲጂታል ደህንነት ይማሩ",
      createAccountBtn: "መለያ ይፍጠሩ",
      whyTitle: "ከግንዛቤ ወደ ተግባር",
      whyBody:
        "በቡድን ውይይት ውስጥ ጓደኛችን ሲጫነን ምን ማድረግ እንዳለብን ማንበብ ብቻውን በቂ አይደለም። ሁኔታውን መለማመድ ያስፈልጋል።",
      pillarsTitle: "በHerShield ውስጥ ያሉ ዋና ዋና ክፍሎች",
      privacyFooter: "ግላዊነት ቅድሚያ ይሰጠዋል፦ ያለ መለያ መጠቀም ይቻላል። የግል ታሪክዎን እንዲያጋሩ አንጠይቅም።",
      eduFooter: "HerShield ትምህርታዊ መድረክ ነው፤ የአደጋ ጊዜ ወይም የሕግ አገልግሎት አይሰጥም።",
    },
    dashboard: {
      welcome: "የመማሪያ ዳሽቦርድዎ",
      subtitle: "የተጠናቀቁ ተልዕኮዎችን፣ የክህሎት እድገትን እና ቀጣይ ምክሮችን ይከታተሉ።",
      emptyAnalytics: "የመማሪያ ጉዞዎ እዚህ ይጀምራል። እድገትዎን ለማየት የመጀመሪያውን ተልዕኮ ያጠናቅቁ።",
      startFirstMission: "የመጀመሪያውን ተልዕኮ ጀምር",
      recommendedNext: "ለእርስዎ የተመከረ",
    },
    stats: {
      completedMissions: "የተጠናቀቁ ተልዕኮዎች",
      learningPoints: "የመማሪያ ነጥቦች",
      skillsPracticed: "የተለማመዱ ክህሎቶች",
      learningProgress: "የመማሪያ እድገት",
      scenarioAccuracy: "የውሳኔ ትክክለኛነት",
      learningStreak: "ተከታታይ ቀናት",
      days: "ቀናት",
    },
    charts: {
      weeklyActivity: "ሳምንታዊ የመማሪያ እንቅስቃሴ",
      skillsProgress: "የመከላከል ክህሎት እድገት",
      missionCompletion: "የተልዕኮ ማጠናቀቂያ",
      performanceTrend: "የውጤት ሂደት",
      completed: "የተጠናቀቁ",
      pending: "በመጠባበቅ ላይ",
      timeframeWeek: "7 ቀናት",
      timeframeMonth: "30 ቀናት",
      timeframeAll: "ሁሉም",
    },
    auth: {
      loginTitle: "ወደ HerShield እንኳን በደህና መጡ",
      loginSubtitle: "እድገትዎን ለማስቀመጥ በመለያዎ ይግቡ።",
      registerTitle: "የHerShield መለያ ይፍጠሩ",
      registerSubtitle: "የግል ታሪክ ማጋራት አያስፈልግም። ግላዊነትዎ ይጠበቃል።",
      fullName: "ሙሉ ስም",
      email: "ኢሜይል",
      password: "የይለፍ ቃል",
      confirmPassword: "የይለፍ ቃል ያረጋግጡ",
      languagePref: "የቋንቋ ምርጫ",
      rememberMe: "በዚህ መሳሪያ ላይ እንደገባሁ አቆየኝ",
      forgotPassword: "የይለፍ ቃል ረስተዋል?",
      termsLabel: "HerShield ትምህርታዊ መድረክ መሆኑን ተረድቻለሁ እና በግላዊነት ደንቡ እስማማለሁ።",
      signInBtn: "ግባ",
      registerBtn: "መለያ ፍጠር",
      continueGuest: "በእንግዳ ሁነታ ቀጥል",
      noAccount: "አዲስ ነዎት?",
      haveAccount: "መለያ አለዎት?",
    },
    ai: {
      title: "የHerShield AI ረዳት",
      subtitle: "ስለ ፆታ ጥቃት መከላከል፣ ዲጂታል መብቶች፣ ደህንነት ወይም ስለ ማንኛውም ትምህርታዊ ርዕስ ይጠይቁ።",
      placeholder: "ጥያቄዎን በአማርኛ፣ በEnglish ወይም በAfaan Oromoo ይጻፉ...",
      send: "ላክ",
      clearChat: "ውይይቱን አጽዳ",
      newChat: "አዲስ ውይይት",
      copy: "ቅዳ",
      copied: "ተቀድቷል",
      retry: "እንደገና ሞክር",
      fallbackBanner: "የማሳያ ሁነታ (Demo Fallback)፦ ውጫዊ የAI ቁልፍ ስላልተዋቀረ ምላሾቹ የሚመጡት ከHerShield ውስጣዊ ትምህርታዊ ስርዓት ነው።",
      liveBanner: "ከደህንነቱ የተጠበቀ የAI አገልግሎት ጋር ተገናኝቷል።",
      privacyNote: "ውይይቶች በነባሪነት በዳታቤዝ ውስጥ አይቀመጡም።",
      typing: "በማሰብ ላይ...",
    },
    common: {
      loading: "በመጫን ላይ...",
      errorGeneric: "ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።",
      save: "አስቀምጥ",
      saved: "ተቀምጧል",
      back: "ተመለስ",
      playNow: "አሁን ተጫወት",
      start: "ጀምር",
      complete: "አጠናቅቅ",
      searchPlaceholder: "ተልዕኮዎችን እና መረጃዎችን ይፈልጉ...",
    },
  },
  om: {
    brand: "HerShield",
    tagline: "Hubannoo irraa gara Gochaatti. Deebii irraa gara Ittisaatti.",
    quickExit: "Bahiinsa Ariifataa (Esc)",
    quickExitNote: "Bahiinsi ariifataan battalumatti fuula birootti si geessa. Seenaa biraawzarii hin haqu.",
    nav: {
      dashboard: "Daashboordii",
      missions: "Ergamoota",
      game: "Magaalaa HerShield",
      analytics: "Xiinxala",
      preventionCycle: "Marsaa Ittisaa",
      aiAssistant: "Gargaaraa AI",
      digitalSafety: "Nageenya Dijitaalaa",
      allyMode: "Haala Deeggartuu",
      resources: "Qabeenyawwan",
      profile: "Eenyummaa",
      settings: "Qindaa'ina",
      signIn: "Seeni",
      createAccount: "Herrega Uumi",
      signOut: "Bahi",
      guestMode: "Haala Keessummaa",
    },
    landing: {
      eyebrow: "BRUH-ENAT WOMEN'S TECH INNOVATION HACKATHON 2026 • TRACK 02",
      heroTitle: "Jijjiirama Taphadhu. Miidhaa Dhaabi. Wal Eegi.",
      heroSubtitle:
        "Waltajjii barnootaa dargaggoonni miidhaa saalaa teeknooloojiin deeggarame adda baasuu, hayyama kabajuu fi hiriyoota isaanii nagaan deeggaruu itti shaakalan.",
      exploreBtn: "HerShield Qoradhu",
      enterCityBtn: "Magaalaa HerShield Seeni",
      safetyBtn: "Nageenya Dijitaalaa Baradhu",
      createAccountBtn: "Herrega Uumi",
      whyTitle: "Hubannoo irraa gara Gochaatti",
      whyBody:
        "Yeroo gareen hiriyaa dhiibbaa nurratti godhu barreeffama dubbisuun qofti gahaa miti. Haala sana shaakaluun jijjiirama fida.",
      pillarsTitle: "Waan HerShield Keessa Jiru",
      privacyFooter: "Iccitiin Dursa Qaba: Herrega malee fayyadamuun ni danda'ama. Muuxannoo dhuunfaa akka qooddu hin gaafannu.",
      eduFooter: "HerShield tajaajila barnootaa qofa dha; tajaajila hatattamaa ykn seeraa hin kennu.",
    },
    dashboard: {
      welcome: "Daashboordii Barnootaa Kee",
      subtitle: "Ergamoota xumuraman, guddina dandeettii fi tarkaanfii itti aanu hordofi.",
      emptyAnalytics: "Imalli barnootaa kee asitti jalqaba. Guddina kee arguuf ergama jalqabaa xumuri.",
      startFirstMission: "Ergama jalqabaa jalqabi",
      recommendedNext: "Siif Kan Gorfame",
    },
    stats: {
      completedMissions: "Ergamoota Xumuraman",
      learningPoints: "Qabxii Barnootaa",
      skillsPracticed: "Dandeettii Shaakalaman",
      learningProgress: "Guddina Barnootaa",
      scenarioAccuracy: "Sirrummaa Murtoo",
      learningStreak: "Guyyoota Walitti Fufan",
      days: "guyyoota",
    },
    charts: {
      weeklyActivity: "Sochii Barnootaa Torbanii",
      skillsProgress: "Guddina Dandeettii Ittisaa",
      missionCompletion: "Xumura Ergamootaa",
      performanceTrend: "Adeemsa Qabxii",
      completed: "Xumurame",
      pending: "Eeggataa jira",
      timeframeWeek: "Guyyaa 7",
      timeframeMonth: "Guyyaa 30",
      timeframeAll: "Hunda",
    },
    auth: {
      loginTitle: "Baga gara HerShield nagaan dhufte",
      loginSubtitle: "Guddina kee kuusuuf herrega keetti seeni.",
      registerTitle: "Herrega HerShield uumi",
      registerSubtitle: "Muuxannoo dhuunfaa qooduun hin barbaachisu. Iccitiin kee ni eegama.",
      fullName: "Maqaa guutuu",
      email: "Teessoo imeelii",
      password: "Jecha iccitii",
      confirmPassword: "Jecha iccitii mirkaneessi",
      languagePref: "Afaan filatame",
      rememberMe: "Meeshaa kanarratti na yaadadhu",
      forgotPassword: "Jecha iccitii irraanfattee?",
      termsLabel: "HerShield waltajjii barnootaa ta'uu hubadhee imaammata iccitii waliin walii galeera.",
      signInBtn: "Seeni",
      registerBtn: "Herrega Uumi",
      continueGuest: "Haala Keessummaatiin Itti Fufi",
      noAccount: "HerShield irratti haaraa dhaa?",
      haveAccount: "Kanaan dura herrega qabdaa?",
    },
    ai: {
      title: "Gargaaraa AI HerShield",
      subtitle: "Waa'ee ittisaa GBV, mirga dijitaalaa, nageenya toora interneetii ykn barnoota biroo gaafadhu.",
      placeholder: "Gaaffii kee Afaan Oromoo, English, ykn አማርኛ tiin barreessi...",
      send: "Ergi",
      clearChat: "Haasaa haqi",
      newChat: "Haasaa haaraa",
      copy: "Garagalchi",
      copied: "Garagalfameera",
      retry: "Irra deebi'i",
      fallbackBanner: "Haala Agarsiisaa (Demo Fallback): Furtuun API AI alaa waan hin qindaa'iniif deebiin kun sirna barnootaa keessoo HerShield irraa dhufa.",
      liveBanner: "Tajaajila AI nageenya qabu waliin walqabateera.",
      privacyNote: "Haasaan kuusaa keessatti hin kuufamu. Odeeffannoo dhuunfaa iccitii hin qoodin.",
      typing: "Yaadaa jira...",
    },
    common: {
      loading: "Fe'aa jira...",
      errorGeneric: "Dogoggorri uumameera. Irra deebi'ii yaali.",
      save: "Olkaa'i",
      saved: "Olkaa'ameera",
      back: "Deebi'i",
      playNow: "Amma taphadhu",
      start: "Jalqabi",
      complete: "Xumuri",
      searchPlaceholder: "Ergamoota, dandeettii barbaadi...",
    },
  },
};
