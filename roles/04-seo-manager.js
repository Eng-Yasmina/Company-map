(() => {
  "use strict";

  /* =========================================================
   * SEO Manager
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع والقنوات التعليمية
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "youtube-1",
          title: "Google Search Central",
          url: "https://www.youtube.com/@GoogleSearchCentral",
          note: "القناة الرسمية من Google لفهم SEO وتحديثات خوارزميات البحث والزحف والفهرسة وتحسين المواقع.",
        },

        {
          id: "youtube-2",
          title: "Ahrefs",
          url: "https://www.youtube.com/@AhrefsCom",
          note: "شروحات متقدمة في Keyword Research وLink Building وتحليل المنافسين واستراتيجيات المحتوى.",
        },

        {
          id: "youtube-3",
          title: "Semrush",
          url: "https://www.youtube.com/@semrush",
          note: "تعليم SEO وContent Marketing وتحليل الكلمات المفتاحية والمنافسين.",
        },

        {
          id: "youtube-4",
          title: "Matt Diggity",
          url: "https://www.youtube.com/@MattDiggity",
          note: "استراتيجيات SEO العملية وتجارب تحسين المواقع وتحليل نتائج البحث.",
        },

        {
          id: "youtube-5",
          title: "Income School",
          url: "https://www.youtube.com/@IncomeSchool",
          note: "استراتيجيات بناء المواقع والمحتوى وتحقيق الزيارات العضوية.",
        },

        {
          id: "youtube-6",
          title: "Neil Patel",
          url: "https://www.youtube.com/@neilpatel",
          note: "التسويق الرقمي وتحسين محركات البحث وتحليل الزيارات والتحويلات.",
        },

        {
          id: "youtube-7",
          title: "LearningSEO",
          url: "https://learningseo.io/",
          note: "مسار تعليمي منظم لتعلم SEO من الأساسيات حتى المستويات المتقدمة.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "SEO Signals Lab",
          url: "https://www.facebook.com/groups/SEOsignalslab/",
          note: "مجتمع لمناقشة تجارب SEO وتحليل الإشارات والتحديثات.",
        },

        {
          id: "facebook-2",
          title: "SEO Community",
          url: "https://www.facebook.com/groups/seocommunity/",
          note: "مناقشات وأسئلة وتجارب متعلقة بتحسين محركات البحث.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Google Search Central",
          url: "https://www.instagram.com/googlesearchcentral/",
          note: "محتوى وإعلانات ومعلومات مرتبطة بالبحث من Google.",
        },

        {
          id: "instagram-2",
          title: "Ahrefs",
          url: "https://www.instagram.com/ahrefs/",
          note: "نصائح ومعلومات مرئية عن SEO وتحليل المواقع والكلمات المفتاحية.",
        },

        {
          id: "instagram-3",
          title: "Semrush",
          url: "https://www.instagram.com/semrush/",
          note: "محتوى تعليمي عن SEO والتسويق الرقمي وتحليل الأداء.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Google Search Central",
          url: "https://www.tiktok.com/@googlesearchcentral",
          note: "محتوى قصير متعلق بالبحث وSEO من Google.",
        },

        {
          id: "tiktok-2",
          title: "Semrush",
          url: "https://www.tiktok.com/@semrush",
          note: "نصائح سريعة في SEO والتسويق بالمحتوى.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Reddit SEO",
          url: "https://www.reddit.com/r/SEO/",
          note: "مجتمع عالمي لمناقشة المشكلات والتجارب والاستراتيجيات والتحديثات.",
        },

        {
          id: "community-2",
          title: "Reddit TechSEO",
          url: "https://www.reddit.com/r/TechSEO/",
          note: "مجتمع متخصص في Technical SEO ومشكلات الزحف والفهرسة والبنية التقنية.",
        },

        {
          id: "community-3",
          title: "Google Search Central Community",
          url: "https://support.google.com/webmasters/community",
          note: "مجتمع رسمي لمناقشة مشكلات Google Search Console والظهور في البحث.",
        },

        {
          id: "community-4",
          title: "SEO Egypt Community",
          url: "https://www.facebook.com/search/groups/?q=SEO%20Egypt",
          note: "البحث عن مجتمعات ومجموعات متخصصة في SEO داخل السوق المصري.",
        },
      ],
    },
    /* -------------------------------------------------------
     * KNOWLEDGE
     * المعرفة والمفاهيم والاستراتيجيات والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      /* -------------------------------------------------------
       * SEO FUNDAMENTALS
       * أساسيات تحسين محركات البحث
       * ----------------------------------------------------- */

      {
        id: "knowledge-1",
        title: "Google SEO Starter Guide",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "الدليل الرسمي لفهم SEO وأساسيات تحسين المواقع وظهورها في نتائج البحث.",
      },

      {
        id: "knowledge-2",
        title: "How Google Search Works",
        url: "https://www.google.com/search/howsearchworks/",
        note: "فهم آلية عمل Google Search ومراحل اكتشاف الصفحات والزحف والفهرسة وترتيب النتائج.",
      },

      {
        id: "knowledge-3",
        title: "Google Search Essentials",
        url: "https://developers.google.com/search/docs/essentials",
        note: "المتطلبات والسياسات الأساسية التي يجب مراعاتها حتى يكون المحتوى مؤهلاً للظهور في Google.",
      },

      {
        id: "knowledge-4",
        title: "SEO Types",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "فهم أنواع SEO الرئيسية: Technical SEO وOn-Page SEO وOff-Page SEO وLocal SEO وInternational SEO وContent SEO.",
      },

      /* -------------------------------------------------------
       * KEYWORD RESEARCH
       * البحث عن الكلمات المفتاحية
       * ----------------------------------------------------- */

      {
        id: "knowledge-5",
        title: "Keyword Research",
        url: "https://ahrefs.com/keyword-generator",
        note: "البحث عن الكلمات المفتاحية وتحليل حجم البحث والمنافسة والنية وراء البحث.",
      },

      {
        id: "knowledge-6",
        title: "Search Intent",
        url: "https://ahrefs.com/blog/search-intent/",
        note: "فهم نية الباحث وتصنيفها إلى Informational وNavigational وCommercial وTransactional.",
      },

      {
        id: "knowledge-7",
        title: "Keyword Mapping",
        url: "https://www.semrush.com/blog/keyword-mapping/",
        note: "توزيع الكلمات المفتاحية على صفحات الموقع لمنع تعارض الصفحات وتداخل استهداف الكلمات.",
      },

      {
        id: "knowledge-8",
        title: "Keyword Cannibalization",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "فهم مشكلة تنافس صفحات الموقع نفسه على كلمات أو نوايا بحث متشابهة.",
      },

      {
        id: "knowledge-9",
        title: "Topical Authority",
        url: "https://ahrefs.com/blog/topical-authority/",
        note: "بناء التغطية الموضوعية المتكاملة من خلال مجموعات المحتوى والروابط الداخلية.",
      },

      /* -------------------------------------------------------
       * CONTENT SEO
       * تحسين المحتوى
       * ----------------------------------------------------- */

      {
        id: "knowledge-10",
        title: "Creating Helpful Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إنشاء محتوى مفيد وموثوق يقدم قيمة حقيقية للمستخدم بدلاً من إنتاج صفحات بهدف الترتيب فقط.",
      },

      {
        id: "knowledge-11",
        title: "E-E-A-T",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "فهم Experience وExpertise وAuthoritativeness وTrustworthiness وأهميتها في تقييم جودة المحتوى.",
      },

      {
        id: "knowledge-12",
        title: "Content Gap Analysis",
        url: "https://ahrefs.com/blog/content-gap-analysis/",
        note: "اكتشاف الموضوعات والكلمات التي يغطيها المنافسون ولا يغطيها الموقع.",
      },

      {
        id: "knowledge-13",
        title: "Content Strategy",
        url: "https://www.semrush.com/blog/content-strategy/",
        note: "بناء استراتيجية المحتوى وتحديد الموضوعات والجمهور والأهداف وأولويات النشر.",
      },

      {
        id: "knowledge-14",
        title: "Content Decay",
        url: "https://ahrefs.com/blog/content-decay/",
        note: "فهم تراجع أداء المحتوى بمرور الوقت ووضع خطط التحديث والتحسين وإعادة النشر.",
      },

      /* -------------------------------------------------------
       * TECHNICAL SEO
       * تحسين محركات البحث التقني
       * ----------------------------------------------------- */

      {
        id: "knowledge-15",
        title: "Technical SEO",
        url: "https://developers.google.com/search/docs/crawling-indexing",
        note: "فهم الزحف والفهرسة وملفات Robots.txt وXML Sitemap وCanonical وRedirects.",
      },

      {
        id: "knowledge-16",
        title: "Crawling and Indexing",
        url: "https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers",
        note: "فهم كيفية اكتشاف Googlebot للصفحات والزحف إليها ومعالجة المحتوى.",
      },

      {
        id: "knowledge-17",
        title: "Canonicalization",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "إدارة الصفحات المتشابهة وتحديد النسخة الأساسية باستخدام Canonical URLs.",
      },

      {
        id: "knowledge-18",
        title: "Structured Data",
        url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
        note: "استخدام Schema Markup لمساعدة محركات البحث على فهم محتوى الصفحات.",
      },

      {
        id: "knowledge-19",
        title: "Core Web Vitals",
        url: "https://web.dev/articles/vitals",
        note: "فهم مؤشرات تجربة المستخدم الأساسية LCP وINP وCLS.",
      },

      {
        id: "knowledge-20",
        title: "JavaScript SEO",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
        note: "فهم كيفية تعامل Google مع JavaScript والمحتوى المعروض ديناميكياً.",
      },

      /* -------------------------------------------------------
       * OFF-PAGE SEO
       * تحسين السمعة والروابط الخارجية
       * ----------------------------------------------------- */

      {
        id: "knowledge-21",
        title: "Link Building",
        url: "https://ahrefs.com/blog/link-building/",
        note: "استراتيجيات بناء الروابط الخلفية من مصادر ذات صلة وموثوقية.",
      },

      {
        id: "knowledge-22",
        title: "Backlink Analysis",
        url: "https://ahrefs.com/backlink-checker",
        note: "تحليل الروابط الخارجية وتقييم جودتها واكتشاف الروابط الضارة أو غير الطبيعية.",
      },

      {
        id: "knowledge-23",
        title: "Google Link Spam Policies",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
        note: "فهم سياسات Google الخاصة بالتلاعب بالروابط وممارسات Link Spam.",
      },

      /* -------------------------------------------------------
       * LOCAL & INTERNATIONAL SEO
       * تحسين البحث المحلي والدولي
       * ----------------------------------------------------- */

      {
        id: "knowledge-24",
        title: "Local SEO",
        url: "https://support.google.com/business/",
        note: "تحسين الظهور المحلي وإدارة Google Business Profile والمراجعات والمعلومات التجارية.",
      },

      {
        id: "knowledge-25",
        title: "Google Business Profile",
        url: "https://www.google.com/business/",
        note: "إدارة بيانات النشاط التجاري وظهوره في Google Maps والنتائج المحلية.",
      },

      {
        id: "knowledge-26",
        title: "International SEO",
        url: "https://developers.google.com/search/docs/specialty/international",
        note: "استهداف الدول واللغات المختلفة وفهم إعدادات Hreflang والنسخ الدولية للمواقع.",
      },

      /* -------------------------------------------------------
       * SEO ANALYTICS & KPIs
       * التحليل ومؤشرات الأداء
       * ----------------------------------------------------- */

      {
        id: "knowledge-27",
        title: "Google Search Console Performance",
        url: "https://support.google.com/webmasters/answer/7576553",
        note: "تحليل Clicks وImpressions وCTR وAverage Position وQueries وPages.",
      },

      {
        id: "knowledge-28",
        title: "GA4 Organic Search",
        url: "https://support.google.com/analytics/",
        note: "قياس الزيارات العضوية وسلوك المستخدمين والتحويلات والإيرادات.",
      },

      {
        id: "knowledge-29",
        title: "SEO KPIs",
        url: "https://www.semrush.com/blog/seo-metrics/",
        note: "فهم مؤشرات أداء SEO مثل Organic Sessions وOrganic Conversions وRevenue وCTR.",
      },

      {
        id: "knowledge-30",
        title: "SEO ROI",
        url: "https://ahrefs.com/blog/seo-roi/",
        note: "قياس العائد من الاستثمار في SEO ومقارنة تكاليف التنفيذ بالعوائد التجارية.",
      },

      /* -------------------------------------------------------
       * ADVANCED SEO MANAGEMENT
       * الإدارة والاستراتيجية المتقدمة
       * ----------------------------------------------------- */

      {
        id: "knowledge-31",
        title: "SEO Strategy",
        url: "https://ahrefs.com/blog/seo-strategy/",
        note: "إعداد استراتيجية SEO تشمل تحليل الوضع الحالي والأهداف والمنافسين والموارد وخارطة التنفيذ.",
      },

      {
        id: "knowledge-32",
        title: "SEO Forecasting",
        url: "https://www.semrush.com/blog/seo-forecasting/",
        note: "توقع الزيارات والنتائج العضوية باستخدام البيانات التاريخية والافتراضات والفرص المتاحة.",
      },

      {
        id: "knowledge-33",
        title: "SEO Competitor Analysis",
        url: "https://ahrefs.com/blog/seo-competitor-analysis/",
        note: "تحليل المنافسين من حيث الكلمات المفتاحية والمحتوى والروابط والفجوات وفرص النمو.",
      },

      {
        id: "knowledge-34",
        title: "SEO Project Management",
        url: "https://asana.com/resources/project-management",
        note: "إدارة مهام SEO وتحديد الأولويات والمسؤوليات ومواعيد التنفيذ ومتابعة الإنجاز.",
      },

      {
        id: "knowledge-35",
        title: "Google Search Spam Policies",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
        note: "معرفة الممارسات المخالفة لسياسات البحث وتجنب مخاطر Black Hat SEO.",
      },

      {
        id: "knowledge-36",
        title: "AI and Google Search",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        note: "فهم ظهور المحتوى في ميزات البحث المدعومة بالذكاء الاصطناعي ومتطلبات المحتوى المؤهل للظهور.",
      },

      /* -------------------------------------------------------
       * EGYPTIAN MARKET
       * السوق المصري
       * ----------------------------------------------------- */

      {
        id: "knowledge-37",
        title: "Egypt Search Market Research",
        url: "https://trends.google.com/trends/",
        note: "تحليل الطلب الموسمي في مصر ومقارنة الاهتمام بالكلمات المفتاحية حسب المحافظة والفترة الزمنية.",
      },

      {
        id: "knowledge-38",
        title: "Google Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "تقدير حجم البحث وتكلفة النقر والطلب على الكلمات المفتاحية في السوق المصري. بياناته تقديرية وليست بديلاً عن بيانات Search Console.",
      },

      {
        id: "knowledge-39",
        title: "Arabic SEO",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "فهم خصوصية البحث باللغة العربية والاختلافات بين اللهجات المصرية والعربية الفصحى وصيغ الكلمات.",
      },

      {
        id: "knowledge-40",
        title: "Egypt Local Search Strategy",
        url: "https://www.google.com/business/",
        note: "استراتيجيات استهداف المدن والمحافظات المصرية وتحسين الظهور في Google Maps والبحث المحلي.",
      },
    ],
    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات المستخدمة في SEO Management
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "SEO Strategy Development",
          year: null,
          url: "",
          note: "وضع استراتيجية تحسين محركات البحث بناءً على أهداف النشاط التجاري والجمهور والسوق والمنافسين، وتحديد أولويات النمو والنتائج المطلوبة.",
        },
        {
          id: "before-2",
          title: "SEO Audit Planning",
          year: null,
          url: "",
          note: "تحديد نطاق مراجعة الموقع من الناحية التقنية والمحتوى والروابط وتجربة المستخدم، وتوثيق المشكلات وترتيبها حسب التأثير والأولوية.",
        },
        {
          id: "before-3",
          title: "Keyword Research & Mapping",
          year: null,
          url: "",
          note: "تحديد الكلمات المفتاحية وتوزيعها على صفحات الموقع، وربط كل كلمة بنية البحث والصفحة المناسبة لتجنب Keyword Cannibalization.",
        },
        {
          id: "before-4",
          title: "Search Intent Analysis",
          year: null,
          url: "",
          note: "تحليل نية الباحث وتصنيفها إلى Informational وNavigational وCommercial وTransactional، والتأكد من أن صفحات الموقع تلبي احتياجات الجمهور.",
        },
        {
          id: "before-5",
          title: "Competitor SEO Analysis",
          year: null,
          url: "",
          note: "تحليل المنافسين من حيث الكلمات المفتاحية والصفحات المتصدرة والروابط الخلفية وأنواع المحتوى، واستخراج فرص التفوق عليهم.",
        },
        {
          id: "before-6",
          title: "Technical SEO Management",
          year: null,
          url: "",
          note: "إدارة الجوانب التقنية المؤثرة في الزحف والفهرسة، مثل Crawlability وIndexability وCanonical وRedirects وXML Sitemaps وRobots.txt.",
        },
        {
          id: "before-7",
          title: "Core Web Vitals Optimization",
          year: null,
          url: "",
          note: "متابعة وتحسين مؤشرات تجربة الصفحة، مثل LCP وINP وCLS، بالتعاون مع فريق التطوير وتحليل أسباب مشكلات الأداء.",
        },
        {
          id: "before-8",
          title: "Content SEO Strategy",
          year: null,
          url: "",
          note: "تخطيط المحتوى بناءً على الكلمات المفتاحية وSearch Intent وTopic Clusters، وتحديد أولويات المقالات والصفحات التي تدعم النمو العضوي.",
        },
        {
          id: "before-9",
          title: "Topical Authority & Content Clusters",
          year: null,
          url: "",
          note: "بناء مجموعات محتوى مترابطة حول الموضوعات الأساسية للنشاط التجاري، وربط المقالات بصفحات رئيسية لتغطية احتياجات الجمهور بشكل شامل.",
        },
        {
          id: "before-10",
          title: "On-Page SEO Management",
          year: null,
          url: "",
          note: "مراجعة وتحسين عناوين الصفحات وMeta Descriptions وHeadings والروابط الداخلية والصور والبيانات المنظمة حسب طبيعة الصفحة.",
        },
        {
          id: "before-11",
          title: "Off-Page SEO & Link Building",
          year: null,
          url: "",
          note: "إدارة استراتيجية بناء الروابط الخارجية وتحسين سمعة الموقع الرقمي، وتقييم جودة المواقع التي تشير إليه ومخاطر الروابط غير الطبيعية.",
        },
        {
          id: "before-12",
          title: "International SEO Management",
          year: null,
          url: "",
          note: "إدارة استهداف الأسواق واللغات المختلفة، ومراجعة URL Structure وHreflang وCanonical وعلاقات النسخ المحلية لتجنب مشكلات التكرار والاستهداف.",
        },
        {
          id: "before-13",
          title: "Local SEO Management",
          year: null,
          url: "",
          note: "تحسين ظهور الأنشطة التجارية في نتائج البحث المحلية وGoogle Maps، وإدارة بيانات الفروع والمراجعات والاتساق بين بيانات النشاط التجاري.",
        },
        {
          id: "before-14",
          title: "E-commerce SEO",
          year: null,
          url: "",
          note: "إدارة SEO للمتاجر الإلكترونية، بما يشمل صفحات المنتجات والتصنيفات والفلاتر وProduct Schema ومشكلات الصفحات المتشابهة والزحف.",
        },
        {
          id: "before-15",
          title: "Structured Data Strategy",
          year: null,
          url: "",
          note: "تحديد أنواع Schema المناسبة للصفحات، مثل Organization وProduct وArticle وBreadcrumbList، ومراجعة صحة البيانات المنظمة وأهليتها للظهور في نتائج البحث الغنية.",
        },
        {
          id: "before-16",
          title: "SEO Migration Planning",
          year: null,
          url: "",
          note: "تخطيط انتقال الموقع عند تغيير الدومين أو نظام إدارة المحتوى أو بنية الروابط، مع إعداد Redirect Mapping ومراجعة الفهرسة والروابط والزيارات بعد الإطلاق.",
        },
        {
          id: "before-17",
          title: "SEO Roadmap & Prioritization",
          year: null,
          url: "",
          note: "تحويل نتائج التدقيق إلى خطة تنفيذ زمنية، وترتيب المهام حسب التأثير المتوقع والجهد والمخاطر والموارد المتاحة.",
        },
        {
          id: "before-18",
          title: "SEO Team & Stakeholder Management",
          year: null,
          url: "",
          note: "توزيع مهام SEO على الكتاب والمطورين والمصممين والمتخصصين، والتنسيق مع فرق المنتج والتسويق والإدارة ومتابعة مواعيد التسليم.",
        },
        {
          id: "before-19",
          title: "SEO KPI & Performance Management",
          year: null,
          url: "",
          note: "تحديد ومتابعة مؤشرات الأداء مثل Organic Clicks وImpressions وNon-branded Traffic وOrganic Conversions وRevenue، وربطها بأهداف النشاط التجاري.",
        },
        {
          id: "before-20",
          title: "SEO Forecasting & Reporting",
          year: null,
          url: "",
          note: "تقدير فرص النمو العضوي وإعداد تقارير دورية توضح الأداء الفعلي والتوقعات والمشكلات والفرص والتوصيات للإدارة والعملاء.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "WordPress",
          year: 2003,
          url: "https://wordpress.org/",
          note: "إدارة المواقع والمقالات والصفحات والتصنيفات والبنية الأساسية للمحتوى، ومتابعة تنفيذ تحسينات SEO بالتعاون مع فريق التطوير.",
        },
        {
          id: "tool-2",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل الزيارات ومصادر الاكتساب وسلوك المستخدم والتحويلات والإيرادات. الإصدار المستخدم حاليًا هو Google Analytics 4.",
        },
        {
          id: "tool-3",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/trends/",
          note: "تحليل اتجاهات البحث والموسمية ومقارنة الاهتمام بالكلمات في مصر والأسواق الأخرى، واكتشاف الموضوعات الصاعدة.",
        },
        {
          id: "tool-4",
          title: "Google Search Console",
          year: 2006,
          url: "https://search.google.com/search-console/",
          note: "الأداة الأساسية لمتابعة أداء الموقع في Google Search وتحليل النقرات والظهور والكلمات المفتاحية والفهرسة ومشكلات البحث.",
        },
        {
          id: "tool-5",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "إعداد Keyword Mapping وSEO Roadmaps وContent Calendars، وتحليل البيانات ومتابعة المهام والتقارير.",
        },
        {
          id: "tool-6",
          title: "Shopify",
          year: 2006,
          url: "https://www.shopify.com/",
          note: "إدارة SEO لمتاجر التجارة الإلكترونية والمنتجات والتصنيفات، ومتابعة بنية صفحات المتجر وعناصر تحسين الظهور.",
        },
        {
          id: "tool-7",
          title: "Google PageSpeed Insights",
          year: 2013,
          url: "https://pagespeed.web.dev/",
          note: "تحليل سرعة الموقع ومؤشرات Core Web Vitals وبيانات الأداء الميداني والمخبري، واقتراحات تحسين أداء الصفحات.",
        },
        {
          id: "tool-8",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "اكتشاف الكلمات المفتاحية وتقدير أحجام البحث وتكلفة النقر، والاستفادة من البيانات في تخطيط استراتيجية الكلمات.",
        },
        {
          id: "tool-9",
          title: "Ubersuggest",
          year: 2013,
          url: "https://neilpatel.com/ubersuggest/",
          note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وأفكار المحتوى، واكتشاف فرص النمو في نتائج البحث.",
        },
        {
          id: "tool-10",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة أكواد التتبع وأحداث التحويل وربط أدوات التحليل والتسويق، ومراجعة إعدادات القياس بالتعاون مع فريق Analytics.",
        },
        {
          id: "tool-11",
          title: "Ahrefs",
          year: 2010,
          url: "https://ahrefs.com/",
          note: "تحليل الكلمات المفتاحية والمنافسين والروابط الخلفية وContent Gap وOrganic Traffic، ومراقبة فرص تحسين الظهور العضوي.",
        },
        {
          id: "tool-12",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "منصة شاملة لتحليل المنافسين والكلمات المفتاحية ومراقبة الترتيب وتدقيق المواقع ومتابعة فرص النمو العضوي.",
        },
        {
          id: "tool-13",
          title: "Moz Pro",
          year: 2007,
          url: "https://moz.com/products/pro",
          note: "بحث الكلمات المفتاحية وتحليل الروابط ومتابعة الترتيب ومؤشرات Domain Authority، ومراقبة أداء الموقع مقارنة بالمنافسين.",
        },
        {
          id: "tool-14",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تقدير الزيارات وتحليل القنوات ومصادر الزيارات والمنافسين، واستخدام البيانات لفهم الأسواق والفرص.",
        },
        {
          id: "tool-15",
          title: "WebPageTest",
          year: 2008,
          url: "https://www.webpagetest.org/",
          note: "تحليل أداء تحميل صفحات الويب من مواقع وأجهزة واتصالات مختلفة، واكتشاف أسباب البطء ومراحل تحميل العناصر.",
        },
        {
          id: "tool-16",
          title: "BrightLocal",
          year: 2009,
          url: "https://www.brightlocal.com/",
          note: "متابعة ترتيب الكلمات المحلية وتحليل Local Citations ومراجعات العملاء، ومراقبة الظهور في نتائج البحث المحلية.",
        },
        {
          id: "tool-17",
          title: "Whitespark",
          year: 2009,
          url: "https://whitespark.ca/",
          note: "أدوات للبحث المحلي وإدارة Local Citations وتحسين الظهور المحلي ومتابعة سمعة النشاط التجاري.",
        },
        {
          id: "tool-18",
          title: "GTmetrix",
          year: 2009,
          url: "https://gtmetrix.com/",
          note: "تحليل سرعة الصفحات وأداء تحميل العناصر وتقديم توصيات للتحسين، ومتابعة التغيرات بعد تنفيذ تحسينات الأداء.",
        },
        {
          id: "tool-19",
          title: "Screaming Frog SEO Spider",
          year: 2010,
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "فحص المواقع وتحليل الروابط والعناوين وMeta Tags وStatus Codes وCanonical وRedirects، واكتشاف مشكلات الزحف والفهرسة.",
        },
        {
          id: "tool-20",
          title: "Yoast SEO",
          year: 2010,
          url: "https://yoast.com/",
          note: "إدارة إعدادات SEO الأساسية وMeta Data وXML Sitemap داخل WordPress، ومراجعة عناصر تحسين الصفحات.",
        },
        {
          id: "tool-21",
          title: "Lighthouse",
          year: 2016,
          url: "https://developer.chrome.com/docs/lighthouse/",
          note: "تقييم الأداء وإمكانية الوصول وأفضل ممارسات المواقع وSEO الأساسي، وتحديد المشكلات التي تحتاج إلى معالجة تقنية.",
        },
        {
          id: "tool-22",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء SEO Dashboards وتقارير أداء شهرية للإدارة والعملاء، وربط بيانات Search Console وAnalytics ومصادر أخرى.",
        },
        {
          id: "tool-23",
          title: "Google Rich Results Test",
          year: 2017,
          url: "https://search.google.com/test/rich-results",
          note: "اختبار البيانات المنظمة ومعرفة أهلية الصفحات لبعض نتائج البحث الغنية، واكتشاف أخطاء Schema التي تؤثر على الأهلية.",
        },
        {
          id: "tool-24",
          title: "Sitebulb",
          year: 2017,
          url: "https://sitebulb.com/",
          note: "تدقيق SEO التقني وتحليل بنية الموقع واكتشاف مشكلات الزحف والفهرسة والروابط الداخلية، مع تقارير مرئية تساعد في تحديد الأولويات.",
        },
        {
          id: "tool-25",
          title: "Surfer SEO",
          year: 2017,
          url: "https://surferseo.com/",
          note: "تحليل المحتوى ومقارنة الصفحات المنافسة وتقديم توصيات لتحسين المحتوى وتغطيته الموضوعية.",
        },
        {
          id: "tool-26",
          title: "Frase",
          year: 2017,
          url: "https://www.frase.io/",
          note: "بحث الموضوعات وتحليل نتائج البحث وإعداد Content Briefs، ومساعدة فرق المحتوى على تحديد النقاط التي ينبغي تغطيتها.",
        },
        {
          id: "tool-27",
          title: "Rank Math",
          year: 2018,
          url: "https://rankmath.com/",
          note: "إدارة إعدادات SEO وSchema وRedirections وMeta Data في WordPress، ومراجعة عناصر التحسين داخل الصفحات.",
        },
        {
          id: "tool-28",
          title: "AlsoAsked",
          year: 2019,
          url: "https://alsoasked.com/",
          note: "اكتشاف الأسئلة المرتبطة ببعضها وفهم العلاقات بين موضوعات البحث، واستخدام النتائج في تطوير استراتيجية المحتوى.",
        },
        {
          id: "tool-29",
          title: "AnswerThePublic",
          year: 2014,
          url: "https://answerthepublic.com/",
          note: "اكتشاف الأسئلة والموضوعات المرتبطة بالكلمات المفتاحية واحتياجات الباحثين، واستخراج أفكار للمحتوى.",
        },
        {
          id: "tool-30",
          title: "Keyword Tool",
          year: 2014,
          url: "https://keywordtool.io/",
          note: "اكتشاف اقتراحات الكلمات المفتاحية من محركات البحث والمنصات المختلفة، وتوسيع قوائم الكلمات المستهدفة.",
        },
        {
          id: "tool-31",
          title: "Google Business Profile",
          year: 2014,
          url: "https://www.google.com/business/",
          note: "إدارة بيانات النشاط التجاري والموقع وساعات العمل والمراجعات والصور، وتحسين الظهور في Google Maps ونتائج البحث المحلية.",
        },
        {
          id: "tool-32",
          title: "TechnicalSEO.com",
          year: 2015,
          url: "https://technicalseo.com/tools/",
          note: "مجموعة أدوات لفحص Schema وRobots.txt وSitemap وHreflang وRedirects، وتنفيذ اختبارات SEO تقنية متخصصة.",
        },
        {
          id: "tool-33",
          title: "Hreflang Tags Testing Tool",
          year: 2015,
          url: "https://technicalseo.com/tools/hreflang/",
          note: "اختبار إعدادات Hreflang والتحقق من العلاقات بين النسخ اللغوية والإقليمية، واكتشاف أخطاء الاستهداف الدولي.",
        },
        {
          id: "tool-34",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة أكواد التتبع وأحداث التحويل وربط أدوات التحليل والتسويق، ومراجعة إعدادات القياس بالتعاون مع فريق Analytics.",
        },
        {
          id: "tool-35",
          title: "Google Search Console Robots.txt Documentation",
          year: 2014,
          url: "https://support.google.com/webmasters/answer/6062598",
          note: "مرجع Google لفهم قواعد Robots.txt والتحكم في الزحف. الرابط توثيقي وليس أداة اختبار حية مستقلة؛ يمكن استخدام أدوات TechnicalSEO.com لاختبار القواعد.",
        },
        {
          id: "tool-36",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم SEO Roadmap ومكتبة الكلمات المفتاحية وخطط المحتوى والاجتماعات وتوثيق إجراءات العمل.",
        },
        {
          id: "tool-37",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "إدارة مهام SEO وتوزيع العمل ومتابعة مراحل التنفيذ بين فريق المحتوى والتطوير والتسويق.",
        },
        {
          id: "tool-38",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "إدارة المشاريع والفرق وتحديد المسؤوليات ومواعيد تسليم المهام، ومتابعة تنفيذ خطة SEO.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل الكلمات المفتاحية وتجهيز Content Briefs وتوليد أفكار المحتوى وتحليل بيانات SEO وإعداد التقارير، مع ضرورة مراجعة النتائج والمصادر.",
        },
        {
          id: "ai-2",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث وتحليل المعلومات وتنظيم الأفكار وتطوير المحتوى وتلخيص البيانات، والاستفادة من التكامل مع خدمات Google حسب الوظائف المتاحة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات الطويلة وملفات SEO وإعداد استراتيجيات المحتوى ومراجعة البيانات وتلخيص نتائج التدقيق وصياغة التوصيات.",
        },
        {
          id: "ai-4",
          title: "Google Sheets AI Functions",
          year: 2024,
          url: "https://workspace.google.com/products/sheets/",
          note: "استخدام إمكانات Gemini داخل Google Sheets للمساعدة في تصنيف الكلمات المفتاحية وتلخيص البيانات وتنظيم المعلومات، بحسب خطة Workspace والميزات المتاحة.",
        },
      ],
    },
    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      /* -------------------------------------------------------
       * SEO STRATEGY & PLANNING
       * التخطيط والاستراتيجية
       * ----------------------------------------------------- */

      {
        id: "practice-1",
        title: "Build a Complete SEO Strategy",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "إعداد استراتيجية SEO كاملة لموقع تشمل تحليل الوضع الحالي وتحديد الأهداف والجمهور والكلمات المفتاحية والمنافسين وخطة التنفيذ ومؤشرات الأداء.",
      },

      {
        id: "practice-2",
        title: "SEO Audit Project",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "تنفيذ SEO Audit شامل لموقع حقيقي، وتحليل المشكلات التقنية والمحتوى والروابط الداخلية والخارجية وإعداد تقرير بالأولويات.",
      },

      {
        id: "practice-3",
        title: "SEO Roadmap Development",
        url: "https://asana.com/",
        note: "إعداد خارطة طريق لمدة 3 إلى 6 أشهر، وتوزيع المهام حسب التأثير والجهد والأولوية والموارد المتاحة.",
      },

      {
        id: "practice-4",
        title: "SEO Competitor Analysis",
        url: "https://ahrefs.com/",
        note: "تحليل 5 منافسين على الأقل من حيث الكلمات المفتاحية والزيارات العضوية والروابط الخلفية والمحتوى والفرص غير المستغلة.",
      },

      /* -------------------------------------------------------
       * KEYWORD RESEARCH
       * البحث عن الكلمات المفتاحية
       * ----------------------------------------------------- */

      {
        id: "practice-5",
        title: "Advanced Keyword Research",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "إنشاء قائمة كلمات مفتاحية تشمل Search Volume وKeyword Difficulty وSearch Intent وCPC والأولوية التجارية.",
      },

      {
        id: "practice-6",
        title: "Keyword Clustering",
        url: "https://www.semrush.com/",
        note: "تجميع الكلمات المفتاحية المتشابهة حسب الموضوع ونية البحث ونتائج Google، وتحويلها إلى مجموعات صفحات.",
      },

      {
        id: "practice-7",
        title: "Keyword Mapping",
        url: "https://ahrefs.com/blog/keyword-mapping/",
        note: "توزيع الكلمات المفتاحية على صفحات الموقع وتحديد Primary Keyword وSecondary Keywords لكل صفحة.",
      },

      {
        id: "practice-8",
        title: "Search Intent Analysis",
        url: "https://ahrefs.com/blog/search-intent/",
        note: "تحليل نتائج البحث للكلمات المستهدفة وتحديد هل يحتاج المستخدم إلى مقال معلوماتي أو صفحة خدمة أو صفحة منتج أو صفحة مقارنة.",
      },

      /* -------------------------------------------------------
       * CONTENT SEO MANAGEMENT
       * إدارة المحتوى
       * ----------------------------------------------------- */

      {
        id: "practice-9",
        title: "SEO Content Calendar",
        url: "https://www.notion.com/",
        note: "إنشاء خطة محتوى شهرية تشمل الموضوعات والكلمات المستهدفة والصفحات والمسؤولين ومواعيد النشر والتحديث.",
      },

      {
        id: "practice-10",
        title: "Content Gap Analysis",
        url: "https://ahrefs.com/blog/content-gap-analysis/",
        note: "اكتشاف الموضوعات التي يغطيها المنافسون ولا يغطيها الموقع، وترتيب فرص إنتاج المحتوى حسب القيمة التجارية.",
      },

      {
        id: "practice-11",
        title: "Content Optimization Project",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "اختيار 20 صفحة ضعيفة الأداء وتحسين المحتوى والعناوين والروابط الداخلية ومدى تلبية نية الباحث.",
      },

      {
        id: "practice-12",
        title: "Content Decay Recovery",
        url: "https://ahrefs.com/blog/content-decay/",
        note: "تحليل الصفحات التي فقدت زياراتها العضوية وتحديد أسباب التراجع وإعداد خطة تحديث وتحسين.",
      },

      {
        id: "practice-13",
        title: "Topical Authority Project",
        url: "https://ahrefs.com/blog/topical-authority/",
        note: "إنشاء Topic Clusters حول موضوع رئيسي، وتطوير صفحات Pillar وربط المقالات الفرعية ببعضها.",
      },

      /* -------------------------------------------------------
       * TECHNICAL SEO
       * تحسين محركات البحث التقني
       * ----------------------------------------------------- */

      {
        id: "practice-14",
        title: "Technical SEO Audit",
        url: "https://developers.google.com/search/docs/crawling-indexing",
        note: "فحص Robots.txt وXML Sitemap وCanonical وRedirects و404 وStatus Codes ومشكلات الزحف والفهرسة.",
      },

      {
        id: "practice-15",
        title: "Core Web Vitals Optimization",
        url: "https://pagespeed.web.dev/",
        note: "تحليل وتحسين LCP وINP وCLS بالتعاون مع فريق التطوير، ومتابعة نتائج التحسين على الأجهزة المختلفة.",
      },

      {
        id: "practice-16",
        title: "Website Architecture Planning",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "إعادة تنظيم بنية الموقع والتصنيفات والمجلدات والروابط الداخلية لتحسين اكتشاف الصفحات وتوزيع الروابط.",
      },

      {
        id: "practice-17",
        title: "Website Migration SEO Plan",
        url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
        note: "إعداد خطة انتقال موقع أو تغيير دومين تشمل URL Mapping و301 Redirects ومراقبة الفهرسة والزيارات بعد الانتقال.",
      },

      /* -------------------------------------------------------
       * OFF-PAGE SEO
       * الروابط الخارجية والسمعة
       * ----------------------------------------------------- */

      {
        id: "practice-18",
        title: "Backlink Gap Analysis",
        url: "https://ahrefs.com/",
        note: "مقارنة الروابط الخلفية للموقع بالمنافسين واكتشاف فرص الروابط ذات الصلة والجودة.",
      },

      {
        id: "practice-19",
        title: "Digital PR Strategy",
        url: "https://ahrefs.com/blog/digital-pr/",
        note: "إعداد خطة Digital PR للحصول على إشارات وروابط تحريرية طبيعية من مواقع موثوقة وذات صلة.",
      },

      {
        id: "practice-20",
        title: "Backlink Profile Audit",
        url: "https://search.google.com/search-console/",
        note: "تحليل ملف الروابط الخارجية ومراجعة الأنماط غير الطبيعية وتحديد المخاطر وفق سياسات Google.",
      },

      /* -------------------------------------------------------
       * LOCAL & E-COMMERCE SEO
       * السيو المحلي والتجارة الإلكترونية
       * ----------------------------------------------------- */

      {
        id: "practice-21",
        title: "Local SEO Campaign in Egypt",
        url: "https://www.google.com/business/",
        note: "إعداد استراتيجية ظهور محلي لنشاط في القاهرة أو الإسكندرية، تشمل Google Business Profile والصفحات المحلية والمراجعات والبيانات التجارية.",
      },

      {
        id: "practice-22",
        title: "E-commerce SEO Project",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين متجر إلكتروني يشمل صفحات المنتجات والتصنيفات والفلاتر وProduct Structured Data والروابط الداخلية.",
      },

      {
        id: "practice-23",
        title: "International SEO Project",
        url: "https://developers.google.com/search/docs/specialty/international",
        note: "إعداد خطة لموقع يستهدف مصر والسعودية والإمارات، تشمل اللغة والدولة وHreflang وهيكل الروابط.",
      },

      /* -------------------------------------------------------
       * SEO ANALYTICS & MANAGEMENT
       * التحليل والإدارة
       * ----------------------------------------------------- */

      {
        id: "practice-24",
        title: "SEO Performance Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboard تربط Google Search Console وGA4 لعرض Organic Clicks وImpressions وCTR وConversions وRevenue.",
      },

      {
        id: "practice-25",
        title: "SEO Forecasting Model",
        url: "https://sheets.google.com/",
        note: "إنشاء نموذج توقع للزيارات العضوية والتحويلات والإيرادات بناءً على البيانات التاريخية والافتراضات والسيناريوهات.",
      },

      {
        id: "practice-26",
        title: "SEO ROI Business Case",
        url: "https://ahrefs.com/blog/seo-roi/",
        note: "إعداد دراسة جدوى للاستثمار في SEO تشمل تكاليف فريق العمل والأدوات والمحتوى والعائد التجاري المتوقع.",
      },

      {
        id: "practice-27",
        title: "SEO Team Management",
        url: "https://asana.com/",
        note: "إدارة فريق SEO وتوزيع المهام بين Technical SEO وContent SEO وLink Building ومتابعة الإنتاجية والإنجاز.",
      },

      {
        id: "practice-28",
        title: "Monthly SEO Business Report",
        url: "https://lookerstudio.google.com/",
        note: "إعداد تقرير شهري للإدارة يوضح النتائج مقارنة بالأهداف، وأسباب التغيرات، والفرص، والمخاطر، وخطة الشهر التالي.",
      },
    ],
    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      /* -------------------------------------------------------
       * ORGANIC TRAFFIC PROBLEMS
       * مشكلات الزيارات العضوية
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-1",
        title: "انخفاض Organic Traffic",
        url: "https://search.google.com/search-console/",
        note: "مقارنة الأداء بالفترات السابقة، وتحليل الصفحات والكلمات والدول والأجهزة. مراجعة تحديثات Google والموسمية ومشكلات التتبع والفهرسة.",
      },

      {
        id: "troubleshooting-2",
        title: "انخفاض Organic Clicks مع ثبات Impressions",
        url: "https://search.google.com/search-console/",
        note: "تحليل CTR والعناوين والوصف والمنافسين وظهور عناصر SERP. اختبار تحسين Titles وMeta Descriptions دون التضحية بدقة المحتوى.",
      },

      {
        id: "troubleshooting-3",
        title: "انخفاض Search Impressions",
        url: "https://search.google.com/search-console/",
        note: "مراجعة الكلمات التي فقدت الظهور والصفحات المتأثرة وتغير الطلب الموسمي وتغطية الموضوعات ومشكلات الفهرسة.",
      },

      {
        id: "troubleshooting-4",
        title: "تراجع Keyword Rankings",
        url: "https://www.semrush.com/",
        note: "تحليل المنافسين وSearch Intent وجودة المحتوى والروابط الداخلية والخارجية والتغيرات التقنية وتحديثات خوارزميات البحث.",
      },

      {
        id: "troubleshooting-5",
        title: "انخفاض Organic Conversions",
        url: "https://analytics.google.com/",
        note: "مراجعة Landing Pages ومصادر الزيارات ونماذج التواصل وسرعة الموقع وجودة العملاء المحتملين وإعدادات تتبع التحويلات.",
      },

      /* -------------------------------------------------------
       * INDEXING & CRAWLING PROBLEMS
       * مشكلات الزحف والفهرسة
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-6",
        title: "Pages Not Indexed",
        url: "https://search.google.com/search-console/",
        note: "استخدام URL Inspection ومراجعة Noindex وCanonical وRobots.txt وStatus Codes وجودة المحتوى والروابط الداخلية.",
      },

      {
        id: "troubleshooting-7",
        title: "Crawled - Currently Not Indexed",
        url: "https://developers.google.com/search/docs/crawling-indexing",
        note: "تحليل جودة الصفحة وقيمتها الفريدة وتشابهها مع صفحات أخرى ومدى أهميتها وروابطها الداخلية. لا يكفي طلب الفهرسة دون معالجة السبب.",
      },

      {
        id: "troubleshooting-8",
        title: "Discovered - Currently Not Indexed",
        url: "https://developers.google.com/search/docs/crawling-indexing",
        note: "مراجعة بنية الموقع والروابط الداخلية وحالة الخادم وأولوية الصفحات وحجم الصفحات منخفضة القيمة.",
      },

      {
        id: "troubleshooting-9",
        title: "Duplicate Content",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "تحليل الصفحات المتشابهة وإعداد Canonical المناسب أو دمج المحتوى أو استخدام Redirect عند وجود سبب واضح.",
      },

      {
        id: "troubleshooting-10",
        title: "404 Errors",
        url: "https://developers.google.com/search/docs/crawling-indexing/http-network-errors",
        note: "تحديد الصفحات المحذوفة والروابط المعطلة، وإصلاح الروابط الداخلية وإعداد 301 Redirect إلى بديل مناسب عند الحاجة.",
      },

      {
        id: "troubleshooting-11",
        title: "Robots.txt Blocking Important Pages",
        url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
        note: "مراجعة قواعد Robots.txt والتأكد من عدم منع محركات البحث من الزحف إلى الصفحات المهمة أو ملفات الموارد الضرورية.",
      },

      /* -------------------------------------------------------
       * CONTENT SEO PROBLEMS
       * مشكلات المحتوى
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-12",
        title: "Keyword Cannibalization",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "اكتشاف الصفحات التي تتنافس على نية بحث واحدة، ثم تحديد الصفحة الأساسية وإعادة توزيع الكلمات أو دمج الصفحات عند الحاجة.",
      },

      {
        id: "troubleshooting-13",
        title: "Thin Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة القيمة الحقيقية للمحتوى وإضافة معلومات وخبرة وأمثلة مفيدة أو دمج الصفحات الضعيفة التي لا تقدم قيمة مستقلة.",
      },

      {
        id: "troubleshooting-14",
        title: "Content Decay",
        url: "https://ahrefs.com/blog/content-decay/",
        note: "تحديد المقالات التي فقدت الزيارات والترتيب، وتحليل المنافسين وتغير نية البحث وتحديث المعلومات والعناوين والروابط.",
      },

      {
        id: "troubleshooting-15",
        title: "Weak Topical Authority",
        url: "https://ahrefs.com/blog/topical-authority/",
        note: "تطوير Topic Clusters وإنشاء صفحات رئيسية وفرعية مترابطة وتغطية الموضوعات المهمة بصورة شاملة ومفيدة.",
      },

      {
        id: "troubleshooting-16",
        title: "Low Content Engagement",
        url: "https://analytics.google.com/",
        note: "مراجعة جودة الزيارات ووضوح المحتوى وتجربة القراءة والروابط الداخلية ومدى توافق الصفحة مع Search Intent.",
      },

      /* -------------------------------------------------------
       * TECHNICAL SEO PROBLEMS
       * المشكلات التقنية
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-17",
        title: "Poor Core Web Vitals",
        url: "https://pagespeed.web.dev/",
        note: "تحليل LCP وINP وCLS باستخدام بيانات المستخدمين الفعلية، والتعاون مع فريق التطوير لتحسين الصور والسكريبتات وتحميل الصفحة.",
      },

      {
        id: "troubleshooting-18",
        title: "Slow Website Speed",
        url: "https://web.dev/articles/fast",
        note: "مراجعة أحجام الصور والملفات وJavaScript وCSS والاستضافة والتخزين المؤقت وموارد الطرف الثالث.",
      },

      {
        id: "troubleshooting-19",
        title: "Redirect Chains",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "اكتشاف سلاسل التحويلات وتحديث الروابط الداخلية لتصل مباشرة إلى الوجهة النهائية المناسبة.",
      },

      {
        id: "troubleshooting-20",
        title: "JavaScript SEO Issues",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
        note: "التحقق من إمكانية عرض المحتوى والروابط المهمة بعد تنفيذ JavaScript، ومراجعة Rendering وIndexability.",
      },

      {
        id: "troubleshooting-21",
        title: "Website Migration Traffic Loss",
        url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
        note: "مراجعة URL Mapping و301 Redirects وCanonical وXML Sitemap والفهرسة، ومقارنة أداء الصفحات قبل الانتقال وبعده.",
      },

      /* -------------------------------------------------------
       * OFF-PAGE SEO PROBLEMS
       * مشكلات الروابط الخارجية
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-22",
        title: "Weak Backlink Profile",
        url: "https://ahrefs.com/",
        note: "تحليل Referring Domains ومدى ارتباطها بالمجال وجودة الروابط، ووضع استراتيجية Digital PR للحصول على روابط تحريرية طبيعية.",
      },

      {
        id: "troubleshooting-23",
        title: "Unnatural Backlinks",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
        note: "مراجعة أنماط الروابط المخالفة لسياسات Google والتحقق من Manual Actions وعدم استخدام Disavow بشكل عشوائي.",
      },

      /* -------------------------------------------------------
       * LOCAL SEO PROBLEMS
       * مشكلات السيو المحلي
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-24",
        title: "Low Google Maps Visibility",
        url: "https://support.google.com/business/",
        note: "مراجعة بيانات النشاط التجاري والفئة والعنوان والمراجعات والسمعة المحلية ومدى ملاءمة النشاط لعمليات البحث.",
      },

      {
        id: "troubleshooting-25",
        title: "Weak Local SEO Performance",
        url: "https://www.google.com/business/",
        note: "تحليل الظهور حسب المناطق الجغرافية والكلمات المستهدفة والفروع والمنافسين، خصوصاً في القاهرة والجيزة والإسكندرية.",
      },

      /* -------------------------------------------------------
       * E-COMMERCE SEO PROBLEMS
       * مشكلات المتاجر الإلكترونية
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-26",
        title: "Product Pages Not Ranking",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين معلومات المنتج والوصف الفريد والسعر والتوفر والبيانات المنظمة والروابط الداخلية وتجربة المستخدم.",
      },

      {
        id: "troubleshooting-27",
        title: "Faceted Navigation Issues",
        url: "https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation",
        note: "إدارة الفلاتر والبارامترات لمنع تضخم عناوين URL واستهلاك موارد الزحف في صفحات منخفضة القيمة.",
      },

      {
        id: "troubleshooting-28",
        title: "Organic Traffic Without Sales",
        url: "https://analytics.google.com/",
        note: "تحليل نية البحث ومعدل التحويل وصفحات المنتجات والأسعار وتكاليف الشحن والتوافر وتجربة الشراء.",
      },

      /* -------------------------------------------------------
       * MANAGEMENT & BUSINESS PROBLEMS
       * مشكلات الإدارة والأعمال
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-29",
        title: "SEO Results Not Meeting Targets",
        url: "https://lookerstudio.google.com/",
        note: "مقارنة النتائج بالأهداف الشهرية وتحليل أسباب الانحراف ومراجعة الموارد والمهام والفرص وتعديل الأولويات.",
      },

      {
        id: "troubleshooting-30",
        title: "High SEO Cost",
        url: "https://sheets.google.com/",
        note: "تحليل تكاليف الفريق والمحتوى والأدوات والتطوير ومقارنتها بالعملاء والإيرادات الناتجة عن القناة العضوية.",
      },

      {
        id: "troubleshooting-31",
        title: "Low Quality Organic Leads",
        url: "https://www.hubspot.com/",
        note: "مراجعة الكلمات المستهدفة وصفحات الهبوط ونماذج التواصل وتأهيل العملاء بالتنسيق مع فريق المبيعات.",
      },

      {
        id: "troubleshooting-32",
        title: "SEO Team Productivity Problems",
        url: "https://asana.com/",
        note: "مراجعة توزيع المهام ومواعيد التسليم وجودة التنفيذ والاعتماد على فرق أخرى، وتحديد مسؤول واضح لكل مشروع.",
      },
    ],
    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      /* -------------------------------------------------------
       * JUNIOR SEO SPECIALIST
       * ----------------------------------------------------- */

      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة أداء الموقع في Google Search Console",
          url: "https://search.google.com/search-console/",
          note: "مراجعة Clicks وImpressions وCTR والكلمات المفتاحية والصفحات التي حصلت على زيارات، وتسجيل التغيرات اليومية.",
        },

        {
          id: "junior-day-2",
          title: "Keyword Research",
          url: "https://ahrefs.com/",
          note: "البحث عن كلمات مفتاحية جديدة وتحليل Search Volume وSearch Intent والمنافسة وتجهيز قوائم الكلمات.",
        },

        {
          id: "junior-day-3",
          title: "On-Page SEO Optimization",
          url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
          note: "تحسين عناوين الصفحات وMeta Descriptions وHeadings والروابط الداخلية ومحتوى الصفحات.",
        },

        {
          id: "junior-day-4",
          title: "Content Brief Preparation",
          url: "https://www.semrush.com/",
          note: "تجهيز Content Brief للكاتب يشمل الكلمة الأساسية والكلمات الفرعية ونية البحث والعناوين المقترحة والمصادر.",
        },

        {
          id: "junior-day-5",
          title: "Technical SEO Checks",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "فحص الصفحات واكتشاف Broken Links وMissing Titles وDuplicate Meta Descriptions ومشكلات Status Codes.",
        },

        {
          id: "junior-day-6",
          title: "Internal Linking",
          url: "https://ahrefs.com/blog/internal-links/",
          note: "إضافة روابط داخلية مناسبة بين المقالات والصفحات المرتبطة لتحسين اكتشاف المحتوى وتسهيل التنقل.",
        },

        {
          id: "junior-day-7",
          title: "Competitor Content Research",
          url: "https://www.semrush.com/",
          note: "تحليل محتوى المنافسين واكتشاف الموضوعات والكلمات المفتاحية التي يمكن استهدافها.",
        },

        {
          id: "junior-day-8",
          title: "SEO Reporting",
          url: "https://lookerstudio.google.com/",
          note: "تجميع نتائج المهام والتحديثات ومؤشرات الأداء في تقرير أسبوعي ومشاركته مع مدير SEO.",
        },

        {
          id: "junior-day-9",
          title: "Content Optimization",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "مراجعة المقالات المنشورة وتحسين دقة المعلومات وجودة المحتوى ومدى تلبية نية البحث.",
        },

        {
          id: "junior-day-10",
          title: "SEO Task Execution",
          url: "https://asana.com/",
          note: "متابعة المهام المسندة إليه وتحديث حالة التنفيذ وتوثيق المشكلات ورفعها إلى Senior SEO أو SEO Manager.",
        },
      ],

      /* -------------------------------------------------------
       * SENIOR SEO MANAGER
       * ----------------------------------------------------- */

      senior: [
        {
          id: "senior-day-1",
          title: "SEO Performance Review",
          url: "https://lookerstudio.google.com/",
          note: "مراجعة الأداء الشامل ومقارنة Organic Traffic وConversions وRevenue وCTR وKeyword Visibility بالأهداف الشهرية.",
        },

        {
          id: "senior-day-2",
          title: "SEO Strategy & Roadmap",
          url: "https://ahrefs.com/",
          note: "تحديد أولويات الاستراتيجية والفرص الجديدة ومراجعة المنافسين وتحديث خارطة الطريق حسب نتائج العمل.",
        },

        {
          id: "senior-day-3",
          title: "SEO Team Management",
          url: "https://asana.com/",
          note: "توزيع المهام بين Technical SEO وContent وOff-Page SEO، وتحديد المسؤوليات ومراجعة الإنتاجية وجودة التنفيذ.",
        },

        {
          id: "senior-day-4",
          title: "Technical SEO Meeting",
          url: "https://developers.google.com/search/docs/crawling-indexing",
          note: "الاجتماع مع فريق التطوير لمناقشة مشكلات الفهرسة والسرعة والروابط وإصلاحات البنية التقنية وتحديد مواعيد التنفيذ.",
        },

        {
          id: "senior-day-5",
          title: "Content Strategy Meeting",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "مراجعة خطة المحتوى ومجموعات الموضوعات وتحديد الصفحات التي تحتاج إلى تحديث أو دمج أو تطوير.",
        },

        {
          id: "senior-day-6",
          title: "Competitor & Market Analysis",
          url: "https://www.semrush.com/",
          note: "تحليل تغيرات المنافسين والكلمات الجديدة وفرص السوق، ودراسة الطلب المحلي والموسمية في مصر.",
        },

        {
          id: "senior-day-7",
          title: "SEO Budget Planning",
          url: "https://sheets.google.com/",
          note: "توزيع ميزانية SEO على الرواتب والمحتوى والأدوات والتطوير والعلاقات الرقمية، ومراجعة كفاءة الإنفاق بالجنيه المصري.",
        },

        {
          id: "senior-day-8",
          title: "SEO Forecasting",
          url: "https://lookerstudio.google.com/",
          note: "إعداد توقعات الزيارات العضوية والتحويلات والإيرادات وفق البيانات التاريخية والسيناريوهات والموارد المتاحة.",
        },

        {
          id: "senior-day-9",
          title: "SEO ROI & Business Analysis",
          url: "https://analytics.google.com/",
          note: "تقييم مساهمة SEO في العملاء والإيرادات، وتحليل تكلفة اكتساب العميل والعائد على الاستثمار بالتنسيق مع الإدارة والمبيعات.",
        },

        {
          id: "senior-day-10",
          title: "Executive SEO Reporting",
          url: "https://lookerstudio.google.com/",
          note: "تقديم تقرير للإدارة العليا يوضح النتائج مقابل الأهداف والتحديات والفرص والقرارات المطلوبة وخطة الفترة القادمة.",
        },

        {
          id: "senior-day-11",
          title: "Website Migration & Major SEO Projects",
          url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
          note: "الإشراف على المشروعات الكبيرة مثل تغيير الدومين وإعادة تصميم الموقع وإعادة هيكلة الروابط والتوسع الدولي.",
        },

        {
          id: "senior-day-12",
          title: "SEO Risk & Algorithm Update Monitoring",
          url: "https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history",
          note: "متابعة تحديثات Google وتحليل أي تقلبات غير معتادة وتحديد الإجراءات المناسبة دون اتخاذ قرارات متسرعة.",
        },
      ],

      /* -------------------------------------------------------
       * AI-ASSISTED SEO MANAGEMENT
       * Human-led SEO management with AI assistance
       * ----------------------------------------------------- */

      aiAssisted: {
        research: {
          title: "AI-Assisted SEO Research",
          description:
            "استخدام AI لتسريع البحث الاستراتيجي وتحليل السوق والمنافسين واكتشاف فرص النمو العضوي.",
          days: [
            {
              id: "seo-manager-ai-research-1",
              title: "SEO Market & Search Demand Research",
              url: "https://trends.google.com/",
              note: "استخدام Google Trends وAI لتحليل الطلب على الموضوعات والكلمات المفتاحية، واكتشاف الاتجاهات الموسمية والفرص الجديدة في السوق.",
            },
            {
              id: "seo-manager-ai-research-2",
              title: "Competitor SEO Intelligence",
              url: "https://www.semrush.com/",
              note: "تحليل المنافسين باستخدام Semrush مع AI لتلخيص نقاط القوة والضعف، والكلمات التي يتنافسون عليها، والصفحات التي تجذب الزيارات العضوية.",
            },
            {
              id: "seo-manager-ai-research-3",
              title: "Organic Growth Opportunity Discovery",
              url: "https://ahrefs.com/",
              note: "تحليل Keyword Gaps وContent Gaps والصفحات ذات الإمكانات غير المستغلة، وتحويل النتائج إلى فرص نمو قابلة للتنفيذ.",
            },
            {
              id: "seo-manager-ai-research-4",
              title: "Search Intent & Customer Demand Analysis",
              url: "https://chatgpt.com/",
              note: "تحليل استفسارات الجمهور ونية البحث ومراحل رحلة العميل، وربط الموضوعات باحتياجات المستخدم والمنتجات والخدمات.",
            },
            {
              id: "seo-manager-ai-research-5",
              title: "SEO Industry & Algorithm Research",
              url: "https://developers.google.com/search/updates",
              note: "متابعة تحديثات Google وقراءة التغييرات الموثوقة، واستخدام AI لتلخيص تأثيرها المحتمل على استراتيجية الموقع دون افتراض أن كل تغير في الترتيب سببه تحديث جديد.",
            },
            {
              id: "seo-manager-ai-research-6",
              title: "International & Local SEO Opportunity Research",
              url: "https://trends.google.com/",
              note: "مقارنة الطلب حسب الدول والمناطق واللغة والموسمية، وتحديد فرص التوسع المحلي والدولي مع مراعاة اختلاف سلوك البحث.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted SEO Analysis",
          description:
            "تحويل بيانات SEO إلى تشخيصات وأولويات وقرارات إدارية وتجارية.",
          days: [
            {
              id: "seo-manager-ai-analysis-1",
              title: "Organic Performance Intelligence",
              url: "https://search.google.com/search-console/",
              note: "تحليل بيانات Clicks وImpressions وCTR وAverage Position من Search Console، ومقارنة الأداء بالفترات السابقة واكتشاف الصفحات والكلمات المتراجعة.",
            },
            {
              id: "seo-manager-ai-analysis-2",
              title: "Technical SEO Issue Prioritization",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "تحليل نتائج الزحف واكتشاف المشكلات التقنية وتصنيفها حسب التأثير والانتشار وصعوبة الإصلاح، ثم إعداد قائمة أولويات لفريق التطوير.",
            },
            {
              id: "seo-manager-ai-analysis-3",
              title: "Content Portfolio Performance Analysis",
              url: "https://analytics.google.com/",
              note: "تحليل أداء مجموعة المقالات والصفحات، وتحديد المحتوى الذي يحتاج إلى تحديث أو دمج أو إعادة توجيه أو إيقاف الاستثمار فيه.",
            },
            {
              id: "seo-manager-ai-analysis-4",
              title: "SEO Cannibalization & Indexation Analysis",
              url: "https://search.google.com/search-console/",
              note: "فحص تداخل استهداف الكلمات بين الصفحات، وتحليل مشكلات الفهرسة والصفحات المستبعدة، وتحديد الحالات التي تحتاج إلى دمج أو إعادة تنظيم.",
            },
            {
              id: "seo-manager-ai-analysis-5",
              title: "SEO Business Impact Analysis",
              url: "https://analytics.google.com/",
              note: "ربط Organic Traffic بالـ Leads وConversions وRevenue، وتحليل مساهمة القنوات والصفحات العضوية في تحقيق أهداف النشاط التجاري.",
            },
            {
              id: "seo-manager-ai-analysis-6",
              title: "SEO Forecast & Scenario Analysis",
              url: "https://lookerstudio.google.com/",
              note: "استخدام البيانات التاريخية لبناء سيناريوهات نمو متحفظة ومتوسطة وطموحة، مع توضيح الافتراضات والموارد والمخاطر المرتبطة بكل سيناريو.",
            },
            {
              id: "seo-manager-ai-analysis-7",
              title: "SEO Reporting & Executive Insights",
              url: "https://lookerstudio.google.com/",
              note: "تحويل التقارير الرقمية إلى ملخص إداري يوضح ما الذي حدث، ولماذا حدث، وما تأثيره على البيزنس، وما القرار المطلوب.",
            },
          ],
        },

        production: {
          title: "AI-Assisted SEO Production",
          description:
            "إنتاج وثائق واستراتيجيات وتسليمات SEO إدارية قابلة للمراجعة والتنفيذ.",
          days: [
            {
              id: "seo-manager-ai-production-1",
              title: "SEO Strategy Document",
              url: "https://chatgpt.com/",
              note: "إعداد مسودة استراتيجية SEO تشمل الوضع الحالي، أهداف النمو، الجمهور، المنافسين، الأولويات، مؤشرات النجاح، والموارد المطلوبة.",
            },
            {
              id: "seo-manager-ai-production-2",
              title: "SEO Roadmap & Quarterly Plan",
              url: "https://asana.com/",
              note: "تحويل الاستراتيجية إلى Roadmap ربع سنوية تتضمن المشاريع والمهام والمسؤوليات والأولويات ومواعيد التنفيذ والاعتماديات.",
            },
            {
              id: "seo-manager-ai-production-3",
              title: "SEO Technical Audit Brief",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "تحويل نتائج Technical Audit إلى وثيقة واضحة للمطورين تشمل المشكلة والدليل والتأثير المتوقع والحل المقترح وشروط قبول التنفيذ.",
            },
            {
              id: "seo-manager-ai-production-4",
              title: "Content Operations Plan",
              url: "https://www.notion.so/",
              note: "إعداد خطة إنتاج المحتوى وتحديثه، وتحديد الأولويات والـ Content Owners والـ Review Process ومواعيد النشر.",
            },
            {
              id: "seo-manager-ai-production-5",
              title: "SEO Budget & Resource Plan",
              url: "https://sheets.google.com/",
              note: "إعداد مسودة توزيع الموارد والميزانية بين المحتوى والتطوير والأدوات والـ Digital PR والـ Link Acquisition، مع مقارنة التكلفة بالعائد المتوقع.",
            },
            {
              id: "seo-manager-ai-production-6",
              title: "SEO Executive Presentation",
              url: "https://gamma.app/",
              note: "إعداد عرض للإدارة يشرح نتائج SEO والمشروعات المنفذة والمخاطر والفرص والميزانية والقرارات المطلوب اعتمادها.",
            },
            {
              id: "seo-manager-ai-production-7",
              title: "SEO Team SOPs & Quality Guidelines",
              url: "https://www.notion.so/",
              note: "كتابة إجراءات تشغيل موحدة لفريق SEO تشمل Keyword Research وContent Briefs وTechnical Audits وPublishing وQuality Assurance.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted SEO Automation",
          description:
            "أتمتة العمليات المتكررة ومراقبة الأداء وتنسيق العمل بين فرق SEO والتطوير والمحتوى.",
          days: [
            {
              id: "seo-manager-ai-automation-1",
              title: "Automated SEO Data Collection",
              url: "https://n8n.io/",
              note: "إنشاء Workflows لجمع بيانات Search Console وGA4 ومصادر SEO المتاحة عبر APIs، وتجميعها في مكان واحد للتحليل.",
            },
            {
              id: "seo-manager-ai-automation-2",
              title: "SEO Performance Alerts",
              url: "https://n8n.io/",
              note: "إعداد تنبيهات عند حدوث تغيرات غير معتادة في الزيارات أو النقرات أو التحويلات أو ظهور أخطاء تقنية، مع إرسال ملخص للفريق المسؤول.",
            },
            {
              id: "seo-manager-ai-automation-3",
              title: "Technical SEO Monitoring Workflow",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "جدولة عمليات الزحف الدوري للموقع، ومقارنة نتائج الفحص، وإرسال المشكلات الجديدة والمتكررة إلى فريق التطوير.",
            },
            {
              id: "seo-manager-ai-automation-4",
              title: "SEO Reporting Automation",
              url: "https://lookerstudio.google.com/",
              note: "تجميع البيانات وتحديث Dashboards وإرسال تقارير أسبوعية وشهرية تلقائيًا، مع إضافة AI-generated summaries للمراجعة.",
            },
            {
              id: "seo-manager-ai-automation-5",
              title: "Content Refresh Monitoring",
              url: "https://n8n.io/",
              note: "إنشاء Workflow لمتابعة الصفحات التي تشهد تراجعًا أو لم يتم تحديثها منذ فترة، وإنشاء مهام مراجعة للمحتوى عند الحاجة.",
            },
            {
              id: "seo-manager-ai-automation-6",
              title: "SEO Project & Team Workflow Automation",
              url: "https://asana.com/",
              note: "ربط استقبال المهام ومراجعتها وتوزيعها وتحديث حالتها وإشعار أصحاب المصلحة عند التأخير أو وجود عوائق.",
            },
            {
              id: "seo-manager-ai-automation-7",
              title: "SEO Business Performance Feedback Loop",
              url: "https://n8n.io/",
              note: "ربط بيانات SEO المتاحة ببيانات CRM أو المبيعات لمراجعة جودة العملاء المحتملين والإيرادات الناتجة عن Organic Search.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered SEO Management Apps",
          description:
            "بناء أدوات داخلية تساعد مدير SEO على إدارة البيانات والقرارات والعمليات.",
          days: [
            {
              id: "seo-manager-ai-app-1",
              title: "SEO Command Center",
              url: "https://lovable.dev/",
              note: "بناء Dashboard موحدة تعرض Organic Performance وTechnical Health وContent Progress وBacklink Monitoring والمهام المفتوحة.",
            },
            {
              id: "seo-manager-ai-app-2",
              title: "SEO Roadmap & Project Manager",
              url: "https://bolt.new/",
              note: "بناء تطبيق لإدارة SEO Roadmap وربط المشاريع بالأهداف والـ KPIs والمسؤولين والميزانية وحالة التنفيذ.",
            },
            {
              id: "seo-manager-ai-app-3",
              title: "SEO Opportunity Prioritization Tool",
              url: "https://replit.com/",
              note: "بناء أداة لترتيب فرص SEO حسب Business Impact وSEO Potential وEffort وRisk، مع إظهار سبب الترتيب والافتراضات.",
            },
            {
              id: "seo-manager-ai-app-4",
              title: "Technical SEO Issue Tracker",
              url: "https://lovable.dev/",
              note: "بناء نظام لتسجيل المشكلات التقنية وربط كل مشكلة بالصفحات المتأثرة والأولوية والمطور المسؤول وتاريخ الإصلاح ونتيجة إعادة الفحص.",
            },
            {
              id: "seo-manager-ai-app-5",
              title: "SEO Budget & ROI Calculator",
              url: "https://replit.com/",
              note: "بناء حاسبة لمقارنة تكلفة SEO بالنتائج المتوقعة والـ Leads والـ Revenue، مع توضيح أن التوقعات ليست ضمانًا للنتائج.",
            },
            {
              id: "seo-manager-ai-app-6",
              title: "SEO Team Performance Dashboard",
              url: "https://lovable.dev/",
              note: "بناء لوحة لإدارة مهام الفريق والإنتاجية وجودة التسليمات والتأخير والاعتماديات بين Content وTechnical وOff-Page SEO.",
            },
          ],
        },
      },

      /* -------------------------------------------------------
       * AI AGENT-BASED SEO MANAGEMENT
       * Autonomous task execution under human supervision
       * ----------------------------------------------------- */

      aiAgent: {
        singleAgent: {
          title: "AI SEO Manager Agent",
          description:
            "وكيل AI يساعد مدير SEO في تنفيذ مهام متعددة الخطوات: يجمع البيانات، يحللها، يقترح الأولويات، ينشئ المهام والتقارير، ويطلب موافقة المدير قبل القرارات الحساسة.",
          days: [
            {
              id: "seo-manager-agent-single-1",
              title: "SEO Intelligence Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع معلومات السوق والمنافسين والكلمات المفتاحية من المصادر المتاحة، وينظمها في Research Brief مع روابط الأدلة ومصادر البيانات.",
            },
            {
              id: "seo-manager-agent-single-2",
              title: "Organic Performance Analyst Agent",
              url: "https://developers.google.com/webmaster-tools",
              note: "يحلل بيانات Search Console وGA4 المتصلة، ويكتشف التغيرات المهمة ويجهز تقريرًا يوضح الصفحات والكلمات المتأثرة.",
            },
            {
              id: "seo-manager-agent-single-3",
              title: "Technical SEO Auditor Agent",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "يفحص نتائج Crawling المتاحة، ويصنف المشكلات التقنية ويقترح الإصلاحات ويربطها بالصفحات المتأثرة دون تنفيذ تغييرات على الموقع من تلقاء نفسه.",
            },
            {
              id: "seo-manager-agent-single-4",
              title: "Content Portfolio Manager Agent",
              url: "https://platform.openai.com/docs/",
              note: "يراجع أداء المحتوى ويقترح الصفحات التي تحتاج إلى تحديث أو دمج أو تحسين، وينشئ مهامًا تحريرية قابلة للمراجعة.",
            },
            {
              id: "seo-manager-agent-single-5",
              title: "SEO Prioritization Agent",
              url: "https://platform.openai.com/docs/",
              note: "يقارن فرص التحسين حسب التأثير التجاري المتوقع والجهد والمخاطر والاعتماديات، ويقدم قائمة أولويات مع أسباب كل قرار.",
            },
            {
              id: "seo-manager-agent-single-6",
              title: "SEO Roadmap Agent",
              url: "https://asana.com/",
              note: "يحوّل الأولويات المعتمدة إلى مشاريع ومهام ومواعيد ومسؤوليات، ويتابع تقدم التنفيذ والعوائق.",
            },
            {
              id: "seo-manager-agent-single-7",
              title: "SEO Reporting Agent",
              url: "https://lookerstudio.google.com/",
              note: "يجهز تقارير الأداء الأسبوعية والشهرية، ويلخص النتائج والانحرافات والمخاطر والقرارات التي تحتاج إلى تدخل المدير.",
            },
            {
              id: "seo-manager-agent-single-8",
              title: "SEO Executive Advisor Agent",
              url: "https://chatgpt.com/",
              note: "يحول نتائج التحليل إلى توصيات إدارية وعروض للإدارة العليا، مع توضيح الأدلة والافتراضات وحدود البيانات.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent SEO Management System",
          description:
            "فريق من وكلاء AI متخصصين يعملون تحت إشراف SEO Manager واحد. كل وكيل مسؤول عن جزء من منظومة SEO، ويتبادل النتائج مع الوكلاء الآخرين من خلال نظام تنسيق ومراجعة.",
          agents: {
            marketResearchAgent: {
              title: "SEO Market Research Agent",
              description: "مسؤول عن أبحاث السوق والبحث العضوي والمنافسين.",
              days: [
                {
                  id: "seo-manager-agent-market-1",
                  title: "Market & Search Demand Research",
                  url: "https://trends.google.com/",
                  note: "يجمع بيانات الطلب والاتجاهات والموسمية ويحدد الموضوعات والفرص المحتملة.",
                },
                {
                  id: "seo-manager-agent-market-2",
                  title: "Competitor Intelligence",
                  url: "https://www.semrush.com/",
                  note: "يحلل المنافسين وكلماتهم وصفحاتهم ومصادر ظهورهم العضوي ويقدم تقريرًا مقارنًا.",
                },
              ],
            },

            keywordResearchAgent: {
              title: "Keyword & Search Intent Agent",
              description:
                "مسؤول عن تحليل الكلمات المفتاحية ونية البحث والفرص.",
              days: [
                {
                  id: "seo-manager-agent-keyword-1",
                  title: "Keyword Opportunity Discovery",
                  url: "https://ahrefs.com/",
                  note: "يكتشف الكلمات الجديدة والـ Keyword Gaps ويجمعها في مجموعات قابلة للاستهداف.",
                },
                {
                  id: "seo-manager-agent-keyword-2",
                  title: "Search Intent Classification",
                  url: "https://chatgpt.com/",
                  note: "يصنف الكلمات حسب نية البحث ومرحلة رحلة العميل ونوع الصفحة الأنسب لكل مجموعة.",
                },
              ],
            },

            technicalSEOAgent: {
              title: "Technical SEO Agent",
              description:
                "مسؤول عن مراقبة الصحة التقنية للموقع واكتشاف المشكلات.",
              days: [
                {
                  id: "seo-manager-agent-technical-1",
                  title: "Crawl & Technical Issue Detection",
                  url: "https://www.screamingfrog.co.uk/seo-spider/",
                  note: "يفحص بيانات الزحف ويكتشف أخطاء Status Codes والروابط المعطلة والـ Canonicals والـ Redirects ومشكلات Metadata.",
                },
                {
                  id: "seo-manager-agent-technical-2",
                  title: "Indexation & Search Visibility Monitoring",
                  url: "https://search.google.com/search-console/",
                  note: "يراجع تقارير الفهرسة والصفحات المستبعدة ويقارن التغيرات ويجهز قائمة بالمشكلات التي تحتاج إلى تحقيق.",
                },
              ],
            },

            contentSEOAgent: {
              title: "Content SEO Agent",
              description: "مسؤول عن تحليل أداء المحتوى وفرص تحسينه.",
              days: [
                {
                  id: "seo-manager-agent-content-1",
                  title: "Content Gap & Portfolio Analysis",
                  url: "https://ahrefs.com/",
                  note: "يقارن تغطية الموقع بالمنافسين ويكتشف الموضوعات والصفحات الناقصة أو الضعيفة.",
                },
                {
                  id: "seo-manager-agent-content-2",
                  title: "Content Refresh Recommendations",
                  url: "https://search.google.com/search-console/",
                  note: "يحدد المحتوى المتراجع أو القديم ويقترح تحديثات مبنية على بيانات الأداء ونية البحث.",
                },
              ],
            },

            offPageSEOAgent: {
              title: "Off-Page SEO & Digital PR Agent",
              description:
                "مسؤول عن تحليل الروابط الخلفية وفرص السمعة الرقمية والعلاقات التحريرية.",
              days: [
                {
                  id: "seo-manager-agent-offpage-1",
                  title: "Backlink Profile Analysis",
                  url: "https://ahrefs.com/",
                  note: "يحلل Backlink Profile والنطاقات المحيلة ونمو الروابط والروابط المفقودة والأنماط التي تستحق المراجعة.",
                },
                {
                  id: "seo-manager-agent-offpage-2",
                  title: "Digital PR Opportunity Research",
                  url: "https://www.semrush.com/",
                  note: "يبحث عن مواقع وناشرين وفرص محتوى وعلاقات رقمية مناسبة للعلامة التجارية، ويجهز قائمة مرشحين للمراجعة البشرية.",
                },
              ],
            },

            analyticsAgent: {
              title: "SEO Analytics & Forecasting Agent",
              description:
                "مسؤول عن قياس النتائج والتوقعات وتحليل أثر SEO على البيزنس.",
              days: [
                {
                  id: "seo-manager-agent-analytics-1",
                  title: "Organic Performance Analysis",
                  url: "https://analytics.google.com/",
                  note: "يربط الزيارات العضوية بسلوك المستخدم والتحويلات والإيرادات ويكشف التغيرات المهمة.",
                },
                {
                  id: "seo-manager-agent-analytics-2",
                  title: "SEO Forecasting & ROI",
                  url: "https://lookerstudio.google.com/",
                  note: "يبني سيناريوهات توقعات للأداء والتكلفة والعائد المتوقع، ويوضح الافتراضات ومصادر عدم اليقين.",
                },
              ],
            },

            operationsAgent: {
              title: "SEO Operations & Project Management Agent",
              description: "مسؤول عن تنسيق التنفيذ ومتابعة الفريق والمشروعات.",
              days: [
                {
                  id: "seo-manager-agent-operations-1",
                  title: "SEO Task Coordination",
                  url: "https://asana.com/",
                  note: "ينشئ المهام من التوصيات المعتمدة، ويحدد المسؤوليات والاعتماديات ويتابع حالة التنفيذ.",
                },
                {
                  id: "seo-manager-agent-operations-2",
                  title: "SEO Quality & Delivery Monitoring",
                  url: "https://www.notion.so/",
                  note: "يراجع التسليمات مقابل SOPs وChecklists، ويرصد التأخير ومشكلات الجودة ويجهز ملخصًا للمدير.",
                },
              ],
            },

            supervisorAgent: {
              title: "SEO Orchestrator & Supervisor Agent",
              description:
                "الوكيل المركزي الذي يوزع المهام على الوكلاء المتخصصين ويجمع النتائج ويكشف التعارضات ويجهز التوصيات النهائية.",
              days: [
                {
                  id: "seo-manager-agent-supervisor-1",
                  title: "Multi-Agent Task Planning",
                  url: "https://platform.openai.com/docs/",
                  note: "يستقبل هدف SEO ويقسمه إلى مهام بحث وتحليل وتقنية ومحتوى وقياس، ثم يوزعها على الوكلاء المناسبين.",
                },
                {
                  id: "seo-manager-agent-supervisor-2",
                  title: "Cross-Agent Findings Validation",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن نتائج الوكلاء ويكتشف التناقضات والبيانات الناقصة ويطلب أدلة إضافية قبل اعتماد الاستنتاجات.",
                },
                {
                  id: "seo-manager-agent-supervisor-3",
                  title: "SEO Decision & Approval Workflow",
                  url: "https://asana.com/",
                  note: "يجمع التوصيات في خطة تنفيذ واحدة، ويرفع القرارات التي تحتاج إلى موافقة SEO Manager قبل تغيير الموقع أو الميزانية أو النشر.",
                },
                {
                  id: "seo-manager-agent-supervisor-4",
                  title: "Management Reporting & Continuous Improvement",
                  url: "https://lookerstudio.google.com/",
                  note: "يصدر ملخصًا موحدًا للأداء والمهام والمخاطر، ويتابع نتائج القرارات السابقة ويقترح تحسين دورة العمل التالية.",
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
      /* SEO Strategy */

      "SEO Strategy & Planning",

      "SEO Roadmap Development",

      "SEO Auditing",

      "Competitor Analysis",

      "Keyword Research",

      "Search Intent Analysis",

      "Keyword Clustering & Mapping",

      "Topical Authority",

      /* Technical SEO */

      "Technical SEO",

      "Crawling & Indexing",

      "Website Architecture",

      "Core Web Vitals",

      "Schema Markup",

      "Website Migration",

      "JavaScript SEO",

      /* Content SEO */

      "Content Strategy",

      "Content Optimization",

      "Content Gap Analysis",

      "Content Calendar Management",

      "E-E-A-T & Content Quality",

      /* Off-Page SEO */

      "Link Building Strategy",

      "Digital PR",

      "Backlink Analysis",

      /* Analytics & Reporting */

      "Google Search Console",

      "Google Analytics 4",

      "Looker Studio",

      "SEO KPIs & Metrics",

      "SEO Forecasting",

      "SEO ROI Analysis",

      "Data Analysis",

      /* Management */

      "SEO Team Management",

      "Project Management",

      "Budget Planning",

      "Stakeholder Management",

      "Strategic Decision Making",

      "Business Reporting",

      /* Market Skills */

      "Arabic SEO",

      "Local SEO",

      "International SEO",

      "E-commerce SEO",

      "Egyptian Market Research",

      /* Modern SEO */

      "AI-Assisted SEO",

      "AI Search Visibility",

      "Continuous Learning",
    ],
  };
  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص SEO Manager
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / تحسين محركات البحث",

      level: "الدور الوظيفي",

      title: "SEO Manager",

      arabicTitle: "مدير تحسين محركات البحث",

      intro:
        "ملف احترافي شامل لإدارة استراتيجية SEO وفرق العمل والميزانيات والمشروعات، وتحقيق نمو مستدام في الزيارات والعملاء والإيرادات من البحث العضوي.",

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
        "يتولى قيادة استراتيجية تحسين محركات البحث داخل الشركة، ويشرف على تنفيذ الأنشطة التقنية والتحريرية والخارجية، ويدير فريق SEO والميزانيات والمشروعات، ويتابع الأداء ويربط نتائج البحث العضوي بأهداف العمل والمبيعات والإيرادات.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "بناء استراتيجية SEO طويلة وقصيرة المدى",

        "إدارة فريق SEO وتوزيع المسؤوليات",

        "إدارة Technical SEO وOn-Page وOff-Page",

        "تخطيط الكلمات المفتاحية واستراتيجية المحتوى",

        "تحليل المنافسين وفرص النمو",

        "إدارة ميزانية SEO والموارد",

        "متابعة الزيارات والتحويلات والإيرادات",

        "إعداد التقارير التنفيذية للإدارة",

        "إدارة مشروعات SEO والتحسين المستمر",

        "ربط نتائج SEO بأهداف الشركة التجارية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تجمع المكتبة بين المصادر التعليمية والمعرفة الاستراتيجية والأدوات الاحترافية والمشروعات التطبيقية ومشكلات الإدارة ومؤشرات الأداء وأمثلة يوم العمل، لتغطي الجوانب التنفيذية والإدارية والقيادية لتخصص SEO Manager.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "مصادر رسمية وتعليمية ومجتمعات مهنية لمتابعة تطورات محركات البحث واستراتيجيات SEO وإدارة فرق العمل.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة SEO Manager",

      dayIntro:
        "تعرف على طبيعة المهام اليومية لمدير SEO حسب مستوى الخبرة والمسؤوليات الإدارية والاستراتيجية.",

      junior: "Junior SEO Manager",

      senior: "Senior SEO Manager",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تغطي المكتبة جميع جوانب إدارة SEO من التخطيط والتنفيذ إلى إدارة الفرق والميزانيات وقياس النتائج التجارية.",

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

      crumb: "Marketing & Growth / Search Engine Optimization",

      level: "ROLE PROFILE",

      title: "SEO Manager",

      arabicTitle: "Search Engine Optimization Manager",

      intro:
        "A comprehensive professional library for managing SEO strategies, teams, budgets, and projects while driving sustainable growth in organic traffic, leads, and revenue.",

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
        "Leads the company’s search engine optimization strategy, oversees technical, on-page, content, and off-page SEO activities, manages SEO teams, budgets, and projects, and connects organic search performance to business objectives, leads, sales, and revenue.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Developing short-term and long-term SEO strategies",

        "Managing SEO teams and responsibilities",

        "Overseeing Technical, On-Page, and Off-Page SEO",

        "Keyword research and content strategy",

        "Competitor analysis and growth opportunities",

        "SEO budget and resource management",

        "Monitoring traffic, conversions, and revenue",

        "Executive reporting and performance reviews",

        "SEO project management and continuous improvement",

        "Aligning SEO performance with business objectives",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The library combines educational resources, strategic knowledge, professional tools, practical projects, management troubleshooting, performance metrics, and daily work examples to cover the operational, managerial, and leadership responsibilities of an SEO Manager.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Official resources, educational channels, and professional communities covering search engine developments, SEO strategies, and team management.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an SEO Manager",

      dayIntro:
        "Explore the daily responsibilities of an SEO Manager across different experience levels, including leadership, strategy, and operational management.",

      junior: "Junior SEO Manager",

      senior: "Senior SEO Manager",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library covers every aspect of SEO management, from planning and execution to team leadership, budget management, and business performance measurement.",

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
      "[SEO Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-seo-manager",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[SEO Manager] Failed to register SEO Manager profile.");

    return;
  }

  console.info("[SEO Manager] Profile registered successfully.");
})();
