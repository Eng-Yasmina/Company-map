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

    tools: [
      {
        id: "tool-1",
        title: "Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة العمل والمهام والـ Backlog والتنسيق مع فرق التطوير ومتابعة تنفيذ خطط المنتج.",
      },
      {
        id: "tool-2",
        title: "Productboard",
        url: "https://www.productboard.com/",
        note: "تنظيم ملاحظات العملاء، تحديد احتياجاتهم، ترتيب الأولويات، وإدارة Product Roadmap.",
      },
      {
        id: "tool-3",
        title: "Aha!",
        url: "https://www.aha.io/",
        note: "تخطيط استراتيجية المنتج، الأهداف، المبادرات، والـ Roadmaps.",
      },
      {
        id: "tool-4",
        title: "Linear",
        url: "https://linear.app/",
        note: "تنظيم العمل مع فرق المنتجات والهندسة وإدارة المشاريع والـ Issues والـ Cycles.",
      },
      {
        id: "tool-5",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "توثيق استراتيجية المنتج والمتطلبات وقرارات العمل والبحوث والاجتماعات.",
      },
      {
        id: "tool-6",
        title: "Miro",
        url: "https://miro.com/",
        note: "رسم خرائط رحلة العميل، ورش العمل، تحليل الأفكار، Product Discovery، وUser Story Mapping.",
      },
      {
        id: "tool-7",
        title: "FigJam",
        url: "https://www.figma.com/figjam/",
        note: "التعاون البصري مع الفرق في جلسات التخطيط والعصف الذهني وتحليل المشكلات.",
      },
      {
        id: "tool-8",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "مراجعة التصاميم والنماذج الأولية والتعاون مع UI/UX Designers قبل تطوير الميزات.",
      },
      {
        id: "tool-9",
        title: "Amplitude",
        url: "https://amplitude.com/",
        note: "تحليل سلوك المستخدمين، Funnels، Retention، Cohort Analysis، وقياس أداء المنتج.",
      },
      {
        id: "tool-10",
        title: "Mixpanel",
        url: "https://mixpanel.com/",
        note: "تحليل تفاعل المستخدمين مع المنتج وتتبع الأحداث وقياس معدلات التحويل والاحتفاظ.",
      },
      {
        id: "tool-11",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل حركة المستخدمين ومصادر الزيارات والتحويلات وأداء القنوات الرقمية.",
      },
      {
        id: "tool-12",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboards وتقارير مرئية لمتابعة مؤشرات أداء المنتج والأعمال.",
      },
      {
        id: "tool-13",
        title: "Power BI",
        url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
        note: "تحليل البيانات وبناء تقارير تنفيذية تساعد في اتخاذ القرارات الاستراتيجية.",
      },
      {
        id: "tool-14",
        title: "Dovetail",
        url: "https://dovetail.com/",
        note: "تنظيم أبحاث المستخدمين والمقابلات والملاحظات واستخراج الأنماط والاحتياجات المتكررة.",
      },
      {
        id: "tool-15",
        title: "Hotjar",
        url: "https://www.hotjar.com/",
        note: "فهم تجربة المستخدم باستخدام Heatmaps وSession Recordings واستطلاعات الرأي.",
      },
      {
        id: "tool-16",
        title: "SurveyMonkey",
        url: "https://www.surveymonkey.com/",
        note: "إنشاء استطلاعات لجمع آراء العملاء وقياس رضاهم والتحقق من بعض الافتراضات.",
      },
      {
        id: "tool-17",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم مستندات المنتج والأبحاث والخطط والاجتماعات ومتابعة المعرفة داخل الفريق.",
      },
      {
        id: "tool-18",
        title: "Similarweb",
        url: "https://www.similarweb.com/",
        note: "تحليل المنافسين والزيارات الرقمية ومصادر اكتساب الجمهور وفهم اتجاهات السوق.",
      },
      {
        id: "tool-19",
        title: "Statista",
        url: "https://www.statista.com/",
        note: "الوصول إلى إحصائيات وتقارير تساعد في دراسة الأسواق والصناعات واتجاهات المستهلكين.",
      },
      {
        id: "tool-20",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "المساعدة في تحليل الأبحاث، تلخيص مقابلات العملاء، توليد الفرضيات، مقارنة البدائل، وصياغة مستندات المنتج مع مراجعة النتائج.",
      },
    ],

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
          note: "يبدأ اليوم بمراجعة Dashboard ومؤشرات المنتج مثل Active Users وActivation وRetention وConversion، وملاحظة أي تغير غير معتاد.",
        },
        {
          id: "junior-day-2",
          title: "Analyze Customer Feedback",
          note: "يراجع تعليقات العملاء وتذاكر الدعم والتقييمات، ويصنف المشكلات والطلبات المتكررة لاكتشاف احتياجات تستحق الدراسة.",
        },
        {
          id: "junior-day-3",
          title: "Competitor Research",
          note: "يتابع تحديثات المنافسين والميزات الجديدة والأسعار وتجربة المستخدم، ويسجل الملاحظات التي قد تؤثر على المنتج.",
        },
        {
          id: "junior-day-4",
          title: "Product Documentation",
          note: "يساعد في تحديث مستندات المنتج مثل PRD وProduct Requirements وUser Flows وقرارات الاجتماعات.",
        },
        {
          id: "junior-day-5",
          title: "Product Team Meeting",
          note: "يحضر اجتماعات المنتج مع Product Owner وDesign وEngineering لمتابعة المبادرات والتحديات والاعتماديات.",
        },
        {
          id: "junior-day-6",
          title: "Customer Research Support",
          note: "يساعد في تجهيز مقابلات العملاء والاستبيانات، وتجميع الملاحظات وتحويلها إلى Insights قابلة للمراجعة.",
        },
        {
          id: "junior-day-7",
          title: "Feature Analysis",
          note: "يحلل Feature مقترحة من حيث المشكلة التي تعالجها والعملاء المستفيدون والقيمة المتوقعة والتأثير المحتمل.",
        },
        {
          id: "junior-day-8",
          title: "User Journey Review",
          note: "يراجع رحلة المستخدم داخل المنتج ويحدد الخطوات المعقدة أو نقاط التسرب التي قد تؤثر على تجربة الاستخدام.",
        },
        {
          id: "junior-day-9",
          title: "Backlog and Roadmap Support",
          note: "يساعد في تنظيم المبادرات والطلبات وربطها بأهداف المنتج، وتجهيز المعلومات اللازمة لمراجعة الأولويات.",
        },
        {
          id: "junior-day-10",
          title: "Analytics and Reporting",
          note: "يستخرج بيانات من أدوات التحليل ويجهز تقارير مختصرة توضح أداء الميزات وسلوك المستخدمين.",
        },
        {
          id: "junior-day-11",
          title: "Design Review",
          note: "يراجع النماذج الأولية مع UI/UX Designer ويتأكد من أن الحل المقترح يعالج المشكلة المطلوبة ويتوافق مع أهداف المنتج.",
        },
        {
          id: "junior-day-12",
          title: "Engineering Follow-up",
          note: "يتابع تقدم المبادرات مع فريق الهندسة ويساعد في توضيح المتطلبات والإجابة عن الأسئلة ومتابعة الاعتماديات.",
        },
        {
          id: "junior-day-13",
          title: "Experiment Monitoring",
          note: "يتابع نتائج تجربة أو Feature تم إطلاقها، ويراجع مؤشرات النجاح والبيانات الأولية وملاحظات المستخدمين.",
        },
        {
          id: "junior-day-14",
          title: "Weekly Product Report",
          note: "يجهز ملخصًا أسبوعيًا يتضمن ما تم إنجازه، وأهم نتائج التحليل، والمشكلات المفتوحة، والتوصيات التي تحتاج إلى قرار.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Product Strategy Review",
          note: "يبدأ بمراجعة اتجاه المنتج ومدى توافق المبادرات الحالية مع أهداف الشركة والفرص المتاحة في السوق.",
        },
        {
          id: "senior-day-2",
          title: "Business Performance Analysis",
          note: "يراجع الإيرادات والنمو والاحتفاظ والتكاليف ومؤشرات الأداء، ويبحث عن الفجوات بين النتائج الفعلية والأهداف.",
        },
        {
          id: "senior-day-3",
          title: "Executive Alignment",
          note: "يعقد اجتماعات مع الإدارة التنفيذية لمناقشة الأولويات والاستثمارات والمخاطر والقرارات التي تؤثر على اتجاه المنتج.",
        },
        {
          id: "senior-day-4",
          title: "Market Opportunity Assessment",
          note: "يدرس فرصًا جديدة في السوق، ويحلل حجم الفرصة والشرائح المستهدفة والمنافسة وإمكانية تحقيق قيمة تجارية.",
        },
        {
          id: "senior-day-5",
          title: "Product Discovery Leadership",
          note: "يقود جلسات Discovery مع Research وDesign وEngineering لاكتشاف مشكلات العملاء واختبار الافتراضات قبل الالتزام بالتنفيذ.",
        },
        {
          id: "senior-day-6",
          title: "Strategic Prioritization",
          note: "يراجع المبادرات المتنافسة ويحدد ما يستحق الاستثمار بناءً على الأثر التجاري واحتياجات العملاء والقدرة التنفيذية.",
        },
        {
          id: "senior-day-7",
          title: "Roadmap Planning",
          note: "يراجع خارطة الطريق طويلة وقصيرة المدى ويتأكد من ارتباط المبادرات بالنتائج المطلوبة والموارد والاعتماديات.",
        },
        {
          id: "senior-day-8",
          title: "Cross-functional Leadership",
          note: "يوحد جهود فرق Engineering وDesign وMarketing وSales وCustomer Success لضمان العمل نحو أهداف مشتركة.",
        },
        {
          id: "senior-day-9",
          title: "Stakeholder Negotiation",
          note: "يتعامل مع تضارب طلبات الإدارة والعملاء والفرق المختلفة، ويشرح المفاضلات وأسباب القرارات الاستراتيجية.",
        },
        {
          id: "senior-day-10",
          title: "Product Portfolio Management",
          note: "يراجع مجموعة المنتجات أو خطوط المنتجات التابعة للشركة، ويحدد فرص الاستثمار والتطوير أو الإيقاف وإعادة التوجيه.",
        },
        {
          id: "senior-day-11",
          title: "Growth and Retention Review",
          note: "يتعاون مع فرق Growth وMarketing وAnalytics لفهم محركات النمو ومشكلات الاحتفاظ وتحسين القيمة التي يحصل عليها العملاء.",
        },
        {
          id: "senior-day-12",
          title: "Pricing and Monetization",
          note: "يراجع أداء نموذج الإيرادات والتسعير والباقات، ويدرس فرص تحسين Monetization دون الإضرار بقيمة المنتج للعملاء.",
        },
        {
          id: "senior-day-13",
          title: "Product Risk Assessment",
          note: "يراجع المخاطر التقنية والتجارية والتشغيلية والتنظيمية، ويحدد تأثيرها وخطط التعامل معها قبل إطلاق المبادرات.",
        },
        {
          id: "senior-day-14",
          title: "Major Product Decisions",
          note: "يتخذ أو يوصي بقرارات مثل دخول سوق جديد أو تغيير شريحة العملاء أو إعادة تصميم تجربة أساسية أو إيقاف Feature ضعيفة الأداء.",
        },
        {
          id: "senior-day-15",
          title: "Go-to-Market Coordination",
          note: "يتابع جاهزية إطلاق المنتجات مع التسويق والمبيعات والدعم والعمليات، ويتأكد من وضوح التموضع والرسائل ومؤشرات النجاح.",
        },
        {
          id: "senior-day-16",
          title: "Product Team Development",
          note: "يدعم تطور أعضاء فريق المنتجات، ويوضح المسؤوليات، ويحسن آليات التعاون واتخاذ القرار بين الفرق.",
        },
        {
          id: "senior-day-17",
          title: "Strategic Business Review",
          note: "يعرض على الإدارة نتائج المنتج مقابل الأهداف، ويشرح أسباب النجاح أو التعثر، ويقدم توصيات للقرارات والاستثمارات القادمة.",
        },
        {
          id: "senior-day-18",
          title: "Long-term Product Direction",
          note: "يخصص وقتًا للتفكير في مستقبل المنتج والتغيرات التقنية والسوقية واحتياجات العملاء، ويحدث التصور الاستراتيجي بناءً على الأدلة.",
        },
      ],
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
