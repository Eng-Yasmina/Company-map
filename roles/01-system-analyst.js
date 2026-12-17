(() => {
  "use strict";

  /* =========================================================
   * 1. System Analyst DATA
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
          title: "IIBA",
          url: "https://www.youtube.com/@IIBA",
          note: "مصادر تعليمية متخصصة في Business Analysis وتحليل المتطلبات وتطوير مهارات محلل النظم.",
        },
        {
          id: "source-yt-2",
          title: "The BA Guide",
          url: "https://www.youtube.com/@TheBAGuide",
          note: "شروحات عملية في تحليل الأعمال وكتابة المتطلبات وUML وعمليات تحليل الأنظمة.",
        },
        {
          id: "source-yt-3",
          title: "Lucid Software",
          url: "https://www.youtube.com/@LucidSoftware",
          note: "تعلم رسم Flowcharts وProcess Mapping وUML وVisual Documentation.",
        },
        {
          id: "source-yt-4",
          title: "Visual Paradigm",
          url: "https://www.youtube.com/@VisualParadigm",
          note: "شروحات عملية في UML Diagrams وSystem Modeling وSoftware Design.",
        },
        {
          id: "source-yt-5",
          title: "Atlassian",
          url: "https://www.youtube.com/@Atlassian",
          note: "تعلم إدارة المتطلبات والمشروعات والتعاون بين فرق Business وDevelopment.",
        },
        {
          id: "source-yt-6",
          title: "Microsoft Developer",
          url: "https://www.youtube.com/@MicrosoftDeveloper",
          note: "فهم الأنظمة البرمجية وواجهات API وقواعد البيانات والتكامل بين الأنظمة.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "IIBA",
          url: "https://www.facebook.com/IIBA/",
          note: "متابعة أخبار Business Analysis والشهادات المهنية والفعاليات.",
        },
        {
          id: "source-fb-2",
          title: "Atlassian",
          url: "https://www.facebook.com/Atlassian/",
          note: "محتوى حول إدارة المشروعات وتحليل المتطلبات والتعاون بين الفرق.",
        },
        {
          id: "source-fb-3",
          title: "Lucid",
          url: "https://www.facebook.com/LucidSoftware/",
          note: "مصادر حول توثيق العمليات ورسم الأنظمة والمخططات.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "IIBA",
          url: "https://www.instagram.com/iiba_global/",
          note: "محتوى مهني ونصائح لتطوير مهارات تحليل الأعمال.",
        },
        {
          id: "source-ig-2",
          title: "Atlassian",
          url: "https://www.instagram.com/atlassian/",
          note: "أفكار حول تنظيم العمل وإدارة المتطلبات والتعاون.",
        },
        {
          id: "source-ig-3",
          title: "Lucid",
          url: "https://www.instagram.com/lucidsoftware/",
          note: "أمثلة مرئية لتصميم العمليات والمخططات وتوضيح الأفكار.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "IIBA Community",
          url: "https://www.iiba.org/",
          note: "مجتمع مهني متخصص في Business Analysis وتطوير المهارات والشهادات.",
        },
        {
          id: "source-community-2",
          title: "Reddit Business Analysis",
          url: "https://www.reddit.com/r/businessanalysis/",
          note: "مناقشات وتجارب عملية حول العمل في مجال تحليل الأعمال والنظم.",
        },
        {
          id: "source-community-3",
          title: "Reddit Systems Engineering",
          url: "https://www.reddit.com/r/systems_engineering/",
          note: "مناقشات حول تحليل الأنظمة وتصميمها وإدارة المتطلبات.",
        },
        {
          id: "source-community-4",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/",
          note: "مجتمع تقني للبحث عن حلول المشكلات البرمجية والتكاملات وقواعد البيانات.",
        },
        {
          id: "source-community-5",
          title: "Atlassian Community",
          url: "https://community.atlassian.com/",
          note: "مناقشة استخدام Jira وConfluence وإدارة المتطلبات والعمليات.",
        },
        {
          id: "source-community-6",
          title: "Microsoft Learn Community",
          url: "https://learn.microsoft.com/en-us/answers/",
          note: "مجتمع لمناقشة تقنيات Microsoft والأنظمة وقواعد البيانات والتكاملات.",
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
        title: "System Analysis Fundamentals",
        url: "https://www.ibm.com/think/topics/systems-analysis",
        note: "فهم أساسيات تحليل الأنظمة وتحديد احتياجات العمل وتحويلها إلى متطلبات وحلول تقنية.",
      },
      {
        id: "knowledge-2",
        title: "Systems Development Life Cycle (SDLC)",
        url: "https://www.geeksforgeeks.org/software-development-life-cycle-sdlc/",
        note: "مراحل تطوير الأنظمة من التخطيط والتحليل والتصميم إلى التنفيذ والاختبار والصيانة.",
      },
      {
        id: "knowledge-3",
        title: "Requirements Engineering",
        url: "https://www.ibm.com/think/topics/requirements-management",
        note: "كيفية جمع وتحليل وتوثيق وإدارة متطلبات الأنظمة ومتابعة تنفيذها.",
      },
      {
        id: "knowledge-4",
        title: "Functional Requirements",
        url: "https://www.atlassian.com/agile/product-management/requirements",
        note: "تحديد الوظائف والخدمات التي يجب أن يوفرها النظام للمستخدمين.",
      },
      {
        id: "knowledge-5",
        title: "Non-Functional Requirements",
        url: "https://www.ibm.com/think/topics/nonfunctional-requirements",
        note: "تحديد متطلبات الأداء والأمان والاعتمادية وقابلية التوسع وسهولة الاستخدام.",
      },
      {
        id: "knowledge-6",
        title: "Business Requirements Document (BRD)",
        url: "https://www.iiba.org/",
        note: "توثيق أهداف المشروع واحتياجات العمل والنطاق والمتطلبات الأساسية.",
      },
      {
        id: "knowledge-7",
        title: "Software Requirements Specification (SRS)",
        url: "https://standards.ieee.org/ieee/29148/6937/",
        note: "توثيق مواصفات النظام ومتطلباته الوظيفية وغير الوظيفية بطريقة منظمة.",
      },
      {
        id: "knowledge-8",
        title: "UML Fundamentals",
        url: "https://www.uml.org/",
        note: "فهم لغة النمذجة الموحدة واستخدامها في تمثيل الأنظمة وسلوكها وبنيتها.",
      },
      {
        id: "knowledge-9",
        title: "Use Case Diagrams",
        url: "https://www.uml-diagrams.org/use-case-diagrams.html",
        note: "تمثيل تفاعل المستخدمين والأنظمة الخارجية مع وظائف النظام.",
      },
      {
        id: "knowledge-10",
        title: "Activity Diagrams",
        url: "https://www.uml-diagrams.org/activity-diagrams.html",
        note: "توضيح خطوات العمليات وتدفق الأنشطة ونقاط اتخاذ القرار داخل النظام.",
      },
      {
        id: "knowledge-11",
        title: "Sequence Diagrams",
        url: "https://www.uml-diagrams.org/sequence-diagrams.html",
        note: "توضيح التفاعلات بين المستخدمين ومكونات النظام بترتيب زمني.",
      },
      {
        id: "knowledge-12",
        title: "Class Diagrams",
        url: "https://www.uml-diagrams.org/class-diagrams-overview.html",
        note: "تمثيل الكيانات والكلاسات والخصائص والعلاقات داخل النظام.",
      },
      {
        id: "knowledge-13",
        title: "Business Process Modeling (BPMN)",
        url: "https://www.omg.org/bpmn/",
        note: "نمذجة عمليات الأعمال وتوضيح الأنشطة والأحداث والقرارات ومسارات العمل.",
      },
      {
        id: "knowledge-14",
        title: "Data Flow Diagrams (DFD)",
        url: "https://www.visual-paradigm.com/guide/data-flow-diagram/what-is-data-flow-diagram/",
        note: "تمثيل حركة البيانات بين العمليات ومصادر البيانات والجهات الخارجية.",
      },
      {
        id: "knowledge-15",
        title: "Entity Relationship Diagrams (ERD)",
        url: "https://www.lucidchart.com/pages/er-diagrams",
        note: "فهم الكيانات وخصائصها والعلاقات بينها لتصميم قواعد البيانات.",
      },
      {
        id: "knowledge-16",
        title: "Database Fundamentals",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
        note: "فهم الجداول والعلاقات والمفاتيح الأساسية والخارجية والاستعلامات وإدارة البيانات.",
      },
      {
        id: "knowledge-17",
        title: "SQL Fundamentals",
        url: "https://www.w3schools.com/sql/",
        note: "استخدام SQL لاسترجاع البيانات وإضافتها وتعديلها وتحليلها والتحقق من صحتها.",
      },
      {
        id: "knowledge-18",
        title: "API Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction",
        note: "فهم كيفية تواصل الأنظمة والتطبيقات من خلال واجهات برمجة التطبيقات.",
      },
      {
        id: "knowledge-19",
        title: "REST API Architecture",
        url: "https://restfulapi.net/",
        note: "فهم مبادئ REST وHTTP Methods وEndpoints وStatus Codes وRequest وResponse.",
      },
      {
        id: "knowledge-20",
        title: "JSON & XML",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON",
        note: "فهم تنسيقات تبادل البيانات بين الأنظمة والتطبيقات.",
      },
      {
        id: "knowledge-21",
        title: "Agile Methodology",
        url: "https://agilemanifesto.org/",
        note: "فهم مبادئ Agile والعمل التكراري والتعاون المستمر بين فرق التطوير وأصحاب المصلحة.",
      },
      {
        id: "knowledge-22",
        title: "Scrum Framework",
        url: "https://scrumguides.org/",
        note: "فهم الأدوار والاجتماعات والـ Artifacts ودورة العمل داخل فرق Scrum.",
      },
      {
        id: "knowledge-23",
        title: "User Stories",
        url: "https://www.atlassian.com/agile/project-management/user-stories",
        note: "كتابة متطلبات المستخدم بصيغة توضح من المستخدم وماذا يريد ولماذا.",
      },
      {
        id: "knowledge-24",
        title: "Acceptance Criteria",
        url: "https://www.atlassian.com/work-management/project-management/acceptance-criteria",
        note: "تحديد الشروط التي يجب تحقيقها لقبول تنفيذ المتطلبات.",
      },
      {
        id: "knowledge-25",
        title: "Gap Analysis",
        url: "https://www.iiba.org/",
        note: "مقارنة الوضع الحالي بالوضع المستهدف وتحديد الفجوات والاحتياجات اللازمة للوصول إلى الحل.",
      },
      {
        id: "knowledge-26",
        title: "Stakeholder Analysis",
        url: "https://www.iiba.org/",
        note: "تحديد أصحاب المصلحة واحتياجاتهم وتأثيرهم وطريقة التواصل معهم.",
      },
      {
        id: "knowledge-27",
        title: "System Integration",
        url: "https://www.ibm.com/think/topics/system-integration",
        note: "فهم طرق ربط الأنظمة المختلفة وتبادل البيانات بينها.",
      },
      {
        id: "knowledge-28",
        title: "Software Architecture Fundamentals",
        url: "https://martinfowler.com/architecture/",
        note: "فهم المكونات الرئيسية للأنظمة والعلاقات بينها والقرارات المعمارية الأساسية.",
      },
      {
        id: "knowledge-29",
        title: "Data Modeling",
        url: "https://www.ibm.com/think/topics/data-modeling",
        note: "تحليل البيانات وتحديد الكيانات والخصائص والعلاقات والقواعد المرتبطة بها.",
      },
      {
        id: "knowledge-30",
        title: "System Security Fundamentals",
        url: "https://owasp.org/www-project-top-ten/",
        note: "فهم أساسيات أمن التطبيقات والصلاحيات والتحكم في الوصول ومخاطر الأنظمة.",
      },
      {
        id: "knowledge-31",
        title: "Change Management",
        url: "https://www.iiba.org/",
        note: "إدارة التغييرات في متطلبات النظام وتقييم تأثيرها وتوثيق الموافقات.",
      },
      {
        id: "knowledge-32",
        title: "Requirements Traceability Matrix (RTM)",
        url: "https://www.atlassian.com/",
        note: "ربط المتطلبات بحالات الاختبار والتصميم والتنفيذ لضمان تغطيتها ومتابعة حالتها.",
      },
      {
        id: "knowledge-33",
        title: "User Acceptance Testing (UAT)",
        url: "https://www.ibm.com/think/topics/user-acceptance-testing",
        note: "فهم اختبار قبول المستخدم والتحقق من أن النظام يلبي احتياجات العمل الفعلية.",
      },
      {
        id: "knowledge-34",
        title: "System Documentation",
        url: "https://www.atlassian.com/software/confluence",
        note: "إعداد وتحديث المستندات التقنية ووثائق العمليات والمتطلبات وسيناريوهات الاستخدام.",
      },
      {
        id: "knowledge-35",
        title: "Domain-Driven Design Fundamentals",
        url: "https://martinfowler.com/tags/domain%20driven%20design.html",
        note: "فهم نمذجة مجال العمل وربط تصميم النظام بمفاهيم وقواعد المجال التجاري.",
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
          title: "Paper Requirement Documents",
          year: 1900,
          url: "",
          note: "قبل ظهور برامج إدارة المتطلبات، كان محللو الأنظمة يوثقون احتياجات العمل يدويًا في دفاتر ومستندات ورقية، مع تسجيل المشكلات والحلول المقترحة وملاحظات أصحاب المصلحة.",
        },
        {
          id: "before-2",
          title: "Hand-Drawn Flowcharts",
          year: 1920,
          url: "",
          note: "رسم خطوات العمل وتدفق المعلومات يدويًا باستخدام الورق والأقلام لتوضيح العمليات وتسلسل القرارات ونقاط التعطّل.",
        },
        {
          id: "before-3",
          title: "Index Cards and Requirement Boards",
          year: 1960,
          url: "",
          note: "استخدام البطاقات واللوحات الورقية لتنظيم المتطلبات وتصنيف المهام وترتيب الأولويات ومتابعة حالة العمل أثناء الاجتماعات.",
        },
        {
          id: "before-4",
          title: "Whiteboards and Sticky Notes",
          year: 1970,
          url: "",
          note: "استخدام السبورات والملاحظات اللاصقة في جلسات تحليل الأعمال وورش العمل لرسم العمليات وتجميع الأفكار وتحديد العلاقات بين المتطلبات.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/en-us/microsoft-365/word",
          note: "إعداد مستندات BRD وSRS والتقارير ووثائق تحليل الأنظمة وتوثيق متطلبات أصحاب المصلحة.",
        },
        {
          id: "software-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تنظيم المتطلبات وإعداد Requirement Matrices وتحليل البيانات وتتبع المشكلات ومقارنة الحلول.",
        },
        {
          id: "software-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "عرض نتائج التحليل والحلول المقترحة والعمليات على أصحاب المصلحة وفرق الإدارة والتطوير.",
        },
        {
          id: "software-4",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "رسم Flowcharts وProcess Diagrams وSystem Architecture Diagrams لتوضيح طريقة عمل الأنظمة والعمليات.",
        },
        {
          id: "software-5",
          title: "Microsoft SQL Server Management Studio",
          year: 1997,
          url: "https://learn.microsoft.com/en-us/ssms/",
          note: "إدارة قواعد بيانات SQL Server وفحص الجداول والعلاقات وتنفيذ استعلامات SQL للتحقق من البيانات.",
        },
        {
          id: "software-6",
          title: "MySQL Workbench",
          year: 2000,
          url: "https://www.mysql.com/products/workbench/",
          note: "تصميم قواعد البيانات وإنشاء ERD وإدارة قواعد بيانات MySQL وفهم العلاقات بين الكيانات.",
        },
        {
          id: "software-7",
          title: "Enterprise Architect",
          year: 2000,
          url: "https://sparxsystems.com/products/ea/",
          note: "نمذجة الأنظمة والعمليات باستخدام UML وإدارة المتطلبات وربطها بمكونات النظام والتصميم المعماري.",
        },
        {
          id: "software-8",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار APIs وفهم Requests وResponses والتحقق من البيانات المتبادلة والتكامل بين الأنظمة.",
        },
        {
          id: "software-9",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "إنشاء UML وERD وDFD ومخططات العمليات والأنظمة والتعاون مع فرق العمل في مراجعة التصميم.",
        },
        {
          id: "software-10",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة المتطلبات والمهام والـ User Stories والـ Backlogs ومتابعة تنفيذ المشروعات مع فرق التطوير.",
        },
        {
          id: "software-11",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "كتابة وتوثيق BRD وSRS والمتطلبات وسيناريوهات الاستخدام والقرارات التقنية ومشاركة المعرفة بين الفرق.",
        },
        {
          id: "software-12",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "مراجعة مستودعات الأكواد والوثائق التقنية ومتابعة التغييرات وفهم طريقة تنفيذ المتطلبات بالتعاون مع المطورين.",
        },
        {
          id: "software-13",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "مشاركة جداول المتطلبات ومتابعة التعديلات والتعاون المباشر مع فرق العمل وإعداد تقارير المشروع.",
        },
        {
          id: "software-14",
          title: "Draw.io (diagrams.net)",
          year: 2011,
          url: "https://www.drawio.com/",
          note: "رسم مخططات الأنظمة والعمليات والعلاقات بين المكونات باستخدام أداة مرنة ومجانية.",
        },
        {
          id: "software-15",
          title: "Bizagi Modeler",
          year: 2007,
          url: "https://www.bizagi.com/en/platform/modeler",
          note: "رسم وتوثيق Business Process Models باستخدام BPMN وتحليل خطوات العمليات وتحديد فرص التحسين.",
        },
        {
          id: "software-16",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "الاتصال بقواعد بيانات متعددة وفحص الجداول والعلاقات وتنفيذ استعلامات SQL وتحليل البيانات.",
        },
        {
          id: "software-17",
          title: "pgAdmin",
          year: 1998,
          url: "https://www.pgadmin.org/",
          note: "إدارة قواعد بيانات PostgreSQL وتنفيذ الاستعلامات وفحص البيانات والجداول والعلاقات.",
        },
        {
          id: "software-18",
          title: "Balsamiq",
          year: 2008,
          url: "https://balsamiq.com/",
          note: "إنشاء Wireframes أولية لتوضيح وظائف الشاشات وتدفقات المستخدم قبل بدء تصميم الواجهات النهائية.",
        },
        {
          id: "software-19",
          title: "PlantUML",
          year: 2009,
          url: "https://plantuml.com/",
          note: "إنشاء UML Diagrams باستخدام النصوص والأكواد، مثل Use Case وSequence وClass Diagrams.",
        },
        {
          id: "software-20",
          title: "Google Forms",
          year: 2008,
          url: "https://forms.google.com/",
          note: "جمع متطلبات المستخدمين وآرائهم وإجراء الاستبيانات الأولية أثناء مرحلة تحليل الأعمال.",
        },
        {
          id: "software-21",
          title: "Microsoft Azure DevOps",
          year: 2018,
          url: "https://azure.microsoft.com/en-us/products/devops",
          note: "إدارة المتطلبات والـ Backlogs والـ Work Items ومتابعة دورة تطوير البرمجيات والتعاون مع فرق التطوير.",
        },
        {
          id: "software-22",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تنظيم ورش العمل ورسم العمليات وتحليل الأفكار وتوثيق المتطلبات بصريًا والتعاون مع أصحاب المصلحة.",
        },
        {
          id: "software-23",
          title: "Visual Paradigm",
          year: 2002,
          url: "https://www.visual-paradigm.com/",
          note: "إنشاء UML Diagrams وBPMN وERD ونماذج تصميم الأنظمة وتوثيق العلاقات بين مكوناتها.",
        },
        {
          id: "software-24",
          title: "IBM Blueworks Live",
          year: 2010,
          url: "https://www.ibm.com/products/blueworkslive",
          note: "تحليل وتوثيق عمليات الأعمال والتعاون في تصميم الإجراءات وتحسينها ومشاركة نماذج العمليات.",
        },
        {
          id: "software-25",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم ملاحظات الاجتماعات والمتطلبات والمهام والوثائق الخاصة بالمشروعات في مساحة عمل مشتركة.",
        },
        {
          id: "software-26",
          title: "Swagger / OpenAPI",
          year: 2011,
          url: "https://swagger.io/",
          note: "قراءة وتوثيق API Specifications وفهم Endpoints وParameters وRequests وResponses والبيانات المتبادلة بين الأنظمة.",
        },
        {
          id: "software-27",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "مراجعة تصميم واجهات المستخدم وتحليل User Flows وفهم تفاعلات الشاشات والتعاون مع فرق UI/UX.",
        },
        {
          id: "software-28",
          title: "Mermaid",
          year: 2019,
          url: "https://mermaid.js.org/",
          note: "إنشاء Flowcharts وSequence Diagrams وERD ومخططات العمليات باستخدام نصوص قابلة للتعديل داخل الوثائق ومستودعات الأكواد.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعدة محلل الأنظمة في فهم الأكواد الموجودة واقتراح أمثلة SQL وAPI Requests وشرح المنطق البرمجي أثناء التعاون مع المطورين.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحليل متطلبات أصحاب المصلحة وتحويلها إلى User Stories وAcceptance Criteria، وتلخيص الاجتماعات، واكتشاف الغموض والتعارض بين المتطلبات، واقتراح سيناريوهات الاستخدام.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات BRD وSRS الطويلة، ومراجعة المتطلبات، واكتشاف التناقضات والثغرات، وصياغة وثائق تحليل الأنظمة وسيناريوهات الاختبار.",
        },
        {
          id: "ai-4",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل المستندات والمعلومات، وتلخيص اجتماعات العمل، ومقارنة المتطلبات، والمساعدة في إعداد التقارير وسيناريوهات استخدام النظام.",
        },
        {
          id: "ai-5",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "تحويل ملاحظات الاجتماعات إلى مستندات ومتطلبات منظمة، وتلخيص المعلومات داخل Word وExcel وPowerPoint، وإعداد عروض نتائج التحليل.",
        },
        {
          id: "ai-6",
          title: "Miro AI",
          year: 2023,
          url: "https://miro.com/ai/",
          note: "تلخيص مخرجات ورش العمل، وتجميع الملاحظات المتشابهة، وتحويل الأفكار إلى مخططات وتنظيم جلسات تحليل المتطلبات بصريًا.",
        },
        {
          id: "ai-7",
          title: "Notion AI",
          year: 2023,
          url: "https://www.notion.com/product/ai",
          note: "تلخيص ملاحظات الاجتماعات والوثائق، واستخراج المهام والقرارات، وتحسين صياغة المتطلبات والبحث داخل مساحة معرفة المشروع.",
        },
        {
          id: "ai-8",
          title: "Atlassian Intelligence",
          year: 2023,
          url: "https://www.atlassian.com/platform/artificial-intelligence",
          note: "المساعدة في صياغة أو تحسين أو تلخيص محتوى Jira وConfluence، وتحويل المعلومات إلى مهام ووثائق أكثر وضوحًا.",
        },
        {
          id: "ai-9",
          title: "Lucid AI",
          year: 2024,
          url: "https://lucid.co/ai",
          note: "تسريع إنشاء المخططات من الأوصاف النصية، وتنظيم الأفكار والعمليات بصريًا، والمساعدة في تحويل المتطلبات إلى Diagrams قابلة للمراجعة.",
        },
        {
          id: "ai-10",
          title: "Atlassian Rovo",
          year: 2025,
          url: "https://www.atlassian.com/software/rovo",
          note: "البحث الذكي داخل معرفة المؤسسة ومشروعات Jira وConfluence، وتلخيص المهام، واقتراح تقسيم المتطلبات إلى مهام فرعية، وإنشاء محتوى وأتمتة إجراءات العمل باستخدام سياق المشروع.",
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
        title: "Complete System Analysis Project",
        url: "https://www.ibm.com/think/topics/systems-analysis",
        note: "تنفيذ مشروع تحليل نظام متكامل يبدأ بفهم المشكلة واحتياجات العمل وجمع المتطلبات، وينتهي بتوثيق الحل المقترح والمخططات.",
      },
      {
        id: "practice-2",
        title: "Requirements Gathering Workshop",
        url: "https://www.iiba.org/",
        note: "تنظيم جلسات مع أصحاب المصلحة لجمع المتطلبات باستخدام المقابلات والاستبيانات وورش العمل وتحليل المستندات.",
      },
      {
        id: "practice-3",
        title: "Business Requirements Document (BRD)",
        url: "https://www.iiba.org/",
        note: "إعداد BRD لمشروع حقيقي أو افتراضي يتضمن أهداف العمل والنطاق والمشكلات الحالية والمتطلبات والقيود.",
      },
      {
        id: "practice-4",
        title: "Software Requirements Specification (SRS)",
        url: "https://standards.ieee.org/ieee/29148/6937/",
        note: "كتابة مستند SRS يوضح وظائف النظام والمتطلبات غير الوظيفية وقواعد العمل والواجهات والتكاملات.",
      },
      {
        id: "practice-5",
        title: "Functional Requirements Documentation",
        url: "https://www.atlassian.com/agile/product-management/requirements",
        note: "تحويل احتياجات المستخدمين إلى متطلبات وظيفية واضحة وقابلة للفهم والتنفيذ والاختبار.",
      },
      {
        id: "practice-6",
        title: "Non-Functional Requirements Analysis",
        url: "https://www.ibm.com/think/topics/nonfunctional-requirements",
        note: "تحديد متطلبات الأداء والأمان والتوافر وقابلية التوسع وسهولة الاستخدام لنظام معين.",
      },
      {
        id: "practice-7",
        title: "Use Case Modeling",
        url: "https://www.uml-diagrams.org/use-case-diagrams.html",
        note: "إنشاء Use Case Diagram لنظام بنكي أو متجر إلكتروني أو نظام إدارة مستشفى وتحديد المستخدمين والوظائف.",
      },
      {
        id: "practice-8",
        title: "Activity Diagram Design",
        url: "https://www.uml-diagrams.org/activity-diagrams.html",
        note: "رسم Activity Diagrams لتوضيح خطوات العمليات والقرارات والمسارات البديلة داخل النظام.",
      },
      {
        id: "practice-9",
        title: "Sequence Diagram Design",
        url: "https://www.uml-diagrams.org/sequence-diagrams.html",
        note: "رسم Sequence Diagrams لتوضيح التفاعل بين المستخدم وواجهة النظام والخدمات وقاعدة البيانات.",
      },
      {
        id: "practice-10",
        title: "Class Diagram Design",
        url: "https://www.uml-diagrams.org/class-diagrams-overview.html",
        note: "تصميم Class Diagram يوضح الكيانات والخصائص والعلاقات والعمليات الأساسية للنظام.",
      },
      {
        id: "practice-11",
        title: "Business Process Modeling",
        url: "https://www.omg.org/bpmn/",
        note: "تحليل عملية عمل قائمة وتحويلها إلى BPMN Diagram يوضح الأنشطة والمسؤوليات ونقاط اتخاذ القرار.",
      },
      {
        id: "practice-12",
        title: "Data Flow Diagram (DFD)",
        url: "https://www.visual-paradigm.com/guide/data-flow-diagram/what-is-data-flow-diagram/",
        note: "إنشاء DFD لنظام يوضح مصادر البيانات والعمليات وتدفق المعلومات ومخازن البيانات.",
      },
      {
        id: "practice-13",
        title: "Entity Relationship Diagram (ERD)",
        url: "https://www.lucidchart.com/pages/er-diagrams",
        note: "تصميم ERD لنظام إدارة العملاء أو الطلبات أو المخزون مع تحديد العلاقات والمفاتيح الأساسية والخارجية.",
      },
      {
        id: "practice-14",
        title: "SQL Data Analysis",
        url: "https://www.w3schools.com/sql/",
        note: "كتابة استعلامات SQL لفحص البيانات ومراجعة العلاقات واكتشاف التكرار والتحقق من صحة البيانات.",
      },
      {
        id: "practice-15",
        title: "Database Requirements Analysis",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
        note: "تحليل احتياجات النظام من البيانات وتحديد الجداول والحقول والعلاقات وقواعد تخزين البيانات.",
      },
      {
        id: "practice-16",
        title: "API Requirements Documentation",
        url: "https://swagger.io/specification/",
        note: "توثيق متطلبات API وتحديد Endpoints وHTTP Methods وRequest Parameters وResponse Structure.",
      },
      {
        id: "practice-17",
        title: "Postman API Testing",
        url: "https://www.postman.com/",
        note: "اختبار APIs وفحص Requests وResponses وأكواد الاستجابة والتحقق من توافق التكامل مع متطلبات النظام.",
      },
      {
        id: "practice-18",
        title: "System Integration Analysis",
        url: "https://www.ibm.com/think/topics/system-integration",
        note: "تصميم سيناريو تكامل بين نظام CRM ونظام ERP وخدمة دفع إلكتروني وتوثيق تدفق البيانات.",
      },
      {
        id: "practice-19",
        title: "Gap Analysis Project",
        url: "https://www.iiba.org/",
        note: "مقارنة الوضع الحالي للنظام بالوضع المستهدف وتحديد الفجوات التقنية والتشغيلية والوظيفية.",
      },
      {
        id: "practice-20",
        title: "As-Is and To-Be Process Modeling",
        url: "https://www.bizagi.com/en/platform/modeler",
        note: "رسم العمليات الحالية As-Is والعمليات المقترحة To-Be وتحديد فرص التحسين والأتمتة.",
      },
      {
        id: "practice-21",
        title: "User Stories & Acceptance Criteria",
        url: "https://www.atlassian.com/agile/project-management/user-stories",
        note: "كتابة User Stories واضحة وإضافة Acceptance Criteria قابلة للتحقق والاختبار.",
      },
      {
        id: "practice-22",
        title: "Requirements Traceability Matrix",
        url: "https://www.atlassian.com/",
        note: "إنشاء RTM لربط متطلبات المشروع بالتصميم والمهام البرمجية وحالات الاختبار.",
      },
      {
        id: "practice-23",
        title: "Stakeholder Analysis",
        url: "https://www.iiba.org/",
        note: "تحديد أصحاب المصلحة وتحليل احتياجاتهم وتأثيرهم وتوقعاتهم ووضع خطة للتواصل معهم.",
      },
      {
        id: "practice-24",
        title: "System Migration Analysis",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "تحليل متطلبات نقل نظام قديم إلى منصة جديدة وتحديد البيانات والاعتماديات والمخاطر وخطة الانتقال.",
      },
      {
        id: "practice-25",
        title: "Legacy System Analysis",
        url: "https://martinfowler.com/",
        note: "دراسة نظام قديم وفهم مكوناته وتدفق البيانات والاعتماديات وتحديد فرص التطوير أو الاستبدال.",
      },
      {
        id: "practice-26",
        title: "E-commerce System Analysis",
        url: "https://www.shopify.com/enterprise/ecommerce",
        note: "تحليل نظام متجر إلكتروني يشمل المنتجات والسلة والطلبات والمدفوعات والمخزون والشحن وإدارة المستخدمين.",
      },
      {
        id: "practice-27",
        title: "Banking System Analysis",
        url: "https://www.ibm.com/think/topics/banking",
        note: "تحليل نظام بنكي يشمل الحسابات والتحويلات والمعاملات والصلاحيات وسجل العمليات وقواعد التحقق.",
      },
      {
        id: "practice-28",
        title: "Healthcare Management System Analysis",
        url: "https://www.hl7.org/",
        note: "تحليل نظام إدارة مستشفى يشمل المرضى والأطباء والحجوزات والسجلات الطبية والفواتير وتبادل البيانات.",
      },
      {
        id: "practice-29",
        title: "Agile Requirements Management",
        url: "https://scrumguides.org/",
        note: "إدارة المتطلبات داخل Sprint Planning وBacklog Refinement ومتابعة التغييرات مع فريق Scrum.",
      },
      {
        id: "practice-30",
        title: "System Analyst Portfolio Project",
        url: "https://github.com/",
        note: "إنشاء مشروع Portfolio متكامل يحتوي على BRD وSRS وUse Cases وUML وBPMN وERD وAPI Documentation وSQL Queries.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unclear Business Requirements",
        url: "https://www.iiba.org/",
        note: "إعادة جلسات جمع المتطلبات مع أصحاب المصلحة وطرح أسئلة توضيحية وتوثيق الأهداف والاحتياجات بصورة محددة.",
      },
      {
        id: "troubleshooting-2",
        title: "Conflicting Stakeholder Requirements",
        url: "https://www.iiba.org/",
        note: "تحليل أسباب تعارض المتطلبات وتحديد الأولويات وتوثيق الاختلافات والوصول إلى اتفاق مع أصحاب المصلحة.",
      },
      {
        id: "troubleshooting-3",
        title: "Missing Functional Requirements",
        url: "https://www.atlassian.com/agile/product-management/requirements",
        note: "مراجعة سيناريوهات الاستخدام والعمليات الحالية والبديلة والتأكد من تغطية جميع وظائف النظام المطلوبة.",
      },
      {
        id: "troubleshooting-4",
        title: "Incomplete Non-Functional Requirements",
        url: "https://www.ibm.com/think/topics/nonfunctional-requirements",
        note: "مراجعة متطلبات الأداء والأمان والتوافر وقابلية التوسع وتحويلها إلى معايير واضحة قابلة للقياس.",
      },
      {
        id: "troubleshooting-5",
        title: "Scope Creep",
        url: "https://www.atlassian.com/agile/project-management/scope",
        note: "مراجعة نطاق المشروع وتوثيق طلبات التغيير وتقييم تأثيرها على الوقت والتكلفة والموارد قبل اعتمادها.",
      },
      {
        id: "troubleshooting-6",
        title: "Frequent Requirement Changes",
        url: "https://www.iiba.org/",
        note: "تطبيق عملية واضحة لإدارة التغييرات وتسجيل الإصدارات وتقييم تأثير كل تعديل على المتطلبات الحالية.",
      },
      {
        id: "troubleshooting-7",
        title: "Poorly Written User Stories",
        url: "https://www.atlassian.com/agile/project-management/user-stories",
        note: "إعادة صياغة User Stories لتوضيح المستخدم والهدف والقيمة المطلوبة وإضافة Acceptance Criteria دقيقة.",
      },
      {
        id: "troubleshooting-8",
        title: "Ambiguous Acceptance Criteria",
        url: "https://www.atlassian.com/agile/product-management/acceptance-criteria",
        note: "تحويل الشروط العامة إلى معايير محددة وقابلة للاختبار مع أمثلة للنتائج المتوقعة.",
      },
      {
        id: "troubleshooting-9",
        title: "Incomplete Use Case Scenarios",
        url: "https://www.uml-diagrams.org/use-case-diagrams.html",
        note: "مراجعة السيناريو الأساسي والبدائل وحالات الخطأ وشروط البداية والنهاية لكل Use Case.",
      },
      {
        id: "troubleshooting-10",
        title: "Incorrect UML Diagrams",
        url: "https://www.uml.org/",
        note: "مراجعة الرموز والعلاقات واتجاهات التدفق والتأكد من أن المخططات تعكس المتطلبات الفعلية للنظام.",
      },
      {
        id: "troubleshooting-11",
        title: "Inconsistent Process Documentation",
        url: "https://www.omg.org/bpmn/",
        note: "مقارنة مخططات العمليات بالممارسات الفعلية ومراجعة الأدوار والقرارات والمسارات الاستثنائية.",
      },
      {
        id: "troubleshooting-12",
        title: "Incorrect Data Flow",
        url: "https://www.visual-paradigm.com/guide/data-flow-diagram/what-is-data-flow-diagram/",
        note: "تتبع مصادر البيانات والعمليات والوجهات ومراجعة DFD مع الفرق المسؤولة عن النظام.",
      },
      {
        id: "troubleshooting-13",
        title: "Database Relationship Errors",
        url: "https://www.lucidchart.com/pages/er-diagrams",
        note: "مراجعة ERD والمفاتيح الأساسية والخارجية وأنواع العلاقات وقواعد سلامة البيانات.",
      },
      {
        id: "troubleshooting-14",
        title: "SQL Query Returns Incorrect Results",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
        note: "مراجعة شروط WHERE وJOIN والعلاقات والتكرار وأنواع البيانات ومقارنة النتائج بالبيانات المتوقعة.",
      },
      {
        id: "troubleshooting-15",
        title: "API Integration Failure",
        url: "https://www.postman.com/",
        note: "مراجعة Endpoint وHTTP Method وAuthentication وRequest Payload وResponse وأكواد HTTP بالتعاون مع فريق التطوير.",
      },
      {
        id: "troubleshooting-16",
        title: "API Data Mapping Issues",
        url: "https://swagger.io/specification/",
        note: "مقارنة حقول البيانات بين الأنظمة ومراجعة أسماء الخصائص وأنواع البيانات والقيم المطلوبة والاختيارية.",
      },
      {
        id: "troubleshooting-17",
        title: "System Integration Data Mismatch",
        url: "https://www.ibm.com/think/topics/system-integration",
        note: "تتبع تدفق البيانات بين الأنظمة ومراجعة قواعد التحويل والتنسيقات ومصادر البيانات.",
      },
      {
        id: "troubleshooting-18",
        title: "Missing Requirements Traceability",
        url: "https://www.atlassian.com/",
        note: "إنشاء أو تحديث Requirements Traceability Matrix وربط كل متطلب بالتصميم والتنفيذ والاختبارات المرتبطة به.",
      },
      {
        id: "troubleshooting-19",
        title: "Developer Misunderstands Requirements",
        url: "https://www.atlassian.com/software/confluence",
        note: "مراجعة التوثيق مع المطورين واستخدام أمثلة ومخططات وسيناريوهات واضحة لتقليل اختلاف التفسير.",
      },
      {
        id: "troubleshooting-20",
        title: "Missing Edge Cases",
        url: "https://www.ibm.com/think/topics/requirements-management",
        note: "مراجعة الحالات الاستثنائية والبيانات غير الصالحة وانقطاع الخدمات وتعارض العمليات قبل اعتماد المتطلبات.",
      },
      {
        id: "troubleshooting-21",
        title: "Business Process Bottlenecks",
        url: "https://www.bizagi.com/en/platform/modeler",
        note: "تحليل خطوات العملية ووقت التنفيذ ونقاط التأخير والاعتماديات وتحديد فرص تحسين سير العمل.",
      },
      {
        id: "troubleshooting-22",
        title: "As-Is and To-Be Process Mismatch",
        url: "https://www.omg.org/bpmn/",
        note: "مراجعة العمليات الحالية والمستهدفة والتأكد من توثيق الفجوات والتغييرات المطلوبة بصورة صحيحة.",
      },
      {
        id: "troubleshooting-23",
        title: "Stakeholder Communication Gaps",
        url: "https://www.iiba.org/",
        note: "تحديد الأطراف التي لم تشارك في التحليل وتحديث خطة التواصل وتنظيم اجتماعات مراجعة المتطلبات.",
      },
      {
        id: "troubleshooting-24",
        title: "Unrealistic System Requirements",
        url: "https://www.ibm.com/think/topics/requirements-management",
        note: "مراجعة الجدوى التقنية والموارد والتكلفة والقيود بالتعاون مع الفرق الفنية وأصحاب القرار.",
      },
      {
        id: "troubleshooting-25",
        title: "Legacy System Documentation Gaps",
        url: "https://martinfowler.com/",
        note: "تحليل النظام الحالي من خلال الوثائق المتاحة ومقابلات المستخدمين ومراجعة البيانات والتكاملات.",
      },
      {
        id: "troubleshooting-26",
        title: "Data Migration Issues",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "مراجعة Mapping البيانات والتحقق من سلامتها واكتمالها ومقارنة سجلات المصدر والوجهة بالتعاون مع الفريق التقني.",
      },
      {
        id: "troubleshooting-27",
        title: "UAT Test Failures",
        url: "https://www.ibm.com/think/topics/user-acceptance-testing",
        note: "مقارنة النتائج الفعلية بمعايير القبول والمتطلبات وتوثيق العيوب وتحديد ما إذا كان السبب في التنفيذ أو المتطلبات.",
      },
      {
        id: "troubleshooting-28",
        title: "Duplicate or Contradictory Requirements",
        url: "https://www.iiba.org/",
        note: "مراجعة مستندات المتطلبات وتوحيد الصياغات وإزالة التكرار وحل التعارضات قبل تسليمها للتطوير.",
      },
      {
        id: "troubleshooting-29",
        title: "System Performance Requirements Not Met",
        url: "https://www.ibm.com/think/topics/nonfunctional-requirements",
        note: "مراجعة معايير الأداء المتفق عليها وتحليل سيناريوهات الاستخدام والتنسيق مع فرق Backend وInfrastructure.",
      },
      {
        id: "troubleshooting-30",
        title: "Incomplete System Analyst Documentation",
        url: "https://www.atlassian.com/software/confluence",
        note: "إجراء مراجعة شاملة للمستندات والتأكد من تحديث الإصدارات والمتطلبات والمخططات والقرارات والتغييرات.",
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
          title: "مراجعة متطلبات النظام",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "مراجعة مستندات المتطلبات الحالية وفهم وظائف النظام والأهداف والقيود وتحديد النقاط التي تحتاج إلى توضيح.",
        },
        {
          id: "junior-day-2",
          title: "جمع المعلومات من المستخدمين",
          url: "https://www.iiba.org/",
          note: "المشاركة في اجتماعات المستخدمين وأصحاب المصلحة لفهم احتياجاتهم والمشكلات التي يواجهونها أثناء استخدام النظام.",
        },
        {
          id: "junior-day-3",
          title: "كتابة User Stories",
          url: "https://www.atlassian.com/agile/project-management/user-stories",
          note: "تحويل احتياجات المستخدمين إلى User Stories واضحة وإضافتها إلى Backlog بالتنسيق مع الفريق.",
        },
        {
          id: "junior-day-4",
          title: "إعداد Use Case Diagrams",
          url: "https://www.uml-diagrams.org/use-case-diagrams.html",
          note: "رسم Use Case Diagrams لتوضيح المستخدمين والوظائف الرئيسية والتفاعلات مع النظام.",
        },
        {
          id: "junior-day-5",
          title: "رسم Flowcharts",
          url: "https://www.drawio.com/",
          note: "توضيح خطوات العمليات ومسارات العمل ونقاط اتخاذ القرار باستخدام Flowcharts.",
        },
        {
          id: "junior-day-6",
          title: "مراجعة مستندات النظام",
          url: "https://www.atlassian.com/software/confluence",
          note: "تنظيم وتحديث مستندات المتطلبات والاجتماعات والقرارات الفنية والتأكد من وضوح المعلومات.",
        },
        {
          id: "junior-day-7",
          title: "كتابة Acceptance Criteria",
          url: "https://www.atlassian.com/agile/product-management/acceptance-criteria",
          note: "إعداد شروط قبول واضحة للمتطلبات بالتنسيق مع Business Analyst وQA Engineer وفريق التطوير.",
        },
        {
          id: "junior-day-8",
          title: "مراجعة قواعد البيانات",
          url: "https://www.postgresql.org/docs/current/tutorial.html",
          note: "فحص الجداول والعلاقات والحقول الأساسية واستخدام استعلامات SQL بسيطة لفهم البيانات.",
        },
        {
          id: "junior-day-9",
          title: "اختبار APIs باستخدام Postman",
          url: "https://www.postman.com/",
          note: "فحص بعض واجهات API ومراجعة Request وResponse وأكواد الاستجابة ومقارنتها بالمتطلبات.",
        },
        {
          id: "junior-day-10",
          title: "المشاركة في Sprint Meetings",
          url: "https://scrumguides.org/",
          note: "حضور الاجتماعات اليومية وSprint Planning وBacklog Refinement لفهم تقدم العمل ومناقشة المتطلبات.",
        },
        {
          id: "junior-day-11",
          title: "مراجعة مخططات UML",
          url: "https://www.uml.org/",
          note: "تحديث المخططات بالتنسيق مع المحلل المسؤول والتأكد من توافقها مع التعديلات الجديدة في النظام.",
        },
        {
          id: "junior-day-12",
          title: "إعداد تقارير تحليل النظام",
          url: "https://www.microsoft.com/en-us/microsoft-365/word",
          note: "تجميع نتائج التحليل والملاحظات والمشكلات والمتطلبات المفتوحة في تقارير واضحة للفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "قيادة جلسات تحليل المتطلبات",
          url: "https://www.iiba.org/",
          note: "إدارة ورش العمل والاجتماعات مع الإدارة وأصحاب المصلحة لفهم أهداف المشروع وتحديد الاحتياجات والأولويات.",
        },
        {
          id: "senior-day-2",
          title: "إعداد ومراجعة BRD وSRS",
          url: "https://standards.ieee.org/ieee/29148/6937/",
          note: "قيادة إعداد ومراجعة وثائق متطلبات الأعمال والمواصفات التقنية والتأكد من اكتمالها وقابليتها للتنفيذ.",
        },
        {
          id: "senior-day-3",
          title: "تحليل System Architecture",
          url: "https://martinfowler.com/architecture/",
          note: "مراجعة مكونات النظام والأنظمة المرتبطة به وتدفق البيانات والاعتماديات بالتعاون مع Software Architect وSolution Architect.",
        },
        {
          id: "senior-day-4",
          title: "تصميم System Workflows",
          url: "https://www.omg.org/bpmn/",
          note: "تحليل العمليات الحالية وتصميم العمليات المستهدفة وإعداد BPMN وUML لتوضيح الحل المقترح.",
        },
        {
          id: "senior-day-5",
          title: "إدارة Requirements Traceability",
          url: "https://www.atlassian.com/",
          note: "متابعة ارتباط المتطلبات بالتصميم والمهام البرمجية وحالات الاختبار والتأكد من عدم فقد أي متطلب.",
        },
        {
          id: "senior-day-6",
          title: "التنسيق مع فرق التطوير",
          url: "https://www.atlassian.com/software/jira",
          note: "مناقشة الحلول التقنية مع Backend وFrontend وDatabase Developers وتوضيح تفاصيل المتطلبات وسيناريوهات العمل.",
        },
        {
          id: "senior-day-7",
          title: "تحليل تكامل الأنظمة",
          url: "https://www.ibm.com/think/topics/system-integration",
          note: "مراجعة نقاط التكامل بين الأنظمة وتدفق البيانات وواجهات API وقواعد التحويل والتعامل مع الأخطاء.",
        },
        {
          id: "senior-day-8",
          title: "مراجعة Database Design",
          url: "https://www.postgresql.org/docs/current/tutorial.html",
          note: "مراجعة نماذج البيانات وERD والعلاقات وقواعد البيانات بالتنسيق مع Database Architects وDevelopers.",
        },
        {
          id: "senior-day-9",
          title: "إدارة Change Requests",
          url: "https://www.iiba.org/",
          note: "تقييم طلبات التغيير وتحليل تأثيرها على نطاق المشروع والوقت والتكلفة والتكاملات والأنظمة الحالية.",
        },
        {
          id: "senior-day-10",
          title: "مراجعة API Specifications",
          url: "https://swagger.io/specification/",
          note: "مراجعة توثيق API والتأكد من وضوح Endpoints والبيانات المتبادلة وآليات التحقق والاستجابات المتوقعة.",
        },
        {
          id: "senior-day-11",
          title: "إدارة User Acceptance Testing",
          url: "https://www.ibm.com/think/topics/user-acceptance-testing",
          note: "التنسيق مع المستخدمين وQA لمراجعة سيناريوهات UAT والتحقق من أن النظام يحقق أهداف العمل.",
        },
        {
          id: "senior-day-12",
          title: "حل تعارض المتطلبات",
          url: "https://www.iiba.org/",
          note: "تحليل التعارضات بين متطلبات الإدارات المختلفة وتحديد الأولويات والوصول إلى قرارات موثقة.",
        },
        {
          id: "senior-day-13",
          title: "تقييم الحلول التقنية المقترحة",
          url: "https://www.ibm.com/think/topics/systems-analysis",
          note: "مقارنة الحلول البديلة من حيث الجدوى والتكلفة والتعقيد والتوافق مع احتياجات العمل والبنية الحالية.",
        },
        {
          id: "senior-day-14",
          title: "تحليل مخاطر النظام",
          url: "https://www.iso.org/iso-31000-risk-management.html",
          note: "تحديد المخاطر الوظيفية والتقنية والتشغيلية وتقييم تأثيرها ووضع توصيات للحد منها.",
        },
        {
          id: "senior-day-15",
          title: "مراجعة System Documentation",
          url: "https://www.atlassian.com/software/confluence",
          note: "مراجعة وتحديث وثائق النظام والمخططات والمتطلبات وقرارات التصميم والتأكد من توافقها مع النسخة الحالية.",
        },
        {
          id: "senior-day-16",
          title: "إدارة System Analysis Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "تحديد أولويات التحليل والمشروعات والتسليمات ومتابعة تقدم العمل والتنسيق بين الفرق وأصحاب المصلحة.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted System Research",
          description:
            "استخدام أدوات AI للبحث وفهم الأنظمة والعمليات والتقنيات وجمع المعلومات اللازمة لتحليل متطلبات النظام.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Business and System Requirements",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude للبحث عن أفضل الممارسات المتعلقة بالنظام المطلوب، وفهم طبيعة العمليات التجارية والوظائف المتوقعة. يدرس أمثلة مشابهة ويجمع الأسئلة التي يجب طرحها على أصحاب المصلحة، مع التحقق من المعلومات وعدم اعتبار الاقتراحات بديلًا عن متطلبات العميل.",
            },
            {
              id: "ai-research-2",
              title: "Research Existing System Capabilities",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن الأنظمة والمنصات المستخدمة في نفس المجال، وفهم الوظائف المتاحة وطرق التكامل والقيود المعروفة. يقارن الحلول الجاهزة بالاحتياجات المطلوبة، ويجمع روابط الوثائق الرسمية التي تساعد في تقييم مدى ملاءمتها.",
            },
            {
              id: "ai-research-3",
              title: "Research Business Process Standards",
              url: "https://www.omg.org/bpmn/",
              note: "يستخدم Claude أو ChatGPT لفهم كيفية تمثيل العمليات باستخدام BPMN، والبحث عن الأنماط المناسبة لتوثيق Approval Workflows وBusiness Rules وException Paths. يراجع النماذج وفقًا لمعيار BPMN حتى تكون مفهومة وقابلة للمراجعة من Business Stakeholders والفريق التقني.",
            },
            {
              id: "ai-research-4",
              title: "Research API and System Integration Options",
              url: "https://www.postman.com/",
              note: "يستخدم AI للبحث عن طرق التكامل بين النظام والأنظمة الخارجية، مثل REST APIs وWebhooks وMessaging وOAuth. يراجع Postman Collections والوثائق المتاحة ويقارن طرق تبادل البيانات وآليات المصادقة ومعالجة الأخطاء.",
            },
            {
              id: "ai-research-5",
              title: "Research Database and Data Modeling Concepts",
              url: "https://www.postgresql.org/docs/",
              note: "يستخدم ChatGPT أو Claude للبحث عن طرق تنظيم البيانات والعلاقات بين Entities وقواعد Validation وData Integrity. يدرس Normalization وIndexing وData Types، ويراجع التوصيات مقابل طبيعة البيانات والاستعلامات التي يحتاجها النظام.",
            },
            {
              id: "ai-research-6",
              title: "Research Software Requirements Standards",
              url: "https://www.iso.org/standard/72089.html",
              note: "يستخدم AI لفهم مبادئ هندسة المتطلبات وفق ISO/IEC/IEEE 29148، والبحث عن طرق كتابة Requirements واضحة وقابلة للاختبار والتتبع. يستخرج معايير الجودة مثل Completeness وConsistency وVerifiability ويستخدمها عند مراجعة مستندات المشروع.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted System Analysis",
          description:
            "استخدام AI لتحليل المتطلبات وسيناريوهات المستخدمين والعمليات والبيانات والاعتماديات واكتشاف الغموض والتعارضات.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Business Requirements",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل BRD وMeeting Notes وUser Requests، واستخراج Functional Requirements وNon-Functional Requirements وBusiness Rules. يحدد المتطلبات الناقصة والمتعارضة، ويجهز أسئلة توضيحية قبل تحويلها إلى System Specifications.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze User Stories and Acceptance Criteria",
              url: "https://www.atlassian.com/agile/product-management/requirements",
              note: "يستخدم AI لمراجعة User Stories والتأكد من وضوح Actor وGoal وBusiness Value، ثم يفحص Acceptance Criteria بحثًا عن السيناريوهات الناقصة وحالات Edge Cases. يقترح معايير قابلة للاختبار، ويراجعها مع Product Owner وQA Engineer قبل اعتمادها.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Existing System Documentation",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستخدم Claude Code أو أدوات تحليل المستندات لفحص ملفات SRS وAPI Specifications وDatabase Documentation وArchitecture Diagrams. يستخرج المكونات والوظائف والاعتماديات والقيود الحالية، ويقارنها بالمتطلبات الجديدة لتحديد الفجوات.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Business Process Workflows",
              url: "https://www.camunda.com/",
              note: "يستخدم ChatGPT لتحليل خطوات العمليات الحالية وتحديد Actors وInputs وOutputs وDecision Points وException Paths. يساعد في اكتشاف الخطوات المكررة والاعتمادات اليدوية ونقاط التأخير، ثم يقارن Current State مع Proposed Future State.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Database Structure and Relationships",
              url: "https://dbdiagram.io/",
              note: "يستخدم AI لفهم SQL Schemas وERD وتحليل العلاقات بين الجداول والكيانات. يكتشف الحقول المكررة والعلاقات غير الواضحة ومشكلات Referential Integrity، ويقارن تصميم البيانات بمتطلبات النظام وسيناريوهات الاستخدام.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze API Requests and Responses",
              url: "https://www.postman.com/",
              note: "يستخدم Postman مع AI Features المتاحة لتحليل API Requests وResponses ومراجعة JSON Payloads وStatus Codes وAuthentication. يقارن سلوك الـ API مع Business Requirements وOpenAPI Specifications، ويحدد حالات عدم التوافق والبيانات الناقصة.",
            },
            {
              id: "ai-analysis-7",
              title: "Perform Requirements Gap Analysis",
              url: "https://chatgpt.com/",
              note: "يقدم إلى ChatGPT قائمة المتطلبات الحالية والوظائف المتاحة في النظام، ويطلب مقارنة منظمة لتحديد Missing Requirements وUnsupported Scenarios وFunctional Gaps. يربط كل فجوة بتأثيرها على المستخدم والعملية التجارية، ثم يتحقق منها مع أصحاب المصلحة.",
            },
            {
              id: "ai-analysis-8",
              title: "Analyze Change Request Impact",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم AI لتحليل Change Requests وتحديد المتطلبات والـ User Stories والـ APIs وقواعد البيانات والاختبارات التي قد تتأثر بالتغيير. يجهز Impact Analysis يوضح Scope وDependencies وRisks وEstimated Effort بالتعاون مع الفرق المسؤولة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted System Analysis Production",
          description:
            "استخدام AI لإنتاج مستندات التحليل ومخططات النظام وقواعد الأعمال ومواصفات التكامل والتقارير القابلة للتسليم.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Software Requirements Specification",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحويل Business Requirements وMeeting Notes إلى مسودة SRS منظمة تشمل System Overview وFunctional Requirements وNon-Functional Requirements وConstraints وAssumptions. يراجع كل Requirement للتأكد من وضوحها وقابليتها للتنفيذ والاختبار قبل اعتماد المستند.",
            },
            {
              id: "ai-production-2",
              title: "Create User Stories and Acceptance Criteria",
              url: "https://www.atlassian.com/agile/project-management/user-stories",
              note: "يستخدم AI لتحويل احتياجات المستخدمين إلى User Stories بصيغة As a User وI Want وSo That، ثم ينشئ Acceptance Criteria باستخدام Given-When-Then. يضيف Positive وNegative Scenarios وEdge Cases، ويراجعها مع Product Owner وQA.",
            },
            {
              id: "ai-production-3",
              title: "Generate UML Diagrams",
              url: "https://plantuml.com/",
              note: "يستخدم ChatGPT أو Claude لإنشاء PlantUML Code لمخططات Use Case وSequence وActivity وClass Diagrams بناءً على متطلبات النظام. يراجع Actors والرسائل والعلاقات وتسلسل الخطوات ويتأكد من تطابق المخططات مع السيناريوهات الفعلية.",
            },
            {
              id: "ai-production-4",
              title: "Create BPMN Process Models",
              url: "https://bpmn.io/",
              note: "يستخدم AI لتحويل وصف العمليات إلى BPMN Models توضح Events وTasks وGateways وSwimlanes. ينشئ مسودة للـ Workflow باستخدام bpmn.io أو Camunda Modeler، ثم يراجع مسارات الموافقة والاستثناءات ونقاط تسليم المهام بين الإدارات.",
            },
            {
              id: "ai-production-5",
              title: "Generate Entity Relationship Diagrams",
              url: "https://dbdiagram.io/",
              note: "يستخدم ChatGPT لتحويل متطلبات البيانات إلى DBML أو SQL Schema يمكن استخدامه في dbdiagram.io لإنشاء ERD. يحدد Entities وAttributes وPrimary Keys وForeign Keys وRelationships، ثم يراجع النموذج مع Database Developer.",
            },
            {
              id: "ai-production-6",
              title: "Prepare API Specifications",
              url: "https://swagger.io/specification/",
              note: "يستخدم AI لإنشاء مسودة OpenAPI Specification بناءً على System Requirements وIntegration Scenarios. يحدد Endpoints وHTTP Methods وRequest وResponse Schemas وAuthentication وError Responses، ثم يتحقق من صحة الملف باستخدام Swagger Editor.",
            },
            {
              id: "ai-production-7",
              title: "Create Requirements Traceability Matrix",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم ChatGPT أو Claude لإنشاء Requirements Traceability Matrix تربط كل Requirement بمصدرها وUser Story والتصميم والـ Development Task وTest Case. يراجع الروابط مع Jira وTest Management Records حتى يمكن تتبع المتطلب من مرحلة التحليل حتى الاختبار.",
            },
            {
              id: "ai-production-8",
              title: "Prepare System Analysis Reports",
              url: "https://www.microsoft.com/en-us/microsoft-365/word",
              note: "يستخدم AI لتجميع نتائج التحليل والاجتماعات ومراجعة المتطلبات والمخاطر في System Analysis Report. يتضمن التقرير Current State وProposed Changes وOpen Questions وDependencies وRecommendations، ثم يراجعه قبل مشاركته مع الإدارة والفريق التقني.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted System Analysis Automation",
          description:
            "أتمتة جمع المتطلبات وتحديث مستندات التحليل وتتبع التغييرات ومراجعة التكاملات باستخدام AI وWorkflow Automation.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Meeting Notes and Requirement Extraction",
              url: "https://fireflies.ai/",
              note: "يستخدم Fireflies.ai لتسجيل وتلخيص الاجتماعات المصرح بها واستخراج القرارات والأسئلة والـ Action Items. يمرر الملخص إلى نموذج AI أو n8n لتحويل النقاط إلى مسودات Requirements، ثم يراجعها المحلل مع المشاركين قبل إضافتها إلى المشروع.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Requirements Workflow",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط نماذج استقبال الطلبات مع Jira أو Confluence ونموذج AI. عند وصول Requirement جديدة، يتم تصنيفها واستخراج المعلومات الأساسية وتحديد الحقول الناقصة، ثم إرسالها إلى System Analyst للمراجعة قبل إنشاء Issue رسمية.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Requirements Documentation",
              url: "https://www.atlassian.com/software/confluence",
              note: "يربط n8n أو GitHub Actions بمستندات المشروع وأدوات AI لمراجعة التغييرات في Requirements وUser Stories. ينشئ ملخصًا للتغييرات ويقترح تحديث الأقسام المتأثرة في SRS وSystem Documentation، مع مراجعة بشرية قبل نشر النسخة الجديدة.",
            },
            {
              id: "ai-automation-4",
              title: "Automate API Specification Validation",
              url: "https://www.speakeasy.com/",
              note: "يستخدم أدوات OpenAPI Validation وSpeakeasy ضمن CI/CD لفحص API Specifications واكتشاف أخطاء Schema والتغييرات غير المتوافقة. يستخدم AI للمساعدة في شرح Breaking Changes وتحديد الأنظمة المستهلكة للـ API التي قد تتأثر.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Requirements Traceability",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم Jira Automation مع n8n لمتابعة انتقال المتطلبات بين Backlog وDevelopment وTesting. يساعد AI في اكتشاف المتطلبات التي لا ترتبط بحالات اختبار أو مهام تنفيذ، ويرسل تنبيهات عند وجود روابط ناقصة أو تغييرات غير موثقة.",
            },
            {
              id: "ai-automation-6",
              title: "Automate System Analysis Knowledge Search",
              url: "https://www.langchain.com/",
              note: "يستخدم LangChain لبناء RAG Workflow يسترجع المعلومات من SRS وBRD وADRs وAPI Documentation وMeeting Records. يسمح للفريق بطرح أسئلة عن سلوك النظام والقرارات السابقة مع إظهار المستندات والمقاطع التي استندت إليها الإجابة.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Analysis Status Reporting",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط Jira مع n8n وأداة AI لجمع حالة Requirements وOpen Questions وChange Requests وBlocked Items. ينشئ تقريرًا دوريًا يوضح تقدم التحليل والعناصر المتأخرة والمخاطر والقرارات المطلوبة من أصحاب المصلحة.",
            },
          ],
        },

        appBuilder: {
          title: "AI System Analysis & Prototyping Builders",
          description:
            "استخدام AI App Builders وModeling Tools لتحويل نتائج التحليل إلى نماذج تفاعلية وواجهات أولية وقواعد بيانات وWorkflows يمكن اختبارها مع المستخدمين قبل التطوير الكامل.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build Interactive UI Prototypes",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لتحويل User Stories وRequirements إلى واجهات تفاعلية أولية مثل Login Screens وDashboards وForms وManagement Pages. يختبر User Flows مع المستخدمين ويجمع ملاحظاتهم قبل تسليم UI Specifications إلى فريق التصميم والتطوير.",
            },
            {
              id: "ai-builder-2",
              title: "Build Application Prototypes with Replit Agent",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لبناء نموذج أولي لتطبيق يعكس العمليات والوظائف المطلوبة، مثل تسجيل الطلبات وإدارة المستخدمين ومتابعة الموافقات. يختبر السيناريوهات الرئيسية والـ Edge Cases، ويقارن سلوك التطبيق مع Acceptance Criteria.",
            },
            {
              id: "ai-builder-3",
              title: "Build UI Variations with v0",
              url: "https://v0.app/",
              note: "يستخدم v0 لإنشاء واجهات أولية بناءً على وصف نصي أو صور مرجعية، مثل Admin Dashboards وSearch Interfaces وData Tables. يقارن البدائل مع User Requirements ويحدد عناصر الواجهة والحالات المختلفة التي يجب توثيقها للمطورين.",
            },
            {
              id: "ai-builder-4",
              title: "Build Business Process Prototypes",
              url: "https://www.camunda.com/",
              note: "يستخدم Camunda Modeler لإنشاء BPMN Models قابلة للتنفيذ أو المحاكاة حسب المنصة والإعدادات المتاحة. يحول Business Rules وApproval Steps إلى Process Model، ويختبر مسارات الموافقة والرفض والتصعيد والاستثناءات مع أصحاب المصلحة.",
            },
            {
              id: "ai-builder-5",
              title: "Build Database Prototypes",
              url: "https://supabase.com/",
              note: "يستخدم Supabase مع AI Coding Tools لإنشاء Database Prototype واختبار العلاقات بين البيانات وAuthentication وCRUD Operations. يقارن Schema مع ERD والمتطلبات، ويتحقق من Constraints وRow Level Security قبل اعتبار النموذج صالحًا للاستخدام.",
            },
            {
              id: "ai-builder-6",
              title: "Build Workflow Automation Prototypes",
              url: "https://n8n.io/",
              note: "يستخدم n8n لبناء Prototype للعمليات التي تحتاج إلى ربط عدة أنظمة، مثل استقبال طلب من Form ثم التحقق من البيانات وإرسال Notification وتحديث CRM. يختبر Success Paths وFailure Paths وRetry Behavior ويحدد متطلبات التكامل النهائية.",
            },
            {
              id: "ai-builder-7",
              title: "Build API Prototypes",
              url: "https://www.postman.com/",
              note: "يستخدم Postman لإنشاء API Collections وMock Servers تحاكي استجابات الأنظمة قبل اكتمال Backend Development. يختبر سيناريوهات Success وValidation Errors وAuthentication Failures، ويستخدم النتائج لتوضيح API Contract لفريق التطوير.",
            },
            {
              id: "ai-builder-8",
              title: "Build Data and Process Models",
              url: "https://www.eraser.io/",
              note: "يستخدم Eraser AI لإنشاء System Diagrams وData Flow Diagrams وEntity Relationship Diagrams من وصف المتطلبات. يراجع العلاقات وتدفق البيانات وحدود النظام، ثم يستخدم النماذج في جلسات Requirements Validation مع أصحاب المصلحة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent - System Analysis Execution",
          description:
            "توكيل AI Agent بتنفيذ مهام تحليل متعددة الخطوات باستخدام ملفات النظام والمستندات والـ APIs وأدوات المشروع، مع مراجعة المحلل للمخرجات.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Analyze Complete Requirements Documentation",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستخدم Claude Code أو Cursor Agent لفحص ملفات BRD وSRS وUser Stories وMeeting Notes الموجودة داخل المشروع. يستخرج Functional Requirements وNon-Functional Requirements وBusiness Rules وOpen Questions، ويجهز تقريرًا يربط كل نقطة بالمستند الأصلي.",
            },
            {
              id: "ai-agent-single-2",
              title: "Generate Requirements Traceability",
              url: "https://www.cursor.com/",
              note: "يكلف Cursor Agent بتحليل Requirements وDevelopment Tasks وTest Cases المتاحة في ملفات المشروع. ينشئ Traceability Matrix توضح العلاقات والنقاط غير المغطاة، ويحدد المتطلبات التي ليس لها Test Coverage أو Implementation Task.",
            },
            {
              id: "ai-agent-single-3",
              title: "Generate Complete System Diagrams",
              url: "https://plantuml.com/",
              note: "يستخدم AI Coding Agent لفحص المتطلبات والـ API Documentation والـ Data Models وإنشاء PlantUML Diagrams تشمل Use Cases وSequence Diagrams وActivity Diagrams. يشغل أدوات توليد الرسومات ويراجع الاتساق بين المخططات والمستندات.",
            },
            {
              id: "ai-agent-single-4",
              title: "Analyze API Integration Contracts",
              url: "https://www.postman.com/",
              note: "يكلف Agent بفحص OpenAPI Files وPostman Collections وتحليل Endpoints وSchemas وAuthentication وError Handling. يحدد الاختلافات بين العقود والمتطلبات ويجهز تقريرًا بالـ Integration Issues التي تحتاج إلى قرار من المحلل.",
            },
            {
              id: "ai-agent-single-5",
              title: "Perform Automated Change Impact Analysis",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يطلب من Claude Code تحليل Requirement جديدة والبحث في مستندات النظام والكود والـ APIs والـ Database Schema لتحديد العناصر المتأثرة. ينتج Impact Report يشمل Dependencies وAffected Workflows وTesting Requirements والمخاطر المحتملة.",
            },
            {
              id: "ai-agent-single-6",
              title: "Generate System Analysis Documentation",
              url: "https://docs.github.com/en/copilot",
              note: "يستخدم GitHub Copilot أو Claude Code لإنشاء مسودات SRS وUse Case Specifications وData Dictionary وAPI Documentation من الملفات والمعلومات المتاحة. يراجع المحلل المستندات ويصحح أي استنتاج غير مدعوم قبل اعتمادها.",
            },
            {
              id: "ai-agent-single-7",
              title: "Validate Requirements Against Test Scenarios",
              url: "https://playwright.dev/",
              note: "يكلف Agent بتحويل Acceptance Criteria إلى Test Scenarios ثم إعداد اختبارات أولية باستخدام Playwright أو Postman حسب نوع النظام. يشغل الاختبارات على بيئة اختبار معتمدة، ويقارن النتائج بالمتطلبات لتحديد السيناريوهات التي تحتاج إلى تعديل.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent System Analysis Team",
          description:
            "فريق من AI Agents يتعاون على جمع وتحليل المتطلبات ونمذجة النظام ومراجعة التكاملات، ثم يجمع Supervisor Agent النتائج في حزمة تحليل متكاملة للمراجعة البشرية.",
          agents: {
            researchAgent: {
              title: "Requirements Research Agent",
              description:
                "مسؤول عن جمع المعلومات والبحث في المستندات والأنظمة والمعايير والمصادر المتعلقة بالمشروع.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collect Requirements and Business Context",
                  url: "https://www.perplexity.ai/",
                  note: "يستقبل وصف المشروع من Supervisor Agent ويبحث عن المعلومات المتعلقة بالمجال والعمليات والأنظمة المشابهة. يجمع المصادر والمصطلحات والقيود المحتملة، ويفصل بين الحقائق المؤكدة والافتراضات والأسئلة التي تحتاج إلى أصحاب المصلحة.",
                },
                {
                  id: "multi-research-2",
                  title: "Review Existing System Documentation",
                  url: "https://docs.anthropic.com/en/docs/claude-code/overview",
                  note: "يفحص مستندات النظام الحالية مثل BRD وSRS وAPI Documentation وDatabase Schemas، ويستخرج الوظائف والـ Dependencies والقيود والقرارات السابقة. يقدم ملخصًا منظمًا مع الإشارة إلى المستندات التي استند إليها.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Business Rules and Standards",
                  url: "https://www.iiba.org/",
                  note: "يبحث عن Business Analysis Practices والمعايير والمفاهيم المتعلقة بالمجال، ويجمع المعلومات اللازمة لفهم Business Rules وStakeholder Needs وRequirements Quality. يرسل المصادر والملاحظات إلى Analysis Agent للمراجعة.",
                },
              ],
            },

            analysisAgent: {
              title: "System Analysis Agent",
              description:
                "مسؤول عن تحليل المتطلبات والعمليات والبيانات والتكاملات وتحويل المعلومات إلى System Specifications قابلة للتحقق.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze and Classify Requirements",
                  url: "https://chatgpt.com/",
                  note: "يستقبل المعلومات من Research Agent ويصنفها إلى Functional Requirements وNon-Functional Requirements وBusiness Rules وConstraints وAssumptions. يحدد الأولويات والتعارضات والمتطلبات التي تحتاج إلى توضيح، ويربطها بأهداف العمل.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Workflows and Use Cases",
                  url: "https://www.omg.org/bpmn/",
                  note: "يحلل خطوات العمليات والسيناريوهات الأساسية والاستثنائية ويحدد Actors وPreconditions وMain Flows وAlternative Flows وPostconditions. يجهز مسودات Use Cases وBPMN Models، ويتأكد من تغطية كل سيناريو لمتطلبات المستخدم.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze Data and Integration Requirements",
                  url: "https://www.postman.com/",
                  note: "يفحص Data Models وAPI Specifications وIntegration Documentation ويحدد مصادر البيانات والأنظمة المستهلكة والـ Transformation Rules. يكتشف مشكلات التوافق والبيانات الناقصة والاعتماديات بين الأنظمة ويجهز Integration Analysis.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Perform Requirements Gap and Risk Analysis",
                  url: "https://chatgpt.com/",
                  note: "يقارن المتطلبات الحالية بالوظائف والعمليات المطلوبة ويحدد Missing Requirements وAmbiguities وConflicts وTechnical Risks. يصنف النتائج حسب التأثير والأولوية، ويجهز قائمة بالأسئلة والقرارات المطلوبة قبل بدء التنفيذ.",
                },
              ],
            },

            executionAgent: {
              title: "System Analysis Execution Agent",
              description:
                "مسؤول عن تحويل نتائج التحليل إلى مخرجات عملية تشمل مستندات المتطلبات والمخططات والمواصفات ومصفوفات التتبع.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate System Requirements Specification",
                  url: "https://chatgpt.com/",
                  note: "يحول نتائج Analysis Agent إلى مسودة SRS منظمة تشمل System Scope وFunctional Requirements وNon-Functional Requirements وBusiness Rules وConstraints. يضيف معرفًا فريدًا لكل Requirement حتى يسهل تتبعها ومراجعتها.",
                },
                {
                  id: "multi-execution-2",
                  title: "Generate UML and BPMN Diagrams",
                  url: "https://plantuml.com/",
                  note: "ينشئ PlantUML وBPMN Models من Use Cases وWorkflow Analysis. ينتج Use Case وSequence وActivity Diagrams وProcess Models، ثم يشغل أدوات الرسم ويتأكد من عدم وجود تعارض بين المخططات والمتطلبات.",
                },
                {
                  id: "multi-execution-3",
                  title: "Generate API and Data Specifications",
                  url: "https://swagger.io/specification/",
                  note: "ينشئ مسودات OpenAPI Specifications وData Dictionary وERD بناءً على تحليل التكاملات والبيانات. يحدد Endpoints وSchemas وRelationships وValidation Rules، ويشغل أدوات التحقق على الملفات الناتجة.",
                },
                {
                  id: "multi-execution-4",
                  title: "Build Requirements Traceability Matrix",
                  url: "https://www.atlassian.com/software/jira",
                  note: "ينشئ Traceability Matrix تربط Requirements بالـ User Stories وSystem Components وDevelopment Tasks وTest Cases. يحدد المتطلبات التي لا يوجد لها تنفيذ أو اختبار مرتبط ويجهزها للمراجعة.",
                },
              ],
            },

            supervisorAgent: {
              title: "System Analysis Supervisor Agent",
              description:
                "ينسق بين Research وAnalysis وExecution Agents، ويتحقق من اكتمال المتطلبات واتساق المستندات والمخططات قبل تسليمها إلى System Analyst.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate System Analysis Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لإدارة Workflow يبدأ بجمع المستندات والمتطلبات، ثم يوزع المهام على Research Agent وAnalysis Agent وExecution Agent. يحدد البيانات المطلوبة لكل مرحلة ويتابع حالة التنفيذ والأخطاء وإعادة المحاولة.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Validate Requirements Completeness",
                  url: "https://www.langchain.com/langgraph",
                  note: "يراجع نتائج Analysis Agent ويتأكد من أن المتطلبات مصنفة وواضحة وقابلة للتحقق، وأن النقاط الغامضة والمتعارضة موثقة. يطلب إعادة التحليل عند وجود نقص بدل افتراض إجابات غير موجودة.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review System Documentation Consistency",
                  url: "https://www.langchain.com/langgraph",
                  note: "يقارن SRS وUser Stories وUML Diagrams وBPMN Models وAPI Specifications وTraceability Matrix. يكتشف الاختلافات بين المستندات ويطلب تصحيحها قبل تجميع حزمة التحليل النهائية.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final System Analysis Package",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يجمع مخرجات الوكلاء في System Analysis Package تشمل Requirements Specification وProcess Models وUse Cases وData Models وAPI Specifications وOpen Questions وRisk Register. يقدم الحزمة إلى System Analyst للمراجعة والتأكيد مع أصحاب المصلحة قبل تسليمها للتطوير.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص System Analyst
     * ----------------------------------------------------- */

    skills: [
      "Systems Analysis",

      "Business Requirements Analysis",

      "Requirements Elicitation",

      "Requirements Documentation",

      "Functional Requirements",

      "Non-Functional Requirements",

      "Business Requirements Document (BRD)",

      "Software Requirements Specification (SRS)",

      "Use Case Modeling",

      "User Stories",

      "Acceptance Criteria",

      "Process Modeling",

      "Business Process Modeling (BPMN)",

      "UML Diagrams",

      "Activity Diagrams",

      "Sequence Diagrams",

      "Use Case Diagrams",

      "Class Diagrams",

      "Data Flow Diagrams (DFD)",

      "Entity Relationship Diagrams (ERD)",

      "System Architecture Fundamentals",

      "Database Analysis",

      "SQL",

      "Data Mapping",

      "API Analysis",

      "REST API Fundamentals",

      "JSON & XML",

      "Integration Analysis",

      "Gap Analysis",

      "Impact Analysis",

      "Root Cause Analysis",

      "Agile Methodologies",

      "Scrum",

      "Jira",

      "Confluence",

      "Figma",

      "Draw.io",

      "Lucidchart",

      "Microsoft Visio",

      "Stakeholder Management",

      "Technical Documentation",

      "System Testing Support",

      "User Acceptance Testing (UAT)",

      "Problem Solving",

      "Critical Thinking",

      "Analytical Thinking",

      "Communication Skills",

      "Cross-functional Collaboration",

      "Change Management",
    ],
  };

  /* =======================================================
   * ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص System Analyst
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تحليل الأعمال والأنظمة / تحليل الأنظمة",

      level: "الدور الوظيفي",

      title: "System Analyst",

      arabicTitle: "محلل نظم",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات والمشروعات العملية والمشكلات والحلول ومهام العمل اليومية لفهم وتحليل وتصميم الأنظمة وتطوير الحلول التقنية التي تلبي احتياجات الأعمال.",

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
        "يعمل محلل النظم على فهم احتياجات المؤسسات وتحليل العمليات والمتطلبات وتحويلها إلى مواصفات واضحة تساعد فرق التطوير على بناء الأنظمة المناسبة. يقوم بدراسة الأنظمة الحالية وتحديد المشكلات والفجوات، وإعداد المستندات والنماذج والرسومات التوضيحية، وتحليل قواعد البيانات وواجهات التكامل، والتنسيق بين أصحاب المصلحة والفرق التقنية لضمان توافق الحل النهائي مع أهداف العمل.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "جمع وتحليل متطلبات الأعمال والأنظمة",

        "إعداد وثائق BRD وSRS",

        "تحليل المتطلبات الوظيفية وغير الوظيفية",

        "إعداد Use Cases وUser Stories وAcceptance Criteria",

        "نمذجة العمليات باستخدام BPMN",

        "تصميم وتحليل UML Diagrams",

        "تحليل قواعد البيانات وعلاقات البيانات",

        "استخدام SQL لفحص البيانات والتحقق منها",

        "تحليل REST APIs وعمليات التكامل",

        "تحليل الفجوات والتأثير والأسباب الجذرية",

        "التنسيق بين أصحاب المصلحة وفرق التطوير",

        "دعم الاختبارات وعمليات User Acceptance Testing",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومهارات أساسية، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل لتسهيل إدارتها وتطويرها.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Systems Analysis وBusiness Analysis وهندسة البرمجيات وتحليل المتطلبات وتصميم الأنظمة.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة System Analyst",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمحلل النظم حسب مستوى الخبرة، بداية من جمع المتطلبات وتحليل العمليات وإعداد المستندات إلى قيادة التحليل والتنسيق بين فرق الأعمال والتطوير.",

      junior: "Junior System Analyst",

      senior: "Senior System Analyst",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التحليلية والأدوات والنماذج والمشروعات العملية والمشكلات والحلول ومهام العمل اليومية في مكان واحد.",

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

      crumb: "Business & Systems Analysis / Systems Analysis",

      level: "ROLE PROFILE",

      title: "System Analyst",

      arabicTitle: "Systems Analyst",

      intro:
        "A professional resource library covering learning materials, references, tools, practical projects, troubleshooting, and daily responsibilities for understanding, analyzing, and designing business and software systems.",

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
        "A System Analyst identifies business needs, analyzes existing processes, and translates requirements into clear technical specifications that guide software development teams. The role involves evaluating current systems, identifying gaps and inefficiencies, documenting functional and non-functional requirements, creating system models and diagrams, analyzing databases and integrations, and collaborating with stakeholders and technical teams to ensure that proposed solutions meet business objectives.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Business and system requirements analysis",

        "BRD and SRS documentation",

        "Functional and non-functional requirements",

        "Use Cases, User Stories, and Acceptance Criteria",

        "Business Process Modeling (BPMN)",

        "UML diagrams and system modeling",

        "Database analysis and data relationships",

        "SQL queries and data validation",

        "REST API and integration analysis",

        "Gap analysis and impact assessment",

        "Stakeholder management and communication",

        "System testing support and User Acceptance Testing",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, essential skills, and daily work examples by career level. All content is managed through a standalone JavaScript file for easy maintenance and expansion.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official resources, and professional communities covering Systems Analysis, Business Analysis, software engineering, requirements engineering, and system design.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a System Analyst",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from requirements gathering and process analysis to leading system analysis and coordinating business and technical teams.",

      junior: "Junior System Analyst",

      senior: "Senior System Analyst",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines analytical knowledge, professional tools, system models, practical projects, troubleshooting, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص System Analyst داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[System Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-system-analyst",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[System Analyst] Failed to register profile.");

    return;
  }

  console.info("[System Analyst] Profile registered successfully.");
})();
