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

    tools: [
      {
        id: "tool-1",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "محرر أكواد لتطوير التطبيقات ومراجعة الملفات البرمجية والعمل مع لغات وتقنيات متعددة.",
      },

      {
        id: "tool-2",
        title: "IntelliJ IDEA",
        url: "https://www.jetbrains.com/idea/",
        note: "بيئة تطوير متكاملة لبناء تطبيقات Java وتحليل الكود وإدارة المشروعات البرمجية.",
      },

      {
        id: "tool-3",
        title: "JetBrains Rider",
        url: "https://www.jetbrains.com/rider/",
        note: "بيئة تطوير متكاملة لتطبيقات .NET وC# وتحليل بنية المشروعات.",
      },

      {
        id: "tool-4",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الكود ومتابعة التغييرات والتعاون بين فرق تطوير البرمجيات.",
      },

      {
        id: "tool-5",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة المشروعات البرمجية وإدارة Pull Requests ومراجعة الأكواد والتعاون الهندسي.",
      },

      {
        id: "tool-6",
        title: "GitLab",
        url: "https://about.gitlab.com/",
        note: "إدارة مستودعات الكود وعمليات CI/CD والتعاون في تطوير الأنظمة.",
      },

      {
        id: "tool-7",
        title: "PlantUML",
        url: "https://plantuml.com/",
        note: "إنشاء مخططات UML لتوثيق تصميم الأنظمة والعلاقات بين المكونات.",
      },

      {
        id: "tool-8",
        title: "Draw.io",
        url: "https://www.drawio.com/",
        note: "تصميم Architecture Diagrams ومخططات تدفق البيانات والأنظمة.",
      },

      {
        id: "tool-9",
        title: "Structurizr",
        url: "https://structurizr.com/",
        note: "إنشاء وتوثيق Software Architecture باستخدام C4 Model.",
      },

      {
        id: "tool-10",
        title: "Mermaid",
        url: "https://mermaid.js.org/",
        note: "إنشاء مخططات Architecture وSequence وFlowcharts باستخدام النصوص والأكواد.",
      },

      {
        id: "tool-11",
        title: "Enterprise Architect",
        url: "https://sparxsystems.com/products/ea/",
        note: "نمذجة الأنظمة وإعداد UML Diagrams وتوثيق التصميم المعماري للمؤسسات.",
      },

      {
        id: "tool-12",
        title: "Visual Paradigm",
        url: "https://www.visual-paradigm.com/",
        note: "تصميم UML وBPMN ومخططات Architecture وتحليل الأنظمة.",
      },

      {
        id: "tool-13",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "تصميم واختبار وتوثيق APIs والتحقق من التكامل بين الخدمات.",
      },

      {
        id: "tool-14",
        title: "Swagger / OpenAPI",
        url: "https://swagger.io/",
        note: "تصميم وتوثيق واختبار REST APIs باستخدام OpenAPI Specification.",
      },

      {
        id: "tool-15",
        title: "Stoplight",
        url: "https://stoplight.io/",
        note: "تصميم APIs وإدارة المواصفات والتوثيق والتعاون بين فرق التطوير.",
      },

      {
        id: "tool-16",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "إنشاء وإدارة الحاويات لتشغيل التطبيقات وبيئات التطوير بصورة موحدة.",
      },

      {
        id: "tool-17",
        title: "Kubernetes",
        url: "https://kubernetes.io/",
        note: "إدارة ونشر وتوسيع التطبيقات المبنية على الحاويات.",
      },

      {
        id: "tool-18",
        title: "Terraform",
        url: "https://developer.hashicorp.com/terraform",
        note: "إدارة البنية التحتية باستخدام Infrastructure as Code.",
      },

      {
        id: "tool-19",
        title: "AWS Architecture Center",
        url: "https://aws.amazon.com/architecture/",
        note: "الوصول إلى التصميمات المرجعية وأفضل ممارسات بناء الأنظمة على AWS.",
      },

      {
        id: "tool-20",
        title: "AWS Well-Architected Tool",
        url: "https://aws.amazon.com/well-architected-tool/",
        note: "تقييم الأحمال والتصميمات السحابية وفق مبادئ AWS Well-Architected Framework.",
      },

      {
        id: "tool-21",
        title: "Microsoft Azure Architecture Center",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "استكشاف الأنماط المعمارية والتصميمات المرجعية لحلول Azure.",
      },

      {
        id: "tool-22",
        title: "Google Cloud Architecture Center",
        url: "https://cloud.google.com/architecture",
        note: "استكشاف أفضل الممارسات والتصميمات المرجعية لبناء الحلول باستخدام Google Cloud.",
      },

      {
        id: "tool-23",
        title: "Apache Kafka",
        url: "https://kafka.apache.org/",
        note: "منصة Event Streaming لبناء الأنظمة المعتمدة على تدفق الأحداث والبيانات.",
      },

      {
        id: "tool-24",
        title: "RabbitMQ",
        url: "https://www.rabbitmq.com/",
        note: "إدارة الرسائل والتواصل غير المتزامن بين الخدمات والتطبيقات.",
      },

      {
        id: "tool-25",
        title: "Redis",
        url: "https://redis.io/",
        note: "التخزين المؤقت وإدارة البيانات السريعة وتحسين أداء التطبيقات.",
      },

      {
        id: "tool-26",
        title: "PostgreSQL",
        url: "https://www.postgresql.org/",
        note: "إدارة قواعد البيانات العلائقية وتصميم الجداول والعلاقات والاستعلامات.",
      },

      {
        id: "tool-27",
        title: "MongoDB",
        url: "https://www.mongodb.com/",
        note: "إدارة قواعد البيانات الوثائقية وتصميم حلول تخزين البيانات غير العلائقية.",
      },

      {
        id: "tool-28",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "الاتصال بقواعد البيانات وإدارة الجداول والاستعلامات ومراجعة البيانات.",
      },

      {
        id: "tool-29",
        title: "Prometheus",
        url: "https://prometheus.io/",
        note: "جمع ومراقبة مؤشرات أداء الأنظمة والخدمات والبنية التحتية.",
      },

      {
        id: "tool-30",
        title: "Grafana",
        url: "https://grafana.com/",
        note: "إنشاء لوحات مراقبة لمؤشرات الأداء وصحة الأنظمة والخدمات.",
      },

      {
        id: "tool-31",
        title: "OpenTelemetry",
        url: "https://opentelemetry.io/",
        note: "جمع وتصدير بيانات Observability مثل Logs وMetrics وDistributed Traces.",
      },

      {
        id: "tool-32",
        title: "Jaeger",
        url: "https://www.jaegertracing.io/",
        note: "تحليل وتتبع الطلبات بين الخدمات داخل الأنظمة الموزعة.",
      },

      {
        id: "tool-33",
        title: "SonarQube",
        url: "https://www.sonarsource.com/products/sonarqube/",
        note: "تحليل جودة الكود واكتشاف المشكلات التقنية والبرمجية ومخاطر الصيانة.",
      },

      {
        id: "tool-34",
        title: "OWASP ZAP",
        url: "https://www.zaproxy.org/",
        note: "فحص أمان تطبيقات الويب واكتشاف بعض الثغرات والمشكلات الأمنية.",
      },

      {
        id: "tool-35",
        title: "Keycloak",
        url: "https://www.keycloak.org/",
        note: "إدارة الهوية والمصادقة والصلاحيات وتكامل أنظمة تسجيل الدخول.",
      },

      {
        id: "tool-36",
        title: "Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة المهام والمشروعات التقنية ومتابعة متطلبات التصميم والتنفيذ.",
      },

      {
        id: "tool-37",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "توثيق القرارات المعمارية والمتطلبات التقنية والمخططات والمواصفات.",
      },

      {
        id: "tool-38",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم التوثيق التقني وملاحظات التصميم والمعرفة الهندسية.",
      },

      {
        id: "tool-39",
        title: "Backstage",
        url: "https://backstage.io/",
        note: "إنشاء Developer Portal مركزي لإدارة الخدمات والمكونات البرمجية والتوثيق.",
      },

      {
        id: "tool-40",
        title: "Argo CD",
        url: "https://argo-cd.readthedocs.io/",
        note: "إدارة عمليات النشر المستمر للتطبيقات على Kubernetes باستخدام GitOps.",
      },

      {
        id: "tool-41",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "أتمتة عمليات الاختبار والبناء والنشر ضمن CI/CD Pipelines.",
      },

      {
        id: "tool-42",
        title: "Jenkins",
        url: "https://www.jenkins.io/",
        note: "أتمتة عمليات بناء واختبار ونشر التطبيقات البرمجية.",
      },

      {
        id: "tool-43",
        title: "C4 Model",
        url: "https://c4model.com/",
        note: "استخدام نموذج C4 لتصوير وتوثيق معمارية البرمجيات بمستويات مختلفة.",
      },

      {
        id: "tool-44",
        title: "Structurizr DSL",
        url: "https://docs.structurizr.com/dsl",
        note: "إنشاء نماذج ومخططات Software Architecture باستخدام لغة وصفية.",
      },

      {
        id: "tool-45",
        title: "K6",
        url: "https://grafana.com/docs/k6/latest/",
        note: "اختبار أداء الأنظمة وقياس قدرتها على التعامل مع أحمال المستخدمين.",
      },

      {
        id: "tool-46",
        title: "Apache JMeter",
        url: "https://jmeter.apache.org/",
        note: "اختبار أداء التطبيقات والخدمات وواجهات APIs تحت أحمال مختلفة.",
      },
    ],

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
