(() => {
  "use strict";

  /*
   * =========================================================
   * Technical SEO Specialist — ROLE PROFILE
   * =========================================================
   *
   * هذا الملف يحتوي على:
   * 1. بيانات تخصص Technical SEO Specialist.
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
   * Technical SEO Specialist
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "source-yt-1",
          title: "Google Search Central",
          url: "https://www.youtube.com/@GoogleSearchCentral",
          note: "فيديوهات Google الرسمية حول الزحف والفهرسة وTechnical SEO وتحديثات البحث.",
        },
        {
          id: "source-yt-2",
          title: "Ahrefs",
          url: "https://www.youtube.com/@AhrefsCom",
          note: "شروحات عملية في SEO Audits وTechnical SEO وتحليل المواقع.",
        },
        {
          id: "source-yt-3",
          title: "Semrush",
          url: "https://www.youtube.com/@semrush",
          note: "تعلم تحسين المواقع وتحليل المنافسين والتقنيات الحديثة.",
        },
        {
          id: "source-yt-4",
          title: "Screaming Frog",
          url: "https://www.youtube.com/@ScreamingFrogSEO",
          note: "تطبيقات عملية لفحص المواقع واكتشاف المشكلات التقنية.",
        },
        {
          id: "source-yt-5",
          title: "Aleyda Solis",
          url: "https://www.youtube.com/@aleydasolis",
          note: "محتوى متخصص في Technical SEO وInternational SEO ومواقع التجارة الإلكترونية.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Google Search Central",
          url: "https://www.facebook.com/googlesearchcentral/",
          note: "متابعة أخبار وإرشادات Google Search.",
        },
        {
          id: "source-fb-2",
          title: "Ahrefs",
          url: "https://www.facebook.com/Ahrefs/",
          note: "محتوى SEO وتحليل المواقع.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Google Search Central",
          url: "https://www.instagram.com/googlesearchcentral/",
          note: "متابعة المحتوى التعليمي والتحديثات.",
        },
        {
          id: "source-ig-2",
          title: "Semrush",
          url: "https://www.instagram.com/semrush/",
          note: "نصائح SEO والتسويق الرقمي.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Google Search Central Help Community",
          url: "https://support.google.com/webmasters/community",
          note: "مجتمع لمناقشة مشكلات Google Search Console والزحف والفهرسة.",
        },
        {
          id: "source-community-2",
          title: "Reddit SEO",
          url: "https://www.reddit.com/r/SEO/",
          note: "مناقشات وتجارب عملية حول مشكلات SEO.",
        },
        {
          id: "source-community-3",
          title: "Reddit Tech SEO",
          url: "https://www.reddit.com/r/TechSEO/",
          note: "مجتمع متخصص في الجوانب التقنية لمحركات البحث.",
        },
        {
          id: "source-community-4",
          title: "WebmasterWorld",
          url: "https://www.webmasterworld.com/",
          note: "مناقشات متقدمة حول محركات البحث وأداء المواقع.",
        },
      ],
    },
    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمفاهيم والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Technical SEO Fundamentals",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "أساسيات Technical SEO وكيفية تجهيز الموقع ليتمكن محرك البحث من اكتشافه وفهمه وفهرسته.",
      },

      {
        id: "knowledge-2",
        title: "Crawling",
        url: "https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers",
        note: "عملية اكتشاف محركات البحث لصفحات الموقع من خلال الروابط وملفات Sitemap ووسائل الاكتشاف الأخرى.",
      },

      {
        id: "knowledge-3",
        title: "Indexing",
        url: "https://developers.google.com/search/docs/crawling-indexing/indexing-overview",
        note: "عملية تحليل صفحات الموقع وإضافتها إلى فهرس محرك البحث عندما تكون مؤهلة.",
      },

      {
        id: "knowledge-4",
        title: "Rendering",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
        note: "كيفية معالجة وعرض صفحات JavaScript لفهم محتواها وروابطها.",
      },

      {
        id: "knowledge-5",
        title: "Crawl Budget",
        url: "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget",
        note: "إدارة كفاءة الزحف للمواقع الكبيرة، وتحسين قابلية اكتشاف الصفحات المهمة.",
      },

      {
        id: "knowledge-6",
        title: "Robots.txt",
        url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
        note: "التحكم في إمكانية زحف برامج البحث إلى أجزاء الموقع. لا يعتبر وسيلة لإخفاء الصفحات من الفهرس.",
      },

      {
        id: "knowledge-7",
        title: "XML Sitemap",
        url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
        note: "ملف يساعد محركات البحث على اكتشاف عناوين URL المهمة.",
      },

      {
        id: "knowledge-8",
        title: "Canonical Tags",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "إشارات تساعد Google على تحديد النسخة الأساسية من الصفحات المتشابهة أو المكررة.",
      },

      {
        id: "knowledge-9",
        title: "HTTP Status Codes",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
        note: "فهم أكواد الاستجابة مثل 200 و301 و302 و404 و410 و500 و503.",
      },

      {
        id: "knowledge-10",
        title: "Redirect Management",
        url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
        note: "إدارة التحويلات الدائمة والمؤقتة والحفاظ على إشارات الصفحات عند تغيير الروابط.",
      },

      {
        id: "knowledge-11",
        title: "Core Web Vitals",
        url: "https://web.dev/articles/vitals",
        note: "مؤشرات تجربة المستخدم الأساسية: LCP وINP وCLS.",
      },

      {
        id: "knowledge-12",
        title: "Mobile-First Indexing",
        url: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing",
        note: "فهم اعتماد Google على نسخة الموبايل في الفهرسة والتقييم.",
      },

      {
        id: "knowledge-13",
        title: "JavaScript SEO",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
        note: "تحسين المواقع المبنية باستخدام React وAngular وVue وغيرها من تقنيات JavaScript.",
      },

      {
        id: "knowledge-14",
        title: "Structured Data & Schema Markup",
        url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
        note: "تنظيم بيانات الصفحة باستخدام Schema.org لمساعدة محركات البحث على فهم محتواها.",
      },

      {
        id: "knowledge-15",
        title: "International SEO & Hreflang",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
        note: "إدارة المواقع متعددة اللغات والدول مثل العربية والإنجليزية ومصر والسعودية والإمارات.",
      },

      {
        id: "knowledge-16",
        title: "URL Structure",
        url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
        note: "إنشاء بنية روابط واضحة ومنطقية تدعم الزحف والفهم.",
      },

      {
        id: "knowledge-17",
        title: "Pagination",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading",
        note: "إدارة صفحات التقسيم في المتاجر والمواقع ذات المحتوى الكبير.",
      },

      {
        id: "knowledge-18",
        title: "Faceted Navigation",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites",
        note: "إدارة فلاتر المنتجات والترتيب والخصائص لمنع تضخم عناوين URL غير الضرورية.",
      },

      {
        id: "knowledge-19",
        title: "E-commerce Technical SEO",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين البنية التقنية لمتاجر التجارة الإلكترونية وصفحات المنتجات والتصنيفات.",
      },

      {
        id: "knowledge-20",
        title: "International Domain Structure",
        url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
        note: "اختيار وإدارة النطاقات والمجلدات الفرعية والنطاقات الفرعية للمواقع متعددة الدول.",
      },

      {
        id: "knowledge-21",
        title: "HTTPS & Website Security",
        url: "https://developers.google.com/search/docs/crawling-indexing/https",
        note: "إعداد HTTPS وإدارة شهادات SSL والتحويلات من HTTP إلى HTTPS.",
      },

      {
        id: "knowledge-22",
        title: "Log File Analysis",
        url: "https://www.screamingfrog.co.uk/log-file-analyser/",
        note: "تحليل سجلات الخادم لفهم سلوك Googlebot وبرامج الزحف الأخرى.",
      },

      {
        id: "knowledge-23",
        title: "SEO for Arabic Websites",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "التعامل مع اتجاه الكتابة RTL وترميز UTF-8 والروابط العربية والنسخ المحلية وتنوع الكلمات باللهجة المصرية.",
      },

      {
        id: "knowledge-24",
        title: "Website Architecture",
        url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
        note: "تصميم الهيكل الهرمي للموقع وربط الأقسام والصفحات المهمة.",
      },

      {
        id: "knowledge-25",
        title: "Internationalized Domain Names (IDN)",
        url: "https://www.icann.org/",
        note: "فهم أسماء النطاقات متعددة اللغات والنطاقات المكتوبة باللغة العربية.",
      },

      {
        id: "knowledge-26",
        title: "SEO for AI Search Features",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        note: "فهم متطلبات ظهور الصفحات في تجارب البحث المدعومة بالذكاء الاصطناعي.",
      },
    ],
    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Technical SEO Audit",
          year: null,
          url: "",
          note: "تنفيذ مراجعة تقنية شاملة للموقع لاكتشاف مشكلات الزحف والفهرسة والسرعة والروابط والبنية التقنية، ثم ترتيب المشكلات حسب تأثيرها وأولويتها.",
        },
        {
          id: "before-2",
          title: "Website Architecture & URL Structure",
          year: null,
          url: "",
          note: "تصميم هيكل واضح للموقع يحدد الأقسام والتصنيفات والعلاقة بين الصفحات، وإنشاء URLs منطقية وقابلة للفهم للزوار ومحركات البحث.",
        },
        {
          id: "before-3",
          title: "Crawlability Analysis",
          year: null,
          url: "",
          note: "التأكد من قدرة محركات البحث على اكتشاف صفحات الموقع والوصول إليها من خلال الروابط الداخلية وملفات Sitemap، ومراجعة العوائق التي تمنع الزحف.",
        },
        {
          id: "before-4",
          title: "Indexability Analysis",
          year: null,
          url: "",
          note: "التأكد من قابلية الصفحات المهمة للفهرسة، ومراجعة Meta Robots وX-Robots-Tag وCanonical وأكواد HTTP وأسباب استبعاد الصفحات.",
        },
        {
          id: "before-5",
          title: "Robots.txt Configuration",
          year: null,
          url: "",
          note: "كتابة ومراجعة قواعد Robots.txt للتحكم في وصول برامج الزحف إلى أجزاء الموقع، مع تجنب منع الصفحات أو الموارد الضرورية للزحف والعرض.",
        },
        {
          id: "before-6",
          title: "XML Sitemap Management",
          year: null,
          url: "",
          note: "إنشاء ومراجعة XML Sitemaps للتأكد من احتوائها على عناوين الصفحات الأساسية والقابلة للفهرسة، وتحديثها عند إضافة الصفحات أو حذفها.",
        },
        {
          id: "before-7",
          title: "Canonicalization",
          year: null,
          url: "",
          note: "تحديد النسخة الأساسية من الصفحات المتشابهة أو المكررة باستخدام Canonical Tags، ومعالجة اختلافات URLs الناتجة عن Parameters أو HTTP وHTTPS.",
        },
        {
          id: "before-8",
          title: "HTTP Status Code Analysis",
          year: null,
          url: "",
          note: "فهم وتحليل أكواد HTTP مثل 200 و301 و302 و404 و410 و500 و503، وتحديد تأثير كل حالة على تجربة المستخدم والزحف والفهرسة.",
        },
        {
          id: "before-9",
          title: "Redirect Management",
          year: null,
          url: "",
          note: "إدارة تحويلات 301 و302، ومعالجة Redirect Chains وRedirect Loops، وتحديث الروابط الداخلية لتشير إلى الوجهة النهائية.",
        },
        {
          id: "before-10",
          title: "Internal Linking Optimization",
          year: null,
          url: "",
          note: "تحسين الروابط الداخلية لتسهيل اكتشاف الصفحات وتوزيع أهمية الروابط داخل الموقع، ومعالجة الصفحات اليتيمة والروابط المكسورة.",
        },
        {
          id: "before-11",
          title: "Structured Data & Schema Markup",
          year: null,
          url: "",
          note: "اختيار أنواع Schema المناسبة مثل Organization وProduct وArticle وBreadcrumbList، وتنفيذها بصيغة JSON-LD والتحقق من صحتها وأهليتها للنتائج المحسنة.",
        },
        {
          id: "before-12",
          title: "International SEO & Hreflang",
          year: null,
          url: "",
          note: "إعداد Hreflang للصفحات متعددة اللغات أو المناطق الجغرافية، ومراجعة قيم اللغة والمنطقة والروابط المتبادلة والنسخ الافتراضية.",
        },
        {
          id: "before-13",
          title: "Mobile SEO & Responsive Testing",
          year: null,
          url: "",
          note: "مراجعة تجربة الموقع على أحجام الشاشات المختلفة، والتأكد من وضوح المحتوى وسهولة التنقل وتوافر المحتوى الأساسي على الموبايل والديسكتوب.",
        },
        {
          id: "before-14",
          title: "Page Speed Optimization",
          year: null,
          url: "",
          note: "تحليل أسباب بطء الصفحات وتحسين الصور والخطوط وملفات CSS وJavaScript وCaching وCompression وتقليل الموارد التي تعطل العرض.",
        },
        {
          id: "before-15",
          title: "Core Web Vitals Optimization",
          year: null,
          url: "",
          note: "تحسين تجربة تحميل الصفحة والتفاعل والاستقرار البصري باستخدام مؤشرات LCP وINP وCLS، والتعاون مع المطورين لمعالجة أسباب ضعف الأداء.",
        },
        {
          id: "before-16",
          title: "JavaScript SEO",
          year: null,
          url: "",
          note: "فحص طريقة عرض المحتوى المعتمد على JavaScript، والتأكد من إمكانية اكتشاف المحتوى والروابط بعد Rendering، ومراجعة مشكلات Client-Side Rendering.",
        },
        {
          id: "before-17",
          title: "Log File Analysis",
          year: null,
          url: "",
          note: "تحليل Server Logs لمعرفة الصفحات التي تزحف إليها محركات البحث، وأكواد الاستجابة وتكرار الزيارات والصفحات التي لا تحصل على اهتمام كافٍ من Googlebot.",
        },
        {
          id: "before-18",
          title: "HTTPS & Website Security",
          year: null,
          url: "",
          note: "مراجعة شهادة SSL وإعداد HTTPS والتحويلات الآمنة، والتأكد من عدم وجود Mixed Content أو مشكلات تؤثر على أمان الموقع وإمكانية الوصول إليه.",
        },
        {
          id: "before-19",
          title: "Technical SEO Migration",
          year: null,
          url: "",
          note: "تخطيط ومتابعة نقل الموقع أو تغيير الدومين أو إعادة هيكلة URLs، مع إعداد Redirect Mapping ومراجعة Canonicals وSitemaps والفهرسة بعد الإطلاق.",
        },
        {
          id: "before-20",
          title: "SEO Issue Prioritization",
          year: null,
          url: "",
          note: "تصنيف المشكلات التقنية حسب تأثيرها على الزحف والفهرسة والأداء وعدد الصفحات المتأثرة، وتحديد الأولوية والجهد المطلوب بالتنسيق مع فريق التطوير.",
        },
        {
          id: "before-21",
          title: "Technical SEO Monitoring",
          year: null,
          url: "",
          note: "متابعة تغيرات الفهرسة والزحف وأخطاء الخادم وسرعة الموقع ومؤشرات Core Web Vitals، ومقارنة النتائج قبل وبعد تنفيذ الإصلاحات.",
        },
        {
          id: "before-22",
          title: "Technical SEO Documentation",
          year: null,
          url: "",
          note: "توثيق المشكلات التقنية وأسبابها والحلول المقترحة والملفات أو القوالب المتأثرة، وتسجيل التعديلات ونتائج إعادة الفحص بعد التنفيذ.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "W3C Validator",
          year: 1994,
          url: "https://validator.w3.org/",
          note: "فحص صحة بنية HTML واكتشاف أخطاء الترميز ومشكلات توافق المستند مع معايير HTML. اجتياز الفحص لا يضمن وحده تحسن ترتيب الصفحة في نتائج البحث.",
        },
        {
          id: "tool-2",
          title: "Chrome DevTools",
          year: 2008,
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص أداء الصفحات وطلبات الشبكة وJavaScript وCSS وDOM، واكتشاف أخطاء Console ومشكلات Rendering.",
        },
        {
          id: "tool-3",
          title: "Chrome DevTools Network",
          year: 2008,
          url: "https://developer.chrome.com/docs/devtools/network/",
          note: "استخدام تبويب Network لفحص طلبات الشبكة وأحجام الملفات وأوقات الاستجابة وStatus Codes والموارد التي تفشل في التحميل. وهو جزء من Chrome DevTools وليس برنامجًا مستقلًا.",
        },
        {
          id: "tool-4",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "إدارة الأكواد والتعاون مع فرق التطوير ومراجعة التغييرات التقنية وتتبع إصدارات الملفات المستخدمة في إصلاح مشكلات الموقع.",
        },
        {
          id: "tool-5",
          title: "WebPageTest",
          year: 2008,
          url: "https://www.webpagetest.org/",
          note: "تحليل أداء الموقع من مواقع وأجهزة واتصالات مختلفة، ومراجعة Waterfall ووقت تحميل الموارد وسلوك الصفحة أثناء التحميل.",
        },
        {
          id: "tool-6",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "فحص الموقع باستخدام Site Audit ومتابعة المشكلات التقنية ومراقبة الكلمات وتحليل المنافسين والروابط الخلفية.",
        },
        {
          id: "tool-7",
          title: "GTmetrix",
          year: 2009,
          url: "https://gtmetrix.com/",
          note: "تحليل سرعة تحميل الصفحات وأسباب البطء، ومراجعة مؤشرات الأداء وتفاصيل الموارد التي تؤثر على زمن التحميل.",
        },
        {
          id: "tool-8",
          title: "Screaming Frog SEO Spider",
          year: 2010,
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "فحص الروابط والصفحات والـ Metadata والـ Canonical والـ Redirects وأكواد HTTP، واكتشاف المشكلات التقنية على مستوى الموقع.",
        },
        {
          id: "tool-9",
          title: "Ahrefs",
          year: 2010,
          url: "https://ahrefs.com/",
          note: "تحليل الروابط الخلفية والصفحات والكلمات والمنافسين، والاستفادة من Site Audit لاكتشاف عدد من مشكلات SEO التقنية.",
        },
        {
          id: "tool-10",
          title: "Cloudflare",
          year: 2010,
          url: "https://www.cloudflare.com/",
          note: "إدارة CDN وDNS وCaching وتحسين توصيل الملفات وأداء الموقع وأمانه، مع أدوات لمراجعة إعدادات الشبكة والخادم.",
        },
        {
          id: "tool-11",
          title: "Google BigQuery",
          year: 2010,
          url: "https://cloud.google.com/bigquery",
          note: "تحليل مجموعات بيانات SEO الكبيرة باستخدام SQL، وربط بيانات Search Console وGA4 ومصادر البيانات الأخرى لإجراء تحليلات متقدمة.",
        },
        {
          id: "tool-12",
          title: "Screaming Frog Log File Analyser",
          year: 2012,
          url: "https://www.screamingfrog.co.uk/log-file-analyser/",
          note: "تحليل ملفات سجلات الخادم ومراجعة نشاط برامج الزحف مثل Googlebot، ومعرفة الصفحات التي تتم زيارتها وأكواد الاستجابة وتكرار الزحف.",
        },
        {
          id: "tool-13",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة أكواد التتبع وأحداث القياس دون تعديل الكود في كل مرة، مع استخدامه بالتنسيق مع المطورين لتطبيق Tracking Tags بصورة صحيحة.",
        },
        {
          id: "tool-14",
          title: "Google PageSpeed Insights",
          year: 2013,
          url: "https://pagespeed.web.dev/",
          note: "تحليل سرعة الصفحات ومؤشرات Core Web Vitals، وعرض بيانات المستخدمين الفعلية عند توافرها بجانب نتائج الاختبارات المعملية وتوصيات التحسين.",
        },
        {
          id: "tool-15",
          title: "Google Search Console",
          year: 2015,
          url: "https://search.google.com/search-console/",
          note: "متابعة أداء الموقع في نتائج البحث، وحالة الفهرسة والزحف وتقارير الصفحات وSitemaps ومشكلات تجربة الصفحة وإشعارات Google.",
        },
        {
          id: "tool-16",
          title: "Google Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير ولوحات لمتابعة مؤشرات Technical SEO وربط بيانات Search Console وGA4 ومصادر أخرى.",
        },
        {
          id: "tool-17",
          title: "Google Lighthouse",
          year: 2016,
          url: "https://developer.chrome.com/docs/lighthouse/",
          note: "تدقيق الأداء وإمكانية الوصول وأفضل ممارسات المواقع وSEO، مع تقارير تساعد على تحديد المشكلات التقنية التي تحتاج إلى تحسين.",
        },
        {
          id: "tool-18",
          title: "Sitebulb",
          year: 2017,
          url: "https://sitebulb.com/",
          note: "تنفيذ Technical SEO Audits واكتشاف المشكلات التقنية وعرضها في تقارير مرئية تساعد على فهم بنية الموقع وتحديد الأولويات.",
        },
        {
          id: "tool-19",
          title: "Google Rich Results Test",
          year: 2017,
          url: "https://search.google.com/test/rich-results",
          note: "التحقق من البيانات المنظمة واكتشاف الأخطاء التي قد تؤثر على أهلية الصفحة لبعض أنواع النتائج المحسنة في Google.",
        },
        {
          id: "tool-20",
          title: "Google URL Inspection",
          year: 2018,
          url: "https://search.google.com/search-console/",
          note: "فحص عنوان URL داخل Search Console لمعرفة حالة الفهرسة وآخر عملية زحف ومعلومات النسخة التي تعرف عليها Google، وطلب إعادة الفهرسة عند الحاجة.",
        },
        {
          id: "tool-21",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل سلوك المستخدمين والزيارات العضوية والتحويلات، وربط الأداء التقني بتفاعل الزوار ونتائج الموقع.",
        },
        {
          id: "tool-22",
          title: "Google Search Status Dashboard",
          year: 2020,
          url: "https://status.search.google.com/",
          note: "متابعة حالة خدمات Google Search والتحديثات والأعطال المعلنة، للمساعدة في التمييز بين مشكلات الموقع والمشكلات العامة في خدمات البحث.",
        },
        {
          id: "tool-23",
          title: "Schema Markup Validator",
          year: 2021,
          url: "https://validator.schema.org/",
          note: "التحقق من صحة Schema Markup واكتشاف أخطاء البيانات المنظمة المدعومة من Schema.org. يختلف عن Rich Results Test الذي يركز على أهلية بعض النتائج المحسنة في Google.",
        },
        {
          id: "tool-24",
          title: "Robots.txt Tester",
          year: null,
          url: "https://technicalseo.com/tools/robots-txt/",
          note: "اختبار قواعد Robots.txt ومعرفة ما إذا كانت عناوين URL مسموحًا أو ممنوعًا زحفها وفق القواعد المكتوبة.",
        },
        {
          id: "tool-25",
          title: "Redirect Checker",
          year: null,
          url: "https://httpstatus.io/",
          note: "فحص أكواد HTTP وسلاسل التحويلات والوجهة النهائية، واكتشاف Redirect Chains وLoops ومشكلات الاستجابة.",
        },
        {
          id: "tool-26",
          title: "XML Sitemap Validator",
          year: null,
          url: "https://www.xml-sitemaps.com/validate-xml-sitemap.html",
          note: "فحص صحة ملفات XML Sitemap وبنيتها، واكتشاف مشكلات التنسيق والروابط التي قد تمنع قراءة الملف بصورة صحيحة.",
        },
        {
          id: "tool-27",
          title: "Mobile-Friendly Testing Alternatives",
          year: null,
          url: "https://search.google.com/test/mobile-friendly",
          note: "رابط أداة Mobile-Friendly Test القديمة التي أوقفتها Google. لمراجعة تجربة الموبايل حاليًا يمكن استخدام Lighthouse وChrome DevTools وفحص Responsive Design. لا تعتمد على الرابط القديم كأداة اختبار نشطة.",
        },
      ],

      ai: [],
    },
    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Complete Technical SEO Audit",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "تنفيذ تدقيق تقني شامل لموقع مصري يشمل الزحف والفهرسة والروابط والـ Metadata والـ Canonical والسرعة، وإعداد تقرير بالأولويات.",
      },

      {
        id: "practice-2",
        title: "Crawlability Audit",
        url: "https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers",
        note: "فحص إمكانية وصول Googlebot إلى الصفحات المهمة واكتشاف مشكلات Robots.txt والروابط الداخلية.",
      },

      {
        id: "practice-3",
        title: "Indexability Audit",
        url: "https://search.google.com/search-console/",
        note: "مراجعة الصفحات المؤهلة للفهرسة واكتشاف Noindex وCanonical ومشكلات الاستجابة.",
      },

      {
        id: "practice-4",
        title: "XML Sitemap Optimization",
        url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
        note: "إنشاء Sitemap للصفحات الأساسية فقط وتنظيمها حسب نوع المحتوى ومراجعة Lastmod.",
      },

      {
        id: "practice-5",
        title: "Robots.txt Configuration",
        url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
        note: "إنشاء ومراجعة قواعد Robots.txt والتأكد من عدم منع الموارد أو الصفحات المهمة عن طريق الخطأ.",
      },

      {
        id: "practice-6",
        title: "Canonicalization Project",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "معالجة النسخ المتعددة من الصفحات وتحديد Canonical URL المناسب.",
      },

      {
        id: "practice-7",
        title: "Redirect Mapping",
        url: "https://httpstatus.io/",
        note: "إعداد خريطة تحويلات 301 لصفحات موقع قبل تغيير بنية الروابط أو النطاق.",
      },

      {
        id: "practice-8",
        title: "404 & Broken Links Audit",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "اكتشاف الروابط المعطلة والصفحات غير الموجودة وتحديد الحل المناسب لكل حالة.",
      },

      {
        id: "practice-9",
        title: "Core Web Vitals Optimization",
        url: "https://pagespeed.web.dev/",
        note: "قياس LCP وINP وCLS وتحسين الصور والخطوط والموارد البرمجية.",
      },

      {
        id: "practice-10",
        title: "Mobile Technical SEO",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "فحص الموقع على شاشات الهواتف المختلفة ومقارنة المحتوى والروابط والبيانات المنظمة بين الموبايل والديسكتوب.",
      },

      {
        id: "practice-11",
        title: "JavaScript SEO Audit",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
        note: "فحص صفحات React وVue وAngular والتأكد من ظهور المحتوى والروابط لمحركات البحث.",
      },

      {
        id: "practice-12",
        title: "Website Rendering Test",
        url: "https://search.google.com/search-console/",
        note: "مقارنة HTML الأصلي والمحتوى المعروض بعد تنفيذ JavaScript واكتشاف عناصر لا تظهر لمحركات البحث.",
      },

      {
        id: "practice-13",
        title: "Structured Data Implementation",
        url: "https://validator.schema.org/",
        note: "تطبيق Schema مناسبة للصفحات مثل Organization وProduct وArticle وBreadcrumbList وفق طبيعة المحتوى.",
      },

      {
        id: "practice-14",
        title: "E-commerce Faceted Navigation",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites",
        note: "إدارة فلاتر المتاجر الإلكترونية المصرية لمنع تضخم الصفحات الناتجة عن خيارات اللون والسعر والمقاس والترتيب.",
      },

      {
        id: "practice-15",
        title: "Pagination Implementation",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading",
        note: "تنظيم صفحات التصنيفات والمنتجات المقسمة إلى صفحات مع روابط قابلة للاكتشاف.",
      },

      {
        id: "practice-16",
        title: "International SEO Implementation",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
        note: "تنفيذ Hreflang لموقع يستهدف مصر والسعودية والإمارات بالعربية والإنجليزية.",
      },

      {
        id: "practice-17",
        title: "Arabic URL Optimization",
        url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
        note: "مراجعة الروابط العربية والترميز والاتساق في بنية الروابط والتعامل مع الأحرف الخاصة.",
      },

      {
        id: "practice-18",
        title: "Website Migration",
        url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
        note: "تنفيذ خطة انتقال موقع إلى نطاق جديد أو منصة جديدة مع إعداد Redirect Mapping ومراقبة الفهرسة.",
      },

      {
        id: "practice-19",
        title: "Log File Analysis",
        url: "https://www.screamingfrog.co.uk/log-file-analyser/",
        note: "تحليل سجلات الخادم لمعرفة الصفحات التي يزحف إليها Googlebot وتحديد الصفحات التي تهدر موارد الزحف.",
      },

      {
        id: "practice-20",
        title: "Website Architecture Optimization",
        url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
        note: "إعادة تنظيم أقسام الموقع وتقليل عمق الصفحات وتحسين الروابط الداخلية.",
      },

      {
        id: "practice-21",
        title: "HTTPS Migration",
        url: "https://developers.google.com/search/docs/crawling-indexing/https",
        note: "تحويل الموقع من HTTP إلى HTTPS ومراجعة الروابط الداخلية والموارد والشهادات.",
      },

      {
        id: "practice-22",
        title: "International Domain Configuration",
        url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
        note: "مقارنة إعدادات ccTLD وSubdomain وSubdirectory لموقع يستهدف مصر ودول الخليج.",
      },

      {
        id: "practice-23",
        title: "Large Website Crawl Budget Audit",
        url: "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget",
        note: "تحليل الزحف لموقع كبير يحتوي على آلاف أو ملايين الصفحات.",
      },

      {
        id: "practice-24",
        title: "CDN & Caching Optimization",
        url: "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/",
        note: "تحسين توزيع الملفات وCaching وتقليل زمن الاستجابة للمستخدمين في مصر.",
      },

      {
        id: "practice-25",
        title: "Server Response Analysis",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
        note: "تحليل أكواد HTTP وزمن استجابة الخادم وأخطاء 5xx.",
      },

      {
        id: "practice-26",
        title: "SEO Monitoring Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحة تجمع بيانات الفهرسة والزحف وCore Web Vitals وأخطاء الموقع.",
      },

      {
        id: "practice-27",
        title: "Technical SEO Automation",
        url: "https://github.com/",
        note: "إنشاء Scripts باستخدام Python أو JavaScript لمراجعة الروابط والتحويلات والبيانات التقنية.",
      },

      {
        id: "practice-28",
        title: "Technical SEO for Real Estate",
        url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
        note: "تنظيم صفحات المشروعات والوحدات والمناطق في مواقع العقارات المصرية دون إنشاء صفحات مكررة.",
      },

      {
        id: "practice-29",
        title: "Technical SEO for Medical Websites",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة بنية المواقع الطبية والصفحات التعريفية ومؤلفي المحتوى والمعلومات المنظمة.",
      },

      {
        id: "practice-30",
        title: "Technical SEO Portfolio Project",
        url: "https://search.google.com/search-console/",
        note: "تنفيذ مشروع متكامل لموقع حقيقي بإذن مالكه أو موقع تجريبي وتوثيق المشكلات والأدلة والإصلاحات والنتائج.",
      },
    ],
    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Google Cannot Crawl Important Pages",
        url: "https://search.google.com/search-console/",
        note: "مراجعة Robots.txt والروابط الداخلية وأكواد HTTP ووجود الصفحات في Sitemap وإمكانية وصول Googlebot.",
      },

      {
        id: "troubleshooting-2",
        title: "Discovered - Currently Not Indexed",
        url: "https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers",
        note: "مراجعة جودة الصفحة وأهميتها والربط الداخلي وقدرة الخادم على الاستجابة. اكتشاف الصفحة لا يعني ضمان فهرستها.",
      },

      {
        id: "troubleshooting-3",
        title: "Crawled - Currently Not Indexed",
        url: "https://developers.google.com/search/docs/crawling-indexing/indexing-overview",
        note: "تحليل جودة المحتوى والصفحات المتشابهة وCanonical والقيمة الإضافية التي تقدمها الصفحة.",
      },

      {
        id: "troubleshooting-4",
        title: "Blocked by Robots.txt",
        url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
        note: "مراجعة قواعد الحظر والتأكد من عدم منع صفحات مهمة. إزالة الحظر عند وجود سبب مشروع لذلك.",
      },

      {
        id: "troubleshooting-5",
        title: "Duplicate without User-Selected Canonical",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "تحديد النسخة الأساسية وتوحيد الإشارات والروابط الداخلية وCanonical.",
      },

      {
        id: "troubleshooting-6",
        title: "Redirect Loop",
        url: "https://httpstatus.io/",
        note: "فحص سلسلة التحويلات وإزالة الحلقات وتحديد الوجهة النهائية الصحيحة.",
      },

      {
        id: "troubleshooting-7",
        title: "Redirect Chains",
        url: "https://httpstatus.io/",
        note: "اختصار سلاسل التحويلات وتوجيه الروابط القديمة مباشرة إلى الوجهة النهائية المناسبة.",
      },

      {
        id: "troubleshooting-8",
        title: "Soft 404 Errors",
        url: "https://developers.google.com/search/docs/crawling-indexing/http-network-errors",
        note: "مراجعة الصفحات التي تعرض محتوى غير موجود رغم إرجاع استجابة 200 وتحديد هل تحتاج إلى محتوى حقيقي أو 404 أو 410.",
      },

      {
        id: "troubleshooting-9",
        title: "Server Errors 5xx",
        url: "https://developers.google.com/search/docs/crawling-indexing/http-network-errors",
        note: "مراجعة سجلات الخادم وقواعد البيانات والموارد المتاحة وأخطاء الاستضافة.",
      },

      {
        id: "troubleshooting-10",
        title: "Slow LCP",
        url: "https://web.dev/articles/optimize-lcp",
        note: "تحسين تحميل العنصر الرئيسي والصور والخادم وموارد CSS والخطوط.",
      },

      {
        id: "troubleshooting-11",
        title: "High INP",
        url: "https://web.dev/articles/optimize-inp",
        note: "تحليل JavaScript والمهام الطويلة وأحداث التفاعل وتقليل الأعمال التي تعطل استجابة الصفحة.",
      },

      {
        id: "troubleshooting-12",
        title: "High CLS",
        url: "https://web.dev/articles/optimize-cls",
        note: "تحديد أبعاد الصور والإعلانات وحجز المساحات اللازمة للعناصر المتغيرة ومنع تحرك المحتوى.",
      },

      {
        id: "troubleshooting-13",
        title: "JavaScript Content Not Indexed",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
        note: "مراجعة Rendering ومحتوى HTML النهائي والروابط الناتجة عن JavaScript.",
      },

      {
        id: "troubleshooting-14",
        title: "Mobile and Desktop Content Mismatch",
        url: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing",
        note: "مراجعة المحتوى والروابط والبيانات المنظمة في نسخة الموبايل والتأكد من عدم فقد عناصر مهمة.",
      },

      {
        id: "troubleshooting-15",
        title: "Invalid XML Sitemap",
        url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
        note: "تصحيح XML وإزالة الروابط غير الصالحة وصفحات Noindex والروابط المعاد توجيهها.",
      },

      {
        id: "troubleshooting-16",
        title: "Incorrect Canonical Tags",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "مراجعة Canonical وتوحيدها مع Sitemap والروابط الداخلية وإشارات النسخ الأساسية.",
      },

      {
        id: "troubleshooting-17",
        title: "Hreflang Errors",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
        note: "تصحيح أكواد اللغة والدولة والروابط المتبادلة والروابط البديلة بين صفحات مصر والسعودية والإمارات.",
      },

      {
        id: "troubleshooting-18",
        title: "Faceted Navigation Crawl Issues",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites",
        note: "تقليل الصفحات غير الضرورية الناتجة عن الفلاتر والترتيب ومعالجة تضخم عناوين URL.",
      },

      {
        id: "troubleshooting-19",
        title: "Pagination Problems",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading",
        note: "ضمان وجود روابط قابلة للاكتشاف بين صفحات التقسيم وتجنب الاعتماد على تفاعلات لا يستطيع الزاحف اكتشافها.",
      },

      {
        id: "troubleshooting-20",
        title: "Broken Internal Links",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "تحديد الروابط المعطلة وتعديل وجهاتها وإصلاح بنية الربط الداخلي.",
      },

      {
        id: "troubleshooting-21",
        title: "Schema Validation Errors",
        url: "https://validator.schema.org/",
        note: "تصحيح صيغة JSON-LD والخصائص غير الصحيحة ومراجعة توافق البيانات مع المحتوى الظاهر.",
      },

      {
        id: "troubleshooting-22",
        title: "HTTP to HTTPS Migration Problems",
        url: "https://developers.google.com/search/docs/crawling-indexing/https",
        note: "مراجعة الشهادة والتحويلات والموارد المختلطة والروابط الداخلية والنسخ الأساسية.",
      },

      {
        id: "troubleshooting-23",
        title: "Website Migration Traffic Drop",
        url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
        note: "مراجعة Redirect Mapping وSitemap وCanonical وأخطاء الخادم ومراقبة إعادة اكتشاف وفهرسة الصفحات.",
      },

      {
        id: "troubleshooting-24",
        title: "Googlebot Crawl Spike",
        url: "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget",
        note: "تحليل سجلات الخادم وعناوين URL التي يتم الزحف إليها ومراجعة الفلاتر والروابط غير الضرورية.",
      },

      {
        id: "troubleshooting-25",
        title: "Incorrect Arabic URL Encoding",
        url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
        note: "مراجعة ترميز UTF-8 والتعامل مع الأحرف العربية والروابط المشفرة والاتساق بين الروابط.",
      },

      {
        id: "troubleshooting-26",
        title: "CDN and Cache Problems",
        url: "https://developers.cloudflare.com/cache/",
        note: "مراجعة Cache-Control وCDN وإصدارات الملفات والتأكد من عدم تقديم محتوى قديم أو استجابات غير صحيحة.",
      },

      {
        id: "troubleshooting-27",
        title: "Database Connection Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/503",
        note: "التنسيق مع فريق Backend لمراجعة اتصال قاعدة البيانات والموارد وأخطاء الخادم.",
      },

      {
        id: "troubleshooting-28",
        title: "Incorrect URL Parameters",
        url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
        note: "مراجعة معاملات الروابط الناتجة عن التتبع والفلاتر والبحث الداخلي ومنع إنشاء نسخ غير ضرورية.",
      },

      {
        id: "troubleshooting-29",
        title: "Orphan Pages",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "اكتشاف الصفحات التي لا تصل إليها روابط داخلية وإضافتها إلى الهيكل المناسب إذا كانت مهمة.",
      },

      {
        id: "troubleshooting-30",
        title: "Sudden Index Coverage Changes",
        url: "https://search.google.com/search-console/",
        note: "مقارنة تقارير الفهرسة حسب نوع المشكلة والتاريخ ومراجعة تغييرات الموقع والخادم وعمليات النشر.",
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
          title: "مراجعة Google Search Console",
          url: "https://search.google.com/search-console/",
          note: "مراجعة حالة الفهرسة والزحف وأخطاء الصفحات ومتابعة التغيرات في تقارير Indexing.",
        },

        {
          id: "junior-day-2",
          title: "تنفيذ Technical SEO Crawl",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "تشغيل Screaming Frog على الموقع واستخراج الصفحات والروابط المعطلة وأكواد الاستجابة والـ Canonical والـ Metadata.",
        },

        {
          id: "junior-day-3",
          title: "فحص XML Sitemap",
          url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
          note: "مراجعة ملفات Sitemap والتأكد من وجود الصفحات الأساسية فقط واستبعاد الروابط المعطلة وصفحات Noindex.",
        },

        {
          id: "junior-day-4",
          title: "مراجعة Robots.txt",
          url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
          note: "فحص قواعد السماح والمنع والتأكد من عدم حظر صفحات مهمة أو ملفات يحتاج إليها Googlebot.",
        },

        {
          id: "junior-day-5",
          title: "فحص Core Web Vitals",
          url: "https://pagespeed.web.dev/",
          note: "مراجعة LCP وINP وCLS للصفحات الرئيسية وصفحات المنتجات وتسجيل فرص تحسين الأداء.",
        },

        {
          id: "junior-day-6",
          title: "اكتشاف الصفحات المعطلة",
          url: "https://httpstatus.io/",
          note: "فحص أخطاء 404 و5xx والتحويلات وتحديد الروابط التي تحتاج إلى إصلاح.",
        },

        {
          id: "junior-day-7",
          title: "مراجعة Canonical Tags",
          url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
          note: "التأكد من أن الصفحات المهمة تشير إلى النسخة الأساسية الصحيحة وعدم وجود تعارض بين Canonical وSitemap.",
        },

        {
          id: "junior-day-8",
          title: "فحص البيانات المنظمة Schema",
          url: "https://validator.schema.org/",
          note: "اختبار البيانات المنظمة للمنتجات والمقالات والمؤسسة ومراجعة الأخطاء والتحذيرات.",
        },

        {
          id: "junior-day-9",
          title: "مراجعة الروابط الداخلية",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "اكتشاف الصفحات اليتيمة والروابط المعطلة والصفحات العميقة وتحسين الربط الداخلي.",
        },

        {
          id: "junior-day-10",
          title: "إعداد تقرير Technical SEO",
          url: "https://lookerstudio.google.com/",
          note: "تجميع المشكلات المكتشفة وتصنيفها حسب الأولوية والتأثير وتحديد حالة كل مشكلة.",
        },

        {
          id: "junior-day-11",
          title: "فحص نسخة الموبايل",
          url: "https://developer.chrome.com/docs/devtools/device-mode/",
          note: "مراجعة ظهور المحتوى والروابط والصور والعناصر الأساسية على أحجام الشاشات المختلفة.",
        },

        {
          id: "junior-day-12",
          title: "مراجعة الصفحات المفهرسة",
          url: "https://search.google.com/search-console/",
          note: "فحص عينات من الصفحات باستخدام URL Inspection ومقارنة حالة الفهرسة مع إعدادات الصفحة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إدارة Technical SEO Audit شامل",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "تقييم الحالة التقنية للموقع وتحديد المشكلات ذات التأثير الأعلى على الزحف والفهرسة والأداء، ووضع خطة إصلاح للفريق.",
        },

        {
          id: "senior-day-2",
          title: "تخطيط Website Architecture",
          url: "https://developers.google.com/search/docs/crawling-indexing/url-structure",
          note: "مراجعة الهيكل العام للموقع وتوزيع الأقسام والصفحات وتحسين عمق الوصول والربط الداخلي.",
        },

        {
          id: "senior-day-3",
          title: "تحليل Crawl Budget للمواقع الكبيرة",
          url: "https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget",
          note: "تحليل سجلات الزحف والصفحات غير المهمة والروابط الناتجة عن الفلاتر وتحسين كفاءة اكتشاف الصفحات.",
        },

        {
          id: "senior-day-4",
          title: "مراجعة JavaScript SEO",
          url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
          note: "مراجعة Rendering وHTML النهائي والروابط والمحتوى الناتج عن JavaScript بالتعاون مع فريق Frontend.",
        },

        {
          id: "senior-day-5",
          title: "اجتماع مع فريق التطوير",
          url: "https://github.com/",
          note: "مناقشة المشكلات التقنية وكتابة Technical SEO Requirements ومراجعة Tickets وتحديد معايير قبول الإصلاحات.",
        },

        {
          id: "senior-day-6",
          title: "إدارة Website Migration",
          url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
          note: "مراجعة خطة نقل الموقع والنطاق والروابط والتحويلات وSitemap وCanonical وخطة مراقبة ما بعد الإطلاق.",
        },

        {
          id: "senior-day-7",
          title: "تحليل Log Files",
          url: "https://www.screamingfrog.co.uk/log-file-analyser/",
          note: "تحليل سلوك Googlebot ومعدلات الزحف والاستجابات وأولويات الصفحات ومقارنة الزحف مع بنية الموقع.",
        },

        {
          id: "senior-day-8",
          title: "إدارة International SEO",
          url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
          note: "مراجعة إعدادات Hreflang والنسخ العربية والإنجليزية وصفحات مصر والسعودية والإمارات.",
        },

        {
          id: "senior-day-9",
          title: "تحسين Core Web Vitals",
          url: "https://web.dev/articles/vitals",
          note: "تحليل بيانات المستخدمين الفعلية وتحديد أسباب مشكلات LCP وINP وCLS والتنسيق مع فرق Backend وFrontend.",
        },

        {
          id: "senior-day-10",
          title: "إدارة Technical SEO للمتجر الإلكتروني",
          url: "https://developers.google.com/search/docs/specialty/ecommerce",
          note: "مراجعة صفحات المنتجات والتصنيفات والفلاتر والتقسيم وStructured Data وإدارة عناوين URL.",
        },

        {
          id: "senior-day-11",
          title: "مراجعة SEO Technical Deployment",
          url: "https://github.com/",
          note: "مراجعة التغييرات قبل وبعد النشر والتأكد من عدم وجود Noindex أو Redirect أو Canonical أو Robots.txt غير مقصود.",
        },

        {
          id: "senior-day-12",
          title: "بناء Technical SEO Monitoring Dashboard",
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير تجمع بيانات GSC وGA4 وCore Web Vitals ومؤشرات الأخطاء وحالة تنفيذ الإصلاحات.",
        },

        {
          id: "senior-day-13",
          title: "أتمتة عمليات Technical SEO",
          url: "https://github.com/",
          note: "تطوير Scripts باستخدام Python أو JavaScript لتقليل العمل اليدوي في فحص الروابط والتحويلات والبيانات المنظمة.",
        },

        {
          id: "senior-day-14",
          title: "إدارة Technical SEO Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "ترتيب المشكلات والمشروعات التقنية حسب الأولوية والتأثير والموارد المطلوبة ومتابعة التنفيذ مع الفرق المختلفة.",
        },

        {
          id: "senior-day-15",
          title: "تحليل انخفاض Organic Traffic",
          url: "https://search.google.com/search-console/",
          note: "تحليل التغيرات في الظهور والنقرات والصفحات المتأثرة ومراجعة التغييرات التقنية وتحديثات Google والطلب الموسمي.",
        },

        {
          id: "senior-day-16",
          title: "مراجعة Technical SEO لمواقع متعددة",
          url: "https://ahrefs.com/",
          note: "مقارنة الأداء التقني لمواقع أو نطاقات متعددة وتحديد المخاطر والفرص وأولويات العمل.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Technical SEO Research",
          description:
            "استخدام AI في البحث عن المشكلات التقنية وفهم توثيق محركات البحث وتحليل بنية المواقع واكتشاف فرص التحسين.",
          days: [
            {
              id: "tseo-ai-research-1",
              title: "Technical SEO Documentation Research",
              url: "https://developers.google.com/search/docs",
              note: "استخدام AI لفهم توثيق Google Search Central والبحث عن أفضل الممارسات المتعلقة بالزحف والفهرسة وRendering وStructured Data.",
            },
            {
              id: "tseo-ai-research-2",
              title: "Competitor Technical Benchmarking",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "مقارنة بنية المواقع المنافسة من حيث URL Structure وInternal Linking وMetadata وStatus Codes وSitemap لاكتشاف الفروق التقنية.",
            },
            {
              id: "tseo-ai-research-3",
              title: "Technical Issue Investigation",
              url: "https://chatgpt.com/",
              note: "تجهيز وصف المشكلة والأعراض والبيانات المتاحة، واستخدام AI لاقتراح الأسباب المحتملة وخطوات التحقق منها.",
            },
            {
              id: "tseo-ai-research-4",
              title: "JavaScript Rendering Research",
              url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
              note: "البحث عن مشكلات JavaScript SEO المتعلقة بالمحتوى الذي يظهر بعد Rendering والروابط التي لا يمكن اكتشافها والاختلاف بين HTML الأولي والنهائي.",
            },
            {
              id: "tseo-ai-research-5",
              title: "Structured Data Documentation Research",
              url: "https://schema.org/",
              note: "البحث عن أنواع Schema المناسبة لكل صفحة وفهم Properties المطلوبة والعلاقات بين الكيانات قبل تنفيذ Structured Data.",
            },
            {
              id: "tseo-ai-research-6",
              title: "Technical SEO Change & Update Research",
              url: "https://developers.google.com/search/updates",
              note: "متابعة تحديثات توثيق Google Search والتغييرات المؤثرة على الزحف والفهرسة والبيانات المنظمة وتجربة الصفحة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Technical SEO Analysis",
          description:
            "استخدام AI لتحليل نتائج Crawls وSearch Console وLogs وPerformance Data، واكتشاف الأنماط وتحديد أولويات الإصلاح.",
          days: [
            {
              id: "tseo-ai-analysis-1",
              title: "Crawl Data Analysis",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "تحليل ملفات Crawl Export لاكتشاف الصفحات ذات Status Codes غير الطبيعية ومشكلات Metadata والروابط الداخلية والصفحات القابلة للفهرسة.",
            },
            {
              id: "tseo-ai-analysis-2",
              title: "Indexing Coverage Analysis",
              url: "https://search.google.com/search-console/",
              note: "تحليل بيانات Indexing وتقارير URL Inspection لاكتشاف أنماط الصفحات غير المفهرسة وربطها بإعدادات الموقع.",
            },
            {
              id: "tseo-ai-analysis-3",
              title: "Log File Analysis",
              url: "https://www.screamingfrog.co.uk/log-file-analyser/",
              note: "تحليل سجلات وصول Bots وتصنيف Googlebot Requests حسب URL وResponse Code وتكرار الزحف، واكتشاف الصفحات التي تستحوذ على Crawl Activity دون قيمة واضحة.",
            },
            {
              id: "tseo-ai-analysis-4",
              title: "Core Web Vitals Diagnosis",
              url: "https://pagespeed.web.dev/",
              note: "تحليل تقارير LCP وINP وCLS وبيانات Lighthouse لتحديد العناصر المسببة للمشكلة واقتراح اتجاهات التحسين.",
            },
            {
              id: "tseo-ai-analysis-5",
              title: "JavaScript SEO Diagnostics",
              url: "https://developer.chrome.com/docs/devtools/",
              note: "مقارنة HTML الأولي مع DOM بعد Rendering وفحص Console Errors والطلبات الفاشلة والمحتوى الذي لا يظهر لمحركات البحث.",
            },
            {
              id: "tseo-ai-analysis-6",
              title: "Redirect & Canonical Conflict Analysis",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "تحليل سلاسل التحويلات والـ Redirect Loops وتعارضات Canonical ووجود روابط تشير إلى نسخ غير أساسية من الصفحات.",
            },
            {
              id: "tseo-ai-analysis-7",
              title: "Structured Data Validation Analysis",
              url: "https://search.google.com/test/rich-results",
              note: "تحليل أخطاء Structured Data والحقول الناقصة والاختلاف بين البيانات المنظمة والمحتوى الظاهر للمستخدم.",
            },
            {
              id: "tseo-ai-analysis-8",
              title: "Technical SEO Root Cause Analysis",
              url: "https://chatgpt.com/",
              note: "ربط نتائج Crawl وGSC وLogs وPerformance Metrics لتكوين فرضيات عن أسباب المشكلة، ثم تحديد الاختبارات اللازمة لإثبات السبب.",
            },
            {
              id: "tseo-ai-analysis-9",
              title: "Technical Issue Prioritization",
              url: "https://www.atlassian.com/agile/project-management",
              note: "تصنيف المشكلات حسب عدد الصفحات المتأثرة وتأثيرها المحتمل على الزحف والفهرسة وتجربة المستخدم وصعوبة الإصلاح.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Technical SEO Production",
          description:
            "استخدام AI في تجهيز مخرجات العمل التقني مثل Audit Reports وDeveloper Tickets وScripts وTest Cases ووثائق التنفيذ.",
          days: [
            {
              id: "tseo-ai-production-1",
              title: "Technical SEO Audit Report",
              url: "https://chatgpt.com/",
              note: "تحويل نتائج الفحص إلى تقرير منظم يحتوي على وصف المشكلة والأدلة والصفحات المتأثرة والأولوية والتوصية.",
            },
            {
              id: "tseo-ai-production-2",
              title: "Developer Ticket Writing",
              url: "https://www.atlassian.com/software/jira",
              note: "تحويل الملاحظات التقنية إلى Tickets واضحة تتضمن Problem Description وAffected URLs وExpected Behavior وAcceptance Criteria.",
            },
            {
              id: "tseo-ai-production-3",
              title: "Technical SEO Python Scripts",
              url: "https://docs.python.org/3/",
              note: "استخدام AI للمساعدة في كتابة Python Scripts لفحص Status Codes وRedirect Chains وCanonical URLs وXML Sitemaps.",
            },
            {
              id: "tseo-ai-production-4",
              title: "Technical SEO JavaScript Utilities",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
              note: "إنشاء Scripts مساعدة لمعالجة ملفات Crawl Exports واستخراج البيانات ومقارنة نتائج الفحص.",
            },
            {
              id: "tseo-ai-production-5",
              title: "Structured Data Generation",
              url: "https://schema.org/",
              note: "تجهيز مسودات JSON-LD بناءً على بيانات حقيقية من الصفحة، ثم التحقق من صحة Schema وعدم إضافة معلومات غير موجودة.",
            },
            {
              id: "tseo-ai-production-6",
              title: "XML Sitemap Quality Checks",
              url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
              note: "إنشاء قواعد فحص تساعد على اكتشاف الروابط غير الصحيحة والصفحات غير القابلة للفهرسة والتكرارات داخل Sitemap.",
            },
            {
              id: "tseo-ai-production-7",
              title: "Technical SEO Testing Checklist",
              url: "https://developer.chrome.com/docs/devtools/",
              note: "إعداد Checklists لاختبار الإصلاحات قبل وبعد Deployment، تشمل Indexability وCanonical وRedirects وRendering وMobile Experience.",
            },
            {
              id: "tseo-ai-production-8",
              title: "Technical SEO Documentation",
              url: "https://www.notion.so/",
              note: "توثيق المشكلات والحلول والإعدادات التقنية ومتطلبات المطورين ونتائج الاختبارات لضمان سهولة المتابعة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Technical SEO Automation",
          description:
            "إنشاء Workflows وScripts لمراقبة الحالة التقنية للموقع واكتشاف المشكلات وإرسال التنبيهات وتجهيز تقارير دورية.",
          days: [
            {
              id: "tseo-ai-automation-1",
              title: "Automated Website Crawl Monitoring",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "جدولة عمليات Crawl دورية ومقارنة النتائج لاكتشاف ظهور أخطاء جديدة أو زيادة عدد الصفحات المتأثرة.",
            },
            {
              id: "tseo-ai-automation-2",
              title: "Broken Links Monitoring",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يفحص الروابط بصورة دورية ويجمع الروابط المعطلة ويحدد الصفحات التي تحتوي عليها ويرسل تقريرًا للفريق.",
            },
            {
              id: "tseo-ai-automation-3",
              title: "Sitemap Validation Workflow",
              url: "https://www.make.com/",
              note: "فحص XML Sitemap دوريًا لاكتشاف الروابط غير المتاحة والتكرارات والصفحات التي لا ينبغي إدراجها.",
            },
            {
              id: "tseo-ai-automation-4",
              title: "Indexing Anomaly Alerts",
              url: "https://developers.google.com/webmaster-tools",
              note: "استخدام بيانات Search Console المتاحة لاكتشاف التغيرات غير المعتادة في مؤشرات الفهرسة والنقرات وإرسال تنبيه للفريق.",
            },
            {
              id: "tseo-ai-automation-5",
              title: "Core Web Vitals Monitoring",
              url: "https://pagespeed.web.dev/",
              note: "تنظيم متابعة بيانات الأداء للصفحات المهمة وتسجيل التغيرات التي تستدعي التحقيق، مع التمييز بين بيانات المستخدمين الفعلية ونتائج الاختبارات المعملية.",
            },
            {
              id: "tseo-ai-automation-6",
              title: "Technical SEO Deployment Monitoring",
              url: "https://github.com/",
              note: "ربط عمليات Deployment بفحوصات آلية للتأكد من عدم حدوث تغييرات غير مقصودة في Robots وCanonical وStatus Codes وSitemap.",
            },
            {
              id: "tseo-ai-automation-7",
              title: "Automated Technical SEO Reporting",
              url: "https://lookerstudio.google.com/",
              note: "تجميع المؤشرات والنتائج من مصادر البيانات المتاحة وعرضها في Dashboard لمتابعة المشكلات وحالة الإصلاح.",
            },
            {
              id: "tseo-ai-automation-8",
              title: "Developer Issue Workflow",
              url: "https://www.atlassian.com/software/jira",
              note: "إنشاء Tickets تلقائيًا من نتائج الفحص وفق قواعد محددة، وإرفاق الأدلة والروابط ومتابعة حالة التنفيذ.",
            },
          ],
        },

        appBuilder: {
          title: "AI Technical SEO App Building",
          description:
            "استخدام AI App Builders لإنشاء أدوات داخلية تساعد Technical SEO Specialist في الفحص والتحليل وإدارة المشكلات.",
          days: [
            {
              id: "tseo-ai-app-1",
              title: "Technical SEO Audit Dashboard",
              url: "https://lovable.dev/",
              note: "بناء Dashboard يستقبل Crawl Exports ويعرض المشكلات حسب النوع والأولوية وعدد الصفحات المتأثرة.",
            },
            {
              id: "tseo-ai-app-2",
              title: "URL Inspection Analyzer",
              url: "https://bolt.new/",
              note: "إنشاء أداة لتنظيم بيانات URLs ومقارنة حالة الفهرسة وCanonical وHTTP Status والصفحات التي تحتاج إلى مراجعة.",
            },
            {
              id: "tseo-ai-app-3",
              title: "Redirect Chain Checker",
              url: "https://replit.com/",
              note: "بناء أداة تفحص قائمة URLs وتعرض مسار التحويلات والـ Redirect Loops والوجهة النهائية.",
            },
            {
              id: "tseo-ai-app-4",
              title: "XML Sitemap Validator",
              url: "https://lovable.dev/",
              note: "إنشاء أداة تستقبل Sitemap وتفحص الروابط وحالة الاستجابة والتكرارات ومشكلات الإدراج.",
            },
            {
              id: "tseo-ai-app-5",
              title: "Technical SEO Ticket Generator",
              url: "https://bolt.new/",
              note: "تطوير أداة تحول نتائج Audit إلى Developer Tickets تشمل وصف المشكلة والأدلة والأولوية ومعايير قبول الإصلاح.",
            },
            {
              id: "tseo-ai-app-6",
              title: "Technical SEO Monitoring Center",
              url: "https://replit.com/",
              note: "إنشاء واجهة تجمع نتائج الفحوصات الدورية والتنبيهات وسجل التغييرات وحالة المشكلات التقنية.",
            },
            {
              id: "tseo-ai-app-7",
              title: "Core Web Vitals Issue Tracker",
              url: "https://lovable.dev/",
              note: "بناء أداة لمتابعة الصفحات المتأثرة ومؤشرات LCP وINP وCLS وتسجيل الإصلاحات ونتائج إعادة الاختبار.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Technical SEO Specialist Agent",
          description:
            "وكيل متخصص ينفذ مهام الفحص والتحليل والتوثيق التقني، ويستطيع اقتراح الإصلاحات وتجهيز تقارير المطورين بناءً على البيانات والصلاحيات المتاحة.",
          days: [
            {
              id: "tseo-agent-single-1",
              title: "Technical SEO Audit Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل نتائج Crawl Export ويكتشف المشكلات التقنية ويصنفها حسب النوع والأولوية والصفحات المتأثرة.",
            },
            {
              id: "tseo-agent-single-2",
              title: "Indexing Investigation Agent",
              url: "https://search.google.com/search-console/",
              note: "يحلل بيانات Search Console وURL Inspection المتاحة ويبحث عن الأنماط المرتبطة بمشكلات الفهرسة.",
            },
            {
              id: "tseo-agent-single-3",
              title: "Crawl & Log Analysis Agent",
              url: "https://www.screamingfrog.co.uk/log-file-analyser/",
              note: "يفحص Crawl Data وLog Files ويحدد سلوك Bots والصفحات التي تتلقى طلبات زحف غير ضرورية.",
            },
            {
              id: "tseo-agent-single-4",
              title: "Core Web Vitals Diagnosis Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل تقارير الأداء ويشرح المشكلات المحتملة وراء LCP وINP وCLS ويجهز توصيات قابلة للتحقق.",
            },
            {
              id: "tseo-agent-single-5",
              title: "JavaScript SEO Investigation Agent",
              url: "https://developer.chrome.com/docs/devtools/",
              note: "يساعد في مقارنة HTML وRendered DOM وتحليل Console Errors ومشكلات Rendering والروابط والمحتوى.",
            },
            {
              id: "tseo-agent-single-6",
              title: "Schema Validation Agent",
              url: "https://validator.schema.org/",
              note: "يراجع Structured Data ويصنف الأخطاء والحقول الناقصة ويقارن البيانات المنظمة بالمعلومات الظاهرة على الصفحة.",
            },
            {
              id: "tseo-agent-single-7",
              title: "Technical SEO Developer Assistant",
              url: "https://github.com/",
              note: "يحول المشكلات إلى Developer Tickets ويقترح Test Cases وAcceptance Criteria تساعد فريق التطوير على تنفيذ الإصلاح.",
            },
            {
              id: "tseo-agent-single-8",
              title: "Technical SEO Monitoring Agent",
              url: "https://n8n.io/",
              note: "يتابع نتائج الفحوصات الدورية ويرصد التغيرات غير الطبيعية ويرسل تنبيهات عند اكتشاف مشكلات جديدة.",
            },
            {
              id: "tseo-agent-single-9",
              title: "Technical SEO Reporting Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع نتائج الفحص والتحليل والإصلاحات في تقرير يوضح المشكلات المفتوحة والمغلقة والمخاطر والتوصيات.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Technical SEO Engineering Team",
          description:
            "مجموعة وكلاء متخصصين يتعاونون لتنفيذ دورة Technical SEO من الفحص والتشخيص إلى تجهيز الإصلاحات واختبارها ومراقبتها. يحتاج كل وكيل إلى مصادر بيانات وتكاملات وصلاحيات محددة.",
          agents: {
            crawlAudit: {
              title: "Technical Crawl Audit Agent",
              description:
                "مسؤول عن تحليل نتائج الزحف واكتشاف مشكلات بنية الموقع والروابط.",
              days: [
                {
                  id: "tseo-agent-multi-crawl-1",
                  title: "Website Crawl Analysis",
                  url: "https://www.screamingfrog.co.uk/seo-spider/",
                  note: "تحليل نتائج Crawl واستخراج Status Codes وMetadata وCanonical وInternal Links والصفحات غير القابلة للفهرسة.",
                },
                {
                  id: "tseo-agent-multi-crawl-2",
                  title: "Technical Issue Classification",
                  url: "https://platform.openai.com/docs/",
                  note: "تصنيف المشكلات حسب النوع والتكرار والصفحات المتأثرة وتأثيرها المحتمل على أداء البحث.",
                },
              ],
            },

            indexing: {
              title: "Indexing & Crawlability Agent",
              description:
                "مسؤول عن فحص قابلية الزحف والفهرسة وتحليل بيانات Google Search Console.",
              days: [
                {
                  id: "tseo-agent-multi-indexing-1",
                  title: "Indexing Status Investigation",
                  url: "https://search.google.com/search-console/",
                  note: "تحليل حالات الفهرسة وبيانات URL Inspection واكتشاف الأنماط التي تحتاج إلى مراجعة.",
                },
                {
                  id: "tseo-agent-multi-indexing-2",
                  title: "Robots & Sitemap Validation",
                  url: "https://developers.google.com/search/docs/crawling-indexing",
                  note: "فحص Robots.txt وXML Sitemap ومقارنة قواعد الزحف مع الصفحات التي ينبغي أن تكون متاحة لمحركات البحث.",
                },
              ],
            },

            performance: {
              title: "Core Web Vitals Agent",
              description:
                "مسؤول عن تحليل أداء الصفحات وتجربة المستخدم ومؤشرات Core Web Vitals.",
              days: [
                {
                  id: "tseo-agent-multi-performance-1",
                  title: "Performance Data Analysis",
                  url: "https://pagespeed.web.dev/",
                  note: "تحليل نتائج PageSpeed Insights وتقارير Lighthouse وتحديد العناصر التي تؤثر على الأداء.",
                },
                {
                  id: "tseo-agent-multi-performance-2",
                  title: "Performance Optimization Recommendations",
                  url: "https://web.dev/articles/vitals",
                  note: "تجهيز توصيات تحسين LCP وINP وCLS وتحديد الاختبارات المطلوبة للتحقق من نتائج الإصلاح.",
                },
              ],
            },

            javascript: {
              title: "JavaScript SEO Agent",
              description:
                "مسؤول عن فحص Rendering ومشكلات JavaScript التي قد تؤثر على اكتشاف المحتوى والروابط.",
              days: [
                {
                  id: "tseo-agent-multi-js-1",
                  title: "Rendered HTML Inspection",
                  url: "https://developer.chrome.com/docs/devtools/",
                  note: "مقارنة HTML الأولي مع DOM بعد Rendering واكتشاف المحتوى والروابط التي لا تظهر بالشكل المتوقع.",
                },
                {
                  id: "tseo-agent-multi-js-2",
                  title: "JavaScript SEO Issue Reporting",
                  url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
                  note: "تجهيز تقرير بالمشكلات المتعلقة بالRendering والروابط والبيانات المطلوبة من فريق Frontend.",
                },
              ],
            },

            structuredData: {
              title: "Structured Data Agent",
              description:
                "مسؤول عن مراجعة Schema وJSON-LD والتحقق من توافق البيانات المنظمة مع محتوى الصفحات.",
              days: [
                {
                  id: "tseo-agent-multi-schema-1",
                  title: "Schema Markup Inspection",
                  url: "https://validator.schema.org/",
                  note: "فحص أنواع Schema والخصائص والعلاقات واكتشاف الأخطاء والحقول الناقصة.",
                },
                {
                  id: "tseo-agent-multi-schema-2",
                  title: "Structured Data Quality Review",
                  url: "https://search.google.com/test/rich-results",
                  note: "مراجعة أهلية البيانات المنظمة لنتائج البحث المدعومة ومطابقة المعلومات مع محتوى الصفحة.",
                },
              ],
            },

            logAnalysis: {
              title: "Log File Analysis Agent",
              description:
                "مسؤول عن تحليل سجلات الخادم وفهم سلوك محركات البحث أثناء الزحف.",
              days: [
                {
                  id: "tseo-agent-multi-logs-1",
                  title: "Googlebot Log Analysis",
                  url: "https://www.screamingfrog.co.uk/log-file-analyser/",
                  note: "تحليل طلبات Googlebot والصفحات التي يزحف إليها وأكواد الاستجابة وتكرار الطلبات.",
                },
                {
                  id: "tseo-agent-multi-logs-2",
                  title: "Crawl Behavior Insights",
                  url: "https://platform.openai.com/docs/",
                  note: "استخراج الأنماط من Log Data وتحديد الصفحات التي تستحق المراجعة ومواطن الهدر المحتملة في الزحف.",
                },
              ],
            },

            migration: {
              title: "Website Migration Agent",
              description:
                "مسؤول عن تجهيز ومراجعة بيانات وخطط Website Migration قبل وبعد النقل.",
              days: [
                {
                  id: "tseo-agent-multi-migration-1",
                  title: "URL Mapping Preparation",
                  url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
                  note: "مقارنة الروابط القديمة والجديدة وتجهيز URL Mapping واقتراح وجهات التحويل المناسبة.",
                },
                {
                  id: "tseo-agent-multi-migration-2",
                  title: "Migration Validation",
                  url: "https://www.screamingfrog.co.uk/seo-spider/",
                  note: "فحص Redirects وCanonical وSitemap وStatus Codes بعد النقل ومقارنة النتائج بخطة Migration.",
                },
              ],
            },

            developerSupport: {
              title: "Technical SEO Developer Support Agent",
              description:
                "مسؤول عن تحويل نتائج الفحص إلى متطلبات واضحة واختبارات لفريق التطوير.",
              days: [
                {
                  id: "tseo-agent-multi-dev-1",
                  title: "Developer Requirements Generation",
                  url: "https://www.atlassian.com/software/jira",
                  note: "إنشاء Technical Tickets تتضمن المشكلة والأدلة والصفحات المتأثرة والسلوك المتوقع.",
                },
                {
                  id: "tseo-agent-multi-dev-2",
                  title: "Technical SEO Test Case Preparation",
                  url: "https://github.com/",
                  note: "إعداد Test Cases للتحقق من الإصلاحات قبل وبعد Deployment، مع تحديد النتائج المتوقعة.",
                },
              ],
            },

            monitoring: {
              title: "Technical SEO Monitoring Agent",
              description:
                "مسؤول عن متابعة الحالة التقنية واكتشاف التغيرات والمشكلات الجديدة.",
              days: [
                {
                  id: "tseo-agent-multi-monitoring-1",
                  title: "Technical Health Monitoring",
                  url: "https://n8n.io/",
                  note: "متابعة نتائج الفحوصات المجدولة واكتشاف التغيرات في الأخطاء والروابط وحالة الصفحات.",
                },
                {
                  id: "tseo-agent-multi-monitoring-2",
                  title: "Deployment Change Detection",
                  url: "https://github.com/",
                  note: "مقارنة نتائج الفحص قبل وبعد Deployment والتنبيه عند ظهور تغييرات تقنية غير متوقعة.",
                },
              ],
            },

            supervisor: {
              title: "Technical SEO Supervisor Agent",
              description:
                "الوكيل المنسق الذي يجمع مخرجات الوكلاء ويجهز صورة موحدة عن الحالة التقنية للموقع.",
              days: [
                {
                  id: "tseo-agent-multi-supervisor-1",
                  title: "Technical Agent Coordination",
                  url: "https://n8n.io/",
                  note: "توزيع مهام الفحص والتحليل على الوكلاء المتخصصين ومتابعة اكتمال التقارير والأدلة.",
                },
                {
                  id: "tseo-agent-multi-supervisor-2",
                  title: "Technical Findings Consolidation",
                  url: "https://platform.openai.com/docs/",
                  note: "دمج نتائج الزحف والفهرسة والأداء والـ Logs في تقرير موحد وإزالة التكرار بين المشكلات.",
                },
                {
                  id: "tseo-agent-multi-supervisor-3",
                  title: "Technical SEO Priority & Roadmap",
                  url: "https://www.atlassian.com/agile/project-management",
                  note: "ترتيب المشكلات حسب التأثير والمخاطر والجهد المطلوب وتجهيز Roadmap بالتنسيق مع فريق التطوير.",
                },
                {
                  id: "tseo-agent-multi-supervisor-4",
                  title: "Technical SEO Final Review",
                  url: "https://chatgpt.com/",
                  note: "مراجعة الأدلة والتوصيات والتأكد من عدم تحويل فرضية غير مثبتة إلى مشكلة مؤكدة قبل عرض التقرير على المسؤول.",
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
      "Technical SEO Auditing",

      "Crawling & Indexing",

      "Google Search Console",

      "Screaming Frog",

      "Robots.txt & XML Sitemap",

      "Canonicalization",

      "HTTP Status Codes",

      "Redirect Management",

      "Core Web Vitals",

      "Page Speed Optimization",

      "JavaScript SEO",

      "Website Rendering",

      "Schema Markup",

      "Structured Data",

      "International SEO",

      "Hreflang",

      "Website Architecture",

      "Internal Linking",

      "Crawl Budget Optimization",

      "Log File Analysis",

      "E-commerce Technical SEO",

      "Website Migration",

      "Mobile SEO",

      "HTML & CSS Fundamentals",

      "JavaScript Fundamentals",

      "Python Automation",

      "Regex",

      "API Integration",

      "Technical Documentation",

      "Developer Collaboration",

      "SEO Monitoring & Reporting",

      "Problem Solving",

      "Technical SEO Strategy",
    ],
  };
  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Technical SEO Specialist
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / تحسين محركات البحث التقني",

      level: "الدور الوظيفي",

      title: "Technical SEO Specialist",

      arabicTitle: "أخصائي تحسين محركات البحث التقني",

      intro:
        "ملف متخصص يجمع مصادر التعلم والأدوات والمشاريع العملية والمشكلات التقنية ومؤشرات الأداء لفهم الجوانب التقنية لتحسين ظهور المواقع في محركات البحث.",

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
        "يتولى تحسين البنية التقنية للمواقع لضمان قدرة محركات البحث على اكتشاف الصفحات المهمة والزحف إليها وفهمها وفهرستها، ويعمل على معالجة المشكلات المتعلقة بالأداء والسرعة والروابط والتحويلات والبيانات المنظمة، بالتعاون مع فرق التطوير والمحتوى.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تحليل الزحف والفهرسة وتحسينهما",

        "إدارة Robots.txt وXML Sitemap وCanonical",

        "تحسين سرعة الموقع وCore Web Vitals",

        "معالجة أخطاء HTTP والروابط والتحويلات",

        "تحسين بنية الموقع والربط الداخلي",

        "تحليل JavaScript SEO وRendering",

        "تنفيذ Schema Markup والبيانات المنظمة",

        "إدارة International SEO وHreflang",

        "تحليل Log Files وCrawl Budget",

        "إدارة عمليات نقل المواقع والمشروعات التقنية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Technical SEO وGoogle Search وتقنيات تطوير المواقع.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Technical SEO Specialist",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لأخصائي Technical SEO حسب مستوى الخبرة، من تنفيذ عمليات الفحص إلى قيادة الاستراتيجية التقنية.",

      junior: "Junior Technical SEO Specialist",

      senior: "Senior Technical SEO Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية والأدوات والتطبيقات والمشكلات ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Marketing & Growth / Technical SEO",

      level: "ROLE PROFILE",

      title: "Technical SEO Specialist",

      arabicTitle: "Technical Search Engine Optimization Specialist",

      intro:
        "A professional resource library covering learning materials, technical tools, practical projects, troubleshooting, and performance metrics for improving website search accessibility and technical health.",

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
        "Improves website technical infrastructure to help search engines discover, crawl, understand, and index important pages. Identifies and resolves technical issues involving website performance, speed, URLs, redirects, structured data, and site architecture while collaborating with development and content teams.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Crawling and indexation optimization",

        "Robots.txt, XML Sitemap, and Canonical management",

        "Website speed and Core Web Vitals optimization",

        "HTTP errors, broken links, and redirect management",

        "Website architecture and internal linking",

        "JavaScript SEO and rendering analysis",

        "Schema Markup and structured data implementation",

        "International SEO and Hreflang",

        "Log file analysis and crawl budget management",

        "Website migrations and technical SEO projects",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering Technical SEO, Google Search, and website development technologies.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Technical SEO Specialist",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from technical audits to strategic technical SEO leadership.",

      junior: "Junior Technical SEO Specialist",

      senior: "Senior Technical SEO Specialist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines technical knowledge, professional tools, practical projects, troubleshooting, performance metrics, and daily work examples in one place.",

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
      "[Technical SEO Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-technical-seo-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Technical SEO Specialist] Failed to register profile.");

    return;
  }

  console.info("[Technical SEO Specialist] Profile registered successfully.");
})();
