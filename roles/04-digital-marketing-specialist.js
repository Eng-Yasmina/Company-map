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

      communities: [
        {
          id: "community-1",
          title: "Cheatsheet",
          url: "media/DIGITAL_MARKETING_SPECIALIST ",
          note: "	تفتكري الخطوات والمصطلحات بسرعة أثناء الشغل.",
        },
        {
          id: "community-2",
          title: "Detailed SOP",
          url: "https://chatgpt.com/c/6b210c31-025c-83ea-8f24-97a9a7843f97",
          note: "تعرفي تنفذي كل مهمة خطوة بخطوة.",
        },

        {
          id: "community-3",
          title: "Realistic Workday",
          url: "https://chatgpt.com/s/t_6b211002e95c819186588004a86b3e3a",
          note: "	تفهمي ترتيب يوم العمل والتواصل مع الفريق.",
        },

        {
          id: "community-4",
          title: "Practical Exercises",
          url: "https://chatgpt.com/s/t_6b210f2f03e08191aab80a833870bbb6",
          note: "	تتدربي على اتخاذ القرارات بنفسك.",
        },

        {
          id: "community-5",
          title: "Case Study",
          url: "https://chatgpt.com/c/6b210f5b-7cd0-83ea-8e88-8848ace1aaa0",
          note: "مناقشة مشكلات البحث والفهرسة والمحتوى مع مجتمع مشرفي المواقع.",
        },

        {
          id: "community-6",
          title: "Decision-Making Playbook",
          url: "https://chatgpt.com/c/6b211443-68c8-83ea-9488-b3992134c344",
          note: "هيعلمك تتصرفي لما البيانات تكون متناقضة، أو العميل يطلب حاجة مش مناسبة، أو تكتشفي مشكلة مش عارفة سببها.",
        },
        {
          id: "community-7",
          title: "Blueprint",
          url: "https://chatgpt.com/c/6b2183b7-2f50-83ea-a386-e981e43396e1",
          note: "tabs in each tool",
        },
        {
          id: "community-8",
          title: "Files Prompt",
          url: "https://chatgpt.com/c/6b21155f-83fc-83e8-84f9-92e2761dbeb7",
          note: "tabs in each tool",
        },
        {
          id: "community-9",
          title: "TRAINING PROMPT",
          url: "https://chatgpt.com/c/6b211684-c584-83ea-9f73-548bfe2dde5e",
          note: "هيعلمك تتصرفي لما البيانات تكون متناقضة، أو العميل يطلب حاجة مش مناسبة، أو تكتشفي مشكلة مش عارفة سببها.",
        },
      ],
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

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Traditional Advertising Campaign Planning",
          year: 1960,
          url: "",
          note: "قبل أدوات التسويق الرقمي، كان المسوّق يحدد الجمهور والميزانية والرسالة الإعلانية من خلال أبحاث السوق والمقابلات ودراسة سلوك العملاء، ثم يوزع الحملات على الصحف والمجلات والراديو والتلفزيون.",
        },
        {
          id: "before-2",
          title: "Manual Customer Segmentation",
          year: 1980,
          url: "",
          note: "تقسيم العملاء يدويًا حسب السن والموقع والدخل والاهتمامات وسجل الشراء، باستخدام استبيانات وسجلات المبيعات وقواعد بيانات ورقية لتحديد الجمهور المناسب لكل حملة.",
        },
        {
          id: "before-3",
          title: "Direct Mail Marketing",
          year: 1980,
          url: "",
          note: "إرسال عروض وكتيبات ورسائل تسويقية بالبريد إلى قوائم عملاء محددة، مع متابعة الاستجابات والطلبات لقياس نجاح الحملة.",
        },
        {
          id: "before-4",
          title: "Manual Campaign Tracking",
          year: 1990,
          url: "",
          note: "متابعة نتائج الحملات يدويًا باستخدام جداول وتقارير المبيعات وأكواد أو أرقام استجابة مختلفة لكل إعلان، لمعرفة مصدر العملاء والطلبات.",
        },
        {
          id: "before-5",
          title: "Early Email Marketing",
          year: 1990,
          url: "",
          note: "إرسال النشرات والعروض البريدية إلى قوائم المشتركين يدويًا، قبل ظهور منصات إدارة حملات البريد الإلكتروني وأدوات الأتمتة.",
        },
        {
          id: "before-6",
          title: "First Online Banner Advertising",
          year: 1994,
          url: "",
          note: "ظهور إعلانات البانر على المواقع الإلكترونية، وكانت الحملات تُدار من خلال الاتفاق المباشر مع أصحاب المواقع ومتابعة النقرات والاستجابات بطرق محدودة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Google Ads",
          year: 2000,
          url: "https://ads.google.com/",
          note: "إدارة حملات البحث والإعلانات على YouTube وشبكة Google، واختيار الكلمات المفتاحية وتحديد الميزانيات ومتابعة التحويلات وتحسين أداء الإعلانات.",
        },
        {
          id: "tool-2",
          title: "Mailchimp",
          year: 2001,
          url: "https://mailchimp.com/",
          note: "إنشاء وإدارة حملات البريد الإلكتروني، وتقسيم قوائم المشتركين، وإعداد رسائل الترحيب والمتابعات الآلية وقياس معدلات الفتح والنقر.",
        },
        {
          id: "tool-3",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل زيارات الموقع وسلوك المستخدم ومصادر الزيارات والحملات التسويقية، وقياس الأحداث والتحويلات. الإصدار المستخدم حاليًا هو Google Analytics 4.",
        },
        {
          id: "tool-4",
          title: "HubSpot",
          year: 2006,
          url: "https://www.hubspot.com/",
          note: "إدارة علاقات العملاء CRM، وتتبع الـ Leads ومراحل الـ Sales Funnel، وإدارة الحملات التسويقية والبريد الإلكتروني وأتمتة متابعة العملاء.",
        },
        {
          id: "tool-5",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "بحث الكلمات المفتاحية وتحليل المنافسين وحركة المواقع وأداء البحث العضوي والإعلانات، ومتابعة ترتيب الكلمات وتحسين استراتيجية SEO.",
        },
        {
          id: "tool-6",
          title: "Buffer",
          year: 2010,
          url: "https://buffer.com/",
          note: "جدولة ونشر المحتوى على منصات التواصل الاجتماعي، وتنظيم تقويم المحتوى ومتابعة أداء المنشورات والتفاعل.",
        },
        {
          id: "tool-7",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة أكواد التتبع وتهيئة Tags وTriggers وVariables، وربط أحداث المستخدم والتحويلات مع Google Analytics ومنصات الإعلانات دون تعديل الكود في كل مرة.",
        },
        {
          id: "tool-8",
          title: "Meta Ads Manager",
          year: 2012,
          url: "https://www.facebook.com/adsmanager/",
          note: "إنشاء وإدارة وتحسين الحملات الإعلانية على Facebook وInstagram، وتحديد الجمهور والميزانية وأهداف الحملة ومتابعة النتائج وتكلفة التحويل.",
        },
        {
          id: "tool-9",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "تصميم الإعلانات والمنشورات والعروض التقديمية والمواد البصرية للحملات التسويقية باستخدام القوالب وأدوات التصميم الجاهزة.",
        },
        {
          id: "tool-10",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم سلوك المستخدم داخل الموقع باستخدام Heatmaps وتسجيلات الجلسات واستطلاعات الرأي، واكتشاف المشكلات التي تؤثر على تجربة المستخدم والتحويلات.",
        },
        {
          id: "tool-11",
          title: "Google Search Console",
          year: 2015,
          url: "https://search.google.com/search-console/",
          note: "متابعة أداء الموقع في نتائج بحث Google، وتحليل النقرات ومرات الظهور ومتوسط الترتيب والكلمات المفتاحية ومشكلات الفهرسة.",
        },
        {
          id: "tool-12",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء Dashboards وتقارير تسويقية تفاعلية، وربط بيانات Google Analytics وGoogle Ads ومصادر أخرى لمتابعة KPIs وأداء الحملات.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في إعداد استراتيجيات التسويق وخطط الحملات وتحليل الجمهور والمنافسين، واقتراح أفكار الإعلانات وكتابة المحتوى وتحليل تقارير الأداء واستخلاص التوصيات من البيانات.",
        },
        {
          id: "ai-2",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "البحث وتحليل المعلومات التسويقية وتلخيص تقارير السوق والمنافسين، وتوليد أفكار الحملات والمحتوى، والمساعدة في تحليل البيانات والعمل مع ملفات Google Workspace.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل ملفات وتقارير التسويق الطويلة، ومراجعة استراتيجيات الحملات، وبناء Personas وCustomer Journeys، وصياغة خطط تسويقية وتوصيات مبنية على المعلومات المتاحة.",
        },
        {
          id: "ai-4",
          title: "Canva Magic Studio",
          year: 2023,
          url: "https://www.canva.com/magic/",
          note: "استخدام أدوات Canva المدعومة بالذكاء الاصطناعي لتوليد وتعديل الصور والتصميمات، وتحويل الأفكار والنصوص إلى مواد بصرية مناسبة للإعلانات ومنشورات التواصل الاجتماعي.",
        },
        {
          id: "ai-5",
          title: "HubSpot Breeze",
          year: 2024,
          url: "https://www.hubspot.com/products/artificial-intelligence",
          note: "استخدام وكلاء وأدوات الذكاء الاصطناعي داخل HubSpot للمساعدة في أبحاث العملاء وإعداد المحتوى والتواصل التسويقي وتحليل بيانات CRM وتحسين عمليات التسويق والمبيعات.",
        },
        {
          id: "ai-6",
          title: "Google Ads AI Max",
          year: 2025,
          url: "https://ads.google.com/",
          note: "الاستفادة من إمكانيات الذكاء الاصطناعي في حملات البحث لتوسيع الوصول إلى عمليات البحث المناسبة وتحسين مطابقة الإعلانات وتخصيص النصوص والصفحات المقصودة وفق إعدادات الحملة.",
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
      aiAssisted: {
        research: {
          title: "AI-Assisted Marketing Research",
          description:
            "استخدام الذكاء الاصطناعي في أبحاث السوق والجمهور والمنافسين واكتشاف فرص النمو التسويقي.",
          days: [
            {
              id: "ai-research-1",
              title: "Market and Audience Research",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لتحليل السوق المستهدف، تقسيم الجمهور إلى شرائح، وفهم احتياجات العملاء وسلوكهم الشرائي، ثم يراجع النتائج بمصادر وبيانات فعلية.",
            },
            {
              id: "ai-research-2",
              title: "Competitor Marketing Analysis",
              url: "https://www.semrush.com/",
              note: "يحلل أنشطة المنافسين التسويقية، الكلمات المفتاحية، مصادر الزيارات، والرسائل المستخدمة في الحملات لاكتشاف نقاط القوة والفرص غير المستغلة.",
            },
            {
              id: "ai-research-3",
              title: "Customer Behavior and Trends Research",
              url: "https://trends.google.com/",
              note: "يستخدم أدوات تحليل الاتجاهات والذكاء الاصطناعي لفهم الموضوعات والمنتجات التي يزداد الاهتمام بها، وربطها بسلوك الجمهور واحتياجات السوق.",
            },
            {
              id: "ai-research-4",
              title: "Marketing Channel Opportunity Research",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن قنوات تسويقية جديدة وفرص الوصول إلى الجمهور، ويجمع معلومات عن اتجاهات المنصات وتغيرات السوق لدعم قرارات اختيار القنوات.",
            },
            {
              id: "ai-research-5",
              title: "Campaign and Industry Benchmark Research",
              url: "https://www.thinkwithgoogle.com/",
              note: "يستعين بالدراسات والتقارير التسويقية لمقارنة أداء النشاط التجاري باتجاهات الصناعة، وتحديد مؤشرات مرجعية تساعد في وضع أهداف واقعية.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Marketing Analysis",
          description:
            "استخدام AI في تحليل بيانات الحملات والقنوات التسويقية ورحلة العميل واستخراج توصيات قابلة للتنفيذ.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Marketing Performance Analysis",
              url: "https://analytics.google.com/",
              note: "يحلل بيانات الزيارات ومصادر الاكتساب والتحويلات باستخدام AI لاكتشاف التغيرات والأنماط غير المعتادة، مع التحقق من البيانات قبل اتخاذ القرار.",
            },
            {
              id: "ai-analysis-2",
              title: "Customer Acquisition Cost Analysis",
              url: "https://lookerstudio.google.com/",
              note: "يجمع بيانات الإنفاق التسويقي والعملاء الجدد لتحليل CAC ومقارنة تكلفة اكتساب العميل بين القنوات والحملات المختلفة.",
            },
            {
              id: "ai-analysis-3",
              title: "Marketing Funnel Analysis",
              url: "https://www.hotjar.com/",
              note: "يحلل مراحل رحلة العميل من الوعي إلى الشراء، ويبحث عن نقاط التسرب ومصادر الاحتكاك التي قد تؤثر على معدلات التحويل.",
            },
            {
              id: "ai-analysis-4",
              title: "Campaign Performance Comparison",
              url: "https://ads.google.com/",
              note: "يقارن نتائج الحملات عبر المنصات المختلفة من حيث التكلفة والوصول والنقرات والتحويلات والعائد، ويساعد في تحديد الحملات التي تحتاج إلى تحسين.",
            },
            {
              id: "ai-analysis-5",
              title: "Marketing Attribution Analysis",
              url: "https://support.google.com/analytics/",
              note: "يحلل مساهمة قنوات التسويق المختلفة في تحقيق التحويلات، ويدرس نماذج Attribution لفهم دور كل قناة في رحلة العميل بدلًا من الاعتماد على آخر تفاعل فقط.",
            },
            {
              id: "ai-analysis-6",
              title: "Marketing Reporting and Insights",
              url: "https://lookerstudio.google.com/",
              note: "يستخدم AI للمساعدة في تلخيص التقارير التسويقية وشرح التغيرات في المؤشرات واستخراج Insights، ثم يراجعها قبل عرضها على الإدارة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Marketing Production",
          description:
            "استخدام أدوات الذكاء الاصطناعي لإنتاج المواد التسويقية والرسائل والمحتوى والتقارير اللازمة للحملات.",
          days: [
            {
              id: "ai-production-1",
              title: "Marketing Campaign Planning",
              url: "https://chatgpt.com/",
              note: "يستخدم AI للمساعدة في إعداد Campaign Brief يتضمن الهدف والجمهور والرسالة التسويقية والقنوات والميزانية ومؤشرات قياس النجاح.",
            },
            {
              id: "ai-production-2",
              title: "Marketing Content Creation",
              url: "https://www.copy.ai/",
              note: "ينشئ مسودات المحتوى التسويقي للمنشورات والإعلانات والبريد الإلكتروني وصفحات الهبوط، ثم يراجعها وفق Brand Voice وأهداف الحملة.",
            },
            {
              id: "ai-production-3",
              title: "Marketing Visual Asset Creation",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم AI لإنشاء أفكار وصور وعناصر بصرية أولية للحملات التسويقية، مع مراجعة حقوق الاستخدام والهوية البصرية ودقة الصور قبل النشر.",
            },
            {
              id: "ai-production-4",
              title: "Marketing Video Production",
              url: "https://runwayml.com/",
              note: "ينشئ مسودات فيديو وأفكارًا بصرية للإعلانات والمحتوى القصير، ويجهز نسخًا مختلفة تناسب المنصات والجماهير المستهدفة.",
            },
            {
              id: "ai-production-5",
              title: "Email Marketing Campaign Creation",
              url: "https://mailchimp.com/",
              note: "يستخدم AI للمساعدة في كتابة عناوين ورسائل البريد الإلكتروني وتقسيم المحتوى حسب شرائح الجمهور، ثم يراجع إعدادات الإرسال والروابط والجمهور المستهدف.",
            },
            {
              id: "ai-production-6",
              title: "Marketing Presentation and Reporting",
              url: "https://gamma.app/",
              note: "يحول نتائج الحملات والاستنتاجات التسويقية إلى عروض تقديمية وتقارير منظمة لعرض الأداء والتوصيات على الإدارة أو العملاء.",
            },
          ],
        },

        automation: {
          title: "AI Marketing Automation",
          description:
            "أتمتة العمليات التسويقية المتكررة وربط أدوات التسويق وتحليل البيانات لتقليل العمل اليدوي وتحسين سرعة التنفيذ.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automated Lead Collection",
              url: "https://n8n.io/",
              note: "يبني Workflow يجمع بيانات العملاء المحتملين من النماذج والمصادر المختلفة ويرسلها إلى CRM مع تنظيم البيانات وإشعار فريق المبيعات.",
            },
            {
              id: "ai-automation-2",
              title: "Automated Lead Qualification",
              url: "https://www.hubspot.com/products/marketing",
              note: "يستخدم قواعد التقييم وAI لتصنيف العملاء المحتملين حسب الاهتمام والتفاعل والبيانات المتاحة، ثم يوجه العملاء المؤهلين إلى فريق المبيعات.",
            },
            {
              id: "ai-automation-3",
              title: "Automated Marketing Reports",
              url: "https://lookerstudio.google.com/",
              note: "يربط مصادر البيانات التسويقية بلوحات التقارير لتحديث مؤشرات الأداء تلقائيًا وتقليل الوقت المستغرق في إعداد التقارير الدورية.",
            },
            {
              id: "ai-automation-4",
              title: "Automated Email Campaign Workflows",
              url: "https://mailchimp.com/",
              note: "ينشئ تدفقات بريد إلكتروني تلقائية مثل رسائل الترحيب والمتابعة واستعادة العملاء غير النشطين بناءً على سلوك المشتركين وشروط محددة.",
            },
            {
              id: "ai-automation-5",
              title: "Cross-Platform Marketing Workflow",
              url: "https://www.make.com/",
              note: "يربط أدوات إدارة المحتوى والتسويق والبريد الإلكتروني وCRM لنقل البيانات وتنفيذ الإجراءات تلقائيًا عند حدوث Events محددة.",
            },
            {
              id: "ai-automation-6",
              title: "Marketing Performance Alerts",
              url: "https://n8n.io/",
              note: "ينشئ تنبيهات عند حدوث تغيرات مهمة في مؤشرات الحملات، مثل ارتفاع تكلفة الاكتساب أو انخفاض التحويلات، ويرسل ملخصًا للفريق لمراجعة المشكلة.",
            },
          ],
        },

        appBuilder: {
          title: "AI Marketing App Builder",
          description:
            "استخدام منصات AI لبناء تطبيقات داخلية وأدوات تساعد فريق التسويق في إدارة الحملات وتحليل البيانات وتنظيم العمل.",
          days: [
            {
              id: "ai-app-1",
              title: "Marketing Performance Dashboard Builder",
              url: "https://lovable.dev/",
              note: "يبني لوحة تحكم تسويقية تعرض مؤشرات القنوات والحملات والميزانيات والتحويلات، مع إمكانية ربطها بمصادر البيانات المناسبة.",
            },
            {
              id: "ai-app-2",
              title: "Campaign Planning Tool Builder",
              url: "https://bolt.new/",
              note: "ينشئ أداة داخلية لتنظيم الحملات وتحديد الأهداف والجمهور والميزانية والقنوات ومواعيد التنفيذ ومتابعة حالة كل حملة.",
            },
            {
              id: "ai-app-3",
              title: "Marketing Budget Allocation Tool",
              url: "https://replit.com/",
              note: "يبني تطبيقًا يساعد الفريق في إدخال الميزانيات ومقارنة الإنفاق والنتائج بين القنوات، وعرض سيناريوهات توزيع الميزانية لدعم القرار.",
            },
            {
              id: "ai-app-4",
              title: "Lead Management App",
              url: "https://www.glideapps.com/",
              note: "ينشئ تطبيقًا بسيطًا لمتابعة العملاء المحتملين ومصادرهم وحالة التواصل معهم، وتسهيل التنسيق بين التسويق والمبيعات.",
            },
            {
              id: "ai-app-5",
              title: "Marketing Experiment Tracker",
              url: "https://replit.com/",
              note: "يبني أداة لتسجيل التجارب التسويقية مثل تغيير الرسائل أو العروض أو صفحات الهبوط، وتوثيق الفرضيات والنتائج والقرارات الناتجة عنها.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Marketing Agent",
          description:
            "وكيل ذكي يساعد أخصائي التسويق الرقمي في تنفيذ مهام متعددة الخطوات عبر أدوات التسويق والبيانات المتصلة به، مع مراجعة الإنسان للقرارات والنتائج.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Marketing Research Agent",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن معلومات السوق والمنافسين والجمهور والاتجاهات، ويجمع النتائج في تقرير منظم مع روابط المصادر التي يمكن مراجعتها.",
            },
            {
              id: "ai-agent-single-2",
              title: "Campaign Planning Agent",
              url: "https://n8n.io/",
              note: "يستقبل هدف الحملة وبيانات المنتج والجمهور، ثم يقترح خطة تشمل الرسائل والقنوات والجدول الزمني ومؤشرات الأداء المطلوبة.",
            },
            {
              id: "ai-agent-single-3",
              title: "Marketing Analytics Agent",
              url: "https://www.langchain.com/",
              note: "يقرأ بيانات الأداء المتاحة من مصادر متصلة، ويحدد التغيرات والأنماط ويجهز ملخصًا يوضح أسبابًا محتملة وتوصيات تحتاج إلى مراجعة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Campaign Monitoring Agent",
              url: "https://n8n.io/",
              note: "يتابع مؤشرات الحملات وفق حدود وقواعد محددة، ويرسل تنبيهات عند وجود ارتفاع غير معتاد في التكلفة أو انخفاض في النتائج.",
            },
            {
              id: "ai-agent-single-5",
              title: "Lead Management Agent",
              url: "https://www.hubspot.com/",
              note: "يتعامل مع بيانات العملاء المحتملين داخل CRM، ويصنفهم وفق معايير محددة ويجهز مهام المتابعة لفريق المبيعات.",
            },
            {
              id: "ai-agent-single-6",
              title: "Marketing Reporting Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع نتائج الحملات من مصادر متصلة ويعد ملخصًا دوريًا يوضح الأهداف والنتائج والانحرافات والتوصيات المقترحة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Digital Marketing System",
          description:
            "نظام يضم عدة وكلاء متخصصين يتعاونون في البحث والتخطيط والتنفيذ والتحليل وإعداد التقارير، تحت إشراف وكيل رئيسي ينسق المهام ويرفع النتائج للمختص البشري.",
          agents: {
            researchAgent: {
              title: "Market Research Agent",
              description:
                "مسؤول عن جمع وتحليل معلومات السوق والجمهور والمنافسين والفرص التسويقية.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Market Intelligence Collection",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات السوق والاتجاهات والتغيرات في سلوك العملاء من المصادر المتاحة، وينظمها في تقرير بحثي.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Competitor Intelligence Analysis",
                  url: "https://www.semrush.com/",
                  note: "يجمع بيانات المنافسين الرقمية ويقارن أنشطتهم وقنواتهم ورسائلهم التسويقية لاستخراج فرص تنافسية.",
                },
              ],
            },

            audienceAgent: {
              title: "Audience Insights Agent",
              description:
                "مسؤول عن تحليل شرائح الجمهور واحتياجات العملاء وسلوكهم ونقاط الألم.",
              days: [
                {
                  id: "ai-agent-audience-1",
                  title: "Customer Segmentation",
                  url: "https://www.hubspot.com/",
                  note: "يحلل بيانات العملاء المتاحة ويقترح تقسيمات حسب الخصائص والاهتمامات والسلوك والتفاعل مع النشاط التجاري.",
                },
                {
                  id: "ai-agent-audience-2",
                  title: "Customer Journey Analysis",
                  url: "https://www.hotjar.com/",
                  note: "يفحص بيانات رحلة العميل وسلوك المستخدمين لاكتشاف نقاط الاحتكاك والتسرب التي تؤثر على التحويل.",
                },
              ],
            },

            strategyAgent: {
              title: "Marketing Strategy Agent",
              description:
                "مسؤول عن تحويل نتائج البحث والجمهور إلى توصيات استراتيجية وخطة تسويقية قابلة للتنفيذ.",
              days: [
                {
                  id: "ai-agent-strategy-1",
                  title: "Marketing Strategy Development",
                  url: "https://chatgpt.com/",
                  note: "يستخدم نتائج أبحاث السوق والجمهور لاقتراح الأهداف والتمركز والرسائل والقنوات التسويقية ومؤشرات قياس النجاح.",
                },
                {
                  id: "ai-agent-strategy-2",
                  title: "Channel Mix Recommendation",
                  url: "https://www.thinkwithgoogle.com/",
                  note: "يقارن القنوات التسويقية المحتملة وفق الجمهور والهدف والميزانية والبيانات المتاحة، ويقدم توصيات بشأن توزيع الجهود التسويقية.",
                },
              ],
            },

            contentAgent: {
              title: "Marketing Content Agent",
              description:
                "مسؤول عن تجهيز مسودات المحتوى والرسائل التسويقية المناسبة للقنوات والجمهور.",
              days: [
                {
                  id: "ai-agent-content-1",
                  title: "Marketing Content Drafting",
                  url: "https://www.copy.ai/",
                  note: "ينشئ مسودات منشورات وإعلانات ورسائل بريد إلكتروني وفق الحملة والجمهور ونبرة العلامة التجارية.",
                },
                {
                  id: "ai-agent-content-2",
                  title: "Campaign Creative Preparation",
                  url: "https://www.adobe.com/products/firefly.html",
                  note: "يقترح أفكارًا بصرية ومراجع إبداعية للحملات ويجهز عناصر أولية يمكن لفريق التصميم تطويرها ومراجعتها.",
                },
              ],
            },

            performanceAgent: {
              title: "Performance Marketing Agent",
              description:
                "مسؤول عن متابعة نتائج الحملات المدفوعة وتحليل الأداء وتقديم توصيات التحسين.",
              days: [
                {
                  id: "ai-agent-performance-1",
                  title: "Paid Campaign Performance Monitoring",
                  url: "https://ads.google.com/",
                  note: "يتابع مؤشرات الحملات الإعلانية المتصلة به ويقارن الإنفاق والنقرات والتحويلات بالتوقعات والأهداف المحددة.",
                },
                {
                  id: "ai-agent-performance-2",
                  title: "Campaign Optimization Recommendations",
                  url: "https://www.facebook.com/business/tools/ads-manager",
                  note: "يحلل نتائج الحملات ويقترح تعديلات على الجمهور والإعلانات والميزانيات، ولا ينفذ تغييرات مالية أو يوقف حملات دون صلاحية وموافقة محددة.",
                },
              ],
            },

            analyticsAgent: {
              title: "Marketing Analytics Agent",
              description:
                "مسؤول عن دمج مؤشرات القنوات وتحليل النتائج وقياس مساهمة التسويق في أهداف النشاط التجاري.",
              days: [
                {
                  id: "ai-agent-analytics-1",
                  title: "Cross-Channel Performance Analysis",
                  url: "https://analytics.google.com/",
                  note: "يجمع مؤشرات الأداء من القنوات المتاحة ويقارن مصادر الزيارات والتحويلات وسلوك المستخدمين.",
                },
                {
                  id: "ai-agent-analytics-2",
                  title: "Marketing KPI and ROI Reporting",
                  url: "https://lookerstudio.google.com/",
                  note: "يجهز تقارير توضح CAC وROAS ومعدلات التحويل والإيرادات المنسوبة للقنوات، مع توضيح حدود البيانات ونموذج القياس المستخدم.",
                },
              ],
            },

            automationAgent: {
              title: "Marketing Automation Agent",
              description:
                "مسؤول عن تشغيل ومتابعة تدفقات الأتمتة التي تربط أدوات التسويق والمبيعات.",
              days: [
                {
                  id: "ai-agent-automation-1",
                  title: "Marketing Workflow Execution",
                  url: "https://n8n.io/",
                  note: "ينفذ Workflows معتمدة لنقل بيانات العملاء وتحديث الأنظمة وإرسال الإشعارات وتشغيل المهام التسويقية المتكررة.",
                },
                {
                  id: "ai-agent-automation-2",
                  title: "Lead Routing and Follow-up",
                  url: "https://www.hubspot.com/",
                  note: "يوجه العملاء المحتملين إلى فرق المبيعات المناسبة وفق قواعد التوزيع والأولوية، ويتابع حالة انتقالهم بين مراحل الـ Funnel.",
                },
              ],
            },

            supervisorAgent: {
              title: "Marketing Supervisor Agent",
              description:
                "الوكيل الرئيسي الذي يوزع المهام على الوكلاء المتخصصين ويراجع النتائج ويجمعها في صورة توصيات متكاملة.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Marketing Task Coordination",
                  url: "https://n8n.io/",
                  note: "يستقبل الهدف التسويقي ويقسمه إلى مهام بحث وتحليل وتخطيط وتنفيذ، ثم يوجه كل مهمة إلى الوكيل المختص ويتابع اكتمالها.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Marketing Results Consolidation",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع نتائج الوكلاء ويقارن التوصيات ويحدد التعارضات أو البيانات الناقصة، ثم يقدم تقريرًا موحدًا للمختص البشري لاتخاذ القرار.",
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
