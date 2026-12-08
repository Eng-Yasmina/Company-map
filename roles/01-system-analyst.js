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

    tools: [
      {
        id: "tool-1",
        title: "Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة المتطلبات والمهام والـ User Stories ومتابعة تنفيذ المشروعات مع فرق التطوير.",
      },
      {
        id: "tool-2",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "كتابة وتوثيق BRD وSRS والمتطلبات وسيناريوهات الاستخدام والوثائق التقنية.",
      },
      {
        id: "tool-3",
        title: "Microsoft Visio",
        url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        note: "رسم Flowcharts وProcess Diagrams وSystem Architecture Diagrams.",
      },
      {
        id: "tool-4",
        title: "Lucidchart",
        url: "https://www.lucidchart.com/",
        note: "إنشاء UML وERD وDFD ومخططات العمليات والأنظمة.",
      },
      {
        id: "tool-5",
        title: "Draw.io (diagrams.net)",
        url: "https://www.drawio.com/",
        note: "رسم مخططات الأنظمة والعمليات والعلاقات بين المكونات مجانًا.",
      },
      {
        id: "tool-6",
        title: "Visual Paradigm",
        url: "https://www.visual-paradigm.com/",
        note: "إنشاء UML Diagrams وBPMN وERD ونماذج تصميم الأنظمة.",
      },
      {
        id: "tool-7",
        title: "Enterprise Architect",
        url: "https://sparxsystems.com/products/ea/",
        note: "نمذجة الأنظمة والعمليات وإدارة المتطلبات والتصميم المعماري.",
      },
      {
        id: "tool-8",
        title: "Microsoft Excel",
        url: "https://www.microsoft.com/en-us/microsoft-365/excel",
        note: "تنظيم المتطلبات وإعداد Requirement Matrices وتحليل البيانات وتتبع المشكلات.",
      },
      {
        id: "tool-9",
        title: "Microsoft Word",
        url: "https://www.microsoft.com/en-us/microsoft-365/word",
        note: "إعداد مستندات BRD وSRS والتقارير ووثائق تحليل الأنظمة.",
      },
      {
        id: "tool-10",
        title: "Microsoft PowerPoint",
        url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
        note: "عرض نتائج التحليل والحلول المقترحة والعمليات ومناقشتها مع أصحاب المصلحة.",
      },
      {
        id: "tool-11",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار APIs وفهم Requests وResponses والتحقق من التكامل بين الأنظمة.",
      },
      {
        id: "tool-12",
        title: "Swagger / OpenAPI",
        url: "https://swagger.io/",
        note: "قراءة وتوثيق API Specifications وفهم Endpoints والبيانات المتبادلة.",
      },
      {
        id: "tool-13",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "الاتصال بقواعد البيانات وفحص الجداول والعلاقات وتنفيذ استعلامات SQL.",
      },
      {
        id: "tool-14",
        title: "MySQL Workbench",
        url: "https://www.mysql.com/products/workbench/",
        note: "تصميم قواعد البيانات وإنشاء ERD وإدارة قواعد بيانات MySQL.",
      },
      {
        id: "tool-15",
        title: "pgAdmin",
        url: "https://www.pgadmin.org/",
        note: "إدارة قواعد بيانات PostgreSQL وتنفيذ الاستعلامات وفحص البيانات.",
      },
      {
        id: "tool-16",
        title: "SQL Server Management Studio",
        url: "https://learn.microsoft.com/en-us/ssms/",
        note: "إدارة SQL Server وتحليل قواعد البيانات وتنفيذ استعلامات SQL.",
      },
      {
        id: "tool-17",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "مراجعة تصميم واجهات المستخدم وتحليل User Flows والتعاون مع فرق UI/UX.",
      },
      {
        id: "tool-18",
        title: "Miro",
        url: "https://miro.com/",
        note: "تنظيم ورش العمل ورسم العمليات وتحليل الأفكار وتوثيق المتطلبات بصريًا.",
      },
      {
        id: "tool-19",
        title: "Balsamiq",
        url: "https://balsamiq.com/",
        note: "إنشاء Wireframes أولية لتوضيح وظائف الشاشات وتدفقات المستخدم.",
      },
      {
        id: "tool-20",
        title: "Bizagi Modeler",
        url: "https://www.bizagi.com/en/platform/modeler",
        note: "رسم وتوثيق Business Process Models باستخدام BPMN.",
      },
      {
        id: "tool-21",
        title: "IBM Blueworks Live",
        url: "https://www.ibm.com/products/blueworkslive",
        note: "تحليل وتوثيق عمليات الأعمال والتعاون في تصميم وتحسين الإجراءات.",
      },
      {
        id: "tool-22",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم ملاحظات الاجتماعات والمتطلبات والمهام والوثائق الخاصة بالمشروعات.",
      },
      {
        id: "tool-23",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "مشاركة جداول المتطلبات ومتابعة التعديلات والتعاون مع فرق العمل.",
      },
      {
        id: "tool-24",
        title: "GitHub",
        url: "https://github.com/",
        note: "مراجعة المستودعات والوثائق التقنية ومتابعة التغييرات والتعاون مع المطورين.",
      },
      {
        id: "tool-25",
        title: "Microsoft Azure DevOps",
        url: "https://azure.microsoft.com/en-us/products/devops",
        note: "إدارة المتطلبات والـ Backlogs والـ Work Items ومتابعة دورة تطوير البرمجيات.",
      },
      {
        id: "tool-26",
        title: "Enterprise Architect Sparx",
        url: "https://sparxsystems.com/",
        note: "إدارة النماذج المعمارية ومخططات UML والربط بين المتطلبات ومكونات النظام.",
      },
      {
        id: "tool-27",
        title: "Google Sheets Data Analysis",
        url: "https://workspace.google.com/products/sheets/",
        note: "تحليل البيانات وتنظيمها وإعداد تقارير المتطلبات ومتابعة مؤشرات المشروع.",
      },
      {
        id: "tool-28",
        title: "PlantUML",
        url: "https://plantuml.com/",
        note: "إنشاء UML Diagrams باستخدام النصوص والأكواد ومشاركتها مع فرق التطوير.",
      },
      {
        id: "tool-29",
        title: "Mermaid",
        url: "https://mermaid.js.org/",
        note: "إنشاء Flowcharts وSequence Diagrams وERD ومخططات العمليات باستخدام النصوص.",
      },
      {
        id: "tool-30",
        title: "Google Forms",
        url: "https://forms.google.com/",
        note: "جمع متطلبات المستخدمين وآرائهم وإجراء الاستبيانات الأولية أثناء مرحلة التحليل.",
      },
    ],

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
