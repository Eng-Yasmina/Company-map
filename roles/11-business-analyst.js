(() => {
  "use strict";

  /* =========================================================
   * 1. BUSINESS ANALYST DATA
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
          title: "The BA Guide",
          url: "https://www.youtube.com/@TheBAGuide",
          note: "محتوى متخصص في Business Analysis، يشمل جمع المتطلبات وتحليل العمليات وكتابة User Stories والتعامل مع أصحاب المصلحة.",
        },
        {
          id: "youtube-2",
          title: "IIBA",
          url: "https://www.youtube.com/@IIBA",
          note: "مصدر مهني لفهم ممارسات تحليل الأعمال ومرجعيات BABOK وتطوير المسار الوظيفي لمحلل الأعمال.",
        },
        {
          id: "youtube-3",
          title: "Bridging the Gap",
          url: "https://www.youtube.com/@BridgingtheGapBA",
          note: "شرح عملي لمهام Business Analyst، وتحليل المتطلبات، وإدارة اجتماعات أصحاب المصلحة، والتعامل مع تحديات المشاريع.",
        },
        {
          id: "youtube-4",
          title: "Modern Analyst",
          url: "https://www.youtube.com/@ModernAnalyst",
          note: "مناقشة موضوعات تحليل الأعمال وتحليل الأنظمة والعمليات والتوثيق والتعاون مع فرق التطوير.",
        },
        {
          id: "youtube-5",
          title: "BA Times",
          url: "https://www.youtube.com/@BATimes",
          note: "محتوى ومناقشات حول الممارسات المهنية في Business Analysis وإدارة المتطلبات وتحسين العمليات.",
        },
        {
          id: "youtube-6",
          title: "Lucid Software",
          url: "https://www.youtube.com/@LucidSoftware",
          note: "شرح رسم Business Process Maps وFlowcharts وData Flow Diagrams وطرق توضيح العمليات والأفكار بصريًا.",
        },
        {
          id: "youtube-7",
          title: "Atlassian",
          url: "https://www.youtube.com/@Atlassian",
          note: "التعرف على Agile وScrum وJira وإدارة المتطلبات والمهام والتعاون بين فرق الأعمال والتكنولوجيا.",
        },
        {
          id: "youtube-8",
          title: "Microsoft Power BI",
          url: "https://www.youtube.com/@MicrosoftPowerBI",
          note: "تعلم تحليل البيانات وبناء التقارير ولوحات المعلومات التي تساعد Business Analyst على فهم الأداء ودعم القرارات.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "International Institute of Business Analysis",
          url: "https://www.facebook.com/IIBA.Global",
          note: "متابعة أخبار ومحتوى مجتمع تحليل الأعمال والمعايير المهنية والفعاليات.",
        },
        {
          id: "facebook-2",
          title: "Bridging the Gap",
          url: "https://www.facebook.com/BridgingTheGapBA",
          note: "محتوى تعليمي عن مهارات Business Analyst والتحول إلى المجال والتعامل مع متطلبات المشاريع.",
        },
        {
          id: "facebook-3",
          title: "Lucid Software",
          url: "https://www.facebook.com/LucidSoftware",
          note: "أفكار وممارسات في رسم العمليات وتوضيح الأنظمة والتعاون البصري.",
        },
        {
          id: "facebook-4",
          title: "Atlassian",
          url: "https://www.facebook.com/Atlassian",
          note: "متابعة محتوى إدارة المشاريع وAgile وفرق العمل وأدوات إدارة المتطلبات.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "IIBA",
          url: "https://www.instagram.com/iiba_global/",
          note: "متابعة محتوى مجتمع Business Analysis والتطوير المهني والفعاليات.",
        },
        {
          id: "instagram-2",
          title: "Lucid Software",
          url: "https://www.instagram.com/lucidsoftware/",
          note: "أمثلة بصرية عن Process Mapping وDiagramming والتعاون وتحليل الأفكار.",
        },
        {
          id: "instagram-3",
          title: "Atlassian",
          url: "https://www.instagram.com/atlassian/",
          note: "محتوى عن Agile والعمل الجماعي وإدارة المشاريع والمنتجات.",
        },
        {
          id: "instagram-4",
          title: "Microsoft Power BI",
          url: "https://www.instagram.com/microsoftpowerbi/",
          note: "أمثلة عن Data Visualization والتقارير ولوحات المعلومات.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Atlassian",
          url: "https://www.tiktok.com/@atlassian",
          note: "محتوى قصير عن Agile وJira وإدارة المهام والتعاون بين فرق العمل.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "محتوى مبسط عن أدوات Microsoft والإنتاجية والتقنيات المستخدمة في بيئات الأعمال.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "IIBA Community",
          url: "https://www.iiba.org/",
          note: "المرجع المهني الأساسي لمجتمع Business Analysis، ويضم موارد وممارسات ومعايير وشهادات مهنية مثل ECBA وCCBA وCBAP.",
        },
        {
          id: "community-2",
          title: "Modern Analyst",
          url: "https://www.modernanalyst.com/",
          note: "مجتمع ومكتبة محتوى متخصصة في تحليل الأعمال وتحليل الأنظمة وإدارة المتطلبات وممارسات المحللين.",
        },
        {
          id: "community-3",
          title: "BA Times",
          url: "https://www.batimes.com/",
          note: "مقالات ومناقشات مهنية عن تحليل الأعمال وإدارة المتطلبات وتحسين العمليات والتطور الوظيفي.",
        },
        {
          id: "community-4",
          title: "Bridging the Gap",
          url: "https://www.bridging-the-gap.com/",
          note: "مجتمع ومصادر تدريبية تساعد على فهم العمل اليومي لمحلل الأعمال وبناء المهارات العملية.",
        },
        {
          id: "community-5",
          title: "Business Analysis Stack Exchange",
          url: "https://pm.stackexchange.com/",
          note: "مناقشات وأسئلة مهنية حول إدارة المشاريع وتحليل المتطلبات وممارسات العمل، مع ضرورة اختيار الأسئلة المتعلقة بتحليل الأعمال.",
        },
        {
          id: "community-6",
          title: "Requirements Engineering Community",
          url: "https://www.researchgate.net/",
          note: "مساحة للبحث عن أبحاث ومناقشات أكاديمية متخصصة في Requirements Engineering وتحليل الأنظمة.",
        },
        {
          id: "community-7",
          title: "IIBA LinkedIn Community",
          url: "https://www.linkedin.com/company/iiba/",
          note: "متابعة نقاشات المحللين والفعاليات والفرص المهنية والمحتوى المتعلق بممارسات Business Analysis.",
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
        title: "IIBA – BABOK Guide",
        url: "https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/",
        note: "المرجع الأساسي لمهنة Business Analysis. يغطي ستة مجالات معرفية تشمل التخطيط، واستخلاص المتطلبات، وإدارة دورة حياة المتطلبات، وتحليل الاستراتيجية، وتحليل الحلول وتقييمها.",
      },
      {
        id: "knowledge-2",
        title: "IIBA – The Business Analysis Standard",
        url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
        note: "معيار مهني يشرح مهام محلل الأعمال ومخرجاتها، مثل تحليل الوضع الحالي والمستقبلي، وإدارة أصحاب المصلحة، وتحديد المتطلبات وتقييم الحلول.",
      },
      {
        id: "knowledge-3",
        title: "IIBA – Business Analysis Competency Model",
        url: "https://www.iiba.org/business-analysis-certifications/business-analysis-competency-model/",
        note: "فهم الكفاءات المطلوبة من Business Analyst، بما يشمل التفكير التحليلي والمعرفة التجارية والتواصل والتفاعل مع أصحاب المصلحة واستخدام الأدوات.",
      },
      {
        id: "knowledge-4",
        title: "IIBA – ECBA Certification",
        url: "https://www.iiba.org/business-analysis-certifications/ecba/",
        note: "التعرف على أساسيات تحليل الأعمال ومتطلبات شهادة Entry Certificate in Business Analysis المناسبة لمن يبدأ مساره المهني.",
      },
      {
        id: "knowledge-5",
        title: "IIBA – CCBA Certification",
        url: "https://www.iiba.org/business-analysis-certifications/ccba/",
        note: "دراسة متطلبات شهادة Certification of Capability in Business Analysis للمحللين الذين يمتلكون خبرة عملية ويريدون إثبات كفاءتهم المهنية.",
      },
      {
        id: "knowledge-6",
        title: "IIBA – CBAP Certification",
        url: "https://www.iiba.org/business-analysis-certifications/cbap/",
        note: "التعرف على شهادة Certified Business Analysis Professional الموجهة لأصحاب الخبرة المتقدمة في تحليل الأعمال.",
      },
      {
        id: "knowledge-7",
        title: "Bridging the Gap – Business Analyst Training",
        url: "https://www.bridging-the-gap.com/",
        note: "تعلم المهام اليومية لمحلل الأعمال، وإدارة اجتماعات اكتشاف المتطلبات، والتوثيق، والتعامل مع أصحاب المصلحة، وبناء الخبرة العملية.",
      },
      {
        id: "knowledge-8",
        title: "Modern Analyst",
        url: "https://www.modernanalyst.com/",
        note: "مقالات وموارد عن Business Analysis وSystems Analysis وRequirements Engineering وطرق تحسين أداء المحلل.",
      },
      {
        id: "knowledge-9",
        title: "BA Times",
        url: "https://www.batimes.com/",
        note: "مقالات مهنية عن تحليل الأعمال وإدارة المتطلبات وتحسين العمليات والتواصل مع أصحاب المصلحة وتطبيق الممارسات الحديثة.",
      },
      {
        id: "knowledge-10",
        title: "OMG – Business Process Model and Notation (BPMN)",
        url: "https://www.omg.org/bpmn/",
        note: "تعلم معيار BPMN لرسم العمليات التجارية وتوثيقها باستخدام رموز موحدة يفهمها أصحاب الأعمال والمطورون والفرق التقنية.",
      },
      {
        id: "knowledge-11",
        title: "Microsoft Learn – Power BI",
        url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi",
        note: "تعلم تحليل البيانات وإعداد التقارير ولوحات المعلومات وربط مؤشرات الأداء بالأهداف والقرارات التجارية.",
      },
      {
        id: "knowledge-12",
        title: "Microsoft Learn – Excel",
        url: "https://support.microsoft.com/en-us/excel",
        note: "تطوير مهارات تحليل البيانات باستخدام الجداول والصيغ وPivotTables والرسوم البيانية وتنظيم البيانات التجارية.",
      },
      {
        id: "knowledge-13",
        title: "Atlassian Agile Coach",
        url: "https://www.atlassian.com/agile",
        note: "فهم Agile وScrum وKanban وكيفية التعاون مع فرق التطوير وإدارة المتطلبات وتحديد الأولويات خلال دورات العمل.",
      },
      {
        id: "knowledge-14",
        title: "Atlassian – User Stories",
        url: "https://www.atlassian.com/agile/project-management/user-stories",
        note: "تعلم كتابة User Stories بصيغة واضحة تركز على المستخدم واحتياجه والقيمة المطلوبة، مع ربطها بمعايير القبول.",
      },
      {
        id: "knowledge-15",
        title: "Atlassian – Requirements Management",
        url: "https://www.atlassian.com/agile/product-management/requirements",
        note: "فهم كيفية جمع المتطلبات وتنظيمها ومشاركتها وإدارتها خلال دورة تطوير المنتج أو المشروع.",
      },
      {
        id: "knowledge-16",
        title: "UML – Object Management Group",
        url: "https://www.omg.org/spec/UML/",
        note: "التعرف على Unified Modeling Language واستخدام Use Case Diagrams وActivity Diagrams وSequence Diagrams لتوضيح سلوك الأنظمة.",
      },
      {
        id: "knowledge-17",
        title: "Sparx Systems – UML Tutorials",
        url: "https://sparxsystems.com/resources/tutorials/uml/",
        note: "تعلم نمذجة الأنظمة باستخدام UML وتحويل المتطلبات إلى مخططات تساعد فرق الأعمال والتطوير على فهم الحل.",
      },
      {
        id: "knowledge-18",
        title: "Coursera – Business Analysis Courses",
        url: "https://www.coursera.org/search?query=business%20analysis",
        note: "دورات في تحليل الأعمال وإدارة المتطلبات وتحليل العمليات والتفكير التحليلي وتحليل البيانات.",
      },
      {
        id: "knowledge-19",
        title: "LinkedIn Learning – Business Analysis",
        url: "https://www.linkedin.com/learning/topics/business-analysis",
        note: "مسارات تعليمية لتطوير مهارات Business Analyst في جمع المتطلبات والتوثيق وتحليل العمليات والتواصل وإدارة المشاريع.",
      },
      {
        id: "knowledge-20",
        title: "Harvard Business Review",
        url: "https://hbr.org/",
        note: "تطوير الفهم التجاري والاستراتيجي، وتحليل المشكلات التنظيمية، ودعم القرارات المبنية على البيانات، وفهم نماذج الأعمال.",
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
          title: "Business Requirements Analysis",
          year: null,
          url: "",
          note: "فهم أهداف المؤسسة والمشكلة التجارية وتحديد النتائج المطلوبة قبل اقتراح أي حل تقني، مع التمييز بين المشكلة الحقيقية والحل الذي يطلبه العميل.",
        },
        {
          id: "before-2",
          title: "Stakeholder Analysis",
          year: null,
          url: "",
          note: "تحديد أصحاب المصلحة وتحليل مسؤولياتهم واحتياجاتهم وتأثيرهم على المشروع، ومعرفة من يملك القرار ومن يستخدم النظام ومن يتأثر بالتغيير.",
        },
        {
          id: "before-3",
          title: "Requirements Elicitation",
          year: null,
          url: "",
          note: "جمع المتطلبات من خلال المقابلات وورش العمل والاستبيانات والملاحظة وتحليل المستندات والأنظمة الحالية.",
        },
        {
          id: "before-4",
          title: "Business Process Analysis",
          year: null,
          url: "",
          note: "تحليل خطوات العمل الحالية وتحديد التكرار والتأخير والأخطاء والأنشطة غير الضرورية ونقاط الاختناق داخل العمليات.",
        },
        {
          id: "before-5",
          title: "As-Is / To-Be Process Mapping",
          year: null,
          url: "",
          note: "توثيق العملية الحالية As-Is وتصميم العملية المستقبلية To-Be لتوضيح التغييرات المطلوبة وكيفية تحسين سير العمل.",
        },
        {
          id: "before-6",
          title: "Gap Analysis",
          year: null,
          url: "",
          note: "مقارنة الوضع الحالي بالوضع المستهدف وتحديد الفجوات في العمليات والأنظمة والبيانات والقدرات اللازمة للوصول إلى النتيجة المطلوبة.",
        },
        {
          id: "before-7",
          title: "Root Cause Analysis",
          year: null,
          url: "",
          note: "استخدام 5 Whys وFishbone Diagram للوصول إلى السبب الجذري للمشكلة بدلًا من اقتراح حلول تعالج الأعراض فقط.",
        },
        {
          id: "before-8",
          title: "Business Process Model and Notation (BPMN)",
          year: 2004,
          url: "https://www.omg.org/bpmn/",
          note: "لغة معيارية لرسم العمليات التجارية باستخدام Events وActivities وGateways وPools وLanes لتوضيح تدفق العمل والمسؤوليات والقرارات.",
        },
        {
          id: "before-9",
          title: "Unified Modeling Language (UML)",
          year: 1997,
          url: "https://www.omg.org/spec/UML/",
          note: "نمذجة الأنظمة وتوضيح التفاعلات والسلوك والبنية باستخدام Use Case وActivity وSequence وClass Diagrams عند تحليل الأنظمة التقنية.",
        },
        {
          id: "before-10",
          title: "Functional Requirements Specification",
          year: null,
          url: "",
          note: "تحديد ما يجب أن يفعله النظام من وظائف وسلوكيات، مثل تسجيل الدخول وإدارة المستخدمين وإتمام الطلبات وإصدار التقارير.",
        },
        {
          id: "before-11",
          title: "Non-Functional Requirements Analysis",
          year: null,
          url: "",
          note: "تحديد متطلبات الجودة والأداء والأمان وقابلية التوسع والتوافر وسهولة الاستخدام والتوافق مع الأنظمة الأخرى.",
        },
        {
          id: "before-12",
          title: "Business Requirements Document (BRD)",
          year: null,
          url: "",
          note: "توثيق المشكلة والأهداف والنطاق وأصحاب المصلحة والاحتياجات التجارية والقيود ومعايير النجاح في وثيقة مرجعية للمشروع.",
        },
        {
          id: "before-13",
          title: "Functional Requirements Document (FRD)",
          year: null,
          url: "",
          note: "توثيق الوظائف المطلوبة وسيناريوهات الاستخدام وقواعد العمل والمدخلات والمخرجات وسلوك النظام المتوقع.",
        },
        {
          id: "before-14",
          title: "User Stories & Acceptance Criteria",
          year: null,
          url: "",
          note: "تحويل احتياجات المستخدمين إلى User Stories بصيغة As a / I want / So that، وتحديد Acceptance Criteria التي توضح متى تعتبر المتطلبات مكتملة.",
        },
        {
          id: "before-15",
          title: "Use Case Analysis",
          year: null,
          url: "",
          note: "تحديد Actors والسيناريوهات التي يتفاعل من خلالها المستخدمون مع النظام، وتوثيق المسارات الأساسية والبديلة وحالات الخطأ.",
        },
        {
          id: "before-16",
          title: "Data Flow Diagram (DFD)",
          year: null,
          url: "",
          note: "توضيح كيفية انتقال البيانات بين المستخدمين والعمليات وقواعد البيانات والأنظمة الخارجية، وتحديد مصادر البيانات ومخرجاتها.",
        },
        {
          id: "before-17",
          title: "Data Dictionary & Data Mapping",
          year: null,
          url: "",
          note: "تعريف عناصر البيانات وخصائصها ومصادرها وعلاقاتها، وتحديد كيفية تحويل البيانات وربطها عند التكامل أو نقل البيانات بين الأنظمة.",
        },
        {
          id: "before-18",
          title: "Requirements Traceability Matrix (RTM)",
          year: null,
          url: "",
          note: "ربط كل متطلب بمصدره وتصميمه ومهمة تنفيذه وحالات اختباره، للتأكد من عدم فقدان المتطلبات أثناء مراحل المشروع.",
        },
        {
          id: "before-19",
          title: "MoSCoW Prioritization",
          year: null,
          url: "",
          note: "ترتيب المتطلبات إلى Must Have وShould Have وCould Have وWon't Have لتحديد الأولويات وإدارة نطاق المشروع.",
        },
        {
          id: "before-20",
          title: "Agile Business Analysis",
          year: null,
          url: "",
          note: "تحليل المتطلبات بشكل تدريجي بالتعاون مع فريق المنتج والتطوير، وتحسين الـ Backlog وتوضيح User Stories خلال دورات العمل.",
        },
        {
          id: "before-21",
          title: "Customer Journey Mapping",
          year: null,
          url: "",
          note: "تحليل رحلة العميل عبر نقاط التواصل المختلفة، وتحديد احتياجاته ومشكلاته ومواطن الاحتكاك وفرص تحسين التجربة.",
        },
        {
          id: "before-22",
          title: "Feasibility Analysis",
          year: null,
          url: "",
          note: "تقييم الجدوى التقنية والتشغيلية والمالية والزمنية للحلول المقترحة قبل اعتمادها، وتحديد القيود والاعتماديات والمخاطر.",
        },
        {
          id: "before-23",
          title: "Business Case & ROI Analysis",
          year: null,
          url: "",
          note: "توضيح مبررات الاستثمار في الحل من خلال التكاليف والمنافع المتوقعة والعائد على الاستثمار وفترة استرداد التكلفة.",
        },
        {
          id: "before-24",
          title: "KPI & Performance Analysis",
          year: null,
          url: "",
          note: "تحديد مؤشرات الأداء المرتبطة بأهداف الأعمال، مثل Conversion Rate وCustomer Retention وRevenue Growth وProcess Cycle Time وError Rate.",
        },
        {
          id: "before-25",
          title: "Business Analyst Professional Practice",
          year: null,
          url: "",
          note: "إدارة ورش العمل والاجتماعات والتفاوض حول المتطلبات وإدارة التغييرات والتواصل بين أصحاب المصلحة والفرق التقنية ومتابعة اعتماد المخرجات.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/en-us/microsoft-365/word",
          note: "إعداد وثائق BRD وBusiness Requirements وFunctional Specifications ومحاضر الاجتماعات والتقارير.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل البيانات التجارية وتنظيفها واستخدام المعادلات وPivotTables وإعداد التقارير ومتابعة مؤشرات الأداء.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "عرض نتائج التحليل والعمليات الحالية والمقترحة والمتطلبات والتوصيات أمام الإدارة وأصحاب المصلحة.",
        },
        {
          id: "tool-4",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "رسم Business Process Diagrams وFlowcharts وSystem Diagrams وتوثيق العمليات وتدفقات العمل.",
        },
        {
          id: "tool-5",
          title: "Enterprise Architect",
          year: 2000,
          url: "https://sparxsystems.com/products/ea/",
          note: "نمذجة الأنظمة والعمليات باستخدام UML وBPMN وإدارة العلاقات بين المتطلبات والتصميمات.",
        },
        {
          id: "tool-6",
          title: "Atlassian Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة المتطلبات والمهام وUser Stories وBacklogs ومتابعة تنفيذ المتطلبات مع فرق Agile.",
        },
        {
          id: "tool-7",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "كتابة BRD وFRD وMeeting Notes وFunctional Specifications وتنظيم المعرفة والقرارات الخاصة بالمشروع.",
        },
        {
          id: "tool-8",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "تنظيم المتطلبات وتحليل البيانات ومتابعة مؤشرات الأداء والتعاون على جداول مشتركة.",
        },
        {
          id: "tool-9",
          title: "Google Forms",
          year: 2008,
          url: "https://workspace.google.com/products/forms/",
          note: "جمع البيانات والملاحظات من المستخدمين وأصحاب المصلحة من خلال الاستبيانات والنماذج.",
        },
        {
          id: "tool-10",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "تنظيم المهام والمتطلبات ومتابعة تقدم العمل باستخدام Boards وLists وCards.",
        },
        {
          id: "tool-11",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "تنفيذ مقابلات المستخدمين واجتماعات جمع المتطلبات وورش العمل عن بُعد وتسجيل الملاحظات عند السماح بذلك.",
        },
        {
          id: "tool-12",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "إدارة ورش العمل وجمع الأفكار ورسم Customer Journey وProcess Maps وتنظيم جلسات اكتشاف المتطلبات.",
        },
        {
          id: "tool-13",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "إنشاء مخططات العمليات وData Flow Diagrams وUse Case Diagrams والتعاون مع أصحاب المصلحة في مراجعتها.",
        },
        {
          id: "tool-14",
          title: "Draw.io",
          year: 2011,
          url: "https://www.drawio.com/",
          note: "رسم مخططات الأنظمة والعمليات وWorkflows وArchitecture Diagrams باستخدام أداة مرنة.",
        },
        {
          id: "tool-15",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "استكشاف البيانات وتحويلها إلى Visualizations وتقارير تساعد على توصيل النتائج والرؤى التجارية.",
        },
        {
          id: "tool-16",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "التعامل مع قواعد البيانات وكتابة SQL Queries لاستخراج البيانات والتحقق منها وتحليلها حسب احتياجات الأعمال.",
        },
        {
          id: "tool-17",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "الاتصال بقواعد بيانات مختلفة واستعراض الجداول وتنفيذ SQL Queries وفهم العلاقات بين البيانات.",
        },
        {
          id: "tool-18",
          title: "Bizagi Modeler",
          year: 2007,
          url: "https://www.bizagi.com/en/platform/modeler",
          note: "نمذجة وتوثيق العمليات التجارية باستخدام BPMN، وتحليل الوضع الحالي وتصميم العمليات المستقبلية.",
        },
        {
          id: "tool-19",
          title: "Camunda Modeler",
          year: 2013,
          url: "https://camunda.com/platform/modeler/",
          note: "رسم BPMN وDMN لفهم العمليات وقواعد اتخاذ القرار، مع إمكانية إعداد نماذج أكثر قربًا من التنفيذ التقني.",
        },
        {
          id: "tool-20",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل البيانات وإنشاء Dashboards وتقارير تفاعلية تساعد الإدارة على فهم الأداء واكتشاف الاتجاهات والمشكلات.",
        },
        {
          id: "tool-21",
          title: "Azure DevOps",
          year: 2015,
          url: "https://azure.microsoft.com/en-us/products/devops",
          note: "إدارة Requirements وWork Items وBacklogs وتتبع تنفيذ المتطلبات والتعاون مع فرق التطوير والاختبار.",
        },
        {
          id: "tool-22",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "استكشاف APIs واختبار Requests وResponses وفهم التكاملات بين الأنظمة والتحقق من متطلبات الربط.",
        },
        {
          id: "tool-23",
          title: "Swagger Editor",
          year: 2015,
          url: "https://editor.swagger.io/",
          note: "قراءة وتحرير مواصفات OpenAPI وفهم Endpoints وParameters وResponses عند تحليل متطلبات التكامل.",
        },
        {
          id: "tool-24",
          title: "Balsamiq",
          year: 2008,
          url: "https://balsamiq.com/",
          note: "إنشاء Low-Fidelity Wireframes لتوضيح متطلبات الواجهات وتدفقات المستخدم قبل التصميم التفصيلي.",
        },
        {
          id: "tool-25",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "مراجعة واجهات المستخدم وتصميم نماذج أولية وتوضيح متطلبات الشاشات والتفاعلات بالتعاون مع فرق التصميم.",
        },
        {
          id: "tool-26",
          title: "Axure RP",
          year: 2003,
          url: "https://www.axure.com/",
          note: "إنشاء Prototypes تفاعلية وتوضيح سلوك الأنظمة والتفاعلات المعقدة للتحقق من المتطلبات الوظيفية.",
        },
        {
          id: "tool-27",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل سلوك المستخدمين وأداء المواقع والتطبيقات، ودراسة مؤشرات الاستخدام والتحويل لدعم قرارات تحسين الأعمال الرقمية.",
        },
        {
          id: "tool-28",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "إدارة الاجتماعات وورش العمل والتواصل مع أصحاب المصلحة ومشاركة المستندات ومتابعة القرارات.",
        },
        {
          id: "tool-29",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم ملاحظات الاجتماعات وقرارات المشروع وقواعد المعرفة وقوالب التوثيق وقوائم المتطلبات.",
        },
        {
          id: "tool-30",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "تنظيم قواعد بيانات بسيطة للمتطلبات والعمليات والمهام ومتابعة المعلومات بين فرق العمل.",
        },
        {
          id: "tool-31",
          title: "Mural",
          year: 2011,
          url: "https://www.mural.co/",
          note: "إدارة جلسات التعاون وورش العمل وBrainstorming وProcess Mapping وجمع ملاحظات أصحاب المصلحة.",
        },
        {
          id: "tool-32",
          title: "SurveyMonkey",
          year: 1999,
          url: "https://www.surveymonkey.com/",
          note: "إعداد الاستبيانات وجمع آراء العملاء والمستخدمين وتحليل النتائج الكمية لدعم قرارات الأعمال.",
        },
        {
          id: "tool-33",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "متابعة Issues وDocumentation والتعاون مع فرق التطوير وفهم طريقة إدارة التغييرات البرمجية عند العمل في مشاريع تقنية.",
        },
        {
          id: "tool-34",
          title: "Microsoft Power Automate",
          year: 2016,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
          note: "فهم وأتمتة العمليات المتكررة وتحليل فرص تحسين سير العمل وتقليل التدخل اليدوي.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل مقابلات أصحاب المصلحة، واستخراج المتطلبات من الملاحظات، وصياغة User Stories وAcceptance Criteria، وتلخيص المستندات واكتشاف الأسئلة الناقصة.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تحليل ملفات Excel، وتلخيص اجتماعات Teams، وإعداد وثائق Word وعروض PowerPoint، واستخراج القرارات والإجراءات المطلوبة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل وثائق BRD وFRD الطويلة، ومراجعة التناقضات بين المتطلبات، واستخراج Business Rules وتلخيص المستندات المعقدة.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المستندات وجمع المعلومات وتنظيم نتائج الأبحاث وتلخيص ملاحظات الاجتماعات وصياغة مسودات المتطلبات.",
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
        title: "Business Problem Identification",
        note: "اختر شركة تعاني من مشكلة مثل انخفاض المبيعات أو تأخر تنفيذ الطلبات. حلل الأعراض وحدد المشكلة التجارية الأساسية، وافصل بين المشكلة الحقيقية والافتراضات والأسباب المحتملة.",
      },
      {
        id: "practice-2",
        title: "Business Case Development",
        note: "اكتب Business Case لمشروع تطوير نظام حجز أو أتمتة خدمة عملاء. حدد المشكلة والفرصة التجارية والأهداف المتوقعة والتكاليف والمنافع والمخاطر والبدائل المتاحة.",
      },
      {
        id: "practice-3",
        title: "Stakeholder Identification",
        note: "في مشروع تطوير نظام لإدارة المبيعات، حدد جميع أصحاب المصلحة مثل مدير المبيعات والمحاسب والعميل وفريق الدعم والمطورين. صنف احتياجاتهم ومستوى تأثيرهم واهتمامهم بالمشروع.",
      },
      {
        id: "practice-4",
        title: "Stakeholder Mapping",
        note: "أنشئ Power-Interest Grid لتصنيف أصحاب المصلحة حسب مستوى التأثير والاهتمام، ثم حدد طريقة التواصل المناسبة مع كل فئة وخطة إشراكهم في اتخاذ القرارات.",
      },
      {
        id: "practice-5",
        title: "Requirements Elicitation Interview",
        note: "نفذ مقابلة افتراضية مع مدير شركة يريد تطوير نظام لإدارة الموظفين. جهز أسئلة مفتوحة لفهم العمليات الحالية والمشكلات والاحتياجات والقيود والنتائج المطلوبة.",
      },
      {
        id: "practice-6",
        title: "Requirements Workshop",
        note: "صمم ورشة عمل تجمع ممثلين من المبيعات والعمليات والحسابات لتحديد متطلبات نظام جديد. أدر النقاش وسجل نقاط الاتفاق والاختلاف والقرارات والأسئلة المفتوحة.",
      },
      {
        id: "practice-7",
        title: "Questionnaire Design",
        note: "أنشئ استبيانًا لموظفي خدمة العملاء لمعرفة المشكلات التي تواجههم في النظام الحالي. استخدم أسئلة كمية ونوعية وتجنب الأسئلة الموجهة التي تؤثر على الإجابات.",
      },
      {
        id: "practice-8",
        title: "Current State Analysis — AS-IS",
        note: "حلل عملية استقبال طلبات العملاء في شركة تجارة إلكترونية. وثق الخطوات الحالية والمسؤول عن كل خطوة والأنظمة المستخدمة ونقاط الانتظار والأخطاء المتكررة.",
      },
      {
        id: "practice-9",
        title: "Future State Design — TO-BE",
        note: "اعتمادًا على تحليل AS-IS، صمم عملية مستقبلية تقلل الإدخال اليدوي وتسرع معالجة الطلبات. وضح التغييرات المقترحة والمسؤوليات والأنظمة المطلوبة.",
      },
      {
        id: "practice-10",
        title: "Business Process Mapping",
        note: "ارسم عملية الموافقة على طلب إجازة موظف باستخدام BPMN. حدد Start Event وTasks وGateways وEnd Event والمسارات المختلفة في حالة الموافقة أو الرفض.",
      },
      {
        id: "practice-11",
        title: "Gap Analysis",
        note: "قارن بين الوضع الحالي والمستقبلي لنظام إدارة المخزون. حدد الفجوات في العمليات والبيانات والتقنيات والصلاحيات والمهارات، ثم اقترح إجراءات لسد كل فجوة.",
      },
      {
        id: "practice-12",
        title: "Business Requirements Document — BRD",
        note: "أنشئ BRD لمشروع تطوير منصة إلكترونية لحجز المواعيد. اكتب خلفية المشروع وأهدافه ونطاقه وأصحاب المصلحة والاحتياجات التجارية والمتطلبات والقيود والافتراضات ومعايير النجاح.",
      },
      {
        id: "practice-13",
        title: "Functional Requirements Specification",
        note: "حول احتياج شركة لإدارة العملاء إلى Functional Requirements واضحة، مثل إنشاء عميل وتعديل بياناته والبحث عنه وتسجيل التفاعلات وتحديد صلاحيات الوصول.",
      },
      {
        id: "practice-14",
        title: "Non-Functional Requirements",
        note: "حدد المتطلبات غير الوظيفية لنظام بنكي أو منصة تجارة إلكترونية، مثل الأداء والأمان والتوافر وقابلية التوسع وسهولة الاستخدام والتوافق. اكتبها بصياغة قابلة للقياس والاختبار.",
      },
      {
        id: "practice-15",
        title: "Requirements Prioritization",
        note: "لديك 25 متطلبًا لمنصة تعليمية وميزانية محدودة. استخدم MoSCoW لتصنيفها إلى Must Have وShould Have وCould Have وWon't Have، مع توضيح مبررات الأولويات.",
      },
      {
        id: "practice-16",
        title: "User Story Writing",
        note: "حول متطلبات تطبيق توصيل الطعام إلى User Stories بصيغة As a user, I want, so that. تأكد من أن كل قصة تعبر عن مستخدم محدد واحتياج وقيمة واضحة.",
      },
      {
        id: "practice-17",
        title: "Acceptance Criteria Definition",
        note: "اكتب Acceptance Criteria لميزة استعادة كلمة المرور باستخدام Given-When-Then. غطِّ الحالات الطبيعية والحالات الاستثنائية ورسائل الخطأ وشروط الأمان.",
      },
      {
        id: "practice-18",
        title: "Use Case Modeling",
        note: "أنشئ Use Case Diagram لنظام إدارة عيادة. حدد Actors مثل المريض والطبيب والاستقبال والمدير، ثم حدد حالات الاستخدام والعلاقات بينها.",
      },
      {
        id: "practice-19",
        title: "Activity Diagram",
        note: "ارسم Activity Diagram لعملية شراء منتج من متجر إلكتروني، من اختيار المنتج وحتى تأكيد الطلب، مع توضيح قرارات الدفع وتوفر المخزون وفشل العملية.",
      },
      {
        id: "practice-20",
        title: "Data Flow Diagram",
        note: "أنشئ DFD لنظام تسجيل العملاء والطلبات. حدد External Entities وProcesses وData Stores وData Flows، ثم اشرح كيف تنتقل البيانات بين أجزاء النظام.",
      },
      {
        id: "practice-21",
        title: "Data Dictionary Creation",
        note: "أنشئ Data Dictionary لقاعدة بيانات إدارة الطلبات. حدد اسم كل حقل ونوعه وطوله وهل هو إلزامي والقيم المسموح بها والعلاقات والقيود المرتبطة به.",
      },
      {
        id: "practice-22",
        title: "Business Rules Documentation",
        note: "استخرج قواعد العمل لنظام خصومات متجر إلكتروني. وثق شروط الخصم والحد الأدنى للطلب وتعارض الكوبونات وصلاحية العرض واستثناءات المنتجات.",
      },
      {
        id: "practice-23",
        title: "Requirements Traceability Matrix",
        note: "أنشئ RTM تربط كل Business Requirement بالـFunctional Requirement والـUser Story وحالة الاختبار المرتبطة به، لتتبع تنفيذ المتطلبات والتحقق من عدم فقد أي منها.",
      },
      {
        id: "practice-24",
        title: "Requirements Validation",
        note: "راجع مجموعة متطلبات لنظام توصيل واكتشف المتطلبات الغامضة أو المتعارضة أو غير القابلة للاختبار. أعد صياغتها واعرضها على أصحاب المصلحة لاعتمادها.",
      },
      {
        id: "practice-25",
        title: "SQL Business Data Analysis",
        note: "استخدم قاعدة بيانات مبيعات تدريبية لكتابة SQL Queries تحسب الإيرادات ومتوسط قيمة الطلب وأفضل المنتجات والعملاء النشطين. استخرج ملاحظات تجارية من النتائج.",
      },
      {
        id: "practice-26",
        title: "KPI Definition",
        note: "حدد مؤشرات أداء لعملية خدمة العملاء مثل First Response Time وResolution Time وFirst Contact Resolution وCustomer Satisfaction. اكتب تعريف كل مؤشر وطريقة حسابه ومصدر بياناته.",
      },
      {
        id: "practice-27",
        title: "Dashboard Requirements",
        note: "اجتمع مع مدير العمليات لتحديد احتياجات لوحة معلومات تنفيذية. حدد المستخدمين ومؤشرات الأداء والفلاتر ومستوى التفاصيل وتكرار تحديث البيانات، ثم صمم نموذجًا أوليًا باستخدام Power BI.",
      },
      {
        id: "practice-28",
        title: "Impact Analysis",
        note: "طلب العميل إضافة خطوة موافقة جديدة إلى عملية إصدار الفواتير. حلل تأثير التغيير على العمليات الحالية والأنظمة والتكاملات والصلاحيات والتقارير والاختبارات والجدول الزمني.",
      },
      {
        id: "practice-29",
        title: "Change Request Assessment",
        note: "استقبل Change Request لإضافة خاصية جديدة بعد اعتماد المتطلبات. سجل الطلب وحدد سببه وقيمته وتأثيره على النطاق والتكلفة والوقت والمخاطر، ثم قدم توصية للجهة المسؤولة.",
      },
      {
        id: "practice-30",
        title: "API Requirements Analysis",
        note: "حلل احتياج متجر إلكتروني للربط مع بوابة دفع. راجع API Documentation وحدد Endpoints والبيانات المطلوبة وAuthentication وError Responses وسيناريوهات نجاح وفشل الدفع.",
      },
      {
        id: "practice-31",
        title: "UAT Scenario Preparation",
        note: "جهز UAT Scenarios لنظام حجز مواعيد تشمل إنشاء الحجز وتعديله وإلغاؤه والتعارض بين المواعيد وفشل الدفع. اربط كل سيناريو بمتطلب ومعيار قبول واضح.",
      },
      {
        id: "practice-32",
        title: "End-to-End Business Analysis Simulation",
        note: "نفذ مشروعًا متكاملًا لتحليل احتياجات شركة تريد استبدال نظام إدارة الطلبات. ابدأ باكتشاف المشكلة وأصحاب المصلحة، ثم AS-IS وTO-BE وBRD وFunctional Requirements وBPMN وUser Stories وRTM وUAT، وانتهِ بعرض توصياتك على الإدارة.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unclear Business Requirements",
        note: "المشكلة: العميل يطلب نظامًا أسرع وأسهل دون تحديد المقصود. التشخيص: اكتشف المهام التي تستغرق وقتًا والأشخاص المتأثرين ومؤشرات الأداء الحالية. الحل: حوّل الطلب العام إلى احتياجات محددة ومتطلبات قابلة للقياس والاختبار.",
      },
      {
        id: "troubleshooting-2",
        title: "Conflicting Stakeholder Requirements",
        note: "المشكلة: مدير المبيعات يريد صلاحيات واسعة بينما قسم الحسابات يريد قيودًا صارمة. التشخيص: افصل أهداف كل طرف والمخاطر التي يحاول تجنبها. الحل: وثق التعارض واعرض البدائل وتأثيراتها، ثم صعّد القرار إلى صاحب الصلاحية.",
      },
      {
        id: "troubleshooting-3",
        title: "Stakeholders Cannot Explain Their Needs",
        note: "المشكلة: المستخدم يصف الحل الذي يتخيله لكنه لا يستطيع توضيح المشكلة الأصلية. التشخيص: اسأله عن آخر مرة واجه فيها المشكلة والخطوات التي اتبعها والنتيجة التي كان يريدها. الحل: استخدم أمثلة واقعية وملاحظة العمل وProcess Mapping لاستخراج الاحتياج الحقيقي.",
      },
      {
        id: "troubleshooting-4",
        title: "Frequent Requirement Changes",
        note: "المشكلة: المتطلبات تتغير باستمرار أثناء التطوير. التشخيص: حدد هل السبب اكتشاف احتياجات جديدة أم غياب اعتماد المتطلبات أم تغير في السوق. الحل: استخدم Change Control أو Backlog Refinement حسب منهجية المشروع، مع تقييم تأثير كل تغيير.",
      },
      {
        id: "troubleshooting-5",
        title: "Scope Creep",
        note: "المشكلة: إضافة خصائص جديدة تدريجيًا دون تعديل النطاق أو الميزانية أو الجدول الزمني. التشخيص: قارن الطلبات الجديدة بالنطاق المعتمد. الحل: وثق كل إضافة كطلب تغيير، وحدد أثرها قبل الموافقة عليها.",
      },
      {
        id: "troubleshooting-6",
        title: "Missing Requirements",
        note: "المشكلة: اكتشاف احتياج مهم بعد بدء التنفيذ مثل صلاحيات المستخدمين أو حالات الإلغاء. التشخيص: راجع Use Cases وBusiness Rules والسيناريوهات الاستثنائية. الحل: نفذ جلسة مراجعة تغطي المسارات الطبيعية والاستثنائية والقيود والاعتماديات.",
      },
      {
        id: "troubleshooting-7",
        title: "Ambiguous Requirement Statements",
        note: "المشكلة: متطلبات مثل يجب أن يكون النظام سريعًا أو سهل الاستخدام. التشخيص: حدد الكلمات غير القابلة للقياس. الحل: استبدلها بمعايير واضحة مثل زمن استجابة محدد أو خطوات استخدام محددة بعد الاتفاق مع أصحاب المصلحة.",
      },
      {
        id: "troubleshooting-8",
        title: "Duplicate Requirements",
        note: "المشكلة: تكرار نفس المتطلب بصياغات مختلفة في عدة مستندات أو طلبات. التشخيص: راجع IDs والمصادر والعلاقات بين المتطلبات. الحل: أنشئ مصدرًا موحدًا للحقيقة واربط المتطلبات المكررة بدلًا من الاحتفاظ بنسخ متعارضة.",
      },
      {
        id: "troubleshooting-9",
        title: "Unrealistic Business Expectations",
        note: "المشكلة: الإدارة تتوقع زيادة الإيرادات بمجرد إطلاق النظام. التشخيص: افصل بين مخرجات الحل والنتائج التجارية والعوامل الخارجية المؤثرة. الحل: حدد مؤشرات نجاح قابلة للقياس وافتراضات واضحة ومسؤوليات كل فريق.",
      },
      {
        id: "troubleshooting-10",
        title: "Low Stakeholder Engagement",
        note: "المشكلة: أصحاب المصلحة لا يحضرون الاجتماعات أو يتأخرون في مراجعة المستندات. التشخيص: حدد سبب عدم المشاركة وتأثيره على القرارات. الحل: استخدم اجتماعات قصيرة ومحددة وجدول اعتماد واضح، وصعّد العوائق المؤثرة على المشروع.",
      },
      {
        id: "troubleshooting-11",
        title: "Unapproved Requirements",
        note: "المشكلة: فريق التطوير يبدأ تنفيذ متطلبات لم يعتمدها العميل أو صاحب القرار. التشخيص: راجع حالة الموافقة وسجل القرارات. الحل: حدد Approval Workflow واضحًا ولا تعتبر المسودة أو النقاش موافقة رسمية.",
      },
      {
        id: "troubleshooting-12",
        title: "Incomplete AS-IS Process",
        note: "المشكلة: رسم العملية الحالية لا يعكس ما يحدث فعليًا في الأقسام. التشخيص: قارن الوثائق بالملاحظة والمقابلات وعينات المعاملات. الحل: تحقق من المسارات البديلة والاستثناءات والأنشطة غير الرسمية واعتمد العملية مع أصحابها.",
      },
      {
        id: "troubleshooting-13",
        title: "Incorrect TO-BE Process Design",
        note: "المشكلة: العملية المستقبلية تبدو منظمة على الورق لكنها غير قابلة للتطبيق. التشخيص: تحقق من الموارد والصلاحيات والتقنيات والقيود التشغيلية. الحل: اختبر التصميم مع المستخدمين والفرق المعنية قبل اعتماده.",
      },
      {
        id: "troubleshooting-14",
        title: "BPMN Diagram Confusion",
        note: "المشكلة: أصحاب المصلحة لا يستطيعون فهم مخطط العملية أو تفسير الرموز. التشخيص: راجع مستوى التفاصيل وتوزيع المسؤوليات واستخدام Events وGateways. الحل: بسّط المخطط واستخدم Pools وLanes بوضوح واشرح السيناريوهات المهمة.",
      },
      {
        id: "troubleshooting-15",
        title: "Poorly Written User Stories",
        note: "المشكلة: User Stories تصف مهام تقنية بدلًا من احتياجات المستخدم. التشخيص: تحقق من وجود مستخدم واحتياج وقيمة واضحة. الحل: أعد كتابتها من منظور المستخدم وأضف Acceptance Criteria قابلة للتحقق.",
      },
      {
        id: "troubleshooting-16",
        title: "Incomplete Acceptance Criteria",
        note: "المشكلة: المطور والـTester يختلفان في تحديد متى تعتبر الخاصية مكتملة. التشخيص: ابحث عن الحالات الناقصة والحدود ورسائل الخطأ. الحل: اكتب سيناريوهات Given-When-Then تغطي النجاح والفشل والحالات الاستثنائية.",
      },
      {
        id: "troubleshooting-17",
        title: "Functional and Non-Functional Requirements Confusion",
        note: "المشكلة: خلط متطلبات الوظائف مثل إنشاء طلب بمتطلبات الجودة مثل الأداء والأمان. التشخيص: صنف المتطلبات حسب طبيعتها. الحل: افصل Functional Requirements عن Non-Functional Requirements واربط كلًا منها بمعيار تحقق مناسب.",
      },
      {
        id: "troubleshooting-18",
        title: "Missing Business Rules",
        note: "المشكلة: النظام ينفذ العمليات بطريقة تختلف عن سياسات الشركة. التشخيص: استخرج شروط الموافقة والحدود والاستثناءات والصلاحيات من أصحاب العمليات. الحل: وثق Business Rules بصورة مستقلة واربطها بالمتطلبات المتأثرة.",
      },
      {
        id: "troubleshooting-19",
        title: "Requirements Traceability Gaps",
        note: "المشكلة: لا يمكن معرفة هل تم تنفيذ كل متطلب أو اختباره. التشخيص: راجع روابط BRD وUser Stories وTest Cases. الحل: حدث Requirements Traceability Matrix وحدد المتطلبات التي لا تملك تصميمًا أو تنفيذًا أو اختبارًا مرتبطًا.",
      },
      {
        id: "troubleshooting-20",
        title: "Unrealistic Requirement Prioritization",
        note: "المشكلة: جميع الأقسام تصنف طلباتها على أنها Must Have. التشخيص: قارن القيمة التجارية والمخاطر والاعتماديات والتكلفة. الحل: استخدم MoSCoW أو Value vs Effort بمشاركة أصحاب القرار، ولا تجعل الأولوية مبنية على قوة صوت صاحب الطلب.",
      },
      {
        id: "troubleshooting-21",
        title: "Data Inconsistency",
        note: "المشكلة: تقارير المبيعات تعرض أرقامًا مختلفة عن نظام الحسابات. التشخيص: تحقق من مصادر البيانات وتعريف الإيرادات والفترات الزمنية وعمليات التحديث والتصفية. الحل: اتفق على تعريف موحد للمؤشرات ومصدر معتمد للبيانات.",
      },
      {
        id: "troubleshooting-22",
        title: "Incorrect KPI Definition",
        note: "المشكلة: كل قسم يحسب معدل التحويل بطريقة مختلفة. التشخيص: راجع البسط والمقام والفترة الزمنية ونطاق البيانات. الحل: أنشئ KPI Dictionary يحدد اسم المؤشر وتعريفه وطريقة حسابه ومصدره ومالكه.",
      },
      {
        id: "troubleshooting-23",
        title: "SQL Query Returns Unexpected Results",
        note: "المشكلة: نتائج الاستعلام لا تتوافق مع الأرقام المعروفة لدى الشركة. التشخيص: افحص JOINs وNULLs والتكرارات والفلاتر والتواريخ ومستوى تجميع البيانات. الحل: اختبر الاستعلام على عينة معروفة وقارن النتائج بمصدر موثوق قبل بناء الاستنتاجات.",
      },
      {
        id: "troubleshooting-24",
        title: "API Integration Requirements Missing",
        note: "المشكلة: فريق التطوير لا يعرف تفاصيل التكامل المطلوب مع نظام خارجي. التشخيص: راجع Endpoints وAuthentication وRequest/Response وError Codes وحدود الاستخدام. الحل: وثق API Requirements وسيناريوهات النجاح والفشل والاعتماديات.",
      },
      {
        id: "troubleshooting-25",
        title: "System Integration Data Mapping Errors",
        note: "المشكلة: بيانات العميل تصل إلى النظام الآخر بحقول غير صحيحة أو ناقصة. التشخيص: قارن أسماء الحقول وأنواعها وقواعد التحويل والقيم الإلزامية. الحل: أنشئ Data Mapping Document واتفق مع الفريقين على قواعد التحقق والتحويل.",
      },
      {
        id: "troubleshooting-26",
        title: "Technical Team Misunderstands Requirements",
        note: "المشكلة: المطورون ينفذون حلًا مختلفًا عما قصده أصحاب الأعمال. التشخيص: راجع صياغة المتطلبات والأمثلة والرسوم ومعايير القبول. الحل: نفذ جلسة Clarification وحدث التوثيق وأكد فهم الفريق قبل استكمال التنفيذ.",
      },
      {
        id: "troubleshooting-27",
        title: "Business and Technical Teams Disagreement",
        note: "المشكلة: فريق الأعمال يريد خصائص لا يمكن تنفيذها ضمن القيود التقنية الحالية. التشخيص: حدد القيود والخيارات والآثار التجارية لكل بديل. الحل: نظم جلسة تقييم مشتركة وقدم Trade-off Analysis يساعد صاحب القرار على الاختيار.",
      },
      {
        id: "troubleshooting-28",
        title: "UAT Failure",
        note: "المشكلة: المستخدمون يرفضون النظام خلال User Acceptance Testing. التشخيص: حدد هل السبب عيب برمجي أم متطلب مفقود أم سوء فهم أم تغيير في طريقة العمل. الحل: صنف الملاحظات حسب السبب والأولوية، واربط كل مشكلة بالمتطلب المسؤول عنها.",
      },
      {
        id: "troubleshooting-29",
        title: "Solution Does Not Deliver Business Value",
        note: "المشكلة: النظام يعمل كما هو موثق لكنه لا يحل المشكلة التجارية. التشخيص: راجع Business Objectives وSuccess Metrics وافتراضات التحليل الأولية. الحل: قارن النتائج الفعلية بالمستهدفات وحدد هل الخلل في فهم المشكلة أم تصميم الحل أم طريقة تطبيقه.",
      },
      {
        id: "troubleshooting-30",
        title: "Business Analysis Documentation Outdated",
        note: "المشكلة: المستندات لا تعكس آخر القرارات والتغييرات التي حدثت أثناء المشروع. التشخيص: راجع Version History وChange Log ومصادر المتطلبات. الحل: حدد Document Owner وآلية تحديث ومراجعة واضحة، واربط التعديلات بالقرارات المعتمدة.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Business Analyst
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Project Objectives",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يبدأ يومه بمراجعة أهداف المشروع والـBusiness Case والمهام المسندة إليه، ليفهم المشكلة التجارية والنتائج التي يريد المشروع تحقيقها.",
        },
        {
          id: "junior-day-2",
          title: "Review Existing Documentation",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يراجع BRD وFRD وUser Stories وProcess Diagrams السابقة، ويحدد المعلومات الناقصة أو المتعارضة والأسئلة التي تحتاج إلى توضيح.",
        },
        {
          id: "junior-day-3",
          title: "Research Business Processes",
          url: "https://www.omg.org/bpmn/",
          note: "يجمع معلومات عن طريقة تنفيذ العمليات الحالية من المستندات والأنظمة والمستخدمين، ويبدأ في تحديد الخطوات والمسؤوليات ونقاط التعطيل.",
        },
        {
          id: "junior-day-4",
          title: "Prepare Stakeholder Meetings",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يجهز قائمة أصحاب المصلحة وجدول الاجتماع والأسئلة المطلوبة، ويراجع الموضوعات التي تحتاج إلى قرار أو توضيح قبل الاجتماع.",
        },
        {
          id: "junior-day-5",
          title: "Attend Requirements Elicitation Sessions",
          url: "https://www.iiba.org/knowledgehub/business-analysis-standard/4-tasks-and-knowledge-areas/introducing-business-analysis-tasks/",
          note: "يحضر اجتماعات جمع المتطلبات مع المستخدمين ومديري الأقسام، ويسجل الاحتياجات والمشكلات والأمثلة والقيود والافتراضات.",
        },
        {
          id: "junior-day-6",
          title: "Document Meeting Minutes",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يكتب Meeting Minutes تتضمن النقاط التي تمت مناقشتها والقرارات والمسؤوليات والأسئلة المفتوحة والموعد المتوقع لكل إجراء.",
        },
        {
          id: "junior-day-7",
          title: "Create AS-IS Process Maps",
          url: "https://www.omg.org/spec/BPMN/",
          note: "يرسم العمليات الحالية باستخدام Flowcharts أو BPMN، ويوضح تسلسل الخطوات والمسؤوليات ونقاط اتخاذ القرار والاستثناءات.",
        },
        {
          id: "junior-day-8",
          title: "Draft Business and Functional Requirements",
          url: "https://www.iiba.org/globalassets/business-analysis-resources/the-business-analysis-standard/files/the-business-analysis-standard.pdf",
          note: "يحول ملاحظات الاجتماعات إلى متطلبات واضحة، ويفصل بين احتياجات الأعمال والوظائف التي يجب أن يوفرها النظام.",
        },
        {
          id: "junior-day-9",
          title: "Write User Stories and Acceptance Criteria",
          url: "https://www.atlassian.com/agile/project-management/user-stories",
          note: "يكتب User Stories في Jira أو Azure DevOps ويضيف Acceptance Criteria، ثم يراجع وضوحها واكتمالها مع المحلل المسؤول.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Process and System Diagrams",
          url: "https://www.omg.org/spec/",
          note: "ينشئ Use Case Diagrams أو Activity Diagrams أو Data Flow Diagrams وفقًا لاحتياجات المشروع، ويراجع دقة العلاقات والمسارات.",
        },
        {
          id: "junior-day-11",
          title: "Support Requirements Clarification",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يتعاون مع المطورين والمختبرين للإجابة عن الأسئلة المتعلقة بالمتطلبات، ويجمع الاستفسارات التي تحتاج إلى تأكيد من أصحاب الأعمال.",
        },
        {
          id: "junior-day-12",
          title: "Maintain Requirements Traceability",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يحدث Requirements Traceability Matrix ويربط المتطلبات بالـUser Stories والمهام والاختبارات، ويتأكد من عدم سقوط أي متطلب أثناء التنفيذ.",
        },
        {
          id: "junior-day-13",
          title: "Support User Acceptance Testing",
          url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
          note: "يساعد في إعداد UAT Scenarios ومراجعة نتائج الاختبار مع المستخدمين، ويوثق الملاحظات ويفصل بين العيوب البرمجية والمتطلبات غير المكتملة.",
        },
        {
          id: "junior-day-14",
          title: "Daily Analysis Reporting",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يلخص ما تم إنجازه من تحليل وتوثيق، ويحدث حالة المتطلبات والمهام والأسئلة المفتوحة، ويبلغ Senior Business Analyst بالعوائق والقرارات المطلوبة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Business Objectives and Strategic Alignment",
          url: "https://www.iiba.org/knowledgehub/business-analysis-standard/4-tasks-and-knowledge-areas/introducing-business-analysis-tasks/",
          note: "يراجع أهداف المشروع مع الإدارة وأصحاب القرار، ويتأكد من أن نطاق التحليل مرتبط بأهداف العمل ومؤشرات النجاح، وليس مجرد قائمة خصائص تقنية.",
        },
        {
          id: "senior-day-2",
          title: "Lead Stakeholder Discovery",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يقود اجتماعات اكتشاف الاحتياجات مع القيادات ومديري الإدارات والمستخدمين الرئيسيين، ويكشف الاختلافات بين الأهداف التجارية والاحتياجات التشغيلية.",
        },
        {
          id: "senior-day-3",
          title: "Define Business Analysis Approach",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يحدد منهجية التحليل المناسبة للمشروع، ومستوى التوثيق المطلوب، وأساليب جمع المتطلبات والتحقق منها، وطريقة إدارة التغييرات والتواصل.",
        },
        {
          id: "senior-day-4",
          title: "Lead AS-IS and TO-BE Analysis",
          url: "https://www.omg.org/spec/BPMN/",
          note: "يقود تحليل العمليات الحالية والمستقبلية، ويحدد الاختناقات والتكرار والاعتماديات وفرص الأتمتة، ويعتمد التصميم المستقبلي مع أصحاب العمليات.",
        },
        {
          id: "senior-day-5",
          title: "Manage Complex Requirements",
          url: "https://www.iiba.org/globalassets/business-analysis-resources/the-business-analysis-standard/files/the-business-analysis-standard.pdf",
          note: "يراجع المتطلبات المعقدة والعابرة للأقسام، ويحلل العلاقات والاعتماديات والقيود، ويتأكد من اتساق Business Requirements مع Functional وNon-Functional Requirements.",
        },
        {
          id: "senior-day-6",
          title: "Resolve Stakeholder Conflicts",
          url: "https://www.iiba.org/knowledgehub/business-analysis-standard/4-tasks-and-knowledge-areas/introducing-business-analysis-tasks/",
          note: "يقود مناقشات التعارض بين الإدارات، ويقارن البدائل حسب القيمة والمخاطر والتكلفة والتأثير التشغيلي، ويقدم توصيات واضحة لصاحب القرار.",
        },
        {
          id: "senior-day-7",
          title: "Evaluate Business Solution Options",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يقيم الحلول المقترحة ويقارن بين تطوير نظام جديد وشراء حل جاهز وتحسين النظام الحالي، باستخدام معايير مثل الجدوى والقيمة والتكلفة والوقت والمخاطر.",
        },
        {
          id: "senior-day-8",
          title: "Conduct Gap and Impact Analysis",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يحلل الفجوات بين الوضع الحالي والمستهدف، ويقيم تأثير التغييرات على العمليات والأنظمة والبيانات والموظفين والتكاملات والالتزامات التشغيلية.",
        },
        {
          id: "senior-day-9",
          title: "Review BRD and Functional Specifications",
          url: "https://www.iiba.org/globalassets/business-analysis-resources/the-business-analysis-standard/files/the-business-analysis-standard.pdf",
          note: "يراجع مستندات التحليل الرئيسية قبل اعتمادها، ويتأكد من وضوح المتطلبات واكتمالها وقابليتها للتتبع والتحقق، وعدم وجود تعارضات جوهرية.",
        },
        {
          id: "senior-day-10",
          title: "Lead Requirements Prioritization",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يدير جلسات ترتيب الأولويات مع أصحاب المصلحة والمنتج والتقنية، ويربط الأولويات بالقيمة التجارية والمخاطر والاعتماديات والموارد المتاحة.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate with Architecture and Development Teams",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يناقش الحلول مع Solution Architects والمطورين، ويتحقق من فهم المتطلبات والقيود والتكاملات، دون أن يستبدل دور المهندس في اتخاذ القرارات التقنية.",
        },
        {
          id: "senior-day-12",
          title: "Review Data and KPI Analysis",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يراجع تعريفات مؤشرات الأداء ومصادر البيانات ونتائج التحليل، ويتأكد من أن التقارير تقيس النتائج التجارية الصحيحة وتدعم القرارات المطلوبة.",
        },
        {
          id: "senior-day-13",
          title: "Govern Requirements Changes",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يقيم طلبات التغيير ويحدد أثرها على النطاق والوقت والتكلفة والجودة والاعتماديات، ويقدم التوصيات للجهة المسؤولة عن الموافقة.",
        },
        {
          id: "senior-day-14",
          title: "Oversee UAT and Business Validation",
          url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
          note: "يشرف على التحقق من أن الحل يحقق الاحتياجات التجارية، ويراجع نتائج UAT والملاحظات الحرجة، ويتابع القرارات المتعلقة بقبول الحل أو طلب التعديلات.",
        },
        {
          id: "senior-day-15",
          title: "Manage Business Analysis Risks",
          url: "https://www.iiba.org/knowledgehub/business-analysis-standard/4-tasks-and-knowledge-areas/introducing-business-analysis-tasks/",
          note: "يراجع مخاطر التحليل مثل نقص المعلومات والاعتماد على أصحاب مصلحة غير متاحين وتغير المتطلبات وغموض المسؤوليات، ويضع خططًا للحد من تأثيرها.",
        },
        {
          id: "senior-day-16",
          title: "Mentor Junior Business Analysts",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يراجع أعمال المحللين الأقل خبرة، ويقدم ملاحظات على جودة المقابلات والتوثيق والمخططات وصياغة المتطلبات، ويساعدهم على تطوير التفكير التحليلي.",
        },
        {
          id: "senior-day-17",
          title: "Present Analysis Findings to Leadership",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يعرض نتائج التحليل والفجوات والبدائل والتوصيات على الإدارة، ويربط القرارات المقترحة بالقيمة التجارية والتكلفة والمخاطر ومؤشرات النجاح.",
        },
        {
          id: "senior-day-18",
          title: "Improve Business Analysis Practices",
          url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
          note: "يراجع جودة مخرجات التحليل وطريقة التعاون بين الأعمال والتقنية، ويطور قوالب التوثيق وآليات الاعتماد والتتبع وممارسات إدارة المعرفة.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Business Analysis Research",
          description:
            "استخدام AI لفهم مجال العمل والمشكلة التجارية وأصحاب المصلحة والمعايير والمنهجيات، قبل البدء في تحليل المتطلبات.",
          days: [
            {
              id: "business-analyst-research-01",
              title: "Business Domain and Industry Research",
              url: "https://www.iiba.org/",
              note: "يستخدم AI لفهم طبيعة القطاع الذي يعمل فيه المشروع، ومصادر الإيرادات والتكاليف والعملاء والعمليات الرئيسية والقيود التنظيمية. يطلب منه إعداد Business Domain Brief يوضح المصطلحات والأطراف والعمليات ومصادر القيمة، ثم يتحقق من المعلومات مع أصحاب المجال.",
            },
            {
              id: "business-analyst-research-02",
              title: "Business Analysis Framework Research",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يستخدم AI لمراجعة منهجيات Business Analysis ومراحل العمل وأساليب Elicitation وRequirements Analysis وSolution Evaluation. يحدد المنهجية المناسبة للمشروع ويجهز Analysis Approach يوضح الأنشطة والمخرجات ومعايير الجودة.",
            },
            {
              id: "business-analyst-research-03",
              title: "Stakeholder and User Research",
              url: "https://www.nngroup.com/articles/user-interviews/",
              note: "يبحث عن طرق اكتشاف احتياجات المستخدمين وأصحاب المصلحة، ويستخدم AI لإعداد Stakeholder Interview Questions وPersonas وStakeholder Map أولية. يميز بين ما قاله المستخدم بالفعل وبين الافتراضات التي تحتاج تحققًا.",
            },
            {
              id: "business-analyst-research-04",
              title: "Business Process Research",
              url: "https://www.omg.org/spec/BPMN/",
              note: "يبحث في العمليات الشائعة داخل القطاع ويستخدم AI لفهم أنماط Workflow وProcess Modeling وBPMN. يجهز أسئلة تساعده على اكتشاف المدخلات والمخرجات والمسؤوليات والاستثناءات ونقاط الانتظار في العملية.",
            },
            {
              id: "business-analyst-research-05",
              title: "Competitor and Solution Benchmarking",
              url: "https://www.gartner.com/en",
              note: "يستخدم AI لمقارنة الحلول والمنتجات الموجودة في السوق، ويجمع معلومات عن خصائصها وتجربة المستخدم ونماذج التشغيل والتكاملات. يجهز Competitor Feature Matrix وBenchmarking Report، مع توثيق المصادر وعدم اعتبار الخصائص الموجودة لدى المنافسين متطلبات تلقائية للمشروع.",
            },
            {
              id: "business-analyst-research-06",
              title: "Requirements Engineering Research",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يبحث عن أفضل طرق صياغة Business Requirements وFunctional Requirements وNon-Functional Requirements وAcceptance Criteria. يستخدم AI لمقارنة الصياغات واكتشاف الغموض والتكرار والمتطلبات غير القابلة للاختبار.",
            },
            {
              id: "business-analyst-research-07",
              title: "Agile and Product Discovery Research",
              url: "https://www.atlassian.com/agile",
              note: "يستخدم AI لفهم Agile Discovery وProduct Backlog وUser Story Mapping وBacklog Refinement. يجهز ملخصًا يوضح العلاقة بين احتياجات العمل والـEpics والـFeatures والـUser Stories، وكيفية تقسيم نطاق كبير إلى إصدارات قابلة للتنفيذ.",
            },
            {
              id: "business-analyst-research-08",
              title: "Data and KPI Research",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يبحث عن طرق قياس الأداء التجاري للعملية أو المنتج. يستخدم AI لاقتراح Business KPIs وتعريفاتها ومصادر بياناتها ودورية قياسها، ويفصل بين مؤشرات النشاط ومؤشرات النتائج التجارية.",
            },
            {
              id: "business-analyst-research-09",
              title: "Solution and Technology Options Research",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يستخدم AI لمقارنة Build vs Buy vs Configure، ويبحث في الحلول الجاهزة والتكاملات والقيود التشغيلية. يجهز Solution Options Research يوضح الفوائد والتكلفة والمخاطر والاعتماديات والأسئلة التي يجب مناقشتها مع Solution Architect.",
            },
            {
              id: "business-analyst-research-10",
              title: "Business Change and Adoption Research",
              url: "https://www.prosci.com/methodology/adkar",
              note: "يبحث عن تأثير التغيير على الموظفين والإدارات وسير العمل. يستخدم AI لإعداد Change Impact Questions وTraining Needs Analysis وStakeholder Communication Plan، بحيث لا يقتصر تقييم نجاح الحل على تشغيل النظام تقنيًا.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Business Analysis",
          description:
            "استخدام AI لتحليل المعلومات والعمليات والبيانات والمتطلبات، واكتشاف المشكلات والفجوات والفرص قبل تحويلها إلى حلول.",
          days: [
            {
              id: "business-analyst-analysis-01",
              title: "Business Problem Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يدخل وصف المشكلة وملاحظات أصحاب المصلحة إلى AI، ويطلب منه الفصل بين Symptoms وRoot Causes وBusiness Impact. يجهز Problem Analysis يوضح المشكلة الفعلية والأدلة والافتراضات والأسئلة المفتوحة، بدل القفز مباشرة إلى اقتراح Software Solution.",
            },
            {
              id: "business-analyst-analysis-02",
              title: "Stakeholder Needs Analysis",
              url: "https://www.nngroup.com/articles/user-interviews/",
              note: "يحلل ملاحظات المقابلات والاجتماعات بعد إزالة البيانات الحساسة أو استخدام بيئة معتمدة. يستخرج Needs وPain Points وConflicting Expectations وUnanswered Questions، ويجهز Stakeholder Needs Matrix تربط كل احتياج بصاحبه والدليل الذي يدعمه.",
            },
            {
              id: "business-analyst-analysis-03",
              title: "AS-IS Process Analysis",
              url: "https://www.omg.org/spec/BPMN/",
              note: "يحلل وصف العملية الحالية والمخططات والملاحظات لتحديد خطوات العمل والتكرار والانتظار وإعادة الإدخال والأخطاء ونقاط التسليم بين الإدارات. يجهز AS-IS Process Analysis يوضح Bottlenecks وProcess Pain Points.",
            },
            {
              id: "business-analyst-analysis-04",
              title: "TO-BE Process Design Analysis",
              url: "https://www.omg.org/spec/BPMN/",
              note: "يستخدم AI لاقتراح طرق بديلة لتصميم العملية المستقبلية بناءً على المشكلات التي تم إثباتها. يقارن بين تقليل الخطوات والأتمتة وتغيير المسؤوليات وإعادة ترتيب الموافقات، ثم يراجع المقترحات مع Process Owners قبل اعتماد TO-BE Model.",
            },
            {
              id: "business-analyst-analysis-05",
              title: "Requirements Quality Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يراجع مجموعة المتطلبات ويبحث عن Ambiguity وDuplication وContradictions وMissing Requirements وUnverifiable Statements. يجهز Requirements Quality Report يوضح المتطلب والمشكلة المقترحة والتعديل المطلوب، مع الحفاظ على رقم وإصدار كل متطلب.",
            },
            {
              id: "business-analyst-analysis-06",
              title: "Functional and Non-Functional Requirements Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يحلل المتطلبات ويفصل الوظائف التي يجب أن يقدمها النظام عن صفات الجودة والقيود مثل Performance وSecurity وAvailability وUsability وScalability. يجهز Requirements Classification Matrix ويحدد المتطلبات غير المكتملة التي تحتاج إلى أرقام ومعايير قابلة للقياس.",
            },
            {
              id: "business-analyst-analysis-07",
              title: "User Story and Acceptance Criteria Analysis",
              url: "https://www.atlassian.com/agile/project-management/user-stories",
              note: "يراجع User Stories ويختبر وضوحها وقيمتها التجارية واستقلاليتها وقابليتها للتقدير والاختبار. يستخدم AI لاكتشاف Acceptance Criteria الناقصة وحالات الاستخدام والاستثناءات، ويجهز Story Review Report قبل انتقالها إلى فريق التطوير.",
            },
            {
              id: "business-analyst-analysis-08",
              title: "Gap Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يقارن Current State مع Target State ويحدد الفجوات في العمليات والأنظمة والبيانات والمهارات والصلاحيات. يجهز Gap Analysis Matrix توضح الفجوة وأثرها وأسبابها والقدرات المطلوبة لإغلاقها.",
            },
            {
              id: "business-analyst-analysis-09",
              title: "Business Impact and Change Impact Analysis",
              url: "https://www.prosci.com/methodology/adkar",
              note: "يحلل تأثير الحل المقترح على الإدارات والأدوار والعمليات والأنظمة والتكاملات والتقارير. يستخدم AI لتجميع Dependencies وImpacted Stakeholders وTraining Needs، وينتج Business Change Impact Matrix.",
            },
            {
              id: "business-analyst-analysis-10",
              title: "Requirements Dependency Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يحلل العلاقات بين المتطلبات ويحدد المتطلبات التي تعتمد على بعضها أو التي يجب تنفيذها قبل غيرها. يجهز Requirements Dependency Map لتوضيح أثر تغيير متطلب على بقية النطاق والجدول الزمني.",
            },
            {
              id: "business-analyst-analysis-11",
              title: "Solution Options and Feasibility Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يقارن الحلول الممكنة وفق Business Value وCost وTime وRisk وTechnical Feasibility وOperational Feasibility. يجهز Solution Options Matrix ويوضح مزايا وعيوب كل خيار والأسئلة التي تحتاج قرار الإدارة أو مراجعة الفريق التقني.",
            },
            {
              id: "business-analyst-analysis-12",
              title: "Business Data and KPI Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحلل بيانات العملية ومؤشرات الأداء لاكتشاف التأخير والأخطاء والانخفاضات والأنماط المتكررة. يراجع تعريف كل KPI وطريقة حسابه ومصدره وفترة قياسه، ويجهز KPI Analysis يربط النتائج بالمشكلة التجارية.",
            },
            {
              id: "business-analyst-analysis-13",
              title: "Requirements Change Impact Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "عند وصول Change Request، يستخدم AI لمقارنة المتطلب القديم بالجديد وتحديد الـUser Stories والعمليات والواجهات والاختبارات والتكاملات المتأثرة. يجهز Change Impact Assessment يوضح الأثر المحتمل على النطاق والوقت والتكلفة والمخاطر.",
            },
            {
              id: "business-analyst-analysis-14",
              title: "UAT Results and Defect Analysis",
              url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
              note: "يحلل نتائج UAT وملاحظات المستخدمين ويجمع الحالات المتشابهة ويفصل بين Defects وRequirement Gaps وUsability Issues وTraining Issues. يجهز UAT Findings Report ويربط كل ملاحظة بالمتطلب ومعيار القبول.",
            },
            {
              id: "business-analyst-analysis-15",
              title: "Solution Performance and Business Value Analysis",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "بعد إطلاق الحل، يقارن النتائج الفعلية بمؤشرات النجاح المتفق عليها. يستخدم AI لتحليل Adoption وProcess Efficiency وError Rate وTime Saved وBusiness Outcomes، ويحدد ما إذا كان الحل حقق القيمة المتوقعة أو يحتاج تحسينات.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Business Analysis Deliverables",
          description:
            "استخدام AI لإعداد مستندات التحليل ومخرجات المشروع التي يستلمها أصحاب الأعمال وفرق المنتج والتصميم والتطوير والاختبار.",
          days: [
            {
              id: "business-analyst-production-01",
              title: "Business Problem Statement",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يستخدم AI لتحويل المعلومات الأولية إلى Problem Statement يوضح المشكلة التجارية والفئة المتأثرة والأثر الحالي والأدلة والأهداف والقيود وما يقع خارج نطاق المشكلة. يراجع الصياغة مع صاحب العمل قبل اعتمادها.",
            },
            {
              id: "business-analyst-production-02",
              title: "Business Requirements Document",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يجهز مسودة BRD تشمل Executive Summary وBusiness Objectives وScope وStakeholders وBusiness Requirements وConstraints وAssumptions وSuccess Criteria. يربط كل متطلب بمصدره وأولويته وطريقة التحقق منه.",
            },
            {
              id: "business-analyst-production-03",
              title: "Functional Requirements Specification",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يستخدم AI لتحويل احتياجات الأعمال إلى Functional Requirements مرقمة وواضحة. يحدد النظام ماذا يجب أن يفعل، والمدخلات والمخرجات وقواعد العمل والعمليات والاستثناءات، ويترك التفاصيل التقنية المعمارية للمتخصصين.",
            },
            {
              id: "business-analyst-production-04",
              title: "Non-Functional Requirements Specification",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يجهز مستند NFRs يحدد متطلبات الأداء والأمان والتوافر وسهولة الاستخدام وقابلية التوسع والنسخ الاحتياطي والتوافق. يحول العبارات العامة مثل النظام يجب أن يكون سريعًا إلى معايير قابلة للقياس والاختبار.",
            },
            {
              id: "business-analyst-production-05",
              title: "User Stories and Acceptance Criteria",
              url: "https://www.atlassian.com/agile/project-management/user-stories",
              note: "يستخدم AI لإعداد User Stories بصيغة واضحة، مع Description وBusiness Value وAcceptance Criteria وDependencies وPriority. يراجع الحالات الأساسية والاستثناءات وحالات الخطأ قبل إضافتها إلى Product Backlog.",
            },
            {
              id: "business-analyst-production-06",
              title: "AS-IS and TO-BE Process Documentation",
              url: "https://www.omg.org/spec/BPMN/",
              note: "يجهز مستندًا يوضح العملية الحالية والمستقبلية باستخدام BPMN أو Flowcharts. يرفق Process Description وRoles وInputs وOutputs وBusiness Rules وExceptions، ويوضح التغييرات التي ستحدث بعد تنفيذ الحل.",
            },
            {
              id: "business-analyst-production-07",
              title: "Use Case and Scenario Documentation",
              url: "https://www.omg.org/spec/UML/",
              note: "يستخدم AI لإعداد Use Case Specifications تتضمن Actor وPreconditions وTrigger وMain Flow وAlternative Flows وExceptions وPostconditions. يراجع السيناريوهات مع المستخدمين والمطورين والمختبرين.",
            },
            {
              id: "business-analyst-production-08",
              title: "Requirements Traceability Matrix",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يجهز RTM تربط Business Requirements بالـFunctional Requirements والـUser Stories والـDesign Elements والـTest Cases. يوضح حالة كل متطلب وما إذا كان قد تم تنفيذه واختباره واعتماده.",
            },
            {
              id: "business-analyst-production-09",
              title: "Business Rules Catalog",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يستخرج Business Rules من المقابلات والسياسات والمستندات، ويحولها إلى سجل مرقم يوضح القاعدة ووصفها ومصدرها والعملية التي تؤثر عليها والاستثناءات وصاحب اعتمادها.",
            },
            {
              id: "business-analyst-production-10",
              title: "Stakeholder Analysis and Communication Plan",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يجهز Stakeholder Register وCommunication Plan يوضحان الأطراف المؤثرة والمتأثرة واحتياجاتهم وموقفهم من المشروع وطريقة التواصل معهم ومواعيد إشراكهم في القرارات والمراجعات.",
            },
            {
              id: "business-analyst-production-11",
              title: "Gap and Impact Analysis Report",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "ينتج تقريرًا يقارن Current State وTarget State ويحدد الفجوات والتأثيرات على العمليات والأنظمة والبيانات والموظفين. يربط كل فجوة بإجراء أو قرار أو متطلب جديد.",
            },
            {
              id: "business-analyst-production-12",
              title: "Solution Options Assessment",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يجهز مقارنة بين بدائل الحل، مثل تحسين النظام الحالي أو شراء منتج جاهز أو بناء نظام جديد. يشمل Evaluation Criteria وCost وBenefits وRisks وDependencies وRecommendation، مع توضيح الافتراضات التي بُنيت عليها المقارنة.",
            },
            {
              id: "business-analyst-production-13",
              title: "UAT Scenarios and Test Support Pack",
              url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
              note: "يحول Acceptance Criteria إلى UAT Scenarios وTest Cases تتضمن الخطوات والبيانات المتوقعة والنتيجة الفعلية وحالة الاختبار. يربط كل حالة بالمتطلب ويحدد شروط النجاح والفشل.",
            },
            {
              id: "business-analyst-production-14",
              title: "Change Request and Impact Assessment",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يجهز Change Request Document يوضح الطلب وسببه والقيمة المتوقعة والبدائل والأثر على النطاق والوقت والتكلفة والاختبارات. يحدد صاحب الموافقة وحالة القرار وتاريخ الإصدار.",
            },
            {
              id: "business-analyst-production-15",
              title: "Business Analysis Findings Presentation",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يحول نتائج التحليل إلى عرض للإدارة يوضح المشكلة والأدلة والعمليات الحالية والفجوات والخيارات والتوصية والقرارات المطلوبة. يركز على Business Impact بدل استعراض عدد المستندات التي تم إعدادها.",
            },
            {
              id: "business-analyst-production-16",
              title: "Post-Implementation Evaluation Report",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يجهز تقريرًا بعد إطلاق الحل يقارن Success Criteria بالنتائج الفعلية. يشمل Adoption وBusiness KPIs وProcess Improvements وOpen Issues وLessons Learned وRecommendations للمرحلة التالية.",
            },
          ],
        },

        automation: {
          title: "AI Business Analysis Workflow Automation",
          description:
            "أتمتة المهام المتكررة في دورة التحليل، من جمع المتطلبات وتنظيم الاجتماعات حتى تتبع التغييرات والتقارير والاختبارات.",
          days: [
            {
              id: "business-analyst-automation-01",
              title: "Automated Meeting Notes and Action Items",
              url: "https://www.microsoft.com/en-us/microsoft-teams/",
              note: "يربط أداة الاجتماعات المعتمدة بنظام تدوين الملاحظات، ويحول الاجتماع إلى Meeting Summary وDecisions وAction Items وOpen Questions. يراجع المحلل الملخص قبل مشاركته، خصوصًا عند وجود قرارات أو التزامات لم يعتمدها أصحابها صراحة.",
            },
            {
              id: "business-analyst-automation-02",
              title: "Requirements Intake and Classification",
              url: "https://n8n.io/",
              note: "يبني Workflow يستقبل طلبات الإدارات من Form موحد، ويصنفها إلى Business Problem أو Feature Request أو Change Request أو Bug أو Reporting Request. ينشئ رقمًا للطلب ويرسل تأكيدًا للجهة الطالبة.",
            },
            {
              id: "business-analyst-automation-03",
              title: "Automated Requirements Document Drafting",
              url: "https://n8n.io/",
              note: "يحول مدخلات النماذج وملاحظات الاجتماعات المعتمدة إلى مسودة Requirement Document باستخدام قالب موحد. يملأ الحقول المتاحة ويضع علامات على المعلومات الناقصة بدل اختراع تفاصيل غير مذكورة.",
            },
            {
              id: "business-analyst-automation-04",
              title: "User Story Generation Workflow",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط طلبات الأعمال المعتمدة بأداة AI لتوليد مسودات Epics وUser Stories وAcceptance Criteria. يرسل المسودات إلى Jira أو نظام إدارة المهام بعد مراجعة المحلل، مع الاحتفاظ بمصدر كل Story.",
            },
            {
              id: "business-analyst-automation-05",
              title: "Requirements Quality Validation",
              url: "https://n8n.io/",
              note: "يشغل فحصًا آليًا عند إضافة متطلب جديد للبحث عن الحقول الناقصة والتكرار والعبارات الغامضة وعدم وجود Acceptance Criteria. يعيد الملاحظات للمحلل قبل إرسال المتطلب للمراجعة أو التطوير.",
            },
            {
              id: "business-analyst-automation-06",
              title: "Requirements Traceability Synchronization",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط التحديثات بين Requirements Repository وJira وTest Management System. عند تغيير متطلب، يحدد العناصر والاختبارات المرتبطة به ويُنشئ مهمة لمراجعة أثر التغيير.",
            },
            {
              id: "business-analyst-automation-07",
              title: "Stakeholder Review and Approval Workflow",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "ينشئ دورة مراجعة للمستندات ترسل النسخة المطلوبة إلى أصحاب المصلحة، وتسجل Comments وApproval Status وReviewer وDate. لا يعتبر عدم الرد موافقة ضمنية إلا إذا كانت سياسة المشروع تنص صراحة على ذلك.",
            },
            {
              id: "business-analyst-automation-08",
              title: "Requirements Change Notification",
              url: "https://n8n.io/",
              note: "عند تعديل Requirement أو Acceptance Criteria، يرسل إشعارًا إلى الأطراف المتأثرة مثل Product Owner وDeveloper وQA وSolution Architect. يتضمن الإشعار رقم المتطلب والإصدار القديم والجديد والعناصر المرتبطة.",
            },
            {
              id: "business-analyst-automation-09",
              title: "UAT Feedback Collection and Classification",
              url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
              note: "يجمع ملاحظات المستخدمين من نماذج UAT ويصنفها مبدئيًا إلى Defect أو Requirement Gap أو Usability Issue أو Training Need. يربط كل ملاحظة بالاختبار والمتطلب ويرسل الحالات غير الواضحة للمحلل.",
            },
            {
              id: "business-analyst-automation-10",
              title: "Project Analysis Status Reporting",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يجمع بيانات المتطلبات والاجتماعات والاعتمادات والتغييرات والاختبارات، ويحدث Analysis Status Dashboard. يوضح Pending Requirements وBlocked Decisions وChange Requests وUAT Progress بدل إعداد تحديث يدوي كل مرة.",
            },
            {
              id: "business-analyst-automation-11",
              title: "Business KPI Reporting Refresh",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يربط مصادر البيانات المعتمدة بتقارير KPIs ويحدث المؤشرات وفق جدول زمني. يكتشف القيم الناقصة أو فشل التحديث ويرسل Data Refresh Alert قبل مشاركة التقرير مع الإدارة.",
            },
            {
              id: "business-analyst-automation-12",
              title: "Requirements Knowledge Base Maintenance",
              url: "https://www.atlassian.com/software/confluence",
              note: "ينظم مستندات التحليل والقرارات وBusiness Rules والـFAQs في Knowledge Base قابلة للبحث. عند اعتماد إصدار جديد، يحدث فهرس المستندات ويربط النسخة القديمة بالجديدة حتى لا تستخدم الفرق متطلبات منتهية.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Business Analysis Apps",
          description:
            "بناء تطبيقات داخلية تساعد Business Analyst على إدارة المتطلبات والعمليات والقرارات والاختبارات وقياس النتائج.",
          days: [
            {
              id: "business-analyst-app-01",
              title: "Business Analysis Command Center",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني تطبيقًا مركزيًا يعرض المشاريع والمتطلبات والاجتماعات والقرارات والتغييرات والاعتمادات والاختبارات. يضيف Pending Decisions وBlocked Requirements وUpcoming Reviews وUAT Progress، ليكون نقطة متابعة يومية للمحلل.",
            },
            {
              id: "business-analyst-app-02",
              title: "Requirements Management Portal",
              url: "https://www.atlassian.com/software/jira",
              note: "يبني بوابة لتسجيل المتطلبات وتصنيفها وربطها بأصحاب المصلحة والأهداف والـUser Stories والاختبارات. يدعم Status وPriority وVersion وApproval History وTraceability.",
            },
            {
              id: "business-analyst-app-03",
              title: "Stakeholder and Meeting Management App",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني تطبيقًا لتسجيل أصحاب المصلحة وأدوارهم واهتماماتهم والاجتماعات والقرارات والأسئلة المفتوحة. يربط كل اجتماع بالمشروع والمتطلبات التي تمت مناقشتها والإجراءات الناتجة عنه.",
            },
            {
              id: "business-analyst-app-04",
              title: "AS-IS and TO-BE Process Repository",
              url: "https://www.omg.org/spec/BPMN/",
              note: "يبني مكتبة مركزية للعمليات الحالية والمستقبلية، مع بيانات Process Owner وVersion وDepartment وInputs وOutputs وRelated Requirements. يتيح مقارنة الإصدارات ومعرفة التغييرات بين الوضع الحالي والمستهدف.",
            },
            {
              id: "business-analyst-app-05",
              title: "User Story and Acceptance Criteria Builder",
              url: "https://www.atlassian.com/software/jira",
              note: "يبني أداة تدخل فيها المشكلة التجارية واحتياج المستخدم، فتساعد في إعداد User Story وAcceptance Criteria وEdge Cases وDependencies. تتيح للمحلل تعديل المسودة واعتمادها قبل إرسالها إلى Backlog.",
            },
            {
              id: "business-analyst-app-06",
              title: "Requirements Traceability Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يبني Dashboard توضح مسار كل Requirement من Business Objective إلى Design وDevelopment وTest وUAT وApproval. تكشف المتطلبات غير المرتبطة باختبارات أو التي لم يتم التحقق منها.",
            },
            {
              id: "business-analyst-app-07",
              title: "Gap and Impact Analysis Tool",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني أداة لتسجيل Current State وTarget State والفجوات والتأثيرات والاعتماديات والإجراءات المطلوبة. تتيح تصنيف الفجوات حسب العملية والنظام والإدارة والأثر التجاري.",
            },
            {
              id: "business-analyst-app-08",
              title: "Solution Options Comparison Tool",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني أداة لمقارنة بدائل الحلول باستخدام معايير مثل Cost وBusiness Value وImplementation Time وRisk وFeasibility. تعرض الأوزان والدرجات والافتراضات، وتترك اختيار الحل النهائي لصاحب القرار.",
            },
            {
              id: "business-analyst-app-09",
              title: "Business Rules Repository",
              url: "https://www.atlassian.com/software/confluence",
              note: "يبني مكتبة لقواعد العمل تتضمن Rule ID وDescription وSource وOwner وAffected Process وExceptions وEffective Date. يربط كل قاعدة بالمتطلبات والاختبارات التي تعتمد عليها.",
            },
            {
              id: "business-analyst-app-10",
              title: "Change Request Impact Tracker",
              url: "https://www.atlassian.com/software/jira",
              note: "يبني تطبيقًا لإدارة طلبات التغيير من التقديم حتى القرار والتنفيذ. يعرض سبب التغيير والبدائل والأثر على النطاق والتكلفة والوقت والاختبارات والموافقات المطلوبة.",
            },
            {
              id: "business-analyst-app-11",
              title: "UAT Management Portal",
              url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
              note: "يبني بوابة لإدارة UAT Scenarios وTest Cases والمستخدمين والنتائج والعيوب والملاحظات. يربط نتائج الاختبار بالمتطلبات ومعايير القبول ويعرض الحالات التي تمنع قبول الحل.",
            },
            {
              id: "business-analyst-app-12",
              title: "Business KPI and Benefits Tracking Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يبني Dashboard لمقارنة Baseline KPIs بالنتائج بعد تنفيذ الحل. يعرض Business Benefits وAdoption وProcess Efficiency وError Reduction وTime Saved، ويوضح هل القيمة المتوقعة تحققت أم لا.",
            },
            {
              id: "business-analyst-app-13",
              title: "Business Analysis Knowledge Assistant",
              url: "https://www.atlassian.com/software/confluence",
              note: "يبني واجهة بحث ذكية داخل مستندات التحليل والسياسات والقرارات السابقة. يستطيع المحلل السؤال عن قرار قديم أو قاعدة عمل أو متطلب مرتبط، ويعرض الإجابة مع رابط المستند والإصدار ومصدر المعلومة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Business Analyst AI Copilot",
          description:
            "مساعد ذكي يعمل مع Business Analyst خلال دورة التحليل، من اكتشاف المشكلة وحتى تقييم الحل. يستطيع البحث في المستندات المصرح بها وتحليل المعلومات وإعداد المسودات ومتابعة المهام، بينما يظل المحلل مسؤولًا عن التحقق والاعتماد.",
          days: [
            {
              id: "business-analyst-agent-single-01",
              title: "Business Discovery Assistant",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يستقبل وصف المشروع أو المشكلة، ويسأل المحلل أسئلة استكشافية عن Business Objectives وCurrent State وStakeholders وConstraints وSuccess Criteria. يجهز Discovery Brief يوضح ما نعرفه وما لا نعرفه والقرارات المطلوبة قبل بدء التحليل.",
            },
            {
              id: "business-analyst-agent-single-02",
              title: "Stakeholder Interview Assistant",
              url: "https://www.nngroup.com/articles/user-interviews/",
              note: "يساعد في التحضير لمقابلات أصحاب المصلحة، ويقترح أسئلة مفتوحة وأسئلة متابعة بناءً على طبيعة الدور والمشكلة. بعد الاجتماع ينظم الإجابات والاحتياجات والتناقضات والأسئلة المفتوحة، مع عدم اختلاق أقوال لم يذكرها المشاركون.",
            },
            {
              id: "business-analyst-agent-single-03",
              title: "Requirements Engineering Assistant",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يحول الملاحظات المعتمدة إلى مسودات Business وFunctional وNon-Functional Requirements. يفحص الصياغة والاكتمال وقابلية الاختبار والتكرار والتعارض، ويقترح أسئلة توضيحية للمتطلبات غير الواضحة.",
            },
            {
              id: "business-analyst-agent-single-04",
              title: "Process Analysis Assistant",
              url: "https://www.omg.org/spec/BPMN/",
              note: "يقرأ وصف العملية والمستندات ويجهز Process Steps وRoles وDecision Points وExceptions. يقترح AS-IS وTO-BE Process Maps ويحدد الاختناقات وفرص التحسين، ثم يطلب مراجعة Process Owner.",
            },
            {
              id: "business-analyst-agent-single-05",
              title: "User Story and Backlog Assistant",
              url: "https://www.atlassian.com/agile/project-management/user-stories",
              note: "يحول المتطلبات إلى Epics وFeatures وUser Stories وAcceptance Criteria. يقترح تقسيم القصص الكبيرة ويكشف Dependencies وEdge Cases، ثم يجهزها للمراجعة قبل دخولها إلى Product Backlog.",
            },
            {
              id: "business-analyst-agent-single-06",
              title: "Requirements Traceability Assistant",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يربط المتطلبات بالأهداف التجارية والقصص والاختبارات ونتائج UAT. عند تعديل متطلب، يوضح العناصر التي قد تتأثر ويجهز Traceability Impact Summary.",
            },
            {
              id: "business-analyst-agent-single-07",
              title: "Solution Evaluation Assistant",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يقارن بدائل الحلول حسب القيمة والتكلفة والجدوى والمخاطر والوقت والقيود التشغيلية. يجهز Decision Matrix ويوضح الافتراضات ونقاط عدم اليقين، دون اختيار الحل أو اعتماد الميزانية بنفسه.",
            },
            {
              id: "business-analyst-agent-single-08",
              title: "Change Impact Assistant",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يحلل Change Requests ويقارن المتطلبات والإصدارات ويحدد أثر التغيير على العمليات والأنظمة والواجهات والبيانات والاختبارات. يجهز Impact Assessment يراجعه المحلل مع الفرق المعنية.",
            },
            {
              id: "business-analyst-agent-single-09",
              title: "UAT and Validation Assistant",
              url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
              note: "يساعد في إعداد UAT Scenarios ومراجعة نتائج الاختبار وتصنيف الملاحظات. يربط كل نتيجة بالـAcceptance Criteria ويكشف الحالات التي تحتاج قرارًا من Business Owner.",
            },
            {
              id: "business-analyst-agent-single-10",
              title: "Business Value Evaluation Assistant",
              url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
              note: "يقارن نتائج الحل بعد الإطلاق بمؤشرات النجاح والـBusiness Case الأصلي. يحلل الفوائد المحققة وغير المحققة ويقترح أسئلة وإجراءات تحسين، ويجهز Post-Implementation Evaluation Draft.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Business Analysis System",
          description:
            "فريق من AI Agents متخصصين في مهام Business Analysis. يتعاونون عبر Orchestrator يستقبل هدف المشروع ويقسم العمل ويربط المخرجات ببعضها، مع وجود Business Analyst مسؤول عن التحقق والاعتماد.",
          agents: {
            businessResearchAgent: {
              title: "Business Research Agent",
              description:
                "متخصص في البحث عن القطاع والسوق والمنافسين والممارسات التجارية والمعلومات التي يحتاجها المشروع.",
              days: [
                {
                  id: "business-analyst-multi-research-01",
                  title: "Research Business Domain and Market",
                  url: "https://www.iiba.org/",
                  note: "يجمع المعلومات عن القطاع ونموذج العمل والعملاء والمنافسين والقيود التنظيمية، ويجهز Business Domain Research Brief مع مصادر المعلومات والأسئلة التي تحتاج تحققًا.",
                },
              ],
            },

            stakeholderAgent: {
              title: "Stakeholder Intelligence Agent",
              description:
                "متخصص في تنظيم معلومات أصحاب المصلحة واكتشاف احتياجاتهم واختلاف توقعاتهم.",
              days: [
                {
                  id: "business-analyst-multi-stakeholder-01",
                  title: "Analyze Stakeholder Needs and Expectations",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يحلل ملاحظات الاجتماعات والمقابلات، ويحدد Stakeholder Needs وInterests وConflicts وOpen Questions، ويجهز Stakeholder Analysis Matrix.",
                },
              ],
            },

            discoveryAgent: {
              title: "Business Discovery Agent",
              description:
                "متخصص في اكتشاف المشكلة التجارية وتحديد الأهداف والنطاق ومعايير النجاح.",
              days: [
                {
                  id: "business-analyst-multi-discovery-01",
                  title: "Define Business Problem and Objectives",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يجمع المعلومات الأولية ويحدد المشكلة والنتائج المطلوبة والقيود والافتراضات. يجهز Problem Statement وBusiness Objectives وDiscovery Questions للمراجعة.",
                },
              ],
            },

            processAnalysisAgent: {
              title: "Business Process Analysis Agent",
              description:
                "متخصص في تحليل العمليات الحالية وتصميم العمليات المستقبلية واكتشاف فرص التحسين.",
              days: [
                {
                  id: "business-analyst-multi-process-01",
                  title: "Analyze AS-IS and TO-BE Processes",
                  url: "https://www.omg.org/spec/BPMN/",
                  note: "يحلل خطوات العملية والمسؤوليات والقرارات والاستثناءات، ويحدد Bottlenecks وHandoffs وRework وAutomation Opportunities. يجهز Process Analysis Report ومخططات أولية للمراجعة.",
                },
              ],
            },

            requirementsAgent: {
              title: "Requirements Engineering Agent",
              description:
                "مسؤول عن تنظيم المتطلبات وصياغتها وتصنيفها وفحص جودتها.",
              days: [
                {
                  id: "business-analyst-multi-requirements-01",
                  title: "Create and Validate Requirements",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يحول المعلومات إلى Business وFunctional وNon-Functional Requirements، ويكشف الغموض والتعارض والنواقص ويجهز Requirements Quality Report.",
                },
              ],
            },

            userStoryAgent: {
              title: "User Story and Acceptance Criteria Agent",
              description:
                "متخصص في تحويل المتطلبات إلى Backlog Items قابلة للفهم والتنفيذ والاختبار.",
              days: [
                {
                  id: "business-analyst-multi-userstory-01",
                  title: "Generate User Stories and Acceptance Criteria",
                  url: "https://www.atlassian.com/agile/project-management/user-stories",
                  note: "يجهز Epics وFeatures وUser Stories وAcceptance Criteria، ويقترح Edge Cases وDependencies وتقسيم القصص الكبيرة إلى وحدات أصغر.",
                },
              ],
            },

            modelingAgent: {
              title: "Business Modeling Agent",
              description:
                "متخصص في تنظيم النماذج والرسومات التي تشرح العمليات والأنظمة والبيانات.",
              days: [
                {
                  id: "business-analyst-multi-modeling-01",
                  title: "Prepare Business and System Models",
                  url: "https://www.omg.org/spec/",
                  note: "يساعد في إعداد BPMN وUse Case Diagrams وActivity Diagrams وData Flow Diagrams وفق المعلومات المعتمدة، ويراجع الاتساق بين المخططات والمتطلبات.",
                },
              ],
            },

            dataAnalysisAgent: {
              title: "Business Data and KPI Agent",
              description:
                "متخصص في تحليل بيانات الأعمال وتعريف مؤشرات الأداء وقياس النتائج التجارية.",
              days: [
                {
                  id: "business-analyst-multi-data-01",
                  title: "Analyze Business Data and KPIs",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يحلل البيانات ومؤشرات الأداء ويكشف الاتجاهات والانحرافات، ويراجع تعريفات KPIs ومصادرها وطرق حسابها، ويجهز Business Performance Analysis.",
                },
              ],
            },

            solutionEvaluationAgent: {
              title: "Solution Evaluation Agent",
              description:
                "متخصص في مقارنة البدائل وتقييم الجدوى والقيمة التجارية والمخاطر.",
              days: [
                {
                  id: "business-analyst-multi-solution-01",
                  title: "Compare Business Solution Options",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يقارن Build وBuy وConfigure والبدائل التشغيلية وفق معايير موحدة، ويجهز Solution Options Matrix توضح التكلفة والقيمة والوقت والمخاطر والاعتماديات.",
                },
              ],
            },

            traceabilityAgent: {
              title: "Requirements Traceability Agent",
              description:
                "متخصص في ربط المتطلبات بالأهداف والقصص والاختبارات والتأكد من اكتمال التغطية.",
              days: [
                {
                  id: "business-analyst-multi-traceability-01",
                  title: "Maintain Requirements Traceability",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يربط كل Requirement بمصدره والهدف التجاري والـUser Story والاختبار المرتبط به. يكتشف المتطلبات التي لم يتم تنفيذها أو اختبارها والعناصر التي لا ترتبط بهدف واضح.",
                },
              ],
            },

            changeImpactAgent: {
              title: "Change Impact Analysis Agent",
              description:
                "متخصص في تحليل طلبات التغيير وتحديد العناصر المتأثرة والقرارات المطلوبة.",
              days: [
                {
                  id: "business-analyst-multi-change-01",
                  title: "Assess Requirements Change Impact",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يقارن الإصدارات ويحلل التغييرات في النطاق والعمليات والأنظمة والبيانات والاختبارات، ويجهز Change Impact Assessment قبل اتخاذ قرار الموافقة.",
                },
              ],
            },

            uatAgent: {
              title: "UAT and Business Validation Agent",
              description:
                "متخصص في إعداد اختبارات قبول المستخدم وتحليل نتائج التحقق من الحل.",
              days: [
                {
                  id: "business-analyst-multi-uat-01",
                  title: "Prepare UAT and Analyze Test Results",
                  url: "https://learn.microsoft.com/en-us/azure/devops/test/overview?view=azure-devops",
                  note: "يحول Acceptance Criteria إلى Test Scenarios ويجمع نتائج UAT ويصنف الملاحظات ويربطها بالمتطلبات، ويجهز UAT Findings Report.",
                },
              ],
            },

            documentationAgent: {
              title: "Business Documentation Agent",
              description:
                "متخصص في إنتاج مستندات التحليل وتنظيم الإصدارات والقرارات والمعرفة.",
              days: [
                {
                  id: "business-analyst-multi-documentation-01",
                  title: "Generate and Maintain Analysis Documents",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "ينشئ مسودات BRD وFRD وMeeting Minutes وDecision Logs وBusiness Rules Catalog وProcess Documentation، ويحافظ على ربط كل مستند بإصداره ومصدره.",
                },
              ],
            },

            businessValueAgent: {
              title: "Business Value Evaluation Agent",
              description:
                "متخصص في قياس القيمة التجارية التي حققها الحل بعد التنفيذ.",
              days: [
                {
                  id: "business-analyst-multi-value-01",
                  title: "Evaluate Solution Business Outcomes",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يقارن Business Case وSuccess Criteria بالنتائج الفعلية بعد الإطلاق، ويحلل Adoption وEfficiency وCost Savings وBusiness KPIs ويجهز Benefits Realization Report.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Business Analysis Orchestrator",
              description:
                "الوكيل المنسق الذي يدير التعاون بين الوكلاء ويجمع مخرجاتهم في حزمة تحليل موحدة.",
              days: [
                {
                  id: "business-analyst-multi-orchestrator-01",
                  title: "Coordinate End-to-End Business Analysis",
                  url: "https://n8n.io/",
                  note: "يستقبل طلب مشروع جديد ويقسمه إلى مهام بحث واكتشاف وتحليل عمليات ومتطلبات ونمذجة وتقييم حلول. يوزع العمل على الوكلاء المناسبين، ويربط كل مخرج بمصدره ويكشف التعارضات والمعلومات الناقصة.",
                },
                {
                  id: "business-analyst-multi-orchestrator-02",
                  title: "Prepare Business Analysis Decision Pack",
                  url: "https://www.iiba.org/knowledgehub/the-business-analysis-standard/",
                  note: "يجمع Problem Statement وStakeholder Needs وProcess Maps وRequirements وGap Analysis وSolution Options وRisks وBusiness KPIs. ينتج Decision Pack يوضح الخيارات والتوصية والافتراضات والقرارات التي يجب أن يعتمدها أصحاب الصلاحية.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Business Analyst
     * ----------------------------------------------------- */

    skills: [
      "Business Analysis",
      "Business Requirements Analysis",
      "Business Problem Identification",
      "Business Needs Assessment",
      "Business Process Analysis",
      "Business Process Improvement",
      "Business Process Modeling",
      "Business Process Reengineering",
      "Business Process Mapping",
      "Business Process Optimization",
      "Business Case Development",
      "Business Model Understanding",
      "Business Strategy Understanding",
      "Business Rules Analysis",
      "Business Impact Analysis",
      "Gap Analysis",
      "Root Cause Analysis",
      "Feasibility Analysis",
      "Cost-Benefit Analysis",
      "ROI Analysis",
      "Risk Analysis",
      "Requirements Elicitation",
      "Requirements Gathering",
      "Requirements Analysis",
      "Requirements Documentation",
      "Requirements Validation",
      "Requirements Verification",
      "Requirements Management",
      "Requirements Prioritization",
      "Requirements Traceability",
      "Requirements Change Management",
      "Functional Requirements",
      "Non-Functional Requirements",
      "Business Requirements Documents (BRD)",
      "Functional Requirements Documents (FRD)",
      "Software Requirements Specifications (SRS)",
      "User Stories",
      "Use Cases",
      "Acceptance Criteria",
      "Use Case Modeling",
      "Activity Diagrams",
      "Sequence Diagrams",
      "Data Flow Diagrams (DFD)",
      "Entity Relationship Diagrams (ERD)",
      "Business Process Model and Notation (BPMN)",
      "Unified Modeling Language (UML)",
      "AS-IS Process Analysis",
      "TO-BE Process Design",
      "Stakeholder Identification",
      "Stakeholder Analysis",
      "Stakeholder Management",
      "Stakeholder Mapping",
      "Stakeholder Communication",
      "Stakeholder Engagement",
      "Requirements Workshops",
      "Business Interviews",
      "Facilitation",
      "Active Listening",
      "Questionnaire Design",
      "Observation Techniques",
      "Document Analysis",
      "User Needs Analysis",
      "Customer Journey Analysis",
      "Process Discovery",
      "Business Workflow Analysis",
      "Data Analysis",
      "Data Interpretation",
      "Data Validation",
      "Data Cleaning",
      "Data Modeling Fundamentals",
      "SQL",
      "Database Fundamentals",
      "Relational Database Concepts",
      "Data Mapping",
      "Data Dictionary Documentation",
      "KPI Definition",
      "KPI Analysis",
      "Performance Measurement",
      "Dashboard Requirements",
      "Business Intelligence Fundamentals",
      "Data Visualization",
      "Statistical Analysis Fundamentals",
      "Microsoft Excel",
      "Microsoft Power BI",
      "Tableau",
      "Google Sheets",
      "SQL Server",
      "PostgreSQL",
      "Requirements Traceability Matrix (RTM)",
      "Business Process Documentation",
      "System Analysis",
      "System Integration Analysis",
      "API Requirements Analysis",
      "API Documentation Review",
      "Functional Testing Support",
      "User Acceptance Testing (UAT)",
      "UAT Scenario Design",
      "Test Case Review",
      "Defect Analysis",
      "Change Impact Assessment",
      "Agile Methodologies",
      "Scrum",
      "Kanban",
      "Waterfall Methodology",
      "Product Backlog Understanding",
      "Sprint Planning Support",
      "Backlog Refinement",
      "Jira",
      "Azure DevOps",
      "Confluence",
      "Microsoft Visio",
      "Lucidchart",
      "Draw.io",
      "Bizagi Modeler",
      "Miro",
      "Figma",
      "Balsamiq",
      "Axure RP",
      "Enterprise Architect",
      "Microsoft Word",
      "Microsoft PowerPoint",
      "Technical Documentation",
      "Business Reporting",
      "Analytical Thinking",
      "Critical Thinking",
      "Logical Reasoning",
      "Problem Solving",
      "Decision-Making Support",
      "Attention to Detail",
      "Communication Skills",
      "Presentation Skills",
      "Negotiation",
      "Conflict Resolution",
      "Time Management",
      "Organization Skills",
      "Adaptability",
      "Collaboration",
      "Cross-Functional Coordination",
      "Business and Technical Communication",
      "Documentation Quality Assurance",
      "Continuous Improvement",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Business Analyst باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "تحليل الأعمال / تحليل المتطلبات والعمليات",
      level: "المستوى المهني",
      title: "Business Analyst",
      arabicTitle: "محلل أعمال",
      intro:
        "محلل الأعمال هو حلقة الوصل بين احتياجات المؤسسة والحلول التي تنفذها فرق العمل والتكنولوجيا. يفهم المشكلات التجارية، ويحلل العمليات، ويجمع المتطلبات، ويوثقها، ويساعد أصحاب المصلحة على الوصول إلى حلول قابلة للتنفيذ والقياس.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "عن التخصص",
      roleSummaryText:
        "يعمل Business Analyst على فهم احتياجات الأعمال وتحويلها إلى متطلبات واضحة يمكن للفرق المختصة تنفيذها والتحقق منها. يبدأ بفهم المشكلة وأهداف المؤسسة، ثم يجمع المعلومات من أصحاب المصلحة، ويحلل العمليات الحالية، ويحدد الفجوات، ويقترح العمليات والحلول المستقبلية. تشمل مخرجاته مستندات المتطلبات مثل BRD وFRD، وUser Stories وUse Cases وBPMN Diagrams وAcceptance Criteria، وقد يشارك في تحليل البيانات ومراجعة التكاملات ودعم اختبارات قبول المستخدم. يعمل في قطاعات مثل البنوك والتجارة الإلكترونية والاتصالات والرعاية الصحية والأنظمة الحكومية وشركات البرمجيات والاستشارات.",

      focus: "مجالات التركيز",
      focusItems: [
        "تحليل احتياجات الأعمال وتحديد المشكلات والفرص.",
        "جمع المتطلبات من أصحاب المصلحة والمستخدمين.",
        "تحليل العمليات الحالية وتصميم العمليات المستقبلية.",
        "كتابة وتوثيق Business وFunctional Requirements.",
        "إعداد User Stories وUse Cases وAcceptance Criteria.",
        "نمذجة العمليات والأنظمة باستخدام BPMN وUML.",
        "تحليل الفجوات والتأثير والمخاطر والتغييرات.",
        "ترتيب أولويات المتطلبات وربطها بالقيمة التجارية.",
        "تحليل البيانات ومؤشرات الأداء عند الحاجة.",
        "التعاون مع فرق التطوير والاختبار والمنتج والأعمال.",
        "دعم UAT والتحقق من أن الحل يلبي الاحتياجات.",
        "تقييم الحلول وقياس نتائجها بعد التنفيذ.",
      ],

      organize: "حدود المسؤولية والتعاون",
      organizeText:
        "Business Analyst مسؤول عن فهم المشكلة التجارية وتحليل احتياجات أصحاب المصلحة وتوثيق المتطلبات والعمليات والتحقق من أن الحل يلبي الاحتياج. يختلف عن Data Analyst الذي يركز بصورة أكبر على تحليل البيانات واستخراج الأنماط والرؤى، وعن Business Systems Analyst الذي يميل إلى تحليل الأنظمة والمتطلبات التقنية والتكاملات بدرجة أعمق. أما Product Manager فيقود اتجاه المنتج وأولوياته ونتائجه التجارية، بينما Project Manager يدير نطاق المشروع وجدوله وموارده ومخاطره. وقد تتداخل هذه الأدوار حسب حجم المؤسسة وطبيعة المشروع.",

      sourceTitle: "مصادر التعلم والتخصص",
      sourceHelp:
        "مصادر مهنية وتعليمية لفهم تحليل الأعمال وممارساته، ومتابعة الخبراء والمجتمعات والأدوات المستخدمة في المجال.",
      emptySource: "لا توجد مصادر متاحة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم عمل Business Analyst",
      dayIntro:
        "تختلف مسؤوليات محلل الأعمال حسب الخبرة وحجم المشروع وطبيعة المؤسسة. اختر المستوى لاستكشاف المهام اليومية المتوقعة.",
      junior: "Junior Business Analyst",
      senior: "Senior Business Analyst",
      noDaysJunior: "لا توجد مهام يومية مسجلة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مسجلة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "هذا التخصص يجمع بين فهم الأعمال والتفكير التحليلي والتواصل والتوثيق. لا يشترط أن يكون كل Business Analyst مبرمجًا؛ فمستوى SQL وتحليل البيانات والمعرفة التقنية يعتمد على طبيعة القطاع والمشروع ومتطلبات الوظيفة.",
      tabList: "أقسام التخصص",
      savingNote:
        "تُستخدم هذه المعلومات لبناء ملف مهني يعكس مهاراتك وخبراتك في تحليل الأعمال.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Business Analysis / Requirements & Process Analysis",
      level: "Professional Level",
      title: "Business Analyst",
      arabicTitle: "Business Analyst",
      intro:
        "A Business Analyst bridges organizational needs and the solutions delivered by business and technology teams. They investigate business problems, analyze processes, elicit and document requirements, and help stakeholders define practical, measurable solutions.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "A Business Analyst understands business needs and translates them into clear requirements that delivery teams can implement and validate. The role begins with understanding business problems and organizational objectives, followed by stakeholder engagement, current-state analysis, gap identification, and future-state solution definition. Typical deliverables include BRDs, FRDs, User Stories, Use Cases, BPMN Diagrams, and Acceptance Criteria. Business Analysts may also contribute to data analysis, integration requirements, and User Acceptance Testing. They work across industries such as banking, e-commerce, telecommunications, healthcare, government, software development, and consulting.",

      focus: "Key Focus Areas",
      focusItems: [
        "Analyzing business needs, problems, and opportunities.",
        "Eliciting requirements from stakeholders and users.",
        "Analyzing current processes and designing future-state processes.",
        "Writing and documenting business and functional requirements.",
        "Creating User Stories, Use Cases, and Acceptance Criteria.",
        "Modeling business processes and systems using BPMN and UML.",
        "Performing gap, impact, change, and risk analysis.",
        "Prioritizing requirements based on business value.",
        "Analyzing data and performance indicators when needed.",
        "Collaborating with development, testing, product, and business teams.",
        "Supporting UAT and validating delivered solutions.",
        "Evaluating solutions and measuring their outcomes.",
      ],

      organize: "Role Boundaries & Collaboration",
      organizeText:
        "A Business Analyst focuses on understanding business problems, analyzing stakeholder needs, documenting requirements and processes, and validating whether solutions address those needs. A Data Analyst focuses more heavily on data analysis, patterns, and insights. A Business Systems Analyst typically goes deeper into system behavior, technical requirements, and integrations. A Product Manager leads product direction, priorities, and business outcomes, while a Project Manager manages project scope, schedules, resources, and risks. These responsibilities may overlap depending on the organization and project.",

      sourceTitle: "Learning & Professional Sources",
      sourceHelp:
        "Professional and educational resources for learning business analysis practices, following experts and communities, and exploring industry tools.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Life of a Business Analyst",
      dayIntro:
        "Daily responsibilities vary depending on experience, project size, and organizational context. Select a level to explore typical responsibilities.",
      junior: "Junior Business Analyst",
      senior: "Senior Business Analyst",
      noDaysJunior:
        "No daily tasks are currently registered for the Junior level.",
      noDaysSenior:
        "No daily tasks are currently registered for the Senior level.",
      dayNumber: "Task",
      profileNote:
        "This role combines business understanding, analytical thinking, communication, and documentation. Not every Business Analyst needs to write code; the required level of SQL, data analysis, and technical knowledge depends on the industry, project, and job requirements.",
      tabList: "Role Sections",
      savingNote:
        "This information helps build a professional profile reflecting your business analysis skills and experience.",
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
      "[Business Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "11-business-analyst",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Business Analyst] Failed to register profile.");
    return;
  }

  console.info("[Business Analyst] Profile registered successfully.");
})();
