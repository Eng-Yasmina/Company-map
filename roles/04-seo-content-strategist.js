(() => {
  "use strict";
  /* =========================================================
   * SEO Content Strategist 
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "youtube-1",
          title: "Ahrefs",
          url: "https://www.youtube.com/@AhrefsCom",
          note: "شروحات SEO وKeyword Research وContent Strategy وتحليل المنافسين.",
        },

        {
          id: "youtube-2",
          title: "Semrush",
          url: "https://www.youtube.com/@semrush",
          note: "استراتيجيات المحتوى وتحسين الظهور وتحليل الكلمات المفتاحية وأداء المحتوى.",
        },

        {
          id: "youtube-3",
          title: "Google Search Central",
          url: "https://www.youtube.com/@GoogleSearchCentral",
          note: "المصدر الرسمي لفهم أنظمة Google Search وإرشادات المحتوى والفهرسة.",
        },

        {
          id: "youtube-4",
          title: "Surfer",
          url: "https://www.youtube.com/@SurferSEO",
          note: "تحسين المحتوى وتحليل صفحات نتائج البحث وContent Optimization.",
        },

        {
          id: "youtube-5",
          title: "Income School",
          url: "https://www.youtube.com/@IncomeSchool",
          note: "التخطيط للمحتوى وبناء المواقع القائمة على المحتوى واستهداف الجمهور.",
        },

        {
          id: "youtube-6",
          title: "Matt Diggity",
          url: "https://www.youtube.com/@MattDiggity",
          note: "موضوعات متقدمة في SEO وتحليل استراتيجيات المحتوى والمنافسة.",
        },

        {
          id: "youtube-7",
          title: "HubSpot Marketing",
          url: "https://www.youtube.com/@HubSpotMarketing",
          note: "Content Marketing وBuyer Persona وMarketing Funnel واستراتيجيات جذب العملاء.",
        },

        {
          id: "youtube-8",
          title: "Semrush Academy",
          url: "https://www.youtube.com/@Semrush",
          note: "مواد تعليمية حول البحث عن الكلمات المفتاحية والتخطيط للمحتوى وتحسينه.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Ahrefs",
          url: "https://www.facebook.com/Ahrefs",
          note: "متابعة أحدث المقالات والنصائح المتعلقة بالبحث العضوي وتحسين المحتوى.",
        },

        {
          id: "facebook-2",
          title: "Semrush",
          url: "https://www.facebook.com/SEMrush",
          note: "محتوى عن SEO وContent Marketing وتحليل المنافسين.",
        },

        {
          id: "facebook-3",
          title: "Content Marketing Institute",
          url: "https://www.facebook.com/CMIContent",
          note: "أفكار واستراتيجيات إدارة المحتوى وتسويقه وقياس نتائجه.",
        },

        {
          id: "facebook-4",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot",
          note: "التسويق بالمحتوى وفهم العملاء واستراتيجيات جذب الجمهور.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Ahrefs",
          url: "https://www.instagram.com/ahrefs/",
          note: "نصائح سريعة عن SEO والبحث عن الكلمات وتحسين المحتوى.",
        },

        {
          id: "instagram-2",
          title: "Semrush",
          url: "https://www.instagram.com/semrush/",
          note: "محتوى تعليمي حول SEO وContent Marketing والتسويق الرقمي.",
        },

        {
          id: "instagram-3",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "استراتيجيات المحتوى والتسويق وفهم سلوك الجمهور.",
        },

        {
          id: "instagram-4",
          title: "Content Marketing Institute",
          url: "https://www.instagram.com/contentmarketing/",
          note: "أفكار ومفاهيم متخصصة في صناعة المحتوى وإدارته.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Semrush",
          url: "https://www.tiktok.com/@semrush",
          note: "معلومات مختصرة عن SEO والكلمات المفتاحية واستراتيجيات المحتوى.",
        },

        {
          id: "tiktok-2",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "أفكار التسويق بالمحتوى وبناء العلامة التجارية وفهم العملاء.",
        },
      ],

      communities: [
      {
          id: "community-1",
          title: "Cheatsheet",
          url: "media/seo-content_strategist",
          note: "	تفتكري الخطوات والمصطلحات بسرعة أثناء الشغل.",
        },
        {
          id: "community-2",
          title: "Detailed SOP",
          url: "https://chatgpt.com/c/6b204ada-97b4-83ea-ab01-21ee6c17cd28",
          note: "تعرفي تنفذي كل مهمة خطوة بخطوة.",
        },

        {
          id: "community-3",
          title: "Realistic Workday",
          url: "https://chatgpt.com/c/6b204e59-f660-83ea-917f-18c456ae9a5c",
          note: "	تفهمي ترتيب يوم العمل والتواصل مع الفريق.",
        },

        {
          id: "community-4",
          title: "Practical Exercises",
          url: "https://chatgpt.com/s/t_6b20539dcb4481919590bb6648056f3e",
          note: "	تتدربي على اتخاذ القرارات بنفسك.",
        },

        {
          id: "community-5",
          title: "Case Study",
          url: "https://chatgpt.com/c/6b204f37-5d5c-83e9-849f-b1d710d78de4",
          note: "مناقشة مشكلات البحث والفهرسة والمحتوى مع مجتمع مشرفي المواقع.",
        },

        {
          id: "community-6",
          title: "Decision-Making Playbook",
          url: "https://chatgpt.com/s/t_6b2054228bf0819186b975c29d1f729b",
          note: "هيعلمك تتصرفي لما البيانات تكون متناقضة، أو العميل يطلب حاجة مش مناسبة، أو تكتشفي مشكلة مش عارفة سببها.",
        },
        {
          id: "community-7",
          title: "Blueprint",
          url: "https://chatgpt.com/c/6b20f638-b490-83e8-a666-9b7d2e3367fe",
          note: "tabs in each tool",
        },
        {
          id: "community-8",
          title: "Files Prompt",
          url: "https://chatgpt.com/c/6b2104a2-c200-83e9-967e-ced13a3fd1b0",
          note: "tabs in each tool",
        },
        {
          id: "community-9",
          title: "TRAINING PROMPT",
          url: "https://chatgpt.com/c/6b2050b8-69e4-83ea-a8b0-3202c9368492",
          note: "هيعلمك تتصرفي لما البيانات تكون متناقضة، أو العميل يطلب حاجة مش مناسبة، أو تكتشفي مشكلة مش عارفة سببها.",
        },
        {
          id: "community-10",
          title: "Simulation PROMPT",
          url: "https://chatgpt.com/c/6b200c83-9864-83e8-9773-7263d3699881",
          note: "tdvdm dml ulg",
        },
        {
          id: "community-11",
          title: "r/SEO",
          url: "https://www.reddit.com/r/SEO/",
          note: "مناقشات وتجارب عملية حول SEO ومشكلات المحتوى وتحسين الظهور.",
        },
        {
          id: "community-12",
          title: "r/SEO",
          url: "https://www.reddit.com/r/SEO/",
          note: "مناقشات وتجارب عملية حول SEO ومشكلات المحتوى وتحسين الظهور.",
        },

        {
          id: "community-13",
          title: "r/ContentMarketing",
          url: "https://www.reddit.com/r/ContentMarketing/",
          note: "مجتمع متخصص في صناعة المحتوى واستراتيجيات التسويق بالمحتوى.",
        },

        {
          id: "community-14",
          title: "r/Blogging",
          url: "https://www.reddit.com/r/Blogging/",
          note: "تجارب في إدارة المدونات وبناء المحتوى وتحقيق الزيارات.",
        },

        {
          id: "community-15",
          title: "Google Search Central Community",
          url: "https://support.google.com/webmasters/community",
          note: "مناقشة مشكلات البحث والفهرسة والمحتوى مع مجتمع مشرفي المواقع.",
        },

        {
          id: "community-16",
          title: "Content Marketing Institute",
          url: "https://contentmarketinginstitute.com/",
          note: "مقالات وأبحاث ومراجع متخصصة في استراتيجيات المحتوى.",
        },
      ],
    },
    /* -------------------------------------------------------
     * KNOWLEDGE
     * المعرفة والمفاهيم والاستراتيجيات
     * ----------------------------------------------------- */

    knowledge: [
      /* =====================================================
       * 1. SEO CONTENT STRATEGY
       * أساسيات استراتيجية المحتوى
       * =================================================== */

      {
        id: "knowledge-1",
        title: "SEO Content Strategy",
        url: "https://ahrefs.com/blog/seo-content/",
        note: "تطوير استراتيجية محتوى متكاملة ترتبط بالجمهور المستهدف والكلمات المفتاحية ونية البحث والأهداف التجارية.",
      },

      {
        id: "knowledge-2",
        title: "People-First Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إنشاء محتوى يقدم قيمة حقيقية للمستخدم ويجيب عن احتياجاته بدلاً من إنتاج محتوى هدفه الأساسي التلاعب بترتيب البحث.",
      },

      {
        id: "knowledge-3",
        title: "Search Intent",
        url: "https://ahrefs.com/blog/search-intent/",
        note: "تحليل نية البحث وتصنيفها إلى Informational وNavigational وCommercial وTransactional وتحديد نوع المحتوى المناسب.",
      },

      {
        id: "knowledge-4",
        title: "Customer Journey",
        url: "https://www.thinkwithgoogle.com/",
        note: "ربط المحتوى بمراحل رحلة العميل من الوعي بالمشكلة إلى البحث والمقارنة واتخاذ قرار الشراء والاحتفاظ بالعميل.",
      },

      {
        id: "knowledge-5",
        title: "Content Marketing Strategy",
        url: "https://contentmarketinginstitute.com/",
        note: "بناء استراتيجية محتوى مرتبطة بالأهداف التسويقية والتجارية وتحديد الجمهور والرسائل والقنوات وأنواع المحتوى.",
      },

      /* =====================================================
       * 2. KEYWORD RESEARCH
       * البحث عن الكلمات المفتاحية
       * =================================================== */

      {
        id: "knowledge-6",
        title: "Keyword Research",
        url: "https://ahrefs.com/blog/keyword-research/",
        note: "اكتشاف الكلمات المفتاحية وتحليل حجم البحث والمنافسة ومدى ارتباطها بالخدمات والمنتجات.",
      },

      {
        id: "knowledge-7",
        title: "Search Volume",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "تحليل متوسط عمليات البحث الشهرية مع مراعاة الدولة واللغة والموسمية، وفهم أن الأرقام تقديرية.",
      },

      {
        id: "knowledge-8",
        title: "Keyword Difficulty",
        url: "https://ahrefs.com/blog/keyword-difficulty/",
        note: "تقييم صعوبة المنافسة على الكلمات المفتاحية ومراجعة قوة الصفحات المنافسة والنتائج الفعلية.",
      },

      {
        id: "knowledge-9",
        title: "Long-Tail Keywords",
        url: "https://ahrefs.com/blog/long-tail-keywords/",
        note: "استهداف العبارات الطويلة التي تعبر عن احتياجات محددة وتساعد على جذب زيارات أكثر تأهيلاً.",
      },

      {
        id: "knowledge-10",
        title: "Keyword Clustering",
        url: "https://www.semrush.com/blog/keyword-clustering/",
        note: "تجميع الكلمات المفتاحية حسب التشابه الدلالي ونية البحث ونتائج Google لتحديد الصفحات المناسبة.",
      },

      {
        id: "knowledge-11",
        title: "Keyword Mapping",
        url: "https://ahrefs.com/blog/keyword-mapping/",
        note: "توزيع الكلمات المفتاحية على صفحات الموقع وتحديد Primary Keyword وSecondary Keywords.",
      },

      {
        id: "knowledge-12",
        title: "Keyword Cannibalization",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "اكتشاف الصفحات التي تتنافس على نفس نية البحث ومعالجة التداخل عن طريق إعادة توزيع الكلمات أو دمج الصفحات عند الحاجة.",
      },

      {
        id: "knowledge-13",
        title: "Semantic SEO",
        url: "https://ahrefs.com/blog/semantic-seo/",
        note: "فهم العلاقات الدلالية بين الموضوعات والمفاهيم والكيانات وإنشاء محتوى شامل ومترابط دون حشو الكلمات.",
      },

      {
        id: "knowledge-14",
        title: "Keyword Trends",
        url: "https://trends.google.com/trends/",
        note: "تحليل اتجاهات البحث وتغير الطلب على الموضوعات والمصطلحات خلال الفترات المختلفة.",
      },

      /* =====================================================
       * 3. TOPICAL AUTHORITY & CONTENT ARCHITECTURE
       * السلطة الموضوعية وهيكلة المحتوى
       * =================================================== */

      {
        id: "knowledge-15",
        title: "Topical Authority",
        url: "https://ahrefs.com/blog/topical-authority/",
        note: "تطوير تغطية موضوعية متكاملة لمجال معين من خلال محتوى مفيد ومتخصص ومترابط.",
      },

      {
        id: "knowledge-16",
        title: "Topic Clusters",
        url: "https://blog.hubspot.com/marketing/topic-clusters-seo",
        note: "تنظيم المحتوى في مجموعات تتكون من Pillar Page وصفحات فرعية Supporting Content وروابط داخلية.",
      },

      {
        id: "knowledge-17",
        title: "Pillar Page Strategy",
        url: "https://blog.hubspot.com/marketing/topic-clusters-seo",
        note: "إنشاء صفحات رئيسية تغطي موضوعاً واسعاً وترتبط بمقالات متخصصة تتناول التفاصيل.",
      },

      {
        id: "knowledge-18",
        title: "Content Silo Structure",
        url: "https://ahrefs.com/blog/website-structure/",
        note: "تنظيم صفحات الموقع في مجموعات موضوعية واضحة تساعد المستخدم ومحركات البحث على فهم بنية الموقع.",
      },

      {
        id: "knowledge-19",
        title: "Content Gap Analysis",
        url: "https://ahrefs.com/blog/content-gap-analysis/",
        note: "اكتشاف الموضوعات والكلمات المفتاحية التي يغطيها المنافسون ولا يغطيها الموقع.",
      },

      {
        id: "knowledge-20",
        title: "Competitor Content Analysis",
        url: "https://www.semrush.com/blog/competitor-analysis/",
        note: "تحليل محتوى المنافسين والصفحات المتصدرة وأنواع المحتوى والموضوعات التي تحقق نتائج.",
      },

      /* =====================================================
       * 4. CONTENT TYPES & FORMATS
       * أنواع المحتوى
       * =================================================== */

      {
        id: "knowledge-21",
        title: "Blog Posts & Articles",
        url: "https://ahrefs.com/blog/blog-post-templates/",
        note: "تخطيط المقالات التعليمية والإرشادية والتحليلية والمقارنة حسب نية البحث.",
      },

      {
        id: "knowledge-22",
        title: "Landing Page Content",
        url: "https://unbounce.com/landing-page/",
        note: "كتابة محتوى صفحات الهبوط لتوضيح العرض والقيمة والمميزات وتحفيز المستخدم على التحويل.",
      },

      {
        id: "knowledge-23",
        title: "Product Page Content",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "إنشاء محتوى صفحات المنتجات الذي يعرض المواصفات والمميزات والاستخدامات والمعلومات المفيدة للمشتري.",
      },

      {
        id: "knowledge-24",
        title: "Category Page SEO",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين محتوى صفحات التصنيفات لمساعدة المستخدم على استكشاف المنتجات والمقارنة والاختيار.",
      },

      {
        id: "knowledge-25",
        title: "How-to Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إعداد محتوى تعليمي يشرح خطوات تنفيذ مهمة أو حل مشكلة بطريقة عملية واضحة.",
      },

      {
        id: "knowledge-26",
        title: "Comparison & Review Content",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews",
        note: "كتابة مراجعات ومقارنات أصلية توضح معايير الاختيار والمميزات والعيوب والتجربة الفعلية.",
      },

      {
        id: "knowledge-27",
        title: "Evergreen Content",
        url: "https://ahrefs.com/blog/evergreen-content/",
        note: "إنشاء محتوى يحتفظ بقيمته لفترات طويلة مع تحديثه عند تغير المعلومات.",
      },

      {
        id: "knowledge-28",
        title: "Seasonal Content",
        url: "https://trends.google.com/trends/",
        note: "تخطيط المحتوى الموسمي المرتبط برمضان والأعياد والصيف والعودة للمدارس والمناسبات التجارية في مصر.",
      },

      /* =====================================================
       * 5. ON-PAGE CONTENT OPTIMIZATION
       * تحسين المحتوى داخل الصفحات
       * =================================================== */

      {
        id: "knowledge-29",
        title: "On-Page SEO",
        url: "https://ahrefs.com/blog/on-page-seo/",
        note: "تحسين العناوين والمحتوى والروابط الداخلية والصور وبنية الصفحة بما يخدم المستخدم.",
      },

      {
        id: "knowledge-30",
        title: "SEO Title Tags",
        url: "https://developers.google.com/search/docs/appearance/title-link",
        note: "كتابة عناوين فريدة وواضحة تعبر عن موضوع الصفحة وتناسب نية البحث.",
      },

      {
        id: "knowledge-31",
        title: "Meta Descriptions",
        url: "https://developers.google.com/search/docs/appearance/snippet",
        note: "كتابة أوصاف واضحة ومقنعة تلخص محتوى الصفحة، مع العلم أن Google قد يختار مقتطفاً مختلفاً.",
      },

      {
        id: "knowledge-32",
        title: "Heading Structure",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "تنظيم المحتوى باستخدام H1 وH2 وH3 والعناوين الفرعية لتسهيل القراءة وفهم بنية المعلومات.",
      },
    ],
    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Keyword Research",
          year: null,
          url: "",
          note: "البحث عن الكلمات والعبارات التي يستخدمها الجمهور، وتحديد حجم الطلب والمنافسة والفرص التي يمكن استهدافها بالمحتوى.",
        },
        {
          id: "before-2",
          title: "Search Intent Analysis",
          year: null,
          url: "",
          note: "تحليل نية الباحث وراء كل كلمة مفتاحية، وتصنيفها إلى Informational وNavigational وCommercial وTransactional، ثم تحديد نوع المحتوى الذي يحقق احتياجه.",
        },
        {
          id: "before-3",
          title: "Keyword Mapping",
          year: null,
          url: "",
          note: "توزيع الكلمات المفتاحية على صفحات الموقع، وتحديد الكلمة الرئيسية والكلمات المساندة لكل صفحة، لتجنب استهداف أكثر من صفحة لنفس نية البحث.",
        },
        {
          id: "before-4",
          title: "SERP Analysis",
          year: null,
          url: "",
          note: "تحليل صفحات نتائج البحث لفهم أنواع المحتوى المتصدرة، وطول المقالات، والعناوين، والأسئلة الشائعة، والميزات التي تعرضها Google لكل استعلام.",
        },
        {
          id: "before-5",
          title: "Competitor Content Analysis",
          year: null,
          url: "",
          note: "دراسة محتوى المنافسين لمعرفة الموضوعات التي يغطونها، والكلمات التي يستهدفونها، ونقاط القوة والضعف، والفرص التي يمكن تقديم محتوى أفضل فيها.",
        },
        {
          id: "before-6",
          title: "Content Gap Analysis",
          year: null,
          url: "",
          note: "اكتشاف الموضوعات والكلمات المفتاحية التي يبحث عنها الجمهور ولا يغطيها الموقع بشكل كافٍ، ومقارنتها بتغطية المنافسين لتحديد فرص المحتوى الجديدة.",
        },
        {
          id: "before-7",
          title: "Topical Authority Strategy",
          year: null,
          url: "",
          note: "بناء خطة تغطي موضوعًا رئيسيًا ومجموعاته الفرعية بصورة مترابطة، بدل نشر مقالات منفصلة لا تخدم استراتيجية موضوعية واضحة.",
        },
        {
          id: "before-8",
          title: "Topic Clustering",
          year: null,
          url: "",
          note: "تجميع الموضوعات والكلمات المفتاحية المتقاربة في مجموعات، وربط المقالات بصفحات رئيسية Pillar Pages لبناء هيكل محتوى منظم.",
        },
        {
          id: "before-9",
          title: "Content Strategy & Editorial Planning",
          year: null,
          url: "",
          note: "تحديد أهداف المحتوى والجمهور والموضوعات وأنواع الصفحات والأولويات، ثم بناء خطة تحريرية تحدد ما سيتم إنتاجه ومتى ولماذا.",
        },
        {
          id: "before-10",
          title: "Content Brief Development",
          year: null,
          url: "",
          note: "إعداد تعليمات تفصيلية للكاتب تشمل هدف المقال، والجمهور، ونية البحث، والكلمة الرئيسية، والعناوين المقترحة، والأسئلة التي يجب الإجابة عنها والمصادر المطلوبة.",
        },
        {
          id: "before-11",
          title: "E-E-A-T Content Evaluation",
          year: null,
          url: "",
          note: "تقييم مدى ظهور الخبرة والتجربة والمعرفة والموثوقية في المحتوى، والتأكد من وضوح المصادر ودقة المعلومات ومؤهلات الكاتب عند الحاجة.",
        },
        {
          id: "before-12",
          title: "Content Quality & Editorial Review",
          year: null,
          url: "",
          note: "مراجعة دقة المعلومات وجودة الكتابة ووضوح الإجابة وملاءمة المحتوى للجمهور، والتأكد من أنه يقدم قيمة فعلية بدل تكرار ما تقوله الصفحات المنافسة.",
        },
        {
          id: "before-13",
          title: "Content Architecture",
          year: null,
          url: "",
          note: "تخطيط هيكل صفحات الموقع والتصنيفات والعلاقات بين الموضوعات، بحيث يستطيع المستخدم ومحرك البحث فهم تنظيم المحتوى والتنقل بين صفحاته.",
        },
        {
          id: "before-14",
          title: "Internal Linking Strategy",
          year: null,
          url: "",
          note: "تخطيط الروابط الداخلية بين المقالات والصفحات ذات الصلة، باستخدام Anchor Text واضح يساعد المستخدم ومحركات البحث على اكتشاف المحتوى المرتبط.",
        },
        {
          id: "before-15",
          title: "Content Refresh & Decay Analysis",
          year: null,
          url: "",
          note: "مراجعة المقالات القديمة التي تراجعت زياراتها أو فقدت دقتها، وتحديد ما يحتاج إلى تحديث أو إعادة تنظيم أو دمج أو حذف.",
        },
        {
          id: "before-16",
          title: "Keyword Cannibalization Analysis",
          year: null,
          url: "",
          note: "اكتشاف الصفحات التي تتنافس على نفس الكلمات أو نية البحث، وتحديد ما إذا كان الأنسب إعادة توزيع الاستهداف أو دمج الصفحات أو تعديل المحتوى.",
        },
        {
          id: "before-17",
          title: "Content Performance Analysis",
          year: null,
          url: "",
          note: "تقييم المحتوى باستخدام الظهور والنقرات والزيارات العضوية والتفاعل والتحويلات، وتحديد الصفحات التي تحقق النتائج والصفحات التي تحتاج إلى تحسين.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/microsoft-365/word",
          note: "كتابة وتنسيق المقالات والأدلة والمستندات الطويلة، ومراجعة المسودات باستخدام أدوات التعليقات والتعديلات والتعاون التحريري.",
        },
        {
          id: "tool-2",
          title: "LanguageTool",
          year: 2003,
          url: "https://languagetool.org/",
          note: "مراجعة القواعد والإملاء والأسلوب بعدة لغات، بما فيها العربية بدرجات دعم تختلف حسب الوظائف واللغة.",
        },
        {
          id: "tool-3",
          title: "WordPress",
          year: 2003,
          url: "https://wordpress.org/",
          note: "إدارة المقالات والصفحات والتصنيفات والوسائط، وتنظيم المحتوى ونشره، والتحكم في عناصر SEO من خلال الإعدادات والإضافات المناسبة.",
        },
        {
          id: "tool-4",
          title: "Google Docs",
          year: 2006,
          url: "https://docs.google.com/",
          note: "كتابة المحتوى ومراجعته والتعاون مع الكتاب والمحررين والعملاء، باستخدام التعليقات واقتراح التعديلات وسجل الإصدارات.",
        },
        {
          id: "tool-5",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "إنشاء Keyword Mapping وContent Calendar، وتنظيم الكلمات المفتاحية والصفحات وأولويات المحتوى وتتبع حالة الإنتاج والنتائج.",
        },
        {
          id: "tool-6",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/trends/",
          note: "تحليل الاهتمام بموضوعات البحث ومقارنة الاتجاهات الموسمية والجغرافية، واكتشاف الموضوعات التي يزداد اهتمام الجمهور بها.",
        },
        {
          id: "tool-7",
          title: "Shopify",
          year: 2006,
          url: "https://www.shopify.com/",
          note: "إدارة محتوى المتاجر الإلكترونية وصفحات المنتجات والتصنيفات والمدونات، ومراجعة عناصر SEO المرتبطة بصفحات التجارة الإلكترونية.",
        },
        {
          id: "tool-8",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "اكتشاف الكلمات المفتاحية وتقدير حجم البحث والاتجاهات وتكلفة الإعلانات التقديرية، والاستفادة من البيانات في بناء قائمة الكلمات المستهدفة.",
        },
        {
          id: "tool-9",
          title: "MarketMuse",
          year: 2013,
          url: "https://www.marketmuse.com/",
          note: "تخطيط المحتوى وتحليل الموضوعات والفجوات، وتحديد فرص بناء Topical Authority وتحسين تغطية الموقع لمجالاته الأساسية.",
        },
        {
          id: "tool-10",
          title: "Webflow",
          year: 2013,
          url: "https://webflow.com/",
          note: "إدارة وتصميم المواقع وصفحات المحتوى، والتحكم في العناوين والوصف والروابط وبنية الصفحات وعناصر SEO الأساسية.",
        },
        {
          id: "tool-11",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "تصميم الصور والرسوم التوضيحية والإنفوجرافيك المستخدم في المقالات وصفحات المحتوى، وتجهيز المواد البصرية للمشاركة على المنصات الرقمية.",
        },
        {
          id: "tool-12",
          title: "AnswerThePublic",
          year: 2014,
          url: "https://answerthepublic.com/",
          note: "اكتشاف الأسئلة والعبارات التي يستخدمها الجمهور حول موضوع معين، وتحويلها إلى أفكار مقالات وعناوين وأقسام داخل المحتوى.",
        },
        {
          id: "tool-13",
          title: "BuzzSumo",
          year: 2014,
          url: "https://buzzsumo.com/",
          note: "اكتشاف الموضوعات الرائجة والمحتوى الأكثر انتشارًا، وتحليل أداء المحتوى والمنافسين ومصادر التفاعل والمشاركة.",
        },
        {
          id: "tool-14",
          title: "Keyword Tool",
          year: 2014,
          url: "https://keywordtool.io/",
          note: "اكتشاف اقتراحات الكلمات المفتاحية من محركات البحث والمنصات المختلفة، وتوسيع قوائم الكلمات والعبارات طويلة الذيل.",
        },
        {
          id: "tool-15",
          title: "Ahrefs Keywords Explorer",
          year: 2010,
          url: "https://ahrefs.com/keywords-explorer",
          note: "تحليل الكلمات المفتاحية وحجم البحث وصعوبة المنافسة والكلمات المرتبطة، وتحديد فرص استهداف الموضوعات حسب السوق ومحرك البحث.",
        },
        {
          id: "tool-16",
          title: "Ahrefs Site Explorer",
          year: 2010,
          url: "https://ahrefs.com/site-explorer",
          note: "تحليل المنافسين والكلمات المفتاحية والصفحات الأكثر جذبًا للزيارات والروابط الخارجية، واكتشاف فرص Content Gap.",
        },
        {
          id: "tool-17",
          title: "Yoast SEO",
          year: 2010,
          url: "https://yoast.com/",
          note: "إدارة عناصر SEO الأساسية وتحليل قابلية القراءة والعناوين والوصف وCanonical وXML Sitemaps داخل WordPress.",
        },
        {
          id: "tool-18",
          title: "Screaming Frog SEO Spider",
          year: 2010,
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "فحص الموقع وتحليل عناوين الصفحات والعناوين الفرعية والروابط الداخلية والروابط المعطلة والمحتوى المكرر، واكتشاف مشكلات SEO التقنية.",
        },
        {
          id: "tool-19",
          title: "Semrush Keyword Magic Tool",
          year: 2008,
          url: "https://www.semrush.com/analytics/keywordmagic/",
          note: "البحث عن الكلمات المفتاحية وتجميعها واكتشاف الأسئلة والكلمات طويلة الذيل، وتوسيع فرص استهداف المحتوى.",
        },
        {
          id: "tool-20",
          title: "Semrush Organic Research",
          year: 2008,
          url: "https://www.semrush.com/analytics/organic/",
          note: "تحليل الكلمات العضوية للمنافسين وصفحاتهم وترتيبهم في نتائج البحث، واكتشاف الفرص التي يمكن استهدافها بمحتوى جديد.",
        },
        {
          id: "tool-21",
          title: "Grammarly",
          year: 2009,
          url: "https://www.grammarly.com/",
          note: "مراجعة اللغة الإنجليزية والقواعد والوضوح والأسلوب، وتحسين جودة النصوص قبل النشر.",
        },
        {
          id: "tool-22",
          title: "Hemingway Editor",
          year: 2013,
          url: "https://hemingwayapp.com/",
          note: "تحسين وضوح الكتابة الإنجليزية وتقليل الجمل المعقدة والعبارات التي يصعب قراءتها.",
        },
        {
          id: "tool-23",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل تقديري لحركة المواقع ومصادر الزيارات والمنافسين، واستخدام البيانات لفهم الأسواق والقنوات التي تجذب الجمهور.",
        },
        {
          id: "tool-24",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "إدارة فريق المحتوى وتوزيع المهام ومواعيد التسليم ومتابعة المشروعات وسير العمل بين الكتاب والمحررين والاستراتيجيين.",
        },
        {
          id: "tool-25",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "إدارة مراحل إنتاج المحتوى من الأفكار إلى إعداد الـ Brief والكتابة والمراجعة والنشر، باستخدام Boards وCards.",
        },
        {
          id: "tool-26",
          title: "DeepL",
          year: 2017,
          url: "https://www.deepl.com/",
          note: "المساعدة في الترجمة وصياغة النصوص متعددة اللغات، مع ضرورة مراجعة المعنى والسياق والمصطلحات قبل اعتماد الترجمة.",
        },
        {
          id: "tool-27",
          title: "Frase",
          year: 2017,
          url: "https://www.frase.io/",
          note: "البحث عن الموضوعات وتحليل صفحات نتائج البحث وإعداد Content Brief، ومساعدة فريق المحتوى على تنظيم المقالات وتحسين تغطيتها.",
        },
        {
          id: "tool-28",
          title: "ClickUp",
          year: 2017,
          url: "https://clickup.com/",
          note: "إدارة المشروعات والمهام وسير عمل إنتاج المحتوى، وتنظيم الـ Content Calendar ومتابعة المسؤوليات ومواعيد التسليم.",
        },
        {
          id: "tool-29",
          title: "Surfer SEO",
          year: 2017,
          url: "https://surferseo.com/",
          note: "تحليل صفحات نتائج البحث ومساعدة فرق المحتوى على تحسين بنية المقالات وتغطية الموضوعات والمصطلحات المرتبطة.",
        },
        {
          id: "tool-30",
          title: "Rank Math",
          year: 2018,
          url: "https://rankmath.com/",
          note: "إدارة إعدادات SEO والعناوين والوصف والبيانات المنظمة وXML Sitemap والروابط الأساسية داخل WordPress.",
        },
        {
          id: "tool-31",
          title: "AlsoAsked",
          year: 2019,
          url: "https://alsoasked.com/",
          note: "اكتشاف الأسئلة المرتبطة بموضوع البحث وفهم العلاقات بين احتياجات المستخدمين، واستخدامها في بناء هيكل المقالات ومجموعات المحتوى.",
        },
        {
          id: "tool-32",
          title: "Google Search Console",
          year: 2015,
          url: "https://search.google.com/search-console/",
          note: "قياس أداء المحتوى في نتائج البحث من حيث النقرات والظهور وCTR ومتوسط الترتيب والفهرسة، واكتشاف استعلامات البحث التي تجذب الزيارات.",
        },
        {
          id: "tool-33",
          title: "Clearscope",
          year: 2016,
          url: "https://www.clearscope.io/",
          note: "تحليل الموضوعات والمصطلحات المرتبطة وتقييم تغطية المحتوى، ومساعدة المحررين على التأكد من تناول الجوانب المهمة للموضوع.",
        },
        {
          id: "tool-34",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "إدارة Content Calendar وقواعد بيانات الموضوعات وContent Briefs ومستندات الاستراتيجية، وتنظيم المعرفة والعمليات التحريرية.",
        },
        {
          id: "tool-35",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء لوحات متابعة أداء المحتوى والكلمات والزيارات والتحويلات، وربط بيانات Google Search Console وGoogle Analytics بمصادر أخرى.",
        },
        {
          id: "tool-36",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "التعاون مع فرق التصميم لتطوير عناصر الصفحات والرسوم والتجارب البصرية، ومراجعة نماذج صفحات المحتوى قبل تنفيذها.",
        },
        {
          id: "tool-37",
          title: "Adobe Express",
          year: 2016,
          url: "https://www.adobe.com/express/",
          note: "إنتاج التصميمات والمواد البصرية للمحتوى الرقمي، مثل صور المقالات والإنفوجرافيك والمواد الترويجية.",
        },
        {
          id: "tool-38",
          title: "Contentful",
          year: 2013,
          url: "https://www.contentful.com/",
          note: "إدارة المحتوى عبر نظام Headless CMS، وتنظيم المحتوى ونشره إلى المواقع والتطبيقات والقنوات الرقمية المختلفة.",
        },
        {
          id: "tool-39",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل الزيارات العضوية وسلوك المستخدم والأحداث والتحويلات والإيرادات، وفهم مساهمة المحتوى في تحقيق أهداف الموقع.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل الجمهور والكلمات المفتاحية، وبناء Content Briefs وTopic Clusters، وتطوير المسودات والعناوين، ومراجعة المحتوى وفق معايير الاستراتيجية التحريرية.",
        },
        {
          id: "ai-2",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث الاستكشافي عن الموضوعات والمنافسين والمعلومات المرجعية، والحصول على إجابات مدعومة بروابط المصادر التي يمكن مراجعتها قبل استخدامها في المحتوى.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات والأبحاث الطويلة، واستخراج الأفكار والأنماط، وبناء Content Briefs وتطوير المسودات ومراجعة اتساق المحتوى مع استراتيجية الموقع.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث وتطوير الأفكار وتحليل المعلومات وإعداد المسودات، والاستفادة من التكامل مع خدمات Google بحسب الوظائف المتاحة.",
        },
        {
          id: "ai-5",
          title: "NotebookLM",
          year: 2023,
          url: "https://notebooklm.google.com/",
          note: "تنظيم المصادر والأبحاث وتحليل المستندات وإنشاء ملخصات وإجابات مبنية على المصادر التي يضيفها الاستراتيجي، مع إمكانية الرجوع إلى مواضع المعلومات في المصادر.",
        },
      ],
    },
    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      /* -------------------------------------------------------
       * KEYWORD RESEARCH
       * البحث عن الكلمات المفتاحية
       * ----------------------------------------------------- */

      {
        id: "practice-1",
        title: "Complete Keyword Research Project",
        url: "https://ahrefs.com/keywords-explorer",
        note: "إعداد بحث شامل عن الكلمات المفتاحية لموقع مصري، يتضمن Search Volume وKeyword Difficulty وSearch Intent وCPC والكلمات طويلة الذيل، وتصنيف الفرص حسب الأولوية.",
      },

      {
        id: "practice-2",
        title: "Search Intent Classification",
        url: "https://ahrefs.com/blog/search-intent/",
        note: "جمع 100 كلمة مفتاحية وتصنيفها إلى Informational وNavigational وCommercial وTransactional، ثم تحليل نتائج SERP لتحديد نوع المحتوى المناسب.",
      },

      {
        id: "practice-3",
        title: "Keyword Clustering Project",
        url: "https://www.semrush.com/blog/keyword-clustering/",
        note: "تجميع الكلمات المتشابهة حسب الموضوع ونية البحث ونتائج Google، وتحديد الكلمات التي يمكن استهدافها في صفحة واحدة.",
      },

      {
        id: "practice-4",
        title: "Keyword Mapping for Website",
        url: "https://ahrefs.com/blog/keyword-mapping/",
        note: "إنشاء ملف Excel أو Google Sheets يربط كل URL بالكلمة الرئيسية والكلمات الثانوية ونية البحث ونوع الصفحة.",
      },

      /* -------------------------------------------------------
       * CONTENT STRATEGY
       * استراتيجية المحتوى
       * ----------------------------------------------------- */

      {
        id: "practice-5",
        title: "Build a Complete SEO Content Strategy",
        url: "https://contentmarketinginstitute.com/",
        note: "إنشاء استراتيجية محتوى لمدة 6 أشهر تشمل أهداف العمل والجمهور المستهدف وموضوعات المحتوى والكلمات المفتاحية وأولويات النشر ومؤشرات الأداء.",
      },

      {
        id: "practice-6",
        title: "Build Content Pillars",
        url: "https://ahrefs.com/blog/content-pillars/",
        note: "اختيار 5 محاور محتوى رئيسية لعلامة تجارية، وتحديد الموضوعات الفرعية والأسئلة المرتبطة بكل محور.",
      },

      {
        id: "practice-7",
        title: "Topic Cluster Architecture",
        url: "https://blog.hubspot.com/marketing/topic-clusters-seo",
        note: "إنشاء Pillar Page وربطها بـ 10 إلى 20 صفحة داعمة، مع تصميم Internal Linking Structure منطقي.",
      },

      {
        id: "practice-8",
        title: "Competitor Content Gap Analysis",
        url: "https://ahrefs.com/blog/content-gap-analysis/",
        note: "تحليل 3 إلى 5 منافسين واكتشاف الكلمات والموضوعات التي يغطونها ولا يغطيها الموقع، ثم إعداد قائمة بفرص المحتوى.",
      },

      {
        id: "practice-9",
        title: "Create an Editorial Calendar",
        url: "https://www.notion.com/",
        note: "إنشاء خطة محتوى لمدة 3 أشهر تتضمن الموضوعات والكلمات المفتاحية ونوع المحتوى والمسؤول عن الكتابة وتاريخ المراجعة والنشر.",
      },

      /* -------------------------------------------------------
       * CONTENT BRIEF & PRODUCTION
       * إعداد موجز المحتوى وإنتاجه
       * ----------------------------------------------------- */

      {
        id: "practice-10",
        title: "Create Professional SEO Content Brief",
        url: "https://www.semrush.com/blog/content-brief/",
        note: "إعداد Content Brief لمقال يشمل Primary Keyword وSecondary Keywords وSearch Intent وAudience وCompetitor URLs وHeading Structure وFAQs والمراجع.",
      },

      {
        id: "practice-11",
        title: "Create SEO Article Outline",
        url: "https://docs.google.com/",
        note: "إعداد هيكل مقال احترافي باستخدام H1 وH2 وH3، مع ترتيب المعلومات وفق احتياجات المستخدم وليس مجرد تكرار كلمات المنافسين.",
      },

      {
        id: "practice-12",
        title: "Write an SEO Optimized Article",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "كتابة مقال شامل يقدم معلومات دقيقة وأمثلة عملية ومصادر موثوقة وإجابات واضحة عن أسئلة الجمهور.",
      },

      {
        id: "practice-13",
        title: "Arabic SEO Content Project",
        url: "https://trends.google.com/trends/",
        note: "إعداد استراتيجية محتوى عربية للسوق المصري، مع دراسة اختلاف الكلمات بين العربية الفصحى والعامية المصرية والكلمات الإنجليزية المستخدمة محلياً.",
      },

      {
        id: "practice-14",
        title: "AI-Assisted Content Workflow",
        url: "https://chatgpt.com/",
        note: "بناء Workflow لاستخدام الذكاء الاصطناعي في البحث وتجميع الأفكار وإعداد المسودات، مع التحقق من المعلومات وإضافة الخبرة البشرية والتحرير النهائي.",
      },

      /* -------------------------------------------------------
       * CONTENT OPTIMIZATION
       * تحسين المحتوى
       * ----------------------------------------------------- */

      {
        id: "practice-15",
        title: "On-Page Content Optimization",
        url: "https://ahrefs.com/blog/on-page-seo/",
        note: "تحسين 20 صفحة موجودة بالموقع من حيث Title وMeta Description وHeadings والمحتوى والروابط الداخلية والصور.",
      },

      {
        id: "practice-16",
        title: "Content Refresh Project",
        url: "https://ahrefs.com/blog/content-decay/",
        note: "اختيار الصفحات التي تراجع أداؤها خلال آخر 6 إلى 12 شهراً، وتحليل أسباب التراجع وتحديث البيانات والمعلومات والأمثلة.",
      },

      {
        id: "practice-17",
        title: "Internal Linking Optimization",
        url: "https://ahrefs.com/blog/internal-links/",
        note: "مراجعة الروابط الداخلية وتحديد الصفحات اليتيمة والصفحات المهمة التي تحتاج إلى روابط داخلية إضافية.",
      },

      {
        id: "practice-18",
        title: "Content Cannibalization Audit",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "اكتشاف الصفحات المتنافسة على نفس نية البحث وتحليل إمكانية دمجها أو إعادة توجيهها أو إعادة تحديد استهدافها.",
      },

      {
        id: "practice-19",
        title: "Content Audit Project",
        url: "https://ahrefs.com/blog/content-audit/",
        note: "مراجعة 100 URL وتصنيفها إلى Keep وUpdate وMerge وRedirect وRemove بناءً على الأداء والجودة والقيمة التجارية.",
      },

      /* -------------------------------------------------------
       * E-COMMERCE CONTENT
       * محتوى المتاجر الإلكترونية
       * ----------------------------------------------------- */

      {
        id: "practice-20",
        title: "E-commerce Category Content Strategy",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "إعداد استراتيجية محتوى لتصنيفات متجر إلكتروني، تشمل الكلمات التجارية ووصف التصنيفات والأسئلة الشائعة والربط الداخلي.",
      },

      {
        id: "practice-21",
        title: "Product Page SEO Content",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews",
        note: "تحسين صفحات المنتجات من خلال وصف أصلي ومواصفات دقيقة ومقارنات ومعلومات تساعد العميل على اتخاذ قرار الشراء.",
      },

      {
        id: "practice-22",
        title: "Product Comparison Content",
        url: "https://ahrefs.com/blog/",
        note: "إنشاء صفحات مقارنة بين المنتجات تستهدف الكلمات التجارية وتوضح الفروق والمميزات والعيوب وحالات الاستخدام.",
      },

      /* -------------------------------------------------------
       * CONTENT ANALYTICS
       * تحليل أداء المحتوى
       * ----------------------------------------------------- */

      {
        id: "practice-23",
        title: "Google Search Console Content Analysis",
        url: "https://search.google.com/search-console/",
        note: "تحليل أداء الصفحات والكلمات المفتاحية من خلال Clicks وImpressions وCTR وAverage Position، واكتشاف فرص التحسين.",
      },

      {
        id: "practice-24",
        title: "GA4 Organic Content Performance",
        url: "https://analytics.google.com/",
        note: "تحليل أداء المحتوى من حيث Organic Sessions وEngagement وKey Events وLeads وPurchases.",
      },

      {
        id: "practice-25",
        title: "Build SEO Content Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboard تجمع بيانات Google Search Console وGoogle Analytics لعرض أداء المحتوى شهرياً.",
      },

      {
        id: "practice-26",
        title: "Content ROI Analysis",
        url: "https://contentmarketinginstitute.com/",
        note: "حساب تكلفة إنتاج المحتوى ومقارنة العائد الناتج عن العملاء والمبيعات والتفاعل مع تكلفة الإنتاج والتوزيع.",
      },

      /* -------------------------------------------------------
       * PORTFOLIO PROJECTS
       * مشروعات ملف الأعمال
       * ----------------------------------------------------- */

      {
        id: "practice-27",
        title: "Complete SEO Content Strategy Portfolio",
        url: "https://www.notion.com/",
        note: "إنشاء Case Study كاملة لموقع افتراضي أو حقيقي تشمل تحليل السوق والمنافسين والكلمات المفتاحية وTopic Clusters وخطة المحتوى وContent Briefs ونتائج الأداء.",
      },

      {
        id: "practice-28",
        title: "6-Month Content Growth Project",
        url: "https://lookerstudio.google.com/",
        note: "إعداد مشروع يوضح خطة نمو المحتوى خلال 6 أشهر، مع أهداف قابلة للقياس وتقارير شهرية ومقارنة النتائج الفعلية بالمستهدفات.",
      },

      {
        id: "practice-29",
        title: "Egyptian Market Content Strategy",
        url: "https://trends.google.com/trends/",
        note: "إنشاء استراتيجية لموقع يستهدف مصر في قطاع مثل العقارات أو التعليم أو التجارة الإلكترونية أو الخدمات الطبية، مع مراعاة الطلب الموسمي وسلوك الباحث المصري.",
      },
    ],
    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      /* KEYWORD RESEARCH PROBLEMS */

      {
        id: "troubleshooting-1",
        title: "استهداف كلمات مفتاحية بدون Search Demand",
        url: "https://trends.google.com/trends/",
        note: "مراجعة حجم البحث والاتجاهات التاريخية ومقارنة الكلمات البديلة، والتأكد من وجود طلب حقيقي قبل إنتاج المحتوى.",
      },

      {
        id: "troubleshooting-2",
        title: "اختيار كلمات مفتاحية شديدة المنافسة",
        url: "https://ahrefs.com/keywords-explorer",
        note: "البحث عن Long-tail Keywords والكلمات الأقل منافسة، وتقييم قوة الصفحات المتصدرة واختيار فرص تناسب قوة الموقع.",
      },

      {
        id: "troubleshooting-3",
        title: "عدم توافق Search Intent",
        url: "https://ahrefs.com/blog/search-intent/",
        note: "تحليل نتائج البحث وتحديد نوع المحتوى الذي يتوقعه المستخدم، ثم تعديل شكل الصفحة ومحتواها بما يتناسب مع نية البحث.",
      },

      {
        id: "troubleshooting-4",
        title: "Keyword Cannibalization",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "اكتشاف الصفحات المتنافسة على نفس نية البحث، وإعادة توزيع الكلمات أو دمج الصفحات أو إعادة توجيهها عند وجود مبرر.",
      },

      {
        id: "troubleshooting-5",
        title: "ضعف Keyword Mapping",
        url: "https://ahrefs.com/blog/keyword-mapping/",
        note: "ربط كل مجموعة كلمات بالصفحة الأنسب، وتحديد Primary Keyword وSecondary Keywords ومنع التداخل بين الصفحات.",
      },

      /* CONTENT QUALITY PROBLEMS */

      {
        id: "troubleshooting-6",
        title: "Thin Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تحسين المحتوى بإضافة معلومات مفيدة وأمثلة وخبرة عملية وإجابات شاملة، أو دمج الصفحات التي لا تقدم قيمة مستقلة.",
      },

      {
        id: "troubleshooting-7",
        title: "Duplicate Content",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "مراجعة الصفحات المتشابهة وتحديد النسخة الأساسية Canonical ومعالجة التكرار الناتج عن نظام إدارة المحتوى.",
      },

      {
        id: "troubleshooting-8",
        title: "ضعف جودة المحتوى العربي",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة الصياغة العربية وتجنب الترجمة الحرفية، واستخدام المصطلحات المناسبة للجمهور وإضافة أمثلة محلية.",
      },

      {
        id: "troubleshooting-9",
        title: "محتوى AI منخفض الجودة",
        url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
        note: "مراجعة المحتوى المولد بالذكاء الاصطناعي والتحقق من المعلومات وإضافة الخبرة البشرية والتحرير والمصادر الموثوقة.",
      },

      {
        id: "troubleshooting-10",
        title: "ضعف E-E-A-T",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تحسين إشارات الخبرة والتخصص والمصداقية، وإظهار المؤلفين والمراجعين والمصادر والخبرة الواقعية عند الحاجة.",
      },

      /* CONTENT STRUCTURE PROBLEMS */

      {
        id: "troubleshooting-11",
        title: "ضعف Topic Cluster Structure",
        url: "https://blog.hubspot.com/marketing/topic-clusters-seo",
        note: "إعادة تنظيم المحتوى حول Pillar Pages وSupporting Articles، وربط الصفحات ذات الصلة ببنية واضحة.",
      },

      {
        id: "troubleshooting-12",
        title: "ضعف Internal Linking",
        url: "https://ahrefs.com/blog/internal-links/",
        note: "مراجعة الروابط الداخلية والصفحات اليتيمة وإضافة روابط سياقية تساعد المستخدم ومحركات البحث على اكتشاف الصفحات المهمة.",
      },

      {
        id: "troubleshooting-13",
        title: "ضعف Topical Coverage",
        url: "https://ahrefs.com/blog/content-gap-analysis/",
        note: "إجراء Content Gap Analysis واكتشاف الموضوعات والأسئلة الفرعية غير المغطاة وإضافتها إلى خطة المحتوى.",
      },

      {
        id: "troubleshooting-14",
        title: "تكرار الموضوعات في Content Calendar",
        url: "https://www.notion.com/",
        note: "مراجعة قاعدة بيانات المحتوى والكلمات المستهدفة قبل اعتماد الموضوعات الجديدة وتحديد وظيفة كل صفحة.",
      },

      /* CONTENT PERFORMANCE PROBLEMS */

      {
        id: "troubleshooting-15",
        title: "انخفاض Organic Traffic",
        url: "https://search.google.com/search-console/",
        note: "مقارنة الأداء بالفترات السابقة وتحليل الصفحات والكلمات التي فقدت الزيارات وفحص الموسمية والمنافسة وتحديثات Google.",
      },

      {
        id: "troubleshooting-16",
        title: "ارتفاع Impressions دون زيادة Clicks",
        url: "https://search.google.com/search-console/",
        note: "تحليل الكلمات التي تحقق ظهوراً مرتفعاً ونقرات منخفضة، ومراجعة CTR والعناوين ونية البحث ومتوسط الترتيب.",
      },

      {
        id: "troubleshooting-17",
        title: "انخفاض Organic CTR",
        url: "https://developers.google.com/search/docs/appearance/title-link",
        note: "تحسين عناوين الصفحات والوصف عند الحاجة، ومراجعة توافق الرسالة مع نية الباحث والمنافسين وعناصر نتائج البحث.",
      },

      {
        id: "troubleshooting-18",
        title: "تراجع ترتيب الصفحات",
        url: "https://search.google.com/search-console/",
        note: "مراجعة تغيرات SERP والمحتوى المنافس وحداثة المعلومات وجودة الصفحة والروابط الداخلية، مع فحص المشكلات التقنية بالتعاون مع Technical SEO.",
      },

      {
        id: "troubleshooting-19",
        title: "Content Decay",
        url: "https://ahrefs.com/blog/content-decay/",
        note: "تحديد المقالات التي تراجع أداؤها، ومراجعة البيانات القديمة والمعلومات الناقصة وتحديث المحتوى وفق احتياجات البحث الحالية.",
      },

      {
        id: "troubleshooting-20",
        title: "ضعف Content Engagement",
        url: "https://analytics.google.com/",
        note: "تحليل تفاعل المستخدم مع المحتوى وتحسين سهولة القراءة وترتيب المعلومات والروابط الداخلية وتجربة الصفحة.",
      },

      /* CONVERSION PROBLEMS */

      {
        id: "troubleshooting-21",
        title: "Organic Traffic دون Leads",
        url: "https://analytics.google.com/",
        note: "مراجعة نية الكلمات ومدى ارتباط المحتوى بالخدمة أو المنتج وتحسين CTA والربط بصفحات التحويل.",
      },

      {
        id: "troubleshooting-22",
        title: "ضعف Conversion Rate",
        url: "https://analytics.google.com/",
        note: "تحليل رحلة المستخدم والعرض التجاري ونموذج التسجيل ووضوح الرسالة وتنسيق الصفحة مع فريق CRO.",
      },

      {
        id: "troubleshooting-23",
        title: "ضعف Organic Revenue",
        url: "https://analytics.google.com/",
        note: "مراجعة الصفحات التجارية والكلمات ذات نية الشراء والربط بين المحتوى وصفحات المنتجات أو الخدمات وتحليل الإيرادات.",
      },

      /* E-COMMERCE CONTENT PROBLEMS */

      {
        id: "troubleshooting-24",
        title: "ضعف محتوى Category Pages",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين وصف التصنيفات وتوضيح المنتجات والفئات والأسئلة المهمة وإضافة محتوى يساعد المستخدم على الاختيار.",
      },

      {
        id: "troubleshooting-25",
        title: "ضعف Product Descriptions",
        url: "https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews",
        note: "استبدال الأوصاف المكررة بمحتوى أصلي يتضمن المواصفات والمميزات والاستخدامات والفروق بين المنتجات.",
      },

      {
        id: "troubleshooting-26",
        title: "تكرار محتوى صفحات المنتجات",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "مراجعة المنتجات المتشابهة والمتغيرات وإضافة معلومات مفيدة تميز الصفحات وتحديد النسخ الأساسية عند الحاجة.",
      },

      /* EGYPTIAN MARKET PROBLEMS */

      {
        id: "troubleshooting-27",
        title: "اختلاف الكلمات بين العربية والفصحى والعامية المصرية",
        url: "https://trends.google.com/trends/",
        note: "مقارنة المصطلحات المستخدمة فعلياً في مصر، وتحليل الكلمات العربية والإنجليزية والاختلافات في طريقة كتابة المصطلح.",
      },

      {
        id: "troubleshooting-28",
        title: "الموسمية في السوق المصري",
        url: "https://trends.google.com/trends/",
        note: "مراجعة اتجاهات البحث في رمضان والأعياد والصيف والعودة للمدارس والمواسم التجارية، وتعديل تقويم المحتوى وفق الطلب.",
      },

      {
        id: "troubleshooting-29",
        title: "محتوى غير مناسب للجمهور المصري",
        url: "https://developers.google.com/search/docs/specialty/international",
        note: "مراجعة الأسعار والأمثلة والعملات والمصطلحات والسياق المحلي، والتأكد من أن المحتوى يعالج احتياجات المستخدم المصري.",
      },

      {
        id: "troubleshooting-30",
        title: "استهداف مصر بمحتوى غير مخصص للسوق المحلي",
        url: "https://developers.google.com/search/docs/specialty/international",
        note: "مراجعة الاستهداف الجغرافي واللغة والمعلومات المحلية وهيكل الصفحات، والتنسيق مع الفريق التقني عند وجود مشكلات Hreflang أو Localization.",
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
          title: "يوم البحث عن الكلمات المفتاحية",
          url: "https://ahrefs.com/keywords-explorer",
          note: "جمع الكلمات المفتاحية وتحليل Search Volume وKeyword Difficulty وSearch Intent، وتصنيفها داخل Google Sheets.",
        },

        {
          id: "junior-day-2",
          title: "يوم تحليل المنافسين",
          url: "https://www.semrush.com/",
          note: "تحليل 3 إلى 5 منافسين واكتشاف الكلمات والموضوعات التي يستهدفونها، وتجهيز Content Gap Report.",
        },

        {
          id: "junior-day-3",
          title: "يوم إعداد Content Brief",
          url: "https://docs.google.com/",
          note: "تجهيز موجز المقال وتحديد Primary Keyword وSecondary Keywords والجمهور المستهدف وSearch Intent والعناوين والمراجع.",
        },

        {
          id: "junior-day-4",
          title: "يوم مراجعة المقالات الجديدة",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "مراجعة جودة المقالات ودقة المعلومات وترتيب العناوين وتغطية الموضوع والروابط الداخلية قبل النشر.",
        },

        {
          id: "junior-day-5",
          title: "يوم تحديث المحتوى القديم",
          url: "https://search.google.com/search-console/",
          note: "تحديد المقالات التي تحتاج إلى تحديث، ومراجعة المعلومات القديمة والأسئلة الجديدة وتحسين المحتوى.",
        },

        {
          id: "junior-day-6",
          title: "يوم إعداد Content Calendar",
          url: "https://www.notion.com/",
          note: "تنظيم الموضوعات وتحديد الكلمات المفتاحية والأولويات ومواعيد النشر والمسؤول عن كل مهمة.",
        },

        {
          id: "junior-day-7",
          title: "يوم تحليل أداء المحتوى",
          url: "https://search.google.com/search-console/",
          note: "مراجعة Clicks وImpressions وCTR وAverage Position، وتحديد الصفحات التي تحتاج إلى تحسين.",
        },

        {
          id: "junior-day-8",
          title: "يوم تحسين On-Page Content",
          url: "https://ahrefs.com/blog/on-page-seo/",
          note: "تحسين العناوين والوصف والعناوين الفرعية والمحتوى والروابط الداخلية بالتنسيق مع SEO Specialist.",
        },

        {
          id: "junior-day-9",
          title: "يوم تحليل الكلمات المفتاحية للسوق المصري",
          url: "https://trends.google.com/trends/",
          note: "مقارنة الكلمات بالفصحى والعامية المصرية والإنجليزية، ومراجعة الاختلافات الموسمية وسلوك البحث المحلي.",
        },

        {
          id: "junior-day-10",
          title: "يوم تجهيز تقرير المحتوى الأسبوعي",
          url: "https://lookerstudio.google.com/",
          note: "تجميع نتائج المقالات المنشورة وتحديثات المحتوى، وتسجيل الإنجازات والمشكلات والمهام القادمة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "يوم تطوير Content Strategy",
          url: "https://contentmarketinginstitute.com/",
          note: "مراجعة أهداف الشركة وتحليل السوق والجمهور والمنافسين، ووضع استراتيجية محتوى ترتبط بأهداف النمو والمبيعات.",
        },

        {
          id: "senior-day-2",
          title: "يوم بناء Topic Clusters",
          url: "https://ahrefs.com/blog/topic-clusters/",
          note: "تحديد Content Pillars والموضوعات الفرعية والصفحات الأساسية، وبناء خريطة محتوى مترابطة طويلة المدى.",
        },

        {
          id: "senior-day-3",
          title: "يوم إدارة فريق المحتوى",
          url: "https://asana.com/",
          note: "توزيع المهام على الكتاب والمحررين والمصممين، ومراجعة جودة الإنتاج ومواعيد التسليم وحل مشكلات سير العمل.",
        },

        {
          id: "senior-day-4",
          title: "يوم مراجعة Content Performance",
          url: "https://lookerstudio.google.com/",
          note: "تحليل أداء المحتوى من حيث الزيارات العضوية والتحويلات والإيرادات، وتحديد الصفحات والموضوعات الأعلى قيمة.",
        },

        {
          id: "senior-day-5",
          title: "يوم Content Audit شامل",
          url: "https://ahrefs.com/blog/content-audit/",
          note: "مراجعة مكتبة المحتوى وتصنيف الصفحات إلى Keep وUpdate وMerge وRedirect، وفق الجودة والأداء والهدف التجاري.",
        },

        {
          id: "senior-day-6",
          title: "يوم Content Gap Analysis",
          url: "https://ahrefs.com/blog/content-gap-analysis/",
          note: "تحليل المنافسين واكتشاف الفرص غير المستغلة وترتيب الموضوعات الجديدة حسب الطلب والقيمة التجارية والقدرة التنافسية.",
        },

        {
          id: "senior-day-7",
          title: "يوم التخطيط للميزانية والموارد",
          url: "https://www.notion.com/",
          note: "تقدير تكلفة البحث والكتابة والتحرير والتصميم والأدوات، وتحديد الموارد اللازمة لتحقيق خطة المحتوى.",
        },

        {
          id: "senior-day-8",
          title: "يوم تطوير Content Workflow",
          url: "https://asana.com/",
          note: "تحسين دورة إنتاج المحتوى من البحث إلى الكتابة والتحرير والمراجعة والنشر والتحديث، ووضع معايير جودة واضحة.",
        },

        {
          id: "senior-day-9",
          title: "يوم تطوير استراتيجية المحتوى للسوق المصري",
          url: "https://trends.google.com/trends/",
          note: "تحليل اتجاهات البحث في مصر والموسمية واختلاف المصطلحات المحلية، وتحديد أولويات المحتوى وفق الطلب التجاري.",
        },

        {
          id: "senior-day-10",
          title: "يوم مراجعة AI Content Workflow",
          url: "https://chatgpt.com/",
          note: "تطوير آلية استخدام الذكاء الاصطناعي في البحث وتجميع الأفكار وإعداد المسودات، مع التحقق البشري والمراجعة التحريرية.",
        },

        {
          id: "senior-day-11",
          title: "يوم اجتماع SEO وContent Team",
          url: "https://asana.com/",
          note: "التنسيق مع Technical SEO وSEO Specialist وContent Writers وDevelopers لضمان توافق خطة المحتوى مع متطلبات الموقع.",
        },

        {
          id: "senior-day-12",
          title: "يوم عرض النتائج على الإدارة",
          url: "https://lookerstudio.google.com/",
          note: "إعداد عرض تنفيذي يوضح نمو المحتوى والزيارات والعملاء والإيرادات والتحديات وخطة التطوير للفترة القادمة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted SEO Content Research",
          description:
            "استخدام AI في البحث عن الموضوعات والكلمات المفتاحية والجمهور والمنافسين، واكتشاف فرص المحتوى التي تدعم النمو العضوي.",
          days: [
            {
              id: "ai-research-1",
              title: "اكتشاف فرص الكلمات المفتاحية",
              url: "https://ahrefs.com/keywords-explorer",
              note: "يستخدم AI للمساعدة في تجميع الكلمات المفتاحية وتصنيفها حسب Search Intent والموضوع والمرحلة الشرائية، مع الاعتماد على بيانات أدوات SEO للتحقق من حجم البحث والمنافسة.",
            },
            {
              id: "ai-research-2",
              title: "تحليل Content Gaps للمنافسين",
              url: "https://www.semrush.com/",
              note: "يحلل بيانات المنافسين ويستخدم AI لتجميع الموضوعات التي يغطونها والفرص التي لم يستهدفها الموقع، ثم يرتبها حسب القيمة التجارية وإمكانية المنافسة.",
            },
            {
              id: "ai-research-3",
              title: "تحليل Search Intent",
              url: "https://chatgpt.com/",
              note: "يحلل نتائج البحث والكلمات المفتاحية والأسئلة المرتبطة بها لتصنيف نية المستخدم إلى Informational وCommercial وTransactional وNavigational، مع مراجعة SERP الفعلية.",
            },
            {
              id: "ai-research-4",
              title: "اكتشاف الموضوعات المرتبطة بالـ Audience",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن الأسئلة والمشكلات والاهتمامات المتكررة لدى الجمهور، ويجمع مصادر ومعلومات تساعد في اكتشاف موضوعات محتوى جديدة.",
            },
            {
              id: "ai-research-5",
              title: "تحليل اتجاهات البحث في السوق المصري",
              url: "https://trends.google.com/trends/",
              note: "يستخدم AI لمقارنة الموضوعات والمصطلحات بالفصحى والعامية المصرية والإنجليزية، وتحليل الاتجاهات الموسمية والفرص المرتبطة بالسوق المحلي.",
            },
            {
              id: "ai-research-6",
              title: "بناء Topic Clusters مبدئية",
              url: "https://chatgpt.com/",
              note: "يحول قائمة الكلمات والموضوعات إلى مجموعات مترابطة حول Pillar Topics، ويقترح الصفحات الأساسية والفرعية والعلاقات المحتملة بينها.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted SEO Content Analysis",
          description:
            "استخدام AI لتحليل أداء المحتوى وتقييم فرص التحسين وتحديد أولويات الصفحات والموضوعات بناءً على بيانات البحث والأهداف التجارية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "تحليل Organic Search Performance",
              url: "https://search.google.com/search-console/",
              note: "يحلل بيانات Clicks وImpressions وCTR وAverage Position باستخدام AI لاكتشاف الصفحات والكلمات التي يظهر فيها نمو أو تراجع.",
            },
            {
              id: "ai-analysis-2",
              title: "تحليل Content Performance مقابل Business Goals",
              url: "https://analytics.google.com/",
              note: "يربط أداء المحتوى العضوي بسلوك المستخدم والتحويلات والأهداف التجارية، ويستخدم AI لتلخيص الصفحات التي تحقق قيمة فعلية للنشاط التجاري.",
            },
            {
              id: "ai-analysis-3",
              title: "تقييم جودة تغطية الموضوعات",
              url: "https://chatgpt.com/",
              note: "يقارن محتوى الصفحات بالـ Content Brief والموضوعات المرتبطة واحتياجات الجمهور، لاكتشاف المعلومات الناقصة والتكرار وضعف التغطية.",
            },
            {
              id: "ai-analysis-4",
              title: "تحليل Keyword Cannibalization",
              url: "https://www.semrush.com/",
              note: "يساعد في اكتشاف الصفحات التي تستهدف كلمات متشابهة وقد تتنافس على نفس نية البحث، ثم يقترح مراجعة توزيع الكلمات والأدوار بين الصفحات.",
            },
            {
              id: "ai-analysis-5",
              title: "تحديد أولويات تحديث المحتوى",
              url: "https://search.google.com/search-console/",
              note: "يجمع بيانات الأداء وعمر المحتوى ومدى حداثة المعلومات وأهمية الصفحة التجارية، ويستخدم AI لتصنيف الصفحات حسب أولوية التحديث.",
            },
            {
              id: "ai-analysis-6",
              title: "تحليل Content Decay",
              url: "https://lookerstudio.google.com/",
              note: "يقارن أداء الصفحات عبر فترات زمنية مختلفة لاكتشاف تراجع الزيارات والانطباعات والنقرات، ويساعد في تحديد الصفحات التي تحتاج إلى تحقيق إضافي.",
            },
            {
              id: "ai-analysis-7",
              title: "مراجعة ظهور المحتوى في AI Search",
              url: "https://developers.google.com/search/docs/appearance/ai-features",
              note: "يتابع تأثير تجارب البحث المدعومة بالذكاء الاصطناعي على استراتيجية المحتوى، ويراجع جودة المعلومات والإجابة عن احتياجات المستخدم، دون افتراض وجود ترتيب مستقل مضمون في نتائج AI.",
            },
          ],
        },

        production: {
          title: "AI-Assisted SEO Content Production",
          description:
            "استخدام AI لتسريع إعداد الخطط والموجزات والهياكل التحريرية ومراجعات المحتوى، مع الحفاظ على دور الاستراتيجي في تحديد الاتجاه والأولويات.",
          days: [
            {
              id: "ai-production-1",
              title: "إنشاء SEO Content Brief",
              url: "https://chatgpt.com/",
              note: "يحول بيانات الكلمات المفتاحية وSearch Intent وتحليل المنافسين إلى Content Brief يتضمن هدف المقال والجمهور والعناوين والموضوعات المطلوب تغطيتها والمراجع.",
            },
            {
              id: "ai-production-2",
              title: "إعداد Content Outline",
              url: "https://chatgpt.com/",
              note: "ينشئ هيكلًا أوليًا للمقال باستخدام H1 وH2 وH3 والأسئلة المرتبطة بالموضوع، ثم يراجعه الاستراتيجي لضمان منطقية الترتيب وتغطية احتياجات المستخدم.",
            },
            {
              id: "ai-production-3",
              title: "إعداد Topic Cluster Content Map",
              url: "https://www.notion.com/",
              note: "يحول مجموعات الموضوعات إلى خريطة محتوى منظمة تتضمن Pillar Pages وSupporting Articles والكلمات المستهدفة وعلاقات الربط الداخلي.",
            },
            {
              id: "ai-production-4",
              title: "إعداد Content Refresh Briefs",
              url: "https://chatgpt.com/",
              note: "يحلل المقالات الحالية ويجهز تعليمات تحديث تشمل المعلومات القديمة والموضوعات الناقصة والأسئلة الجديدة والروابط الداخلية المقترحة.",
            },
            {
              id: "ai-production-5",
              title: "تطوير Content Calendar",
              url: "https://www.notion.com/",
              note: "يستخدم AI لتحويل أولويات الكلمات والموضوعات إلى جدول نشر يتضمن نوع المحتوى والهدف والكلمة المستهدفة وتاريخ التسليم والمسؤول عن التنفيذ.",
            },
            {
              id: "ai-production-6",
              title: "إعداد Internal Linking Recommendations",
              url: "https://chatgpt.com/",
              note: "يحلل قائمة الصفحات وعناوينها وموضوعاتها لاقتراح فرص الربط الداخلي والـ Anchor Text المناسب، ثم يراجع الاستراتيجي الصلة الفعلية بين الصفحات.",
            },
            {
              id: "ai-production-7",
              title: "إعداد Content Strategy Presentation",
              url: "https://www.gamma.app/",
              note: "يحول خطة المحتوى وتحليلات الأداء والأولويات والـ Roadmap إلى عرض تقديمي منظم يمكن مشاركته مع الإدارة وفريق التسويق.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted SEO Content Automation",
          description:
            "أتمتة مراحل البحث والتخطيط والمتابعة وإعداد التقارير لتقليل الوقت المستهلك في إدارة عمليات المحتوى.",
          days: [
            {
              id: "ai-automation-1",
              title: "أتمتة Keyword Research Collection",
              url: "https://n8n.io/",
              note: "يبني Workflow لجمع قوائم الكلمات والموضوعات من المصادر المتاحة وتنظيمها في Google Sheets أو قاعدة بيانات للمراجعة والتصنيف.",
            },
            {
              id: "ai-automation-2",
              title: "أتمتة Content Brief Generation",
              url: "https://www.make.com/",
              note: "يربط بيانات الكلمات المفتاحية ونماذج طلب المحتوى بأداة AI لتوليد مسودة Content Brief وإرسالها للمراجعة قبل اعتمادها.",
            },
            {
              id: "ai-automation-3",
              title: "أتمتة Content Calendar Updates",
              url: "https://n8n.io/",
              note: "ينظم تحديث حالات الموضوعات ومواعيد التسليم والمسؤولين، ويرسل تنبيهات عند تأخر المقالات أو وجود مهام تحتاج إلى متابعة.",
            },
            {
              id: "ai-automation-4",
              title: "أتمتة Content Performance Reports",
              url: "https://lookerstudio.google.com/",
              note: "يربط تقارير Search Console وGA4 المتاحة بلوحات متابعة دورية، ويستخدم AI لتلخيص التغيرات المهمة في أداء المحتوى.",
            },
            {
              id: "ai-automation-5",
              title: "أتمتة Content Refresh Monitoring",
              url: "https://n8n.io/",
              note: "يراقب مؤشرات أداء الصفحات وفق قواعد محددة ويرسل قائمة بالمقالات التي تستحق مراجعة بسبب تراجع الأداء أو انتهاء صلاحية المعلومات.",
            },
            {
              id: "ai-automation-6",
              title: "أتمتة Editorial Workflow",
              url: "https://asana.com/",
              note: "يربط مراحل البحث والكتابة والتحرير والمراجعة والنشر، ويحدث حالة المهام ويرسل إشعارات للفريق عند انتقال المحتوى بين المراحل.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered SEO Content Tools",
          description:
            "استخدام أدوات بناء التطبيقات بمساعدة AI لإنشاء أنظمة داخلية لإدارة استراتيجية المحتوى وتحليل الفرص ومتابعة الإنتاج.",
          days: [
            {
              id: "ai-app-1",
              title: "بناء SEO Content Planning Dashboard",
              url: "https://lovable.dev/",
              note: "ينشئ Dashboard يعرض الموضوعات والكلمات المفتاحية والأولويات وحالة الإنتاج ومواعيد النشر وأداء المحتوى.",
            },
            {
              id: "ai-app-2",
              title: "بناء Keyword Clustering Tool",
              url: "https://replit.com/",
              note: "يبني أداة تستقبل قوائم الكلمات المفتاحية وتقترح تجميعها حسب التشابه الموضوعي وSearch Intent، مع إمكانية مراجعة المجموعات وتعديلها يدويًا.",
            },
            {
              id: "ai-app-3",
              title: "بناء Content Brief Generator",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا يحول بيانات الموضوع والكلمة المفتاحية والجمهور والمراجع إلى Content Brief منظم وقابل للتعديل والتصدير.",
            },
            {
              id: "ai-app-4",
              title: "بناء Content Audit Tool",
              url: "https://replit.com/",
              note: "ينشئ أداة لتنظيم صفحات الموقع وتصنيفها إلى Keep وUpdate وMerge وRedirect وفق بيانات الأداء والجودة والهدف التجاري.",
            },
            {
              id: "ai-app-5",
              title: "بناء Topic Cluster Visualizer",
              url: "https://lovable.dev/",
              note: "يبني واجهة تعرض Pillar Pages والموضوعات الفرعية وعلاقات الربط الداخلي في صورة خريطة تساعد في تخطيط بنية المحتوى.",
            },
            {
              id: "ai-app-6",
              title: "بناء Content Performance Analyzer",
              url: "https://replit.com/",
              note: "ينشئ أداة لتحليل بيانات Search Console وGA4 المستوردة أو المتصلة، ومقارنة أداء الصفحات واكتشاف فرص التحديث.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "SEO Content Strategist AI Agent",
          description:
            "وكيل AI يساعد في تنفيذ دورة تخطيط المحتوى العضوي، من البحث وتحليل الفرص إلى إعداد الـ Briefs ومتابعة الأداء، باستخدام البيانات والمصادر المتاحة له.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Keyword Research Agent",
              url: "https://n8n.io/",
              note: "يجمع الكلمات المفتاحية من مصادر البحث المتصلة به ويصنفها حسب الموضوع وSearch Intent والأولوية المقترحة.",
            },
            {
              id: "ai-agent-single-2",
              title: "Competitor Content Agent",
              url: "https://www.langchain.com/",
              note: "يحلل بيانات صفحات المنافسين والكلمات والموضوعات التي يستهدفونها، ويجهز تقرير Content Gap مع فرص المحتوى المحتملة.",
            },
            {
              id: "ai-agent-single-3",
              title: "Topic Cluster Agent",
              url: "https://platform.openai.com/docs/",
              note: "يستقبل مجموعات الكلمات والموضوعات ويقترح Pillar Pages وSupporting Articles والعلاقات الموضوعية بينها.",
            },
            {
              id: "ai-agent-single-4",
              title: "Search Intent Analysis Agent",
              url: "https://n8n.io/",
              note: "يحلل الكلمات وبيانات نتائج البحث المتاحة ويصنف نية المستخدم، ثم يقترح نوع المحتوى المناسب لكل مجموعة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Content Brief Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحول نتائج البحث وتحليل المنافسين والـ Search Intent إلى Content Brief متكامل يتضمن هدف الصفحة والعناوين والموضوعات والمراجع.",
            },
            {
              id: "ai-agent-single-6",
              title: "Content Audit Agent",
              url: "https://n8n.io/",
              note: "يحلل بيانات الصفحات المتاحة ويصنف المحتوى إلى صفحات تحتاج إلى تحديث أو دمج أو مراجعة أو الحفاظ على وضعها الحالي.",
            },
            {
              id: "ai-agent-single-7",
              title: "Content Performance Agent",
              url: "https://search.google.com/search-console/",
              note: "يراجع بيانات Search Console وGA4 المتصلة به ويحدد الصفحات والكلمات التي يظهر فيها تغير مهم في الأداء.",
            },
            {
              id: "ai-agent-single-8",
              title: "Editorial Workflow Agent",
              url: "https://n8n.io/",
              note: "يتابع حالات المقالات والمهام والمواعيد، ويرسل تذكيرات للفريق ويجهز قائمة بالمهام المتأخرة أو التي تحتاج إلى مراجعة.",
            },
            {
              id: "ai-agent-single-9",
              title: "SEO Content Reporting Agent",
              url: "https://lookerstudio.google.com/",
              note: "يجمع نتائج المحتوى العضوي ويجهز تقارير دورية تتضمن نمو الزيارات والنقرات والتحويلات وأهم فرص التحسين.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent SEO Content Strategy System",
          description:
            "نظام من Agents متخصصة تتعاون في البحث والتحليل والتخطيط وإدارة المحتوى وقياس الأداء، وتجمع نتائجها في خطة محتوى موحدة يراجعها ويعتمدها SEO Content Strategist.",
          agents: {
            researchAgent: {
              title: "SEO Research Agent",
              description:
                "مسؤول عن جمع بيانات البحث والجمهور والمنافسين والموضوعات المحتملة.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Keyword Research",
                  url: "https://ahrefs.com/keywords-explorer",
                  note: "يجمع الكلمات المفتاحية ويصنفها حسب الموضوع وحجم البحث وصعوبة المنافسة والفرص المحتملة.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Competitor Content Research",
                  url: "https://www.semrush.com/",
                  note: "يجمع بيانات المنافسين والصفحات التي تحقق ظهورًا عضويًا ويحدد الموضوعات والكلمات التي يستهدفونها.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Audience Questions Research",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع الأسئلة والمشكلات والاحتياجات المرتبطة بالجمهور من المصادر المتاحة، مع تسجيل المراجع للتحقق منها.",
                },
              ],
            },

            searchIntentAgent: {
              title: "Search Intent Agent",
              description:
                "مسؤول عن فهم نية البحث وتحديد نوع المحتوى المناسب لكل مجموعة كلمات.",
              days: [
                {
                  id: "ai-agent-intent-1",
                  title: "تصنيف Search Intent",
                  url: "https://chatgpt.com/",
                  note: "يصنف الكلمات إلى Informational وCommercial وTransactional وNavigational وفق طبيعة البحث ونتائج SERP.",
                },
                {
                  id: "ai-agent-intent-2",
                  title: "تحليل SERP Content Types",
                  url: "https://www.semrush.com/",
                  note: "يراجع أنواع النتائج الظاهرة للكلمات المستهدفة مثل المقالات وصفحات المنتجات والمقارنات والأدلة، ويحدد نوع الصفحة الأنسب.",
                },
                {
                  id: "ai-agent-intent-3",
                  title: "ربط Search Intent بمرحلة العميل",
                  url: "https://chatgpt.com/",
                  note: "يربط نية البحث بمراحل Awareness وConsideration وDecision لمساعدة فريق المحتوى على تحديد دور كل صفحة في رحلة العميل.",
                },
              ],
            },

            competitorAgent: {
              title: "Competitor Content Agent",
              description:
                "مسؤول عن تحليل استراتيجية المحتوى لدى المنافسين واكتشاف الفجوات والفرص.",
              days: [
                {
                  id: "ai-agent-competitor-1",
                  title: "Competitor Content Gap Analysis",
                  url: "https://ahrefs.com/",
                  note: "يقارن تغطية الموضوعات والكلمات المفتاحية بين الموقع والمنافسين ويحدد الفرص غير المستغلة.",
                },
                {
                  id: "ai-agent-competitor-2",
                  title: "Competitor Topic Analysis",
                  url: "https://www.semrush.com/",
                  note: "يحلل الموضوعات التي يركز عليها المنافسون ويصنفها حسب أهميتها وارتباطها بالجمهور والسوق.",
                },
                {
                  id: "ai-agent-competitor-3",
                  title: "Competitor Content Format Analysis",
                  url: "https://chatgpt.com/",
                  note: "يقارن أشكال المحتوى لدى المنافسين مثل الأدلة والمقالات والمقارنات ودراسات الحالة، ويقترح أشكالًا مناسبة للفرص المستهدفة.",
                },
              ],
            },

            strategyAgent: {
              title: "Content Strategy Agent",
              description:
                "مسؤول عن تحويل نتائج البحث والتحليل إلى خطة محتوى وأولويات تنفيذ.",
              days: [
                {
                  id: "ai-agent-strategy-1",
                  title: "بناء Topic Clusters",
                  url: "https://chatgpt.com/",
                  note: "ينظم الموضوعات في Pillar Pages وSupporting Articles ويقترح العلاقات الموضوعية والروابط الداخلية بينها.",
                },
                {
                  id: "ai-agent-strategy-2",
                  title: "تحديد Content Priorities",
                  url: "https://www.notion.com/",
                  note: "يرتب الموضوعات حسب Search Demand والقيمة التجارية والمنافسة ومدى ارتباطها بأهداف الموقع.",
                },
                {
                  id: "ai-agent-strategy-3",
                  title: "إعداد Content Roadmap",
                  url: "https://asana.com/",
                  note: "يحول أولويات المحتوى إلى خطة تنفيذ زمنية تتضمن الموضوعات والصفحات والمواعيد والموارد المطلوبة.",
                },
              ],
            },

            briefAgent: {
              title: "SEO Content Brief Agent",
              description:
                "مسؤول عن تجهيز موجزات المحتوى التي يستلمها الكتاب والمحررون.",
              days: [
                {
                  id: "ai-agent-brief-1",
                  title: "إنشاء Content Brief",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع الكلمات المفتاحية وSearch Intent والموضوعات والمراجع ويحولها إلى Brief واضح قابل للمراجعة.",
                },
                {
                  id: "ai-agent-brief-2",
                  title: "إنشاء Article Outline",
                  url: "https://chatgpt.com/",
                  note: "يقترح ترتيب العناوين الرئيسية والفرعية والأسئلة التي يجب أن يجيب عنها المقال وفق هدف الصفحة.",
                },
                {
                  id: "ai-agent-brief-3",
                  title: "مراجعة Content Brief Quality",
                  url: "https://chatgpt.com/",
                  note: "يفحص اكتمال الـ Brief ووضوح الهدف والكلمة المستهدفة والجمهور والمراجع والتعليمات التحريرية قبل إرساله للكاتب.",
                },
              ],
            },

            contentAuditAgent: {
              title: "Content Audit Agent",
              description:
                "مسؤول عن مراجعة مكتبة المحتوى وتحديد الصفحات التي تحتاج إلى تطوير أو تحديث.",
              days: [
                {
                  id: "ai-agent-audit-1",
                  title: "مراجعة محتوى الموقع",
                  url: "https://search.google.com/search-console/",
                  note: "يجمع بيانات الصفحات وأدائها ويحدد المحتوى الذي يحتاج إلى مراجعة بناءً على النقرات والانطباعات والظهور العضوي.",
                },
                {
                  id: "ai-agent-audit-2",
                  title: "تصنيف صفحات Content Audit",
                  url: "https://chatgpt.com/",
                  note: "يقترح تصنيف الصفحات إلى Keep وUpdate وMerge وRedirect بناءً على البيانات والجودة والتداخل الموضوعي، مع ترك القرار النهائي للمختص.",
                },
                {
                  id: "ai-agent-audit-3",
                  title: "تجهيز Content Refresh Plan",
                  url: "https://n8n.io/",
                  note: "ينشئ قائمة بالصفحات ذات الأولوية للتحديث، ويجهز المهام المطلوبة لكل صفحة ويربطها بجدول العمل.",
                },
              ],
            },

            performanceAgent: {
              title: "Content Performance Agent",
              description:
                "مسؤول عن قياس نتائج استراتيجية المحتوى ومتابعة أثرها على الزيارات والتحويلات.",
              days: [
                {
                  id: "ai-agent-performance-1",
                  title: "Organic Traffic Analysis",
                  url: "https://analytics.google.com/",
                  note: "يحلل حركة الزيارات العضوية وسلوك المستخدمين والصفحات التي تحقق أكبر مساهمة في أهداف الموقع.",
                },
                {
                  id: "ai-agent-performance-2",
                  title: "Search Visibility Analysis",
                  url: "https://search.google.com/search-console/",
                  note: "يتابع Impressions وClicks وCTR ومتوسط مواضع الظهور، ويكتشف الصفحات والكلمات التي تحتاج إلى تحليل إضافي.",
                },
                {
                  id: "ai-agent-performance-3",
                  title: "Content Conversion Analysis",
                  url: "https://lookerstudio.google.com/",
                  note: "يربط أداء الصفحات العضوية بالـ Leads أو المبيعات أو الأهداف المحددة في GA4، لتقييم القيمة التجارية للمحتوى.",
                },
              ],
            },

            workflowAgent: {
              title: "Editorial Workflow Agent",
              description:
                "مسؤول عن متابعة دورة إنتاج المحتوى والتنسيق بين الكاتب والمحرر والمصمم وفريق SEO.",
              days: [
                {
                  id: "ai-agent-workflow-1",
                  title: "متابعة Content Production Tasks",
                  url: "https://asana.com/",
                  note: "يتابع مهام البحث والكتابة والتحرير والمراجعة والنشر ويحدد المهام المتأخرة أو التي تنتظر اعتمادًا.",
                },
                {
                  id: "ai-agent-workflow-2",
                  title: "تنظيم Content Calendar",
                  url: "https://www.notion.com/",
                  note: "يحدث جدول المحتوى وفق حالات الإنتاج ومواعيد التسليم والأولويات، ويربط كل موضوع بالـ Brief والمسؤول عنه.",
                },
                {
                  id: "ai-agent-workflow-3",
                  title: "تنسيق Content Updates",
                  url: "https://n8n.io/",
                  note: "يرسل طلبات تحديث المحتوى إلى الأشخاص المسؤولين ويتابع المراجعة والموافقة وتسجيل تاريخ آخر تحديث.",
                },
              ],
            },

            supervisorAgent: {
              title: "SEO Content Strategy Supervisor Agent",
              description:
                "ينسق عمل الوكلاء المتخصصين ويجمع نتائج البحث والتحليل والتخطيط والأداء في صورة استراتيجية موحدة.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "تنسيق مهام SEO Content Agents",
                  url: "https://www.langchain.com/",
                  note: "يوزع المهام بين وكلاء البحث وتحليل المنافسين وSearch Intent والاستراتيجية والـ Briefs والأداء، ويتابع اكتمال النتائج.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "مراجعة تناسق Content Strategy",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن نتائج الوكلاء ويكتشف التعارضات، مثل استهداف أكثر من صفحة لنفس نية البحث أو اقتراح موضوعات لا تخدم أهداف الموقع.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "إعداد SEO Content Roadmap",
                  url: "https://asana.com/",
                  note: "يجمع نتائج البحث وتحليل الفجوات والأولويات والموارد في Roadmap موحدة قابلة للمراجعة والاعتماد من الاستراتيجي.",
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
      /* SEO STRATEGY */

      "SEO Content Strategy",
      "Keyword Research",
      "Search Intent Analysis",
      "Keyword Clustering",
      "Keyword Mapping",
      "Topical Authority",
      "Topic Cluster Strategy",
      "Content Gap Analysis",
      "Competitor Content Analysis",

      /* CONTENT PLANNING */

      "Content Planning",
      "Editorial Calendar",
      "Content Architecture",
      "Content Pillar Development",
      "Audience Research",
      "Buyer Persona Development",
      "Content Prioritization",
      "Content Brief Creation",

      /* CONTENT PRODUCTION */

      "SEO Content Writing",
      "Content Editing",
      "Content Optimization",
      "Arabic SEO Content",
      "Content Localization",
      "E-commerce Content Strategy",
      "Content Quality Assurance",
      "AI-Assisted Content Production",

      /* CONTENT SEO */

      "On-Page SEO",
      "Internal Linking Strategy",
      "Content Audit",
      "Content Refresh",
      "Content Decay Analysis",
      "Keyword Cannibalization Analysis",
      "E-E-A-T Optimization",
      "SERP Analysis",

      /* ANALYTICS */

      "Google Search Console",
      "Google Analytics 4",
      "Organic Traffic Analysis",
      "Content Performance Analysis",
      "SEO Reporting",
      "Conversion Analysis",
      "Content ROI Analysis",
      "Looker Studio",

      /* TOOLS */

      "Ahrefs",
      "Semrush",
      "Google Trends",
      "Google Sheets",
      "Google Docs",
      "Notion",
      "Screaming Frog",
      "ChatGPT",

      /* MANAGEMENT */

      "Content Team Management",
      "Editorial Management",
      "Content Workflow Management",
      "Project Management",
      "Strategic Planning",
      "Competitor Research",
      "Data-Driven Decision Making",
      "Stakeholder Communication",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص SEO Content Strategist
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / تحسين محركات البحث / استراتيجية المحتوى",

      level: "الدور الوظيفي",

      title: "SEO Content Strategist",

      arabicTitle: "استراتيجي محتوى تحسين محركات البحث",

      intro:
        "ملف متكامل يجمع مصادر التعلم والمفاهيم والاستراتيجيات والأدوات والتطبيقات العملية والمشكلات والحلول وأمثلة يوم العمل لتطوير استراتيجية محتوى تحقق الظهور العضوي والنمو التجاري.",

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
        "يضع وينفذ استراتيجية محتوى متوافقة مع أهداف تحسين محركات البحث وأهداف العمل، من خلال تحليل الجمهور والكلمات المفتاحية ونية البحث والمنافسين، وتخطيط المحتوى وتنظيمه وتحسينه وقياس أدائه، بهدف زيادة الزيارات العضوية وجذب العملاء وتحقيق النمو التجاري.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير استراتيجية محتوى SEO",

        "البحث عن الكلمات المفتاحية وتحليل نية البحث",

        "تحليل المنافسين واكتشاف فجوات المحتوى",

        "بناء Topic Clusters وTopical Authority",

        "إعداد Content Briefs وإدارة خطة النشر",

        "مراجعة جودة المحتوى وتحسين On-Page SEO",

        "تحديث المحتوى القديم ومعالجة Content Decay",

        "تحليل الأداء العضوي وربطه بأهداف العمل",

        "إدارة فريق المحتوى وسير العمل التحريري",

        "تطوير استراتيجية المحتوى للسوق المحلي والمصري",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم الملف إلى أقسام مستقلة تشمل المصادر المرئية والمعرفة والاستراتيجيات والأدوات والتطبيقات العملية والمشكلات والحلول وأمثلة يوم العمل والمهارات. كل قسم قابل للتطوير وإضافة مصادر ومراجع جديدة من خلال بيانات JavaScript.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "مصادر تعليمية وقنوات متخصصة وخبراء في SEO وContent Strategy وContent Marketing، لمتابعة التطورات والتعلم المستمر.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* Knowledge */

      knowledgeTitle: "المعرفة والمفاهيم والاستراتيجيات",

      knowledgeHelp:
        "المفاهيم الأساسية والمتقدمة التي يحتاج إليها SEO Content Strategist لفهم البحث العضوي وتطوير استراتيجية المحتوى.",

      /* Tools */

      toolsTitle: "الأدوات والمنصات",

      toolsHelp:
        "مجموعة الأدوات المستخدمة في البحث والتحليل والتخطيط وإنتاج المحتوى وقياس الأداء.",

      /* Practice */

      practiceTitle: "التطبيق العملي والمشروعات",

      practiceHelp:
        "مشروعات تطبيقية تساعد على تحويل المعرفة النظرية إلى مهارات عملية في تخطيط وإدارة وتحسين محتوى SEO.",

      /* Troubleshooting */

      troubleshootingTitle: "المشكلات والحلول",

      troubleshootingHelp:
        "أشهر المشكلات التي تواجه استراتيجية المحتوى وتحسين محركات البحث، مع خطوات التشخيص والحلول العملية.",

      /* A Day in the Role */

      dayTitle: "يوم في حياة SEO Content Strategist",

      dayIntro:
        "استكشف المهام اليومية والمسؤوليات العملية حسب المستوى الوظيفي، من تنفيذ مهام المحتوى إلى قيادة الاستراتيجية وإدارة الفريق.",

      junior: "Junior SEO Content Strategist",

      senior: "Senior SEO Content Strategist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تُدار المصادر والمراجع والأدوات والتطبيقات العملية والمشكلات وأمثلة يوم العمل والمهارات من البيانات الثابتة داخل ملف JavaScript.",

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

      crumb: "Marketing & Growth / SEO / Content Strategy",

      level: "ROLE PROFILE",

      title: "SEO Content Strategist",

      arabicTitle: "SEO Content Strategy Specialist",

      intro:
        "A comprehensive professional library covering learning resources, SEO concepts, content strategies, tools, practical projects, troubleshooting, and real-world responsibilities for building organic visibility and business growth.",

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
        "Develops and executes content strategies aligned with SEO and business objectives. Researches audiences, keywords, search intent, and competitors; plans, structures, optimizes, and measures content to increase organic visibility, attract qualified traffic, generate leads, and drive business growth.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "SEO content strategy development",

        "Keyword research and search intent analysis",

        "Competitor research and content gap analysis",

        "Topic clusters and topical authority development",

        "Content briefs and editorial planning",

        "Content quality and on-page optimization",

        "Content refresh and content decay management",

        "Organic performance and business impact analysis",

        "Content team and editorial workflow management",

        "Localized and Egyptian market content strategy",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The profile is organized into independent sections covering visual resources, knowledge, strategies, tools, practical projects, troubleshooting, daily responsibilities, and professional skills. Each section can be expanded through the JavaScript role data.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Educational resources, specialist channels, and industry experts covering SEO, content strategy, and content marketing.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* Knowledge */

      knowledgeTitle: "Knowledge, concepts & strategies",

      knowledgeHelp:
        "Core and advanced concepts required to understand organic search and develop effective SEO content strategies.",

      /* Tools */

      toolsTitle: "Tools & platforms",

      toolsHelp:
        "Tools used for keyword research, competitor analysis, content planning, optimization, and performance measurement.",

      /* Practice */

      practiceTitle: "Practical projects & exercises",

      practiceHelp:
        "Hands-on projects designed to turn SEO content knowledge into practical planning, management, and optimization skills.",

      /* Troubleshooting */

      troubleshootingTitle: "Troubleshooting",

      troubleshootingHelp:
        "Common SEO content challenges, diagnostic approaches, and practical solutions for improving organic performance.",

      /* A Day in the Role */

      dayTitle: "A day in the life of an SEO Content Strategist",

      dayIntro:
        "Explore daily responsibilities at different career levels, from content execution to strategic leadership and team management.",

      junior: "Junior SEO Content Strategist",

      senior: "Senior SEO Content Strategist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "Learning resources, tools, practical projects, troubleshooting examples, daily responsibilities, and skills are managed through the static data inside this JavaScript file.",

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
      "[SEO Content Strategist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-seo-content-strategist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[SEO Content Strategist] Failed to register profile.");

    return;
  }

  console.info("[SEO Content Strategist] Profile registered successfully.");
})();
