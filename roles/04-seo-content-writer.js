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

    tools: [
      {
        id: "tool-1",
        title: "Google Search Console",
        url: "https://search.google.com/search-console/",
        note: "تحليل أداء المحتوى في Google ومتابعة النقرات والظهور والكلمات المفتاحية والصفحات.",
      },
      {
        id: "tool-2",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل سلوك زوار الموقع ومصادر الزيارات وتفاعل المستخدمين والتحويلات.",
      },
      {
        id: "tool-3",
        title: "Google Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "البحث عن الكلمات المفتاحية وتقدير أحجام البحث والاهتمامات المرتبطة بها.",
      },
      {
        id: "tool-4",
        title: "Google Trends",
        url: "https://trends.google.com/",
        note: "تحليل اتجاهات البحث ومقارنة شعبية الموضوعات والكلمات حسب الوقت والمنطقة.",
      },
      {
        id: "tool-5",
        title: "Ahrefs",
        url: "https://ahrefs.com/",
        note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وContent Gap والروابط الخلفية.",
      },
      {
        id: "tool-6",
        title: "Semrush",
        url: "https://www.semrush.com/",
        note: "تحليل الكلمات المفتاحية والمنافسين وأداء المحتوى وإجراء SEO Content Audits.",
      },
      {
        id: "tool-7",
        title: "Ubersuggest",
        url: "https://neilpatel.com/ubersuggest/",
        note: "اكتشاف الكلمات المفتاحية وأفكار المحتوى وتحليل المنافسين.",
      },
      {
        id: "tool-8",
        title: "AnswerThePublic",
        url: "https://answerthepublic.com/",
        note: "اكتشاف الأسئلة والموضوعات التي يبحث عنها الجمهور حول كلمة معينة.",
      },
      {
        id: "tool-9",
        title: "AlsoAsked",
        url: "https://alsoasked.com/",
        note: "اكتشاف الأسئلة المرتبطة بموضوع البحث وفهم العلاقات بين استفسارات المستخدمين.",
      },
      {
        id: "tool-10",
        title: "KeywordTool.io",
        url: "https://keywordtool.io/",
        note: "استخراج اقتراحات الكلمات المفتاحية من محركات البحث والمنصات المختلفة.",
      },
      {
        id: "tool-11",
        title: "Surfer",
        url: "https://surferseo.com/",
        note: "تحليل المحتوى المنافس وتقديم توصيات لتحسين بنية المقال وتغطيته الموضوعية.",
      },
      {
        id: "tool-12",
        title: "Frase",
        url: "https://www.frase.io/",
        note: "البحث عن الموضوعات وتحليل صفحات نتائج البحث وإنشاء Content Briefs.",
      },
      {
        id: "tool-13",
        title: "Clearscope",
        url: "https://www.clearscope.io/",
        note: "تحسين المحتوى من خلال تحليل الموضوعات والمصطلحات المرتبطة بموضوع المقال.",
      },
      {
        id: "tool-14",
        title: "Yoast SEO",
        url: "https://yoast.com/wordpress/plugins/seo/",
        note: "مراجعة عناصر SEO الأساسية وقابلية القراءة وتحسين إعدادات المقالات على WordPress.",
      },
      {
        id: "tool-15",
        title: "Rank Math",
        url: "https://rankmath.com/",
        note: "إدارة إعدادات SEO وتحسين المقالات والبيانات المنظمة داخل WordPress.",
      },
      {
        id: "tool-16",
        title: "Grammarly",
        url: "https://www.grammarly.com/",
        note: "مراجعة القواعد والإملاء والأسلوب ووضوح الكتابة باللغة الإنجليزية.",
      },
      {
        id: "tool-17",
        title: "Hemingway Editor",
        url: "https://hemingwayapp.com/",
        note: "تحسين وضوح النصوص وتقليل الجمل المعقدة وتحسين سهولة القراءة.",
      },
      {
        id: "tool-18",
        title: "LanguageTool",
        url: "https://languagetool.org/",
        note: "مراجعة الأخطاء اللغوية والإملائية والنحوية في عدة لغات.",
      },
      {
        id: "tool-19",
        title: "Google Docs",
        url: "https://docs.google.com/",
        note: "كتابة المقالات وإعداد Content Briefs ومراجعة النصوص والتعاون مع فريق المحتوى.",
      },
      {
        id: "tool-20",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم Content Calendar وتخطيط المقالات وإدارة قواعد بيانات المحتوى.",
      },
      {
        id: "tool-21",
        title: "Trello",
        url: "https://trello.com/",
        note: "إدارة مهام الكتابة ومراحل إعداد المقالات ومتابعة مواعيد التسليم.",
      },
      {
        id: "tool-22",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "المساعدة في البحث وتوليد الأفكار وبناء Outlines وتحليل الأسئلة ومراجعة المسودات مع ضرورة التحقق من المعلومات.",
      },
      {
        id: "tool-23",
        title: "Google Gemini",
        url: "https://gemini.google.com/",
        note: "المساعدة في البحث وتطوير أفكار المحتوى وتنظيم المعلومات وتحليل الموضوعات.",
      },
      {
        id: "tool-24",
        title: "Claude",
        url: "https://claude.ai/",
        note: "المساعدة في تحليل المستندات الطويلة وتطوير المسودات وتحسين بنية المقالات.",
      },
      {
        id: "tool-25",
        title: "WordPress",
        url: "https://wordpress.org/",
        note: "إدارة المقالات والصفحات والتصنيفات ونشر محتوى الموقع.",
      },
      {
        id: "tool-26",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "تنظيم Keyword Research وKeyword Mapping ومتابعة المقالات وأداء المحتوى.",
      },
      {
        id: "tool-27",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحات تقارير لمتابعة أداء المقالات والكلمات المفتاحية والزيارات العضوية.",
      },
      {
        id: "tool-28",
        title: "Screaming Frog SEO Spider",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "فحص عناوين المقالات وMeta Descriptions وHeadings والروابط الداخلية والصور.",
      },
      {
        id: "tool-29",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "إنشاء الصور والرسوم التوضيحية والعناصر البصرية الداعمة للمقالات.",
      },
      {
        id: "tool-30",
        title: "Copyscape",
        url: "https://www.copyscape.com/",
        note: "المساعدة في اكتشاف المحتوى المتشابه أو المنسوخ عبر الإنترنت.",
      },
      {
        id: "tool-31",
        title: "Originality.ai",
        url: "https://originality.ai/",
        note: "أدوات مساعدة لمراجعة أصالة المحتوى والتشابه، مع ضرورة عدم الاعتماد على كواشف AI وحدها للحكم على جودة النص.",
      },
      {
        id: "tool-32",
        title: "Exploding Topics",
        url: "https://explodingtopics.com/",
        note: "اكتشاف الموضوعات والاتجاهات الصاعدة التي يمكن تطويرها إلى أفكار محتوى.",
      },
      {
        id: "tool-33",
        title: "BuzzSumo",
        url: "https://buzzsumo.com/",
        note: "اكتشاف المحتوى الرائج وتحليل الموضوعات والتفاعل مع المحتوى المنشور.",
      },
      {
        id: "tool-34",
        title: "AlsoAsked",
        url: "https://alsoasked.com/",
        note: "تحليل الأسئلة المرتبطة بموضوع معين واستخدامها في تخطيط المقالات والأسئلة الشائعة.",
      },
    ],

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
