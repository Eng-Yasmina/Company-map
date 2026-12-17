(() => {
  "use strict";

  /* =========================================================
   * 1. Software Architect DATA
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
          title: "Martin Fowler",
          url: "https://www.youtube.com/@martinfowler",
          note: "مراجع وأفكار متقدمة حول Software Architecture وRefactoring وDesign Patterns وSoftware Engineering.",
        },
        {
          id: "source-yt-2",
          title: "InfoQ",
          url: "https://www.youtube.com/@InfoQ",
          note: "مؤتمرات ومناقشات تقنية حول Software Architecture وMicroservices وDistributed Systems.",
        },
        {
          id: "source-yt-3",
          title: "GOTO Conferences",
          url: "https://www.youtube.com/@GOTO-",
          note: "محاضرات من خبراء عالميين حول تصميم الأنظمة وهندسة البرمجيات والأنماط المعمارية.",
        },
        {
          id: "source-yt-4",
          title: "The Pragmatic Engineer",
          url: "https://www.youtube.com/@ThePragmaticEngineer",
          note: "محتوى حول هندسة البرمجيات والقرارات التقنية وبناء الأنظمة الكبيرة.",
        },
        {
          id: "source-yt-5",
          title: "ByteByteGo",
          url: "https://www.youtube.com/@ByteByteGo",
          note: "شرح بصري لمفاهيم System Design وDistributed Systems وSoftware Architecture.",
        },
        {
          id: "source-yt-6",
          title: "Hussein Nasser",
          url: "https://www.youtube.com/@hnasr",
          note: "شرح معمق لقواعد البيانات والشبكات وBackend Engineering وتصميم الأنظمة.",
        },
        {
          id: "source-yt-7",
          title: "Microsoft Developer",
          url: "https://www.youtube.com/@MicrosoftDeveloper",
          note: "محتوى رسمي حول هندسة البرمجيات و.NET وAzure وEnterprise Application Architecture.",
        },
        {
          id: "source-yt-8",
          title: "AWS Events",
          url: "https://www.youtube.com/@AWSEventsChannel",
          note: "مؤتمرات ودروس حول Cloud Architecture وDistributed Applications وتصميم الأنظمة السحابية.",
        },
        {
          id: "source-yt-9",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@GoogleCloudTech",
          note: "شرح البنية المعمارية للأنظمة السحابية وMicroservices وScalability.",
        },
        {
          id: "source-yt-10",
          title: "ArjanCodes",
          url: "https://www.youtube.com/@ArjanCodes",
          note: "تطبيقات عملية في Software Design وClean Code وDesign Patterns باستخدام Python.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "InfoQ",
          url: "https://www.facebook.com/InfoQ/",
          note: "متابعة المقالات والمناقشات التقنية حول Software Architecture وهندسة الأنظمة.",
        },
        {
          id: "source-fb-2",
          title: "Microsoft Developer",
          url: "https://www.facebook.com/MicrosoftDeveloper/",
          note: "متابعة أخبار وأدوات وممارسات تطوير البرمجيات من Microsoft.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "ByteByteGo",
          url: "https://www.instagram.com/bytebytego/",
          note: "رسومات توضيحية ومفاهيم مبسطة حول System Design وSoftware Architecture.",
        },
        {
          id: "source-ig-2",
          title: "AWS",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "متابعة تقنيات وخدمات AWS وأفكار تصميم الأنظمة السحابية.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Software Engineering Stack Exchange",
          url: "https://softwareengineering.stackexchange.com/",
          note: "مناقشة الأسئلة المتقدمة حول تصميم البرمجيات والأنماط المعمارية والقرارات الهندسية.",
        },
        {
          id: "source-community-2",
          title: "Reddit Software Architecture",
          url: "https://www.reddit.com/r/softwarearchitecture/",
          note: "مجتمع متخصص في مناقشة Software Architecture والتصميم المعماري للأنظمة.",
        },
        {
          id: "source-community-3",
          title: "Reddit Software Engineering",
          url: "https://www.reddit.com/r/softwareengineering/",
          note: "مناقشات حول هندسة البرمجيات وممارسات التطوير وتصميم الأنظمة.",
        },
        {
          id: "source-community-4",
          title: "Reddit System Design",
          url: "https://www.reddit.com/r/ExperiencedDevs/",
          note: "مناقشات متقدمة حول القرارات الهندسية وتصميم الأنظمة والعمل على البرمجيات واسعة النطاق.",
        },
        {
          id: "source-community-5",
          title: "Martin Fowler Blog",
          url: "https://martinfowler.com/",
          note: "مقالات متخصصة في Architecture وRefactoring وDesign Patterns وSoftware Development.",
        },
        {
          id: "source-community-6",
          title: "The Architecture of Open Source Applications",
          url: "https://aosabook.org/",
          note: "دراسة التصميم الداخلي والمعماري لمشروعات برمجية مفتوحة المصدر.",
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
        title: "Software Architecture Fundamentals",
        url: "https://martinfowler.com/architecture/",
        note: "فهم أساسيات Software Architecture ودور القرارات المعمارية في تنظيم الأنظمة البرمجية.",
      },

      {
        id: "knowledge-2",
        title: "Software Design Principles",
        url: "https://principles-wiki.net/",
        note: "دراسة المبادئ الأساسية لتصميم البرمجيات مثل SOLID وDRY وKISS وSeparation of Concerns.",
      },

      {
        id: "knowledge-3",
        title: "SOLID Principles",
        url: "https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/",
        note: "فهم المبادئ الخمسة لتصميم البرمجيات القابلة للصيانة والتطوير وإعادة الاستخدام.",
      },

      {
        id: "knowledge-4",
        title: "Clean Architecture",
        url: "https://www.oreilly.com/library/view/clean-architecture-a/9780134494272/",
        note: "فهم فصل منطق الأعمال عن التفاصيل التقنية وإدارة الاعتماديات بين طبقات التطبيق.",
      },

      {
        id: "knowledge-5",
        title: "Domain-Driven Design (DDD)",
        url: "https://www.domainlanguage.com/ddd/",
        note: "تصميم الأنظمة بناءً على نطاق الأعمال ومفاهيم Domain وBounded Context وAggregates.",
      },

      {
        id: "knowledge-6",
        title: "Design Patterns",
        url: "https://refactoring.guru/design-patterns",
        note: "دراسة الأنماط التصميمية مثل Factory وSingleton وObserver وStrategy وAdapter.",
      },

      {
        id: "knowledge-7",
        title: "Microservices Architecture",
        url: "https://microservices.io/",
        note: "فهم تقسيم الأنظمة إلى خدمات مستقلة وإدارة التواصل والبيانات والنشر بين الخدمات.",
      },

      {
        id: "knowledge-8",
        title: "Monolithic Architecture",
        url: "https://martinfowler.com/bliki/MonolithFirst.html",
        note: "فهم بنية التطبيقات الأحادية ومتى تكون مناسبة مقارنة بالأنماط الموزعة.",
      },

      {
        id: "knowledge-9",
        title: "Event-Driven Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven",
        note: "تصميم الأنظمة التي تعتمد على الأحداث والرسائل والتفاعل غير المتزامن بين المكونات.",
      },

      {
        id: "knowledge-10",
        title: "Hexagonal Architecture",
        url: "https://alistair.cockburn.us/hexagonal-architecture/",
        note: "فهم Ports and Adapters وفصل منطق التطبيق عن الأنظمة الخارجية.",
      },

      {
        id: "knowledge-11",
        title: "Layered Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier",
        note: "تنظيم التطبيقات إلى طبقات مثل Presentation وBusiness Logic وData Access.",
      },

      {
        id: "knowledge-12",
        title: "CQRS Pattern",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs",
        note: "فصل عمليات القراءة والكتابة عند الحاجة إلى تحسين الأداء وإدارة تعقيد البيانات.",
      },

      {
        id: "knowledge-13",
        title: "Event Sourcing",
        url: "https://martinfowler.com/eaaDev/EventSourcing.html",
        note: "فهم تخزين التغيرات على هيئة أحداث متتابعة وإمكانية إعادة بناء حالة النظام.",
      },

      {
        id: "knowledge-14",
        title: "Distributed Systems",
        url: "https://www.distributed-systems.net/",
        note: "دراسة الأنظمة الموزعة والتواصل بين المكونات والتزامن والاتساق والاعتمادية.",
      },

      {
        id: "knowledge-15",
        title: "System Design",
        url: "https://github.com/donnemartin/system-design-primer",
        note: "فهم تصميم الأنظمة القابلة للتوسع وتحليل المتطلبات الوظيفية وغير الوظيفية.",
      },

      {
        id: "knowledge-16",
        title: "Scalability & High Availability",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تصميم الأنظمة القادرة على التعامل مع زيادة الأحمال وتحقيق استمرارية الخدمة.",
      },

      {
        id: "knowledge-17",
        title: "Database Architecture",
        url: "https://www.postgresql.org/docs/current/ddl.html",
        note: "فهم تصميم قواعد البيانات والعلاقات والفهارس والمعاملات وتحسين الاستعلامات.",
      },

      {
        id: "knowledge-18",
        title: "SQL vs NoSQL",
        url: "https://www.mongodb.com/resources/basics/databases/sql-vs-nosql",
        note: "مقارنة قواعد البيانات العلائقية وغير العلائقية واختيار الأنسب لطبيعة النظام.",
      },

      {
        id: "knowledge-19",
        title: "API Design",
        url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
        note: "تصميم واجهات برمجية واضحة وقابلة للتوسع والتكامل مع الأنظمة الأخرى.",
      },

      {
        id: "knowledge-20",
        title: "REST API Architecture",
        url: "https://restfulapi.net/",
        note: "فهم مبادئ REST وإدارة Resources وHTTP Methods وStatus Codes.",
      },

      {
        id: "knowledge-21",
        title: "GraphQL",
        url: "https://graphql.org/learn/",
        note: "فهم تصميم GraphQL APIs وإدارة Queries وMutations وSchemas.",
      },

      {
        id: "knowledge-22",
        title: "gRPC",
        url: "https://grpc.io/docs/what-is-grpc/introduction/",
        note: "فهم الاتصال بين الخدمات باستخدام Remote Procedure Calls وProtocol Buffers.",
      },

      {
        id: "knowledge-23",
        title: "Message Queues & Messaging Patterns",
        url: "https://www.rabbitmq.com/tutorials",
        note: "دراسة الرسائل غير المتزامنة وأنماط التواصل بين الخدمات باستخدام Message Brokers.",
      },

      {
        id: "knowledge-24",
        title: "Apache Kafka Architecture",
        url: "https://kafka.apache.org/documentation/",
        note: "فهم Event Streaming وTopics وPartitions وConsumer Groups.",
      },

      {
        id: "knowledge-25",
        title: "Cloud-Native Architecture",
        url: "https://www.cncf.io/",
        note: "فهم تصميم التطبيقات السحابية الحديثة واستخدام الحاويات والخدمات الموزعة.",
      },

      {
        id: "knowledge-26",
        title: "AWS Well-Architected Framework",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
        note: "تقييم تصميم الأنظمة السحابية وفق مبادئ الأمان والاعتمادية والأداء والتكلفة والاستدامة.",
      },

      {
        id: "knowledge-27",
        title: "Microsoft Azure Architecture Center",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "دراسة الأنماط المعمارية والتصميمات المرجعية وأفضل ممارسات بناء الأنظمة على Azure.",
      },

      {
        id: "knowledge-28",
        title: "Google Cloud Architecture Framework",
        url: "https://cloud.google.com/architecture/framework",
        note: "فهم تصميم وإدارة الأنظمة السحابية وفق مبادئ الأمان والموثوقية والأداء والتكلفة.",
      },

      {
        id: "knowledge-29",
        title: "Docker & Containerization",
        url: "https://docs.docker.com/get-started/",
        note: "فهم الحاويات وكيفية تغليف التطبيقات واعتمادياتها لتسهيل التشغيل والنشر.",
      },

      {
        id: "knowledge-30",
        title: "Kubernetes Architecture",
        url: "https://kubernetes.io/docs/concepts/architecture/",
        note: "فهم مكونات Kubernetes وإدارة التطبيقات الموزعة والحاويات والخدمات.",
      },

      {
        id: "knowledge-31",
        title: "Security Architecture",
        url: "https://owasp.org/www-project-application-security-verification-standard/",
        note: "فهم مبادئ تصميم الأنظمة الآمنة وإدارة الهوية والصلاحيات وحماية البيانات.",
      },

      {
        id: "knowledge-32",
        title: "OAuth 2.0 & OpenID Connect",
        url: "https://openid.net/developers/how-connect-works/",
        note: "فهم آليات التفويض والمصادقة وإدارة الهوية بين التطبيقات والخدمات.",
      },

      {
        id: "knowledge-33",
        title: "Software Architecture Documentation",
        url: "https://c4model.com/",
        note: "توثيق الأنظمة باستخدام C4 Model لتوضيح السياق والحاويات والمكونات والعلاقات.",
      },

      {
        id: "knowledge-34",
        title: "Architecture Decision Records (ADR)",
        url: "https://adr.github.io/",
        note: "توثيق القرارات المعمارية وأسباب اختيار الحلول والبدائل التي تم تقييمها.",
      },

      {
        id: "knowledge-35",
        title: "Domain Architecture & Bounded Context",
        url: "https://martinfowler.com/bliki/BoundedContext.html",
        note: "تقسيم نطاق الأعمال إلى سياقات محددة لتقليل الترابط وإدارة تعقيد الأنظمة.",
      },

      {
        id: "knowledge-36",
        title: "Performance & Caching Strategies",
        url: "https://redis.io/docs/latest/",
        note: "فهم استراتيجيات التخزين المؤقت وتحسين زمن الاستجابة وتقليل الضغط على قواعد البيانات.",
      },

      {
        id: "knowledge-37",
        title: "Observability & Monitoring",
        url: "https://opentelemetry.io/docs/",
        note: "فهم Logs وMetrics وTraces ومراقبة الأنظمة والخدمات الموزعة.",
      },

      {
        id: "knowledge-38",
        title: "Reliability Engineering",
        url: "https://sre.google/books/",
        note: "دراسة مبادئ Site Reliability Engineering وإدارة الاعتمادية والأعطال ومستويات الخدمة.",
      },

      {
        id: "knowledge-39",
        title: "Disaster Recovery & Business Continuity",
        url: "https://learn.microsoft.com/en-us/azure/well-architected/reliability/",
        note: "تصميم خطط استعادة الأنظمة والبيانات وضمان استمرار الخدمات بعد الأعطال.",
      },

      {
        id: "knowledge-40",
        title: "Software Modernization",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "فهم استراتيجيات تحديث الأنظمة القديمة وإعادة هيكلتها ونقلها إلى منصات حديثة.",
      },

      {
        id: "knowledge-41",
        title: "Technical Debt Management",
        url: "https://martinfowler.com/bliki/TechnicalDebt.html",
        note: "فهم الدين التقني وتأثير القرارات البرمجية قصيرة المدى على صيانة الأنظمة مستقبلًا.",
      },

      {
        id: "knowledge-42",
        title: "Software Architecture Quality Attributes",
        url: "https://www.iso.org/standard/78176.html",
        note: "فهم خصائص جودة البرمجيات مثل Maintainability وReliability وSecurity وPerformance.",
      },

      {
        id: "knowledge-43",
        title: "Architecture Trade-off Analysis",
        url: "https://www.sei.cmu.edu/our-work/software-architecture/",
        note: "تقييم البدائل المعمارية والمفاضلة بينها وفق متطلبات الأعمال والقيود التقنية.",
      },

      {
        id: "knowledge-44",
        title: "Enterprise Integration Patterns",
        url: "https://www.enterpriseintegrationpatterns.com/",
        note: "دراسة أنماط تكامل الأنظمة والرسائل وتدفق البيانات بين التطبيقات.",
      },

      {
        id: "knowledge-45",
        title: "Software Architecture for AI Systems",
        url: "https://platform.openai.com/docs/guides",
        note: "فهم دمج نماذج الذكاء الاصطناعي وواجهات LLM وRAG داخل التطبيقات والأنظمة البرمجية.",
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
          title: "Hand-Drawn System Architecture Diagrams",
          year: 1960,
          url: "https://en.wikipedia.org/wiki/Systems_architecture",
          note: "قبل أدوات الرسم الرقمي، كان المعماريون يرسمون مكونات الأنظمة والعلاقات بينها على الورق والسبورات، لتوضيح تدفق البيانات والاتصالات بين أجزاء النظام.",
        },
        {
          id: "before-2",
          title: "Paper-Based Data Flow Diagrams",
          year: 1970,
          url: "https://en.wikipedia.org/wiki/Data-flow_diagram",
          note: "رسم حركة البيانات بين المستخدمين والعمليات وقواعد البيانات يدويًا، لتحديد مصادر البيانات ومخرجات كل عملية قبل تنفيذ النظام برمجيًا.",
        },
        {
          id: "before-3",
          title: "Manual Flowcharts and Process Mapping",
          year: 1970,
          url: "https://en.wikipedia.org/wiki/Flowchart",
          note: "رسم خطوات العمليات والقرارات والمسارات البديلة باستخدام الأشكال والرموز الورقية، لفهم منطق النظام وتوثيق طريقة عمله.",
        },
        {
          id: "before-4",
          title: "Paper-Based UML Modeling",
          year: 1980,
          url: "https://www.uml.org/",
          note: "استخدام الرسومات اليدوية لتوضيح Class Relationships وObject Interactions وSystem Behavior قبل انتشار أدوات نمذجة UML الرقمية.",
        },
        {
          id: "before-5",
          title: "Architecture Decision Records",
          year: 2000,
          url: "https://adr.github.io/",
          note: "توثيق القرارات المعمارية في مستندات نصية، مع تسجيل المشكلة والاختيارات المتاحة والقرار النهائي وأسبابه وتأثيره على النظام.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات الكود ومتابعة التغييرات والتعاون بين فرق التطوير، ومراجعة تاريخ التعديلات المرتبطة بالقرارات المعمارية.",
        },
        {
          id: "tool-2",
          title: "Enterprise Architect",
          year: 2000,
          url: "https://sparxsystems.com/products/ea/",
          note: "نمذجة الأنظمة وإعداد UML وBPMN وSysML Diagrams وتوثيق تصميم الأنظمة الكبيرة والعلاقات بين مكوناتها.",
        },
        {
          id: "tool-3",
          title: "PlantUML",
          year: 2009,
          url: "https://plantuml.com/",
          note: "إنشاء UML Diagrams مثل Class وSequence وComponent Diagrams باستخدام نصوص قابلة للحفظ داخل Git وإعادة توليد الرسومات منها.",
        },
        {
          id: "tool-4",
          title: "Draw.io (diagrams.net)",
          year: 2011,
          url: "https://www.drawio.com/",
          note: "تصميم Architecture Diagrams وSystem Context وData Flow وNetwork Diagrams بصورة مرئية، مع إمكانية التعاون وتصدير الرسومات.",
        },
        {
          id: "tool-5",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة المشروعات البرمجية ومراجعة Pull Requests وإدارة الأكواد والتعاون الهندسي ومتابعة التغييرات التي تؤثر على بنية النظام.",
        },
        {
          id: "tool-6",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة المهام والمشروعات التقنية ومتابعة متطلبات النظام والاعتماديات بين الفرق ومراحل تنفيذ القرارات المعمارية.",
        },
        {
          id: "tool-7",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "تصميم قواعد البيانات العلائقية وتحديد الجداول والعلاقات والقيود والاستعلامات، وتقييم ملاءمة قاعدة البيانات لمتطلبات النظام.",
        },
        {
          id: "tool-8",
          title: "MongoDB",
          year: 2009,
          url: "https://www.mongodb.com/",
          note: "تصميم حلول تخزين البيانات الوثائقية وتحديد Document Structures وIndexes واستخدام قاعدة البيانات في الأنظمة التي تحتاج إلى مرونة في شكل البيانات.",
        },
        {
          id: "tool-9",
          title: "IntelliJ IDEA",
          year: 2001,
          url: "https://www.jetbrains.com/idea/",
          note: "تحليل مشروعات Java وفهم العلاقات بين Classes وModules وDependencies، ومراجعة الكود قبل اتخاذ قرارات إعادة الهيكلة أو فصل الخدمات.",
        },
        {
          id: "tool-10",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "إنشاء مخططات الأنظمة وNetwork Diagrams وProcess Diagrams وتوثيق العلاقات بين مكونات البنية التقنية بصورة مرئية.",
        },
        {
          id: "tool-11",
          title: "Visual Paradigm",
          year: 2002,
          url: "https://www.visual-paradigm.com/",
          note: "تصميم UML وBPMN وEnterprise Architecture Diagrams وتحليل الأنظمة وتوثيق المتطلبات والعلاقات بين المكونات.",
        },
        {
          id: "tool-12",
          title: "GitLab",
          year: 2011,
          url: "https://about.gitlab.com/",
          note: "إدارة مستودعات الكود وعمليات CI/CD ومراجعة التغييرات ومتابعة دورة تطوير الأنظمة من التخطيط حتى النشر.",
        },
        {
          id: "tool-13",
          title: "Apache Kafka",
          year: 2011,
          url: "https://kafka.apache.org/",
          note: "تصميم الأنظمة المعتمدة على Event Streaming وتدفق البيانات بين الخدمات، وتقييم استخدام الأحداث لفصل المكونات وتقليل الترابط بينها.",
        },
        {
          id: "tool-14",
          title: "RabbitMQ",
          year: 2007,
          url: "https://www.rabbitmq.com/",
          note: "تصميم وإدارة Message Queues للتواصل غير المتزامن بين الخدمات، وتحديد أنماط الرسائل والـ Exchanges والـ Routing.",
        },
        {
          id: "tool-15",
          title: "Redis",
          year: 2009,
          url: "https://redis.io/",
          note: "استخدام In-Memory Data Storage وCaching لتحسين أداء التطبيقات، وتقييم استخدامه في Sessions وQueues وRate Limiting.",
        },
        {
          id: "tool-16",
          title: "Apache JMeter",
          year: 1998,
          url: "https://jmeter.apache.org/",
          note: "اختبار أداء التطبيقات والخدمات وواجهات APIs تحت أحمال مختلفة، وقياس الاستجابة واكتشاف نقاط الاختناق قبل التوسع.",
        },
        {
          id: "tool-17",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "إنشاء وتشغيل التطبيقات داخل Containers، وتوحيد بيئات التطوير والاختبار والإنتاج، وتقييم طريقة توزيع مكونات النظام.",
        },
        {
          id: "tool-18",
          title: "Kubernetes",
          year: 2014,
          url: "https://kubernetes.io/",
          note: "إدارة ونشر وتوسيع التطبيقات المبنية على الحاويات، وتصميم Deployment وService وScaling وResilience للأنظمة الموزعة.",
        },
        {
          id: "tool-19",
          title: "Terraform",
          year: 2014,
          url: "https://developer.hashicorp.com/terraform",
          note: "إدارة البنية التحتية باستخدام Infrastructure as Code، وتعريف موارد Cloud مثل Networks وDatabases وCompute Services داخل ملفات قابلة للمراجعة والإصدار.",
        },
        {
          id: "tool-20",
          title: "AWS Architecture Center",
          year: 2015,
          url: "https://aws.amazon.com/architecture/",
          note: "دراسة التصميمات المرجعية والأنماط المعمارية وأفضل الممارسات لبناء أنظمة قابلة للتوسع والتوافر والأمان على AWS.",
        },
        {
          id: "tool-21",
          title: "AWS Well-Architected Tool",
          year: 2018,
          url: "https://aws.amazon.com/well-architected-tool/",
          note: "مراجعة الأحمال والتصميمات السحابية وفق مبادئ AWS Well-Architected Framework، وتحديد المخاطر وفرص التحسين في التشغيل والأمان والتكلفة والأداء.",
        },
        {
          id: "tool-22",
          title: "Microsoft Azure Architecture Center",
          year: 2015,
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "استكشاف الأنماط المعمارية والتصميمات المرجعية لحلول Azure، ومقارنة طرق بناء الأنظمة الموزعة والتطبيقات السحابية.",
        },
        {
          id: "tool-23",
          title: "Google Cloud Architecture Center",
          year: 2015,
          url: "https://cloud.google.com/architecture",
          note: "دراسة أفضل الممارسات والتصميمات المرجعية لبناء حلول Google Cloud، وتقييم خدمات البيانات والشبكات والحوسبة والأمان.",
        },
        {
          id: "tool-24",
          title: "Swagger / OpenAPI",
          year: 2011,
          url: "https://swagger.io/",
          note: "تصميم وتوثيق REST APIs باستخدام OpenAPI Specification، وتحديد Endpoints وSchemas وAuthentication وRequest/Response Contracts.",
        },
        {
          id: "tool-25",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "تصميم واختبار وتوثيق APIs والتحقق من التكامل بين الخدمات، ومراجعة Requests وResponses وAuthentication.",
        },
        {
          id: "tool-26",
          title: "Stoplight",
          year: 2015,
          url: "https://stoplight.io/",
          note: "تصميم APIs وإدارة OpenAPI Specifications والتوثيق والتعاون بين فرق التطوير، وتوحيد عقود الاتصال بين الخدمات.",
        },
        {
          id: "tool-27",
          title: "Prometheus",
          year: 2012,
          url: "https://prometheus.io/",
          note: "جمع ومراقبة Metrics الخاصة بالأنظمة والخدمات والبنية التحتية، واستخدام البيانات لفهم استقرار النظام واكتشاف المشكلات.",
        },
        {
          id: "tool-28",
          title: "Grafana",
          year: 2014,
          url: "https://grafana.com/",
          note: "إنشاء Dashboards لمراقبة أداء الخدمات والبنية التحتية، وربط مصادر البيانات المختلفة لفهم سلوك النظام أثناء التشغيل.",
        },
        {
          id: "tool-29",
          title: "Jaeger",
          year: 2017,
          url: "https://www.jaegertracing.io/",
          note: "تحليل Distributed Traces وتتبع الطلبات عبر الخدمات داخل الأنظمة الموزعة، وتحديد الأماكن التي تسبب التأخير أو الأخطاء.",
        },
        {
          id: "tool-30",
          title: "SonarQube",
          year: 2007,
          url: "https://www.sonarsource.com/products/sonarqube/",
          note: "تحليل جودة الكود واكتشاف Bugs وCode Smells والمشكلات الأمنية، ومتابعة Technical Debt الذي قد يؤثر على قابلية صيانة النظام.",
        },
        {
          id: "tool-31",
          title: "OWASP ZAP",
          year: 2010,
          url: "https://www.zaproxy.org/",
          note: "فحص أمان تطبيقات الويب واكتشاف بعض الثغرات الأمنية، واستخدام نتائج الاختبارات لمراجعة القرارات المعمارية المرتبطة بالأمان.",
        },
        {
          id: "tool-32",
          title: "Keycloak",
          year: 2014,
          url: "https://www.keycloak.org/",
          note: "إدارة الهوية والمصادقة والصلاحيات، وتطبيق SSO وOAuth 2.0 وOpenID Connect في الأنظمة التي تحتاج إلى إدارة مركزية للمستخدمين.",
        },
        {
          id: "tool-33",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم التوثيق التقني وملاحظات التصميم وArchitecture Decision Records والمعرفة الهندسية ومتابعة القرارات والمبادرات.",
        },
        {
          id: "tool-34",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق القرارات المعمارية والمتطلبات التقنية والمخططات والمواصفات، وإنشاء Knowledge Base مشتركة بين الفرق الهندسية.",
        },
        {
          id: "tool-35",
          title: "C4 Model",
          year: 2011,
          url: "https://c4model.com/",
          note: "منهجية لتصوير Software Architecture على مستويات Context وContainer وComponent وCode، لتوضيح النظام تدريجيًا حسب الجمهور واحتياجاته.",
        },
        {
          id: "tool-36",
          title: "Mermaid",
          year: 2014,
          url: "https://mermaid.js.org/",
          note: "إنشاء Flowcharts وSequence Diagrams وArchitecture Diagrams باستخدام نصوص قابلة للحفظ داخل ملفات المشروع والتوثيق.",
        },
        {
          id: "tool-37",
          title: "Structurizr",
          year: 2016,
          url: "https://structurizr.com/",
          note: "إنشاء وتوثيق Software Architecture باستخدام C4 Model، وإدارة النماذج والرسومات كجزء من الكود بدل الاعتماد على صور منفصلة.",
        },
        {
          id: "tool-38",
          title: "Structurizr DSL",
          year: 2016,
          url: "https://docs.structurizr.com/dsl",
          note: "لغة وصفية لتعريف C4 Architecture Models ومكوناتها وعلاقاتها، وتوليد Views متعددة من نموذج معماري واحد قابل لإدارة الإصدارات.",
        },
        {
          id: "tool-39",
          title: "OpenTelemetry",
          year: 2019,
          url: "https://opentelemetry.io/",
          note: "جمع وتصدير بيانات Observability مثل Logs وMetrics وDistributed Traces، وربط الخدمات بمصادر مراقبة موحدة.",
        },
        {
          id: "tool-40",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "الاتصال بقواعد البيانات وإدارة الجداول والاستعلامات ومراجعة البيانات، وفهم العلاقات بين مكونات Data Layer.",
        },
        {
          id: "tool-41",
          title: "Backstage",
          year: 2020,
          url: "https://backstage.io/",
          note: "إنشاء Developer Portal مركزي لإدارة Software Catalog والخدمات والمكونات البرمجية والـ Documentation وOwnership داخل المؤسسة.",
        },
        {
          id: "tool-42",
          title: "Argo CD",
          year: 2018,
          url: "https://argo-cd.readthedocs.io/",
          note: "إدارة Continuous Delivery للتطبيقات على Kubernetes باستخدام GitOps، ومزامنة الحالة الفعلية مع الإعدادات المعتمدة داخل Git.",
        },
        {
          id: "tool-43",
          title: "GitHub Actions",
          year: 2019,
          url: "https://github.com/features/actions",
          note: "أتمتة عمليات الاختبار والبناء والنشر ضمن CI/CD Pipelines، وإضافة Architecture Checks إلى دورة مراجعة التغييرات.",
        },
        {
          id: "tool-44",
          title: "Jenkins",
          year: 2011,
          url: "https://www.jenkins.io/",
          note: "أتمتة عمليات بناء واختبار ونشر التطبيقات، وربط مراحل التطوير والتحقق من جودة الكود داخل Pipelines.",
        },
        {
          id: "tool-45",
          title: "K6",
          year: 2017,
          url: "https://grafana.com/docs/k6/latest/",
          note: "اختبار أداء الأنظمة وقياس قدرتها على التعامل مع أحمال المستخدمين، وتحديد حدود التوسع ومشكلات الأداء.",
        },
        {
          id: "tool-46",
          title: "JetBrains Rider",
          year: 2016,
          url: "https://www.jetbrains.com/rider/",
          note: "بيئة تطوير متكاملة لمشروعات .NET وC#، تساعد في تحليل بنية الكود والاعتماديات ومراجعة المشروعات قبل إعادة الهيكلة.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحليل متطلبات الأنظمة ومقارنة Architecture Patterns مثل Monolith وMicroservices، وإعداد Architecture Decision Records ومراجعة Trade-offs المتعلقة بالتكلفة والأداء والتوسع. المخرجات مقترحات تحتاج إلى مراجعة هندسية.",
        },
        {
          id: "ai-2",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "تحليل الكود واقتراح Refactoring ومراجعة Pull Requests وكتابة Infrastructure as Code، ومساعدة المعماري في فهم تأثير التغييرات البرمجية على بنية النظام.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل وثائق الأنظمة وملفات Architecture وCodebase كبيرة، ومقارنة البدائل التقنية وكتابة ADRs وشرح الاعتماديات ومراجعة تصميم الخدمات.",
        },
        {
          id: "ai-4",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل المستندات التقنية والتصميمات المعمارية ومقارنة الخدمات السحابية، والمساعدة في كتابة Architecture Proposals وشرح الأنظمة المعقدة.",
        },
        {
          id: "ai-5",
          title: "Amazon Q Developer",
          year: 2023,
          url: "https://aws.amazon.com/q/developer/",
          note: "مساعدة فرق التطوير في فهم الكود والعمل مع خدمات AWS وتحليل بعض مشكلات التطبيقات والبنية السحابية. يجب مراجعة حالة المنتج وخيارات الدعم الحالية قبل اعتماده في مشروع جديد.",
        },
        {
          id: "ai-6",
          title: "Eraser AI",
          year: 2023,
          url: "https://www.eraser.io/",
          note: "إنشاء Architecture Diagrams من وصف نصي أو ملفات تقنية مثل Terraform وDatabase Schemas، مع إمكانية تعديل الرسومات وربطها بسياق المشروع.",
        },
        {
          id: "ai-7",
          title: "Lucidchart AI",
          year: 2024,
          url: "https://www.lucidchart.com/pages/ai",
          note: "إنشاء وتعديل المخططات من وصف باللغة الطبيعية، والمساعدة في تحويل الأفكار إلى Diagrams قابلة للتحرير داخل بيئة Lucidchart.",
        },
        {
          id: "ai-8",
          title: "Mermaid Chart AI",
          year: 2024,
          url: "https://www.mermaidchart.com/",
          note: "توليد وتعديل Mermaid Diagrams باستخدام المحادثة، وإنشاء Sequence وFlowcharts وArchitecture Diagrams يمكن الاحتفاظ بكودها ومراجعته.",
        },
        {
          id: "ai-9",
          title: "draw.io Generate",
          year: 2025,
          url: "https://www.drawio.com/",
          note: "استخدام إمكانيات التوليد بالذكاء الاصطناعي للمساعدة في إنشاء أو تعديل الرسومات من وصف نصي، مع مراجعة وتحرير الأشكال والعلاقات داخل diagrams.net.",
        },
        {
          id: "ai-10",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "تحليل Codebase وفهم العلاقات بين الملفات والخدمات، واقتراح تعديلات على عدة أجزاء من المشروع، ومساعدة المعماري في اكتشاف الاعتماديات ومراجعة أثر التغييرات.",
        },
        {
          id: "ai-11",
          title: "Kiro",
          year: 2025,
          url: "https://kiro.dev/",
          note: "بيئة تطوير Agentic تعتمد على Spec-Driven Development لتحويل المتطلبات إلى Specifications وDesign Documents وImplementation Tasks، ما يساعد على ربط قرارات التصميم بالتنفيذ والاختبارات.",
        },
        {
          id: "ai-12",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "Coding Agent يعمل على مستوى المشروع من Terminal، ويستطيع تحليل ملفات الكود والتوثيق والاعتماديات وتنفيذ تعديلات وتشغيل اختبارات، ما يساعد في مراجعة Architecture Drift وفهم الأنظمة القائمة.",
        },
        {
          id: "ai-13",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "Coding Agent لتنفيذ مهام داخل Repositories، مثل تحليل بنية المشروع وإعداد التعديلات وتشغيل الاختبارات ومراجعة التنفيذ، مع ضرورة مراجعة القرارات المعمارية الناتجة عنه.",
        },
        {
          id: "ai-14",
          title: "JetBrains Junie",
          year: 2025,
          url: "https://www.jetbrains.com/junie/",
          note: "AI Coding Agent داخل بيئات JetBrains، يساعد في فهم المشروعات وتنفيذ مهام متعددة الملفات وكتابة الاختبارات وإعادة الهيكلة، مع الاستفادة من فهم IDE للكود والاعتماديات.",
        },
        {
          id: "ai-15",
          title: "GitLab Duo Agent Platform",
          year: 2025,
          url: "https://about.gitlab.com/gitlab-duo/",
          note: "استخدام AI Agents ضمن دورة تطوير البرمجيات لمساعدة الفرق في تحليل المهام والكود ومراجعة التغييرات وأتمتة بعض خطوات SDLC والحوكمة.",
        },
        {
          id: "ai-16",
          title: "Amazon Bedrock",
          year: 2023,
          url: "https://aws.amazon.com/bedrock/",
          note: "منصة لبناء تطبيقات وAI Agents باستخدام نماذج متعددة، ويمكن للفرق المعمارية تصميم حلول GenAI وRAG وتحديد متطلبات الأمان والتكلفة والتوسع والتكامل مع خدمات AWS.",
        },
        {
          id: "ai-17",
          title: "Amazon Bedrock AgentCore",
          year: 2025,
          url: "https://aws.amazon.com/bedrock/agentcore/",
          note: "بنية لتشغيل وإدارة AI Agents على نطاق واسع، وتقييم مكونات مثل Agent Runtime وIdentity وMemory وTool Access وObservability ضمن تصميم الأنظمة المعتمدة على الوكلاء.",
        },
        {
          id: "ai-18",
          title: "Strands Agents SDK",
          year: 2025,
          url: "https://strandsagents.com/",
          note: "SDK مفتوح المصدر لبناء AI Agents باستخدام نماذج وأدوات مختلفة، ويساعد المعماري في تصميم Agent Workflows وTool Calling والتنسيق بين الوكلاء.",
        },
        {
          id: "ai-19",
          title: "Eraser AI + MCP",
          year: 2026,
          url: "https://www.eraser.io/",
          note: "ربط أدوات تصميم Architecture Diagrams بسياق المشروع وأدوات Coding Agents عبر التكاملات المدعومة، لتسهيل الانتقال من تحليل الكود إلى توثيق البنية ومراجعة الرسومات.",
        },
        {
          id: "ai-20",
          title: "Archyl",
          year: 2026,
          url: "https://www.archyl.com/",
          note: "منصة AI لاكتشاف وتوثيق Software Architecture من Codebase، وتحديث نماذج C4 وADRs ومتابعة Architecture Changes وArchitecture Drift وربط التوثيق بمستودعات الكود.",
        },
        {
          id: "ai-21",
          title: "Catio",
          year: 2026,
          url: "https://www.catio.tech/",
          note: "منصة Architecture Intelligence تساعد في تحليل البدائل المعمارية وتقييم القرارات التقنية وربط التصميم بالتنفيذ والتكلفة، بدل الاكتفاء بإنشاء رسومات توضيحية.",
        },
        {
          id: "ai-22",
          title: "AWS Agentic Architecture Workflows",
          year: 2026,
          url: "https://aws.amazon.com/blogs/machine-learning/from-code-to-diagrams-agentic-architecture-documentation-with-amazon-bedrock-agentcore/",
          note: "تصميم Workflow يستخدم Agents لتحليل Codebase وتوليد Architecture Diagrams والتحقق منها وتحديث التوثيق، باستخدام Bedrock AgentCore وأدوات AWS المناسبة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * المشاريع والتطبيقات العملية
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Software Architecture Design",
        url: "https://martinfowler.com/",
        note: "تصميم معمارية نظام برمجي متكامل وتحديد المكونات الرئيسية والعلاقات بينها ومسؤوليات كل مكون.",
      },
      {
        id: "practice-2",
        title: "Monolithic Architecture Project",
        url: "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/",
        note: "بناء تطبيق باستخدام Monolithic Architecture وتنظيم الطبقات والمسؤوليات وإدارة الاعتماديات.",
      },
      {
        id: "practice-3",
        title: "Microservices Architecture",
        url: "https://microservices.io/",
        note: "تصميم نظام يعتمد على Microservices وتقسيم الخدمات حسب Business Capabilities وتحديد حدود المسؤوليات.",
      },
      {
        id: "practice-4",
        title: "Domain-Driven Design Implementation",
        url: "https://www.domainlanguage.com/ddd/",
        note: "تطبيق DDD وتحديد Bounded Contexts وEntities وAggregates وDomain Services في مشروع عملي.",
      },
      {
        id: "practice-5",
        title: "Clean Architecture Implementation",
        url: "https://blog.cleancoder.com/",
        note: "بناء تطبيق باستخدام Clean Architecture وفصل Business Logic عن Infrastructure وPresentation.",
      },
      {
        id: "practice-6",
        title: "Event-Driven Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven",
        note: "تصميم نظام يعتمد على Events للتواصل بين الخدمات مع تطبيق Event Producers وConsumers.",
      },
      {
        id: "practice-7",
        title: "API Architecture Design",
        url: "https://swagger.io/specification/",
        note: "تصميم RESTful APIs وتحديد Endpoints وRequest/Response Models وAuthentication وVersioning.",
      },
      {
        id: "practice-8",
        title: "GraphQL Architecture",
        url: "https://graphql.org/learn/",
        note: "تصميم GraphQL Schema وتنظيم Resolvers وإدارة العلاقات بين البيانات.",
      },
      {
        id: "practice-9",
        title: "Database Architecture Design",
        url: "https://www.postgresql.org/docs/",
        note: "تصميم Database Schema وتحديد العلاقات والفهارس وNormalization وطرق التعامل مع البيانات الكبيرة.",
      },
      {
        id: "practice-10",
        title: "Database Scaling Strategy",
        url: "https://www.mongodb.com/docs/manual/sharding/",
        note: "تصميم استراتيجية لتوسيع قواعد البيانات باستخدام Replication وPartitioning وSharding حسب احتياجات النظام.",
      },
      {
        id: "practice-11",
        title: "Distributed Systems Design",
        url: "https://martinfowler.com/articles/patterns-of-distributed-systems/",
        note: "تصميم نظام موزع ودراسة الاتساق والتوافر وتحمل الأعطال والتواصل بين الخدمات.",
      },
      {
        id: "practice-12",
        title: "Caching Architecture",
        url: "https://redis.io/docs/latest/",
        note: "تطبيق Caching باستخدام Redis وتحديد Cache Strategies وExpiration Policies وآليات Invalidation.",
      },
      {
        id: "practice-13",
        title: "Message Queue Architecture",
        url: "https://www.rabbitmq.com/tutorials",
        note: "تصميم نظام لمعالجة المهام غير المتزامنة باستخدام Message Queues وPublish/Subscribe Patterns.",
      },
      {
        id: "practice-14",
        title: "Cloud-Native Architecture",
        url: "https://12factor.net/",
        note: "تصميم تطبيق Cloud-Native مع مراعاة Scalability وResilience وConfiguration Management.",
      },
      {
        id: "practice-15",
        title: "Kubernetes Application Architecture",
        url: "https://kubernetes.io/docs/concepts/",
        note: "تصميم طريقة تشغيل وتوزيع التطبيقات على Kubernetes وتحديد Deployments وServices وConfigMaps.",
      },
      {
        id: "practice-16",
        title: "Security Architecture Design",
        url: "https://owasp.org/www-project-top-ten/",
        note: "تصميم معمارية آمنة تشمل Authentication وAuthorization وEncryption وSecrets Management وSecurity Boundaries.",
      },
      {
        id: "practice-17",
        title: "High Availability Architecture",
        url: "https://learn.microsoft.com/en-us/azure/well-architected/reliability/",
        note: "تصميم نظام عالي التوافر باستخدام Redundancy وFailover وHealth Checks وتقليل نقاط الفشل الفردية.",
      },
      {
        id: "practice-18",
        title: "Disaster Recovery Architecture",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
        note: "إعداد استراتيجية Disaster Recovery وتحديد RTO وRPO وخطط النسخ الاحتياطي واستعادة النظام.",
      },
      {
        id: "practice-19",
        title: "Observability Architecture",
        url: "https://opentelemetry.io/docs/",
        note: "تصميم نظام Observability يجمع Logs وMetrics وTraces لمراقبة التطبيقات والخدمات.",
      },
      {
        id: "practice-20",
        title: "Legacy System Modernization",
        url: "https://martinfowler.com/articles/patterns-legacy-displacement/",
        note: "وضع خطة لتحديث نظام قديم تدريجيًا باستخدام Strangler Pattern وفصل المكونات القديمة عن الجديدة.",
      },
      {
        id: "practice-21",
        title: "Architecture Decision Records",
        url: "https://adr.github.io/",
        note: "توثيق القرارات المعمارية باستخدام ADRs وتسجيل المشكلة والبدائل والقرار والأسباب.",
      },
      {
        id: "practice-22",
        title: "System Integration Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تصميم تكامل بين الأنظمة باستخدام APIs وMessaging وIntegration Patterns.",
      },
      {
        id: "practice-23",
        title: "E-commerce System Architecture",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
        note: "تصميم معمارية متجر إلكتروني تشمل المنتجات والمستخدمين والطلبات والمدفوعات والمخزون.",
      },
      {
        id: "practice-24",
        title: "FinTech System Architecture",
        url: "https://owasp.org/www-project-api-security/",
        note: "تصميم نظام مالي يراعي أمان المعاملات وتكامل الخدمات وسلامة البيانات وقابلية التتبع.",
      },
      {
        id: "practice-25",
        title: "Architecture Performance Optimization",
        url: "https://www.brendangregg.com/",
        note: "تحليل أداء النظام وتحديد Bottlenecks وتحسين استهلاك الموارد وزمن الاستجابة.",
      },
      {
        id: "practice-26",
        title: "Scalability Architecture Project",
        url: "https://aws.amazon.com/architecture/",
        note: "تصميم نظام يستطيع التعامل مع الزيادة في عدد المستخدمين والطلبات وحجم البيانات.",
      },
      {
        id: "practice-27",
        title: "Multi-Tenant SaaS Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview",
        note: "تصميم منصة SaaS تدعم عدة عملاء مع تحديد استراتيجيات عزل البيانات وإدارة الموارد.",
      },
      {
        id: "practice-28",
        title: "Architecture Documentation Project",
        url: "https://c4model.com/",
        note: "توثيق نظام باستخدام C4 Model وإنشاء System Context وContainer وComponent Diagrams.",
      },
      {
        id: "practice-29",
        title: "Software Architecture Evaluation",
        url: "https://www.sei.cmu.edu/our-work/software-architecture/",
        note: "تقييم المعمارية بناءً على Quality Attributes مثل Performance وSecurity وMaintainability وScalability.",
      },
      {
        id: "practice-30",
        title: "Complete Software Architecture Portfolio",
        url: "https://github.com/",
        note: "إنشاء مشروع متكامل وتوثيق Architecture Diagrams وADRs وTechnology Choices وTrade-offs وNon-Functional Requirements.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Monolithic Application Becoming Difficult to Maintain",
        url: "https://martinfowler.com/",
        note: "تحليل الترابط بين المكونات وتحديد المسؤوليات المتداخلة وتحسين Modularization دون الحاجة إلى تقسيم النظام بالكامل.",
      },
      {
        id: "troubleshooting-2",
        title: "Microservices Communication Failures",
        url: "https://microservices.io/",
        note: "مراجعة Service Discovery وNetwork Connectivity وTimeouts وCommunication Contracts بين الخدمات.",
      },
      {
        id: "troubleshooting-3",
        title: "Distributed System Inconsistency",
        url: "https://martinfowler.com/articles/patterns-of-distributed-systems/",
        note: "تحليل مشكلات Data Consistency ومراجعة Replication وEvent Ordering واستراتيجيات الاتساق المناسبة.",
      },
      {
        id: "troubleshooting-4",
        title: "Database Performance Bottlenecks",
        url: "https://www.postgresql.org/docs/current/performance-tips.html",
        note: "تحليل Query Execution Plans ومراجعة Indexes وDatabase Connections والاستعلامات المكلفة.",
      },
      {
        id: "troubleshooting-5",
        title: "API Response Time Issues",
        url: "https://opentelemetry.io/docs/",
        note: "تحليل زمن الاستجابة لكل مكون من خلال Tracing ومراجعة Database Queries وExternal Dependencies.",
      },
      {
        id: "troubleshooting-6",
        title: "Service Dependency Failures",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker",
        note: "تقليل تأثير تعطل الخدمات الخارجية باستخدام Circuit Breaker وTimeouts وFallback Strategies.",
      },
      {
        id: "troubleshooting-7",
        title: "Memory Leaks in Applications",
        url: "https://developer.chrome.com/docs/devtools/memory-problems/",
        note: "تحليل استهلاك الذاكرة باستخدام Profiling Tools ومراجعة Object Lifecycles وإدارة الموارد.",
      },
      {
        id: "troubleshooting-8",
        title: "High CPU Utilization",
        url: "https://www.brendangregg.com/",
        note: "تحليل العمليات واستهلاك المعالج وتحديد العمليات المكلفة وتحسين Algorithms وConcurrency.",
      },
      {
        id: "troubleshooting-9",
        title: "Scalability Limitations",
        url: "https://aws.amazon.com/architecture/",
        note: "تحديد نقاط الاختناق ومراجعة Horizontal Scaling وLoad Distribution وCaching واستراتيجية قواعد البيانات.",
      },
      {
        id: "troubleshooting-10",
        title: "Single Point of Failure",
        url: "https://learn.microsoft.com/en-us/azure/well-architected/reliability/",
        note: "تحديد المكونات التي يؤدي تعطلها إلى توقف النظام وتقييم Redundancy وFailover وHigh Availability.",
      },
      {
        id: "troubleshooting-11",
        title: "Message Queue Backlog",
        url: "https://www.rabbitmq.com/docs/monitoring",
        note: "تحليل معدل إنتاج الرسائل واستهلاكها ومراجعة Consumer Capacity وRetry Policies وDead Letter Queues.",
      },
      {
        id: "troubleshooting-12",
        title: "Event Processing Duplicates",
        url: "https://microservices.io/patterns/communication-style/idempotent-consumer.html",
        note: "معالجة تكرار الأحداث باستخدام Idempotency وDeduplication وآليات تسجيل الأحداث المعالجة.",
      },
      {
        id: "troubleshooting-13",
        title: "Caching Inconsistency",
        url: "https://redis.io/docs/latest/develop/",
        note: "مراجعة Cache Invalidation وTTL وCache Synchronization والتأكد من عدم تقديم بيانات قديمة.",
      },
      {
        id: "troubleshooting-14",
        title: "Authentication and Authorization Design Issues",
        url: "https://owasp.org/www-project-application-security-verification-standard/",
        note: "مراجعة Identity Management وAccess Control وToken Validation وتوزيع الصلاحيات بين الخدمات.",
      },
      {
        id: "troubleshooting-15",
        title: "Security Vulnerabilities Across Services",
        url: "https://owasp.org/www-project-top-ten/",
        note: "مراجعة حدود الثقة وواجهات الاتصال وإدارة الأسرار والتبعيات البرمجية وتطبيق Security Reviews.",
      },
      {
        id: "troubleshooting-16",
        title: "Kubernetes Service Connectivity Issues",
        url: "https://kubernetes.io/docs/tasks/debug/",
        note: "مراجعة Services وDNS وNetwork Policies وPod Health وService Endpoints لتحديد مصدر المشكلة.",
      },
      {
        id: "troubleshooting-17",
        title: "Container Resource Constraints",
        url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
        note: "مراجعة CPU وMemory Requests وLimits وتحليل حالات OOMKilled ومشكلات Resource Allocation.",
      },
      {
        id: "troubleshooting-18",
        title: "Deployment Compatibility Issues",
        url: "https://martinfowler.com/articles/continuousIntegration.html",
        note: "مراجعة توافق الإصدارات بين الخدمات وDatabase Schema وAPI Contracts وخطط Rollback.",
      },
      {
        id: "troubleshooting-19",
        title: "Legacy System Integration Problems",
        url: "https://martinfowler.com/articles/patterns-legacy-displacement/",
        note: "تحليل نقاط التكامل مع الأنظمة القديمة واستخدام Adapters وAnti-Corruption Layer عند الحاجة.",
      },
      {
        id: "troubleshooting-20",
        title: "Database Migration Failures",
        url: "https://www.postgresql.org/docs/current/ddl-alter.html",
        note: "مراجعة Schema Changes وMigration Scripts والتوافق بين إصدارات التطبيق وقاعدة البيانات.",
      },
      {
        id: "troubleshooting-21",
        title: "Poor System Observability",
        url: "https://opentelemetry.io/docs/",
        note: "تحديد فجوات Logs وMetrics وTraces وتحسين Correlation IDs وتوحيد Monitoring.",
      },
      {
        id: "troubleshooting-22",
        title: "High Cloud Infrastructure Costs",
        url: "https://www.finops.org/framework/",
        note: "تحليل استهلاك الموارد والتكاليف ومراجعة Overprovisioning وStorage وNetwork Usage.",
      },
      {
        id: "troubleshooting-23",
        title: "Cross-Service Transaction Failures",
        url: "https://microservices.io/patterns/data/saga.html",
        note: "مراجعة Distributed Transactions واستخدام Saga Pattern وCompensating Actions لإدارة العمليات متعددة الخدمات.",
      },
      {
        id: "troubleshooting-24",
        title: "API Version Compatibility Problems",
        url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
        note: "مراجعة API Versioning وBackward Compatibility وDeprecation Policies وتنسيق التغييرات بين الفرق.",
      },
      {
        id: "troubleshooting-25",
        title: "Architectural Coupling Between Modules",
        url: "https://martinfowler.com/articles/microservices.html",
        note: "تحليل الاعتماديات المتبادلة وإعادة تحديد Module Boundaries وتحسين Separation of Concerns.",
      },
      {
        id: "troubleshooting-26",
        title: "Disaster Recovery Plan Failure",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
        note: "مراجعة Backup Integrity وRecovery Procedures وRTO وRPO وتنفيذ اختبارات استعادة دورية.",
      },
      {
        id: "troubleshooting-27",
        title: "Performance Regression After Release",
        url: "https://grafana.com/docs/",
        note: "مقارنة مؤشرات الأداء قبل وبعد النشر وتحليل Distributed Traces وDatabase Queries والتغييرات البرمجية.",
      },
      {
        id: "troubleshooting-28",
        title: "Multi-Tenant Data Isolation Problems",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview",
        note: "مراجعة Tenant Isolation وData Access Policies وDatabase Boundaries لمنع اختلاط بيانات العملاء.",
      },
      {
        id: "troubleshooting-29",
        title: "Architecture Decision Conflicts",
        url: "https://adr.github.io/",
        note: "مراجعة Architecture Decision Records وتوثيق Trade-offs وإشراك أصحاب المصلحة للوصول إلى قرارات واضحة.",
      },
      {
        id: "troubleshooting-30",
        title: "System Architecture Not Meeting Business Requirements",
        url: "https://www.sei.cmu.edu/our-work/software-architecture/",
        note: "إعادة تقييم Quality Attributes وBusiness Constraints ومراجعة المعمارية مقابل متطلبات النظام الفعلية.",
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
          title: "مراجعة System Architecture Documentation",
          url: "https://c4model.com/",
          note: "مراجعة الرسومات المعمارية وفهم مكونات النظام والعلاقات بين الخدمات والأنظمة الخارجية.",
        },
        {
          id: "junior-day-2",
          title: "تحليل Code Structure",
          url: "https://refactoring.guru/",
          note: "مراجعة تنظيم الكود والطبقات والـ Modules والتأكد من اتباع مبادئ Separation of Concerns.",
        },
        {
          id: "junior-day-3",
          title: "مراجعة API Specifications",
          url: "https://swagger.io/specification/",
          note: "فحص REST APIs ومراجعة Endpoints وRequest Models وResponse Models والتأكد من توافقها مع التوثيق.",
        },
        {
          id: "junior-day-4",
          title: "مراجعة Database Schema",
          url: "https://www.postgresql.org/docs/",
          note: "فهم العلاقات بين الجداول ومراجعة Primary Keys وForeign Keys وIndexes.",
        },
        {
          id: "junior-day-5",
          title: "متابعة System Performance",
          url: "https://grafana.com/docs/",
          note: "مراجعة Dashboards ومؤشرات الأداء واستهلاك الموارد وملاحظة أي ارتفاع غير طبيعي.",
        },
        {
          id: "junior-day-6",
          title: "مراجعة Software Design Patterns",
          url: "https://refactoring.guru/design-patterns",
          note: "دراسة Design Patterns المستخدمة في المشروع وفهم أسباب اختيارها ومتى تكون مناسبة.",
        },
        {
          id: "junior-day-7",
          title: "مراجعة Service Dependencies",
          url: "https://microservices.io/",
          note: "تحديد الخدمات التي يعتمد عليها التطبيق وفهم طرق الاتصال وتبادل البيانات بينها.",
        },
        {
          id: "junior-day-8",
          title: "المشاركة في Code Review",
          url: "https://google.github.io/eng-practices/review/",
          note: "مراجعة التغييرات البرمجية مع الفريق والتأكد من الالتزام بالمعايير المعمارية المتفق عليها.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة Application Logs",
          url: "https://opentelemetry.io/docs/",
          note: "تحليل Logs وفهم الأخطاء المتكررة وتتبع المشكلات التي تؤثر على مكونات النظام.",
        },
        {
          id: "junior-day-10",
          title: "تحديث Technical Documentation",
          url: "https://www.writethedocs.org/",
          note: "تحديث توثيق المكونات والواجهات والاعتماديات والقرارات التقنية بعد تنفيذ التغييرات.",
        },
        {
          id: "junior-day-11",
          title: "متابعة Database Queries",
          url: "https://www.postgresql.org/docs/current/performance-tips.html",
          note: "مراجعة الاستعلامات وملاحظة المشكلات المتعلقة بالأداء والتنسيق مع فريق Backend.",
        },
        {
          id: "junior-day-12",
          title: "المشاركة في Architecture Meetings",
          url: "https://c4model.com/",
          note: "حضور الاجتماعات التقنية وفهم القرارات المعمارية ومناقشة البدائل مع أعضاء الفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "مراجعة Software Architecture Strategy",
          url: "https://www.sei.cmu.edu/our-work/software-architecture/",
          note: "مراجعة المعمارية الحالية والتأكد من توافقها مع أهداف العمل ومتطلبات الأداء والأمان وقابلية التوسع.",
        },
        {
          id: "senior-day-2",
          title: "قيادة Architecture Design Sessions",
          url: "https://c4model.com/",
          note: "قيادة جلسات تصميم الأنظمة وتحديد المكونات والحدود المعمارية والاعتماديات والبدائل التقنية.",
        },
        {
          id: "senior-day-3",
          title: "تقييم Architecture Trade-offs",
          url: "https://martinfowler.com/",
          note: "مقارنة الحلول المعمارية المختلفة بناءً على التكلفة والأداء والتعقيد وقابلية الصيانة والمخاطر.",
        },
        {
          id: "senior-day-4",
          title: "مراجعة Microservices Architecture",
          url: "https://microservices.io/",
          note: "تقييم حدود الخدمات وطرق الاتصال وإدارة البيانات والاعتماديات والتأكد من استقلالية المكونات.",
        },
        {
          id: "senior-day-5",
          title: "التنسيق مع Engineering Teams",
          url: "https://google.github.io/eng-practices/",
          note: "التنسيق مع فرق Backend وFrontend وDevOps وQA لتحويل القرارات المعمارية إلى متطلبات قابلة للتنفيذ.",
        },
        {
          id: "senior-day-6",
          title: "مراجعة System Scalability",
          url: "https://aws.amazon.com/architecture/",
          note: "تقييم قدرة النظام على التعامل مع نمو المستخدمين والبيانات والطلبات ووضع خطط التوسع.",
        },
        {
          id: "senior-day-7",
          title: "إدارة Architecture Decision Records",
          url: "https://adr.github.io/",
          note: "مراجعة وتوثيق القرارات المعمارية وتسجيل البدائل والنتائج والقيود والأسباب وراء كل قرار.",
        },
        {
          id: "senior-day-8",
          title: "مراجعة Security Architecture",
          url: "https://owasp.org/www-project-top-ten/",
          note: "تقييم التصميم الأمني ومراجعة Authentication وAuthorization وEncryption وحدود الثقة بين المكونات.",
        },
        {
          id: "senior-day-9",
          title: "تحليل Distributed Systems Performance",
          url: "https://opentelemetry.io/docs/",
          note: "تحليل Traces وMetrics لتحديد Bottlenecks ومشكلات التواصل بين الخدمات وتحسين زمن الاستجابة.",
        },
        {
          id: "senior-day-10",
          title: "مراجعة Cloud Infrastructure Architecture",
          url: "https://learn.microsoft.com/en-us/azure/well-architected/",
          note: "تقييم البنية السحابية من حيث Reliability وSecurity وPerformance وCost Optimization.",
        },
        {
          id: "senior-day-11",
          title: "قيادة Legacy Modernization",
          url: "https://martinfowler.com/articles/patterns-legacy-displacement/",
          note: "وضع خطة لتحديث الأنظمة القديمة وتحديد المكونات التي يجب إعادة تصميمها أو استبدالها تدريجيًا.",
        },
        {
          id: "senior-day-12",
          title: "مراجعة Database Architecture",
          url: "https://www.postgresql.org/docs/",
          note: "تقييم تصميم قواعد البيانات واستراتيجيات التوسع والنسخ الاحتياطي والاتساق وإدارة البيانات.",
        },
        {
          id: "senior-day-13",
          title: "إدارة Technical Debt",
          url: "https://martinfowler.com/bliki/TechnicalDebt.html",
          note: "تحديد الديون التقنية وتقييم تأثيرها على التطوير والصيانة والأداء ووضع خطة لمعالجتها.",
        },
        {
          id: "senior-day-14",
          title: "Architecture Governance",
          url: "https://www.opengroup.org/togaf",
          note: "متابعة الالتزام بالمعايير المعمارية ومراجعة التصميمات والتأكد من توافق المشروعات مع المبادئ المعتمدة.",
        },
        {
          id: "senior-day-15",
          title: "مراجعة High Availability & Disaster Recovery",
          url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
          note: "تقييم خطط استمرارية الخدمة والتعافي من الكوارث ومراجعة RTO وRPO واختبارات الاستعادة.",
        },
        {
          id: "senior-day-16",
          title: "قيادة Architecture Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "تحديد أولويات التطوير المعماري ووضع خارطة طريق مرتبطة بأهداف العمل والموارد والقيود التقنية.",
        },
        {
          id: "senior-day-17",
          title: "مراجعة System Integration Strategy",
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "تقييم طرق التكامل بين الأنظمة الداخلية والخارجية ومراجعة APIs وMessaging وIntegration Patterns.",
        },
        {
          id: "senior-day-18",
          title: "متابعة Architecture Quality Metrics",
          url: "https://www.sei.cmu.edu/our-work/software-architecture/",
          note: "متابعة مؤشرات Maintainability وReliability وPerformance وSecurity وقياس مدى تحقيق الأهداف المعمارية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Architecture Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي للبحث عن الأنماط المعمارية والتقنيات المناسبة ومقارنة الحلول قبل اتخاذ القرارات الهندسية.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Architecture Patterns",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن Architecture Patterns مثل Modular Monolith وMicroservices وEvent-Driven Architecture وServerless، ويقارن استخداماتها والقيود والمشكلات التي تعالجها. يرجع إلى المصادر الرسمية والأبحاث الهندسية للتحقق من المعلومات قبل اعتماد أي Pattern.",
            },
            {
              id: "ai-research-2",
              title: "Compare Technology Stacks",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لمقارنة Technology Stacks المختلفة بناءً على متطلبات المشروع، مثل اختيار Backend Framework وDatabase وMessage Broker وCloud Provider. يحدد معايير المقارنة مثل Performance وScalability وOperational Complexity وCost، ثم يتحقق من النتائج باستخدام الوثائق الرسمية وتجارب الفريق.",
            },
            {
              id: "ai-research-3",
              title: "Research Cloud Architecture Solutions",
              url: "https://aws.amazon.com/architecture/",
              note: "يستخدم AWS Architecture Center مع مساعدات AI مثل Amazon Q Developer لفهم Cloud Architecture Patterns والبحث عن حلول مناسبة للتوافر العالي والتوسع والتعافي من الكوارث. يقارن التصميم المقترح مع AWS Well-Architected Framework ومتطلبات المشروع الفعلية.",
            },
            {
              id: "ai-research-4",
              title: "Explore Architecture Documentation",
              url: "https://c4model.com/",
              note: "يستخدم Claude أو ChatGPT لتحليل متطلبات النظام وتحويلها إلى عناصر معمارية قابلة للتوثيق، مثل System Context وContainers وComponents وExternal Dependencies. يراجع المخططات الناتجة ويتأكد من أنها تمثل حدود النظام ومسؤوليات مكوناته بشكل صحيح.",
            },
            {
              id: "ai-research-5",
              title: "Research Security Architecture",
              url: "https://owasp.org/www-project-application-security-verification-standard/",
              note: "يستخدم ChatGPT وClaude لدراسة Security Patterns وThreat Modeling وZero Trust وAuthentication وAuthorization. يستعين بمراجع OWASP وNIST للتحقق من التوصيات وتحديد المخاطر التي يجب معالجتها في التصميم المعماري.",
            },
            {
              id: "ai-research-6",
              title: "Research System Integration Patterns",
              url: "https://www.enterpriseintegrationpatterns.com/",
              note: "يستخدم أدوات AI للبحث عن Integration Patterns المناسبة لربط الأنظمة، مثل API Gateway وMessage Queue وPublish-Subscribe وSaga Pattern وOutbox Pattern. يقيّم تأثير كل اختيار على Reliability وConsistency وFailure Handling.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Architecture Analysis",
          description:
            "استخدام AI لتحليل الأنظمة الحالية واكتشاف المشكلات المعمارية وتقييم الجودة والمخاطر والاعتماديات.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Existing System Architecture",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستخدم Claude Code لفحص ملفات المشروع والـ Modules والـ Services وملفات Configuration، وفهم طريقة اتصال المكونات ببعضها. يطلب منه إعداد ملخص للـ Architecture الحالية وتحديد نقاط الترابط الزائد والاعتماديات الحرجة، ثم يراجع النتائج مع الكود الفعلي.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Architecture Dependencies",
              url: "https://www.sonarsource.com/products/sonarqube/",
              note: "يستخدم SonarQube لتحليل جودة الكود والتعقيد والـ Code Smells، مع AI Assistant مثل Cursor أو Claude Code لفهم العلاقات بين Modules وServices. يحدد Circular Dependencies وTight Coupling والمكونات التي يصعب تغييرها، ويتحقق من النتائج باستخدام Dependency Analysis.",
            },
            {
              id: "ai-analysis-3",
              title: "Evaluate Architecture Trade-offs",
              url: "https://chatgpt.com/",
              note: "يعرض على ChatGPT البدائل المعمارية المتاحة لمشكلة محددة، مثل Database-per-Service مقابل Shared Database أو Synchronous مقابل Asynchronous Communication. يطلب مقارنة واضحة للتكلفة والأداء والتعقيد والمخاطر، ثم يتخذ القرار بناءً على قيود المشروع وليس على توصية AI وحدها.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze System Performance Bottlenecks",
              url: "https://grafana.com/docs/",
              note: "يستخدم Grafana وOpenTelemetry لجمع Metrics وTraces وLogs، ويمكنه الاستعانة بـ Grafana Assistant لتحليل المؤشرات المدعومة في بيئته. يستخدم AI للمساعدة في تفسير ارتفاع Latency أو Resource Consumption، ثم يتحقق من السبب باستخدام Distributed Tracing واختبارات الأداء.",
            },
            {
              id: "ai-analysis-5",
              title: "Review Architecture Security Risks",
              url: "https://www.threatmodelingmanifesto.org/",
              note: "يستخدم AI لمراجعة System Components وTrust Boundaries وData Flows والمساعدة في إعداد Threat Model. يحدد احتمالات مثل Unauthorized Access وData Exposure وPrivilege Escalation، ثم يراجع التهديدات وفقًا لمراجع OWASP ونتائج Security Testing.",
            },
            {
              id: "ai-analysis-6",
              title: "Assess Technical Debt",
              url: "https://martinfowler.com/bliki/TechnicalDebt.html",
              note: "يستخدم Claude Code أو ChatGPT لتحليل أجزاء النظام التي تعاني من تكرار الكود أو ضعف فصل المسؤوليات أو صعوبة الاختبار والتوسع. يربط المشكلات بتأثيرها على سرعة التطوير ومخاطر التغيير وتكلفة الصيانة، ثم يحدد أولويات المعالجة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Architecture Production",
          description:
            "استخدام AI لإنتاج وتطوير المخرجات المعمارية مثل Diagrams وArchitecture Decision Records وAPI Contracts وTechnical Specifications.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Architecture Diagrams",
              url: "https://mermaid.js.org/",
              note: "يستخدم ChatGPT أو Claude لتحويل وصف النظام إلى Mermaid Diagrams تشمل Flowcharts وSequence Diagrams وClass Diagrams وArchitecture Diagrams. يراجع العلاقات واتجاه تدفق البيانات وحدود الخدمات، ثم يضع الرسومات في التوثيق المعماري للمشروع.",
            },
            {
              id: "ai-production-2",
              title: "Create C4 Model Documentation",
              url: "https://structurizr.com/",
              note: "يستخدم Structurizr مع AI للمساعدة في إنشاء C4 Model يشمل System Context وContainer وComponent Diagrams. يحوّل وصف النظام إلى عناصر وعلاقات قابلة للمراجعة والتحديث، ويتأكد من اتساق الرسومات مع الكود والبنية الفعلية.",
            },
            {
              id: "ai-production-3",
              title: "Prepare Architecture Decision Records",
              url: "https://adr.github.io/",
              note: "يستخدم Claude أو ChatGPT لصياغة Architecture Decision Records تتضمن Context وDecision وAlternatives وConsequences. يوثق قرارات مثل اختيار Database أو Communication Protocol أو Deployment Architecture، ثم يراجعها مع أصحاب القرار قبل اعتمادها.",
            },
            {
              id: "ai-production-4",
              title: "Design API Contracts",
              url: "https://swagger.io/specification/",
              note: "يستخدم AI للمساعدة في تحويل متطلبات التكامل إلى OpenAPI Specifications، تشمل Endpoints وSchemas وAuthentication وError Responses. يراجع العقود باستخدام Swagger Editor ويتأكد من توافقها مع احتياجات الأنظمة المستهلكة للـ APIs.",
            },
            {
              id: "ai-production-5",
              title: "Generate Infrastructure Architecture Drafts",
              url: "https://developer.hashicorp.com/terraform",
              note: "يستخدم Amazon Q Developer أو Claude Code للمساعدة في إنشاء مسودات Terraform وInfrastructure as Code بناءً على التصميم المعماري. يراجع Modules وNetworking وIAM Policies وResource Dependencies ويختبر التغييرات باستخدام Terraform Plan قبل تطبيقها.",
            },
            {
              id: "ai-production-6",
              title: "Prepare Architecture Specifications",
              url: "https://www.atlassian.com/software/confluence",
              note: "يستخدم ChatGPT أو Claude لتحويل المتطلبات الوظيفية وغير الوظيفية إلى Architecture Specifications تشمل Components وInterfaces وData Flows وSecurity Requirements وScalability Constraints. ينظم المستندات في Confluence ويربطها بالقرارات والمهام الهندسية.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Architecture Automation",
          description:
            "ربط أدوات AI بمنصات التطوير والتوثيق والمراقبة لأتمتة مراجعات المعمارية وتحديث الوثائق ومتابعة التغييرات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Architecture Documentation Updates",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط GitHub مع أدوات AI والتوثيق، بحيث يؤدي فتح Pull Request أو تغيير ملفات Architecture إلى تشغيل Workflow يجمع التغييرات ويرسلها إلى نموذج AI لإعداد ملخص للتأثير المعماري. يراجع المهندس الملخص قبل تحديث الوثائق.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Architecture Code Reviews",
              url: "https://www.coderabbit.ai/",
              note: "يستخدم CodeRabbit لمراجعة Pull Requests واكتشاف مشكلات الكود والاعتماديات والتغييرات التي قد تؤثر على جودة التصميم. يضيف قواعد مراجعة خاصة بالمشروع، ويتأكد من أن الملاحظات المعمارية المهمة تتم مراجعتها بواسطة Software Architect.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Architecture Quality Checks",
              url: "https://www.sonarsource.com/products/sonarqube/",
              note: "يربط SonarQube مع CI/CD Pipeline لفحص Code Quality وMaintainability وSecurity Issues عند كل تغيير. يستخدم AI لتفسير النتائج واقتراح خطوات المعالجة، مع وضع Quality Gates تمنع تمرير التغييرات التي تخالف معايير المشروع.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Infrastructure Review",
              url: "https://www.checkov.io/",
              note: "يستخدم Checkov داخل CI/CD لفحص Terraform وCloudFormation وKubernetes Configurations واكتشاف أخطاء الإعدادات الأمنية والممارسات غير الآمنة. يمكن استخدام AI لشرح نتائج الفحص واقتراح تعديلات، ثم يتم التحقق منها قبل دمج التغييرات.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Architecture Monitoring",
              url: "https://opentelemetry.io/docs/",
              note: "يربط OpenTelemetry مع Grafana أو منصة Observability لجمع Metrics وTraces وLogs من الخدمات. يستخدم قدرات AI المتاحة في منصة المراقبة للمساعدة في اكتشاف Anomalies وتحليل الحوادث، ثم يربط النتائج بالمكونات والاعتماديات المعمارية.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Architecture Knowledge Workflows",
              url: "https://www.langchain.com/",
              note: "يستخدم LangChain لبناء Workflow يسترجع Architecture Documentation وADRs وAPI Specifications من مصادر المشروع، ويتيح للفريق طرح أسئلة عليها. يطبق Retrieval-Augmented Generation مع إظهار المصادر المسترجعة حتى لا يعتمد الفريق على إجابات غير موثقة.",
            },
          ],
        },

        appBuilder: {
          title: "AI Architecture & System Design Builders",
          description:
            "استخدام منصات وأدوات AI لبناء نماذج معمارية وأنظمة تجريبية وInfrastructure Definitions وArchitecture Documentation تساعد في اختبار التصميم قبل التنفيذ الفعلي.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build C4 Architecture Models",
              url: "https://structurizr.com/",
              note: "يستخدم Structurizr DSL مع ChatGPT أو Claude لإنشاء نماذج C4 للنظام، وتحديد Software Systems وContainers وComponents والعلاقات بينها. يحول التصميم إلى نموذج قابل للتعديل وإعادة الاستخدام بدل الاعتماد على رسومات منفصلة يصعب تحديثها.",
            },
            {
              id: "ai-builder-2",
              title: "Build Architecture Diagrams with AI",
              url: "https://www.eraser.io/",
              note: "يستخدم Eraser AI لإنشاء Architecture Diagrams وCloud Architecture Diagrams وData Flow Diagrams انطلاقًا من وصف نصي. يراجع توزيع المكونات والاتصالات وحدود المسؤوليات ويعدل الرسم حتى يعكس التصميم المعتمد.",
            },
            {
              id: "ai-builder-3",
              title: "Build Cloud Architecture Prototypes",
              url: "https://aws.amazon.com/q/developer/",
              note: "يستخدم Amazon Q Developer للمساعدة في تصميم حلول AWS وإنشاء أو تعديل Infrastructure Code باستخدام أدوات AWS المدعومة. يبني Prototype للبنية السحابية ويحدد الخدمات المطلوبة وشبكات الاتصال والصلاحيات والتكلفة المتوقعة قبل اعتماد التصميم.",
            },
            {
              id: "ai-builder-4",
              title: "Build Infrastructure as Code Models",
              url: "https://www.pulumi.com/",
              note: "يستخدم Pulumi مع Claude Code أو Cursor لإنشاء Infrastructure as Code بلغات مثل TypeScript وPython وGo. يبني نماذج للشبكات والخدمات وقواعد البيانات والبيئات المختلفة، ثم يراجع الناتج باستخدام Preview وPolicy Checks قبل النشر.",
            },
            {
              id: "ai-builder-5",
              title: "Build Architecture Documentation Portals",
              url: "https://backstage.io/",
              note: "يستخدم Backstage لبناء Internal Developer Portal يجمع معلومات الخدمات والفرق والـ APIs والـ Dependencies والـ Documentation. يستعين بـ AI في إنشاء أو تحديث وصف الخدمات وملفات Catalog، مع ربط البيانات بمصادرها الفعلية داخل مستودعات الكود.",
            },
            {
              id: "ai-builder-6",
              title: "Build Database Architecture Models",
              url: "https://dbdiagram.io/",
              note: "يستخدم dbdiagram.io مع ChatGPT لإنشاء ER Diagrams من وصف المتطلبات أو SQL Schema. يحدد Entities وRelationships وPrimary Keys وForeign Keys، ثم يراجع Normalization وData Integrity ويتأكد من توافق التصميم مع طبيعة البيانات والاستعلامات المتوقعة.",
            },
            {
              id: "ai-builder-7",
              title: "Build Distributed System Prototypes",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent أو Claude Code لبناء Prototype يوضح طريقة تفاعل مجموعة من الخدمات، مثل API Gateway وBackend Services وMessage Broker وDatabase. يستخدم النموذج لاختبار تدفق البيانات وسيناريوهات الفشل، ولا يعتبر Prototype بديلًا عن Production Architecture.",
            },
            {
              id: "ai-builder-8",
              title: "Build Architecture Governance Policies",
              url: "https://www.openpolicyagent.org/",
              note: "يستخدم Open Policy Agent مع AI للمساعدة في كتابة Rego Policies التي تفرض قواعد معمارية وأمنية على Infrastructure وKubernetes وDeployment Configurations. يختبر السياسات على أمثلة فعلية ويحدد الاستثناءات قبل تطبيقها على بيئات الإنتاج.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent - Software Architecture Execution",
          description:
            "توكيل AI Coding Agent بمهام معمارية متعددة الخطوات، مع منحه صلاحيات محددة لفحص الكود والملفات والأدوات وإنتاج مخرجات قابلة للمراجعة.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Analyze Complete Software Architecture",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يشغّل Claude Code داخل Repository المشروع ويطلب منه فحص الملفات والـ Modules والـ Services وConfiguration وDependencies. ينتج Architecture Overview يوضح المكونات ومسؤولياتها وتدفق البيانات ونقاط الترابط، مع الإشارة إلى الملفات التي استند إليها في تحليله.",
            },
            {
              id: "ai-agent-single-2",
              title: "Generate Architecture Impact Analysis",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor Agent لفحص تغيير معماري مقترح، مثل إضافة Service جديدة أو استبدال Database أو تغيير API Contract. يبحث عن المكونات المتأثرة والـ Dependencies والاختبارات المطلوبة ويقدم Impact Analysis قبل بدء التنفيذ.",
            },
            {
              id: "ai-agent-single-3",
              title: "Refactor System Modules",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يكلف Claude Code بإعادة تنظيم Module يعاني من Tight Coupling أو ضعف Separation of Concerns. يحدد حدود التعديل ويطلب منه تنفيذ Refactoring تدريجي مع الحفاظ على السلوك الحالي وتشغيل Unit Tests وIntegration Tests بعد كل مرحلة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Generate Architecture Documentation",
              url: "https://docs.github.com/en/copilot",
              note: "يستخدم GitHub Copilot أو Claude Code لفحص الكود وإنشاء أو تحديث Architecture Documentation وC4 Descriptions وADRs. يربط كل معلومة بملفات المشروع أو القرارات المعتمدة، ويتأكد من عدم توثيق تصميم غير موجود فعليًا.",
            },
            {
              id: "ai-agent-single-5",
              title: "Implement Architecture Constraints",
              url: "https://www.archunit.org/",
              note: "يكلف AI Agent بإنشاء Architecture Tests باستخدام ArchUnit أو أدوات مشابهة لفرض قواعد مثل منع اعتماد طبقة Presentation على Infrastructure مباشرة أو منع Circular Dependencies. يشغل الاختبارات على المشروع ويتأكد من اكتشاف أي مخالفة للقواعد المعمارية.",
            },
            {
              id: "ai-agent-single-6",
              title: "Review Architecture Changes Before Merge",
              url: "https://docs.github.com/en/copilot",
              note: "يستخدم Coding Agent لمراجعة Pull Request من منظور معماري، ويفحص التوافق مع Architecture Decision Records والـ API Contracts والـ Security Constraints. يخرج بقائمة مخاطر وملاحظات مرتبطة بالتغييرات، بينما يحتفظ الـ Software Architect بقرار الموافقة النهائي.",
            },
            {
              id: "ai-agent-single-7",
              title: "Prepare Architecture Migration Plan",
              url: "https://martinfowler.com/articles/patterns-legacy-displacement/",
              note: "يكلف AI Agent بتحليل Legacy Module وتجهيز خطة Migration تدريجية، تشمل المكونات الحالية والبديلة والاعتماديات ومراحل الانتقال والاختبارات وخطة Rollback. يراجع المهندس الخطة ويتأكد من إمكانية تنفيذها دون تعطيل الأنظمة الحالية.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Software Architecture Team",
          description:
            "فريق من AI Agents يتعاون على تحليل النظام وتصميم الحلول وتقييم المخاطر وتنفيذ المخرجات، مع وجود Supervisor Agent ينسق العمل ويجمع النتائج للمراجعة البشرية.",
          agents: {
            researchAgent: {
              title: "Architecture Research Agent",
              description:
                "مسؤول عن جمع المعلومات والبحث عن الأنماط والتقنيات والحلول المعمارية المناسبة.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research Architecture Alternatives",
                  url: "https://www.perplexity.ai/",
                  note: "يستقبل متطلبات النظام من Supervisor Agent ويبحث عن Architecture Patterns المناسبة، ويقارن Modular Monolith وMicroservices وEvent-Driven Architecture وغيرها. يجمع المراجع الرسمية والتجارب الهندسية ويقدم تقريرًا بالبدائل والمزايا والقيود.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Technology Compatibility",
                  url: "https://chatgpt.com/",
                  note: "يبحث عن توافق التقنيات المقترحة، مثل Backend Framework وDatabase وMessage Broker وCloud Services. يراجع الإصدارات المدعومة والـ Integration Capabilities والقيود التشغيلية، ثم يقدم نتائج البحث إلى Analysis Agent.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Security and Compliance Requirements",
                  url: "https://owasp.org/",
                  note: "يجمع المتطلبات والممارسات الأمنية المتعلقة بالنظام، ويبحث في OWASP وNIST عن الضوابط المناسبة للـ Authentication وAuthorization وEncryption وData Protection. يقدم مصادر واضحة حتى يتمكن Analysis Agent من تقييم المخاطر.",
                },
              ],
            },

            analysisAgent: {
              title: "Architecture Analysis Agent",
              description:
                "مسؤول عن تحليل متطلبات النظام والبدائل والاعتماديات والمخاطر واختيار التصميم الأنسب.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze System Requirements",
                  url: "https://chatgpt.com/",
                  note: "يستقبل Functional Requirements وNon-Functional Requirements ونتائج Research Agent، ويحولها إلى Architecture Constraints مثل Availability وLatency وScalability وSecurity وMaintainability. يحدد التعارضات بين المتطلبات ويطلب توضيح النقاط غير المحسومة.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Evaluate Architecture Trade-offs",
                  url: "https://www.cursor.com/",
                  note: "يحلل البدائل المعمارية ويقارنها وفقًا لمعايير موحدة تشمل Performance وCost وComplexity وOperational Risk وTeam Capabilities. يخرج بتوصية مبررة ويحدد الافتراضات التي تعتمد عليها، دون اتخاذ القرار النهائي منفردًا.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Identify Architecture Risks",
                  url: "https://www.threatmodelingmanifesto.org/",
                  note: "يفحص التصميم المقترح ويحدد Single Points of Failure وTight Coupling وData Consistency Risks وSecurity Threats وScalability Bottlenecks. يرتب المخاطر حسب Impact وLikelihood ويجهزها للمراجعة مع Supervisor Agent.",
                },
              ],
            },

            executionAgent: {
              title: "Architecture Execution Agent",
              description:
                "مسؤول عن تحويل التصميم المعتمد إلى مخرجات هندسية قابلة للاستخدام، مثل Diagrams وADRs وInfrastructure Code وArchitecture Tests.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate Architecture Diagrams",
                  url: "https://mermaid.js.org/",
                  note: "يستقبل التصميم المعتمد من Analysis Agent وينشئ Mermaid Diagrams توضح System Context وService Interactions وData Flows وDeployment Structure. يتحقق من تطابق الرسومات مع المكونات والقرارات المعتمدة قبل تسليمها إلى Supervisor Agent.",
                },
                {
                  id: "multi-execution-2",
                  title: "Create Architecture Decision Records",
                  url: "https://adr.github.io/",
                  note: "يحول القرارات التي تم اعتمادها إلى ADRs منظمة تتضمن Context وDecision وAlternatives وConsequences. يضيف روابط للمراجع والرسومات المرتبطة بالقرار حتى يستطيع الفريق الرجوع إليها لاحقًا.",
                },
                {
                  id: "multi-execution-3",
                  title: "Generate Infrastructure and Architecture Tests",
                  url: "https://developer.hashicorp.com/terraform",
                  note: "ينشئ مسودات Terraform وArchitecture Tests بناءً على التصميم المعتمد، ويشغل الفحوصات المتاحة مثل Terraform Validate وPolicy Checks واختبارات Architecture Constraints. لا يطبق تغييرات Infrastructure على Production دون موافقة بشرية صريحة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Architecture Supervisor Agent",
              description:
                "ينسق بين Research وAnalysis وExecution Agents، ويراجع اكتمال المخرجات واتساقها مع متطلبات المشروع قبل عرضها على Software Architect.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Architecture Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لإدارة Workflow بين Research Agent وAnalysis Agent وExecution Agent. يحدد ترتيب المهام والبيانات التي تنتقل بين الوكلاء، ويتأكد من انتهاء كل مرحلة قبل السماح ببدء المرحلة التالية.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Validate Architecture Recommendations",
                  url: "https://www.langchain.com/langgraph",
                  note: "يجمع نتائج البحث والتحليل ويقارن التوصيات مع متطلبات النظام والقيود المعتمدة. يطلب إعادة التحليل إذا ظهرت تناقضات بين التصميم المقترح والمراجع أو إذا لم يتم التعامل مع مخاطر أساسية.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review Architecture Deliverables",
                  url: "https://c4model.com/",
                  note: "يراجع Architecture Diagrams وADRs وInfrastructure Code وArchitecture Tests ويتأكد من اتساقها مع بعضها. ينتج تقريرًا يوضح المخرجات المكتملة والملاحظات والمخاطر والنقاط التي تحتاج قرارًا من Software Architect.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final Architecture Proposal",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يجمع نتائج الوكلاء في Architecture Proposal يشمل Problem Statement وProposed Architecture وAlternatives وTrade-offs وSecurity Considerations وImplementation Roadmap. يعرض المقترح على Software Architect لمراجعته واعتماد القرار النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية للتخصص
     * ----------------------------------------------------- */

    skills: [
      "Software Architecture Design",
      "System Design",
      "High-Level Design (HLD)",
      "Low-Level Design (LLD)",
      "Architecture Patterns",
      "Monolithic Architecture",
      "Microservices Architecture",
      "Event-Driven Architecture",
      "Serverless Architecture",
      "Distributed Systems",
      "Domain-Driven Design (DDD)",
      "Clean Architecture",
      "Hexagonal Architecture",
      "Layered Architecture",
      "Service-Oriented Architecture (SOA)",
      "Object-Oriented Design",
      "SOLID Principles",
      "Design Patterns",
      "RESTful API Design",
      "GraphQL Architecture",
      "API Gateway Design",
      "Database Architecture",
      "Database Modeling",
      "SQL & NoSQL Databases",
      "Database Scaling",
      "Data Consistency",
      "Caching Strategies",
      "Message Queues",
      "Event Streaming",
      "System Integration",
      "Cloud Architecture",
      "Cloud-Native Architecture",
      "AWS Architecture",
      "Microsoft Azure Architecture",
      "Google Cloud Architecture",
      "Containerization",
      "Docker",
      "Kubernetes",
      "Infrastructure as Code",
      "CI/CD Architecture",
      "Scalability & Performance",
      "High Availability",
      "Fault Tolerance",
      "Disaster Recovery",
      "Security Architecture",
      "Identity & Access Management",
      "Application Security",
      "Observability",
      "Logging & Monitoring",
      "System Reliability",
      "Architecture Documentation",
      "C4 Model",
      "Architecture Decision Records (ADRs)",
      "Technical Debt Management",
      "Legacy System Modernization",
      "Architecture Governance",
      "Non-Functional Requirements",
      "Performance Optimization",
      "Cost Optimization",
      "Technical Leadership",
      "Cross-Team Collaboration",
      "Problem Solving",
      "Strategic Thinking",
      "Technical Communication",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Software Architect
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "هندسة البرمجيات والتطوير / هندسة معمارية البرمجيات",

      level: "الدور الوظيفي",

      title: "Software Architect",

      arabicTitle: "مهندس معماري برمجيات",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع المعمارية والأدوات والمشروعات العملية والمشكلات والحلول والمهارات المهنية لفهم كيفية تصميم وبناء أنظمة برمجية قابلة للتوسع والصيانة وآمنة وموثوقة.",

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
        "يتولى تصميم الهيكل المعماري للأنظمة والتطبيقات البرمجية وتحديد المكونات الرئيسية والعلاقات بينها والتقنيات المناسبة لبنائها. يضع المعايير والقرارات التقنية التي تضمن قابلية التوسع والأداء والأمان والموثوقية وسهولة الصيانة، ويعمل بالتعاون مع فرق التطوير والبنية التحتية والأمن وإدارة المنتجات لتحويل متطلبات العمل إلى حلول تقنية قابلة للتنفيذ.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تصميم Software Architecture وتحديد مكونات الأنظمة والعلاقات بينها",

        "اختيار Architecture Patterns المناسبة لطبيعة المشروع",

        "تصميم Microservices وDistributed Systems",

        "تطبيق Domain-Driven Design وClean Architecture",

        "تصميم REST APIs وGraphQL وآليات التكامل بين الأنظمة",

        "تصميم Database Architecture وإدارة البيانات",

        "تحسين Scalability وPerformance وHigh Availability",

        "تصميم Cloud-Native Architecture والبنية السحابية",

        "تطبيق Security Architecture وFault Tolerance",

        "إدارة Architecture Documentation وArchitecture Decision Records",

        "تقييم الأنظمة القديمة ووضع خطط Legacy Modernization",

        "إدارة Technical Debt والحوكمة المعمارية",

        "التعاون مع فرق التطوير وDevOps وQA والأمن السيبراني",

        "وضع Architecture Roadmap وربط القرارات التقنية بأهداف العمل",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومهارات أساسية، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Software Architecture وSystem Design وDistributed Systems وCloud Computing.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Software Architect",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس معمارية البرمجيات حسب مستوى الخبرة، بداية من فهم الأنظمة ومراجعة التصميمات وحتى قيادة القرارات المعمارية والاستراتيجية التقنية.",

      junior: "Junior Software Architect",

      senior: "Senior Software Architect",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة المعمارية والأدوات والتطبيقات العملية والمشكلات والحلول والمهارات وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Software Engineering & Development / Software Architecture",

      level: "ROLE PROFILE",

      title: "Software Architect",

      arabicTitle: "Software Architecture Engineer",

      intro:
        "A professional resource library covering learning materials, architecture references, technical tools, practical projects, troubleshooting guides, and essential skills for designing scalable, maintainable, secure, and reliable software systems.",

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
        "Designs the architectural structure of software systems and applications, defining major components, their relationships, and the technologies used to build them. Establishes technical standards and architectural decisions that support scalability, performance, security, reliability, and maintainability while collaborating with development, infrastructure, security, and product teams to translate business requirements into practical technical solutions.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Software architecture design and system component definition",

        "Selecting appropriate architecture patterns",

        "Microservices and distributed systems design",

        "Domain-Driven Design and Clean Architecture",

        "REST API, GraphQL, and system integration design",

        "Database architecture and data management",

        "Scalability, performance, and high availability",

        "Cloud-native architecture and cloud infrastructure",

        "Security architecture and fault tolerance",

        "Architecture documentation and Architecture Decision Records",

        "Legacy system assessment and modernization",

        "Technical debt management and architecture governance",

        "Collaboration with development, DevOps, QA, and security teams",

        "Architecture roadmaps and business-aligned technical decisions",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, essential skills, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering Software Architecture, System Design, Distributed Systems, and Cloud Computing.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Software Architect",

      dayIntro:
        "Explore the daily responsibilities of a Software Architect at different experience levels, from understanding systems and reviewing designs to leading architectural decisions and technical strategy.",

      junior: "Junior Software Architect",

      senior: "Senior Software Architect",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines architectural knowledge, professional tools, practical projects, troubleshooting, essential skills, and daily work examples in one place.",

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
      "[Software Architect] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-software-architect",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Software Architect] Failed to register profile.");

    return;
  }

  console.info("[Software Architect] Profile registered successfully.");
})();
