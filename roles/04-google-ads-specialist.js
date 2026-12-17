(() => {
  "use strict";

  /*
   * =========================================================
   * GOOGLE ADS SPECIALIST — ROLE PROFILE
   * =========================================================
   *
   * 1. بيانات التخصص.
   * 2. مصادر التعلم الرسمية.
   * 3. الأدوات والمنصات.
   * 4. المفاهيم الفنية.
   * 5. مؤشرات الأداء والمعادلات.
   * 6. التطبيقات العملية.
   * 7. المشاكل والحلول.
   * 8. يوم العمل Junior / Mid / Senior.
   * 9. المهارات والمسار الوظيفي.
   *
   * =========================================================
   */

  const data = {
    /* =======================================================
     * VISUAL SOURCES
     * ===================================================== */

    sources: {
      youtube: [],
      facebook: [],
      instagram: [],
      tiktok: [],
      communities: [],
    },

    /* =======================================================
     * KNOWLEDGE
     * ===================================================== */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Google Skillshop",
        url: "https://skillshop.withgoogle.com/",
        note: "المصدر الرسمي للتعلم والحصول على شهادات Google Ads وGoogle Analytics.",
      },

      {
        id: "knowledge-2",
        title: "Google Ads Help Center",
        url: "https://support.google.com/google-ads/",
        note: "التوثيق الرسمي لإعداد الحملات وإدارة الحسابات وحل المشكلات.",
      },

      {
        id: "knowledge-3",
        title: "Google Ads Policies",
        url: "https://support.google.com/adspolicy/",
        note: "سياسات الإعلانات والمنتجات والخدمات والمحتوى المسموح به.",
      },

      {
        id: "knowledge-4",
        title: "Google Ads API",
        url: "https://developers.google.com/google-ads/api",
        note: "التوثيق البرمجي لإدارة الحملات والتقارير والبيانات الإعلانية.",
      },

      {
        id: "knowledge-5",
        title: "Google Ads Scripts",
        url: "https://developers.google.com/google-ads/scripts",
        note: "أتمتة المهام الإعلانية وإعداد التقارير وإدارة الحسابات باستخدام JavaScript.",
      },

      {
        id: "knowledge-6",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل سلوك المستخدم ومصادر الزيارات والتحويلات.",
      },

      {
        id: "knowledge-7",
        title: "Google Analytics Help",
        url: "https://support.google.com/analytics/",
        note: "مراجع إعداد GA4 وقياس الأحداث والتحويلات والتقارير.",
      },

      {
        id: "knowledge-8",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع وإعداد أحداث التحويل.",
      },

      {
        id: "knowledge-9",
        title: "Google Merchant Center",
        url: "https://merchants.google.com/",
        note: "إدارة بيانات المنتجات وموجز المنتجات ومتطلبات عرضها على Google.",
      },

      {
        id: "knowledge-10",
        title: "Google Search Central",
        url: "https://developers.google.com/search",
        note: "فهم محركات البحث والفهرسة وتحسين المواقع ونتائج البحث العضوية.",
      },

      {
        id: "knowledge-11",
        title: "Think with Google",
        url: "https://www.thinkwithgoogle.com/",
        note: "أبحاث سلوك المستهلك واتجاهات البحث والتسويق الرقمي.",
      },

      {
        id: "knowledge-12",
        title: "Google Ads Transparency Center",
        url: "https://adstransparency.google.com/",
        note: "الاطلاع على الإعلانات التي يعرضها المعلنون عبر خدمات Google.",
      },

      {
        id: "knowledge-13",
        title: "Google Ads Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "بحث الكلمات المفتاحية وتقدير أحجام البحث وتوقعات الحملات.",
      },

      {
        id: "knowledge-14",
        title: "Google Ads Optimization Score",
        url: "https://support.google.com/google-ads/answer/9061546",
        note: "فهم توصيات التحسين ودرجة التحسين داخل الحساب.",
      },

      {
        id: "knowledge-15",
        title: "Google Ads Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "إعداد وتتبع التحويلات وقياس النتائج الإعلانية.",
      },

      {
        id: "knowledge-16",
        title: "Google Ads Measurement",
        url: "https://support.google.com/google-ads/topic/3122885",
        note: "مراجع القياس والإسناد والتحويلات وتحليل الأداء.",
      },

      {
        id: "knowledge-17",
        title: "Google Ads YouTube Advertising",
        url: "https://ads.google.com/home/campaigns/video-ads/",
        note: "تعلم إعلانات الفيديو وYouTube واستراتيجيات الوصول والتفاعل.",
      },

      {
        id: "knowledge-18",
        title: "Google Ads Performance Max",
        url: "https://support.google.com/google-ads/answer/10724817",
        note: "التعرف على حملات Performance Max واستخدام الأصول وإشارات الجمهور.",
      },

      {
        id: "knowledge-19",
        title: "Google Ads Search Campaigns",
        url: "https://support.google.com/google-ads/answer/9510373",
        note: "إعداد حملات البحث وفهم الكلمات المفتاحية والإعلانات.",
      },

      {
        id: "knowledge-20",
        title: "Google Ads Display Campaigns",
        url: "https://support.google.com/google-ads/answer/2404190",
        note: "التعرف على إعلانات الشبكة الإعلانية والاستهداف والمواد الإبداعية.",
      },
    ],

    /* =======================================================
     * TOOLS
     * ===================================================== */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Campaign Structure",
          year: null,
          url: "",
          note: "فهم هيكل الحملة الإعلانية وتقسيمها إلى Campaign وAd Groups وAds، وتنظيم الكلمات المفتاحية والإعلانات والميزانيات حسب المنتجات والخدمات وأهداف النشاط التجاري.",
        },
        {
          id: "before-2",
          title: "Campaign Objectives",
          year: null,
          url: "",
          note: "تحديد الهدف من الحملة، مثل Sales وLeads وWebsite Traffic وBrand Awareness، واختيار نوع الحملة المناسب للنتيجة التجارية المطلوبة.",
        },
        {
          id: "before-3",
          title: "Keyword Research",
          year: null,
          url: "",
          note: "دراسة الكلمات التي يستخدمها العملاء عند البحث عن المنتجات والخدمات، وتصنيفها حسب نية البحث Search Intent ومدى ارتباطها بالعرض التجاري.",
        },
        {
          id: "before-4",
          title: "Keyword Match Types",
          year: null,
          url: "",
          note: "فهم أنواع مطابقة الكلمات المفتاحية: Broad Match وPhrase Match وExact Match، وكيف يؤثر كل نوع على نطاق عمليات البحث التي يمكن أن تعرض الإعلان.",
        },
        {
          id: "before-5",
          title: "Negative Keywords",
          year: null,
          url: "",
          note: "تحديد الكلمات غير المناسبة وإضافتها ككلمات مستبعدة لمنع ظهور الإعلانات في عمليات بحث لا تتوافق مع المنتج أو الخدمة، وتقليل الإنفاق غير المفيد.",
        },
        {
          id: "before-6",
          title: "Search Terms Analysis",
          year: null,
          url: "",
          note: "تحليل عبارات البحث الفعلية التي أدت إلى ظهور الإعلانات أو النقر عليها، واكتشاف الكلمات ذات الأداء الجيد والبحث غير المرتبط وإضافته إلى استراتيجية الكلمات المفتاحية.",
        },
        {
          id: "before-7",
          title: "Audience Research",
          year: null,
          url: "",
          note: "دراسة الجمهور المستهدف واحتياجاته ومشكلاته ودوافع الشراء والموقع الجغرافي واللغة والسلوك الشرائي، لتحديد الرسائل والعروض المناسبة.",
        },
        {
          id: "before-8",
          title: "Campaign Types",
          year: null,
          url: "",
          note: "فهم أنواع الحملات في Google Ads مثل Search وDisplay وVideo وShopping وDemand Gen وPerformance Max، واختيار النوع بناءً على هدف النشاط التجاري والجمهور.",
        },
        {
          id: "before-9",
          title: "Ad Copywriting",
          year: null,
          url: "",
          note: "كتابة Headlines وDescriptions للإعلانات، مع إبراز القيمة التي يحصل عليها العميل واستخدام الكلمات المناسبة وCall To Action واضح ومتوافق مع سياسات Google.",
        },
        {
          id: "before-10",
          title: "Responsive Search Ads",
          year: null,
          url: "",
          note: "تجهيز عدة عناوين وأوصاف داخل الإعلان المتجاوب، ليقوم Google بتجربة تركيبات مختلفة وتحديد العناصر المناسبة لعمليات البحث المختلفة.",
        },
        {
          id: "before-11",
          title: "Ad Assets",
          year: null,
          url: "",
          note: "استخدام عناصر الإعلان الإضافية مثل Sitelinks وCallouts وStructured Snippets وCall Assets وImage Assets، لإضافة معلومات وروابط وطرق تواصل تساعد الإعلان.",
        },
        {
          id: "before-12",
          title: "Quality Score",
          year: null,
          url: "",
          note: "فهم مؤشر جودة الكلمات المفتاحية في Search Campaigns، والذي يعتمد على Expected CTR وAd Relevance وLanding Page Experience. يُستخدم كمؤشر تشخيصي وليس هدفًا تجاريًا بحد ذاته.",
        },
        {
          id: "before-13",
          title: "Ad Rank",
          year: null,
          url: "",
          note: "فهم كيفية تحديد أهلية الإعلان وموقعه في المزاد بناءً على عوامل متعددة، منها المزايدة وجودة الإعلان والصفحة المقصودة وسياق البحث وتأثير عناصر الإعلان.",
        },
        {
          id: "before-14",
          title: "Bidding Strategies",
          year: null,
          url: "",
          note: "اختيار استراتيجية المزايدة المناسبة، مثل Manual CPC وMaximize Clicks وMaximize Conversions وTarget CPA وTarget ROAS، حسب هدف الحملة وكمية بيانات التحويل المتاحة.",
        },
        {
          id: "before-15",
          title: "Conversion Tracking",
          year: null,
          url: "",
          note: "إعداد وتتبع الإجراءات المهمة للنشاط التجاري مثل Purchases وForm Submissions وPhone Calls وSign-ups، والتأكد من تسجيل التحويلات بشكل صحيح قبل تقييم أداء الحملات.",
        },
        {
          id: "before-16",
          title: "Attribution",
          year: null,
          url: "",
          note: "فهم كيفية إسناد قيمة التحويل إلى التفاعلات الإعلانية المختلفة، ومراجعة Attribution Models وConversion Windows والفرق بين بيانات Google Ads وGoogle Analytics.",
        },
        {
          id: "before-17",
          title: "Landing Page Optimization",
          year: null,
          url: "",
          note: "تحسين الصفحة المقصودة من حيث سرعة التحميل ووضوح العرض وتوافق المحتوى مع الإعلان وسهولة إتمام الشراء أو إرسال البيانات، ومراجعة تجربة الموبايل.",
        },
        {
          id: "before-18",
          title: "Budget Optimization",
          year: null,
          url: "",
          note: "توزيع الميزانية بين الحملات والمجموعات الإعلانية وفق الأولوية والأداء وحجم الطلب، ومراقبة الإنفاق اليومي والشهري وتجنب استنزاف الميزانية على نتائج ضعيفة.",
        },
        {
          id: "before-19",
          title: "A/B Testing",
          year: null,
          url: "",
          note: "اختبار عناصر مختلفة مثل الكلمات المفتاحية والعناوين والعروض وصفحات الهبوط واستراتيجيات المزايدة، ومقارنة النتائج بناءً على بيانات كافية بدل الاعتماد على الانطباعات.",
        },
        {
          id: "before-20",
          title: "Campaign Scaling",
          year: null,
          url: "",
          note: "توسيع الحملات التي تحقق نتائج جيدة من خلال زيادة الميزانية أو توسيع الكلمات والجمهور أو إضافة حملات جديدة، مع مراقبة تكلفة التحويل والعائد والربحية.",
        },
        {
          id: "before-21",
          title: "Impression Share",
          year: null,
          url: "",
          note: "قياس نسبة مرات ظهور الإعلان الفعلية إلى إجمالي مرات الظهور المؤهلة التي كان يمكن أن يحصل عليها، ومراجعة Lost Impression Share بسبب الميزانية أو ترتيب الإعلان.",
        },
        {
          id: "before-22",
          title: "CPM",
          year: null,
          url: "",
          note: "Cost Per 1,000 Impressions: تكلفة ألف ظهور. Formula: (Ad Spend / Impressions) * 1000. مثال: إنفاق 50 دولارًا مقابل 10,000 ظهور يعني CPM = 5 دولارات.",
        },
        {
          id: "before-23",
          title: "CPC",
          year: null,
          url: "",
          note: "Cost Per Click: متوسط تكلفة النقرة. Formula: Ad Spend / Clicks. مثال: إنفاق 50 دولارًا مقابل 100 نقرة يعني CPC = 0.50 دولار.",
        },
        {
          id: "before-24",
          title: "CTR",
          year: null,
          url: "",
          note: "Click-Through Rate: نسبة النقر إلى الظهور. Formula: (Clicks / Impressions) * 100. مثال: 50 نقرة من 1,000 ظهور تعني CTR = 5%.",
        },
        {
          id: "before-25",
          title: "CPA",
          year: null,
          url: "",
          note: "Cost Per Acquisition: متوسط تكلفة الحصول على تحويل أو عميل حسب تعريف الهدف. Formula: Ad Spend / Number of Conversions. مثال: إنفاق 100 دولار مقابل 10 تحويلات يعني CPA = 10 دولارات.",
        },
        {
          id: "before-26",
          title: "CPL",
          year: null,
          url: "",
          note: "Cost Per Lead: متوسط تكلفة الحصول على عميل محتمل. Formula: Ad Spend / Number of Leads. مثال: إنفاق 100 دولار مقابل 20 Lead يعني CPL = 5 دولارات.",
        },
        {
          id: "before-27",
          title: "ROAS",
          year: null,
          url: "",
          note: "Return On Ad Spend: الإيرادات المنسوبة للإعلانات مقارنة بالإنفاق الإعلاني. Formula: Conversion Value / Ad Spend. مثال: إيرادات 500 دولار مقابل إنفاق 100 دولار تعني ROAS = 5x. لا يمثل صافي الربح.",
        },
        {
          id: "before-28",
          title: "ROI",
          year: null,
          url: "",
          note: "Return On Investment: العائد على الاستثمار بعد احتساب الربح والتكاليف. Formula: ((Net Profit - Investment Cost) / Investment Cost) * 100. يجب تحديد جميع التكاليف الداخلة في الحساب.",
        },
        {
          id: "before-29",
          title: "CVR",
          year: null,
          url: "",
          note: "Conversion Rate: معدل التحويل. Formula: (Conversions / Clicks) * 100. مثال: 20 عملية شراء من 400 نقرة تعني CVR = 5%. يمكن استخدام الزوار بدل النقرات حسب تعريف التقرير.",
        },
        {
          id: "before-30",
          title: "Cost Per Result",
          year: null,
          url: "",
          note: "متوسط تكلفة النتيجة المطلوبة من الحملة. Formula: Ad Spend / Number of Results. نوع النتيجة يعتمد على هدف الحملة، مثل النقرات أو المكالمات أو عمليات الشراء.",
        },
        {
          id: "before-31",
          title: "Conversion Value",
          year: null,
          url: "",
          note: "القيمة المالية التي يتم تسجيلها للتحويلات، مثل قيمة الطلبات والمشتريات. تُستخدم في تحليل الإيرادات وحساب ROAS وتحسين الحملات التي تعتمد على قيمة التحويل.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/microsoft-365/excel",
          note: "تحليل بيانات الحملات والكلمات المفتاحية باستخدام المعادلات والجداول المحورية Pivot Tables، ومقارنة الأداء وإعداد تقارير الميزانيات والتحويلات.",
        },
        {
          id: "tool-2",
          title: "Google Ads",
          year: 2000,
          url: "https://ads.google.com/",
          note: "المنصة الأساسية لإنشاء وإدارة وتحسين الحملات الإعلانية على Google Search وDisplay وYouTube وShopping وDemand Gen وPerformance Max، ومتابعة الإنفاق والتحويلات.",
        },
        {
          id: "tool-3",
          title: "Google Ads Editor",
          year: 2006,
          url: "https://ads.google.com/home/tools/ads-editor/",
          note: "تطبيق سطح مكتب لإدارة الحسابات والحملات بشكل جماعي، وتعديل الكلمات المفتاحية والإعلانات والمزايدات والميزانيات، والعمل دون اتصال ثم نشر التعديلات.",
        },
        {
          id: "tool-4",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل زيارات الموقع وسلوك المستخدم ومصادر الزيارات والتحويلات، وربط بيانات الحملات بسلوك العملاء. الإصدار المستخدم حاليًا هو Google Analytics 4.",
        },
        {
          id: "tool-5",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل اتجاهات البحث والاهتمام بالموضوعات والمنتجات عبر الزمن والمناطق الجغرافية، واكتشاف التغيرات الموسمية والفرص التسويقية.",
        },
        {
          id: "tool-6",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تنظيم بيانات الحملات والكلمات المفتاحية والميزانيات، وإنشاء تقارير مشتركة مع الفريق وحساب مؤشرات الأداء باستخدام المعادلات.",
        },
        {
          id: "tool-7",
          title: "Google Search Console",
          year: 2006,
          url: "https://search.google.com/search-console/",
          note: "متابعة أداء الموقع في نتائج البحث العضوي، وتحليل النقرات ومرات الظهور والكلمات المفتاحية والفهرسة. بدأ باسم Google Webmaster Tools قبل تغيير اسمه.",
        },
        {
          id: "tool-8",
          title: "Google Merchant Center",
          year: 2010,
          url: "https://merchants.google.com/",
          note: "إدارة بيانات المنتجات من خلال Product Feed، ومراجعة الأسعار والمخزون والصور وسياسات المنتجات، وتجهيز المنتجات للظهور في Google Shopping وربطها بالحملات.",
        },
        {
          id: "tool-9",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "تحليل الكلمات المفتاحية والمنافسين وحركة البحث العضوي والإعلانات، واكتشاف فرص الكلمات التي يستهدفها المنافسون وتحليل صفحاتهم ومصادر الزيارات.",
        },
        {
          id: "tool-10",
          title: "Ahrefs",
          year: 2010,
          url: "https://ahrefs.com/",
          note: "تحليل الكلمات المفتاحية والمنافسين والروابط الخلفية وأداء البحث العضوي، واكتشاف فرص الكلمات والموضوعات التي يمكن الاستفادة منها في الحملات.",
        },
        {
          id: "tool-11",
          title: "Google Ads Scripts",
          year: 2012,
          url: "https://developers.google.com/google-ads/scripts",
          note: "استخدام JavaScript لأتمتة مهام إدارة الحملات، مثل مراقبة الميزانيات وإيقاف الإعلانات وفق شروط محددة وإنشاء تقارير وتنبيهات مخصصة.",
        },
        {
          id: "tool-12",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة Tags وTriggers وVariables لتتبع أحداث الموقع والتحويلات، وربط Google Ads وGA4 وأدوات التحليل دون الحاجة إلى تعديل الكود في كل مرة.",
        },
        {
          id: "tool-13",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "اكتشاف أفكار الكلمات المفتاحية وتحليل متوسط حجم البحث وتقديرات عروض الأسعار والمنافسة، وإنشاء خطط كلمات لحملات Search.",
        },
        {
          id: "tool-14",
          title: "Google PageSpeed Insights",
          year: 2013,
          url: "https://pagespeed.web.dev/",
          note: "قياس أداء صفحات الهبوط على الموبايل والكمبيوتر، ومراجعة Core Web Vitals ومشكلات التحميل وتجربة المستخدم التي قد تؤثر على فعالية الحملات.",
        },
        {
          id: "tool-15",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "تحليل سلوك المستخدم داخل صفحات الهبوط باستخدام Heatmaps وتسجيلات الجلسات والاستبيانات، واكتشاف أسباب مغادرة الزوار قبل إتمام التحويل.",
        },
        {
          id: "tool-16",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إنشاء المواد البصرية للإعلانات مثل الصور والبنرات وتصميمات Display وYouTube، وتجهيز مقاسات متعددة للحملات المختلفة.",
        },
        {
          id: "tool-17",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء Dashboards وتقارير تفاعلية لمتابعة الإنفاق والنقرات والتحويلات وROAS، وربط مصادر البيانات المتاحة في لوحة واحدة.",
        },
        {
          id: "tool-18",
          title: "Google Ads API",
          year: 2018,
          url: "https://developers.google.com/google-ads/api",
          note: "واجهة برمجية لإدارة حسابات وحملات Google Ads واستخراج التقارير والبيانات وإنشاء عمليات أتمتة وتكاملات مخصصة باستخدام لغات البرمجة.",
        },
        {
          id: "tool-19",
          title: "Google Ads Transparency Center",
          year: 2023,
          url: "https://adstransparency.google.com/",
          note: "البحث عن الإعلانات التي يعرضها المعلنون عبر منصات Google، ومراجعة الرسائل الإعلانية والتصميمات والبلدان التي تظهر فيها الإعلانات، لأغراض دراسة المنافسين.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Performance Max",
          year: 2021,
          url: "https://support.google.com/google-ads/answer/10724817",
          note: "نوع حملات يعتمد على الذكاء الاصطناعي والأتمتة للوصول إلى العملاء عبر قنوات Google المختلفة، مثل Search وYouTube وDisplay وDiscover وGmail وMaps، باستخدام أهداف التحويل والميزانية والـ Assets التي يقدمها المعلن.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحليل الكلمات المفتاحية وتجميعها حسب Search Intent، واقتراح Negative Keywords، وكتابة Headlines وDescriptions، وإعداد أفكار الإعلانات وتحليل تقارير الحملات واستخلاص فرص التحسين.",
        },
        {
          id: "ai-3",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل ملفات وتقارير الحملات والكلمات المفتاحية، وتلخيص أبحاث المنافسين، واقتراح نصوص إعلانية وأفكار للـ Assets، والمساعدة في إعداد تقارير وتوصيات تسويقية.",
        },
        {
          id: "ai-4",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل تقارير Google Ads الطويلة وملفات CSV، ومراجعة أداء الحملات والكلمات المفتاحية، وتجهيز خطط الاختبار وتحليل البيانات وكتابة Scripts وأفكار الأتمتة.",
        },
        {
          id: "ai-5",
          title: "AI Max for Search Campaigns",
          year: 2025,
          url: "https://support.google.com/google-ads/answer/15910366",
          note: "مجموعة تحسينات مدعومة بـ Google AI داخل حملات Search، تشمل توسيع مطابقة عمليات البحث وتحسين النصوص الإعلانية وتوسيع الصفحات النهائية للوصول إلى استعلامات وعملاء محتملين إضافيين. ليست نوع حملة مستقلًا، بل طبقة تحسين داخل Search Campaigns.",
        },
      ],
    },
    /* =======================================================
     * PRACTICAL PROJECTS
     * ===================================================== */

    practice: [
      {
        id: "practice-1",
        title: "Google Ads Account Setup",
        url: "https://ads.google.com/",
        note: "إنشاء وتجهيز حساب Google Ads وفهم إعدادات الحساب والفوترة والصلاحيات.",
      },

      {
        id: "practice-2",
        title: "Search Campaign Setup",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء حملة Search تشمل الهدف والميزانية والموقع الجغرافي والمجموعات الإعلانية.",
      },

      {
        id: "practice-3",
        title: "Keyword Research Project",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "إعداد قائمة كلمات مفتاحية وتحليل حجم البحث والمنافسة والتكلفة المتوقعة.",
      },

      {
        id: "practice-4",
        title: "Search Intent Classification",
        url: "https://trends.google.com/",
        note: "تصنيف الكلمات إلى معلوماتية وتجارية وشرائية وتحديد الكلمات الأكثر ملاءمة للحملة.",
      },

      {
        id: "practice-5",
        title: "Negative Keywords List",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء قوائم كلمات سلبية لتقليل الظهور في عمليات البحث غير المناسبة.",
      },

      {
        id: "practice-6",
        title: "Responsive Search Ads",
        url: "https://support.google.com/google-ads/",
        note: "كتابة العناوين والأوصاف الإعلانية وتجهيز أصول متنوعة متوافقة مع نية البحث.",
      },

      {
        id: "practice-7",
        title: "Google Display Campaign",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء حملة Display وتجهيز الصور والرسائل وتحديد الجمهور والمواضع.",
      },

      {
        id: "practice-8",
        title: "Performance Max Campaign",
        url: "https://support.google.com/google-ads/answer/10724817",
        note: "إنشاء حملة Performance Max وتجهيز Asset Groups والأصول وإشارات الجمهور.",
      },

      {
        id: "practice-9",
        title: "Google Shopping Campaign",
        url: "https://merchants.google.com/",
        note: "ربط Merchant Center وتجهيز بيانات المنتجات وإنشاء حملة Shopping.",
      },

      {
        id: "practice-10",
        title: "YouTube Video Campaign",
        url: "https://ads.google.com/home/campaigns/video-ads/",
        note: "إعداد حملة فيديو وتحديد هدف المشاهدة أو الوصول أو الإجراء المطلوب.",
      },

      {
        id: "practice-11",
        title: "Demand Gen Campaign",
        url: "https://support.google.com/google-ads/",
        note: "إعداد حملة Demand Gen باستخدام الصور والفيديوهات والأصول المناسبة.",
      },

      {
        id: "practice-12",
        title: "Google Ads Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "إعداد قياس تحويلات الشراء وإرسال النماذج والاتصالات.",
      },

      {
        id: "practice-13",
        title: "GA4 and Google Ads Integration",
        url: "https://support.google.com/analytics/",
        note: "ربط Google Ads بـ GA4 وفهم مشاركة بيانات التحويلات والجماهير.",
      },

      {
        id: "practice-14",
        title: "Google Tag Manager Implementation",
        url: "https://tagmanager.google.com/",
        note: "تنفيذ Tags وTriggers وVariables لاختبار أحداث الموقع.",
      },

      {
        id: "practice-15",
        title: "Landing Page Audit",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة صفحة الهبوط وتجربة المستخدم ومدى تطابقها مع الإعلان.",
      },

      {
        id: "practice-16",
        title: "Competitor Analysis",
        url: "https://adstransparency.google.com/",
        note: "تحليل الإعلانات المتاحة للمنافسين ودراسة الرسائل والعروض.",
      },

      {
        id: "practice-17",
        title: "Auction Insights Analysis",
        url: "https://support.google.com/google-ads/",
        note: "تحليل المنافسة ونسب الظهور والتداخل مع المعلنين الآخرين.",
      },

      {
        id: "practice-18",
        title: "Bidding Strategy Experiment",
        url: "https://support.google.com/google-ads/",
        note: "مقارنة استراتيجيات المزايدة المناسبة باستخدام تجربة منظمة.",
      },

      {
        id: "practice-19",
        title: "Google Ads Reporting Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحة تقارير تشمل التكلفة والنقرات والتحويلات وCPA وROAS.",
      },

      {
        id: "practice-20",
        title: "E-commerce Performance Analysis",
        url: "https://analytics.google.com/",
        note: "تحليل المبيعات ومتوسط قيمة الطلب وقيمة التحويلات وربحية الحملات.",
      },

      {
        id: "practice-21",
        title: "Lead Generation Campaign",
        url: "https://ads.google.com/",
        note: "إنشاء حملة لجمع العملاء المحتملين وقياس جودة العملاء ونتائج المبيعات.",
      },

      {
        id: "practice-22",
        title: "Google Ads Editor Practice",
        url: "https://ads.google.com/home/tools/ads-editor/",
        note: "تنفيذ تعديلات جماعية على الحملات والكلمات المفتاحية والإعلانات.",
      },

      {
        id: "practice-23",
        title: "Google Ads Scripts Automation",
        url: "https://developers.google.com/google-ads/scripts",
        note: "إنشاء مشروع أتمتة تجريبي لإعداد تقارير ومراقبة مؤشرات الأداء.",
      },

      {
        id: "practice-24",
        title: "Offline Conversion Tracking",
        url: "https://support.google.com/google-ads/",
        note: "تصميم عملية لربط العملاء المحتملين بنتائج البيع الفعلية خارج الموقع.",
      },
    ],

    /* =======================================================
     * TROUBLESHOOTING
     * ===================================================== */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "ارتفاع Average CPC",
        url: "https://support.google.com/google-ads/",
        note: "تحليل المنافسة والكلمات المفتاحية والمزايدة وملاءمة الإعلان وجودة صفحة الهبوط.",
      },

      {
        id: "troubleshooting-2",
        title: "انخفاض CTR",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة نية البحث والعناوين والأوصاف والأصول الإعلانية ومدى صلة الإعلان بالكلمة.",
      },

      {
        id: "troubleshooting-3",
        title: "ارتفاع CPA",
        url: "https://analytics.google.com/",
        note: "تحليل تكلفة النقر ومعدل التحويل وجودة الزيارات والعرض وصفحة الهبوط.",
      },

      {
        id: "troubleshooting-4",
        title: "انخفاض ROAS",
        url: "https://analytics.google.com/",
        note: "مراجعة قيمة المبيعات ومتوسط قيمة الطلب وتكلفة الإعلان والهوامش والمرتجعات.",
      },

      {
        id: "troubleshooting-5",
        title: "الحملة لا تحصل على Impressions",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة حالة الحملة والكلمات المفتاحية وأهلية الإعلانات والميزانية والمزايدة والسياسات.",
      },

      {
        id: "troubleshooting-6",
        title: "انخفاض Search Impression Share",
        url: "https://support.google.com/google-ads/",
        note: "تحليل فرص الظهور المفقودة بسبب الميزانية أو ترتيب الإعلان.",
      },

      {
        id: "troubleshooting-7",
        title: "استنفاد الميزانية بسرعة",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة توزيع الميزانية والإنفاق اليومي واستراتيجية المزايدة وحجم الطلب.",
      },

      {
        id: "troubleshooting-8",
        title: "ضعف جودة الكلمات المفتاحية",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "مراجعة Search Terms وتحسين الكلمات وإضافة الكلمات السلبية.",
      },

      {
        id: "troubleshooting-9",
        title: "ضعف Quality Score",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة Expected CTR وAd Relevance وLanding Page Experience.",
      },

      {
        id: "troubleshooting-10",
        title: "مشكلات Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "فحص إعدادات التحويلات والأكواد ومصادر البيانات ووسوم التتبع.",
      },

      {
        id: "troubleshooting-11",
        title: "اختلاف بيانات Google Ads وGA4",
        url: "https://support.google.com/analytics/",
        note: "مراجعة Attribution وConversion Definitions وTime Zones وTracking Settings.",
      },

      {
        id: "troubleshooting-12",
        title: "رفض الإعلانات Disapproved Ads",
        url: "https://support.google.com/adspolicy/",
        note: "مراجعة السياسات والمحتوى والروابط وصفحات الهبوط وتقديم طلب مراجعة عند الحاجة.",
      },

      {
        id: "troubleshooting-13",
        title: "مشكلات Merchant Center",
        url: "https://merchants.google.com/",
        note: "مراجعة أخطاء المنتجات والأسعار والتوافر والصور وسياسات بيانات المنتجات.",
      },

      {
        id: "troubleshooting-14",
        title: "ضعف نتائج Performance Max",
        url: "https://support.google.com/google-ads/answer/10724817",
        note: "مراجعة أهداف التحويل والأصول وجودة بيانات المنتجات وقيمة التحويلات.",
      },

      {
        id: "troubleshooting-15",
        title: "ضعف جودة العملاء المحتملين",
        url: "https://analytics.google.com/",
        note: "تحليل كلمات البحث والصفحات والنماذج وربط التحويلات بجودة العملاء والمبيعات.",
      },

      {
        id: "troubleshooting-16",
        title: "انخفاض معدل التحويل",
        url: "https://www.hotjar.com/",
        note: "تحليل تجربة المستخدم وسرعة الموقع وتطابق الصفحة مع الإعلان.",
      },

      {
        id: "troubleshooting-17",
        title: "ضعف أداء إعلانات الفيديو",
        url: "https://ads.google.com/home/campaigns/video-ads/",
        note: "مراجعة بداية الفيديو والرسالة والجمهور ومدة الفيديو ومؤشرات المشاهدة.",
      },

      {
        id: "troubleshooting-18",
        title: "تذبذب أداء الحملات",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة التغيرات في الطلب والمنافسة والمزايدة والميزانية والتحويلات الموسمية.",
      },

      {
        id: "troubleshooting-19",
        title: "عدم تسجيل المبيعات الفعلية",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة عملية الشراء وأحداث التحويل وربط النظام التجاري بمصادر البيانات.",
      },

      {
        id: "troubleshooting-20",
        title: "إنفاق إعلاني بدون ربح",
        url: "https://analytics.google.com/",
        note: "مراجعة هامش الربح وتكاليف المنتج والشحن والضرائب والخصومات والمرتجعات.",
      },
    ],
    /* =======================================================
     * A DAY IN THE ROLE
     * ===================================================== */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة الحسابات والحملات",
          url: "https://ads.google.com/",
          note: "مراجعة حالة الحملات والميزانيات والإنفاق والنقرات والتحويلات.",
        },

        {
          id: "junior-day-2",
          title: "بحث الكلمات المفتاحية",
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "البحث عن الكلمات المفتاحية وتحليل حجم البحث وتحديد الكلمات المناسبة.",
        },

        {
          id: "junior-day-3",
          title: "مراجعة Search Terms",
          url: "https://support.google.com/google-ads/",
          note: "تحليل عبارات البحث الفعلية واكتشاف الكلمات غير المناسبة.",
        },

        {
          id: "junior-day-4",
          title: "إعداد الإعلانات",
          url: "https://ads.google.com/",
          note: "كتابة العناوين والأوصاف وتجهيز الأصول الإعلانية.",
        },

        {
          id: "junior-day-5",
          title: "متابعة مؤشرات الأداء",
          url: "https://ads.google.com/",
          note: "مراجعة CTR وCPC وCPA وConversions وROAS.",
        },

        {
          id: "junior-day-6",
          title: "مراجعة التحويلات",
          url: "https://tagmanager.google.com/",
          note: "التأكد من تسجيل أحداث التحويلات ومراجعة إعدادات التتبع.",
        },

        {
          id: "junior-day-7",
          title: "إعداد التقارير",
          url: "https://sheets.google.com/",
          note: "تجميع بيانات الحملات وتوثيق النتائج والتغيرات اليومية.",
        },

        {
          id: "junior-day-8",
          title: "متابعة بيانات المنتجات",
          url: "https://merchants.google.com/",
          note: "مراجعة المنتجات المرفوضة وأخطاء البيانات في Merchant Center.",
        },
      ],
      senior: [
        {
          id: "senior-day-1",
          title: "تطوير استراتيجية Google Ads",
          url: "https://skillshop.withgoogle.com/",
          note: "تحديد أهداف النمو والقنوات والحملات والجمهور والميزانيات.",
        },

        {
          id: "senior-day-2",
          title: "التخطيط للميزانية الإعلانية",
          url: "https://ads.google.com/",
          note: "توزيع الميزانية حسب فرص النمو والربحية وأولويات النشاط التجاري.",
        },

        {
          id: "senior-day-3",
          title: "تحليل أداء الحساب بالكامل",
          url: "https://lookerstudio.google.com/",
          note: "مقارنة الحملات والقنوات ومؤشرات CAC وROAS وCPA وConversion Value.",
        },

        {
          id: "senior-day-4",
          title: "تطوير استراتيجية المزايدة",
          url: "https://support.google.com/google-ads/",
          note: "اختيار وتقييم استراتيجيات المزايدة وتحديد أهداف التحسين.",
        },

        {
          id: "senior-day-5",
          title: "إدارة استراتيجية الكلمات المفتاحية",
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "تحديد فرص البحث وتطوير هيكل الحساب وتوزيع الكلمات حسب نية العميل.",
        },

        {
          id: "senior-day-6",
          title: "مراجعة جودة القياس والتحويلات",
          url: "https://tagmanager.google.com/",
          note: "التأكد من سلامة بيانات التحويلات والإسناد والتكامل مع الأنظمة الأخرى.",
        },

        {
          id: "senior-day-7",
          title: "إدارة استراتيجية التجارة الإلكترونية",
          url: "https://merchants.google.com/",
          note: "تطوير استراتيجية Shopping وPerformance Max وتحليل ربحية المنتجات.",
        },

        {
          id: "senior-day-8",
          title: "اجتماع الإدارة وفريق المبيعات",
          url: "https://analytics.google.com/",
          note: "ربط النتائج الإعلانية بأهداف المبيعات والإيرادات والعملاء الفعليين.",
        },

        {
          id: "senior-day-9",
          title: "تطوير الأتمتة والتقارير",
          url: "https://developers.google.com/google-ads/scripts",
          note: "تطوير أنظمة التقارير والتنبيهات وأتمتة مهام إدارة الحسابات.",
        },

        {
          id: "senior-day-10",
          title: "إدارة الفريق وتطوير الأداء",
          url: "https://skillshop.withgoogle.com/",
          note: "تطوير مهارات الفريق ومراجعة جودة العمل ووضع معايير الأداء.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Google Ads Research",
          description:
            "استخدام AI في أبحاث الكلمات المفتاحية وسلوك البحث والمنافسين وفرص الظهور الإعلاني على Google.",
          days: [
            {
              id: "ai-research-1",
              title: "Keyword Research and Search Intent Analysis",
              url: "https://ads.google.com/home/tools/keyword-planner/",
              note: "يستخدم AI للمساعدة في تجميع الكلمات المفتاحية وتصنيفها حسب Search Intent، مثل Transactional وCommercial وInformational، ثم يراجع حجم البحث والمنافسة والتكلفة التقديرية.",
            },
            {
              id: "ai-research-2",
              title: "Search Terms and Customer Language Research",
              url: "https://ads.google.com/",
              note: "يحلل عبارات البحث الفعلية لاكتشاف طريقة تعبير العملاء عن احتياجاتهم والمنتجات التي يبحثون عنها، ويستخرج فرصًا لكلمات جديدة وسلبية.",
            },
            {
              id: "ai-research-3",
              title: "Competitor Search Ads Research",
              url: "https://adstransparency.google.com/",
              note: "يبحث في إعلانات المعلنين المنافسين على Google ويحلل الرسائل والعروض والصفحات المقصودة وأنماط الإعلانات لاكتشاف فرص التميز.",
            },
            {
              id: "ai-research-4",
              title: "Search Trend and Demand Research",
              url: "https://trends.google.com/",
              note: "يحلل اتجاهات البحث والموسمية والاهتمام بالمنتجات والخدمات عبر المناطق والفترات الزمنية لتحديد فرص الحملات وتوقيت إطلاقها.",
            },
            {
              id: "ai-research-5",
              title: "Google Ads Campaign Opportunity Research",
              url: "https://chatgpt.com/",
              note: "يحلل بيانات النشاط التجاري والجمهور والكلمات المفتاحية لاكتشاف فرص استخدام Search وShopping وDisplay وYouTube وDemand Gen وPerformance Max حسب أهداف الحملة.",
            },
            {
              id: "ai-research-6",
              title: "Shopping Product and Search Demand Research",
              url: "https://merchants.google.com/",
              note: "يبحث في المنتجات وخصائصها والطلب عليها وفرص ظهورها في Shopping، ويربط احتياجات البحث بجودة بيانات المنتجات والأسعار والتوفر.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Google Ads Analysis",
          description:
            "استخدام AI لتحليل أداء حملات Google Ads والكلمات المفتاحية والمزايدات والتحويلات وقيمة المبيعات.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Google Ads Campaign Performance Analysis",
              url: "https://ads.google.com/",
              note: "يحلل Impressions وClicks وCTR وCPC وConversions وCPA وROAS، ويقارن الأداء بين الحملات والفترات لتحديد التغيرات والفرص.",
            },
            {
              id: "ai-analysis-2",
              title: "Search Terms and Negative Keywords Analysis",
              url: "https://ads.google.com/",
              note: "يحلل Search Terms لتحديد الكلمات التي تحقق تحويلات والكلمات التي تستهلك الميزانية دون نتائج مناسبة، ويقترح Negative Keywords مع مراجعتها قبل الإضافة.",
            },
            {
              id: "ai-analysis-3",
              title: "Keyword and Search Intent Performance Analysis",
              url: "https://ads.google.com/home/tools/keyword-planner/",
              note: "يقارن أداء الكلمات المفتاحية حسب نية البحث ونوع المطابقة والـ Ad Groups، ويساعد في اكتشاف الكلمات التي تجذب زيارات غير مؤهلة.",
            },
            {
              id: "ai-analysis-4",
              title: "Smart Bidding Performance Analysis",
              url: "https://support.google.com/google-ads/answer/11095984",
              note: "يحلل نتائج استراتيجيات Smart Bidding مثل Maximize Conversions وMaximize Conversion Value وTarget CPA وTarget ROAS، ويربط التغيرات بأهداف التحويل والميزانية.",
            },
            {
              id: "ai-analysis-5",
              title: "Search Impression Share Analysis",
              url: "https://ads.google.com/",
              note: "يحلل Search Impression Share وLost IS بسبب الميزانية أو ترتيب الإعلان، لتحديد ما إذا كانت فرص الظهور الضائعة مرتبطة بالإنفاق أو المنافسة أو جودة الإعلان.",
            },
            {
              id: "ai-analysis-6",
              title: "Conversion Funnel and Landing Page Analysis",
              url: "https://analytics.google.com/",
              note: "يربط النقرات الإعلانية بسلوك المستخدم داخل الموقع ومراحل التحويل، ويبحث عن أسباب انخفاض معدلات التحويل بين الإعلان والصفحة المقصودة وإتمام الإجراء.",
            },
            {
              id: "ai-analysis-7",
              title: "Performance Max Asset Group Analysis",
              url: "https://ads.google.com/",
              note: "يراجع أداء Asset Groups والأصول الإعلانية وإشارات الجمهور ونتائج القنوات المتاحة، ويحدد فرص تحسين الصور والفيديوهات والعناوين والأوصاف.",
            },
            {
              id: "ai-analysis-8",
              title: "Shopping Product Performance Analysis",
              url: "https://merchants.google.com/",
              note: "يحلل أداء المنتجات حسب Brand وCategory وProduct Type وPrice وConversion Value، ويحدد المنتجات التي تستحق تحسين بياناتها أو تخصيص حملات لها.",
            },
            {
              id: "ai-analysis-9",
              title: "Conversion Tracking and Attribution Analysis",
              url: "https://tagmanager.google.com/",
              note: "يحلل بيانات التحويلات القادمة من Google Ads وGA4 وGoogle Tag Manager، ويبحث عن التحويلات المكررة أو المفقودة واختلافات الإسناد بين الأنظمة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Google Ads Production",
          description:
            "استخدام الذكاء الاصطناعي في إنتاج الإعلانات النصية والبصرية والفيديوهات والأصول اللازمة لحملات Google.",
          days: [
            {
              id: "ai-production-1",
              title: "Responsive Search Ads Copywriting",
              url: "https://chatgpt.com/",
              note: "يجهز Headlines وDescriptions متعددة لإعلانات Responsive Search Ads، مع مراعاة نية البحث والكلمات المفتاحية ومميزات العرض وحدود أحرف الإعلان.",
            },
            {
              id: "ai-production-2",
              title: "Search Ad Variations Generation",
              url: "https://ads.google.com/",
              note: "ينشئ نسخًا إعلانية مختلفة تختبر Value Propositions وCTAs والرسائل التسويقية، مع تنظيم الأصول لتقييم أدائها داخل الحملة.",
            },
            {
              id: "ai-production-3",
              title: "Display Ad Creative Production",
              url: "https://www.adobe.com/products/firefly.html",
              note: "ينشئ أفكارًا وصورًا إعلانية مناسبة لحملات Display، مع تجهيز نسخ بصرية تتوافق مع المنتج والهوية البصرية ومراجعة حقوق الاستخدام.",
            },
            {
              id: "ai-production-4",
              title: "YouTube Video Ad Production",
              url: "https://runwayml.com/",
              note: "يستخدم AI في تطوير أفكار الفيديوهات الإعلانية والـ Storyboards والمشاهد الأولية، مع تجهيز نسخ تناسب أهداف YouTube Ads المختلفة.",
            },
            {
              id: "ai-production-5",
              title: "Performance Max Asset Creation",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يجهز أصول Performance Max مثل الصور والعناوين والأوصاف والأفكار البصرية والفيديوهات، مع مراعاة متطلبات Asset Groups وهوية العلامة التجارية.",
            },
            {
              id: "ai-production-6",
              title: "Shopping Product Feed Optimization",
              url: "https://merchants.google.com/",
              note: "يستخدم AI للمساعدة في تحسين عناوين المنتجات وأوصافها وتصنيفها وخصائصها داخل Product Feed، مع الحفاظ على دقة بيانات المنتج وعدم اختلاق مواصفات.",
            },
            {
              id: "ai-production-7",
              title: "Landing Page Content Optimization",
              url: "https://chatgpt.com/",
              note: "يجهز اقتراحات لتحسين عناوين صفحات الهبوط والأوصاف والعروض والـ CTAs بما يتوافق مع نية البحث والرسالة الإعلانية.",
            },
            {
              id: "ai-production-8",
              title: "Campaign Localization",
              url: "https://www.deepl.com/",
              note: "يجهز نسخًا إعلانية بلغات وأسواق مختلفة مع مراعاة المصطلحات المحلية وسلوك البحث وطبيعة العروض، ثم يراجعها مختص باللغة والسوق.",
            },
          ],
        },

        automation: {
          title: "Google Ads Automation",
          description:
            "أتمتة مراقبة الحسابات الإعلانية والتقارير والكلمات المفتاحية والتحويلات وربط بيانات Google Ads بالأنظمة الأخرى.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automated Google Ads Reporting",
              url: "https://lookerstudio.google.com/",
              note: "يربط بيانات Google Ads وGA4 بمصادر التقارير لإعداد Dashboards محدثة تلقائيًا تعرض الإنفاق والنقرات والتحويلات وقيمة المبيعات.",
            },
            {
              id: "ai-automation-2",
              title: "Google Ads Scripts Automation",
              url: "https://developers.google.com/google-ads/scripts",
              note: "يستخدم Google Ads Scripts لأتمتة المهام داخل الحساب مثل التقارير والتنبيهات ومراجعة الكلمات المفتاحية ومراقبة الميزانيات وفق قواعد محددة.",
            },
            {
              id: "ai-automation-3",
              title: "Automated Budget Monitoring",
              url: "https://n8n.io/",
              note: "ينشئ Workflow لمتابعة الإنفاق اليومي ومقارنته بالميزانية المخططة، ويرسل تنبيهات عند تجاوز الحدود أو حدوث تغيرات غير معتادة.",
            },
            {
              id: "ai-automation-4",
              title: "Search Terms Review Workflow",
              url: "https://n8n.io/",
              note: "يسحب تقارير Search Terms المتاحة ويصنفها بمساعدة AI إلى كلمات ذات صلة وكلمات غير مناسبة وفرص جديدة، ثم يجهز قائمة للمراجعة قبل تعديل الحساب.",
            },
            {
              id: "ai-automation-5",
              title: "Automated Conversion Data Integration",
              url: "https://developers.google.com/google-ads/api/docs/conversions/overview",
              note: "يربط بيانات التحويلات من أنظمة الموقع أو CRM بمصادر Google Ads وفق طريقة التكامل المناسبة، لدعم قياس العملاء المحتملين والمبيعات الفعلية.",
            },
            {
              id: "ai-automation-6",
              title: "Merchant Center Feed Monitoring",
              url: "https://merchants.google.com/",
              note: "يتابع حالة Product Feed وأخطاء المنتجات والرفض وتغيرات التوفر والأسعار، ويرسل تنبيهات للفريق عند ظهور مشكلات تؤثر على ظهور المنتجات.",
            },
            {
              id: "ai-automation-7",
              title: "Automated Campaign Performance Alerts",
              url: "https://n8n.io/",
              note: "يراقب مؤشرات CPA وROAS وConversions وSearch Impression Share ويرسل إشعارات عند تحقق شروط محددة مسبقًا.",
            },
            {
              id: "ai-automation-8",
              title: "CRM Lead and Offline Conversion Integration",
              url: "https://developers.google.com/google-ads/api/docs/conversions/overview",
              note: "يربط نتائج العملاء المحتملين داخل CRM بمصادر Google Ads لاستيراد بيانات المبيعات أو مراحل تأهيل العملاء المؤهلين، وفق متطلبات الخصوصية والموافقة وإعدادات القياس.",
            },
          ],
        },

        appBuilder: {
          title: "AI Google Ads App Builder",
          description:
            "استخدام منصات بناء التطبيقات بالذكاء الاصطناعي لإنشاء أدوات داخلية لإدارة حسابات Google Ads وتحليل الحملات والمنتجات.",
          days: [
            {
              id: "ai-app-1",
              title: "Google Ads Performance Dashboard Builder",
              url: "https://lovable.dev/",
              note: "يبني Dashboard تجمع بيانات الحملات وتعرض CPC وCTR وCPA وROAS وConversion Value مع فلاتر حسب الحملة والكلمة المفتاحية والفترة الزمنية.",
            },
            {
              id: "ai-app-2",
              title: "Keyword Research and Clustering Tool",
              url: "https://bolt.new/",
              note: "ينشئ أداة لتجميع الكلمات المفتاحية حسب الموضوع وSearch Intent والمرحلة الشرائية، مع تصنيف الكلمات السلبية والفرص الجديدة.",
            },
            {
              id: "ai-app-3",
              title: "Search Terms Analyzer",
              url: "https://replit.com/",
              note: "يبني تطبيقًا يرفع تقارير Search Terms ويحللها ويصنفها إلى كلمات مناسبة وغير مناسبة وكلمات تحتاج إلى مراجعة.",
            },
            {
              id: "ai-app-4",
              title: "Google Ads Budget Planner",
              url: "https://lovable.dev/",
              note: "ينشئ أداة لتخطيط الميزانية وتوزيع الإنفاق بين الحملات، ومقارنة سيناريوهات مختلفة بناءً على CPA وROAS والنتائج التاريخية.",
            },
            {
              id: "ai-app-5",
              title: "Google Shopping Feed Audit Tool",
              url: "https://replit.com/",
              note: "يبني أداة لفحص بيانات المنتجات مثل العناوين والأسعار والتوفر والتصنيفات والحقول الناقصة قبل إرسالها إلى Merchant Center.",
            },
            {
              id: "ai-app-6",
              title: "Campaign Experiment Tracker",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا لتوثيق تجارب الإعلانات والكلمات المفتاحية والمزايدات والصفحات المقصودة، ومقارنة النتائج بالفرضيات الأصلية.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Google Ads Agent",
          description:
            "وكيل ذكي يساعد متخصص Google Ads في البحث وتحليل الحسابات ومراقبة الحملات والكلمات المفتاحية والتحويلات، مع إمكانية تنفيذ إجراءات محددة عبر Google Ads API أو أدوات التكامل المصرح بها.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Keyword Research Agent",
              url: "https://ads.google.com/home/tools/keyword-planner/",
              note: "يجمع الكلمات المفتاحية ويصنفها حسب Search Intent والموضوع والمرحلة الشرائية، ويقترح مجموعات كلمات وNegative Keywords للمراجعة.",
            },
            {
              id: "ai-agent-single-2",
              title: "Search Terms Optimization Agent",
              url: "https://ads.google.com/",
              note: "يراجع Search Terms ويحدد الكلمات التي تحقق نتائج والكلمات غير المرتبطة بهدف الحملة، ويجهز توصيات بإضافتها أو استبعادها.",
            },
            {
              id: "ai-agent-single-3",
              title: "Google Ads Campaign Analyst Agent",
              url: "https://ads.google.com/",
              note: "يحلل مؤشرات الحساب والحملات ويحدد التغيرات في الإنفاق والنقرات والتحويلات والتكلفة والعائد، ويشرح المشكلات المحتملة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Smart Bidding Optimization Agent",
              url: "https://support.google.com/google-ads/answer/11095984",
              note: "يراجع أداء استراتيجيات Smart Bidding وأهداف CPA وROAS، ويقترح تعديلات مبنية على بيانات التحويلات والميزانيات ودورة اتخاذ القرار.",
            },
            {
              id: "ai-agent-single-5",
              title: "Ad Copy Generation Agent",
              url: "https://chatgpt.com/",
              note: "يجهز نسخ Responsive Search Ads وعناوين وأوصاف بديلة وفق الكلمات المفتاحية والصفحة المقصودة وعروض النشاط التجاري.",
            },
            {
              id: "ai-agent-single-6",
              title: "Performance Max Monitoring Agent",
              url: "https://ads.google.com/",
              note: "يراجع أداء Performance Max وAsset Groups والأصول والإشارات المتاحة، ويقترح تحسينات على المواد الإعلانية وهيكل الحملة.",
            },
            {
              id: "ai-agent-single-7",
              title: "Conversion Tracking Diagnostic Agent",
              url: "https://tagmanager.google.com/",
              note: "يفحص إعدادات التحويلات والـ Tags وبيانات GA4 المتاحة، ويحدد احتمالات فقدان الأحداث أو تكرارها أو اختلاف القيم المسجلة.",
            },
            {
              id: "ai-agent-single-8",
              title: "Google Merchant Center Agent",
              url: "https://merchants.google.com/",
              note: "يراجع بيانات المنتجات وحالة الموافقة والأخطاء داخل Merchant Center، ويحدد المنتجات التي تحتاج إلى تعديل في الـ Feed.",
            },
            {
              id: "ai-agent-single-9",
              title: "Google Ads Reporting Agent",
              url: "https://lookerstudio.google.com/",
              note: "يجمع نتائج الحساب ويعد تقارير يومية وأسبوعية توضح الأداء والإنفاق والتحويلات والفرص والمشكلات التي تحتاج إلى مراجعة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Google Ads System",
          description:
            "نظام من وكلاء متخصصين يتعاونون في البحث والتخطيط وإنتاج الإعلانات وإدارة الحملات والتحويلات وتحليل النتائج، تحت إشراف وكيل رئيسي.",
          agents: {
            keywordResearchAgent: {
              title: "Keyword Research Agent",
              description:
                "مسؤول عن البحث عن الكلمات المفتاحية وتحليل نية البحث وبناء مجموعات الكلمات.",
              days: [
                {
                  id: "ai-agent-keyword-1",
                  title: "Keyword Discovery and Clustering",
                  url: "https://ads.google.com/home/tools/keyword-planner/",
                  note: "يستخرج الكلمات المفتاحية ويجمع الكلمات المتقاربة في مجموعات وفق الموضوع ونية البحث والمنتج المستهدف.",
                },
                {
                  id: "ai-agent-keyword-2",
                  title: "Negative Keyword Identification",
                  url: "https://ads.google.com/",
                  note: "يحلل Search Terms ويحدد الكلمات غير المرتبطة بالحملة أو التي تجذب زيارات غير مؤهلة، ويجهز قائمة Negative Keywords.",
                },
              ],
            },

            competitorAgent: {
              title: "Competitor Research Agent",
              description:
                "مسؤول عن دراسة إعلانات المنافسين وعروضهم ورسائلهم وصفحاتهم المقصودة.",
              days: [
                {
                  id: "ai-agent-competitor-1",
                  title: "Competitor Search Ad Analysis",
                  url: "https://adstransparency.google.com/",
                  note: "يجمع إعلانات المنافسين المتاحة ويقارن العناوين والرسائل والعروض وأشكال الإعلان لاكتشاف فرص التميز.",
                },
                {
                  id: "ai-agent-competitor-2",
                  title: "Competitor Landing Page Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحلل الصفحات المقصودة للمنافسين من حيث العرض والرسالة وتجربة المستخدم والـ CTA، ويجهز ملاحظات لتحسين صفحات العميل.",
                },
              ],
            },

            strategyAgent: {
              title: "Google Ads Strategy Agent",
              description:
                "مسؤول عن تحويل أهداف النشاط التجاري وبيانات البحث إلى هيكل حملات وميزانيات واستراتيجيات مزايدة.",
              days: [
                {
                  id: "ai-agent-strategy-1",
                  title: "Campaign Structure Planning",
                  url: "https://ads.google.com/",
                  note: "يقترح تقسيم الحملات والـ Ad Groups والكلمات المفتاحية وفق المنتجات والخدمات والميزانية وأهداف التحويل.",
                },
                {
                  id: "ai-agent-strategy-2",
                  title: "Bidding and Budget Strategy",
                  url: "https://support.google.com/google-ads/answer/11095984",
                  note: "يقارن استراتيجيات المزايدة ويقترح أهداف CPA أو ROAS وتوزيع الميزانية بناءً على بيانات الأداء والهدف التجاري.",
                },
              ],
            },

            creativeAgent: {
              title: "Google Ads Creative Agent",
              description:
                "مسؤول عن كتابة الإعلانات وتجهيز الرسائل والأصول الإبداعية لحملات Google.",
              days: [
                {
                  id: "ai-agent-creative-1",
                  title: "Responsive Search Ads Generation",
                  url: "https://chatgpt.com/",
                  note: "ينشئ عناوين وأوصاف متعددة لإعلانات Search ويطابقها مع نية البحث والكلمات المفتاحية والعروض والصفحة المقصودة.",
                },
                {
                  id: "ai-agent-creative-2",
                  title: "Display and YouTube Creative Briefs",
                  url: "https://www.canva.com/",
                  note: "يجهز Creative Briefs للصور والفيديوهات الإعلانية مع تحديد الرسالة والـ Format والجمهور والـ CTA المطلوب.",
                },
              ],
            },

            campaignManagementAgent: {
              title: "Campaign Management Agent",
              description:
                "مسؤول عن متابعة الحملات والإعدادات والميزانيات وتنفيذ التعديلات المصرح بها.",
              days: [
                {
                  id: "ai-agent-campaign-1",
                  title: "Campaign Configuration Review",
                  url: "https://ads.google.com/",
                  note: "يراجع إعدادات الحملات من حيث المناطق واللغات والجداول الزمنية والميزانيات والأهداف الإعلانية، ويكتشف الإعدادات غير المتوافقة مع الخطة.",
                },
                {
                  id: "ai-agent-campaign-2",
                  title: "Campaign Change Execution",
                  url: "https://developers.google.com/google-ads/api/docs/start",
                  note: "ينفذ تغييرات محددة مسبقًا في الحملات عبر Google Ads API عند توافر الصلاحيات والموافقات، ويسجل التعديلات ونتائج تنفيذها.",
                },
              ],
            },

            performanceAgent: {
              title: "Google Ads Performance Agent",
              description:
                "مسؤول عن مراقبة مؤشرات الأداء وتحليل أسباب تراجع النتائج وفرص تحسين الحساب.",
              days: [
                {
                  id: "ai-agent-performance-1",
                  title: "Campaign KPI Monitoring",
                  url: "https://ads.google.com/",
                  note: "يراقب CTR وCPC وCPA وROAS وConversions وImpression Share ويقارنها بالأهداف والحدود المحددة.",
                },
                {
                  id: "ai-agent-performance-2",
                  title: "Optimization Recommendations Review",
                  url: "https://developers.google.com/google-ads/api/docs/recommendations",
                  note: "يجمع توصيات Google Ads ويصنفها حسب نوع التحسين وتأثيره المتوقع، ويعرضها للمختص للمراجعة قبل التطبيق.",
                },
              ],
            },

            trackingAgent: {
              title: "Conversion Tracking Agent",
              description:
                "مسؤول عن مراقبة سلامة قياس التحويلات والتكامل مع GA4 وGoogle Tag Manager وCRM.",
              days: [
                {
                  id: "ai-agent-tracking-1",
                  title: "Conversion Events Monitoring",
                  url: "https://tagmanager.google.com/",
                  note: "يراجع إعدادات Tags وأحداث التحويلات ويتحقق من وصول البيانات المطلوبة إلى أنظمة القياس.",
                },
                {
                  id: "ai-agent-tracking-2",
                  title: "Offline Conversion Import Monitoring",
                  url: "https://developers.google.com/google-ads/api/docs/conversions/overview",
                  note: "يتابع عمليات استيراد التحويلات غير المتصلة من CRM أو أنظمة المبيعات، ويراجع أخطاء الرفع وحالة تسجيل التحويلات.",
                },
              ],
            },

            shoppingAgent: {
              title: "Google Shopping and Merchant Center Agent",
              description:
                "مسؤول عن متابعة بيانات المنتجات وأداء Shopping وPerformance Max للتجارة الإلكترونية.",
              days: [
                {
                  id: "ai-agent-shopping-1",
                  title: "Product Feed Quality Review",
                  url: "https://merchants.google.com/",
                  note: "يفحص عناوين المنتجات والأسعار والتوفر والتصنيفات والخصائص المطلوبة، ويحدد الأخطاء التي قد تؤدي إلى رفض المنتجات.",
                },
                {
                  id: "ai-agent-shopping-2",
                  title: "Shopping Product Performance Analysis",
                  url: "https://developers.google.com/google-ads/api/fields/v22/shopping_performance_view",
                  note: "يحلل أداء المنتجات حسب العلامة التجارية والفئة ونوع المنتج والقيمة والتحويلات، ويحدد فرص تحسين الـ Feed والحملات.",
                },
              ],
            },

            supervisorAgent: {
              title: "Google Ads Supervisor Agent",
              description:
                "الوكيل الرئيسي الذي ينسق عمل الوكلاء ويجمع نتائج البحث والتحليل والتشغيل في تقرير واحد.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Google Ads Task Coordination",
                  url: "https://n8n.io/",
                  note: "يستقبل هدف الحملة ويقسم العمل إلى بحث كلمات ومنافسين واستراتيجية وإنتاج ومتابعة وتحليل، ثم يوزع المهام على الوكلاء المتخصصين.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Account Performance Decision Report",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع نتائج الوكلاء في تقرير موحد يوضح أداء الحساب والميزانية والتحويلات والفرص والمشكلات والتوصيات ذات الأولوية.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Campaign Change Approval",
                  url: "https://developers.google.com/google-ads/api/",
                  note: "يراجع التغييرات المقترحة على الكلمات والميزانيات والمزايدات والإعلانات، ويطلب موافقة المختص قبل تنفيذ التعديلات التي قد تؤثر على الإنفاق أو نتائج الحساب.",
                },
              ],
            },
          },
        },
      },
    },

    /* =======================================================
     * ROLE SKILLS
     * ===================================================== */

    skills: [
      "Google Ads Management",
      "Search Engine Marketing (SEM)",
      "Paid Search Advertising",
      "Campaign Strategy",
      "Google Search Campaigns",
      "Display Advertising",
      "Performance Max",
      "Google Shopping Ads",
      "YouTube Advertising",
      "Demand Gen Campaigns",
      "App Campaigns",
      "Keyword Research",
      "Search Intent Analysis",
      "Keyword Match Types",
      "Negative Keywords",
      "Search Terms Analysis",
      "Responsive Search Ads",
      "Ad Copywriting",
      "Ad Assets Optimization",
      "Quality Score Analysis",
      "Ad Rank Optimization",
      "Smart Bidding",
      "Budget Optimization",
      "Conversion Tracking",
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Merchant Center",
      "Enhanced Conversions",
      "Offline Conversion Tracking",
      "Attribution Analysis",
      "Landing Page Optimization",
      "Conversion Rate Optimization",
      "E-commerce Advertising",
      "Lead Generation",
      "ROAS Optimization",
      "Performance Reporting",
      "Looker Studio",
      "Google Ads Editor",
      "Google Ads Scripts",
      "Google Ads API",
      "Data Analysis",
      "Marketing Automation",
      "Competitor Analysis",
    ],
  };
  /* =======================================================
   * ROLE UI — ARABIC & ENGLISH
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / إعلانات محركات البحث",

      level: "الدور الوظيفي",

      title: "Google Ads Specialist",

      arabicTitle: "أخصائي إعلانات Google",

      intro:
        "ملف مهني متكامل لفهم وإدارة إعلانات Google، يشمل Search وDisplay وShopping وYouTube وPerformance Max، وبحث الكلمات المفتاحية وإدارة المزايدات وقياس التحويلات وتحليل الأداء وتحسين العائد الإعلاني.",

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
        "يخطط وينشئ ويدير ويحسن الحملات الإعلانية على منصات Google بهدف جذب العملاء المحتملين وتحقيق المبيعات وزيادة الزيارات والتحويلات. يتولى البحث عن الكلمات المفتاحية وتحليل نية البحث وكتابة الإعلانات وإدارة الميزانيات واستراتيجيات المزايدة وتتبع التحويلات وتحليل النتائج بهدف تحسين كفاءة الإنفاق وتحقيق أهداف النشاط التجاري.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "إعداد وإدارة حملات Google Ads بمختلف أنواعها",

        "البحث عن الكلمات المفتاحية وتحليل نية البحث",

        "إنشاء وتحسين إعلانات Search وDisplay وYouTube",

        "إدارة حملات Performance Max وShopping",

        "إدارة الميزانيات واستراتيجيات المزايدة",

        "تحليل جودة الإعلانات وQuality Score",

        "إعداد Conversion Tracking وGoogle Tag Manager",

        "تحليل الأداء باستخدام Google Analytics 4",

        "تحسين صفحات الهبوط ومعدلات التحويل",

        "قياس CPA وROAS وCTR وCPC وConversion Rate",

        "إعداد التقارير ولوحات متابعة الأداء",

        "ربط نتائج الحملات بالمبيعات والربحية والنمو",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تجمع المكتبة بين المصادر الرسمية والمعرفة الفنية وأنواع الحملات والأدوات ومؤشرات الأداء والمعادلات والتطبيقات العملية والمشكلات الشائعة وأمثلة يوم العمل والمسار الوظيفي. تم تصميمها لتغطي المهارات المطلوبة من المستوى المبتدئ حتى الإدارة المتقدمة لحملات Google Ads.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تُعرض المنصات والقنوات والمجتمعات كمصادر مستقلة لتعلم Google Ads ومتابعة تحديثات الإعلانات الرقمية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Google Ads Specialist",

      dayIntro:
        "شاهدي أمثلة عملية لمهام أخصائي إعلانات Google حسب المستوى الوظيفي.",

      junior: "Junior Google Ads Specialist",

      mid: "Mid-Level Google Ads Specialist",

      senior: "Senior Google Ads Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysMid: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تُدار مصادر التعلم والأدوات وأنواع الحملات والمفاهيم ومؤشرات الأداء والمعادلات والتطبيقات العملية وأمثلة يوم العمل من البيانات الموجودة داخل ملف JavaScript.",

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

      crumb: "Marketing & Growth / Search Advertising",

      level: "ROLE PROFILE",

      title: "Google Ads Specialist",

      arabicTitle: "Google Ads Specialist",

      intro:
        "A comprehensive professional library covering Google Ads campaign management, Search, Display, Shopping, YouTube, Performance Max, keyword research, bidding strategies, conversion tracking, analytics, and performance optimization.",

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
        "Plans, creates, manages, and optimizes advertising campaigns across Google platforms to generate qualified leads, drive sales, increase website traffic, and achieve measurable business outcomes. Responsibilities include keyword research, search intent analysis, ad copywriting, budget management, bidding strategies, conversion tracking, and performance analysis.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Google Ads campaign setup and management",

        "Keyword research and search intent analysis",

        "Search, Display, and YouTube advertising",

        "Performance Max and Shopping campaigns",

        "Budget management and bidding strategies",

        "Ad quality and Quality Score analysis",

        "Conversion tracking and Google Tag Manager",

        "Performance analysis using Google Analytics 4",

        "Landing page and conversion rate optimization",

        "CPA, ROAS, CTR, CPC, and Conversion Rate analysis",

        "Performance reporting and dashboards",

        "Connecting advertising performance with sales and profitability",
      ],

      /* Organization */

      organize: "A complete professional library",

      organizeText:
        "The library combines official learning resources, technical knowledge, campaign types, tools, performance metrics, formulas, practical projects, troubleshooting, daily work examples, and career progression. It is designed to cover the skills required from entry-level campaign execution to advanced Google Ads management.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore platforms, channels, and communities for learning Google Ads and following digital advertising developments.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Google Ads Specialist",

      dayIntro:
        "Explore practical examples of Google advertising responsibilities at different career levels.",

      junior: "Junior Google Ads Specialist",

      mid: "Mid-Level Google Ads Specialist",

      senior: "Senior Google Ads Specialist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysMid: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "Learning resources, tools, campaign types, concepts, performance metrics, formulas, practical exercises, and daily work examples are managed through the data inside this JavaScript file.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * REGISTER PROFILE
   * تسجيل التخصص داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Google Ads Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-google-ads-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Google Ads Specialist] Failed to register profile.");

    return;
  }

  console.info("[Google Ads Specialist] Profile registered successfully.");
})();
