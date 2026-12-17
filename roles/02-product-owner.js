(() => {
  "use strict";

  /* =========================================================
   * 1. Product Owner DATA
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
          title: "Scrum.org",
          url: "https://www.youtube.com/@Scrumdotorg",
          specialty: "Scrum Framework & Product Ownership",
          note: "مصدر رسمي لفهم Scrum Framework ودور Product Owner وإدارة Product Backlog وSprint Goals واتخاذ القرارات داخل فرق Scrum.",
        },
        {
          id: "source-yt-2",
          title: "Roman Pichler",
          url: "https://www.youtube.com/@RomanPichler",
          person: "Roman Pichler",
          specialty: "Product Ownership & Product Management",
          note: "محتوى متخصص في مسؤوليات Product Owner وProduct Strategy وProduct Vision وRoadmaps وإدارة المنتجات الرقمية.",
        },
        {
          id: "source-yt-3",
          title: "Product School",
          url: "https://www.youtube.com/@ProductSchool",
          specialty: "Product Management & Product Leadership",
          note: "محاضرات ومقابلات مع خبراء المنتجات حول Product Discovery وPrioritization وStakeholder Management وتطوير المنتجات.",
        },
        {
          id: "source-yt-4",
          title: "Atlassian",
          url: "https://www.youtube.com/@Atlassian",
          specialty: "Agile, Scrum & Product Collaboration",
          note: "شروحات عملية عن Agile وScrum وإدارة Product Backlog والتعاون بين فرق المنتجات والتطوير.",
        },
        {
          id: "source-yt-5",
          title: "Mountain Goat Software",
          url: "https://www.youtube.com/@MountainGoatSoftware",
          person: "Mike Cohn",
          specialty: "Agile & Scrum Practices",
          note: "محتوى تعليمي عن Scrum وAgile وتخطيط الإصدارات وUser Stories وتقدير العمل وإدارة الفرق.",
        },
        {
          id: "source-yt-6",
          title: "Mind the Product",
          url: "https://www.youtube.com/@MindtheProduct",
          specialty: "Product Management & Product Discovery",
          note: "مؤتمرات ومحاضرات ومناقشات عملية عن بناء المنتجات وفهم العملاء وتحديد الأولويات وقيادة فرق المنتجات.",
        },
        {
          id: "source-yt-7",
          title: "Agile Alliance",
          url: "https://www.youtube.com/@AgileAlliance",
          specialty: "Agile Principles & Product Development",
          note: "مصدر لفهم مبادئ Agile وأساليب العمل التعاوني وتطوير المنتجات بصورة تدريجية.",
        },
      ],

      facebook: [],

      instagram: [],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Scrum.org Community",
          url: "https://www.scrum.org/community",
          specialty: "Scrum & Product Ownership",
          note: "مجتمع لمناقشة Scrum وممارساته وتبادل الخبرات والأسئلة المتعلقة بدور Product Owner.",
        },
        {
          id: "source-community-2",
          title: "Mind the Product Community",
          url: "https://www.mindtheproduct.com/",
          specialty: "Product Management Network",
          note: "مجتمع ومصدر مهني للتواصل مع العاملين في مجال المنتجات ومناقشة التحديات والتجارب العملية.",
        },
        {
          id: "source-community-3",
          title: "Product Coalition",
          url: "https://productcoalition.com/",
          specialty: "Product Management Knowledge Sharing",
          note: "مجتمع معرفي يضم مقالات وتجارب عملية حول Product Strategy وProduct Discovery وProduct Delivery.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمراجع المعرفية
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "The Scrum Guide",
        url: "https://scrumguides.org/",
        note: "المرجع الرسمي لفهم Scrum Framework وأدوار Scrum Team والأحداث والـArtifacts، مع التركيز على مسؤوليات Product Owner.",
      },
      {
        id: "knowledge-2",
        title: "Scrum.org – Product Owner Learning Path",
        url: "https://www.scrum.org/learning-paths/product-owner-learning-path",
        note: "مسار تعليمي لفهم دور Product Owner ومهارات إدارة المنتجات وProduct Backlog وتحقيق Product Goals.",
      },
      {
        id: "knowledge-3",
        title: "Evidence-Based Management Guide",
        url: "https://www.scrum.org/resources/evidence-based-management-guide",
        note: "فهم كيفية استخدام الأدلة والبيانات وقياس النتائج لتحسين قدرة المؤسسة على تقديم قيمة حقيقية للعملاء.",
      },
      {
        id: "knowledge-4",
        title: "Product Ownership – Roman Pichler",
        url: "https://www.romanpichler.com/",
        note: "مراجع متخصصة في Product Ownership وProduct Strategy وProduct Vision وProduct Roadmaps وإدارة المنتجات.",
      },
      {
        id: "knowledge-5",
        title: "Atlassian Agile Coach",
        url: "https://www.atlassian.com/agile",
        note: "مرجع لفهم Agile وScrum وKanban وUser Stories وBacklog Management وSprint Planning.",
      },
      {
        id: "knowledge-6",
        title: "SVPG – Silicon Valley Product Group",
        url: "https://www.svpg.com/",
        note: "فهم Product Discovery وProduct Delivery وProduct Strategy والفرق بين بناء الخصائص وتحقيق نتائج مؤثرة للعملاء والأعمال.",
      },
      {
        id: "knowledge-7",
        title: "User Story Mapping – Jeff Patton",
        url: "https://jpattonassociates.com/",
        note: "فهم User Story Mapping وتنظيم احتياجات المستخدمين وتحويلها إلى User Stories وترتيب نطاق المنتج والإصدارات.",
      },
      {
        id: "knowledge-8",
        title: "ProductPlan – Product Management Resources",
        url: "https://www.productplan.com/learn/",
        note: "مراجع عن Product Roadmaps وPrioritization وProduct Strategy وProduct Lifecycle وإدارة أصحاب المصلحة.",
      },
      {
        id: "knowledge-9",
        title: "Mountain Goat Software – Agile & Scrum",
        url: "https://www.mountaingoatsoftware.com/agile",
        note: "شرح عملي لمفاهيم Agile وScrum وBacklog Refinement وEstimation وRelease Planning وUser Stories.",
      },
      {
        id: "knowledge-10",
        title: "Agile Alliance – Agile Glossary",
        url: "https://www.agilealliance.org/agile101/agile-glossary/",
        note: "مرجع للمصطلحات والمفاهيم الأساسية في Agile وتطوير المنتجات والعمل التعاوني.",
      },
      {
        id: "knowledge-11",
        title: "The Lean Startup – Eric Ries",
        url: "https://theleanstartup.com/",
        note: "فهم Build-Measure-Learn وMVP وValidated Learning واختبار الفرضيات قبل الاستثمار في بناء خصائص أو منتجات غير مثبتة.",
      },
      {
        id: "knowledge-12",
        title: "Product Management – Mind the Product",
        url: "https://www.mindtheproduct.com/",
        note: "مقالات ومراجع متخصصة في Product Discovery وCustomer Research وProduct Strategy وPrioritization وProduct Leadership.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمواقع المستخدمة في التخصص
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Manual Product Backlog",
          year: "قديمًا",
          url: "",
          note: "تسجيل طلبات العملاء والميزات المقترحة والمشكلات في دفاتر وجداول ورقية، ثم مراجعتها وترتيبها يدويًا حسب الأولوية.",
        },
        {
          id: "before-2",
          title: "Physical Kanban Board",
          year: "قبل انتشار أدوات إدارة المهام الرقمية",
          url: "",
          note: "استخدام لوحة فعلية وأوراق لتمثيل المهام ومراحل العمل مثل To Do وIn Progress وDone، ومتابعة تقدم الفريق بشكل مرئي.",
        },
        {
          id: "before-3",
          title: "Manual User Story Mapping",
          year: "قبل انتشار أدوات التعاون الرقمية",
          url: "",
          note: "ترتيب أنشطة المستخدم وخطواته على بطاقات ورقية لتحديد الوظائف الأساسية للمنتج وتقسيم العمل إلى إصدارات قابلة للتنفيذ.",
        },
        {
          id: "before-4",
          title: "Paper Sprint Planning",
          year: "قبل انتشار أدوات Agile الرقمية",
          url: "",
          note: "تحديد المهام التي سينفذها فريق التطوير خلال دورة العمل باستخدام قوائم وبطاقات ورقية، ومناقشة حجم العمل والقدرة الاستيعابية للفريق.",
        },
        {
          id: "before-5",
          title: "Manual Requirements Documentation",
          year: "قبل انتشار أدوات التوثيق الرقمية",
          url: "",
          note: "كتابة متطلبات المنتج وقواعد العمل وشروط قبول الميزات في مستندات ورقية، ومراجعتها مع أصحاب المصلحة وفريق التطوير.",
        },
        {
          id: "before-6",
          title: "Physical Prioritization Matrix",
          year: "قبل انتشار أدوات Product Management",
          url: "",
          note: "مقارنة الميزات والطلبات باستخدام بطاقات وجداول ورقية، وترتيبها حسب القيمة المتوقعة والتكلفة والجهد والاستعجال.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تنظيم Product Backlog وFeature Requests وتحليل الأولويات والتكاليف ومتابعة مؤشرات الأداء باستخدام Formulas وPivot Tables وCharts.",
        },
        {
          id: "software-2",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة Product Backlog وUser Stories وEpics وSprint Planning ومتابعة تنفيذ المهام بالتعاون مع فريق التطوير.",
        },
        {
          id: "software-3",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق Product Requirements وProduct Decisions وMeeting Notes وProduct Specifications ومشاركة المعرفة مع الفريق.",
        },
        {
          id: "software-4",
          title: "Azure DevOps",
          year: 2005,
          url: "https://azure.microsoft.com/en-us/products/devops",
          note: "إدارة Work Items وProduct Backlog وSprints ومتابعة دورة تطوير المنتج بالتعاون مع فرق الهندسة. يمتد تاريخه إلى أدوات Team Foundation Server.",
        },
        {
          id: "software-5",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "متابعة Issues وPull Requests والإصدارات البرمجية، وفهم تقدم العمل التقني والتعاون مع فريق التطوير حول المشكلات والتغييرات.",
        },
        {
          id: "software-6",
          title: "Mixpanel",
          year: 2009,
          url: "https://mixpanel.com/",
          note: "تحليل تفاعل المستخدمين مع المنتج ومتابعة Product Metrics وConversion Funnels وUser Retention.",
        },
        {
          id: "software-7",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "تنظيم المهام وProduct Backlog ومتابعة مراحل العمل باستخدام Boards وLists وCards.",
        },
        {
          id: "software-8",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "إدارة ورش العمل والتعاون البصري وإنشاء User Journey Maps وUser Story Maps وProduct Discovery Boards.",
        },
        {
          id: "software-9",
          title: "Amplitude",
          year: 2012,
          url: "https://amplitude.com/",
          note: "تحليل سلوك المستخدمين وFunnels وRetention وCohorts وقياس استخدام خصائص المنتج واكتشاف فرص التحسين.",
        },
        {
          id: "software-10",
          title: "Figma",
          year: 2012,
          url: "https://www.figma.com/",
          note: "مراجعة واجهات المنتج والنماذج التفاعلية Prototypes والتعاون مع UX/UI Designers لفهم تجربة المستخدم والخصائص المقترحة.",
        },
        {
          id: "software-11",
          title: "Aha!",
          year: 2013,
          url: "https://www.aha.io/",
          note: "تخطيط Product Strategy وProduct Roadmaps وربط أهداف المنتج بالمبادرات والخصائص المطلوبة.",
        },
        {
          id: "software-12",
          title: "ProductPlan Roadmaps",
          year: 2013,
          url: "https://www.productplan.com/",
          note: "إنشاء وإدارة Product Roadmaps وتوضيح اتجاه المنتج والمبادرات والأولويات لأصحاب المصلحة.",
        },
        {
          id: "software-13",
          title: "Pendo",
          year: 2013,
          url: "https://www.pendo.io/",
          note: "تحليل استخدام خصائص المنتج وجمع User Feedback ومتابعة Product Adoption وتحسين تجربة المستخدم.",
        },
        {
          id: "software-14",
          title: "Productboard",
          year: 2014,
          url: "https://www.productboard.com/",
          note: "تنظيم Product Feedback وربط احتياجات العملاء بفرص التطوير وتحديد أولويات الخصائص وإدارة Product Roadmap.",
        },
        {
          id: "software-15",
          title: "Slack",
          year: 2013,
          url: "https://slack.com/",
          note: "التواصل اليومي مع فرق التصميم والتطوير وأصحاب المصلحة، ومتابعة النقاشات وقرارات المنتج والتحديثات.",
        },
        {
          id: "software-16",
          title: "airfocus",
          year: 2017,
          url: "https://airfocus.com/",
          note: "إدارة Product Roadmaps وترتيب الأولويات باستخدام Scoring Frameworks وربط القرارات بأهداف المنتج.",
        },
        {
          id: "software-17",
          title: "Dovetail",
          year: 2017,
          url: "https://dovetail.com/",
          note: "تنظيم وتحليل مقابلات المستخدمين وملاحظات العملاء ونتائج User Research لاستخراج الأنماط والاحتياجات المتكررة.",
        },
        {
          id: "software-18",
          title: "Linear",
          year: 2019,
          url: "https://linear.app/",
          note: "إدارة Issues وProjects وCycles وتنظيم أولويات العمل ومتابعة تنفيذ المنتج مع فرق التطوير.",
        },
        {
          id: "software-19",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "متابعة سلوك المستخدمين ومصادر الزيارات والأحداث والتحويلات لفهم أداء المنتج الرقمي وقياس النتائج.",
        },
        {
          id: "software-20",
          title: "FigJam",
          year: 2021,
          url: "https://www.figma.com/figjam/",
          note: "رسم الأفكار وخرائط رحلة المستخدم وتنظيم جلسات Brainstorming وProduct Discovery بالتعاون مع فرق التصميم والمنتج.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في كتابة User Stories وAcceptance Criteria وProduct Requirements، وتلخيص اجتماعات المنتج وتحليل ملاحظات العملاء واقتراح طرق لترتيب الأولويات.",
        },
        {
          id: "ai-2",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات المتطلبات الطويلة وUser Research وProduct Specifications، واستخراج النقاط المتكررة ومراجعة وضوح الـUser Stories.",
        },
        {
          id: "ai-3",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات والمستندات وتلخيص الأبحاث وتوليد أفكار للميزات وصياغة متطلبات المنتج ومقارنة الحلول.",
        },
        {
          id: "ai-4",
          title: "Notion AI",
          year: 2023,
          url: "https://www.notion.com/product/ai",
          note: "تلخيص اجتماعات المنتج ومستندات المتطلبات، واستخراج المهام والقرارات وتنظيم المعرفة وكتابة مسودات Product Documentation.",
        },
        {
          id: "ai-5",
          title: "Atlassian Intelligence",
          year: 2023,
          url: "https://www.atlassian.com/platform/artificial-intelligence",
          note: "مساعدة فرق المنتج داخل أدوات Atlassian في تلخيص العمل والمستندات وصياغة المحتوى والبحث عن المعلومات وتحسين متابعة المهام.",
        },
        {
          id: "ai-6",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث عن معلومات السوق والمنافسين والاتجاهات، وتجميع المصادر التي تساعد في التحقق من احتياجات المستخدمين ومتطلبات المنتج.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * المشروعات والتطبيقات العملية
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Product Vision Development",
        url: "https://www.productplan.com/glossary/product-vision/",
        note: "اختر فكرة منتج رقمي واكتب Product Vision توضح المشكلة التي يحلها المنتج والجمهور المستهدف والقيمة التي يقدمها والنتيجة التي يسعى لتحقيقها.",
      },
      {
        id: "practice-2",
        title: "Product Goal Definition",
        url: "https://www.scrum.org/resources/blog/product-goal",
        note: "حدد Product Goal واضحًا وقابلًا للقياس لمنتج افتراضي، واربطه بمشكلة المستخدم والنتيجة التجارية المطلوبة.",
      },
      {
        id: "practice-3",
        title: "User Persona Development",
        url: "https://www.nngroup.com/articles/persona/",
        note: "أنشئ User Personas بناءً على احتياجات وسلوكيات جمهور المنتج، وحدد أهداف كل شخصية والمشكلات التي تواجهها.",
      },
      {
        id: "practice-4",
        title: "User Story Writing",
        url: "https://www.atlassian.com/agile/project-management/user-stories",
        note: "اكتب User Stories بصيغة As a user, I want... so that... مع توضيح القيمة التي يحصل عليها المستخدم من كل خاصية.",
      },
      {
        id: "practice-5",
        title: "Acceptance Criteria Development",
        url: "https://www.atlassian.com/work-management/project-management/acceptance-criteria",
        note: "اكتب Acceptance Criteria واضحة لكل User Story باستخدام Given, When, Then لتحديد شروط قبول الخاصية قبل تنفيذها.",
      },
      {
        id: "practice-6",
        title: "Product Backlog Creation",
        url: "https://www.scrum.org/resources/what-is-a-product-backlog",
        note: "أنشئ Product Backlog لمنتج رقمي يحتوي على Epics وFeatures وUser Stories وBug Fixes مع ترتيب العناصر حسب القيمة والأولوية.",
      },
      {
        id: "practice-7",
        title: "Product Backlog Refinement",
        url: "https://www.scrum.org/resources/blog/product-backlog-refinement",
        note: "نفذ جلسة Backlog Refinement لتوضيح المتطلبات وتقسيم القصص الكبيرة وإزالة الغموض وتجهيز العناصر للعمل في Sprint قادم.",
      },
      {
        id: "practice-8",
        title: "MoSCoW Prioritization",
        url: "https://www.productplan.com/glossary/moscow-prioritization/",
        note: "رتب خصائص منتج باستخدام Must Have وShould Have وCould Have وWon't Have، مع توضيح أسباب كل قرار.",
      },
      {
        id: "practice-9",
        title: "RICE Prioritization Framework",
        url: "https://www.productplan.com/glossary/rice-scoring-model/",
        note: "استخدم Reach وImpact وConfidence وEffort لحساب RICE Score ومقارنة فرص التطوير واختيار الخصائص الأعلى قيمة.",
      },
      {
        id: "practice-10",
        title: "Kano Model Analysis",
        url: "https://www.productplan.com/glossary/kano-model/",
        note: "صنف خصائص المنتج إلى Basic وPerformance وDelighters لفهم تأثير كل خاصية على رضا العملاء.",
      },
      {
        id: "practice-11",
        title: "User Story Mapping",
        url: "https://jpattonassociates.com/user-story-mapping/",
        note: "أنشئ User Story Map لرحلة المستخدم من البداية إلى تحقيق هدفه، ثم حدد الأنشطة والمهام والخصائص والإصدارات الممكنة.",
      },
      {
        id: "practice-12",
        title: "MVP Scope Definition",
        url: "https://www.productplan.com/glossary/minimum-viable-product/",
        note: "حدد Minimum Viable Product لمنتج ناشئ، واختر أقل مجموعة خصائص تسمح باختبار الفرضية الأساسية وتقديم قيمة حقيقية للمستخدم.",
      },
      {
        id: "practice-13",
        title: "Product Roadmap Creation",
        url: "https://www.productplan.com/learn/product-roadmap/",
        note: "أنشئ Product Roadmap تربط بين Product Goals والمبادرات والنتائج المتوقعة، مع توضيح الأولويات ومراحل التطوير.",
      },
      {
        id: "practice-14",
        title: "Sprint Planning Simulation",
        url: "https://www.scrum.org/resources/what-is-sprint-planning",
        note: "نفذ محاكاة Sprint Planning بالتعاون مع فريق افتراضي، وحدد Sprint Goal والعناصر التي يمكن للفريق تنفيذها خلال Sprint.",
      },
      {
        id: "practice-15",
        title: "Definition of Done",
        url: "https://www.scrum.org/resources/blog/definition-done",
        note: "اكتب Definition of Done توضح معايير اكتمال العمل وجودة التسليم والاختبارات والتوثيق المطلوب قبل اعتبار العنصر منجزًا.",
      },
      {
        id: "practice-16",
        title: "Stakeholder Mapping",
        url: "https://www.atlassian.com/work-management/project-management/stakeholder-analysis",
        note: "حدد أصحاب المصلحة في مشروع رقمي، وحلل مستوى تأثيرهم واهتمامهم وتوقعاتهم وطريقة التواصل المناسبة مع كل طرف.",
      },
      {
        id: "practice-17",
        title: "Product Discovery Workshop",
        url: "https://www.svpg.com/product-discovery/",
        note: "صمم ورشة Product Discovery لفهم المشكلة والتحقق من احتياجات المستخدمين واستكشاف الحلول قبل إضافتها إلى Product Backlog.",
      },
      {
        id: "practice-18",
        title: "Product Metrics Definition",
        url: "https://www.svpg.com/product-metrics/",
        note: "حدد مؤشرات نجاح المنتج مثل Activation وRetention وConversion وEngagement، واربط كل مؤشر بهدف تجاري أو سلوك مستخدم.",
      },
      {
        id: "practice-19",
        title: "Sprint Review Simulation",
        url: "https://www.scrum.org/resources/what-is-a-sprint-review",
        note: "نفذ محاكاة Sprint Review لعرض Increment المنجز وجمع Feedback ومناقشة التغييرات المطلوبة في Product Backlog.",
      },
      {
        id: "practice-20",
        title: "Product Backlog Management Using Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "أنشئ مشروعًا داخل Jira وأضف Epics وStories وTasks وBugs، ثم نظم Backlog ورتب الأولويات وجهز Sprint.",
      },
      {
        id: "practice-21",
        title: "Product Roadmap Using Productboard",
        url: "https://www.productboard.com/",
        note: "أنشئ Product Roadmap واربط Feedback العملاء بالفرص والخصائص المقترحة وأولويات التطوير.",
      },
      {
        id: "practice-22",
        title: "Customer Feedback Prioritization",
        url: "https://www.productboard.com/",
        note: "اجمع آراء العملاء حول منتج افتراضي وصنفها إلى مشكلات واحتياجات وطلبات Features، ثم حدد ما يستحق إدراجه في Backlog.",
      },
      {
        id: "practice-23",
        title: "Product Release Planning",
        url: "https://www.atlassian.com/agile/product-management/release-planning",
        note: "خطط لإصدار Product Release يضم مجموعة Features وBug Fixes، وحدد نطاق الإصدار والتبعيات والمخاطر ومعايير الجاهزية.",
      },
      {
        id: "practice-24",
        title: "Product Risk Assessment",
        url: "https://www.atlassian.com/team-playbook/plays/pre-mortem",
        note: "نفذ Pre-Mortem لتوقع أسباب فشل إطلاق خاصية أو منتج، وصنف المخاطر حسب احتمالية حدوثها وتأثيرها وخطط التعامل معها.",
      },
      {
        id: "practice-25",
        title: "Product Experimentation",
        url: "https://www.optimizely.com/optimization-glossary/ab-testing/",
        note: "صمم تجربة A/B Testing لقياس أثر تغيير في المنتج، وحدد الفرضية ومقياس النجاح والجمهور المستهدف والنتائج المطلوبة.",
      },
      {
        id: "practice-26",
        title: "Product Launch Simulation",
        url: "https://www.atlassian.com/agile/product-management/product-launch",
        note: "خطط لإطلاق Feature جديدة بداية من تحديد الهدف والمتطلبات والتنسيق مع الفرق المختلفة حتى مراجعة نتائج الإطلاق.",
      },
      {
        id: "practice-27",
        title: "Product Case Study",
        url: "https://www.mindtheproduct.com/",
        note: "اختر منتجًا رقميًا قائمًا وحلل المشكلة التي يحلها والجمهور المستهدف والخصائص الأساسية والـBusiness Model وفرص التحسين.",
      },
      {
        id: "practice-28",
        title: "Product Owner Portfolio",
        url: "https://www.productschool.com/",
        note: "أنشئ Portfolio يحتوي على Product Vision وUser Stories وAcceptance Criteria وPrioritization Matrix وProduct Roadmap وProduct Case Study لعرض قدرتك على إدارة المنتج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unclear Product Vision",
        url: "https://www.romanpichler.com/blog/product-vision/",
        note: "المشكلة: الفريق لا يمتلك فهمًا موحدًا لاتجاه المنتج أو القيمة التي يسعى لتحقيقها. الحل: صياغة Product Vision واضحة تربط احتياجات المستخدمين بأهداف العمل، ومراجعتها مع أصحاب المصلحة والفريق.",
      },
      {
        id: "troubleshooting-2",
        title: "Unclear Product Requirements",
        url: "https://www.atlassian.com/agile/project-management/user-stories",
        note: "المشكلة: المطورون والمصممون يفسرون المتطلبات بطرق مختلفة. الحل: توضيح User Stories وAcceptance Criteria وإضافة أمثلة وسيناريوهات استخدام قبل بدء التنفيذ.",
      },
      {
        id: "troubleshooting-3",
        title: "Poorly Defined User Stories",
        url: "https://www.atlassian.com/agile/project-management/user-stories",
        note: "المشكلة: User Stories كبيرة أو غامضة أو لا توضح قيمة للمستخدم. الحل: إعادة صياغتها من منظور المستخدم وتقسيمها إلى قصص أصغر يمكن تنفيذها واختبارها.",
      },
      {
        id: "troubleshooting-4",
        title: "Uncontrolled Product Backlog",
        url: "https://www.scrum.org/resources/what-is-a-product-backlog",
        note: "المشكلة: تراكم عدد كبير من العناصر دون ترتيب أو هدف واضح. الحل: مراجعة Backlog بانتظام وحذف العناصر غير الضرورية وإعادة ترتيب العناصر حسب القيمة والمخاطر والأهداف.",
      },
      {
        id: "troubleshooting-5",
        title: "Conflicting Stakeholder Priorities",
        url: "https://www.atlassian.com/work-management/project-management/stakeholder-analysis",
        note: "المشكلة: أصحاب المصلحة يطلبون خصائص مختلفة وكل طرف يعتبر طلبه الأكثر أهمية. الحل: ربط النقاش بأهداف المنتج وبيانات المستخدمين ومعايير Prioritization واضحة بدل اتخاذ القرارات بناءً على النفوذ الشخصي.",
      },
      {
        id: "troubleshooting-6",
        title: "Frequent Scope Changes",
        url: "https://www.scrum.org/resources/what-is-a-product-backlog",
        note: "المشكلة: تغييرات مستمرة في المتطلبات تؤدي إلى تشتيت الفريق وتأخير التسليم. الحل: تقييم أثر كل تغيير على Product Goal وSprint Goal والوقت والموارد، وتحديد ما إذا كان التغيير يستحق إعادة ترتيب الأولويات.",
      },
      {
        id: "troubleshooting-7",
        title: "Unrealistic Stakeholder Expectations",
        url: "https://www.atlassian.com/agile/project-management/project-constraints",
        note: "المشكلة: توقع تسليم خصائص كثيرة في وقت غير واقعي. الحل: توضيح نطاق العمل والاعتماديات والمخاطر بالتعاون مع الفريق، وتقديم بدائل واقعية مبنية على القدرة الاستيعابية.",
      },
      {
        id: "troubleshooting-8",
        title: "Low Sprint Goal Clarity",
        url: "https://www.scrum.org/resources/what-is-a-sprint-goal",
        note: "المشكلة: الفريق ينفذ مهامًا متفرقة دون هدف موحد للـSprint. الحل: صياغة Sprint Goal واضح يوضح النتيجة المراد تحقيقها ويمنح الفريق اتجاهًا مشتركًا.",
      },
      {
        id: "troubleshooting-9",
        title: "Incomplete Acceptance Criteria",
        url: "https://www.atlassian.com/work-management/project-management/acceptance-criteria",
        note: "المشكلة: لا توجد معايير واضحة للحكم على قبول الخاصية أو اكتمالها. الحل: تحديد Acceptance Criteria قابلة للتحقق، ومراجعتها مع المطورين والمختبرين قبل التنفيذ.",
      },
      {
        id: "troubleshooting-10",
        title: "Unrealistic Sprint Commitment",
        url: "https://www.scrum.org/resources/what-is-sprint-planning",
        note: "المشكلة: يتم إدخال عمل أكبر من قدرة الفريق الفعلية داخل Sprint. الحل: مناقشة الأولويات والاعتماديات والقدرة المتاحة مع Developers، وترك تحديد حجم العمل للفريق المسؤول عن تنفيذه.",
      },
      {
        id: "troubleshooting-11",
        title: "Developers Misunderstand Requirements",
        url: "https://www.scrum.org/resources/blog/product-backlog-refinement",
        note: "المشكلة: تنفيذ Feature بطريقة مختلفة عن المتوقع بسبب غموض المتطلبات. الحل: عقد Backlog Refinement ومناقشة السيناريوهات والحالات الاستثنائية والإجابة عن استفسارات الفريق قبل بدء العمل.",
      },
      {
        id: "troubleshooting-12",
        title: "Delayed Product Feedback",
        url: "https://www.scrum.org/resources/what-is-a-sprint-review",
        note: "المشكلة: اكتشاف عدم ملاءمة الحل بعد انتهاء وقت طويل من التطوير. الحل: إشراك المستخدمين وأصحاب المصلحة في Product Discovery وSprint Reviews وجمع Feedback مبكرًا ومتكررًا.",
      },
      {
        id: "troubleshooting-13",
        title: "Feature Creep",
        url: "https://www.productplan.com/glossary/feature-creep/",
        note: "المشكلة: إضافة خصائص وطلبات متتابعة دون التأكد من ضرورتها، مما يضخم نطاق المنتج. الحل: تقييم كل Feature بناءً على المشكلة والقيمة المتوقعة والتكلفة وتأثيرها على Product Goal.",
      },
      {
        id: "troubleshooting-14",
        title: "No Clear Prioritization Criteria",
        url: "https://www.productplan.com/glossary/rice-scoring-model/",
        note: "المشكلة: ترتيب الخصائص يعتمد على الانطباعات الشخصية أو أعلى صوت داخل الفريق. الحل: استخدام أطر مثل RICE وMoSCoW وKano مع توضيح الافتراضات والبيانات المستخدمة في التقييم.",
      },
      {
        id: "troubleshooting-15",
        title: "Technical Dependencies Block Delivery",
        url: "https://www.atlassian.com/agile/project-management/dependencies",
        note: "المشكلة: تعطل تنفيذ Feature بسبب اعتمادها على نظام أو فريق أو خدمة أخرى. الحل: تحديد Dependencies مبكرًا بالتعاون مع Developers، ومناقشة البدائل وإعادة ترتيب Backlog وفق المخاطر.",
      },
      {
        id: "troubleshooting-16",
        title: "Product Backlog Items Are Too Large",
        url: "https://www.scrum.org/resources/blog/product-backlog-refinement",
        note: "المشكلة: وجود Epics أو User Stories لا يمكن إنجازها أو اختبارها خلال Sprint. الحل: تقسيمها إلى عناصر أصغر تحقق قيمة مستقلة وتكون قابلة للفهم والتقدير والتنفيذ.",
      },
      {
        id: "troubleshooting-17",
        title: "Low Product Adoption",
        url: "https://www.pendo.io/resources/",
        note: "المشكلة: المستخدمون لا يستخدمون Feature جديدة رغم إطلاقها. الحل: تحليل User Behavior وFeature Adoption وجمع Feedback والتحقق من سهولة الوصول للخاصية ووضوح قيمتها.",
      },
      {
        id: "troubleshooting-18",
        title: "Product Metrics Are Not Defined",
        url: "https://www.scrum.org/resources/evidence-based-management-guide",
        note: "المشكلة: لا توجد مؤشرات واضحة لقياس نجاح المنتج أو Feature جديدة. الحل: تحديد Outcome Metrics وربطها بالهدف التجاري وسلوك المستخدم قبل الإطلاق.",
      },
      {
        id: "troubleshooting-19",
        title: "Product Decisions Based on Opinions",
        url: "https://www.svpg.com/product-discovery/",
        note: "المشكلة: اتخاذ قرارات التطوير اعتمادًا على آراء داخلية دون التحقق من احتياجات المستخدمين. الحل: إجراء Customer Interviews وPrototype Testing وتحليل البيانات لاختبار الفرضيات.",
      },
      {
        id: "troubleshooting-20",
        title: "Sprint Review Becomes a Status Meeting",
        url: "https://www.scrum.org/resources/what-is-a-sprint-review",
        note: "المشكلة: تتحول Sprint Review إلى مجرد عرض لما أنجزه الفريق دون مناقشة المنتج أو جمع Feedback. الحل: التركيز على Increment والنتائج والتغييرات في بيئة العمل ومناقشة الخطوات التالية.",
      },
      {
        id: "troubleshooting-21",
        title: "Disagreement Between Product and Engineering",
        url: "https://www.svpg.com/product-engineering-collaboration/",
        note: "المشكلة: اختلاف وجهات النظر حول الحل أو الأولوية أو تكلفة التنفيذ. الحل: مناقشة المشكلة والهدف والقيود التقنية مع الفريق للوصول إلى حل يوازن بين القيمة التجارية والجدوى التقنية.",
      },
      {
        id: "troubleshooting-22",
        title: "Poor Release Readiness",
        url: "https://www.atlassian.com/agile/product-management/release-planning",
        note: "المشكلة: اقتراب موعد الإطلاق مع وجود متطلبات غير مكتملة أو مخاطر لم تتم مراجعتها. الحل: مراجعة Release Scope وDependencies وQuality Criteria وخطة التواصل والإطلاق بالتعاون مع الفرق المسؤولة.",
      },
      {
        id: "troubleshooting-23",
        title: "Unclear Product Ownership",
        url: "https://www.scrum.org/resources/what-is-a-product-owner",
        note: "المشكلة: عدم وضوح مسؤوليات Product Owner وتداخلها مع Scrum Master أو Project Manager أو Developers. الحل: توضيح المسؤوليات وفق Scrum Guide، مع التأكيد على مسؤولية Product Owner عن تعظيم قيمة المنتج وإدارة Product Backlog.",
      },
      {
        id: "troubleshooting-24",
        title: "Product Goal and Business Goals Misalignment",
        url: "https://www.scrum.org/resources/evidence-based-management-guide",
        note: "المشكلة: تطوير خصائص لا تدعم أهداف الشركة أو لا تحقق قيمة للمستخدم. الحل: ربط Product Goal بنتائج العمل واحتياجات العملاء ومراجعة الأولويات بناءً على أثرها المتوقع.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Product Owner
     * ----------------------------------------------------- */

    days: {
      /* -----------------------------------------------------
       * JUNIOR PRODUCT OWNER
       * --------------------------------------------------- */

      junior: [
        {
          id: "junior-day-1",
          title: "Reviewing the Product Backlog",
          url: "https://www.scrum.org/resources/what-is-a-product-backlog",
          note: "يبدأ اليوم بمراجعة Product Backlog على Jira أو الأداة المستخدمة، ويتأكد من أن User Stories مرتبة وواضحة وأن الأولويات تتوافق مع أهداف المنتج الحالية.",
        },
        {
          id: "junior-day-2",
          title: "Attending the Daily Scrum",
          url: "https://scrumguides.org/scrum-guide.html",
          note: "يتابع Daily Scrum لفهم تقدم العمل والعوائق التي تواجه Developers، ويقدم توضيحات حول المتطلبات عند الحاجة دون تحويل الاجتماع إلى جلسة لإدارة الفريق.",
        },
        {
          id: "junior-day-3",
          title: "Clarifying User Stories",
          url: "https://www.atlassian.com/agile/project-management/user-stories",
          note: "يراجع User Stories التي يعمل عليها الفريق ويضيف التفاصيل الناقصة والأمثلة وسيناريوهات الاستخدام بالتعاون مع Developers وQA Engineers.",
        },
        {
          id: "junior-day-4",
          title: "Writing Acceptance Criteria",
          url: "https://www.atlassian.com/agile/project-management/acceptance-criteria",
          note: "يكتب Acceptance Criteria للخصائص الجديدة، ويحدد السلوك المتوقع والحالات الأساسية والاستثنائية حتى يكون قبول العمل مبنيًا على معايير واضحة.",
        },
        {
          id: "junior-day-5",
          title: "Backlog Refinement Session",
          url: "https://www.atlassian.com/agile/project-management/backlog-refinement-meeting/",
          note: "يشارك في Backlog Refinement لمناقشة العناصر القادمة وتقسيم User Stories الكبيرة والإجابة عن أسئلة الفريق وتوضيح الأولويات.",
        },
        {
          id: "junior-day-6",
          title: "Sprint Planning Preparation",
          url: "https://scrumguides.org/scrum-guide.html",
          note: "يجهز العناصر ذات الأولوية في Product Backlog قبل Sprint Planning، ويتأكد من وضوح المتطلبات والهدف المتوقع من العمل القادم.",
        },
        {
          id: "junior-day-7",
          title: "Attending Sprint Planning",
          url: "https://scrumguides.org/scrum-guide.html",
          note: "يشرح الأولويات وProduct Goal ويشارك في مناقشة Sprint Goal مع الفريق، بينما يقرر Developers كيفية تنفيذ العمل وما يمكنهم إنجازه.",
        },
        {
          id: "junior-day-8",
          title: "Reviewing Completed Features",
          url: "https://www.mountaingoatsoftware.com/agile/scrum/events/sprint-review",
          note: "يراجع الخصائص التي انتهى الفريق من تنفيذها، ويتحقق من توافقها مع Acceptance Criteria، ويقدم ملاحظاته أو يوضح ما يحتاج إلى تعديل.",
        },
        {
          id: "junior-day-9",
          title: "Collaborating with UX/UI Designers",
          url: "https://www.nngroup.com/articles/prototype-testing/",
          note: "يجتمع مع UX/UI Designers لمراجعة Wireframes وPrototypes والتأكد من أن التصميم يعالج مشكلة المستخدم ويدعم متطلبات المنتج.",
        },
        {
          id: "junior-day-10",
          title: "Collecting Stakeholder Feedback",
          url: "https://www.atlassian.com/agile/product-management/stakeholder-management",
          note: "يجمع ملاحظات أصحاب المصلحة والعملاء حول الخصائص الحالية والمقترحة، ويوثق الطلبات ويحول الملاحظات المهمة إلى عناصر قابلة للتقييم داخل Backlog.",
        },
        {
          id: "junior-day-11",
          title: "Competitor Product Research",
          url: "https://www.productplan.com/glossary/competitive-analysis/",
          note: "يدرس منتجات منافسة ويقارن تجربة المستخدم والخصائص والأسعار وطريقة تقديم القيمة، ثم يوثق الفرص والأفكار التي تستحق الدراسة.",
        },
        {
          id: "junior-day-12",
          title: "Product Metrics Review",
          url: "https://amplitude.com/docs/analytics/product-analytics",
          note: "يراجع مؤشرات أساسية مثل Activation وRetention وConversion، ويتعلم ربط أداء الخصائص بأهداف المنتج بالتعاون مع Product Analyst.",
        },
        {
          id: "junior-day-13",
          title: "Sprint Review Participation",
          url: "https://scrumguides.org/scrum-guide.html",
          note: "يشارك في Sprint Review لمراجعة Increment المنجز مع أصحاب المصلحة، ومناقشة Feedback والتغييرات التي قد تؤثر على Product Backlog.",
        },
        {
          id: "junior-day-14",
          title: "Product Documentation",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "يوثق Product Decisions وUser Stories وAcceptance Criteria وMeeting Notes، ويحدث المستندات حتى يظل الفريق وأصحاب المصلحة على اطلاع.",
        },
      ],

      /* -----------------------------------------------------
       * SENIOR PRODUCT OWNER
       * --------------------------------------------------- */

      senior: [
        {
          id: "senior-day-1",
          title: "Reviewing Product Strategy and Goals",
          url: "https://scrumguides.org/scrum-guide.html",
          note: "يبدأ اليوم بمراجعة Product Vision وProduct Goals ومدى ارتباط أولويات العمل الحالية بالاستراتيجية العامة والنتائج التجارية المستهدفة.",
        },
        {
          id: "senior-day-2",
          title: "Analyzing Product Performance",
          url: "https://amplitude.com/docs/analytics/product-analytics",
          note: "يراجع Product KPIs بالتعاون مع Product Analyst، مثل Retention وActivation وConversion وRevenue، ويحدد الانحرافات والفرص التي تستحق التحقيق.",
        },
        {
          id: "senior-day-3",
          title: "Prioritization Decision Making",
          url: "https://www.productplan.com/glossary/rice-scoring-model/",
          note: "يقارن بين فرص التطوير والطلبات المختلفة باستخدام RICE أو Value vs. Effort أو أطر أخرى مناسبة، ويحدد ما يحقق أعلى قيمة للمنتج.",
        },
        {
          id: "senior-day-4",
          title: "Stakeholder Alignment Meeting",
          url: "https://www.atlassian.com/agile/product-management/stakeholder-management",
          note: "يجتمع مع الإدارة والتسويق والمبيعات وخدمة العملاء والهندسة لمناقشة الأولويات والتوقعات والاعتماديات والوصول إلى فهم مشترك لاتجاه المنتج.",
        },
        {
          id: "senior-day-5",
          title: "Product Discovery Review",
          url: "https://www.atlassian.com/agile/product-management/discovery",
          note: "يراجع نتائج Customer Interviews وUser Research وPrototype Testing مع فريق التصميم والبحث، ويتحقق من صحة المشكلات والفرص قبل الاستثمار في الحلول.",
        },
        {
          id: "senior-day-6",
          title: "Managing High-Impact Backlog Items",
          url: "https://www.mountaingoatsoftware.com/agile/product-backlog",
          note: "يراجع العناصر ذات التأثير الكبير في Product Backlog ويتأكد من وضوح Business Value والمخاطر والاعتماديات ومعايير القبول قبل ترتيبها للتنفيذ.",
        },
        {
          id: "senior-day-7",
          title: "Technical Alignment with Engineering",
          url: "https://scrumguides.org/scrum-guide.html",
          note: "يناقش مع Engineering Lead وDevelopers القيود التقنية والديون التقنية والاعتماديات، ويوازن بين الاحتياجات التجارية والجدوى التقنية دون فرض تفاصيل التنفيذ على الفريق.",
        },
        {
          id: "senior-day-8",
          title: "Product Roadmap Review",
          url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
          note: "يراجع Product Roadmap ويحدث المبادرات والأولويات وفق نتائج المنتج والتغيرات في السوق واحتياجات العملاء وقدرة المؤسسة على التنفيذ.",
        },
        {
          id: "senior-day-9",
          title: "Managing Conflicting Business Requests",
          url: "https://www.mountaingoatsoftware.com/agile/scrum/roles/product-owner",
          note: "يتعامل مع طلبات متعارضة من الإدارة والتسويق والمبيعات، ويستخدم أهداف المنتج والبيانات ومعايير الأولوية لتوضيح أسباب القرارات.",
        },
        {
          id: "senior-day-10",
          title: "Evaluating Product Experiments",
          url: "https://www.amplitude.com/docs/feature-experiment/overview",
          note: "يراجع نتائج A/B Tests والتجارب مع فريق التحليل، ويقرر بالتعاون مع أصحاب الاختصاص ما إذا كانت النتائج تدعم اعتماد التغيير أو تعديله أو التراجع عنه.",
        },
        {
          id: "senior-day-11",
          title: "Managing Product Risks",
          url: "https://www.mountaingoatsoftware.com/agile/product-backlog",
          note: "يراجع مخاطر الإطلاق والاعتماديات والمشكلات المحتملة في تجربة المستخدم والتكاملات التقنية، ويحدد الإجراءات المطلوبة بالتعاون مع الفرق المعنية.",
        },
        {
          id: "senior-day-12",
          title: "Release Planning",
          url: "https://www.atlassian.com/agile/product-management/release-planning",
          note: "ينسق نطاق الإصدارات القادمة مع Engineering وQA وDesign وMarketing، ويتأكد من وضوح الأهداف ومتطلبات الجاهزية وخطة الإطلاق.",
        },
        {
          id: "senior-day-13",
          title: "Product Launch Coordination",
          url: "https://www.atlassian.com/agile/product-management/new-product-development-process",
          note: "يتابع استعداد الفرق لإطلاق Feature أو Product Release، ويتأكد من جاهزية المتطلبات والتوثيق والتواصل الداخلي وتجربة المستخدم.",
        },
        {
          id: "senior-day-14",
          title: "Reviewing Customer and Market Insights",
          url: "https://www.nngroup.com/articles/user-interviews/",
          note: "يراجع اتجاهات السوق وشكاوى العملاء وطلبات المبيعات ونتائج أبحاث المستخدمين، ويحدد ما إذا كانت هناك حاجة لتعديل اتجاه المنتج أو أولوياته.",
        },
        {
          id: "senior-day-15",
          title: "Product Value Assessment",
          url: "https://amplitude.com/docs/analytics/product-analytics",
          note: "يقيم ما إذا كانت الخصائص التي تم إطلاقها تحقق القيمة المتوقعة، ويربط النتائج بسلوك المستخدمين ومؤشرات الأداء والأهداف التجارية.",
        },
        {
          id: "senior-day-16",
          title: "Executive Product Reporting",
          url: "https://www.mountaingoatsoftware.com/agile/scrum/roles/product-owner",
          note: "يعرض للإدارة تقدم المنتج والنتائج المحققة والمخاطر والقرارات المطلوبة، ويركز على Outcomes وتأثيرها بدل الاكتفاء بعدد المهام المنجزة.",
        },
        {
          id: "senior-day-17",
          title: "Product Backlog Governance",
          url: "https://www.mountaingoatsoftware.com/agile/product-backlog",
          note: "يراجع جودة إدارة Backlog ويضمن وضوح الأولويات والملكية والتوثيق وآلية اتخاذ القرارات، ويعالج المشكلات المتكررة في دورة العمل.",
        },
        {
          id: "senior-day-18",
          title: "Cross-Functional Product Leadership",
          url: "https://www.mountaingoatsoftware.com/agile/scrum/roles/product-owner",
          note: "يقود التنسيق بين Product وEngineering وDesign وMarketing وSales وCustomer Success لضمان توافق الفرق حول أهداف المنتج وتحقيق نتائج مشتركة.",
        },
      ],

      aiAssisted: {
        /* -----------------------------------------------------
         * AI-ASSISTED RESEARCH
         * --------------------------------------------------- */

        research: {
          title: "AI-Assisted Product Research",
          description:
            "استخدام AI لمساعدة Product Owner في جمع وفهم المعلومات المتعلقة بالمستخدمين والسوق والمنافسين واحتياجات أصحاب المصلحة، وتحويلها إلى Insights تدعم توضيح المتطلبات، مع الرجوع للمصادر الأصلية قبل اعتماد أي استنتاج.",
          days: [
            {
              id: "ai-research-1",
              title: "Analyzing Customer Feedback",
              url: "https://www.dovetail.com/",
              note: "يستخدم Dovetail AI أو ChatGPT لتحليل Customer Feedback القادم من Interviews وSupport Tickets وSurveys، وتجميع التعليقات المتشابهة في Themes مثل صعوبة التسجيل أو مشاكل الدفع أو طلب خصائص جديدة. يراجع التعليقات الأصلية ويتأكد أن الـ Themes تعكس احتياجات حقيقية وليست استنتاجات مولدة فقط.",
            },
            {
              id: "ai-research-2",
              title: "Researching Competitor Products",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity وChatGPT للبحث عن منتجات المنافسين ومقارنة Features وPricing وUser Experience وTarget Audience. يطلب مصادر وروابط لكل معلومة، ثم يتحقق من المواقع الرسمية وصفحات المنتجات قبل تسجيل أي Competitive Insight.",
            },
            {
              id: "ai-research-3",
              title: "Preparing Customer Interview Questions",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحويل Product Problem أو فرضية معينة إلى مجموعة أسئلة مفتوحة لمقابلات المستخدمين، مع تجنب الأسئلة الموجهة التي تدفع العميل لإجابة محددة. يراجع الأسئلة ويعدلها قبل استخدامها في Customer Interviews.",
            },
            {
              id: "ai-research-4",
              title: "Summarizing User Research",
              url: "https://www.dovetail.com/",
              note: "يرفع Interview Transcripts أو Research Notes إلى Dovetail أو أداة AI مناسبة، ويطلب تلخيص احتياجات المستخدمين ومشكلاتهم والاعتراضات المتكررة. يربط كل Insight بالاقتباسات أو الملاحظات الأصلية حتى يستطيع الفريق الرجوع إلى الأدلة.",
            },
            {
              id: "ai-research-5",
              title: "Exploring Feature Opportunities",
              url: "https://www.atlassian.com/software/jira/product-discovery",
              note: "يستخدم Jira Product Discovery مع AI لمراجعة الأفكار والاقتراحات القادمة من العملاء والفرق الداخلية، وتجميع الأفكار المتقاربة واكتشاف الفرص المحتملة. يقارن كل فرصة بأهداف المنتج والمشكلات التي يحاول المستخدمون حلها قبل إضافتها إلى قائمة الأفكار.",
            },
            {
              id: "ai-research-6",
              title: "Understanding Market and Industry Changes",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity وClaude للبحث عن التغيرات في السوق وسلوك العملاء والتقنيات المؤثرة على المنتج. يطلب مصادر حديثة ويقارن المعلومات من أكثر من مصدر، ثم يحدد ما إذا كان التغيير يستدعي تعديل Product Backlog أو مجرد متابعة.",
            },
            {
              id: "ai-research-7",
              title: "Preparing Product Discovery Briefs",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI أو Claude لتحويل مخرجات البحث إلى Discovery Brief يوضح المشكلة، المستخدم المتأثر، الأدلة المتاحة، الفرضيات، والأسئلة التي تحتاج إلى تحقق. يراجع المستند مع Product Manager وUX Researcher قبل استخدامه في اتخاذ قرارات المنتج.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI-ASSISTED ANALYSIS
         * --------------------------------------------------- */

        analysis: {
          title: "AI-Assisted Product Analysis",
          description:
            "استخدام AI لفهم أداء الخصائص، وتحليل الأولويات والمتطلبات والمخاطر، ومراجعة جودة User Stories وAcceptance Criteria. يظل Product Owner مسؤولًا عن تفسير النتائج واختيار الأولويات.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyzing Product Metrics",
              url: "https://amplitude.com/docs",
              note: "يستخدم Amplitude مع ChatGPT أو Claude لفهم مؤشرات مثل Activation وRetention وConversion وFeature Adoption. يراجع الـ Funnels والـ Cohorts والبيانات الفعلية، ثم يستخدم AI للمساعدة في تفسير الأنماط وتحديد الأسئلة التي تحتاج إلى تحقيق مع Product Analyst.",
            },
            {
              id: "ai-analysis-2",
              title: "Evaluating Feature Performance",
              url: "https://www.statsig.com/",
              note: "يراجع نتائج Features وExperiments باستخدام Statsig أو Amplitude، ويستعين بـ AI لتلخيص التغيرات في Conversion وEngagement وRetention. يتأكد من حجم العينة وفترة التجربة والـ Statistical Significance قبل اعتبار النتيجة دليلًا على نجاح أو فشل الخاصية.",
            },
            {
              id: "ai-analysis-3",
              title: "Prioritizing Product Backlog Items",
              url: "https://www.productplan.com/glossary/rice-scoring-model/",
              note: "يستخدم ChatGPT أو Claude للمساعدة في تنظيم عناصر Backlog وفق RICE أو Value vs. Effort، ويقدم لكل عنصر بيانات Reach وImpact وConfidence وEffort المتاحة. يراجع الافتراضات والأرقام بنفسه، ولا يسمح للـ AI باختراع Scores أو اتخاذ قرار الأولوية تلقائيًا.",
            },
            {
              id: "ai-analysis-4",
              title: "Reviewing User Stories Quality",
              url: "https://www.atlassian.com/agile/project-management/user-stories",
              note: "يستخدم ChatGPT أو Claude لمراجعة User Stories وفق وضوح المستخدم والاحتياج والقيمة المتوقعة، ويطلب اكتشاف الغموض والاعتماديات والسيناريوهات الناقصة. يقارن المخرجات بمعايير الفريق مثل INVEST، ثم يناقش التعديلات مع Developers وQA.",
            },
            {
              id: "ai-analysis-5",
              title: "Validating Acceptance Criteria",
              url: "https://www.atlassian.com/agile/project-management/acceptance-criteria",
              note: "يطلب من AI مراجعة Acceptance Criteria واكتشاف الحالات غير المغطاة، مثل Empty States وValidation Errors وPermission Restrictions وFailure Scenarios. يحول الحالات المناسبة إلى معايير قابلة للاختبار، ويتأكد من اتفاق Product Owner وQA وDevelopers على السلوك المتوقع.",
            },
            {
              id: "ai-analysis-6",
              title: "Identifying Backlog Dependencies and Risks",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم Jira مع Atlassian Rovo أو Claude لمراجعة العناصر المرتبطة ببعضها واكتشاف Dependencies وBlockers والمخاطر المحتملة بين الخصائص. يتحقق من العلاقات الفعلية مع الفرق الفنية قبل تعديل ترتيب التنفيذ أو مواعيد الإصدارات.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyzing Conflicting Stakeholder Requests",
              url: "https://www.atlassian.com/agile/product-management/stakeholder-management",
              note: "يدخل طلبات الإدارة والتسويق والمبيعات وخدمة العملاء إلى ChatGPT أو Claude، ويطلب تصنيفها حسب المشكلة التي تحاول حلها والمستخدم المتأثر والقيمة التجارية والاعتماديات. يستخدم التحليل لتوضيح نقاط التعارض، لكنه يتولى التفاوض وتحديد القرار النهائي.",
            },
            {
              id: "ai-analysis-8",
              title: "Reviewing Release Readiness",
              url: "https://www.atlassian.com/agile/product-management/release-planning",
              note: "يستخدم AI لمراجعة Release Checklist ومعلومات Jira وQA Reports وKnown Issues، ويطلب إعداد ملخص بالمخاطر والعناصر غير المكتملة والاعتماديات. لا يعتبر الملخص موافقة على الإطلاق؛ فالقرار يعتمد على Release Criteria ومراجعة Engineering وQA والجهات المسؤولة.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI-ASSISTED PRODUCTION
         * --------------------------------------------------- */

        production: {
          title: "AI-Assisted Product Owner Deliverables",
          description:
            "استخدام AI لإنتاج وتحسين المخرجات اليومية للـ Product Owner، من User Stories وAcceptance Criteria إلى Backlog Documentation وRelease Notes وتقارير أصحاب المصلحة.",
          days: [
            {
              id: "ai-production-1",
              title: "Drafting User Stories",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم ChatGPT أو Atlassian Rovo لإنشاء مسودة User Stories من Product Requirements أو Customer Feedback، مع صياغة User Persona وNeed وExpected Value. ينقح النص ويتأكد من أنه يعبر عن احتياج حقيقي قبل إضافته إلى Jira Backlog.",
            },
            {
              id: "ai-production-2",
              title: "Generating Acceptance Criteria",
              url: "https://www.atlassian.com/agile/project-management/acceptance-criteria",
              note: "يستخدم AI لتحويل User Story إلى Acceptance Criteria منظمة، ويمكنه اقتراح صياغة Given / When / Then لتوضيح السلوك المتوقع. يراجع الحالات الأساسية والاستثنائية والـ Business Rules مع QA وDevelopers قبل اعتمادها.",
            },
            {
              id: "ai-production-3",
              title: "Creating Product Requirement Documents",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI أو Claude لإعداد مسودة PRD تشمل Problem Statement وObjectives وScope وFunctional Requirements وNon-Functional Requirements وSuccess Metrics وDependencies. يراجع كل قسم ويتأكد من عدم وجود متطلبات غير متفق عليها أو افتراضات مكتوبة كأنها حقائق.",
            },
            {
              id: "ai-production-4",
              title: "Breaking Down Epics into User Stories",
              url: "https://www.atlassian.com/agile/project-management/epics-stories-themes",
              note: "يستخدم ChatGPT أو Jira Rovo لاقتراح تقسيم Epic كبيرة إلى User Stories أصغر، مع توضيح السيناريوهات والاعتماديات وترتيب التنفيذ المحتمل. يناقش التقسيم مع Developers للتأكد من أن العناصر قابلة للتنفيذ والاختبار بشكل مستقل.",
            },
            {
              id: "ai-production-5",
              title: "Preparing Backlog Refinement Materials",
              url: "https://www.atlassian.com/agile/project-management/backlog-refinement-meeting",
              note: "يستخدم AI لتجهيز ملخص لعناصر Backlog المرشحة للـ Refinement، ويجمع الأسئلة المفتوحة والقرارات المطلوبة والاعتماديات لكل عنصر. يشارك الملخص مع الفريق قبل الاجتماع حتى يركز النقاش على النقاط التي تحتاج إلى توضيح.",
            },
            {
              id: "ai-production-6",
              title: "Writing Product Release Notes",
              url: "https://www.atlassian.com/software/rovo",
              note: "يستخدم Atlassian Rovo أو Claude لتحويل قائمة Features وBug Fixes المنفذة إلى مسودة Release Notes مفهومة للمستخدمين وأصحاب المصلحة. يفرق بين التغييرات الداخلية والتغييرات التي تؤثر على المستخدم، ويتحقق من كل معلومة قبل النشر.",
            },
            {
              id: "ai-production-7",
              title: "Preparing Sprint Review Summaries",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم Rovo أو ChatGPT لتلخيص Sprint Results والخصائص المكتملة والعناصر المؤجلة والملاحظات الواردة من Sprint Review. يربط الملخص بالعمل الفعلي داخل Jira، ويوضح ما تم إنجازه وما يحتاج إلى متابعة دون المبالغة في وصف التقدم.",
            },
            {
              id: "ai-production-8",
              title: "Preparing Executive Product Updates",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Claude أو Notion AI لإعداد Product Update للإدارة يوضح التقدم نحو Product Goals والنتائج والمخاطر والقرارات المطلوبة. يركز التقرير على Outcomes وتأثير العمل على المنتج بدل الاكتفاء بعدد User Stories أو Tasks المنجزة.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI-ASSISTED AUTOMATION
         * --------------------------------------------------- */

        automation: {
          title: "AI-Assisted Product Owner Automation",
          description:
            "استخدام AI وWorkflow Automation لتقليل المهام المتكررة بين Jira وConfluence وSlack وأدوات Feedback وAnalytics، مع وضع مراجعة بشرية قبل تنفيذ التغييرات المؤثرة.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Customer Feedback Collection",
              url: "https://n8n.io/",
              note: "يبني Workflow باستخدام n8n يستقبل Feedback من Forms أو Support Platforms أو Webhooks، ثم يمرر النص إلى AI لتصنيفه حسب نوع المشكلة والخاصية المتأثرة ودرجة الإلحاح. يحفظ النتائج في مصدر مركزي مع الاحتفاظ برابط الرسالة الأصلية ومراجعة التصنيف قبل تحويله إلى Product Idea.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Feedback-to-Backlog Workflow",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط n8n أو Jira Automation بين Feedback المصنف وJira، بحيث يتم إنشاء Draft Work Item يحتوي على ملخص المشكلة ومصدرها والـ Evidence المرتبط بها. يترك العنصر في حالة تحتاج إلى مراجعة Product Owner بدل إضافته تلقائيًا إلى Sprint.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Backlog Quality Checks",
              url: "https://www.atlassian.com/software/rovo",
              note: "يستخدم Jira Automation وRovo لمراجعة العناصر الجديدة أو المعدلة واكتشاف الحقول الناقصة والعناوين غير الواضحة والـ Duplicate Items والاعتماديات غير الموثقة. يرسل قائمة بالعناصر التي تحتاج إلى تحسين بدل تعديل المتطلبات المهمة دون موافقة.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Product Status Reports",
              url: "https://n8n.io/",
              note: "يبني Workflow يجمع Sprint Progress وBlocked Items وRelease Status من Jira، ثم يستخدم AI لإعداد مسودة تقرير أسبوعي. يرسل التقرير إلى Notion أو Slack بعد مراجعة Product Owner للتأكد من صحة الأرقام وعدم الخلط بين العمل المكتمل والعمل الجاري.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Product Metrics Alerts",
              url: "https://amplitude.com/",
              note: "يربط Amplitude أو أداة Analytics مع n8n لمراقبة مؤشرات مثل Activation وConversion وRetention، ويرسل تنبيهًا عند تجاوز Thresholds محددة. يمكن للـ AI تلخيص التغيرات والفرضيات المحتملة، بينما يتولى Product Analyst التحقق من السبب قبل اتخاذ قرار.",
            },
            {
              id: "ai-automation-6",
              title: "Automating Meeting Action Items",
              url: "https://www.atlassian.com/software/loom",
              note: "يستخدم Loom AI أو أدوات Meeting Transcription لتلخيص اجتماعات Product وStakeholders واستخراج Action Items والقرارات والأسئلة المفتوحة. يراجع المخرجات ويحدد المسؤولين والمواعيد المتفق عليها قبل تحويلها إلى Jira Tasks أو Confluence Notes.",
            },
            {
              id: "ai-automation-7",
              title: "Automating Release Communication",
              url: "https://n8n.io/",
              note: "يربط n8n بين Jira Release Information وConfluence، ويستخدم AI لإنشاء مسودة Release Announcement أو Internal Update عند اكتمال مجموعة من العناصر. يتأكد من موافقة الفرق المسؤولة على المحتوى والتوقيت قبل إرسال أي إعلان خارجي.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI APP BUILDERS
         * --------------------------------------------------- */

        appBuilder: {
          title: "AI Product Owner App Builders",
          description:
            "استخدام AI App Builders لبناء Prototypes وأدوات داخلية تساعد Product Owner في تنظيم Product Feedback وBacklog وPrioritization وRoadmap وStakeholder Communication، دون اعتبار التطبيقات المولدة بديلًا عن أنظمة الإنتاج أو مراجعة المتطلبات.",
          days: [
            {
              id: "ai-app-1",
              title: "Building a Product Feedback Portal",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لبناء Prototype لبوابة تجمع Product Feedback من العملاء، وتتيح تصنيف الاقتراحات والتصويت عليها وعرض حالة كل فكرة. يحدد Data Model والحقول والصلاحيات، ويربط التطبيق بقاعدة بيانات مثل Supabase عند الحاجة، ثم يختبر صلاحيات المستخدمين وحماية بيانات العملاء.",
            },
            {
              id: "ai-app-2",
              title: "Building a Product Backlog Dashboard",
              url: "https://bolt.new/",
              note: "يستخدم Bolt لإنشاء Internal Dashboard يعرض Epics وUser Stories وPriority وStatus وDependencies وAcceptance Criteria في واجهة واحدة. يمكن ربطه بـ Jira API من خلال Backend آمن، مع حماية API Credentials ومراجعة صلاحيات القراءة والتعديل.",
            },
            {
              id: "ai-app-3",
              title: "Building a Prioritization Tool",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لبناء أداة داخلية لحساب RICE Scores أو Value vs. Effort، بحيث يدخل الفريق Reach وImpact وConfidence وEffort وتعرض الأداة النتائج والمقارنات. يحدد طريقة الحساب بوضوح، ولا يسمح للـ AI باختلاق البيانات أو اعتبار النتيجة الرياضية قرارًا نهائيًا.",
            },
            {
              id: "ai-app-4",
              title: "Building a Product Roadmap Prototype",
              url: "https://v0.app/",
              note: "يستخدم v0 لإنشاء واجهة تفاعلية لـ Product Roadmap تعرض Initiatives وObjectives وStatus وExpected Outcomes والاعتماديات بين المبادرات. يختبر سهولة قراءة الخطة ومشاركة أصحاب المصلحة، ويمكن تحويل التصميم إلى تطبيق مرتبط بمصدر بيانات حقيقي بعد مراجعة الكود والتكاملات.",
            },
            {
              id: "ai-app-5",
              title: "Building a Product Requirements Workspace",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI لإنشاء Workspace منظم يحتوي على PRDs وUser Stories وDecision Logs وAcceptance Criteria وRelease Notes، مع Templates موحدة وربط المستندات ببعضها. يحدد قواعد التوثيق والملكية وآلية تحديث المعلومات حتى لا تتحول المساحة إلى مستندات قديمة أو متعارضة.",
            },
            {
              id: "ai-app-6",
              title: "Building a Product Operations Portal",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable أو Replit لبناء Internal Portal يجمع Product KPIs وBacklog Overview وCustomer Feedback وRelease Updates في مكان واحد. يبدأ بـ Prototype، ثم يحدد APIs ومصادر البيانات والصلاحيات المطلوبة، ويطلب مراجعة Engineering قبل استخدامه مع بيانات المؤسسة الفعلية.",
            },
          ],
        },
      },

      /* -----------------------------------------------------
       * AI AGENT
       * --------------------------------------------------- */

      aiAgent: {
        /* -----------------------------------------------------
         * SINGLE PRODUCT OWNER AGENT
         * --------------------------------------------------- */

        singleAgent: {
          title: "AI Product Owner Agent",
          description:
            "وكيل AI يعمل كمساعد تنفيذي للـ Product Owner، ويستطيع قراءة معلومات المنتج من الأدوات المتصلة، وتحليل Feedback وBacklog، وتجهيز User Stories وAcceptance Criteria، واقتراح تحديثات وتنفيذ إجراءات محددة عند امتلاكه الصلاحيات المناسبة. لا يمتلك صلاحية تقرير Product Strategy أو تغيير الأولويات الجوهرية أو اعتماد الإطلاق بشكل مستقل.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Product Context and Knowledge Retrieval",
              url: "https://www.atlassian.com/software/rovo",
              note: "يستخدم Atlassian Rovo Agent للبحث داخل Jira وConfluence والمصادر المتصلة، واسترجاع Product Goals وPRDs وقرارات المنتج السابقة وUser Stories المرتبطة بطلب جديد. يعرض الروابط والمعلومات التي اعتمد عليها حتى يستطيع Product Owner التحقق من السياق بدل الاعتماد على إجابة عامة من النموذج.",
            },
            {
              id: "ai-agent-single-2",
              title: "Customer Feedback Investigation",
              url: "https://www.dovetail.com/",
              note: "يستقبل Agent مجموعة Feedback من Dovetail أو CRM أو Support System، ويبحث عن التعليقات المتشابهة ويصنفها حسب المشكلة والميزة المتأثرة ونوع المستخدم. ينتج Evidence Summary يوضح عدد الملاحظات ومصادرها وأمثلة منها، مع التنبيه إلى أن تكرار الشكوى لا يثبت وحده حجم تأثيرها على كل العملاء.",
            },
            {
              id: "ai-agent-single-3",
              title: "User Story Generation and Refinement",
              url: "https://www.atlassian.com/software/jira",
              note: "يقرأ Agent Product Requirements أو Feature Request، ثم ينشئ Draft User Story تحتوي على User Persona وNeed وExpected Value وAcceptance Criteria والـ Edge Cases. يستطيع إنشاء Jira Work Item أو تحديثه من خلال Jira Integration أو Rovo Skills بعد مراجعة Product Owner، مع الحفاظ على الروابط بالمصدر الأصلي.",
            },
            {
              id: "ai-agent-single-4",
              title: "Backlog Readiness Assessment",
              url: "https://www.atlassian.com/software/rovo",
              note: "يفحص Agent عناصر Backlog ويقارنها بمعايير Definition of Ready التي يحددها الفريق، مثل وضوح الوصف وAcceptance Criteria وDependencies وBusiness Context. ينتج Readiness Report ويحدد العناصر التي تحتاج إلى توضيح قبل Sprint Planning، دون اعتبار تقييمه بديلًا عن نقاش Developers.",
            },
            {
              id: "ai-agent-single-5",
              title: "Product Prioritization Recommendations",
              url: "https://www.productplan.com/glossary/rice-scoring-model/",
              note: "يقرأ Agent بيانات المبادرات ويجهز مقارنة بين RICE Scores وExpected Business Value وCustomer Impact وEffort المتاح. يوضح مصادر الأرقام والافتراضات والبيانات الناقصة، ثم يقدم توصية قابلة للمناقشة؛ ولا ينفذ إعادة ترتيب Product Backlog إلا بعد موافقة Product Owner.",
            },
            {
              id: "ai-agent-single-6",
              title: "Sprint and Release Preparation",
              url: "https://www.atlassian.com/software/jira",
              note: "يراجع Agent العناصر المرشحة للـ Sprint أو Release، ويتحقق من وجود Acceptance Criteria والاعتماديات والـ Open Bugs والمهام غير المكتملة. يجهز قائمة بالمخاطر والأسئلة المطلوبة للاجتماع، ويمكنه إنشاء Draft Planning Document أو Release Checklist داخل الأدوات المتصلة.",
            },
            {
              id: "ai-agent-single-7",
              title: "Product Status and Stakeholder Reporting",
              url: "https://www.atlassian.com/software/rovo",
              note: "يجمع Agent البيانات من Jira وConfluence ومصادر Analytics المتصلة، ثم يجهز تقريرًا يوضح Product Progress وBlocked Items وRelease Risks وDecisions Needed. يميز بين البيانات الفعلية والاستنتاجات، ويرسل التقرير للمراجعة قبل مشاركته مع الإدارة أو أصحاب المصلحة.",
            },
            {
              id: "ai-agent-single-8",
              title: "Executing Approved Product Operations",
              url: "https://n8n.io/ai",
              note: "يستخدم Agent متصل بـ n8n أو Jira API لتنفيذ إجراءات تشغيلية محددة، مثل إنشاء Jira Tickets من Feedback معتمد، وإضافة Labels، وتحديث Documentation، وإرسال إشعارات للفريق. يعمل وفق صلاحيات محدودة وقواعد موافقة، مع تسجيل ما تم تنفيذه وإتاحة التراجع عن التغييرات عند الإمكان.",
            },
          ],
        },

        /* -----------------------------------------------------
         * MULTI-AGENT PRODUCT OWNER SYSTEM
         * --------------------------------------------------- */

        multiAgent: {
          title: "Multi-Agent Product Ownership System",
          description:
            "نظام يوزع مهام Product Ownership على Agents متخصصين؛ Agent للبحث وجمع الأدلة، وآخر لتحليل الأولويات والمتطلبات، وثالث لتنفيذ الإجراءات داخل أدوات العمل، وSupervisor Agent يراجع النتائج والتعارضات. يمكن تنسيق الـ Agents باستخدام LangGraph، مع صلاحيات منفصلة ومراجعة بشرية للقرارات المهمة.",

          agents: {
            /* -----------------------------------------------
             * RESEARCH AGENT
             * --------------------------------------------- */

            researchAgent: {
              title: "Product Research Agent",
              description:
                "مسؤول عن جمع المعلومات من مصادر المنتج والعملاء والسوق، وتحويلها إلى Evidence منظمة يمكن لباقي الـ Agents استخدامها.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Collecting Product and Customer Evidence",
                  url: "https://www.dovetail.com/",
                  note: "يستقبل Research Agent بيانات Customer Interviews وSupport Tickets وSurveys وFeedback، ويجمع الملاحظات المتعلقة بنفس المشكلة مع الاحتفاظ بمصدر كل معلومة ورابطها الأصلي.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Competitor and Market Intelligence",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث في مواقع المنافسين والمصادر الرسمية عن Features وPricing وProduct Changes واتجاهات السوق، ويجهز مقارنة تتضمن المصادر وتاريخ المعلومات، مع استبعاد الادعاءات التي لا يمكن التحقق منها.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Product Discovery Evidence Report",
                  url: "https://www.atlassian.com/software/jira/product-discovery",
                  note: "يجمع Research Agent النتائج في Evidence Report يوضح المشكلة المتكررة والـ User Segments المتأثرة والاقتباسات والفرص المحتملة والأسئلة المفتوحة. يرسل التقرير إلى Analysis Agent دون تحويل الملاحظات إلى قرارات أو أولويات من تلقاء نفسه.",
                },
              ],
            },

            /* -----------------------------------------------
             * ANALYSIS AGENT
             * --------------------------------------------- */

            analysisAgent: {
              title: "Product Analysis and Prioritization Agent",
              description:
                "مسؤول عن تحليل الأدلة والبيانات، ومراجعة المتطلبات وجودة Backlog، وإعداد تقييمات الأولوية والمخاطر والاعتماديات.",
              days: [
                {
                  id: "ai-agent-analysis-1",
                  title: "Analyzing Customer and Product Signals",
                  url: "https://amplitude.com/docs",
                  note: "يستقبل Analysis Agent مخرجات Research Agent، ويربطها بمؤشرات Product Analytics المتاحة مثل Activation وRetention وConversion وFeature Adoption. يفرق بين Customer Opinions والـ Behavioral Data، ويحدد أين تتفق الأدلة وأين تختلف.",
                },
                {
                  id: "ai-agent-analysis-2",
                  title: "Evaluating Feature Opportunities",
                  url: "https://www.productplan.com/glossary/rice-scoring-model/",
                  note: "يقارن المبادرات باستخدام RICE أو Value vs. Effort وفق البيانات المتاحة، ويحدد الافتراضات والـ Missing Information والاعتماديات والمخاطر. يقدم أكثر من سيناريو للأولوية عند اختلاف تقديرات Impact أو Effort بدل إظهار Score واحد باعتباره حقيقة مؤكدة.",
                },
                {
                  id: "ai-agent-analysis-3",
                  title: "Reviewing Backlog and Requirements Quality",
                  url: "https://www.atlassian.com/agile/project-management/user-stories",
                  note: "يفحص User Stories وAcceptance Criteria ويحدد الغموض والسيناريوهات الناقصة والـ Duplicate Requirements والـ Dependencies. يجهز قائمة بالتعديلات المقترحة ويرسلها إلى Execution Agent بعد تحديد ما يحتاج إلى موافقة Product Owner.",
                },
                {
                  id: "ai-agent-analysis-4",
                  title: "Preparing Product Decision Recommendations",
                  url: "https://www.atlassian.com/agile/product-management",
                  note: "يحول نتائج البحث والتحليل إلى Decision Brief يتضمن Problem Statement وEvidence وOptions وTrade-offs وRisks وExpected Outcomes. يوضح مستوى الثقة في كل استنتاج ويترك اختيار القرار النهائي للـ Product Owner.",
                },
              ],
            },

            /* -----------------------------------------------
             * EXECUTION AGENT
             * --------------------------------------------- */

            executionAgent: {
              title: "Product Execution Agent",
              description:
                "مسؤول عن تنفيذ الإجراءات التشغيلية المعتمدة داخل Jira وConfluence وأدوات العمل، وتحويل القرارات والمتطلبات الموافق عليها إلى Work Items ومستندات ومتابعات.",
              days: [
                {
                  id: "ai-agent-execution-1",
                  title: "Creating Approved Jira Work Items",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يستقبل Execution Agent User Stories المعتمدة من Product Owner، وينشئ Jira Epics وStories وTasks بالحقول المتفق عليها، ويربط كل عنصر بالـ PRD أو Customer Feedback أو Decision Record الذي يفسر سبب إنشائه.",
                },
                {
                  id: "ai-agent-execution-2",
                  title: "Updating Product Documentation",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يحدث Execution Agent مستندات Confluence المعتمدة مثل PRDs وProduct Decisions وAcceptance Criteria وRelease Notes، مع الحفاظ على Version History والروابط بين المستندات وعناصر Jira.",
                },
                {
                  id: "ai-agent-execution-3",
                  title: "Managing Backlog Operational Tasks",
                  url: "https://www.atlassian.com/software/rovo",
                  note: "ينفذ الإجراءات المسموح بها مثل إضافة Labels وتحديث Descriptions وربط Dependencies وتجهيز عناصر Backlog للـ Refinement. لا يغير Priority أو Sprint Assignment أو Scope دون موافقة واضحة عندما تؤثر التغييرات على خطة الفريق.",
                },
                {
                  id: "ai-agent-execution-4",
                  title: "Preparing Release and Communication Materials",
                  url: "https://n8n.io/",
                  note: "يستخدم Execution Agent مع n8n وJira لإعداد Release Checklist وDraft Release Notes وStakeholder Updates، ثم يرسلها إلى مسار مراجعة وموافقة قبل النشر أو الإرسال.",
                },
              ],
            },

            /* -----------------------------------------------
             * SUPERVISOR AGENT
             * --------------------------------------------- */

            supervisorAgent: {
              title: "Product Ownership Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل الـ Agents ومراجعة جودة الأدلة والتحليلات والمخرجات التنفيذية، واكتشاف التعارضات والتأكد من أن الإجراءات تمت وفق قواعد Product Governance والصلاحيات المحددة.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Coordinating Product Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنسيق انتقال المهام بين Research Agent وAnalysis Agent وExecution Agent، بحيث لا يبدأ تنفيذ أي تغيير قبل وصول الأدلة والتحليل والموافقة المطلوبة. يحتفظ بحالة كل مهمة ويعيدها للمرحلة السابقة إذا كانت المدخلات غير مكتملة.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Validating Research and Analysis Evidence",
                  url: "https://www.langchain.com/langgraph",
                  note: "يراجع Supervisor Agent مصادر Research Agent ويتأكد من أن Analysis Agent لم يحول افتراضات إلى حقائق أو يستخدم بيانات غير متاحة. يقارن الاستنتاجات بالأدلة ويطلب إعادة التحليل عند وجود تناقض أو نقص في المعلومات.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Reviewing Backlog Changes Before Execution",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يراجع التغييرات المقترحة على Jira Backlog ويتأكد من وجود User Story واضحة وAcceptance Criteria ومصدر للطلب وموافقة صاحب القرار. يوقف التغييرات التي تتجاوز صلاحيات النظام أو تتعارض مع Product Goals المعتمدة.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Monitoring Product Workflow Execution",
                  url: "https://n8n.io/",
                  note: "يراقب حالة Workflows التي ينفذها Execution Agent، ويتحقق من نجاح إنشاء Tickets وتحديث المستندات وإرسال الإشعارات. يسجل الأخطاء والإجراءات المنفذة ويطلب تدخلًا بشريًا عند فشل عملية أو ظهور نتيجة غير متوقعة.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Preparing Final Product Decision Review",
                  url: "https://www.atlassian.com/software/rovo",
                  note: "يجمع Supervisor Agent مخرجات جميع الـ Agents في تقرير نهائي يعرض المشكلة والأدلة والتحليل والتوصية والتغييرات المقترحة والمخاطر. يقدم التقرير للـ Product Owner لاتخاذ القرار واعتماد ما سيتم تنفيذه، ولا يمنح نفسه سلطة تغيير Product Strategy أو الموافقة على Release.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Product Owner
     * ----------------------------------------------------- */

    skills: [
      "Product Ownership",
      "Product Management Fundamentals",
      "Product Strategy",
      "Product Vision",
      "Product Goals",
      "Product Lifecycle Management",
      "Scrum Framework",
      "Agile Methodologies",
      "Agile Product Development",
      "Product Backlog Management",
      "Product Backlog Refinement",
      "Product Backlog Prioritization",
      "Sprint Planning",
      "Sprint Review",
      "Sprint Retrospective Fundamentals",
      "Daily Scrum Collaboration",
      "Release Planning",
      "Product Roadmap Development",
      "Product Discovery",
      "Product Delivery",
      "Customer-Centric Product Development",
      "User Research Fundamentals",
      "Customer Needs Analysis",
      "User Persona Development",
      "User Journey Mapping",
      "User Story Mapping",
      "User Story Writing",
      "Acceptance Criteria",
      "Definition of Ready",
      "Definition of Done",
      "Epic Management",
      "Feature Definition",
      "MVP Development",
      "Scope Management",
      "Requirements Analysis",
      "Business Requirements",
      "Functional Requirements",
      "Non-Functional Requirements",
      "Stakeholder Management",
      "Stakeholder Communication",
      "Cross-Functional Collaboration",
      "Developer Collaboration",
      "UX/UI Designer Collaboration",
      "Business Analysis",
      "Business Value Assessment",
      "Value-Based Prioritization",
      "MoSCoW Prioritization",
      "RICE Framework",
      "Kano Model",
      "Value vs. Effort Analysis",
      "Product Metrics",
      "Product KPIs",
      "Outcome-Based Product Management",
      "Data-Driven Decision Making",
      "Product Performance Analysis",
      "Customer Feedback Analysis",
      "A/B Testing Fundamentals",
      "Product Experimentation",
      "Product Launch Planning",
      "Product Release Management",
      "Product Risk Management",
      "Dependency Management",
      "Change Management",
      "Conflict Resolution",
      "Negotiation Skills",
      "Decision Making",
      "Strategic Thinking",
      "Critical Thinking",
      "Problem Solving",
      "Communication Skills",
      "Presentation Skills",
      "Product Documentation",
      "Jira",
      "Confluence",
      "Azure DevOps",
      "Linear",
      "Trello",
      "Productboard",
      "Aha!",
      "Miro",
      "Figma",
      "Notion",
      "Leadership",
      "Adaptability",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Product Owner
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "المنتج والتصميم / إدارة المنتجات",

      level: "الدور الوظيفي",

      title: "Product Owner",

      arabicTitle: "مالك المنتج",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع المعرفية والأدوات الاحترافية والمشروعات التطبيقية وأدلة حل المشكلات وأمثلة المهام اليومية لفهم دور مالك المنتج في تحديد قيمة المنتج وإدارة أولوياته وتحويل احتياجات المستخدمين وأهداف العمل إلى متطلبات واضحة قابلة للتنفيذ.",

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
        "يتولى Product Owner مسؤولية تعظيم قيمة المنتج الناتج عن عمل Scrum Team، من خلال تحديد Product Goal وإدارة Product Backlog وترتيب أولوياته وتوضيح المتطلبات والتأكد من فهم الفريق لما يجب تطويره ولماذا. يعمل بالتعاون مع العملاء وأصحاب المصلحة وفرق التصميم والتطوير والأعمال لفهم الاحتياجات وتحويلها إلى فرص تطوير واضحة. يوازن بين القيمة التجارية واحتياجات المستخدمين والقيود التقنية، ويدعم اتخاذ القرارات المتعلقة بالخصائص والإصدارات وأولويات المنتج بناءً على الأهداف والبيانات.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تحديد Product Vision وProduct Goals بالتعاون مع أصحاب المصلحة",

        "إدارة Product Backlog وترتيب عناصره حسب القيمة والأولوية",

        "تحليل احتياجات العملاء وتحويلها إلى Product Requirements",

        "كتابة User Stories وAcceptance Criteria واضحة وقابلة للتحقق",

        "إدارة Epics وFeatures وتقسيمها إلى مهام أصغر قابلة للتنفيذ",

        "تنفيذ Backlog Refinement وتوضيح المتطلبات مع فريق التطوير",

        "المشاركة في Sprint Planning وتحديد Sprint Goal بالتعاون مع الفريق",

        "تحديد MVP ونطاق الخصائص والإصدارات بناءً على الأولويات",

        "استخدام RICE وMoSCoW وKano Model في ترتيب الأولويات",

        "إعداد ومراجعة Product Roadmap وربطها بأهداف المنتج",

        "التعاون مع UX/UI Designers في Product Discovery وتجربة المستخدم",

        "التنسيق مع Developers لفهم القيود التقنية والاعتماديات",

        "إدارة توقعات Stakeholders والتعامل مع تعارض الطلبات",

        "مراجعة Increment خلال Sprint Review وجمع الملاحظات",

        "تقييم نتائج المنتج باستخدام Product KPIs وOutcome Metrics",

        "تحليل Customer Feedback واكتشاف فرص تحسين المنتج",

        "دعم Product Experiments وA/B Testing والتحقق من الفرضيات",

        "التخطيط للإصدارات والتنسيق مع فرق QA وMarketing وEngineering",

        "إدارة المخاطر والتغييرات التي تؤثر على نطاق المنتج وأولوياته",

        "اتخاذ قرارات مبنية على القيمة والبيانات وأهداف العمل",

        "التواصل المستمر مع الفرق المختلفة لضمان وضوح اتجاه المنتج",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية وأدلة لحل المشكلات وأمثلة للمهام اليومية حسب المستوى الوظيفي. تغطي المكتبة Product Ownership وScrum وProduct Backlog وProduct Discovery وPrioritization وProduct Roadmaps وإدارة أصحاب المصلحة. جميع البيانات منظمة داخل ملف JavaScript مستقل ويمكن تطويرها وإضافة مصادر وأدوات ومشروعات جديدة إليها.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر التعليمية الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Product Ownership وProduct Management وScrum وAgile وProduct Discovery.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Product Owner",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمالك المنتج حسب مستوى الخبرة، بداية من كتابة المتطلبات وإدارة Product Backlog والتعاون مع فريق التطوير، وصولًا إلى تحديد أولويات المنتج وقيادة قرارات التطوير وتحقيق أهداف العمل.",

      junior: "Junior Product Owner",

      senior: "Senior Product Owner",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة المتعلقة بإدارة المنتجات وأطر العمل والأدوات والمشروعات التطبيقية ومشكلات Product Ownership وحلولها وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Product & Design / Product Management",

      level: "ROLE PROFILE",

      title: "Product Owner",

      arabicTitle: "Product Owner",

      intro:
        "A professional resource library covering learning materials, knowledge references, professional tools, practical projects, troubleshooting guides, and daily responsibilities for understanding how Product Owners maximize product value, manage priorities, and translate customer needs and business goals into clear, actionable requirements.",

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
        "A Product Owner is accountable for maximizing the value of the product resulting from the work of the Scrum Team. This includes establishing the Product Goal, managing and ordering the Product Backlog, and ensuring that requirements are clear and understood. Product Owners collaborate with customers, stakeholders, designers, developers, and business teams to identify needs and translate them into actionable product opportunities. They balance business value, user needs, and technical constraints while supporting decisions about features, releases, and product priorities based on goals and evidence.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Product Vision and Product Goal Definition",

        "Product Backlog Management and Prioritization",

        "Customer Needs Analysis and Product Requirements",

        "User Story Writing and Acceptance Criteria Definition",

        "Epic and Feature Management",

        "Product Backlog Refinement",

        "Sprint Planning and Sprint Goal Collaboration",

        "MVP Definition and Scope Management",

        "Prioritization using RICE, MoSCoW, and Kano Model",

        "Product Roadmap Development and Review",

        "Product Discovery and UX/UI Collaboration",

        "Technical Alignment and Developer Collaboration",

        "Stakeholder Management and Expectation Alignment",

        "Sprint Review and Increment Evaluation",

        "Product KPIs and Outcome Metrics",

        "Customer Feedback Analysis",

        "Product Experiments and A/B Testing",

        "Product Release Planning and Cross-Functional Coordination",

        "Product Risk and Change Management",

        "Value-Based and Data-Driven Decision Making",

        "Cross-Functional Product Communication",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. It covers Product Ownership, Scrum, Product Backlog Management, Product Discovery, Prioritization, Product Roadmaps, and Stakeholder Management. All content is managed through a standalone JavaScript file that can be extended with additional resources, tools, and projects.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official learning resources, expert channels, and professional communities covering Product Ownership, Product Management, Scrum, Agile, and Product Discovery.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Product Owner",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from writing requirements and managing the Product Backlog to collaborating with development teams, setting product priorities, and driving product decisions that support business goals.",

      junior: "Junior Product Owner",

      senior: "Senior Product Owner",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines product management knowledge, frameworks, professional tools, practical projects, Product Ownership troubleshooting, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Product Owner داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Product Owner] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-product-owner",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Product Owner] Failed to register profile.");

    return;
  }

  console.info("[Product Owner] Profile registered successfully.");
})();
