(() => {
  "use strict";

  /* =========================================================
   * 1. Product Manager DATA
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
          title: "Product School",
          url: "https://www.youtube.com/@ProductSchool",
          note: "محتوى تعليمي عن إدارة المنتجات، Product Strategy، Product Discovery، Roadmaps، ومهارات Product Managers.",
        },
        {
          id: "youtube-2",
          title: "Lenny's Podcast",
          url: "https://www.youtube.com/@LennysPodcast",
          note: "مقابلات مع قادة المنتجات ومؤسسي الشركات حول بناء المنتجات، النمو، اتخاذ القرارات، وإدارة فرق المنتجات.",
        },
        {
          id: "youtube-3",
          title: "Mind the Product",
          url: "https://www.youtube.com/@MindtheProduct",
          note: "مؤتمرات ومحاضرات عملية عن Product Management، قيادة المنتجات، وفهم احتياجات المستخدمين.",
        },
        {
          id: "youtube-4",
          title: "Roman Pichler",
          url: "https://www.youtube.com/@RomanPichler",
          note: "شرح Product Strategy، Product Vision، Product Roadmaps، وإدارة دورة حياة المنتج.",
        },
        {
          id: "youtube-5",
          title: "SVPG",
          url: "https://www.youtube.com/@svpg",
          note: "محتوى عن Product Leadership، بناء فرق المنتجات، Product Discovery، والمنتجات التي تحقق قيمة حقيقية.",
        },
        {
          id: "youtube-6",
          title: "Y Combinator",
          url: "https://www.youtube.com/@ycombinator",
          note: "فهم بناء المنتجات والشركات الناشئة، Product-Market Fit، التحقق من الأفكار، والنمو.",
        },
      ],

      facebook: [],

      instagram: [],

      tiktok: [],

      communities: [
        {
          id: "community-1",
          title: "Mind the Product Community",
          url: "https://www.mindtheproduct.com/",
          note: "مجتمع عالمي لمتخصصي إدارة المنتجات لتبادل الخبرات ومناقشة التحديات المهنية.",
        },
        {
          id: "community-2",
          title: "Product School Community",
          url: "https://productschool.com/",
          note: "مجتمع تعليمي ومهني للتواصل مع Product Managers ومتابعة المحتوى والفعاليات.",
        },
        {
          id: "community-3",
          title: "Product Coalition",
          url: "https://productcoalition.com/",
          note: "مقالات ونقاشات وتجارب عملية حول Product Management والاستراتيجية والنمو.",
        },
        {
          id: "community-4",
          title: "Product Management Stack Exchange",
          url: "https://pm.stackexchange.com/",
          note: "مجتمع للأسئلة والإجابات حول مواقف ومشكلات إدارة المنتجات.",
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
        title: "Product Management",
        url: "https://www.atlassian.com/agile/product-management",
        note: "فهم دور مدير المنتج ومسؤولياته وكيفية الربط بين احتياجات العملاء وأهداف الشركة.",
      },
      {
        id: "knowledge-2",
        title: "Product Strategy",
        url: "https://www.svpg.com/",
        note: "تعلم بناء استراتيجية المنتج، تحديد الأسواق المستهدفة، الميزة التنافسية، والقرارات الاستراتيجية.",
      },
      {
        id: "knowledge-3",
        title: "Product Vision",
        url: "https://www.romanpichler.com/",
        note: "كيفية صياغة رؤية واضحة للمنتج وربطها باحتياجات العملاء واتجاه الشركة.",
      },
      {
        id: "knowledge-4",
        title: "Product Roadmap",
        url: "https://www.productplan.com/learn/",
        note: "فهم تخطيط خارطة طريق المنتج، تحديد الأولويات، وربط المبادرات بالأهداف والنتائج.",
      },
      {
        id: "knowledge-5",
        title: "Product Discovery",
        url: "https://www.producttalk.org/",
        note: "تعلم اكتشاف المشكلات والفرص، إجراء مقابلات العملاء، اختبار الافتراضات، والتحقق من الحلول.",
      },
      {
        id: "knowledge-6",
        title: "Product-Market Fit",
        url: "https://www.ycombinator.com/library",
        note: "فهم مدى توافق المنتج مع احتياجات السوق، وكيفية اختبار الطلب الحقيقي قبل التوسع.",
      },
      {
        id: "knowledge-7",
        title: "Lean Startup",
        url: "https://theleanstartup.com/",
        note: "منهجية Build-Measure-Learn، اختبار الأفكار، بناء MVP، وتقليل مخاطر تطوير منتجات غير مطلوبة.",
      },
      {
        id: "knowledge-8",
        title: "Inspired: How to Create Tech Products Customers Love",
        url: "https://www.svpg.com/inspired-how-to-create-products-customers-love/",
        note: "فهم كيفية بناء منتجات تقنية ناجحة، وطبيعة عمل فرق المنتجات الحديثة.",
      },
      {
        id: "knowledge-9",
        title: "Continuous Discovery Habits",
        url: "https://www.producttalk.org/",
        note: "بناء عادة مستمرة لاكتشاف احتياجات العملاء والفرص بدل الاعتماد على التخمينات.",
      },
      {
        id: "knowledge-10",
        title: "Product Analytics",
        url: "https://amplitude.com/product",
        note: "فهم سلوك المستخدمين وتحليل استخدام المنتج واستخراج قرارات مبنية على البيانات.",
      },
      {
        id: "knowledge-11",
        title: "Product Metrics",
        url: "https://www.mindtheproduct.com/",
        note: "تعلم اختيار مؤشرات الأداء المناسبة مثل Activation وRetention وChurn وConversion وRevenue.",
      },
      {
        id: "knowledge-12",
        title: "Evidence-Based Management",
        url: "https://www.scrum.org/resources/evidence-based-management-guide",
        note: "استخدام الأدلة والنتائج الفعلية لتقييم قيمة المنتج وقدرة المؤسسة على تحقيق أهدافها.",
      },
      {
        id: "knowledge-13",
        title: "Market Research",
        url: "https://www.strategyzer.com/",
        note: "دراسة السوق والعملاء والمنافسين ونماذج الأعمال واكتشاف الفرص التجارية.",
      },
      {
        id: "knowledge-14",
        title: "Business Model Canvas",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "فهم نموذج عمل المنتج، شرائح العملاء، مصادر الإيرادات، التكاليف، والقيمة المقدمة.",
      },
      {
        id: "knowledge-15",
        title: "Product Leadership",
        url: "https://www.svpg.com/",
        note: "تطوير مهارات قيادة المنتجات والتعاون مع فرق Engineering وDesign وMarketing وSales.",
      },
      {
        id: "knowledge-16",
        title: "Go-to-Market Strategy",
        url: "https://www.productplan.com/",
        note: "فهم كيفية إطلاق المنتج في السوق، تحديد العملاء المستهدفين، التسعير، وقنوات الوصول.",
      },
      {
        id: "knowledge-17",
        title: "Product Pricing",
        url: "https://www.priceintelligently.com/",
        note: "أساسيات التسعير، القيمة المدركة، نماذج الاشتراكات، وتجارب تحسين الإيرادات.",
      },
      {
        id: "knowledge-18",
        title: "Stakeholder Management",
        url: "https://www.atlassian.com/team-playbook",
        note: "إدارة توقعات أصحاب المصلحة، التفاوض، توحيد الرؤية، والتعامل مع تضارب الأولويات.",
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
          title: "Customer Interviews",
          year: "قبل انتشار أدوات البحث الرقمية",
          url: "",
          note: "إجراء مقابلات مباشرة مع العملاء لفهم احتياجاتهم ومشكلاتهم ودوافعهم، واكتشاف فرص تطوير منتجات أو خدمات جديدة.",
        },
        {
          id: "before-2",
          title: "Focus Groups",
          year: "قبل انتشار أدوات البحث الرقمية",
          url: "",
          note: "تنظيم جلسات نقاش مع مجموعات من العملاء لفهم آرائهم وتوقعاتهم وردود أفعالهم تجاه أفكار المنتجات والحلول المقترحة.",
        },
        {
          id: "before-3",
          title: "Paper Customer Feedback Forms",
          year: "قبل انتشار أدوات الاستبيانات الرقمية",
          url: "",
          note: "استخدام استبيانات ورقية لجمع آراء العملاء وقياس رضاهم عن المنتجات والخدمات، ثم تصنيف الإجابات واستخراج المشكلات المتكررة يدويًا.",
        },
        {
          id: "before-4",
          title: "Manual Market Research",
          year: "قبل انتشار أدوات أبحاث السوق الرقمية",
          url: "",
          note: "جمع معلومات السوق من الصحف والتقارير والمقابلات والمصادر المطبوعة، ودراسة المنافسين والعملاء والفرص التجارية.",
        },
        {
          id: "before-5",
          title: "Manual Product Roadmapping",
          year: "قبل انتشار أدوات إدارة المنتجات",
          url: "",
          note: "تخطيط مراحل تطوير المنتج والميزات والأولويات والمواعيد باستخدام الجداول واللوحات الورقية، ومناقشة القرارات مع الفرق المعنية.",
        },
        {
          id: "before-6",
          title: "Physical User Story Mapping",
          year: "قبل انتشار أدوات التعاون الرقمية",
          url: "",
          note: "ترتيب أنشطة المستخدم وخطواته على بطاقات ورقية لتحديد الوظائف الأساسية للمنتج وتجزئة نطاق العمل إلى إصدارات قابلة للتنفيذ.",
        },
        {
          id: "before-7",
          title: "Manual Competitor Analysis",
          year: "قبل انتشار أدوات تحليل المنافسين الرقمية",
          url: "",
          note: "مقارنة منتجات المنافسين وأسعارهم وخصائصهم وتجارب عملائهم من خلال الملاحظة والبحث اليدوي وإعداد جداول المقارنة.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل بيانات المبيعات والعملاء والتكاليف ومؤشرات الأداء باستخدام Formulas وPivot Tables وCharts، وإعداد تقارير تساعد في اتخاذ قرارات المنتج.",
        },
        {
          id: "software-2",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد عروض Product Strategy وBusiness Cases وProduct Roadmaps وتقديم نتائج الأبحاث والقرارات للإدارة وأصحاب المصلحة.",
        },
        {
          id: "software-3",
          title: "SurveyMonkey",
          year: 1999,
          url: "https://www.surveymonkey.com/",
          note: "إنشاء استطلاعات لجمع آراء العملاء وقياس رضاهم والتحقق من بعض الافتراضات المتعلقة بالمنتج.",
        },
        {
          id: "software-4",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة العمل والمهام والـBacklog والتنسيق مع فرق التطوير ومتابعة تنفيذ خطط المنتج وإصداراته.",
        },
        {
          id: "software-5",
          title: "Confluence",
          year: 2003,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق استراتيجية المنتج والمتطلبات وقرارات العمل والبحوث والاجتماعات وProduct Requirements Documents.",
        },
        {
          id: "software-6",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل حركة المستخدمين ومصادر الزيارات والتحويلات وأداء القنوات الرقمية لفهم اكتساب العملاء وسلوكهم.",
        },
        {
          id: "software-7",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تنظيم Product Backlog وFeature Requests وبيانات الأبحاث ومؤشرات الأداء، مع مشاركة الجداول والتقارير مع الفريق.",
        },
        {
          id: "software-8",
          title: "Statista",
          year: 2007,
          url: "https://www.statista.com/",
          note: "الوصول إلى إحصائيات وتقارير تساعد في دراسة الأسواق والصناعات وحجم الطلب واتجاهات المستهلكين.",
        },
        {
          id: "software-9",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل المنافسين والزيارات الرقمية ومصادر اكتساب الجمهور وفهم اتجاهات السوق والأداء الرقمي للمواقع.",
        },
        {
          id: "software-10",
          title: "Mixpanel",
          year: 2009,
          url: "https://mixpanel.com/",
          note: "تحليل تفاعل المستخدمين مع المنتج وتتبع الأحداث وقياس معدلات التحويل والاحتفاظ وبناء Funnels وCohorts.",
        },
        {
          id: "software-11",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "رسم خرائط رحلة العميل، وتنظيم ورش العمل والعصف الذهني وتحليل الأفكار وProduct Discovery وUser Story Mapping.",
        },
        {
          id: "software-12",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "تنظيم المهام والأفكار ومراحل تنفيذ العمل باستخدام Boards وLists وCards، ومتابعة تقدم المبادرات والفرق.",
        },
        {
          id: "software-13",
          title: "Amplitude",
          year: 2012,
          url: "https://amplitude.com/",
          note: "تحليل سلوك المستخدمين وFunnels وRetention وCohort Analysis وقياس أداء المنتج واكتشاف فرص تحسين التجربة.",
        },
        {
          id: "software-14",
          title: "Aha!",
          year: 2013,
          url: "https://www.aha.io/",
          note: "تخطيط استراتيجية المنتج والأهداف والمبادرات والـRoadmaps، وربط احتياجات العملاء بخطط التطوير.",
        },
        {
          id: "software-15",
          title: "Slack",
          year: 2013,
          url: "https://slack.com/",
          note: "التواصل اليومي مع فرق التصميم والتطوير والتسويق والإدارة، ومتابعة النقاشات وقرارات المنتج والتحديثات.",
        },
        {
          id: "software-16",
          title: "Productboard",
          year: 2014,
          url: "https://www.productboard.com/",
          note: "تنظيم ملاحظات العملاء وFeature Requests، وتحديد احتياجاتهم وترتيب الأولويات وإدارة Product Roadmap.",
        },
        {
          id: "software-17",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم تجربة المستخدم باستخدام Heatmaps وSession Recordings واستطلاعات الرأي واكتشاف نقاط الاحتكاك داخل المنتج.",
        },
        {
          id: "software-18",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل البيانات وبناء Business Intelligence Dashboards وتقارير تنفيذية لمتابعة KPIs ومؤشرات أداء المنتج والأعمال.",
        },
        {
          id: "software-19",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "مراجعة التصاميم والنماذج الأولية والتعاون مع UI/UX Designers قبل تطوير الميزات، وفهم User Flows وتجربة المنتج.",
        },
        {
          id: "software-20",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء Dashboards وتقارير مرئية لمتابعة مؤشرات أداء المنتج والأعمال وربط مصادر البيانات مثل GA4 وGoogle Sheets.",
        },
        {
          id: "software-21",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم مستندات المنتج والأبحاث والخطط والاجتماعات ومتابعة المعرفة داخل الفريق وتوثيق القرارات.",
        },
        {
          id: "software-22",
          title: "Dovetail",
          year: 2017,
          url: "https://dovetail.com/",
          note: "تنظيم أبحاث المستخدمين والمقابلات والملاحظات واستخراج الأنماط والاحتياجات المتكررة وتحويلها إلى Insights.",
        },
        {
          id: "software-23",
          title: "Linear",
          year: 2019,
          url: "https://linear.app/",
          note: "تنظيم العمل مع فرق المنتجات والهندسة وإدارة المشاريع والـIssues والـCycles ومتابعة تنفيذ المبادرات.",
        },
        {
          id: "software-24",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل استخدام المنتج من خلال Events وEngagement وConversions وUser Behavior وقياس أداء التجربة عبر المواقع والتطبيقات.",
        },
        {
          id: "software-25",
          title: "FigJam",
          year: 2021,
          url: "https://www.figma.com/figjam/",
          note: "التعاون البصري مع الفرق في جلسات التخطيط والعصف الذهني وتحليل المشكلات وProduct Discovery وورش العمل.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل الأبحاث وتلخيص مقابلات العملاء وتوليد الفرضيات ومقارنة البدائل وصياغة Product Requirements وUser Stories وProduct Strategy، مع مراجعة النتائج.",
        },
        {
          id: "ai-2",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث عن معلومات السوق والمنافسين والاتجاهات والتقارير، وتجميع المصادر التي تساعد في Market Research والتحقق من الافتراضات.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات المنتج ومقابلات العملاء والتقارير الطويلة، واستخراج الأنماط وصياغة Product Requirements وDecision Documents.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات والمستندات والبيانات، وتلخيص أبحاث السوق وتوليد الأفكار وصياغة خطط المنتج ومقارنة الحلول.",
        },
        {
          id: "ai-5",
          title: "Notion AI",
          year: 2023,
          url: "https://www.notion.com/product/ai",
          note: "تلخيص اجتماعات المنتج ومستندات الأبحاث، واستخراج المهام والقرارات وتنظيم المعرفة وكتابة مسودات Product Documentation.",
        },
        {
          id: "ai-6",
          title: "Atlassian Intelligence",
          year: 2023,
          url: "https://www.atlassian.com/platform/artificial-intelligence",
          note: "مساعدة فرق المنتج داخل أدوات Atlassian في تلخيص العمل والمستندات، وصياغة المحتوى والبحث عن المعلومات وتحسين متابعة المهام.",
        },
        {
          id: "ai-7",
          title: "Microsoft Copilot",
          year: 2023,
          url: "https://copilot.microsoft.com/",
          note: "المساعدة في تحليل المعلومات وإعداد عروض Product Strategy وتقارير الأداء وتلخيص الاجتماعات والعمل مع مستندات وجداول Microsoft 365 حسب الاشتراك والتكاملات المتاحة.",
        },
        {
          id: "ai-8",
          title: "Dovetail AI",
          year: 2023,
          url: "https://dovetail.com/",
          note: "تحليل مقابلات المستخدمين وملاحظات العملاء، وتجميع الملاحظات المتشابهة واستخراج Themes وResearch Insights لدعم قرارات المنتج.",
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
        title: "Product Vision",
        note: "اكتب رؤية واضحة لمنتج رقمي، وحدد المشكلة التي يحلها، والعملاء المستهدفين، والقيمة التي يقدمها، وما الذي يجعله مختلفًا عن البدائل.",
      },
      {
        id: "practice-2",
        title: "Market Research",
        note: "اختر سوقًا معينًا، واجمع معلومات عن حجمه واتجاهاته والعملاء المحتملين والمنافسين والفرص المتاحة.",
      },
      {
        id: "practice-3",
        title: "Competitor Analysis",
        note: "حلل 5 منتجات منافسة، وقارن بينها من حيث الجمهور المستهدف، المميزات، التسعير، تجربة المستخدم، ونقاط القوة والضعف.",
      },
      {
        id: "practice-4",
        title: "Customer Personas",
        note: "أنشئ 3 نماذج للعملاء المستهدفين بناءً على احتياجاتهم وسلوكهم ومشكلاتهم ودوافع الشراء، مع تجنب اختراع بيانات غير متحققة.",
      },
      {
        id: "practice-5",
        title: "Customer Journey Mapping",
        note: "ارسم رحلة العميل من اكتشاف المنتج حتى الشراء والاستخدام المتكرر، وحدد نقاط الاحتكاك والفرص لتحسين التجربة.",
      },
      {
        id: "practice-6",
        title: "Customer Interviews",
        note: "جهز أسئلة مقابلات مع العملاء لفهم مشكلاتهم الحالية، واكتشف كيف يتعاملون معها دون توجيه إجاباتهم نحو حل معين.",
      },
      {
        id: "practice-7",
        title: "Problem Validation",
        note: "اختر مشكلة متكررة لدى العملاء، واجمع أدلة تثبت وجودها وتأثيرها واستعداد العملاء للبحث عن حل لها.",
      },
      {
        id: "practice-8",
        title: "Value Proposition",
        note: "اكتب Value Proposition توضح العميل المستهدف والمشكلة والحل والقيمة التي يحصل عليها ولماذا يختار المنتج.",
      },
      {
        id: "practice-9",
        title: "Business Model Canvas",
        note: "أنشئ نموذج عمل لمنتج رقمي وحدد شرائح العملاء والقيمة المقدمة وقنوات الوصول ومصادر الإيرادات والتكاليف والشركاء.",
      },
      {
        id: "practice-10",
        title: "Product-Market Fit",
        note: "ضع خطة لاختبار مدى توافق المنتج مع السوق من خلال مقابلات العملاء ومعدلات الاستخدام والاحتفاظ والطلب الفعلي.",
      },
      {
        id: "practice-11",
        title: "Product Strategy",
        note: "اكتب استراتيجية منتج لمدة سنة تتضمن السوق المستهدف، المشكلة الأساسية، الميزة التنافسية، الأهداف، والاختيارات التي لن يركز عليها المنتج.",
      },
      {
        id: "practice-12",
        title: "Product Goals",
        note: "حوّل أهداف الشركة إلى Product Goals واضحة وقابلة للقياس، واربط كل هدف بنتيجة متوقعة للعميل والعمل.",
      },
      {
        id: "practice-13",
        title: "Product Roadmap",
        note: "أنشئ Roadmap ربع سنوية ترتب المبادرات حسب الأهداف والنتائج المتوقعة والاعتماديات والمخاطر، وليس مجرد قائمة Features.",
      },
      {
        id: "practice-14",
        title: "Prioritization Frameworks",
        note: "طبق RICE وMoSCoW وValue vs Effort على مجموعة من طلبات العملاء والميزات، وقارن النتائج وحدد أسباب اختيارك.",
      },
      {
        id: "practice-15",
        title: "MVP Definition",
        note: "اختر فكرة منتج وحدد أصغر نسخة يمكن إطلاقها لاختبار الفرضية الأساسية، مع توضيح ما سيدخل في MVP وما سيتم تأجيله.",
      },
      {
        id: "practice-16",
        title: "Product Requirements Document",
        note: "اكتب PRD يتضمن المشكلة والهدف والجمهور والسيناريوهات والمتطلبات الوظيفية وغير الوظيفية والقيود ومؤشرات النجاح.",
      },
      {
        id: "practice-17",
        title: "Product Discovery Workshop",
        note: "نظم ورشة عمل افتراضية مع فريق Design وEngineering لتحديد المشكلة والافتراضات والحلول المحتملة والتجارب المطلوبة.",
      },
      {
        id: "practice-18",
        title: "Feature Evaluation",
        note: "قيّم Feature مقترحة من حيث احتياج العملاء والقيمة التجارية وتكلفة التنفيذ والمخاطر وتأثيرها على تجربة المنتج.",
      },
      {
        id: "practice-19",
        title: "Product Metrics",
        note: "حدد North Star Metric ومجموعة مؤشرات مساندة تناسب المنتج، مثل Activation وRetention وChurn وConversion وRevenue.",
      },
      {
        id: "practice-20",
        title: "Funnel Analysis",
        note: "حلل مسار المستخدم من التسجيل حتى إتمام أول عملية مهمة، وحدد نقاط التسرب واقترح تجارب لتحسين التحويل.",
      },
      {
        id: "practice-21",
        title: "Cohort Analysis",
        note: "قسّم المستخدمين إلى مجموعات حسب تاريخ التسجيل أو السلوك، وقارن معدلات الاحتفاظ لفهم التغيرات في استخدام المنتج.",
      },
      {
        id: "practice-22",
        title: "A/B Testing",
        note: "صمم تجربة A/B لاختبار تغيير في المنتج، وحدد الفرضية والمتغير ومؤشر النجاح وحجم العينة والمدة والنتائج المتوقعة.",
      },
      {
        id: "practice-23",
        title: "Stakeholder Management",
        note: "أنشئ Stakeholder Map وحدد أصحاب المصلحة وتأثيرهم واهتماماتهم وطريقة التواصل المناسبة مع كل طرف.",
      },
      {
        id: "practice-24",
        title: "Product and Engineering Alignment",
        note: "تدرب على مناقشة Feature مع فريق التطوير، وفهم القيود التقنية والاعتماديات والمخاطر والمفاضلة بين الوقت والجودة والنطاق.",
      },
      {
        id: "practice-25",
        title: "Go-to-Market Strategy",
        note: "جهز خطة إطلاق منتج تشمل الجمهور المستهدف والرسالة التسويقية والتسعير وقنوات التوزيع والدعم ومؤشرات نجاح الإطلاق.",
      },
      {
        id: "practice-26",
        title: "Product Pricing",
        note: "اقترح نموذج تسعير لمنتج SaaS، وقارن بين Freemium وSubscription وUsage-Based Pricing، وحدد منطق اختيار النموذج.",
      },
      {
        id: "practice-27",
        title: "Product Launch Simulation",
        note: "نفذ محاكاة إطلاق Feature جديدة، تشمل جاهزية المنتج والتسويق والدعم الفني والتواصل الداخلي وخطة التعامل مع المشكلات.",
      },
      {
        id: "practice-28",
        title: "Product Performance Review",
        note: "حلل نتائج منتج بعد الإطلاق، وقارن الأداء بالأهداف، وحدد أسباب الانحراف والقرارات المطلوبة للمرحلة التالية.",
      },
      {
        id: "practice-29",
        title: "Business Case",
        note: "اكتب Business Case لميزة أو مبادرة جديدة، يتضمن التكلفة المتوقعة والعائد المحتمل والمخاطر والفرص وتوصية الاستثمار.",
      },
      {
        id: "practice-30",
        title: "Product Portfolio Case Study",
        note: "أنشئ دراسة حالة متكاملة لمنتج من السوق تبدأ بالمشكلة والبحث والاستراتيجية وتنتهي بالـ Roadmap والقياسات وخطة الإطلاق.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unclear Product Vision",
        note: "إذا كان الفريق لا يفهم الاتجاه الذي يتحرك نحوه المنتج، ارجع إلى المشكلة الأساسية والعميل المستهدف والقيمة المطلوبة، ثم أعد صياغة الرؤية بصورة قابلة للتواصل.",
      },
      {
        id: "troubleshooting-2",
        title: "No Product-Market Fit",
        note: "إذا كان المنتج لا يحقق طلبًا أو استخدامًا مستمرًا، راجع شريحة العملاء والمشكلة والقيمة المقدمة، واجمع أدلة من المستخدمين قبل إضافة Features جديدة.",
      },
      {
        id: "troubleshooting-3",
        title: "Too Many Feature Requests",
        note: "عندما تتراكم طلبات الميزات من العملاء والإدارة والفرق الداخلية، صنفها حسب المشكلة والأثر والقيمة الاستراتيجية، ولا تحول كل طلب إلى التزام بالتنفيذ.",
      },
      {
        id: "troubleshooting-4",
        title: "Conflicting Stakeholder Priorities",
        note: "عندما تختلف أولويات الإدارة والمبيعات والتسويق والتطوير، ارجع إلى أهداف المنتج والبيانات والأثر المتوقع، ووثق أسباب القرار والمفاضلات.",
      },
      {
        id: "troubleshooting-5",
        title: "Roadmap Constantly Changing",
        note: "إذا كانت خارطة الطريق تتغير باستمرار، افحص أسباب التغيير، وميز بين تغيرات السوق الحقيقية والطلبات العاجلة غير المدروسة، وحدد قواعد واضحة لإعادة ترتيب الأولويات.",
      },
      {
        id: "troubleshooting-6",
        title: "Unrealistic Business Expectations",
        note: "إذا كانت الإدارة تتوقع نتائج كبيرة خلال وقت قصير، وضح الافتراضات والموارد والقيود، وقدّم سيناريوهات واقعية مرتبطة بمؤشرات قابلة للقياس.",
      },
      {
        id: "troubleshooting-7",
        title: "Low User Adoption",
        note: "إذا أُطلقت ميزة جديدة دون استخدام كافٍ، افحص اكتشاف المستخدم لها وفهمه لقيمتها وسهولة استخدامها، وراجع بيانات التفاعل وملاحظات العملاء.",
      },
      {
        id: "troubleshooting-8",
        title: "High Customer Churn",
        note: "إذا ارتفع معدل فقدان العملاء، حلل أسباب الإلغاء حسب الشرائح وفترات الاستخدام، وابحث عن مشكلات القيمة أو التجربة أو التسعير أو المنافسة.",
      },
      {
        id: "troubleshooting-9",
        title: "Poor Activation Rate",
        note: "إذا كان المستخدمون يسجلون دون الوصول إلى القيمة الأساسية للمنتج، حلل Onboarding وحدد الخطوة التي تمنعهم من إكمال أول تجربة ناجحة.",
      },
      {
        id: "troubleshooting-10",
        title: "Declining Retention",
        note: "إذا انخفض الاحتفاظ بالمستخدمين، قارن Cohorts مختلفة وافحص تكرار الاستخدام وسلوك العملاء الذين يستمرون مقابل الذين يتوقفون.",
      },
      {
        id: "troubleshooting-11",
        title: "Feature Creep",
        note: "إذا أصبح المنتج مليئًا بميزات متفرقة، راجع اتساقها مع الاستراتيجية والقيمة الأساسية، وأوقف أو أجّل ما لا يحقق هدفًا واضحًا.",
      },
      {
        id: "troubleshooting-12",
        title: "Delayed Product Delivery",
        note: "إذا تأخر تنفيذ المبادرات، افحص الاعتماديات والتقديرات وتغير النطاق والقدرة الاستيعابية للفريق، واتفق على إعادة تحديد الأولويات بدل الضغط غير المدروس.",
      },
      {
        id: "troubleshooting-13",
        title: "Engineering and Product Disagreement",
        note: "إذا اختلف مدير المنتج مع فريق الهندسة حول الحل أو الأولوية، ناقش المشكلة والقيود التقنية والتكلفة والمخاطر، وابحث عن بدائل تحقق القيمة المطلوبة.",
      },
      {
        id: "troubleshooting-14",
        title: "Design and Product Misalignment",
        note: "إذا لم تتوافق التصاميم مع أهداف المنتج أو احتياجات العملاء، راجع سيناريوهات الاستخدام والبيانات والقيود، وشارك المصمم في Discovery مبكرًا.",
      },
      {
        id: "troubleshooting-15",
        title: "Unclear Success Metrics",
        note: "إذا لم يستطع الفريق تحديد نجاح المبادرة، عرّف النتيجة المطلوبة قبل التنفيذ، واختر مؤشرات قياس واضحة مع Baseline وTarget.",
      },
      {
        id: "troubleshooting-16",
        title: "Vanity Metrics",
        note: "إذا كانت التقارير تركز على أرقام كبيرة لا تعكس قيمة المنتج، مثل إجمالي التسجيلات فقط، استبدلها بمؤشرات مرتبطة بالاستخدام والاحتفاظ والإيرادات ونتائج العملاء.",
      },
      {
        id: "troubleshooting-17",
        title: "Decisions Based on Opinions",
        note: "إذا كانت قرارات المنتج تعتمد على أعلى صوت في الاجتماع، حدد الافتراضات واجمع بيانات العملاء والسوق والاستخدام، واختبر الخيارات عندما تكون الأدلة غير كافية.",
      },
      {
        id: "troubleshooting-18",
        title: "Conflicting Customer Feedback",
        note: "إذا طلبت شرائح العملاء حلولًا متعارضة، صنف العملاء حسب الاحتياجات والسياق والقيمة التجارية، وحدد الشريحة التي تستهدفها الاستراتيجية.",
      },
      {
        id: "troubleshooting-19",
        title: "Scope Expansion During Development",
        note: "إذا ظهرت متطلبات جديدة أثناء التنفيذ، قيّم تأثيرها على النطاق والوقت والمخاطر، وحدد هل تستحق تغيير الالتزام الحالي أم تدخل في دورة لاحقة.",
      },
      {
        id: "troubleshooting-20",
        title: "Unclear MVP Scope",
        note: "إذا تحول MVP إلى نسخة كبيرة مليئة بالميزات، ارجع إلى الفرضية الأساسية وحدد أقل نطاق يسمح باختبارها بصورة موثوقة.",
      },
      {
        id: "troubleshooting-21",
        title: "Failed Product Experiment",
        note: "إذا لم تحقق التجربة النتيجة المتوقعة، تحقق من جودة البيانات وتصميم التجربة والفرضية، واستخلص ما تعلمه الفريق قبل اتخاذ قرار جديد.",
      },
      {
        id: "troubleshooting-22",
        title: "Poor Product Positioning",
        note: "إذا لم يفهم العملاء الفرق بين المنتج والمنافسين، راجع الشريحة المستهدفة والرسالة والقيمة المميزة، واختبر وضوح التمركز في السوق.",
      },
      {
        id: "troubleshooting-23",
        title: "Pricing Resistance",
        note: "إذا رفض العملاء السعر المقترح، افحص القيمة المدركة وشريحة العملاء والبدائل ونموذج التسعير، ولا تفترض أن تخفيض السعر هو الحل الوحيد.",
      },
      {
        id: "troubleshooting-24",
        title: "Failed Product Launch",
        note: "إذا لم يحقق الإطلاق النتائج المتوقعة، راجع الاستعداد التشغيلي والتسويقي وتجربة التسجيل والتوزيع والرسالة التسويقية، وحدد نقاط الفشل بالأدلة.",
      },
      {
        id: "troubleshooting-25",
        title: "Technical Debt Affecting Product Growth",
        note: "إذا بدأت القيود التقنية تعطل تطوير المنتج، ناقش أثر Technical Debt على السرعة والاستقرار والتوسع، ووازن بين الاستثمار في التحسينات التقنية والميزات الجديدة.",
      },
      {
        id: "troubleshooting-26",
        title: "Product and Business Misalignment",
        note: "إذا كان الفريق يحقق إنجازات تقنية دون أثر تجاري واضح، أعد ربط المبادرات بأهداف الإيرادات أو النمو أو الاحتفاظ أو خفض التكلفة.",
      },
      {
        id: "troubleshooting-27",
        title: "Resource Constraints",
        note: "إذا لم تتوفر الموارد الكافية لتنفيذ الاستراتيجية، أعد ترتيب المبادرات حسب القيمة والتكلفة والمخاطر، ووضح أثر تقليل النطاق أو تأجيل المبادرات.",
      },
      {
        id: "troubleshooting-28",
        title: "Competitor Launched a Similar Feature",
        note: "إذا أطلق منافس ميزة مشابهة، لا تتسرع في تقليده؛ افحص أهميتها للعملاء وتأثيرها على الميزة التنافسية وقرر هل تستدعي تغييرًا في الاستراتيجية.",
      },
      {
        id: "troubleshooting-29",
        title: "Unreliable Product Data",
        note: "إذا كانت بيانات التحليلات غير دقيقة، راجع Event Tracking وتعريفات المؤشرات ومصادر البيانات وتكرار الأحداث، وتأكد من موثوقية القياس قبل اتخاذ القرار.",
      },
      {
        id: "troubleshooting-30",
        title: "Product Scaling Challenges",
        note: "إذا واجه المنتج صعوبة مع زيادة العملاء أو الاستخدام، قيّم الأداء التقني والتكاليف والدعم والعمليات، وحدد ما يحتاج إلى تطوير قبل التوسع.",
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
          title: "Review Product Performance",
          url: "https://amplitude.com/blog/product-metrics",
          note: "يبدأ اليوم بمراجعة Dashboard ومؤشرات المنتج مثل Active Users وActivation وRetention وConversion، وملاحظة أي تغير غير معتاد.",
        },
        {
          id: "junior-day-2",
          title: "Analyze Customer Feedback",
          url: "https://www.atlassian.com/agile/product-management/discovery",
          note: "يراجع تعليقات العملاء وتذاكر الدعم والتقييمات، ويصنف المشكلات والطلبات المتكررة لاكتشاف احتياجات تستحق الدراسة.",
        },
        {
          id: "junior-day-3",
          title: "Competitor Research",
          url: "https://www.gartner.com/en/product-management/topics/product-planning",
          note: "يتابع تحديثات المنافسين والميزات الجديدة والأسعار وتجربة المستخدم، ويسجل الملاحظات التي قد تؤثر على المنتج.",
        },
        {
          id: "junior-day-4",
          title: "Product Documentation",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "يساعد في تحديث مستندات المنتج مثل PRD وProduct Requirements وUser Flows وقرارات الاجتماعات.",
        },
        {
          id: "junior-day-5",
          title: "Product Team Meeting",
          url: "https://www.atlassian.com/agile/product-management",
          note: "يحضر اجتماعات المنتج مع Product Owner وDesign وEngineering لمتابعة المبادرات والتحديات والاعتماديات.",
        },
        {
          id: "junior-day-6",
          title: "Customer Research Support",
          url: "https://www.nngroup.com/articles/user-interviews/",
          note: "يساعد في تجهيز مقابلات العملاء والاستبيانات، وتجميع الملاحظات وتحويلها إلى Insights قابلة للمراجعة.",
        },
        {
          id: "junior-day-7",
          title: "Feature Analysis",
          url: "https://www.atlassian.com/agile/product-management/discovery",
          note: "يحلل Feature مقترحة من حيث المشكلة التي تعالجها والعملاء المستفيدون والقيمة المتوقعة والتأثير المحتمل.",
        },
        {
          id: "junior-day-8",
          title: "User Journey Review",
          url: "https://www.nngroup.com/articles/journey-mapping-101/",
          note: "يراجع رحلة المستخدم داخل المنتج ويحدد الخطوات المعقدة أو نقاط التسرب التي قد تؤثر على تجربة الاستخدام.",
        },
        {
          id: "junior-day-9",
          title: "Backlog and Roadmap Support",
          url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
          note: "يساعد في تنظيم المبادرات والطلبات وربطها بأهداف المنتج، وتجهيز المعلومات اللازمة لمراجعة الأولويات.",
        },
        {
          id: "junior-day-10",
          title: "Analytics and Reporting",
          url: "https://amplitude.com/docs/analytics",
          note: "يستخرج بيانات من أدوات التحليل ويجهز تقارير مختصرة توضح أداء الميزات وسلوك المستخدمين.",
        },
        {
          id: "junior-day-11",
          title: "Design Review",
          url: "https://www.nngroup.com/articles/prototype-testing/",
          note: "يراجع النماذج الأولية مع UI/UX Designer ويتأكد من أن الحل المقترح يعالج المشكلة المطلوبة ويتوافق مع أهداف المنتج.",
        },
        {
          id: "junior-day-12",
          title: "Engineering Follow-up",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "يتابع تقدم المبادرات مع فريق الهندسة ويساعد في توضيح المتطلبات والإجابة عن الأسئلة ومتابعة الاعتماديات.",
        },
        {
          id: "junior-day-13",
          title: "Experiment Monitoring",
          url: "https://www.optimizely.com/optimization-glossary/ab-testing/",
          note: "يتابع نتائج تجربة أو Feature تم إطلاقها، ويراجع مؤشرات النجاح والبيانات الأولية وملاحظات المستخدمين.",
        },
        {
          id: "junior-day-14",
          title: "Weekly Product Report",
          url: "https://www.productplan.com/learn/product-management-metrics/",
          note: "يجهز ملخصًا أسبوعيًا يتضمن ما تم إنجازه، وأهم نتائج التحليل، والمشكلات المفتوحة، والتوصيات التي تحتاج إلى قرار.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Product Strategy Review",
          url: "https://www.pragmaticinstitute.com/product/framework/",
          note: "يبدأ بمراجعة اتجاه المنتج ومدى توافق المبادرات الحالية مع أهداف الشركة والفرص المتاحة في السوق.",
        },
        {
          id: "senior-day-2",
          title: "Business Performance Analysis",
          url: "https://www.productplan.com/learn/product-management-metrics/",
          note: "يراجع الإيرادات والنمو والاحتفاظ والتكاليف ومؤشرات الأداء، ويبحث عن الفجوات بين النتائج الفعلية والأهداف.",
        },
        {
          id: "senior-day-3",
          title: "Executive Alignment",
          url: "https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/what-separates-top-product-managers-from-the-rest-of-the-pack",
          note: "يعقد اجتماعات مع الإدارة التنفيذية لمناقشة الأولويات والاستثمارات والمخاطر والقرارات التي تؤثر على اتجاه المنتج.",
        },
        {
          id: "senior-day-4",
          title: "Market Opportunity Assessment",
          url: "https://www.gartner.com/en/product-management/topics/product-planning",
          note: "يدرس فرصًا جديدة في السوق، ويحلل حجم الفرصة والشرائح المستهدفة والمنافسة وإمكانية تحقيق قيمة تجارية.",
        },
        {
          id: "senior-day-5",
          title: "Product Discovery Leadership",
          url: "https://www.atlassian.com/agile/product-management/discovery",
          note: "يقود جلسات Discovery مع Research وDesign وEngineering لاكتشاف مشكلات العملاء واختبار الافتراضات قبل الالتزام بالتنفيذ.",
        },
        {
          id: "senior-day-6",
          title: "Strategic Prioritization",
          url: "https://www.productplan.com/glossary/rice-scoring-model/",
          note: "يراجع المبادرات المتنافسة ويحدد ما يستحق الاستثمار بناءً على الأثر التجاري واحتياجات العملاء والقدرة التنفيذية.",
        },
        {
          id: "senior-day-7",
          title: "Roadmap Planning",
          url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
          note: "يراجع خارطة الطريق طويلة وقصيرة المدى ويتأكد من ارتباط المبادرات بالنتائج المطلوبة والموارد والاعتماديات.",
        },
        {
          id: "senior-day-8",
          title: "Cross-functional Leadership",
          url: "https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/what-separates-top-product-managers-from-the-rest-of-the-pack",
          note: "يوحد جهود فرق Engineering وDesign وMarketing وSales وCustomer Success لضمان العمل نحو أهداف مشتركة.",
        },
        {
          id: "senior-day-9",
          title: "Stakeholder Negotiation",
          url: "https://www.atlassian.com/agile/product-management/stakeholder-management",
          note: "يتعامل مع تضارب طلبات الإدارة والعملاء والفرق المختلفة، ويشرح المفاضلات وأسباب القرارات الاستراتيجية.",
        },
        {
          id: "senior-day-10",
          title: "Product Portfolio Management",
          url: "https://www.pragmaticinstitute.com/product/framework/",
          note: "يراجع مجموعة المنتجات أو خطوط المنتجات التابعة للشركة، ويحدد فرص الاستثمار والتطوير أو الإيقاف وإعادة التوجيه.",
        },
        {
          id: "senior-day-11",
          title: "Growth and Retention Review",
          url: "https://amplitude.com/blog/retention-analysis",
          note: "يتعاون مع فرق Growth وMarketing وAnalytics لفهم محركات النمو ومشكلات الاحتفاظ وتحسين القيمة التي يحصل عليها العملاء.",
        },
        {
          id: "senior-day-12",
          title: "Pricing and Monetization",
          url: "https://www.pragmaticinstitute.com/product/framework/",
          note: "يراجع أداء نموذج الإيرادات والتسعير والباقات، ويدرس فرص تحسين Monetization دون الإضرار بقيمة المنتج للعملاء.",
        },
        {
          id: "senior-day-13",
          title: "Product Risk Assessment",
          url: "https://www.atlassian.com/agile/product-management/discovery",
          note: "يراجع المخاطر التقنية والتجارية والتشغيلية والتنظيمية، ويحدد تأثيرها وخطط التعامل معها قبل إطلاق المبادرات.",
        },
        {
          id: "senior-day-14",
          title: "Major Product Decisions",
          url: "https://www.gartner.com/en/product-management/topics/product-planning",
          note: "يتخذ أو يوصي بقرارات مثل دخول سوق جديد أو تغيير شريحة العملاء أو إعادة تصميم تجربة أساسية أو إيقاف Feature ضعيفة الأداء.",
        },
        {
          id: "senior-day-15",
          title: "Go-to-Market Coordination",
          url: "https://www.atlassian.com/agile/product-management/new-product-development-process",
          note: "يتابع جاهزية إطلاق المنتجات مع التسويق والمبيعات والدعم والعمليات، ويتأكد من وضوح التموضع والرسائل ومؤشرات النجاح.",
        },
        {
          id: "senior-day-16",
          title: "Product Team Development",
          url: "https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/what-separates-top-product-managers-from-the-rest-of-the-pack",
          note: "يدعم تطور أعضاء فريق المنتجات، ويوضح المسؤوليات، ويحسن آليات التعاون واتخاذ القرار بين الفرق.",
        },
        {
          id: "senior-day-17",
          title: "Strategic Business Review",
          url: "https://www.gartner.com/en/product-management/topics/product-planning",
          note: "يعرض على الإدارة نتائج المنتج مقابل الأهداف، ويشرح أسباب النجاح أو التعثر، ويقدم توصيات للقرارات والاستثمارات القادمة.",
        },
        {
          id: "senior-day-18",
          title: "Long-term Product Direction",
          url: "https://www.pragmaticinstitute.com/product/framework/",
          note: "يخصص وقتًا للتفكير في مستقبل المنتج والتغيرات التقنية والسوقية واحتياجات العملاء، ويحدث التصور الاستراتيجي بناءً على الأدلة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Product Research",
          description:
            "استخدام AI لمساعدة Product Manager في فهم السوق والعملاء والمنافسين والفرص التجارية، وتحويل المعلومات المتاحة إلى Product Insights وفرضيات تساعد في توجيه قرارات المنتج.",
          days: [
            {
              id: "ai-research-1",
              title: "AI-Assisted Market Research",
              url: "https://www.perplexity.ai/",
              note: "استخدام Perplexity للبحث عن اتجاهات السوق وحجم الفرص والتغيرات في الصناعة وسلوك العملاء، وتجميع المعلومات من تقارير ومصادر موثوقة مع مراجعة تاريخ البيانات قبل استخدامها في قرارات المنتج.",
            },
            {
              id: "ai-research-2",
              title: "Customer Feedback Intelligence",
              url: "https://www.dovetail.com/",
              note: "استخدام Dovetail AI أو Claude لتحليل Customer Interviews وSupport Tickets وReviews وSurvey Responses، واستخراج الاحتياجات المتكررة والشكاوى والطلبات والفرص التي يمكن أن تتحول إلى Product Initiatives.",
            },
            {
              id: "ai-research-3",
              title: "AI-Assisted Competitor Analysis",
              url: "https://chatgpt.com/",
              note: "استخدام ChatGPT وPerplexity لتنظيم المعلومات المتاحة عن المنافسين ومقارنة Features وPricing وPositioning وTarget Segments وCustomer Experience، وتحديد نقاط الاختلاف والفرص المحتملة دون الاعتماد على معلومات غير موثقة.",
            },
            {
              id: "ai-research-4",
              title: "Product Opportunity Discovery",
              url: "https://www.producttalk.org/opportunity-solution-tree/",
              note: "استخدام AI لتحليل Customer Problems وResearch Findings وProduct Analytics واستخراج Opportunity Areas، وربط كل فرصة بالمشكلة التي تعالجها والشرائح المستفيدة والنتائج التي يمكن قياسها.",
            },
            {
              id: "ai-research-5",
              title: "AI-Assisted Product Strategy Research",
              url: "https://www.anthropic.com/claude",
              note: "استخدام Claude لتحليل Product Vision وBusiness Goals وMarket Changes وTechnology Trends، ومقارنة السيناريوهات الاستراتيجية المختلفة وتجهيز أسئلة وفرضيات تحتاج إلى تحقق قبل اعتماد اتجاه المنتج.",
            },
            {
              id: "ai-research-6",
              title: "Customer Segment & Persona Research",
              url: "https://www.nngroup.com/articles/persona/",
              note: "استخدام AI لتنظيم بيانات العملاء واستخراج Customer Segments وPersona Drafts حسب الاحتياجات والسلوك والاستخدام، مع الاعتماد على Research وCustomer Data حقيقية بدل إنشاء Personas افتراضية غير مدعومة بالأدلة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Product Management Analysis",
          description:
            "استخدام AI لتحليل أداء المنتج والفرص والمبادرات والمخاطر، وتقييم البدائل والمفاضلة بينها، وتحويل البيانات إلى قرارات Product Management واضحة.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Product Performance Analysis",
              url: "https://amplitude.com/product-analytics",
              note: "استخدام AI للمساعدة في تفسير Product KPIs مثل Activation وRetention وConversion وRevenue، واكتشاف التغيرات والاتجاهات وربطها بالمبادرات التي تم إطلاقها، مع التحقق من النتائج داخل Analytics Tools.",
            },
            {
              id: "ai-analysis-2",
              title: "Feature Opportunity Assessment",
              url: "https://chatgpt.com/",
              note: "تقديم Feature Requests وCustomer Problems إلى AI لتحليل المشكلة والشرائح المستفيدة والقيمة المتوقعة والبدائل المتاحة، وتقييم ما إذا كانت الفرصة تستحق Discovery إضافية قبل الالتزام بالتطوير.",
            },
            {
              id: "ai-analysis-3",
              title: "AI-Assisted Product Prioritization",
              url: "https://www.productplan.com/glossary/rice-scoring-model/",
              note: "استخدام AI للمساعدة في تطبيق RICE وICE وValue vs. Effort على المبادرات المقترحة، وتنظيم Reach وImpact وConfidence وEffort، مع مراجعة الافتراضات والدرجات وعدم اعتبار التقييم الرقمي قرارًا نهائيًا.",
            },
            {
              id: "ai-analysis-4",
              title: "Product Roadmap Scenario Analysis",
              url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
              note: "استخدام Claude أو ChatGPT لمقارنة سيناريوهات Roadmap مختلفة حسب Business Value وEngineering Capacity وDependencies وTime-to-Market، وتوضيح تأثير تقديم أو تأخير المبادرات على أهداف المنتج.",
            },
            {
              id: "ai-analysis-5",
              title: "Product Experiment & A/B Test Evaluation",
              url: "https://www.statsig.com/",
              note: "استخدام AI لتلخيص نتائج التجارب وتحليل الفرق بين Variants ومراجعة Primary Metrics وGuardrail Metrics وStatistical Significance، ومناقشة ما إذا كانت النتائج تدعم الاستمرار أو التعديل أو إيقاف التجربة.",
            },
            {
              id: "ai-analysis-6",
              title: "Product Monetization & Pricing Analysis",
              url: "https://www.paddle.com/resources",
              note: "استخدام AI للمساعدة في تحليل Subscription Conversion وMRR وARR وARPU وChurn وLTV، ومقارنة Pricing Models وPackage Structures واكتشاف فرص تحسين الإيرادات مع مراعاة Customer Value.",
            },
            {
              id: "ai-analysis-7",
              title: "Product Risk & Dependency Analysis",
              url: "https://www.atlassian.com/agile/product-management/discovery",
              note: "استخدام AI لتحليل Product Initiatives واستخراج المخاطر التقنية والتجارية والتشغيلية والاعتماديات بين الفرق، وتقييم احتمالية حدوث المشكلات وتأثيرها وتجهيز Risk Register للمراجعة.",
            },
            {
              id: "ai-analysis-8",
              title: "Product Business Case Evaluation",
              url: "https://www.anthropic.com/claude",
              note: "استخدام Claude للمساعدة في إعداد Business Case لمبادرة جديدة، يشمل Problem Statement وExpected Value وCosts وDependencies وRisks وSuccess Metrics، مع التحقق من الافتراضات المالية والتشغيلية من المصادر المعتمدة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Product Management Production",
          description:
            "استخدام AI لإنتاج مستندات ومخرجات إدارة المنتج مثل PRDs وProduct Roadmaps وUser Stories وRelease Plans وStakeholder Reports وGo-to-Market Documents.",
          days: [
            {
              id: "ai-production-1",
              title: "AI-Assisted PRD Creation",
              url: "https://www.atlassian.com/agile/product-management/requirements",
              note: "استخدام ChatGPT أو Claude لتحويل Product Brief وResearch Findings إلى Product Requirements Document يتضمن Problem Statement وGoals وScope وFunctional Requirements وNon-functional Requirements وAcceptance Criteria، ثم مراجعته مع الفرق المعنية.",
            },
            {
              id: "ai-production-2",
              title: "User Stories & Acceptance Criteria Generation",
              url: "https://www.atlassian.com/agile/project-management/user-stories",
              note: "استخدام AI لتحويل Feature Requirements إلى User Stories وAcceptance Criteria وEdge Cases، وتنظيمها حسب User Roles وExpected Behavior لتقليل الغموض قبل انتقال المهام إلى Engineering.",
            },
            {
              id: "ai-production-3",
              title: "AI-Assisted Product Roadmap Creation",
              url: "https://www.productboard.com/",
              note: "استخدام Productboard AI أو ChatGPT للمساعدة في تنظيم Product Initiatives حسب Objectives وCustomer Impact وStrategic Themes وDependencies، وتجهيز Roadmap توضح النتائج المستهدفة بدل الاكتفاء بقائمة Features ومواعيدها.",
            },
            {
              id: "ai-production-4",
              title: "Product Backlog Refinement",
              url: "https://www.atlassian.com/software/jira",
              note: "استخدام AI للمساعدة في مراجعة Backlog Items ودمج الطلبات المتشابهة وتوضيح Descriptions واكتشاف المهام غير المكتملة أو التي تحتاج إلى معلومات إضافية قبل Sprint Planning.",
            },
            {
              id: "ai-production-5",
              title: "Product Launch & Release Planning",
              url: "https://www.atlassian.com/agile/product-management/new-product-development-process",
              note: "استخدام AI لتجهيز Release Plans تشمل Feature Scope وDependencies وLaunch Checklist وStakeholder Responsibilities وRisks وSuccess Metrics، والتأكد من وضوح مسؤوليات Product وEngineering وMarketing وCustomer Success.",
            },
            {
              id: "ai-production-6",
              title: "Go-to-Market Strategy Documentation",
              url: "https://www.productmarketingalliance.com/",
              note: "استخدام AI للمساعدة في إعداد Go-to-Market Documents تشمل Target Audience وPositioning وValue Proposition وMessaging وLaunch Channels وCustomer Enablement، بالتعاون مع Product Marketing وSales وMarketing.",
            },
            {
              id: "ai-production-7",
              title: "Executive Product Performance Reports",
              url: "https://www.gamma.app/",
              note: "استخدام Gamma أو ChatGPT لتحويل Product Metrics وBusiness Results وRoadmap Progress إلى Executive Presentation تعرض الأداء والإنجازات والمخاطر والفرص والقرارات المطلوبة من الإدارة.",
            },
            {
              id: "ai-production-8",
              title: "Stakeholder Meeting Documentation",
              url: "https://www.notion.so/product/ai",
              note: "استخدام Notion AI أو أدوات Meeting Transcription لتلخيص اجتماعات Product وStakeholders واستخراج Decisions وAction Items وOwners وDeadlines، ثم مراجعة الملخص قبل اعتماده ومشاركته.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Product Management Automation",
          description:
            "أتمتة العمليات المتكررة في إدارة المنتج مثل استقبال Feature Requests ومتابعة Product KPIs وتحديث Backlog وتجهيز التقارير وإدارة التنبيهات بين الفرق.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Customer Feature Requests",
              url: "https://n8n.io/",
              note: "إنشاء Workflow باستخدام n8n يستقبل Feature Requests من Forms أو Support Systems، ويستخدم AI لتصنيفها حسب Product Area وCustomer Problem وUrgency، ثم يجهزها للمراجعة قبل إضافتها إلى Product Backlog.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Product KPI Monitoring",
              url: "https://amplitude.com/",
              note: "ربط Analytics APIs مع n8n لمتابعة مؤشرات مثل Activation وRetention وConversion وRevenue، وإرسال تنبيهات عند حدوث تغيرات تتجاوز حدودًا محددة، مع إضافة AI لتلخيص التغيرات واقتراح نقاط التحقيق.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Product Backlog Updates",
              url: "https://www.atlassian.com/software/jira",
              note: "إنشاء Workflow يربط Jira أو Linear بمصادر Product Feedback وMeeting Notes، ويستخدم AI لتجهيز Task Descriptions وLabels وAcceptance Criteria، ثم يترك اعتماد التغييرات للمسؤول عن الـBacklog.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Product Status Reports",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يجمع بيانات المهام من Jira أو Linear وبيانات الأداء من Analytics Tools، ثم يستخدم AI لتجهيز Weekly Product Status Report يوضح الإنجازات والتأخيرات والمخاطر والاعتماديات.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Product Meeting Follow-ups",
              url: "https://www.notion.so/product/ai",
              note: "ربط Meeting Transcription وNotion أو Project Management Tools باستخدام Automation، واستخراج Decisions وAction Items وOwners وDue Dates، وتجهيز تحديثات المهام بعد مراجعة المسؤول.",
            },
            {
              id: "ai-automation-6",
              title: "Automating Product Release Notifications",
              url: "https://n8n.io/",
              note: "ربط Release Management وProject Management Tools لإرسال إشعارات تلقائية عند تغيير Release Status أو اكتمال Milestones أو ظهور Blockers، وتجهيز ملخص بالمخاطر والمهام المفتوحة.",
            },
            {
              id: "ai-automation-7",
              title: "Automating Product Feedback Trends",
              url: "https://platform.openai.com/docs",
              note: "استخدام OpenAI API مع n8n لتحليل Feedback بشكل دوري وتصنيف الموضوعات المتكررة ومقارنة حجم الشكاوى والطلبات عبر الفترات، ثم تجهيز Trend Report يساعد Product Manager في اكتشاف المشكلات المتزايدة.",
            },
          ],
        },

        appBuilder: {
          title: "AI Product Management App Builders",
          description:
            "استخدام منصات AI لبناء أدوات داخلية ونماذج تشغيلية تساعد Product Manager في إدارة Roadmaps وBacklogs وProduct Discovery وPrioritization وLaunch Planning ومتابعة مؤشرات المنتج.",
          days: [
            {
              id: "ai-app-1",
              title: "Building an AI Product Management Workspace",
              url: "https://lovable.dev/",
              note: "استخدام Lovable لبناء Product Management Workspace يحتوي على Product Initiatives وFeatures وObjectives وPriorities وOwners وStatuses، وربطه بقاعدة بيانات مثل Supabase لإدارة البيانات الفعلية بدل الاكتفاء بواجهة تجريبية.",
            },
            {
              id: "ai-app-2",
              title: "Building a Product Roadmap Management App",
              url: "https://bolt.new/",
              note: "استخدام Bolt لبناء تطبيق تفاعلي لإدارة Product Roadmap، يعرض Strategic Themes وInitiatives وMilestones وDependencies وProgress، مع إمكانية ربطه بقاعدة بيانات ومصادر المهام.",
            },
            {
              id: "ai-app-3",
              title: "Building an AI Feature Prioritization Tool",
              url: "https://replit.com/ai",
              note: "استخدام Replit Agent لبناء أداة تساعد Product Manager في تقييم المبادرات باستخدام RICE أو Weighted Scoring، وإدخال Reach وImpact وConfidence وEffort، وحساب النتائج ومقارنة السيناريوهات مع إمكانية تعديل الافتراضات.",
            },
            {
              id: "ai-app-4",
              title: "Building a Product Feedback Intelligence App",
              url: "https://platform.openai.com/docs",
              note: "بناء تطبيق يستخدم OpenAI API لتحليل Customer Feedback وتصنيف Feature Requests واستخراج Pain Points وProduct Opportunities، مع Dashboard تعرض تكرار المشكلات والشرائح المتأثرة والأمثلة الأصلية.",
            },
            {
              id: "ai-app-5",
              title: "Building a Product KPI Monitoring App",
              url: "https://v0.app/",
              note: "استخدام v0 لتوليد واجهة React تعرض Product KPIs وGrowth Trends وRetention وConversion وRevenue، وربط الواجهة ببيانات Analytics حقيقية من خلال Backend أو API آمن.",
            },
            {
              id: "ai-app-6",
              title: "Building a Product Discovery Workspace",
              url: "https://www.notion.so/product/ai",
              note: "استخدام Notion AI أو أدوات بناء التطبيقات لإنشاء مساحة Product Discovery تجمع Customer Problems وResearch Insights وHypotheses وOpportunity Areas وExperiment Results، وتربطها بمبادرات المنتج.",
            },
            {
              id: "ai-app-7",
              title: "Building a Product Launch Management App",
              url: "https://www.framer.com/ai/",
              note: "استخدام AI App Builders لتجهيز واجهة داخلية لمتابعة Product Launches، تتضمن Release Checklist وTeam Responsibilities وLaunch Milestones وMarketing Readiness وSupport Preparation وPost-launch Metrics.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Product Manager Agent",
          description:
            "وكيل ذكاء اصطناعي يمتلك صلاحيات محددة للوصول إلى Product Documentation وAnalytics وProject Management Tools وCustomer Feedback Systems، وينفذ مهام متعددة الخطوات في دورة إدارة المنتج من جمع المعلومات وتحليلها إلى تجهيز القرارات والتقارير. لا يمتلك صلاحية اعتماد استراتيجية المنتج أو تغيير الأولويات النهائية دون موافقة Product Manager.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Autonomous Product Context Research",
              url: "https://www.anthropic.com/claude-code",
              note: "يقرأ الوكيل Product Strategy وPRDs وRoadmaps وCustomer Research وMeeting Notes من المصادر المتصلة، ويجمع السياق المتعلق بالمبادرة المطلوبة ويحدد المعلومات الناقصة قبل البدء في التحليل.",
            },
            {
              id: "ai-agent-single-2",
              title: "Customer Feedback Investigation",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يستخدم الوكيل APIs وDatabase Connectors للوصول إلى Customer Feedback وSupport Tickets المسموح بها، ويصنف المشكلات والطلبات ويقارن تكرارها حسب Customer Segments وProduct Areas.",
            },
            {
              id: "ai-agent-single-3",
              title: "Product Performance Investigation",
              url: "https://cloud.google.com/bigquery",
              note: "يسترجع الوكيل Product KPIs من Analytics APIs أو Data Warehouse، ويحقق في التغيرات المهمة عبر Segmentation وCohort Analysis وFunnel Data، ويجهز تقريرًا يوضح الأرقام ومصادرها والاحتمالات التي تحتاج إلى اختبار.",
            },
            {
              id: "ai-agent-single-4",
              title: "Autonomous PRD & User Stories Preparation",
              url: "https://www.atlassian.com/software/jira",
              note: "يحول الوكيل Product Brief وResearch Findings إلى PRD Draft وUser Stories وAcceptance Criteria وEdge Cases، ويمكنه تجهيز المهام داخل Jira كمسودات تنتظر مراجعة Product Manager.",
            },
            {
              id: "ai-agent-single-5",
              title: "Product Prioritization Execution",
              url: "https://www.productboard.com/",
              note: "يجمع الوكيل معلومات المبادرات وCustomer Impact وExpected Value وEffort وDependencies، ويحسب Priority Scores وفق Framework محدد مثل RICE، ثم يقدم ترتيبًا مقترحًا مع توضيح الافتراضات وأسباب التقييم.",
            },
            {
              id: "ai-agent-single-6",
              title: "Roadmap Planning & Scenario Evaluation",
              url: "https://www.atlassian.com/software/jira/product-discovery",
              note: "يفحص الوكيل Product Initiatives وTeam Capacity وDependencies وStrategic Objectives، ويجهز Roadmap Scenarios مختلفة ويوضح تأثير كل سيناريو على الأهداف والموارد والمواعيد المتوقعة.",
            },
            {
              id: "ai-agent-single-7",
              title: "Autonomous Product Meeting Follow-up",
              url: "https://www.notion.so/product/ai",
              note: "يحلل Meeting Transcripts ويستخرج Decisions وAction Items وOwners وDeadlines، ثم يجهز تحديثات في Notion أو Project Management Tools، مع طلب الموافقة قبل تعديل المهام أو إرسال التزامات إلى الفرق.",
            },
            {
              id: "ai-agent-single-8",
              title: "Product Launch Readiness Monitoring",
              url: "https://n8n.io/",
              note: "يتابع Release Milestones وEngineering Status وQA Results وMarketing Readiness وSupport Preparation من الأدوات المتصلة، ويكتشف المهام المتأخرة والاعتماديات المفتوحة ويجهز Launch Readiness Report.",
            },
            {
              id: "ai-agent-single-9",
              title: "Executive Product Decision Support",
              url: "https://www.langchain.com/langgraph",
              note: "يجمع نتائج Research وAnalytics وBusiness Analysis وRoadmap Status، ويجهز Decision Brief يقارن الخيارات المتاحة من حيث Impact وCost وRisk وStrategic Alignment، ويعرض القرار المقترح على Product Manager لاعتماده.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Product Management System",
          description:
            "منظومة متعددة الوكلاء تتعاون لإدارة دورة المنتج. يتولى Research Agent جمع معلومات السوق والعملاء، ويحلل Analysis Agent الأداء والفرص، وينفذ Execution Agent المستندات والمهام التشغيلية، بينما ينسق Supervisor Agent العمل ويتحقق من جودة المخرجات واتساقها مع استراتيجية المنتج.",
          agents: {
            researchAgent: {
              title: "Product Research Agent",
              description:
                "مسؤول عن جمع المعلومات المتعلقة بالسوق والمنافسين والعملاء واحتياجات المستخدمين، وتقديم أدلة موثقة تساعد في اكتشاف Product Opportunities.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Market & Competitor Intelligence",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات السوق والمنافسين والتغيرات في الصناعة والمنتجات البديلة، ويقارن Features وPricing وPositioning وMarket Trends مع الاحتفاظ بالمصادر التي تدعم كل نتيجة.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Customer Feedback & Research Synthesis",
                  url: "https://www.dovetail.com/",
                  note: "يفحص Customer Interviews وSupport Tickets وSurvey Responses وProduct Reviews، ويستخرج Pain Points وCustomer Needs وRecurring Requests ويصنفها حسب نوع المستخدم والمنتج.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Product Opportunity Discovery",
                  url: "https://www.producttalk.org/",
                  note: "يربط Research Findings وMarket Insights بمشكلات العملاء، ويحدد Opportunity Areas وHypotheses وQuestions تحتاج إلى تحقق قبل تحويلها إلى Product Initiatives.",
                },
                {
                  id: "ai-agent-research-4",
                  title: "Business & Industry Trend Research",
                  url: "https://www.anthropic.com/claude",
                  note: "يجمع تقارير الصناعة والتغيرات التقنية والتنظيمية والاقتصادية ذات الصلة بالمنتج، ويحدد التأثيرات المحتملة والفرص والمخاطر التي ينبغي أن يدرسها Product Manager.",
                },
              ],
            },

            analysisAgent: {
              title: "Product Strategy & Analysis Agent",
              description:
                "مسؤول عن تحليل أداء المنتج والفرص والمبادرات، وتقييم الأولويات والجدوى والمخاطر والسيناريوهات الاستراتيجية بناءً على البيانات والأهداف التجارية.",
              days: [
                {
                  id: "ai-agent-analysis-1",
                  title: "Product Performance & Growth Analysis",
                  url: "https://amplitude.com/product-analytics",
                  note: "يحلل Product KPIs وGrowth Trends وActivation وRetention وConversion وRevenue، ويربط تغير المؤشرات بالمبادرات والشرائح المختلفة لتحديد مجالات التحسين.",
                },
                {
                  id: "ai-agent-analysis-2",
                  title: "Feature Business Value Assessment",
                  url: "https://www.anthropic.com/claude",
                  note: "يقيم Feature Opportunities من حيث Customer Value وBusiness Impact وStrategic Fit وImplementation Effort وRisks، ويجهز مقارنة بين البدائل مع توضيح الافتراضات غير المؤكدة.",
                },
                {
                  id: "ai-agent-analysis-3",
                  title: "Product Prioritization & RICE Analysis",
                  url: "https://www.productplan.com/glossary/rice-scoring-model/",
                  note: "يحسب RICE Scores للمبادرات بناءً على Reach وImpact وConfidence وEffort، ويقارن النتائج ويحدد المبادرات التي تحتاج إلى بيانات إضافية قبل اتخاذ قرار بشأن أولويتها.",
                },
                {
                  id: "ai-agent-analysis-4",
                  title: "Product Roadmap Scenario Analysis",
                  url: "https://www.atlassian.com/software/jira/product-discovery",
                  note: "يقارن Roadmap Scenarios حسب Strategic Objectives وTeam Capacity وDependencies وExpected Outcomes، ويحدد تأثير كل سيناريو على توقيت الإطلاق والقيمة التجارية.",
                },
                {
                  id: "ai-agent-analysis-5",
                  title: "Product Risk & Monetization Analysis",
                  url: "https://www.paddle.com/resources",
                  note: "يحلل Business Risks وPricing Models وRevenue Metrics وChurn وCustomer Lifetime Value، ويحدد الفرص والمخاطر المالية والتجارية المرتبطة بالمبادرات المقترحة.",
                },
              ],
            },

            executionAgent: {
              title: "Product Management Execution Agent",
              description:
                "مسؤول عن تحويل قرارات وخطط المنتج المعتمدة إلى مخرجات تشغيلية مثل PRDs وBacklog Items وRoadmaps وRelease Plans وStakeholder Reports ومتابعة المهام.",
              days: [
                {
                  id: "ai-agent-execution-1",
                  title: "PRD & Requirements Preparation",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يحول المتطلبات والنتائج البحثية إلى PRDs وUser Stories وAcceptance Criteria وTask Descriptions، ويجهزها داخل أدوات إدارة العمل كمسودات للمراجعة والاعتماد.",
                },
                {
                  id: "ai-agent-execution-2",
                  title: "Product Backlog Management",
                  url: "https://linear.app/",
                  note: "ينظم Backlog Items ويصنف المهام حسب Product Area وPriority وStatus وDependencies، ويكتشف الطلبات المتكررة أو غير المكتملة ويجهز مقترحات لتحسين تنظيم الـBacklog.",
                },
                {
                  id: "ai-agent-execution-3",
                  title: "Roadmap & Milestone Updates",
                  url: "https://www.productboard.com/",
                  note: "يحدث Roadmap Drafts وMilestone Reports اعتمادًا على حالة المبادرات والمهام والاعتماديات، ويجهز ملخصًا بالتغيرات التي تؤثر على الخطة المعتمدة.",
                },
                {
                  id: "ai-agent-execution-4",
                  title: "Product Release Coordination",
                  url: "https://n8n.io/",
                  note: "يتابع Release Tasks وQA Status وEngineering Dependencies وMarketing Deliverables، ويجهز Launch Checklists وNotifications ويبلغ المسؤولين عن المهام المتأخرة.",
                },
                {
                  id: "ai-agent-execution-5",
                  title: "Stakeholder Reporting & Documentation",
                  url: "https://www.notion.so/product/ai",
                  note: "ينشئ Weekly Product Updates وMeeting Summaries وDecision Logs وExecutive Reports، ويربط كل تحديث بالمبادرة أو المؤشر أو القرار الذي يتعلق به.",
                },
              ],
            },

            supervisorAgent: {
              title: "Product Management Supervisor Agent",
              description:
                "يدير التعاون بين الوكلاء ويتأكد من أن الأبحاث والتحليلات والمخرجات التنفيذية متوافقة مع Product Strategy وBusiness Goals، ويراجع جودة الأدلة والافتراضات ويحدد القرارات التي تتطلب تدخل Product Manager.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Product Workflow Orchestration",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستقبل Product Request أو Strategic Question ويقسمه إلى Research وAnalysis وExecution Tasks، ويوزع المهام على الوكلاء ويتابع الاعتماد بين النتائج قبل الانتقال إلى المرحلة التالية.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Cross-Agent Findings Verification",
                  url: "https://www.anthropic.com/claude",
                  note: "يقارن Market Research وCustomer Insights وProduct Analytics وBusiness Analysis، ويتحقق من اتساق النتائج ومصادرها ويكشف التناقضات والافتراضات التي لم يتم إثباتها.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Strategic Alignment Review",
                  url: "https://www.atlassian.com/agile/product-management",
                  note: "يراجع المبادرات والـRoadmap المقترحة مقابل Product Vision وStrategic Objectives وBusiness Goals، ويحدد المبادرات التي لا يظهر ارتباط واضح بينها وبين النتائج المطلوبة.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Product Execution Quality Control",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يراجع PRDs وUser Stories وAcceptance Criteria وRelease Plans، ويتأكد من وضوح المسؤوليات والاعتماديات ومعايير النجاح قبل تقديم المخرجات إلى Product Manager.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Executive Product Decision Brief",
                  url: "https://www.gamma.app/",
                  note: "يجمع النتائج في Decision Brief يوضح المشكلة والفرصة والبيانات والبدائل والتكلفة والمخاطر والتوصية، ويحدد القرارات التي تحتاج إلى موافقة الإدارة أو Product Manager.",
                },
                {
                  id: "ai-agent-supervisor-6",
                  title: "Product Governance & Approval Control",
                  url: "https://www.langchain.com/langgraph",
                  note: "يراقب صلاحيات الوكلاء ويمنع تنفيذ إجراءات عالية التأثير مثل تغيير Product Roadmap المعتمدة أو تعديل Pricing أو إطلاق Feature أو إرسال التزامات خارجية دون موافقة بشرية صريحة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Product Analyst
     * ----------------------------------------------------- */

    skills: [
      "Product Management",
      "Product Strategy",
      "Product Vision",
      "Product Leadership",
      "Product Lifecycle Management",
      "Product Roadmap Planning",
      "Product Portfolio Management",
      "Product Discovery",
      "Product Delivery",
      "Market Research",
      "Market Analysis",
      "Competitor Analysis",
      "Customer Research",
      "Customer Interviews",
      "Customer Segmentation",
      "Customer Personas",
      "Customer Journey Mapping",
      "Customer Needs Analysis",
      "Problem Validation",
      "Opportunity Assessment",
      "Value Proposition",
      "Product-Market Fit",
      "Business Model Canvas",
      "Business Strategy",
      "Business Case Development",
      "Go-to-Market Strategy",
      "Product Positioning",
      "Product Pricing",
      "Monetization Strategy",
      "Revenue Growth",
      "Product Requirements",
      "Product Requirements Document (PRD)",
      "Feature Evaluation",
      "MVP Definition",
      "Product Prioritization",
      "RICE Framework",
      "MoSCoW Prioritization",
      "Value vs Effort Analysis",
      "Product Metrics",
      "Key Performance Indicators (KPIs)",
      "North Star Metric",
      "Product Analytics",
      "Funnel Analysis",
      "Cohort Analysis",
      "Retention Analysis",
      "Churn Analysis",
      "Conversion Rate Optimization",
      "A/B Testing",
      "Experimentation",
      "Data-Driven Decision Making",
      "Stakeholder Management",
      "Cross-functional Collaboration",
      "Strategic Communication",
      "Negotiation",
      "Decision Making",
      "Risk Management",
      "Change Management",
      "Agile Methodologies",
      "Scrum Framework",
      "Product Team Leadership",
      "Engineering Collaboration",
      "UX/UI Collaboration",
      "Product Launch Management",
      "Performance Reporting",
      "Jira",
      "Productboard",
      "Aha!",
      "Linear",
      "Confluence",
      "Miro",
      "Figma",
      "Amplitude",
      "Mixpanel",
      "Google Analytics 4",
      "Looker Studio",
      "Power BI",
      "Dovetail",
      "Hotjar",
      "Notion",
      "SQL Fundamentals",
      "AI-Assisted Product Management",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Product Analyst
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المنتج والتصميم / إدارة المنتجات",
      level: "التخصص",
      title: "Product Manager",
      arabicTitle: "مدير المنتج",

      intro:
        "مدير المنتج مسؤول عن تحديد اتجاه المنتج واستراتيجيته، وفهم احتياجات العملاء والسوق، وتحويل الفرص والمشكلات إلى منتجات تحقق قيمة للمستخدم وأهدافًا تجارية للشركة.",

      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "عن التخصص",
      roleSummaryText:
        "يربط Product Manager بين احتياجات العملاء وأهداف الشركة والإمكانيات التقنية. يحدد Product Vision وProduct Strategy، ويقود قرارات الأولويات والـ Roadmap، ويتابع أداء المنتج ونتائجه التجارية بعد الإطلاق.",

      focus: "محاور التركيز",
      focusItems: [
        "فهم السوق والعملاء والمنافسين واكتشاف الفرص.",
        "تحديد Product Vision وProduct Strategy والأهداف.",
        "تخطيط Product Roadmap وتحديد المبادرات ذات الأولوية.",
        "التعاون مع فرق التصميم والهندسة والتسويق والمبيعات.",
        "تحليل مؤشرات الأداء وسلوك المستخدمين واتخاذ قرارات مبنية على البيانات.",
        "تحقيق Product-Market Fit وتحسين النمو والاحتفاظ والإيرادات.",
      ],

      organize: "طبيعة المسؤولية",
      organizeText:
        "مدير المنتج مسؤول عن نجاح المنتج واتجاهه الاستراتيجي، وليس مجرد متابعة تنفيذ المهام. يتعاون مع Product Owner وفرق التطوير لتوصيل الأولويات وتحقيق النتائج. وقد يجمع شخص واحد بين دور Product Manager وProduct Owner في بعض الشركات.",

      sourceTitle: "مصادر التعلم",
      sourceHelp: "مصادر تساعدك على فهم المجال ومتابعة الممارسات الحديثة.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة Product Manager",
      dayIntro:
        "تعرف على طبيعة العمل اليومية، من تحليل أداء المنتج ودراسة السوق إلى اتخاذ القرارات الاستراتيجية والتنسيق مع الفرق المختلفة.",

      junior: "Junior",
      senior: "Senior",

      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",

      dayNumber: "اليوم",
      profileNote:
        "المهام والمسؤوليات تختلف حسب حجم الشركة ومرحلة المنتج وهيكل فريق العمل.",

      tabList: "أقسام التخصص",
      savingNote:
        "احفظ المصادر والأدوات المفيدة وارجع إليها أثناء التعلم والتطبيق.",
    },

    en: {
      library: "Specialization Library",
      close: "Close",
      crumb: "Product & Design / Product Management",
      level: "Specialization",
      title: "Product Manager",
      arabicTitle: "Product Manager",

      intro:
        "A Product Manager defines a product's direction and strategy, understands customer and market needs, and turns opportunities and problems into products that deliver user value and business outcomes.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "About the Role",
      roleSummaryText:
        "A Product Manager connects customer needs, business objectives, and technical capabilities. The role defines Product Vision and Product Strategy, leads prioritization and roadmap decisions, and monitors product performance and business outcomes after launch.",

      focus: "Key Focus Areas",
      focusItems: [
        "Understanding customers, markets, competitors, and opportunities.",
        "Defining Product Vision, Product Strategy, and product goals.",
        "Planning the Product Roadmap and prioritizing initiatives.",
        "Collaborating with design, engineering, marketing, and sales teams.",
        "Analyzing product metrics and user behavior to make data-driven decisions.",
        "Achieving Product-Market Fit and improving growth, retention, and revenue.",
      ],

      organize: "Role Responsibilities",
      organizeText:
        "The Product Manager is accountable for the product's direction and overall success, not simply tracking tasks. The role works with Product Owners and development teams to communicate priorities and achieve outcomes. In some companies, one person may combine Product Manager and Product Owner responsibilities.",

      sourceTitle: "Learning Resources",
      sourceHelp:
        "Resources for understanding the field and following modern practices.",
      emptySource: "No resources available yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Life of a Product Manager",
      dayIntro:
        "Explore daily responsibilities, from analyzing product performance and researching markets to making strategic decisions and coordinating cross-functional teams.",

      junior: "Junior",
      senior: "Senior",

      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",

      dayNumber: "Day",
      profileNote:
        "Responsibilities vary depending on company size, product stage, and team structure.",

      tabList: "Specialization Sections",
      savingNote:
        "Save useful resources and tools to revisit while learning and practicing.",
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
      "[Product Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-product-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Product Manager] Failed to register profile.");
    return;
  }

  console.info("[Product Manager] Profile registered successfully.");
})();
