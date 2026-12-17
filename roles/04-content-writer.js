(() => {
  "use strict";
  /* =========================================================
   *  Content Writer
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
          title: "HubSpot Marketing",
          url: "https://www.youtube.com/@HubSpotMarketing",
          note: "تعلم Content Marketing وCopywriting وكتابة المحتوى التسويقي واستراتيجيات جذب العملاء.",
        },

        {
          id: "youtube-2",
          title: "Alex Cattoni",
          url: "https://www.youtube.com/@AlexCattoni",
          note: "تعلم Copywriting وPersuasive Writing وكتابة Headlines وSales Pages.",
        },

        {
          id: "youtube-3",
          title: "Neil Patel",
          url: "https://www.youtube.com/@NeilPatel",
          note: "تعلم SEO Content Writing وKeyword Research وContent Marketing وتحليل أداء المحتوى.",
        },

        {
          id: "youtube-4",
          title: "Ahrefs",
          url: "https://www.youtube.com/@AhrefsCom",
          note: "تعلم SEO Writing وSearch Intent وتحليل الكلمات المفتاحية وإنشاء محتوى يتصدر نتائج البحث.",
        },

        {
          id: "youtube-5",
          title: "Semrush",
          url: "https://www.youtube.com/@semrush",
          note: "تعلم Content Strategy وSEO Content وTopic Research وتحليل المنافسين.",
        },

        {
          id: "youtube-6",
          title: "Copyhackers",
          url: "https://www.youtube.com/@Copyhackers",
          note: "تعلم Conversion Copywriting وLanding Page Copy وEmail Copywriting.",
        },

        {
          id: "youtube-7",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "تعلم Brand Messaging وBrand Strategy وكتابة الرسائل التسويقية للعلامات التجارية.",
        },

        {
          id: "youtube-8",
          title: "Google Search Central",
          url: "https://www.youtube.com/@GoogleSearchCentral",
          note: "مصدر رسمي لفهم المحتوى المفيد وSEO وتحديثات Google Search.",
        },

        {
          id: "youtube-9",
          title: "Grammarly",
          url: "https://www.youtube.com/@Grammarly",
          note: "تحسين الكتابة الإنجليزية والقواعد والوضوح والأسلوب ونبرة الكتابة.",
        },

        {
          id: "youtube-10",
          title: "Jasper",
          url: "https://www.youtube.com/@JasperAI",
          note: "تعلم AI Copywriting وMarketing Content Workflows واستخدام الذكاء الاصطناعي في الكتابة.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Content Marketing Institute",
          url: "https://www.facebook.com/ContentMarketingInstitute/",
          note: "متابعة استراتيجيات Content Marketing وأفضل الممارسات ودراسات صناعة المحتوى.",
        },

        {
          id: "facebook-2",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot/",
          note: "محتوى تعليمي عن التسويق والكتابة وإدارة المحتوى والنمو.",
        },

        {
          id: "facebook-3",
          title: "Semrush",
          url: "https://www.facebook.com/semrush/",
          note: "متابعة مستجدات SEO وContent Marketing وتحليل الكلمات المفتاحية.",
        },

        {
          id: "facebook-4",
          title: "Copyblogger",
          url: "https://www.facebook.com/copyblogger/",
          note: "محتوى متخصص في كتابة المقالات والتسويق بالمحتوى وبناء الجمهور.",
        },

        {
          id: "facebook-5",
          title: "المحتوى العربي وصناعة المحتوى",
          url: "https://www.facebook.com/search/groups/?q=كتابة%20المحتوى",
          note: "البحث عن مجموعات عربية لمناقشة كتابة المحتوى وتبادل الخبرات وفرص العمل.",
        },

        {
          id: "facebook-6",
          title: "Freelance Writing Communities",
          url: "https://www.facebook.com/search/groups/?q=Freelance%20Writing",
          note: "البحث عن مجتمعات الكتابة المستقلة والعمل الحر ومشاركة المشاريع.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "أفكار ونصائح في التسويق وصناعة المحتوى والكتابة.",
        },

        {
          id: "instagram-2",
          title: "Alex Cattoni",
          url: "https://www.instagram.com/alexcattoni/",
          note: "نصائح Copywriting وكتابة الإعلانات والرسائل التسويقية.",
        },

        {
          id: "instagram-3",
          title: "Ann Handley",
          url: "https://www.instagram.com/annhandley/",
          note: "تطوير مهارات الكتابة التسويقية والسرد القصصي وجودة المحتوى.",
        },

        {
          id: "instagram-4",
          title: "Semrush",
          url: "https://www.instagram.com/semrush/",
          note: "محتوى SEO وContent Strategy والتسويق الرقمي.",
        },

        {
          id: "instagram-5",
          title: "Grammarly",
          url: "https://www.instagram.com/grammarly/",
          note: "تحسين الكتابة واللغة والأسلوب والتواصل.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "TikTok Creative Center",
          url: "https://ads.tiktok.com/business/creativecenter/",
          note: "اكتشاف الاتجاهات الإبداعية والإعلانات والأفكار الشائعة للاستفادة منها في صناعة المحتوى.",
        },

        {
          id: "tiktok-2",
          title: "Writing Tips & Copywriting",
          url: "https://www.tiktok.com/search?q=copywriting%20tips",
          note: "البحث عن فيديوهات تعليمية قصيرة في Copywriting وContent Writing.",
        },

        {
          id: "tiktok-3",
          title: "SEO Content Writing",
          url: "https://www.tiktok.com/search?q=seo%20content%20writing",
          note: "متابعة شروحات كتابة المحتوى المتوافق مع محركات البحث.",
        },

        {
          id: "tiktok-4",
          title: "Arabic Content Writing",
          url: "https://www.tiktok.com/search?q=كتابة%20المحتوى",
          note: "اكتشاف أساليب كتابة المحتوى العربي وتحليل الأمثلة المحلية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Content Marketing Institute",
          url: "https://contentmarketinginstitute.com/",
          note: "مجتمع ومصدر احترافي متخصص في Content Marketing والاستراتيجيات والتقارير.",
        },

        {
          id: "community-2",
          title: "Copyhackers",
          url: "https://copyhackers.com/",
          note: "مجتمع ومراجع متخصصة في Conversion Copywriting وSales Copy.",
        },

        {
          id: "community-3",
          title: "Copyblogger",
          url: "https://copyblogger.com/",
          note: "مصادر لتعلم الكتابة التسويقية والتدوين وبناء الجمهور.",
        },

        {
          id: "community-4",
          title: "ProBlogger",
          url: "https://problogger.com/",
          note: "مصدر لتعلم التدوين الاحترافي والعمل ككاتب محتوى مستقل.",
        },

        {
          id: "community-5",
          title: "Writers.com",
          url: "https://writers.com/",
          note: "دروس وموارد لتطوير مهارات الكتابة والتحرير والسرد القصصي.",
        },

        {
          id: "community-6",
          title: "Reddit Content Marketing",
          url: "https://www.reddit.com/r/content_marketing/",
          note: "مناقشات وتجارب عملية حول Content Marketing والتحديات المهنية.",
        },

        {
          id: "community-7",
          title: "Reddit Copywriting",
          url: "https://www.reddit.com/r/copywriting/",
          note: "مجتمع لمناقشة Copywriting ومراجعة النصوص وتبادل الخبرات.",
        },

        {
          id: "community-8",
          title: "LinkedIn Content Marketing",
          url: "https://www.linkedin.com/groups/",
          note: "البحث عن مجموعات ومجتمعات متخصصة في Content Marketing وContent Writing.",
        },
      ],
    },
    /* -------------------------------------------------------
     * KNOWLEDGE
     * المعرفة والمفاهيم والاستراتيجيات
     * ----------------------------------------------------- */

    knowledge: [
      /* =====================================================
       * 1. CONTENT WRITING FUNDAMENTALS
       * أساسيات كتابة المحتوى
       * =================================================== */

      {
        id: "knowledge-1",
        title: "What is Content Writing?",
        url: "https://blog.hubspot.com/marketing/content-writing",
        note: "فهم مفهوم Content Writing وأنواع الكتابة وأهدافها ودورها في جذب الجمهور وتثقيفه وتحويله إلى عملاء.",
      },

      {
        id: "knowledge-2",
        title: "Content Writing vs Copywriting",
        url: "https://copyblogger.com/",
        note: "التمييز بين Content Writing الذي يركز غالباً على تقديم المعلومات والقيمة، وCopywriting الذي يهدف إلى التأثير في القرار ودفع الجمهور لاتخاذ إجراء.",
      },

      {
        id: "knowledge-3",
        title: "Content Writing Process",
        url: "https://contentmarketinginstitute.com/",
        note: "مراحل الكتابة: Research ثم Planning ثم Outlining ثم Drafting ثم Editing ثم Proofreading ثم Publishing.",
      },

      {
        id: "knowledge-4",
        title: "Writing Styles",
        url: "https://www.grammarly.com/blog/",
        note: "التعرف على أساليب الكتابة Informative وPersuasive وConversational وEducational وDescriptive وNarrative.",
      },

      {
        id: "knowledge-5",
        title: "Tone of Voice",
        url: "https://www.nngroup.com/articles/tone-of-voice/",
        note: "تحديد شخصية العلامة التجارية وطريقة مخاطبة الجمهور من حيث الرسمية والبساطة والود والخبرة.",
      },

      /* =====================================================
       * 2. AUDIENCE & RESEARCH
       * فهم الجمهور والبحث
       * =================================================== */

      {
        id: "knowledge-6",
        title: "Audience Research",
        url: "https://www.hubspot.com/",
        note: "دراسة الجمهور من حيث الاحتياجات والاهتمامات والمشكلات والسلوك الشرائي ومستوى المعرفة بالمنتج.",
      },

      {
        id: "knowledge-7",
        title: "Buyer Persona",
        url: "https://blog.hubspot.com/marketing/buyer-persona-research",
        note: "إنشاء شخصية العميل المثالي وتحديد أهدافه ومخاوفه واعتراضاته والأسئلة التي يبحث عن إجابات لها.",
      },

      {
        id: "knowledge-8",
        title: "Customer Pain Points",
        url: "https://www.hubspot.com/",
        note: "اكتشاف المشكلات التي يعاني منها الجمهور وتحويلها إلى موضوعات وأفكار محتوى مفيدة.",
      },

      {
        id: "knowledge-9",
        title: "Content Research",
        url: "https://trends.google.com/trends/",
        note: "البحث عن الموضوعات والحقائق والإحصاءات والأسئلة الشائعة والاتجاهات قبل كتابة المحتوى.",
      },

      {
        id: "knowledge-10",
        title: "Competitor Content Analysis",
        url: "https://www.semrush.com/",
        note: "تحليل محتوى المنافسين من حيث الموضوعات والأسلوب والكلمات المفتاحية والتنسيقات والفجوات.",
      },

      /* =====================================================
       * 3. COPYWRITING FRAMEWORKS
       * نماذج الكتابة الإقناعية
       * =================================================== */

      {
        id: "knowledge-11",
        title: "AIDA Framework",
        url: "https://blog.hubspot.com/marketing/aida-model",
        note: "نموذج Attention وInterest وDesire وAction لبناء رسالة تسويقية تجذب الانتباه وتدفع إلى اتخاذ إجراء.",
      },

      {
        id: "knowledge-12",
        title: "PAS Framework",
        url: "https://copyhackers.com/",
        note: "نموذج Problem وAgitate وSolution لتوضيح مشكلة العميل وإبراز أثرها ثم تقديم الحل.",
      },

      {
        id: "knowledge-13",
        title: "BAB Framework",
        url: "https://copyblogger.com/",
        note: "نموذج Before وAfter وBridge لتوضيح حالة العميل قبل الحل وبعده وكيف يساعده المنتج على الانتقال.",
      },

      {
        id: "knowledge-14",
        title: "FAB Framework",
        url: "https://www.hubspot.com/",
        note: "تحويل Features إلى Advantages ثم Benefits لتوضيح القيمة الفعلية للمنتج.",
      },

      {
        id: "knowledge-15",
        title: "4U Headlines",
        url: "https://copyhackers.com/",
        note: "تطوير العناوين باستخدام Useful وUrgent وUnique وUltra-specific لجعلها أكثر وضوحاً وجاذبية.",
      },

      {
        id: "knowledge-16",
        title: "Storytelling Framework",
        url: "https://www.masterclass.com/articles/how-to-tell-a-story",
        note: "استخدام الشخصية والمشكلة والصراع والحل والنتيجة لبناء محتوى قصصي مؤثر.",
      },

      {
        id: "knowledge-17",
        title: "CTA Writing",
        url: "https://blog.hubspot.com/marketing/call-to-action-examples",
        note: "كتابة Call To Action واضح ومناسب للهدف مثل التسجيل والتحميل والشراء والتواصل.",
      },

      /* =====================================================
       * 4. CONTENT STRATEGY
       * استراتيجية المحتوى
       * =================================================== */

      {
        id: "knowledge-18",
        title: "Content Strategy",
        url: "https://contentmarketinginstitute.com/",
        note: "تطوير استراتيجية تربط الجمهور والأهداف والموضوعات والقنوات ونبرة العلامة التجارية ومؤشرات الأداء.",
      },

      {
        id: "knowledge-19",
        title: "Content Marketing Funnel",
        url: "https://blog.hubspot.com/marketing/marketing-funnel",
        note: "فهم مراحل Awareness وConsideration وConversion وRetention وتحديد نوع المحتوى المناسب لكل مرحلة.",
      },

      {
        id: "knowledge-20",
        title: "Content Pillars",
        url: "https://buffer.com/resources/content-pillars/",
        note: "تحديد المحاور الأساسية للمحتوى وتنظيم الموضوعات تحت مجموعات مترابطة تخدم أهداف العلامة التجارية.",
      },

      {
        id: "knowledge-21",
        title: "Content Calendar",
        url: "https://www.notion.com/templates/content-calendar",
        note: "تنظيم موضوعات المحتوى وتواريخ النشر والمنصات والمسؤوليات وحالة الإنتاج داخل خطة تحريرية.",
      },

      {
        id: "knowledge-22",
        title: "Content Repurposing",
        url: "https://blog.hubspot.com/marketing/content-repurposing",
        note: "إعادة استخدام المحتوى وتحويل المقال إلى منشورات وفيديوهات وEmail وInfographics.",
      },

      {
        id: "knowledge-23",
        title: "Editorial Guidelines",
        url: "https://contentmarketinginstitute.com/",
        note: "إعداد قواعد موحدة للكتابة تشمل اللغة والمصطلحات والتنسيق والمصادر والمراجعة.",
      },

      /* =====================================================
       * 5. SEO CONTENT WRITING
       * الكتابة المتوافقة مع محركات البحث
       * =================================================== */

      {
        id: "knowledge-24",
        title: "SEO Content Writing",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إنشاء محتوى مفيد وموثوق يلبي احتياجات المستخدم ويجيب عن نية البحث بدلاً من الكتابة لمحركات البحث فقط.",
      },

      {
        id: "knowledge-25",
        title: "Keyword Research",
        url: "https://ahrefs.com/keyword-generator",
        note: "البحث عن الكلمات المفتاحية وتحليل Search Volume وKeyword Difficulty وRelevance.",
      },

      {
        id: "knowledge-26",
        title: "Search Intent",
        url: "https://ahrefs.com/blog/search-intent/",
        note: "فهم نية البحث Informational وNavigational وCommercial وTransactional واختيار نوع المحتوى المناسب.",
      },

      {
        id: "knowledge-27",
        title: "On-Page SEO",
        url: "https://developers.google.com/search/docs",
        note: "تحسين Title وHeadings وURL وInternal Links والصور وتنظيم المحتوى.",
      },

      {
        id: "knowledge-28",
        title: "Topical Authority",
        url: "https://ahrefs.com/blog/topical-authority/",
        note: "بناء تغطية موضوعية متكاملة من خلال مجموعة مقالات مترابطة تغطي جوانب الموضوع.",
      },

      {
        id: "knowledge-29",
        title: "E-E-A-T",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "فهم Experience وExpertise وAuthoritativeness وTrustworthiness وأهمية إظهار الخبرة والمصداقية.",
      },

      {
        id: "knowledge-30",
        title: "Content Optimization",
        url: "https://search.google.com/search-console/",
        note: "تحديث المحتوى وتحسين العناوين والمعلومات والروابط بناءً على أداء الصفحات وبيانات البحث.",
      },

      /* =====================================================
       * 6. CONTENT TYPES
       * أنواع المحتوى
       * =================================================== */

      {
        id: "knowledge-31",
        title: "Blog Writing",
        url: "https://wordpress.org/documentation/",
        note: "كتابة المقالات التعليمية والإخبارية والتفسيرية والأدلة الشاملة والمقارنات.",
      },

      {
        id: "knowledge-32",
        title: "Website Content Writing",
        url: "https://www.nngroup.com/articles/writing-for-the-web/",
        note: "كتابة صفحات المواقع مثل Home وAbout وServices وProduct Pages وLanding Pages.",
      },

      {
        id: "knowledge-33",
        title: "Email Copywriting",
        url: "https://mailchimp.com/resources/email-marketing/",
        note: "كتابة Subject Lines ورسائل البريد الإلكتروني التسويقية والرسائل الترحيبية ورسائل البيع.",
      },

      {
        id: "knowledge-34",
        title: "Social Media Copywriting",
        url: "https://blog.hubspot.com/marketing/social-media-copywriting",
        note: "كتابة المنشورات والكابشن والرسائل التفاعلية لكل منصة بما يتناسب مع سلوك جمهورها.",
      },

      {
        id: "knowledge-35",
        title: "Product Description Writing",
        url: "https://www.shopify.com/blog/product-descriptions",
        note: "كتابة أوصاف المنتجات بطريقة توضح الخصائص والفوائد والاستخدامات وتعالج اعتراضات العملاء.",
      },

      {
        id: "knowledge-36",
        title: "Landing Page Copywriting",
        url: "https://unbounce.com/landing-page-articles/",
        note: "كتابة عناوين وعروض ومميزات وأدلة ثقة واعتراضات وCTA لصفحات الهبوط.",
      },

      {
        id: "knowledge-37",
        title: "Technical Writing",
        url: "https://developers.google.com/tech-writing",
        note: "كتابة الوثائق والشروحات والتعليمات التقنية بأسلوب واضح ودقيق ومنظم.",
      },

      /* =====================================================
       * 7. EDITING & PROOFREADING
       * التحرير والمراجعة
       * =================================================== */

      {
        id: "knowledge-38",
        title: "Content Editing",
        url: "https://www.grammarly.com/blog/",
        note: "مراجعة بنية النص وتسلسل الأفكار ووضوح الرسالة وتحسين الجمل وإزالة الحشو.",
      },

      {
        id: "knowledge-39",
        title: "Proofreading",
        url: "https://www.merriam-webster.com/",
        note: "مراجعة الأخطاء الإملائية والنحوية وعلامات الترقيم والتنسيق قبل النشر.",
      },

      {
        id: "knowledge-40",
        title: "Readability",
        url: "https://hemingwayapp.com/",
        note: "تحسين سهولة القراءة وتقليل الجمل المعقدة واستخدام فقرات وعناوين واضحة.",
      },

      {
        id: "knowledge-41",
        title: "Fact Checking",
        url: "https://www.reuters.com/fact-check/",
        note: "التحقق من صحة المعلومات والأرقام والاقتباسات والادعاءات قبل نشر المحتوى.",
      },

      /* =====================================================
       * 8. AI & MODERN CONTENT WRITING
       * الذكاء الاصطناعي والكتابة الحديثة
       * =================================================== */

      {
        id: "knowledge-42",
        title: "AI-Assisted Content Writing",
        url: "https://openai.com/academy/",
        note: "استخدام الذكاء الاصطناعي للمساعدة في البحث وتوليد الأفكار وإعداد المسودات والتحرير، مع مراجعة بشرية.",
      },

      {
        id: "knowledge-43",
        title: "Content Writing Trends",
        url: "https://contentmarketinginstitute.com/",
        note: "متابعة أحدث الاتجاهات في كتابة المحتوى مثل الفيديو القصير، البودكاست، التفاعلية، والتخصيص.",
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
          title: "Library and Reference Research",
          year: "قبل انتشار الإنترنت",
          url: "",
          note: "البحث عن المعلومات من الكتب والمراجع والموسوعات والمجلات المتخصصة، وجمع الحقائق والاقتباسات قبل كتابة المقالات والمواد التحريرية.",
        },
        {
          id: "before-2",
          title: "Manual Copywriting",
          year: "قبل انتشار برامج الكتابة",
          url: "",
          note: "كتابة المقالات والإعلانات والعناوين والمسودات يدويًا، وتجربة أكثر من صياغة للرسالة قبل اعتماد النسخة النهائية.",
        },
        {
          id: "before-3",
          title: "Printed Dictionaries and Thesauruses",
          year: "قبل انتشار الأدوات الرقمية",
          url: "",
          note: "استخدام القواميس الورقية للبحث عن معاني الكلمات والتهجئة الصحيحة، واستخدام المرادفات لتحسين اختيار المفردات وتجنب التكرار.",
        },
        {
          id: "before-4",
          title: "Manual Proofreading and Editing",
          year: "قبل انتشار برامج التدقيق",
          url: "",
          note: "مراجعة النصوص المطبوعة أو المكتوبة يدويًا لاكتشاف الأخطاء الإملائية والنحوية وعلامات الترقيم، ووضع علامات التحرير لتصحيح النسخة.",
        },
        {
          id: "before-5",
          title: "Newspaper and Magazine Clipping Files",
          year: "القرن العشرين",
          url: "",
          note: "جمع قصاصات الصحف والمجلات وتصنيفها حسب الموضوع والاحتفاظ بها كمراجع للأبحاث والمقالات والأفكار التحريرية.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/microsoft-365/word",
          note: "كتابة المستندات وتنسيق المقالات وإجراء المراجعات والتعديلات والتعاون على النصوص باستخدام التعليقات وتتبع التغييرات.",
        },
        {
          id: "tool-2",
          title: "LanguageTool",
          year: 2003,
          url: "https://languagetool.org/",
          note: "التدقيق الإملائي والنحوي وعلامات الترقيم بعدة لغات، ومنها العربية والإنجليزية بدرجات دعم مختلفة.",
        },
        {
          id: "tool-3",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "اكتشاف الموضوعات الرائجة ومقارنة الاهتمام بالكلمات المفتاحية حسب المنطقة والفترة الزمنية لاختيار موضوعات المقالات.",
        },
        {
          id: "tool-4",
          title: "Google Docs",
          year: 2006,
          url: "https://docs.google.com/",
          note: "كتابة المحتوى ومشاركته مع فريق العمل وإضافة التعليقات وتتبع التعديلات ومراجعة المقالات قبل النشر.",
        },
        {
          id: "tool-5",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تنظيم Content Calendar وجداول الكلمات المفتاحية ومتابعة حالة المقالات ومواعيد التسليم والنشر.",
        },
        {
          id: "tool-6",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "تحليل الكلمات المفتاحية والمنافسين واكتشاف فرص المحتوى وإجراء Topic Research وتحليل أداء المحتوى في نتائج البحث.",
        },
        {
          id: "tool-7",
          title: "Grammarly",
          year: 2009,
          url: "https://www.grammarly.com/",
          note: "مراجعة القواعد والإملاء والأسلوب والوضوح في الكتابة الإنجليزية، وتحسين جودة المقالات والنصوص قبل النشر.",
        },
        {
          id: "tool-8",
          title: "Ahrefs",
          year: 2010,
          url: "https://ahrefs.com/",
          note: "إجراء Keyword Research وتحليل المنافسين والروابط الخلفية واكتشاف الكلمات والموضوعات التي يمكن استهدافها بالمحتوى.",
        },
        {
          id: "tool-9",
          title: "Yoast SEO",
          year: 2010,
          url: "https://yoast.com/",
          note: "المساعدة في تحسين عناصر SEO للمقالات وصفحات WordPress، مثل العناوين والوصف التعريفي ووضوح المحتوى والروابط الداخلية.",
        },
        {
          id: "tool-10",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "إدارة مراحل إنتاج المقالات باستخدام Boards وCards، من مرحلة الفكرة والبحث والكتابة إلى المراجعة والنشر.",
        },
        {
          id: "tool-11",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "البحث عن الكلمات المفتاحية والحصول على تقديرات حجم البحث والمنافسة، واكتشاف عبارات يمكن استخدامها في تخطيط المقالات.",
        },
        {
          id: "tool-12",
          title: "Hemingway Editor",
          year: 2013,
          url: "https://hemingwayapp.com/",
          note: "تحسين Readability وتبسيط الجمل الطويلة وتقليل التعقيد في النصوص الإنجليزية لتسهيل القراءة والفهم.",
        },
        {
          id: "tool-13",
          title: "AnswerThePublic",
          year: 2014,
          url: "https://answerthepublic.com/",
          note: "اكتشاف أسئلة الجمهور والموضوعات المرتبطة بالكلمات المفتاحية، وتحويل استفسارات المستخدمين إلى أفكار للمقالات.",
        },
        {
          id: "tool-14",
          title: "Google Search Console",
          year: 2015,
          url: "https://search.google.com/search-console/",
          note: "تحليل الكلمات التي تجلب الزيارات للموقع ومتابعة Clicks وImpressions وCTR ومتوسط الترتيب، واكتشاف فرص تحسين المقالات.",
        },
        {
          id: "tool-15",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "إنشاء Content Calendar ومكتبة الأفكار وقواعد البيانات وتنظيم المشاريع والمراجع وContent Briefs.",
        },
        {
          id: "tool-16",
          title: "QuillBot",
          year: 2017,
          url: "https://quillbot.com/",
          note: "إعادة صياغة النصوص وتلخيصها وتحسين الكتابة الإنجليزية، مع ضرورة مراجعة المعنى النهائي وعدم الاعتماد على إعادة الصياغة دون تدقيق.",
        },
        {
          id: "tool-17",
          title: "ClickUp",
          year: 2017,
          url: "https://clickup.com/",
          note: "إدارة مشاريع المحتوى والمهام والمراجعات ومواعيد التسليم وسير العمل بين الكاتب والمحرر وفريق النشر.",
        },
        {
          id: "tool-18",
          title: "Rank Math",
          year: 2018,
          url: "https://rankmath.com/",
          note: "إدارة إعدادات SEO وتحسين المقالات وصفحات المواقع المبنية على WordPress، ومراجعة العناوين والوصف والبيانات المنظمة.",
        },
        {
          id: "tool-19",
          title: "AlsoAsked",
          year: 2019,
          url: "https://alsoasked.com/",
          note: "اكتشاف الأسئلة المرتبطة بموضوعات البحث وفهم العلاقات بين استفسارات المستخدمين، واستخدامها لبناء هيكل المقالات والأقسام.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Copy.ai",
          year: 2020,
          url: "https://www.copy.ai/",
          note: "إنشاء النصوص التسويقية وأفكار الحملات ورسائل البريد الإلكتروني ومواد التسويق والمبيعات، وتطوير مسودات أولية قابلة للتحرير.",
        },
        {
          id: "ai-2",
          title: "Writesonic",
          year: 2020,
          url: "https://writesonic.com/",
          note: "المساعدة في كتابة المقالات والمحتوى التسويقي وتطوير المسودات وتحسين المحتوى، مع مراجعة المعلومات والمصادر قبل النشر.",
        },
        {
          id: "ai-3",
          title: "Jasper AI",
          year: 2021,
          url: "https://www.jasper.ai/",
          note: "إنتاج المحتوى التسويقي وتطوير Brand Voice وإنشاء الحملات والرسائل التسويقية والحفاظ على أسلوب موحد للمحتوى.",
        },
        {
          id: "ai-4",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "البحث الأولي وتوليد أفكار المحتوى وإعداد Outlines وكتابة المسودات وتحسين الصياغة وتطوير Headlines وCTAs، مع التحقق من الحقائق والمراجع.",
        },
        {
          id: "ai-5",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث عن المعلومات ومراجعة المصادر والوصول إلى مراجع تساعد في إعداد المقالات، ومقارنة المعلومات قبل استخدامها في المحتوى.",
        },
        {
          id: "ai-6",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات الطويلة وتحرير النصوص وتطوير المقالات والكتابة المنظمة، ومراجعة المسودات وتحسين ترابط الأفكار.",
        },
        {
          id: "ai-7",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث وتلخيص المعلومات وتحليل النصوص وتوليد الأفكار والمسودات، والتعامل مع الملفات والمحتوى متعدد الوسائط.",
        },
      ],
    },
    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      /* =====================================================
       * 1. CONTENT WRITING FUNDAMENTALS
       * أساسيات كتابة المحتوى
       * =================================================== */

      {
        id: "practice-1",
        title: "Write a Professional Blog Article",
        url: "https://wordpress.org/",
        note: "كتابة مقال احترافي من 1000 إلى 1500 كلمة حول موضوع محدد، يشمل البحث وتجهيز العنوان والمقدمة والعناوين الفرعية والخاتمة وCTA.",
      },

      {
        id: "practice-2",
        title: "Write 10 Different Headlines",
        url: "https://coschedule.com/headline-analyzer",
        note: "كتابة 10 عناوين مختلفة لنفس الموضوع باستخدام أساليب Question وHow-to وNumbers وBenefit-driven Headlines.",
      },

      {
        id: "practice-3",
        title: "Rewrite and Improve Existing Content",
        url: "https://hemingwayapp.com/",
        note: "اختيار مقال ضعيف وإعادة كتابته لتحسين الوضوح وتسلسل الأفكار وتقليل الحشو وتصحيح الأخطاء.",
      },

      {
        id: "practice-4",
        title: "Create a Brand Voice Guide",
        url: "https://www.notion.com/",
        note: "إنشاء دليل يحدد شخصية العلامة التجارية ونبرة الكتابة والمصطلحات المفضلة والكلمات الممنوعة وأسلوب مخاطبة الجمهور.",
      },

      /* =====================================================
       * 2. COPYWRITING PROJECTS
       * مشروعات الكتابة الإقناعية
       * =================================================== */

      {
        id: "practice-5",
        title: "Write an AIDA Marketing Copy",
        url: "https://copyhackers.com/",
        note: "كتابة إعلان باستخدام Attention وInterest وDesire وAction لمنتج أو خدمة في السوق المصري.",
      },

      {
        id: "practice-6",
        title: "Write PAS Sales Copy",
        url: "https://copyblogger.com/",
        note: "كتابة نص تسويقي باستخدام Problem وAgitate وSolution لتوضيح مشكلة العميل وتقديم المنتج كحل مناسب.",
      },

      {
        id: "practice-7",
        title: "Write a Landing Page",
        url: "https://unbounce.com/landing-page-articles/",
        note: "إنشاء صفحة هبوط تشمل Headline وSubheadline وBenefits وFeatures وSocial Proof وFAQ وCTA.",
      },

      {
        id: "practice-8",
        title: "Write Product Descriptions",
        url: "https://www.shopify.com/blog/product-descriptions",
        note: "كتابة أوصاف احترافية لعشرة منتجات في متجر إلكتروني، مع التركيز على الفوائد والاستخدامات والاعتراضات الشرائية.",
      },

      {
        id: "practice-9",
        title: "Create an Email Marketing Sequence",
        url: "https://mailchimp.com/",
        note: "كتابة سلسلة من 5 رسائل بريد إلكتروني تشمل Welcome Email وEducational Email وProduct Introduction وOffer Email وFollow-up.",
      },

      {
        id: "practice-10",
        title: "Write a Complete Social Media Campaign",
        url: "https://business.facebook.com/",
        note: "إعداد 10 منشورات لحملة تسويقية تشمل Captions وHooks وCTAs وHashtags وتنوع الأهداف التسويقية.",
      },

      /* =====================================================
       * 3. SEO CONTENT WRITING
       * مشروعات كتابة محتوى SEO
       * =================================================== */

      {
        id: "practice-11",
        title: "Keyword Research Project",
        url: "https://search.google.com/search-console/",
        note: "اختيار مجال معين وتجميع 50 كلمة مفتاحية وتصنيفها حسب Search Intent وSearch Volume وTopic Relevance.",
      },

      {
        id: "practice-12",
        title: "Create an SEO Content Brief",
        url: "https://ahrefs.com/",
        note: "إنشاء Content Brief لمقال يشمل Primary Keyword وSecondary Keywords وSearch Intent والجمهور والعناوين المقترحة والأسئلة الشائعة.",
      },

      {
        id: "practice-13",
        title: "Write an SEO Optimized Article",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "كتابة مقال متوافق مع SEO يجيب عن نية البحث ويستخدم العناوين المنظمة والروابط الداخلية والمصادر الموثوقة.",
      },

      {
        id: "practice-14",
        title: "Build a Topic Cluster",
        url: "https://ahrefs.com/blog/topic-clusters/",
        note: "اختيار موضوع رئيسي وإنشاء Pillar Page وخمس مقالات فرعية مرتبطة به باستخدام Internal Linking.",
      },

      {
        id: "practice-15",
        title: "Optimize an Existing Blog Article",
        url: "https://search.google.com/search-console/",
        note: "تحليل مقال منشور وتطوير العنوان والمقدمة والمحتوى والعناوين والروابط بناءً على Search Intent وأداء الصفحة.",
      },

      /* =====================================================
       * 4. CONTENT STRATEGY
       * مشروعات استراتيجية المحتوى
       * =================================================== */

      {
        id: "practice-16",
        title: "Build a Monthly Content Calendar",
        url: "https://www.notion.com/templates/content-calendar",
        note: "إعداد خطة محتوى شهرية تتضمن 30 فكرة موزعة على Content Pillars والمنصات والأهداف ومواعيد النشر.",
      },

      {
        id: "practice-17",
        title: "Create Content Pillars",
        url: "https://buffer.com/resources/content-pillars/",
        note: "اختيار 4 إلى 6 محاور أساسية لعلامة تجارية وتوليد أفكار متنوعة لكل محور.",
      },

      {
        id: "practice-18",
        title: "Competitor Content Analysis",
        url: "https://www.semrush.com/",
        note: "تحليل محتوى 3 منافسين من حيث الموضوعات والأسلوب والتنسيقات ونقاط القوة والفجوات وفرص المحتوى.",
      },

      {
        id: "practice-19",
        title: "Create a Content Marketing Funnel",
        url: "https://blog.hubspot.com/marketing/marketing-funnel",
        note: "إعداد محتوى لمراحل Awareness وConsideration وConversion وRetention مع تحديد الهدف والرسالة لكل مرحلة.",
      },

      {
        id: "practice-20",
        title: "Repurpose One Piece of Content",
        url: "https://blog.hubspot.com/marketing/content-repurposing",
        note: "تحويل مقال واحد إلى 5 منشورات سوشيال ميديا و3 أفكار Reels ورسالة بريد إلكتروني وInfographic.",
      },

      /* =====================================================
       * 5. EGYPTIAN MARKET PROJECTS
       * مشروعات تطبيقية للسوق المصري
       * =================================================== */

      {
        id: "practice-21",
        title: "Egyptian E-commerce Content Project",
        url: "https://www.shopify.com/",
        note: "إعداد محتوى لمتجر إلكتروني مصري يشمل أوصاف المنتجات والعروض والمميزات والأسئلة الشائعة وسياسة الاستبدال والاسترجاع.",
      },

      {
        id: "practice-22",
        title: "Egyptian Real Estate Content Project",
        url: "https://www.facebook.com/business/",
        note: "كتابة محتوى لشركة عقارات يشمل وصف الوحدات والمشروعات والمناطق والمميزات والمنشورات البيعية.",
      },

      {
        id: "practice-23",
        title: "Egyptian Medical Content Project",
        url: "https://www.who.int/",
        note: "كتابة محتوى توعوي لعيادة أو مركز طبي مع الاعتماد على مصادر طبية موثوقة ومراجعة المعلومات من متخصص مؤهل.",
      },

      {
        id: "practice-24",
        title: "Egyptian Education Content Project",
        url: "https://www.hubspot.com/",
        note: "إنشاء محتوى لمنصة تعليمية يشمل وصف الكورسات والمقالات التعليمية والمنشورات الترويجية ورسائل التسجيل.",
      },

      {
        id: "practice-25",
        title: "Egyptian Restaurant Content Project",
        url: "https://business.instagram.com/",
        note: "إعداد خطة محتوى لمطعم تشمل وصف الأطباق والعروض والمنشورات التفاعلية ومحتوى المناسبات.",
      },

      /* =====================================================
       * 6. PORTFOLIO PROJECTS
       * مشروعات بناء معرض الأعمال
       * =================================================== */

      {
        id: "practice-26",
        title: "Build a Content Writing Portfolio",
        url: "https://www.notion.com/",
        note: "إنشاء Portfolio يحتوي على 3 مقالات SEO و5 منشورات سوشيال ميديا وصفحة هبوط و5 أوصاف منتجات وحملة بريد إلكتروني.",
      },

      {
        id: "practice-27",
        title: "Create a Complete Brand Content Kit",
        url: "https://www.canva.com/",
        note: "إعداد ملف متكامل لعلامة تجارية يحتوي على Brand Voice وContent Pillars وContent Calendar ونماذج كتابة متنوعة.",
      },

      {
        id: "practice-28",
        title: "Create a Freelance Writing Proposal",
        url: "https://www.upwork.com/",
        note: "كتابة عرض احترافي لعميل يشمل فهم المشروع ونطاق العمل والمخرجات والمدة والتعديلات والسعر.",
      },

      {
        id: "practice-29",
        title: "Build a Content Case Study",
        url: "https://lookerstudio.google.com/",
        note: "توثيق مشروع محتوى من مرحلة البحث حتى النشر، مع توضيح الأهداف والقرارات والنتائج الفعلية إن توفرت.",
      },
    ],
    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      /* =====================================================
       * 1. WRITING QUALITY PROBLEMS
       * مشكلات جودة الكتابة
       * =================================================== */

      {
        id: "troubleshooting-1",
        title: "ضعف المقدمة وعدم جذب انتباه القارئ",
        url: "https://copyblogger.com/",
        note: "استخدام Hook واضح يبدأ بسؤال أو مشكلة أو إحصائية موثوقة أو فائدة مباشرة، وربط المقدمة باحتياج القارئ.",
      },

      {
        id: "troubleshooting-2",
        title: "وجود حشو وتكرار في المحتوى",
        url: "https://hemingwayapp.com/",
        note: "حذف الجمل المتكررة والمعلومات غير الضرورية، واختصار الفقرات، والتأكد من أن كل جزء يقدم قيمة جديدة.",
      },

      {
        id: "troubleshooting-3",
        title: "ضعف ترابط الأفكار",
        url: "https://developers.google.com/tech-writing",
        note: "إعادة تنظيم المقال إلى مقدمة وأقسام منطقية واستخدام Transitional Phrases والانتقال التدريجي بين الأفكار.",
      },

      {
        id: "troubleshooting-4",
        title: "صعوبة فهم المحتوى",
        url: "https://www.nngroup.com/articles/writing-for-the-web/",
        note: "تقليل الجمل الطويلة واستخدام لغة تناسب الجمهور والعناوين الواضحة والأمثلة العملية والقوائم.",
      },

      {
        id: "troubleshooting-5",
        title: "عدم ثبات Tone of Voice",
        url: "https://contentmarketinginstitute.com/",
        note: "إعداد Brand Voice Guidelines وتحديد شخصية العلامة التجارية ومستوى الرسمية والمصطلحات المعتمدة.",
      },

      {
        id: "troubleshooting-6",
        title: "كثرة الأخطاء الإملائية والنحوية",
        url: "https://languagetool.org/",
        note: "استخدام أدوات التدقيق ثم إجراء مراجعة بشرية نهائية، مع التأكد من صحة التراكيب والمعنى وعلامات الترقيم.",
      },

      /* =====================================================
       * 2. RESEARCH PROBLEMS
       * مشكلات البحث وجمع المعلومات
       * =================================================== */

      {
        id: "troubleshooting-7",
        title: "عدم كفاية المعلومات قبل الكتابة",
        url: "https://scholar.google.com/",
        note: "توسيع البحث باستخدام المصادر الرسمية والدراسات والتقارير ومراجعة الأسئلة الشائعة وتجارب العملاء.",
      },

      {
        id: "troubleshooting-8",
        title: "وجود معلومات غير دقيقة",
        url: "https://www.reuters.com/fact-check/",
        note: "الرجوع إلى المصدر الأصلي والتحقق من الأرقام والتواريخ والادعاءات وعدم نشر معلومات غير مثبتة.",
      },

      {
        id: "troubleshooting-9",
        title: "عدم فهم الجمهور المستهدف",
        url: "https://www.hubspot.com/",
        note: "إجراء Audience Research وتحليل تعليقات العملاء ومراجعات المنتجات والمحادثات لتحديد احتياجات الجمهور ولغته.",
      },

      {
        id: "troubleshooting-10",
        title: "تكرار أفكار المنافسين وعدم التميز",
        url: "https://www.semrush.com/",
        note: "تحليل Content Gap وإضافة زاوية جديدة وأمثلة أصلية وتجارب عملية ومعلومات ذات قيمة حقيقية.",
      },

      {
        id: "troubleshooting-11",
        title: "صعوبة إيجاد أفكار محتوى جديدة",
        url: "https://trends.google.com/",
        note: "استخدام Google Trends وأسئلة الجمهور وKeyword Research وContent Repurposing لإنشاء أفكار جديدة.",
      },

      /* =====================================================
       * 3. SEO CONTENT PROBLEMS
       * مشكلات كتابة محتوى SEO
       * =================================================== */

      {
        id: "troubleshooting-12",
        title: "المقال لا يظهر في نتائج Google",
        url: "https://search.google.com/search-console/",
        note: "مراجعة الفهرسة وTechnical SEO وSearch Intent وجودة المحتوى والروابط الداخلية، وعدم افتراض أن المشكلة في الكتابة وحدها.",
      },

      {
        id: "troubleshooting-13",
        title: "استهداف كلمة مفتاحية غير مناسبة",
        url: "https://ahrefs.com/",
        note: "إعادة تقييم Search Intent ومدى ارتباط الكلمة بالموضوع والجمهور والمنتج قبل البدء في الكتابة.",
      },

      {
        id: "troubleshooting-14",
        title: "ضعف Organic CTR",
        url: "https://search.google.com/search-console/",
        note: "تحليل العنوان والوصف ومدى توافقهما مع نية البحث، واختبار تحسين العناوين دون التضليل أو المبالغة.",
      },

      {
        id: "troubleshooting-15",
        title: "Keyword Cannibalization",
        url: "https://ahrefs.com/blog/keyword-cannibalization/",
        note: "تحديد الصفحات التي تستهدف نفس نية البحث ومراجعة إمكانية دمج المحتوى أو إعادة تحديد دور كل صفحة.",
      },

      {
        id: "troubleshooting-16",
        title: "ضعف Internal Linking",
        url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
        note: "إضافة روابط داخلية ذات صلة باستخدام Anchor Text واضح يساعد المستخدم ومحركات البحث على اكتشاف الصفحات المرتبطة.",
      },

      {
        id: "troubleshooting-17",
        title: "انخفاض ترتيب مقال بعد فترة",
        url: "https://search.google.com/search-console/",
        note: "مراجعة تغيرات نتائج البحث والمنافسين وحداثة المعلومات وSearch Intent وجودة المحتوى والبيانات التاريخية.",
      },

      {
        id: "troubleshooting-18",
        title: "ضعف المحتوى مقارنة بالمنافسين",
        url: "https://www.semrush.com/",
        note: "تحديد المعلومات الناقصة والأسئلة غير المجابة وإضافة أمثلة وبيانات وخبرات أصلية بدلاً من زيادة الكلمات دون داعٍ.",
      },

      /* =====================================================
       * 4. COPYWRITING & CONVERSION PROBLEMS
       * مشكلات الكتابة الإقناعية والتحويل
       * =================================================== */

      {
        id: "troubleshooting-19",
        title: "ضعف استجابة الجمهور للإعلانات",
        url: "https://www.facebook.com/business/",
        note: "مراجعة Hook والعرض والجمهور والرسالة الإعلانية وCTA والتنسيق مع فريق Media Buying لاختبار نسخ مختلفة.",
      },

      {
        id: "troubleshooting-20",
        title: "انخفاض Conversion Rate لصفحة الهبوط",
        url: "https://unbounce.com/landing-page-articles/",
        note: "مراجعة وضوح العرض والعنوان والفوائد وأدلة الثقة والاعتراضات وCTA، بالتعاون مع فريق CRO والتصميم.",
      },

      {
        id: "troubleshooting-21",
        title: "ضعف Click Through Rate للروابط",
        url: "https://mailchimp.com/resources/",
        note: "تحسين النص المحيط بالرابط وتوضيح الفائدة المتوقعة وجعل CTA مباشراً ومناسباً لمرحلة العميل.",
      },

      {
        id: "troubleshooting-22",
        title: "عدم وضوح القيمة التسويقية للمنتج",
        url: "https://copyhackers.com/",
        note: "تحويل Features إلى Benefits وربطها باحتياجات العميل وإبراز القيمة التي تميز المنتج عن البدائل.",
      },

      {
        id: "troubleshooting-23",
        title: "ارتفاع معدل التخلي عن قراءة المحتوى",
        url: "https://clarity.microsoft.com/",
        note: "مراجعة بنية الصفحة وطول الفقرات ووضوح العناوين وموقع المعلومات المهمة وتجربة المستخدم.",
      },

      /* =====================================================
       * 5. CONTENT PRODUCTION PROBLEMS
       * مشكلات إنتاج وتسليم المحتوى
       * =================================================== */

      {
        id: "troubleshooting-24",
        title: "التأخر في تسليم المقالات",
        url: "https://trello.com/",
        note: "تقدير وقت البحث والكتابة والمراجعة بشكل منفصل، وتقسيم المشاريع الكبيرة إلى مهام صغيرة بموعد واضح.",
      },

      {
        id: "troubleshooting-25",
        title: "كثرة التعديلات من العميل",
        url: "https://www.notion.com/",
        note: "الاتفاق على Brief واضح ونطاق العمل وعدد جولات التعديل ومعايير قبول المحتوى قبل بدء التنفيذ.",
      },

      {
        id: "troubleshooting-26",
        title: "عدم وضوح Content Brief",
        url: "https://contentmarketinginstitute.com/",
        note: "تحديد الهدف والجمهور والمنصة والموضوع والكلمات المفتاحية والرسالة الأساسية والـ Deliverables.",
      },

      {
        id: "troubleshooting-27",
        title: "اختلاف أسلوب الكتابة بين أعضاء الفريق",
        url: "https://www.notion.com/",
        note: "إنشاء Editorial Guidelines ومكتبة نماذج معتمدة وتحديد آلية مراجعة موحدة.",
      },

      {
        id: "troubleshooting-28",
        title: "عدم القدرة على تقدير وقت الكتابة",
        url: "https://clickup.com/",
        note: "تسجيل الوقت الفعلي للبحث والكتابة والتحرير في المشاريع السابقة واستخدامه لتقدير المشاريع القادمة.",
      },

      /* =====================================================
       * 6. AI CONTENT PROBLEMS
       * مشكلات استخدام الذكاء الاصطناعي
       * =================================================== */

      {
        id: "troubleshooting-29",
        title: "المحتوى الناتج عن AI عام ومكرر",
        url: "https://openai.com/academy/",
        note: "تقديم سياق واضح للجمهور والمنتج ونبرة العلامة التجارية، وإضافة أمثلة وخبرة بشرية ومعلومات أصلية.",
      },

      {
        id: "troubleshooting-30",
        title: "وجود معلومات مختلقة في AI Content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "التحقق من كل معلومة وأرقام وإحصاءات وروابط ومراجع بالرجوع إلى المصادر الأصلية.",
      },

      {
        id: "troubleshooting-31",
        title: "تشابه المحتوى مع مصادر أخرى",
        url: "https://www.copyscape.com/",
        note: "إعادة بناء المحتوى انطلاقاً من البحث والفهم وإضافة قيمة أصلية، وعدم الاكتفاء بإعادة صياغة النصوص المنشورة.",
      },

      {
        id: "troubleshooting-32",
        title: "عدم اتساق المحتوى مع هوية العلامة التجارية",
        url: "https://www.jasper.ai/",
        note: "تحديد Brand Voice واستخدام أمثلة مرجعية ومراجعة المخرجات قبل النشر.",
      },
    ],
    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      /* =====================================================
       * JUNIOR CONTENT WRITER
       * =================================================== */

      junior: [
        {
          id: "junior-day-1",
          title: "يوم البحث وتجهيز أول مقال",
          url: "https://trends.google.com/",
          note: "استلام Content Brief وفهم الموضوع والجمهور، والبحث عن المعلومات والمصادر والكلمات المفتاحية وتجهيز Outline للمقال.",
        },

        {
          id: "junior-day-2",
          title: "يوم كتابة مقال Blog Post",
          url: "https://docs.google.com/",
          note: "كتابة مقال من 800 إلى 1200 كلمة، يشمل العنوان والمقدمة والعناوين الفرعية والأمثلة والخاتمة.",
        },

        {
          id: "junior-day-3",
          title: "يوم كتابة Social Media Captions",
          url: "https://business.facebook.com/",
          note: "كتابة مجموعة منشورات لفيسبوك وإنستجرام، وتجهيز Hooks وCaptions وCTAs بالتنسيق مع فريق التصميم.",
        },

        {
          id: "junior-day-4",
          title: "يوم مراجعة وتحرير المحتوى",
          url: "https://languagetool.org/",
          note: "مراجعة المقالات من حيث الإملاء والنحو والوضوح والترابط وتنسيق العناوين وتنفيذ ملاحظات Content Editor.",
        },

        {
          id: "junior-day-5",
          title: "يوم كتابة أوصاف المنتجات",
          url: "https://www.shopify.com/",
          note: "كتابة أوصاف المنتجات وتوضيح المميزات والفوائد والاستخدامات والأسئلة المتكررة والرسائل البيعية.",
        },

        {
          id: "junior-day-6",
          title: "يوم إعداد Content Calendar",
          url: "https://www.notion.com/",
          note: "تجميع أفكار المحتوى وتنظيمها حسب Content Pillars وتحديد نوع المحتوى والمنصة والموعد وحالة التنفيذ.",
        },

        {
          id: "junior-day-7",
          title: "يوم تعلم SEO Content Writing",
          url: "https://search.google.com/search-console/",
          note: "البحث عن الكلمات المفتاحية وفهم Search Intent وكتابة Title وMeta Description وتحسين العناوين والروابط الداخلية.",
        },

        {
          id: "junior-day-8",
          title: "يوم كتابة Email Content",
          url: "https://mailchimp.com/",
          note: "كتابة Subject Lines ورسائل بريد إلكتروني تسويقية، مع تحديد الهدف والرسالة الأساسية وCTA.",
        },

        {
          id: "junior-day-9",
          title: "يوم متابعة أداء المحتوى",
          url: "https://analytics.google.com/",
          note: "مراجعة زيارات المقالات ومصادر الزيارات والتفاعل والنتائج الأولية وتسجيل الملاحظات في تقرير أسبوعي.",
        },

        {
          id: "junior-day-10",
          title: "يوم التنسيق مع فريق التسويق",
          url: "https://trello.com/",
          note: "حضور اجتماع المحتوى واستلام المهام والتنسيق مع Designer وSEO Specialist وSocial Media Specialist.",
        },
      ],

      /* =====================================================
       * SENIOR CONTENT WRITER
       * =================================================== */

      senior: [
        {
          id: "senior-day-1",
          title: "يوم مراجعة استراتيجية المحتوى",
          url: "https://contentmarketinginstitute.com/",
          note: "مراجعة أهداف المحتوى والجمهور وContent Pillars وتحديد الأولويات والموضوعات التي تخدم أهداف النشاط التجاري.",
        },

        {
          id: "senior-day-2",
          title: "يوم إعداد Content Briefs للفريق",
          url: "https://www.notion.com/",
          note: "تجهيز Briefs تفصيلية للكتّاب تشمل الهدف والجمهور والكلمات المفتاحية والمصادر والرسائل الأساسية ومخرجات المشروع.",
        },

        {
          id: "senior-day-3",
          title: "يوم مراجعة المقالات قبل النشر",
          url: "https://docs.google.com/",
          note: "مراجعة جودة المحتوى ودقة المعلومات واللغة وTone of Voice وSEO والتأكد من الالتزام بمعايير العلامة التجارية.",
        },

        {
          id: "senior-day-4",
          title: "يوم تطوير SEO Content Strategy",
          url: "https://ahrefs.com/",
          note: "تحليل Keyword Opportunities وSearch Intent وContent Gaps وتحديد أولويات المقالات والصفحات المستهدفة.",
        },

        {
          id: "senior-day-5",
          title: "يوم تحليل أداء المحتوى",
          url: "https://search.google.com/search-console/",
          note: "تحليل Organic Traffic وImpressions وCTR وEngagement وConversions وتحديد المحتوى الذي يحتاج إلى تحديث.",
        },

        {
          id: "senior-day-6",
          title: "يوم تطوير Copywriting للحملات",
          url: "https://copyhackers.com/",
          note: "مراجعة الرسائل التسويقية والعناوين والـ CTAs وصفحات الهبوط بالتعاون مع فريق Performance Marketing.",
        },

        {
          id: "senior-day-7",
          title: "يوم إدارة فريق Content Writers",
          url: "https://clickup.com/",
          note: "توزيع المهام ومراجعة الإنتاج وتحديد مواعيد التسليم وتقديم Feedback وتطوير مهارات أعضاء الفريق.",
        },

        {
          id: "senior-day-8",
          title: "يوم تحليل المنافسين وفجوات المحتوى",
          url: "https://www.semrush.com/",
          note: "تحليل محتوى المنافسين واكتشاف الموضوعات غير المغطاة وتحديد فرص التميز وإضافة قيمة جديدة للجمهور.",
        },

        {
          id: "senior-day-9",
          title: "يوم تطوير Brand Voice",
          url: "https://contentmarketinginstitute.com/",
          note: "مراجعة شخصية العلامة التجارية وتحديث Editorial Guidelines وتوحيد أسلوب الكتابة في مختلف القنوات.",
        },

        {
          id: "senior-day-10",
          title: "يوم التخطيط للمحتوى الشهري",
          url: "https://lookerstudio.google.com/",
          note: "مراجعة نتائج الشهر السابق وتحديد أهداف الشهر الجديد وتوزيع الموضوعات والموارد ومواعيد الإنتاج والنشر.",
        },
      ],
      /* =====================================================
       * AI-ASSISTED CONTENT WRITING
       * =================================================== */

      aiAssisted: {
        research: {
          title: "AI-Assisted Content Research",
          description:
            "استخدام AI في البحث عن المعلومات والكلمات المفتاحية والمصادر وفهم الجمهور قبل كتابة المحتوى، مع التحقق من المعلومات من مصادرها الأصلية.",
          days: [
            {
              id: "ai-research-1",
              title: "يوم البحث عن موضوع المقال",
              url: "https://www.perplexity.ai/",
              note: "استخدام Perplexity للبحث عن الموضوع وجمع المعلومات من مصادر متعددة واستخراج النقاط المهمة التي يحتاج الكاتب إلى تغطيتها في المقال.",
            },
            {
              id: "ai-research-2",
              title: "يوم اكتشاف Search Intent",
              url: "https://chatgpt.com/",
              note: "تحليل الكلمات المفتاحية ونتائج البحث لفهم ما يريده المستخدم فعليًا: معلومات أم مقارنة أم شراء أم الوصول إلى خدمة، ثم تحديد نوع المحتوى المناسب.",
            },
            {
              id: "ai-research-3",
              title: "يوم بناء Article Outline",
              url: "https://chatgpt.com/",
              note: "إدخال الـ Content Brief والكلمات المفتاحية إلى AI لإنشاء هيكل المقال والعناوين الرئيسية والفرعية والأسئلة التي يجب الإجابة عنها.",
            },
            {
              id: "ai-research-4",
              title: "يوم تحليل المنافسين",
              url: "https://www.semrush.com/",
              note: "تحليل المقالات المنافسة والكلمات المفتاحية والموضوعات التي تغطيها، واستخدام AI لاكتشاف المعلومات الناقصة والزوايا التي يمكن تقديم قيمة إضافية من خلالها.",
            },
            {
              id: "ai-research-5",
              title: "يوم التحقق من المعلومات والمصادر",
              url: "https://www.perplexity.ai/",
              note: "استخدام AI للوصول إلى الدراسات والإحصائيات والمصادر المرتبطة بالمقال، ثم فتح الروابط الأصلية ومراجعة دقة الأرقام والاقتباسات قبل الكتابة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Content Analysis",
          description:
            "استخدام AI لتحليل النصوص والمقالات وتقييم جودتها ووضوحها وملاءمتها للجمهور ومحركات البحث.",
          days: [
            {
              id: "ai-analysis-1",
              title: "يوم تحليل جودة المقال",
              url: "https://chatgpt.com/",
              note: "إدخال المقال إلى AI لمراجعة وضوح الفكرة وتسلسل الفقرات واكتمال الموضوع وتحديد الأجزاء التي تحتاج إلى شرح أو أمثلة إضافية.",
            },
            {
              id: "ai-analysis-2",
              title: "يوم تحليل Readability",
              url: "https://www.grammarly.com/",
              note: "مراجعة سهولة القراءة وطول الجمل واختيار الكلمات والنبرة والأسلوب، وتحديد الجمل المعقدة التي تحتاج إلى إعادة صياغة.",
            },
            {
              id: "ai-analysis-3",
              title: "يوم تحليل Keyword Coverage",
              url: "https://ahrefs.com/",
              note: "مراجعة الكلمات المفتاحية والموضوعات المرتبطة بها داخل المقال، وتحديد النقاط المهمة التي لم يتم تناولها دون حشو الكلمات المفتاحية.",
            },
            {
              id: "ai-analysis-4",
              title: "يوم تحليل Brand Voice",
              url: "https://chatgpt.com/",
              note: "مقارنة المقال مع Brand Voice Guidelines وعينات الكتابة السابقة، واكتشاف الاختلافات في النبرة والمصطلحات وطريقة مخاطبة الجمهور.",
            },
            {
              id: "ai-analysis-5",
              title: "يوم تحليل أداء المقالات",
              url: "https://search.google.com/search-console/",
              note: "تحليل بيانات Impressions وClicks وCTR ومتوسط ترتيب الكلمات المفتاحية، واستخدام AI لتفسير النتائج واقتراح المقالات التي تحتاج إلى تحديث.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Content Production",
          description:
            "استخدام AI لإنتاج المسودات النصية وتحريرها وتحويل المحتوى إلى صيغ مختلفة، مع الحفاظ على الأصالة ودقة المعلومات والتحرير البشري.",
          days: [
            {
              id: "ai-production-1",
              title: "يوم كتابة Blog Post باستخدام AI",
              url: "https://chatgpt.com/",
              note: "إعداد مسودة مقال كاملة بناءً على Content Brief وArticle Outline والمصادر المعتمدة، ثم إعادة الكتابة والتحرير وإضافة الخبرة والأمثلة والقيمة الأصلية.",
            },
            {
              id: "ai-production-2",
              title: "يوم إعادة صياغة المحتوى",
              url: "https://www.grammarly.com/ai-writing-assistant",
              note: "استخدام Grammarly AI لتحسين صياغة الجمل وتعديل النبرة وتقليل التكرار وزيادة الوضوح، دون تغيير المعنى أو إضافة معلومات غير صحيحة.",
            },
            {
              id: "ai-production-3",
              title: "يوم كتابة SEO Titles وMeta Descriptions",
              url: "https://chatgpt.com/",
              note: "إنشاء اقتراحات لعناوين SEO ووصف Meta Description بناءً على Search Intent والكلمة المفتاحية، ثم اختيار الصياغة الأكثر وضوحًا وجاذبية للمستخدم.",
            },
            {
              id: "ai-production-4",
              title: "يوم كتابة Product Descriptions",
              url: "https://chatgpt.com/",
              note: "تحويل مواصفات المنتجات ومميزاتها المؤكدة إلى أوصاف واضحة تبرز الفوائد والاستخدامات وتجيب عن أسئلة العملاء، مع تجنب اختراع مواصفات غير موجودة.",
            },
            {
              id: "ai-production-5",
              title: "يوم كتابة Email Copy",
              url: "https://www.mailchimp.com/",
              note: "استخدام AI لاقتراح Subject Lines وEmail Body وCTAs لرسائل الترحيب والعروض والمتابعة، ثم تعديل الرسائل حسب مرحلة العميل والهدف التسويقي.",
            },
            {
              id: "ai-production-6",
              title: "يوم كتابة Landing Page Copy",
              url: "https://chatgpt.com/",
              note: "تجهيز مسودات Hero Headlines وValue Propositions وBenefits وFAQs وCTAs لصفحات الهبوط، مع التأكد من وضوح العرض ومصداقية الوعود التسويقية.",
            },
            {
              id: "ai-production-7",
              title: "يوم تحويل المقال إلى محتوى متعدد",
              url: "https://chatgpt.com/",
              note: "تحويل مقال طويل إلى LinkedIn Posts وSocial Captions وEmail Newsletter وShort Video Scripts مع تكييف الرسالة لكل منصة بدل نسخ النص نفسه.",
            },
            {
              id: "ai-production-8",
              title: "يوم إنتاج المحتوى متعدد اللغات",
              url: "https://www.deepl.com/write",
              note: "استخدام DeepL Write وأدوات الترجمة لتحسين الصياغة وإعداد نسخ بلغات مختلفة، ثم مراجعة المصطلحات والسياق الثقافي بواسطة شخص يجيد اللغة المستهدفة.",
            },
          ],
        },

        automation: {
          title: "AI Content Writing Automation",
          description:
            "أتمتة مراحل استقبال طلبات الكتابة والبحث وتجهيز المسودات والمراجعة والتسليم باستخدام AI وربط التطبيقات.",
          days: [
            {
              id: "ai-automation-1",
              title: "يوم أتمتة استقبال Content Briefs",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يستقبل طلبات كتابة المحتوى من Form أو Project Management Tool، ويستخرج نوع المحتوى والموضوع والجمهور والموعد ثم ينظم الطلبات في قائمة العمل.",
            },
            {
              id: "ai-automation-2",
              title: "يوم أتمتة البحث وتجهيز Outline",
              url: "https://n8n.io/",
              note: "ربط مصادر البحث بنموذج AI لتجميع المعلومات وتجهيز Article Outline أولي، ثم حفظ النتائج وروابط المصادر في مستند للمراجعة.",
            },
            {
              id: "ai-automation-3",
              title: "يوم أتمتة إنشاء مسودات المقالات",
              url: "https://www.make.com/",
              note: "إنشاء Workflow يستقبل Brief معتمدًا ويرسله إلى AI لإعداد المسودة الأولى، ثم يحفظ المستند ويرسل إشعارًا للكاتب لمراجعته وتحريره.",
            },
            {
              id: "ai-automation-4",
              title: "يوم أتمتة Content Quality Checks",
              url: "https://n8n.io/",
              note: "إنشاء خطوات مراجعة تلقائية للأخطاء اللغوية والتنسيق والعناوين والروابط والكلمات المفتاحية، وإرسال قائمة بالملاحظات إلى الكاتب قبل التسليم.",
            },
            {
              id: "ai-automation-5",
              title: "يوم أتمتة نشر المقالات",
              url: "https://wordpress.org/",
              note: "ربط مستندات المحتوى المعتمدة بـ WordPress لإنشاء Drafts تتضمن العنوان والمحتوى والتصنيفات وبيانات SEO، مع إبقاء النشر النهائي تحت موافقة المحرر.",
            },
            {
              id: "ai-automation-6",
              title: "يوم أتمتة تحديث المحتوى القديم",
              url: "https://n8n.io/",
              note: "تجميع المقالات التي تحتاج إلى مراجعة بناءً على تاريخ التحديث وبيانات الأداء، ثم استخدام AI لإعداد قائمة بالمعلومات والروابط والأجزاء التي تحتاج إلى تحديث.",
            },
          ],
        },

        appBuilder: {
          title: "AI Writing Apps & Tools Building",
          description:
            "بناء تطبيقات مساعدة للكتّاب والمحررين باستخدام أدوات AI لبناء واجهات وأنظمة صغيرة لتنظيم الكتابة ومراجعة المحتوى.",
          days: [
            {
              id: "ai-app-1",
              title: "يوم بناء AI Article Writer",
              url: "https://lovable.dev/",
              note: "بناء تطبيق يستقبل الموضوع والكلمات المفتاحية والجمهور والـ Content Brief، ثم يساعد الكاتب في إنشاء Outline ومسودة أولية قابلة للتحرير.",
            },
            {
              id: "ai-app-2",
              title: "يوم بناء SEO Content Assistant",
              url: "https://bolt.new/",
              note: "إنشاء أداة تستقبل المقال والكلمات المفتاحية وتعرض العناوين وMeta Description والموضوعات الفرعية والأسئلة التي تحتاج إلى تغطية.",
            },
            {
              id: "ai-app-3",
              title: "يوم بناء Brand Voice Checker",
              url: "https://replit.com/",
              note: "تطوير أداة تقارن النصوص مع قواعد نبرة العلامة التجارية وعينات الكتابة المعتمدة، وتعرض الجمل التي تحتاج إلى تعديل مع أسباب الملاحظات.",
            },
            {
              id: "ai-app-4",
              title: "يوم بناء Content Brief Generator",
              url: "https://lovable.dev/",
              note: "إنشاء تطبيق يحول فكرة المقال وبيانات الجمهور والكلمات المفتاحية إلى Content Brief منظم يتضمن الهدف والرسالة والـ Search Intent والعناوين المقترحة.",
            },
            {
              id: "ai-app-5",
              title: "يوم بناء Content Repurposing Tool",
              url: "https://bolt.new/",
              note: "بناء أداة تحول المقال الواحد إلى عدة صيغ مثل Social Posts وEmail Copy وLinkedIn Posts وVideo Scripts، مع إمكانية تعديل كل مخرج بصورة مستقلة.",
            },
          ],
        },
      },

      /* =====================================================
       * AI AGENT CONTENT WRITING
       * =================================================== */

      aiAgent: {
        singleAgent: {
          title: "AI Content Writing Agent",
          description:
            "وكيل ذكاء اصطناعي ينفذ مهام الكتابة من استلام الـ Brief والبحث وتجهيز الهيكل إلى كتابة المسودة ومراجعتها وتسليمها، باستخدام المصادر والأدوات المصرح بها.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "يوم تشغيل Content Research Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "استقبال موضوع المقال والبحث في المصادر المحددة وجمع المعلومات والإحصائيات والاقتباسات، ثم تسليم ملخص منظم يتضمن روابط المصادر ونقاط التحقق.",
            },
            {
              id: "ai-agent-single-2",
              title: "يوم تشغيل SEO Brief Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "تحليل الكلمة المفتاحية وSearch Intent والموضوعات المرتبطة بها، ثم تجهيز Content Brief يشمل الجمهور والهدف والعناوين والأسئلة المقترحة.",
            },
            {
              id: "ai-agent-single-3",
              title: "يوم تشغيل Article Writing Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "تنفيذ خطوات كتابة المقال من الـ Outline إلى المسودة الكاملة، مع الالتزام بطول المحتوى وأسلوب الكتابة والمصادر والتعليمات المحددة.",
            },
            {
              id: "ai-agent-single-4",
              title: "يوم تشغيل Copywriting Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "إعداد نسخ متعددة للعناوين الإعلانية والـ Headlines والـ CTAs وصفحات الهبوط، مع توضيح الاختلاف بين كل نسخة والهدف الذي تخدمه.",
            },
            {
              id: "ai-agent-single-5",
              title: "يوم تشغيل Content Editor Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "مراجعة المسودة لاكتشاف التكرار والأخطاء اللغوية وضعف الترابط والمعلومات غير المدعومة، ثم اقتراح تعديلات مع الحفاظ على المعنى الأصلي.",
            },
            {
              id: "ai-agent-single-6",
              title: "يوم تشغيل Content Update Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "مراجعة المقالات القديمة وتحديد المعلومات التي قد تكون تغيرت والروابط التي تحتاج إلى فحص، ثم تجهيز مقترح تحديث للكاتب أو المحرر.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Content Writing System",
          description:
            "منظومة من الوكلاء المتخصصين تتعاون لإنتاج المحتوى؛ كل Agent مسؤول عن مرحلة محددة، بينما يتولى Supervisor تنسيق انتقال المهام وتجميع المخرجات، ويعتمد الكاتب أو المحرر النتائج النهائية.",
          agents: {
            researchAgent: {
              title: "Content Research Agent",
              description:
                "مسؤول عن جمع المعلومات والمصادر والبيانات المرتبطة بموضوع المحتوى.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "يوم جمع المعلومات والمصادر",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يبحث Agent في المصادر المسموح بها ويجمع الحقائق والإحصائيات والدراسات والروابط ذات الصلة، مع تسجيل مصدر كل معلومة.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "يوم اكتشاف الأسئلة والموضوعات الفرعية",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يحلل Agent أسئلة الجمهور ونتائج البحث لاستخراج الموضوعات الفرعية والأسئلة التي يجب أن يجيب عنها المقال.",
                },
              ],
            },

            seoAgent: {
              title: "SEO Research Agent",
              description:
                "مسؤول عن تحليل الكلمات المفتاحية وSearch Intent والفرص الموضوعية للمحتوى.",
              days: [
                {
                  id: "ai-agent-seo-1",
                  title: "يوم تحليل Keyword Opportunities",
                  url: "https://ahrefs.com/",
                  note: "يحلل Agent بيانات الكلمات المفتاحية المتاحة ويصنفها حسب Search Intent والصلة بالموضوع والفرصة المحتملة، ثم يعرض النتائج على الكاتب.",
                },
                {
                  id: "ai-agent-seo-2",
                  title: "يوم إعداد SEO Content Brief",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يحول Agent نتائج البحث إلى Brief يتضمن الكلمة الأساسية والموضوعات المرتبطة والعناوين المقترحة والأسئلة والروابط الداخلية المحتملة.",
                },
              ],
            },

            outlineAgent: {
              title: "Content Outline Agent",
              description:
                "مسؤول عن بناء هيكل المحتوى وتنظيم الأفكار والعناوين قبل بدء الكتابة.",
              days: [
                {
                  id: "ai-agent-outline-1",
                  title: "يوم بناء Article Structure",
                  url: "https://developers.openai.com/learn/agents",
                  note: "ينظم Agent نتائج البحث في Introduction وH2 وH3 وConclusion، ويتأكد من وجود تسلسل منطقي يغطي احتياجات القارئ.",
                },
                {
                  id: "ai-agent-outline-2",
                  title: "يوم مراجعة Content Brief",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يقارن Agent الـ Outline مع أهداف الـ Brief والجمهور والكلمات المفتاحية، ويحدد الأجزاء الناقصة أو الخارجة عن نطاق الموضوع.",
                },
              ],
            },

            writingAgent: {
              title: "Content Writing Agent",
              description:
                "مسؤول عن كتابة المسودات والمقالات والنصوص التسويقية وفق الـ Brief والهيكل المعتمد.",
              days: [
                {
                  id: "ai-agent-writing-1",
                  title: "يوم كتابة المقالات",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يحول Agent الـ Outline والمصادر المعتمدة إلى مسودة مقال متكاملة، مع شرح الأفكار وإضافة الأمثلة وتجنب تكرار المعلومات.",
                },
                {
                  id: "ai-agent-writing-2",
                  title: "يوم كتابة Marketing Copy",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يكتب Agent نسخًا تسويقية للمنتجات والخدمات ورسائل البريد وصفحات الهبوط بناءً على Value Proposition والجمهور والهدف المطلوب.",
                },
              ],
            },

            brandVoiceAgent: {
              title: "Brand Voice Agent",
              description:
                "مسؤول عن التأكد من اتساق النصوص مع شخصية العلامة التجارية وأسلوبها التحريري.",
              days: [
                {
                  id: "ai-agent-brand-1",
                  title: "يوم فحص Tone of Voice",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يقارن Agent النص مع Brand Voice Guidelines ويحدد الاختلافات في النبرة والمصطلحات ومستوى الرسمية وطريقة مخاطبة الجمهور.",
                },
                {
                  id: "ai-agent-brand-2",
                  title: "يوم توحيد المصطلحات التحريرية",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يراجع Agent استخدام أسماء المنتجات والمصطلحات والعبارات المعتمدة داخل المقالات المختلفة، ويكشف التناقضات التي تحتاج إلى تصحيح.",
                },
              ],
            },

            editorAgent: {
              title: "Content Editor Agent",
              description:
                "مسؤول عن التحرير اللغوي والأسلوبي وتحسين ترابط النصوص وجودتها.",
              days: [
                {
                  id: "ai-agent-editor-1",
                  title: "يوم التدقيق اللغوي",
                  url: "https://www.grammarly.com/",
                  note: "يراجع Agent الأخطاء الإملائية والنحوية وعلامات الترقيم والجمل غير الواضحة، ويقترح تعديلات لغوية مناسبة.",
                },
                {
                  id: "ai-agent-editor-2",
                  title: "يوم تحسين Readability",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يحدد Agent الفقرات الطويلة والتكرار والانتقالات الضعيفة، ويقترح إعادة ترتيب الجمل والفقرات لتحسين تجربة القراءة.",
                },
              ],
            },

            factCheckingAgent: {
              title: "Fact-Checking Agent",
              description:
                "مسؤول عن فحص الادعاءات والأرقام والاقتباسات والروابط والتحقق من وجود مصادر تدعم المعلومات.",
              days: [
                {
                  id: "ai-agent-fact-1",
                  title: "يوم التحقق من الحقائق",
                  url: "https://www.perplexity.ai/",
                  note: "يفحص Agent الادعاءات والأرقام والأسماء والتواريخ الواردة في المقال ويقارنها بالمصادر الأصلية، ويضع علامة على المعلومات غير المؤكدة.",
                },
                {
                  id: "ai-agent-fact-2",
                  title: "يوم مراجعة المصادر والاقتباسات",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يتأكد Agent من وجود مصدر لكل معلومة تحتاج إلى توثيق، ويراجع ارتباط الاقتباس بالمصدر وسياقه، ثم يجهز قائمة بالملاحظات للمحرر.",
                },
              ],
            },

            seoOptimizationAgent: {
              title: "SEO Content Optimization Agent",
              description:
                "مسؤول عن مراجعة عناصر SEO داخل المقال بعد اكتمال المسودة والتحرير.",
              days: [
                {
                  id: "ai-agent-seo-opt-1",
                  title: "يوم مراجعة On-Page SEO",
                  url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
                  note: "يراجع Agent العنوان الرئيسي والعناوين الفرعية وMeta Description والروابط الداخلية ووضوح بنية المقال، ويقترح تحسينات تخدم القارئ.",
                },
                {
                  id: "ai-agent-seo-opt-2",
                  title: "يوم مراجعة Helpful Content",
                  url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
                  note: "يقيم Agent مدى تقديم المقال لمعلومات مفيدة وأصلية وإجابة واضحة عن احتياج القارئ، ويحدد الأجزاء التي تكتفي بتكرار ما نشره المنافسون دون إضافة قيمة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Content Workflow Supervisor Agent",
              description:
                "مسؤول عن توزيع مهام الكتابة بين الوكلاء ومتابعة المراحل وتجميع النسخة النهائية للمراجعة البشرية.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "يوم إدارة دورة كتابة المقال",
                  url: "https://developers.openai.com/api/docs/guides/agents/orchestration",
                  note: "يستقبل Supervisor طلب المقال ويوزعه على Research وSEO وOutline وWriting Agents، ويتأكد من اكتمال كل مرحلة قبل الانتقال للمرحلة التالية.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "يوم حل التعارضات بين الوكلاء",
                  url: "https://developers.openai.com/api/docs/guides/agents/orchestration",
                  note: "يجمع ملاحظات الوكلاء ويكتشف التعارض بين متطلبات SEO وأسلوب العلامة التجارية ودقة المعلومات، ثم يطلب مراجعة النقاط المتعارضة قبل تجميع المسودة.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "يوم تسليم المقال للمراجعة النهائية",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يجمع المسودة وملاحظات التحرير والتحقق من الحقائق وSEO في ملف واحد، ويعرض حالة كل مرحلة على Content Writer أو Editor لاعتماد النسخة النهائية.",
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
      /* Content Writing */

      "Content Writing",
      "Article Writing",
      "Blog Writing",
      "Copywriting",
      "Creative Writing",
      "Business Writing",
      "Technical Writing",

      /* Research */

      "Content Research",
      "Audience Research",
      "Competitor Analysis",
      "Fact Checking",
      "Information Sourcing",

      /* SEO Content */

      "SEO Content Writing",
      "Keyword Research",
      "Search Intent Analysis",
      "On-Page SEO",
      "Content Optimization",
      "Internal Linking",
      "Content Brief Creation",

      /* Copywriting */

      "Headline Writing",
      "Storytelling",
      "Persuasive Writing",
      "CTA Writing",
      "Landing Page Copywriting",
      "Email Copywriting",
      "Product Description Writing",

      /* Content Strategy */

      "Content Strategy",
      "Content Planning",
      "Content Calendar Management",
      "Content Pillars",
      "Content Repurposing",
      "Brand Voice Development",
      "Editorial Guidelines",

      /* Social Media Content */

      "Social Media Copywriting",
      "Caption Writing",
      "Social Media Content Planning",
      "Short-Form Content Writing",
      "Video Script Writing",

      /* Editing */

      "Proofreading",
      "Content Editing",
      "Grammar & Language",
      "Content Quality Assurance",
      "Tone of Voice Consistency",

      /* Analytics */

      "Content Performance Analysis",
      "Google Analytics 4",
      "Google Search Console",
      "Content KPIs",
      "Conversion-Oriented Writing",

      /* AI & Productivity */

      "AI-Assisted Content Writing",
      "Prompt Engineering",
      "AI Content Editing",
      "Content Workflow Management",

      /* Soft Skills */

      "Communication Skills",
      "Time Management",
      "Critical Thinking",
      "Creativity",
      "Attention to Detail",
      "Adaptability",
      "Problem Solving",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Content Writer
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / صناعة المحتوى",

      level: "الدور الوظيفي",

      title: "Content Writer",

      arabicTitle: "أخصائي كتابة المحتوى",

      intro:
        "ملف شامل يجمع مصادر التعلم والمفاهيم والأدوات والتطبيقات العملية والمشكلات المهنية لمساعدتك على احتراف كتابة المحتوى بمختلف أنواعه.",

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
        "يبحث ويكتب ويحرر محتوى متنوعًا يخدم أهداف العلامة التجارية واحتياجات الجمهور، ويشمل المقالات والمحتوى التسويقي والإعلاني ومنشورات التواصل الاجتماعي ورسائل البريد الإلكتروني وأوصاف المنتجات، مع مراعاة جودة الكتابة وتحسين محركات البحث وهوية العلامة التجارية.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "البحث وجمع المعلومات والتحقق من دقتها",

        "كتابة المقالات والمحتوى التعليمي والتسويقي",

        "كتابة النصوص الإعلانية والمحتوى الإقناعي",

        "كتابة محتوى SEO وتحسين الصفحات لمحركات البحث",

        "تطوير أسلوب ونبرة صوت العلامة التجارية",

        "إعداد وتطوير خطط المحتوى والتقويم التحريري",

        "تحرير المحتوى ومراجعته لغويًا وتنسيقيًا",

        "تحليل أداء المحتوى وتطوير جودته",

        "استخدام أدوات الذكاء الاصطناعي في البحث والإنتاج والتحرير",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة Content Writer إلى مصادر مرئية ومراجع تعليمية ومفاهيم أساسية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة واقعية ليوم العمل، بحيث يمكن تطوير المكتبة وإضافة مصادر جديدة باستمرار.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "مجموعة من قنوات YouTube والمنصات التعليمية والمجتمعات المتخصصة في كتابة المحتوى وCopywriting وSEO Content Writing والتسويق بالمحتوى.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* Knowledge */

      knowledgeTitle: "المعرفة والمفاهيم والاستراتيجيات",

      knowledgeHelp:
        "المفاهيم الأساسية والمتقدمة التي يحتاج إليها Content Writer لفهم الكتابة الاحترافية والبحث وSEO وCopywriting واستراتيجية المحتوى.",

      /* Tools */

      toolsTitle: "الأدوات والمنصات",

      toolsHelp:
        "أدوات البحث والكتابة والتحرير والتدقيق اللغوي وتحسين محركات البحث وإدارة المحتوى وقياس الأداء.",

      /* Practice */

      practiceTitle: "التطبيق العملي والمشروعات",

      practiceHelp:
        "مشروعات عملية تساعد على بناء الخبرة ومحفظة أعمال احترافية في المقالات وCopywriting وSEO والمحتوى التسويقي.",

      /* Troubleshooting */

      troubleshootingTitle: "المشكلات والحلول",

      troubleshootingHelp:
        "أشهر التحديات التي تواجه كاتب المحتوى أثناء البحث والكتابة والتحرير وتحسين المحتوى وإنتاجه وتسليمه.",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Content Writer",

      dayIntro:
        "تعرف على المهام اليومية الواقعية لأخصائي كتابة المحتوى حسب المستوى الوظيفي، بداية من تنفيذ المهام الكتابية وحتى إدارة جودة المحتوى وتطوير استراتيجيته.",

      junior: "Junior Content Writer",

      senior: "Senior Content Writer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Role Skills */

      skillsTitle: "المهارات المطلوبة",

      skillsHelp:
        "المهارات الفنية والإبداعية والتحليلية التي يحتاج إليها Content Writer لتنفيذ مهامه بكفاءة.",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة كل ما يحتاج إليه Content Writer من معرفة ومراجع وأدوات ومشروعات عملية ومهارات وظيفية وأمثلة ليوم العمل.",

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

      crumb: "Marketing & Growth / Content Creation",

      level: "ROLE PROFILE",

      title: "Content Writer",

      arabicTitle: "Content Writer",

      intro:
        "A comprehensive professional library covering learning resources, essential concepts, tools, practical projects, and workplace challenges for developing professional content writing skills.",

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
        "Researches, writes, and edits different types of content to support brand objectives and audience needs. This includes articles, marketing content, advertising copy, social media posts, email campaigns, and product descriptions while maintaining writing quality, SEO standards, and brand voice consistency.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Research, information gathering, and fact-checking",

        "Writing articles, educational, and marketing content",

        "Advertising copywriting and persuasive content",

        "SEO content writing and on-page optimization",

        "Developing brand voice and communication style",

        "Content strategy and editorial calendar planning",

        "Editing, proofreading, and content quality assurance",

        "Content performance analysis and improvement",

        "Using AI tools for research, writing, and editing",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The Content Writer library is organized into visual resources, educational references, essential concepts, professional tools, practical projects, troubleshooting guides, and real-world daily responsibilities.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore YouTube channels, educational platforms, and professional communities covering content writing, copywriting, SEO content writing, and content marketing.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* Knowledge */

      knowledgeTitle: "Knowledge, Concepts & Strategies",

      knowledgeHelp:
        "Essential and advanced concepts covering professional writing, research, SEO, copywriting, and content strategy.",

      /* Tools */

      toolsTitle: "Tools & Platforms",

      toolsHelp:
        "Research, writing, editing, proofreading, SEO, content management, and performance measurement tools.",

      /* Practice */

      practiceTitle: "Practical Projects",

      practiceHelp:
        "Hands-on projects designed to build professional experience and a strong writing portfolio across articles, copywriting, SEO, and marketing content.",

      /* Troubleshooting */

      troubleshootingTitle: "Troubleshooting",

      troubleshootingHelp:
        "Common challenges faced by content writers during research, writing, editing, optimization, production, and delivery.",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Content Writer",

      dayIntro:
        "Explore realistic daily responsibilities at different career levels, from executing writing tasks to managing content quality and developing content strategies.",

      junior: "Junior Content Writer",

      senior: "Senior Content Writer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Role Skills */

      skillsTitle: "Required Skills",

      skillsHelp:
        "The technical, creative, and analytical skills required to perform effectively as a Content Writer.",

      /* Profile Notes */

      profileNote:
        "This library brings together the knowledge, references, tools, practical projects, professional skills, and daily work examples required for a Content Writer.",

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
      "[Content Writer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-content-writer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error(
      "[Content Writer] Failed to register Content Writer profile.",
    );

    return;
  }

  console.info("[Content Writer] Profile registered successfully.");
})();
