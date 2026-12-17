(() => {
  "use strict";

  /* =========================================================
   * 1. SEO Content Writer DATA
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
          note: "المصدر الرسمي لفهم SEO وإرشادات Google لإنشاء محتوى متوافق مع محركات البحث.",
        },
        {
          id: "source-yt-2",
          title: "Ahrefs",
          url: "https://www.youtube.com/@AhrefsCom",
          note: "شروحات عملية عن Keyword Research وContent Optimization وتحليل المنافسين.",
        },
        {
          id: "source-yt-3",
          title: "Semrush",
          url: "https://www.youtube.com/@semrush",
          note: "تعلم SEO Content Strategy والبحث عن الكلمات المفتاحية وتحسين المحتوى.",
        },
        {
          id: "source-yt-4",
          title: "HubSpot Marketing",
          url: "https://www.youtube.com/@HubSpot",
          note: "تعلم Content Marketing وكتابة المحتوى التسويقي واستراتيجيات جذب العملاء.",
        },
        {
          id: "source-yt-5",
          title: "Surfer",
          url: "https://www.youtube.com/@SurferSEO",
          note: "شروحات تحسين المحتوى باستخدام تحليل نتائج البحث والمحتوى المنافس.",
        },
        {
          id: "source-yt-6",
          title: "Neil Patel",
          url: "https://www.youtube.com/@NeilPatel",
          note: "استراتيجيات SEO والتسويق بالمحتوى وتحليل الكلمات المفتاحية.",
        },
        {
          id: "source-yt-7",
          title: "Brian Dean",
          url: "https://www.youtube.com/@BrianDean",
          note: "تعلم استراتيجيات SEO وإنشاء محتوى يساعد على تحسين الظهور العضوي.",
        },
        {
          id: "source-yt-8",
          title: "Content Marketing Institute",
          url: "https://www.youtube.com/@CMIContent",
          note: "مصدر متخصص في Content Strategy وContent Marketing وتطوير خطط المحتوى.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Google Search Central",
          url: "https://www.facebook.com/googlesearchcentral/",
          note: "متابعة تحديثات Google Search وإرشادات المحتوى ومحركات البحث.",
        },
        {
          id: "source-fb-2",
          title: "Ahrefs",
          url: "https://www.facebook.com/Ahrefs/",
          note: "محتوى تعليمي عن SEO والبحث عن الكلمات وتحسين المقالات.",
        },
        {
          id: "source-fb-3",
          title: "Semrush",
          url: "https://www.facebook.com/SEMrush/",
          note: "متابعة اتجاهات SEO والتسويق بالمحتوى وأدوات التحليل.",
        },
        {
          id: "source-fb-4",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot/",
          note: "مصادر وأفكار في التسويق بالمحتوى واستراتيجيات جذب الجمهور.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Ahrefs",
          url: "https://www.instagram.com/ahrefs/",
          note: "نصائح SEO والبحث عن الكلمات المفتاحية وتحسين المحتوى.",
        },
        {
          id: "source-ig-2",
          title: "Semrush",
          url: "https://www.instagram.com/semrush/",
          note: "محتوى تعليمي عن SEO وContent Marketing.",
        },
        {
          id: "source-ig-3",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "أفكار واستراتيجيات التسويق وإنشاء المحتوى.",
        },
        {
          id: "source-ig-4",
          title: "Content Marketing Institute",
          url: "https://www.instagram.com/contentmarketing/",
          note: "محتوى متخصص في تخطيط المحتوى واستراتيجيات النشر.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Reddit SEO",
          url: "https://www.reddit.com/r/SEO/",
          note: "مناقشات وتجارب عملية حول SEO وتحسين المحتوى.",
        },
        {
          id: "source-community-2",
          title: "Reddit Content Marketing",
          url: "https://www.reddit.com/r/content_marketing/",
          note: "مجتمع لمناقشة استراتيجيات المحتوى والتخطيط والتحسين.",
        },
        {
          id: "source-community-3",
          title: "Google Search Central Help Community",
          url: "https://support.google.com/webmasters/community",
          note: "مناقشة مشكلات ظهور المحتوى والفهرسة وأداء المواقع في Google.",
        },
        {
          id: "source-community-4",
          title: "Women in Tech SEO",
          url: "https://www.womenintechseo.com/",
          note: "مجتمع متخصص يضم خبراء في SEO ومشاركة المعرفة والخبرات.",
        },
        {
          id: "source-community-5",
          title: "Content Marketing Institute Community",
          url: "https://contentmarketinginstitute.com/",
          note: "مصادر ومناقشات متخصصة في Content Marketing وتطوير المحتوى.",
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
        title: "SEO Fundamentals",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "فهم أساسيات تحسين محركات البحث وكيفية إنشاء محتوى يسهل على Google اكتشافه وفهمه.",
      },
      {
        id: "knowledge-2",
        title: "Search Intent",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "فهم الهدف الحقيقي وراء بحث المستخدم وتصنيف نية البحث إلى Informational وNavigational وCommercial وTransactional.",
      },
      {
        id: "knowledge-3",
        title: "Keyword Research",
        url: "https://ahrefs.com/keyword-research",
        note: "البحث عن الكلمات المفتاحية وتحليل حجم البحث والمنافسة ومدى ارتباط الكلمات بالجمهور المستهدف.",
      },
      {
        id: "knowledge-4",
        title: "Keyword Mapping",
        url: "https://ahrefs.com/blog/keyword-mapping/",
        note: "توزيع الكلمات المفتاحية على صفحات الموقع لتحديد الكلمة الأساسية والكلمات الداعمة لكل صفحة.",
      },
      {
        id: "knowledge-5",
        title: "Long-tail Keywords",
        url: "https://ahrefs.com/blog/long-tail-keywords/",
        note: "استهداف الكلمات المفتاحية الطويلة التي تعبر عن احتياجات بحث محددة.",
      },
      {
        id: "knowledge-6",
        title: "Topical Authority",
        url: "https://ahrefs.com/blog/topical-authority/",
        note: "بناء تغطية معرفية متكاملة حول موضوع معين من خلال محتوى مترابط وشامل.",
      },
      {
        id: "knowledge-7",
        title: "Topic Clusters",
        url: "https://blog.hubspot.com/marketing/topic-clusters-seo",
        note: "تنظيم المحتوى في مجموعات موضوعية تربط المقالات الفرعية بصفحة رئيسية Pillar Page.",
      },
      {
        id: "knowledge-8",
        title: "Content Strategy",
        url: "https://contentmarketinginstitute.com/",
        note: "تطوير استراتيجية محتوى تعتمد على أهداف النشاط التجاري والجمهور المستهدف ومراحل رحلة العميل.",
      },
      {
        id: "knowledge-9",
        title: "Content Brief",
        url: "https://surferseo.com/blog/content-brief/",
        note: "إعداد مستند يحدد موضوع المقال والكلمة المفتاحية والهدف والجمهور والعناوين والنقاط الأساسية.",
      },
      {
        id: "knowledge-10",
        title: "On-Page SEO",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "تحسين عناصر الصفحة مثل العنوان والوصف والعناوين الفرعية والروابط والصور والمحتوى.",
      },
      {
        id: "knowledge-11",
        title: "SEO Title Tags",
        url: "https://developers.google.com/search/docs/appearance/title-link",
        note: "كتابة عناوين صفحات واضحة ودقيقة تعكس محتوى الصفحة وتساعد المستخدم على فهم موضوعها.",
      },
      {
        id: "knowledge-12",
        title: "Meta Descriptions",
        url: "https://developers.google.com/search/docs/appearance/snippet",
        note: "كتابة أوصاف مختصرة وجذابة تلخص محتوى الصفحة، مع العلم أن Google قد ينشئ Snippet مختلفًا.",
      },
      {
        id: "knowledge-13",
        title: "Content Structure & Heading Hierarchy",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "تنظيم المقال باستخدام H1 وH2 وH3 لتسهيل القراءة وفهم العلاقات بين أجزاء المحتوى.",
      },
      {
        id: "knowledge-14",
        title: "Internal Linking",
        url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
        note: "ربط المقالات والصفحات ذات الصلة باستخدام روابط داخلية واضحة وAnchor Text وصفي.",
      },
      {
        id: "knowledge-15",
        title: "External Linking",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "استخدام المصادر الخارجية الموثوقة لدعم المعلومات وتوفير مراجع إضافية للقارئ.",
      },
      {
        id: "knowledge-16",
        title: "E-E-A-T",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "فهم الخبرة والتجربة والمصداقية والثقة كإطار لتقييم جودة المحتوى، وليس كعامل ترتيب مستقل مباشر.",
      },
      {
        id: "knowledge-17",
        title: "Helpful Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إنشاء محتوى أصلي ومفيد يقدم قيمة حقيقية ويجيب عن احتياجات المستخدم بدلًا من الكتابة لمحركات البحث فقط.",
      },
      {
        id: "knowledge-18",
        title: "Content Freshness & Updates",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة المقالات القديمة وتحديث المعلومات والأرقام والروابط عندما يكون التحديث مفيدًا للقارئ.",
      },
      {
        id: "knowledge-19",
        title: "Content Gap Analysis",
        url: "https://ahrefs.com/blog/content-gap-analysis/",
        note: "مقارنة تغطية المحتوى بالمنافسين واكتشاف الموضوعات والأسئلة التي لم تتم تغطيتها بشكل كافٍ.",
      },
      {
        id: "knowledge-20",
        title: "Featured Snippets",
        url: "https://developers.google.com/search/docs/appearance/featured-snippets",
        note: "فهم المقتطفات المميزة وتنظيم الإجابات والمعلومات بطريقة واضحة ومباشرة.",
      },
      {
        id: "knowledge-21",
        title: "People Also Ask",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "اكتشاف الأسئلة المرتبطة بموضوع البحث واستخدامها لفهم احتياجات الجمهور وتطوير المحتوى.",
      },
      {
        id: "knowledge-22",
        title: "Semantic SEO",
        url: "https://ahrefs.com/blog/semantic-seo/",
        note: "فهم العلاقات بين الكيانات والمفاهيم والموضوعات وتغطية الموضوع بصورة طبيعية وشاملة.",
      },
      {
        id: "knowledge-23",
        title: "Content Readability",
        url: "https://hemingwayapp.com/",
        note: "تحسين سهولة القراءة باستخدام الجمل الواضحة والفقرات القصيرة والمفردات المناسبة للجمهور.",
      },
      {
        id: "knowledge-24",
        title: "SEO Copywriting",
        url: "https://yoast.com/seo-copywriting/",
        note: "الجمع بين الكتابة المقنعة ومتطلبات SEO مع الحفاظ على طبيعية النص وجودته.",
      },
      {
        id: "knowledge-25",
        title: "Blog Writing",
        url: "https://blog.hubspot.com/marketing/how-to-start-a-blog",
        note: "تعلم كتابة المقالات من اختيار الفكرة والعنوان إلى البحث والتنظيم والتحرير والنشر.",
      },
      {
        id: "knowledge-26",
        title: "Product Description SEO",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-product-reviews",
        note: "كتابة أوصاف منتجات أصلية ومفيدة توضح الخصائص والمميزات والاستخدامات وتساعد المستخدم على اتخاذ قرار الشراء.",
      },
      {
        id: "knowledge-27",
        title: "E-commerce Content SEO",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين محتوى صفحات المنتجات والتصنيفات والفئات في المتاجر الإلكترونية.",
      },
      {
        id: "knowledge-28",
        title: "Local SEO Content",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "إنشاء محتوى يستهدف المدن والمناطق والخدمات المحلية مع تقديم معلومات مفيدة ودقيقة.",
      },
      {
        id: "knowledge-29",
        title: "International SEO Content",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
        note: "تطوير محتوى مناسب للأسواق واللغات المختلفة مع مراعاة الفروق الثقافية واللغوية.",
      },
      {
        id: "knowledge-30",
        title: "Arabic SEO Content Writing",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "كتابة محتوى عربي متوافق مع طبيعة اللغة واتجاه RTL واختلاف المصطلحات بين اللهجات والأسواق العربية.",
      },
      {
        id: "knowledge-31",
        title: "Content Cannibalization",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "فهم تنافس صفحات الموقع مع بعضها على موضوع أو نية بحث متشابهة وكيفية معالجة التداخل.",
      },
      {
        id: "knowledge-32",
        title: "Duplicate Content",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "فهم المحتوى المتكرر وأسبابه وتأثيره على تنظيم صفحات الموقع وإشارات النسخ الأساسية.",
      },
      {
        id: "knowledge-33",
        title: "Content Performance Analysis",
        url: "https://search.google.com/search-console/",
        note: "تحليل النقرات والظهور ومتوسط الترتيب وأداء الصفحات لاكتشاف فرص تحسين المحتوى.",
      },
      {
        id: "knowledge-34",
        title: "Conversion-Focused Content",
        url: "https://blog.hubspot.com/marketing/conversion-rate-optimization-guide",
        note: "كتابة محتوى يوجه المستخدم نحو إجراء واضح مثل التسجيل أو التواصل أو الشراء.",
      },
      {
        id: "knowledge-35",
        title: "AI Search & AI Overviews",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        note: "فهم تجارب البحث المدعومة بالذكاء الاصطناعي ومتطلبات ظهور المحتوى فيها.",
      },
      {
        id: "knowledge-36",
        title: "AI-Assisted Content Writing",
        url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
        note: "استخدام الذكاء الاصطناعي في البحث والتخطيط والمساعدة في الكتابة مع مراجعة المعلومات وإضافة قيمة وخبرة بشرية.",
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
          title: "Keyword Research",
          year: null,
          url: "",
          note: "البحث عن الكلمات والعبارات التي يستخدمها الجمهور، وتحديد الكلمات الرئيسية والفرعية والفرص المناسبة لاستهدافها داخل المقالات.",
        },
        {
          id: "before-2",
          title: "Search Intent Analysis",
          year: null,
          url: "",
          note: "فهم الهدف من البحث وتصنيف نية المستخدم إلى Informational وNavigational وCommercial وTransactional، واختيار نوع المقال الذي يجيب عن احتياجه.",
        },
        {
          id: "before-3",
          title: "SERP Analysis",
          year: null,
          url: "",
          note: "تحليل صفحات نتائج البحث لمعرفة نوع المحتوى المتصدر والعناوين والأسئلة الشائعة وطريقة تناول المنافسين للموضوع قبل كتابة المقال.",
        },
        {
          id: "before-4",
          title: "Keyword Mapping",
          year: null,
          url: "",
          note: "توزيع الكلمات المفتاحية على المقالات والصفحات، وتحديد الكلمة الرئيسية والكلمات المساندة لكل مقال لتجنب تنافس الصفحات مع بعضها.",
        },
        {
          id: "before-5",
          title: "Content Outline Development",
          year: null,
          url: "",
          note: "إعداد هيكل المقال قبل الكتابة، وتحديد العنوان الرئيسي والعناوين الفرعية وتسلسل الأفكار والأسئلة التي يجب الإجابة عنها.",
        },
        {
          id: "before-6",
          title: "Content Brief Writing",
          year: null,
          url: "",
          note: "إعداد تعليمات المقال التي تشمل الجمهور المستهدف ونية البحث والكلمات المفتاحية والنقاط الرئيسية والمصادر والنبرة المطلوبة.",
        },
        {
          id: "before-7",
          title: "On-Page SEO",
          year: null,
          url: "",
          note: "تحسين المقال باستخدام Title Tag وMeta Description وHeadings وURL وImage Alt Text والروابط الداخلية بطريقة طبيعية تخدم القارئ ومحركات البحث.",
        },
        {
          id: "before-8",
          title: "Content Optimization",
          year: null,
          url: "",
          note: "مراجعة المقال للتأكد من تغطية الموضوع والمصطلحات والأسئلة المهمة، وتحسين وضوح الإجابة وتنظيم المعلومات دون حشو الكلمات المفتاحية.",
        },
        {
          id: "before-9",
          title: "Content Editing & Proofreading",
          year: null,
          url: "",
          note: "مراجعة القواعد والإملاء وعلامات الترقيم والأسلوب ودقة المعلومات، والتأكد من ترابط الفقرات وسهولة القراءة قبل النشر.",
        },
        {
          id: "before-10",
          title: "E-E-A-T Content Practices",
          year: null,
          url: "",
          note: "إظهار الخبرة والتجربة والمعرفة والموثوقية من خلال معلومات دقيقة ومصادر موثوقة وأمثلة حقيقية ووضوح مؤلف المحتوى عند الحاجة.",
        },
        {
          id: "before-11",
          title: "Internal Linking",
          year: null,
          url: "",
          note: "إضافة روابط داخلية لصفحات ومقالات مرتبطة بالموضوع باستخدام Anchor Text واضح، لمساعدة القارئ على استكشاف المحتوى ذي الصلة.",
        },
        {
          id: "before-12",
          title: "Content Originality Review",
          year: null,
          url: "",
          note: "التأكد من أن المقال يقدم صياغة أصلية وقيمة مستقلة، ومراجعة الاقتباسات والمصادر وعدم نسخ محتوى المنافسين أو إعادة صياغته بشكل سطحي.",
        },
        {
          id: "before-13",
          title: "Content Refresh",
          year: null,
          url: "",
          note: "تحديث المقالات القديمة عند تغير المعلومات أو ظهور بيانات جديدة أو تراجع الأداء، مع مراجعة الروابط والأمثلة والمصادر والتواريخ.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/microsoft-365/word",
          note: "كتابة وتنسيق المقالات والمستندات الطويلة، ومراجعة المسودات باستخدام التعليقات وتتبع التعديلات وسجل الإصدارات.",
        },
        {
          id: "tool-2",
          title: "LanguageTool",
          year: 2003,
          url: "https://languagetool.org/",
          note: "مراجعة الأخطاء اللغوية والإملائية والنحوية في عدة لغات، مع دعم العربية بدرجات تختلف حسب الوظائف المتاحة.",
        },
        {
          id: "tool-3",
          title: "WordPress",
          year: 2003,
          url: "https://wordpress.org/",
          note: "إدارة المقالات والصفحات والتصنيفات والوسائط، وتنسيق المحتوى ونشره وإدارة عناصر SEO من خلال الإعدادات والإضافات.",
        },
        {
          id: "tool-4",
          title: "Google Docs",
          year: 2006,
          url: "https://docs.google.com/",
          note: "كتابة المقالات وإعداد Content Briefs ومراجعة النصوص والتعاون مع فريق المحتوى باستخدام التعليقات واقتراح التعديلات.",
        },
        {
          id: "tool-5",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تنظيم Keyword Research وKeyword Mapping ومتابعة المقالات والكلمات المفتاحية وحالة الإنتاج وأداء المحتوى.",
        },
        {
          id: "tool-6",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل اتجاهات البحث ومقارنة شعبية الموضوعات والكلمات حسب الوقت والمنطقة، واكتشاف الاهتمامات الموسمية.",
        },
        {
          id: "tool-7",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "البحث عن الكلمات المفتاحية وتقدير أحجام البحث والاهتمامات المرتبطة بها، والاستفادة من البيانات في اختيار موضوعات المقالات.",
        },
        {
          id: "tool-8",
          title: "Ahrefs",
          year: 2010,
          url: "https://ahrefs.com/",
          note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وContent Gap والروابط الخلفية، واكتشاف فرص المقالات التي يمكن استهدافها.",
        },
        {
          id: "tool-9",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "تحليل الكلمات المفتاحية والمنافسين وأداء المحتوى وإجراء SEO Content Audits واكتشاف فرص تحسين المقالات.",
        },
        {
          id: "tool-10",
          title: "Ubersuggest",
          year: 2013,
          url: "https://neilpatel.com/ubersuggest/",
          note: "اكتشاف الكلمات المفتاحية وأفكار المحتوى وتحليل المنافسين وتقدير فرص الظهور في نتائج البحث.",
        },
        {
          id: "tool-11",
          title: "AnswerThePublic",
          year: 2014,
          url: "https://answerthepublic.com/",
          note: "اكتشاف الأسئلة والموضوعات التي يبحث عنها الجمهور حول كلمة معينة، واستخدامها في تطوير عناوين المقالات وأقسامها.",
        },
        {
          id: "tool-12",
          title: "KeywordTool.io",
          year: 2014,
          url: "https://keywordtool.io/",
          note: "استخراج اقتراحات الكلمات المفتاحية من محركات البحث والمنصات المختلفة، وتوسيع قوائم الكلمات طويلة الذيل.",
        },
        {
          id: "tool-13",
          title: "BuzzSumo",
          year: 2014,
          url: "https://buzzsumo.com/",
          note: "اكتشاف المحتوى الرائج وتحليل الموضوعات والتفاعل مع المحتوى المنشور، واستخدام النتائج لتطوير أفكار مقالات جديدة.",
        },
        {
          id: "tool-14",
          title: "Google Search Console",
          year: 2015,
          url: "https://search.google.com/search-console/",
          note: "تحليل أداء المحتوى في Google ومتابعة النقرات والظهور والكلمات المفتاحية والصفحات، واكتشاف فرص تحسين المقالات.",
        },
        {
          id: "tool-15",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل سلوك زوار الموقع ومصادر الزيارات وتفاعل المستخدمين والتحويلات، وقياس مساهمة المقالات في تحقيق أهداف الموقع.",
        },
        {
          id: "tool-16",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء لوحات تقارير لمتابعة أداء المقالات والكلمات المفتاحية والزيارات العضوية، وربط بيانات Search Console وAnalytics.",
        },
        {
          id: "tool-17",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم Content Calendar وتخطيط المقالات وإدارة قواعد بيانات المحتوى وContent Briefs وملاحظات البحث.",
        },
        {
          id: "tool-18",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "إدارة مهام الكتابة ومراحل إعداد المقالات من الفكرة إلى المسودة والمراجعة والنشر، ومتابعة مواعيد التسليم.",
        },
        {
          id: "tool-19",
          title: "Screaming Frog SEO Spider",
          year: 2010,
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "فحص عناوين المقالات وMeta Descriptions وHeadings والروابط الداخلية والصور، واكتشاف المشكلات التقنية المرتبطة بصفحات المحتوى.",
        },
        {
          id: "tool-20",
          title: "Yoast SEO",
          year: 2010,
          url: "https://yoast.com/wordpress/plugins/seo/",
          note: "مراجعة عناصر SEO الأساسية وقابلية القراءة وتحسين إعدادات المقالات على WordPress، مثل العناوين والوصف وCanonical.",
        },
        {
          id: "tool-21",
          title: "Rank Math",
          year: 2018,
          url: "https://rankmath.com/",
          note: "إدارة إعدادات SEO وتحسين المقالات والبيانات المنظمة وXML Sitemap والروابط الأساسية داخل WordPress.",
        },
        {
          id: "tool-22",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إنشاء الصور والرسوم التوضيحية والإنفوجرافيك والعناصر البصرية الداعمة للمقالات وصفحات المحتوى.",
        },
        {
          id: "tool-23",
          title: "Grammarly",
          year: 2009,
          url: "https://www.grammarly.com/",
          note: "مراجعة القواعد والإملاء والأسلوب ووضوح الكتابة باللغة الإنجليزية، وتحسين جودة المسودات قبل النشر.",
        },
        {
          id: "tool-24",
          title: "Hemingway Editor",
          year: 2013,
          url: "https://hemingwayapp.com/",
          note: "تحسين وضوح النصوص الإنجليزية وتقليل الجمل المعقدة وتحسين سهولة القراءة.",
        },
        {
          id: "tool-25",
          title: "Copyscape",
          year: 2004,
          url: "https://www.copyscape.com/",
          note: "المساعدة في اكتشاف المحتوى المتشابه أو المنسوخ عبر الإنترنت، ومراجعة أصالة المقالات المنشورة.",
        },
        {
          id: "tool-26",
          title: "AlsoAsked",
          year: 2019,
          url: "https://alsoasked.com/",
          note: "تحليل الأسئلة المرتبطة بموضوع معين وفهم العلاقات بين استفسارات المستخدمين، واستخدامها في تخطيط المقالات والأسئلة الشائعة.",
        },
        {
          id: "tool-27",
          title: "Exploding Topics",
          year: 2019,
          url: "https://explodingtopics.com/",
          note: "اكتشاف الموضوعات والاتجاهات الصاعدة التي يمكن تطويرها إلى أفكار مقالات قبل انتشارها على نطاق واسع.",
        },
        {
          id: "tool-28",
          title: "Surfer SEO",
          year: 2017,
          url: "https://surferseo.com/",
          note: "تحليل المحتوى المنافس وتقديم توصيات لتحسين بنية المقال وتغطيته الموضوعية والمصطلحات المرتبطة به.",
        },
        {
          id: "tool-29",
          title: "Frase",
          year: 2017,
          url: "https://www.frase.io/",
          note: "البحث عن الموضوعات وتحليل صفحات نتائج البحث وإنشاء Content Briefs وتنظيم النقاط التي ينبغي تناولها في المقال.",
        },
        {
          id: "tool-30",
          title: "Clearscope",
          year: 2016,
          url: "https://www.clearscope.io/",
          note: "تحسين المحتوى من خلال تحليل الموضوعات والمصطلحات المرتبطة بموضوع المقال، ومراجعة مدى تغطيته للجوانب المهمة.",
        },
        {
          id: "tool-31",
          title: "Originality.ai",
          year: 2022,
          url: "https://originality.ai/",
          note: "أدوات مساعدة لمراجعة أصالة المحتوى والتشابه واكتشاف احتمالية استخدام AI في النصوص، مع ضرورة عدم الاعتماد على كواشف AI وحدها للحكم على جودة النص أو مصدره.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في البحث وتوليد أفكار المقالات وبناء Outlines وتحليل الأسئلة ونية البحث ومراجعة المسودات، مع ضرورة التحقق من المعلومات والمصادر قبل النشر.",
        },
        {
          id: "ai-2",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات الطويلة وتلخيص الأبحاث وتطوير المسودات وتحسين بنية المقالات ومراجعة اتساق النص مع الـ Content Brief.",
        },
        {
          id: "ai-3",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث وتطوير أفكار المحتوى وتنظيم المعلومات وتحليل الموضوعات وإعداد مسودات أولية للمقالات.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "SEO Content Writing Fundamentals",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "كتابة محتوى متوافق مع SEO يقدم قيمة حقيقية للقارئ ويجيب عن احتياجاته.",
      },
      {
        id: "practice-2",
        title: "Keyword Research Project",
        url: "https://ahrefs.com/keyword-generator",
        note: "إجراء بحث شامل عن الكلمات المفتاحية وتصنيفها حسب Search Intent وSearch Volume وKeyword Difficulty.",
      },
      {
        id: "practice-3",
        title: "Search Intent Analysis",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تحليل نتائج البحث وفهم نية المستخدم وتحديد نوع المحتوى المناسب لكل كلمة مفتاحية.",
      },
      {
        id: "practice-4",
        title: "SEO Content Brief Creation",
        url: "https://www.semrush.com/",
        note: "إنشاء Content Brief يتضمن الكلمة الرئيسية والكلمات المرتبطة والعناوين المقترحة والجمهور المستهدف.",
      },
      {
        id: "practice-5",
        title: "SEO Blog Article Writing",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "كتابة مقالات متوافقة مع SEO باستخدام هيكل واضح وعناوين منظمة ومعلومات موثوقة.",
      },
      {
        id: "practice-6",
        title: "On-Page SEO Optimization",
        url: "https://developers.google.com/search/docs/appearance/title-link",
        note: "تحسين Title Tags وMeta Descriptions وHeadings وInternal Links داخل المقالات.",
      },
      {
        id: "practice-7",
        title: "Content Clustering",
        url: "https://ahrefs.com/blog/topic-clusters/",
        note: "إنشاء Topic Clusters وتنظيم المقالات حول موضوع رئيسي باستخدام Pillar Pages وSupporting Articles.",
      },
      {
        id: "practice-8",
        title: "Content Gap Analysis",
        url: "https://ahrefs.com/content-gap",
        note: "مقارنة محتوى الموقع بالمنافسين واكتشاف الموضوعات والكلمات المفتاحية التي لم يتم استهدافها.",
      },
      {
        id: "practice-9",
        title: "SEO Product Description Writing",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-product-reviews",
        note: "كتابة وصف منتجات فريد ومفيد يتضمن المميزات والمواصفات والاستخدامات والكلمات المفتاحية المناسبة.",
      },
      {
        id: "practice-10",
        title: "Category Page Content Optimization",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين محتوى صفحات التصنيفات في المتاجر الإلكترونية وتنظيم العناوين والأوصاف والروابط الداخلية.",
      },
      {
        id: "practice-11",
        title: "Content Refresh Project",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تحديث المقالات القديمة وإضافة معلومات جديدة وتحسين الدقة والشمولية وتجربة القراءة.",
      },
      {
        id: "practice-12",
        title: "Competitor Content Analysis",
        url: "https://www.semrush.com/",
        note: "تحليل محتوى المنافسين من حيث الموضوعات والكلمات المفتاحية وطول المحتوى وهيكل العناوين ونقاط القوة والضعف.",
      },
      {
        id: "practice-13",
        title: "Internal Linking Strategy",
        url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
        note: "إنشاء استراتيجية ربط داخلي تساعد المستخدم ومحركات البحث على اكتشاف الصفحات المرتبطة.",
      },
      {
        id: "practice-14",
        title: "Featured Snippet Optimization",
        url: "https://developers.google.com/search/docs/appearance/featured-snippets",
        note: "تنظيم الإجابات والتعريفات والقوائم والجداول داخل المحتوى لتسهيل فهم المعلومات وعرضها في نتائج البحث.",
      },
      {
        id: "practice-15",
        title: "FAQ Content Writing",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "كتابة أسئلة شائعة مبنية على احتياجات المستخدمين وتقديم إجابات مباشرة وواضحة.",
      },
      {
        id: "practice-16",
        title: "SEO Content for Arabic Websites",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "كتابة محتوى عربي سليم يراعي اتجاه RTL والمصطلحات المحلية واختلاف اللهجات وسلوك البحث في السوق المصري.",
      },
      {
        id: "practice-17",
        title: "English SEO Content Writing",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "كتابة محتوى باللغة الإنجليزية مع مراعاة طبيعة الجمهور والمصطلحات وسياق البحث.",
      },
      {
        id: "practice-18",
        title: "Local SEO Content",
        url: "https://support.google.com/business/",
        note: "كتابة محتوى يستهدف المدن والمناطق والخدمات المحلية مع مراعاة احتياجات الجمهور في كل موقع جغرافي.",
      },
      {
        id: "practice-19",
        title: "E-E-A-T Content Development",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تطوير محتوى يعكس الخبرة والتجربة والمصداقية والموثوقية مع الاستناد إلى مصادر واضحة.",
      },
      {
        id: "practice-20",
        title: "Content Performance Analysis",
        url: "https://search.google.com/search-console/",
        note: "تحليل أداء المقالات من خلال Impressions وClicks وCTR وAverage Position وتحديد فرص التحسين.",
      },
      {
        id: "practice-21",
        title: "SEO Landing Page Writing",
        url: "https://unbounce.com/landing-page/",
        note: "كتابة صفحات هبوط تجمع بين استهداف الكلمات المفتاحية وتوضيح القيمة المقدمة وتحفيز المستخدم على اتخاذ إجراء.",
      },
      {
        id: "practice-22",
        title: "Content Calendar Planning",
        url: "https://www.semrush.com/",
        note: "إنشاء Content Calendar لتنظيم الموضوعات والكلمات المفتاحية ومواعيد النشر وأولويات المحتوى.",
      },
      {
        id: "practice-23",
        title: "AI-Assisted SEO Content Workflow",
        url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
        note: "استخدام أدوات الذكاء الاصطناعي في البحث والتخطيط والمراجعة مع التحقق من المعلومات وإضافة قيمة بشرية حقيقية.",
      },
      {
        id: "practice-24",
        title: "SEO Content Portfolio Project",
        url: "https://search.google.com/search-console/",
        note: "تنفيذ مشروع محتوى متكامل يشمل Keyword Research وContent Briefs وكتابة المقالات والتحسين الداخلي وقياس النتائج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Article Not Ranking on Google",
        url: "https://search.google.com/search-console/",
        note: "مراجعة Search Intent وجودة المحتوى والمنافسة والكلمات المفتاحية والربط الداخلي وحالة الفهرسة.",
      },
      {
        id: "troubleshooting-2",
        title: "Low Organic CTR",
        url: "https://developers.google.com/search/docs/appearance/title-link",
        note: "تحسين العناوين وMeta Descriptions لتكون أكثر وضوحًا وارتباطًا بنية البحث دون استخدام عبارات مضللة.",
      },
      {
        id: "troubleshooting-3",
        title: "Wrong Search Intent",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إعادة تحليل نتائج البحث وتحديد ما إذا كان المستخدم يبحث عن معلومات أو مقارنة أو منتج أو خدمة.",
      },
      {
        id: "troubleshooting-4",
        title: "Keyword Cannibalization",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "اكتشاف الصفحات التي تستهدف نفس الموضوع ونية البحث ومراجعة إمكانية دمجها أو إعادة تحديد هدف كل صفحة.",
      },
      {
        id: "troubleshooting-5",
        title: "Keyword Stuffing",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
        note: "إزالة التكرار غير الطبيعي للكلمات المفتاحية وإعادة صياغة المحتوى بطريقة طبيعية ومفيدة.",
      },
      {
        id: "troubleshooting-6",
        title: "Thin Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تطوير الصفحات التي تقدم معلومات محدودة من خلال إضافة تفاصيل مفيدة وأمثلة وإجابات حقيقية لاحتياجات المستخدم.",
      },
      {
        id: "troubleshooting-7",
        title: "Duplicate Content",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "مراجعة الصفحات المتشابهة وتحديد الاختلافات الحقيقية بينها وإعادة تنظيم المحتوى عند الحاجة.",
      },
      {
        id: "troubleshooting-8",
        title: "Outdated Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تحديث المعلومات والإحصائيات والروابط والأمثلة وإزالة البيانات التي لم تعد صحيحة.",
      },
      {
        id: "troubleshooting-9",
        title: "High Bounce or Low Engagement",
        url: "https://support.google.com/analytics/answer/12195621",
        note: "مراجعة مدى توافق المحتوى مع توقعات الزائر ووضوح المقدمة وسهولة القراءة والروابط والـ CTA.",
      },
      {
        id: "troubleshooting-10",
        title: "Poor Content Structure",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "إعادة تنظيم المقال باستخدام H1 وH2 وH3 والفقرات والقوائم والجداول لتحسين سهولة القراءة.",
      },
      {
        id: "troubleshooting-11",
        title: "Missing or Weak Meta Description",
        url: "https://developers.google.com/search/docs/appearance/snippet",
        note: "كتابة وصف واضح وفريد يلخص محتوى الصفحة ويشجع المستخدم على زيارتها.",
      },
      {
        id: "troubleshooting-12",
        title: "Weak Title Tags",
        url: "https://developers.google.com/search/docs/appearance/title-link",
        note: "تحسين العناوين لتكون دقيقة ومميزة وتعبر عن المحتوى ونية البحث.",
      },
      {
        id: "troubleshooting-13",
        title: "Poor Internal Linking",
        url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
        note: "إضافة روابط داخلية ذات صلة باستخدام Anchor Text واضح ومفيد وتجنب الروابط العشوائية.",
      },
      {
        id: "troubleshooting-14",
        title: "Content Not Indexed",
        url: "https://search.google.com/search-console/",
        note: "التنسيق مع فريق Technical SEO لمراجعة حالة الصفحة وCanonical وNoindex وSitemap وإمكانية الزحف.",
      },
      {
        id: "troubleshooting-15",
        title: "Content Gap Against Competitors",
        url: "https://ahrefs.com/content-gap",
        note: "تحليل الموضوعات والأسئلة التي يغطيها المنافسون وتحديد فرص تقديم محتوى أكثر فائدة وتميزًا.",
      },
      {
        id: "troubleshooting-16",
        title: "Low Content Relevance",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة ارتباط العناوين والفقرات والأمثلة بالموضوع الرئيسي وإزالة المعلومات الخارجة عن هدف الصفحة.",
      },
      {
        id: "troubleshooting-17",
        title: "Unnatural Arabic Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إعادة صياغة المحتوى بلغة عربية طبيعية مع مراعاة السياق المحلي وتجنب الترجمة الحرفية والحشو.",
      },
      {
        id: "troubleshooting-18",
        title: "Weak Product Descriptions",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-product-reviews",
        note: "إضافة مواصفات دقيقة ومميزات واستخدامات ومعلومات تساعد العميل على اتخاذ قرار الشراء.",
      },
      {
        id: "troubleshooting-19",
        title: "Poor Content Readability",
        url: "https://hemingwayapp.com/",
        note: "تقسيم الفقرات الطويلة وتبسيط الجمل واستخدام العناوين والقوائم لتسهيل القراءة.",
      },
      {
        id: "troubleshooting-20",
        title: "Content Does Not Match Audience Needs",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة الجمهور المستهدف ومشكلاته ومستوى معرفته وتعديل أسلوب المحتوى بما يناسب احتياجاته.",
      },
      {
        id: "troubleshooting-21",
        title: "Sudden Organic Traffic Drop",
        url: "https://search.google.com/search-console/",
        note: "تحليل الصفحات والكلمات المتأثرة ومراجعة التغييرات في المحتوى والموقع والمنافسة وتحديثات Google.",
      },
      {
        id: "troubleshooting-22",
        title: "AI-Generated Content Quality Issues",
        url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
        note: "مراجعة المحتوى الناتج عن AI للتحقق من دقته وأصالته وإضافة الخبرة والأمثلة والتحليل البشري.",
      },
      {
        id: "troubleshooting-23",
        title: "Missing Sources and Factual Accuracy",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "التحقق من المعلومات والإحصائيات وإضافة مصادر موثوقة عند الحاجة وتصحيح الادعاءات غير المدعومة.",
      },
      {
        id: "troubleshooting-24",
        title: "Content Cannibalization After Publishing",
        url: "https://search.google.com/search-console/",
        note: "مراجعة استعلامات البحث والصفحات المتنافسة وإعادة توزيع الكلمات والموضوعات بين الصفحات.",
      },
      {
        id: "troubleshooting-25",
        title: "Poor Content Conversion Rate",
        url: "https://support.google.com/analytics/answer/9267735",
        note: "مراجعة وضوح العرض والـ CTA ومدى ارتباط المحتوى برحلة العميل وتحسين تجربة الانتقال إلى الخطوة التالية.",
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
          title: "Keyword Research",
          url: "https://ahrefs.com/keyword-generator",
          note: "البحث عن الكلمات المفتاحية المناسبة للمقالات الجديدة وتجميع الكلمات المرتبطة وتحديد Search Intent.",
        },
        {
          id: "junior-day-2",
          title: "SERP Analysis",
          url: "https://www.google.com/",
          note: "تحليل أول نتائج البحث للكلمات المستهدفة وفهم نوع المحتوى والعناوين والأسئلة التي يهتم بها الجمهور.",
        },
        {
          id: "junior-day-3",
          title: "Content Brief Preparation",
          url: "https://www.semrush.com/",
          note: "إعداد مخطط المقال وتحديد الكلمة الرئيسية والكلمات الفرعية والعناوين والنقاط الأساسية.",
        },
        {
          id: "junior-day-4",
          title: "SEO Blog Writing",
          url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
          note: "كتابة مقالات متوافقة مع SEO وفق الـ Content Brief مع الاهتمام بجودة المعلومات وسهولة القراءة.",
        },
        {
          id: "junior-day-5",
          title: "On-Page SEO Optimization",
          url: "https://developers.google.com/search/docs/appearance/title-link",
          note: "مراجعة العنوان والوصف والعناوين الداخلية وتوزيع الكلمات المفتاحية والروابط الداخلية.",
        },
        {
          id: "junior-day-6",
          title: "Content Proofreading",
          url: "https://hemingwayapp.com/",
          note: "مراجعة الأخطاء اللغوية والإملائية وتحسين وضوح الجمل وتدفق الأفكار قبل تسليم المقال.",
        },
        {
          id: "junior-day-7",
          title: "Competitor Content Research",
          url: "https://ahrefs.com/",
          note: "دراسة مقالات المنافسين واستخراج الأفكار والموضوعات التي يمكن تقديمها بصورة أفضل.",
        },
        {
          id: "junior-day-8",
          title: "Meta Title and Description Writing",
          url: "https://developers.google.com/search/docs/appearance/snippet",
          note: "كتابة عناوين وأوصاف فريدة للصفحات مع مراعاة موضوع الصفحة ونية البحث.",
        },
        {
          id: "junior-day-9",
          title: "Internal Linking",
          url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
          note: "إضافة روابط داخلية مناسبة للمقالات والصفحات المرتبطة وتحسين تجربة التنقل.",
        },
        {
          id: "junior-day-10",
          title: "Content Upload and Formatting",
          url: "https://wordpress.org/documentation/",
          note: "رفع المقالات على نظام إدارة المحتوى وتنسيق العناوين والصور والروابط والقوائم.",
        },
        {
          id: "junior-day-11",
          title: "Content Calendar Updates",
          url: "https://www.notion.com/",
          note: "تحديث جدول المحتوى ومتابعة حالة المقالات ومواعيد الكتابة والمراجعة والنشر.",
        },
        {
          id: "junior-day-12",
          title: "Published Content Review",
          url: "https://search.google.com/search-console/",
          note: "مراجعة المقالات المنشورة والتأكد من ظهورها بشكل صحيح ومتابعة مؤشرات الأداء الأساسية.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "SEO Content Strategy Planning",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "وضع استراتيجية المحتوى بناءً على أهداف النشاط التجاري والجمهور المستهدف وفرص البحث والمنافسة.",
        },
        {
          id: "senior-day-2",
          title: "Advanced Keyword Research",
          url: "https://ahrefs.com/",
          note: "إدارة أبحاث الكلمات المفتاحية وتحديد الأولويات حسب حجم البحث وصعوبة المنافسة والقيمة التجارية.",
        },
        {
          id: "senior-day-3",
          title: "Content Architecture and Topic Clusters",
          url: "https://ahrefs.com/blog/topic-clusters/",
          note: "تصميم هيكل الموضوعات وتوزيع Pillar Pages والمقالات الداعمة لتغطية المجالات الرئيسية.",
        },
        {
          id: "senior-day-4",
          title: "Competitor Content Strategy Analysis",
          url: "https://www.semrush.com/",
          note: "تحليل استراتيجيات المنافسين واكتشاف الفجوات والفرص وتحديد اتجاهات المحتوى.",
        },
        {
          id: "senior-day-5",
          title: "Content Team Management",
          url: "https://www.notion.com/",
          note: "توزيع المهام على الكتاب والمحررين ومراجعة جودة المحتوى ومتابعة مواعيد التسليم.",
        },
        {
          id: "senior-day-6",
          title: "Editorial Guidelines Development",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "تطوير Content Guidelines تشمل أسلوب الكتابة ومعايير الجودة وSEO ومتطلبات التوثيق والمراجعة.",
        },
        {
          id: "senior-day-7",
          title: "Content Audit and Optimization",
          url: "https://search.google.com/search-console/",
          note: "تقييم المحتوى المنشور وتحديد الصفحات التي تحتاج إلى تحديث أو دمج أو إعادة كتابة أو تحسين.",
        },
        {
          id: "senior-day-8",
          title: "Content Performance Analysis",
          url: "https://analytics.google.com/",
          note: "تحليل أداء المحتوى من حيث الزيارات العضوية والتفاعل والتحويلات ومؤشرات Search Console.",
        },
        {
          id: "senior-day-9",
          title: "E-commerce Content Strategy",
          url: "https://developers.google.com/search/docs/specialty/ecommerce",
          note: "إدارة استراتيجية محتوى المنتجات والتصنيفات والأدلة الشرائية والمحتوى الداعم لرحلة العميل.",
        },
        {
          id: "senior-day-10",
          title: "Content Gap and Opportunity Analysis",
          url: "https://ahrefs.com/content-gap",
          note: "اكتشاف الموضوعات غير المغطاة وتحديد فرص التوسع في المحتوى بناءً على المنافسة واحتياجات الجمهور.",
        },
        {
          id: "senior-day-11",
          title: "AI Content Workflow Management",
          url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
          note: "تطوير آلية استخدام الذكاء الاصطناعي في البحث والتخطيط والكتابة والمراجعة مع ضمان الدقة والقيمة الأصلية.",
        },
        {
          id: "senior-day-12",
          title: "Cross-Team Collaboration",
          url: "https://www.atlassian.com/team-playbook",
          note: "التنسيق مع فرق SEO وTechnical SEO وDesign وDevelopment وMarketing لضمان تنفيذ استراتيجية المحتوى.",
        },
        {
          id: "senior-day-13",
          title: "International Content Strategy",
          url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
          note: "إدارة المحتوى متعدد اللغات والأسواق ومراجعة التوطين الثقافي واللغوي لمصر والسعودية والإمارات.",
        },
        {
          id: "senior-day-14",
          title: "Content Calendar and Editorial Roadmap",
          url: "https://www.notion.com/",
          note: "إدارة خطة النشر الشهرية والربع سنوية وتحديد الأولويات والموارد ومواعيد الإنتاج.",
        },
        {
          id: "senior-day-15",
          title: "Organic Traffic Drop Investigation",
          url: "https://search.google.com/search-console/",
          note: "تحليل انخفاض الزيارات العضوية وتحديد الصفحات المتأثرة ومراجعة المحتوى والمنافسة وتحديثات البحث.",
        },
        {
          id: "senior-day-16",
          title: "SEO Content Reporting",
          url: "https://lookerstudio.google.com/",
          note: "إعداد تقارير أداء المحتوى ومتابعة مؤشرات الظهور والنقرات والزيارات والتحويلات وتقديم توصيات قابلة للتنفيذ.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted SEO Content Research",
          description:
            "استخدام AI لتسريع البحث وفهم الموضوع والجمهور ونتائج البحث، وتجهيز معلومات موثوقة قبل البدء في الكتابة.",
          days: [
            {
              id: "ai-research-1",
              title: "تحليل Search Intent",
              url: "https://chatgpt.com/",
              note: "يحلل الكلمة المفتاحية ونتائج البحث والأسئلة المرتبطة بها لتحديد ما يبحث عنه المستخدم فعلًا، ونوع الإجابة التي يتوقعها من المقال.",
            },
            {
              id: "ai-research-2",
              title: "البحث عن مصادر موثوقة",
              url: "https://www.perplexity.ai/",
              note: "يستخدم AI للعثور على مصادر ودراسات وتقارير مرتبطة بالموضوع، ثم يفتح الكاتب المصادر الأصلية ويتحقق من صحة المعلومات وتاريخها قبل استخدامها.",
            },
            {
              id: "ai-research-3",
              title: "تحليل مقالات المنافسين",
              url: "https://www.semrush.com/",
              note: "يقارن المقالات المتصدرة من حيث الموضوعات والعناوين والأسئلة والتغطية، ويحدد المعلومات التي يمكن تقديمها بصورة أوضح وأكثر فائدة.",
            },
            {
              id: "ai-research-4",
              title: "استخراج أسئلة الجمهور",
              url: "https://answerthepublic.com/",
              note: "يستخدم أدوات البحث عن الأسئلة مع AI لتجميع الاستفسارات المرتبطة بالكلمة المفتاحية، وتحويلها إلى نقاط يمكن الإجابة عنها داخل المقال.",
            },
            {
              id: "ai-research-5",
              title: "فهم المصطلحات والموضوعات المتخصصة",
              url: "https://chatgpt.com/",
              note: "يطلب من AI شرح المفاهيم والمصطلحات المعقدة بلغة واضحة، ويستخدم الشرح لفهم الموضوع قبل صياغته بأسلوب يناسب الجمهور المستهدف.",
            },
            {
              id: "ai-research-6",
              title: "بناء Research Notes",
              url: "https://www.notion.com/",
              note: "ينظم نتائج البحث والمصادر والإحصائيات والاقتباسات والأسئلة المهمة في ملف مرجعي يستخدمه أثناء كتابة المقال.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted SEO Content Analysis",
          description:
            "استخدام AI لتحليل جودة المقال ومدى توافقه مع الـ Brief واحتياجات القارئ ومتطلبات SEO قبل التسليم والنشر.",
          days: [
            {
              id: "ai-analysis-1",
              title: "مراجعة Content Brief Coverage",
              url: "https://chatgpt.com/",
              note: "يقارن المقال بالـ Content Brief ويتحقق من تغطية الموضوعات والعناوين والأسئلة والكلمات المرتبطة المطلوبة، ويحدد الأجزاء الناقصة.",
            },
            {
              id: "ai-analysis-2",
              title: "تحليل Content Readability",
              url: "https://hemingwayapp.com/",
              note: "يستخدم أدوات تقييم قابلية القراءة مع AI لاكتشاف الجمل الطويلة والتعبيرات المعقدة والفقرات التي تحتاج إلى تبسيط.",
            },
            {
              id: "ai-analysis-3",
              title: "مراجعة Keyword Usage",
              url: "https://ahrefs.com/",
              note: "يراجع استخدام الكلمة الرئيسية والمصطلحات المرتبطة داخل المقال، ويتأكد من أن استخدامها طبيعي ومرتبط بالسياق دون حشو.",
            },
            {
              id: "ai-analysis-4",
              title: "مراجعة Brand Voice",
              url: "https://chatgpt.com/",
              note: "يقارن أسلوب المقال بإرشادات العلامة التجارية من حيث النبرة والمصطلحات وطريقة مخاطبة الجمهور، ويقترح تعديلات تحافظ على شخصية البراند.",
            },
            {
              id: "ai-analysis-5",
              title: "اكتشاف المعلومات غير المدعومة",
              url: "https://www.perplexity.ai/",
              note: "يراجع الادعاءات والأرقام والمعلومات الواردة في المقال ويبحث عن مصادر تدعمها، مع ضرورة فتح المصادر والتحقق منها يدويًا.",
            },
            {
              id: "ai-analysis-6",
              title: "مراجعة Originality and Content Quality",
              url: "https://www.copyscape.com/",
              note: "يساعد في اكتشاف التشابه النصي مع صفحات أخرى، ويستخدم الكاتب النتائج لمراجعة الاقتباسات والأصالة وإضافة قيمة ومعلومات مستقلة للمقال.",
            },
            {
              id: "ai-analysis-7",
              title: "تحليل أداء المقال بعد النشر",
              url: "https://search.google.com/search-console/",
              note: "يحلل بيانات Impressions وClicks وCTR وAverage Position، ويستخدم AI للمساعدة في تفسير النتائج واقتراح فرص تحسين المحتوى.",
            },
          ],
        },

        production: {
          title: "AI-Assisted SEO Content Production",
          description:
            "استخدام AI في تجهيز المسودات والعناوين والفقرات والوصف والروابط والتحرير، مع بقاء الكاتب مسؤولًا عن جودة النص ودقته وأصالته.",
          days: [
            {
              id: "ai-production-1",
              title: "إنشاء Article Outline",
              url: "https://chatgpt.com/",
              note: "يحول الـ Content Brief إلى هيكل مقال يتضمن H1 وH2 وH3 وترتيب الأفكار والأسئلة التي يجب أن يجيب عنها المحتوى.",
            },
            {
              id: "ai-production-2",
              title: "كتابة First Draft",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لإعداد مسودة أولية لأجزاء المقال وفق الـ Brief والـ Research Notes، ثم يعيد الكاتب صياغتها ويتحقق من المعلومات ويضيف خبرته وأمثلة مفيدة.",
            },
            {
              id: "ai-production-3",
              title: "كتابة SEO Titles",
              url: "https://chatgpt.com/",
              note: "ينشئ بدائل للعناوين الرئيسية وعناوين الصفحات، ثم يختار الكاتب العنوان الأكثر وضوحًا وارتباطًا بنية البحث وجاذبية للقارئ.",
            },
            {
              id: "ai-production-4",
              title: "كتابة Meta Descriptions",
              url: "https://developers.google.com/search/docs/appearance/snippet",
              note: "يستخدم AI لتجهيز بدائل لوصف الصفحة تلخص محتواها بوضوح وتشجع المستخدم على معرفة المزيد دون وعود مضللة.",
            },
            {
              id: "ai-production-5",
              title: "تحسين المقال لغويًا وتحريريًا",
              url: "https://www.grammarly.com/",
              note: "يراجع القواعد والإملاء واختيار الكلمات ووضوح الجمل، مع التأكد من عدم تغيير المعنى أو إدخال معلومات غير صحيحة.",
            },
            {
              id: "ai-production-6",
              title: "إعادة صياغة الفقرات المعقدة",
              url: "https://hemingwayapp.com/",
              note: "يستخدم AI وأدوات القراءة لتحويل الجمل المعقدة إلى صياغة أبسط وأكثر وضوحًا مع الحفاظ على الدقة والمصطلحات الضرورية.",
            },
            {
              id: "ai-production-7",
              title: "كتابة Product Descriptions",
              url: "https://chatgpt.com/",
              note: "يجهز أوصاف المنتجات اعتمادًا على المواصفات والمميزات الفعلية، ويركز على توضيح الفائدة والاستخدام دون اختراع خصائص أو وعود غير مؤكدة.",
            },
            {
              id: "ai-production-8",
              title: "تجهيز FAQ Sections",
              url: "https://chatgpt.com/",
              note: "يستخرج الأسئلة ذات الصلة من البحث والـ Brief ويجهز إجابات واضحة ومباشرة، مع حذف الأسئلة المكررة أو غير المهمة.",
            },
            {
              id: "ai-production-9",
              title: "تجهيز المقال للنشر في WordPress",
              url: "https://wordpress.org/documentation/",
              note: "يستخدم AI لمراجعة تنسيق المقال والعناوين والقوائم والروابط والوصف والصور البديلة قبل رفع النسخة النهائية على WordPress.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted SEO Writing Automation",
          description:
            "أتمتة المهام المتكررة في دورة الكتابة من استلام الـ Brief إلى تجهيز المسودة والمراجعة والتسليم والنشر.",
          days: [
            {
              id: "ai-automation-1",
              title: "أتمتة استلام Content Briefs",
              url: "https://n8n.io/",
              note: "يربط نموذج طلب المقال بقاعدة بيانات المحتوى، وينشئ مهمة جديدة تحتوي على الكلمة المفتاحية والموضوع والموعد النهائي والكاتب المسؤول.",
            },
            {
              id: "ai-automation-2",
              title: "أتمتة تجهيز Research Pack",
              url: "https://www.make.com/",
              note: "يجمع المعلومات والمراجع والأسئلة والبيانات المتاحة للموضوع وينظمها في ملف بحث أولي يراجعه الكاتب قبل البدء.",
            },
            {
              id: "ai-automation-3",
              title: "أتمتة إنشاء Article Draft",
              url: "https://n8n.io/",
              note: "يستقبل الـ Brief والـ Research Notes ويرسلها إلى نموذج AI لإعداد مسودة أولية، ويحفظها كمسودة للمراجعة وليس كمحتوى منشور تلقائيًا.",
            },
            {
              id: "ai-automation-4",
              title: "أتمتة Content Quality Checklist",
              url: "https://n8n.io/",
              note: "يشغل مراجعات أولية على المقال للتأكد من وجود العنوان والمقدمة والعناوين الفرعية والروابط والوصف والمصادر المطلوبة، ثم يرسل قائمة بالملاحظات.",
            },
            {
              id: "ai-automation-5",
              title: "أتمتة WordPress Draft Creation",
              url: "https://developer.wordpress.org/rest-api/",
              note: "يربط نظام إنتاج المحتوى مع WordPress REST API لإنشاء Posts بحالة Draft وإضافة العنوان والمحتوى والتصنيفات والبيانات المتاحة.",
            },
            {
              id: "ai-automation-6",
              title: "أتمتة Editorial Review Requests",
              url: "https://asana.com/",
              note: "ينشئ مهام المراجعة التحريرية ويرسل إشعارات للمحرر عند جاهزية المقال، ويسجل الملاحظات والتعديلات المطلوبة.",
            },
            {
              id: "ai-automation-7",
              title: "أتمتة Published Article Monitoring",
              url: "https://search.google.com/search-console/",
              note: "ينظم متابعة المقالات المنشورة ويربطها ببيانات الأداء المتاحة، ويرسل تنبيهات عند وجود تراجع يستحق المراجعة.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered SEO Writing Tools",
          description:
            "بناء أدوات داخلية تساعد الكاتب على البحث وإعداد المقالات ومراجعتها وإدارة مهام الكتابة.",
          days: [
            {
              id: "ai-app-1",
              title: "بناء SEO Article Writing Assistant",
              url: "https://lovable.dev/",
              note: "ينشئ تطبيقًا يستقبل الـ Brief والكلمة المفتاحية والمصادر ويقسم عملية كتابة المقال إلى مراحل منظمة من البحث إلى المسودة والمراجعة.",
            },
            {
              id: "ai-app-2",
              title: "بناء Content Brief Generator",
              url: "https://bolt.new/",
              note: "يبني أداة تحول بيانات الموضوع والجمهور والكلمات المفتاحية وSearch Intent إلى Content Brief قابل للتعديل والتصدير.",
            },
            {
              id: "ai-app-3",
              title: "بناء Article Quality Checker",
              url: "https://replit.com/",
              note: "ينشئ أداة تفحص المقال مقابل Checklist تحريرية وSEO محددة، وتعرض الملاحظات والأجزاء الناقصة دون الادعاء بأنها تستطيع الحكم النهائي على الجودة.",
            },
            {
              id: "ai-app-4",
              title: "بناء Brand Voice Checker",
              url: "https://lovable.dev/",
              note: "يبني أداة تقارن نص المقال بإرشادات Brand Voice وأمثلة الكتابة المعتمدة وتحدد الاختلافات في النبرة والمصطلحات.",
            },
            {
              id: "ai-app-5",
              title: "بناء Internal Linking Assistant",
              url: "https://replit.com/",
              note: "ينشئ أداة تستقبل قائمة صفحات الموقع وعناوينها وموضوعاتها وتقترح روابط داخلية محتملة وAnchor Text للمراجعة.",
            },
            {
              id: "ai-app-6",
              title: "بناء Content Production Tracker",
              url: "https://lovable.dev/",
              note: "ينشئ لوحة لمتابعة المقالات من مرحلة Brief إلى Research وWriting وEditing وApproval وPublishing، مع مواعيد التسليم والمسؤوليات.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "SEO Content Writer AI Agent",
          description:
            "وكيل AI يساعد الكاتب في تنفيذ دورة إنتاج المقال من فهم الـ Brief والبحث إلى إعداد المسودة والتحرير والمراجعة وتجهيز نسخة النشر، مع اعتماد الكاتب لكل مرحلة مهمة.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Content Brief Analysis Agent",
              url: "https://platform.openai.com/docs/",
              note: "يقرأ الـ Brief ويستخرج الكلمة الرئيسية والجمهور ونية البحث والهدف والعناوين المطلوبة وشروط التسليم، ثم يحدد المعلومات الناقصة.",
            },
            {
              id: "ai-agent-single-2",
              title: "SEO Research Agent",
              url: "https://n8n.io/",
              note: "يجمع المصادر والأسئلة والمعلومات المرتبطة بالموضوع من الأدوات المتصلة به، وينظمها في Research Notes مع روابط المراجع.",
            },
            {
              id: "ai-agent-single-3",
              title: "SERP Analysis Agent",
              url: "https://www.langchain.com/",
              note: "يحلل بيانات نتائج البحث المتاحة ويقارن نوع الصفحات والعناوين والموضوعات المغطاة، ويقدم ملخصًا يساعد الكاتب على فهم توقعات البحث.",
            },
            {
              id: "ai-agent-single-4",
              title: "Article Outline Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحول الـ Brief ونتائج البحث إلى Article Outline منطقي يتضمن العناوين الرئيسية والفرعية والأسئلة والنقاط الأساسية.",
            },
            {
              id: "ai-agent-single-5",
              title: "SEO Article Writing Agent",
              url: "https://chatgpt.com/",
              note: "ينشئ مسودة المقال بناءً على الـ Outline والمصادر المعتمدة، مع الالتزام بالأسلوب والطول والجمهور المطلوبين.",
            },
            {
              id: "ai-agent-single-6",
              title: "Content Editor Agent",
              url: "https://platform.openai.com/docs/",
              note: "يراجع بنية المقال ووضوح الأفكار والتكرار والانتقالات بين الفقرات والالتزام بالـ Brief، ويقدم اقتراحات تحريرية.",
            },
            {
              id: "ai-agent-single-7",
              title: "Fact Checking Agent",
              url: "https://www.perplexity.ai/",
              note: "يفحص الادعاءات والأرقام والمعلومات التي تحتوي على حقائق، ويبحث عن مصادر تدعمها ويحدد المعلومات التي تحتاج إلى تحقق بشري.",
            },
            {
              id: "ai-agent-single-8",
              title: "On-Page SEO Agent",
              url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
              note: "يراجع Title وMeta Description وHeadings وKeyword Coverage والروابط الداخلية والصور، ويقدم Checklist للتحسين.",
            },
            {
              id: "ai-agent-single-9",
              title: "WordPress Publishing Preparation Agent",
              url: "https://developer.wordpress.org/rest-api/",
              note: "يجهز المقال للنشر وينظم العنوان والمحتوى والتصنيفات والبيانات المطلوبة، ويمكنه إنشاء Draft في WordPress عند توافر API والصلاحيات المناسبة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent SEO Content Writing System",
          description:
            "نظام من وكلاء متخصصين يتعاونون لإنتاج مقال SEO متكامل. كل Agent مسؤول عن مرحلة محددة، ويجمع الـ Supervisor النتائج في مسار عمل واحد. الكاتب يراجع المعلومات والمحتوى ويعتمد النسخة النهائية.",
          agents: {
            briefAgent: {
              title: "Content Brief Analysis Agent",
              description:
                "مسؤول عن فهم تعليمات المقال وتحويلها إلى متطلبات كتابة واضحة.",
              days: [
                {
                  id: "ai-agent-brief-1",
                  title: "استخراج متطلبات المقال",
                  url: "https://chatgpt.com/",
                  note: "يستخرج الكلمة المستهدفة والجمهور والهدف ونية البحث وطول المقال والموضوعات المطلوبة من الـ Brief.",
                },
                {
                  id: "ai-agent-brief-2",
                  title: "تحديد المعلومات الناقصة",
                  url: "https://chatgpt.com/",
                  note: "يحدد البيانات والمراجع والتعليمات غير الواضحة التي يحتاج الكاتب إلى استكمالها قبل بدء الإنتاج.",
                },
              ],
            },

            researchAgent: {
              title: "SEO Research Agent",
              description:
                "مسؤول عن البحث وجمع المعلومات والمراجع التي يحتاج إليها الكاتب.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Keyword and Topic Research",
                  url: "https://ahrefs.com/",
                  note: "يجمع الكلمات المرتبطة بالموضوع والمصطلحات المهمة والأسئلة التي يمكن أن تدعم تغطية المقال.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Source Collection",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن مصادر أصلية ودراسات وتقارير ومراجع موثوقة، ويسجل روابطها ونقاط المعلومات التي تدعمها.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Audience Questions Research",
                  url: "https://answerthepublic.com/",
                  note: "يجمع الأسئلة الشائعة والاحتياجات المرتبطة بالموضوع ويصنفها لتحديد ما يجب الإجابة عنه في المقال.",
                },
              ],
            },

            serpAgent: {
              title: "SERP Analysis Agent",
              description:
                "مسؤول عن تحليل نتائج البحث وفهم نوع المحتوى الذي يناسب نية المستخدم.",
              days: [
                {
                  id: "ai-agent-serp-1",
                  title: "تحليل صفحات نتائج البحث",
                  url: "https://www.google.com/",
                  note: "يراجع الصفحات المتصدرة للكلمة المفتاحية ويصنف نوع المحتوى والعناوين وطريقة تقديم الإجابة.",
                },
                {
                  id: "ai-agent-serp-2",
                  title: "استخراج الموضوعات المشتركة",
                  url: "https://chatgpt.com/",
                  note: "يقارن محتوى المنافسين ويستخرج الموضوعات والأسئلة التي تتكرر بينهم، ويحدد النقاط التي تحتاج إلى تغطية.",
                },
                {
                  id: "ai-agent-serp-3",
                  title: "اكتشاف فرص تحسين المحتوى",
                  url: "https://www.semrush.com/",
                  note: "يحدد الفجوات في تغطية الموضوع والمعلومات التي يمكن تقديمها بصورة أكثر وضوحًا وفائدة.",
                },
              ],
            },

            outlineAgent: {
              title: "Article Outline Agent",
              description:
                "مسؤول عن تجهيز هيكل المقال وترتيب الأفكار قبل الكتابة.",
              days: [
                {
                  id: "ai-agent-outline-1",
                  title: "إنشاء Article Structure",
                  url: "https://chatgpt.com/",
                  note: "يقترح H1 وH2 وH3 وفق الـ Brief ونتائج البحث، مع تنظيم الأفكار من المقدمة حتى الخاتمة.",
                },
                {
                  id: "ai-agent-outline-2",
                  title: "تنظيم Topic Coverage",
                  url: "https://chatgpt.com/",
                  note: "يربط كل عنوان بالمعلومات والأسئلة والكلمات ذات الصلة التي يجب تغطيتها داخل القسم.",
                },
                {
                  id: "ai-agent-outline-3",
                  title: "مراجعة Outline مقابل Search Intent",
                  url: "https://chatgpt.com/",
                  note: "يفحص مدى توافق ترتيب العناوين مع نية البحث واحتياجات القارئ قبل انتقال المقال إلى مرحلة الكتابة.",
                },
              ],
            },

            writingAgent: {
              title: "SEO Article Writing Agent",
              description:
                "مسؤول عن إعداد المسودة الأولى للمقال وفق الهيكل والمراجع والتعليمات التحريرية.",
              days: [
                {
                  id: "ai-agent-writing-1",
                  title: "كتابة المقال",
                  url: "https://platform.openai.com/docs/",
                  note: "ينشئ مسودة المقال قسمًا بعد قسم بالاعتماد على الـ Outline وResearch Notes، مع مراعاة الجمهور ونبرة العلامة التجارية.",
                },
                {
                  id: "ai-agent-writing-2",
                  title: "كتابة مقدمة المقال",
                  url: "https://chatgpt.com/",
                  note: "يجهز مقدمة واضحة تقدم المشكلة أو السؤال وتوضح للقارئ ما سيستفيده من متابعة المقال.",
                },
                {
                  id: "ai-agent-writing-3",
                  title: "كتابة FAQ and Supporting Sections",
                  url: "https://chatgpt.com/",
                  note: "يجهز إجابات الأسئلة والأقسام الداعمة بناءً على احتياجات الجمهور والمعلومات المتاحة في مصادر البحث.",
                },
              ],
            },

            editingAgent: {
              title: "Content Editing Agent",
              description:
                "مسؤول عن تحسين جودة النص وسهولة القراءة والالتزام بالأسلوب التحريري.",
              days: [
                {
                  id: "ai-agent-editing-1",
                  title: "Grammar and Language Review",
                  url: "https://www.grammarly.com/",
                  note: "يراجع الأخطاء اللغوية والإملائية والقواعد وعلامات الترقيم ويقترح تصحيحات مناسبة.",
                },
                {
                  id: "ai-agent-editing-2",
                  title: "Readability Optimization",
                  url: "https://hemingwayapp.com/",
                  note: "يحدد الجمل والفقرات المعقدة ويقترح تبسيطها وتحسين تدفق الأفكار دون الإخلال بالمعنى.",
                },
                {
                  id: "ai-agent-editing-3",
                  title: "Brand Voice Review",
                  url: "https://chatgpt.com/",
                  note: "يقارن أسلوب الكتابة بإرشادات العلامة التجارية ويحدد الجمل التي لا تتوافق مع النبرة المعتمدة.",
                },
              ],
            },

            factCheckAgent: {
              title: "Fact Checking Agent",
              description:
                "مسؤول عن مراجعة المعلومات والادعاءات والأرقام والمراجع داخل المقال.",
              days: [
                {
                  id: "ai-agent-fact-1",
                  title: "التحقق من الادعاءات",
                  url: "https://www.perplexity.ai/",
                  note: "يحدد الادعاءات التي تحتاج إلى مصدر ويبحث عن مراجع موثوقة تدعمها، ويعرض الحالات التي لم يتمكن من التحقق منها.",
                },
                {
                  id: "ai-agent-fact-2",
                  title: "مراجعة الأرقام والإحصائيات",
                  url: "https://chatgpt.com/",
                  note: "يقارن الأرقام والإحصائيات داخل المقال بالمصادر الأصلية ويتحقق من السياق والتاريخ وطريقة القياس.",
                },
                {
                  id: "ai-agent-fact-3",
                  title: "مراجعة References",
                  url: "https://www.perplexity.ai/",
                  note: "يتأكد من ارتباط المصادر بالنقاط التي تستشهد بها، ويحدد الروابط غير المتاحة أو المراجع التي لا تدعم الادعاء.",
                },
              ],
            },

            seoAgent: {
              title: "On-Page SEO Agent",
              description:
                "مسؤول عن مراجعة عناصر SEO داخل المقال وتجهيز توصيات التحسين.",
              days: [
                {
                  id: "ai-agent-seo-1",
                  title: "Title and Meta Description Review",
                  url: "https://developers.google.com/search/docs/appearance/snippet",
                  note: "يراجع عنوان الصفحة والوصف ومدى ارتباطهما بالمحتوى والكلمة المستهدفة ووضوحهما للمستخدم.",
                },
                {
                  id: "ai-agent-seo-2",
                  title: "Heading Structure Review",
                  url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
                  note: "يفحص ترتيب العناوين الرئيسية والفرعية ويكتشف التكرار أو العناوين غير الواضحة أو الأقسام التي تحتاج إلى تحسين.",
                },
                {
                  id: "ai-agent-seo-3",
                  title: "Internal Linking Recommendations",
                  url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
                  note: "يحلل قائمة الصفحات المتاحة ويقترح روابط داخلية ذات صلة وAnchor Text مناسبًا للمراجعة.",
                },
                {
                  id: "ai-agent-seo-4",
                  title: "Image SEO Review",
                  url: "https://developers.google.com/search/docs/appearance/google-images",
                  note: "يراجع الصور المقترحة وأسماء الملفات والنصوص البديلة ومدى ارتباط الصور بمحتوى الصفحة.",
                },
              ],
            },

            publishingAgent: {
              title: "Content Publishing Agent",
              description:
                "مسؤول عن تجهيز المحتوى في نظام إدارة الموقع وتنظيم متطلبات النشر.",
              days: [
                {
                  id: "ai-agent-publishing-1",
                  title: "WordPress Content Formatting",
                  url: "https://wordpress.org/documentation/",
                  note: "ينظم المقال إلى فقرات وعناوين وقوائم وجداول وروابط بالشكل المناسب لنظام إدارة المحتوى.",
                },
                {
                  id: "ai-agent-publishing-2",
                  title: "Create WordPress Draft",
                  url: "https://developer.wordpress.org/rest-api/",
                  note: "ينشئ مسودة مقال على WordPress باستخدام REST API عند توافر الصلاحيات والتكامل، ويتركها للمراجعة قبل النشر.",
                },
                {
                  id: "ai-agent-publishing-3",
                  title: "Pre-Publishing Checklist",
                  url: "https://wordpress.org/documentation/",
                  note: "يراجع اكتمال العنوان والمحتوى والتصنيفات والصور والروابط والبيانات المطلوبة قبل تسليم المقال للنشر النهائي.",
                },
              ],
            },

            supervisorAgent: {
              title: "SEO Content Writing Supervisor Agent",
              description:
                "ينسق عمل الوكلاء المتخصصين ويتأكد من انتقال المقال بين مراحل الإنتاج مع اكتمال متطلبات كل مرحلة.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "تنسيق مهام Content Agents",
                  url: "https://www.langchain.com/",
                  note: "يوزع المهام بين البحث وتحليل SERP وإعداد الهيكل والكتابة والتحرير والتحقق من المعلومات وتحسين SEO.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "مراجعة اكتمال المقال",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع نتائج الوكلاء ويقارن المقال بالـ Brief ويتحقق من اكتمال البحث والكتابة والتحرير ومراجعة SEO.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "إعداد Final Editorial Report",
                  url: "https://n8n.io/",
                  note: "يجهز تقريرًا يوضح حالة المقال والملاحظات التحريرية ومشكلات التحقق والتعديلات المطلوبة قبل الاعتماد النهائي.",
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
      "SEO Content Writing",

      "Keyword Research",

      "Search Intent Analysis",

      "SERP Analysis",

      "Content Strategy",

      "Content Planning",

      "SEO Content Brief Creation",

      "Blog Article Writing",

      "On-Page SEO",

      "Title Tag Optimization",

      "Meta Description Writing",

      "Heading Structure Optimization",

      "Semantic SEO",

      "LSI & Related Keywords Research",

      "Topical Authority",

      "Topic Clustering",

      "Pillar Page Strategy",

      "Content Gap Analysis",

      "Competitor Content Analysis",

      "Content Audit",

      "Content Optimization",

      "Content Refresh",

      "Internal Linking",

      "Featured Snippet Optimization",

      "FAQ Content Writing",

      "E-commerce SEO Content",

      "Product Description Writing",

      "Category Page Optimization",

      "Landing Page Copywriting",

      "Local SEO Content",

      "International SEO Content",

      "Arabic SEO Content Writing",

      "English SEO Content Writing",

      "Content Editing & Proofreading",

      "Content Readability Optimization",

      "E-E-A-T Content Principles",

      "Content Research & Fact Checking",

      "AI-Assisted Content Writing",

      "Content Quality Evaluation",

      "Google Search Console",

      "Google Analytics 4",

      "Ahrefs",

      "Semrush",

      "Google Keyword Planner",

      "Surfer SEO",

      "Frase",

      "Screaming Frog",

      "WordPress",

      "Google Docs",

      "Google Sheets",

      "Looker Studio",

      "Content Calendar Management",

      "Editorial Guidelines",

      "Content Performance Analysis",

      "Organic Traffic Analysis",

      "SEO Reporting",

      "Conversion-Focused Content",

      "Storytelling",

      "Audience Research",

      "Creative Thinking",

      "Analytical Thinking",

      "Attention to Detail",

      "Content Team Collaboration",

      "SEO Content Strategy Development",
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

      crumb: "التسويق والنمو / كتابة محتوى SEO",

      level: "الدور الوظيفي",

      title: "SEO Content Writer",

      arabicTitle: "كاتب محتوى متوافق مع محركات البحث",

      intro:
        "ملف متخصص يجمع مصادر التعلم والأدوات والمراجع والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء لتطوير مهارات كتابة المحتوى وتحسين ظهوره في محركات البحث.",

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
        "يعمل على البحث والتخطيط وكتابة وتحسين المحتوى بما يتوافق مع احتياجات الجمهور ونية البحث ومتطلبات تحسين محركات البحث. يتولى إعداد المقالات وصفحات المنتجات والتصنيفات وصفحات الهبوط، وتحسين العناوين والوصف والروابط الداخلية، وتحليل أداء المحتوى وتطويره لزيادة الظهور العضوي وتحقيق أهداف النشاط التجاري.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "البحث عن الكلمات المفتاحية وتحليلها",

        "فهم Search Intent وتحليل نتائج البحث",

        "إعداد Content Briefs وخطط المحتوى",

        "كتابة مقالات SEO متوافقة مع احتياجات الجمهور",

        "تحسين On-Page SEO والعناوين والأوصاف",

        "إنشاء Topic Clusters وPillar Pages",

        "تحليل محتوى المنافسين واكتشاف Content Gaps",

        "تحسين المحتوى القديم وتحديث المقالات",

        "كتابة محتوى المتاجر الإلكترونية ووصف المنتجات",

        "تحسين Internal Linking والربط بين الصفحات",

        "تطوير المحتوى العربي والإنجليزي والأسواق المحلية",

        "تحليل أداء المحتوى والزيارات العضوية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة ليوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية وخبراء SEO ومجتمعات كتابة المحتوى وتحسين محركات البحث.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة SEO Content Writer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لكاتب محتوى SEO حسب مستوى الخبرة، بداية من البحث عن الكلمات المفتاحية وكتابة المقالات وحتى إدارة استراتيجية المحتوى وتحليل الأداء.",

      junior: "Junior SEO Content Writer",

      senior: "Senior SEO Content Writer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة والأدوات والمشروعات التطبيقية ومشكلات المحتوى وحلولها ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Marketing & Growth / SEO Content Writing",

      level: "ROLE PROFILE",

      title: "SEO Content Writer",

      arabicTitle: "Search Engine Optimization Content Writer",

      intro:
        "A professional resource library covering learning materials, SEO tools, practical projects, troubleshooting guides, and performance metrics to develop content writing skills and improve organic search visibility.",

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
        "Researches, plans, writes, and optimizes content based on audience needs, search intent, and SEO best practices. Creates blog articles, product descriptions, category pages, and landing pages while optimizing titles, meta descriptions, and internal links. Analyzes content performance and continuously improves organic visibility and business outcomes.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Keyword research and analysis",

        "Search intent analysis and SERP research",

        "SEO content briefs and content planning",

        "SEO blog article writing",

        "On-page SEO and metadata optimization",

        "Topic clusters and pillar page development",

        "Competitor content analysis and content gap research",

        "Content audits and content refresh",

        "E-commerce SEO content and product descriptions",

        "Internal linking optimization",

        "Arabic and English SEO content development",

        "Content performance and organic traffic analysis",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official resources, SEO experts, and professional communities covering content writing and search engine optimization.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an SEO Content Writer",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from keyword research and article writing to content strategy management and performance analysis.",

      junior: "Junior SEO Content Writer",

      senior: "Senior SEO Content Writer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines SEO knowledge, professional tools, practical projects, content troubleshooting, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[SEO Content Writer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-seo-content-writer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[SEO Content Writer] Failed to register profile.");

    return;
  }

  console.info("[SEO Content Writer] Profile registered successfully.");
})();
