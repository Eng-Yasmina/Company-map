(() => {
  "use strict";

  /* =========================================================
   * 1. Full Stack Developer DATA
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
          note: "دورات شاملة في Full Stack Development وJavaScript وReact وNode.js وPython وDatabases وREST APIs وبناء تطبيقات ويب متكاملة.",
        },
        {
          id: "source-yt-2",
          title: "Traversy Media",
          url: "https://www.youtube.com/@TraversyMedia",
          note: "شروحات عملية لبناء Full Stack Applications باستخدام React وNode.js وExpress وMongoDB وPostgreSQL وNext.js.",
        },
        {
          id: "source-yt-3",
          title: "Programming with Mosh",
          url: "https://www.youtube.com/@programmingwithmosh",
          note: "تعلم JavaScript وTypeScript وReact وNode.js وPython وSQL وBackend Development من خلال دروس ومشروعات تطبيقية.",
        },
        {
          id: "source-yt-4",
          title: "The Net Ninja",
          url: "https://www.youtube.com/@NetNinja",
          note: "دورات منظمة في HTML وCSS وJavaScript وReact وNext.js وNode.js وExpress وMongoDB وFirebase.",
        },
        {
          id: "source-yt-5",
          title: "Fireship",
          url: "https://www.youtube.com/@Fireship",
          note: "شروحات سريعة ومتقدمة حول Full Stack Technologies وCloud Computing وDatabases وModern Web Frameworks وDeveloper Tools.",
        },
        {
          id: "source-yt-6",
          title: "Web Dev Simplified",
          url: "https://www.youtube.com/@WebDevSimplified",
          note: "تعلم JavaScript وReact وNode.js وCSS وREST APIs وAuthentication وWeb Development Best Practices.",
        },
        {
          id: "source-yt-7",
          title: "Academind",
          url: "https://www.youtube.com/@academind",
          note: "دورات متخصصة في Full Stack Development وReact وNext.js وNode.js وTypeScript وDatabase Integration.",
        },
        {
          id: "source-yt-8",
          title: "JavaScript Mastery",
          url: "https://www.youtube.com/@javascriptmastery",
          note: "بناء تطبيقات Full Stack احترافية باستخدام React وNext.js وNode.js وMongoDB وSupabase وAuthentication.",
        },
        {
          id: "source-yt-9",
          title: "CodeWithAntonio",
          url: "https://www.youtube.com/@codewithantonio",
          note: "تطوير تطبيقات Full Stack باستخدام Next.js وTypeScript وPrisma وPostgreSQL وAuthentication وModern UI Libraries.",
        },
        {
          id: "source-yt-10",
          title: "Hitesh Choudhary",
          url: "https://www.youtube.com/@chaiaurcode",
          note: "محتوى تعليمي في JavaScript وBackend Development وNode.js وDatabases وFull Stack Projects.",
        },
        {
          id: "source-yt-11",
          title: "Codevolution",
          url: "https://www.youtube.com/@Codevolution",
          note: "دروس منظمة في React وNext.js وTypeScript وNode.js وFrontend Architecture وState Management.",
        },
        {
          id: "source-yt-12",
          title: "Dave Gray",
          url: "https://www.youtube.com/@DaveGrayTeachesCode",
          note: "دورات في HTML وCSS وJavaScript وReact وNode.js وExpress وMongoDB وFull Stack Application Development.",
        },
        {
          id: "source-yt-13",
          title: "TechWorld with Nana",
          url: "https://www.youtube.com/@TechWorldwithNana",
          note: "تعلم Docker وKubernetes وCI/CD وLinux وCloud Infrastructure وDevOps Practices اللازمة لنشر وإدارة التطبيقات.",
        },
        {
          id: "source-yt-14",
          title: "ByteByteGo",
          url: "https://www.youtube.com/@ByteByteGo",
          note: "فهم System Design وSoftware Architecture وDistributed Systems وScalability وBackend Engineering.",
        },
        {
          id: "source-yt-15",
          title: "Kevin Powell",
          url: "https://www.youtube.com/@KevinPowell",
          note: "تعلم CSS المتقدم وResponsive Design وFlexbox وGrid وModern CSS لبناء واجهات Frontend احترافية.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "freeCodeCamp",
          url: "https://www.facebook.com/freecodecamp/",
          note: "متابعة الدورات والمقالات والمشروعات التعليمية في Full Stack Development وJavaScript وBackend وFrontend.",
        },
        {
          id: "source-fb-2",
          title: "JavaScript",
          url: "https://www.facebook.com/javascript/",
          note: "متابعة الأخبار والمحتوى التعليمي والمناقشات المتعلقة بـ JavaScript وES6+ وتطوير تطبيقات الويب.",
        },
        {
          id: "source-fb-3",
          title: "React",
          url: "https://www.facebook.com/react",
          note: "متابعة أخبار React والمكتبات والتحديثات الرسمية المتعلقة بتطوير Frontend Applications.",
        },
        {
          id: "source-fb-4",
          title: "Node.js",
          url: "https://www.facebook.com/nodejs.org/",
          note: "متابعة تحديثات Node.js وأخبار Backend Development وServer-Side JavaScript.",
        },
        {
          id: "source-fb-5",
          title: "GitHub",
          url: "https://www.facebook.com/github",
          note: "متابعة مشروعات Open Source وأدوات البرمجة وإدارة الأكواد والتعاون بين المطورين.",
        },
        {
          id: "source-fb-6",
          title: "MongoDB",
          url: "https://www.facebook.com/MongoDB/",
          note: "متابعة محتوى قواعد البيانات NoSQL وMongoDB وDatabase Architecture وData Management.",
        },
        {
          id: "source-fb-7",
          title: "Microsoft Developer",
          url: "https://www.facebook.com/MicrosoftDeveloper/",
          note: "متابعة تقنيات البرمجة و.NET وAzure وVisual Studio وCloud Development.",
        },
        {
          id: "source-fb-8",
          title: "Docker",
          url: "https://www.facebook.com/docker.run/",
          note: "متابعة Containerization وDocker وDevelopment Environments وDeployment Technologies.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "freeCodeCamp",
          url: "https://www.instagram.com/freecodecamp/",
          note: "محتوى تعليمي ونصائح ومصادر لتطوير مهارات Full Stack وJavaScript وWeb Development.",
        },
        {
          id: "source-ig-2",
          title: "JavaScript",
          url: "https://www.instagram.com/javascript.js/",
          note: "متابعة النصائح البرمجية ومفاهيم JavaScript وES6+ المستخدمة في Frontend وBackend Development.",
        },
        {
          id: "source-ig-3",
          title: "React",
          url: "https://www.instagram.com/reactjs/",
          note: "متابعة المحتوى المتعلق بـ React Components وHooks وFrontend Development.",
        },
        {
          id: "source-ig-4",
          title: "Node.js",
          url: "https://www.instagram.com/nodejs/",
          note: "محتوى حول Node.js وServer-Side Programming وBackend Development.",
        },
        {
          id: "source-ig-5",
          title: "Vercel",
          url: "https://www.instagram.com/vercel/",
          note: "متابعة Next.js وFrontend Infrastructure وDeployment وModern Web Development.",
        },
        {
          id: "source-ig-6",
          title: "GitHub",
          url: "https://www.instagram.com/github/",
          note: "متابعة Open Source Projects وDeveloper Tools وGit وSoftware Engineering.",
        },
        {
          id: "source-ig-7",
          title: "Figma",
          url: "https://www.instagram.com/figma/",
          note: "محتوى حول UI/UX Design وDesign Systems وPrototyping والتعاون بين المصممين والمطورين.",
        },
        {
          id: "source-ig-8",
          title: "Docker",
          url: "https://www.instagram.com/docker/",
          note: "متابعة Containerization وDevOps وDocker وSoftware Deployment.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "freeCodeCamp",
          url: "https://www.tiktok.com/@freecodecamp",
          note: "مقاطع تعليمية حول Full Stack Development وJavaScript وReact وNode.js وProgramming Fundamentals.",
        },
        {
          id: "source-tt-2",
          title: "JavaScript Development",
          url: "https://www.tiktok.com/tag/javascript",
          note: "مقاطع قصيرة حول JavaScript وES6+ وDOM وAsync Programming وWeb Development.",
        },
        {
          id: "source-tt-3",
          title: "React Development",
          url: "https://www.tiktok.com/tag/reactjs",
          note: "متابعة شروحات React Components وHooks وState Management وبناء Frontend Applications.",
        },
        {
          id: "source-tt-4",
          title: "Node.js Development",
          url: "https://www.tiktok.com/tag/nodejs",
          note: "محتوى حول Node.js وExpress.js وREST APIs وBackend Development.",
        },
        {
          id: "source-tt-5",
          title: "Full Stack Development",
          url: "https://www.tiktok.com/tag/fullstackdeveloper",
          note: "مشروعات وأفكار ونصائح عملية حول تطوير التطبيقات من Frontend إلى Backend وDatabase.",
        },
        {
          id: "source-tt-6",
          title: "Web Development",
          url: "https://www.tiktok.com/tag/webdevelopment",
          note: "متابعة أحدث أدوات وتقنيات وممارسات تطوير مواقع وتطبيقات الويب.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "freeCodeCamp Community",
          url: "https://forum.freecodecamp.org/",
          note: "مجتمع تعليمي لمناقشة HTML وCSS وJavaScript وReact وNode.js وDatabase Development ومشاركة المشروعات.",
        },
        {
          id: "source-community-2",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/",
          note: "البحث عن حلول للمشكلات البرمجية المتعلقة بـ Frontend وBackend وDatabases وAPIs وFull Stack Applications.",
        },
        {
          id: "source-community-3",
          title: "Reddit Web Development",
          url: "https://www.reddit.com/r/webdev/",
          note: "مجتمع لمناقشة Web Development وFull Stack Engineering وFrontend وBackend Technologies.",
        },
        {
          id: "source-community-4",
          title: "Reddit JavaScript",
          url: "https://www.reddit.com/r/javascript/",
          note: "مناقشات حول JavaScript وNode.js وLibraries وFrameworks وأفضل ممارسات البرمجة.",
        },
        {
          id: "source-community-5",
          title: "Reddit ReactJS",
          url: "https://www.reddit.com/r/reactjs/",
          note: "مشاركة الخبرات ومناقشة React Architecture وHooks وState Management وFrontend Projects.",
        },
        {
          id: "source-community-6",
          title: "Reddit Node",
          url: "https://www.reddit.com/r/node/",
          note: "مجتمع لمناقشة Node.js وExpress وBackend Architecture وServer-Side Programming.",
        },
        {
          id: "source-community-7",
          title: "Reddit Programming",
          url: "https://www.reddit.com/r/programming/",
          note: "مناقشة لغات البرمجة والتقنيات الحديثة وممارسات Software Engineering.",
        },
        {
          id: "source-community-8",
          title: "DEV Community",
          url: "https://dev.to/",
          note: "مقالات وتجارب عملية ودروس تقنية في Full Stack Development وJavaScript وDatabases وCloud Computing.",
        },
        {
          id: "source-community-9",
          title: "GitHub Community",
          url: "https://github.com/orgs/community/discussions",
          note: "التعاون في Open Source Projects ومناقشة البرمجيات وإدارة الأكواد وPull Requests.",
        },
        {
          id: "source-community-10",
          title: "Hashnode",
          url: "https://hashnode.com/",
          note: "منصة للمقالات التقنية ومشاركة الخبرات حول Full Stack Development وSoftware Engineering.",
        },
        {
          id: "source-community-11",
          title: "Node.js Community",
          url: "https://nodejs.org/en/get-involved",
          note: "المشاركة في مجتمع Node.js والتعرف على المساهمات والمشروعات والتحديثات الرسمية.",
        },
        {
          id: "source-community-12",
          title: "React Community",
          url: "https://react.dev/community",
          note: "مصادر ومجتمعات React الرسمية للتعلم والمشاركة ومتابعة منظومة Frontend Development.",
        },
        {
          id: "source-community-13",
          title: "MongoDB Community",
          url: "https://www.mongodb.com/community/forums",
          note: "مناقشة Database Design وMongoDB Queries وAggregation وDatabase Performance.",
        },
        {
          id: "source-community-14",
          title: "PostgreSQL Community",
          url: "https://www.postgresql.org/community/",
          note: "مصادر ومجتمعات متخصصة في SQL وPostgreSQL وDatabase Administration.",
        },
        {
          id: "source-community-15",
          title: "Docker Community",
          url: "https://forums.docker.com/",
          note: "مناقشة Docker وContainers وContainer Networking وApplication Deployment.",
        },
        {
          id: "source-community-16",
          title: "Next.js Discussions",
          url: "https://github.com/vercel/next.js/discussions",
          note: "مناقشة Next.js وApp Router وServer Components وRendering وFull Stack Applications.",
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
        title: "Full Stack Developer Roadmap",
        url: "https://roadmap.sh/full-stack",
        note: "فهم المسار الشامل لتخصص Full Stack Development والمهارات المطلوبة للعمل في Frontend وBackend وDatabases وAPIs وDeployment.",
      },
      {
        id: "knowledge-2",
        title: "Web Development Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        note: "فهم أساسيات Web Development وClient-Server Architecture وBrowser Rendering وWeb Technologies.",
      },
      {
        id: "knowledge-3",
        title: "HTML5 Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        note: "تعلم HTML Elements وSemantic HTML وForms وTables وAccessibility وبناء هيكل صفحات الويب.",
      },
      {
        id: "knowledge-4",
        title: "CSS3 Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        note: "إتقان CSS Selectors وBox Model وFlexbox وGrid وPositioning وResponsive Design وAnimations.",
      },
      {
        id: "knowledge-5",
        title: "JavaScript Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "تعلم Variables وFunctions وArrays وObjects وDOM وEvents وES6+ وAsynchronous JavaScript.",
      },
      {
        id: "knowledge-6",
        title: "Advanced JavaScript",
        url: "https://javascript.info/",
        note: "فهم Closures وScope وHoisting وPrototypes وPromises وAsync/Await وEvent Loop وModules.",
      },
      {
        id: "knowledge-7",
        title: "TypeScript",
        url: "https://www.typescriptlang.org/docs/",
        note: "تعلم Static Typing وInterfaces وTypes وGenerics وType Inference وUtility Types لبناء تطبيقات قابلة للصيانة.",
      },
      {
        id: "knowledge-8",
        title: "Frontend Development Roadmap",
        url: "https://roadmap.sh/frontend",
        note: "فهم Frontend Architecture وComponents وRouting وState Management وAPI Integration وUI Development.",
      },
      {
        id: "knowledge-9",
        title: "React Fundamentals",
        url: "https://react.dev/learn",
        note: "تعلم Components وJSX وProps وState وHooks وContext وComponent Composition لبناء واجهات تفاعلية.",
      },
      {
        id: "knowledge-10",
        title: "Next.js Fundamentals",
        url: "https://nextjs.org/docs",
        note: "فهم App Router وServer Components وClient Components وServer Actions وRendering وFull Stack Applications.",
      },
      {
        id: "knowledge-11",
        title: "Responsive Web Design",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
        note: "تعلم Mobile-First Design وMedia Queries وFlexible Layouts وResponsive Images وتصميم واجهات لجميع الشاشات.",
      },
      {
        id: "knowledge-12",
        title: "UI/UX Design Fundamentals",
        url: "https://www.figma.com/resource-library/",
        note: "فهم User Experience وVisual Hierarchy وTypography وColor Theory وWireframing وPrototyping.",
      },
      {
        id: "knowledge-13",
        title: "Web Accessibility",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "تعلم WCAG وARIA وSemantic HTML وKeyboard Navigation وAccessible Forms لبناء تطبيقات متاحة للجميع.",
      },
      {
        id: "knowledge-14",
        title: "Frontend State Management",
        url: "https://redux.js.org/",
        note: "فهم Local State وGlobal State وContext API وRedux Toolkit وZustand وإدارة البيانات داخل التطبيقات.",
      },
      {
        id: "knowledge-15",
        title: "HTTP Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        note: "فهم HTTP Methods وStatus Codes وHeaders وRequests وResponses وCookies وCaching.",
      },
      {
        id: "knowledge-16",
        title: "RESTful API Design",
        url: "https://restfulapi.net/",
        note: "تعلم REST Architecture وResources وEndpoints وHTTP Methods وAPI Versioning وStateless Communication.",
      },
      {
        id: "knowledge-17",
        title: "GraphQL Fundamentals",
        url: "https://graphql.org/learn/",
        note: "فهم Schemas وQueries وMutations وResolvers وSubscriptions وبناء APIs مرنة.",
      },
      {
        id: "knowledge-18",
        title: "Backend Development Roadmap",
        url: "https://roadmap.sh/backend",
        note: "فهم مهارات Backend Engineering وServer-Side Programming وAPIs وDatabases وAuthentication وSecurity وDeployment.",
      },
      {
        id: "knowledge-19",
        title: "Node.js Fundamentals",
        url: "https://nodejs.org/en/learn",
        note: "تعلم Node.js Runtime وModules وEvent Loop وFile System وStreams وAsynchronous Programming.",
      },
      {
        id: "knowledge-20",
        title: "Express.js Fundamentals",
        url: "https://expressjs.com/",
        note: "فهم Express Applications وRouting وMiddleware وRequest Handling وError Handling وبناء REST APIs.",
      },
      {
        id: "knowledge-21",
        title: "NestJS Fundamentals",
        url: "https://docs.nestjs.com/",
        note: "تعلم Modules وControllers وProviders وServices وDependency Injection وDecorators لبناء Backend Applications منظمة.",
      },
      {
        id: "knowledge-22",
        title: "Python Programming",
        url: "https://docs.python.org/3/tutorial/",
        note: "تعلم Python Syntax وData Structures وFunctions وOOP وModules وException Handling لتطوير Backend Services.",
      },
      {
        id: "knowledge-23",
        title: "Django Framework",
        url: "https://docs.djangoproject.com/",
        note: "فهم Django Models وViews وTemplates وORM وAuthentication وAdmin Panel لبناء تطبيقات Backend.",
      },
      {
        id: "knowledge-24",
        title: "FastAPI Framework",
        url: "https://fastapi.tiangolo.com/",
        note: "تعلم بناء REST APIs باستخدام Python وType Hints وPydantic وDependency Injection وAutomatic Documentation.",
      },
      {
        id: "knowledge-25",
        title: "PHP Backend Development",
        url: "https://www.php.net/docs.php",
        note: "فهم PHP Syntax وFunctions وOOP وSessions وCookies وDatabase Integration وServer-Side Programming.",
      },
      {
        id: "knowledge-26",
        title: "Laravel Framework",
        url: "https://laravel.com/docs",
        note: "تعلم Laravel Routing وControllers وEloquent ORM وMiddleware وAuthentication وQueues وAPI Development.",
      },
      {
        id: "knowledge-27",
        title: "Database Fundamentals",
        url: "https://roadmap.sh/sql",
        note: "فهم Database Concepts وTables وRecords وRelationships وPrimary Keys وForeign Keys وIndexes وNormalization.",
      },
      {
        id: "knowledge-28",
        title: "SQL Fundamentals",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
        note: "تعلم SELECT وINSERT وUPDATE وDELETE وJOIN وGROUP BY وSubqueries وAggregate Functions.",
      },
      {
        id: "knowledge-29",
        title: "PostgreSQL",
        url: "https://www.postgresql.org/docs/",
        note: "فهم Relational Database Design وTransactions وIndexes وConstraints وQuery Optimization وإدارة البيانات.",
      },
      {
        id: "knowledge-30",
        title: "MySQL",
        url: "https://dev.mysql.com/doc/",
        note: "تعلم MySQL Database Administration وSQL Queries وJoins وIndexes وTransactions وDatabase Management.",
      },
      {
        id: "knowledge-31",
        title: "MongoDB Fundamentals",
        url: "https://www.mongodb.com/docs/",
        note: "فهم NoSQL Databases وDocuments وCollections وCRUD Operations وAggregation Pipeline وData Modeling.",
      },
      {
        id: "knowledge-32",
        title: "Redis Fundamentals",
        url: "https://redis.io/docs/latest/",
        note: "تعلم In-Memory Data Storage وCaching وData Structures وPub/Sub وSession Management.",
      },
      {
        id: "knowledge-33",
        title: "Database Design",
        url: "https://www.postgresql.org/docs/current/ddl.html",
        note: "فهم Entity Relationship Diagrams وPrimary Keys وForeign Keys وRelationships وNormalization وSchema Design.",
      },
      {
        id: "knowledge-34",
        title: "Database Optimization",
        url: "https://www.postgresql.org/docs/current/performance-tips.html",
        note: "تعلم Indexing وQuery Planning وExecution Plans وDatabase Performance Tuning وتحسين زمن الاستعلامات.",
      },
      {
        id: "knowledge-35",
        title: "ORM Fundamentals",
        url: "https://www.prisma.io/docs/orm",
        note: "فهم Object Relational Mapping وModels وRelations وMigrations وDatabase Queries باستخدام ORM Tools.",
      },
      {
        id: "knowledge-36",
        title: "Prisma ORM",
        url: "https://www.prisma.io/docs",
        note: "تعلم Prisma Schema وClient وMigrations وRelations وType-Safe Database Queries مع Node.js وTypeScript.",
      },
      {
        id: "knowledge-37",
        title: "Authentication & Authorization",
        url: "https://cheatsheetseries.owasp.org/",
        note: "فهم User Authentication وAuthorization وSession Management وRole-Based Access Control وSecure Login Systems.",
      },
      {
        id: "knowledge-38",
        title: "JWT Authentication",
        url: "https://jwt.io/introduction",
        note: "فهم JSON Web Tokens وToken Structure وClaims وSignature وآليات المصادقة بين Frontend وBackend.",
      },
      {
        id: "knowledge-39",
        title: "OAuth 2.0 & OpenID Connect",
        url: "https://openid.net/developers/how-connect-works/",
        note: "فهم OAuth 2.0 وOpenID Connect وAuthorization Flows وIdentity Management وThird-Party Authentication.",
      },
      {
        id: "knowledge-40",
        title: "Web Application Security",
        url: "https://owasp.org/www-project-top-ten/",
        note: "فهم OWASP Top 10 وSQL Injection وXSS وCSRF وSecurity Misconfiguration وطرق حماية Web Applications.",
      },
      {
        id: "knowledge-41",
        title: "API Security",
        url: "https://owasp.org/www-project-api-security/",
        note: "تعلم API Authentication وAuthorization وInput Validation وRate Limiting وSecure API Design.",
      },
      {
        id: "knowledge-42",
        title: "WebSockets & Real-Time Applications",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
        note: "فهم Full-Duplex Communication وWebSocket Connections وReal-Time Messaging وLive Notifications.",
      },
      {
        id: "knowledge-43",
        title: "Software Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "فهم Layered Architecture وModular Architecture وMonolithic Applications وMicroservices وArchitectural Patterns.",
      },
      {
        id: "knowledge-44",
        title: "System Design Fundamentals",
        url: "https://github.com/donnemartin/system-design-primer",
        note: "فهم Scalability وLoad Balancing وCaching وDatabase Replication وDistributed Systems وHigh Availability.",
      },
      {
        id: "knowledge-45",
        title: "Testing Fundamentals",
        url: "https://martinfowler.com/testing/",
        note: "فهم Unit Testing وIntegration Testing وFunctional Testing وEnd-to-End Testing وTest-Driven Development.",
      },
      {
        id: "knowledge-46",
        title: "Web Performance Optimization",
        url: "https://web.dev/learn/performance",
        note: "تعلم Core Web Vitals وCode Splitting وLazy Loading وCaching وImage Optimization وتحسين أداء التطبيقات.",
      },
      {
        id: "knowledge-47",
        title: "SEO Fundamentals",
        url: "https://developers.google.com/search/docs",
        note: "فهم Technical SEO وMetadata وSemantic HTML وStructured Data وSitemaps وتحسين ظهور تطبيقات الويب في محركات البحث.",
      },
      {
        id: "knowledge-48",
        title: "Git & Version Control",
        url: "https://git-scm.com/doc",
        note: "تعلم Git Repositories وBranches وCommits وMerging وRebasing وConflict Resolution وإدارة Source Code.",
      },
      {
        id: "knowledge-49",
        title: "Linux Fundamentals",
        url: "https://www.linux.org/",
        note: "فهم Linux Commands وFile Permissions وProcesses وEnvironment Variables وShell وServer Administration.",
      },
      {
        id: "knowledge-50",
        title: "Docker Fundamentals",
        url: "https://docs.docker.com/get-started/",
        note: "تعلم Containers وImages وDockerfile وDocker Compose وContainer Networking وApplication Isolation.",
      },
      {
        id: "knowledge-51",
        title: "Kubernetes Fundamentals",
        url: "https://kubernetes.io/docs/concepts/",
        note: "فهم Pods وDeployments وServices وConfigMaps وSecrets وContainer Orchestration.",
      },
      {
        id: "knowledge-52",
        title: "CI/CD Fundamentals",
        url: "https://docs.github.com/en/actions",
        note: "فهم Continuous Integration وContinuous Delivery وAutomated Testing وBuild Pipelines وDeployment Automation.",
      },
      {
        id: "knowledge-53",
        title: "Cloud Computing",
        url: "https://aws.amazon.com/what-is-cloud-computing/",
        note: "فهم Cloud Infrastructure وIaaS وPaaS وSaaS وScalability وCloud Deployment وManaged Services.",
      },
      {
        id: "knowledge-54",
        title: "AWS Fundamentals",
        url: "https://docs.aws.amazon.com/",
        note: "تعلم EC2 وS3 وRDS وLambda وIAM وCloud Networking ونشر Full Stack Applications على AWS.",
      },
      {
        id: "knowledge-55",
        title: "Microsoft Azure",
        url: "https://learn.microsoft.com/en-us/azure/",
        note: "فهم Azure App Service وAzure SQL وStorage وFunctions وIdentity وCloud Application Deployment.",
      },
      {
        id: "knowledge-56",
        title: "Google Cloud Platform",
        url: "https://cloud.google.com/docs",
        note: "تعلم Cloud Run وCompute Engine وCloud SQL وCloud Storage وServerless Application Deployment.",
      },
      {
        id: "knowledge-57",
        title: "Web Hosting & Deployment",
        url: "https://vercel.com/docs",
        note: "فهم Hosting وDNS وDomains وSSL وEnvironment Variables وBuild Process وProduction Deployment.",
      },
      {
        id: "knowledge-58",
        title: "Environment Variables & Configuration",
        url: "https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs",
        note: "فهم Environment Variables وConfiguration Management وSecrets Management وفصل إعدادات Development عن Production.",
      },
      {
        id: "knowledge-59",
        title: "Monorepo Architecture",
        url: "https://turborepo.dev/docs",
        note: "فهم Monorepos وWorkspace Management وShared Packages وBuild Caching وتنظيم Frontend وBackend في مستودع واحد.",
      },
      {
        id: "knowledge-60",
        title: "Full Stack Application Architecture",
        url: "https://roadmap.sh/full-stack",
        note: "فهم التكامل بين Frontend وBackend وDatabase وAuthentication وAPIs وTesting وDeployment لبناء تطبيقات متكاملة قابلة للتوسع والصيانة.",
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
          title: "Hand-Written HTML Documents",
          period: "1990s",
          url: "https://www.w3.org/History.html",
          note: "إنشاء صفحات الويب يدويًا بكتابة HTML داخل ملفات نصية باستخدام محررات بسيطة، مع تحديد العناوين والروابط والصور والجداول دون أدوات تطوير مرئية.",
        },
        {
          id: "before-2",
          title: "Manual CSS Styling",
          period: "1990s",
          url: "https://www.w3.org/Style/CSS/",
          note: "تنسيق صفحات الويب يدويًا باستخدام ملفات CSS وكتابة قواعد الألوان والخطوط والمسافات والتخطيطات دون Frameworks أو Design Systems.",
        },
        {
          id: "before-3",
          title: "Manual JavaScript Programming",
          period: "1990s",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
          note: "كتابة JavaScript يدويًا لإضافة التفاعلات والتحقق من النماذج وتغيير عناصر الصفحة، مع اختبار السلوك مباشرة داخل المتصفح.",
        },
        {
          id: "before-4",
          title: "Manual Server-Side Programming",
          period: "1990s",
          url: "https://www.php.net/manual/en/",
          note: "كتابة Server-Side Scripts يدويًا لمعالجة HTTP Requests وقراءة البيانات وحفظها وإنتاج صفحات HTML ديناميكية.",
        },
        {
          id: "before-5",
          title: "Manual SQL Database Management",
          period: "1990s",
          url: "https://www.postgresql.org/docs/",
          note: "إنشاء الجداول والعلاقات وإدارة البيانات وكتابة SQL Queries يدويًا، مع تنفيذ عمليات CRUD ومراجعة النتائج مباشرة من خلال Database Consoles.",
        },
        {
          id: "before-6",
          title: "Manual FTP Deployment",
          period: "1990s",
          url: "https://www.rfc-editor.org/rfc/rfc959",
          note: "رفع ملفات الموقع يدويًا إلى Web Server باستخدام FTP، ونقل ملفات HTML وCSS وJavaScript وBackend Scripts دون CI/CD Pipelines.",
        },
        {
          id: "before-7",
          title: "Manual Cross-Browser Testing",
          period: "1990s–2000s",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
          note: "اختبار الصفحات يدويًا على متصفحات وأنظمة مختلفة، ومقارنة ظهور العناصر والتأكد من عمل JavaScript وCSS بصورة صحيحة.",
        },
        {
          id: "before-8",
          title: "Manual Server Log Inspection",
          period: "1990s–2000s",
          url: "https://httpd.apache.org/docs/",
          note: "فحص ملفات Server Logs يدويًا باستخدام Terminal أو Text Editors لاكتشاف أخطاء HTTP وطلبات المستخدمين ومشكلات تشغيل التطبيقات.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "محرر أكواد احترافي لتطوير Frontend وBackend باستخدام JavaScript وTypeScript وPython وPHP مع Extensions وDebugging وTerminal.",
        },
        {
          id: "tool-2",
          title: "WebStorm",
          year: 2010,
          url: "https://www.jetbrains.com/webstorm/",
          note: "بيئة تطوير متكاملة لإدارة JavaScript وTypeScript وReact وNode.js ومشروعات Full Stack.",
        },
        {
          id: "tool-3",
          title: "Visual Studio",
          year: 1997,
          url: "https://visualstudio.microsoft.com/",
          note: "بيئة تطوير متكاملة لبناء تطبيقات .NET وASP.NET Core وC# وSQL Server.",
        },
        {
          id: "tool-4",
          title: "Chrome DevTools",
          year: 2009,
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص واجهات الويب وتصحيح JavaScript ومراجعة Network Requests وCSS وتحليل الأداء والذاكرة.",
        },
        {
          id: "tool-5",
          title: "React Developer Tools",
          year: 2015,
          url: "https://react.dev/learn/react-developer-tools",
          note: "فحص React Components ومراجعة Props وState وتحليل Component Hierarchy وأداء Rendering.",
        },
        {
          id: "tool-6",
          title: "React",
          year: 2013,
          url: "https://react.dev/",
          note: "مكتبة لبناء Frontend Interfaces باستخدام Components وHooks وState Management.",
        },
        {
          id: "tool-7",
          title: "Next.js",
          year: 2016,
          url: "https://nextjs.org/",
          note: "إطار عمل React لتطوير Full Stack Applications باستخدام App Router وServer Components وServer Actions.",
        },
        {
          id: "tool-8",
          title: "Vite",
          year: 2020,
          url: "https://vite.dev/",
          note: "أداة تطوير وبناء سريعة لمشروعات React وJavaScript مع Hot Module Replacement وProduction Builds.",
        },
        {
          id: "tool-9",
          title: "TypeScript",
          year: 2012,
          url: "https://www.typescriptlang.org/",
          note: "إضافة Static Typing إلى JavaScript وتحسين Type Safety وتنظيم Frontend وBackend Applications.",
        },
        {
          id: "tool-10",
          title: "Node.js",
          year: 2009,
          url: "https://nodejs.org/",
          note: "JavaScript Runtime لتطوير Backend Services وREST APIs وReal-Time Applications.",
        },
        {
          id: "tool-11",
          title: "Express.js",
          year: 2010,
          url: "https://expressjs.com/",
          note: "إطار عمل Backend لبناء REST APIs وإدارة Routing وMiddleware وHTTP Requests.",
        },
        {
          id: "tool-12",
          title: "NestJS",
          year: 2017,
          url: "https://nestjs.com/",
          note: "إطار عمل Node.js لبناء Backend Applications منظمة باستخدام Modules وControllers وServices وDependency Injection.",
        },
        {
          id: "tool-13",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "لغة برمجة متعددة الاستخدامات لتطوير Backend Services وAPIs وAutomation وData Processing.",
        },
        {
          id: "tool-14",
          title: "Django",
          year: 2005,
          url: "https://www.djangoproject.com/",
          note: "إطار عمل Python لبناء Backend Applications باستخدام ORM وAuthentication وAdmin Panel وREST APIs.",
        },
        {
          id: "tool-15",
          title: "FastAPI",
          year: 2018,
          url: "https://fastapi.tiangolo.com/",
          note: "إطار عمل Python لبناء APIs سريعة باستخدام Type Hints وPydantic وAutomatic API Documentation.",
        },
        {
          id: "tool-16",
          title: "PHP",
          year: 1995,
          url: "https://www.php.net/",
          note: "لغة Server-Side Programming لتطوير Backend Applications والتعامل مع قواعد البيانات والجلسات.",
        },
        {
          id: "tool-17",
          title: "Laravel",
          year: 2011,
          url: "https://laravel.com/",
          note: "إطار عمل PHP لبناء Web Applications وREST APIs باستخدام Eloquent ORM وMiddleware وAuthentication.",
        },
        {
          id: "tool-18",
          title: "ASP.NET Core",
          year: 2016,
          url: "https://dotnet.microsoft.com/en-us/apps/aspnet",
          note: "إطار عمل Microsoft لبناء Backend Services وREST APIs وتطبيقات الويب باستخدام C#.",
        },
        {
          id: "tool-19",
          title: "Tailwind CSS",
          year: 2017,
          url: "https://tailwindcss.com/",
          note: "تصميم واجهات المستخدم باستخدام Utility-First CSS وبناء Responsive Layouts.",
        },
        {
          id: "tool-20",
          title: "Bootstrap",
          year: 2011,
          url: "https://getbootstrap.com/",
          note: "إطار CSS يحتوي على Grid System وUI Components لبناء Responsive Web Interfaces.",
        },
        {
          id: "tool-21",
          title: "Sass",
          year: 2006,
          url: "https://sass-lang.com/",
          note: "كتابة CSS باستخدام Variables وMixins وNesting وتنظيم Styles داخل المشروعات الكبيرة.",
        },
        {
          id: "tool-22",
          title: "shadcn/ui",
          year: 2023,
          url: "https://ui.shadcn.com/",
          note: "مجموعة UI Components قابلة للتخصيص باستخدام React وTailwind CSS وRadix UI.",
        },
        {
          id: "tool-23",
          title: "Material UI",
          year: 2014,
          url: "https://mui.com/",
          note: "مكتبة React UI Components لبناء Dashboards وAdmin Panels وEnterprise Interfaces.",
        },
        {
          id: "tool-24",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم UI/UX وإنشاء Wireframes وPrototypes وDesign Systems والتعاون بين المصممين والمطورين.",
        },
        {
          id: "tool-25",
          title: "Redux Toolkit",
          year: 2019,
          url: "https://redux-toolkit.js.org/",
          note: "إدارة Global State داخل تطبيقات React باستخدام Slices وReducers وActions وStore.",
        },
        {
          id: "tool-26",
          title: "Zustand",
          year: 2019,
          url: "https://zustand.docs.pmnd.rs/",
          note: "مكتبة خفيفة لإدارة State ومشاركة البيانات بين React Components.",
        },
        {
          id: "tool-27",
          title: "TanStack Query",
          year: 2020,
          url: "https://tanstack.com/query/latest",
          note: "إدارة Server State وData Fetching وCaching وBackground Refetching وAPI Synchronization.",
        },
        {
          id: "tool-28",
          title: "React Hook Form",
          year: 2019,
          url: "https://react-hook-form.com/",
          note: "إدارة Forms وInput Validation وForm Submission وتحسين أداء النماذج.",
        },
        {
          id: "tool-29",
          title: "Zod",
          year: 2021,
          url: "https://zod.dev/",
          note: "التحقق من البيانات باستخدام Schemas وRuntime Validation وType Inference في Frontend وBackend.",
        },
        {
          id: "tool-30",
          title: "Axios",
          year: 2014,
          url: "https://axios-http.com/",
          note: "إرسال HTTP Requests والتعامل مع REST APIs وإدارة Interceptors وError Handling.",
        },
        {
          id: "tool-31",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وإرسال HTTP Requests وفحص Responses وإدارة Collections وEnvironments.",
        },
        {
          id: "tool-32",
          title: "Insomnia",
          year: 2014,
          url: "https://insomnia.rest/",
          note: "اختبار REST وGraphQL APIs وإدارة HTTP Requests وبيئات التطوير.",
        },
        {
          id: "tool-33",
          title: "Swagger UI",
          year: 2015,
          url: "https://swagger.io/tools/swagger-ui/",
          note: "عرض وتوثيق واختبار REST APIs باستخدام OpenAPI Specification.",
        },
        {
          id: "tool-34",
          title: "GraphQL",
          year: 2015,
          url: "https://graphql.org/",
          note: "تقنية لبناء APIs تسمح للعملاء بطلب البيانات المطلوبة باستخدام Queries وMutations.",
        },
        {
          id: "tool-35",
          title: "Apollo GraphQL",
          year: 2016,
          url: "https://www.apollographql.com/",
          note: "إدارة GraphQL Servers وClients وCaching وData Fetching داخل تطبيقات Full Stack.",
        },
        {
          id: "tool-36",
          title: "Socket.IO",
          year: 2010,
          url: "https://socket.io/",
          note: "بناء Real-Time Applications باستخدام WebSockets وEvents وLive Notifications وChat Systems.",
        },
        {
          id: "tool-37",
          title: "Prisma ORM",
          year: 2016,
          url: "https://www.prisma.io/",
          note: "إدارة قواعد البيانات باستخدام Schema وMigrations وType-Safe Queries وRelations مع Node.js وTypeScript.",
        },
        {
          id: "tool-38",
          title: "Drizzle ORM",
          year: 2022,
          url: "https://orm.drizzle.team/",
          note: "TypeScript ORM للتعامل مع SQL Databases وSchema Definition وMigrations وType-Safe Queries.",
        },
        {
          id: "tool-39",
          title: "Sequelize",
          year: 2010,
          url: "https://sequelize.org/",
          note: "ORM للتعامل مع SQL Databases باستخدام Models وAssociations وTransactions وMigrations.",
        },
        {
          id: "tool-40",
          title: "TypeORM",
          year: 2016,
          url: "https://typeorm.io/",
          note: "إدارة قواعد البيانات باستخدام Entities وRepositories وRelations وMigrations داخل TypeScript Applications.",
        },
        {
          id: "tool-41",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "Relational Database لإدارة البيانات باستخدام SQL وTransactions وIndexes وAdvanced Queries.",
        },
        {
          id: "tool-42",
          title: "MySQL",
          year: 1995,
          url: "https://www.mysql.com/",
          note: "نظام قواعد بيانات Relational لإدارة البيانات والجداول والعلاقات والاستعلامات.",
        },
        {
          id: "tool-43",
          title: "MongoDB",
          year: 2009,
          url: "https://www.mongodb.com/",
          note: "NoSQL Database لتخزين البيانات في Documents وCollections وتنفيذ CRUD وAggregation Operations.",
        },
        {
          id: "tool-44",
          title: "Redis",
          year: 2009,
          url: "https://redis.io/",
          note: "In-Memory Data Store يستخدم في Caching وSession Management وQueues وReal-Time Data.",
        },
        {
          id: "tool-45",
          title: "SQLite",
          year: 2000,
          url: "https://sqlite.org/",
          note: "قاعدة بيانات Relational خفيفة ومناسبة للتطبيقات الصغيرة والاختبارات والتطوير المحلي.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي داخل IDE لاقتراح الأكواد وشرحها وإنشاء الاختبارات والمساعدة في تنفيذ مهام Frontend وBackend.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد عام لتحليل متطلبات التطبيقات وتصميم Architecture وكتابة JavaScript وPython وPHP وSQL وشرح الأخطاء ومراجعة الحلول البرمجية.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "مساعد AI لتحليل Codebases وكتابة الأكواد وشرح الأنظمة المعقدة ومراجعة Architecture والتعامل مع الملفات البرمجية الكبيرة.",
        },
        {
          id: "ai-4",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "مساعد AI لتحليل الأكواد والوثائق وتصميم حلول Full Stack وشرح قواعد البيانات وواجهات APIs وتصحيح الأخطاء.",
        },
        {
          id: "ai-5",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "AI Code Editor يفهم سياق المشروع ويساعد في تعديل ملفات Frontend وBackend وربط Components وAPIs وتنفيذ مهام متعددة داخل Codebase.",
        },
        {
          id: "ai-6",
          title: "Codeium (Windsurf)",
          year: 2023,
          url: "https://windsurf.com/",
          note: "بيئة تطوير مدعومة بالذكاء الاصطناعي لفهم المشروع وتوليد الأكواد وتعديل الملفات وتشغيل مهام التطوير من خلال Agentic Workflows.",
        },
        {
          id: "ai-7",
          title: "v0",
          year: 2023,
          url: "https://v0.app/",
          note: "منصة AI لتوليد واجهات وتطبيقات ويب من وصف نصي، مع إنشاء React Components وربط الواجهات بمصادر البيانات والخدمات الخلفية.",
        },
        {
          id: "ai-8",
          title: "GitHub Copilot Coding Agent",
          year: 2025,
          url: "https://github.com/features/copilot",
          note: "Agent يستقبل مهام التطوير من GitHub Issues ويحلل Repository ويعدل الملفات ويشغل الاختبارات ويجهز Pull Requests لمراجعة المطور.",
        },
        {
          id: "ai-9",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "Coding Agent يعمل من Terminal وIDE لفهم المشروع وتعديل ملفات Frontend وBackend وتشغيل Commands والاختبارات وإصلاح الأخطاء. يجب مراجعة التغييرات قبل دمجها في Production.",
        },
        {
          id: "ai-10",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "Coding Agent ينفذ مهام برمجية داخل بيئات معزولة، مثل تطوير Features وإصلاح Bugs وكتابة Tests وتحليل Repositories وتجهيز تغييرات قابلة للمراجعة.",
        },
        {
          id: "ai-11",
          title: "Google Gemini CLI",
          year: 2025,
          url: "https://github.com/google-gemini/gemini-cli",
          note: "Terminal AI Agent يساعد في فهم Codebase وكتابة الأكواد وتشغيل أوامر التطوير والاختبارات والتعامل مع أدوات خارجية عبر MCP.",
        },
        {
          id: "ai-12",
          title: "Cline",
          year: 2024,
          url: "https://cline.bot/",
          note: "Autonomous Coding Agent داخل VS Code يستطيع تحليل المشروع وإنشاء الملفات وتعديل الكود وتشغيل الأوامر واستخدام المتصفح مع طلب الموافقة على الإجراءات.",
        },
        {
          id: "ai-13",
          title: "OpenCode",
          year: 2025,
          url: "https://opencode.ai/",
          note: "Open-Source Coding Agent يعمل من Terminal وDesktop وIDE، ويدعم عدة AI Models وMCP لتنفيذ مهام التطوير داخل المشروع.",
        },
        {
          id: "ai-14",
          title: "Devin",
          year: 2024,
          url: "https://devin.ai/",
          note: "AI Software Engineer يعمل داخل بيئة تطوير مستقلة لتنفيذ مهام Full Stack مثل فهم المتطلبات وتعديل Codebase وتشغيل الاختبارات وتجهيز Pull Requests.",
        },
        {
          id: "ai-15",
          title: "Replit Agent",
          year: 2024,
          url: "https://replit.com/ai",
          note: "Agent لبناء Full Stack Applications من وصف نصي، مع إنشاء الواجهات والـBackend وقواعد البيانات وإعداد التطبيق للنشر داخل Replit.",
        },
        {
          id: "ai-16",
          title: "Bolt.new",
          year: 2024,
          url: "https://bolt.new/",
          note: "منصة AI لبناء وتشغيل Full Stack Web Applications من خلال المحادثة، مع توليد الملفات وتثبيت Dependencies ومعاينة التطبيق وتطويره.",
        },
        {
          id: "ai-17",
          title: "Lovable",
          year: 2024,
          url: "https://lovable.dev/",
          note: "منصة AI لبناء تطبيقات ويب متكاملة من وصف المشروع، مع توليد الواجهات وربط Backend وخدمات Supabase وإدارة التعديلات عبر المحادثة.",
        },
        {
          id: "ai-18",
          title: "Figma Make",
          year: 2025,
          url: "https://www.figma.com/make/",
          note: "أداة AI لتحويل الأفكار والتصميمات إلى تجارب تفاعلية وتطبيقات قابلة للتجربة، مع إمكانية تطوير الواجهات ومراجعة النتائج.",
        },
        {
          id: "ai-19",
          title: "Qodo",
          year: 2023,
          url: "https://www.qodo.ai/",
          note: "منصة AI لمراجعة جودة الكود وتحليل Pull Requests واكتشاف الأخطاء ومخاطر التغييرات وتحسين الاختبارات قبل دمج الكود.",
        },
        {
          id: "ai-20",
          title: "CodeRabbit",
          year: 2023,
          url: "https://www.coderabbit.ai/",
          note: "AI Code Review Agent يراجع Pull Requests ويكتشف Bugs ومشكلات المنطق والأمان وقابلية الصيانة ويقدم اقتراحات للإصلاح.",
        },
        {
          id: "ai-21",
          title: "Playwright MCP",
          year: 2024,
          url: "https://playwright.dev/",
          note: "MCP Server يتيح لـAI Agents التحكم في المتصفح واختبار User Flows وForms وNavigation والتحقق من سلوك التطبيق باستخدام Playwright.",
        },
        {
          id: "ai-22",
          title: "Chrome DevTools MCP",
          year: 2025,
          url: "https://developer.chrome.com/",
          note: "MCP Server يربط Coding Agents بمتصفح Chrome لفحص DOM وConsole وNetwork Requests وتحليل Performance ومساعدة المطور في تشخيص مشكلات الواجهة.",
        },
        {
          id: "ai-23",
          title: "Vercel AI SDK",
          year: 2023,
          url: "https://ai-sdk.dev/",
          note: "SDK لتطوير AI Features داخل تطبيقات JavaScript وTypeScript، مثل Streaming Chat وTool Calling وStructured Outputs وربط عدة AI Model Providers.",
        },
        {
          id: "ai-24",
          title: "LangChain",
          year: 2022,
          url: "https://www.langchain.com/",
          note: "Framework لبناء تطبيقات AI وAgents وربط نماذج اللغة بقواعد البيانات وAPIs والأدوات الخارجية ومصادر المعلومات.",
        },
        {
          id: "ai-25",
          title: "LangGraph",
          year: 2024,
          url: "https://www.langchain.com/langgraph",
          note: "Framework لبناء Stateful AI Agents وMulti-Agent Workflows باستخدام Graph-Based Execution وPersistence وHuman-in-the-Loop Controls.",
        },
        {
          id: "ai-26",
          title: "OpenAI Agents SDK",
          year: 2025,
          url: "https://openai.github.io/openai-agents-python/",
          note: "SDK لبناء AI Agents قادرة على استخدام Tools وتسليم المهام بين Agents وإضافة Guardrails وتتبع تنفيذ Workflows داخل التطبيقات.",
        },
        {
          id: "ai-27",
          title: "Google Agent Development Kit",
          year: 2025,
          url: "https://google.github.io/adk-docs/",
          note: "Framework لبناء وتنسيق واختبار ونشر AI Agents وMulti-Agent Systems باستخدام Python وJava وTypeScript.",
        },
        {
          id: "ai-28",
          title: "Mastra",
          year: 2025,
          url: "https://mastra.ai/",
          note: "TypeScript Framework لبناء AI Agents وWorkflows وRAG Applications وربطها بأدوات خارجية ودمجها داخل Full Stack Applications.",
        },
        {
          id: "ai-29",
          title: "Pydantic AI",
          year: 2024,
          url: "https://ai.pydantic.dev/",
          note: "Python Framework لبناء Type-Safe AI Agents باستخدام Structured Outputs وValidation وDependency Injection وربط الأدوات والخدمات.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التدريب العملي والمشروعات التطبيقية
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "HTML & CSS Portfolio Website",
        note: `
    "إنشاء Portfolio Website متكامل باستخدام HTML5 وCSS3 لعرض المهارات والمشروعات والخبرات مع تطبيق Semantic HTML وFlexbox وGrid وResponsive Design.",
    tasks:
      "إنشاء صفحات Home وAbout وProjects وContact.",
      "تطبيق Responsive Design لجميع أحجام الشاشات.",
      "إنشاء Navigation Bar وFooter وContact Form.",
      "تحسين Accessibility وSEO Basics."
    deliverable: "Personal Portfolio Website" `,
      },
      {
        id: "practice-2",
        title: "JavaScript Interactive Application",

        note: ` "بناء تطبيق تفاعلي باستخدام JavaScript لتطبيق Variables وFunctions وArrays وObjects وDOM Manipulation وEvents وLocal Storage.",
    tasks: 
      "إنشاء To-Do List لإضافة المهام وتعديلها وحذفها.",
      "تطبيق Search وFilter وSorting.",
      "حفظ البيانات باستخدام Local Storage.",
      "معالجة User Events وInput Validation."
    deliverable: "Interactive Task Manager"`,
      },
      {
        id: "practice-3",
        title: "Weather Application",

        note: ` "تطوير تطبيق طقس يستهلك Weather API باستخدام Fetch API وAsync/Await وJSON وDOM Manipulation.",
    tasks: 
      "البحث عن الطقس باستخدام اسم المدينة.",
      "عرض Temperature وHumidity وWind Speed.",
      "معالجة Loading وError وEmpty States.",
      "تصميم واجهة Responsive."
    deliverable: "Weather Dashboard"`,
      },
      {
        id: "practice-4",
        title: "React Components Application",

        note: ` "إنشاء تطبيق React لتطبيق Components وProps وState وHooks وComponent Composition وإعادة استخدام واجهات المستخدم.",
    tasks: 
      "تقسيم التطبيق إلى Reusable Components.",
      "استخدام useState وuseEffect.",
      "تطبيق Conditional Rendering.",
      "تنظيم المشروع إلى Components وPages وServices."
    deliverable: "React Dashboard"`,
      },
      {
        id: "practice-5",
        title: "React E-Commerce Frontend",

        note: ` "بناء واجهة متجر إلكتروني باستخدام React وTypeScript وTailwind CSS مع إدارة المنتجات والسلة والبحث والتصفية.",
    tasks: 
      "إنشاء Product Listing وProduct Details.",
      "تنفيذ Shopping Cart.",
      "إضافة Search وCategory Filters.",
      "إدارة State باستخدام Zustand أو Redux Toolkit.",
      "إضافة Form Validation."
    deliverable: "E-Commerce Frontend"`,
      },
      {
        id: "practice-6",
        title: "REST API Development",

        note: ` "بناء RESTful API باستخدام Node.js وExpress.js لتطبيق CRUD Operations وRouting وMiddleware وRequest Validation.",
    tasks: 
      "إنشاء API Endpoints للموارد المختلفة.",
      "تنفيذ GET وPOST وPUT وPATCH وDELETE.",
      "إضافة Centralized Error Handling.",
      "تطبيق Pagination وFiltering وSorting.",
      "اختبار Endpoints باستخدام Postman."
    deliverable: "REST API Service"`,
      },
      {
        id: "practice-7",
        title: "Database Management System",

        note: ` "إنشاء Database باستخدام PostgreSQL أو MongoDB لتخزين وإدارة بيانات المستخدمين والمنتجات والطلبات والعلاقات بينها.",
    tasks: 
      "تصميم Database Schema.",
      "إنشاء Tables أو Collections.",
      "تطبيق Primary Keys وForeign Keys عند استخدام SQL.",
      "تنفيذ CRUD Operations.",
      "تطبيق Indexing وQuery Optimization."
    deliverable: "Database Management Project"`,
      },
      {
        id: "practice-8",
        title: "Authentication System",

        note: ` "تطوير نظام Authentication وAuthorization باستخدام Node.js وExpress وDatabase مع تطبيق Password Hashing وSecure Sessions.",
    tasks: 
      "إنشاء Register وLogin وLogout.",
      "تطبيق Password Hashing باستخدام bcrypt.",
      "تنفيذ Session-Based أو JWT Authentication.",
      "تطبيق Role-Based Access Control.",
      "حماية Private Routes وAPI Endpoints."
    deliverable: "Secure Authentication System"`,
      },
      {
        id: "practice-9",
        title: "Full Stack Blog Application",

        note: ` "بناء تطبيق تدوين متكامل باستخدام React وNode.js وExpress وMongoDB أو PostgreSQL مع ربط Frontend وBackend.",
    tasks: 
      "إنشاء User Registration وLogin.",
      "إضافة Create وEdit وDelete Posts.",
      "تنفيذ Comments وCategories.",
      "ربط Frontend مع REST APIs.",
      "تطبيق Authentication وAuthorization."
    deliverable: "Full Stack Blog Platform"`,
      },
      {
        id: "practice-10",
        title: "Full Stack E-Commerce Platform",

        note: ` "تطوير متجر إلكتروني متكامل باستخدام React أو Next.js وNode.js وPostgreSQL وPrisma مع إدارة المنتجات والمستخدمين والطلبات.",
    tasks: 
      "بناء Product Catalog وShopping Cart.",
      "تنفيذ Authentication وUser Roles.",
      "إنشاء Checkout وOrder Management.",
      "دمج Payment Gateway في بيئة اختبار.",
      "إنشاء Admin Dashboard.",
      "تطبيق Database Transactions."
    deliverable: "Production-Ready E-Commerce Application"`,
      },
      {
        id: "practice-11",
        title: "Real-Time Chat Application",

        note: ` "إنشاء تطبيق محادثة فورية باستخدام React وNode.js وSocket.IO وDatabase مع دعم Real-Time Communication.",
    tasks: 
      "إنشاء User Authentication.",
      "تنفيذ Private وGroup Chats.",
      "عرض Online Status.",
      "إضافة Message History.",
      "تنفيذ Real-Time Notifications."
    deliverable: "Real-Time Messaging Platform"`,
      },
      {
        id: "practice-12",
        title: "Task Management SaaS",

        note: ` "تطوير SaaS Application لإدارة المهام والمشروعات والفرق باستخدام Next.js وTypeScript وPostgreSQL وPrisma.",
    tasks: 
      "إنشاء Organizations وWorkspaces.",
      "إدارة Users وTeams وPermissions.",
      "تنفيذ Projects وTasks وDeadlines.",
      "إضافة Kanban Board.",
      "تطبيق Multi-Tenant Architecture.",
      "إنشاء Analytics Dashboard."
    deliverable: "Project Management SaaS"`,
      },
      {
        id: "practice-13",
        title: "Automated Testing Project",

        note: ` "إنشاء Testing Suite لتطبيق Full Stack باستخدام Vitest أو Jest وReact Testing Library وPlaywright.",
    tasks:
      "كتابة Unit Tests للFunctions.",
      "اختبار React Components.",
      "تنفيذ API Integration Tests.",
      "إنشاء End-to-End Testing Scenarios.",
      "قياس Test Coverage."
    deliverable: "Automated Testing Suite"`,
      },
      {
        id: "practice-14",
        title: "Dockerized Full Stack Application",

        note: ` "تشغيل تطبيق Full Stack باستخدام Docker وDocker Compose مع فصل Frontend وBackend وDatabase في Containers مستقلة.",
    tasks: 
      "إنشاء Dockerfile لكل Application Service.",
      "إعداد Docker Compose.",
      "إدارة Environment Variables.",
      "إعداد Container Networking.",
      "تشغيل Database باستخدام Persistent Volumes."
    deliverable: "Containerized Full Stack System"`,
      },
      {
        id: "practice-15",
        title: "CI/CD Deployment Project",

        note: ` "إعداد Automated CI/CD Pipeline باستخدام GitHub Actions لتنفيذ Testing وBuild وDeployment لتطبيق Full Stack.",
    tasks: 
      "إعداد GitHub Repository.",
      "إنشاء Automated Testing Workflow.",
      "إعداد Production Build.",
      "إدارة Environment Secrets.",
      "نشر Frontend وBackend وDatabase.",
      "إضافة Monitoring وError Tracking."
    
    deliverable: "Deployed Full Stack Application"`,
      },
      {
        id: "practice-16",
        title: "System Design Implementation",

        note: ` "تصميم وتنفيذ نظام Web Application قابل للتوسع مع تطبيق Software Architecture وCaching وDatabase Optimization وScalability.",
    tasks: 
      "رسم System Architecture Diagram.",
      "تصميم Database Relationships.",
      "تنفيذ Redis Caching.",
      "تطبيق Rate Limiting.",
      "إعداد Logging وMonitoring.",
      "تحليل Performance Bottlenecks."
    deliverable: "Scalable Web Application Architecture"`,
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * استكشاف الأخطاء وإصلاح المشكلات التقنية
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Frontend Rendering Problems",
        note: `
    symptoms: "ظهور صفحة فارغة أو عدم عرض Components أو حدوث Rendering Errors.",
    causes: [
      "Incorrect Component Import or Export.",
      "Invalid JSX Syntax.",
      "Incorrect Component State.",
      "Missing React Keys.",
      "Runtime JavaScript Errors."
    ],
    solutions: [
      "مراجعة Browser Console.",
      "التحقق من Component Imports.",
      "مراجعة JSX Structure.",
      "فحص Props وState.",
      "استخدام React Developer Tools."
    ],
    tools: ["Chrome DevTools", "React Developer Tools", "VS Code"]`,
      },
      {
        id: "troubleshooting-2",
        title: "CSS Layout & Responsive Issues",
        note: `
    symptoms: "تداخل العناصر أو خروج المحتوى عن الشاشة أو اختلاف التصميم بين الأجهزة.",
    causes: [
      "Incorrect CSS Box Model.",
      "Fixed Width and Height.",
      "Flexbox or Grid Misconfiguration.",
      "Missing Media Queries.",
      "CSS Specificity Conflicts."
    ],
    solutions: [
      "فحص Computed Styles.",
      "مراجعة Box Model.",
      "استخدام Responsive Units.",
      "اختبار Media Queries.",
      "فحص Flexbox وGrid Layout."
    ],
    tools: ["Chrome DevTools", "CSS Inspector", "Lighthouse"]`,
      },
      {
        id: "troubleshooting-3",
        title: "JavaScript Runtime Errors",
        note: `
    symptoms: "ظهور TypeError أو ReferenceError أو توقف بعض وظائف التطبيق.",
    causes: [
      "Undefined Variables.",
      "Null References.",
      "Incorrect Function Calls.",
      "Unexpected Data Types.",
      "Incorrect Async Operations."
    ],
    solutions: [
      "قراءة Stack Trace.",
      "استخدام Breakpoints.",
      "التحقق من Variable Values.",
      "إضافة Input Validation.",
      "استخدام Optional Chaining عند الحاجة."
    ],
    tools: ["Chrome DevTools", "VS Code Debugger", "ESLint"]`,
      },
      {
        id: "troubleshooting-4",
        title: "API Integration Errors",
        note: `
    category: "Frontend / Backend",
    level: "Intermediate",
    symptoms: "فشل جلب البيانات أو ظهور HTTP Errors أو عدم تحديث واجهة المستخدم.",
    causes: [
      "Incorrect API Endpoint.",
      "Invalid HTTP Method.",
      "Missing Request Headers.",
      "Incorrect Request Payload.",
      "Unexpected API Response."
    ],
    solutions: [
      "فحص Network Tab.",
      "مراجعة API Endpoint.",
      "التحقق من HTTP Status Code.",
      "مراجعة Request Headers وBody.",
      "معالجة Loading وError States."
    ],
    tools: ["Postman", "Chrome DevTools", "Axios"]`,
      },
      {
        id: "troubleshooting-5",
        title: "CORS Errors",
        note: `
    symptoms: "رفض المتصفح تنفيذ API Requests بسبب Cross-Origin Resource Sharing.",
    causes: [
      "Missing CORS Headers.",
      "Incorrect Allowed Origins.",
      "Incorrect HTTP Methods Configuration.",
      "Preflight OPTIONS Request Failure.",
      "Credentials Configuration Mismatch."
    ],
    solutions: [
      "مراجعة CORS Configuration في Backend.",
      "تحديد Allowed Origins الصحيحة.",
      "مراجعة Allowed Methods وHeaders.",
      "التحقق من OPTIONS Requests.",
      "ضبط Credentials عند الحاجة."
    ],
    tools: ["Chrome DevTools", "Express CORS Middleware", "Postman"]`,
      },
      {
        id: "troubleshooting-6",
        title: "Node.js Server Crashes",
        note: `
    symptoms: "توقف Backend Server أو ظهور Unhandled Exceptions أو فشل تشغيل التطبيق.",
    causes: [
      "Unhandled Promise Rejections.",
      "Missing Environment Variables.",
      "Port Conflicts.",
      "Incorrect Dependencies.",
      "Database Connection Failures."
    ],
    solutions: [
      "مراجعة Server Logs.",
      "التحقق من Environment Variables.",
      "مراجعة Port Configuration.",
      "إضافة Centralized Error Handling.",
      "التحقق من Dependency Versions."
    ],
    tools: ["Node.js", "VS Code", "Terminal", "PM2"]`,
      },
      {
        id: "troubleshooting-7",
        title: "Database Connection Problems",
        note: `
    symptoms: "فشل الاتصال بقاعدة البيانات أو ظهور Connection Timeout أو Authentication Errors.",
    causes: [
      "Incorrect Database Credentials.",
      "Invalid Connection String.",
      "Database Server Unavailable.",
      "Network Connectivity Issues.",
      "Incorrect Database Permissions."
    ],
    solutions: [
      "التحقق من Database Connection String.",
      "مراجعة Username وPassword.",
      "فحص Database Server Status.",
      "مراجعة Network Access.",
      "التحقق من Database Permissions."
    ],
    tools: ["PostgreSQL", "MongoDB Compass", "Prisma Studio"]`,
      },
      {
        id: "troubleshooting-8",
        title: "SQL Query Performance Issues",
        note: `
    symptoms: "بطء تنفيذ Queries أو ارتفاع Database Load أو تأخر تحميل البيانات.",
    causes: [
      "Missing Database Indexes.",
      "Inefficient SQL Queries.",
      "N+1 Query Problem.",
      "Unnecessary Data Retrieval.",
      "Poor Database Schema Design."
    ],
    solutions: [
      "استخدام EXPLAIN ANALYZE.",
      "إضافة Indexes مناسبة.",
      "تحسين JOIN Operations.",
      "استخدام Pagination.",
      "مراجعة Query Execution Plans."
    ],
    tools: ["PostgreSQL EXPLAIN", "pgAdmin", "Prisma"]`,
      },
      {
        id: "troubleshooting-9",
        title: "Authentication Failures",
        note: `
    symptoms: "فشل تسجيل الدخول أو انتهاء Session بشكل غير متوقع أو ظهور Unauthorized Responses.",
    causes: [
      "Incorrect Password Hash Verification.",
      "Expired or Invalid Tokens.",
      "Incorrect Session Configuration.",
      "Cookie Security Configuration.",
      "Incorrect Authorization Middleware."
    ],
    solutions: [
      "مراجعة Authentication Flow.",
      "التحقق من Token Expiration.",
      "فحص Cookie Configuration.",
      "مراجعة Password Hashing.",
      "اختبار Authorization Middleware."
    ],
    tools: ["Postman", "JWT Debugger", "Chrome DevTools"]`,
      },
      {
        id: "troubleshooting-10",
        title: "File Upload Failures",
        note: `
    symptoms: "فشل رفع الصور والملفات أو تخزينها أو عرضها داخل التطبيق.",
    causes: [
      "Incorrect Multipart Form Data.",
      "File Size Restrictions.",
      "Unsupported MIME Types.",
      "Storage Permission Problems.",
      "Incorrect File Path Configuration."
    ],
    solutions: [
      "مراجعة Multipart Form Data.",
      "التحقق من File Size Limits.",
      "فحص Allowed MIME Types.",
      "مراجعة Storage Permissions.",
      "اختبار File Upload Endpoint."
    ],
    tools: ["Multer", "Postman", "Cloudinary", "AWS S3"]`,
      },
      {
        id: "troubleshooting-11",
        title: "Real-Time Communication Issues",
        note: `
    symptoms: "تأخر الرسائل أو انقطاع WebSocket Connections أو عدم وصول Notifications.",
    causes: [
      "WebSocket Connection Failures.",
      "Incorrect Event Names.",
      "Server and Client Event Mismatch.",
      "Network Interruptions.",
      "Missing Reconnection Handling."
    ],
    solutions: [
      "فحص WebSocket Connection.",
      "مراجعة Event Names.",
      "التحقق من Server and Client Events.",
      "إضافة Reconnection Logic.",
      "مراجعة Connection Lifecycle."
    ],
    tools: ["Socket.IO", "Chrome DevTools", "Postman"]`,
      },
      {
        id: "troubleshooting-12",
        title: "React Performance Problems",
        note: `
    symptoms: "بطء واجهة المستخدم أو تكرار Rendering أو ارتفاع استهلاك الذاكرة.",
    causes: [
      "Unnecessary Re-Renders.",
      "Large Component Trees.",
      "Expensive Calculations.",
      "Large Bundle Sizes.",
      "Inefficient State Management."
    ],
    solutions: [
      "استخدام React Profiler.",
      "تحليل Component Rendering.",
      "تطبيق Memoization عند الحاجة.",
      "استخدام Code Splitting.",
      "تحسين State Management."
    ],
    tools: ["React Profiler", "Lighthouse", "Bundle Analyzer"]`,
      },
      {
        id: "troubleshooting-13",
        title: "Memory Leaks",
        note: `
    symptoms: "زيادة استهلاك الذاكرة تدريجيًا أو تراجع أداء التطبيق بعد فترة تشغيل.",
    causes: [
      "Unremoved Event Listeners.",
      "Uncleared Timers.",
      "Unclosed Connections.",
      "Unmanaged Subscriptions.",
      "Retained References."
    ],
    solutions: [
      "مراجعة Component Cleanup.",
      "إزالة Event Listeners غير المستخدمة.",
      "إغلاق Connections بشكل صحيح.",
      "تحليل Heap Snapshots.",
      "مراقبة Memory Usage."
    ],
    tools: ["Chrome Memory Profiler", "Node.js Inspector", "Clinic.js"]`,
      },
      {
        id: "troubleshooting-14",
        title: "Docker Container Problems",
        note: `
    symptoms: "فشل تشغيل Containers أو عدم اتصال الخدمات ببعضها أو توقف Application Services.",
    causes: [
      "Incorrect Dockerfile.",
      "Invalid Environment Variables.",
      "Container Networking Issues.",
      "Port Mapping Errors.",
      "Missing Docker Volumes."
    ],
    solutions: [
      "مراجعة Docker Logs.",
      "فحص Container Status.",
      "التحقق من Port Mapping.",
      "مراجعة Docker Compose Configuration.",
      "اختبار Service Connectivity."
    ],
    tools: ["Docker CLI", "Docker Compose", "Docker Desktop"]`,
      },
      {
        id: "troubleshooting-15",
        title: "Deployment Failures",
        note: `
    symptoms: "فشل نشر التطبيق أو ظهور Build Errors أو اختلاف سلوك Production عن Development.",
    causes: [
      "Incorrect Build Configuration.",
      "Missing Production Environment Variables.",
      "Dependency Version Conflicts.",
      "Incorrect Server Configuration.",
      "Database Migration Failures."
    ],
    solutions: [
      "مراجعة Build Logs.",
      "التحقق من Production Variables.",
      "مراجعة Dependency Versions.",
      "اختبار Production Build Locally.",
      "مراجعة Database Migrations."
    ],
    tools: ["GitHub Actions", "Vercel", "Netlify", "Docker"]`,
      },
      {
        id: "troubleshooting-16",
        title: "Security Vulnerabilities",
        note: `
    symptoms: "اكتشاف ثغرات أمنية أو بيانات مكشوفة أو صلاحيات وصول غير صحيحة.",
    causes: [
      "Insufficient Input Validation.",
      "Broken Access Control.",
      "Insecure Dependencies.",
      "Sensitive Data Exposure.",
      "Insecure Configuration."
    ],
    solutions: [
      "مراجعة OWASP Top 10.",
      "تطبيق Server-Side Validation.",
      "تحديث Dependencies.",
      "تطبيق Least Privilege.",
      "مراجعة Security Headers وSecrets Management."
    ],
    tools: ["OWASP ZAP", "npm audit", "Snyk", "GitHub Dependabot"]`,
      },
      {
        id: "troubleshooting-17",
        title: "Git Merge Conflicts",
        note: `
    symptoms: "ظهور Merge Conflicts عند دمج Branches أو تنفيذ Pull Requests.",
    causes: [
      "Conflicting Code Changes.",
      "Simultaneous File Modifications.",
      "Incorrect Branch Synchronization.",
      "Overlapping Commits."
    ],
    solutions: [
      "مراجعة Conflicted Files.",
      "فهم التغييرات المتعارضة.",
      "حل Conflicts يدويًا.",
      "تشغيل Tests بعد الدمج.",
      "إنشاء Commit نهائي."
    ],
    tools: ["Git", "GitHub", "VS Code"]`,
      },
      {
        id: "troubleshooting-18",
        title: "Production Incident Investigation",
        note: `
    symptoms: "انخفاض توفر التطبيق أو زيادة أخطاء API أو تدهور Performance في بيئة الإنتاج.",
    causes: [
      "Database Bottlenecks.",
      "Infrastructure Failures.",
      "Unexpected Traffic Spikes.",
      "Application Regressions.",
      "Third-Party Service Outages."
    ],
    solutions: [
      "تحديد نطاق التأثير.",
      "مراجعة Logs وMetrics وTraces.",
      "تحديد Root Cause.",
      "تنفيذ Mitigation أو Rollback آمن.",
      "كتابة Incident Report.",
      "إضافة Preventive Monitoring."
    ],
    tools: ["Sentry", "Datadog", "Grafana", "Prometheus"]`,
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
          title: "مراجعة مهام Full Stack Development",
          url: "https://www.atlassian.com/software/jira",
          note: "مراجعة Daily Tasks وUser Stories وفهم متطلبات المشروع وتحديد مهام Frontend وBackend وDatabase المطلوبة خلال يوم العمل.",
        },
        {
          id: "junior-day-2",
          title: "تطوير واجهات المستخدم باستخدام HTML وCSS",
          url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
          note: "إنشاء صفحات الويب باستخدام HTML5 وCSS3 وFlexbox وGrid وتنفيذ Responsive Design بما يتوافق مع متطلبات UI/UX.",
        },
        {
          id: "junior-day-3",
          title: "تطوير JavaScript Functionality",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
          note: "كتابة JavaScript Functions والتعامل مع DOM وEvents وArrays وObjects وAsync/Await لتنفيذ التفاعلات والوظائف المطلوبة.",
        },
        {
          id: "junior-day-4",
          title: "إنشاء React Components",
          url: "https://react.dev/learn",
          note: "تطوير Functional Components وتنظيم JSX واستخدام Props وState وHooks وبناء Reusable UI Components.",
        },
        {
          id: "junior-day-5",
          title: "إنشاء Backend باستخدام Node.js",
          url: "https://nodejs.org/en/learn",
          note: "إنشاء Server-Side Applications باستخدام Node.js وفهم Modules وEvent Loop وAsynchronous Programming وتنفيذ Backend Logic.",
        },
        {
          id: "junior-day-6",
          title: "تطوير REST APIs باستخدام Express.js",
          url: "https://expressjs.com/",
          note: "إنشاء API Endpoints باستخدام Express.js وتنفيذ Routes وControllers وMiddleware والتعامل مع HTTP Requests وResponses.",
        },
        {
          id: "junior-day-7",
          title: "ربط Frontend مع Backend",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
          note: "ربط React Applications مع Backend APIs باستخدام Fetch أو Axios وإرسال Requests واستقبال JSON Responses ومعالجة Loading وError States.",
        },
        {
          id: "junior-day-8",
          title: "التعامل مع SQL Databases",
          url: "https://www.postgresql.org/docs/current/tutorial.html",
          note: "إنشاء Database Tables وتنفيذ SQL Queries باستخدام SELECT وINSERT وUPDATE وDELETE وJOIN والتعامل مع العلاقات بين البيانات.",
        },
        {
          id: "junior-day-9",
          title: "التعامل مع MongoDB",
          url: "https://www.mongodb.com/docs/",
          note: "إنشاء Collections وDocuments وتنفيذ CRUD Operations وتصميم Data Models وربط MongoDB مع Node.js Applications.",
        },
        {
          id: "junior-day-10",
          title: "تنفيذ Database Integration",
          url: "https://www.prisma.io/docs",
          note: "ربط Backend مع قواعد البيانات باستخدام Prisma ORM أو Mongoose وتنفيذ Database Queries وإدارة Models وRelationships.",
        },
        {
          id: "junior-day-11",
          title: "تنفيذ Authentication & Authorization",
          url: "https://cheatsheetseries.owasp.org/",
          note: "إنشاء Registration وLogin Features وتنفيذ Password Hashing وإدارة Sessions أو JWT والتحقق من User Permissions وProtected Routes.",
        },
        {
          id: "junior-day-12",
          title: "اختبار REST APIs",
          url: "https://www.postman.com/",
          note: "اختبار API Endpoints باستخدام Postman وإرسال GET وPOST وPUT وPATCH وDELETE Requests وفحص Status Codes وResponse Data.",
        },
        {
          id: "junior-day-13",
          title: "إصلاح Full Stack Bugs",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص Browser Console وNetwork Requests وBackend Logs وإعادة إنتاج الأخطاء وتحديد ما إذا كانت المشكلة في Frontend أوBackend أوDatabase.",
        },
        {
          id: "junior-day-14",
          title: "إدارة Git وGitHub",
          url: "https://git-scm.com/doc",
          note: "إدارة Source Code باستخدام Git وإنشاء Branches وتنظيم Commits ورفع التعديلات إلى GitHub والمشاركة في Pull Requests.",
        },
        {
          id: "junior-day-15",
          title: "كتابة Automated Tests",
          url: "https://vitest.dev/guide/",
          note: "كتابة Unit Tests وIntegration Tests للوظائف والمكونات الأساسية والتحقق من صحة Business Logic وAPI Responses.",
        },
        {
          id: "junior-day-16",
          title: "استخدام TypeScript",
          url: "https://www.typescriptlang.org/docs/",
          note: "إضافة Static Typing إلى Frontend وBackend باستخدام Types وInterfaces وGenerics وتحسين Type Safety وتقليل Runtime Errors.",
        },
        {
          id: "junior-day-17",
          title: "تنفيذ Docker Basics",
          url: "https://docs.docker.com/get-started/",
          note: "تشغيل Full Stack Applications باستخدام Docker وإنشاء Dockerfiles والتعرف على Containers وImages وDocker Compose.",
        },
        {
          id: "junior-day-18",
          title: "نشر Full Stack Application",
          url: "https://vercel.com/docs",
          note: "نشر Frontend وBackend Applications وإعداد Environment Variables وربط Production Database والتحقق من عمل التطبيق بعد Deployment.",
        },
        {
          id: "junior-day-19",
          title: "مراجعة Code Quality",
          url: "https://eslint.org/docs/latest/",
          note: "مراجعة الكود باستخدام ESLint وPrettier وتحسين Naming Conventions وتقليل Code Duplication وتنظيم ملفات المشروع.",
        },
        {
          id: "junior-day-20",
          title: "المشاركة في Daily Stand-up",
          url: "https://scrumguides.org/",
          note: "عرض المهام المنجزة ومناقشة المشكلات التقنية وتوضيح المهام القادمة والتنسيق مع Frontend وBackend وQA Team.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تخطيط Full Stack Application Architecture",
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "تصميم Application Architecture وتحديد Frontend Architecture وBackend Services وDatabase Structure وAPI Contracts واختيار التقنيات المناسبة لمتطلبات المشروع.",
        },
        {
          id: "senior-day-2",
          title: "تصميم Scalable Frontend Architecture",
          url: "https://react.dev/learn/thinking-in-react",
          note: "تصميم Component Architecture وتنظيم Feature Modules وState Management وData Fetching وReusable Components لضمان Maintainability وScalability.",
        },
        {
          id: "senior-day-3",
          title: "تطوير Backend Architecture",
          url: "https://docs.nestjs.com/",
          note: "تصميم Backend Modules وControllers وServices وDependency Injection وتنظيم Business Logic وفصل Application Layers وتحسين قابلية التوسع.",
        },
        {
          id: "senior-day-4",
          title: "تصميم RESTful API Architecture",
          url: "https://swagger.io/specification/",
          note: "تحديد API Contracts وEndpoints وRequest Schemas وResponse Structures وError Handling وAPI Versioning وتوثيق التكامل بين Frontend وBackend.",
        },
        {
          id: "senior-day-5",
          title: "مراجعة Database Architecture",
          url: "https://www.postgresql.org/docs/",
          note: "تصميم Database Schemas وEntity Relationships وIndexes وConstraints وTransactions ومراجعة Data Integrity وDatabase Normalization.",
        },
        {
          id: "senior-day-6",
          title: "تحسين Database Performance",
          url: "https://www.postgresql.org/docs/current/performance-tips.html",
          note: "تحليل SQL Queries وExecution Plans ومراجعة Indexing وQuery Optimization وتقليل N+1 Queries وتحسين Database Response Time.",
        },
        {
          id: "senior-day-7",
          title: "إدارة Authentication & Authorization",
          url: "https://cheatsheetseries.owasp.org/",
          note: "تصميم Authentication Architecture وإدارة Sessions وJWT وOAuth 2.0 وتنفيذ Role-Based Access Control وحماية API Endpoints.",
        },
        {
          id: "senior-day-8",
          title: "مراجعة Application Security",
          url: "https://owasp.org/www-project-top-ten/",
          note: "مراجعة OWASP Top 10 وتحليل مخاطر SQL Injection وXSS وCSRF وBroken Access Control وSecurity Misconfiguration وتحسين Secure Coding Practices.",
        },
        {
          id: "senior-day-9",
          title: "تحسين Full Stack Performance",
          url: "https://web.dev/learn/performance",
          note: "تحليل Frontend Rendering وBackend Response Time وDatabase Queries وCaching Strategies وتحديد Performance Bottlenecks عبر جميع طبقات التطبيق.",
        },
        {
          id: "senior-day-10",
          title: "إدارة Caching Architecture",
          url: "https://redis.io/docs/latest/",
          note: "تصميم Caching Strategies باستخدام Redis وHTTP Caching وApplication-Level Caching وتقليل Database Load وتحسين سرعة استجابة الخدمات.",
        },
      ],
      aiAssisted: {
        research: {
          title: "Full Stack Technology Research",
          description:
            "استخدام AI للبحث عن التقنيات المناسبة وتحليل الاختيارات التقنية قبل تنفيذ Features أو بناء Application Architecture.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Frontend Frameworks",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لمقارنة React وNext.js وVue وAngular وSvelte حسب متطلبات المشروع، وتحليل Rendering Strategies وState Management وPerformance وSEO قبل اختيار Frontend Stack.",
            },
            {
              id: "ai-research-2",
              title: "Research Backend Technologies",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن Backend Frameworks مثل Express.js وNestJS وDjango وLaravel، ومقارنة Scalability وEcosystem وSecurity وDeveloper Experience مع مراجعة المصادر والوثائق الرسمية.",
            },
            {
              id: "ai-research-3",
              title: "Research Database Solutions",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتحليل متطلبات البيانات ومقارنة PostgreSQL وMySQL وMongoDB وRedis، وتحديد أنسب Database حسب طبيعة البيانات والعلاقات والاستعلامات وحجم الاستخدام المتوقع.",
            },
            {
              id: "ai-research-4",
              title: "Research API Integration Methods",
              url: "https://www.anthropic.com/claude",
              note: "يستخدم Claude لفهم طرق التكامل مع Third-Party APIs ومقارنة REST وGraphQL وWebSockets وWebhooks، وتحليل Authentication Methods وRate Limits وError Handling.",
            },
            {
              id: "ai-research-5",
              title: "Research Full Stack Security Practices",
              url: "https://owasp.org/",
              note: "يستخدم AI لفهم Security Risks في Frontend وBackend وDatabase، والبحث عن أفضل طرق Password Hashing وSession Management وInput Validation وAPI Protection مع الرجوع إلى OWASP Documentation.",
            },
            {
              id: "ai-research-6",
              title: "Research Deployment & Infrastructure",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity لمقارنة Hosting Platforms مثل Vercel وRender وRailway وAWS، وتحليل Deployment Architecture وEnvironment Variables وDatabase Hosting وScaling Requirements.",
            },
          ],
        },

        analysis: {
          title: "Full Stack Code & Architecture Analysis",
          description:
            "استخدام AI لفهم الكود الحالي وتحليل المشكلات التقنية ومراجعة أداء وأمان التطبيق عبر Frontend وBackend وDatabase.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Existing Full Stack Codebase",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor لفهم Project Structure وتحليل Frontend Components وBackend Routes وServices وDatabase Models، وتتبع العلاقات بين الملفات وتحديد أماكن تنفيذ Features المطلوبة.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Frontend Performance",
              url: "https://pagespeed.web.dev/",
              note: "يستخدم ChatGPT مع نتائج Lighthouse وPageSpeed Insights لتحليل Core Web Vitals وBundle Size وRendering Problems وUnnecessary Re-renders واقتراح تحسينات قابلة للقياس.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Backend Errors",
              url: "https://sentry.io/",
              note: "يستخدم Sentry مع AI Error Analysis لفهم Runtime Exceptions وFailed Requests وStack Traces وتحديد مصدر المشكلة في Controllers أوServices أوExternal API Integrations.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Database Queries",
              url: "https://www.datacamp.com/",
              note: "يستخدم ChatGPT أوClaude لتحليل SQL Queries وDatabase Schemas وExecution Plans، واكتشاف احتمالات N+1 Queries وMissing Indexes والاستعلامات غير الفعالة، ثم التحقق من النتائج داخل Database Tools.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze API Contracts",
              url: "https://swagger.io/tools/swagger-editor/",
              note: "يستخدم AI لمراجعة OpenAPI Specifications ومقارنة API Contracts بين Frontend وBackend، واكتشاف اختلاف Request Schemas وResponse Structures وValidation Rules وError Codes.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Application Security",
              url: "https://www.sonarsource.com/products/sonarqube/",
              note: "يستخدم SonarQube مع AI Coding Assistants لتحليل Code Quality وSecurity Hotspots وCode Smells، ومراجعة احتمالات Vulnerabilities في Frontend وBackend قبل اعتماد التعديلات.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyze Test Coverage",
              url: "https://www.qodo.ai/",
              note: "يستخدم Qodo لتحليل الكود والاختبارات الحالية واكتشاف الحالات التي لا تغطيها Unit وIntegration Tests، وتحديد Edge Cases والسيناريوهات التي تحتاج إلى اختبارات إضافية.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Full Stack Development",
          description:
            "استخدام AI Coding Assistants للمساعدة في كتابة وتطوير وتحسين Frontend وBackend وDatabase Integrations مع مراجعة المطور للكود الناتج.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Frontend Components",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوGitHub Copilot لإنشاء React Components وReusable UI Elements وForms وNavigation وResponsive Layouts، مع مراجعة Props وState Management وإمكانية إعادة استخدام المكونات.",
            },
            {
              id: "ai-production-2",
              title: "Generate Backend Controllers & Services",
              url: "https://claude.ai/",
              note: "يستخدم Claude للمساعدة في كتابة Node.js وExpress.js أوNestJS Controllers وServices وMiddleware، وتنظيم Business Logic وفصل Responsibilities بين Application Layers.",
            },
            {
              id: "ai-production-3",
              title: "Generate Database Models & Queries",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوGitHub Copilot لإنشاء Prisma Models وSQL Queries وMongoose Schemas وDatabase Migrations، مع مراجعة Relationships وConstraints وData Integrity قبل تطبيق التغييرات.",
            },
            {
              id: "ai-production-4",
              title: "Build API Integrations",
              url: "https://github.com/features/copilot",
              note: "يستخدم GitHub Copilot للمساعدة في ربط Frontend مع Backend APIs وتنفيذ Fetch أوAxios Requests ومعالجة Authentication Tokens وLoading States وError Handling وData Transformation.",
            },
            {
              id: "ai-production-5",
              title: "Implement Authentication Features",
              url: "https://claude.ai/",
              note: "يستخدم Claude للمساعدة في تطوير Registration وLogin وPassword Reset وJWT أوSession Authentication وProtected Routes وRole-Based Access Control، مع مراجعة Security Logic يدويًا.",
            },
            {
              id: "ai-production-6",
              title: "Generate Automated Tests",
              url: "https://www.qodo.ai/",
              note: "يستخدم Qodo أوGitHub Copilot لإنشاء Unit Tests وIntegration Tests باستخدام Vitest وJest وReact Testing Library، وكتابة Test Cases للـAPI Endpoints والـBusiness Logic.",
            },
            {
              id: "ai-production-7",
              title: "Generate End-to-End Tests",
              url: "https://playwright.dev/",
              note: "يستخدم AI للمساعدة في كتابة Playwright Tests تحاكي رحلة المستخدم من تسجيل الحساب إلى تنفيذ العمليات داخل التطبيق، والتحقق من تكامل Frontend وBackend وDatabase.",
            },
            {
              id: "ai-production-8",
              title: "Refactor Full Stack Code",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوClaude Code لتحسين Code Structure وتقليل Duplication وإعادة تنظيم Components وServices وAPI Layers، مع الحفاظ على Existing Behavior وتشغيل الاختبارات بعد التعديل.",
            },
            {
              id: "ai-production-9",
              title: "Generate Technical Documentation",
              url: "https://www.gitbook.com/",
              note: "يستخدم AI للمساعدة في توثيق Project Architecture وAPI Endpoints وDatabase Models وEnvironment Configuration وSetup Instructions لتسهيل عمل باقي أعضاء الفريق.",
            },
          ],
        },

        automation: {
          title: "Full Stack Development Automation",
          description:
            "ربط AI مع Development Tools وAPIs وCI/CD Pipelines لأتمتة المهام المتكررة في دورة تطوير التطبيق.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Pull Request Reviews",
              url: "https://www.coderabbit.ai/",
              note: "يستخدم CodeRabbit لمراجعة Pull Requests تلقائيًا وتحليل Bugs وSecurity Issues وCode Quality ومشكلات Maintainability، ثم يراجع المطور الملاحظات قبل دمج التعديلات.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Development Workflows",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط GitHub وJira وSlack وAI APIs، مثل إنشاء Workflow يلتقط GitHub Issues ويحلل وصف المشكلة باستخدام OpenAI أوClaude API ثم يرسل Summary وSuggested Tasks للفريق.",
            },
            {
              id: "ai-automation-3",
              title: "Automate CI/CD Checks",
              url: "https://github.com/features/actions",
              note: "يستخدم GitHub Actions لتشغيل Automated Workflows عند Push أوPull Request، تشمل Linting وType Checking وUnit Tests وBuild Validation قبل السماح بدمج التغييرات.",
            },
            {
              id: "ai-automation-4",
              title: "Automate API Testing",
              url: "https://www.postman.com/",
              note: "يستخدم Postman Collections وNewman لتشغيل API Tests تلقائيًا بعد كل Deployment أوعند تحديث Backend، والتحقق من Status Codes وResponse Schemas وAuthentication.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Error Monitoring",
              url: "https://sentry.io/",
              note: "يربط Sentry مع Slack أوn8n لإرسال تنبيهات عند ظهور Production Errors، ويمكن استخدام OpenAI أوClaude API لتلخيص Error Reports وتصنيف المشكلات واقتراح خطوات التحقيق.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Dependency Security Checks",
              url: "https://dependabot.com/",
              note: "يستخدم Dependabot لاكتشاف تحديثات Dependencies وفتح Pull Requests، مع تشغيل npm audit وSecurity Scanning وAutomated Tests للتحقق من سلامة التحديثات قبل اعتمادها.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Documentation Updates",
              url: "https://n8n.io/",
              note: "يستخدم n8n مع GitHub API وLLM APIs لمتابعة تغييرات المشروع وتجهيز Documentation Updates وRelease Notes وChangelog Drafts، مع مراجعة المطور قبل نشرها.",
            },
          ],
        },

        appBuilder: {
          title: "AI Full Stack Application Builders",
          description:
            "استخدام AI App Builders لإنشاء تطبيقات Web متكاملة تشمل واجهات المستخدم وBackend Services وDatabase وAuthentication، ثم تطوير الكود الناتج واختباره ونشره.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build Full Stack Apps with Lovable",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لإنشاء Web Applications من وصف المشروع باللغة الطبيعية، وتوليد React وTypeScript Interfaces وربط التطبيق بـSupabase لإنشاء Database وAuthentication وBackend Integrations. يراجع المطور الكود والصلاحيات وDatabase Policies قبل الإطلاق.",
            },
            {
              id: "ai-builder-2",
              title: "Build Full Stack Apps with Bolt",
              url: "https://bolt.new/",
              note: "يستخدم Bolt.new لإنشاء وتشغيل Full Stack Web Applications من خلال Prompt، وتطوير Frontend وBackend وإدارة Dependencies ودمج خدمات مثل Supabase، ثم اختبار التطبيق وتعديل الكود داخل بيئة التطوير.",
            },
            {
              id: "ai-builder-3",
              title: "Build Applications with Replit Agent",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لتحويل فكرة التطبيق إلى Project قابل للتشغيل، وإنشاء Frontend وBackend وDatabase Integrations وAuthentication، وتنفيذ تعديلات واختبارات داخل بيئة Replit مع مراجعة Architecture وSecurity.",
            },
            {
              id: "ai-builder-4",
              title: "Generate Frontend with v0",
              url: "https://v0.app/",
              note: "يستخدم v0 لإنشاء React وNext.js Interfaces وDashboard Pages وForms وReusable Components من Prompts أوVisual References، ثم ينقل الكود إلى المشروع الأساسي لربطه بالـBackend والـDatabase.",
            },
            {
              id: "ai-builder-5",
              title: "Build Applications with Firebase Studio",
              url: "https://firebase.studio/",
              note: "يستخدم Firebase Studio لبناء Prototypes وWeb Applications بمساعدة AI، والعمل على Frontend وFirebase Services مثل Authentication وFirestore وHosting، مع مراجعة Security Rules وData Access قبل نشر التطبيق.",
            },
            {
              id: "ai-builder-6",
              title: "Build Full Stack Projects with Cursor",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor Agent للعمل داخل Codebase وإنشاء Frontend Pages وBackend APIs وDatabase Models وAuthentication Flows، وتنفيذ تغييرات عبر ملفات متعددة وتشغيل Commands وTests داخل بيئة المشروع.",
            },
            {
              id: "ai-builder-7",
              title: "Build Full Stack Projects with Claude Code",
              url: "https://www.anthropic.com/claude-code",
              note: "يستخدم Claude Code كـCoding Agent لديه وصول إلى ملفات المشروع وTerminal لتنفيذ مهام Full Stack متعددة الخطوات، مثل إنشاء Features وربط APIs وتعديل Database Schema وتشغيل Tests ومراجعة نتائج التنفيذ.",
            },
            {
              id: "ai-builder-8",
              title: "Generate UI from Figma Designs",
              url: "https://www.builder.io/",
              note: "يستخدم Builder.io Visual Copilot لتحويل Figma Designs إلى Frontend Code مبدئي، ثم يراجع المطور Components وResponsive Behavior وAccessibility ويربط الواجهات بالـBackend APIs.",
            },
            {
              id: "ai-builder-9",
              title: "Build and Deploy Full Stack Applications",
              url: "https://vercel.com/",
              note: "يستخدم Vercel لنشر Next.js وFrontend Applications وربط Git Repositories وEnvironment Variables وPreview Deployments، مع ربط Backend Services وقواعد البيانات الخارجية ومراجعة Production Logs.",
            },
            {
              id: "ai-builder-10",
              title: "Test AI-Generated Applications",
              url: "https://playwright.dev/",
              note: "يستخدم Playwright لاختبار التطبيقات التي تم إنشاؤها باستخدام AI App Builders، والتحقق من Registration وLogin وForms وAPI Requests وDatabase-Dependent User Flows قبل اعتماد التطبيق.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Full Stack Development Agent",
          description:
            "استخدام AI Coding Agent لديه صلاحية الوصول إلى ملفات المشروع وTerminal وDevelopment Tools لتنفيذ مهام Full Stack متعددة الخطوات تحت إشراف المطور.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Delegate Full Stack Feature Development",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code أوCursor Agent بتنفيذ Feature كاملة تبدأ من تحليل Requirements، ثم إنشاء React Components وBackend Endpoints وDatabase Models وربطها ببعضها، وتشغيل Tests لمراجعة التكامل.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate Full Stack Bug Fixing",
              url: "https://www.cursor.com/",
              note: "يعطي Cursor Agent وصف Bug وSteps to Reproduce، ويطلب منه تتبع المشكلة بين Frontend وBackend وDatabase، وتعديل الملفات المتأثرة وتشغيل Tests للتأكد من حل المشكلة دون التأثير على Features أخرى.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate Database & API Integration",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code بإنشاء Database Migrations وAPI Routes وControllers وربطها بالـFrontend، مع مراجعة Database Schema وAPI Contracts وError Handling قبل اعتماد التنفيذ.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate Authentication Implementation",
              url: "https://www.cursor.com/",
              note: "يكلف Cursor Agent بتنفيذ Authentication Flow يشمل Registration وLogin وPassword Reset وProtected Routes وRole Permissions، ثم يراجع Password Handling وToken Storage وAuthorization Rules.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate Full Stack Refactoring",
              url: "https://docs.github.com/en/copilot",
              note: "يستخدم GitHub Copilot Coding Agent أوClaude Code لإعادة تنظيم Frontend Components وBackend Services وShared Utilities، وتقليل Code Duplication وتحسين Maintainability مع تشغيل Regression Tests.",
            },
            {
              id: "ai-agent-single-6",
              title: "Delegate Testing & Pull Request Preparation",
              url: "https://docs.github.com/en/copilot",
              note: "يفوض GitHub Copilot Coding Agent بإنشاء أوتحديث Tests وإصلاح Test Failures وتجهيز Pull Request يحتوي على Summary للتعديلات، ثم يراجع المطور الكود والنتائج قبل Merge.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Full Stack Development Team",
          description:
            "تقسيم تطوير التطبيق بين مجموعة AI Agents متخصصة في البحث والتحليل والتنفيذ والمراجعة، مع تنسيق المهام باستخدام LangGraph أوAgent Orchestration Framework مشابه.",
          agents: {
            researchAgent: {
              title: "Full Stack Research Agent",
              description:
                "مسؤول عن البحث في متطلبات التطبيق والتقنيات والوثائق الرسمية وتجهيز المعلومات اللازمة لباقي الـAgents.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research Application Requirements",
                  url: "https://www.perplexity.ai/",
                  note: "يستخدم Perplexity وWeb Search Tools للبحث عن متطلبات Feature المطلوبة، ومراجعة Documentation الخاصة بـReact وNode.js وDatabases وThird-Party APIs، ثم يجهز Research Report بمصادر موثوقة.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Technology Stack",
                  url: "https://chatgpt.com/",
                  note: "يحلل الاختيارات التقنية المتاحة ويقارن Frontend Frameworks وBackend Frameworks وDatabase Solutions وHosting Platforms، ثم يقدم توصيات مبنية على متطلبات المشروع والقيود التقنية.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Integration Requirements",
                  url: "https://www.postman.com/",
                  note: "يبحث عن Third-Party API Documentation وAuthentication Requirements وRate Limits وIntegration Methods، ويجهز ملخصًا للـAnalysis Agent لتقييم إمكانية التكامل.",
                },
              ],
            },

            analysisAgent: {
              title: "Full Stack Analysis Agent",
              description:
                "مسؤول عن تحليل Architecture والكود الحالي وتحويل نتائج البحث إلى خطة تنفيذ تقنية واضحة.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Full Stack Architecture",
                  url: "https://www.cursor.com/",
                  note: "يفحص Project Structure وFrontend Components وBackend Services وDatabase Relationships، ويحدد الملفات والطبقات التي تحتاج إلى تعديل لتنفيذ Feature جديدة.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Design Database & API Contracts",
                  url: "https://swagger.io/specification/",
                  note: "يحدد Database Schema وRelationships وAPI Endpoints وRequest/Response Schemas وValidation Rules، ويجهز Technical Implementation Plan متوافقة بين Frontend وBackend.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Identify Technical Risks",
                  url: "https://owasp.org/",
                  note: "يحلل Security Risks وPerformance Bottlenecks وIntegration Dependencies وPotential Breaking Changes، ويحدد الاختبارات المطلوبة قبل وبعد التنفيذ.",
                },
              ],
            },

            executionAgent: {
              title: "Full Stack Execution Agent",
              description:
                "مسؤول عن تنفيذ المهام البرمجية داخل Frontend وBackend وDatabase وتشغيل الاختبارات المطلوبة.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Execute Frontend Development",
                  url: "https://www.anthropic.com/claude-code",
                  note: "يستخدم Claude Code أوCursor Agent لإنشاء React Components وPages وForms وState Management وربط الواجهات بالـAPI Contracts التي جهزها Analysis Agent.",
                },
                {
                  id: "multi-execution-2",
                  title: "Execute Backend Development",
                  url: "https://www.cursor.com/",
                  note: "ينفذ Backend Routes وControllers وServices وMiddleware وBusiness Logic باستخدام Node.js وExpress.js أوNestJS، وفقًا لخطة التنفيذ والـAPI Contracts المعتمدة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Execute Database Integration",
                  url: "https://www.prisma.io/docs",
                  note: "ينشئ Database Models وMigrations وQueries وRelationships باستخدام Prisma أوDatabase Tools المناسبة، ثم يربطها بالـBackend Services ويتحقق من سلامة البيانات.",
                },
                {
                  id: "multi-execution-4",
                  title: "Execute Full Stack Testing",
                  url: "https://playwright.dev/",
                  note: "يشغل Unit وIntegration وEnd-to-End Tests باستخدام Vitest وJest وPlaywright، ويعالج Test Failures ويرفع تقارير بنتائج التنفيذ إلى Supervisor Agent.",
                },
              ],
            },

            supervisorAgent: {
              title: "Full Stack Supervisor Agent",
              description:
                "مسؤول عن تنسيق مخرجات الـAgents ومراجعة جودة التنفيذ والتأكد من توافق التطبيق مع المتطلبات قبل تسليمه للمطور.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Multi-Agent Tasks",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنسيق انتقال المهام بين Research وAnalysis وExecution Agents، ومتابعة حالة كل مهمة وتمرير النتائج المطلوبة للـAgent التالي وفق Workflow محدد.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review Full Stack Implementation",
                  url: "https://www.coderabbit.ai/",
                  note: "يراجع مخرجات Execution Agent باستخدام CodeRabbit وAutomated Checks، ويتحقق من توافق Frontend وBackend وDatabase مع Architecture وRequirements المعتمدة.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Validate Application Quality",
                  url: "https://www.sonarsource.com/products/sonarqube/",
                  note: "يتحقق من Test Results وCode Quality وSecurity Findings وPerformance Checks، ويطلب إعادة تنفيذ المهام التي لا تحقق معايير الجودة المحددة.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final Delivery Report",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يجمع نتائج التنفيذ والاختبارات والمشكلات المتبقية في Delivery Report يوضح Features المنجزة والملفات المتغيرة وAPI Changes وDatabase Migrations والمخاطر التي تحتاج إلى مراجعة بشرية.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Full Stack Developer
     * ----------------------------------------------------- */

    skills: [
      "Full Stack Development Fundamentals",
      "Software Engineering Fundamentals",
      "Web Development",
      "Frontend Development",
      "Backend Development",
      "Client-Server Architecture",
      "Three-Tier Architecture",
      "MVC Architecture",
      "REST Architecture",
      "Monolithic Architecture",
      "Microservices Architecture",

      /* Frontend Fundamentals */

      "HTML5",
      "Semantic HTML",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "ES6+",
      "DOM Manipulation",
      "BOM",
      "Event Handling",
      "Responsive Web Design",
      "Mobile-First Design",
      "CSS Flexbox",
      "CSS Grid",
      "CSS Animations",
      "CSS Variables",
      "Sass / SCSS",
      "Bootstrap",
      "Tailwind CSS",
      "CSS Modules",
      "Accessibility (WCAG)",
      "ARIA Attributes",
      "SEO Fundamentals",
      "UI Implementation",
      "UI/UX Fundamentals",
      "Figma to Code",

      /* Frontend Frameworks */

      "React.js",
      "React DOM",
      "React Components",
      "Functional Components",
      "Component Composition",
      "Reusable Components",
      "Props & State",
      "React Hooks",
      "Custom Hooks",
      "useState",
      "useEffect",
      "useContext",
      "useReducer",
      "useMemo",
      "useCallback",
      "React Context API",
      "React Router",
      "Next.js",
      "Next.js App Router",
      "Server Components",
      "Client Components",
      "Server-Side Rendering (SSR)",
      "Static Site Generation (SSG)",
      "Vue.js",
      "Angular",
      "Svelte",
      "Vite",
      "Webpack",

      /* Frontend State Management */

      "State Management",
      "Global State Management",
      "Local State Management",
      "Redux Toolkit",
      "Redux",
      "Zustand",
      "Jotai",
      "TanStack Query",
      "React Query",
      "SWR",
      "Server State Management",
      "Client State Management",

      /* Backend Programming */

      "Backend Development Fundamentals",
      "Server-Side Programming",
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
      "Go",
      "Ruby",
      "Ruby on Rails",
      "Object-Oriented Programming (OOP)",
      "Functional Programming",
      "Data Structures",
      "Algorithms",
      "Asynchronous Programming",
      "Event Loop",
      "Error Handling",
      "Middleware",
      "Dependency Injection",
      "Environment Variables",
      "Configuration Management",

      /* API Development */

      "API Development",
      "RESTful APIs",
      "GraphQL",
      "SOAP APIs",
      "WebSockets",
      "Real-Time Applications",
      "API Integration",
      "API Design",
      "API Documentation",
      "API Versioning",
      "API Testing",
      "HTTP Protocol",
      "HTTPS",
      "HTTP Methods",
      "HTTP Status Codes",
      "Request & Response Handling",
      "JSON",
      "XML",
      "Fetch API",
      "Axios",
      "Webhooks",
      "Server-Sent Events (SSE)",
      "OpenAPI Specification",
      "Swagger",

      /* Database Development */

      "Database Fundamentals",
      "Relational Databases",
      "NoSQL Databases",
      "SQL",
      "PostgreSQL",
      "MySQL",
      "Microsoft SQL Server",
      "SQLite",
      "MongoDB",
      "Redis",
      "Database Design",
      "Database Architecture",
      "Database Modeling",
      "Entity Relationship Diagrams",
      "Database Normalization",
      "Primary Keys",
      "Foreign Keys",
      "Database Relationships",
      "Database Indexing",
      "Database Transactions",
      "ACID Properties",
      "Query Optimization",
      "Database Migrations",
      "Database Backup & Recovery",
      "Stored Procedures",
      "Database Security",
      "Prisma ORM",
      "Sequelize ORM",
      "TypeORM",
      "Mongoose",
      "Entity Framework Core",
      "SQLAlchemy",
      "Object Relational Mapping (ORM)",

      /* Authentication & Security */

      "Authentication",
      "Authorization",
      "JWT Authentication",
      "Session-Based Authentication",
      "OAuth 2.0",
      "OpenID Connect",
      "Single Sign-On (SSO)",
      "Role-Based Access Control (RBAC)",
      "Permission Management",
      "Password Hashing",
      "Bcrypt",
      "Argon2",
      "Multi-Factor Authentication (MFA)",
      "Cookie Management",
      "CORS",
      "CSRF Prevention",
      "XSS Prevention",
      "SQL Injection Prevention",
      "Input Validation",
      "Data Sanitization",
      "Rate Limiting",
      "OWASP Top 10",
      "Web Application Security",
      "API Security",
      "Secure Coding Practices",

      /* Testing & Quality Assurance */

      "Software Testing",
      "Unit Testing",
      "Integration Testing",
      "Functional Testing",
      "End-to-End Testing",
      "API Testing",
      "Performance Testing",
      "Load Testing",
      "Stress Testing",
      "Test-Driven Development (TDD)",
      "Behavior-Driven Development (BDD)",
      "Jest",
      "Vitest",
      "Mocha",
      "Chai",
      "Supertest",
      "Playwright",
      "Cypress",
      "Selenium",
      "Postman Testing",
      "Test Automation",
      "Code Coverage",
      "Debugging",
      "Error Tracking",

      /* Version Control & Collaboration */

      "Git",
      "GitHub",
      "GitLab",
      "Bitbucket",
      "Version Control",
      "Git Branching",
      "Merge Conflicts",
      "Pull Requests",
      "Code Reviews",
      "Collaborative Development",
      "Monorepos",
      "Package Management",
      "NPM",
      "Yarn",
      "PNPM",
      "Semantic Versioning",

      /* DevOps & Deployment */

      "DevOps Fundamentals",
      "Linux Fundamentals",
      "Linux Commands",
      "Shell Scripting",
      "Bash",
      "Command Line Interface",
      "Docker",
      "Docker Compose",
      "Containerization",
      "Kubernetes",
      "Container Orchestration",
      "CI/CD",
      "Continuous Integration",
      "Continuous Delivery",
      "GitHub Actions",
      "GitLab CI/CD",
      "Jenkins",
      "Build Automation",
      "Deployment Automation",
      "Nginx",
      "Apache",
      "Reverse Proxy",
      "Web Server Configuration",
      "Server Administration",
      "Cloud Computing",
      "AWS",
      "Microsoft Azure",
      "Google Cloud Platform",
      "Cloudflare",
      "Vercel",
      "Netlify",
      "Render",
      "Railway",
      "Application Deployment",
      "Production Environments",
      "Environment Configuration",

      /* Performance & Monitoring */

      "Frontend Performance Optimization",
      "Backend Performance Optimization",
      "Database Performance Optimization",
      "Caching Strategies",
      "Redis Caching",
      "Browser Caching",
      "CDN",
      "Load Balancing",
      "Horizontal Scaling",
      "Vertical Scaling",
      "Code Splitting",
      "Lazy Loading",
      "Bundle Optimization",
      "Image Optimization",
      "Core Web Vitals",
      "Application Monitoring",
      "Logging",
      "Metrics & Monitoring",
      "Application Performance Monitoring (APM)",
      "Sentry",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",

      /* Architecture & Advanced Engineering */

      "Software Architecture",
      "System Design",
      "Scalable Applications",
      "Distributed Systems Fundamentals",
      "Microservices",
      "Service-Oriented Architecture",
      "Event-Driven Architecture",
      "Message Queues",
      "RabbitMQ",
      "Apache Kafka",
      "Background Jobs",
      "Task Scheduling",
      "Concurrency",
      "Database Replication",
      "Database Sharding",
      "API Gateway",
      "Design Patterns",
      "SOLID Principles",
      "Clean Code",
      "Clean Architecture",
      "Domain-Driven Design",
      "Separation of Concerns",
      "Technical Debt Management",
      "Technical Documentation",

      /* Professional Skills */

      "Problem Solving",
      "Analytical Thinking",
      "Troubleshooting",
      "Critical Thinking",
      "Agile Methodology",
      "Scrum",
      "Sprint Planning",
      "Task Estimation",
      "Time Management",
      "Team Collaboration",
      "Cross-Functional Communication",
      "Technical Communication",
      "Code Documentation",
      "Mentoring",
      "Continuous Learning",
      "Software Maintenance",
      "Production Support",
      "Full Stack Application Development",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Full Stack Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير البرمجيات / تطوير Full Stack",

      level: "الدور الوظيفي",

      title: "Full Stack Developer",

      arabicTitle: "مطور برمجيات متكامل",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء اللازمة لتصميم وتطوير وبناء تطبيقات ويب متكاملة باستخدام تقنيات Frontend وBackend وقواعد البيانات. يغطي الملف JavaScript وTypeScript وReact وNode.js وExpress وNext.js وREST APIs وDatabases وCloud Deployment، مع التركيز على بناء تطبيقات آمنة وقابلة للتوسع والصيانة.",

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
        "يقوم Full Stack Developer بتصميم وتطوير وصيانة تطبيقات الويب بشكل متكامل، بداية من واجهات المستخدم Frontend وحتى الخوادم وقواعد البيانات Backend. يتولى بناء واجهات تفاعلية باستخدام HTML وCSS وJavaScript وTypeScript وReact أو Next.js، وإنشاء الخوادم والتعامل مع Business Logic باستخدام Node.js وExpress أو تقنيات Backend أخرى. كما يعمل على تصميم قواعد البيانات وإدارة البيانات باستخدام PostgreSQL وMySQL وMongoDB، وإنشاء REST APIs وGraphQL والتكامل مع الخدمات الخارجية. ويتولى تنفيذ Authentication وAuthorization وإدارة Sessions وحماية التطبيقات وتحسين الأداء وكتابة الاختبارات وإصلاح الأخطاء. ويشارك أيضًا في إدارة Git وCI/CD ونشر التطبيقات على Cloud Platforms ومراقبة Production Applications بالتعاون مع UI/UX Designers وBackend Developers وFrontend Developers وQA Engineers وDevOps Engineers.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير تطبيقات ويب متكاملة باستخدام Frontend وBackend Technologies",

        "إتقان HTML5 وCSS3 وJavaScript وTypeScript",

        "تطوير واجهات المستخدم باستخدام React.js وNext.js",

        "إنشاء Functional Components وReusable Components",

        "إدارة Props وState وReact Hooks",

        "إدارة Application State باستخدام Redux Toolkit وContext API وZustand",

        "تصميم Responsive Web Interfaces باستخدام CSS وTailwind CSS وBootstrap",

        "تحويل تصميمات Figma إلى صفحات ويب تفاعلية",

        "تطوير Backend Applications باستخدام Node.js",

        "إنشاء Web Servers باستخدام Express.js",

        "فهم Backend Architecture وApplication Structure",

        "تطوير RESTful APIs وتصميم API Endpoints",

        "التعامل مع GraphQL وAPI Integration",

        "تنفيذ CRUD Operations لإدارة البيانات",

        "تصميم Database Schema وData Models",

        "إدارة قواعد البيانات العلائقية باستخدام PostgreSQL وMySQL",

        "التعامل مع NoSQL Databases باستخدام MongoDB",

        "استخدام ORMs وODMs مثل Prisma وSequelize وMongoose",

        "كتابة SQL Queries وDatabase Relationships",

        "تنفيذ Authentication وAuthorization",

        "إدارة JWT وOAuth 2.0 وSession Management",

        "تطبيق Role-Based Access Control (RBAC)",

        "تشفير كلمات المرور باستخدام bcrypt وArgon2",

        "التحقق من المدخلات باستخدام Zod وJoi وExpress Validator",

        "تطبيق Web Security وOWASP Best Practices",

        "حماية التطبيقات من XSS وCSRF وSQL Injection",

        "إدارة Environment Variables وApplication Configuration",

        "التعامل مع File Uploads وCloud Storage",

        "إنشاء Real-Time Applications باستخدام WebSockets وSocket.IO",

        "تنفيذ Background Jobs وScheduled Tasks",

        "إدارة Caching باستخدام Redis",

        "تحسين Database Queries وDatabase Performance",

        "تحسين Frontend Performance وBackend Performance",

        "استخدام Server-Side Rendering (SSR) وStatic Site Generation (SSG)",

        "فهم Next.js App Router وServer Components وClient Components",

        "كتابة Unit Tests وIntegration Tests وEnd-to-End Tests",

        "استخدام Jest وVitest وSupertest وPlaywright",

        "إدارة Git وGitHub وGit Branching وPull Requests",

        "تنظيم Code Reviews وTeam Collaboration",

        "استخدام Docker وContainerization",

        "إدارة Docker Compose وDevelopment Environments",

        "فهم CI/CD Pipelines وAutomated Deployment",

        "نشر التطبيقات باستخدام Vercel وNetlify وRender وAWS",

        "التعامل مع Linux وCommand Line وServer Configuration",

        "إدارة Cloud Services وCloud Infrastructure",

        "مراقبة التطبيقات باستخدام Logging وMonitoring Tools",

        "استخدام Sentry وApplication Performance Monitoring",

        "فهم Software Architecture وDesign Patterns",

        "تطبيق Clean Code وSOLID Principles",

        "تصميم Modular Architecture وScalable Applications",

        "فهم Microservices Architecture وMonolithic Architecture",

        "كتابة Technical Documentation وAPI Documentation",

        "استخدام Swagger وOpenAPI لتوثيق APIs",

        "تطبيق Agile وScrum وإدارة المهام باستخدام Jira",

        "التعاون مع UI/UX Designers وQA Engineers وDevOps Teams",

        "تحليل المشكلات التقنية وتنفيذ Debugging وTroubleshooting",

        "إدارة Technical Debt وتنفيذ Refactoring",

        "بناء Production-Ready Applications",

        "تطوير تطبيقات آمنة وقابلة للتوسع والصيانة",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. تغطي المكتبة Frontend Development وBackend Development وDatabase Management وAPI Development وAuthentication وWeb Security وTesting وDevOps وCloud Deployment وSoftware Architecture. كما تشمل تقنيات React وNext.js وNode.js وExpress وTypeScript وPostgreSQL وMongoDB وDocker وAWS. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Full Stack Development وFrontend Development وBackend Development وJavaScript وTypeScript وReact وNode.js وDatabases وDevOps وCloud Computing.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Full Stack Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور Full Stack حسب مستوى الخبرة، بداية من تطوير واجهات المستخدم وإنشاء APIs والتعامل مع قواعد البيانات وحتى تصميم Software Architecture وتحسين الأداء وحل Production Issues وإدارة عمليات Deployment وقيادة القرارات التقنية.",

      junior: "Junior Full Stack Developer",

      senior: "Senior Full Stack Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة البرمجية والمهارات التقنية والأدوات والمشروعات التطبيقية والمشكلات التقنية ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد، لتغطية دورة تطوير تطبيقات الويب بالكامل من Frontend إلى Backend وقواعد البيانات وحتى Deployment.",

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

      crumb: "Software Development / Full Stack Development",

      level: "ROLE PROFILE",

      title: "Full Stack Developer",

      arabicTitle: "Full Stack Software Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and performance metrics for designing, developing, testing, and maintaining complete web applications across frontend, backend, and database layers. It covers JavaScript, TypeScript, React, Node.js, Express, Next.js, REST APIs, databases, and cloud deployment, with a focus on building secure, scalable, maintainable, and production-ready applications.",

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
        "A Full Stack Developer designs, develops, and maintains complete web applications across frontend and backend systems. The role involves building interactive user interfaces using HTML, CSS, JavaScript, TypeScript, React, and Next.js, while developing server-side applications and business logic using Node.js, Express, and other backend technologies. Full Stack Developers design database schemas, manage relational and NoSQL databases, build RESTful APIs and GraphQL services, and integrate external services. They implement authentication, authorization, session management, and application security. They are also responsible for writing automated tests, debugging application issues, optimizing frontend and backend performance, managing version control, configuring deployment pipelines, and deploying applications to cloud platforms. Collaboration with UI/UX Designers, QA Engineers, DevOps Engineers, and other developers is essential to delivering reliable, secure, and scalable software products.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Full Stack web application development across frontend and backend technologies",

        "HTML5, CSS3, JavaScript, and TypeScript fundamentals",

        "Frontend development using React.js and Next.js",

        "Functional components and reusable UI components",

        "Props, State, and React Hooks management",

        "Application state management using Redux Toolkit, Context API, and Zustand",

        "Responsive web design using CSS, Tailwind CSS, and Bootstrap",

        "Figma to frontend implementation",

        "Backend application development using Node.js",

        "Web server development using Express.js",

        "Backend architecture and application structure",

        "RESTful API development and endpoint design",

        "GraphQL development and API integration",

        "CRUD operations and data management",

        "Database schema design and data modeling",

        "Relational database management using PostgreSQL and MySQL",

        "NoSQL database development using MongoDB",

        "ORM and ODM tools including Prisma, Sequelize, and Mongoose",

        "SQL queries and database relationships",

        "Authentication and authorization implementation",

        "JWT, OAuth 2.0, and session management",

        "Role-Based Access Control (RBAC)",

        "Password hashing using bcrypt and Argon2",

        "Input validation using Zod, Joi, and Express Validator",

        "Web application security and OWASP best practices",

        "XSS, CSRF, and SQL Injection prevention",

        "Environment variables and application configuration",

        "File uploads and cloud storage integration",

        "Real-time application development using WebSockets and Socket.IO",

        "Background jobs and scheduled tasks",

        "Caching strategies using Redis",

        "Database query optimization and performance tuning",

        "Frontend and backend performance optimization",

        "Server-Side Rendering (SSR) and Static Site Generation (SSG)",

        "Next.js App Router, Server Components, and Client Components",

        "Unit testing, integration testing, and end-to-end testing",

        "Automated testing using Jest, Vitest, Supertest, and Playwright",

        "Version control using Git and GitHub",

        "Git branching, pull requests, and code reviews",

        "Docker and containerization fundamentals",

        "Docker Compose and development environment management",

        "CI/CD pipelines and automated deployment",

        "Application deployment using Vercel, Netlify, Render, and AWS",

        "Linux fundamentals, command line, and server configuration",

        "Cloud services and cloud infrastructure management",

        "Application monitoring using logging and monitoring tools",

        "Sentry and application performance monitoring (APM)",

        "Software architecture and design patterns",

        "Clean code principles and SOLID principles",

        "Modular architecture and scalable application design",

        "Microservices architecture and monolithic architecture",

        "Technical documentation and API documentation",

        "Swagger and OpenAPI for API documentation",

        "Agile methodology, Scrum, and task management using Jira",

        "Collaboration with UI/UX Designers, QA Engineers, and DevOps teams",

        "Debugging, troubleshooting, and problem-solving skills",

        "Technical debt management and code refactoring",

        "Building production-ready applications",

        "Developing secure, scalable, maintainable, and production-ready software",
      ],

      /* Organization */

      organize: "How is the library organized?",

      organizeText:
        "The role profile library is organized into visual sources, knowledge references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples for different experience levels. It covers frontend development, backend development, database management, API development, authentication and security, testing and quality assurance, DevOps and cloud deployment, software architecture, and professional skills. The library includes technologies such as React, Next.js, Node.js, Express, TypeScript, PostgreSQL, MongoDB, Docker, and AWS. All data is structured within a standalone JavaScript file for easy access and expansion.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering Full-Stack Development, JavaScript, TypeScript, Frontend Architecture, State Management, and Next.js.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Full-Stack Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a Full-Stack Developer at different experience levels, from component development and API integration to frontend architecture, performance optimization, and technical leadership.",

      junior: "Junior Full-Stack Developer",

      senior: "Senior Full-Stack Developer",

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
      "[Full Stack Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-full-stack-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Full Stack Developer] Failed to register profile.");

    return;
  }

  console.info("[Full Stack Developer] Profile registered successfully.");
})();
