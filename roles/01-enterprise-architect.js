(() => {
  "use strict";

  /* =========================================================
   * 1. Enterprise Architect DATA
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
          title: "The Open Group",
          url: "https://www.youtube.com/@TheOpenGroup",
          note: "مصدر رسمي لتعلم TOGAF وEnterprise Architecture والمعايير والممارسات المعمارية للمؤسسات.",
        },
        {
          id: "source-yt-2",
          title: "ArchiMate",
          url: "https://www.youtube.com/results?search_query=ArchiMate+Enterprise+Architecture",
          note: "شروحات عملية لنمذجة المؤسسات باستخدام ArchiMate وربط الأعمال بالتطبيقات والتقنيات.",
        },
        {
          id: "source-yt-3",
          title: "Microsoft Azure",
          url: "https://www.youtube.com/@MicrosoftAzure",
          note: "محتوى متخصص في Cloud Architecture وEnterprise Cloud Solutions والبنية التقنية للمؤسسات.",
        },
        {
          id: "source-yt-4",
          title: "AWS",
          url: "https://www.youtube.com/@amazonwebservices",
          note: "تعلم تصميم البنية السحابية للمؤسسات وأنماط الأنظمة الموزعة والحلول القابلة للتوسع.",
        },
        {
          id: "source-yt-5",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شروحات حول Enterprise Architecture وHybrid Cloud وIntegration وIT Strategy.",
        },
        {
          id: "source-yt-6",
          title: "CIO",
          url: "https://www.youtube.com/results?search_query=CIO+Enterprise+Architecture",
          note: "محتوى حول استراتيجية تكنولوجيا المعلومات والتحول الرقمي وحوكمة المؤسسات.",
        },
        {
          id: "source-yt-7",
          title: "Archi",
          url: "https://www.youtube.com/results?search_query=Archi+ArchiMate+Tutorial",
          note: "تطبيقات عملية على ArchiMate وإنشاء النماذج والرسومات المعمارية.",
        },
        {
          id: "source-yt-8",
          title: "Gartner",
          url: "https://www.youtube.com/@Gartner",
          note: "مناقشات واتجاهات حول Enterprise Architecture وDigital Transformation وTechnology Strategy.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "The Open Group",
          url: "https://www.facebook.com/TheOpenGroup/",
          note: "متابعة أخبار معايير TOGAF والفعاليات والممارسات المعمارية.",
        },
        {
          id: "source-fb-2",
          title: "Microsoft Azure",
          url: "https://www.facebook.com/MicrosoftAzure/",
          note: "متابعة تقنيات الحوسبة السحابية والحلول المؤسسية.",
        },
        {
          id: "source-fb-3",
          title: "Amazon Web Services",
          url: "https://www.facebook.com/amazonwebservices/",
          note: "متابعة تحديثات AWS والبنية السحابية للمؤسسات.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Microsoft Azure",
          url: "https://www.instagram.com/microsoftazure/",
          note: "محتوى حول Cloud Architecture وتقنيات المؤسسات.",
        },
        {
          id: "source-ig-2",
          title: "AWS",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "متابعة حلول AWS والبنية السحابية والابتكارات التقنية.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "The Open Group Forums",
          url: "https://www.opengroup.org/forum",
          note: "مصدر لمتابعة مناقشات المعايير والممارسات المرتبطة بهندسة المؤسسات.",
        },
        {
          id: "source-community-2",
          title: "Reddit Enterprise Architecture",
          url: "https://www.reddit.com/r/EnterpriseArchitecture/",
          note: "مناقشات وتجارب عملية حول Enterprise Architecture والأطر المعمارية.",
        },
        {
          id: "source-community-3",
          title: "Reddit Architecture",
          url: "https://www.reddit.com/r/architecture/",
          note: "مناقشات حول التصميم المعماري والمفاهيم الهندسية والتقنية.",
        },
        {
          id: "source-community-4",
          title: "ArchiMate Community",
          url: "https://www.opengroup.org/archimate-forum",
          note: "مصدر متخصص في ArchiMate ومعايير نمذجة Enterprise Architecture.",
        },
        {
          id: "source-community-5",
          title: "AWS Architecture Blog",
          url: "https://aws.amazon.com/blogs/architecture/",
          note: "مقالات وحالات استخدام حول تصميم الأنظمة السحابية للمؤسسات.",
        },
        {
          id: "source-community-6",
          title: "Microsoft Architecture Center",
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "مراجع معمارية وأنماط تصميم وحلول تقنية للمؤسسات.",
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
        title: "Enterprise Architecture Fundamentals",
        url: "https://www.opengroup.org/togaf",
        note: "فهم مفهوم Enterprise Architecture ودوره في ربط استراتيجية الأعمال بالأنظمة والتقنيات والعمليات داخل المؤسسة.",
      },

      {
        id: "knowledge-2",
        title: "TOGAF Framework",
        url: "https://www.opengroup.org/togaf",
        note: "تعلم إطار TOGAF ومنهجية ADM ومراحل تصميم وتطوير وإدارة البنية المعمارية للمؤسسات.",
      },

      {
        id: "knowledge-3",
        title: "ArchiMate Modeling Language",
        url: "https://www.opengroup.org/archimate-forum",
        note: "فهم لغة ArchiMate المستخدمة في تمثيل عناصر الأعمال والتطبيقات والتكنولوجيا والعلاقات بينها.",
      },

      {
        id: "knowledge-4",
        title: "Business Architecture",
        url: "https://www.opengroup.org/togaf",
        note: "تحليل استراتيجية الأعمال والقدرات والعمليات والهيكل التنظيمي وربطها بالأهداف المؤسسية.",
      },

      {
        id: "knowledge-5",
        title: "Application Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تصميم وتحليل التطبيقات والخدمات والأنظمة وتحديد العلاقات والتكامل بينها.",
      },

      {
        id: "knowledge-6",
        title: "Data Architecture",
        url: "https://www.dama.org/cpages/body-of-knowledge",
        note: "فهم إدارة البيانات وتدفقها وتخزينها وتكاملها وحوكمتها داخل المؤسسة.",
      },

      {
        id: "knowledge-7",
        title: "Technology Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تصميم البنية التحتية التقنية والشبكات والخوادم والمنصات والخدمات السحابية.",
      },

      {
        id: "knowledge-8",
        title: "Enterprise Architecture Governance",
        url: "https://www.opengroup.org/togaf",
        note: "وضع سياسات ومعايير وضوابط لضمان توافق المشروعات التقنية مع المعمارية المؤسسية.",
      },

      {
        id: "knowledge-9",
        title: "Architecture Development Method (ADM)",
        url: "https://www.opengroup.org/togaf",
        note: "دراسة مراحل ADM بداية من Preliminary Phase وArchitecture Vision وصولًا إلى Implementation Governance وArchitecture Change Management.",
      },

      {
        id: "knowledge-10",
        title: "Capability-Based Planning",
        url: "https://www.opengroup.org/togaf",
        note: "تحليل القدرات المؤسسية الحالية والمستقبلية وربط الاستثمارات والمشروعات بأهداف المؤسسة.",
      },

      {
        id: "knowledge-11",
        title: "Business Process Modeling",
        url: "https://www.omg.org/bpmn/",
        note: "فهم نمذجة العمليات باستخدام BPMN وتحليل تدفقات العمل والأنشطة والقرارات.",
      },

      {
        id: "knowledge-12",
        title: "BPMN 2.0",
        url: "https://www.omg.org/spec/BPMN/",
        note: "تعلم الرموز والعناصر المستخدمة في تمثيل عمليات الأعمال وتوثيقها.",
      },

      {
        id: "knowledge-13",
        title: "UML Modeling",
        url: "https://www.omg.org/spec/UML/",
        note: "استخدام UML لتوضيح بنية الأنظمة وسلوكها والعلاقات بين مكوناتها.",
      },

      {
        id: "knowledge-14",
        title: "Solution Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "فهم كيفية تحويل متطلبات الأعمال إلى حلول تقنية متكاملة تحقق الأهداف الوظيفية والتقنية.",
      },

      {
        id: "knowledge-15",
        title: "Cloud Enterprise Architecture",
        url: "https://aws.amazon.com/architecture/",
        note: "تصميم وإدارة البنية السحابية للمؤسسات باستخدام AWS والخدمات السحابية الحديثة.",
      },

      {
        id: "knowledge-16",
        title: "Microsoft Cloud Adoption Framework",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "فهم التخطيط والتحول السحابي والحوكمة وإدارة البيئة السحابية على مستوى المؤسسة.",
      },

      {
        id: "knowledge-17",
        title: "AWS Well-Architected Framework",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "تعلم مبادئ تصميم الأنظمة السحابية من حيث الأمان والموثوقية والأداء والتكلفة والاستدامة.",
      },

      {
        id: "knowledge-18",
        title: "Microservices Architecture",
        url: "https://microservices.io/",
        note: "فهم تصميم الأنظمة باستخدام الخدمات المستقلة وإدارة الاتصال والتكامل بينها.",
      },

      {
        id: "knowledge-19",
        title: "Event-Driven Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven",
        note: "فهم الأنظمة المعتمدة على الأحداث وآليات التواصل غير المتزامن بين الخدمات.",
      },

      {
        id: "knowledge-20",
        title: "API Architecture & Integration",
        url: "https://www.openapis.org/",
        note: "تصميم وإدارة واجهات APIs وتحديد معايير التكامل والتواصل بين التطبيقات.",
      },

      {
        id: "knowledge-21",
        title: "Data Governance",
        url: "https://www.dama.org/cpages/body-of-knowledge",
        note: "وضع سياسات ملكية البيانات وجودتها وتصنيفها وأمنها وإدارة استخدامها داخل المؤسسة.",
      },

      {
        id: "knowledge-22",
        title: "Enterprise Data Modeling",
        url: "https://www.dama.org/cpages/body-of-knowledge",
        note: "تصميم نماذج البيانات المؤسسية وفهم العلاقات بين الكيانات ومصادر البيانات المختلفة.",
      },

      {
        id: "knowledge-23",
        title: "IT Strategy & Business Alignment",
        url: "https://www.isaca.org/resources/cobit",
        note: "ربط استراتيجية تكنولوجيا المعلومات بأهداف المؤسسة ومؤشرات الأداء والاحتياجات التشغيلية.",
      },

      {
        id: "knowledge-24",
        title: "COBIT Framework",
        url: "https://www.isaca.org/resources/cobit",
        note: "فهم إطار حوكمة وإدارة تكنولوجيا المعلومات وتحديد المسؤوليات والضوابط ومؤشرات الأداء.",
      },

      {
        id: "knowledge-25",
        title: "ITIL 4",
        url: "https://www.peoplecert.org/ways-to-get-certified/itil",
        note: "فهم إدارة خدمات تكنولوجيا المعلومات وتحسين تقديم الخدمات والقيمة للمؤسسة.",
      },

      {
        id: "knowledge-26",
        title: "Enterprise Application Integration",
        url: "https://www.ibm.com/think/topics/enterprise-application-integration",
        note: "دراسة طرق ربط الأنظمة والتطبيقات المؤسسية وتبادل البيانات بينها.",
      },

      {
        id: "knowledge-27",
        title: "Legacy Systems Modernization",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "تحليل الأنظمة القديمة ووضع استراتيجيات تحديثها أو استبدالها أو نقلها إلى بيئات حديثة.",
      },

      {
        id: "knowledge-28",
        title: "Enterprise Security Architecture",
        url: "https://www.nist.gov/cyberframework",
        note: "فهم دمج متطلبات الأمن السيبراني وإدارة المخاطر داخل تصميم البنية المعمارية للمؤسسة.",
      },

      {
        id: "knowledge-29",
        title: "Zero Trust Architecture",
        url: "https://www.nist.gov/publications/zero-trust-architecture",
        note: "فهم مبادئ Zero Trust وتطبيق التحقق المستمر والتحكم في الوصول إلى موارد المؤسسة.",
      },

      {
        id: "knowledge-30",
        title: "Enterprise Architecture Roadmap",
        url: "https://www.opengroup.org/togaf",
        note: "إعداد خارطة طريق معمارية توضح الوضع الحالي والمستهدف والمشروعات والمراحل الانتقالية.",
      },

      {
        id: "knowledge-31",
        title: "Architecture Principles & Standards",
        url: "https://www.opengroup.org/togaf",
        note: "تحديد المبادئ والمعايير التقنية التي توجه القرارات المعمارية داخل المؤسسة.",
      },

      {
        id: "knowledge-32",
        title: "Technology Portfolio Management",
        url: "https://www.gartner.com/en/information-technology",
        note: "إدارة الأصول والمنصات والتطبيقات التقنية وتقييم تكلفتها وقيمتها ومخاطرها.",
      },

      {
        id: "knowledge-33",
        title: "Business Continuity & Disaster Recovery",
        url: "https://www.nist.gov/",
        note: "فهم استمرارية الأعمال والتعافي من الكوارث وتصميم الأنظمة القادرة على تحمل الأعطال.",
      },

      {
        id: "knowledge-34",
        title: "High Availability & Scalability",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تصميم الأنظمة لتوفير التوافر العالي وقابلية التوسع وتحمل زيادة الأحمال.",
      },

      {
        id: "knowledge-35",
        title: "Enterprise Architecture for Digital Transformation",
        url: "https://www.opengroup.org/togaf",
        note: "استخدام Enterprise Architecture لتوجيه التحول الرقمي وتحديث الأنظمة والعمليات والخدمات المؤسسية.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات الاحترافية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Archi",
        url: "https://www.archimatetool.com/",
        note: "أداة مجانية ومفتوحة المصدر لإنشاء نماذج ArchiMate وتوثيق البنية المعمارية للمؤسسات.",
      },

      {
        id: "tool-2",
        title: "Sparx Systems Enterprise Architect",
        url: "https://sparxsystems.com/",
        note: "منصة متخصصة في Enterprise Architecture وUML وBPMN ونمذجة الأنظمة والعمليات.",
      },

      {
        id: "tool-3",
        title: "BiZZdesign Horizzon",
        url: "https://bizzdesign.com/",
        note: "منصة لإدارة Enterprise Architecture وتحليل القدرات والعمليات والتطبيقات والتحول المؤسسي.",
      },

      {
        id: "tool-4",
        title: "LeanIX",
        url: "https://www.sap.com/products/leanix.html",
        note: "إدارة Enterprise Architecture وApplication Portfolio Management وتحليل الأنظمة والتطبيقات المؤسسية.",
      },

      {
        id: "tool-5",
        title: "OrbusInfinity",
        url: "https://www.orbussoftware.com/",
        note: "منصة لإدارة البنية المعمارية للمؤسسات وتوثيق التطبيقات والعمليات والتقنيات.",
      },

      {
        id: "tool-6",
        title: "ADOIT",
        url: "https://www.boc-group.com/en/adoit/",
        note: "أداة لإدارة Enterprise Architecture وإنشاء النماذج المعمارية وتحليل العلاقات بين مكونات المؤسسة.",
      },

      {
        id: "tool-7",
        title: "MEGA HOPEX",
        url: "https://www.mega.com/",
        note: "منصة متكاملة لإدارة Enterprise Architecture وGovernance وRisk وBusiness Process Management.",
      },

      {
        id: "tool-8",
        title: "Ardoq",
        url: "https://www.ardoq.com/",
        note: "منصة لإدارة وتحليل Enterprise Architecture وربط البيانات والتطبيقات والعمليات المؤسسية.",
      },

      {
        id: "tool-9",
        title: "Microsoft Visio",
        url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        note: "إنشاء المخططات المعمارية ورسومات العمليات وتدفقات الأنظمة والشبكات.",
      },

      {
        id: "tool-10",
        title: "Lucidchart",
        url: "https://www.lucidchart.com/",
        note: "تصميم الرسومات المعمارية وUML وBPMN وSystem Diagrams والتعاون بين الفرق.",
      },

      {
        id: "tool-11",
        title: "Draw.io / diagrams.net",
        url: "https://www.diagrams.net/",
        note: "أداة مجانية لإنشاء Architecture Diagrams وFlowcharts وNetwork Diagrams.",
      },

      {
        id: "tool-12",
        title: "Miro",
        url: "https://miro.com/",
        note: "التعاون في ورش العمل المعمارية وتخطيط الأنظمة ورسم خرائط القدرات والعمليات.",
      },

      {
        id: "tool-13",
        title: "Microsoft Azure Architecture Center",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "مكتبة مرجعية لأنماط التصميم المعماري والحلول التقنية والبنية السحابية.",
      },

      {
        id: "tool-14",
        title: "AWS Architecture Center",
        url: "https://aws.amazon.com/architecture/",
        note: "مراجع وحلول معمارية لتصميم الأنظمة السحابية باستخدام AWS.",
      },

      {
        id: "tool-15",
        title: "Google Cloud Architecture Center",
        url: "https://cloud.google.com/architecture",
        note: "تصميم ومراجعة البنية السحابية وحلول البيانات والأنظمة المؤسسية باستخدام Google Cloud.",
      },

      {
        id: "tool-16",
        title: "IBM Architecture Center",
        url: "https://www.ibm.com/architecture",
        note: "مراجع وأنماط معمارية لتصميم حلول المؤسسات والتكامل والتحول الرقمي.",
      },

      {
        id: "tool-17",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "تحليل واختبار REST APIs وفهم التكامل بين التطبيقات والخدمات.",
      },

      {
        id: "tool-18",
        title: "Swagger / OpenAPI",
        url: "https://swagger.io/",
        note: "توثيق وتصميم واجهات APIs وتوضيح العقود والعمليات بين الأنظمة.",
      },

      {
        id: "tool-19",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "تحليل قواعد البيانات وإدارة الاتصالات وتنفيذ استعلامات SQL وفحص البيانات.",
      },

      {
        id: "tool-20",
        title: "Microsoft SQL Server Management Studio",
        url: "https://learn.microsoft.com/en-us/ssms/",
        note: "إدارة قواعد بيانات SQL Server وتنفيذ الاستعلامات وتحليل هياكل البيانات.",
      },

      {
        id: "tool-21",
        title: "MySQL Workbench",
        url: "https://www.mysql.com/products/workbench/",
        note: "تصميم قواعد البيانات وإنشاء ER Diagrams وإدارة قواعد بيانات MySQL.",
      },

      {
        id: "tool-22",
        title: "Enterprise Architect Repository",
        url: "https://sparxsystems.com/products/ea/",
        note: "إدارة النماذج والمستودعات المعمارية وتوثيق العلاقات بين مكونات المؤسسة باستخدام Sparx Enterprise Architect.",
      },

      {
        id: "tool-23",
        title: "Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة متطلبات ومهام ومشروعات التحول المعماري والتنسيق مع فرق التطوير.",
      },

      {
        id: "tool-24",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "توثيق القرارات المعمارية والسياسات والمتطلبات والمستندات التقنية.",
      },

      {
        id: "tool-25",
        title: "SharePoint",
        url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
        note: "إدارة المستندات والوثائق المعمارية ومشاركتها وتنظيم المعرفة المؤسسية.",
      },

      {
        id: "tool-26",
        title: "ServiceNow",
        url: "https://www.servicenow.com/",
        note: "إدارة خدمات تكنولوجيا المعلومات والأصول والتطبيقات والعمليات المؤسسية.",
      },

      {
        id: "tool-27",
        title: "BPMN.io",
        url: "https://bpmn.io/",
        note: "إنشاء وتحرير مخططات BPMN لتوثيق وتحليل العمليات التجارية.",
      },

      {
        id: "tool-28",
        title: "PlantUML",
        url: "https://plantuml.com/",
        note: "إنشاء UML Diagrams ومخططات معمارية باستخدام نصوص قابلة للإدارة داخل ملفات المشاريع.",
      },

      {
        id: "tool-29",
        title: "GitHub",
        url: "https://github.com/",
        note: "إدارة مستندات المعمارية والرسومات والملفات التقنية وتتبع التغييرات والتعاون.",
      },

      {
        id: "tool-30",
        title: "Microsoft Power BI",
        url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
        note: "تحليل البيانات وإنشاء لوحات معلومات لمتابعة مؤشرات الأداء والأنظمة والتطبيقات المؤسسية.",
      },

      {
        id: "tool-31",
        title: "Microsoft Excel",
        url: "https://www.microsoft.com/en-us/microsoft-365/excel",
        note: "إدارة Application Inventory وتحليل البيانات وإعداد جداول القدرات والمخاطر والتكاليف.",
      },

      {
        id: "tool-32",
        title: "Structurizr",
        url: "https://structurizr.com/",
        note: "إنشاء نماذج معمارية باستخدام C4 Model وتوثيق العلاقات بين الأنظمة والخدمات والمكونات.",
      },

      {
        id: "tool-33",
        title: "NIST Cybersecurity Framework",
        url: "https://www.nist.gov/cyberframework",
        note: "مرجع لتقييم ودمج متطلبات الأمن السيبراني وإدارة المخاطر داخل المعمارية المؤسسية.",
      },

      {
        id: "tool-34",
        title: "TOGAF Standard",
        url: "https://www.opengroup.org/togaf",
        note: "المرجع الأساسي لتطبيق منهجية TOGAF وإدارة دورة حياة Enterprise Architecture.",
      },

      {
        id: "tool-35",
        title: "COBIT",
        url: "https://www.isaca.org/resources/cobit",
        note: "إطار لحوكمة وإدارة تكنولوجيا المعلومات وقياس الأداء وإدارة المخاطر والضوابط المؤسسية.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Enterprise Architecture Assessment",
        url: "https://www.opengroup.org/togaf",
        note: "تنفيذ تقييم شامل للوضع الحالي للبنية المؤسسية داخل شركة وتحديد الفجوات بين الوضع الحالي والمستهدف.",
      },
      {
        id: "practice-2",
        title: "TOGAF ADM Implementation",
        url: "https://www.opengroup.org/togaf",
        note: "تطبيق مراحل Architecture Development Method من تحديد الرؤية إلى تصميم البنية ومتابعة التنفيذ.",
      },
      {
        id: "practice-3",
        title: "Business Architecture Modeling",
        url: "https://www.businessarchitectureguild.org/",
        note: "إنشاء نماذج توضح قدرات الأعمال والعمليات والخدمات والعلاقات بين وحدات المؤسسة.",
      },
      {
        id: "practice-4",
        title: "Application Portfolio Assessment",
        url: "https://www.opengroup.org/archimate-forum",
        note: "تحليل التطبيقات المستخدمة داخل المؤسسة وتصنيفها حسب القيمة والتكلفة والمخاطر والتداخل الوظيفي.",
      },
      {
        id: "practice-5",
        title: "Technology Architecture Design",
        url: "https://www.opengroup.org/archimate-forum",
        note: "تصميم البنية التقنية المستهدفة وتحديد الخوادم والشبكات والمنصات والخدمات المطلوبة.",
      },
      {
        id: "practice-6",
        title: "Data Architecture Modeling",
        url: "https://www.dama.org/",
        note: "تصميم نموذج يوضح مصادر البيانات وتدفقها وتخزينها وتكاملها وملكيتها داخل المؤسسة.",
      },
      {
        id: "practice-7",
        title: "Enterprise Architecture Repository",
        url: "https://www.archimatetool.com/",
        note: "إنشاء مستودع مركزي لتوثيق الأنظمة والتطبيقات والعمليات والتقنيات والعلاقات بينها.",
      },
      {
        id: "practice-8",
        title: "Business Capability Mapping",
        url: "https://www.businessarchitectureguild.org/",
        note: "إنشاء خريطة لقدرات المؤسسة وربطها بالأهداف الاستراتيجية والأنظمة والعمليات الداعمة.",
      },
      {
        id: "practice-9",
        title: "Current State Architecture Documentation",
        url: "https://www.opengroup.org/archimate-forum",
        note: "توثيق الوضع الحالي للبنية المؤسسية وتحليل التطبيقات والبيانات والتقنيات والعمليات.",
      },
      {
        id: "practice-10",
        title: "Target Architecture Design",
        url: "https://www.opengroup.org/togaf",
        note: "تصميم البنية المستقبلية التي تدعم أهداف المؤسسة وخطط التوسع والتحول الرقمي.",
      },
      {
        id: "practice-11",
        title: "Gap Analysis",
        url: "https://www.opengroup.org/togaf",
        note: "مقارنة الوضع الحالي بالوضع المستهدف وتحديد الفجوات التقنية والتشغيلية والتنظيمية.",
      },
      {
        id: "practice-12",
        title: "Architecture Roadmap Development",
        url: "https://www.opengroup.org/togaf",
        note: "إنشاء خارطة طريق مرحلية لتنفيذ التغييرات المعمارية وترتيب المشروعات حسب الأولوية والاعتماديات.",
      },
      {
        id: "practice-13",
        title: "Application Integration Architecture",
        url: "https://www.enterpriseintegrationpatterns.com/",
        note: "تصميم نموذج لتكامل تطبيقات المؤسسة باستخدام APIs وMessaging وIntegration Platforms.",
      },
      {
        id: "practice-14",
        title: "Cloud Enterprise Architecture",
        url: "https://aws.amazon.com/architecture/",
        note: "تصميم بنية مؤسسية تعتمد على الخدمات السحابية وتحدد متطلبات الأمان والتكامل والتوافر والتوسع.",
      },
      {
        id: "practice-15",
        title: "Enterprise Security Architecture",
        url: "https://www.nist.gov/cyberframework",
        note: "تصميم إطار أمني متكامل يربط سياسات الحماية وإدارة الهوية والمخاطر والأنظمة المؤسسية.",
      },
      {
        id: "practice-16",
        title: "ArchiMate Enterprise Modeling",
        url: "https://www.opengroup.org/archimate-forum",
        note: "إنشاء نماذج باستخدام ArchiMate لتمثيل طبقات الأعمال والتطبيقات والتكنولوجيا والعلاقات بينها.",
      },
      {
        id: "practice-17",
        title: "IT Governance Framework Design",
        url: "https://www.isaca.org/resources/cobit",
        note: "تصميم إطار لحوكمة تقنية المعلومات وربط القرارات التقنية بأهداف المؤسسة ومؤشرات الأداء.",
      },
      {
        id: "practice-18",
        title: "Digital Transformation Architecture",
        url: "https://www.opengroup.org/togaf",
        note: "إعداد تصور معماري لمشروع تحول رقمي يشمل الأنظمة والبيانات والتكامل والبنية السحابية.",
      },
      {
        id: "practice-19",
        title: "Enterprise Data Governance",
        url: "https://www.dama.org/",
        note: "وضع نموذج لحوكمة البيانات يحدد الملكية والمسؤوليات وجودة البيانات وسياسات الوصول والاستخدام.",
      },
      {
        id: "practice-20",
        title: "Business Process Architecture",
        url: "https://www.omg.org/bpmn/",
        note: "رسم العمليات المؤسسية باستخدام BPMN وتحليل العلاقات والاعتماديات وفرص التحسين والأتمتة.",
      },
      {
        id: "practice-21",
        title: "Enterprise Architecture Governance",
        url: "https://www.opengroup.org/togaf",
        note: "إنشاء آلية لمراجعة واعتماد القرارات المعمارية والتأكد من توافق المشروعات مع المعايير المؤسسية.",
      },
      {
        id: "practice-22",
        title: "Legacy Systems Modernization",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "إعداد استراتيجية لتحديث الأنظمة القديمة وتقييم خيارات إعادة البناء أو الاستبدال أو النقل إلى السحابة.",
      },
      {
        id: "practice-23",
        title: "Enterprise API Strategy",
        url: "https://www.openapis.org/",
        note: "تصميم استراتيجية لإدارة واجهات APIs وتوحيد معايير التكامل والتوثيق وإعادة الاستخدام.",
      },
      {
        id: "practice-24",
        title: "Enterprise Architecture Risk Assessment",
        url: "https://www.nist.gov/cyberframework",
        note: "تحديد المخاطر المرتبطة بالأنظمة والتقنيات والتكاملات والاعتماديات ووضع خطط للمعالجة.",
      },
      {
        id: "practice-25",
        title: "Technology Standards Catalog",
        url: "https://www.opengroup.org/togaf",
        note: "إنشاء كتالوج للمعايير والتقنيات المعتمدة داخل المؤسسة وتحديد التقنيات المسموح بها والمستبعدة.",
      },
      {
        id: "practice-26",
        title: "Enterprise Architecture KPIs",
        url: "https://www.isaca.org/resources/cobit",
        note: "تحديد مؤشرات لقياس توافق المشروعات مع المعمارية المؤسسية ومستوى إعادة استخدام الأنظمة وخفض التعقيد التقني.",
      },
      {
        id: "practice-27",
        title: "Mergers and Acquisitions Architecture Assessment",
        url: "https://www.opengroup.org/togaf",
        note: "تحليل توافق الأنظمة والتطبيقات والبيانات والبنية التقنية عند دمج شركتين أو الاستحواذ على مؤسسة أخرى.",
      },
      {
        id: "practice-28",
        title: "Enterprise Architecture for Banking",
        url: "https://www.opengroup.org/togaf",
        note: "تصميم نموذج معماري لمؤسسة مصرفية يراعي الأنظمة المالية والتكاملات والامتثال والأمان واستمرارية الأعمال.",
      },
      {
        id: "practice-29",
        title: "Enterprise Architecture for Healthcare",
        url: "https://www.hl7.org/fhir/",
        note: "تصميم بنية مؤسسية لنظام صحي تربط الأنظمة الطبية والبيانات والسجلات الصحية والتكامل بين الجهات.",
      },
      {
        id: "practice-30",
        title: "Enterprise Architecture Portfolio Project",
        url: "https://www.opengroup.org/togaf",
        note: "تنفيذ مشروع متكامل لمؤسسة افتراضية يتضمن Current State وTarget State وGap Analysis وArchitecture Roadmap وGovernance Model.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Business and IT Strategy Misalignment",
        url: "https://www.opengroup.org/togaf",
        note: "مراجعة الأهداف الاستراتيجية وربطها بالقدرات والأنظمة والمشروعات التقنية لضمان توافق استثمارات IT مع احتياجات الأعمال.",
      },
      {
        id: "troubleshooting-2",
        title: "Application Portfolio Complexity",
        url: "https://www.opengroup.org/archimate-forum",
        note: "تحليل التطبيقات المتكررة والمتداخلة وتصنيفها حسب القيمة والتكلفة والمخاطر ووضع خطة للتوحيد أو الإيقاف.",
      },
      {
        id: "troubleshooting-3",
        title: "Legacy Systems Integration Issues",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تحليل قيود الأنظمة القديمة وتحديد أساليب التكامل أو التحديث أو الاستبدال بما يقلل المخاطر التشغيلية.",
      },
      {
        id: "troubleshooting-4",
        title: "Lack of Enterprise Architecture Governance",
        url: "https://www.isaca.org/resources/cobit",
        note: "إنشاء Architecture Review Board وتحديد صلاحيات الاعتماد ومعايير مراجعة القرارات والمشروعات التقنية.",
      },
      {
        id: "troubleshooting-5",
        title: "Inconsistent Technology Standards",
        url: "https://www.opengroup.org/togaf",
        note: "إنشاء Technology Standards Catalog وتوحيد التقنيات والأطر والمعايير المستخدمة داخل المؤسسة.",
      },
      {
        id: "troubleshooting-6",
        title: "Poor Application Integration",
        url: "https://www.enterpriseintegrationpatterns.com/",
        note: "تحليل تدفق البيانات بين التطبيقات وتحديد نقاط الانقطاع ومشكلات التكامل وتصميم نمط تكامل موحد.",
      },
      {
        id: "troubleshooting-7",
        title: "Data Silos Across Departments",
        url: "https://www.dama.org/",
        note: "تحديد مصادر البيانات المنعزلة ووضع نموذج لحوكمة البيانات وتكاملها وتبادلها بين الإدارات.",
      },
      {
        id: "troubleshooting-8",
        title: "Unclear Target Architecture",
        url: "https://www.opengroup.org/togaf",
        note: "إعادة توثيق الرؤية المعمارية وربط التصميم المستهدف بالأهداف التجارية والقدرات والقيود المؤسسية.",
      },
      {
        id: "troubleshooting-9",
        title: "Architecture Documentation Gaps",
        url: "https://www.archimatetool.com/",
        note: "تحديث مستودع المعمارية وتوثيق الأنظمة والتطبيقات والبيانات والواجهات والاعتماديات.",
      },
      {
        id: "troubleshooting-10",
        title: "Cloud Adoption Complexity",
        url: "https://aws.amazon.com/architecture/",
        note: "مراجعة جاهزية التطبيقات والبيانات ومتطلبات الأمان والتكلفة والتكامل قبل نقل الأنظمة إلى البيئة السحابية.",
      },
      {
        id: "troubleshooting-11",
        title: "Enterprise Architecture Roadmap Delays",
        url: "https://www.opengroup.org/togaf",
        note: "مراجعة الاعتماديات والموارد والأولويات وإعادة ترتيب مراحل التنفيذ بالتنسيق مع أصحاب المصلحة.",
      },
      {
        id: "troubleshooting-12",
        title: "Conflicting Architecture Decisions",
        url: "https://www.opengroup.org/archimate-forum",
        note: "مراجعة القرارات المعمارية السابقة وتوثيق المبادئ والمعايير وإنشاء آلية مركزية لحل التعارضات.",
      },
      {
        id: "troubleshooting-13",
        title: "Poor Business Capability Mapping",
        url: "https://www.businessarchitectureguild.org/",
        note: "مراجعة تعريف القدرات وربطها بالعمليات والتطبيقات والمسؤوليات التنظيمية.",
      },
      {
        id: "troubleshooting-14",
        title: "Technology Vendor Lock-in",
        url: "https://www.cncf.io/",
        note: "تقييم الاعتماد على مورد تقني واحد ومراجعة قابلية نقل البيانات والتطبيقات وتبني المعايير المفتوحة.",
      },
      {
        id: "troubleshooting-15",
        title: "Enterprise Security Architecture Gaps",
        url: "https://www.nist.gov/cyberframework",
        note: "مراجعة ضوابط الأمن والهوية والصلاحيات وتدفق البيانات وتحديد الفجوات بالتعاون مع فريق الأمن السيبراني.",
      },
      {
        id: "troubleshooting-16",
        title: "Poor API Governance",
        url: "https://www.openapis.org/",
        note: "توحيد معايير تصميم وتوثيق وإصدار APIs وإنشاء سياسات لإدارة دورة حياة الواجهات.",
      },
      {
        id: "troubleshooting-17",
        title: "Data Architecture Inconsistency",
        url: "https://www.dama.org/",
        note: "توحيد نماذج البيانات وتعريفاتها ومراجعة جودة البيانات وملكيتها ومصادرها.",
      },
      {
        id: "troubleshooting-18",
        title: "Business Process Duplication",
        url: "https://www.omg.org/bpmn/",
        note: "تحليل العمليات المتكررة بين الإدارات وتحديد فرص التوحيد وإعادة التصميم والأتمتة.",
      },
      {
        id: "troubleshooting-19",
        title: "Architecture Compliance Issues",
        url: "https://www.opengroup.org/togaf",
        note: "مراجعة الحلول المنفذة مقارنة بالمعايير المعمارية المعتمدة وتحديد الاستثناءات وخطط تصحيحها.",
      },
      {
        id: "troubleshooting-20",
        title: "Uncontrolled Technology Sprawl",
        url: "https://www.opengroup.org/togaf",
        note: "حصر التقنيات والمنصات المستخدمة وتحديد التكرار والتقنيات غير المعتمدة ووضع خطة لتقليل التعقيد.",
      },
      {
        id: "troubleshooting-21",
        title: "Digital Transformation Project Failure",
        url: "https://www.opengroup.org/togaf",
        note: "مراجعة الأهداف ونطاق المشروع والاعتماديات والقدرات المؤسسية والتأكد من وجود خارطة طريق قابلة للتنفيذ.",
      },
      {
        id: "troubleshooting-22",
        title: "Enterprise Data Governance Conflicts",
        url: "https://www.dama.org/",
        note: "تحديد مسؤوليات Data Owners وData Stewards ووضع سياسات موحدة لجودة البيانات وإدارتها.",
      },
      {
        id: "troubleshooting-23",
        title: "Poor System Scalability",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "مراجعة التصميم المعماري ونقاط الاختناق ومتطلبات النمو وإعادة تصميم المكونات التي تحد من التوسع.",
      },
      {
        id: "troubleshooting-24",
        title: "Business Continuity Architecture Gaps",
        url: "https://www.iso.org/standard/75106.html",
        note: "مراجعة متطلبات استمرارية الأعمال والتعافي من الكوارث والاعتماديات التقنية وخطط الاستعادة.",
      },
      {
        id: "troubleshooting-25",
        title: "Enterprise Architecture Stakeholder Conflicts",
        url: "https://www.opengroup.org/togaf",
        note: "تحديد احتياجات أصحاب المصلحة وتوثيق القرارات والمفاضلات وربطها بالأهداف التجارية والمعايير المعمارية.",
      },
      {
        id: "troubleshooting-26",
        title: "M&A Technology Integration Challenges",
        url: "https://www.opengroup.org/togaf",
        note: "تحليل اختلاف الأنظمة والبيانات والبنية التحتية بين المؤسسات ووضع خطة تكامل مرحلية.",
      },
      {
        id: "troubleshooting-27",
        title: "Poor Enterprise Architecture Metrics",
        url: "https://www.isaca.org/resources/cobit",
        note: "تحديد KPIs قابلة للقياس لمتابعة خفض التعقيد التقني وإعادة استخدام الأنظمة والالتزام بالمعايير.",
      },
      {
        id: "troubleshooting-28",
        title: "Architecture Repository Outdated",
        url: "https://www.archimatetool.com/",
        note: "إنشاء آلية لتحديث المستودع المعماري عند إضافة التطبيقات أو تغيير الأنظمة أو تعديل التكاملات.",
      },
      {
        id: "troubleshooting-29",
        title: "Regulatory and Compliance Architecture Gaps",
        url: "https://www.nist.gov/cyberframework",
        note: "مراجعة المتطلبات التنظيمية وربطها بالأنظمة والبيانات والضوابط التقنية بالتنسيق مع فرق الامتثال والقانونية.",
      },
      {
        id: "troubleshooting-30",
        title: "Enterprise Architecture Modernization Challenges",
        url: "https://www.opengroup.org/togaf",
        note: "إعداد خطة تحديث تدريجية تراعي الأنظمة الحرجة والميزانية والاعتماديات ومخاطر الانتقال.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة وثائق البنية المؤسسية",
          url: "https://www.opengroup.org/togaf",
          note: "مراجعة مستندات الأنظمة والتطبيقات والعمليات وفهم الهيكل العام للبنية المؤسسية.",
        },
        {
          id: "junior-day-2",
          title: "تحديث Enterprise Architecture Repository",
          url: "https://www.archimatetool.com/",
          note: "تحديث بيانات التطبيقات والأنظمة والعلاقات بينها والتأكد من دقة المعلومات الموثقة.",
        },
        {
          id: "junior-day-3",
          title: "رسم Application Architecture Diagrams",
          url: "https://www.diagrams.net/",
          note: "إنشاء وتحديث الرسومات التي توضح التطبيقات والخدمات والتكاملات المستخدمة داخل المؤسسة.",
        },
        {
          id: "junior-day-4",
          title: "توثيق Business Processes",
          url: "https://www.omg.org/bpmn/",
          note: "رسم العمليات التجارية باستخدام BPMN وتوثيق خطوات العمل والأدوار والعلاقات.",
        },
        {
          id: "junior-day-5",
          title: "مراجعة Technology Standards",
          url: "https://www.opengroup.org/togaf",
          note: "مراجعة قائمة التقنيات والمنصات المعتمدة وتحديث معلومات الأنظمة المستخدمة داخل المؤسسة.",
        },
        {
          id: "junior-day-6",
          title: "جمع متطلبات أصحاب المصلحة",
          url: "https://www.opengroup.org/togaf",
          note: "المشاركة في الاجتماعات وجمع المتطلبات التجارية والتقنية وتوثيقها لفريق Enterprise Architecture.",
        },
        {
          id: "junior-day-7",
          title: "تحليل Application Inventory",
          url: "https://www.opengroup.org/archimate-forum",
          note: "حصر التطبيقات وتسجيل وظائفها والجهات المستخدمة لها والأنظمة المرتبطة بها.",
        },
        {
          id: "junior-day-8",
          title: "المشاركة في Gap Analysis",
          url: "https://www.opengroup.org/togaf",
          note: "المساعدة في مقارنة الوضع الحالي بالبنية المستهدفة وتوثيق الفجوات والملاحظات.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة Data Flow Diagrams",
          url: "https://www.dama.org/",
          note: "تتبع انتقال البيانات بين الأنظمة وتوثيق مصادر البيانات والوجهات والتكاملات.",
        },
        {
          id: "junior-day-10",
          title: "إعداد Architecture Documentation",
          url: "https://www.opengroup.org/archimate-forum",
          note: "إعداد وتنسيق مستندات البنية المؤسسية وتحديث الرسومات والجداول وقوائم الأنظمة.",
        },
        {
          id: "junior-day-11",
          title: "متابعة Technology Projects",
          url: "https://www.atlassian.com/agile/project-management",
          note: "متابعة المشروعات التقنية وتسجيل مدى توافق المتطلبات مع المعايير المعمارية المعتمدة.",
        },
        {
          id: "junior-day-12",
          title: "إعداد Architecture Status Report",
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تجميع تحديثات المستندات والمشروعات والفجوات والملاحظات وإعداد تقرير دوري للفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إدارة Enterprise Architecture Strategy",
          url: "https://www.opengroup.org/togaf",
          note: "مراجعة استراتيجية البنية المؤسسية والتأكد من توافقها مع أهداف المؤسسة وخطط النمو والتحول الرقمي.",
        },
        {
          id: "senior-day-2",
          title: "مراجعة Target Architecture",
          url: "https://www.opengroup.org/archimate-forum",
          note: "تقييم التصميم المستقبلي للأعمال والتطبيقات والبيانات والتكنولوجيا واعتماد التعديلات المعمارية المطلوبة.",
        },
        {
          id: "senior-day-3",
          title: "قيادة Architecture Review Board",
          url: "https://www.opengroup.org/togaf",
          note: "إدارة اجتماعات مراجعة الحلول التقنية ومناقشة القرارات والاستثناءات والتأكد من الالتزام بالمبادئ المعمارية.",
        },
        {
          id: "senior-day-4",
          title: "إدارة Enterprise Architecture Roadmap",
          url: "https://www.opengroup.org/togaf",
          note: "تحديد مراحل التحول المعماري والمشروعات ذات الأولوية والاعتماديات والموارد اللازمة للتنفيذ.",
        },
        {
          id: "senior-day-5",
          title: "اجتماع مع الإدارة التنفيذية",
          url: "https://www.opengroup.org/togaf",
          note: "عرض القرارات المعمارية والمخاطر والفرص التقنية وتوضيح أثرها على أهداف الأعمال والاستثمارات.",
        },
        {
          id: "senior-day-6",
          title: "إدارة Application Portfolio",
          url: "https://www.opengroup.org/archimate-forum",
          note: "تقييم محفظة التطبيقات وتحديد الأنظمة التي تحتاج إلى تحديث أو دمج أو استبدال أو إيقاف.",
        },
        {
          id: "senior-day-7",
          title: "مراجعة Cloud Architecture Strategy",
          url: "https://aws.amazon.com/architecture/",
          note: "تقييم استراتيجية استخدام الخدمات السحابية ومراجعة الأمان والتكلفة والتوافر والتوسع والتكامل.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Data Architecture",
          url: "https://www.dama.org/",
          note: "مراجعة نماذج البيانات وتدفقها وحوكمتها والتأكد من توافقها مع متطلبات المؤسسة.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Enterprise Integration Architecture",
          url: "https://www.enterpriseintegrationpatterns.com/",
          note: "تقييم تكامل التطبيقات والخدمات وواجهات APIs ومراجعة معايير تبادل البيانات والاعتماديات.",
        },
        {
          id: "senior-day-10",
          title: "التنسيق مع فرق Cybersecurity",
          url: "https://www.nist.gov/cyberframework",
          note: "مراجعة المتطلبات الأمنية والضوابط المعمارية وإدارة المخاطر المتعلقة بالأنظمة والبيانات.",
        },
        {
          id: "senior-day-11",
          title: "إدارة Digital Transformation Architecture",
          url: "https://www.opengroup.org/togaf",
          note: "قيادة التصميم المعماري لمبادرات التحول الرقمي وضمان تكامل الأعمال والتطبيقات والبيانات والتكنولوجيا.",
        },
        {
          id: "senior-day-12",
          title: "مراجعة Technology Standards & Principles",
          url: "https://www.opengroup.org/togaf",
          note: "تحديث المبادئ والمعايير التقنية ومراجعة الاستثناءات والتأكد من توافق المشروعات معها.",
        },
        {
          id: "senior-day-13",
          title: "تحليل Enterprise Architecture Risks",
          url: "https://www.isaca.org/resources/cobit",
          note: "تقييم المخاطر الناتجة عن تعقيد الأنظمة والاعتماد على الموردين والتقنيات القديمة ومشكلات التكامل.",
        },
        {
          id: "senior-day-14",
          title: "قيادة Architecture Gap Analysis",
          url: "https://www.opengroup.org/togaf",
          note: "تحليل الفجوات بين الوضع الحالي والمستهدف وتحديد المبادرات والمشروعات اللازمة لمعالجتها.",
        },
        {
          id: "senior-day-15",
          title: "مراجعة Enterprise Architecture KPIs",
          url: "https://www.isaca.org/resources/cobit",
          note: "متابعة مؤشرات الأداء المتعلقة بالالتزام المعماري وخفض التعقيد التقني وإعادة استخدام الأنظمة وتحقيق القيمة.",
        },
        {
          id: "senior-day-16",
          title: "إدارة Legacy Modernization Strategy",
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "تحديد استراتيجية تحديث الأنظمة القديمة واختيار الحلول المناسبة مع مراعاة التكلفة والمخاطر واستمرارية الأعمال.",
        },
        {
          id: "senior-day-17",
          title: "مراجعة Mergers & Acquisitions Architecture",
          url: "https://www.opengroup.org/togaf",
          note: "تقييم توافق البنية التقنية والتطبيقات والبيانات عند دمج المؤسسات ووضع خطة التكامل.",
        },
        {
          id: "senior-day-18",
          title: "إعداد Executive Architecture Reports",
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد تقارير وعروض تنفيذية توضح الوضع المعماري والمخاطر وخارطة الطريق والقرارات المطلوبة من الإدارة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Enterprise Architect
     * ----------------------------------------------------- */

    skills: [
      "Enterprise Architecture Strategy",

      "Business Architecture",

      "Application Architecture",

      "Data Architecture",

      "Technology Architecture",

      "Solution Architecture",

      "Enterprise Architecture Frameworks",

      "TOGAF",

      "ArchiMate",

      "Zachman Framework",

      "Business Capability Mapping",

      "Business Process Modeling",

      "Enterprise Architecture Governance",

      "IT Strategy & Planning",

      "IT Roadmap Development",

      "Digital Transformation",

      "IT Operating Models",

      "Enterprise Architecture Principles",

      "Architecture Documentation",

      "Application Portfolio Management",

      "Application Rationalization",

      "Technology Portfolio Management",

      "Enterprise Integration Architecture",

      "API Architecture",

      "Microservices Architecture",

      "Cloud Architecture",

      "Hybrid Cloud Strategy",

      "Infrastructure Architecture",

      "Data Governance",

      "Data Integration",

      "Enterprise Security Architecture",

      "Identity & Access Management",

      "Risk Management",

      "Technology Standards & Compliance",

      "Enterprise Architecture Repository",

      "Stakeholder Management",

      "Business-IT Alignment",

      "Strategic Planning",

      "Architecture Review & Assessment",

      "Vendor & Technology Evaluation",

      "Cost Optimization",

      "Enterprise Architecture Governance Boards",

      "Change Management",

      "Technical Leadership",

      "Cross-functional Collaboration",

      "Communication & Presentation",

      "Problem Solving",

      "Decision Making",
    ],
  };

  /* =======================================================
   * ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Enterprise Architect
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التكنولوجيا والهندسة / هندسة المؤسسات",

      level: "الدور الوظيفي",

      title: "Enterprise Architect",

      arabicTitle: "مهندس معمارية المؤسسات",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع المعرفية والأدوات والمشروعات العملية والمشكلات والحلول لفهم كيفية تصميم وإدارة وتطوير البنية المعمارية الشاملة للمؤسسات وربط الاستراتيجية التجارية بالأنظمة والتقنيات.",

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
        "يتولى تصميم وتطوير وإدارة المعمارية الشاملة للمؤسسة، بما يشمل معمارية الأعمال والتطبيقات والبيانات والتكنولوجيا، لضمان توافق الاستثمارات والأنظمة التقنية مع أهداف المؤسسة واستراتيجيتها. يعمل على وضع المعايير والسياسات التقنية، وتحليل الأنظمة الحالية، وتخطيط التحول الرقمي، وتقليل التعقيد والتكاليف التقنية، وتحسين التكامل بين الأنظمة بالتعاون مع الإدارات المختلفة وفرق التكنولوجيا والأعمال.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تصميم وإدارة Enterprise Architecture Strategy",

        "تحليل معمارية الأعمال Business Architecture",

        "تصميم Application Architecture",

        "إدارة Data Architecture وData Governance",

        "تخطيط Technology Architecture والبنية التحتية",

        "استخدام TOGAF وArchiMate وZachman Framework",

        "إدارة Application Portfolio Management",

        "تطوير IT Roadmaps وخطط التحول الرقمي",

        "تحسين التكامل بين الأنظمة وواجهات API",

        "إدارة Cloud وHybrid Cloud Architecture",

        "تطبيق Enterprise Architecture Governance",

        "إدارة المخاطر والمعايير والامتثال التقني",

        "تحقيق التوافق بين أهداف الأعمال والاستراتيجية التقنية",

        "تقييم الأنظمة والتقنيات والموردين",

        "إدارة التغيير والتطوير المعماري للمؤسسة",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة ليوم العمل حسب المستوى الوظيفي. تغطي المكتبة أطر Enterprise Architecture ومعمارية الأعمال والتطبيقات والبيانات والتكنولوجيا والتحول الرقمي والحوكمة. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Enterprise Architecture وTOGAF وArchiMate والتحول الرقمي وتصميم الأنظمة المؤسسية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Enterprise Architect",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس معمارية المؤسسات حسب مستوى الخبرة، بداية من تحليل الأنظمة وتوثيق المعمارية إلى قيادة الاستراتيجية التقنية والتحول الرقمي على مستوى المؤسسة.",

      junior: "Junior Enterprise Architect",

      senior: "Senior Enterprise Architect",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة المعمارية والأطر والمنهجيات والأدوات والمشروعات التطبيقية والمشكلات التقنية وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Technology & Engineering / Enterprise Architecture",

      level: "ROLE PROFILE",

      title: "Enterprise Architect",

      arabicTitle: "Enterprise Architecture Engineer",

      intro:
        "A professional resource library covering learning materials, architecture frameworks, enterprise tools, practical projects, troubleshooting, and governance practices for designing and managing enterprise-wide architecture.",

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
        "Designs, develops, and governs an organization's enterprise-wide architecture across business, applications, data, and technology. Ensures that technology investments, systems, and infrastructure align with business objectives and long-term strategy. Establishes architecture standards, evaluates existing systems, plans digital transformation initiatives, reduces technical complexity, and improves enterprise integration while collaborating with business leaders, IT teams, and other stakeholders.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Enterprise Architecture Strategy and Governance",

        "Business Architecture and Capability Mapping",

        "Application Architecture and Portfolio Management",

        "Data Architecture and Data Governance",

        "Technology Architecture and Infrastructure Planning",

        "TOGAF, ArchiMate, and Zachman Frameworks",

        "IT Strategy and Roadmap Development",

        "Digital Transformation Planning",

        "Enterprise Systems Integration",

        "API and Microservices Architecture",

        "Cloud and Hybrid Cloud Architecture",

        "Enterprise Security Architecture",

        "Technology Standards and Compliance",

        "Business-IT Strategic Alignment",

        "Enterprise Risk and Change Management",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. It covers enterprise architecture frameworks, business architecture, application architecture, data architecture, technology strategy, governance, and digital transformation. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering Enterprise Architecture, TOGAF, ArchiMate, digital transformation, and enterprise systems design.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an Enterprise Architect",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from analyzing enterprise systems and documenting architecture to leading enterprise-wide technology strategy and digital transformation.",

      junior: "Junior Enterprise Architect",

      senior: "Senior Enterprise Architect",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines enterprise architecture knowledge, frameworks, professional tools, practical projects, troubleshooting, governance practices, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Enterprise Architect داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Enterprise Architect] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-enterprise-architect",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Enterprise Architect] Failed to register profile.");

    return;
  }

  console.info("[Enterprise Architect] Profile registered successfully.");
})();
