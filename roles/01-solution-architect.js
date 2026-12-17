(() => {
  "use strict";

  /* =========================================================
   * 1. Solution Architect DATA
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
          title: "AWS",
          url: "https://www.youtube.com/@amazonwebservices",
          note: "شروحات معمارية الأنظمة السحابية وتصميم الحلول باستخدام AWS وCloud Architecture.",
        },
        {
          id: "source-yt-2",
          title: "Microsoft Azure",
          url: "https://www.youtube.com/@MicrosoftAzure",
          note: "تعلم Cloud Architecture وتصميم الحلول المؤسسية باستخدام Microsoft Azure.",
        },
        {
          id: "source-yt-3",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@googlecloudtech",
          note: "شروحات Cloud Architecture وDistributed Systems وCloud Infrastructure.",
        },
        {
          id: "source-yt-4",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شرح Enterprise Architecture وMicroservices وAI وCloud Computing والتقنيات المؤسسية.",
        },
        {
          id: "source-yt-5",
          title: "ByteByteGo",
          url: "https://www.youtube.com/@ByteByteGo",
          note: "شرح System Design وDistributed Systems وSoftware Architecture باستخدام الرسومات والأمثلة العملية.",
        },
        {
          id: "source-yt-6",
          title: "GOTO Conferences",
          url: "https://www.youtube.com/@GOTO-",
          note: "محاضرات متقدمة حول Software Architecture وArchitecture Patterns وEngineering Practices.",
        },
        {
          id: "source-yt-7",
          title: "Martin Fowler",
          url: "https://martinfowler.com/",
          note: "مقالات ومراجع متخصصة في Software Architecture وEnterprise Design وRefactoring.",
        },
        {
          id: "source-yt-8",
          title: "InfoQ",
          url: "https://www.youtube.com/@InfoQ",
          note: "مؤتمرات ومناقشات حول Software Architecture وCloud Native وSystem Design.",
        },
        {
          id: "source-yt-9",
          title: "The Linux Foundation",
          url: "https://www.youtube.com/@LinuxfoundationOrg",
          note: "مصادر تعليمية حول Cloud Native وKubernetes وOpen Source Architecture.",
        },
        {
          id: "source-yt-10",
          title: "CNCF",
          url: "https://www.youtube.com/@cncf",
          note: "محتوى متخصص في Cloud Native Architecture وKubernetes وMicroservices.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "AWS",
          url: "https://www.facebook.com/amazonwebservices/",
          note: "متابعة أخبار AWS والخدمات السحابية والحلول المعمارية.",
        },
        {
          id: "source-fb-2",
          title: "Microsoft Azure",
          url: "https://www.facebook.com/MicrosoftAzure/",
          note: "متابعة تقنيات Azure والحلول المؤسسية.",
        },
        {
          id: "source-fb-3",
          title: "Google Cloud",
          url: "https://www.facebook.com/googlecloud/",
          note: "متابعة تقنيات Google Cloud والبنية التحتية السحابية.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "AWS",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "محتوى تعليمي وأخبار حول AWS والحلول السحابية.",
        },
        {
          id: "source-ig-2",
          title: "Microsoft Azure",
          url: "https://www.instagram.com/microsoftazure/",
          note: "متابعة تقنيات Cloud Computing وAzure.",
        },
        {
          id: "source-ig-3",
          title: "Google Cloud",
          url: "https://www.instagram.com/googlecloud/",
          note: "محتوى حول Cloud Infrastructure وAI والحلول الرقمية.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "AWS re:Post",
          url: "https://repost.aws/",
          note: "مجتمع متخصص في مناقشة حلول AWS ومشكلات تصميم البنية السحابية.",
        },
        {
          id: "source-community-2",
          title: "Microsoft Q&A",
          url: "https://learn.microsoft.com/en-us/answers/",
          note: "مجتمع تقني لمناقشة Azure وMicrosoft Architecture والخدمات المؤسسية.",
        },
        {
          id: "source-community-3",
          title: "Google Cloud Community",
          url: "https://www.googlecloudcommunity.com/",
          note: "مناقشات وتجارب عملية حول Google Cloud والحلول السحابية.",
        },
        {
          id: "source-community-4",
          title: "Reddit Software Architecture",
          url: "https://www.reddit.com/r/softwarearchitecture/",
          note: "مناقشات متخصصة حول Software Architecture وArchitecture Decisions.",
        },
        {
          id: "source-community-5",
          title: "Reddit System Design",
          url: "https://www.reddit.com/r/SoftwareEngineering/",
          note: "مناقشات حول هندسة البرمجيات وتصميم الأنظمة والممارسات الهندسية.",
        },
        {
          id: "source-community-6",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/",
          note: "مجتمع تقني لمناقشة المشكلات البرمجية والتصميمية والهندسية.",
        },
        {
          id: "source-community-7",
          title: "CNCF Community",
          url: "https://www.cncf.io/community/",
          note: "مجتمع متخصص في Cloud Native وKubernetes والتقنيات مفتوحة المصدر.",
        },
        {
          id: "source-community-8",
          title: "The Open Group",
          url: "https://www.opengroup.org/forum",
          note: "مجتمع ومصادر متخصصة في Enterprise Architecture وTOGAF.",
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
        title: "Solution Architecture Fundamentals",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "فهم أساسيات تصميم الحلول التقنية وتحويل احتياجات العمل إلى أنظمة وحلول قابلة للتنفيذ.",
      },
      {
        id: "knowledge-2",
        title: "Software Architecture",
        url: "https://martinfowler.com/architecture/",
        note: "فهم المبادئ الأساسية لتصميم البرمجيات وتنظيم مكوناتها وعلاقاتها.",
      },
      {
        id: "knowledge-3",
        title: "System Design",
        url: "https://github.com/donnemartin/system-design-primer",
        note: "تصميم الأنظمة القابلة للتوسع والاعتمادية وتحليل متطلبات الأداء والسعة.",
      },
      {
        id: "knowledge-4",
        title: "Enterprise Architecture",
        url: "https://www.opengroup.org/togaf",
        note: "فهم العلاقة بين استراتيجية المؤسسة والعمليات التجارية والتطبيقات والبنية التحتية.",
      },
      {
        id: "knowledge-5",
        title: "TOGAF Framework",
        url: "https://www.opengroup.org/togaf",
        note: "إطار عمل لتطوير وإدارة Enterprise Architecture وربط الأهداف التجارية بالحلول التقنية.",
      },
      {
        id: "knowledge-6",
        title: "AWS Well-Architected Framework",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "تصميم الحلول السحابية وفق مبادئ الأمان والاعتمادية والأداء وتحسين التكلفة والاستدامة.",
      },
      {
        id: "knowledge-7",
        title: "Azure Architecture Center",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "دراسة الأنماط المعمارية وأفضل الممارسات لتصميم الحلول باستخدام Microsoft Azure.",
      },
      {
        id: "knowledge-8",
        title: "Google Cloud Architecture Framework",
        url: "https://cloud.google.com/architecture/framework",
        note: "فهم مبادئ تصميم الحلول السحابية وإدارة الأمان والعمليات والأداء والموثوقية.",
      },
      {
        id: "knowledge-9",
        title: "Microservices Architecture",
        url: "https://microservices.io/",
        note: "فهم تقسيم الأنظمة إلى خدمات مستقلة وإدارة التواصل والبيانات والاعتمادية بينها.",
      },
      {
        id: "knowledge-10",
        title: "Monolithic Architecture",
        url: "https://martinfowler.com/bliki/MonolithFirst.html",
        note: "فهم بنية التطبيقات الموحدة ومميزاتها وقيودها ومتى تكون مناسبة مقارنة بالـ Microservices.",
      },
      {
        id: "knowledge-11",
        title: "Distributed Systems",
        url: "https://martinfowler.com/articles/patterns-of-distributed-systems/",
        note: "فهم الأنظمة الموزعة والتواصل بين الخدمات والتزامن والاتساق وتحمل الأعطال.",
      },
      {
        id: "knowledge-12",
        title: "Domain-Driven Design (DDD)",
        url: "https://www.domainlanguage.com/ddd/",
        note: "تنظيم تصميم الأنظمة حول نطاق العمل وفهم Domains وBounded Contexts.",
      },
      {
        id: "knowledge-13",
        title: "Event-Driven Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven",
        note: "تصميم الأنظمة التي تعتمد على الأحداث والرسائل والتواصل غير المتزامن بين الخدمات.",
      },
      {
        id: "knowledge-14",
        title: "API Architecture & Design",
        url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
        note: "تصميم واجهات APIs وتحديد العقود والموارد وطرق المصادقة وإدارة الإصدارات.",
      },
      {
        id: "knowledge-15",
        title: "REST API Principles",
        url: "https://restfulapi.net/",
        note: "فهم مبادئ REST وتصميم الموارد وHTTP Methods وStatus Codes.",
      },
      {
        id: "knowledge-16",
        title: "GraphQL Architecture",
        url: "https://graphql.org/learn/",
        note: "فهم تصميم GraphQL APIs وإدارة Queries وMutations وSchemas.",
      },
      {
        id: "knowledge-17",
        title: "Database Architecture",
        url: "https://www.postgresql.org/docs/",
        note: "فهم تصميم قواعد البيانات العلائقية وإدارة البيانات والعلاقات والفهارس والمعاملات.",
      },
      {
        id: "knowledge-18",
        title: "NoSQL Database Design",
        url: "https://www.mongodb.com/docs/manual/",
        note: "فهم قواعد البيانات غير العلائقية واختيار نماذج البيانات المناسبة لطبيعة النظام.",
      },
      {
        id: "knowledge-19",
        title: "Database Scaling",
        url: "https://aws.amazon.com/architecture/database/",
        note: "فهم Database Replication وPartitioning وSharding وRead Replicas.",
      },
      {
        id: "knowledge-20",
        title: "Cloud Computing Fundamentals",
        url: "https://www.nist.gov/publications/nist-definition-cloud-computing",
        note: "فهم نماذج Cloud Computing مثل IaaS وPaaS وSaaS وأنواع النشر السحابي.",
      },
      {
        id: "knowledge-21",
        title: "Cloud Networking",
        url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
        note: "فهم الشبكات السحابية وVPC وSubnets وRouting وLoad Balancing وDNS.",
      },
      {
        id: "knowledge-22",
        title: "Containerization",
        url: "https://docs.docker.com/get-started/",
        note: "فهم Docker وContainers وكيفية بناء وتشغيل التطبيقات داخل بيئات معزولة.",
      },
      {
        id: "knowledge-23",
        title: "Kubernetes Architecture",
        url: "https://kubernetes.io/docs/concepts/architecture/",
        note: "فهم Kubernetes Cluster وNodes وPods وServices وDeployment وإدارة التطبيقات الموزعة.",
      },
      {
        id: "knowledge-24",
        title: "Serverless Architecture",
        url: "https://aws.amazon.com/serverless/",
        note: "تصميم الحلول التي تعتمد على الخدمات المدارة والتنفيذ عند الطلب دون إدارة الخوادم مباشرة.",
      },
      {
        id: "knowledge-25",
        title: "High Availability & Fault Tolerance",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "تصميم أنظمة قادرة على الاستمرار في العمل والتعامل مع الأعطال وتقليل فترات التوقف.",
      },
      {
        id: "knowledge-26",
        title: "Scalability & Performance",
        url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/scalability",
        note: "فهم Horizontal Scaling وVertical Scaling وتحسين استجابة الأنظمة واستهلاك الموارد.",
      },
      {
        id: "knowledge-27",
        title: "Caching Architecture",
        url: "https://redis.io/docs/latest/",
        note: "فهم استراتيجيات التخزين المؤقت واستخدام Redis لتحسين الأداء وتقليل الضغط على قواعد البيانات.",
      },
      {
        id: "knowledge-28",
        title: "Message Queues & Messaging",
        url: "https://www.rabbitmq.com/tutorials",
        note: "فهم Message Brokers وQueues وPublish/Subscribe وأنماط التواصل غير المتزامن.",
      },
      {
        id: "knowledge-29",
        title: "Apache Kafka Architecture",
        url: "https://kafka.apache.org/documentation/",
        note: "فهم Event Streaming وTopics وPartitions وConsumers وبناء أنظمة تعتمد على تدفق البيانات.",
      },
      {
        id: "knowledge-30",
        title: "Application Security Architecture",
        url: "https://owasp.org/www-project-top-ten/",
        note: "فهم مبادئ أمن التطبيقات وإدارة المخاطر والثغرات الأمنية أثناء تصميم الحلول.",
      },
      {
        id: "knowledge-31",
        title: "OAuth 2.0 & OpenID Connect",
        url: "https://oauth.net/2/",
        note: "فهم المصادقة والتفويض وإدارة الهوية والوصول بين الأنظمة والتطبيقات.",
      },
      {
        id: "knowledge-32",
        title: "Zero Trust Architecture",
        url: "https://www.nist.gov/publications/zero-trust-architecture",
        note: "تصميم أنظمة أمنية تعتمد على التحقق المستمر وعدم منح الثقة تلقائيًا لأي مستخدم أو جهاز.",
      },
      {
        id: "knowledge-33",
        title: "DevOps & CI/CD Architecture",
        url: "https://docs.github.com/en/actions",
        note: "فهم التكامل والتسليم المستمر وأتمتة عمليات بناء واختبار ونشر التطبيقات.",
      },
      {
        id: "knowledge-34",
        title: "Infrastructure as Code (IaC)",
        url: "https://developer.hashicorp.com/terraform/docs",
        note: "إدارة البنية التحتية من خلال ملفات وأكواد قابلة للإصدار والمراجعة وإعادة الاستخدام.",
      },
      {
        id: "knowledge-35",
        title: "Observability & Monitoring",
        url: "https://opentelemetry.io/docs/",
        note: "فهم Logs وMetrics وTraces ومراقبة الأنظمة وتحليل الأداء والأعطال.",
      },
      {
        id: "knowledge-36",
        title: "Disaster Recovery & Business Continuity",
        url: "https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery",
        note: "تصميم خطط النسخ الاحتياطي والتعافي من الكوارث واستمرارية الخدمات.",
      },
      {
        id: "knowledge-37",
        title: "Architecture Decision Records (ADR)",
        url: "https://adr.github.io/",
        note: "توثيق القرارات المعمارية وأسباب اختيار الحلول والبدائل التي تمت دراستها.",
      },
      {
        id: "knowledge-38",
        title: "C4 Model",
        url: "https://c4model.com/",
        note: "تمثيل معمارية الأنظمة باستخدام Context وContainer وComponent وCode Diagrams.",
      },
      {
        id: "knowledge-39",
        title: "UML & Architecture Modeling",
        url: "https://www.omg.org/spec/UML/",
        note: "استخدام UML لتوثيق مكونات الأنظمة والتفاعلات والتدفقات والعلاقات.",
      },
      {
        id: "knowledge-40",
        title: "FinOps & Cloud Cost Optimization",
        url: "https://www.finops.org/introduction/what-is-finops/",
        note: "فهم إدارة تكاليف الخدمات السحابية وتحقيق التوازن بين الأداء والتكلفة والقيمة التجارية.",
      },
      {
        id: "knowledge-41",
        title: "Technology Evaluation & Selection",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
        note: "تقييم التقنيات والمنصات واختيار الحلول المناسبة بناءً على المتطلبات والقيود والمخاطر.",
      },
      {
        id: "knowledge-42",
        title: "Legacy System Modernization",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/modernize/",
        note: "فهم استراتيجيات تحديث الأنظمة القديمة ونقلها إلى بنية أكثر مرونة وقابلية للصيانة.",
      },
      {
        id: "knowledge-43",
        title: "AI Solution Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/",
        note: "تصميم الحلول التي تعتمد على الذكاء الاصطناعي وMachine Learning وGenerative AI.",
      },
      {
        id: "knowledge-44",
        title: "Software Architecture Patterns",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/",
        note: "دراسة الأنماط المعمارية الشائعة مثل CQRS وSaga وCircuit Breaker وStrangler Fig.",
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
      title: "Hand-Drawn Network Architecture Maps",
      year: 1960,
      url: "https://en.wikipedia.org/wiki/Computer_network",
      note: "كان مهندسو الشبكات يرسمون خرائط الاتصال بين أجهزة الكمبيوتر والخوادم ومراكز البيانات يدويًا على الورق، لتوضيح مسارات الاتصال ومكونات البنية التحتية قبل استخدام أدوات التصميم الرقمية.",
    },
    {
      id: "before-2",
      title: "Paper-Based Data Center Layouts",
      year: 1970,
      url: "https://en.wikipedia.org/wiki/Data_center",
      note: "رسم مواقع الخوادم وأجهزة التخزين والشبكات ومصادر الطاقة والتبريد داخل مراكز البيانات باستخدام المخططات الورقية، لتخطيط السعة والتوصيلات والاعتمادية.",
    },
    {
      id: "before-3",
      title: "Manual Infrastructure Capacity Planning",
      year: 1980,
      url: "https://en.wikipedia.org/wiki/Capacity_planning",
      note: "حساب احتياجات الخوادم والتخزين والذاكرة والشبكات يدويًا باستخدام الجداول والتقارير، لتقدير الموارد المطلوبة قبل شراء الأجهزة أو توسيع البنية التحتية.",
    },
    {
      id: "before-4",
      title: "Paper-Based Disaster Recovery Plans",
      year: 1990,
      url: "https://en.wikipedia.org/wiki/Disaster_recovery",
      note: "إعداد مستندات ورقية تحدد خطوات استعادة الأنظمة والبيانات بعد الأعطال والكوارث، مع توثيق مواقع النسخ الاحتياطية ومسؤوليات فرق التشغيل.",
    },
  ],

  beforeAI: [
    {
      id: "tool-1",
      title: "Microsoft Visio",
      year: 1992,
      url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
      note: "إنشاء Network Diagrams وInfrastructure Diagrams وEnterprise Architecture Maps، وتوضيح العلاقات بين الخوادم والشبكات والخدمات ومكونات البنية التحتية.",
    },
    {
      id: "tool-2",
      title: "AWS Management Console",
      year: 2006,
      url: "https://console.aws.amazon.com/",
      note: "إدارة وتشغيل موارد AWS مثل EC2 وS3 وRDS وVPC وIAM، ومراجعة إعدادات الخدمات والشبكات والصلاحيات من خلال واجهة الإدارة المركزية.",
    },
    {
      id: "tool-3",
      title: "AWS Architecture Center",
      year: 2006,
      url: "https://aws.amazon.com/architecture/",
      note: "استكشاف Reference Architectures وArchitecture Patterns وأفضل الممارسات لبناء حلول AWS قابلة للتوسع وآمنة وموثوقة.",
    },
    {
      id: "tool-4",
      title: "Google Cloud Console",
      year: 2008,
      url: "https://console.cloud.google.com/",
      note: "إدارة موارد Google Cloud مثل Compute Engine وCloud Storage وVPC وCloud SQL، ومتابعة إعدادات الخدمات والموارد والتكلفة.",
    },
    {
      id: "tool-5",
      title: "Google Cloud Architecture Center",
      year: 2008,
      url: "https://cloud.google.com/architecture",
      note: "استكشاف التصميمات المرجعية والأنماط المعمارية وأفضل الممارسات لبناء الأنظمة السحابية باستخدام خدمات Google Cloud.",
    },
    {
      id: "tool-6",
      title: "Jenkins",
      year: 2011,
      url: "https://www.jenkins.io/",
      note: "أتمتة عمليات Build وTesting وDeployment، وتشغيل Infrastructure Pipelines وربط مراحل إعداد البنية التحتية بدورة تطوير البرمجيات.",
    },
    {
      id: "tool-7",
      title: "Terraform",
      year: 2014,
      url: "https://developer.hashicorp.com/terraform",
      note: "إنشاء وإدارة البنية التحتية باستخدام Infrastructure as Code، وتعريف موارد AWS وAzure وGoogle Cloud داخل ملفات قابلة للمراجعة وإعادة الاستخدام.",
    },
    {
      id: "tool-8",
      title: "Microsoft Azure Portal",
      year: 2010,
      url: "https://portal.azure.com/",
      note: "إدارة موارد Azure مثل Virtual Machines وVirtual Networks وStorage وDatabases، ومتابعة إعدادات الخدمات السحابية والهوية والأمان.",
    },
    {
      id: "tool-9",
      title: "Azure Architecture Center",
      year: 2010,
      url: "https://learn.microsoft.com/en-us/azure/architecture/",
      note: "الاستفادة من Architecture Patterns وReference Architectures وDesign Principles لبناء حلول Azure ومراجعة قرارات التصميم والتوسع والأمان.",
    },
    {
      id: "tool-10",
      title: "Git",
      year: 2005,
      url: "https://git-scm.com/",
      note: "إدارة إصدارات ملفات Infrastructure as Code ومتابعة تغييرات إعدادات البنية التحتية، والتعاون في مراجعة Terraform وConfiguration Files.",
    },
    {
      id: "tool-11",
      title: "GitHub",
      year: 2008,
      url: "https://github.com/",
      note: "استضافة Infrastructure Repositories ومراجعة Pull Requests وإدارة Modules وConfiguration Files والتعاون بين فرق Cloud وDevOps.",
    },
    {
      id: "tool-12",
      title: "diagrams.net",
      year: 2011,
      url: "https://www.diagrams.net/",
      note: "رسم Cloud Architecture وNetwork Diagrams وInfrastructure Layouts وتوضيح الاتصال بين الخدمات السحابية ومكونات النظام.",
    },
    {
      id: "tool-13",
      title: "Lucidchart",
      year: 2010,
      url: "https://www.lucidchart.com/",
      note: "إنشاء Cloud Architecture Diagrams وSystem Design Diagrams وNetwork Maps، والتعاون في مراجعة التصميمات التقنية مع الفرق المختلفة.",
    },
    {
      id: "tool-14",
      title: "Apache Kafka",
      year: 2011,
      url: "https://kafka.apache.org/",
      note: "تصميم أنظمة Event Streaming وتدفق البيانات بين الخدمات، وتقييم استخدام الرسائل والأحداث في بناء الأنظمة السحابية الموزعة.",
    },
    {
      id: "tool-15",
      title: "Docker",
      year: 2013,
      url: "https://www.docker.com/",
      note: "بناء وتشغيل التطبيقات داخل Containers، وتوحيد بيئات التطوير والاختبار والإنتاج، وتحديد متطلبات تشغيل التطبيقات على البنية السحابية.",
    },
    {
      id: "tool-16",
      title: "Kubernetes",
      year: 2014,
      url: "https://kubernetes.io/",
      note: "إدارة التطبيقات الموزعة والـContainers وتوسيع الخدمات وتشغيلها، وتصميم Deployment وService وScaling وHigh Availability.",
    },
    {
      id: "tool-17",
      title: "Pulumi",
      year: 2017,
      url: "https://www.pulumi.com/",
      note: "إدارة البنية التحتية باستخدام لغات برمجة مثل TypeScript وPython وGo وC#، وإنشاء موارد Cloud قابلة للأتمتة وإعادة الاستخدام.",
    },
    {
      id: "tool-18",
      title: "Helm",
      year: 2015,
      url: "https://helm.sh/",
      note: "إدارة ونشر تطبيقات Kubernetes باستخدام Helm Charts، وتنظيم إعدادات الخدمات والإصدارات وعمليات التحديث والتراجع.",
    },
    {
      id: "tool-19",
      title: "Apache Kafka",
      year: 2011,
      url: "https://kafka.apache.org/",
      note: "بناء وإدارة أنظمة Event Streaming والتواصل بين الخدمات، وتقييم تدفق الأحداث والبيانات بين مكونات الأنظمة السحابية.",
    },
    {
      id: "tool-20",
      title: "PostgreSQL",
      year: 1996,
      url: "https://www.postgresql.org/",
      note: "تصميم وإدارة قواعد البيانات العلائقية وتقييم خيارات التخزين والنسخ الاحتياطي والتوافر لقواعد البيانات داخل الأنظمة السحابية.",
    },
    {
      id: "tool-21",
      title: "MySQL",
      year: 1995,
      url: "https://www.mysql.com/",
      note: "إدارة قواعد البيانات العلائقية المستخدمة في التطبيقات والأنظمة المؤسسية، وتقييم متطلبات الأداء والتخزين والتوسع.",
    },
    {
      id: "tool-22",
      title: "MongoDB",
      year: 2009,
      url: "https://www.mongodb.com/",
      note: "تصميم وإدارة قواعد بيانات NoSQL والتعامل مع البيانات المرنة، وتقييم خيارات التوزيع والنسخ والتوسع في الأنظمة السحابية.",
    },
    {
      id: "tool-23",
      title: "Miro",
      year: 2011,
      url: "https://miro.com/",
      note: "التعاون في ورش العمل المعمارية ورسم Cloud Diagrams وSystem Flows وتخطيط الحلول التقنية ومناقشة البدائل مع أصحاب المصلحة.",
    },
    {
      id: "tool-24",
      title: "GitLab",
      year: 2011,
      url: "https://about.gitlab.com/",
      note: "إدارة مستودعات الأكواد وInfrastructure Projects وعمليات CI/CD، وربط مراجعة إعدادات البنية التحتية بعمليات البناء والنشر.",
    },
    {
      id: "tool-25",
      title: "Prometheus",
      year: 2012,
      url: "https://prometheus.io/",
      note: "جمع ومراقبة Metrics الخاصة بالخوادم والخدمات والبنية التحتية، ومتابعة مؤشرات الأداء واكتشاف مشكلات الموارد والتوافر.",
    },
    {
      id: "tool-26",
      title: "Redis",
      year: 2009,
      url: "https://redis.io/",
      note: "تنفيذ حلول Caching وإدارة البيانات السريعة وتحسين أداء التطبيقات، وتقييم استخدام In-Memory Storage ضمن التصميم السحابي.",
    },
    {
      id: "tool-27",
      title: "Datadog",
      year: 2010,
      url: "https://www.datadoghq.com/",
      note: "مراقبة البنية التحتية والتطبيقات والخدمات السحابية، وتحليل الأداء والأعطال وربط Logs وMetrics وTraces في منصة Observability موحدة.",
    },
    {
      id: "tool-28",
      title: "Grafana",
      year: 2014,
      url: "https://grafana.com/",
      note: "إنشاء Dashboards لمتابعة أداء الأنظمة والبنية التحتية والخدمات، وربط مصادر Metrics وLogs وTraces لتقييم صحة الأنظمة.",
    },
    {
      id: "tool-29",
      title: "OpenTelemetry",
      year: 2019,
      url: "https://opentelemetry.io/",
      note: "جمع Traces وMetrics وLogs وتحسين Observability للأنظمة الموزعة، وتوحيد طريقة إرسال بيانات المراقبة إلى المنصات المختلفة.",
    },
    {
      id: "tool-30",
      title: "New Relic",
      year: 2008,
      url: "https://newrelic.com/",
      note: "تحليل أداء التطبيقات ومراقبة الخدمات وتجربة المستخدم، واكتشاف الاختناقات ومشكلات الاعتمادية في الأنظمة السحابية.",
    },
    {
      id: "tool-31",
      title: "Terraform Registry",
      year: 2014,
      url: "https://registry.terraform.io/",
      note: "البحث عن Terraform Providers وModules الجاهزة لإدارة موارد Cloud، والاستفادة من الوحدات المعتمدة بدل إعادة بناء مكونات البنية التحتية من البداية.",
    },
    {
      id: "tool-32",
      title: "CloudFormation",
      year: 2011,
      url: "https://aws.amazon.com/cloudformation/",
      note: "تعريف وإدارة موارد AWS باستخدام Infrastructure as Code، وإنشاء Templates قابلة للتكرار لإدارة الشبكات والخوادم وقواعد البيانات والخدمات.",
    },
    {
      id: "tool-33",
      title: "Azure Resource Manager",
      year: 2014,
      url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview",
      note: "إدارة موارد Azure من خلال Resource Groups وTemplates وDeployment Operations، وتنظيم البنية التحتية وتطبيق السياسات والصلاحيات.",
    },
    {
      id: "tool-34",
      title: "Google Cloud Deployment Manager",
      year: 2015,
      url: "https://cloud.google.com/deployment-manager/docs",
      note: "أداة سابقة لإدارة موارد Google Cloud باستخدام Templates وConfiguration Files. تُعد Legacy وليست الخيار الموصى به للمشروعات الجديدة؛ يُفضل استخدام أدوات Infrastructure as Code المدعومة حاليًا.",
    },
    {
      id: "tool-35",
      title: "Cloudflare",
      year: 2010,
      url: "https://www.cloudflare.com/",
      note: "إدارة DNS وCDN والحماية وتحسين أداء التطبيقات والخدمات، وتقييم حلول Edge Networking وWAF وDDoS Protection.",
    },
    {
      id: "tool-36",
      title: "HashiCorp Vault",
      year: 2015,
      url: "https://developer.hashicorp.com/vault",
      note: "إدارة الأسرار والمفاتيح وبيانات الاعتماد والتحكم في الوصول للخدمات، وتطبيق سياسات آمنة للتعامل مع Secrets داخل البنية السحابية.",
    },
    {
      id: "tool-37",
      title: "Pulumi ESC",
      year: 2023,
      url: "https://www.pulumi.com/product/esc/",
      note: "إدارة Environment Variables وSecrets وConfiguration لمشروعات البنية التحتية والتطبيقات، وتوحيد إعدادات البيئات المختلفة.",
    },
    {
      id: "tool-38",
      title: "Backstage",
      year: 2020,
      url: "https://backstage.io/",
      note: "إنشاء Internal Developer Portals وتنظيم الخدمات والأنظمة والوثائق التقنية وSoftware Catalog داخل المؤسسات.",
    },
    {
      id: "tool-39",
      title: "Jira",
      year: 2002,
      url: "https://www.atlassian.com/software/jira",
      note: "إدارة المتطلبات والمشروعات التقنية والمهام والاعتماديات بين فرق Cloud وDevOps وSecurity، ومتابعة تنفيذ المبادرات المعمارية.",
    },
    {
      id: "tool-40",
      title: "Confluence",
      year: 2004,
      url: "https://www.atlassian.com/software/confluence",
      note: "توثيق الحلول التقنية والقرارات المعمارية والمتطلبات والمخططات، وإنشاء Knowledge Base مشتركة لفرق البنية التحتية والسحابة.",
    },
    {
      id: "tool-41",
      title: "AWS Well-Architected Tool",
      year: 2018,
      url: "https://aws.amazon.com/well-architected-tool/",
      note: "تقييم الأحمال والتصميمات السحابية وفق AWS Well-Architected Framework، وتحديد المخاطر وفرص التحسين في الأمان والاعتمادية والأداء والتكلفة والاستدامة.",
    },
    {
      id: "tool-42",
      title: "FinOps Foundation",
      year: 2019,
      url: "https://www.finops.org/",
      note: "الاستفادة من ممارسات FinOps لإدارة وتحليل تكاليف Cloud وتحسين كفاءة الإنفاق، وربط قرارات التصميم المعماري بالتكلفة والقيمة التشغيلية.",
    },
    {
      id: "tool-43",
      title: "FinOps Open Cost and Usage Specification",
      year: 2021,
      url: "https://www.finops.org/projects/focus/",
      note: "استخدام FOCUS كمعيار موحد لبيانات تكاليف واستخدام الخدمات السحابية، لتسهيل مقارنة الفواتير وتحليل الإنفاق بين مزودي Cloud المختلفين.",
    },
    {
      id: "tool-44",
      title: "AWS Pricing Calculator",
      year: 2018,
      url: "https://calculator.aws/",
      note: "تقدير تكاليف الخدمات السحابية قبل تنفيذ التصميم، ومقارنة تكاليف Compute وStorage وNetworking والخدمات الأخرى وفق الاستخدام المتوقع.",
    },
    {
      id: "tool-45",
      title: "Azure Pricing Calculator",
      year: 2014,
      url: "https://azure.microsoft.com/en-us/pricing/calculator/",
      note: "حساب التكلفة التقديرية لحلول Azure ومقارنة خيارات الخدمات والمناطق ومستويات الأداء قبل اعتماد التصميم المعماري.",
    },
    {
      id: "tool-46",
      title: "Google Cloud Pricing Calculator",
      year: 2020,
      url: "https://cloud.google.com/products/calculator",
      note: "تقدير تكاليف موارد Google Cloud ومقارنة خيارات Compute وStorage وNetworking والخدمات المدارة قبل تنفيذ الحل.",
    },
    {
      id: "tool-47",
      title: "Checkov",
      year: 2020,
      url: "https://www.checkov.io/",
      note: "فحص Infrastructure as Code واكتشاف الإعدادات غير الآمنة ومخالفات السياسات داخل Terraform وCloudFormation وKubernetes قبل نشر الموارد.",
    },
    {
      id: "tool-48",
      title: "Trivy",
      year: 2019,
      url: "https://trivy.dev/",
      note: "فحص Containers وInfrastructure as Code والاعتماديات بحثًا عن الثغرات الأمنية ومشكلات الإعدادات، لدعم مراجعة أمان الحلول السحابية.",
    },
    {
      id: "tool-49",
      title: "OpenCost",
      year: 2022,
      url: "https://www.opencost.io/",
      note: "تحليل تكاليف Kubernetes وتوزيع الإنفاق على Namespaces وWorkloads، ومساعدة الفرق في فهم تكلفة تشغيل التطبيقات داخل الكلاستر.",
    },
  ],

  ai: [
    {
      id: "ai-1",
      title: "ChatGPT",
      year: 2022,
      url: "https://chatgpt.com/",
      note: "تحليل متطلبات الحلول السحابية ومقارنة AWS وAzure وGoogle Cloud، واقتراح Architecture Patterns ومراجعة Trade-offs المتعلقة بالأمان والتكلفة والأداء والتوسع. يجب التحقق من الخدمات والأسعار والتوصيات قبل اعتماد التصميم.",
    },
    {
      id: "ai-2",
      title: "GitHub Copilot",
      year: 2021,
      url: "https://github.com/features/copilot",
      note: "مساعدة Cloud Engineers في كتابة Terraform وCloudFormation وKubernetes YAML، وشرح Infrastructure Code واقتراح تعديلات على إعدادات البنية التحتية ومراجعة Pull Requests.",
    },
    {
      id: "ai-3",
      title: "Amazon Q Developer",
      year: 2023,
      url: "https://aws.amazon.com/q/developer/",
      note: "مساعد AI متخصص في بيئة AWS، يساعد في فهم خدمات AWS وكتابة الكود وInfrastructure as Code وتحليل بعض مشكلات التطوير والتشغيل، ودعم العمل مع الموارد السحابية.",
    },
    {
      id: "ai-4",
      title: "Gemini Code Assist",
      year: 2024,
      url: "https://cloud.google.com/products/gemini/code-assist",
      note: "مساعدة فرق Cloud في كتابة الكود وملفات Infrastructure as Code وفهم الخدمات والتكاملات، مع دعم العمل داخل بيئات التطوير وأدوات Google Cloud.",
    },
    {
      id: "ai-5",
      title: "Claude",
      year: 2023,
      url: "https://claude.ai/",
      note: "تحليل Architecture Documents وTerraform Configurations وCloud Requirements، ومقارنة التصميمات البديلة وإعداد Architecture Decision Records وتحديد المخاطر والاعتماديات.",
    },
    {
      id: "ai-6",
      title: "Gemini",
      year: 2023,
      url: "https://gemini.google.com/",
      note: "تحليل المستندات والمخططات المعمارية ومقارنة الخدمات السحابية، والمساعدة في إعداد Cloud Architecture Proposals وشرح حلول البنية التحتية المعقدة.",
    },
    {
      id: "ai-7",
      title: "Pulumi Neo",
      year: 2024,
      url: "https://www.pulumi.com/product/neo/",
      note: "استخدام AI Agents للمساعدة في إنشاء وإدارة Infrastructure as Code، وتحليل الموارد والتعامل مع مهام البنية التحتية باستخدام Pulumi ضمن بيئة التطوير والتشغيل.",
    },
    {
      id: "ai-8",
      title: "Kiro",
      year: 2025,
      url: "https://kiro.dev/",
      note: "استخدام Spec-Driven Development لتحويل متطلبات Cloud Solution إلى Specifications وDesign Documents وImplementation Tasks، وربط التصميم بالتنفيذ والاختبارات.",
    },
    {
      id: "ai-9",
      title: "Claude Code",
      year: 2025,
      url: "https://code.claude.com/",
      note: "تحليل Infrastructure Repositories وTerraform Modules وConfiguration Files، وتنفيذ تعديلات على ملفات البنية التحتية وتشغيل أدوات الفحص والاختبارات من خلال Terminal.",
    },
    {
      id: "ai-10",
      title: "OpenAI Codex",
      year: 2025,
      url: "https://openai.com/codex/",
      note: "استخدام Coding Agent لتحليل مستودعات Infrastructure as Code وإنشاء أو تعديل Terraform Modules وConfiguration Files وتشغيل الاختبارات ومراجعة التغييرات قبل اعتمادها.",
    },
    {
      id: "ai-11",
      title: "Microsoft Azure Architecture Diagram Builder",
      year: 2026,
      url: "https://techcommunity.microsoft.com/blog/azurearchitectureblog/from-prompt-to-production-building-azure-architecture-diagrams-with-ai/4520336",
      note: "أداة مفتوحة المصدر مدعومة بالذكاء الاصطناعي لإنشاء Azure Architecture Diagrams من وصف نصي، مع تنظيم الخدمات وتوضيح Data Flows وإظهار تقديرات التكلفة ومعلومات التصميم للمساعدة في مراجعة الحل.",
    },
    {
      id: "ai-12",
      title: "TerraVision",
      year: 2026,
      url: "https://patrickchugh.github.io/terravision/",
      note: "أداة مفتوحة المصدر لإنشاء Cloud Architecture Diagrams باستخدام الرموز الرسمية لـAWS وAzure وGoogle Cloud، سواء من وصف نصي أو من Terraform Code، مع إمكانية تحويل التصميم إلى ملفات قابلة للتحرير.",
    },
    {
      id: "ai-13",
      title: "CloudSketcher",
      year: 2026,
      url: "https://www.cloudsketcher.com/",
      note: "منصة AI لتصميم Cloud Architecture عبر AWS وAzure وGoogle Cloud من وصف باللغة الطبيعية، مع إمكانيات تحويل التصميم بين مزودي Cloud وتقدير التكلفة وإنشاء التوثيق وتوليد Terraform.",
    },
    {
      id: "ai-14",
      title: "StackBuilder",
      year: 2026,
      url: "https://stackbuilder.tech/",
      note: "أداة AI لإنشاء Cloud Architecture Diagrams من وصف نصي، وتوضيح الخدمات والحاويات وتدفقات البيانات في تصميمات AWS وAzure وGoogle Cloud وKubernetes وMulti-Cloud.",
    },
    {
      id: "ai-15",
      title: "Amazon Bedrock",
      year: 2023,
      url: "https://aws.amazon.com/bedrock/",
      note: "منصة لبناء تطبيقات GenAI وAI Agents باستخدام نماذج متعددة، ويمكن للـCloud Architect تصميم حلول RAG وAgentic Workflows وتحديد متطلبات الأمان والشبكات والتكلفة والتوسع.",
    },
    {
      id: "ai-16",
      title: "Amazon Bedrock AgentCore",
      year: 2025,
      url: "https://aws.amazon.com/bedrock/agentcore/",
      note: "بنية لتشغيل وإدارة AI Agents على نطاق واسع، وتقييم مكونات مثل Agent Runtime وIdentity وMemory وGateway وObservability ضمن تصميم الحلول المعتمدة على الوكلاء.",
    },
    {
      id: "ai-17",
      title: "Microsoft Foundry",
      year: 2025,
      url: "https://ai.azure.com/",
      note: "منصة لتصميم وبناء ونشر وإدارة تطبيقات AI وAgents على Azure، مع Model Catalog وEvaluation وAgent Service وإمكانيات الحوكمة والأمان اللازمة لتصميم حلول مؤسسية.",
    },
    {
      id: "ai-18",
      title: "Azure Copilot",
      year: 2023,
      url: "https://learn.microsoft.com/en-us/azure/copilot/overview",
      note: "مساعد AI داخل بيئة Azure يساعد في فهم الموارد والخدمات وتحليل بعض المشكلات التشغيلية واستكشاف الإعدادات، مع دعم اتخاذ قرارات أفضل أثناء إدارة البيئة السحابية.",
    },
    {
      id: "ai-19",
      title: "Gemini Cloud Assist",
      year: 2024,
      url: "https://cloud.google.com/products/gemini/cloud-assist",
      note: "مساعدة فرق Google Cloud في تصميم وإدارة وتشغيل التطبيقات والبنية التحتية، وفهم الموارد وتحليل المشكلات وتحسين أداء وتكلفة البيئات السحابية.",
    },
    {
      id: "ai-20",
      title: "AWS Well-Architected Generative AI Lens",
      year: 2024,
      url: "https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/",
      note: "مرجع معماري متخصص لمراجعة تصميم تطبيقات Generative AI وفق مبادئ AWS Well-Architected، وتقييم الأمان والاعتمادية والأداء والتكلفة ومخاطر تطبيقات الذكاء الاصطناعي.",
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
        title: "End-to-End Solution Architecture Design",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تصميم معمارية تقنية متكاملة لتطبيق يشمل Frontend وBackend وDatabase وAPIs وInfrastructure مع توضيح العلاقات بين المكونات.",
      },
      {
        id: "practice-2",
        title: "Microservices Architecture Project",
        url: "https://microservices.io/",
        note: "تصميم نظام يعتمد على Microservices وتقسيم التطبيق إلى خدمات مستقلة مع تحديد مسؤوليات كل خدمة وطرق التواصل بينها.",
      },
      {
        id: "practice-3",
        title: "Monolithic to Microservices Migration",
        url: "https://martinfowler.com/articles/microservices.html",
        note: "إعداد خطة لتحويل تطبيق Monolithic إلى Microservices مع تحديد الخدمات المناسبة ومراحل الانتقال والمخاطر.",
      },
      {
        id: "practice-4",
        title: "Cloud Solution Architecture",
        url: "https://aws.amazon.com/architecture/",
        note: "تصميم بنية Cloud على AWS تشمل Compute وStorage وNetworking وSecurity وMonitoring.",
      },
      {
        id: "practice-5",
        title: "Azure Enterprise Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تصميم حلول مؤسسية باستخدام Azure مع مراعاة قابلية التوسع والأمان والتكلفة والتوافر.",
      },
      {
        id: "practice-6",
        title: "Database Architecture Design",
        url: "https://www.postgresql.org/docs/",
        note: "اختيار وتصميم قواعد البيانات المناسبة وتحديد العلاقات والفهارس واستراتيجيات النسخ الاحتياطي والتوسع.",
      },
      {
        id: "practice-7",
        title: "API Architecture Design",
        url: "https://swagger.io/specification/",
        note: "تصميم REST APIs وتحديد Endpoints وAuthentication وAuthorization وError Handling وتوثيق واجهات التكامل.",
      },
      {
        id: "practice-8",
        title: "Event-Driven Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven",
        note: "تصميم نظام يعتمد على Events وMessage Brokers لتنفيذ التواصل غير المتزامن بين الخدمات.",
      },
      {
        id: "practice-9",
        title: "System Scalability Design",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "تصميم نظام قادر على التعامل مع زيادة المستخدمين والطلبات باستخدام Load Balancing وCaching وHorizontal Scaling.",
      },
      {
        id: "practice-10",
        title: "High Availability Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/resiliency/",
        note: "تصميم بنية تضمن استمرارية الخدمات وتقليل نقاط الفشل باستخدام Redundancy وFailover وMulti-Region Deployment.",
      },
      {
        id: "practice-11",
        title: "Security Architecture Design",
        url: "https://owasp.org/www-project-application-security-verification-standard/",
        note: "تصميم معمارية آمنة تشمل Identity Management وAccess Control وEncryption وSecrets Management وSecurity Boundaries.",
      },
      {
        id: "practice-12",
        title: "Zero Trust Architecture",
        url: "https://www.nist.gov/publications/zero-trust-architecture",
        note: "تصميم نموذج Zero Trust لتحديد صلاحيات الوصول والتحقق المستمر من الهوية والأجهزة والطلبات.",
      },
      {
        id: "practice-13",
        title: "Containerized Application Architecture",
        url: "https://docs.docker.com/",
        note: "تصميم تطبيق يعتمد على Docker Containers مع تحديد الخدمات والـ Images والشبكات وإدارة الإعدادات.",
      },
      {
        id: "practice-14",
        title: "Kubernetes Architecture Design",
        url: "https://kubernetes.io/docs/concepts/architecture/",
        note: "تصميم بنية تشغيل تطبيقات Containers باستخدام Kubernetes مع تنظيم Deployments وServices وIngress وScaling.",
      },
      {
        id: "practice-15",
        title: "Serverless Architecture",
        url: "https://aws.amazon.com/serverless/",
        note: "تصميم تطبيق Serverless باستخدام Functions وManaged Services مع تقييم التكلفة والأداء والقيود التشغيلية.",
      },
      {
        id: "practice-16",
        title: "Enterprise Integration Architecture",
        url: "https://www.enterpriseintegrationpatterns.com/",
        note: "تصميم طريقة تكامل الأنظمة الداخلية والخارجية باستخدام APIs وMessaging وIntegration Patterns.",
      },
      {
        id: "practice-17",
        title: "Legacy System Modernization",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
        note: "تحليل نظام قديم وتحديد فرص تحديثه وإعادة هيكلته أو نقله إلى Cloud مع تقليل مخاطر الانتقال.",
      },
      {
        id: "practice-18",
        title: "Architecture Decision Records",
        url: "https://adr.github.io/",
        note: "توثيق القرارات المعمارية المهمة وأسباب اختيار الحلول والبدائل التي تم تقييمها.",
      },
      {
        id: "practice-19",
        title: "C4 Model Architecture Documentation",
        url: "https://c4model.com/",
        note: "إنشاء مخططات Context وContainer وComponent وCode لتوضيح بنية النظام ومستويات تفاصيله.",
      },
      {
        id: "practice-20",
        title: "Infrastructure as Code Architecture",
        url: "https://developer.hashicorp.com/terraform/docs",
        note: "تصميم البنية التحتية باستخدام Terraform وإدارة الموارد والإعدادات من خلال Infrastructure as Code.",
      },
      {
        id: "practice-21",
        title: "Disaster Recovery Architecture",
        url: "https://aws.amazon.com/disaster-recovery/",
        note: "تصميم خطة Disaster Recovery تشمل Backup وReplication وRecovery Time Objective وRecovery Point Objective.",
      },
      {
        id: "practice-22",
        title: "Observability Architecture",
        url: "https://opentelemetry.io/docs/",
        note: "تصميم منظومة مراقبة تشمل Logs وMetrics وTraces لمتابعة أداء الخدمات واكتشاف المشكلات.",
      },
      {
        id: "practice-23",
        title: "FinTech Solution Architecture",
        url: "https://www.iso.org/standard/54534.html",
        note: "تصميم نظام مالي تجريبي يراعي أمن المعاملات والتكامل مع أنظمة الدفع والتدقيق والامتثال.",
      },
      {
        id: "practice-24",
        title: "E-commerce Solution Architecture",
        url: "https://aws.amazon.com/solutions/industries/retail/",
        note: "تصميم معمارية متجر إلكتروني تشمل المنتجات والطلبات والدفع والمخزون والشحن وإدارة المستخدمين.",
      },
      {
        id: "practice-25",
        title: "Multi-Tenant SaaS Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview",
        note: "تصميم منصة SaaS تدعم عدة عملاء مع عزل البيانات وإدارة الصلاحيات وتخصيص الموارد.",
      },
      {
        id: "practice-26",
        title: "Solution Architecture Cost Optimization",
        url: "https://www.finops.org/framework/",
        note: "تحليل تكلفة الحلول التقنية ومقارنة البدائل واختيار الخدمات والبنية التي تحقق التوازن بين التكلفة والأداء.",
      },
      {
        id: "practice-27",
        title: "Architecture Performance Testing",
        url: "https://k6.io/docs/",
        note: "اختبار أداء المعمارية تحت أحمال مختلفة وتحليل نقاط الاختناق وتأثيرها على الخدمات وقواعد البيانات.",
      },
      {
        id: "practice-28",
        title: "Hybrid Cloud Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/hybrid/",
        note: "تصميم بيئة تجمع بين On-Premises Infrastructure وCloud Services مع إدارة الاتصال والأمان والبيانات.",
      },
      {
        id: "practice-29",
        title: "Architecture Review Workshop",
        url: "https://www.opengroup.org/togaf",
        note: "تنظيم مراجعة معمارية لمشروع افتراضي وتقييم الحل من حيث الأداء والأمان والتكلفة وقابلية التوسع.",
      },
      {
        id: "practice-30",
        title: "Solution Architect Portfolio Project",
        url: "https://github.com/",
        note: "تنفيذ مشروع معماري متكامل وتوثيق المتطلبات والمخططات والقرارات التقنية والبدائل والتكلفة وخطة التنفيذ داخل Portfolio احترافي.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "System Scalability Issues",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "تحليل أسباب عدم قدرة النظام على التعامل مع زيادة المستخدمين والطلبات ومراجعة Load Balancing وCaching وDatabase Scaling.",
      },
      {
        id: "troubleshooting-2",
        title: "Single Point of Failure",
        url: "https://learn.microsoft.com/en-us/azure/architecture/resiliency/",
        note: "تحديد المكونات التي يؤدي تعطلها إلى توقف النظام وتصميم Redundancy وFailover لتقليل مخاطر الانقطاع.",
      },
      {
        id: "troubleshooting-3",
        title: "Microservices Communication Failure",
        url: "https://microservices.io/",
        note: "تحليل مشكلات التواصل بين الخدمات ومراجعة Network Connectivity وService Discovery وTimeouts وآليات Retry.",
      },
      {
        id: "troubleshooting-4",
        title: "API Integration Failures",
        url: "https://swagger.io/docs/",
        note: "مراجعة API Contracts وAuthentication وRequest Validation وResponse Formats ومعالجة أخطاء التكامل.",
      },
      {
        id: "troubleshooting-5",
        title: "Database Performance Bottlenecks",
        url: "https://www.postgresql.org/docs/current/performance-tips.html",
        note: "تحليل استعلامات قاعدة البيانات والفهارس والاتصالات وحجم البيانات وتحديد أسباب بطء الاستجابة.",
      },
      {
        id: "troubleshooting-6",
        title: "High Cloud Infrastructure Costs",
        url: "https://www.finops.org/framework/",
        note: "تحليل استهلاك الموارد ومراجعة أحجام الخدمات والتخزين والاتصالات واختيار خيارات أكثر كفاءة من حيث التكلفة.",
      },
      {
        id: "troubleshooting-7",
        title: "Cloud Service Availability Problems",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "مراجعة توزيع الخدمات ومناطق التوافر والاعتماد على الخدمات الخارجية وتصميم آليات Failover.",
      },
      {
        id: "troubleshooting-8",
        title: "Kubernetes Deployment Failures",
        url: "https://kubernetes.io/docs/concepts/workloads/",
        note: "تحليل مشكلات Pods وDeployments وServices وResource Limits والتأكد من توافق إعدادات التشغيل.",
      },
      {
        id: "troubleshooting-9",
        title: "Container Configuration Issues",
        url: "https://docs.docker.com/",
        note: "مراجعة Docker Images وEnvironment Variables وVolumes وContainer Networking واختلاف إعدادات البيئات.",
      },
      {
        id: "troubleshooting-10",
        title: "Authentication and Authorization Issues",
        url: "https://oauth.net/2/",
        note: "تحليل مشكلات تسجيل الدخول والصلاحيات ومراجعة OAuth 2.0 وOpenID Connect وAccess Tokens.",
      },
      {
        id: "troubleshooting-11",
        title: "Security Architecture Vulnerabilities",
        url: "https://owasp.org/www-project-top-ten/",
        note: "مراجعة الحدود الأمنية وصلاحيات الوصول والتشفير وإدارة الأسرار وتقييم المخاطر الأمنية.",
      },
      {
        id: "troubleshooting-12",
        title: "Data Consistency Issues",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/",
        note: "تحليل مشكلات تزامن البيانات بين الخدمات وقواعد البيانات ومراجعة Transaction Management وEventual Consistency.",
      },
      {
        id: "troubleshooting-13",
        title: "Event Message Processing Failures",
        url: "https://www.enterpriseintegrationpatterns.com/",
        note: "مراجعة Message Brokers وQueue Configuration وDead Letter Queues وآليات إعادة معالجة الرسائل.",
      },
      {
        id: "troubleshooting-14",
        title: "Legacy System Integration Problems",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
        note: "تحليل صعوبات التكامل بين الأنظمة القديمة والحديثة ومراجعة API Gateways وAdapters وIntegration Layers.",
      },
      {
        id: "troubleshooting-15",
        title: "Slow Application Response Time",
        url: "https://opentelemetry.io/docs/",
        note: "استخدام Distributed Tracing وPerformance Metrics لتحديد الخدمات أو قواعد البيانات المسؤولة عن التأخير.",
      },
      {
        id: "troubleshooting-16",
        title: "Network Latency Issues",
        url: "https://aws.amazon.com/architecture/",
        note: "تحليل زمن الاتصال بين مكونات النظام ومراجعة Network Routing وDNS وRegion Selection وData Transfer.",
      },
      {
        id: "troubleshooting-17",
        title: "Disaster Recovery Plan Failure",
        url: "https://aws.amazon.com/disaster-recovery/",
        note: "مراجعة خطط النسخ الاحتياطي والاستعادة واختبار RTO وRPO والتأكد من إمكانية استرجاع الخدمات والبيانات.",
      },
      {
        id: "troubleshooting-18",
        title: "Cloud Migration Problems",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "تحليل مشكلات نقل التطبيقات والبيانات إلى Cloud ومراجعة Dependencies وNetworking وSecurity وMigration Strategy.",
      },
      {
        id: "troubleshooting-19",
        title: "Monolithic Application Bottlenecks",
        url: "https://martinfowler.com/articles/microservices.html",
        note: "تحليل ارتباط مكونات التطبيق وصعوبة التوسع المستقل وتقييم فرص Modularization أو الانتقال التدريجي إلى Microservices.",
      },
      {
        id: "troubleshooting-20",
        title: "API Gateway Bottlenecks",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing",
        note: "مراجعة Routing وRate Limiting وAuthentication وCaching وأداء API Gateway تحت ضغط الطلبات.",
      },
      {
        id: "troubleshooting-21",
        title: "Configuration Management Issues",
        url: "https://developer.hashicorp.com/terraform/docs",
        note: "معالجة اختلاف إعدادات Development وTesting وProduction ومراجعة Configuration Management وSecrets Management.",
      },
      {
        id: "troubleshooting-22",
        title: "Infrastructure as Code Drift",
        url: "https://developer.hashicorp.com/terraform/docs",
        note: "اكتشاف الاختلاف بين البنية التحتية الفعلية والتعريفات الموجودة في Terraform ومراجعة State وConfiguration Changes.",
      },
      {
        id: "troubleshooting-23",
        title: "Observability Gaps",
        url: "https://opentelemetry.io/docs/",
        note: "معالجة نقص الرؤية التشغيلية بإضافة Logs وMetrics وTraces وربطها بلوحات مراقبة وتنبيهات مناسبة.",
      },
      {
        id: "troubleshooting-24",
        title: "Multi-Tenant Data Isolation Problems",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview",
        note: "مراجعة عزل بيانات العملاء والصلاحيات وآليات الوصول لمنع تسرب البيانات بين Tenants.",
      },
      {
        id: "troubleshooting-25",
        title: "Serverless Cold Start Issues",
        url: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
        note: "تحليل تأخير بدء تشغيل Functions ومراجعة حجم الحزم والاعتماديات وإعدادات الموارد واستراتيجيات تحسين الأداء.",
      },
      {
        id: "troubleshooting-26",
        title: "Caching Inconsistency",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside",
        note: "تحليل اختلاف البيانات بين Cache وDatabase ومراجعة Cache Invalidation وExpiration Policies وآليات تحديث البيانات.",
      },
      {
        id: "troubleshooting-27",
        title: "Architecture Design Does Not Meet Business Requirements",
        url: "https://www.opengroup.org/togaf",
        note: "إعادة مراجعة Business Requirements وFunctional Requirements وNon-Functional Requirements وربط القرارات المعمارية بأهداف المشروع.",
      },
      {
        id: "troubleshooting-28",
        title: "Vendor Lock-in Risks",
        url: "https://www.cncf.io/",
        note: "تقييم الاعتماد على خدمات مزود واحد ومراجعة Portability وInteroperability وتكلفة الانتقال إلى مزود آخر.",
      },
      {
        id: "troubleshooting-29",
        title: "Architecture Documentation Outdated",
        url: "https://c4model.com/",
        note: "مراجعة المخططات والقرارات المعمارية وتحديث Architecture Documentation بما يعكس البنية الفعلية للنظام.",
      },
      {
        id: "troubleshooting-30",
        title: "Solution Architecture Performance and Reliability Issues",
        url: "https://sre.google/sre-book/table-of-contents/",
        note: "تنفيذ Architecture Review شامل لتحديد مخاطر الأداء والاعتمادية والتوسع والأمان ووضع خطة تحسين قابلة للقياس.",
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
          title: "مراجعة Solution Architecture Documentation",
          url: "https://c4model.com/",
          note: "قراءة مخططات النظام والتعرف على مكونات التطبيق والخدمات وقواعد البيانات والعلاقات بينها.",
        },
        {
          id: "junior-day-2",
          title: "تحليل Technical Requirements",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "مراجعة المتطلبات الوظيفية والتقنية وفهم احتياجات المشروع وتجهيز قائمة بالمتطلبات الأساسية.",
        },
        {
          id: "junior-day-3",
          title: "دراسة Cloud Services",
          url: "https://aws.amazon.com/getting-started/",
          note: "التعرف على الخدمات السحابية المستخدمة في المشروع وفهم دور Compute وStorage وNetworking.",
        },
        {
          id: "junior-day-4",
          title: "مراجعة API Documentation",
          url: "https://swagger.io/docs/",
          note: "مراجعة واجهات API والتعرف على Endpoints وRequest وResponse وAuthentication وآليات التكامل.",
        },
        {
          id: "junior-day-5",
          title: "فهم Database Architecture",
          url: "https://www.postgresql.org/docs/",
          note: "مراجعة تصميم قواعد البيانات والعلاقات والجداول والفهارس وطريقة اتصال التطبيقات بها.",
        },
        {
          id: "junior-day-6",
          title: "إنشاء Architecture Diagrams",
          url: "https://c4model.com/",
          note: "إعداد مخططات Context وContainer لتوضيح مكونات النظام وطريقة التواصل بينها تحت إشراف الفريق.",
        },
        {
          id: "junior-day-7",
          title: "مراجعة Security Requirements",
          url: "https://owasp.org/www-project-top-ten/",
          note: "التعرف على متطلبات الأمان ومراجعة Authentication وAuthorization وEncryption.",
        },
        {
          id: "junior-day-8",
          title: "متابعة Microservices Communication",
          url: "https://microservices.io/",
          note: "دراسة كيفية تواصل الخدمات المختلفة باستخدام REST APIs وMessaging والتعرف على Dependencies.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة Infrastructure Configuration",
          url: "https://developer.hashicorp.com/terraform/docs",
          note: "مراجعة إعدادات البنية التحتية وملفات Infrastructure as Code وفهم الموارد المستخدمة.",
        },
        {
          id: "junior-day-10",
          title: "متابعة Performance Metrics",
          url: "https://opentelemetry.io/docs/",
          note: "مراجعة مؤشرات أداء النظام والتعرف على Latency وThroughput وError Rates واستهلاك الموارد.",
        },
        {
          id: "junior-day-11",
          title: "المشاركة في Technical Meetings",
          url: "https://martinfowler.com/articles/microservices.html",
          note: "حضور الاجتماعات التقنية مع Developers وDevOps وQA لفهم القرارات المعمارية والتحديات الحالية.",
        },
        {
          id: "junior-day-12",
          title: "تحديث Architecture Documentation",
          url: "https://adr.github.io/",
          note: "تحديث المخططات والتوثيق الفني وتسجيل التغييرات والقرارات المعمارية التي تم الاتفاق عليها.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "قيادة Solution Architecture Review",
          url: "https://www.opengroup.org/togaf",
          note: "مراجعة المعمارية الحالية والتأكد من توافقها مع أهداف العمل والمتطلبات الوظيفية وغير الوظيفية.",
        },
        {
          id: "senior-day-2",
          title: "تحليل Business Requirements",
          url: "https://www.opengroup.org/togaf",
          note: "الاجتماع مع أصحاب المصلحة لفهم احتياجات العمل وتحويلها إلى Solution Architecture واضحة وقابلة للتنفيذ.",
        },
        {
          id: "senior-day-3",
          title: "تصميم High-Level Architecture",
          url: "https://c4model.com/",
          note: "تحديد المكونات الأساسية للنظام والخدمات وقواعد البيانات والتكاملات والحدود بين الأنظمة.",
        },
        {
          id: "senior-day-4",
          title: "تقييم Architecture Alternatives",
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "مقارنة البدائل التقنية من حيث الأداء والتكلفة والأمان والتوسع والتعقيد التشغيلي واختيار الحل الأنسب.",
        },
        {
          id: "senior-day-5",
          title: "قيادة Cloud Architecture Design",
          url: "https://aws.amazon.com/architecture/",
          note: "تصميم وإدارة البنية السحابية وتحديد الخدمات والمناطق والموارد واستراتيجيات التوافر والتعافي.",
        },
        {
          id: "senior-day-6",
          title: "مراجعة Microservices Architecture",
          url: "https://microservices.io/",
          note: "مراجعة تقسيم الخدمات وحدود المسؤوليات والتكامل وإدارة البيانات والاستقلالية بين الخدمات.",
        },
        {
          id: "senior-day-7",
          title: "التنسيق مع Development Teams",
          url: "https://github.com/",
          note: "مناقشة القرارات التقنية مع فرق Backend وFrontend ومراجعة مدى توافق التنفيذ مع التصميم المعماري.",
        },
        {
          id: "senior-day-8",
          title: "مراجعة Security Architecture",
          url: "https://owasp.org/www-project-application-security-verification-standard/",
          note: "تقييم المخاطر الأمنية ومراجعة Identity Management وAccess Control وEncryption وSecurity Boundaries.",
        },
        {
          id: "senior-day-9",
          title: "إدارة System Integration Strategy",
          url: "https://www.enterpriseintegrationpatterns.com/",
          note: "تحديد استراتيجيات التكامل بين الأنظمة والخدمات الداخلية والخارجية واختيار أنماط التواصل المناسبة.",
        },
        {
          id: "senior-day-10",
          title: "مراجعة Scalability and Performance",
          url: "https://aws.amazon.com/architecture/well-architected/",
          note: "تحليل قابلية التوسع والأداء وتحديد نقاط الاختناق ووضع حلول للتعامل مع نمو الاستخدام والبيانات.",
        },
        {
          id: "senior-day-11",
          title: "إدارة Architecture Decision Records",
          url: "https://adr.github.io/",
          note: "توثيق القرارات المعمارية والبدائل التي تمت دراستها والأسباب التقنية والتجارية وراء اختيار كل حل.",
        },
        {
          id: "senior-day-12",
          title: "مراجعة Infrastructure and DevOps Strategy",
          url: "https://developer.hashicorp.com/terraform/docs",
          note: "التنسيق مع DevOps لمراجعة Infrastructure as Code وCI/CD وDeployment Strategy وإدارة البيئات.",
        },
        {
          id: "senior-day-13",
          title: "إدارة Technical Risk Assessment",
          url: "https://learn.microsoft.com/en-us/azure/architecture/framework/",
          note: "تحديد المخاطر المتعلقة بالأمان والأداء والتكلفة والتكامل والاعتمادية ووضع خطط للتعامل معها.",
        },
        {
          id: "senior-day-14",
          title: "مراجعة Architecture Cost Optimization",
          url: "https://www.finops.org/framework/",
          note: "تحليل التكلفة الحالية والمتوقعة للبنية التقنية ومقارنة الخدمات والبدائل لتحسين كفاءة الإنفاق.",
        },
        {
          id: "senior-day-15",
          title: "قيادة Legacy Modernization Projects",
          url: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
          note: "تحديد استراتيجية تحديث الأنظمة القديمة وتقييم مخاطر الانتقال وخطة التنفيذ المرحلية.",
        },
        {
          id: "senior-day-16",
          title: "مراجعة High Availability and Disaster Recovery",
          url: "https://aws.amazon.com/disaster-recovery/",
          note: "مراجعة خطط استمرارية الأعمال والنسخ الاحتياطي والتعافي من الكوارث واختبار متطلبات RTO وRPO.",
        },
        {
          id: "senior-day-17",
          title: "قيادة Architecture Workshops",
          url: "https://www.opengroup.org/togaf",
          note: "إدارة ورش عمل تجمع Business وDevelopment وSecurity وInfrastructure للوصول إلى قرارات معمارية مشتركة.",
        },
        {
          id: "senior-day-18",
          title: "إعداد Solution Architecture Roadmap",
          url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
          note: "تحديد مراحل تطوير المعمارية والمشروعات التقنية والأولويات والموارد المطلوبة وربطها بأهداف المؤسسة.",
        },
      ],

aiAssisted: {
  research: {
    title: "AI-Assisted Solution Research",
    description: "استخدام AI للبحث عن الحلول التقنية والخدمات والمنصات المناسبة لمتطلبات العمل، ومقارنة البدائل قبل اختيار Solution Architecture.",
    days: [
      {
        id: "ai-research-1",
        title: "Research Business Solution Alternatives",
        url: "https://chatgpt.com/",
        note: "يستخدم ChatGPT لتحليل Business Requirements والبحث عن حلول تقنية مختلفة تحقق نفس الهدف، مثل بناء Custom Application أو استخدام SaaS Platform أو الاعتماد على Low-Code Platform. يقارن الحلول من حيث التكلفة ووقت التنفيذ والمرونة والاعتماد على الموردين Vendor Lock-in، ثم يتحقق من مدى توافقها مع احتياجات المؤسسة."
      },
      {
        id: "ai-research-2",
        title: "Research Cloud Service Providers",
        url: "https://aws.amazon.com/architecture/",
        note: "يستخدم ChatGPT أو Amazon Q Developer للبحث عن الخدمات المناسبة داخل AWS، ومقارنتها بخدمات Azure وGoogle Cloud عند الحاجة. يدرس Compute وStorage وNetworking وManaged Databases وIntegration Services، ويقارن التكلفة والتوافر والقيود التشغيلية بالرجوع إلى الوثائق الرسمية."
      },
      {
        id: "ai-research-3",
        title: "Research Enterprise Integration Solutions",
        url: "https://www.enterpriseintegrationpatterns.com/",
        note: "يستخدم Perplexity أو Claude للبحث عن طرق ربط الأنظمة الحالية بالحل الجديد، مثل REST APIs وEvent-Driven Architecture وMessage Brokers وEnterprise Service Bus وiPaaS. يقارن خيارات التكامل بناءً على حجم البيانات واحتياجات Real-Time Processing والاعتمادية وتعقيد التشغيل."
      },
      {
        id: "ai-research-4",
        title: "Research SaaS and Enterprise Platforms",
        url: "https://www.perplexity.ai/",
        note: "يستخدم Perplexity للبحث عن منصات جاهزة تلبي احتياجات المؤسسة، مثل CRM وERP وHRMS وPayment Gateways وCustomer Support Platforms. يقارن خصائص المنتجات وواجهات API وخيارات التخصيص والتكامل والتسعير، ويتأكد من أن المنصة تدعم المتطلبات الفعلية قبل ترشيحها."
      },
      {
        id: "ai-research-5",
        title: "Research Security and Compliance Solutions",
        url: "https://www.nist.gov/cyberframework",
        note: "يستخدم Claude أو ChatGPT للبحث عن الحلول الأمنية المناسبة للـ Identity Management وAccess Control وEncryption وSecrets Management وAudit Logging. يستعين بمراجع NIST وOWASP لتحديد الضوابط المطلوبة، ويراعي المتطلبات التنظيمية ومكان تخزين البيانات وخصوصية المستخدمين."
      },
      {
        id: "ai-research-6",
        title: "Research Total Cost of Ownership",
        url: "https://www.finops.org/framework/",
        note: "يستخدم ChatGPT لتحليل التكاليف المتوقعة للحلول التقنية، بما يشمل Cloud Infrastructure وSoftware Licenses وThird-Party Services وMaintenance وSupport. يقارن Total Cost of Ownership بين البدائل ويحدد التكاليف المخفية ومخاطر زيادة الاستهلاك، ثم يتحقق من التقديرات باستخدام Pricing Calculators الرسمية."
      }
    ]
  },

  analysis: {
    title: "AI-Assisted Solution Analysis",
    description: "استخدام AI لتحليل متطلبات العمل والأنظمة الحالية والتكاملات والتكلفة والمخاطر، وتقييم مدى ملاءمة الحل المقترح.",
    days: [
      {
        id: "ai-analysis-1",
        title: "Analyze Business Requirements",
        url: "https://www.atlassian.com/agile/product-management/requirements",
        note: "يستخدم Claude أو ChatGPT لتحليل Business Requirements وUser Stories وAcceptance Criteria، واستخراج Functional Requirements وNon-Functional Requirements. يحدد المتطلبات المتعارضة أو الناقصة، ويحوّلها إلى Solution Capabilities واضحة يمكن ربطها بمكونات الحل."
      },
      {
        id: "ai-analysis-2",
        title: "Analyze Existing Enterprise Systems",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        note: "يستخدم Claude Code لفحص ملفات التوثيق وAPI Specifications وConfiguration Files المتاحة للأنظمة الحالية. يحلل التقنيات المستخدمة والـ Dependencies والـ Integration Points، ويجهز System Inventory يوضح الأنظمة التي يمكن إعادة استخدامها والأنظمة التي تحتاج إلى تطوير أو استبدال."
      },
      {
        id: "ai-analysis-3",
        title: "Evaluate Solution Architecture Alternatives",
        url: "https://chatgpt.com/",
        note: "يعرض على ChatGPT عدة حلول مقترحة للمشكلة نفسها، مثل Cloud-Native Solution مقابل Hybrid Architecture أو SaaS Integration مقابل Custom Development. يطلب مقارنة منظمة وفقًا لمعايير Performance وSecurity وScalability وImplementation Cost وTime to Market، ثم يراجع النتائج مع أصحاب المصلحة."
      },
      {
        id: "ai-analysis-4",
        title: "Analyze System Integration Dependencies",
        url: "https://www.enterpriseintegrationpatterns.com/",
        note: "يستخدم AI لتحليل قائمة الأنظمة والـ APIs والـ External Services المطلوبة للحل، وتحديد اتجاه تدفق البيانات والاعتماديات ونقاط التكامل. يكتشف احتمالات Tight Coupling وSingle Points of Failure ومشكلات Data Consistency، ثم يتحقق من العلاقات باستخدام Integration Documentation."
      },
      {
        id: "ai-analysis-5",
        title: "Analyze Cloud Architecture and Capacity",
        url: "https://calculator.aws/",
        note: "يستخدم AWS Pricing Calculator مع ChatGPT أو Amazon Q Developer لتحليل الموارد المطلوبة بناءً على عدد المستخدمين وحجم البيانات والطلبات المتوقعة. يقارن خيارات Compute وStorage وDatabase وNetworking، ويحدد افتراضات Capacity Planning التي يجب اختبارها قبل اعتماد التصميم."
      },
      {
        id: "ai-analysis-6",
        title: "Assess Solution Security Risks",
        url: "https://owasp.org/www-project-application-security-verification-standard/",
        note: "يستخدم AI لمراجعة مكونات الحل وحدود الثقة وتدفق البيانات ونقاط التكامل الخارجية، والمساعدة في إعداد Threat Model. يحدد مخاطر مثل Unauthorized Access وData Exposure وInsecure API Integration وPrivilege Escalation، ثم يراجعها مع Security Team باستخدام معايير OWASP."
      },
      {
        id: "ai-analysis-7",
        title: "Analyze Migration and Modernization Risks",
        url: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
        note: "يستخدم Claude أو ChatGPT لتحليل النظام القديم وتحديد مخاطر الانتقال إلى الحل الجديد، مثل Data Migration وIntegration Compatibility وDowntime وLegacy Dependencies. يقارن استراتيجيات Rehost وReplatform وRefactor وReplace، ويجهز Migration Risk Assessment بخطوات تخفيف المخاطر."
      }
    ]
  },

  production: {
    title: "AI-Assisted Solution Design & Documentation",
    description: "استخدام AI لإنتاج Solution Architecture Diagrams وTechnical Proposals وIntegration Specifications وImplementation Roadmaps.",
    days: [
      {
        id: "ai-production-1",
        title: "Create Solution Architecture Diagrams",
        url: "https://www.eraser.io/",
        note: "يستخدم Eraser AI أو Mermaid مع ChatGPT لتحويل متطلبات العمل إلى Solution Architecture Diagrams توضح الأنظمة والخدمات وقواعد البيانات والتكاملات الخارجية. يراجع حدود كل نظام ومسؤولياته وتدفق البيانات بين المكونات قبل مشاركة التصميم مع الفريق."
      },
      {
        id: "ai-production-2",
        title: "Prepare Solution Architecture Proposal",
        url: "https://www.atlassian.com/software/confluence",
        note: "يستخدم Claude أو ChatGPT لتحويل نتائج تحليل المتطلبات والبدائل التقنية إلى Solution Architecture Proposal تشمل Business Context وProposed Solution وSystem Components وIntegration Strategy وSecurity وCost Considerations. ينظم المستند في Confluence ويراجعه مع Business Stakeholders وTechnical Teams."
      },
      {
        id: "ai-production-3",
        title: "Design API Integration Specifications",
        url: "https://swagger.io/specification/",
        note: "يستخدم AI للمساعدة في إعداد OpenAPI Specifications التي توضح Endpoints وRequest Schemas وResponse Models وAuthentication وError Handling. يراجع العقود مع الفرق المسؤولة عن الأنظمة المتكاملة ويتأكد من توافقها مع متطلبات تبادل البيانات."
      },
      {
        id: "ai-production-4",
        title: "Create Cloud Architecture Designs",
        url: "https://aws.amazon.com/architecture/",
        note: "يستخدم Amazon Q Developer وChatGPT للمساعدة في تصميم Cloud Architecture تشمل Compute وStorage وNetworking وManaged Services وSecurity Controls. ينشئ مسودة للتصميم ويحدد مناطق التوافر والاعتماديات وخيارات التوسع، ثم يراجعها وفقًا لمتطلبات Reliability وSecurity وCost Optimization."
      },
      {
        id: "ai-production-5",
        title: "Prepare Data Flow and Integration Diagrams",
        url: "https://mermaid.js.org/",
        note: "يستخدم ChatGPT أو Claude لإنشاء Sequence Diagrams وData Flow Diagrams توضح انتقال البيانات بين الأنظمة ومراحل المعالجة والـ APIs والـ Message Brokers. يحدد مصادر البيانات والأنظمة المستقبلة ونقاط التحقق والتحويل، ويتأكد من أن الرسم يعكس Integration Requirements."
      },
      {
        id: "ai-production-6",
        title: "Generate Architecture Decision Records",
        url: "https://adr.github.io/",
        note: "يستخدم AI لصياغة Architecture Decision Records توضح المشكلة والبدائل والقرار النهائي والنتائج المتوقعة. يوثق قرارات مثل اختيار Cloud Provider أو Integration Platform أو Database Strategy، ويربط كل قرار بالأسباب التجارية والقيود التقنية."
      },
      {
        id: "ai-production-7",
        title: "Build Solution Implementation Roadmap",
        url: "https://www.atlassian.com/agile/project-management/roadmaps",
        note: "يستخدم ChatGPT لتحويل Solution Architecture إلى مراحل تنفيذ تشمل Infrastructure Setup وCore Services وSystem Integrations وSecurity وTesting وDeployment. يحدد Dependencies وMilestones والمخاطر والموارد المطلوبة، ثم يراجع الجدول مع Project Manager وEngineering Leads."
      }
    ]
  },

  automation: {
    title: "AI-Assisted Solution Workflow Automation",
    description: "ربط أدوات AI بمنصات العمل والتوثيق والمراقبة لتسهيل تحليل المتطلبات وتحديث التصميمات ومتابعة التكاملات والتكاليف.",
    days: [
      {
        id: "ai-automation-1",
        title: "Automate Requirements Analysis",
        url: "https://n8n.io/",
        note: "يستخدم n8n لربط Jira أو Confluence مع نموذج AI، بحيث يؤدي إنشاء Requirement جديدة إلى تشغيل Workflow يستخرج المتطلبات والقيود والأنظمة المتأثرة. ينشئ مسودة تحليل أولية ويرسلها إلى Solution Architect للمراجعة قبل اعتمادها."
      },
      {
        id: "ai-automation-2",
        title: "Automate Solution Documentation Updates",
        url: "https://github.com/features/actions",
        note: "يستخدم GitHub Actions مع أدوات AI لمتابعة تغييرات Architecture Files وOpenAPI Specifications وInfrastructure Configurations. عند حدوث تغيير، يتم إعداد ملخص يوضح تأثيره على التوثيق والتكاملات، ثم يراجع المهندس التحديثات قبل دمجها."
      },
      {
        id: "ai-automation-3",
        title: "Automate API Contract Validation",
        url: "https://www.speakeasy.com/",
        note: "يستخدم أدوات مثل Speakeasy مع OpenAPI Specifications لتوليد SDKs والتحقق من توافق العقود، ويمكن ربط الفحوصات بـ CI/CD. يستعين بـ AI في تفسير Breaking Changes وتحديد الأنظمة المتأثرة، ويتأكد من توافق التعديلات مع المستهلكين الحاليين للـ APIs."
      },
      {
        id: "ai-automation-4",
        title: "Automate Cloud Cost Monitoring",
        url: "https://www.finops.org/",
        note: "يربط بيانات Cloud Billing وCost Management بمنصات التحليل، ويستخدم AI للمساعدة في تفسير ارتفاع الإنفاق واكتشاف الموارد غير المستغلة. يقارن Actual Cost مع Budget والتوقعات، ويرسل تنبيهات إلى الفريق عند تجاوز الحدود المحددة."
      },
      {
        id: "ai-automation-5",
        title: "Automate Architecture Compliance Checks",
        url: "https://www.openpolicyagent.org/",
        note: "يستخدم Open Policy Agent لكتابة وتشغيل Policies تتحقق من الالتزام بالقواعد الأمنية والتشغيلية في Kubernetes وInfrastructure Configurations. يستعين بـ AI للمساعدة في إعداد السياسات وشرح المخالفات، ويختبرها قبل تطبيقها على بيئات الإنتاج."
      },
      {
        id: "ai-automation-6",
        title: "Automate Solution Knowledge Retrieval",
        url: "https://www.langchain.com/",
        note: "يستخدم LangChain لبناء نظام RAG يسترجع المعلومات من Architecture Documentation وADRs وAPI Specifications وEnterprise Knowledge Base. يتيح للفريق الاستفسار عن الأنظمة والتكاملات والقرارات السابقة، مع إظهار المستندات التي استندت إليها الإجابة."
      }
    ]
  },

  appBuilder: {
    title: "AI Solution & Enterprise Application Builders",
    description: "استخدام AI Platforms لبناء نماذج أولية للحلول المؤسسية وتطبيقات الأعمال وواجهات التكامل، واختبار مدى ملاءمتها لمتطلبات المؤسسة قبل الاستثمار في التنفيذ الكامل.",
    days: [
      {
        id: "ai-builder-1",
        title: "Build Business Application Prototypes",
        url: "https://replit.com/ai",
        note: "يستخدم Replit Agent لبناء Prototype لتطبيق أعمال انطلاقًا من وصف المتطلبات، مثل Customer Portal أو Internal Management System أو Service Request Application. يختبر تدفق المستخدم والوظائف الأساسية ويعرض النموذج على أصحاب المصلحة لجمع الملاحظات قبل اعتماد Solution Design."
      },
      {
        id: "ai-builder-2",
        title: "Build Enterprise Workflow Applications",
        url: "https://www.microsoft.com/en-us/power-platform",
        note: "يستخدم Microsoft Power Platform وCopilot لبناء نماذج أولية لتطبيقات الأعمال وWorkflows، مثل Approval Systems وInternal Operations Applications. يربط Power Apps وPower Automate بمصادر البيانات المناسبة، ويراجع صلاحيات الوصول والتكامل مع الأنظمة المؤسسية."
      },
      {
        id: "ai-builder-3",
        title: "Build AI-Powered Business Applications",
        url: "https://lovable.dev/",
        note: "يستخدم Lovable لإنشاء Prototype لواجهات تطبيقات الأعمال وربطها بخدمات Backend مثل Supabase. يختبر User Flows وAuthentication وDatabase Interactions، ثم يحدد ما إذا كان الحل يحتاج إلى Backend مخصص أو Enterprise Integrations إضافية."
      },
      {
        id: "ai-builder-4",
        title: "Build Enterprise Integration Workflows",
        url: "https://www.make.com/",
        note: "يستخدم Make أو n8n لبناء نماذج Integration Workflows تربط CRM وERP وEmail وPayment Services وExternal APIs. يختبر Data Mapping وError Handling وRetry Logic وAuthentication، ويحدد ما إذا كانت منصة Automation مناسبة أم أن المؤسسة تحتاج إلى Integration Middleware مخصص."
      },
      {
        id: "ai-builder-5",
        title: "Build Cloud Solution Prototypes",
        url: "https://aws.amazon.com/q/developer/",
        note: "يستخدم Amazon Q Developer للمساعدة في تصميم وتنفيذ Cloud Prototype على AWS، مثل Serverless Application أو API-Based Solution أو Event-Driven Workflow. يراجع Infrastructure Components وIAM Permissions وNetworking وEstimated Costs قبل تحويل النموذج إلى تصميم قابل للتنفيذ."
      },
      {
        id: "ai-builder-6",
        title: "Build API Integration Prototypes",
        url: "https://postman.com/",
        note: "يستخدم Postman مع AI Features المتاحة لإنشاء وتجربة API Requests وCollections وAPI Documentation. يربط أكثر من API في سيناريو تكامل تجريبي، ويتحقق من Authentication وData Transformation وError Responses قبل اعتماد Integration Design."
      },
      {
        id: "ai-builder-7",
        title: "Build Enterprise Architecture Models",
        url: "https://www.leanix.net/",
        note: "يستخدم SAP LeanIX لإدارة Enterprise Architecture Repository وربط Business Capabilities بالتطبيقات والأنظمة والتقنيات والاعتماديات. يستعين بقدرات AI المتاحة للمساعدة في تحليل البيانات والتوثيق، ويستخدم النماذج لتقييم تأثير استبدال أو تحديث الأنظمة."
      },
      {
        id: "ai-builder-8",
        title: "Build Solution Cost Estimation Models",
        url: "https://calculator.aws/",
        note: "يستخدم AWS Pricing Calculator مع أدوات AI لبناء نماذج تقديرية لتكلفة الحل، تشمل Compute وStorage وNetworking وManaged Services. يقارن أكثر من Deployment Option ويختبر تأثير نمو المستخدمين وحجم البيانات على التكلفة، ثم يوثق الافتراضات التي بُني عليها التقدير."
      }
    ]
  }
},

aiAgent: {
  singleAgent: {
    title: "AI Agent - Solution Architecture Execution",
    description: "استخدام Coding Agent أو AI Agent بصلاحيات محددة لتحليل الأنظمة والمتطلبات وإنتاج التصميمات والمستندات ومخرجات التكامل متعددة الخطوات.",
    days: [
      {
        id: "ai-agent-single-1",
        title: "Analyze Enterprise System Landscape",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        note: "يشغّل Claude Code داخل مستودعات المشروع وملفات التوثيق المتاحة، ويطلب منه تحليل الأنظمة والخدمات والـ APIs والـ Dependencies. ينتج System Landscape يوضح الأنظمة الحالية ومسؤولية كل نظام والأنظمة التي تتبادل البيانات معه، مع ربط النتائج بمصادرها الفعلية."
      },
      {
        id: "ai-agent-single-2",
        title: "Convert Business Requirements into Solution Design",
        url: "https://www.cursor.com/",
        note: "يستخدم Cursor Agent أو Claude Code لتحليل Requirements وملفات المشروع وإنشاء مسودة Solution Design تشمل Components وInterfaces وData Flows وIntegration Points. يراجع المهندس التصميم مقابل المتطلبات الوظيفية وغير الوظيفية قبل اعتماده."
      },
      {
        id: "ai-agent-single-3",
        title: "Generate Complete Solution Architecture Documentation",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        note: "يكلف Claude Code بفحص المستندات والـ API Contracts والـ Infrastructure Files وإنشاء Architecture Documentation منظمة. ينتج System Context وContainer Descriptions وIntegration Specifications وADRs، ويتأكد من أن كل معلومة متوافقة مع الملفات والمصادر المتاحة."
      },
      {
        id: "ai-agent-single-4",
        title: "Generate and Validate Integration Code",
        url: "https://docs.github.com/en/copilot",
        note: "يستخدم GitHub Copilot Coding Agent أو Claude Code لإنشاء مسودات Integration Code بين الأنظمة بناءً على API Contracts المعتمدة. ينفذ تعديلات محدودة ويشغل الاختبارات المتاحة ويفحص Error Handling وAuthentication، مع مراجعة المطور المسؤول قبل الدمج."
      },
      {
        id: "ai-agent-single-5",
        title: "Build Cloud Infrastructure Prototypes",
        url: "https://aws.amazon.com/q/developer/",
        note: "يستخدم Amazon Q Developer أو Claude Code لإنشاء مسودات Terraform أو CloudFormation أو AWS CDK بناءً على Solution Design. يراجع Resource Dependencies وIAM Policies وNetwork Configuration، ويشغل Validation وPlan قبل السماح بأي تطبيق فعلي."
      },
      {
        id: "ai-agent-single-6",
        title: "Perform Solution Impact Analysis",
        url: "https://www.cursor.com/",
        note: "يكلف Cursor Agent بتحليل تأثير تغيير تقني، مثل استبدال CRM أو تغيير Database أو إضافة Payment Provider. يبحث في الملفات والتكاملات المتأثرة ويجهز Dependency Map وMigration Considerations وTesting Requirements، ثم يراجع النتائج مع الفرق المسؤولة."
      },
      {
        id: "ai-agent-single-7",
        title: "Prepare Solution Migration Plan",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        note: "يستخدم Claude Code لتحليل Legacy System وتجهيز Migration Plan تشمل مراحل الانتقال والأنظمة المتأثرة وData Migration وIntegration Changes وRollback Strategy. يطلب منه تحديد الافتراضات والمخاطر غير المحسومة، ثم يعتمد الفريق الخطة قبل تنفيذ أي تغيير."
      }
    ]
  },

  multiAgent: {
    title: "Multi-Agent Solution Architecture Team",
    description: "فريق من AI Agents يتعاون على فهم Business Requirements والبحث عن الحلول وتحليلها وإنتاج Solution Design، مع Supervisor Agent ينسق النتائج ويجهز المقترح للمراجعة البشرية.",
    agents: {
      researchAgent: {
        title: "Solution Research Agent",
        description: "مسؤول عن البحث عن الحلول والمنصات والخدمات التقنية ومقارنة البدائل بناءً على احتياجات المؤسسة.",
        days: [
          {
            id: "multi-research-1",
            title: "Research Business and Technical Solutions",
            url: "https://www.perplexity.ai/",
            note: "يستقبل Business Requirements من Supervisor Agent ويبحث عن الحلول التي يمكن أن تحققها، مثل SaaS Products أو Custom Applications أو Enterprise Platforms. يجمع معلومات عن الوظائف والتكاملات والقيود والتكلفة من المصادر الرسمية ويقدم قائمة بالبدائل."
          },
          {
            id: "multi-research-2",
            title: "Research Cloud and Infrastructure Options",
            url: "https://aws.amazon.com/architecture/",
            note: "يبحث عن الخدمات السحابية المناسبة ويقارن الخيارات المتاحة في AWS وAzure وGoogle Cloud وفقًا لمتطلبات النظام. يحدد الخدمات المقترحة للتخزين والمعالجة والشبكات والنسخ الاحتياطي والتعافي، ويرفق المراجع الرسمية وقيود كل اختيار."
          },
          {
            id: "multi-research-3",
            title: "Research Integration Platforms",
            url: "https://www.enterpriseintegrationpatterns.com/",
            note: "يبحث عن منصات وأنماط التكامل المناسبة لربط الأنظمة، مثل API Management وMessage Brokers وiPaaS وEvent-Driven Integration. يقارن الحلول من حيث البروتوكولات والأمان وحجم البيانات والاعتمادية وسهولة الإدارة."
          }
        ]
      },

      analysisAgent: {
        title: "Solution Analysis Agent",
        description: "مسؤول عن تحليل المتطلبات والأنظمة الحالية والبدائل والمخاطر والتكلفة وتحديد مدى ملاءمة كل حل.",
        days: [
          {
            id: "multi-analysis-1",
            title: "Analyze Business and Technical Requirements",
            url: "https://chatgpt.com/",
            note: "يستقبل المتطلبات ونتائج Research Agent ويحولها إلى Solution Capabilities وFunctional Requirements وNon-Functional Requirements. يحدد المتطلبات الناقصة والتعارضات والقيود، ويربط كل Requirement بمكون تقني أو خدمة مطلوبة."
          },
          {
            id: "multi-analysis-2",
            title: "Evaluate Solution Alternatives",
            url: "https://chatgpt.com/",
            note: "يقارن البدائل التي جمعها Research Agent وفقًا لمعايير Cost وSecurity وScalability وPerformance وImplementation Complexity وVendor Lock-in. يقدم Scoring Matrix وتوصية مبررة، مع توضيح الافتراضات التي قد تؤثر على الاختيار."
          },
          {
            id: "multi-analysis-3",
            title: "Analyze Integration and Security Risks",
            url: "https://owasp.org/",
            note: "يفحص تدفق البيانات والـ Integration Points والـ External Dependencies في الحل المقترح. يحدد مخاطر Unauthorized Access وData Leakage وSingle Points of Failure وIntegration Failures، ويجهز Risk Register يتضمن Impact وLikelihood وخيارات المعالجة."
          },
          {
            id: "multi-analysis-4",
            title: "Estimate Solution Cost and Feasibility",
            url: "https://www.finops.org/framework/",
            note: "يحلل تقديرات التكلفة واحتياجات البنية التحتية والتراخيص والموارد البشرية ومدة التنفيذ. يقارن Total Cost of Ownership بين البدائل ويحدد مخاطر التشغيل والتوسع، ثم يقدم Feasibility Assessment إلى Supervisor Agent."
          }
        ]
      },

      executionAgent: {
        title: "Solution Execution Agent",
        description: "مسؤول عن تحويل الحل الذي تم اختياره إلى مخرجات عملية تشمل Architecture Diagrams وIntegration Specifications وPrototypes وImplementation Plans.",
        days: [
          {
            id: "multi-execution-1",
            title: "Generate Solution Architecture Diagrams",
            url: "https://mermaid.js.org/",
            note: "يستقبل التصميم المعتمد من Analysis Agent وينشئ Architecture Diagrams توضح الأنظمة والمكونات والخدمات السحابية وقواعد البيانات والتكاملات الخارجية. يراجع تطابق الرسومات مع المتطلبات والقرارات المعتمدة قبل تسليمها."
          },
          {
            id: "multi-execution-2",
            title: "Create Integration Specifications",
            url: "https://swagger.io/specification/",
            note: "ينشئ مسودات OpenAPI Specifications وIntegration Documents بناءً على الأنظمة التي يجب ربطها. يحدد Endpoints وData Schemas وAuthentication وError Handling وCommunication Flow، ويشغل Validation على المواصفات."
          },
          {
            id: "multi-execution-3",
            title: "Build Solution Prototype",
            url: "https://replit.com/ai",
            note: "يستخدم Replit Agent أو أدوات بناء التطبيقات المناسبة لإنشاء Prototype يوضح الوظائف الأساسية وتدفق البيانات بين المكونات. يختبر السيناريوهات الرئيسية ويجمع ملاحظات الفريق، مع توضيح ما يحتاج إلى تنفيذ Enterprise-Grade قبل الإنتاج."
          },
          {
            id: "multi-execution-4",
            title: "Prepare Solution Implementation Roadmap",
            url: "https://www.atlassian.com/agile/project-management/roadmaps",
            note: "يحول Solution Design إلى Implementation Roadmap تشمل مراحل التنفيذ والتكامل والاختبار والنشر والاعتماديات بين الفرق. يحدد Deliverables وMilestones وTechnical Risks ويربط كل مرحلة بالمتطلبات التي تحققها."
          }
        ]
      },

      supervisorAgent: {
        title: "Solution Supervisor Agent",
        description: "يدير التعاون بين Research وAnalysis وExecution Agents، ويتأكد من توافق الحل المقترح مع متطلبات العمل والقيود التقنية قبل عرضه على Solution Architect.",
        days: [
          {
            id: "multi-supervisor-1",
            title: "Coordinate Solution Architecture Agents",
            url: "https://www.langchain.com/langgraph",
            note: "يستخدم LangGraph لتنظيم Workflow يبدأ باستقبال Business Requirements ثم يوزع المهام على Research Agent وAnalysis Agent وExecution Agent. يحدد ترتيب التنفيذ والبيانات المطلوبة لكل مرحلة، ويتابع النتائج وحالات الفشل وإعادة المحاولة."
          },
          {
            id: "multi-supervisor-2",
            title: "Validate Solution Requirements Coverage",
            url: "https://www.langchain.com/langgraph",
            note: "يقارن مخرجات Execution Agent مع المتطلبات الأصلية ويتأكد من وجود Mapping بين كل Requirement والمكونات التي تحققها. يحدد المتطلبات التي لم تتم تغطيتها أو التي تحتاج إلى توضيح، ويطلب استكمال التحليل قبل اعتماد المقترح."
          },
          {
            id: "multi-supervisor-3",
            title: "Review Solution Trade-offs and Risks",
            url: "https://www.langchain.com/langgraph",
            note: "يجمع تقارير البدائل والتكلفة والأمان والاعتماديات من Analysis Agent، ويكشف التعارضات بين التوصيات. يجهز ملخصًا يوضح مزايا وعيوب الحل والمخاطر المتبقية والقرارات التي تحتاج إلى موافقة بشرية."
          },
          {
            id: "multi-supervisor-4",
            title: "Prepare Final Solution Architecture Proposal",
            url: "https://www.atlassian.com/software/confluence",
            note: "يجمع نتائج الوكلاء في Solution Architecture Proposal تشمل Business Requirements وRecommended Solution وArchitecture Diagrams وIntegration Strategy وSecurity وCost Estimation وImplementation Roadmap. يعرض المقترح على Solution Architect وأصحاب المصلحة للمراجعة والاعتماد النهائي."
          }
        ]
      }
    }
  }
},

    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * مهارات Solution Architect
     * ----------------------------------------------------- */

    skills: [
      "Solution Architecture",
      "Software Architecture",
      "System Design",
      "Distributed Systems",
      "Microservices Architecture",
      "Monolithic Architecture",
      "Event-Driven Architecture",
      "Domain-Driven Design (DDD)",
      "Cloud Architecture",
      "AWS Architecture",
      "Microsoft Azure",
      "Google Cloud Platform (GCP)",
      "Hybrid Cloud Architecture",
      "Multi-Cloud Architecture",
      "API Design",
      "RESTful APIs",
      "GraphQL",
      "API Gateway",
      "System Integration",
      "Enterprise Architecture",
      "Architecture Design Patterns",
      "Scalability & High Availability",
      "Fault Tolerance",
      "Disaster Recovery",
      "Database Architecture",
      "SQL & NoSQL Databases",
      "Data Architecture",
      "Caching Strategies",
      "Message Queues",
      "Kafka & RabbitMQ",
      "Containerization",
      "Docker",
      "Kubernetes",
      "Infrastructure as Code",
      "Terraform",
      "CI/CD Architecture",
      "DevOps Practices",
      "Security Architecture",
      "Identity & Access Management",
      "OAuth 2.0 & OpenID Connect",
      "Network Architecture",
      "Performance Optimization",
      "System Reliability",
      "Observability & Monitoring",
      "Technical Documentation",
      "Architecture Decision Records (ADR)",
      "Cost Optimization",
      "Risk Assessment",
      "Requirements Analysis",
      "Stakeholder Management",
      "Technical Leadership",
      "Problem Solving",
      "Architecture Governance",
      "Technology Evaluation",
      "Migration Strategy",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Solution Architect
   * ===================================================== */

  const ui = {
    /* -----------------------------------------------------
     * ARABIC
     * --------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تكنولوجيا المعلومات / هندسة الحلول",

      level: "الدور الوظيفي",

      title: "Solution Architect",

      arabicTitle: "مهندس الحلول التقنية",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء لفهم كيفية تصميم وبناء حلول تقنية متكاملة وقابلة للتوسع تلبي احتياجات الأعمال.",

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
        "يتولى تصميم الحلول التقنية والأنظمة البرمجية التي تلبي متطلبات الأعمال، ويحدد كيفية تكامل التطبيقات وقواعد البيانات والخدمات والبنية التحتية، ويختار التقنيات والأنماط المعمارية المناسبة مع مراعاة الأداء والأمان وقابلية التوسع والتكلفة والاعتمادية. كما يعمل بشكل مستمر مع فرق التطوير وDevOps والأمن السيبراني وإدارة المنتجات وأصحاب المصلحة لضمان تنفيذ الحلول وفق التصميم المعماري المعتمد.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تصميم الحلول والأنظمة التقنية المتكاملة",

        "تحديد Software Architecture وSystem Design",

        "اختيار الأنماط المعمارية مثل Microservices وEvent-Driven Architecture",

        "تصميم Cloud Architecture باستخدام AWS وAzure وGCP",

        "تصميم APIs وعمليات تكامل الأنظمة والخدمات",

        "تحديد بنية قواعد البيانات وأنظمة إدارة البيانات",

        "تصميم الأنظمة القابلة للتوسع والتوافر العالي",

        "تطبيق Security Architecture وحماية البيانات",

        "تصميم البنية التحتية باستخدام Docker وKubernetes وTerraform",

        "تحديد استراتيجيات الأداء والمراقبة والاعتمادية",

        "تقييم التقنيات والحلول من حيث التكلفة والمخاطر",

        "إعداد Architecture Documentation وArchitecture Decision Records",

        "إدارة عمليات تطوير وتحديث ونقل الأنظمة التقنية",

        "التعاون مع فرق التطوير وDevOps والأمن السيبراني",

        "ضمان توافق الحلول التقنية مع أهداف واستراتيجية الأعمال",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومجتمعات تقنية، ومراجع معرفية في هندسة البرمجيات والأنظمة السحابية وتصميم الأنظمة، وأدوات احترافية، ومشروعات تطبيقية، وأدلة لحل المشكلات التقنية، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Solution Architecture وSoftware Architecture وCloud Computing وتصميم الأنظمة.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Solution Architect",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس الحلول التقنية حسب مستوى الخبرة، بداية من تحليل المتطلبات وتصميم الأنظمة وحتى قيادة القرارات المعمارية والإشراف على تنفيذ الحلول التقنية المعقدة.",

      junior: "Junior Solution Architect",

      senior: "Senior Solution Architect",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة المعمارية والأدوات والمشروعات التطبيقية والمشكلات والحلول ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    /* -----------------------------------------------------
     * ENGLISH
     * --------------------------------------------------- */

    en: {
      library: "Role library",

      close: "Close profile",

      crumb: "Information Technology / Solution Architecture",

      level: "ROLE PROFILE",

      title: "Solution Architect",

      arabicTitle: "Solution Architecture Engineer",

      intro:
        "A professional resource library covering learning materials, technical references, architecture tools, practical projects, troubleshooting guides, and performance metrics for designing scalable, secure, and reliable technology solutions aligned with business requirements.",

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
        "Designs end-to-end technology solutions that meet business requirements by defining how applications, databases, services, and infrastructure components interact. Evaluates technologies and architectural patterns while considering scalability, security, performance, reliability, and cost efficiency. Collaborates with software engineering, DevOps, cybersecurity, product management, and business stakeholders to ensure successful implementation and alignment with the approved architecture.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "End-to-end solution design and architecture",

        "Software Architecture and System Design",

        "Microservices and Event-Driven Architecture",

        "Cloud Architecture across AWS, Azure, and GCP",

        "API Design and System Integration",

        "Database Architecture and Data Management",

        "Scalability, High Availability, and Fault Tolerance",

        "Security Architecture and Data Protection",

        "Infrastructure Architecture using Docker, Kubernetes, and Terraform",

        "Performance Engineering and System Observability",

        "Technology Evaluation and Cost Optimization",

        "Architecture Documentation and Architecture Decision Records",

        "Legacy Modernization and System Migration",

        "Collaboration with Engineering, DevOps, and Security Teams",

        "Aligning Technical Solutions with Business Strategy",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, expert channels, professional communities, architecture and cloud computing knowledge references, technical tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering Solution Architecture, Software Architecture, Cloud Computing, and system design.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Solution Architect",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a Solution Architect at different experience levels, from requirements analysis and architecture design to technical leadership and enterprise solution delivery.",

      junior: "Junior Solution Architect",

      senior: "Senior Solution Architect",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines architecture knowledge, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Solution Architect] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-solution-architect",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Solution Architect] Failed to register profile.");

    return;
  }

  console.info("[Solution Architect] Profile registered successfully.");
})();
