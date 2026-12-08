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

    tools: [
      /* -------------------------------------------------------
       * GOOGLE OFFICIAL TOOLS
       * أدوات Google الرسمية
       * ----------------------------------------------------- */

      {
        id: "tool-1",
        title: "Google Search Console",
        url: "https://search.google.com/search-console/",
        note: "الأداة الأساسية لمتابعة أداء الموقع في Google Search وتحليل النقرات والظهور والكلمات المفتاحية والفهرسة.",
      },

      {
        id: "tool-2",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "قياس الزيارات العضوية وسلوك المستخدم والتحويلات والإيرادات الناتجة عن Organic Search.",
      },

      {
        id: "tool-3",
        title: "Google Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "اكتشاف الكلمات المفتاحية وتقدير أحجام البحث وتكلفة النقر.",
      },

      {
        id: "tool-4",
        title: "Google Trends",
        url: "https://trends.google.com/trends/",
        note: "تحليل اتجاهات البحث والموسمية ومقارنة الاهتمام بالكلمات في مصر والأسواق الأخرى.",
      },

      {
        id: "tool-5",
        title: "Google PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة الموقع ومؤشرات Core Web Vitals واقتراحات تحسين الأداء.",
      },

      {
        id: "tool-6",
        title: "Google Rich Results Test",
        url: "https://search.google.com/test/rich-results",
        note: "اختبار البيانات المنظمة ومعرفة أهلية الصفحات لبعض نتائج البحث الغنية.",
      },

      {
        id: "tool-7",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع وأحداث التحويل وربط أدوات التحليل والتسويق.",
      },

      {
        id: "tool-8",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء SEO Dashboards وتقارير أداء شهرية للإدارة والعملاء.",
      },

      /* -------------------------------------------------------
       * SEO RESEARCH & COMPETITOR ANALYSIS
       * البحث وتحليل المنافسين
       * ----------------------------------------------------- */

      {
        id: "tool-9",
        title: "Ahrefs",
        url: "https://ahrefs.com/",
        note: "تحليل الكلمات المفتاحية والمنافسين والروابط الخلفية وContent Gap وOrganic Traffic.",
      },

      {
        id: "tool-10",
        title: "Semrush",
        url: "https://www.semrush.com/",
        note: "منصة شاملة لتحليل المنافسين والكلمات المفتاحية ومراقبة الترتيب وتدقيق المواقع.",
      },

      {
        id: "tool-11",
        title: "Moz Pro",
        url: "https://moz.com/products/pro",
        note: "بحث الكلمات المفتاحية وتحليل الروابط ومتابعة الترتيب ومؤشرات Domain Authority.",
      },

      {
        id: "tool-12",
        title: "Ubersuggest",
        url: "https://neilpatel.com/ubersuggest/",
        note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وأفكار المحتوى.",
      },

      {
        id: "tool-13",
        title: "Similarweb",
        url: "https://www.similarweb.com/",
        note: "تقدير الزيارات وتحليل القنوات ومصادر الزيارات والمنافسين.",
      },

      /* -------------------------------------------------------
       * TECHNICAL SEO TOOLS
       * أدوات الفحص التقني
       * ----------------------------------------------------- */

      {
        id: "tool-14",
        title: "Screaming Frog SEO Spider",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "فحص المواقع وتحليل الروابط والعناوين وMeta Tags وStatus Codes وCanonical وRedirects.",
      },

      {
        id: "tool-15",
        title: "Sitebulb",
        url: "https://sitebulb.com/",
        note: "تدقيق SEO التقني وتحليل بنية الموقع واكتشاف مشكلات الزحف والفهرسة.",
      },

      {
        id: "tool-16",
        title: "Lighthouse",
        url: "https://developer.chrome.com/docs/lighthouse/",
        note: "تقييم الأداء وإمكانية الوصول وأفضل ممارسات المواقع وSEO الأساسي.",
      },

      {
        id: "tool-17",
        title: "WebPageTest",
        url: "https://www.webpagetest.org/",
        note: "تحليل أداء تحميل صفحات الويب واكتشاف أسباب البطء.",
      },

      {
        id: "tool-18",
        title: "GTmetrix",
        url: "https://gtmetrix.com/",
        note: "تحليل سرعة الصفحات وأداء تحميل العناصر وتقديم توصيات للتحسين.",
      },

      {
        id: "tool-19",
        title: "Robots.txt Tester",
        url: "https://support.google.com/webmasters/answer/6062598",
        note: "مرجع Google لفهم واختبار قواعد Robots.txt والتحكم في الزحف.",
      },

      /* -------------------------------------------------------
       * KEYWORD & CONTENT TOOLS
       * أدوات الكلمات المفتاحية والمحتوى
       * ----------------------------------------------------- */

      {
        id: "tool-20",
        title: "AnswerThePublic",
        url: "https://answerthepublic.com/",
        note: "اكتشاف الأسئلة والموضوعات المرتبطة بالكلمات المفتاحية واحتياجات الباحثين.",
      },

      {
        id: "tool-21",
        title: "AlsoAsked",
        url: "https://alsoasked.com/",
        note: "اكتشاف الأسئلة المرتبطة ببعضها وفهم العلاقات بين موضوعات البحث.",
      },

      {
        id: "tool-22",
        title: "Google Keyword Tool",
        url: "https://keywordtool.io/",
        note: "اكتشاف اقتراحات الكلمات المفتاحية من محركات البحث والمنصات المختلفة.",
      },

      {
        id: "tool-23",
        title: "Surfer SEO",
        url: "https://surferseo.com/",
        note: "تحليل المحتوى ومقارنة الصفحات المنافسة وتقديم توصيات لتحسين المحتوى.",
      },

      {
        id: "tool-24",
        title: "Clearscope",
        url: "https://www.clearscope.io/",
        note: "تحليل الموضوعات والمصطلحات المرتبطة وتحسين تغطية المحتوى.",
      },

      {
        id: "tool-25",
        title: "Frase",
        url: "https://www.frase.io/",
        note: "بحث الموضوعات وتحليل نتائج البحث وإعداد Briefs للمحتوى.",
      },

      /* -------------------------------------------------------
       * LOCAL SEO TOOLS
       * أدوات السيو المحلي
       * ----------------------------------------------------- */

      {
        id: "tool-26",
        title: "Google Business Profile",
        url: "https://www.google.com/business/",
        note: "إدارة بيانات النشاط التجاري والموقع والمراجعات والظهور في Google Maps.",
      },

      {
        id: "tool-27",
        title: "BrightLocal",
        url: "https://www.brightlocal.com/",
        note: "متابعة ترتيب الكلمات المحلية وتحليل Citation ومراجعات العملاء.",
      },

      {
        id: "tool-28",
        title: "Whitespark",
        url: "https://whitespark.ca/",
        note: "أدوات للبحث المحلي وإدارة Local Citations وتحسين الظهور المحلي.",
      },

      /* -------------------------------------------------------
       * INTERNATIONAL & HREFLANG TOOLS
       * أدوات المواقع متعددة اللغات والدول
       * ----------------------------------------------------- */

      {
        id: "tool-29",
        title: "Hreflang Tags Testing Tool",
        url: "https://technicalseo.com/tools/hreflang/",
        note: "اختبار إعدادات Hreflang والتحقق من العلاقات بين النسخ اللغوية والإقليمية.",
      },

      {
        id: "tool-30",
        title: "TechnicalSEO.com",
        url: "https://technicalseo.com/tools/",
        note: "مجموعة أدوات لفحص Schema وRobots.txt وSitemap وHreflang وRedirects.",
      },

      /* -------------------------------------------------------
       * CMS & WEBSITE MANAGEMENT
       * أنظمة إدارة المواقع
       * ----------------------------------------------------- */

      {
        id: "tool-31",
        title: "WordPress",
        url: "https://wordpress.org/",
        note: "إدارة المواقع والمقالات والصفحات والبنية الأساسية للمحتوى.",
      },

      {
        id: "tool-32",
        title: "Yoast SEO",
        url: "https://yoast.com/",
        note: "إدارة إعدادات SEO الأساسية وMeta Data وXML Sitemap داخل WordPress.",
      },

      {
        id: "tool-33",
        title: "Rank Math",
        url: "https://rankmath.com/",
        note: "إدارة إعدادات SEO وSchema وRedirections وMeta Data في WordPress.",
      },

      {
        id: "tool-34",
        title: "Shopify",
        url: "https://www.shopify.com/",
        note: "إدارة SEO لمتاجر التجارة الإلكترونية والمنتجات والتصنيفات.",
      },

      /* -------------------------------------------------------
       * PROJECT MANAGEMENT & REPORTING
       * إدارة المشاريع والتقارير
       * ----------------------------------------------------- */

      {
        id: "tool-35",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم SEO Roadmap ومكتبة الكلمات المفتاحية وخطط المحتوى والاجتماعات.",
      },

      {
        id: "tool-36",
        title: "Trello",
        url: "https://trello.com/",
        note: "إدارة مهام SEO وتوزيع العمل ومتابعة مراحل التنفيذ.",
      },

      {
        id: "tool-37",
        title: "Asana",
        url: "https://asana.com/",
        note: "إدارة المشاريع والفرق وتحديد المسؤوليات ومواعيد تسليم المهام.",
      },

      {
        id: "tool-38",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "إعداد Keyword Mapping وContent Calendar وتحليل البيانات وإدارة التقارير.",
      },

      /* -------------------------------------------------------
       * AI & PRODUCTIVITY TOOLS
       * أدوات الذكاء الاصطناعي والإنتاجية
       * ----------------------------------------------------- */

      {
        id: "tool-39",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "المساعدة في تحليل الكلمات المفتاحية وتجهيز Content Briefs وتوليد أفكار المحتوى وتحليل البيانات مع ضرورة المراجعة البشرية.",
      },

      {
        id: "tool-40",
        title: "Gemini",
        url: "https://gemini.google.com/",
        note: "المساعدة في البحث وتحليل المعلومات وتنظيم الأفكار وتطوير المحتوى.",
      },

      {
        id: "tool-41",
        title: "Claude",
        url: "https://claude.ai/",
        note: "تحليل المستندات الطويلة وإعداد استراتيجيات المحتوى ومراجعة البيانات.",
      },

      {
        id: "tool-42",
        title: "Google Sheets AI Functions",
        url: "https://workspace.google.com/products/sheets/",
        note: "استخدام إمكانات التحليل والأتمتة لتسريع إدارة بيانات الكلمات المفتاحية والتقارير.",
      },
    ],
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
