(() => {
  "use strict";

  /*
   * =========================================================
   * DIGITAL MARKETING SPECIALIST — ROLE PROFILE
   * =========================================================
   *
   * يحتوي الملف على:
   * 1. بيانات تخصص Digital Marketing Specialist.
   * 2. النصوص العربية والإنجليزية.
   * 3. مصادر التعلم والمنصات.
   * 4. الأدوات والمراجع والتطبيقات العملية.
   * 5. أمثلة يوم العمل Junior / Senior.
   * 6. تسجيل التخصص داخل RoleProfiles.
   *
   * =========================================================
   * DATA STRUCTURE
   * =========================================================
   */

  /* =========================================================
   * 1. DIGITAL MARKETING SPECIALIST DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [],

      facebook: [],

      instagram: [],

      tiktok: [],

      communities: [],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Google Digital Marketing & E-commerce",
        url: "https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce",
        note: "مسار تعليمي يغطي أساسيات التسويق الرقمي والتجارة الإلكترونية.",
      },

      {
        id: "knowledge-2",
        title: "Google Skillshop",
        url: "https://skillshop.withgoogle.com/",
        note: "التعلم والشهادات الرسمية لأدوات Google التسويقية والإعلانية.",
      },

      {
        id: "knowledge-3",
        title: "Meta Blueprint",
        url: "https://www.facebook.com/business/learn",
        note: "التعلم الرسمي للتسويق والإعلانات على منصات Meta.",
      },

      {
        id: "knowledge-4",
        title: "Google Analytics Academy",
        url: "https://support.google.com/analytics/",
        note: "مراجع Google Analytics لفهم سلوك المستخدم وقياس أداء التسويق.",
      },

      {
        id: "knowledge-5",
        title: "Google Search Central",
        url: "https://developers.google.com/search",
        note: "مرجع رسمي لفهم البحث العضوي وتحسين ظهور المواقع في Google.",
      },

      {
        id: "knowledge-6",
        title: "HubSpot Academy",
        url: "https://academy.hubspot.com/",
        note: "دورات في التسويق بالمحتوى والبريد الإلكتروني وإدارة العملاء.",
      },

      {
        id: "knowledge-7",
        title: "Think with Google",
        url: "https://www.thinkwithgoogle.com/",
        note: "أبحاث واتجاهات وسلوك المستهلك والتسويق الرقمي.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمواقع
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل زيارات الموقع وسلوك المستخدم ومصادر التحويل.",
      },

      {
        id: "tool-2",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع وأحداث التحويل دون تعديل الكود في كل مرة.",
      },

      {
        id: "tool-3",
        title: "Google Search Console",
        url: "https://search.google.com/search-console/",
        note: "متابعة أداء الموقع في نتائج البحث والكلمات المفتاحية والفهرسة.",
      },

      {
        id: "tool-4",
        title: "Google Ads",
        url: "https://ads.google.com/",
        note: "إدارة الحملات الإعلانية على شبكة Google.",
      },

      {
        id: "tool-5",
        title: "Meta Ads Manager",
        url: "https://www.facebook.com/adsmanager/",
        note: "إنشاء وإدارة الحملات الإعلانية على Facebook وInstagram.",
      },

      {
        id: "tool-6",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحات تقارير تسويقية وتحليل مؤشرات الأداء.",
      },

      {
        id: "tool-7",
        title: "Mailchimp",
        url: "https://mailchimp.com/",
        note: "إدارة حملات البريد الإلكتروني والتواصل التسويقي.",
      },

      {
        id: "tool-8",
        title: "HubSpot",
        url: "https://www.hubspot.com/",
        note: "إدارة علاقات العملاء والتسويق وأتمتة العمليات التسويقية.",
      },

      {
        id: "tool-9",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "إعداد التصميمات والمواد البصرية المستخدمة في الحملات.",
      },

      {
        id: "tool-10",
        title: "Semrush",
        url: "https://www.semrush.com/",
        note: "بحث الكلمات المفتاحية وتحليل المنافسين وأداء البحث.",
      },

      {
        id: "tool-11",
        title: "Buffer",
        url: "https://buffer.com/",
        note: "جدولة وإدارة المحتوى على منصات التواصل الاجتماعي.",
      },

      {
        id: "tool-12",
        title: "Hotjar",
        url: "https://www.hotjar.com/",
        note: "فهم سلوك المستخدم داخل الموقع وتحليل تجربة الاستخدام.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Build a Digital Marketing Strategy",
        url: "https://academy.hubspot.com/",
        note: "إعداد استراتيجية تسويق رقمي لمنتج تشمل الجمهور والأهداف والقنوات والميزانية.",
      },

      {
        id: "practice-2",
        title: "Create a Customer Persona",
        url: "https://academy.hubspot.com/",
        note: "تحليل الجمهور المستهدف وبناء شخصية العميل المثالي.",
      },

      {
        id: "practice-3",
        title: "Build a Marketing Funnel",
        url: "https://www.thinkwithgoogle.com/",
        note: "تصميم رحلة العميل من الوعي بالمنتج حتى الشراء والاحتفاظ بالعميل.",
      },

      {
        id: "practice-4",
        title: "Create a Campaign Performance Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحة مؤشرات تعرض الزيارات والتحويلات وتكلفة اكتساب العميل.",
      },

      {
        id: "practice-5",
        title: "Plan a Multi-Channel Campaign",
        url: "https://skillshop.withgoogle.com/",
        note: "إعداد حملة متكاملة توزع الرسائل التسويقية بين القنوات الرقمية.",
      },

      {
        id: "practice-6",
        title: "Build an Email Marketing Campaign",
        url: "https://mailchimp.com/",
        note: "إعداد حملة بريد إلكتروني وتقسيم الجمهور وقياس النتائج.",
      },

      {
        id: "practice-7",
        title: "Competitor Digital Marketing Analysis",
        url: "https://www.semrush.com/",
        note: "تحليل المنافسين وقنواتهم التسويقية ومصادر الزيارات والكلمات المفتاحية.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "انخفاض معدل التحويل Conversion Rate",
        url: "https://www.hotjar.com/",
        note: "تحليل رحلة المستخدم وصفحة الهبوط والعرض التسويقي ومصادر الزيارات.",
      },

      {
        id: "troubleshooting-2",
        title: "ارتفاع تكلفة اكتساب العميل CAC",
        url: "https://support.google.com/analytics/",
        note: "مراجعة مصادر العملاء وتكلفة الحملات ومعدلات التحويل وقيمة العميل.",
      },

      {
        id: "troubleshooting-3",
        title: "ضعف التفاعل على المحتوى",
        url: "https://www.facebook.com/business/learn",
        note: "مراجعة الجمهور ونوع المحتوى والرسائل وتوقيت النشر.",
      },

      {
        id: "troubleshooting-4",
        title: "عدم دقة بيانات الحملات",
        url: "https://tagmanager.google.com/",
        note: "مراجعة إعدادات التتبع والأحداث وUTM وربط المنصات التحليلية.",
      },

      {
        id: "troubleshooting-5",
        title: "ضعف جودة العملاء المحتملين",
        url: "https://academy.hubspot.com/",
        note: "مراجعة استهداف الجمهور ونموذج جمع البيانات ورسالة الحملة وآلية تأهيل العملاء.",
      },

      {
        id: "troubleshooting-6",
        title: "انخفاض الزيارات من محركات البحث",
        url: "https://search.google.com/search-console/",
        note: "تحليل الكلمات المفتاحية والفهرسة والمحتوى والأداء التقني للموقع.",
      },

      {
        id: "troubleshooting-7",
        title: "ضعف الاحتفاظ بالعملاء",
        url: "https://www.hubspot.com/",
        note: "مراجعة التواصل بعد الشراء وتجربة العميل وحملات إعادة الاستهداف والاحتفاظ.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة أداء القنوات التسويقية",
          url: "https://analytics.google.com/",
          note: "مراجعة الزيارات والتفاعل والتحويلات وتسجيل أهم المؤشرات اليومية.",
        },

        {
          id: "junior-day-2",
          title: "إعداد خطة المحتوى الأسبوعية",
          url: "https://buffer.com/",
          note: "تنظيم المنشورات وتحديد المنصة والرسالة والجمهور وموعد النشر.",
        },

        {
          id: "junior-day-3",
          title: "متابعة الحملات الإعلانية",
          url: "https://ads.google.com/",
          note: "مراجعة نتائج الحملات والميزانيات والتنسيق مع Media Buyer.",
        },

        {
          id: "junior-day-4",
          title: "إعداد تقرير التسويق الأسبوعي",
          url: "https://lookerstudio.google.com/",
          note: "تجميع بيانات القنوات ومقارنة النتائج بالأهداف المحددة.",
        },

        {
          id: "junior-day-5",
          title: "تحليل المنافسين",
          url: "https://www.semrush.com/",
          note: "متابعة الأنشطة التسويقية للمنافسين وتسجيل فرص التحسين.",
        },

        {
          id: "junior-day-6",
          title: "تنفيذ حملة بريد إلكتروني",
          url: "https://mailchimp.com/",
          note: "تجهيز قائمة الجمهور والرسالة ومتابعة معدلات الفتح والنقر.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "مراجعة الأداء التسويقي الشامل",
          url: "https://lookerstudio.google.com/",
          note: "مقارنة أداء القنوات والأهداف ومؤشرات CAC وROAS وConversion Rate.",
        },

        {
          id: "senior-day-2",
          title: "تطوير الاستراتيجية التسويقية",
          url: "https://www.thinkwithgoogle.com/",
          note: "مراجعة الجمهور والتمركز التسويقي والرسائل والقنوات وفرص النمو.",
        },

        {
          id: "senior-day-3",
          title: "توزيع الميزانية التسويقية",
          url: "https://ads.google.com/",
          note: "تقييم عائد القنوات وتحديد أولويات الإنفاق بالتنسيق مع فريق الأداء.",
        },

        {
          id: "senior-day-4",
          title: "اجتماع تنسيق الفرق التسويقية",
          url: "https://academy.hubspot.com/",
          note: "التنسيق مع فرق المحتوى والإعلانات وSEO والتصميم والمبيعات.",
        },

        {
          id: "senior-day-5",
          title: "تحليل رحلة العميل",
          url: "https://www.hotjar.com/",
          note: "اكتشاف نقاط التسرب وتحسين تجربة العميل ومعدلات التحويل.",
        },

        {
          id: "senior-day-6",
          title: "تقييم نتائج الحملات واتخاذ القرارات",
          url: "https://analytics.google.com/",
          note: "تحليل النتائج وتحديد الحملات والقنوات التي تستحق التوسع أو إعادة الهيكلة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات التي تظهر في بطاقة النظرة العامة
     * ----------------------------------------------------- */
    skills: [
      "Digital Marketing Strategy",
      "Campaign Management",
      "Audience Research",
      "SEO & Content Marketing",
      "Social Media Marketing",
      "Email Marketing",
      "Marketing Analytics",
      "Conversion Optimization",
      "Marketing Automation",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * ======================================================= */
  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / التسويق الرقمي",

      level: "الدور الوظيفي",

      title: "Digital Marketing Specialist",

      arabicTitle: "أخصائي التسويق الرقمي",

      intro:
        "ملف يجمع مصادر التعلم والأدوات والتطبيقات العملية لفهم التسويق الرقمي وإدارة القنوات التسويقية وقياس نتائجها.",

      /* Tabs */

      overview: "نظرة عامة",

      visual: "المصادر المرئية",

      knowledge: "المعرفة",

      tools: "الأدوات",

      practice: "التطبيق العملي",

      dayTab: "يوم في حياته",

      /* Overview */

      roleSummary: "ماذا يفعل؟",

      roleSummaryText:
        "يخطط وينفذ الأنشطة التسويقية عبر القنوات الرقمية المختلفة، بهدف جذب الجمهور المناسب وتحويله إلى عملاء، مع متابعة الأداء وتحليل النتائج وتحسين كفاءة التسويق.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تخطيط وتنفيذ الأنشطة التسويقية الرقمية",

        "إدارة وتنسيق القنوات التسويقية",

        "فهم الجمهور ورحلة العميل",

        "متابعة الحملات والمحتوى",

        "تحليل النتائج ومؤشرات الأداء",

        "تحسين معدلات التحويل والاحتفاظ بالعملاء",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "كل منصة ومصدر له مكان مستقل. تجمع المكتبة بين المعرفة والأدوات والتطبيقات العملية وأمثلة يوم العمل، ويمكن تطويرها بإضافة مصادر جديدة داخل ملف JavaScript.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تُعرض المنصات والقنوات والمجتمعات كمصادر مستقلة للتعلم ومتابعة مستجدات التسويق الرقمي.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Digital Marketing Specialist",

      dayIntro:
        "شاهدي أمثلة عملية لمهام أخصائي التسويق الرقمي حسب المستوى الوظيفي.",

      junior: "Junior Digital Marketing Specialist",

      senior: "Senior Digital Marketing Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تُدار مصادر التعلم والأدوات والتطبيقات العملية وأمثلة يوم العمل من البيانات الموجودة داخل ملف JavaScript.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    /* -------------------------------------------------------
     * ENGLISH
     * ----------------------------------------------------- */

    en: {
      library: "Role library",

      close: "Close profile",

      crumb: "Marketing & Growth / Digital Marketing",

      level: "ROLE PROFILE",

      title: "Digital Marketing Specialist",

      arabicTitle: "Digital Marketing Specialist",

      intro:
        "A practical library of learning resources, tools, and real-world exercises for managing digital marketing channels and measuring their performance.",

      /* Tabs */

      overview: "Overview",

      visual: "Visual sources",

      knowledge: "Knowledge",

      tools: "Tools",

      practice: "Practice",

      dayTab: "A day in the role",

      /* Overview */

      roleSummary: "What does this role do?",

      roleSummaryText:
        "Plans and executes marketing activities across digital channels to attract the right audience, convert prospects into customers, and improve marketing performance through continuous measurement and analysis.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Digital marketing planning and execution",

        "Managing and coordinating marketing channels",

        "Audience and customer journey research",

        "Campaign and content monitoring",

        "Performance measurement and analytics",

        "Conversion and customer retention optimization",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "Each platform and resource has its own place. The library combines knowledge, tools, practical exercises, and daily work examples, all managed through the role JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore platforms, channels, and communities for learning and keeping up with digital marketing developments.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Digital Marketing Specialist",

      dayIntro:
        "Explore practical examples of digital marketing responsibilities at different career levels.",

      junior: "Junior Digital Marketing Specialist",

      senior: "Senior Digital Marketing Specialist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "Learning resources, tools, practical exercises, and daily work examples are managed through the data inside this JavaScript file.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ======================================================= */
  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Digital Marketing Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-digital-marketing-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Digital Marketing Specialist] Failed to register profile.");

    return;
  }

  console.info(
    "[Digital Marketing Specialist] Profile registered successfully.",
  );
})();
