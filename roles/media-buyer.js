(() => {
  "use strict";

  /*
   * =========================================================
   * MEDIA BUYER — ROLE PROFILE
   * =========================================================
   *
   * هذا الملف يحتوي على:
   * 1. بيانات تخصص Media Buyer.
   * 2. النصوص العربية والإنجليزية الخاصة بالتخصص.
   * 3. تسجيل التخصص داخل المحرك المركزي RoleProfiles.
   *
   * المحرك المركزي مسؤول عن:
   * - عرض الملف والتنقل بين الأقسام.
   * - تغيير اللغة.
   * - فتح وإغلاق المنصات.
   * - التبديل بين Junior وSenior.
   * - عرض الروابط والبطاقات.
   *
   * لا تضعي هنا أي دوال خاصة بعرض الواجهة.
   *
   * =========================================================
   * DATA STRUCTURE
   * =========================================================
   *
   * sources:
   *   title      اسم القناة أو المصدر
   *   url        رابط المصدر
   *   person     اسم الشخص أو الجهة (اختياري)
   *   specialty  التخصص (اختياري)
   *   note       ملاحظة (اختياري)
   *
   * knowledge / tools / practice / troubleshooting:
   *   title
   *   url
   *   note
   *
   * days.junior / days.senior:
   *   title
   *   url
   *   note
   *
   * يمكنك إضافة عدد غير محدود من العناصر داخل كل مصفوفة.
   *
   * =========================================================
   */

  /* =========================================================
   * 1. MEDIA BUYER DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        // مثال:
        // {
        //   id: 'youtube-1',
        //   title: 'اسم القناة',
        //   url: 'https://www.youtube.com/@channel',
        //   person: 'اسم صاحب القناة',
        //   specialty: 'Meta Ads',
        //   note: 'شرح الحملات الإعلانية وتحليل النتائج.'
        // }
      ],

      facebook: [
        // مثال:
        // {
        //   id: 'facebook-1',
        //   title: 'اسم الصفحة أو المجتمع',
        //   url: 'https://www.facebook.com/example',
        //   person: 'اسم الشخص أو الجهة',
        //   specialty: 'Facebook Ads',
        //   note: 'مناقشات وتجارب عملية.'
        // }
      ],

      instagram: [
        // مثال:
        // {
        //   id: 'instagram-1',
        //   title: 'اسم الحساب',
        //   url: 'https://www.instagram.com/example',
        //   person: 'اسم صاحب الحساب',
        //   specialty: 'Paid Media',
        //   note: 'محتوى قصير عن الإعلانات المدفوعة.'
        // }
      ],

      tiktok: [
        // مثال:
        // {
        //   id: 'tiktok-1',
        //   title: 'اسم الحساب',
        //   url: 'https://www.tiktok.com/@example',
        //   person: 'اسم صاحب الحساب',
        //   specialty: 'Ad Strategy',
        //   note: 'أفكار وتجارب سريعة من السوق.'
        // }
      ],

      communities: [
        // مثال:
        // {
        //   id: 'community-1',
        //   title: 'اسم المجتمع أو النشرة',
        //   url: 'https://example.com',
        //   person: 'اسم الجهة',
        //   specialty: 'Marketing Community',
        //   note: 'مصدر للنقاشات والمراجع المتخصصة.'
        // }
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      // مثال:
      // {
      //   id: 'knowledge-1',
      //   title: 'Meta Ads Metrics',
      //   url: 'https://example.com',
      //   note: 'شرح مؤشرات قياس أداء الحملات الإعلانية.'
      // }
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمواقع
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "AIDA Marketing Model",
          year: 1898,
          url: "",
          note: "نموذج يشرح انتقال العميل من Attention إلى Interest ثم Desire وAction، ويساعد في بناء الرسائل الإعلانية ومراحل تحويل الجمهور.",
        },
        {
          id: "before-2",
          title: "Marketing Mix – 4Ps",
          year: 1960,
          url: "",
          note: "تحليل عناصر Product وPrice وPlace وPromotion لفهم المنتج والسعر والتوزيع والترويج قبل تحديد الاستراتيجية الإعلانية.",
        },
        {
          id: "before-3",
          title: "DAGMAR Model",
          year: 1961,
          url: "",
          note: "منهج لتحديد أهداف الإعلان وقياس أثره على وعي الجمهور وفهمه واقتناعه واستجابته، بدل الاعتماد على المبيعات وحدها.",
        },
        {
          id: "before-4",
          title: "Audience Segmentation",
          year: null,
          url: "",
          note: "تقسيم الجمهور إلى شرائح حسب الخصائص الديموغرافية والاهتمامات والسلوك والموقع ومرحلة الشراء، لتوجيه الإعلانات إلى الجمهور الأنسب.",
        },
        {
          id: "before-5",
          title: "Media Planning",
          year: null,
          url: "",
          note: "اختيار القنوات الإعلانية المناسبة وتحديد الجمهور والميزانية والتوقيت والـReach والـFrequency لتحقيق أهداف الحملة.",
        },
        {
          id: "before-6",
          title: "Media Buying",
          year: null,
          url: "",
          note: "شراء المساحات والظهور الإعلاني من المنصات والناشرين وفق الميزانية والجمهور المستهدف ونموذج التسعير وشروط الحملة.",
        },
        {
          id: "before-7",
          title: "Campaign Budget Allocation",
          year: null,
          url: "",
          note: "توزيع الميزانية بين المنصات والحملات ومجموعات الإعلانات بناءً على الأداء والأهداف والفرص المتاحة، مع تحديد حدود الإنفاق.",
        },
        {
          id: "before-8",
          title: "Bidding Strategy",
          year: null,
          url: "",
          note: "اختيار أسلوب المزايدة المناسب مثل CPC وCPM وCPA وTarget ROAS، وفهم تأثير المنافسة والـAuction على تكلفة النتائج.",
        },
        {
          id: "before-9",
          title: "Campaign Funnel Planning",
          year: null,
          url: "",
          note: "تقسيم الحملات حسب مراحل Awareness وConsideration وConversion وRetention، وربط كل مرحلة بالرسالة والجمهور والهدف المناسب.",
        },
        {
          id: "before-10",
          title: "Creative Testing",
          year: null,
          url: "",
          note: "اختبار الصور والفيديوهات والعناوين والـHooks والـCTAs لمعرفة العناصر الإبداعية التي تحقق أفضل أداء لكل شريحة جمهور.",
        },
        {
          id: "before-11",
          title: "A/B Testing",
          year: null,
          url: "",
          note: "مقارنة نسختين أو أكثر من إعلان أو صفحة هبوط أو جمهور، مع تغيير متغير محدد لقياس أثره على النتائج.",
        },
        {
          id: "before-12",
          title: "Retargeting & Remarketing",
          year: null,
          url: "",
          note: "إعادة استهداف الأشخاص الذين تفاعلوا مع الإعلانات أو زاروا الموقع أو أضافوا منتجات للسلة ولم يكملوا عملية الشراء.",
        },
        {
          id: "before-13",
          title: "Attribution Modeling",
          year: null,
          url: "",
          note: "تحليل مساهمة نقاط التواصل المختلفة في تحقيق التحويلات، وفهم الفرق بين First Click وLast Click وData-Driven Attribution.",
        },
        {
          id: "before-14",
          title: "Conversion Rate Optimization",
          year: null,
          url: "",
          note: "تحسين صفحات الهبوط وتجربة المستخدم ومسار الشراء لزيادة نسبة التحويل من الزيارات المدفوعة إلى Leads أو Purchases.",
        },
        {
          id: "before-15",
          title: "Campaign Pacing",
          year: null,
          url: "",
          note: "متابعة سرعة إنفاق الميزانية مقارنة بالجدول الزمني والنتائج المستهدفة، لتجنب استهلاك الميزانية مبكرًا أو عدم إنفاقها بالكامل.",
        },
        {
          id: "before-16",
          title: "Performance Analysis",
          year: null,
          url: "",
          note: "تحليل نتائج الحملات حسب المنصة والجمهور والإعلان والجهاز والموقع والفترة الزمنية لتحديد أسباب التحسن أو التراجع.",
        },
        {
          id: "before-17",
          title: "ROAS & ROI Analysis",
          year: null,
          url: "",
          note: "قياس العائد من الإنفاق الإعلاني ROAS والعائد على الاستثمار ROI، مع التمييز بين الإيرادات المحققة والربح الفعلي بعد التكاليف.",
        },
        {
          id: "before-18",
          title: "Media Buying KPIs",
          year: null,
          url: "",
          note: "متابعة مؤشرات مثل Impressions وReach وFrequency وCPM وCPC وCTR وCPL وCPA وCVR وROAS وCAC وRevenue وProfitability.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل نتائج الحملات وبناء تقارير الميزانيات وحساب CPM وCPC وCPA وROAS ومقارنة أداء المنصات والإعلانات.",
        },
        {
          id: "tool-2",
          title: "Adobe Photoshop",
          year: 1990,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "تعديل الصور الإعلانية وتجهيز التصميمات والمقاسات المختلفة وإجراء تعديلات بصرية على المواد المستخدمة في الحملات.",
        },
        {
          id: "tool-3",
          title: "Google Ads",
          year: 2000,
          url: "https://ads.google.com/",
          note: "إنشاء وإدارة حملات Search وDisplay وShopping وVideo وPerformance Max، ومتابعة الإنفاق والتحويلات وتحسين المزايدات.",
        },
        {
          id: "tool-4",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل الزيارات وسلوك المستخدمين ومصادر الزيارات والتحويلات، وربط نتائج الحملات المدفوعة بأداء الموقع.",
        },
        {
          id: "tool-5",
          title: "Google Workspace",
          year: 2006,
          url: "https://workspace.google.com/",
          note: "استخدام Sheets لتحليل بيانات الحملات وSlides لتقديم التقارير وDrive لتنظيم ملفات الإعلانات والتعاون مع الفريق.",
        },
        {
          id: "tool-6",
          title: "Microsoft Advertising",
          year: 2006,
          url: "https://about.ads.microsoft.com/",
          note: "إدارة حملات البحث والإعلانات عبر شبكة Microsoft، واستهداف المستخدمين على Bing وشبكات الشركاء.",
        },
        {
          id: "tool-7",
          title: "Meta Ads Manager",
          year: 2007,
          url: "https://www.facebook.com/adsmanager",
          note: "إدارة حملات Facebook وInstagram وإنشاء Ad Sets وتحديد الجمهور والميزانيات والمزايدات ومتابعة نتائج الإعلانات.",
        },
        {
          id: "tool-8",
          title: "Google Merchant Center",
          year: 2010,
          url: "https://merchants.google.com/",
          note: "إدارة بيانات المنتجات ومزامنة Product Feed مع Google لدعم Shopping Ads وعرض المنتجات والأسعار والتوفر.",
        },
        {
          id: "tool-9",
          title: "X Ads",
          year: 2010,
          url: "https://ads.x.com/",
          note: "إدارة الحملات الإعلانية على منصة X واستهداف الجمهور حسب الاهتمامات والكلمات المفتاحية والتفاعل.",
        },
        {
          id: "tool-10",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة Tracking Tags وConversion Events وPixels دون تعديل الكود في كل مرة، مع اختبار صحة تتبع التحويلات.",
        },
        {
          id: "tool-11",
          title: "Amazon Ads",
          year: 2012,
          url: "https://advertising.amazon.com/",
          note: "إدارة Sponsored Products وSponsored Brands وغيرها من الإعلانات داخل منظومة Amazon، وتحليل المبيعات والإنفاق الإعلاني.",
        },
        {
          id: "tool-12",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "البحث عن الكلمات المفتاحية وتقدير حجم البحث والمنافسة والتكاليف المتوقعة لدعم تخطيط حملات Search.",
        },
        {
          id: "tool-13",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "تجهيز وتعديل التصميمات الإعلانية والبنرات والـSocial Media Creatives بمقاسات تناسب المنصات المختلفة.",
        },
        {
          id: "tool-14",
          title: "AppsFlyer",
          year: 2011,
          url: "https://www.appsflyer.com/",
          note: "قياس أداء حملات تطبيقات الموبايل وتحليل مصادر التثبيت والتحويلات وقياس Attribution وقيود الخصوصية.",
        },
        {
          id: "tool-15",
          title: "Adjust",
          year: 2012,
          url: "https://www.adjust.com/",
          note: "قياس نتائج حملات التطبيقات وتحليل Installs وIn-App Events ومصادر المستخدمين والعائد من قنوات الاكتساب.",
        },
        {
          id: "tool-16",
          title: "Supermetrics",
          year: 2013,
          url: "https://supermetrics.com/",
          note: "سحب بيانات الحملات من منصات الإعلان المختلفة وتجميعها في Google Sheets أو Looker Studio أو أدوات التحليل.",
        },
        {
          id: "tool-17",
          title: "Pinterest Ads",
          year: 2014,
          url: "https://ads.pinterest.com/",
          note: "إدارة الحملات الإعلانية على Pinterest للوصول إلى جمهور يبحث عن أفكار ومنتجات وإلهام بصري.",
        },
        {
          id: "tool-18",
          title: "Power BI",
          year: 2015,
          url: "https://powerbi.microsoft.com/",
          note: "إنشاء Dashboards لمقارنة أداء المنصات والحملات وتحليل الإنفاق والإيرادات والتحويلات ومؤشرات الأداء.",
        },
        {
          id: "tool-19",
          title: "Meta Pixel",
          year: 2015,
          url: "https://www.facebook.com/business/tools/meta-pixel",
          note: "تتبع أحداث المستخدمين على المواقع مثل ViewContent وAddToCart وPurchase لدعم قياس التحويلات وتحسين الحملات.",
        },
        {
          id: "tool-20",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم سلوك الزوار على صفحات الهبوط باستخدام Heatmaps وSession Recordings وتحليل نقاط التسرب في مسار التحويل.",
        },
        {
          id: "tool-21",
          title: "Snapchat Ads Manager",
          year: 2016,
          url: "https://forbusiness.snapchat.com/advertising",
          note: "إنشاء وإدارة حملات Snap Ads واستهداف الجمهور ومتابعة النتائج والتحويلات على منصة Snapchat.",
        },
        {
          id: "tool-22",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير تفاعلية لعرض أداء الحملات ودمج البيانات من Google Ads وAnalytics وSheets ومصادر أخرى.",
        },
        {
          id: "tool-23",
          title: "TikTok Ads Manager",
          year: 2019,
          url: "https://ads.tiktok.com/",
          note: "إنشاء وإدارة حملات TikTok وتحديد الأهداف والجمهور والميزانية وتحليل أداء الفيديوهات والإعلانات والتحويلات.",
        },
        {
          id: "tool-24",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل الأحداث والتحويلات ومسارات المستخدمين ومصادر الزيارات، وقياس مساهمة الحملات في تحقيق النتائج التجارية.",
        },
        {
          id: "tool-25",
          title: "Microsoft Clarity",
          year: 2020,
          url: "https://clarity.microsoft.com/",
          note: "تحليل تفاعل الزوار مع صفحات الهبوط باستخدام Heatmaps وSession Recordings لتحديد مشكلات تجربة المستخدم والتحويل.",
        },
        {
          id: "tool-26",
          title: "CapCut",
          year: 2020,
          url: "https://www.capcut.com/",
          note: "تعديل الفيديوهات الإعلانية القصيرة وإعداد نسخ متعددة من الـCreatives لاختبار Hooks وFormats مختلفة على منصات التواصل.",
        },
        {
          id: "tool-27",
          title: "TikTok Creative Center",
          year: 2021,
          url: "https://ads.tiktok.com/business/creativecenter/",
          note: "استكشاف الإعلانات الرائجة والـCreative Trends والأفكار والـInsights التي تساعد في تخطيط محتوى الحملات على TikTok.",
        },
        {
          id: "tool-28",
          title: "Triple Whale",
          year: 2021,
          url: "https://www.triplewhale.com/",
          note: "منصة Analytics للتجارة الإلكترونية تساعد على تجميع بيانات الإعلانات والمبيعات ومتابعة Attribution وProfitability.",
        },
        {
          id: "tool-29",
          title: "Northbeam",
          year: 2019,
          url: "https://www.northbeam.io/",
          note: "منصة Marketing Measurement وAttribution لتحليل مساهمة القنوات الإعلانية في الإيرادات ومساعدة فرق النمو على توزيع الميزانيات.",
        },
        {
          id: "tool-30",
          title: "Meta Ads Library",
          year: 2018,
          url: "https://www.facebook.com/ads/library/",
          note: "البحث عن الإعلانات النشطة على منصات Meta وتحليل رسائل المنافسين والـCreatives والعروض المستخدمة في السوق.",
        },
        {
          id: "tool-31",
          title: "LinkedIn Campaign Manager",
          year: 2008,
          url: "https://www.linkedin.com/campaignmanager/",
          note: "إدارة الحملات الإعلانية على LinkedIn واستهداف المهنيين والشركات حسب الوظيفة والصناعة والمسمى الوظيفي وبيانات الشركات.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "AdCreative.ai",
          year: 2022,
          url: "https://www.adcreative.ai/",
          note: "إنشاء أفكار وتصميمات إعلانية باستخدام AI، وتجهيز Variations متعددة لاختبار الرسائل والعناصر البصرية. يجب مراجعة جودة التصميم وملاءمته للهوية قبل النشر.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل نتائج الحملات واقتراح فرضيات للاختبار وكتابة Ad Copy وتوليد زوايا إعلانية وتلخيص تقارير الأداء، مع التحقق من الأرقام والافتراضات.",
        },
        {
          id: "ai-3",
          title: "Google Performance Max",
          year: 2021,
          url: "https://support.google.com/google-ads/answer/10724817",
          note: "نوع حملات يعتمد على الأتمتة والذكاء الاصطناعي في Google Ads لتوزيع الإعلانات والمزايدات عبر قنوات Google وفق الأهداف وإشارات الجمهور والمواد الإعلانية.",
        },
        {
          id: "ai-4",
          title: "Meta Advantage+",
          year: 2022,
          url: "https://www.facebook.com/business/ads/meta-advantage-plus",
          note: "مجموعة حلول أتمتة وتحسين داخل Meta Ads تستخدم أنظمة التعلم الآلي لتحسين الاستهداف وتوزيع الميزانية واختيار فرص عرض الإعلانات.",
        },
        {
          id: "ai-5",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل تقارير الحملات وملفات CSV بعد إزالة البيانات الحساسة، ومراجعة الاستراتيجيات الإعلانية وصياغة خطط الاختبار والتوصيات.",
        },
        {
          id: "ai-6",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث عن أفكار الحملات وتحليل الجمهور وكتابة نسخ إعلانية واقتراح زوايا إبداعية وتحليل المستندات والتقارير.",
        },
        {
          id: "ai-7",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة في تحليل بيانات الحملات داخل Excel وتلخيص التقارير وإعداد عروض الأداء وخطط الميزانيات داخل تطبيقات Microsoft 365.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      // مثال:
      {
        id: "practice-1",
        title: "Launch a Lead Generation Campaign",
        url: "https://example.com",
        note: "تطبيق عملي لإنشاء حملة لجمع بيانات العملاء المحتملين.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      // مثال:
      {
        id: "troubleshooting-1",
        title: "ارتفاع تكلفة الحصول على العميل",
        url: "https://example.com",
        note: "مراجعة الجمهور والإعلانات وصفحة الهبوط ومؤشرات التحويل.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      junior: [
        // مثال:
        // {
        //   id: 'junior-day-1',
        //   title: 'يوم إعداد أول حملة إعلانية',
        //   url: 'https://example.com',
        //   note: 'التعرف على Brief العميل وتجهيز الجمهور والإعلانات.'
        // }
        {
          id: "media-buyer-junior-day-1",
          title: "Understand the Marketing Brief and Campaign Objectives",
          url: "https://www.facebook.com/business/learn",
          note: "يستلم Campaign Brief من Account Manager أو Marketing Manager، ويفهم المنتج والخدمة والجمهور المستهدف والـ Offer والـ Landing Page والميزانية والمدة الزمنية. يحدد الهدف الإعلاني المطلوب، مثل Awareness أو Traffic أو Leads أو Sales، ويسجل الأسئلة والمعلومات الناقصة قبل بدء التنفيذ.",
        },
        {
          id: "media-buyer-junior-day-2",
          title: "Research the Target Audience and Customer Journey",
          url: "https://www.facebook.com/business/tools/audience-insights",
          note: "يبحث عن خصائص الجمهور المستهدف واهتماماته وسلوكه ومشكلاته الشرائية. يراجع Customer Personas وCustomer Journey ويقسم الجمهور إلى Segments مناسبة، مثل New Customers وRetargeting Audiences وExisting Customers، بالتنسيق مع فريق التسويق.",
        },
        {
          id: "media-buyer-junior-day-3",
          title: "Conduct Competitor and Advertising Research",
          url: "https://www.facebook.com/ads/library/",
          note: "يفحص إعلانات المنافسين من خلال Meta Ads Library وأدوات البحث المتاحة، ويحلل Ad Formats وCreative Angles وOffers وMessaging وLanding Pages. ينشئ Competitor Ads Research Sheet لتجميع الملاحظات والأفكار، دون افتراض أن الإعلان الظاهر ناجح لمجرد أنه منشور.",
        },
        {
          id: "media-buyer-junior-day-4",
          title: "Prepare Campaign Structure and Media Plan",
          url: "https://support.google.com/google-ads/answer/6146252",
          note: "يحول أهداف العميل إلى Campaign Structure واضحة، ويحدد المنصة والحملة والـ Ad Sets أو Ad Groups والجمهور والـ Placements والـ Budget والـ Schedule. يجهز Media Plan يوضح القنوات والميزانية والهدف ومؤشرات الأداء المتوقعة والافتراضات.",
        },
        {
          id: "media-buyer-junior-day-5",
          title: "Set Up Advertising Accounts and Campaign Access",
          url: "https://www.facebook.com/business/help",
          note: "يتأكد من وجود الصلاحيات المطلوبة على Meta Business Portfolio وAds Manager وGoogle Ads أو المنصات المستخدمة. يراجع Ad Accounts وPages وPixels وPayment Settings وAccount Time Zone وCurrency، ويطلب الصلاحيات الناقصة من المسؤول بدل مشاركة كلمات المرور.",
        },
        {
          id: "media-buyer-junior-day-6",
          title: "Prepare Conversion Tracking and Measurement",
          url: "https://support.google.com/tagmanager/answer/6102821",
          note: "يتأكد من إعداد Tracking قبل إطلاق الحملات. يراجع Meta Pixel وConversions API عند الحاجة، وGoogle Tag Manager وGA4 Events وConversion Actions. يختبر أحداث مثل View Content وAdd to Cart وLead وPurchase، ويتأكد من تسجيل التحويلات بصورة صحيحة وعدم تكرارها.",
        },
        {
          id: "media-buyer-junior-day-7",
          title: "Set Up Campaign Audiences and Targeting",
          url: "https://www.facebook.com/business/ads/ad-targeting",
          note: "ينشئ Audiences بناءً على الـ Media Plan، مثل Broad Audience وInterest-Based Audience وCustom Audience وLookalike Audience وWebsite Retargeting. يراجع حجم الجمهور والاستبعادات وتداخل الشرائح، ويتأكد من توافق الاستهداف مع سياسات المنصة.",
        },
        {
          id: "media-buyer-junior-day-8",
          title: "Prepare Ad Creatives and Advertising Copy",
          url: "https://www.facebook.com/business/ads-guide",
          note: "يستلم Creative Assets من Designer وCopywriter، ويراجع الصور والفيديوهات والعناوين والنصوص والـ CTA. يتأكد من توافق التصميم مع Placement ومتطلبات المنصة، ومن وضوح العرض والرسالة وتطابق الإعلان مع صفحة الهبوط.",
        },
        {
          id: "media-buyer-junior-day-9",
          title: "Build Campaigns in Meta Ads Manager",
          url: "https://www.facebook.com/business/tools/ads-manager",
          note: "ينشئ Campaign وAd Sets وAds داخل Meta Ads Manager، ويحدد Objective وConversion Location وBudget وAudience وPlacements وOptimization Event. يرفع الـ Creatives ويضيف Copy وCTA وDestination URL وUTM Parameters، ثم يراجع الإعدادات قبل النشر.",
        },
        {
          id: "media-buyer-junior-day-10",
          title: "Build Search and Display Campaigns in Google Ads",
          url: "https://support.google.com/google-ads/",
          note: "ينشئ Google Ads Campaign حسب الهدف، ويجهز Search Keywords وMatch Types وNegative Keywords وAd Groups وResponsive Search Ads عند الحاجة. يراجع Locations وBidding Strategy وDaily Budget وConversion Goals، ويتأكد من ارتباط الحملة بصفحة الهبوط الصحيحة.",
        },
        {
          id: "media-buyer-junior-day-11",
          title: "Launch Campaigns and Perform Pre-Launch QA",
          url: "https://www.facebook.com/business/help/204798856225114",
          note: "ينفذ Pre-Launch Checklist قبل تشغيل الحملات، ويتحقق من Budget وSchedule وTargeting وPlacements وCreatives وURLs وTracking وConversion Events. يراجع Preview لكل إعلان، ثم يطلق الحملة بعد الموافقة المطلوبة ويتأكد من بدء Delivery.",
        },
        {
          id: "media-buyer-junior-day-12",
          title: "Monitor Daily Campaign Performance",
          url: "https://support.google.com/google-ads/answer/2404035",
          note: "يراجع Delivery وSpend وImpressions وReach وFrequency وCPM وCTR وCPC وConversions وCPA أو ROAS حسب الهدف. يلاحظ أي تغييرات غير طبيعية في الأداء أو توقف في الإنفاق أو مشاكل في Tracking، ويسجل الملاحظات اليومية.",
        },
        {
          id: "media-buyer-junior-day-13",
          title: "Optimize Campaigns and Test Ad Variations",
          url: "https://www.facebook.com/business/ads",
          note: "ينفذ تحسينات أولية بناءً على البيانات، مثل مقارنة Creatives وAudiences وAd Placements وCopy Variations. يوقف أو يعدل العناصر الضعيفة وفق قواعد واضحة وحجم بيانات كافٍ، ويجرب تغييرات محددة حتى يستطيع قياس أثر كل تغيير.",
        },
        {
          id: "media-buyer-junior-day-14",
          title: "Prepare Campaign Performance Reports",
          url: "https://lookerstudio.google.com/",
          note: "يجمع بيانات الحملات من Ads Managers وGA4، وينظمها في Performance Report يحتوي على Spend وResults وCPA وROAS وCTR وCPC وCampaign Insights. يقارن النتائج بالأهداف والميزانية، ويوضح ما تم تنفيذه والمشكلات والتوصيات للمرحلة التالية.",
        },
      ],

      senior: [
        // مثال:
        // {
        //   id: 'senior-day-1',
        //   title: 'يوم مراجعة الأداء وتوزيع الميزانية',
        //   url: 'https://example.com',
        //   note: 'تحليل النتائج واتخاذ قرارات تحسين وتوسيع الحملات.'
        // }
        {
          id: "media-buyer-senior-day-1",
          title: "Lead Media Strategy and Business Objective Alignment",
          url: "https://www.facebook.com/business/learn",
          note: "يجتمع مع الإدارة أو العميل لفهم أهداف الأعمال والإيرادات والمنتجات والهوامش والقدرة التشغيلية. يحول Business Objectives إلى Media Objectives قابلة للقياس، ويحدد دور كل قناة إعلانية في Customer Acquisition وRetargeting وRetention.",
        },
        {
          id: "media-buyer-senior-day-2",
          title: "Develop the Full-Funnel Media Strategy",
          url: "https://support.google.com/google-ads/answer/6167118",
          note: "يصمم Full-Funnel Strategy تشمل Awareness وConsideration وConversion وRetention، ويحدد الرسائل والجماهير وأنواع الحملات المناسبة لكل مرحلة. يقرر متى يستخدم Prospecting ومتى يستخدم Retargeting، وكيف تنتقل الميزانية بين مراحل الـ Funnel.",
        },
        {
          id: "media-buyer-senior-day-3",
          title: "Conduct Market, Competitor and Channel Analysis",
          url: "https://www.facebook.com/ads/library/",
          note: "يقود تحليل السوق والمنافسين والعروض والقنوات الإعلانية، ويقارن Creative Strategies وCustomer Acquisition Approaches وPositioning. يحدد الفرص والفجوات التي يمكن استغلالها، ويقيم مدى ملاءمة Meta وGoogle وTikTok وLinkedIn وغيرها لطبيعة النشاط التجاري.",
        },
        {
          id: "media-buyer-senior-day-4",
          title: "Build the Annual and Monthly Media Budget",
          url: "https://support.google.com/google-ads/answer/2375420",
          note: "يضع Media Budget بناءً على أهداف الإيرادات والـ CAC والـ LTV والـ Conversion Rates والنتائج التاريخية. يوزع الميزانية على القنوات والحملات والفترات الزمنية، ويحدد Spending Limits وTesting Budget وScaling Budget والاحتياطي.",
        },
        {
          id: "media-buyer-senior-day-5",
          title: "Forecast Campaign Results and Acquisition Costs",
          url: "https://support.google.com/google-ads/answer/2470105",
          note: "يبني Forecast Model لتقدير Spend وImpressions وClicks وConversions وCPA وRevenue وROAS. يستخدم Historical Performance وConversion Rates وCPC وCPM والميزانية المتاحة، ويجهز Conservative وBase وAggressive Scenarios مع توضيح الافتراضات.",
        },
        {
          id: "media-buyer-senior-day-6",
          title: "Define KPI Framework and Performance Targets",
          url: "https://support.google.com/analytics/answer/12924131",
          note: "يحدد KPI Framework يربط بين Business Metrics وMedia Metrics، مثل Revenue وGross Profit وCAC وROAS وMER وCPA وCTR وCVR وFrequency. يضع Target وThreshold وMeasurement Source لكل مؤشر، ويفرق بين مؤشرات التشخيص ومؤشرات نجاح الأعمال.",
        },
        {
          id: "media-buyer-senior-day-7",
          title: "Design Cross-Platform Campaign Architecture",
          url: "https://support.google.com/google-ads/answer/6146252",
          note: "يصمم Campaign Architecture عبر المنصات، ويحدد تقسيم الحسابات والحملات والجماهير والـ Conversion Actions وNaming Conventions. يمنع تكرار الاستهداف غير الضروري، ويحدد دور كل قناة ومصدر البيانات الذي سيعتمد عليه في تقييم الأداء.",
        },
        {
          id: "media-buyer-senior-day-8",
          title: "Lead Conversion Tracking and Attribution Strategy",
          url: "https://support.google.com/analytics/answer/10596866",
          note: "يراجع Measurement Architecture وGA4 وGTM وPixels وConversions API وEnhanced Conversions وUTM Governance. يقارن Attribution Models وConversion Windows، ويعالج مشاكل Double Counting وTracking Gaps واختلاف نتائج المنصات عن بيانات Analytics أو CRM.",
        },
        {
          id: "media-buyer-senior-day-9",
          title: "Lead Creative Strategy and Testing Roadmap",
          url: "https://www.facebook.com/business/ads-guide",
          note: "يحدد Creative Strategy بالتعاون مع Creative Director وCopywriters، ويحول Customer Insights إلى Creative Angles وHooks وOffers وFormats. ينشئ Testing Roadmap يحدد الفرضية والمتغير والـ KPI ومعيار النجاح، ويخطط لاختبارات Creative متعددة بدل الاعتماد على إعلان واحد.",
        },
        {
          id: "media-buyer-senior-day-10",
          title: "Manage Bidding Strategies and Campaign Optimization",
          url: "https://support.google.com/google-ads/answer/6268637",
          note: "يراجع Bidding Strategies مثل Maximize Conversions وTarget CPA وTarget ROAS وManual Bidding حيثما كان متاحًا ومناسبًا. يقيم Conversion Volume وLearning Phase وBid Constraints وBudget Limitations، ويقرر متى يغير استراتيجية المزايدة دون إحداث تغييرات متكررة تربك التعلم.",
        },
        {
          id: "media-buyer-senior-day-11",
          title: "Analyze Campaign Profitability and Unit Economics",
          url: "https://support.google.com/analytics/answer/13409487",
          note: "يربط Ad Spend بنتائج المبيعات والـ Revenue والـ Gross Margin والـ Refunds والـ Discounts وتكاليف التشغيل. يحلل CAC وContribution Margin وLTV وBreak-Even ROAS، ويحدد هل الحملة تحقق نموًا مربحًا أم تشتري مبيعات غير مجدية اقتصاديًا.",
        },
        {
          id: "media-buyer-senior-day-12",
          title: "Lead Advanced Audience Strategy and Segmentation",
          url: "https://www.facebook.com/business/ads/ad-targeting",
          note: "يصمم Audience Architecture تشمل Prospecting وRetargeting وCustomer Lists وLookalikes وHigh-Value Segments. يراجع Audience Overlap وFrequency وCustomer Exclusions وAudience Saturation، ويحدد كيفية توسيع الجمهور دون إهدار الميزانية.",
        },
        {
          id: "media-buyer-senior-day-13",
          title: "Manage Campaign Scaling and Budget Reallocation",
          url: "https://support.google.com/google-ads/answer/2375420",
          note: "يحدد الحملات القابلة للـ Scaling بناءً على Profitability وConversion Volume وPerformance Stability وOperational Capacity. يقرر زيادة الميزانية أو التوسع لجمهور أو قناة جديدة، وينقل الإنفاق من الحملات الضعيفة إلى الفرص الأفضل مع متابعة أثر التغييرات.",
        },
        {
          id: "media-buyer-senior-day-14",
          title: "Design and Evaluate Incrementality Experiments",
          url: "https://support.google.com/google-ads/answer/12005570",
          note: "يخطط لاختبارات Incrementality وConversion Lift أو Geo Experiments عندما تسمح المنصة وحجم البيانات بذلك. يحدد Test وControl Groups وMeasurement Period وPrimary KPI، ويفرق بين التحويلات المنسوبة للإعلان والتحويلات الإضافية التي لم تكن لتحدث بدونه.",
        },
        {
          id: "media-buyer-senior-day-15",
          title: "Manage Cross-Channel Performance and Attribution",
          url: "https://support.google.com/analytics/answer/10596866",
          note: "يقارن أداء Meta وGoogle وTikTok وLinkedIn وغيرها باستخدام بيانات موحدة قدر الإمكان. يراجع Platform Attribution مقابل GA4 وCRM وBlended Metrics مثل MER، ويحدد دور كل قناة في اكتساب العملاء وتحويلهم بدل الحكم على كل منصة بمعزل عن رحلة العميل.",
        },
        {
          id: "media-buyer-senior-day-16",
          title:
            "Lead Client Performance Reviews and Strategic Recommendations",
          url: "https://lookerstudio.google.com/",
          note: "يقود Monthly Business Review مع العميل أو الإدارة، ويعرض النتائج مقابل الأهداف والميزانية والتوقعات. يشرح أسباب التغير في الأداء، والقرارات التي تم اتخاذها، والفرص والمخاطر، ويقدم خطة عمل واضحة للفترة القادمة.",
        },
        {
          id: "media-buyer-senior-day-17",
          title: "Manage Advertising Account Risks and Platform Compliance",
          url: "https://www.facebook.com/policies/ads/",
          note: "يراجع Account Health وPolicy Compliance وPayment Issues وTracking Reliability وAccess Permissions. يتابع رفض الإعلانات ومشاكل الحسابات وحدود الإنفاق ومخاطر الاعتماد على قناة واحدة، ويضع إجراءات للحد من توقف الحملات.",
        },
        {
          id: "media-buyer-senior-day-18",
          title: "Lead Media Buying Team and Performance Operations",
          url: "https://www.facebook.com/business/learn",
          note: "يوزع الحسابات والمهام على Media Buyers، ويراجع Campaign Setup وOptimization Decisions وReporting Quality. يضع SOPs وQA Checklists وNaming Conventions وPerformance Review Standards، ويدرب الفريق على التحليل واتخاذ القرارات بدل تنفيذ التعديلات بشكل عشوائي.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Media Buying Research",
          description:
            "استخدام AI في أبحاث السوق والجمهور والمنافسين والمنصات الإعلانية قبل اتخاذ قرارات شراء الميديا.",
          days: [
            {
              id: "media-buyer-ai-research-1",
              title: "Audience and Customer Research",
              url: "https://www.facebook.com/business/insights",
              note: "استخدمي AI لتحليل بيانات الجمهور المتاحة، مراجعات العملاء، أسئلتهم واعتراضاتهم. المطلوب استخراج Audience Segments وPain Points وBuying Motivations، مع التحقق من النتائج من بيانات فعلية.",
            },
            {
              id: "media-buyer-ai-research-2",
              title: "Competitor Advertising Intelligence",
              url: "https://www.facebook.com/ads/library/",
              note: "اجمعي إعلانات المنافسين من Meta Ads Library، واطلبي من AI تصنيف الـ Hooks والـ Offers والـ CTAs والـ Formats والرسائل المتكررة. الناتج Competitor Ads Analysis، مش افتراض إن الإعلان ناجح لمجرد إنه ظاهر.",
            },
            {
              id: "media-buyer-ai-research-3",
              title: "Google Search Demand Research",
              url: "https://ads.google.com/home/tools/keyword-planner/",
              note: "استخدمي Keyword Planner مع AI لتجميع الكلمات حسب Search Intent، واكتشاف الكلمات التجارية والمقارنة والشراء. سلّمي Keyword & Search Intent Map مناسبة لحملات Search.",
            },
            {
              id: "media-buyer-ai-research-4",
              title: "Platform and Policy Research",
              url: "https://www.facebook.com/business/help",
              note: "خلي AI يساعدك في البحث عن تحديثات Meta Ads وGoogle Ads وسياسات الإعلانات والـ Targeting والـ Tracking. لازم ترجعي للمصدر الرسمي وتتأكدي من تاريخ التحديث قبل تطبيق أي معلومة.",
            },
            {
              id: "media-buyer-ai-research-5",
              title: "Creative Trends and Ad Formats Research",
              url: "https://ads.tiktok.com/business/creativecenter/",
              note: "حللي الإعلانات والـ Creative Trends حسب الصناعة والسوق والمنصة. استخدمي AI لاستخراج الأنماط والأفكار القابلة للاختبار، وقدمي Creative Research Report.",
            },
            {
              id: "media-buyer-ai-research-6",
              title: "Media Buying Strategy Research",
              url: "https://skillshop.withgoogle.com/",
              note: "اطلبي من AI مقارنة استراتيجيات الحملات والـ Bidding والـ Funnel حسب هدف النشاط. راجعي التوصيات مع وثائق المنصة وبيانات الحساب قبل اعتمادها.",
            },
            {
              id: "media-buyer-ai-research-7",
              title: "Industry and Competitor Benchmarking",
              url: "https://www.thinkwithgoogle.com/",
              note: "اجمعي تقارير الصناعة ومؤشرات السوق، واستخدمي AI لتنظيمها ومقارنتها. فرّقي بين Benchmark عام وبين Target خاص بالعميل؛ مفيش CPA أو ROAS مضمون لكل نشاط.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Campaign Performance Analysis",
          description:
            "تحويل بيانات الحملات من أرقام إلى تشخيص للمشكلات وفرص تحسين قابلة للتنفيذ.",
          days: [
            {
              id: "media-buyer-ai-analysis-1",
              title: "Campaign Performance Diagnosis",
              url: "https://www.facebook.com/business/tools/ads-manager",
              note: "صدّري بيانات Campaign وAd Set وAd، واستخدمي AI لتحليل Spend وImpressions وReach وCTR وCPC وCPM وConversions وCPA وROAS. المطلوب تحديد أين المشكلة وعلى أي مستوى.",
            },
            {
              id: "media-buyer-ai-analysis-2",
              title: "Budget Pacing and Spend Analysis",
              url: "https://support.google.com/google-ads/",
              note: "حللي الميزانية المخططة مقابل الإنفاق الفعلي والمتبقي. خلي AI يكتشف احتمالات Overspending أو Underspending ويحسب Expected Month-End Spend.",
            },
            {
              id: "media-buyer-ai-analysis-3",
              title: "Audience Performance Analysis",
              url: "https://www.facebook.com/business/help",
              note: "قارني أداء شرائح الجمهور والـ Placements والـ Devices والـ Locations حسب البيانات المتاحة. حددي الشرائح التي تحقق نتائج أفضل، مع الانتباه لحجم العينة واختلاف ظروف المقارنة.",
            },
            {
              id: "media-buyer-ai-analysis-4",
              title: "Creative Performance and Fatigue Analysis",
              url: "https://ads.tiktok.com/business/creativecenter/",
              note: "حللي أداء كل Creative حسب الـ Hook والرسالة والـ Format والـ CTA. راقبي Frequency وتغير CTR وCPA بمرور الوقت، وحددي الإعلانات التي تحتاج Refresh أو اختبار بديل.",
            },
            {
              id: "media-buyer-ai-analysis-5",
              title: "Google Search Terms Analysis",
              url: "https://support.google.com/google-ads/answer/2472708",
              note: "حللي Search Terms باستخدام AI لتصنيفها إلى Relevant وIrrelevant وCommercial وInformational. اقترحي Negative Keywords وفرص كلمات جديدة، ثم راجعيها قبل إضافتها للحساب.",
            },
            {
              id: "media-buyer-ai-analysis-6",
              title: "Conversion Funnel Analysis",
              url: "https://support.google.com/analytics/answer/9327974",
              note: "حللي مراحل Funnel من Ad Click إلى Landing Page View ثم Lead أو Add to Cart ثم Purchase. حددي مرحلة التسرب المحتملة، ولا تنسبي المشكلة للإعلان قبل فحص الموقع والتتبع.",
            },
            {
              id: "media-buyer-ai-analysis-7",
              title: "Attribution and Tracking Analysis",
              url: "https://support.google.com/analytics/",
              note: "قارني نتائج المنصات مع GA4 وCRM والـ Backend عند توافرها. استخدمي AI لاكتشاف فروق Attribution وDuplicate Events وMissing Conversions، مع توضيح اختلاف نماذج الإسناد.",
            },
            {
              id: "media-buyer-ai-analysis-8",
              title: "Profitability and Unit Economics",
              url: "https://support.google.com/merchants/answer/7052112",
              note: "اربطي ROAS بتكلفة المنتج والشحن والخصومات والمرتجعات والـ Gross Margin. احسبي Break-even ROAS وContribution Margin وCAC، لأن ارتفاع ROAS وحده مش دليل كافي على الربحية.",
            },
            {
              id: "media-buyer-ai-analysis-9",
              title: "Campaign Forecasting and Scenario Analysis",
              url: "https://lookerstudio.google.com/",
              note: "استخدمي بيانات الأداء التاريخية لبناء سيناريوهات Budget Increase وBudget Decrease وExpected Conversions. خلي AI يوضح الافتراضات ونطاق النتائج بدل ما يقدم توقعات باعتبارها حقائق.",
            },
            {
              id: "media-buyer-ai-analysis-10",
              title: "Experiment and Incrementality Analysis",
              url: "https://support.google.com/google-ads/answer/6261395",
              note: "استخدمي AI في تصميم وتحليل التجارب ومقارنة Control وTest Groups. حددي الفرضية والـ Primary KPI ومدة الاختبار وحجم العينة، وميّزي بين Correlation والـ Incremental Lift.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Media Buying Deliverables",
          description:
            "إنتاج الملفات والتقارير والتوصيات التي يحتاجها Media Buyer لتشغيل الحساب وتسليم العمل للعميل أو الإدارة.",
          days: [
            {
              id: "media-buyer-ai-production-1",
              title: "Media Plan Generation",
              url: "https://support.google.com/google-ads/",
              note: "استخدمي AI لتحويل الـ Brief إلى Media Plan تشمل القنوات والأهداف والجمهور والميزانية والـ Funnel والـ KPIs وتوزيع الإنفاق. راجعي الحسابات والافتراضات قبل تسليم الخطة.",
            },
            {
              id: "media-buyer-ai-production-2",
              title: "Campaign Structure Documentation",
              url: "https://www.facebook.com/business/help",
              note: "خلي AI يقترح Campaign Structure وNaming Convention على مستوى Campaign وAd Set وAd، مع توضيح الهدف والجمهور والـ Optimization Event.",
            },
            {
              id: "media-buyer-ai-production-3",
              title: "Creative Testing Matrix",
              url: "https://ads.tiktok.com/business/creativecenter/",
              note: "أنشئي Testing Matrix تحتوي على Hypothesis وAudience وCreative Angle وHook وFormat وCTA وPrimary KPI. كل اختبار لازم يجاوب عن سؤال محدد.",
            },
            {
              id: "media-buyer-ai-production-4",
              title: "Campaign Launch QA Checklist",
              url: "https://support.google.com/google-ads/",
              note: "استخدمي AI لإنشاء Checklist لمراجعة الهدف والميزانية والجمهور والـ Placements والـ Tracking والـ Landing Page والروابط والـ UTM وسياسات الإعلان قبل الإطلاق.",
            },
            {
              id: "media-buyer-ai-production-5",
              title: "Tracking and UTM Documentation",
              url: "https://support.google.com/analytics/answer/10917952",
              note: "أنشئي Tracking Plan وUTM Naming Convention باستخدام AI، بحيث يكون لكل حملة مصدر ووسيط واسم واضح. راجعي الروابط والأحداث مع GTM وGA4 قبل الاعتماد.",
            },
            {
              id: "media-buyer-ai-production-6",
              title: "Weekly Campaign Performance Report",
              url: "https://lookerstudio.google.com/",
              note: "حوّلي بيانات الأسبوع إلى تقرير يشمل Spend وResults وCPA وROAS وBudget Pacing وأهم التغيرات. خلي AI يكتب Commentary مبني على الأرقام الفعلية.",
            },
            {
              id: "media-buyer-ai-production-7",
              title: "Monthly Executive Performance Report",
              url: "https://lookerstudio.google.com/",
              note: "جهزي Monthly Report يوضح الأداء مقابل الأهداف، والإنفاق، والربحية المتاحة، والتحديات، وما تم تحسينه، وتوصيات الشهر القادم بلغة مناسبة للإدارة.",
            },
            {
              id: "media-buyer-ai-production-8",
              title: "Optimization Decision Log",
              url: "https://support.google.com/google-ads/",
              note: "استخدمي AI لتوثيق كل قرار Optimization: المشكلة، الدليل، الإجراء، التاريخ، والنتيجة بعد التغيير. الملف ده بيساعدك تميزي التحسين الحقيقي من التغييرات العشوائية.",
            },
            {
              id: "media-buyer-ai-production-9",
              title: "Budget Allocation and Forecast Pack",
              url: "https://lookerstudio.google.com/",
              note: "أنشئي ملف يوضح الميزانية الحالية والمقترحة وتوقعات النتائج والسيناريوهات والمخاطر. خلي كل توصية مرتبطة ببيانات وأسباب واضحة.",
            },
            {
              id: "media-buyer-ai-production-10",
              title: "Client Recommendations Presentation",
              url: "https://www.canva.com/",
              note: "حوّلي التحليل إلى Presentation للإدارة أو العميل: ماذا حدث؟ لماذا؟ ما تأثيره؟ ماذا سنفعل؟ وما القرار المطلوب؟ راجعي كل رقم قبل العرض.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Media Buying Automation",
          description:
            "أتمتة المهام المتكررة ومراقبة الحسابات وربط بيانات الإعلانات بالتقارير والأنظمة الأخرى.",
          days: [
            {
              id: "media-buyer-ai-automation-1",
              title: "Automated Campaign Reporting",
              url: "https://lookerstudio.google.com/",
              note: "اربطي مصادر البيانات المعتمدة بلوحات Looker Studio لتحديث التقارير تلقائيًا. استخدمي AI لتوليد ملخص الأداء، مع مراجعة الأرقام قبل إرسال التقرير.",
            },
            {
              id: "media-buyer-ai-automation-2",
              title: "Budget Pacing Alerts",
              url: "https://n8n.io/",
              note: "ابني Workflow يقرأ الإنفاق بشكل دوري ويقارنه بالميزانية والـ Pacing المستهدف. لو ظهر Overspend أو Underspend يبعت تنبيه للفريق بدل ما يغير الميزانية تلقائيًا.",
            },
            {
              id: "media-buyer-ai-automation-3",
              title: "Performance Anomaly Detection",
              url: "https://n8n.io/",
              note: "استخدمي AI لاكتشاف تغيرات غير معتادة في Spend أو CPA أو Conversion Rate مقارنة بالـ Baseline. لازم التنبيه يوضح حجم التغير والفترة والبيانات التي استند إليها.",
            },
            {
              id: "media-buyer-ai-automation-4",
              title: "Campaign Naming and UTM Validation",
              url: "https://support.google.com/analytics/answer/10917952",
              note: "اعملي Workflow يراجع أسماء الحملات والـ UTM Parameters ويكتشف القيم الناقصة أو المخالفة للـ Naming Convention قبل نشر الروابط أو إدخالها في التقارير.",
            },
            {
              id: "media-buyer-ai-automation-5",
              title: "Creative Fatigue Monitoring",
              url: "https://n8n.io/",
              note: "اعملي متابعة دورية للـ Frequency وCTR وCPA حسب الـ Creative. لو ظهرت إشارات محتملة للإرهاق الإعلاني، يرسل النظام تنبيهًا مع الإعلانات التي تحتاج مراجعة.",
            },
            {
              id: "media-buyer-ai-automation-6",
              title: "Lead Quality Feedback Integration",
              url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
              note: "اربطي نتائج الـ CRM مع بيانات الحملات لتقييم جودة Leads بدل الاكتفاء بعددها. استخدمي التكاملات المعتمدة وموافقات الخصوصية، وراجعي مطابقة البيانات قبل إرسالها للمنصة.",
            },
            {
              id: "media-buyer-ai-automation-7",
              title: "Campaign QA Workflow",
              url: "https://n8n.io/",
              note: "ابني Workflow يراجع عناصر الإطلاق مثل الميزانية والروابط والـ UTM والـ Tracking والـ Naming، ويطلع قائمة بالمشكلات التي تحتاج موافقة Media Buyer قبل النشر.",
            },
            {
              id: "media-buyer-ai-automation-8",
              title: "Optimization Approval Workflow",
              url: "https://n8n.io/",
              note: "خلي AI يقترح تعديل Budget أو Bid أو Audience أو Creative، وبعدها ينشئ Approval Request يحتوي على السبب والتأثير المتوقع. التنفيذ لا يتم إلا بعد موافقة الشخص المسؤول.",
            },
            {
              id: "media-buyer-ai-automation-9",
              title: "Campaign Notifications and Escalations",
              url: "https://n8n.io/",
              note: "اربطي تنبيهات الحساب بـ Slack أو البريد أو أداة إدارة المهام لإبلاغ الفريق بمشكلات Tracking أو انخفاض Delivery أو تجاوز الإنفاق أو توقف الحملات.",
            },
            {
              id: "media-buyer-ai-automation-10",
              title: "Automated Client Reporting Workflow",
              url: "https://n8n.io/",
              note: "ابني دورة شهرية تجمع البيانات، وتحدّث التقرير، وتجهز ملخص AI، ثم ترسل نسخة للمراجعة الداخلية قبل مشاركتها مع العميل.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Media Buying Applications",
          description:
            "بناء تطبيقات داخلية تساعد Media Buyer على إدارة الحسابات والميزانيات والتحليل والتقارير.",
          days: [
            {
              id: "media-buyer-ai-app-1",
              title: "Media Buying Command Center",
              url: "https://lovable.dev/",
              note: "ابني Dashboard تجمع العملاء والحسابات والحملات والميزانيات والـ KPIs والتنبيهات في مكان واحد. خلي لكل عميل مساحة وبيانات منفصلة.",
            },
            {
              id: "media-buyer-ai-app-2",
              title: "Budget Pacing Dashboard",
              url: "https://lovable.dev/",
              note: "اعملي تطبيق يقارن Planned Budget وActual Spend وRemaining Budget ويعرض Daily Pacing وExpected Month-End Spend.",
            },
            {
              id: "media-buyer-ai-app-3",
              title: "Cross-Platform Performance Analyzer",
              url: "https://lovable.dev/",
              note: "ابني أداة تستقبل بيانات Meta وGoogle وTikTok وتوحد أسماء المؤشرات والعملات والفترات، ثم تعرض مقارنة أداء القنوات بدون خلط تعريفات المقاييس.",
            },
            {
              id: "media-buyer-ai-app-4",
              title: "Creative Testing Tracker",
              url: "https://lovable.dev/",
              note: "اعملي Creative Library تسجل كل إعلان ونسخته والـ Hook والـ Angle والجمهور والنتائج والفرضية والقرار النهائي.",
            },
            {
              id: "media-buyer-ai-app-5",
              title: "Media Plan and Budget Planner",
              url: "https://lovable.dev/",
              note: "ابني أداة تدخل فيها أهداف العميل والميزانية والقنوات والافتراضات، وتنتج توزيعًا مقترحًا للإنفاق مع سيناريوهات متعددة.",
            },
            {
              id: "media-buyer-ai-app-6",
              title: "ROAS and Profitability Calculator",
              url: "https://lovable.dev/",
              note: "اعملي Calculator لحساب Break-even ROAS وCAC وContribution Margin وNet Revenue بعد إدخال التكاليف والمرتجعات والخصومات.",
            },
            {
              id: "media-buyer-ai-app-7",
              title: "Campaign QA and Tracking Checker",
              url: "https://lovable.dev/",
              note: "ابني Checklist تراجع إعدادات الحملات والروابط والـ UTM والـ Pixel Events والـ Conversion Tracking وتسجل الأخطاء قبل الإطلاق.",
            },
            {
              id: "media-buyer-ai-app-8",
              title: "Lead Quality Dashboard",
              url: "https://lovable.dev/",
              note: "اعملي Dashboard يربط عدد Leads بمراحل CRM مثل Contacted وQualified وOpportunity وWon، ويقارن تكلفة كل مرحلة حسب الحملة.",
            },
            {
              id: "media-buyer-ai-app-9",
              title: "Campaign Experiment Tracker",
              url: "https://lovable.dev/",
              note: "ابني مساحة لإدارة التجارب تشمل Hypothesis وControl وVariant وPrimary KPI وSample Size وDuration والنتيجة والاستنتاج.",
            },
            {
              id: "media-buyer-ai-app-10",
              title: "Client Reporting Portal",
              url: "https://lovable.dev/",
              note: "اعملي بوابة للعميل تعرض تقاريره المعتمدة والميزانية والنتائج والتوصيات وسجل التحديثات، مع صلاحيات وصول منفصلة لكل عميل.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Media Buyer AI Agent",
          description:
            "مساعد ذكي متخصص في إدارة وتحليل الحملات الإعلانية. يقرأ البيانات المصرح بها، يكتشف المشكلات، ويقترح قرارات تحسين مدعومة بالأدلة.",
          days: [
            {
              id: "media-buyer-agent-single-1",
              title: "Media Buyer Agent Architecture",
              url: "https://platform.openai.com/docs/",
              note: "صممي Media Buyer Copilot وحددي دوره ومدخلاته ومخرجاته: Campaign Data وMedia Plan وCreative Assets وCRM Outcomes. لازم يعرف الفرق بين البيانات الفعلية والافتراضات.",
            },
            {
              id: "media-buyer-agent-single-2",
              title: "Advertising Account Data Integration",
              url: "https://developers.facebook.com/docs/marketing-api/",
              note: "اربطي الـ Agent بمصادر بيانات الإعلانات من خلال API أو Connectors معتمدة وبصلاحيات مناسبة. ابدئي Read-Only، وسجلي مصدر كل معلومة وتاريخ تحديثها.",
            },
            {
              id: "media-buyer-agent-single-3",
              title: "Campaign Brief Understanding",
              url: "https://platform.openai.com/docs/guides/",
              note: "خلي الـ Agent يستقبل Brief العميل ويستخرج Business Objective وTarget Audience وBudget وOffer وFunnel وKPIs، ويطلب توضيح أي معلومات ناقصة.",
            },
            {
              id: "media-buyer-agent-single-4",
              title: "Campaign Performance Investigation",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "خلي الـ Agent يحلل مستويات Campaign وAd Set وAd ويحدد المؤشرات غير الطبيعية، ويعرض الأدلة التي اعتمد عليها بدل ما يكتفي بجملة عامة زي الأداء ضعيف.",
            },
            {
              id: "media-buyer-agent-single-5",
              title: "Audience and Competitor Intelligence",
              url: "https://www.facebook.com/ads/library/",
              note: "خلي الـ Agent يلخص أبحاث الجمهور والمنافسين ويقترح فرص استهداف ورسائل إعلانية للاختبار، مع فصل الملاحظات المؤكدة عن الفرضيات.",
            },
            {
              id: "media-buyer-agent-single-6",
              title: "Budget and Bidding Recommendations",
              url: "https://support.google.com/google-ads/",
              note: "خلي الـ Agent يراجع Budget Pacing وBidding وCPA وROAS ويقدم بدائل لتوزيع الإنفاق. لازم يوضح أثر كل بديل والمخاطر والافتراضات.",
            },
            {
              id: "media-buyer-agent-single-7",
              title: "Creative Performance Recommendations",
              url: "https://ads.tiktok.com/business/creativecenter/",
              note: "خلي الـ Agent يربط نتائج الإعلانات بعناصر الـ Creative ويقترح Hooks وAngles وVariations جديدة بناءً على نقاط الضعف والفرص المكتشفة.",
            },
            {
              id: "media-buyer-agent-single-8",
              title: "Tracking and Attribution Assistant",
              url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
              note: "خلي الـ Agent يراجع Tracking Diagnostics وUTM وGA4 ونتائج CRM، ويكشف الاختلافات المحتملة ويجهز خطوات فحصها، دون تغيير إعدادات التتبع بنفسه.",
            },
            {
              id: "media-buyer-agent-single-9",
              title: "Optimization Decision Engine",
              url: "https://platform.openai.com/docs/guides/function-calling",
              note: "صممي Decision Framework يربط كل مشكلة بإجراء محتمل وشروط تطبيقه والبيانات المطلوبة ومخاطره. مثال: انخفاض Conversion Rate يستدعي فحص Funnel قبل اقتراح زيادة الميزانية.",
            },
            {
              id: "media-buyer-agent-single-10",
              title: "Automated Reporting and Recommendations",
              url: "https://lookerstudio.google.com/",
              note: "خلي الـ Agent ينتج تقريرًا أسبوعيًا يوضح النتائج والتغيرات وأسبابها المحتملة والتوصيات والأولويات. كل رقم لازم يكون قابلًا للرجوع لمصدره.",
            },
            {
              id: "media-buyer-agent-single-11",
              title: "Human Approval and Campaign Execution",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "جهزي Approval Workflow قبل أي تغيير فعلي في الميزانيات أو الـ Bids أو إيقاف الحملات أو نشر الإعلانات. الـ Agent يقترح ويجهز التغيير، والـ Media Buyer يعتمد التنفيذ.",
            },
            {
              id: "media-buyer-agent-single-12",
              title: "Agent Evaluation and Performance Monitoring",
              url: "https://platform.openai.com/docs/guides/evals",
              note: "اختبري دقة التحليل والتوصيات باستخدام حالات حقيقية ونتائج معروفة. قيسي نسبة الأخطاء والتوصيات غير المدعومة ومدى التزامه بحدود الصلاحيات.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Media Buying System",
          description:
            "نظام Agents متخصصين، كل Agent مسؤول عن جزء من دورة شراء الميديا، مع Orchestrator يجمع النتائج ويجهز توصيات موحدة للـ Media Buyer.",
          agents: {
            campaignResearchAgent: {
              title: "Campaign Research Agent",
              description:
                "مسؤول عن تجميع وفهم معلومات السوق والجمهور والمنافسين قبل بناء الخطة.",
              days: [
                {
                  id: "media-buyer-agent-research-1",
                  title: "Market and Audience Research",
                  url: "https://www.thinkwithgoogle.com/",
                  note: "يجمع معلومات السوق وسلوك الجمهور ويصنف الشرائح والاحتياجات والاعتراضات، ويقدم Research Summary بالمصادر.",
                },
                {
                  id: "media-buyer-agent-research-2",
                  title: "Competitor Ads Analysis",
                  url: "https://www.facebook.com/ads/library/",
                  note: "يراجع إعلانات المنافسين ويصنف الـ Offers والـ Hooks والـ Creatives والرسائل المتكررة، ويحدد فرص الاختبار.",
                },
              ],
            },

            mediaPlannerAgent: {
              title: "Media Planning Agent",
              description:
                "مسؤول عن تحويل أهداف العميل والميزانية إلى خطة شراء ميديا قابلة للمراجعة.",
              days: [
                {
                  id: "media-buyer-agent-planner-1",
                  title: "Media Plan Builder",
                  url: "https://support.google.com/google-ads/",
                  note: "يجهز خطة القنوات والأهداف والجمهور والميزانية والـ Funnel والـ KPIs بناءً على الـ Brief والقيود المتاحة.",
                },
                {
                  id: "media-buyer-agent-planner-2",
                  title: "Budget Scenario Planning",
                  url: "https://lookerstudio.google.com/",
                  note: "يقارن سيناريوهات توزيع الميزانية ويعرض Expected Results والافتراضات والمخاطر، بدون تقديم التوقعات كضمان.",
                },
              ],
            },

            platformSetupAgent: {
              title: "Campaign Setup and QA Agent",
              description:
                "مسؤول عن مراجعة بنية الحملات والإعدادات والتأكد من اكتمال متطلبات الإطلاق.",
              days: [
                {
                  id: "media-buyer-agent-setup-1",
                  title: "Campaign Structure Review",
                  url: "https://www.facebook.com/business/tools/ads-manager",
                  note: "يراجع أسماء الحملات والـ Objectives والـ Ad Sets والـ Ads والـ Audiences والـ Optimization Events مقابل الخطة المعتمدة.",
                },
                {
                  id: "media-buyer-agent-setup-2",
                  title: "Pre-Launch Quality Assurance",
                  url: "https://support.google.com/google-ads/",
                  note: "ينشئ قائمة بالمشكلات المحتملة في الميزانية والروابط والـ UTM والـ Tracking والـ Creative والسياسات، ويوقف اعتماد الإطلاق لحين المراجعة البشرية.",
                },
              ],
            },

            trackingAgent: {
              title: "Tracking and Attribution Agent",
              description:
                "مسؤول عن مراقبة جودة بيانات التحويل والربط بين المنصات والتحليلات والـ CRM.",
              days: [
                {
                  id: "media-buyer-agent-tracking-1",
                  title: "Conversion Tracking Audit",
                  url: "https://support.google.com/tagmanager/",
                  note: "يراجع الأحداث والـ Tags والـ Triggers والـ Conversion Configuration ويحدد الأحداث المفقودة أو المكررة.",
                },
                {
                  id: "media-buyer-agent-tracking-2",
                  title: "Attribution Reconciliation",
                  url: "https://support.google.com/analytics/",
                  note: "يقارن نتائج المنصات وGA4 والـ CRM، ويشرح الفروق المحتملة الناتجة عن Attribution Windows أو اختلاف تعريف التحويل.",
                },
              ],
            },

            performanceAnalystAgent: {
              title: "Performance Analyst Agent",
              description:
                "مسؤول عن قراءة أرقام الحملات واكتشاف التغيرات ومسببات الأداء.",
              days: [
                {
                  id: "media-buyer-agent-performance-1",
                  title: "Cross-Platform Performance Analysis",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع مؤشرات القنوات ويقارن Spend وCTR وCPC وCPA وROAS وConversions على أساس موحد.",
                },
                {
                  id: "media-buyer-agent-performance-2",
                  title: "Performance Anomaly Detection",
                  url: "https://n8n.io/",
                  note: "يراقب التغيرات غير المعتادة في النتائج ويحدد الحسابات والحملات والفترات المتأثرة، مع إظهار الأدلة.",
                },
              ],
            },

            audienceAnalystAgent: {
              title: "Audience Intelligence Agent",
              description:
                "مسؤول عن تحليل شرائح الجمهور وجودة الوصول والاستجابة.",
              days: [
                {
                  id: "media-buyer-agent-audience-1",
                  title: "Audience Segment Analysis",
                  url: "https://www.facebook.com/business/help",
                  note: "يقارن شرائح الجمهور والـ Locations والـ Placements والـ Devices ويحدد فرص الاختبار حسب الأداء المتاح.",
                },
                {
                  id: "media-buyer-agent-audience-2",
                  title: "Audience Overlap and Fatigue Review",
                  url: "https://www.facebook.com/business/help",
                  note: "يراجع مؤشرات التداخل والإرهاق المحتملة ويقترح حلولًا مثل Creative Refresh أو اختبار شرائح جديدة.",
                },
              ],
            },

            creativeAnalystAgent: {
              title: "Creative Intelligence Agent",
              description:
                "مسؤول عن تحليل أداء الإعلانات من زاوية الرسالة والـ Hook والـ Format والـ CTA.",
              days: [
                {
                  id: "media-buyer-agent-creative-1",
                  title: "Creative Performance Diagnosis",
                  url: "https://ads.tiktok.com/business/creativecenter/",
                  note: "يحلل أداء كل Creative ويحدد العناصر المرتبطة بتحسن أو تراجع النتائج، مع مراعاة اختلاف الجمهور والميزانية.",
                },
                {
                  id: "media-buyer-agent-creative-2",
                  title: "Creative Testing Recommendations",
                  url: "https://www.facebook.com/business/help",
                  note: "يقترح Variations جديدة للـ Hooks والـ Angles والـ Formats، ويجهز خطة اختبار بفرضيات ومؤشرات قياس واضحة.",
                },
              ],
            },

            searchAnalystAgent: {
              title: "Search and Keyword Analyst Agent",
              description:
                "مسؤول عن تحليل Google Search campaigns والكلمات وSearch Terms.",
              days: [
                {
                  id: "media-buyer-agent-search-1",
                  title: "Search Terms Classification",
                  url: "https://support.google.com/google-ads/answer/2472708",
                  note: "يصنف Search Terms حسب نية البحث ومدى ارتباطها بالنشاط ويحدد الكلمات التي تحتاج مراجعة.",
                },
                {
                  id: "media-buyer-agent-search-2",
                  title: "Keyword and Negative Keyword Recommendations",
                  url: "https://ads.google.com/home/tools/keyword-planner/",
                  note: "يقترح كلمات جديدة وNegative Keywords بناءً على البيانات الفعلية والـ Search Intent، ولا يضيفها للحساب دون اعتماد.",
                },
              ],
            },

            landingPageAgent: {
              title: "Landing Page and CRO Agent",
              description:
                "مسؤول عن تحليل تجربة ما بعد الضغط على الإعلان ومعدلات التحويل.",
              days: [
                {
                  id: "media-buyer-agent-cro-1",
                  title: "Landing Page Conversion Analysis",
                  url: "https://support.google.com/analytics/",
                  note: "يراجع Landing Page Views وConversion Rate وForm Completion وCheckout Drop-off ويحدد نقاط التسرب المحتملة.",
                },
                {
                  id: "media-buyer-agent-cro-2",
                  title: "Conversion Rate Optimization Suggestions",
                  url: "https://www.nngroup.com/articles/",
                  note: "يجهز فرضيات لتحسين وضوح العرض والـ CTA والنموذج وسرعة الصفحة وتجربة الموبايل، مع اقتراح اختبارات قابلة للقياس.",
                },
              ],
            },

            profitabilityAgent: {
              title: "Profitability and Forecast Agent",
              description:
                "مسؤول عن ربط نتائج الحملات بالربحية والتكلفة التجارية الفعلية.",
              days: [
                {
                  id: "media-buyer-agent-profit-1",
                  title: "Unit Economics Analysis",
                  url: "https://lookerstudio.google.com/",
                  note: "يحسب CAC وBreak-even ROAS وContribution Margin باستخدام التكاليف الفعلية المتاحة، ويحدد حدود الأداء المقبولة حسب النشاط.",
                },
                {
                  id: "media-buyer-agent-profit-2",
                  title: "Revenue and Budget Forecasting",
                  url: "https://lookerstudio.google.com/",
                  note: "يبني توقعات الإنفاق والنتائج والإيرادات في سيناريوهات مختلفة، ويوضح مستوى الثقة والافتراضات.",
                },
              ],
            },

            experimentAgent: {
              title: "Experiment and Incrementality Agent",
              description: "مسؤول عن تصميم التجارب وقياس أثر تغييرات الحملات.",
              days: [
                {
                  id: "media-buyer-agent-experiment-1",
                  title: "Experiment Design",
                  url: "https://support.google.com/google-ads/answer/6261395",
                  note: "يجهز فرضيات الاختبار والـ Control والـ Variant والـ Primary KPI والمدة والعوامل التي قد تؤثر على النتيجة.",
                },
                {
                  id: "media-buyer-agent-experiment-2",
                  title: "Experiment Results Evaluation",
                  url: "https://support.google.com/google-ads/",
                  note: "يحلل النتائج ويحدد هل الاختبار قدم دليلًا كافيًا على التحسن أم يحتاج عينة أو مدة إضافية.",
                },
              ],
            },

            reportingAgent: {
              title: "Media Buying Reporting Agent",
              description:
                "مسؤول عن تجميع النتائج وتحويلها إلى تقارير واضحة للإدارة والعملاء.",
              days: [
                {
                  id: "media-buyer-agent-reporting-1",
                  title: "Weekly and Monthly Reporting",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع مؤشرات الأداء ويجهز التقارير الدورية مع مقارنة الفترات والأهداف والميزانيات.",
                },
                {
                  id: "media-buyer-agent-reporting-2",
                  title: "Executive Insights and Recommendations",
                  url: "https://platform.openai.com/docs/",
                  note: "يحول النتائج إلى Executive Summary يوضح ما حدث ولماذا وما التوصيات والقرارات المطلوبة، مع ربط كل استنتاج بمصدره.",
                },
              ],
            },

            mediaBuyingOrchestratorAgent: {
              title: "Media Buying Orchestrator Agent",
              description:
                "المنسق الرئيسي الذي يستقبل طلبات العمل ويوزعها على الـ Specialist Agents ويجمع مخرجاتهم.",
              days: [
                {
                  id: "media-buyer-agent-orchestrator-1",
                  title: "Multi-Agent Task Routing",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يستقبل طلب مثل حلل أداء حساب العميل، ويقسمه إلى مهام: Performance وTracking وCreative وAudience وProfitability، ثم يوزعها على الـ Agents المختصين.",
                },
                {
                  id: "media-buyer-agent-orchestrator-2",
                  title: "Cross-Agent Findings Reconciliation",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يجمع نتائج المتخصصين ويكتشف التعارضات؛ مثل Agent يقترح زيادة الميزانية بينما Agent الربحية يكتشف أن هامش المساهمة سلبي.",
                },
                {
                  id: "media-buyer-agent-orchestrator-3",
                  title: "Decision Brief and Approval Queue",
                  url: "https://n8n.io/",
                  note: "ينتج Decision Brief مرتب حسب الأولوية والتأثير والتكلفة والمخاطر، ويحول القرارات التي تحتاج تدخلًا إلى Approval Queue للـ Media Buyer.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات التي تظهر في بطاقة النظرة العامة
     * ----------------------------------------------------- */

    skills: [
      "Meta Ads",
      "Google Ads",
      "Campaign Analytics",
      "Creative Testing",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Media Buyer
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / الإعلانات المدفوعة",

      level: "الدور الوظيفي",

      title: "Media Buyer",

      arabicTitle: "متخصص شراء وإدارة الإعلانات المدفوعة",

      intro:
        "ملف واحد يجمع مصادر التعلّم، الأدوات، والتجارب الواقعية — وكل رابط في مكانه، مهما زاد العدد.",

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
        "يخطط الحملات الإعلانية المدفوعة وينفّذها ويتابعها، ثم يحلل النتائج ويجرب تحسينات تساعد على الوصول إلى أهداف العمل.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "إعداد الحملات والجمهور",
        "اختبار الإعلانات والرسائل",
        "متابعة الميزانية والنتائج",
        "استخلاص فرص التحسين",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "كل منصة لها بطاقة مستقلة. تُدار القنوات والمراجع من بيانات الدور المكتوبة داخل ملف JavaScript.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "المصدر الرئيسي هو المنصة؛ والقنوات أو الأشخاص عناصر متفرعة تحته. هكذا تظل القائمة سهلة التصفح حتى مع عشرات الروابط.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Media Buyer",

      dayIntro: "شاهدي أمثلة واقعية مقسّمة حسب المستوى الوظيفي.",

      junior: "Junior Media Buyer",

      senior: "Senior Media Buyer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تُدار القنوات والمراجع والأدوات والأمثلة من البيانات الثابتة داخل ملف JavaScript.",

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

      crumb: "Marketing & Growth / Paid Media",

      level: "ROLE PROFILE",

      title: "Media Buyer",

      arabicTitle: "Paid media planning & buying",

      intro:
        "One home for learning sources, tools, and real-world experiences—organized by source, even as your library grows.",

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
        "Plans, launches, and monitors paid campaigns, then studies performance and tests improvements tied to business goals.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Campaign & audience setup",
        "Ad and messaging tests",
        "Budget and performance checks",
        "Finding optimization opportunities",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "Each platform has its own card. Channels and references are managed in the role data defined in this JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "The platform is the parent source; channels and creators live underneath. The structure stays easy to scan as the list grows.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Media Buyer",

      dayIntro: "Explore practical examples organized by career level.",

      junior: "Junior Media Buyer",

      senior: "Senior Media Buyer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "Channels, references, tools, and examples are managed in the static data inside this JavaScript file.",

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
      "[Media Buyer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "media-buyer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Media Buyer] Failed to register Media Buyer profile.");

    return;
  }

  console.info("[Media Buyer] Profile registered successfully.");
})();
