(() => {
  "use strict";

  /* =========================================================
   * 1. Backend Developer DATA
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
          title: "freeCodeCamp",
          url: "https://www.youtube.com/@freecodecamp",
          note: "دورات عملية شاملة في Backend Development وNode.js وPython وJava وDatabases وAPIs.",
        },
        {
          id: "source-yt-2",
          title: "Traversy Media",
          url: "https://www.youtube.com/@TraversyMedia",
          note: "شروحات عملية لبناء Backend Applications باستخدام Node.js وExpress وPHP وPython وواجهات API.",
        },
        {
          id: "source-yt-3",
          title: "Programming with Mosh",
          url: "https://www.youtube.com/@programmingwithmosh",
          note: "تعلم Backend Programming وDatabase Design وREST APIs وC# وJavaScript وPython.",
        },
        {
          id: "source-yt-4",
          title: "Fireship",
          url: "https://www.youtube.com/@Fireship",
          note: "شروحات سريعة ومتقدمة حول Backend Technologies وDatabases وCloud Architecture وServerless.",
        },
        {
          id: "source-yt-5",
          title: "Hussein Nasser",
          url: "https://www.youtube.com/@hnasr",
          note: "محتوى متخصص في Backend Engineering وDatabase Internals وNetworking وSystem Design وPerformance.",
        },
        {
          id: "source-yt-6",
          title: "ByteByteGo",
          url: "https://www.youtube.com/@ByteByteGo",
          note: "شرح System Design وDistributed Systems وBackend Architecture وScalable Applications.",
        },
        {
          id: "source-yt-7",
          title: "Microsoft Developer",
          url: "https://www.youtube.com/@MicrosoftDeveloper",
          note: "تعلم ASP.NET Core وC# وAzure وBackend Development باستخدام تقنيات Microsoft.",
        },
        {
          id: "source-yt-8",
          title: "Java Brains",
          url: "https://www.youtube.com/@Java.Brains",
          note: "دروس متخصصة في Java وSpring Framework وSpring Boot وEnterprise Backend Development.",
        },
        {
          id: "source-yt-9",
          title: "The Net Ninja",
          url: "https://www.youtube.com/@NetNinja",
          note: "دروس تطبيقية في Node.js وExpress وMongoDB وFirebase وAuthentication وAPI Development.",
        },
        {
          id: "source-yt-10",
          title: "CodeWithHarry",
          url: "https://www.youtube.com/@CodeWithHarry",
          note: "دورات تعليمية في Python وDjango وFlask وNode.js وDatabases وWeb Development.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "freeCodeCamp",
          url: "https://www.facebook.com/freecodecamp/",
          note: "متابعة الدورات التعليمية والمقالات والموارد الخاصة بتطوير البرمجيات وBackend Development.",
        },
        {
          id: "source-fb-2",
          title: "Node.js",
          url: "https://www.facebook.com/nodejs.org/",
          note: "متابعة أخبار Node.js والمصادر التعليمية والتحديثات المتعلقة بتطوير تطبيقات الخادم.",
        },
        {
          id: "source-fb-3",
          title: "Microsoft Developer",
          url: "https://www.facebook.com/MicrosoftDeveloper/",
          note: "محتوى تقني حول .NET وC# وAzure وتطوير الأنظمة والتطبيقات الخلفية.",
        },
        {
          id: "source-fb-4",
          title: "Docker",
          url: "https://www.facebook.com/docker.run/",
          note: "متابعة المحتوى التعليمي الخاص بالحاويات وتشغيل تطبيقات Backend وبيئات التطوير.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "freeCodeCamp",
          url: "https://www.instagram.com/freecodecamp/",
          note: "محتوى تعليمي ونصائح برمجية ومصادر لتطوير مهارات Backend Engineering.",
        },
        {
          id: "source-ig-2",
          title: "MongoDB",
          url: "https://www.instagram.com/mongodb/",
          note: "محتوى حول قواعد البيانات وإدارة البيانات وتطوير التطبيقات باستخدام MongoDB.",
        },
        {
          id: "source-ig-3",
          title: "Docker",
          url: "https://www.instagram.com/docker/",
          note: "محتوى حول Containerization وتشغيل التطبيقات وإدارة بيئات التطوير والنشر.",
        },
        {
          id: "source-ig-4",
          title: "GitHub",
          url: "https://www.instagram.com/github/",
          note: "متابعة أخبار أدوات التطوير والبرمجة وإدارة الأكواد والتعاون بين المطورين.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/",
          note: "مجتمع تقني لطرح الأسئلة والبحث عن حلول مشكلات Backend Programming وDatabases وAPIs.",
        },
        {
          id: "source-community-2",
          title: "Reddit Backend",
          url: "https://www.reddit.com/r/backend/",
          note: "مناقشات وتجارب عملية حول Backend Development والتقنيات المستخدمة في بناء الأنظمة.",
        },
        {
          id: "source-community-3",
          title: "Reddit Programming",
          url: "https://www.reddit.com/r/programming/",
          note: "متابعة النقاشات والأخبار والممارسات الحديثة في عالم البرمجة وتطوير البرمجيات.",
        },
        {
          id: "source-community-4",
          title: "Reddit Web Development",
          url: "https://www.reddit.com/r/webdev/",
          note: "مجتمع لمناقشة تطوير تطبيقات الويب والواجهات الخلفية والتقنيات والأدوات.",
        },
        {
          id: "source-community-5",
          title: "GitHub Community",
          url: "https://github.com/orgs/community/discussions",
          note: "مناقشة المشروعات البرمجية والأدوات والمشكلات المتعلقة بإدارة الأكواد والتعاون التقني.",
        },
        {
          id: "source-community-6",
          title: "Node.js Community",
          url: "https://nodejs.org/en/get-involved",
          note: "المشاركة في مجتمع Node.js والتعرف على التطوير والمساهمات والمشروعات مفتوحة المصدر.",
        },
        {
          id: "source-community-7",
          title: "Microsoft Q&A",
          url: "https://learn.microsoft.com/en-us/answers/",
          note: "طرح الأسئلة ومناقشة مشكلات C# وASP.NET Core وSQL Server وAzure.",
        },
        {
          id: "source-community-8",
          title: "Django Forum",
          url: "https://forum.djangoproject.com/",
          note: "مجتمع متخصص في Django وPython Backend Development ومناقشة المشكلات والحلول.",
        },
        {
          id: "source-community-9",
          title: "PostgreSQL Community",
          url: "https://www.postgresql.org/community/",
          note: "مجتمع متخصص في PostgreSQL وإدارة قواعد البيانات وتحسين الاستعلامات والأداء.",
        },
        {
          id: "source-community-10",
          title: "DEV Community",
          url: "https://dev.to/",
          note: "مقالات وتجارب عملية حول Backend Engineering وAPIs وDatabases وSoftware Architecture.",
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
        title: "Backend Development Fundamentals",
        url: "https://roadmap.sh/backend",
        note: "فهم أساسيات تطوير الأنظمة الخلفية ومسؤوليات Backend Developer ومكونات التطبيقات التي تعمل على الخوادم.",
      },
      {
        id: "knowledge-2",
        title: "Client-Server Architecture",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction",
        note: "فهم العلاقة بين Client وServer وكيفية إرسال الطلبات واستقبال الاستجابات وإدارة العمليات الخلفية.",
      },
      {
        id: "knowledge-3",
        title: "HTTP Protocol",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        note: "فهم HTTP Requests وResponses وHeaders وMethods وStatus Codes وآلية الاتصال بين التطبيقات.",
      },
      {
        id: "knowledge-4",
        title: "REST API Architecture",
        url: "https://restfulapi.net/",
        note: "فهم مبادئ REST وتصميم Resources وEndpoints واستخدام HTTP Methods في بناء APIs.",
      },
      {
        id: "knowledge-5",
        title: "GraphQL Fundamentals",
        url: "https://graphql.org/learn/",
        note: "تعلم تصميم GraphQL APIs واستخدام Queries وMutations وSchemas وResolvers.",
      },
      {
        id: "knowledge-6",
        title: "API Design Best Practices",
        url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
        note: "فهم قواعد تصميم APIs من حيث Naming وVersioning وPagination وFiltering وError Handling.",
      },
      {
        id: "knowledge-7",
        title: "Node.js Fundamentals",
        url: "https://nodejs.org/en/learn",
        note: "فهم بيئة تشغيل JavaScript على الخادم واستخدام Modules وEvents وStreams وAsynchronous Programming.",
      },
      {
        id: "knowledge-8",
        title: "Express.js Framework",
        url: "https://expressjs.com/",
        note: "تعلم بناء Backend Applications باستخدام Routing وMiddleware وControllers وError Handling.",
      },
      {
        id: "knowledge-9",
        title: "Python Backend Development",
        url: "https://docs.python.org/3/tutorial/",
        note: "فهم أساسيات Python المستخدمة في بناء الخدمات الخلفية والتعامل مع البيانات والعمليات البرمجية.",
      },
      {
        id: "knowledge-10",
        title: "Django Framework",
        url: "https://docs.djangoproject.com/",
        note: "تعلم بناء تطبيقات Backend باستخدام Django وModels وViews وORM وAuthentication.",
      },
      {
        id: "knowledge-11",
        title: "FastAPI Framework",
        url: "https://fastapi.tiangolo.com/",
        note: "بناء REST APIs باستخدام Python مع Type Hints وPydantic وDependency Injection وAutomatic Documentation.",
      },
      {
        id: "knowledge-12",
        title: "Java Backend Development",
        url: "https://dev.java/learn/",
        note: "فهم Java Programming والمفاهيم المستخدمة في بناء التطبيقات والخدمات الخلفية.",
      },
      {
        id: "knowledge-13",
        title: "Spring Boot",
        url: "https://spring.io/projects/spring-boot",
        note: "تعلم بناء Production-Ready Backend Applications باستخدام Spring Boot وDependency Injection وREST Controllers.",
      },
      {
        id: "knowledge-14",
        title: "PHP Backend Development",
        url: "https://www.php.net/docs.php",
        note: "فهم PHP Server-Side Programming والتعامل مع Requests وSessions وDatabases.",
      },
      {
        id: "knowledge-15",
        title: "Laravel Framework",
        url: "https://laravel.com/docs",
        note: "تعلم بناء تطبيقات Backend باستخدام Routing وEloquent ORM وMiddleware وQueues وAuthentication.",
      },
      {
        id: "knowledge-16",
        title: "SQL Fundamentals",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
        note: "فهم SQL واستخدام SELECT وINSERT وUPDATE وDELETE وJOIN وGROUP BY لإدارة البيانات.",
      },
      {
        id: "knowledge-17",
        title: "Relational Database Design",
        url: "https://www.ibm.com/think/topics/relational-databases",
        note: "فهم تصميم قواعد البيانات العلائقية والجداول والعلاقات والمفاتيح الأساسية والخارجية.",
      },
      {
        id: "knowledge-18",
        title: "Database Normalization",
        url: "https://www.ibm.com/think/topics/database-normalization",
        note: "تعلم تنظيم البيانات باستخدام Normal Forms وتقليل التكرار وتحسين سلامة البيانات.",
      },
      {
        id: "knowledge-19",
        title: "PostgreSQL",
        url: "https://www.postgresql.org/docs/",
        note: "فهم PostgreSQL وإدارة الجداول والعلاقات والاستعلامات والفهارس والمعاملات.",
      },
      {
        id: "knowledge-20",
        title: "MySQL",
        url: "https://dev.mysql.com/doc/",
        note: "تعلم إدارة قواعد بيانات MySQL وتصميم الجداول والاستعلامات وإدارة المستخدمين.",
      },
      {
        id: "knowledge-21",
        title: "MongoDB Fundamentals",
        url: "https://www.mongodb.com/docs/",
        note: "فهم NoSQL Database وتصميم Documents وCollections وIndexes وAggregation Pipelines.",
      },
      {
        id: "knowledge-22",
        title: "Database Indexing",
        url: "https://www.postgresql.org/docs/current/indexes.html",
        note: "فهم Database Indexes وكيفية تحسين سرعة البحث والاستعلام وتقليل تكلفة الوصول إلى البيانات.",
      },
      {
        id: "knowledge-23",
        title: "Database Transactions",
        url: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
        note: "فهم Transactions وACID Properties وCommit وRollback وضمان سلامة العمليات على البيانات.",
      },
      {
        id: "knowledge-24",
        title: "ORM Fundamentals",
        url: "https://www.prisma.io/docs/orm/overview/introduction",
        note: "فهم Object Relational Mapping والتعامل مع قواعد البيانات باستخدام Models وRelations وQueries.",
      },
      {
        id: "knowledge-25",
        title: "Authentication & Authorization",
        url: "https://auth0.com/docs/get-started/identity-fundamentals/authentication-and-authorization",
        note: "فهم التحقق من هوية المستخدم وإدارة الصلاحيات والأدوار والتحكم في الوصول إلى الموارد.",
      },
      {
        id: "knowledge-26",
        title: "JSON Web Tokens (JWT)",
        url: "https://jwt.io/introduction",
        note: "فهم بنية JWT واستخدام Tokens في Authentication والتحقق من هوية المستخدمين.",
      },
      {
        id: "knowledge-27",
        title: "OAuth 2.0",
        url: "https://oauth.net/2/",
        note: "فهم آلية OAuth 2.0 وتفويض الوصول بين التطبيقات والخدمات باستخدام Access Tokens.",
      },
      {
        id: "knowledge-28",
        title: "OWASP Top 10",
        url: "https://owasp.org/www-project-top-ten/",
        note: "التعرف على أبرز مخاطر أمن تطبيقات الويب وكيفية تقليل ثغرات Authentication وAccess Control وInjection.",
      },
      {
        id: "knowledge-29",
        title: "API Security",
        url: "https://owasp.org/www-project-api-security/",
        note: "فهم مخاطر API Security وحماية Endpoints وإدارة الصلاحيات والتحقق من المدخلات.",
      },
      {
        id: "knowledge-30",
        title: "Input Validation & Sanitization",
        url: "https://cheatsheetseries.owasp.org/",
        note: "تعلم التحقق من البيانات القادمة من المستخدمين وتنظيف المدخلات وتقليل مخاطر البيانات غير الآمنة.",
      },
      {
        id: "knowledge-31",
        title: "Caching Fundamentals",
        url: "https://redis.io/docs/latest/",
        note: "فهم Caching وآليات تخزين البيانات مؤقتًا باستخدام Redis لتحسين سرعة التطبيقات وتقليل الضغط على قواعد البيانات.",
      },
      {
        id: "knowledge-32",
        title: "Asynchronous Programming",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
        note: "فهم Async/Await وPromises وEvent Loop وتنفيذ العمليات غير المتزامنة في Backend Applications.",
      },
      {
        id: "knowledge-33",
        title: "Message Queues",
        url: "https://www.rabbitmq.com/tutorials",
        note: "فهم Message Queues واستخدامها لتنفيذ Background Jobs وفصل الخدمات وتحسين معالجة العمليات.",
      },
      {
        id: "knowledge-34",
        title: "WebSockets",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
        note: "فهم الاتصال ثنائي الاتجاه بين Client وServer وتطبيقات Real-Time Communication.",
      },
      {
        id: "knowledge-35",
        title: "Microservices Architecture",
        url: "https://microservices.io/",
        note: "فهم تقسيم الأنظمة إلى خدمات مستقلة وإدارة التواصل والاعتماديات بين الخدمات.",
      },
      {
        id: "knowledge-36",
        title: "Monolithic Architecture",
        url: "https://martinfowler.com/bliki/MonolithFirst.html",
        note: "فهم بنية التطبيقات الموحدة ومكوناتها ومميزاتها وتحديات تطويرها وصيانتها.",
      },
      {
        id: "knowledge-37",
        title: "System Design Fundamentals",
        url: "https://github.com/donnemartin/system-design-primer",
        note: "تعلم تصميم الأنظمة القابلة للتوسع وفهم Load Balancing وCaching وDatabase Scaling وDistributed Systems.",
      },
      {
        id: "knowledge-38",
        title: "Design Patterns",
        url: "https://refactoring.guru/design-patterns",
        note: "فهم أنماط التصميم البرمجي مثل Factory وSingleton وRepository وStrategy وDependency Injection.",
      },
      {
        id: "knowledge-39",
        title: "Clean Architecture",
        url: "https://blog.cleancoder.com/",
        note: "فهم فصل طبقات التطبيق وتنظيم المسؤوليات وتقليل الاعتماد المباشر بين مكونات النظام.",
      },
      {
        id: "knowledge-40",
        title: "SOLID Principles",
        url: "https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/",
        note: "فهم المبادئ الخمسة لتصميم كود منظم وقابل للتوسع والاختبار والصيانة.",
      },
      {
        id: "knowledge-41",
        title: "Unit Testing",
        url: "https://martinfowler.com/articles/practical-test-pyramid.html",
        note: "فهم اختبار الوحدات البرمجية والتحقق من صحة Functions وServices وBusiness Logic.",
      },
      {
        id: "knowledge-42",
        title: "Integration Testing",
        url: "https://jestjs.io/docs/getting-started",
        note: "تعلم اختبار التكامل بين Controllers وServices وDatabases وExternal APIs.",
      },
      {
        id: "knowledge-43",
        title: "API Testing",
        url: "https://learning.postman.com/docs/",
        note: "فهم اختبار API Endpoints والتحقق من Status Codes وResponse Bodies وAuthentication وError Handling.",
      },
      {
        id: "knowledge-44",
        title: "Git & Version Control",
        url: "https://git-scm.com/doc",
        note: "تعلم إدارة الإصدارات واستخدام Branches وCommits وMerge وPull Requests.",
      },
      {
        id: "knowledge-45",
        title: "Docker Fundamentals",
        url: "https://docs.docker.com/get-started/",
        note: "فهم Containerization وبناء Docker Images وتشغيل Backend Applications داخل Containers.",
      },
      {
        id: "knowledge-46",
        title: "CI/CD Fundamentals",
        url: "https://docs.github.com/en/actions",
        note: "فهم أتمتة Build وTesting وDeployment باستخدام Continuous Integration وContinuous Delivery.",
      },
      {
        id: "knowledge-47",
        title: "Cloud Computing",
        url: "https://aws.amazon.com/what-is-cloud-computing/",
        note: "فهم خدمات Cloud Computing واستضافة Backend Applications وإدارة الموارد والبنية التحتية.",
      },
      {
        id: "knowledge-48",
        title: "Serverless Architecture",
        url: "https://aws.amazon.com/serverless/",
        note: "فهم بناء الخدمات الخلفية باستخدام Serverless Functions وإدارة تنفيذ العمليات دون إدارة الخوادم مباشرة.",
      },
      {
        id: "knowledge-49",
        title: "Logging & Monitoring",
        url: "https://opentelemetry.io/docs/",
        note: "فهم Logs وMetrics وTraces ومراقبة أداء التطبيقات واكتشاف المشكلات التشغيلية.",
      },
      {
        id: "knowledge-50",
        title: "Backend Performance Optimization",
        url: "https://web.dev/learn/performance",
        note: "تعلم تحسين استجابة APIs وتقليل Database Queries وتحسين استخدام الذاكرة والمعالجة.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: {
      // 3.1 ما قبل البرامج
      beforeSoftware: [
        {
          title: "Paper Accounting and Data Ledgers",
          period: "قبل الحوسبة الحديثة",
          year: 1900,
          note: "كانت المؤسسات تسجل البيانات والمعاملات يدويًا في دفاتر ورقية، وتراجع العمليات الحسابية باستخدام الآلات الحاسبة الميكانيكية.",
          url: "https://www.computerhistory.org/",
        },
        {
          title: "Punched Card Systems",
          period: "بدايات معالجة البيانات",
          year: 1890,
          note: "استخدمت البطاقات المثقوبة لتخزين البيانات وإدخالها إلى أجهزة المعالجة الميكانيكية، وكانت من الأساليب المبكرة لمعالجة البيانات على نطاق واسع.",
          url: "https://www.ibm.com/history/punched-card",
        },
        {
          title: "Flowcharts and Manual Process Diagrams",
          period: "قبل أدوات النمذجة الرقمية",
          year: 1921,
          note: "كان المهندسون يستخدمون الرسومات اليدوية لتوثيق خطوات العمليات وتسلسل القرارات وتوضيح منطق الأنظمة قبل تنفيذها برمجيًا.",
          url: "https://www.computerhistory.org/",
        },
        {
          title: "Mainframe Computer Operations",
          period: "بدايات الحوسبة المؤسسية",
          year: 1952,
          note: "اعتمدت المؤسسات على الحواسيب المركزية لمعالجة كميات كبيرة من البيانات وتشغيل العمليات الحسابية والإدارية باستخدام برامج تُجهز وتُنفذ وفق إجراءات محددة.",
          url: "https://www.ibm.com/history/mainframe",
        },
      ],

      // 3.2 ما قبل الذكاء الاصطناعي
      beforeAI: [
        {
          title: "C",
          year: 1972,
          note: "لغة برمجة أساسية لتطوير الأنظمة والبرمجيات منخفضة المستوى، وما زالت مستخدمة في أنظمة التشغيل والبرمجيات التي تحتاج إلى أداء وتحكم مباشر في الموارد.",
          url: "https://www.iso.org/standard/74528.html",
        },
        {
          title: "UNIX",
          year: 1973,
          note: "نظام تشغيل مؤثر في عالم الخوادم وتطوير البرمجيات، وأساس للعديد من مفاهيم إدارة العمليات والملفات والشبكات.",
          url: "https://www.bell-labs.com/our-research/technologies/unix/",
        },
        {
          title: "SQL",
          year: 1974,
          note: "لغة الاستعلامات المستخدمة للتعامل مع قواعد البيانات العلائقية، مثل قراءة البيانات وإضافتها وتحديثها وتنفيذ عمليات الربط والتجميع.",
          url: "https://www.ibm.com/think/topics/structured-query-language",
        },
        {
          title: "Linux",
          year: 1991,
          note: "نظام تشغيل مفتوح المصدر يُستخدم على نطاق واسع في الخوادم والحوسبة السحابية وتشغيل تطبيقات Backend وإدارة الخدمات.",
          url: "https://www.kernel.org/",
        },
        {
          title: "Python",
          year: 1991,
          note: "لغة برمجة تُستخدم في بناء Backend APIs ومعالجة البيانات والأتمتة وتطوير تطبيقات Django وFlask وFastAPI.",
          url: "https://www.python.org/",
        },
        {
          title: "Visual Studio",
          year: 1997,
          note: "بيئة تطوير متكاملة لبناء تطبيقات Backend باستخدام C# و.NET، مع أدوات Debugging وTesting وإدارة المشروعات.",
          url: "https://visualstudio.microsoft.com/",
        },
        {
          title: "MySQL",
          year: 1995,
          note: "نظام قواعد بيانات علائقية لتخزين وإدارة البيانات وتنفيذ SQL Queries داخل تطبيقات الويب.",
          url: "https://www.mysql.com/",
        },
        {
          title: "Java",
          year: 1995,
          note: "لغة برمجة تُستخدم في بناء الأنظمة المؤسسية والخدمات الخلفية وتطبيقات Backend المعتمدة على JVM.",
          url: "https://www.java.com/",
        },
        {
          title: "JavaScript",
          year: 1995,
          note: "لغة برمجة أصبحت تُستخدم على الخادم من خلال Node.js لبناء APIs وخدمات Backend.",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        },
        {
          title: "PHP",
          year: 1995,
          note: "لغة برمجة لتطوير تطبيقات الخادم ومواقع الويب وواجهات APIs، وتُستخدم في أنظمة مثل Laravel وWordPress.",
          url: "https://www.php.net/",
        },
        {
          title: "PostgreSQL",
          year: 1996,
          note: "نظام قواعد بيانات علائقية مفتوح المصدر يدعم SQL والمعاملات والفهارس والبيانات المعقدة.",
          url: "https://www.postgresql.org/",
        },
        {
          title: "Apache HTTP Server",
          year: 1995,
          note: "خادم ويب يُستخدم لاستقبال طلبات HTTP وتقديم المحتوى وتشغيل تطبيقات الويب ضمن بنية الخادم.",
          url: "https://httpd.apache.org/",
        },
        {
          title: "Git",
          year: 2005,
          note: "نظام Version Control لتتبع تغييرات الأكواد وإدارة Branches وMerges والعمل الجماعي على المشروعات.",
          url: "https://git-scm.com/",
        },
        {
          title: "GitHub",
          year: 2008,
          note: "منصة لاستضافة Git Repositories وإدارة Pull Requests ومراجعة الأكواد والتعاون بين المطورين.",
          url: "https://github.com/",
        },
        {
          title: "Visual Studio Code",
          year: 2015,
          note: "محرر أكواد احترافي يدعم JavaScript وTypeScript وPython وPHP وC# من خلال Extensions وأدوات التطوير.",
          url: "https://code.visualstudio.com/",
        },
        {
          title: "WebStorm",
          year: 2010,
          note: "بيئة تطوير متخصصة في JavaScript وTypeScript وNode.js، وتوفر أدوات Navigation وRefactoring وDebugging.",
          url: "https://www.jetbrains.com/webstorm/",
        },
        {
          title: "IntelliJ IDEA",
          year: 2001,
          note: "بيئة تطوير متكاملة لتطبيقات Java وSpring Boot والأنظمة المؤسسية.",
          url: "https://www.jetbrains.com/idea/",
        },
        {
          title: "PyCharm",
          year: 2010,
          note: "بيئة تطوير Python متخصصة لبناء تطبيقات Django وFlask وFastAPI وإدارة الاختبارات وتصحيح الأخطاء.",
          url: "https://www.jetbrains.com/pycharm/",
        },
        {
          title: "Node.js",
          year: 2009,
          note: "بيئة تشغيل JavaScript على الخادم لبناء تطبيقات Backend وخدمات APIs والتعامل مع العمليات غير المتزامنة.",
          url: "https://nodejs.org/",
        },
        {
          title: "Express.js",
          year: 2010,
          note: "إطار عمل خفيف لبناء تطبيقات Backend باستخدام Node.js وإدارة Routes وMiddleware وHTTP Requests.",
          url: "https://expressjs.com/",
        },
        {
          title: "MongoDB",
          year: 2009,
          note: "قاعدة بيانات NoSQL لتخزين البيانات بصيغة Documents وإدارة Collections وIndexes.",
          url: "https://www.mongodb.com/",
        },
        {
          title: "Redis",
          year: 2009,
          note: "مخزن بيانات في الذاكرة يُستخدم في Caching وSessions وQueues وتحسين سرعة استجابة التطبيقات.",
          url: "https://redis.io/",
        },
        {
          title: "Django",
          year: 2005,
          note: "إطار Python لتطوير تطبيقات Backend، وإدارة قواعد البيانات والمستخدمين والواجهات الإدارية.",
          url: "https://www.djangoproject.com/",
        },
        {
          title: "Flask",
          year: 2010,
          note: "إطار Python خفيف لبناء تطبيقات Backend وخدمات APIs.",
          url: "https://flask.palletsprojects.com/",
        },
        {
          title: "Laravel",
          year: 2011,
          note: "إطار PHP لبناء تطبيقات Backend باستخدام MVC وEloquent ORM وRouting وAuthentication.",
          url: "https://laravel.com/",
        },
        {
          title: "Symfony",
          year: 2005,
          note: "إطار PHP لتطوير تطبيقات Backend والأنظمة المؤسسية باستخدام مكونات قابلة لإعادة الاستخدام.",
          url: "https://symfony.com/",
        },
        {
          title: "Spring Boot",
          year: 2014,
          note: "إطار Java لبناء تطبيقات Backend وREST APIs والأنظمة المؤسسية.",
          url: "https://spring.io/projects/spring-boot",
        },
        {
          title: "ASP.NET Core",
          year: 2016,
          note: "منصة لتطوير Web APIs وخدمات Backend باستخدام C# و.NET.",
          url: "https://learn.microsoft.com/en-us/aspnet/core/",
        },
        {
          title: "Ruby on Rails",
          year: 2004,
          note: "إطار Ruby لبناء تطبيقات Backend وإدارة قواعد البيانات وواجهات APIs.",
          url: "https://rubyonrails.org/",
        },
        {
          title: "Postman",
          year: 2012,
          note: "اختبار REST APIs وإرسال HTTP Requests وفحص Responses وإدارة Collections وEnvironments.",
          url: "https://www.postman.com/",
        },
        {
          title: "Swagger UI",
          year: 2015,
          note: "عرض وتوثيق واختبار REST APIs باستخدام OpenAPI Specifications.",
          url: "https://swagger.io/tools/swagger-ui/",
        },
        {
          title: "Insomnia",
          year: 2014,
          note: "اختبار REST وGraphQL APIs وإدارة الطلبات والبيانات وبيئات الاختبار.",
          url: "https://insomnia.rest/",
        },
        {
          title: "Stoplight",
          year: 2015,
          note: "تصميم وتوثيق APIs وإدارة OpenAPI Specifications والتعاون في تطوير واجهات الخدمات.",
          url: "https://stoplight.io/",
        },
        {
          title: "Docker",
          year: 2013,
          note: "تشغيل تطبيقات Backend داخل Containers وإدارة بيئات التطوير والتشغيل بشكل موحد.",
          url: "https://www.docker.com/",
        },
        {
          title: "RabbitMQ",
          year: 2007,
          note: "إدارة Message Queues وتنفيذ المهام الخلفية والتواصل غير المتزامن بين الخدمات.",
          url: "https://www.rabbitmq.com/",
        },
        {
          title: "Apache Kafka",
          year: 2011,
          note: "إدارة Event Streaming وتبادل البيانات والرسائل بين الأنظمة والخدمات المختلفة.",
          url: "https://kafka.apache.org/",
        },
        {
          title: "NGINX",
          year: 2004,
          note: "إدارة Reverse Proxy وLoad Balancing واستضافة الخدمات وتحسين توزيع الطلبات.",
          url: "https://nginx.org/",
        },
        {
          title: "Jest",
          year: 2014,
          note: "اختبار وحدات JavaScript وTypeScript والتحقق من وظائف Backend Applications.",
          url: "https://jestjs.io/",
        },
        {
          title: "JUnit 5",
          year: 2017,
          note: "إطار اختبار تطبيقات Java والتحقق من وظائف Backend والخدمات البرمجية.",
          url: "https://junit.org/junit5/",
        },
        {
          title: "Pytest",
          year: 2004,
          note: "اختبار تطبيقات Python وكتابة Unit Tests وIntegration Tests والتحقق من النتائج.",
          url: "https://pytest.org/",
        },
        {
          title: "xUnit",
          year: 2007,
          note: "إطار اختبار تطبيقات .NET وC# وكتابة Unit Tests وIntegration Tests.",
          url: "https://xunit.net/",
        },
        {
          title: "GitLab",
          year: 2011,
          note: "إدارة المستودعات البرمجية وعمليات CI/CD ومتابعة تطوير تطبيقات Backend.",
          url: "https://about.gitlab.com/",
        },
        {
          title: "Kubernetes",
          year: 2014,
          note: "إدارة وتشغيل وتوسيع تطبيقات Backend المعبأة داخل Containers.",
          url: "https://kubernetes.io/",
        },
        {
          title: "DBeaver",
          year: 2010,
          note: "أداة لإدارة قواعد البيانات والاتصال بـ PostgreSQL وMySQL وSQL Server وتنفيذ SQL Queries.",
          url: "https://dbeaver.io/",
        },
        {
          title: "pgAdmin",
          year: 1998,
          note: "واجهة رسومية لإدارة قواعد بيانات PostgreSQL وإنشاء الجداول والاستعلامات ومراجعة البيانات.",
          url: "https://www.pgadmin.org/",
        },
        {
          title: "MySQL Workbench",
          year: 2005,
          note: "تصميم وإدارة قواعد بيانات MySQL وإنشاء ERD وتنفيذ SQL Queries.",
          url: "https://www.mysql.com/products/workbench/",
        },
        {
          title: "Microsoft SQL Server",
          year: 1989,
          note: "إدارة قواعد البيانات العلائقية وتخزين البيانات وتنفيذ SQL Queries للأنظمة المؤسسية.",
          url: "https://www.microsoft.com/en-us/sql-server",
        },
        {
          title: "Prisma ORM",
          year: 2016,
          note: "إدارة قواعد البيانات باستخدام TypeScript وNode.js مع Schema وMigrations وType-Safe Queries.",
          url: "https://www.prisma.io/",
        },
        {
          title: "Sequelize",
          year: 2010,
          note: "ORM للتعامل مع قواعد البيانات العلائقية باستخدام JavaScript وNode.js.",
          url: "https://sequelize.org/",
        },
        {
          title: "TypeORM",
          year: 2016,
          note: "أداة ORM لإدارة قواعد البيانات باستخدام TypeScript وJavaScript.",
          url: "https://typeorm.io/",
        },
        {
          title: "Mongoose",
          year: 2010,
          note: "ODM لإدارة MongoDB داخل تطبيقات Node.js باستخدام Schemas وModels وValidation.",
          url: "https://mongoosejs.com/",
        },
        {
          title: "Docker Compose",
          year: 2014,
          note: "إدارة وتشغيل تطبيقات متعددة الخدمات مثل Backend وDatabase وRedis باستخدام ملف إعداد واحد.",
          url: "https://docs.docker.com/compose/",
        },
        {
          title: "GitHub Actions",
          year: 2018,
          note: "أتمتة Build وTesting وDeployment لتطبيقات Backend من خلال Workflows.",
          url: "https://github.com/features/actions",
        },
        {
          title: "Vercel",
          year: 2015,
          note: "نشر تطبيقات الويب وBackend Functions وServerless Functions وإدارة بيئات النشر.",
          url: "https://vercel.com/",
        },
        {
          title: "AWS",
          year: 2006,
          note: "استضافة وتشغيل Backend Applications واستخدام خدمات EC2 وRDS وS3 وLambda.",
          url: "https://aws.amazon.com/",
        },
        {
          title: "Microsoft Azure",
          year: 2010,
          note: "نشر وإدارة تطبيقات Backend واستخدام App Service وAzure Functions وAzure SQL.",
          url: "https://azure.microsoft.com/",
        },
        {
          title: "Google Cloud Platform",
          year: 2008,
          note: "استضافة الخدمات الخلفية وإدارة قواعد البيانات والحاويات والتطبيقات السحابية.",
          url: "https://cloud.google.com/",
        },
        {
          title: "Render",
          year: 2018,
          note: "نشر تطبيقات Backend وWeb Services وDatabases وإدارة بيئات التشغيل.",
          url: "https://render.com/",
        },
        {
          title: "Railway",
          year: 2020,
          note: "نشر وتشغيل Backend Applications وقواعد البيانات وإدارة متغيرات البيئة.",
          url: "https://railway.com/",
        },
        {
          title: "Prometheus",
          year: 2012,
          note: "جمع وتحليل Metrics الخاصة بالخوادم والتطبيقات ومراقبة الأداء واستهلاك الموارد.",
          url: "https://prometheus.io/",
        },
        {
          title: "Grafana",
          year: 2014,
          note: "إنشاء Dashboards لمراقبة الخدمات وقواعد البيانات وMetrics وLogs.",
          url: "https://grafana.com/",
        },
        {
          title: "Sentry",
          year: 2012,
          note: "مراقبة أخطاء التطبيقات وتتبع Exceptions وتحليل المشكلات أثناء تشغيل Backend Services.",
          url: "https://sentry.io/",
        },
        {
          title: "OpenTelemetry",
          year: 2019,
          note: "جمع Traces وMetrics وLogs وتتبع الطلبات بين خدمات Backend المختلفة.",
          url: "https://opentelemetry.io/",
        },
        {
          title: "ELK Stack",
          year: 2010,
          note: "إدارة وتحليل Logs باستخدام Elasticsearch وLogstash وKibana ومراقبة التطبيقات.",
          url: "https://www.elastic.co/elastic-stack",
        },
        {
          title: "Nginx Proxy Manager",
          year: 2018,
          note: "إدارة Reverse Proxy وDomain Routing وشهادات SSL من خلال واجهة رسومية.",
          url: "https://nginxproxymanager.com/",
        },
        {
          title: "Vitest",
          year: 2021,
          note: "تنفيذ Unit Tests وIntegration Tests لمشروعات JavaScript وTypeScript.",
          url: "https://vitest.dev/",
        },
        {
          title: "FastAPI",
          year: 2018,
          note: "بناء REST APIs باستخدام Python مع دعم Asynchronous Programming والتوثيق التلقائي.",
          url: "https://fastapi.tiangolo.com/",
        },
      ],

      // 3.3 الذكاء الاصطناعي
      ai: [
        {
          title: "ChatGPT",
          year: 2022,
          note: "مساعد ذكاء اصطناعي يستخدمه المطورون لفهم الأكواد، وتحليل الأخطاء، وشرح الأنظمة، ومراجعة التصميمات التقنية، وكتابة الاختبارات والتوثيق. ليس بديلًا عن مراجعة الكود وتشغيله.",
          url: "https://chatgpt.com/",
        },
        {
          title: "GitHub Copilot",
          year: 2022,
          note: "مساعد برمجي مدمج مع بيئات التطوير، يقدم Code Completion وChat وAgent Workflows للمساعدة في كتابة الأكواد وفهم المستودعات وإصلاح الأخطاء.",
          url: "https://github.com/features/copilot",
        },
        {
          title: "Amazon Q Developer",
          year: 2023,
          note: "مساعد تطوير مدعوم بالذكاء الاصطناعي، مناسب خصوصًا لفرق Backend التي تعمل مع AWS، ويساعد في كتابة الأكواد وفهم الخدمات السحابية وتحليل المشكلات.",
          url: "https://aws.amazon.com/q/developer/",
        },
        {
          title: "Cursor",
          year: 2023,
          note: "AI Code Editor يستخدم لفهم Codebase وتنفيذ تعديلات عبر ملفات متعددة وكتابة الأكواد وتشغيل مهام برمجية من خلال Agent Mode.",
          url: "https://cursor.com/",
        },
        {
          title: "Claude",
          year: 2023,
          note: "نموذج ذكاء اصطناعي يستخدم في تحليل الأنظمة البرمجية وشرح الأكواد ومراجعة Architecture وكتابة الاختبارات والتعامل مع المشكلات التقنية المعقدة.",
          url: "https://claude.ai/",
        },
        {
          title: "Gemini",
          year: 2023,
          note: "نماذج ذكاء اصطناعي من Google تساعد في فهم الأكواد وتحليل المستندات والبيانات وتطوير الحلول البرمجية والتكامل مع خدمات Google Cloud.",
          url: "https://gemini.google.com/",
        },
        {
          title: "Windsurf",
          year: 2024,
          note: "بيئة تطوير مدعومة بالذكاء الاصطناعي تساعد على فهم المشروع وتعديل الملفات وتنفيذ مهام التطوير من خلال Coding Agents.",
          url: "https://windsurf.com/",
        },
        {
          title: "GitHub Models",
          year: 2024,
          note: "منصة لتجربة نماذج الذكاء الاصطناعي ومقارنة قدراتها وبناء تطبيقات تعتمد على LLM APIs.",
          url: "https://github.com/marketplace/models",
        },
        {
          title: "OpenAI API",
          year: 2023,
          note: "واجهة برمجية لدمج نماذج OpenAI داخل Backend Applications، مثل بناء AI Features وStructured Outputs وTool Calling وأنظمة المحادثة.",
          url: "https://platform.openai.com/docs/",
        },
        {
          title: "Anthropic API",
          year: 2023,
          note: "واجهة برمجية لدمج Claude Models داخل تطبيقات Backend وبناء أنظمة تعتمد على Tool Use وStructured Data ومعالجة النصوص.",
          url: "https://docs.anthropic.com/",
        },
        {
          title: "Google Gemini API",
          year: 2023,
          note: "واجهة برمجية لدمج Gemini Models داخل التطبيقات وبناء أنظمة توليد المحتوى وتحليل البيانات والتطبيقات متعددة الوسائط.",
          url: "https://ai.google.dev/gemini-api/docs",
        },
        {
          title: "LangChain",
          year: 2022,
          note: "Framework لبناء تطبيقات تعتمد على LLMs، وربط النماذج بمصادر البيانات والأدوات الخارجية والذاكرة وسلاسل تنفيذ المهام.",
          url: "https://www.langchain.com/",
        },
        {
          title: "LlamaIndex",
          year: 2022,
          note: "Framework لبناء تطبيقات تعتمد على بيانات المؤسسات والمستندات، وإنشاء Data Ingestion وRetrieval Pipelines لأنظمة RAG.",
          url: "https://www.llamaindex.ai/",
        },
        {
          title: "Hugging Face",
          year: 2016,
          note: "منصة للوصول إلى نماذج الذكاء الاصطناعي وDatasets وأدوات Transformers، واستخدام النماذج المفتوحة داخل تطبيقات Backend.",
          url: "https://huggingface.co/",
        },
        {
          title: "Ollama",
          year: 2023,
          note: "تشغيل نماذج اللغة محليًا وإتاحتها للتطبيقات من خلال API، مع إمكانية بناء تجارب AI دون الاعتماد الكامل على خدمات سحابية خارجية.",
          url: "https://ollama.com/",
        },
        {
          title: "Dify",
          year: 2023,
          note: "منصة لبناء تطبيقات LLM وRAG وAI Workflows وإدارة النماذج وقواعد المعرفة والتكاملات من خلال واجهة مرئية وواجهات APIs.",
          url: "https://dify.ai/",
        },
        {
          title: "Flowise",
          year: 2023,
          note: "أداة مرئية لبناء LLM Applications وAI Agents وربط النماذج والذاكرة والأدوات ومصادر البيانات.",
          url: "https://flowiseai.com/",
        },
        {
          title: "n8n",
          year: 2019,
          note: "منصة Workflow Automation تُستخدم لربط Backend APIs والخدمات الخارجية ونماذج الذكاء الاصطناعي وبناء AI Agents وعمليات الأتمتة.",
          url: "https://n8n.io/",
        },
        {
          title: "GitHub Copilot Coding Agent",
          year: 2025,
          note: "Agent يساعد في تنفيذ مهام تطوير من خلال Issues وPull Requests، ويمكنه تعديل الملفات وتشغيل الاختبارات وفتح تغييرات لمراجعتها.",
          url: "https://github.com/features/copilot",
        },
        {
          title: "Claude Code",
          year: 2025,
          note: "Coding Agent يعمل من خلال Terminal وبيئة التطوير، ويستطيع تحليل Codebase وتنفيذ تغييرات متعددة الملفات وتشغيل الاختبارات والمساعدة في Debugging. من الأدوات التي أظهرت انتشارًا مهنيًا قويًا في 2026.",
          url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        },
        {
          title: "OpenAI Codex",
          year: 2025,
          note: "Coding Agent لتنفيذ مهام هندسة البرمجيات مثل فهم المستودعات وتعديل الأكواد وتشغيل الاختبارات ومراجعة التغييرات، ويمكن استخدامه في مهام تطوير مستقلة أو متوازية.",
          url: "https://openai.com/codex/",
        },
        {
          title: "Gemini Code Assist",
          year: 2024,
          note: "مساعد برمجي من Google يقدم Code Completion وChat ومساعدة في تطوير التطبيقات، مع تكاملات مناسبة لبيئات Google Cloud.",
          url: "https://cloud.google.com/products/gemini/code-assist",
        },
        {
          title: "Google Antigravity",
          year: 2025,
          note: "بيئة تطوير Agent-First من Google تتيح استخدام Agents لتنفيذ مهام برمجية متعددة الخطوات والتعامل مع ملفات المشروع والتحقق من النتائج.",
          url: "https://antigravity.google/",
        },
        {
          title: "OpenCode",
          year: 2025,
          note: "Coding Agent مفتوح المصدر يعمل من خلال Terminal، ويدعم استخدام نماذج متعددة لمساعدة المطور في فهم الكود وتنفيذ التعديلات وتشغيل المهام.",
          url: "https://opencode.ai/",
        },
        {
          title: "Devin",
          year: 2024,
          note: "AI Software Engineering Agent لتنفيذ مهام تطوير برمجية داخل بيئة عمل تشمل Terminal وEditor وBrowser، مع إمكانية مراجعة العمل الناتج.",
          url: "https://devin.ai/",
        },
        {
          title: "JetBrains Junie",
          year: 2025,
          note: "Coding Agent ضمن بيئات JetBrains يساعد على فهم المشروع وتنفيذ مهام متعددة الخطوات وتعديل الأكواد وتشغيل الاختبارات.",
          url: "https://www.jetbrains.com/junie/",
        },
        {
          title: "Cline",
          year: 2024,
          note: "Coding Agent مفتوح المصدر داخل VS Code، يستطيع قراءة الملفات وتعديلها وتشغيل أوامر Terminal واستخدام أدوات خارجية بموافقة المطور.",
          url: "https://cline.bot/",
        },
        {
          title: "Amazon Bedrock",
          year: 2023,
          note: "خدمة AWS لبناء تطبيقات Generative AI باستخدام نماذج متعددة، مع إمكانيات ربط البيانات والأدوات وإدارة تطبيقات AI على البنية السحابية.",
          url: "https://aws.amazon.com/bedrock/",
        },
        {
          title: "LangGraph",
          year: 2024,
          note: "Framework لبناء Stateful AI Agents وWorkflows متعددة الخطوات، مع التحكم في تدفق التنفيذ والذاكرة وإدارة Human-in-the-Loop.",
          url: "https://www.langchain.com/langgraph",
        },
        {
          title: "MCP",
          year: 2024,
          note: "Model Context Protocol معيار لربط تطبيقات الذكاء الاصطناعي بالأدوات ومصادر البيانات والخدمات الخارجية بطريقة موحدة.",
          url: "https://modelcontextprotocol.io/",
        },
        {
          title: "LiteLLM",
          year: 2023,
          note: "طبقة موحدة للتعامل مع APIs الخاصة بمزودي نماذج الذكاء الاصطناعي المختلفين، وإدارة الطلبات والتكلفة ومراقبة الاستخدام.",
          url: "https://www.litellm.ai/",
        },
        {
          title: "vLLM",
          year: 2023,
          note: "محرك لخدمة نماذج اللغة المفتوحة بكفاءة، ويستخدم في نشر LLM Inference APIs وتحسين استهلاك موارد GPU.",
          url: "https://docs.vllm.ai/",
        },
        {
          title: "Qdrant",
          year: 2021,
          note: "Vector Database لتخزين Embeddings وتنفيذ Similarity Search وبناء أنظمة RAG والبحث الدلالي.",
          url: "https://qdrant.tech/",
        },
        {
          title: "Pinecone",
          year: 2019,
          note: "Vector Database مُدارة لتخزين واسترجاع Embeddings واستخدامها في Semantic Search وRAG Applications.",
          url: "https://www.pinecone.io/",
        },
        {
          title: "Weaviate",
          year: 2019,
          note: "Vector Database مفتوحة المصدر تدعم البحث الدلالي وإدارة البيانات المتجهية المستخدمة في تطبيقات AI.",
          url: "https://weaviate.io/",
        },
        {
          title: "Langfuse",
          year: 2023,
          note: "منصة Observability لتتبع LLM Calls وPrompts وAgent Traces وتحليل التكلفة والأداء وتقييم جودة تطبيقات AI.",
          url: "https://langfuse.com/",
        },
        {
          title: "Arize Phoenix",
          year: 2023,
          note: "أداة لمراقبة وتقييم تطبيقات LLM وRAG وتحليل Traces واكتشاف مشكلات Retrieval وجودة المخرجات.",
          url: "https://phoenix.arize.com/",
        },
        {
          title: "Ragas",
          year: 2023,
          note: "Framework لتقييم أنظمة RAG من حيث جودة الاسترجاع ودقة الإجابات ومدى ارتباط المخرجات بالسياق المقدم.",
          url: "https://docs.ragas.io/",
        },
        {
          title: "Promptfoo",
          year: 2023,
          note: "أداة لاختبار وتقييم Prompts وLLM Applications ومقارنة النماذج واكتشاف مخاطر مثل Prompt Injection.",
          url: "https://www.promptfoo.dev/",
        },
        {
          title: "Guardrails AI",
          year: 2023,
          note: "Framework للتحقق من مخرجات نماذج اللغة وفرض قواعد Validation وتقليل احتمالات خروج النتائج عن التنسيق أو السياسات المطلوبة.",
          url: "https://www.guardrailsai.com/",
        },
        {
          title: "Postman Agent Mode",
          year: 2025,
          note: "وكيل ذكاء اصطناعي متخصص في دورة حياة APIs، يستطيع إنشاء وتعديل API Requests وCollections، وتصميم وتحديث OpenAPI Specifications، وتوليد API Tests وDocumentation، وتشخيص أخطاء الطلبات مثل 401 و500. يتوفر أيضًا Agent Mode on Cloud لتنفيذ مهام برمجية أطول على مستودعات الكود وتشغيل الاختبارات، مع مراجعة المطور للتغييرات قبل اعتمادها.",
          url: "https://www.postman.com/product/agent-mode/",
        },
        {
          title: "Supabase AI Assistant",
          year: 2026,
          note: "مساعد ذكاء اصطناعي مدمج داخل Supabase Dashboard ومتخصص في PostgreSQL، يساعد في تصميم Database Schemas وكتابة SQL Queries وتحليل أخطاء الاستعلامات وإنشاء وتعديل Row Level Security Policies وDatabase Functions وTriggers. حالته Public Alpha، لذلك يجب مراجعة الاستعلامات والتغييرات قبل تنفيذها على قواعد بيانات الإنتاج.",
          url: "https://supabase.com/features/ai-assistant",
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
        title: "Complete Backend Development Project",
        url: "https://roadmap.sh/backend",
        note: "إنشاء مشروع Backend متكامل يبدأ بتصميم API وقواعد البيانات وينتهي ببناء Business Logic وتنفيذ Authentication وAuthorization ونشر التطبيق.",
      },
      {
        id: "practice-2",
        title: "RESTful API Development",
        url: "https://restfulapi.net/",
        note: "تطوير REST APIs باستخدام Node.js أو Python أو Java أو PHP مع تطبيق HTTP Methods وStatus Codes وRequest وResponse.",
      },
      {
        id: "practice-3",
        title: "Node.js Backend Application",
        url: "https://nodejs.org/en/learn",
        note: "بناء تطبيق Backend باستخدام Node.js يتضمن Routing وMiddleware وControllers وServices والتعامل مع قواعد البيانات.",
      },
      {
        id: "practice-4",
        title: "Express.js API Development",
        url: "https://expressjs.com/",
        note: "إنشاء REST API باستخدام Express.js وتنظيم Routes وControllers وMiddleware وإدارة الأخطاء والتحقق من البيانات.",
      },
      {
        id: "practice-5",
        title: "Python Django Backend Project",
        url: "https://docs.djangoproject.com/",
        note: "تطوير تطبيق Backend باستخدام Django يشمل Models وViews وURLs وAuthentication وAdmin Panel.",
      },
      {
        id: "practice-6",
        title: "FastAPI Application Development",
        url: "https://fastapi.tiangolo.com/",
        note: "بناء APIs باستخدام FastAPI مع Pydantic Validation وDependency Injection وAutomatic API Documentation.",
      },
      {
        id: "practice-7",
        title: "Spring Boot Backend Application",
        url: "https://spring.io/projects/spring-boot",
        note: "إنشاء تطبيق Backend باستخدام Spring Boot يتضمن Controllers وServices وRepositories وDependency Injection.",
      },
      {
        id: "practice-8",
        title: "Laravel Backend Application",
        url: "https://laravel.com/docs",
        note: "بناء تطبيق Backend باستخدام Laravel مع Routes وControllers وModels وEloquent ORM وMiddleware وMigrations.",
      },
      {
        id: "practice-9",
        title: "CRUD REST API",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
        note: "إنشاء API لإضافة وعرض وتعديل وحذف البيانات باستخدام GET وPOST وPUT وPATCH وDELETE.",
      },
      {
        id: "practice-10",
        title: "Database Design Project",
        url: "https://www.postgresql.org/docs/",
        note: "تصميم قاعدة بيانات لمتجر إلكتروني أو نظام إدارة عملاء مع تحديد Tables وRelationships وPrimary Keys وForeign Keys.",
      },
      {
        id: "practice-11",
        title: "SQL Query Development",
        url: "https://www.w3schools.com/sql/",
        note: "كتابة استعلامات SQL باستخدام SELECT وJOIN وGROUP BY وSubqueries وAggregations لاستخراج البيانات وتحليلها.",
      },
      {
        id: "practice-12",
        title: "MongoDB Backend Integration",
        url: "https://www.mongodb.com/docs/",
        note: "ربط تطبيق Backend بقاعدة MongoDB وإنشاء Collections وDocuments وتنفيذ CRUD Operations باستخدام MongoDB Driver أو Mongoose.",
      },
      {
        id: "practice-13",
        title: "Authentication System Development",
        url: "https://auth0.com/docs",
        note: "إنشاء نظام تسجيل مستخدمين وتسجيل دخول باستخدام Password Hashing وSessions أو JWT وإدارة بيانات الحسابات.",
      },
      {
        id: "practice-14",
        title: "Role-Based Access Control (RBAC)",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
        note: "تنفيذ نظام صلاحيات يحدد إمكانيات Admin وManager وCustomer مع التحقق من الصلاحيات على مستوى API.",
      },
      {
        id: "practice-15",
        title: "JWT Authentication Implementation",
        url: "https://jwt.io/introduction",
        note: "تطبيق JSON Web Tokens لإدارة Authentication وحماية API Endpoints والتحقق من هوية المستخدم.",
      },
      {
        id: "practice-16",
        title: "API Validation and Error Handling",
        url: "https://expressjs.com/en/guide/error-handling.html",
        note: "تنفيذ Input Validation وCentralized Error Handling وإرجاع رسائل وأكواد HTTP مناسبة عند حدوث الأخطاء.",
      },
      {
        id: "practice-17",
        title: "E-commerce Backend System",
        url: "https://www.shopify.com/enterprise/ecommerce",
        note: "بناء Backend لمتجر إلكتروني يشمل المنتجات والتصنيفات والمستخدمين والسلة والطلبات والمدفوعات والمخزون.",
      },
      {
        id: "practice-18",
        title: "Payment Gateway Integration",
        url: "https://docs.stripe.com/api",
        note: "ربط التطبيق ببوابة دفع إلكتروني وتنفيذ Payment Intents والتحقق من نتائج المعاملات ومعالجة Webhooks.",
      },
      {
        id: "practice-19",
        title: "File Upload API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/File_API",
        note: "إنشاء API لاستقبال الملفات والتحقق من أنواعها وأحجامها وتخزينها باستخدام Local Storage أو Cloud Storage.",
      },
      {
        id: "practice-20",
        title: "Email Notification System",
        url: "https://nodemailer.com/",
        note: "إنشاء نظام لإرسال رسائل البريد الإلكتروني الخاصة بالتسجيل وتأكيد الحسابات وإعادة تعيين كلمات المرور والإشعارات.",
      },
      {
        id: "practice-21",
        title: "Redis Caching Implementation",
        url: "https://redis.io/docs/latest/",
        note: "إضافة Redis إلى تطبيق Backend لتخزين البيانات المتكررة مؤقتًا وتقليل الضغط على قاعدة البيانات وتحسين زمن الاستجابة.",
      },
      {
        id: "practice-22",
        title: "Background Jobs Processing",
        url: "https://docs.bullmq.io/",
        note: "تنفيذ Background Jobs لمعالجة المهام الطويلة مثل إرسال البريد الإلكتروني ومعالجة الملفات وإنشاء التقارير.",
      },
      {
        id: "practice-23",
        title: "WebSocket Real-Time Application",
        url: "https://socket.io/docs/v4/",
        note: "تطوير تطبيق Real-Time Chat أو Notification System باستخدام WebSockets وإدارة الاتصالات والأحداث.",
      },
      {
        id: "practice-24",
        title: "API Documentation with Swagger",
        url: "https://swagger.io/specification/",
        note: "توثيق APIs باستخدام OpenAPI وSwagger مع شرح Endpoints وParameters وAuthentication وResponse Schemas.",
      },
      {
        id: "practice-25",
        title: "Automated Backend Testing",
        url: "https://jestjs.io/docs/getting-started",
        note: "كتابة Unit Tests وIntegration Tests لاختبار Controllers وServices وDatabase Operations وAPI Responses.",
      },
      {
        id: "practice-26",
        title: "Dockerized Backend Application",
        url: "https://docs.docker.com/get-started/",
        note: "تجهيز تطبيق Backend داخل Docker Container وإعداد Dockerfile وDocker Compose لتشغيل التطبيق وقاعدة البيانات.",
      },
      {
        id: "practice-27",
        title: "Backend CI/CD Pipeline",
        url: "https://docs.github.com/en/actions",
        note: "إنشاء CI/CD Pipeline لتشغيل الاختبارات والتحقق من جودة الكود وبناء التطبيق ونشر الإصدارات تلقائيًا.",
      },
      {
        id: "practice-28",
        title: "Backend Performance Optimization",
        url: "https://nodejs.org/en/learn/diagnostics",
        note: "تحليل أداء التطبيق وتحسين استعلامات قاعدة البيانات وتقليل زمن الاستجابة واستخدام Caching ومراقبة استهلاك الموارد.",
      },
      {
        id: "practice-29",
        title: "Microservices Architecture Project",
        url: "https://microservices.io/",
        note: "تصميم مشروع يعتمد على Microservices مع تقسيم الوظائف إلى خدمات مستقلة وتحديد طرق التواصل وإدارة البيانات بينها.",
      },
      {
        id: "practice-30",
        title: "Backend Developer Portfolio",
        url: "https://github.com/",
        note: "إنشاء Portfolio يحتوي على REST APIs ومشروعات CRUD وAuthentication وDatabase Design وDocker وAutomated Testing وAPI Documentation.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "API Returns 404 Not Found",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/404",
        note: "مراجعة Endpoint وHTTP Method وRoute Configuration والتأكد من صحة عنوان API ووجود المسار المطلوب.",
      },
      {
        id: "troubleshooting-2",
        title: "Internal Server Error (500)",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/500",
        note: "مراجعة Server Logs وStack Trace وفحص Exceptions داخل Controllers وServices وDatabase Operations لتحديد سبب الخطأ.",
      },
      {
        id: "troubleshooting-3",
        title: "Database Connection Failure",
        url: "https://www.postgresql.org/docs/current/runtime-config-connection.html",
        note: "التحقق من Database Host وPort وCredentials وConnection String وحالة خدمة قاعدة البيانات وإعدادات الشبكة.",
      },
      {
        id: "troubleshooting-4",
        title: "Database Query Performance Issues",
        url: "https://www.postgresql.org/docs/current/performance-tips.html",
        note: "تحليل Execution Plans باستخدام EXPLAIN وEXPLAIN ANALYZE ومراجعة Indexes والاستعلامات والعلاقات لتقليل زمن التنفيذ.",
      },
      {
        id: "troubleshooting-5",
        title: "Incorrect API Response Data",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        note: "مراجعة Data Mapping وSerialization وDatabase Queries وResponse Schema والتأكد من إرجاع البيانات المطلوبة.",
      },
      {
        id: "troubleshooting-6",
        title: "Authentication Failure",
        url: "https://auth0.com/docs",
        note: "مراجعة بيانات تسجيل الدخول وآلية التحقق من كلمات المرور وToken Generation وإعدادات Authentication Middleware.",
      },
      {
        id: "troubleshooting-7",
        title: "JWT Token Validation Error",
        url: "https://jwt.io/introduction",
        note: "التحقق من Signature وExpiration وSecret Key وToken Format والتأكد من إرسال Authorization Header بطريقة صحيحة.",
      },
      {
        id: "troubleshooting-8",
        title: "Authorization and Permission Issues",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
        note: "مراجعة Role Permissions وAccess Control Rules والتأكد من تطبيق التحقق من الصلاحيات على جميع العمليات المحمية.",
      },
      {
        id: "troubleshooting-9",
        title: "CORS Policy Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
        note: "مراجعة Allowed Origins وHTTP Methods وHeaders وإعدادات Preflight Requests في Backend Server.",
      },
      {
        id: "troubleshooting-10",
        title: "Request Body Validation Errors",
        url: "https://expressjs.com/en/guide/using-middleware.html",
        note: "فحص Request Payload وContent-Type وValidation Rules والتأكد من توافق البيانات المرسلة مع المتطلبات.",
      },
      {
        id: "troubleshooting-11",
        title: "SQL Syntax Errors",
        url: "https://www.postgresql.org/docs/current/sql.html",
        note: "مراجعة Syntax وTable Names وColumn Names وData Types واختبار الاستعلامات بصورة منفصلة.",
      },
      {
        id: "troubleshooting-12",
        title: "Database Constraint Violations",
        url: "https://www.postgresql.org/docs/current/ddl-constraints.html",
        note: "مراجعة Primary Keys وForeign Keys وUnique Constraints وNot Null Constraints والتأكد من صحة البيانات قبل إدخالها.",
      },
      {
        id: "troubleshooting-13",
        title: "Duplicate Database Records",
        url: "https://www.postgresql.org/docs/current/ddl-constraints.html",
        note: "تحديد سبب تكرار البيانات ومراجعة Unique Constraints وآلية إنشاء السجلات وتنفيذ العمليات بصورة آمنة.",
      },
      {
        id: "troubleshooting-14",
        title: "MongoDB Query Issues",
        url: "https://www.mongodb.com/docs/manual/tutorial/query-documents/",
        note: "مراجعة Query Filters وCollection Names وDocument Structure وData Types والتأكد من توافق الاستعلام مع البيانات.",
      },
      {
        id: "troubleshooting-15",
        title: "Memory Leaks in Backend Applications",
        url: "https://nodejs.org/en/learn/diagnostics/memory",
        note: "مراقبة Heap Usage وMemory Consumption وفحص الاحتفاظ غير الضروري بالكائنات والموارد المفتوحة واستخدام Profiling Tools.",
      },
      {
        id: "troubleshooting-16",
        title: "Slow API Response Time",
        url: "https://nodejs.org/en/learn/diagnostics",
        note: "قياس زمن تنفيذ كل مرحلة من Request Lifecycle وتحليل Database Queries وExternal API Calls وCaching لتحديد Bottlenecks.",
      },
      {
        id: "troubleshooting-17",
        title: "N+1 Database Query Problem",
        url: "https://www.prisma.io/docs/orm/prisma-client/queries/query-optimization-performance",
        note: "تحليل عدد الاستعلامات الناتجة عن جلب العلاقات واستخدام Eager Loading أو Joins أو Batch Queries عند ملاءمتها.",
      },
      {
        id: "troubleshooting-18",
        title: "File Upload Failure",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/File_API",
        note: "مراجعة Multipart Form Data وFile Size Limits وAllowed MIME Types وصلاحيات التخزين وإعدادات رفع الملفات.",
      },
      {
        id: "troubleshooting-19",
        title: "Email Delivery Problems",
        url: "https://nodemailer.com/",
        note: "مراجعة SMTP Configuration وCredentials وEmail Provider Logs وإعدادات DNS وسياسات إرسال البريد.",
      },
      {
        id: "troubleshooting-20",
        title: "Payment Gateway Integration Errors",
        url: "https://docs.stripe.com/error-codes",
        note: "فحص Payment API Responses وTransaction Status وWebhook Events والتأكد من معالجة حالات فشل الدفع بطريقة صحيحة.",
      },
      {
        id: "troubleshooting-21",
        title: "Redis Cache Inconsistency",
        url: "https://redis.io/docs/latest/",
        note: "مراجعة Cache Keys وExpiration وCache Invalidation والتأكد من تحديث البيانات المخزنة عند تعديل البيانات الأساسية.",
      },
      {
        id: "troubleshooting-22",
        title: "Background Job Processing Failure",
        url: "https://docs.bullmq.io/",
        note: "مراجعة Job Status وWorker Logs وRetry Configuration وQueue Connection والتعامل مع Failed Jobs.",
      },
      {
        id: "troubleshooting-23",
        title: "WebSocket Connection Problems",
        url: "https://socket.io/docs/v4/troubleshooting-connection-issues/",
        note: "مراجعة Connection Handshake وServer Configuration وNetwork Restrictions وAuthentication وإعدادات الاتصال المستمر.",
      },
      {
        id: "troubleshooting-24",
        title: "Docker Container Startup Failure",
        url: "https://docs.docker.com/engine/containers/troubleshoot/",
        note: "فحص Container Logs وDockerfile وEnvironment Variables وPort Mapping وDependency Configuration.",
      },
      {
        id: "troubleshooting-25",
        title: "Environment Variables Not Loading",
        url: "https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs",
        note: "مراجعة أسماء Environment Variables وملفات Configuration وDeployment Settings والتأكد من تحميل القيم في بيئة التشغيل.",
      },
      {
        id: "troubleshooting-26",
        title: "API Rate Limiting Issues",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429",
        note: "مراجعة Rate Limit Configuration وRequest Frequency وClient Identification والتأكد من أن حدود الاستخدام مناسبة لطبيعة التطبيق.",
      },
      {
        id: "troubleshooting-27",
        title: "Race Conditions in Backend",
        url: "https://nodejs.org/en/learn/asynchronous-work",
        note: "تحليل العمليات المتزامنة ومراجعة Transaction Isolation وAtomic Operations وConcurrency Control لمنع تعارض تحديث البيانات.",
      },
      {
        id: "troubleshooting-28",
        title: "API Documentation Mismatch",
        url: "https://swagger.io/specification/",
        note: "مقارنة OpenAPI Documentation بالتنفيذ الفعلي ومراجعة Endpoints وRequest Schemas وResponse Examples وتحديث الوثائق.",
      },
      {
        id: "troubleshooting-29",
        title: "Backend Deployment Failure",
        url: "https://docs.github.com/en/actions",
        note: "مراجعة Build Logs وDeployment Logs وEnvironment Configuration وDatabase Migrations والتأكد من جاهزية التطبيق للتشغيل.",
      },
      {
        id: "troubleshooting-30",
        title: "Backend Security Vulnerabilities",
        url: "https://owasp.org/www-project-top-ten/",
        note: "مراجعة Input Validation وAuthentication وAuthorization وDependency Updates وSecurity Headers وتطبيق ممارسات OWASP لتقليل المخاطر.",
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
          title: "مراجعة مهام Backend",
          url: "https://www.atlassian.com/software/jira",
          note: "مراجعة المهام اليومية والـ User Stories وفهم متطلبات API والوظائف المطلوبة قبل البدء في تنفيذ الكود.",
        },
        {
          id: "junior-day-2",
          title: "تطوير REST API Endpoints",
          url: "https://restfulapi.net/",
          note: "إنشاء API Endpoints بسيطة لتنفيذ عمليات عرض وإضافة وتعديل وحذف البيانات باستخدام HTTP Methods المناسبة.",
        },
        {
          id: "junior-day-3",
          title: "كتابة Backend Controllers",
          url: "https://expressjs.com/",
          note: "تنفيذ Controllers لاستقبال Requests ومعالجة المدخلات واستدعاء Services وإرجاع Responses مناسبة.",
        },
        {
          id: "junior-day-4",
          title: "التعامل مع قواعد البيانات",
          url: "https://www.postgresql.org/docs/",
          note: "إنشاء Queries بسيطة وفهم الجداول والعلاقات وإضافة البيانات وتعديلها واسترجاعها من قاعدة البيانات.",
        },
        {
          id: "junior-day-5",
          title: "تنفيذ CRUD Operations",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
          note: "تطوير وظائف Create وRead وUpdate وDelete داخل Modules مختلفة من التطبيق بالتنسيق مع الفريق.",
        },
        {
          id: "junior-day-6",
          title: "اختبار APIs باستخدام Postman",
          url: "https://www.postman.com/",
          note: "اختبار Endpoints ومراجعة Request Parameters وResponse Body وHTTP Status Codes والتأكد من صحة النتائج.",
        },
        {
          id: "junior-day-7",
          title: "تنفيذ Input Validation",
          url: "https://express-validator.github.io/docs/",
          note: "إضافة Validation لقيم المستخدمين والتأكد من صحة البيانات المطلوبة ومنع إدخال بيانات غير متوافقة مع قواعد النظام.",
        },
        {
          id: "junior-day-8",
          title: "تطبيق Authentication",
          url: "https://auth0.com/docs",
          note: "المشاركة في تنفيذ Registration وLogin والتحقق من كلمات المرور وإدارة Sessions أو JWT بالتوجيه من المطور المسؤول.",
        },
        {
          id: "junior-day-9",
          title: "إصلاح Backend Bugs",
          url: "https://nodejs.org/en/learn/diagnostics",
          note: "مراجعة Error Logs وإعادة إنتاج المشكلات وفحص الكود وتنفيذ الإصلاحات المطلوبة بعد مراجعتها.",
        },
        {
          id: "junior-day-10",
          title: "كتابة Unit Tests",
          url: "https://jestjs.io/docs/getting-started",
          note: "كتابة اختبارات للـ Functions وServices والتحقق من النتائج المتوقعة وحالات الخطأ.",
        },
        {
          id: "junior-day-11",
          title: "مراجعة Git Changes",
          url: "https://git-scm.com/docs",
          note: "مراجعة التعديلات وتنظيم Commits وإنشاء Pull Requests والتعامل مع ملاحظات Code Review.",
        },
        {
          id: "junior-day-12",
          title: "المشاركة في Daily Stand-up",
          url: "https://scrumguides.org/",
          note: "توضيح المهام التي تم إنجازها والمشكلات التي واجهتها وخطة العمل التالية والتنسيق مع أعضاء الفريق.",
        },
        {
          id: "junior-day-13",
          title: "تحديث API Documentation",
          url: "https://swagger.io/specification/",
          note: "تحديث توثيق Endpoints وإضافة Parameters وRequest Examples وResponse Structures بعد تعديل وظائف API.",
        },
        {
          id: "junior-day-14",
          title: "مراجعة Logs والأخطاء",
          url: "https://www.elastic.co/observability",
          note: "فحص Application Logs ومراجعة الأخطاء والتحذيرات ومشاركة النتائج مع الفريق المسؤول عن النظام.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تخطيط Backend Architecture",
          url: "https://microservices.io/",
          note: "مراجعة بنية التطبيق وتحديد Modules وServices والمسؤوليات والعلاقات بين مكونات النظام واختيار الأنماط المعمارية المناسبة.",
        },
        {
          id: "senior-day-2",
          title: "مراجعة API Design",
          url: "https://restfulapi.net/",
          note: "مراجعة تصميم REST APIs والتأكد من اتساق Endpoints وResponse Schemas وVersioning وError Handling.",
        },
        {
          id: "senior-day-3",
          title: "مراجعة Database Architecture",
          url: "https://www.postgresql.org/docs/",
          note: "مراجعة Database Schema وRelationships وIndexes وTransactions والتأكد من توافق تصميم قاعدة البيانات مع متطلبات النظام.",
        },
        {
          id: "senior-day-4",
          title: "تحسين Backend Performance",
          url: "https://nodejs.org/en/learn/diagnostics",
          note: "تحليل الأداء ومراجعة Bottlenecks وDatabase Queries وMemory Usage وResponse Times وتحديد فرص التحسين.",
        },
        {
          id: "senior-day-5",
          title: "إدارة Authentication & Authorization",
          url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
          note: "مراجعة سياسات تسجيل الدخول والتحقق من الهوية وإدارة الصلاحيات وحماية العمليات والموارد الحساسة.",
        },
        {
          id: "senior-day-6",
          title: "مراجعة Code Quality",
          url: "https://martinfowler.com/",
          note: "إجراء Code Reviews ومراجعة Design Patterns وSeparation of Concerns وMaintainability والتأكد من توافق التنفيذ مع معايير المشروع.",
        },
        {
          id: "senior-day-7",
          title: "إدارة Database Performance",
          url: "https://www.postgresql.org/docs/current/performance-tips.html",
          note: "تحليل الاستعلامات الثقيلة ومراجعة Execution Plans وIndexes وConnection Pooling ووضع خطط لتحسين أداء قاعدة البيانات.",
        },
        {
          id: "senior-day-8",
          title: "تصميم Microservices Integration",
          url: "https://microservices.io/",
          note: "مراجعة التواصل بين الخدمات المستقلة وتصميم Service Contracts والتعامل مع فشل الخدمات والاعتماديات.",
        },
        {
          id: "senior-day-9",
          title: "إدارة Caching Strategy",
          url: "https://redis.io/docs/latest/",
          note: "تحديد البيانات المناسبة للتخزين المؤقت ومراجعة Cache Invalidation وExpiration Policies وتأثيرها على أداء النظام.",
        },
        {
          id: "senior-day-10",
          title: "مراجعة Background Jobs",
          url: "https://docs.bullmq.io/",
          note: "مراجعة Queues وWorkers وRetry Policies وJob Scheduling والتأكد من موثوقية تنفيذ المهام غير المتزامنة.",
        },
        {
          id: "senior-day-11",
          title: "إدارة API Security",
          url: "https://owasp.org/www-project-api-security/",
          note: "مراجعة مخاطر API Security والتحقق من الصلاحيات والتحكم في الوصول وحماية البيانات والتأكد من معالجة المدخلات بصورة آمنة.",
        },
        {
          id: "senior-day-12",
          title: "مراجعة Automated Testing",
          url: "https://jestjs.io/docs/getting-started",
          note: "مراجعة Unit Tests وIntegration Tests وAPI Tests وتحليل Test Coverage والتأكد من تغطية السيناريوهات المهمة.",
        },
        {
          id: "senior-day-13",
          title: "إدارة CI/CD وDeployment",
          url: "https://docs.github.com/en/actions",
          note: "مراجعة Build Pipelines وAutomated Tests وDeployment Workflows والتأكد من استقرار عملية إصدار النسخ الجديدة.",
        },
        {
          id: "senior-day-14",
          title: "إدارة Docker Infrastructure",
          url: "https://docs.docker.com/",
          note: "مراجعة Container Configuration وDocker Compose وResource Limits وEnvironment Variables بالتنسيق مع DevOps Engineer.",
        },
        {
          id: "senior-day-15",
          title: "مراقبة Backend Production",
          url: "https://opentelemetry.io/docs/",
          note: "متابعة Application Metrics وLogs وTraces ومراجعة الأخطاء وزمن الاستجابة ومعدلات فشل الطلبات في بيئة الإنتاج.",
        },
        {
          id: "senior-day-16",
          title: "إدارة Technical Debt",
          url: "https://martinfowler.com/bliki/TechnicalDebt.html",
          note: "تحديد الأجزاء التي تحتاج إلى Refactoring ومراجعة الحلول القديمة وترتيب أولويات تحسين الكود والبنية التقنية.",
        },
        {
          id: "senior-day-17",
          title: "التنسيق مع Frontend Developers",
          url: "https://swagger.io/specification/",
          note: "مناقشة API Contracts وRequest وResponse Structures وAuthentication وError Handling وضمان التكامل الصحيح بين Frontend وBackend.",
        },
        {
          id: "senior-day-18",
          title: "حل المشكلات التقنية المعقدة",
          url: "https://sre.google/sre-book/table-of-contents/",
          note: "قيادة تحليل Production Incidents وتحديد Root Causes ومتابعة الإصلاحات ووضع إجراءات تمنع تكرار المشكلات.",
        },
        {
          id: "senior-day-19",
          title: "تقييم التقنيات والأدوات الجديدة",
          url: "https://roadmap.sh/backend",
          note: "تقييم Frameworks وLibraries وDatabase Technologies وCloud Services وفقًا لمتطلبات المشروع والأداء والتكلفة وسهولة الصيانة.",
        },
        {
          id: "senior-day-20",
          title: "توجيه Backend Developers",
          url: "https://github.com/",
          note: "مراجعة أعمال المطورين الأقل خبرة وتقديم التوجيه الفني وشرح أفضل الممارسات ومساعدتهم في حل المشكلات البرمجية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI Research & Information Gathering",
          description:
            "استخدام أدوات الذكاء الاصطناعي للبحث في التقنيات والـ APIs والـ Libraries وتحليل التوثيق الفني قبل تنفيذ مهام Backend.",
          days: [
            {
              id: "ai-research-1",
              title: "البحث عن Backend Libraries المناسبة",
              url: "https://www.npmjs.com/",
              note: "يستخدم المطور ChatGPT أو Claude للبحث عن Libraries مناسبة لمتطلبات المشروع، ومقارنة وظائفها واعتمادياتها وحالة صيانتها وتوافقها مع إصدار Node.js المستخدم، ثم يرجع إلى npm للتأكد من الإصدارات والاعتماديات قبل اختيار المكتبة.",
            },
            {
              id: "ai-research-2",
              title: "فهم API Documentation",
              url: "https://platform.openai.com/docs/",
              note: "يستخدم المطور ChatGPT أو Claude لقراءة وتلخيص API Documentation الخاصة بالخدمات الخارجية، واستخراج Authentication Requirements وRequest Parameters وResponse Structures وRate Limits، ثم يراجع التفاصيل في التوثيق الرسمي للخدمة.",
            },
            {
              id: "ai-research-3",
              title: "البحث عن حلول Backend Architecture",
              url: "https://martinfowler.com/",
              note: "يستخدم المطور Perplexity للبحث عن مراجع ومقالات تقنية حول Modular Monolith وMicroservices وEvent-Driven Architecture، ثم يستخدم ChatGPT لمقارنة الحلول من حيث المميزات والقيود ومدى ملاءمتها لحجم النظام.",
            },
            {
              id: "ai-research-4",
              title: "استكشاف أسباب Backend Errors",
              url: "https://nodejs.org/en/learn/diagnostics",
              note: "يستخدم المطور ChatGPT أو Claude لتحليل رسائل الأخطاء والـ Stack Traces بعد إزالة البيانات الحساسة، وتفسير أسبابها المحتملة وتحديد الملفات التي تستحق الفحص، مع الرجوع إلى Node.js Diagnostics Documentation للتحقق من الحلول.",
            },
            {
              id: "ai-research-5",
              title: "البحث عن Security Vulnerabilities",
              url: "https://owasp.org/www-project-api-security/",
              note: "يستخدم المطور ChatGPT أو Claude لدراسة مخاطر API Security مثل Broken Object Level Authorization وBroken Authentication وUnrestricted Resource Consumption، والبحث عن طرق الوقاية منها، مع مراجعة OWASP API Security Top 10 كمصدر مرجعي.",
            },
          ],
        },

        analysis: {
          title: "AI Analysis & Decision Support",
          description:
            "استخدام أدوات AI لتحليل الكود والبيانات والأخطاء ومساعدة المطور في اتخاذ القرارات التقنية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "تحليل Backend Codebase",
              url: "https://docs.github.com/en/copilot",
              note: "يستخدم المطور GitHub Copilot Chat أو Claude Code لفهم هيكل المشروع وتتبع العلاقات بين Routes وControllers وServices وModels، وتحديد الملفات المرتبطة بالمهمة وتحليل تأثير التعديلات المطلوبة دون تغيير أجزاء غير مرتبطة بها.",
            },
            {
              id: "ai-analysis-2",
              title: "تحليل Database Queries",
              url: "https://www.postgresql.org/docs/current/using-explain.html",
              note: "يستخدم المطور ChatGPT أو Claude لتحليل SQL Queries وEXPLAIN ANALYZE Output، واكتشاف احتمالات Missing Indexes وFull Table Scans ومشكلات Query Performance، ثم يتحقق من النتائج باستخدام PostgreSQL Execution Plans.",
            },
            {
              id: "ai-analysis-3",
              title: "تحليل Production Logs",
              url: "https://www.elastic.co/observability",
              note: "يستخدم المطور Elastic AI Assistant داخل Elastic Observability لتحليل Error Logs وتجميع الأخطاء واكتشاف الأنماط المتكررة وربطها بالـ Endpoints أو Services المحتمل تسببها في المشكلة.",
            },
            {
              id: "ai-analysis-4",
              title: "تحليل API Performance",
              url: "https://grafana.com/docs/",
              note: "يستخدم المطور Grafana Assistant لتحليل Metrics وDashboards ومراجعة Response Time وRequest Rate وError Rate وResource Usage، وتحديد نقاط الاختناق وترتيب أولويات تحسين الأداء.",
            },
            {
              id: "ai-analysis-5",
              title: "مراجعة Backend Security",
              url: "https://docs.github.com/en/code-security",
              note: "يستخدم المطور GitHub Copilot لشرح نتائج Code Scanning ومراجعة أجزاء الكود بحثًا عن احتمالات SQL Injection وBroken Access Control وInsecure Data Handling، مع استخدام GitHub Code Security وCodeQL لفحص الثغرات والتحقق من النتائج قبل اعتماد الإصلاح.",
            },
          ],
        },

        production: {
          title: "AI Content & Work Production",
          description:
            "استخدام أدوات AI لإنتاج الأكواد والاختبارات والتوثيق والمخرجات الفنية التي يحتاجها Backend Developer.",
          days: [
            {
              id: "ai-production-1",
              title: "توليد REST API Endpoints",
              url: "https://docs.github.com/en/copilot",
              note: "يستخدم المطور GitHub Copilot أو Cursor لإنشاء مسودات Routes وControllers وServices بناءً على API Requirements، ثم يراجع Business Logic وValidation وError Handling ويختبر الـ Endpoints قبل دمج الكود.",
            },
            {
              id: "ai-production-2",
              title: "إنشاء Database Schemas وMigrations",
              url: "https://www.prisma.io/docs",
              note: "يستخدم المطور Cursor أو GitHub Copilot لإعداد مسودات Prisma Models وDatabase Relationships وMigration Scripts بناءً على متطلبات النظام، ثم يستخدم Prisma Migrate لمراجعة وتنفيذ التغييرات بعد التأكد من القيود والفهارس وسلامة البيانات.",
            },
            {
              id: "ai-production-3",
              title: "توليد Unit & Integration Tests",
              url: "https://jestjs.io/docs/getting-started",
              note: "يستخدم المطور GitHub Copilot أو Qodo لتوليد Test Cases للـ Controllers وServices وAPI Endpoints، بما يشمل Success Cases وValidation Errors وAuthentication Failures وEdge Cases، ثم يشغل الاختبارات باستخدام Jest ويراجع النتائج.",
            },
            {
              id: "ai-production-4",
              title: "إعداد API Documentation",
              url: "https://swagger.io/specification/",
              note: "يستخدم المطور GitHub Copilot أو Claude Code لإعداد OpenAPI Specifications وتوثيق Endpoints وParameters وSchemas وAuthentication وResponse Examples، ثم يتحقق من مطابقة التوثيق للتنفيذ الفعلي باستخدام Swagger Editor.",
            },
            {
              id: "ai-production-5",
              title: "تنفيذ Code Refactoring",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستخدم المطور Claude Code أو Cursor لتحليل أجزاء الكود واقتراح إعادة تنظيمها وتقليل التكرار وتحسين Separation of Concerns، ثم يراجع التعديلات ويشغل Automated Tests للتأكد من عدم التأثير على Existing Functionality.",
            },
          ],
        },

        automation: {
          title: "AI Workflow Automation & Integration",
          description:
            "ربط أدوات التطوير والـ APIs والبيانات باستخدام منصات Automation وخدمات AI لبناء Workflows تساعد في تنفيذ ومتابعة مهام Backend.",
          days: [
            {
              id: "ai-automation-1",
              title: "أتمتة استقبال Backend Issues",
              url: "https://n8n.io/",
              note: "يبني المطور Workflow باستخدام n8n يراقب Issues الجديدة في Jira أو GitHub، ويرسل تفاصيلها إلى OpenAI أو Claude API لتصنيفها واستخراج نوع المشكلة والـ Affected Module والأولوية المقترحة، ثم يرسل ملخصًا للمطور المسؤول.",
            },
            {
              id: "ai-automation-2",
              title: "أتمتة تحليل Error Logs",
              url: "https://n8n.io/integrations/",
              note: "يربط المطور نظام Logging مع n8n لاستقبال الأخطاء الجديدة، ثم يمرر Stack Traces إلى OpenAI API أو Claude API لتلخيصها وتصنيفها واكتشاف الأنماط المتكررة، ويرسل تنبيهًا إلى Slack أو البريد الإلكتروني عند اكتشاف مشكلة مهمة.",
            },
            {
              id: "ai-automation-3",
              title: "أتمتة Pull Request Review",
              url: "https://docs.github.com/en/actions",
              note: "يستخدم المطور GitHub Actions لتشغيل Workflow عند فتح Pull Request، ويربطه بأداة CodeRabbit لمراجعة التغييرات واكتشاف احتمالات Bugs وSecurity Issues وإضافة Review Comments، قبل مراجعة المطور واعتماد التعديلات.",
            },
            {
              id: "ai-automation-4",
              title: "ربط Backend APIs بأدوات AI",
              url: "https://platform.openai.com/docs/guides/function-calling",
              note: "ينفذ المطور Integration داخل Backend باستخدام OpenAI API وFunction Calling، بحيث يستطيع التطبيق استدعاء Functions محددة مثل البحث عن بيانات أو إنشاء Records أو تنفيذ عمليات داخلية من خلال APIs مصرح بها، مع التحقق من المدخلات والصلاحيات قبل تنفيذ أي عملية.",
            },
            {
              id: "ai-automation-5",
              title: "أتمتة تحديث Technical Documentation",
              url: "https://n8n.io/",
              note: "يبني المطور Workflow باستخدام n8n يراقب تغييرات API Specifications أو ملفات المشروع في GitHub، ثم يرسل التغييرات إلى Claude API أو OpenAI API لإعداد مسودات تحديث التوثيق، ويرسلها للمطور للمراجعة قبل اعتمادها.",
            },
          ],
        },
        appBuilder: {
          title: "AI App Builders & Backend Generation",
          description:
            "استخدام منصات AI لبناء تطبيقات وأنظمة Backend من خلال وصف المتطلبات بلغة طبيعية، وتوليد قواعد البيانات والـ APIs والـ Authentication والـ Business Logic، ثم مراجعة الكود والـ Architecture والتأكد من جاهزية النظام للاستخدام الفعلي.",
          days: [
            {
              id: "ai-app-builder-1",
              title: "إنشاء Backend من وصف المشروع",
              url: "https://lovable.dev/",
              note: "يستخدم المطور Lovable لإنشاء تطبيق أولي من وصف المتطلبات، بما يشمل واجهات التطبيق والـ Backend Integration، ويمكن ربط المشروع بـ Supabase لتجهيز Database وAuthentication وServer-side functionality. يراجع المطور بنية البيانات والـ APIs والصلاحيات الناتجة قبل اعتبارها جاهزة للإنتاج.",
            },
            {
              id: "ai-app-builder-2",
              title: "توليد Backend APIs باستخدام AI",
              url: "https://replit.com/",
              note: "يستخدم المطور Replit Agent لوصف النظام المطلوب، مثل إنشاء REST API لإدارة المستخدمين والمنتجات والطلبات، ويطلب منه توليد Routes وDatabase Models وBusiness Logic وتشغيل التطبيق داخل بيئة Replit. بعد التوليد يراجع API Contracts وValidation وError Handling ويختبر الـ Endpoints.",
            },
            {
              id: "ai-app-builder-3",
              title: "إنشاء Database وBackend Services",
              url: "https://supabase.com/",
              note: "يستخدم المطور Supabase مع أدوات AI مثل Lovable أو Bolt لتوليد Database Tables وRelationships وSQL Queries، وتجهيز Authentication وStorage وDatabase APIs. يراجع Schema Design وForeign Keys وIndexes وRow Level Security Policies، ويتأكد أن المستخدم لا يستطيع الوصول إلا للبيانات المصرح له بها.",
            },
            {
              id: "ai-app-builder-4",
              title: "توليد Backend باستخدام Prompt-to-App Platforms",
              url: "https://bolt.new/",
              note: "يستخدم المطور Bolt.new لوصف تطبيق يحتاج إلى Backend وDatabase وAuthentication، ويطلب إنشاء ملفات المشروع والـ API Integrations والـ Server-side Logic. يمكن ربط التطبيق بخدمات مثل Supabase، ثم يفحص المطور الكود الناتج والـ Environment Variables والـ API Security قبل النشر.",
            },
            {
              id: "ai-app-builder-5",
              title: "بناء Backend باستخدام Visual Backend Builder",
              url: "https://flutterflow.io/",
              note: "يستخدم المطور FlutterFlow لتجهيز Backend Integrations لتطبيقات الموبايل، من خلال ربط Firebase أو Supabase وإعداد API Calls وAuthentication وDatabase Queries وCloud Functions. يختبر الـ Requests والـ Responses ويتأكد من أن العمليات الحساسة تتم من خلال Backend آمن وليس من داخل تطبيق الموبايل مباشرة.",
            },
            {
              id: "ai-app-builder-6",
              title: "إنشاء Database وAPI Structure من المتطلبات",
              url: "https://www.sonarsource.com/products/sonarqube/",
              note: "يستخدم المطور ChatGPT أو Claude لتحويل متطلبات المشروع إلى Database Schema وEntity Relationships وAPI Endpoints وRequest/Response Contracts، ثم يستخدم أدوات مثل Prisma أو Drizzle لتنفيذ الـ Models وMigrations، ويراجع التصميم باستخدام Database Constraints وIntegration Tests قبل اعتماده.",
            },
            {
              id: "ai-app-builder-7",
              title: "توليد Authentication وAuthorization",
              url: "https://supabase.com/docs/guides/auth",
              note: "يستخدم المطور Lovable أو Replit Agent أو Cursor لإنشاء User Registration وLogin وPassword Reset وRole-Based Access Control، مع ربطها بخدمات مثل Supabase Auth أو Clerk. يراجع Password Handling وSession Management وToken Validation وPermissions، ويختبر محاولات الوصول غير المصرح بها.",
            },
            {
              id: "ai-app-builder-8",
              title: "توليد Business Logic وBackend Workflows",
              url: "https://replit.com/ai",
              note: "يصف المطور قواعد العمل المطلوبة إلى Replit Agent أو Cursor، مثل إنشاء Order Processing Workflow أو حساب الأسعار والخصومات أو تحديث حالة الطلبات. يراجع المطور ترتيب العمليات والـ Database Transactions وError Handling وEdge Cases، ويتأكد من عدم تكرار العمليات عند إعادة إرسال نفس الطلب.",
            },
            {
              id: "ai-app-builder-9",
              title: "توليد Admin Dashboard متصل بالـ Backend",
              url: "https://lovable.dev/",
              note: "يستخدم المطور Lovable لإنشاء لوحة تحكم لإدارة المستخدمين والطلبات والمنتجات والتقارير، ويربطها بالـ Backend APIs أو Supabase. يراجع صلاحيات المديرين والـ API Requests والـ Data Validation، ويتأكد أن إخفاء عناصر الواجهة لا يُستخدم بديلًا عن التحقق من الصلاحيات على السيرفر.",
            },
            {
              id: "ai-app-builder-10",
              title: "توليد Tests والتحقق من Backend Generated Code",
              url: "https://docs.github.com/en/copilot",
              note: "يستخدم المطور GitHub Copilot أو Claude Code لمراجعة الكود الناتج من منصات بناء التطبيقات، وتوليد Unit Tests وIntegration Tests للـ APIs والـ Database Operations وAuthentication Flows. يشغل الاختبارات باستخدام Jest أو Vitest، ويضيف اختبارات للحالات غير المتوقعة والثغرات المحتملة قبل اعتماد التطبيق.",
            },
            {
              id: "ai-app-builder-11",
              title: "تجهيز Backend Deployment",
              url: "https://render.com/",
              note: "يستخدم المطور Replit Agent أو Cursor لتجهيز ملفات Deployment وإعداد Environment Variables وDatabase Connections وBuild Commands، ثم ينشر Backend على منصات مثل Render أو Railway أو Replit. يراجع Production Logs وHealth Checks وDatabase Migrations وSecrets Management، ويتأكد من أن إعدادات الإنتاج منفصلة عن بيئة التطوير.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Single AI Agent Workflow",
          description:
            "Agent واحد يستقبل مهمة Backend ويحلل المشروع ويستخدم أدوات التطوير والـ APIs المصرح بها لتنفيذ Workflow متكامل مع مراجعة النتائج.",
          days: [
            {
              id: "single-agent-1",
              title: "تنفيذ Backend Feature من المتطلبات إلى الكود",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستقبل Claude Code متطلبات Feature جديدة، ويحلل ملفات المشروع باستخدام Terminal وFile Tools، ويحدد Routes وControllers وServices وDatabase Models المطلوبة، ثم ينفذ التعديلات ويشغل الاختبارات ويقدم ملخصًا بالملفات التي تغيرت.",
            },
            {
              id: "single-agent-2",
              title: "تشخيص وإصلاح Backend Bugs",
              url: "https://docs.github.com/en/copilot",
              note: "يستقبل GitHub Copilot Coding Agent أو Claude Code الـ Bug Report وError Logs، ويبحث داخل Codebase عن السبب المحتمل ويحاول إعادة إنتاج المشكلة، ثم يقترح أو ينفذ إصلاحًا ويشغل Tests للتحقق من النتيجة.",
            },
            {
              id: "single-agent-3",
              title: "تنفيذ Database Migration",
              url: "https://www.prisma.io/docs",
              note: "يستخدم Cursor Agent أو Claude Code لتحليل التغييرات المطلوبة في Database Schema، وتجهيز Prisma Migration وفحص تأثيرها على Models وServices المرتبطة، ثم يعرض خطة التنفيذ قبل تطبيق التغييرات على البيئة المسموح له بالعمل عليها.",
            },
            {
              id: "single-agent-4",
              title: "تنفيذ API Integration",
              url: "https://platform.openai.com/docs/guides/function-calling",
              note: "يستقبل Claude Code أو Cursor Agent متطلبات ربط النظام بخدمة خارجية، ويقرأ API Documentation ويجهز Integration Code وAuthentication Configuration وError Handling وTests، ثم يعرض النتائج للمراجعة.",
            },
            {
              id: "single-agent-5",
              title: "مراجعة وإصلاح Test Failures",
              url: "https://jestjs.io/docs/getting-started",
              note: "يشغل Claude Code أو GitHub Copilot Agent Automated Tests، ويحلل حالات الفشل ويربطها بالتغييرات الأخيرة، ثم يحاول إصلاح المشكلة وإعادة تشغيل الاختبارات مع الاحتفاظ بتقرير يوضح الاختبارات الناجحة والفاشلة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Team Workflow",
          description:
            "فريق من Agents متخصصين يتعاونون لتنفيذ مهام Backend؛ يجمع Research Agent المعلومات، ويحلل Analysis Agent الحلول، وينفذ Execution Agent التعديلات، ويراجع Supervisor Agent جودة العمل.",
          agents: {
            researchAgent: {
              title: "Research Agent",
              description:
                "مسؤول عن البحث في Codebase والوثائق التقنية والـ APIs وتجهيز المعلومات التي يحتاجها باقي الـ Agents.",
              days: [
                {
                  id: "research-agent-1",
                  title: "استكشاف Backend Codebase",
                  url: "https://docs.github.com/en/repositories",
                  note: "يستخدم Research Agent المبني باستخدام LangGraph مع GitHub API وRepository Search Tools لفحص هيكل Repository وتحديد Modules وRoutes وControllers وServices وDatabase Models والاعتماديات المرتبطة بالمهمة، ثم يجهز خريطة بالمكونات التي قد تتأثر بالتغييرات.",
                },
                {
                  id: "research-agent-2",
                  title: "جمع API Documentation",
                  url: "https://swagger.io/specification/",
                  note: "يستخدم Research Agent أدوات البحث وWeb Retrieval مع Claude أو OpenAI API لجمع التوثيق الخاص بالخدمات الخارجية والداخلية، واستخراج Endpoints وAuthentication Methods وRequest Schemas وResponse Formats وRate Limits.",
                },
                {
                  id: "research-agent-3",
                  title: "البحث عن حلول للمشكلة التقنية",
                  url: "https://stackoverflow.com/",
                  note: "يستخدم Research Agent Perplexity API أو أدوات Web Search المتصلة بـ LangGraph للبحث في المصادر التقنية والتوثيق الرسمي عن حلول للمشكلة، ومقارنة البدائل وتجهيز المصادر والقيود المعروفة قبل إرسال النتائج إلى Analysis Agent.",
                },
                {
                  id: "research-agent-4",
                  title: "جمع بيانات الأخطاء والأداء",
                  url: "https://opentelemetry.io/docs/",
                  note: "يستخدم Research Agent أدوات التكامل مع OpenTelemetry وGrafana وElastic Observability لجمع Logs وTraces وMetrics المرتبطة بالمشكلة، وتحديد توقيت حدوثها والـ Services والـ Endpoints المتأثرة لتجهيز البيانات اللازمة للتحليل.",
                },
              ],
            },

            analysisAgent: {
              title: "Analysis Agent",
              description:
                "مسؤول عن تحليل المعلومات والكود والبيانات وتحديد الأسباب المحتملة والحلول التقنية المناسبة.",
              days: [
                {
                  id: "analysis-agent-1",
                  title: "تحليل Architecture Impact",
                  url: "https://martinfowler.com/",
                  note: "يستخدم Analysis Agent المبني باستخدام Claude أو OpenAI API لتحليل نتائج Research Agent، وتحديد تأثير Feature أو التغيير المطلوب على Modules وServices وDatabase وAPI Contracts، وتحديد الاعتماديات والمخاطر.",
                },
                {
                  id: "analysis-agent-2",
                  title: "تحليل Root Cause للأخطاء",
                  url: "https://nodejs.org/en/learn/diagnostics",
                  note: "يستخدم Analysis Agent نموذج Claude أو GPT لتحليل Stack Traces وLogs وCode Paths التي جمعها Research Agent، وربط الأعراض بالأسباب المحتملة وتحديد السيناريوهات التي يجب اختبارها قبل اقتراح الإصلاح.",
                },
                {
                  id: "analysis-agent-3",
                  title: "تحليل Database Performance",
                  url: "https://www.postgresql.org/docs/current/using-explain.html",
                  note: "يستخدم Analysis Agent نموذج Claude أو GPT مع PostgreSQL EXPLAIN ANALYZE Tools لدراسة SQL Queries وExecution Plans وIndexes، وتحديد أسباب بطء الاستعلامات واقتراح تحسينات مع توضيح تأثير كل تعديل محتمل.",
                },
                {
                  id: "analysis-agent-4",
                  title: "تحليل Security Risks",
                  url: "https://owasp.org/www-project-api-security/",
                  note: "يستخدم Analysis Agent نموذج Claude أو GPT لتحليل تصميم API ومسارات الوصول والـ Authentication وAuthorization، ويستعين بنتائج OWASP وCodeQL لتحديد المخاطر المحتملة ومستوى خطورتها والحلول المقترحة.",
                },
              ],
            },

            executionAgent: {
              title: "Execution Agent",
              description:
                "مسؤول عن تحويل النتائج إلى تعديلات فعلية في الكود والاختبارات والتكاملات باستخدام أدوات التطوير المصرح بها.",
              days: [
                {
                  id: "execution-agent-1",
                  title: "تنفيذ Backend API Changes",
                  url: "https://expressjs.com/",
                  note: "يستخدم Execution Agent المبني باستخدام Claude Code أو Cursor Agent لتنفيذ خطة التعديلات على Routes وControllers وServices، مع الالتزام بالـ Existing Architecture وResponse Contracts.",
                },
                {
                  id: "execution-agent-2",
                  title: "تنفيذ Database Changes",
                  url: "https://www.postgresql.org/docs/",
                  note: "يستخدم Execution Agent أدوات Claude Code أو Cursor مع Prisma CLI لتنفيذ التعديلات المعتمدة على Database Schema وMigrations وQueries، والتحقق من العلاقات والقيود وسلامة البيانات.",
                },
                {
                  id: "execution-agent-3",
                  title: "إنشاء وتشغيل Automated Tests",
                  url: "https://jestjs.io/docs/getting-started",
                  note: "يستخدم Execution Agent Claude Code أو GitHub Copilot لإنشاء Unit وIntegration Tests للوظائف المعدلة وتشغيلها باستخدام Jest، ثم يرسل نتائج التنفيذ وحالات الفشل إلى Supervisor Agent.",
                },
                {
                  id: "execution-agent-4",
                  title: "إعداد Pull Request",
                  url: "https://docs.github.com/en/pull-requests",
                  note: "يستخدم Execution Agent GitHub API وGitHub CLI لإنشاء Branch منفصل وتنظيم Commits وتجهيز Pull Request يحتوي على وصف التعديلات والاختبارات وملفات المشروع المتأثرة، دون دمج التغييرات تلقائيًا.",
                },
              ],
            },

            supervisorAgent: {
              title: "Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل الفريق ومراجعة جودة المخرجات ومتابعة الاختبارات والموافقات البشرية قبل اعتماد التغييرات.",
              days: [
                {
                  id: "supervisor-agent-1",
                  title: "توزيع Backend Tasks بين Agents",
                  url: "https://docs.langchain.com/oss/python/langgraph/",
                  note: "يستخدم Supervisor Agent المبني باستخدام LangGraph لتقسيم المهمة الرئيسية إلى Research وAnalysis وExecution Tasks، وتوزيعها على Agents المتخصصين وتحديد ترتيب التنفيذ والاعتماديات والنتيجة المطلوبة من كل Agent.",
                },
                {
                  id: "supervisor-agent-2",
                  title: "مراجعة نتائج Research Agent",
                  url: "https://docs.github.com/en/search-github",
                  note: "يستخدم Supervisor Agent نموذج Claude أو GPT لمراجعة المصادر والنتائج التي جمعها Research Agent، والتحقق من ارتباطها بالمهمة وحداثة التوثيق ودقة المعلومات، وطلب استكمال البحث عند وجود معلومات ناقصة أو غير موثوقة.",
                },
                {
                  id: "supervisor-agent-3",
                  title: "مراجعة Backend Code Changes",
                  url: "https://docs.github.com/en/pull-requests/reviewing-changes-in-pull-requests",
                  note: "يستخدم Supervisor Agent GitHub API مع Claude Code أو CodeRabbit لمراجعة تعديلات Execution Agent من حيث توافقها مع Architecture وCoding Standards وAPI Contracts وSecurity Requirements، ورصد التغييرات غير المطلوبة.",
                },
                {
                  id: "supervisor-agent-4",
                  title: "التحقق من نتائج Automated Tests",
                  url: "https://docs.github.com/en/actions",
                  note: "يستخدم Supervisor Agent LangGraph لمتابعة نتائج Unit وIntegration Tests وCI Pipelines من خلال GitHub Actions، وتحديد حالات الفشل وإعادة المهام المناسبة إلى Execution Agent لإصلاحها ثم إعادة الاختبار.",
                },
                {
                  id: "supervisor-agent-5",
                  title: "إدارة الموافقات قبل Production Deployment",
                  url: "https://docs.github.com/en/actions/managing-workflow-runs/reviewing-deployments",
                  note: "يستخدم Supervisor Agent LangGraph مع GitHub Actions لمتابعة اكتمال Code Review والاختبارات والفحوصات الأمنية، وتجهيز تقرير نهائي للمطور المسؤول. يظل Production Deployment خاضعًا لموافقة بشرية وصلاحيات معتمدة قبل التنفيذ.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Backend Developer
     * ----------------------------------------------------- */

    skills: [
      "Backend Development Fundamentals",
      "Server-Side Programming",
      "Client-Server Architecture",
      "HTTP & HTTPS",
      "RESTful API Development",
      "GraphQL",
      "API Design",
      "API Documentation",
      "JSON & XML",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "NestJS",
      "Python",
      "Django",
      "Flask",
      "FastAPI",
      "PHP",
      "Laravel",
      "Java",
      "Spring Boot",
      "C#",
      ".NET",
      "ASP.NET Core",
      "Go Programming",
      "Ruby on Rails",
      "SQL",
      "MySQL",
      "PostgreSQL",
      "Microsoft SQL Server",
      "MongoDB",
      "Redis",
      "Database Design",
      "Database Modeling",
      "Database Optimization",
      "Database Indexing",
      "Query Optimization",
      "ORM & ODM",
      "Prisma",
      "Sequelize",
      "TypeORM",
      "Mongoose",
      "Authentication",
      "Authorization",
      "JWT Authentication",
      "OAuth 2.0",
      "OpenID Connect",
      "Session Management",
      "Role-Based Access Control (RBAC)",
      "API Security",
      "OWASP Top 10",
      "Input Validation",
      "Data Sanitization",
      "Password Hashing",
      "Rate Limiting",
      "Caching Strategies",
      "Redis Caching",
      "Message Queues",
      "RabbitMQ",
      "Apache Kafka",
      "Background Jobs",
      "Event-Driven Architecture",
      "Microservices Architecture",
      "Monolithic Architecture",
      "Service-Oriented Architecture",
      "WebSockets",
      "Real-Time Applications",
      "Server-Sent Events (SSE)",
      "File Upload & Storage",
      "Cloud Storage Integration",
      "Third-Party API Integration",
      "Payment Gateway Integration",
      "Email Service Integration",
      "Error Handling",
      "Logging & Monitoring",
      "Performance Optimization",
      "Asynchronous Programming",
      "Concurrency",
      "Multithreading",
      "Unit Testing",
      "Integration Testing",
      "API Testing",
      "Test-Driven Development (TDD)",
      "Git & GitHub",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Linux Fundamentals",
      "Nginx",
      "Cloud Computing",
      "AWS",
      "Microsoft Azure",
      "Google Cloud Platform",
      "Server Deployment",
      "Environment Configuration",
      "System Design",
      "Scalability",
      "High Availability",
      "Distributed Systems",
      "Clean Code",
      "SOLID Principles",
      "Design Patterns",
      "Problem Solving",
      "Debugging",
      "Technical Documentation",
      "Agile & Scrum",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Backend Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير البرمجيات / تطوير Backend",

      level: "الدور الوظيفي",

      title: "Backend Developer",

      arabicTitle: "مطور الأنظمة الخلفية",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء اللازمة لتصميم وتطوير وإدارة الأنظمة الخلفية وواجهات API وقواعد البيانات والخدمات البرمجية.",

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
        "يقوم Backend Developer بتصميم وتطوير وتنفيذ وإدارة الجزء الخلفي من التطبيقات والأنظمة البرمجية، وهو المسؤول عن بناء Server-Side Logic وتطوير REST APIs وGraphQL وإدارة قواعد البيانات ومعالجة البيانات والطلبات القادمة من واجهات المستخدم. كما يعمل على تنفيذ أنظمة Authentication وAuthorization وتأمين التطبيقات وتحسين الأداء وإدارة التكامل مع الخدمات الخارجية وأنظمة الدفع والإشعارات، بالإضافة إلى تطوير الأنظمة القابلة للتوسع والتعامل مع أعداد كبيرة من المستخدمين بالتعاون مع فرق Frontend وDevOps وQA وSoftware Architecture.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تصميم وتطوير Backend Applications والخدمات البرمجية",

        "برمجة Server-Side Logic ومعالجة Business Logic",

        "تطوير RESTful APIs وGraphQL APIs",

        "تصميم وإدارة قواعد البيانات SQL وNoSQL",

        "تحسين Database Performance وQuery Optimization",

        "تنفيذ Authentication وAuthorization وإدارة المستخدمين",

        "تطبيق API Security وOWASP Security Practices",

        "بناء أنظمة Caching باستخدام Redis",

        "تطوير Background Jobs وScheduled Tasks",

        "تنفيذ Message Queues باستخدام RabbitMQ وKafka",

        "تصميم Microservices وEvent-Driven Architecture",

        "تطوير Real-Time Applications باستخدام WebSockets",

        "التكامل مع Third-Party APIs والخدمات الخارجية",

        "ربط Payment Gateways وأنظمة Email وNotifications",

        "تنفيذ File Upload وCloud Storage Integration",

        "كتابة Unit Tests وIntegration Tests وAPI Tests",

        "استخدام Git وDocker وCI/CD في دورة التطوير",

        "نشر وإدارة Backend Services على Cloud Platforms",

        "مراقبة Logs وErrors وApplication Performance",

        "تحسين Scalability وReliability وSystem Availability",

        "تطبيق Clean Code وSOLID Principles وDesign Patterns",

        "التعاون مع Frontend وDevOps وQA وArchitecture Teams",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Backend Development وServer-Side Programming وAPI Development وDatabases وSystem Design.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Backend Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور Backend حسب مستوى الخبرة، بداية من تطوير APIs وكتابة Server-Side Logic وحتى تصميم الأنظمة الموزعة وتحسين الأداء وقيادة القرارات التقنية.",

      junior: "Junior Backend Developer",

      senior: "Senior Backend Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة البرمجية والمهارات التقنية والأدوات والمشروعات التطبيقية والمشكلات التقنية ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Software Development / Backend Engineering",

      level: "ROLE PROFILE",

      title: "Backend Developer",

      arabicTitle: "Backend Software Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and performance metrics for designing, developing, securing, deploying, and maintaining backend applications, APIs, databases, and server-side services.",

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
        "A Backend Developer designs, develops, implements, and maintains the server-side components of software applications. The role involves building server-side logic, developing RESTful APIs and GraphQL services, managing SQL and NoSQL databases, processing application requests, and implementing business logic. Backend Developers also handle authentication, authorization, application security, caching, background processing, third-party integrations, and payment services. They work closely with Frontend Developers, DevOps Engineers, QA Engineers, and Software Architects to build secure, scalable, reliable, and high-performance applications.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Backend application and server-side service development",

        "Server-side programming and business logic implementation",

        "RESTful API and GraphQL API development",

        "SQL and NoSQL database design and management",

        "Database performance and query optimization",

        "Authentication, authorization, and user management",

        "API security and OWASP security practices",

        "Caching implementation using Redis",

        "Background jobs and scheduled task processing",

        "Message queues using RabbitMQ and Apache Kafka",

        "Microservices and event-driven architecture",

        "Real-time application development using WebSockets",

        "Third-party API and external service integration",

        "Payment gateway, email, and notification integrations",

        "File upload and cloud storage integration",

        "Unit, integration, and API testing",

        "Version control using Git and GitHub",

        "Docker, CI/CD, and application deployment",

        "Cloud-based backend service management",

        "Application logging, monitoring, and debugging",

        "Scalability, reliability, and availability optimization",

        "Clean Code, SOLID principles, and design patterns",

        "Collaboration with Frontend, DevOps, QA, and Architecture teams",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering Backend Development, Server-Side Programming, API Development, Databases, and System Design.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Backend Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a Backend Developer at different experience levels, from API development and server-side programming to system architecture, performance optimization, and technical leadership.",

      junior: "Junior Backend Developer",

      senior: "Senior Backend Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines programming knowledge, technical skills, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples in one place.",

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
      "[Backend Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-backend-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Backend Developer] Failed to register profile.");

    return;
  }

  console.info("[Backend Developer] Profile registered successfully.");
})();
