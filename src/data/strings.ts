export interface TranslationStrings {
  appName: string;
  appSubtitle: string;
  langToggleLabel: string;
  searchPlaceholder: string;
  
  // Navigation
  navLibrary: string;
  navIqTest: string;
  navBlog: string;
  navAbout: string;
  navContact: string;

  // Pages
  homeHeroTitle: string;
  homeHeroSub: string;
  homeHeroDesc: string;
  homeCatHeader: string;
  homeLatestHeader: string;
  homeIqBannerTitle: string;
  homeIqBannerText: string;
  homeIqBannerBtn: string;
  viewAllPrompts: string;

  // Filter & Search
  filterAll: string;
  filterCategory: string;
  filterTool: string;
  filterDifficulty: string;
  filterSort: string;
  sortNewest: string;
  sortOldest: string;
  noPromptsFound: string;
  clearFilters: string;

  // Prompt details
  promptTitleLabel: string;
  copyBtn: string;
  copiedSuccess: string;
  noteLabel: string;
  howToUseTitle: string;
  bestToolTitle: string;
  exampleOutputTitle: string;
  variationsTitle: string;
  tagsTitle: string;
  relatedPromptsTitle: string;
  difficultyLabel: string;
  dateAddedLabel: string;
  visitToolBtn: string;

  // Categories Details
  promptsInCategory: string;

  // IQ Test
  iqTitle: string;
  iqSubtitle: string;
  iqWarning: string;
  iqStartBtn: string;
  iqQuestionProgress: string;
  iqNextBtn: string;
  iqSubmitBtn: string;
  iqScoreCardTitle: string;
  iqScoreBand: string;
  iqShareBtn: string;
  iqShareSuccess: string;
  iqDisclaimer: string;
  iqRetakeBtn: string;

  // Blog
  blogTitle: string;
  blogSubtitle: string;
  readMore: string;
  byAdmin: string;
  publishedOn: string;

  // Static Pages & Contact Details
  contactTitle: string;
  contactSubtitle: string;
  contactName: string;
  contactEmail: string;
  contactMessage: string;
  contactSubmit: string;
  contactMailtoSuccess: string;
  contactInfoSection: string;

  // Footer & Legal links
  footerText: string;
  footerRights: string;
  footerTerms: string;
  footerPrivacy: string;

  // New keys for Prompt of the Day, Auth, Saved prompts, collections, history
  promptOfTheDay: string;
  randomPromptSubtitle: string;
  viewPromptDetails: string;
  authTitle: string;
  authSubtitle: string;
  signInWithGoogle: string;
  signOut: string;
  myProfile: string;
  mySavedPrompts: string;
  myPromptHistory: string;
  myCollections: string;
  createCollectionBtn: string;
  collectionNamePlaceholder: string;
  promptSavesEmpty: string;
  promptHistoryEmpty: string;
  collectionsEmpty: string;
  addToCollection: string;
  removeFromCollection: string;
  saveToProfile: string;
  savedToProfile: string;
  createCollectionTitle: string;
  cancelBtn: string;
  createBtn: string;
  allSavesPlural: string;
  historyTitle: string;
  colNameLabel: string;
}

export const strings: Record<'ar' | 'en', TranslationStrings> = {
  ar: {
    appName: "مَخْزَن الأوامر الذكية",
    appSubtitle: "مكتبة منسقة لأفضل الأوامر الجاهزة لمختلف تقنيات الذكاء الاصطناعي مع اختبار ذكاء مميز.",
    langToggleLabel: "EN",
    searchPlaceholder: "ابحث عن أوامر الذكاء الاصطناعي... (مثال: البرمجة، كتابة، صور)",
    
    navLibrary: "مكتبة الأوامر",
    navIqTest: "اختبار الذكاء IQ",
    navBlog: "المدونة والدروس",
    navAbout: "من نحن",
    navContact: "اتصل بنا",

    homeHeroTitle: "أتقن التعامل مع الذكاء الاصطناعي بنقرة واحدة",
    homeHeroSub: "مخزن منسق لأفضل الأوامر (Prompts) الجاهزة والمجربة.",
    homeHeroDesc: "انسخ الأوامر المثالية لتوليد الصور والكتابة والبرمجة والتعلم بنقرة واحدة سريعة. يدوية الصنع وتناسب مختلف الأدوات.",
    homeCatHeader: "تصفح حسب فئات الأوامر",
    homeLatestHeader: "أحدث الأوامر المضافة",
    homeIqBannerTitle: "تحدَّ قدراتك الذهنية!",
    homeIqBannerText: "جرب اختبار الذكاء الترفيهي الأصلي المكون من 20 سؤالاً логиكياً ونمطيًا لقياس مهاراتك بشكل ممتع وسريع.",
    homeIqBannerBtn: "ابدأ اختبار الذكاء الآن ➔",
    viewAllPrompts: "عرض جميع الأوامر المتاحة",

    filterAll: "الكل",
    filterCategory: "الفئة",
    filterTool: "الأداة الموصى بها",
    filterDifficulty: "مستوى الصعوبة",
    filterSort: "ترتيب حسب",
    sortNewest: "الأحدث أولاً",
    sortOldest: "الأقدم أولاً",
    noPromptsFound: "لم نجد أي أوامر تطابق مرشحات البحث الحالية.",
    clearFilters: "إعادة تعيين المرشحات",

    promptTitleLabel: "تفاصيل الأمر",
    copyBtn: "نسخ الأمر",
    copiedSuccess: "تم النسخ بنجاح! ✓",
    noteLabel: "تنبيه للاستخدام:",
    howToUseTitle: "طريقة الاستخدام الأمثل",
    bestToolTitle: "لماذا هذه الأداة هي الأفضل؟",
    exampleOutputTitle: "نموذج من النتيجة المتوقعة",
    variationsTitle: "صيغ وتعديلات بديلة للأمر",
    tagsTitle: "الوسوم المرتبطة",
    relatedPromptsTitle: "أوامر ذات صلة قد تهمك",
    difficultyLabel: "الصعوبة:",
    dateAddedLabel: "تاريخ الإضافة:",
    visitToolBtn: "افتح الأداة الموصى بها ➔",

    promptsInCategory: "الأوامر المتاحة في هذه الفئة:",

    iqTitle: "اختبار الذكاء الكلاسيكي والمنطقي",
    iqSubtitle: "تحدَّ تفكيرك المنطقي من خلال 20 سؤالاً ترفيهياً تم إعدادها بعناية.",
    iqWarning: "ملاحظة: هذا الاختبار مخصص للتسلية والترفيه فقط وهو ليس تقييماً سريرياً معتمداً من الناحية العلمية.",
    iqStartBtn: "تجهّز، وابدأ الاختبار ➔",
    iqQuestionProgress: "السؤال {current} من أصل {total}",
    iqNextBtn: "السؤال التالي ➔",
    iqSubmitBtn: "عرض تقرير النتيجة 📊",
    iqScoreCardTitle: "تقرير معدلك الذهني المتوقع",
    iqScoreBand: "النطاق التصنيفي:",
    iqShareBtn: "مشاركة تقرير نتيجتك",
    iqShareSuccess: "تم نسخ خلاصة النتيجة إلى حافظتك! شاركها مع أصدقائك. ✓",
    iqDisclaimer: "تنبيه إخلاء المسؤولية: هذا الاختبار تم إنتاجه وتصميمه لأغراض ترفيهية وتعليمية فقط. النتائج لا تعبّر عن تقييمات ذكاء مهنية أو طبية رسمية.",
    iqRetakeBtn: "إعادة الاختبار من جديد ↺",

    blogTitle: "المدونة والنصائح الاحترافية",
    blogSubtitle: "تعلّم معنا كيفية صياغة وتوجيه النماذج اللغوية العملاقة ومولدات الصور للحصول على نتائج مبهرة.",
    readMore: "اقرأ المقال كاملاً ➔",
    byAdmin: "بواسطة فريق العمل",
    publishedOn: "نُشر في:",

    contactTitle: "اتصل بنا وشكّل مجتمعنا",
    contactSubtitle: "هل لديك فكرة أو أمر مخصص ترغب في إضافته؟ أو تحتاج لمساعدة؟ راسلنا وسنتواصل معك.",
    contactName: "الاسم الكامل",
    contactEmail: "بريدك الإلكتروني",
    contactMessage: "تفاصيل رسالتك أو اقتراحك",
    contactSubmit: "إرسال عبر البريد الإلكتروني ➔",
    contactMailtoSuccess: "سيتم فتح تطبيق البريد الخاص بك لإرسال الرسالة. شكراً لتواصلك معنا!",
    contactInfoSection: "معلومات الاتصال المباشر",

    footerText: "مخزن الأوامر هو مكتبة مفتوحة ومجانية تهدف لتمكين المستخدمين من إتقان توجيه نماذج الذكاء الاصطناعي.",
    footerRights: "جميع الحقوق محفوظة © 2026. تم البناء بروح وتصميم نيو-بروتاليست المميز.",
    footerTerms: "شروط الاستخدام والأحكام",
    footerPrivacy: "سياسة الخصوصية وملفات التعريف",
    promptOfTheDay: "أمر اليوم المميز 🌟",
    randomPromptSubtitle: "أمر مذهل وعشوائي تم اختياره اليوم لتحفيز وتحرير إبداعك.",
    viewPromptDetails: "عرض التفاصيل الكاملة للأمر ➔",
    authTitle: "انضم إلى مجتمع المحفزات المميّز",
    authSubtitle: "سجّل دخولك الآن لحفظ الأوامر المفضلة في ملفك الشخصي وتنظيمها في مجموعات خاصة بك.",
    signInWithGoogle: "تسجيل الدخول باستخدام حساب Google 🚀",
    signOut: "تسجيل الخروج",
    myProfile: "ملفي الشخصي",
    mySavedPrompts: "الأوامر المحفوظة",
    myPromptHistory: "سجل الأوامر المنسوخة",
    myCollections: "مجموعاتك الخاصة (Collections)",
    createCollectionBtn: "إنشاء مجموعة جديدة 📂",
    collectionNamePlaceholder: "اسم المجموعة (مثل: أدوات البرمجة، مولدات الصور)",
    promptSavesEmpty: "لم تقم بحفظ أي أوامر في المفضلة بعد. تصفَّح المكتبة واحفظ بعض الأوامر المميّزة!",
    promptHistoryEmpty: "سجل نسخ الأوامر فارغ حالياً. بمجرد نسخ أي أمر سيظهر هنا تلقائياً.",
    collectionsEmpty: "لا توجد مجموعات مخصصة تملكها حالياً. أنشئ مجموعة ونظِّم أوامرك المفضلة!",
    addToCollection: "إضافة إلى المجموعة",
    removeFromCollection: "إزالة من المجموعة",
    saveToProfile: "حفظ في المفضلة",
    savedToProfile: "تم الحفظ بمفضلتك ✓",
    createCollectionTitle: "إنشاء مجموعة مخصصة جديدة",
    cancelBtn: "إلغاء",
    createBtn: "إنشاء الآن",
    allSavesPlural: "أوامر محفوظة",
    historyTitle: "سجل النسخ",
    colNameLabel: "اسم المجموعة"
  },
  en: {
    appName: "AI Prompt Vault",
    appSubtitle: "A hand-curated library of premium, verified AI prompts for everyday use with an original IQ test.",
    langToggleLabel: "ع",
    searchPlaceholder: "Search AI prompts... (e.g. coding, midjourney, blogging)",
    
    navLibrary: "Prompt Library",
    navIqTest: "IQ Test",
    navBlog: "Blog & Guides",
    navAbout: "About Us",
    navContact: "Contact",

    homeHeroTitle: "Master AI with Single-Click Premium Prompts",
    homeHeroSub: "A curated warehouse of battle-tested, copy-paste-ready AI prompts.",
    homeHeroDesc: "Stop guessing. Get highly optimized prompts for beautiful images, professional writing, efficient coding, and smarter studying. Human-crafted for your favorite tools.",
    homeCatHeader: "Browse by Prompt Category",
    homeLatestHeader: "Latest Added Prompts",
    homeIqBannerTitle: "Test Your Mind & Logic!",
    homeIqBannerText: "Try our original 20-question logical and spatial sequence test to measure your mental visual pattern skills in a fun, snappy way.",
    homeIqBannerBtn: "Start the IQ Test Now ➔",
    viewAllPrompts: "View All Prompts",

    filterAll: "All",
    filterCategory: "Category",
    filterTool: "Recommended Tool",
    filterDifficulty: "Difficulty",
    filterSort: "Sort By",
    sortNewest: "Newest First",
    sortOldest: "Oldest First",
    noPromptsFound: "No prompts found matching your current filter choices.",
    clearFilters: "Clear All Filters",

    promptTitleLabel: "Prompt Details",
    copyBtn: "Copy Prompt",
    copiedSuccess: "Copied successfully! ✓",
    noteLabel: "Usage Note:",
    howToUseTitle: "How to Use This Prompt",
    bestToolTitle: "Why this is the Best Tool?",
    exampleOutputTitle: "Expected Output Example",
    variationsTitle: "Prompt Variations & Adjustments",
    tagsTitle: "Related Tags",
    relatedPromptsTitle: "Other Prompts You Might Like",
    difficultyLabel: "Difficulty:",
    dateAddedLabel: "Date Added:",
    visitToolBtn: "Open Recommended Tool ➔",

    promptsInCategory: "Prompts under this category:",

    iqTitle: "Classic Logic & Pattern IQ Test",
    iqSubtitle: "Challenge your abstract reasoning abilities with 20 carefully crafted original questions.",
    iqWarning: "Note: This test is designed exclusively for educational entertainment and amusement. It is not a scientifically validated assessment.",
    iqStartBtn: "Get Ready & Start Test ➔",
    iqQuestionProgress: "Question {current} of {total}",
    iqNextBtn: "Next Question ➔",
    iqSubmitBtn: "Show My IQ Result 📊",
    iqScoreCardTitle: "Estimated Mental Rating Report",
    iqScoreBand: "Classification Band:",
    iqShareBtn: "Share Your Score",
    iqShareSuccess: "Your score summary has been copied to your clipboard! Share it with friends. ✓",
    iqDisclaimer: "Disclaimer: This assessment was designed solely for recreational purposes. The results do not constitute professional, clinical, or medical IQ ratings.",
    iqRetakeBtn: "Retake IQ Test ↺",

    blogTitle: "AI Mastery Blog & Guides",
    blogSubtitle: "Learn tips, tricks, and deep secrets on how to talk to LLMs and prompt image diffusion engines to unlock magical results.",
    readMore: "View Full Guide ➔",
    byAdmin: "By AI Vault Team",
    publishedOn: "Published on:",

    contactTitle: "Contact Us & Join the Vault",
    contactSubtitle: "Have an outstanding custom prompt you compiled? Encountered an issue? Drop us a lines and we will respond ASAP.",
    contactName: "Full Name",
    contactEmail: "Email Address",
    contactMessage: "Your message details or template request",
    contactSubmit: "Send via Email ➔",
    contactMailtoSuccess: "Your native email application will launch to send your details. Thanks for getting in touch!",
    contactInfoSection: "Direct Contact Information",

    footerText: "AI Prompt Vault is a completely free, open archive aimed at elevating human-AI interaction with copy-ready instructions.",
    footerRights: "All Rights Reserved © 2026. Built with a distinctive, crafted Neo-Brutalist design philosophy.",
    footerTerms: "Terms of Use",
    footerPrivacy: "Privacy Policy",
    promptOfTheDay: "Prompt of the Day 🌟",
    randomPromptSubtitle: "An outstanding randomly selected prompt of the day to spark and unlock your creative energy.",
    viewPromptDetails: "View Full Prompt Details ➔",
    authTitle: "Join the Exclusive Prompt Community",
    authSubtitle: "Sign in securely now to save your favorite prompts onto your profile and organize them into custom collections.",
    signInWithGoogle: "Sign In with Google 🚀",
    signOut: "Sign Out",
    myProfile: "My Profile",
    mySavedPrompts: "Saved Prompts",
    myPromptHistory: "Prompt History",
    myCollections: "Your Collections",
    createCollectionBtn: "Create New Collection 📂",
    collectionNamePlaceholder: "Collection name (e.g. Code Tools, Image Prompts)",
    promptSavesEmpty: "You haven't saved any prompts yet! Browse the library and bookmark some of your favorites.",
    promptHistoryEmpty: "Your copy history is currently empty. Copying any prompt will add it here automatically.",
    collectionsEmpty: "You haven't created any custom collections yet. Set up one now to organize your bookmarked prompts!",
    addToCollection: "Add to Collection",
    removeFromCollection: "Remove from Collection",
    saveToProfile: "Save to Favorites",
    savedToProfile: "Saved ✓",
    createCollectionTitle: "Create New Custom Collection",
    cancelBtn: "Cancel",
    createBtn: "Create Now",
    allSavesPlural: "saved prompts",
    historyTitle: "Copy History",
    colNameLabel: "Collection Name"
  }
};
