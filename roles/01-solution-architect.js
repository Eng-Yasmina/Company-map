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

    tools: [
      {
        id: "tool-1",
        title: "AWS Management Console",
        url: "https://console.aws.amazon.com/",
        note: "إدارة وتصميم وتشغيل الحلول والبنية التحتية السحابية باستخدام خدمات AWS.",
      },
      {
        id: "tool-2",
        title: "AWS Architecture Center",
        url: "https://aws.amazon.com/architecture/",
        note: "استكشاف المراجع والتصميمات المعمارية وأفضل الممارسات لبناء الحلول السحابية.",
      },
      {
        id: "tool-3",
        title: "Microsoft Azure Portal",
        url: "https://portal.azure.com/",
        note: "إدارة موارد Azure والخدمات السحابية وتصميم الحلول المؤسسية.",
      },
      {
        id: "tool-4",
        title: "Azure Architecture Center",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "الاستفادة من الأنماط والتصميمات المرجعية لبناء حلول Azure.",
      },
      {
        id: "tool-5",
        title: "Google Cloud Console",
        url: "https://console.cloud.google.com/",
        note: "إدارة الخدمات السحابية والموارد والبنية التحتية باستخدام Google Cloud.",
      },
      {
        id: "tool-6",
        title: "Google Cloud Architecture Center",
        url: "https://cloud.google.com/architecture",
        note: "استكشاف الحلول المرجعية والتصميمات المعمارية لخدمات Google Cloud.",
      },
      {
        id: "tool-7",
        title: "Lucidchart",
        url: "https://www.lucidchart.com/",
        note: "إنشاء Architecture Diagrams وFlowcharts وSystem Design Diagrams.",
      },
      {
        id: "tool-8",
        title: "diagrams.net",
        url: "https://www.diagrams.net/",
        note: "رسم مخططات الأنظمة والشبكات والبنية التحتية والتدفقات التقنية.",
      },
      {
        id: "tool-9",
        title: "Microsoft Visio",
        url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        note: "إنشاء مخططات Enterprise Architecture وNetwork Diagrams وProcess Flows.",
      },
      {
        id: "tool-10",
        title: "Miro",
        url: "https://miro.com/",
        note: "التعاون في ورش العمل المعمارية وتخطيط الأنظمة ورسم الحلول التقنية.",
      },
      {
        id: "tool-11",
        title: "Structurizr",
        url: "https://structurizr.com/",
        note: "إنشاء وتوثيق Software Architecture باستخدام C4 Model.",
      },
      {
        id: "tool-12",
        title: "PlantUML",
        url: "https://plantuml.com/",
        note: "إنشاء UML Diagrams ومخططات الأنظمة باستخدام النصوص والأكواد.",
      },
      {
        id: "tool-13",
        title: "Mermaid",
        url: "https://mermaid.js.org/",
        note: "إنشاء Flowcharts وSequence Diagrams وArchitecture Diagrams داخل ملفات Markdown.",
      },
      {
        id: "tool-14",
        title: "Visual Paradigm",
        url: "https://www.visual-paradigm.com/",
        note: "نمذجة الأنظمة وتصميم UML وEnterprise Architecture Diagrams.",
      },
      {
        id: "tool-15",
        title: "Enterprise Architect",
        url: "https://sparxsystems.com/products/ea/",
        note: "نمذجة الأنظمة وإدارة المتطلبات وتصميم Enterprise Architecture.",
      },
      {
        id: "tool-16",
        title: "Terraform",
        url: "https://developer.hashicorp.com/terraform",
        note: "تصميم وإدارة البنية التحتية السحابية باستخدام Infrastructure as Code.",
      },
      {
        id: "tool-17",
        title: "Pulumi",
        url: "https://www.pulumi.com/",
        note: "إدارة البنية التحتية باستخدام لغات البرمجة وإنشاء حلول قابلة للأتمتة.",
      },
      {
        id: "tool-18",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "بناء وتشغيل التطبيقات داخل Containers لتوحيد بيئات التطوير والتشغيل.",
      },
      {
        id: "tool-19",
        title: "Kubernetes",
        url: "https://kubernetes.io/",
        note: "إدارة التطبيقات الموزعة والـ Containers وتوسيع الخدمات وتشغيلها.",
      },
      {
        id: "tool-20",
        title: "Helm",
        url: "https://helm.sh/",
        note: "إدارة ونشر تطبيقات Kubernetes باستخدام Helm Charts.",
      },
      {
        id: "tool-21",
        title: "Apache Kafka",
        url: "https://kafka.apache.org/",
        note: "بناء وإدارة أنظمة Event Streaming والتواصل بين الخدمات.",
      },
      {
        id: "tool-22",
        title: "RabbitMQ",
        url: "https://www.rabbitmq.com/",
        note: "إدارة Message Queues والتواصل غير المتزامن بين مكونات الأنظمة.",
      },
      {
        id: "tool-23",
        title: "Redis",
        url: "https://redis.io/",
        note: "تنفيذ حلول Caching وإدارة البيانات السريعة وتحسين أداء التطبيقات.",
      },
      {
        id: "tool-24",
        title: "PostgreSQL",
        url: "https://www.postgresql.org/",
        note: "تصميم وإدارة قواعد البيانات العلائقية وتحليل البيانات والاستعلامات.",
      },
      {
        id: "tool-25",
        title: "MongoDB",
        url: "https://www.mongodb.com/",
        note: "تصميم وإدارة قواعد بيانات NoSQL والتعامل مع البيانات المرنة.",
      },
      {
        id: "tool-26",
        title: "MySQL",
        url: "https://www.mysql.com/",
        note: "إدارة قواعد البيانات العلائقية المستخدمة في التطبيقات والأنظمة المؤسسية.",
      },
      {
        id: "tool-27",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار APIs وفحص Requests وResponses وتوثيق واجهات الخدمات.",
      },
      {
        id: "tool-28",
        title: "Swagger / OpenAPI",
        url: "https://swagger.io/",
        note: "تصميم وتوثيق واختبار REST APIs وإدارة API Contracts.",
      },
      {
        id: "tool-29",
        title: "GitHub",
        url: "https://github.com/",
        note: "إدارة الأكواد ومراجعة التغييرات والتعاون بين فرق الهندسة والتطوير.",
      },
      {
        id: "tool-30",
        title: "GitLab",
        url: "https://about.gitlab.com/",
        note: "إدارة مستودعات الأكواد وعمليات CI/CD ومشروعات تطوير البرمجيات.",
      },
      {
        id: "tool-31",
        title: "Jenkins",
        url: "https://www.jenkins.io/",
        note: "أتمتة عمليات Build وTesting وDeployment داخل بيئات CI/CD.",
      },
      {
        id: "tool-32",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "إنشاء Workflows لأتمتة عمليات الاختبار والبناء والنشر.",
      },
      {
        id: "tool-33",
        title: "Prometheus",
        url: "https://prometheus.io/",
        note: "جمع وتحليل Metrics ومراقبة أداء الأنظمة والخدمات.",
      },
      {
        id: "tool-34",
        title: "Grafana",
        url: "https://grafana.com/",
        note: "إنشاء Dashboards لمتابعة أداء الأنظمة والبنية التحتية والخدمات.",
      },
      {
        id: "tool-35",
        title: "OpenTelemetry",
        url: "https://opentelemetry.io/",
        note: "جمع Traces وMetrics وLogs وتحسين Observability للأنظمة الموزعة.",
      },
      {
        id: "tool-36",
        title: "Datadog",
        url: "https://www.datadoghq.com/",
        note: "مراقبة البنية التحتية والتطبيقات وتحليل الأداء والأعطال.",
      },
      {
        id: "tool-37",
        title: "New Relic",
        url: "https://newrelic.com/",
        note: "تحليل أداء التطبيقات ومراقبة الخدمات وتجربة المستخدم.",
      },
      {
        id: "tool-38",
        title: "SonarQube",
        url: "https://www.sonarsource.com/products/sonarqube/",
        note: "تحليل جودة الأكواد واكتشاف المشكلات البرمجية ومخاطر الصيانة.",
      },
      {
        id: "tool-39",
        title: "OWASP ZAP",
        url: "https://www.zaproxy.org/",
        note: "اختبار أمان تطبيقات الويب واكتشاف المخاطر الأمنية ضمن بيئات مصرح بها.",
      },
      {
        id: "tool-40",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        note: "إدارة DNS وCDN والحماية وتحسين أداء التطبيقات والخدمات.",
      },
      {
        id: "tool-41",
        title: "HashiCorp Vault",
        url: "https://developer.hashicorp.com/vault",
        note: "إدارة الأسرار والمفاتيح وبيانات الاعتماد والتحكم في الوصول للخدمات.",
      },
      {
        id: "tool-42",
        title: "Backstage",
        url: "https://backstage.io/",
        note: "إنشاء Internal Developer Portals وتنظيم الخدمات والأنظمة والوثائق التقنية.",
      },
      {
        id: "tool-43",
        title: "Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة المتطلبات والمشروعات التقنية والمهام والقرارات المعمارية.",
      },
      {
        id: "tool-44",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "توثيق الحلول التقنية والقرارات المعمارية والمتطلبات والمخططات.",
      },
      {
        id: "tool-45",
        title: "FinOps Open Cost and Usage Specification",
        url: "https://www.finops.org/",
        note: "الاستفادة من ممارسات FinOps لتحليل التكاليف وتحسين كفاءة الإنفاق السحابي.",
      },
    ],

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
