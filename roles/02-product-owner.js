(() => {
  "use strict";

  /* =========================================================
   * 1. Product Analyst DATA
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

    tools: [
      {
        id: "tool-1",
        title: "Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة Product Backlog وUser Stories وEpics وSprint Planning ومتابعة تنفيذ المهام بالتعاون مع فريق التطوير.",
      },
      {
        id: "tool-2",
        title: "Azure DevOps",
        url: "https://azure.microsoft.com/en-us/products/devops",
        note: "إدارة Work Items وProduct Backlog وSprints ومتابعة دورة تطوير المنتج بالتعاون مع فرق الهندسة.",
      },
      {
        id: "tool-3",
        title: "Linear",
        url: "https://linear.app/",
        note: "إدارة Issues وProjects وCycles وتنظيم أولويات العمل ومتابعة تنفيذ المنتج مع فرق التطوير.",
      },
      {
        id: "tool-4",
        title: "Trello",
        url: "https://trello.com/",
        note: "تنظيم المهام وProduct Backlog ومتابعة مراحل العمل باستخدام Boards وLists وCards.",
      },
      {
        id: "tool-5",
        title: "Productboard",
        url: "https://www.productboard.com/",
        note: "تنظيم Product Feedback وربط احتياجات العملاء بفرص التطوير وتحديد أولويات الخصائص وإدارة Product Roadmap.",
      },
      {
        id: "tool-6",
        title: "Aha!",
        url: "https://www.aha.io/",
        note: "تخطيط Product Strategy وProduct Roadmaps وربط أهداف المنتج بالمبادرات والخصائص المطلوبة.",
      },
      {
        id: "tool-7",
        title: "airfocus",
        url: "https://airfocus.com/",
        note: "إدارة Product Roadmaps وترتيب الأولويات باستخدام Scoring Frameworks وربط القرارات بأهداف المنتج.",
      },
      {
        id: "tool-8",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "توثيق Product Requirements وProduct Decisions وMeeting Notes وProduct Specifications ومشاركة المعرفة مع الفريق.",
      },
      {
        id: "tool-9",
        title: "Miro",
        url: "https://miro.com/",
        note: "إدارة ورش العمل والتعاون البصري وإنشاء User Journey Maps وUser Story Maps وProduct Discovery Boards.",
      },
      {
        id: "tool-10",
        title: "FigJam",
        url: "https://www.figma.com/figjam/",
        note: "رسم الأفكار وخرائط رحلة المستخدم وتنظيم جلسات Brainstorming وProduct Discovery بالتعاون مع فرق التصميم والمنتج.",
      },
      {
        id: "tool-11",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "مراجعة واجهات المنتج والنماذج التفاعلية Prototypes والتعاون مع UX/UI Designers لفهم تجربة المستخدم والخصائص المقترحة.",
      },
      {
        id: "tool-12",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "متابعة سلوك المستخدمين ومصادر الزيارات والأحداث والتحويلات لفهم أداء المنتج الرقمي.",
      },
      {
        id: "tool-13",
        title: "Amplitude",
        url: "https://amplitude.com/",
        note: "تحليل سلوك المستخدمين وFunnels وRetention وCohorts وقياس استخدام خصائص المنتج.",
      },
      {
        id: "tool-14",
        title: "Mixpanel",
        url: "https://mixpanel.com/",
        note: "تحليل تفاعل المستخدمين مع المنتج ومتابعة Product Metrics وConversion Funnels وUser Retention.",
      },
      {
        id: "tool-15",
        title: "Pendo",
        url: "https://www.pendo.io/",
        note: "تحليل استخدام خصائص المنتج وجمع User Feedback ومتابعة Product Adoption وتحسين تجربة المستخدم.",
      },
      {
        id: "tool-16",
        title: "Dovetail",
        url: "https://dovetail.com/",
        note: "تنظيم وتحليل مقابلات المستخدمين وملاحظات العملاء ونتائج User Research لاستخراج الأنماط والاحتياجات المتكررة.",
      },
      {
        id: "tool-17",
        title: "ProductPlan Roadmaps",
        url: "https://www.productplan.com/",
        note: "إنشاء وإدارة Product Roadmaps وتوضيح اتجاه المنتج والمبادرات والأولويات لأصحاب المصلحة.",
      },
      {
        id: "tool-18",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم Product Documentation وProduct Requirements وMeeting Notes ومتابعة المبادرات والمهام.",
      },
    ],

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
          note: "يبدأ اليوم بمراجعة Product Backlog على Jira أو الأداة المستخدمة، ويتأكد من أن User Stories مرتبة وواضحة وأن الأولويات تتوافق مع أهداف المنتج الحالية.",
        },
        {
          id: "junior-day-2",
          title: "Attending the Daily Scrum",
          note: "يتابع Daily Scrum لفهم تقدم العمل والعوائق التي تواجه Developers، ويقدم توضيحات حول المتطلبات عند الحاجة دون تحويل الاجتماع إلى جلسة لإدارة الفريق.",
        },
        {
          id: "junior-day-3",
          title: "Clarifying User Stories",
          note: "يراجع User Stories التي يعمل عليها الفريق ويضيف التفاصيل الناقصة والأمثلة وسيناريوهات الاستخدام بالتعاون مع Developers وQA Engineers.",
        },
        {
          id: "junior-day-4",
          title: "Writing Acceptance Criteria",
          note: "يكتب Acceptance Criteria للخصائص الجديدة، ويحدد السلوك المتوقع والحالات الأساسية والاستثنائية حتى يكون قبول العمل مبنيًا على معايير واضحة.",
        },
        {
          id: "junior-day-5",
          title: "Backlog Refinement Session",
          note: "يشارك في Backlog Refinement لمناقشة العناصر القادمة وتقسيم User Stories الكبيرة والإجابة عن أسئلة الفريق وتوضيح الأولويات.",
        },
        {
          id: "junior-day-6",
          title: "Sprint Planning Preparation",
          note: "يجهز العناصر ذات الأولوية في Product Backlog قبل Sprint Planning، ويتأكد من وضوح المتطلبات والهدف المتوقع من العمل القادم.",
        },
        {
          id: "junior-day-7",
          title: "Attending Sprint Planning",
          note: "يشرح الأولويات وProduct Goal ويشارك في مناقشة Sprint Goal مع الفريق، بينما يقرر Developers كيفية تنفيذ العمل وما يمكنهم إنجازه.",
        },
        {
          id: "junior-day-8",
          title: "Reviewing Completed Features",
          note: "يراجع الخصائص التي انتهى الفريق من تنفيذها، ويتحقق من توافقها مع Acceptance Criteria، ويقدم ملاحظاته أو يوضح ما يحتاج إلى تعديل.",
        },
        {
          id: "junior-day-9",
          title: "Collaborating with UX/UI Designers",
          note: "يجتمع مع UX/UI Designers لمراجعة Wireframes وPrototypes والتأكد من أن التصميم يعالج مشكلة المستخدم ويدعم متطلبات المنتج.",
        },
        {
          id: "junior-day-10",
          title: "Collecting Stakeholder Feedback",
          note: "يجمع ملاحظات أصحاب المصلحة والعملاء حول الخصائص الحالية والمقترحة، ويوثق الطلبات ويحول الملاحظات المهمة إلى عناصر قابلة للتقييم داخل Backlog.",
        },
        {
          id: "junior-day-11",
          title: "Competitor Product Research",
          note: "يدرس منتجات منافسة ويقارن تجربة المستخدم والخصائص والأسعار وطريقة تقديم القيمة، ثم يوثق الفرص والأفكار التي تستحق الدراسة.",
        },
        {
          id: "junior-day-12",
          title: "Product Metrics Review",
          note: "يراجع مؤشرات أساسية مثل Activation وRetention وConversion، ويتعلم ربط أداء الخصائص بأهداف المنتج بالتعاون مع Product Analyst.",
        },
        {
          id: "junior-day-13",
          title: "Sprint Review Participation",
          note: "يشارك في Sprint Review لمراجعة Increment المنجز مع أصحاب المصلحة، ومناقشة Feedback والتغييرات التي قد تؤثر على Product Backlog.",
        },
        {
          id: "junior-day-14",
          title: "Product Documentation",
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
          note: "يبدأ اليوم بمراجعة Product Vision وProduct Goals ومدى ارتباط أولويات العمل الحالية بالاستراتيجية العامة والنتائج التجارية المستهدفة.",
        },
        {
          id: "senior-day-2",
          title: "Analyzing Product Performance",
          note: "يراجع Product KPIs بالتعاون مع Product Analyst، مثل Retention وActivation وConversion وRevenue، ويحدد الانحرافات والفرص التي تستحق التحقيق.",
        },
        {
          id: "senior-day-3",
          title: "Prioritization Decision Making",
          note: "يقارن بين فرص التطوير والطلبات المختلفة باستخدام RICE أو Value vs. Effort أو أطر أخرى مناسبة، ويحدد ما يحقق أعلى قيمة للمنتج.",
        },
        {
          id: "senior-day-4",
          title: "Stakeholder Alignment Meeting",
          note: "يجتمع مع الإدارة والتسويق والمبيعات وخدمة العملاء والهندسة لمناقشة الأولويات والتوقعات والاعتماديات والوصول إلى فهم مشترك لاتجاه المنتج.",
        },
        {
          id: "senior-day-5",
          title: "Product Discovery Review",
          note: "يراجع نتائج Customer Interviews وUser Research وPrototype Testing مع فريق التصميم والبحث، ويتحقق من صحة المشكلات والفرص قبل الاستثمار في الحلول.",
        },
        {
          id: "senior-day-6",
          title: "Managing High-Impact Backlog Items",
          note: "يراجع العناصر ذات التأثير الكبير في Product Backlog ويتأكد من وضوح Business Value والمخاطر والاعتماديات ومعايير القبول قبل ترتيبها للتنفيذ.",
        },
        {
          id: "senior-day-7",
          title: "Technical Alignment with Engineering",
          note: "يناقش مع Engineering Lead وDevelopers القيود التقنية والديون التقنية والاعتماديات، ويوازن بين الاحتياجات التجارية والجدوى التقنية دون فرض تفاصيل التنفيذ على الفريق.",
        },
        {
          id: "senior-day-8",
          title: "Product Roadmap Review",
          note: "يراجع Product Roadmap ويحدث المبادرات والأولويات وفق نتائج المنتج والتغيرات في السوق واحتياجات العملاء وقدرة المؤسسة على التنفيذ.",
        },
        {
          id: "senior-day-9",
          title: "Managing Conflicting Business Requests",
          note: "يتعامل مع طلبات متعارضة من الإدارة والتسويق والمبيعات، ويستخدم أهداف المنتج والبيانات ومعايير الأولوية لتوضيح أسباب القرارات.",
        },
        {
          id: "senior-day-10",
          title: "Evaluating Product Experiments",
          note: "يراجع نتائج A/B Tests والتجارب مع فريق التحليل، ويقرر بالتعاون مع أصحاب الاختصاص ما إذا كانت النتائج تدعم اعتماد التغيير أو تعديله أو التراجع عنه.",
        },
        {
          id: "senior-day-11",
          title: "Managing Product Risks",
          note: "يراجع مخاطر الإطلاق والاعتماديات والمشكلات المحتملة في تجربة المستخدم والتكاملات التقنية، ويحدد الإجراءات المطلوبة بالتعاون مع الفرق المعنية.",
        },
        {
          id: "senior-day-12",
          title: "Release Planning",
          note: "ينسق نطاق الإصدارات القادمة مع Engineering وQA وDesign وMarketing، ويتأكد من وضوح الأهداف ومتطلبات الجاهزية وخطة الإطلاق.",
        },
        {
          id: "senior-day-13",
          title: "Product Launch Coordination",
          note: "يتابع استعداد الفرق لإطلاق Feature أو Product Release، ويتأكد من جاهزية المتطلبات والتوثيق والتواصل الداخلي وتجربة المستخدم.",
        },
        {
          id: "senior-day-14",
          title: "Reviewing Customer and Market Insights",
          note: "يراجع اتجاهات السوق وشكاوى العملاء وطلبات المبيعات ونتائج أبحاث المستخدمين، ويحدد ما إذا كانت هناك حاجة لتعديل اتجاه المنتج أو أولوياته.",
        },
        {
          id: "senior-day-15",
          title: "Product Value Assessment",
          note: "يقيم ما إذا كانت الخصائص التي تم إطلاقها تحقق القيمة المتوقعة، ويربط النتائج بسلوك المستخدمين ومؤشرات الأداء والأهداف التجارية.",
        },
        {
          id: "senior-day-16",
          title: "Executive Product Reporting",
          note: "يعرض للإدارة تقدم المنتج والنتائج المحققة والمخاطر والقرارات المطلوبة، ويركز على Outcomes وتأثيرها بدل الاكتفاء بعدد المهام المنجزة.",
        },
        {
          id: "senior-day-17",
          title: "Product Backlog Governance",
          note: "يراجع جودة إدارة Backlog ويضمن وضوح الأولويات والملكية والتوثيق وآلية اتخاذ القرارات، ويعالج المشكلات المتكررة في دورة العمل.",
        },
        {
          id: "senior-day-18",
          title: "Cross-Functional Product Leadership",
          note: "يقود التنسيق بين Product وEngineering وDesign وMarketing وSales وCustomer Success لضمان توافق الفرق حول أهداف المنتج وتحقيق نتائج مشتركة.",
        },
      ],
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
