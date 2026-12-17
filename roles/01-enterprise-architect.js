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

    tools: {
      beforeSoftware: [
        {
          title: "Manual Enterprise Architecture Documentation",
          period: "1960s–1980s",
          year: 1960,
          url: "https://www.opengroup.org/togaf",
          note: "قبل انتشار أدوات النمذجة، كان المعماريون يوثقون هيكل المؤسسة والأنظمة والعمليات والعلاقات بين الإدارات باستخدام المستندات الورقية والجداول والرسومات اليدوية، مع تحديثها عند حدوث تغييرات مؤسسية.",
        },
        {
          title: "Manual Organization and Process Mapping",
          period: "1960s–1980s",
          year: 1965,
          url: "https://www.omg.org/bpmn/",
          note: "رسم الهيكل التنظيمي وتدفقات العمل ومسؤوليات الإدارات يدويًا، لتوضيح كيفية انتقال المعلومات والقرارات بين الوحدات التنظيمية وتحديد نقاط التعطيل والتداخل.",
        },
        {
          title: "Manual Application and Technology Inventory",
          period: "1970s–1990s",
          year: 1970,
          url: "https://www.opengroup.org/togaf",
          note: "إعداد سجلات يدوية للتطبيقات وقواعد البيانات والخوادم والتقنيات المستخدمة داخل المؤسسة، مع تسجيل المسؤولين عنها وتكاليفها واعتمادياتها لدعم قرارات التطوير والاستبدال.",
        },
        {
          title: "Zachman Framework",
          period: "1987–1990s",
          year: 1987,
          url: "https://www.zachman.com/",
          note: "استخدام إطار Zachman لتنظيم وصف المؤسسة من زوايا متعددة مثل البيانات والوظائف والمواقع والأشخاص والوقت والدوافع، وبمستويات مختلفة من منظور الإدارة إلى التنفيذ التقني.",
        },
        {
          title: "Manual Architecture Impact Analysis",
          period: "1980s–1990s",
          year: 1980,
          url: "https://www.opengroup.org/togaf",
          note: "تحليل تأثير التغييرات المقترحة على التطبيقات والبيانات والعمليات والبنية التحتية من خلال مراجعة الوثائق والاجتماعات مع أصحاب الأنظمة والخبراء، قبل اعتماد قرارات التحول.",
        },
      ],

      beforeAI: [
        {
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "إدارة Application Inventory وتحليل البيانات وإعداد جداول القدرات والمخاطر والتكاليف ومقارنة البدائل المعمارية.",
        },
        {
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "إنشاء المخططات المعمارية ورسومات العمليات وتدفقات الأنظمة والشبكات وتوضيح العلاقات بين مكونات المؤسسة.",
        },
        {
          title: "Microsoft SQL Server Management Studio",
          year: 2005,
          url: "https://learn.microsoft.com/en-us/ssms/",
          note: "إدارة قواعد بيانات SQL Server وتنفيذ الاستعلامات وتحليل هياكل البيانات وفحص العلاقات بين الجداول.",
        },
        {
          title: "MySQL Workbench",
          year: 2005,
          url: "https://www.mysql.com/products/workbench/",
          note: "تصميم قواعد البيانات وإنشاء ER Diagrams وإدارة قواعد بيانات MySQL وفهم العلاقات بين مكونات البيانات.",
        },
        {
          title: "Enterprise Architect Repository",
          year: 2000,
          url: "https://sparxsystems.com/products/ea/",
          note: "إدارة النماذج والمستودعات المعمارية وتوثيق العلاقات بين مكونات المؤسسة باستخدام Sparx Enterprise Architect.",
        },
        {
          title: "Sparx Systems Enterprise Architect",
          year: 2000,
          url: "https://sparxsystems.com/",
          note: "منصة متخصصة في Enterprise Architecture وUML وBPMN وArchiMate ونمذجة الأنظمة والعمليات وتوثيق العلاقات المعمارية.",
        },
        {
          title: "Microsoft SharePoint",
          year: 2001,
          url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
          note: "إدارة المستندات والوثائق المعمارية ومشاركتها وتنظيم المعرفة المؤسسية والسياسات والقرارات التقنية.",
        },
        {
          title: "MEGA HOPEX",
          year: 2002,
          url: "https://www.mega.com/",
          note: "منصة متكاملة لإدارة Enterprise Architecture وGovernance وRisk وBusiness Process Management وربطها بأهداف المؤسسة.",
        },
        {
          title: "Archi",
          year: 2013,
          url: "https://www.archimatetool.com/",
          note: "أداة مجانية ومفتوحة المصدر لإنشاء نماذج ArchiMate وتوثيق البنية المعمارية للمؤسسات وتحليل العلاقات بين عناصرها.",
        },
        {
          title: "BPMN.io",
          year: 2014,
          url: "https://bpmn.io/",
          note: "إنشاء وتحرير مخططات BPMN لتوثيق وتحليل العمليات التجارية وتوضيح خطوات التنفيذ والأحداث والقرارات.",
        },
        {
          title: "PlantUML",
          year: 2009,
          url: "https://plantuml.com/",
          note: "إنشاء UML Diagrams ومخططات معمارية باستخدام نصوص قابلة للإدارة داخل ملفات المشاريع ومستودعات الأكواد.",
        },
        {
          title: "Draw.io / diagrams.net",
          year: 2011,
          url: "https://www.diagrams.net/",
          note: "أداة مجانية لإنشاء Architecture Diagrams وFlowcharts وNetwork Diagrams وتوثيق مكونات الأنظمة والعلاقات بينها.",
        },
        {
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "تحليل واختبار REST APIs وفهم التكامل بين التطبيقات والخدمات والتحقق من واجهات الاتصال بين الأنظمة.",
        },
        {
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة متطلبات ومهام ومشروعات التحول المعماري والتنسيق مع فرق التطوير ومتابعة تنفيذ المبادرات.",
        },
        {
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق القرارات المعمارية والسياسات والمتطلبات والمستندات التقنية وتنظيم المعرفة ومشاركتها بين الفرق.",
        },
        {
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل البيانات وإنشاء لوحات معلومات لمتابعة مؤشرات الأداء والأنظمة والتطبيقات المؤسسية وتكاليفها.",
        },
        {
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "تصميم الرسومات المعمارية وUML وBPMN وSystem Diagrams والتعاون بين الفرق في توثيق الأنظمة.",
        },
        {
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "التعاون في ورش العمل المعمارية وتخطيط الأنظمة ورسم خرائط القدرات والعمليات وتنسيق جلسات التصميم مع أصحاب المصلحة.",
        },
        {
          title: "DBeaver",
          year: 2013,
          url: "https://dbeaver.io/",
          note: "تحليل قواعد البيانات وإدارة الاتصالات وتنفيذ استعلامات SQL وفحص البيانات والعلاقات بين قواعد البيانات.",
        },
        {
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "إدارة مستندات المعمارية والرسومات والملفات التقنية وتتبع التغييرات والتعاون ومراجعة التعديلات.",
        },
        {
          title: "ArchiMate",
          year: 2009,
          url: "https://www.opengroup.org/archimate-forum/archimate-overview",
          note: "لغة نمذجة معمارية موحدة لوصف وربط طبقات المؤسسة مثل Business وApplication وTechnology Architecture، وتوضيح تأثير التغييرات بينها.",
        },
        {
          title: "TOGAF Standard",
          year: 1995,
          url: "https://www.opengroup.org/togaf",
          note: "المرجع الأساسي لتطبيق منهجية TOGAF وإدارة دورة حياة Enterprise Architecture وتطوير المعمارية المستهدفة وخطط الانتقال.",
        },
        {
          title: "COBIT",
          year: 1996,
          url: "https://www.isaca.org/resources/cobit",
          note: "إطار لحوكمة وإدارة تكنولوجيا المعلومات وقياس الأداء وإدارة المخاطر والضوابط المؤسسية وربط التقنية بأهداف العمل.",
        },
        {
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "مرجع لتقييم ودمج متطلبات الأمن السيبراني وإدارة المخاطر داخل المعمارية المؤسسية.",
        },
        {
          title: "Ardoq",
          year: 2013,
          url: "https://www.ardoq.com/",
          note: "منصة لإدارة وتحليل Enterprise Architecture وربط البيانات والتطبيقات والعمليات المؤسسية ودعم تحليل التأثير والتخطيط للتحول.",
        },
        {
          title: "BiZZdesign Horizzon",
          year: 2004,
          url: "https://bizzdesign.com/",
          note: "منصة لإدارة Enterprise Architecture وتحليل القدرات والعمليات والتطبيقات والتحول المؤسسي وربط الاستراتيجية بالتنفيذ.",
        },
        {
          title: "OrbusInfinity",
          year: 2004,
          url: "https://www.orbussoftware.com/product/orbusinfinity",
          note: "منصة لإدارة البنية المعمارية للمؤسسات وتوثيق التطبيقات والعمليات والتقنيات وربط الخطط الاستراتيجية بمبادرات التحول.",
        },
        {
          title: "ADOIT",
          year: 2003,
          url: "https://www.boc-group.com/en/adoit/",
          note: "أداة لإدارة Enterprise Architecture وإنشاء النماذج المعمارية وتحليل العلاقات بين مكونات المؤسسة وتوثيقها.",
        },
        {
          title: "LeanIX",
          year: 2012,
          url: "https://www.sap.com/products/leanix.html",
          note: "إدارة Enterprise Architecture وApplication Portfolio Management وتحليل الأنظمة والتطبيقات المؤسسية واعتمادياتها ودعم قرارات التحديث والاستبدال.",
        },
        {
          title: "ServiceNow",
          year: 2004,
          url: "https://www.servicenow.com/",
          note: "إدارة خدمات تكنولوجيا المعلومات والأصول والتطبيقات والعمليات المؤسسية وربط بيانات التشغيل بالقرارات المعمارية.",
        },
        {
          title: "Structurizr",
          year: 2016,
          url: "https://structurizr.com/",
          note: "إنشاء نماذج معمارية باستخدام C4 Model وتوثيق العلاقات بين الأنظمة والخدمات والمكونات من خلال وصف معماري قابل للإدارة بالإصدارات.",
        },
        {
          title: "Microsoft Azure Architecture Center",
          year: 2010,
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "مكتبة مرجعية لأنماط التصميم المعماري والحلول التقنية والبنية السحابية ومراجعة قرارات تصميم الأنظمة على Azure.",
        },
        {
          title: "AWS Architecture Center",
          year: 2012,
          url: "https://aws.amazon.com/architecture/",
          note: "مراجع وحلول معمارية لتصميم الأنظمة السحابية باستخدام AWS، والاستفادة من أنماط التصميم وأفضل الممارسات.",
        },
        {
          title: "Google Cloud Architecture Center",
          year: 2014,
          url: "https://cloud.google.com/architecture",
          note: "تصميم ومراجعة البنية السحابية وحلول البيانات والأنظمة المؤسسية باستخدام Google Cloud.",
        },
        {
          title: "IBM Architecture Center",
          year: 2016,
          url: "https://www.ibm.com/architecture",
          note: "مراجع وأنماط معمارية لتصميم حلول المؤسسات والتكامل والتحول الرقمي وربط القرارات التقنية باحتياجات الأعمال.",
        },
      ],

      ai: [
        {
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد عام لدعم Enterprise Architect في تحليل المتطلبات، وتلخيص المستندات، ومقارنة Architecture Patterns، وصياغة Architecture Decision Records، وتجهيز أسئلة ورش العمل، مع التحقق من المقترحات مقابل معايير المؤسسة ومصادرها المعتمدة.",
        },
        {
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات المعمارية الطويلة مثل Architecture Principles وBusiness Requirements وSystem Specifications، واستخراج التعارضات والاعتماديات، ومراجعة البدائل وإعداد مسودات القرارات المعمارية.",
        },
        {
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "مساعدة Enterprise Architect في تحليل مستندات Word وExcel وPowerPoint، وتلخيص اجتماعات أصحاب المصلحة، وتجهيز عروض Architecture Review ومقارنة المبادرات والبيانات المؤسسية داخل بيئة Microsoft 365 وفق صلاحيات الوصول.",
        },
        {
          title: "SAP LeanIX Enterprise Architecture Assistant",
          year: 2025,
          url: "https://www.leanix.net/en/enterprise-architecture",
          note: "مساعد AI مدمج في SAP LeanIX للإجابة عن الأسئلة المتعلقة بالـApplication Landscape باستخدام اللغة الطبيعية، وجمع معلومات Fact Sheets، وتحليل الاعتماديات، وتحديث بيانات المستودع وفق صلاحيات المستخدم وضوابط الحوكمة.",
        },
        {
          title: "Ardoq Omnipresent AI Assistant",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/510373-omnipresent-ai-assistant",
          note: "مساعد AI مدمج في Ardoq يتيح الاستعلام باللغة الطبيعية عن التطبيقات والقدرات والعلاقات المعمارية، واستكشاف التقارير والـDashboards والـMetamodel، والمساعدة في إنشاء وتحديث بيانات المعمارية مع مراجعة التغييرات قبل اعتمادها.",
        },
        {
          title: "Ardoq AI Custom Agents",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/721047-ardoq-custom-agents",
          note: "وكلاء AI ينفذون إجراءات تحليلية متعددة الخطوات على مستودع Enterprise Architecture، مثل اكتشاف مشكلات جودة البيانات والتناقضات وتحليل مكونات المعمارية وإنتاج تقارير وتوصيات منظمة.",
        },
        {
          title: "Kernaro Assist",
          year: 2026,
          url: "https://sparxsystems.com/kernaro/resources/uncategorized/user-management-for-hub-and-assist/",
          note: "مساعد AI مرتبط بمنظومة Sparx Enterprise Architect، يساعد في فهم النماذج المعمارية والاستعلام عن مكوناتها، وإنشاء وتعديل عناصر ومخططات المعمارية، وتجهيز التوثيق ومراجعة النماذج باستخدام Intelligent Agents.",
        },
        {
          title: "OrbusInfinity O.ai",
          year: 2026,
          url: "https://www.orbussoftware.com/product/orbusinfinity",
          note: "مساعد AI داخل OrbusInfinity يتيح للمعماريين الوصول إلى رؤى ومعلومات معمارية وإنشاء محتوى وأتمتة بعض المهام من خلال أوامر باللغة الطبيعية، مع دعم تحليل البيانات وإنشاء الرسومات ولوحات المعلومات.",
        },
        {
          title: "OrbusInfinity AI Charts",
          year: 2026,
          url: "https://www.orbussoftware.com/product/orbusinfinity",
          note: "قدرات AI لإنشاء Charts وVisualizations من بيانات المؤسسة، بما يساعد Enterprise Architect على عرض مؤشرات التطبيقات والقدرات والمخاطر والتحول بصورة أوضح لأصحاب القرار.",
        },
        {
          title: "ServiceNow Otto for Enterprise Architecture",
          year: 2026,
          url: "https://www.servicenow.com/docs/r/application-portfolio-management/using-now-assist-for-ea.html",
          note: "منصة AI متخصصة داخل Enterprise Architecture Workspace لتحليل بيانات التطبيقات المؤسسية، والاستعلام عن Application Portfolio باللغة الطبيعية، وتلخيص Architectural Decision Records، وإنشاء ومقارنة Architecture Diagrams، واستخراج رؤى مرتبطة بالأنظمة والاعتماديات.",
        },
        {
          title: "ServiceNow Enterprise Architecture Query Agent",
          year: 2026,
          url: "https://www.servicenow.com/docs/r/application-portfolio-management/using-now-assist-for-ea.html",
          note: "وكيل AI يجيب عن الأسئلة المتعلقة بمحفظة المعمارية المؤسسية باستخدام اللغة الطبيعية، ويستخرج إجابات مرتبطة ببيانات Enterprise Architecture المسجلة داخل ServiceNow بدل الاعتماد على إجابات عامة غير مرتبطة ببيانات المؤسسة.",
        },
        {
          title: "ServiceNow Enterprise Architecture Diagrams AI Agent",
          year: 2026,
          url: "https://www.servicenow.com/docs/r/application-portfolio-management/now-assist-aiagents-ea-diagramming-usecase.html",
          note: "وكيل متخصص في إنشاء Enterprise Architecture Diagrams توضح Business Application Hierarchies والعلاقات بين التطبيقات والمكونات المؤسسية من خلال أوامر محادثة، ثم تلخيص العناصر والعلاقات التي ظهرت في المخطط.",
        },
        {
          title: "ServiceNow AI Data Explorer",
          year: 2026,
          url: "https://www.servicenow.com/docs/r/application-portfolio-management/exploring-now-assist-for-ea.html",
          note: "قدرة AI لتحليل بيانات ولوحات معلومات Enterprise Architecture Workspace من خلال الأسئلة باللغة الطبيعية، واستخراج الاتجاهات والمؤشرات والرؤى من بيانات التطبيقات والمحفظة المؤسسية.",
        },
        {
          title: "SAP LeanIX MCP Server",
          year: 2026,
          url: "https://help.sap.com/docs/leanix/ea/mcp-server",
          note: "واجهة Model Context Protocol تربط أدوات AI الخارجية وAI Agents ببيانات SAP LeanIX بطريقة منظمة وآمنة، وتتيح تنفيذ عمليات مثل البحث عن التطبيقات وقراءة Fact Sheets وفحص اكتمال البيانات وتحليل عناصر المعمارية من خلال الأدوات التي يكشفها الخادم.",
        },
        {
          title: "SAP AI Agent Hub",
          year: 2026,
          url: "https://help.sap.com/docs/leanix/ea/ai-agent-hub",
          note: "مركز لإدارة وحوكمة منظومة AI Agents داخل المؤسسة، يساعد Enterprise Architect على اكتشاف الوكلاء والنماذج وخوادم MCP المستخدمة، وربط الوكلاء بالـBusiness Capabilities والتطبيقات والأنظمة المتأثرة، ومتابعة ملكيتها واعتمادياتها ومخاطرها. بعض إمكانياته ما زالت ضمن Early Adopter Care.",
        },
        {
          title: "SAP LeanIX AI Agent Discovery",
          year: 2026,
          url: "https://help.sap.com/docs/leanix/ea/managing-ai-agent-discovery-inbox-in-enterprise-architecture-assistant",
          note: "قدرة متخصصة لاكتشاف AI Agents الموجودة داخل بيئة المؤسسة وتجميعها في Discovery Inbox، ثم تصنيفها ومراجعة بياناتها وتقييم جاهزيتها للحوكمة وربطها بسجلات المعمارية المناسبة، مع تأكيد المستخدم قبل اعتماد عمليات الربط أو الرفض.",
        },
        {
          title: "Ardoq AI-Generated Capability Maps",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "توليد Business Capability Maps متعددة المستويات باستخدام سياق المؤسسة أو القطاع أو البيانات المستوردة، لتسريع Capability-Based Planning وتحليل الفجوات والمخاطر والتكاليف وربط القدرات بالتطبيقات والمبادرات.",
        },
        {
          title: "Ardoq AI Business Value Streams",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "إنشاء مسودات Business Value Streams واقتراح العلاقات بينها وبين Applications وCapabilities وInitiatives، بما يساعد في ربط الاستراتيجية بالتنفيذ وتحليل القيمة التي تقدمها الأنظمة والمبادرات المؤسسية.",
        },
        {
          title: "Ardoq AI Query Builder",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "تحويل الأسئلة المكتوبة باللغة الطبيعية إلى Custom Data Queries على مستودع Enterprise Architecture، لتسهيل تحليل التطبيقات والعلاقات والاعتماديات وإعداد التقارير دون الحاجة إلى كتابة الاستعلامات يدويًا.",
        },
        {
          title: "Ardoq AI-Powered Viewpoint Creation",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "إنشاء مسودات Architecture Viewpoints من خلال وصف باللغة الطبيعية، مع اختيار المكونات والعلاقات والمنظور المناسب لعرض المعمارية وتحليل التأثير وتقديم المعلومات لأصحاب المصلحة.",
        },
        {
          title: "Ardoq AI Visual Importer",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "تحويل Architecture Diagrams والصور ولقطات Whiteboards وPowerPoint إلى بيانات معمارية منظمة داخل Ardoq، بما يساعد على نقل المخططات القديمة إلى مستودع مركزي قابل للتحليل والربط.",
        },
        {
          title: "Ardoq AI Gateway (MCP Server)",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "ربط أدوات AI الخارجية مثل Claude وMicrosoft Copilot ببيانات Enterprise Architecture الحية داخل Ardoq من خلال MCP، مع إتاحة الاستعلام عن المكونات والعلاقات وإنشاء أو تحديث بيانات معمارية داخل Scenario منفصل لمراجعتها واعتمادها قبل دمجها.",
        },
        {
          title: "Ardoq AI Lens",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "منصة متخصصة في AI Governance تساعد Enterprise Architect على حصر أنظمة الذكاء الاصطناعي والـSaaS AI والـAI Agents المستخدمة داخل المؤسسة، وربطها بالملكية والمخاطر والضوابط والسياسات التنظيمية ومتابعة الامتثال.",
        },
        {
          title: "Ardoq Application Rationalization Agent",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/721047-ardoq-custom-agents",
          note: "وكيل AI يحلل التطبيق من خلال بياناته وعلاقاته المؤسسية، بما يشمل Business Context وTechnology Products وContracts وInitiatives وInfrastructure وRisk وTechnical Debt، ثم يقدم معلومات منظمة تساعد في اتخاذ قرار الاحتفاظ بالتطبيق أو تحديثه أو استبداله أو إيقافه.",
        },
        {
          title: "Ardoq Component Overview Agent",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/721047-ardoq-custom-agents",
          note: "وكيل AI ينشئ تقريرًا موثقًا عن أي Component داخل مستودع Ardoq، مثل Application أو Business Capability، من خلال قراءة بياناته وعلاقاته وتعريفات Metamodel والـViewpoints المرتبطة به، مع إسناد النتائج إلى مصادرها داخل المستودع.",
        },
        {
          title: "Ardoq Stakeholder Map Agent",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/721047-ardoq-custom-agents",
          note: "وكيل AI يحدد أصحاب المصلحة المرتبطين بمكون معماري أو مبادرة، ويقترح تقييم Interest وPower مع توضيح أسباب التقييم، ثم ينظم النتائج في Stakeholder Map Quadrant، مع إمكانية تسجيل بعض النتائج في بيانات Ardoq بعد مراجعتها.",
        },
        {
          title: "Ardoq Contract Extraction Agent",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/721047-ardoq-custom-agents",
          note: "وكيل AI يحلل عقود البرامج والخدمات التقنية لاستخراج بيانات المورد والتطبيقات والمنتجات التقنية والمالكين والإدارات المستفيدة، ثم يساعد في إدخال المعلومات المستخرجة إلى مستودع Enterprise Architecture.",
        },
        {
          title: "Ardoq Disaster Recovery Blast Radius Agent",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/721047-ardoq-custom-agents",
          note: "وكيل AI يحلل تأثير تعطل تطبيق معين على الأنظمة والمكونات والعمليات المرتبطة به، ويقدم Disaster Recovery Blast Radius Report يوضح نطاق التأثير والاعتماديات ومدى جاهزية المؤسسة للتعافي.",
        },
        {
          title: "Ardoq AI Process Modeling",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "إنشاء Process Models منظمة من وصف نصي أو صورة لمخطط موجود، مع إمكانية تعديل خطوات العملية وتدفقاتها باللغة الطبيعية وربط العمليات بالتطبيقات والعناصر المعمارية داخل المؤسسة باستخدام Ardoq ShiftX.",
        },
        {
          title: "Ardoq AI Reference Creation",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "اقتراح وإنشاء العلاقات بين عناصر المعمارية باستخدام Retrieval Augmented Generation، مثل ربط Applications بالـBusiness Capabilities اعتمادًا على بيانات المؤسسة والسياق والعلاقات الموجودة بالفعل.",
        },
        {
          title: "Ardoq Aria AI Support Agent",
          year: 2026,
          url: "https://help.ardoq.com/en/articles/131863-ardoq-ai-capabilities-controls-and-faqs",
          note: "وكيل دعم متخصص داخل Ardoq يجيب عن أسئلة استخدام المنصة ويقدم إرشادات Enterprise Architecture وModeling Best Practices، ويبحث في الوثائق الرسمية لمساعدة المعماري على فهم الأدوات وأساليب النمذجة.",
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
      aiAssisted: {
        research: {
          title: "Research with AI",
          description:
            "استخدام أدوات الذكاء الاصطناعي في دراسة استراتيجية المؤسسة وتحليل الاتجاهات التقنية والمعايير المعمارية ومقارنة الحلول قبل اتخاذ القرارات.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Enterprise Architecture Frameworks",
              url: "https://www.opengroup.org/togaf",
              note: "يستخدم Enterprise Architect أدوات ChatGPT أو Claude للبحث في TOGAF وArchiMate وZachman Framework ومقارنة طرق تطبيقها داخل المؤسسات، ثم يراجع المفاهيم والممارسات من المصادر الرسمية لتحديد الإطار الأنسب لاحتياجات الشركة.",
            },
            {
              id: "ai-research-2",
              title: "Research Enterprise Technology Trends",
              url: "https://www.gartner.com/en/information-technology",
              note: "يستخدم Perplexity وChatGPT لجمع وتحليل المعلومات حول الاتجاهات التقنية مثل Cloud Computing وAI وAPI Economy وComposable Architecture، ثم يقارن النتائج بالتقارير البحثية ومصادر الموردين لتحديد التقنيات التي قد تؤثر على استراتيجية المؤسسة.",
            },
            {
              id: "ai-research-3",
              title: "Research Business Capability Models",
              url: "https://www.opengroup.org/archimate-forum",
              note: "يستخدم Claude أو ChatGPT لدراسة Business Capability Mapping وتحليل كيفية تقسيم أنشطة المؤسسة إلى Capabilities مترابطة، ثم يساعد في إعداد تصور أولي يربط قدرات الأعمال بالعمليات والأنظمة والبيانات.",
            },
            {
              id: "ai-research-4",
              title: "Research Cloud and Application Architecture",
              url: "https://aws.amazon.com/architecture/",
              note: "يستخدم ChatGPT أو Claude لمقارنة Cloud Architecture Patterns وMicroservices وEvent-Driven Architecture وHybrid Cloud، ويستعين بالتوثيق الرسمي لـ AWS وAzure وGoogle Cloud للتحقق من الخصائص والقيود والتكاليف.",
            },
            {
              id: "ai-research-5",
              title: "Research Enterprise Architecture Governance",
              url: "https://www.opengroup.org/togaf",
              note: "يستخدم Claude أو ChatGPT للبحث في Architecture Governance وArchitecture Principles وTechnology Standards وCompliance Requirements، ثم يقارن المقترحات بسياسات المؤسسة والمتطلبات التنظيمية قبل إعداد التوصيات.",
            },
          ],
        },

        analysis: {
          title: "Analysis with AI",
          description:
            "استخدام أدوات AI لتحليل الوضع الحالي للمؤسسة والأنظمة والتطبيقات والبيانات وتحديد الفجوات والمخاطر والفرص المعمارية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Current-State Enterprise Architecture",
              url: "https://www.leanix.net/",
              note: "يستخدم Enterprise Architect ChatGPT أو Claude لتحليل بيانات الأنظمة والتطبيقات والبنية التحتية المجمعة في Enterprise Architecture Repository مثل SAP LeanIX، وتحديد الأنظمة المتكررة والاعتماديات والتقنيات القديمة، ثم يتحقق من النتائج بالرجوع إلى بيانات المؤسسة الفعلية.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Business and IT Alignment",
              url: "https://www.opengroup.org/archimate-forum",
              note: "يستخدم ChatGPT أو Claude لتحليل العلاقة بين Business Capabilities وBusiness Processes وApplications وTechnology Services، وتحديد المجالات التي لا تدعم فيها الأنظمة الحالية أهداف العمل بالشكل المطلوب.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Application Portfolio",
              url: "https://www.leanix.net/",
              note: "يستخدم SAP LeanIX لإدارة بيانات Application Portfolio، ويستعين بـ Claude أو ChatGPT لتحليل التطبيقات حسب Business Value وTechnical Fit وCost وRisk، والمساعدة في تصنيف الأنظمة إلى Maintain أو Modernize أو Replace أو Retire.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Enterprise Architecture Gaps",
              url: "https://www.opengroup.org/togaf",
              note: "يستخدم ChatGPT أو Claude لمقارنة Current-State Architecture مع Target Architecture وتحليل الفجوات في Business وData وApplication وTechnology Architecture، ثم ينظم النتائج في Gap Analysis Report يراجعه المعماري قبل اعتماده.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Technology Risks and Dependencies",
              url: "https://www.archimatetool.com/",
              note: "يستخدم Claude أو ChatGPT لتحليل Technology Dependencies وIntegration Points وLegacy Systems وSingle Points of Failure بالاعتماد على بيانات المعمارية الموثقة في ArchiMate Models، ثم يحدد المخاطر والاعتماديات التي تحتاج إلى مراجعة.",
            },
          ],
        },

        production: {
          title: "Production with AI",
          description:
            "استخدام أدوات AI لإنتاج Architecture Models وDocumentation وRoadmaps وDecision Records لدعم القرارات المعمارية.",
          days: [
            {
              id: "ai-production-1",
              title: "Create Enterprise Architecture Diagrams",
              url: "https://www.archimatetool.com/",
              note: "يستخدم ChatGPT أو Claude لتحويل متطلبات المؤسسة ووصف الأنظمة والعلاقات بينها إلى مسودات ArchiMate Models، ويمكنه إنشاء ملفات PlantUML أو Mermaid للمخططات المناسبة، ثم يراجع Enterprise Architect العلاقات والرموز المعمارية داخل Archi أو أداة النمذجة المعتمدة.",
            },
            {
              id: "ai-production-2",
              title: "Build Business Capability Maps",
              url: "https://www.opengroup.org/archimate-forum",
              note: "يستخدم Claude أو ChatGPT لتحليل وصف الإدارات والعمليات والخدمات وإنشاء مسودة Business Capability Map، مع تنظيم القدرات في مستويات Hierarchy وربطها بالأهداف الاستراتيجية، ثم يعتمد المعماري التصنيف النهائي مع أصحاب الأعمال.",
            },
            {
              id: "ai-production-3",
              title: "Generate Architecture Decision Records",
              url: "https://adr.github.io/",
              note: "يستخدم ChatGPT أو Claude لإعداد Architecture Decision Records تتضمن Context وDecision Drivers وOptions وTrade-offs وConsequences، ثم يراجع القرار مع الفرق الفنية وأصحاب المصلحة ويحفظ النسخة المعتمدة داخل مستودع التوثيق.",
            },
            {
              id: "ai-production-4",
              title: "Create Target Architecture Documentation",
              url: "https://www.opengroup.org/togaf",
              note: "يستخدم Claude أو ChatGPT لإعداد مسودات Target Architecture تتضمن Business Architecture وData Architecture وApplication Architecture وTechnology Architecture، ثم يراجع المعماري الاتساق بين الطبقات ومدى توافق التصميم مع Architecture Principles.",
            },
            {
              id: "ai-production-5",
              title: "Develop Enterprise Transformation Roadmap",
              url: "https://www.leanix.net/",
              note: "يستخدم ChatGPT أو Claude لتنظيم Architecture Gaps والمشروعات المطلوبة في Transformation Roadmap، وترتيب المبادرات حسب Business Value وDependencies وRisk وEstimated Effort، ثم يراجع الترتيب مع Portfolio Management وBusiness Stakeholders.",
            },
          ],
        },

        automation: {
          title: "Automation with AI",
          description:
            "ربط أدوات AI بمستودعات المعمارية وأنظمة إدارة المشروعات والتوثيق لأتمتة جمع البيانات ومراجعة التغييرات وإعداد التقارير.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Enterprise Application Inventory",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط مصادر البيانات مثل CMDB وITSM وCloud APIs مع OpenAI API أو Claude API لتصنيف بيانات التطبيقات والخدمات وتوحيد أوصافها، ثم يرسل السجلات غير المكتملة إلى فريق Enterprise Architecture للمراجعة.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Architecture Documentation Updates",
              url: "https://n8n.io/",
              note: "يربط n8n مستودعات التوثيق مثل Confluence وGitHub مع OpenAI API أو Claude API لتحليل التغييرات في الأنظمة والمشروعات وإعداد مسودات تحديث Architecture Documentation، ثم يطلب اعتماد المعماري قبل نشر التعديلات.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Architecture Review Requests",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم n8n مع Jira API وOpenAI API لتصنيف طلبات Architecture Review واستخراج نوع التغيير والأنظمة المتأثرة والمعلومات الناقصة، ثم ينشئ مهام مراجعة ويوجهها إلى المعماري المسؤول.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Technology Standards Checks",
              url: "https://www.openpolicyagent.org/",
              note: "يربط GitHub Actions أو n8n مع Open Policy Agent لفحص بعض السياسات التقنية المحددة آليًا، ويستخدم Claude API أو OpenAI API لتلخيص نتائج الفحص وشرح المخالفات، ثم يرسل التقارير إلى فريق Architecture Governance.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Enterprise Architecture Reports",
              url: "https://www.leanix.net/",
              note: "يستخدم n8n لجدولة استخراج بيانات Application Portfolio وTechnology Lifecycle وArchitecture Dependencies من الأدوات المتاحة عبر APIs، ثم يمرر البيانات إلى OpenAI API أو Claude API لإعداد ملخصات وتقارير دورية مع الاحتفاظ بالمؤشرات والأرقام الأصلية.",
            },
          ],
        },
        appBuilder: {
  title: "AI Enterprise Architecture Builders",
  description:
    "استخدام أدوات AI ومنصات Enterprise Architecture لبناء نماذج معمارية متكاملة للمؤسسة، تشمل Business Capabilities وApplication Landscapes وData Models وTechnology Architecture وArchitecture Roadmaps، مع ربطها بأهداف الأعمال والأنظمة والعمليات الفعلية.",
  days: [
    {
      id: "ai-app-builder-1",
      title: "Build Enterprise Architecture Models from Business Requirements",
      url: "https://www.archimatetool.com/",
      note: "يستخدم Enterprise Architect ChatGPT أو Claude لتحويل وصف المؤسسة وأهدافها ومتطلباتها إلى مسودات ArchiMate Models، تشمل Business Actors وBusiness Processes وApplications وTechnology Services والعلاقات بينها. ينقل النموذج إلى Archi أو أداة النمذجة المعتمدة، ويراجع العلاقات والطبقات والرموز قبل اعتماده."
    },
    {
      id: "ai-app-builder-2",
      title: "Build Enterprise Application Architecture Repository",
      url: "https://www.sap.com/products/leanix.html",
      note: "يستخدم SAP LeanIX لبناء Application Portfolio Repository يحتوي على التطبيقات والخدمات والأنظمة والـ Interfaces والـ Business Capabilities والـ Technology Components. يستعين بـ AI Coding Tools وواجهات APIs للمساعدة في استيراد البيانات وتوحيد أوصاف الأنظمة وربط الاعتماديات، ثم يتحقق من اكتمال البيانات مع System Owners."
    },
    {
      id: "ai-app-builder-3",
      title: "Generate Business Capability Maps",
      url: "https://www.opengroup.org/archimate-forum",
      note: "يستخدم ChatGPT أو Claude لتحويل وصف أنشطة المؤسسة وإداراتها وخدماتها إلى Business Capability Hierarchy، ويطلب منه تنظيم القدرات في مستويات Strategic وCore وSupporting Capabilities وربطها بالأهداف والعمليات والأنظمة. يراجع المعماري النموذج مع Business Stakeholders قبل استخدامه في التخطيط الاستراتيجي."
    },
    {
      id: "ai-app-builder-4",
      title: "Build Current-State and Target-State Architecture",
      url: "https://www.opengroup.org/togaf",
      note: "يستخدم Enterprise Architect ChatGPT أو Claude لتحليل Current-State Architecture وتجهيز مسودة Target-State Architecture تشمل Business وData وApplication وTechnology Layers، مع تحديد الأنظمة التي سيتم الاحتفاظ بها أو تحديثها أو استبدالها. يراجع النموذج وفق TOGAF Architecture Development Method ويتأكد من توافق التصميم مع أهداف المؤسسة والقيود الفعلية."
    },
    {
      id: "ai-app-builder-5",
      title: "Generate Enterprise Architecture Diagrams",
      url: "https://plantuml.com/",
      note: "يستخدم Claude أو ChatGPT لتحويل وصف الأنظمة والتكاملات والعلاقات إلى PlantUML أو Mermaid Diagrams، مثل Application Communication Diagrams وDeployment Diagrams وSequence Diagrams وComponent Diagrams. يراجع المعماري صحة العلاقات واتجاهات الاتصال وحدود الأنظمة، ثم يضيف المخططات إلى Architecture Documentation."
    },
    {
      id: "ai-app-builder-6",
      title: "Build Enterprise Data Architecture Models",
      url: "https://www.erwin.com/products/erwin-data-modeler/",
      note: "يستخدم ChatGPT أو Claude لتحويل Business Data Requirements إلى مسودات Conceptual وLogical Data Models، وتحديد Entities وAttributes وRelationships وData Domains وOwnership. يستخدم أدوات مثل erwin Data Modeler لتوثيق النماذج ومراجعتها مع Data Architects وData Governance Teams قبل اعتماد التصميم."
    },
    {
      id: "ai-app-builder-7",
      title: "Build Enterprise Integration Architecture",
      url: "https://www.opengroup.org/archimate-forum",
      note: "يستخدم ChatGPT أو Claude لتصميم مسودات Enterprise Integration Architecture توضح كيفية اتصال الأنظمة عبر APIs وMessage Brokers وEvent-Driven Integrations وEnterprise Service Bus. ينشئ المعماري Integration Diagrams ويحدد System Boundaries وData Flows وIntegration Dependencies، ثم يراجعها مع Integration Architects والفرق الفنية."
    },
    {
      id: "ai-app-builder-8",
      title: "Build Technology Reference Architectures",
      url: "https://www.opengroup.org/togaf",
      note: "يستخدم Claude أو ChatGPT لتحويل Technology Standards وArchitecture Principles إلى مسودات Reference Architecture قابلة لإعادة الاستخدام، مثل Cloud Reference Architecture وApplication Security Architecture وAPI Architecture. يحدد المكونات المعتمدة والبدائل المسموحة ومتطلبات التكامل والأمان، ثم يراجعها مع فرق Technology وSecurity Governance."
    },
    {
      id: "ai-app-builder-9",
      title: "Generate Enterprise Architecture Roadmaps",
      url: "https://www.leanix.net/",
      note: "يستخدم SAP LeanIX لإدارة Application Portfolio وTechnology Lifecycle وArchitecture Dependencies، ويستعين بـ ChatGPT أو Claude لتحويل نتائج Gap Analysis إلى Transformation Initiatives وArchitecture Roadmap. يرتب المبادرات حسب Business Value وRisk وDependencies وEstimated Effort، ثم يراجع التوقيت والميزانية مع Enterprise PMO وأصحاب القرار."
    },
    {
      id: "ai-app-builder-10",
      title: "Build Architecture Governance and Compliance Workflows",
      url: "https://www.openpolicyagent.org/",
      note: "يستخدم Enterprise Architect أدوات مثل Open Policy Agent لبناء Policy-as-Code Rules لفحص بعض Technology Standards وSecurity Requirements وInfrastructure Policies بصورة آلية. يستعين بـ GitHub Copilot أو Claude Code لتجهيز مسودات السياسات والاختبارات، ثم يحدد حالات المخالفة والاستثناءات ومسار الموافقة قبل ربطها بعمليات Architecture Governance."
    },
    {
      id: "ai-app-builder-11",
      title: "Build Enterprise Architecture Knowledge Portals",
      url: "https://backstage.io/",
      note: "يستخدم Enterprise Architect منصة Backstage مع GitHub Copilot أو Claude Code لبناء Internal Architecture Portal يعرض Software Systems وAPI Catalogs وTechnical Documentation وArchitecture Standards وSystem Ownership. يربط البيانات بمستودعات GitHub وواجهات APIs، ويجهز قوالب توثيق موحدة تساعد الفرق على تسجيل الأنظمة والتغييرات المعمارية."
    },
    {
      id: "ai-app-builder-12",
      title: "Build Enterprise Architecture Reporting Dashboards",
      url: "https://learn.microsoft.com/en-us/power-bi/",
      note: "يستخدم Enterprise Architect Power BI مع أدوات AI مثل Microsoft Copilot المتاح ضمن السيناريوهات والتراخيص المدعومة لتحويل بيانات Application Portfolio وTechnology Lifecycle وArchitecture Risks إلى Dashboards. ينشئ تقارير عن التطبيقات المتقادمة والأنظمة المتكررة والاعتماديات ومؤشرات التحول، ويتأكد من صحة البيانات ومصادرها قبل عرض النتائج على الإدارة التنفيذية."
    }
  ],
},
      },

      aiAgent: {
        singleAgent: {
          title: "Single AI Agent Workflow",
          description:
            "وكيل ذكي متصل بمصادر بيانات المؤسسة ومستودعات المعمارية وأدوات التوثيق، يستطيع تنفيذ مهام تحليلية ومعمارية متعددة الخطوات مع الالتزام بصلاحيات الوصول والمراجعة البشرية.",
          days: [
            {
              id: "single-agent-1",
              title: "Investigate Enterprise Application Landscape",
              url: "https://www.leanix.net/",
              note: "يستخدم Enterprise Architect وكيلًا مبنيًا باستخدام LangGraph أو LlamaIndex ومتصلًا بـ SAP LeanIX API أو CMDB، ليجمع بيانات التطبيقات والخدمات والاعتماديات، ويحدد السجلات الناقصة أو التطبيقات المتكررة، ثم ينشئ تقريرًا بالنتائج ومصادرها.",
            },
            {
              id: "single-agent-2",
              title: "Generate Enterprise Architecture Models",
              url: "https://www.archimatetool.com/",
              note: "يستخدم Claude Code أو وكيلًا مبنيًا باستخدام LangGraph لقراءة Architecture Requirements وبيانات الأنظمة، ثم إنشاء مسودة ArchiMate Model أو PlantUML Diagram، مع فحص العلاقات والرموز قبل تقديم النموذج للمعماري للمراجعة.",
            },
            {
              id: "single-agent-3",
              title: "Evaluate Architecture Design Options",
              url: "https://aws.amazon.com/architecture/",
              note: "يستخدم Agent مبنيًا باستخدام LangGraph مع AWS Documentation Tools وAzure Documentation وGoogle Cloud Documentation لمقارنة Architecture Design Options، وتحليل الاعتماديات والتكلفة والأمان وقابلية التوسع، ثم يقدم Architecture Recommendation موثقًا بالمصادر والافتراضات.",
            },
            {
              id: "single-agent-4",
              title: "Prepare Architecture Review Documents",
              url: "https://www.atlassian.com/software/confluence",
              note: "يستخدم Claude Code أو Agent مبنيًا باستخدام LangGraph للبحث داخل Confluence وJira ومستودعات المشروع، وتجميع المتطلبات والقرارات والتغييرات المعمارية، ثم إعداد Architecture Review Document يتضمن المخاطر والأسئلة المفتوحة والنقاط التي تحتاج إلى موافقة.",
            },
            {
              id: "single-agent-5",
              title: "Monitor Enterprise Architecture Standards",
              url: "https://www.openpolicyagent.org/",
              note: "يستخدم Agent متصلًا بـ Open Policy Agent وGitHub API لمراجعة ملفات Infrastructure as Code وConfiguration Files مقابل السياسات التقنية المعتمدة، ثم يصنف المخالفات ويجهز تقارير بالاستثناءات التي تحتاج إلى مراجعة Enterprise Architect.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Team Workflow",
          description:
            "فريق من الوكلاء المتخصصين يعمل كفريق Enterprise Architecture: وكيل للبحث وجمع البيانات، ووكيل للتحليل، ووكيل لإعداد المخرجات المعمارية، ووكيل للإشراف على جودة النتائج والالتزام بالمعايير.",

          agents: {
            researchAgent: {
              title: "Research Agent",
              description:
                "مسؤول عن جمع بيانات المؤسسة والبحث في المعايير المعمارية والتوثيق الرسمي والحلول التقنية المتاحة.",
              days: [
                {
                  id: "research-agent-1",
                  title: "Collect Enterprise Application Data",
                  url: "https://www.leanix.net/",
                  note: "يستخدم Research Agent مبنيًا باستخدام LangGraph مع SAP LeanIX API أو CMDB Connectors لجمع بيانات التطبيقات والأنظمة والمالكين والاعتماديات ودورة حياة التقنيات، ثم ينظمها في Dataset موحد مع تحديد مصدر كل معلومة.",
                },
                {
                  id: "research-agent-2",
                  title: "Research Architecture Frameworks and Standards",
                  url: "https://www.opengroup.org/togaf",
                  note: "يستخدم Research Agent أدوات Web Search وTOGAF Documentation Retrieval مع Claude API أو OpenAI API للبحث عن Architecture Standards وGovernance Practices وArchiMate Concepts، ثم يقدم ملخصًا مدعومًا بالمراجع الرسمية.",
                },
                {
                  id: "research-agent-3",
                  title: "Research Technology Solutions and Vendors",
                  url: "https://aws.amazon.com/architecture/",
                  note: "يستخدم Research Agent أدوات البحث واسترجاع الوثائق الرسمية من AWS وMicrosoft Azure وGoogle Cloud لجمع تفاصيل الخدمات والقيود والتكاملات، ثم يقارن المعلومات المتعلقة بالحلول التي تدرس المؤسسة اعتمادها.",
                },
                {
                  id: "research-agent-4",
                  title: "Collect Business Requirements and Strategic Goals",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يستخدم Research Agent Confluence API وJira API مع Claude API أو OpenAI API لاستخراج Business Requirements وProject Objectives وStakeholder Concerns من المستندات والمهام، ثم يصنفها ويربط كل متطلب بمصدره.",
                },
              ],
            },

            analysisAgent: {
              title: "Analysis Agent",
              description:
                "مسؤول عن تحليل البيانات والمتطلبات وتحديد الفجوات والمخاطر والاعتماديات ومدى توافق التقنية مع استراتيجية المؤسسة.",
              days: [
                {
                  id: "analysis-agent-1",
                  title: "Analyze Business and IT Alignment",
                  url: "https://www.opengroup.org/archimate-forum",
                  note: "يستخدم Analysis Agent نموذج Claude أو GPT مع بيانات Research Agent لتحليل العلاقة بين Strategic Goals وBusiness Capabilities وApplications وTechnology Services، وتحديد المجالات التي لا تدعم فيها الأنظمة الحالية أهداف المؤسسة.",
                },
                {
                  id: "analysis-agent-2",
                  title: "Analyze Application Portfolio Health",
                  url: "https://www.leanix.net/",
                  note: "يستخدم Analysis Agent بيانات SAP LeanIX مع Claude API أو OpenAI API لتقييم التطبيقات حسب Business Value وTechnical Fit وLifecycle وCost وRisk، ثم يقترح تصنيفات أولية مثل Maintain وModernize وReplace وRetire.",
                },
                {
                  id: "analysis-agent-3",
                  title: "Analyze Current and Target Architecture Gaps",
                  url: "https://www.opengroup.org/togaf",
                  note: "يستخدم Analysis Agent Claude أو GPT لمقارنة Current-State Architecture وTarget-State Architecture وتحليل الفجوات عبر Business وData وApplication وTechnology Layers، ثم ينشئ Gap Analysis Matrix توضح الأولويات والاعتماديات.",
                },
                {
                  id: "analysis-agent-4",
                  title: "Analyze Enterprise Technology Risks",
                  url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
                  note: "يستخدم Analysis Agent Claude API أو OpenAI API لتحليل Technology Lifecycle Data وSecurity Findings وArchitecture Dependencies، ويربط النتائج بمصادر المخاطر مثل CISA KEV عند انطباقها، ثم يصنف المخاطر حسب التأثير والاحتمالية.",
                },
              ],
            },

            executionAgent: {
              title: "Execution Agent",
              description:
                "مسؤول عن تحويل نتائج التحليل إلى مخرجات معمارية قابلة للاستخدام، مثل النماذج والوثائق والـ Roadmaps وArchitecture Decision Records.",
              days: [
                {
                  id: "execution-agent-1",
                  title: "Build Enterprise Architecture Models",
                  url: "https://www.archimatetool.com/",
                  note: "يستخدم Execution Agent Claude Code أو LangGraph مع أدوات إنشاء الملفات لإنتاج مسودات ArchiMate Models أو PlantUML Diagrams بناءً على البيانات المعتمدة، ثم يفحص العلاقات والـ Elements ويجهز الملفات لفتحها ومراجعتها داخل أداة النمذجة.",
                },
                {
                  id: "execution-agent-2",
                  title: "Generate Architecture Decision Records",
                  url: "https://adr.github.io/",
                  note: "يستخدم Execution Agent Claude Code أو OpenAI API لإنشاء Architecture Decision Records من نتائج التحليل، ويملأ Context وOptions وDecision Drivers وTrade-offs وConsequences، ثم يحفظ المسودة داخل مستودع Git للمراجعة.",
                },
                {
                  id: "execution-agent-3",
                  title: "Prepare Enterprise Transformation Roadmap",
                  url: "https://www.leanix.net/",
                  note: "يستخدم Execution Agent LangGraph مع بيانات Application Portfolio وArchitecture Gaps لإنشاء مسودة Transformation Roadmap، وترتيب المبادرات حسب Dependencies وBusiness Value وRisk وEffort، ثم يجهزها لمراجعة أصحاب القرار.",
                },
                {
                  id: "execution-agent-4",
                  title: "Create Architecture Governance Documentation",
                  url: "https://www.opengroup.org/togaf",
                  note: "يستخدم Execution Agent Claude Code أو OpenAI API لإنشاء مسودات Architecture Principles وTechnology Standards وReview Checklists وException Reports، ثم يتحقق من اتساقها مع السياسات والقرارات المعمارية المعتمدة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل الوكلاء ومراجعة الأدلة والمخرجات والتحقق من التوافق بين القرارات المعمارية وأهداف المؤسسة، مع إحالة القرارات النهائية لأصحاب الصلاحية.",
              days: [
                {
                  id: "supervisor-agent-1",
                  title: "Coordinate Enterprise Architecture Workflow",
                  url: "https://docs.langchain.com/oss/javascript/langgraph/overview",
                  note: "يستخدم Supervisor Agent المبني باستخدام LangGraph لتقسيم مهام Enterprise Architecture بين Research وAnalysis وExecution Agents، وتحديد البيانات المطلوبة لكل مرحلة، ومتابعة انتقال النتائج بينها مع الاحتفاظ بحالة المهمة.",
                },
                {
                  id: "supervisor-agent-2",
                  title: "Verify Research Sources and Findings",
                  url: "https://www.opengroup.org/togaf",
                  note: "يستخدم Supervisor Agent Claude API أو OpenAI API لمراجعة تقارير Research Agent والتحقق من أن التوصيات مدعومة بمراجع رسمية وحديثة، وإعادة البحث عند وجود بيانات متضاربة أو افتراضات غير موثقة.",
                },
                {
                  id: "supervisor-agent-3",
                  title: "Review Architecture Models and Decisions",
                  url: "https://www.archimatetool.com/",
                  note: "يستخدم Supervisor Agent Claude API مع ArchiMate Model Data وArchitecture Decision Records لمراجعة الاتساق بين Business وApplication وData وTechnology Architecture، واكتشاف العلاقات الناقصة أو القرارات المتعارضة قبل عرضها على Enterprise Architect.",
                },
                {
                  id: "supervisor-agent-4",
                  title: "Validate Architecture Governance Compliance",
                  url: "https://www.openpolicyagent.org/",
                  note: "يستخدم Supervisor Agent Open Policy Agent لفحص السياسات القابلة للتحويل إلى قواعد آلية، مع Claude API أو OpenAI API لتلخيص نتائج الفحص وتصنيف الاستثناءات، ثم يرفع الحالات التي تتطلب حكمًا معماريًا بشريًا.",
                },
                {
                  id: "supervisor-agent-5",
                  title: "Approve Enterprise Architecture Deliverables",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يستخدم Supervisor Agent LangGraph مع Jira API وConfluence API للتأكد من اكتمال Architecture Reviews وتوثيق المخاطر والقرارات والملاحظات، ثم يرسل المخرجات إلى Enterprise Architect وArchitecture Board للاعتماد النهائي بدلًا من اتخاذ قرارات استراتيجية أو تنظيمية بشكل مستقل.",
                },
              ],
            },
          },
        },
      },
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
