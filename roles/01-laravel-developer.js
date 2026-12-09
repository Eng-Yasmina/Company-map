(() => {
  "use strict";

  /* =========================================================
   * 1. Laravel Developer DATA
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
          title: "Laravel",
          url: "https://www.youtube.com/@LaravelPHP",
          note: "القناة الرسمية لإطار Laravel وشروحات ومؤتمرات ومميزات الإصدارات الجديدة وأفضل ممارسات التطوير.",
        },
        {
          id: "source-yt-2",
          title: "Laravel Daily",
          url: "https://www.youtube.com/@LaravelDaily",
          note: "شروحات عملية ومتقدمة في Laravel وEloquent ORM وDatabase وLivewire وبناء تطبيقات حقيقية.",
        },
        {
          id: "source-yt-3",
          title: "Code With Dary",
          url: "https://www.youtube.com/@CodeWithDary",
          note: "دروس عملية في PHP وLaravel وMySQL وبناء تطبيقات Backend ومشروعات متكاملة.",
        },
        {
          id: "source-yt-4",
          title: "Traversy Media",
          url: "https://www.youtube.com/@TraversyMedia",
          note: "دورات في PHP وLaravel وMySQL وREST APIs وBackend Development وتطوير تطبيقات الويب.",
        },
        {
          id: "source-yt-5",
          title: "Program With Gio",
          url: "https://www.youtube.com/@ProgramWithGio",
          note: "تعلم PHP بشكل متقدم وفهم OOP وComposer وDesign Patterns ومفاهيم Backend Development.",
        },
        {
          id: "source-yt-6",
          title: "The Net Ninja",
          url: "https://www.youtube.com/@NetNinja",
          note: "دروس منظمة في PHP وMySQL وJavaScript وAPIs ومفاهيم تطوير تطبيقات الويب.",
        },
        {
          id: "source-yt-7",
          title: "freeCodeCamp",
          url: "https://www.youtube.com/@freecodecamp",
          note: "دورات طويلة ومجانية في PHP وLaravel وSQL وDatabases وBackend Development.",
        },
        {
          id: "source-yt-8",
          title: "Codecourse",
          url: "https://www.youtube.com/@codecourse",
          note: "شروحات متخصصة في PHP وLaravel وAuthentication وDatabase وBuilding Web Applications.",
        },
        {
          id: "source-yt-9",
          title: "PHP Annotated",
          url: "https://www.youtube.com/@JetBrainsTV",
          note: "محتوى تقني حول PHP وأدوات التطوير وأفضل الممارسات والميزات الحديثة في اللغة.",
        },
        {
          id: "source-yt-10",
          title: "The Laravel Podcast",
          url: "https://laravelpodcast.com/",
          note: "مناقشات وتجارب مطوري Laravel حول بناء التطبيقات وهندسة البرمجيات وأدوات النظام البيئي.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Laravel",
          url: "https://www.facebook.com/laravelphp",
          note: "متابعة أخبار Laravel والإصدارات الجديدة والمميزات والمصادر الرسمية.",
        },
        {
          id: "source-fb-2",
          title: "PHP",
          url: "https://www.facebook.com/php",
          note: "متابعة أخبار لغة PHP والمكتبات والتحديثات والممارسات البرمجية.",
        },
        {
          id: "source-fb-3",
          title: "Laracasts",
          url: "https://www.facebook.com/laracasts",
          note: "مصادر ودروس تعليمية متخصصة في Laravel وPHP وتطوير تطبيقات Backend.",
        },
        {
          id: "source-fb-4",
          title: "DigitalOcean",
          url: "https://www.facebook.com/DigitalOcean",
          note: "مقالات وشروحات حول Linux وServers وDeployment وCloud Hosting.",
        },
        {
          id: "source-fb-5",
          title: "MySQL",
          url: "https://www.facebook.com/mysql",
          note: "متابعة أخبار قواعد البيانات وإدارة البيانات وتحسين استعلامات SQL.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Laravel",
          url: "https://www.instagram.com/laravelphp/",
          note: "متابعة أخبار Laravel والمميزات الجديدة والمجتمع الرسمي للإطار.",
        },
        {
          id: "source-ig-2",
          title: "Laracasts",
          url: "https://www.instagram.com/laracasts/",
          note: "محتوى تعليمي ونصائح في Laravel وPHP وSoftware Development.",
        },
        {
          id: "source-ig-3",
          title: "PHP",
          url: "https://www.instagram.com/php.net/",
          note: "محتوى متعلق بلغة PHP وأخبارها واستخداماتها في Backend Development.",
        },
        {
          id: "source-ig-4",
          title: "freeCodeCamp",
          url: "https://www.instagram.com/freecodecamp/",
          note: "نصائح ومصادر تعليمية في البرمجة وتطوير الويب وقواعد البيانات.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "Laravel",
          url: "https://www.tiktok.com/@laravelphp",
          note: "محتوى قصير حول Laravel ومميزاته وأخبار النظام البيئي.",
        },
        {
          id: "source-tt-2",
          title: "Laracasts",
          url: "https://www.tiktok.com/@laracasts",
          note: "نصائح ومقاطع تعليمية حول Laravel وPHP وتطوير التطبيقات.",
        },
        {
          id: "source-tt-3",
          title: "freeCodeCamp",
          url: "https://www.tiktok.com/@freecodecamp",
          note: "مفاهيم برمجية ومعلومات سريعة حول Backend Development وProgramming.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Laravel Official Community",
          url: "https://laravel.com/community",
          note: "المجتمع الرسمي لإطار Laravel ومصادر التواصل والمناقشات والأحداث.",
        },
        {
          id: "source-community-2",
          title: "Laracasts Community",
          url: "https://laracasts.com/discuss",
          note: "مجتمع متخصص في مناقشة مشكلات Laravel وPHP ومشاركة الحلول والمشروعات.",
        },
        {
          id: "source-community-3",
          title: "Laravel News",
          url: "https://laravel-news.com/",
          note: "متابعة آخر أخبار Laravel والحزم الجديدة والمقالات والشروحات التقنية.",
        },
        {
          id: "source-community-4",
          title: "Reddit Laravel",
          url: "https://www.reddit.com/r/laravel/",
          note: "مناقشات وتجارب عملية حول Laravel ومشكلاته وأفضل ممارسات تطوير التطبيقات.",
        },
        {
          id: "source-community-5",
          title: "Reddit PHP",
          url: "https://www.reddit.com/r/PHP/",
          note: "مجتمع لمناقشة PHP ومكتباتها وأطر العمل ومفاهيم البرمجة.",
        },
        {
          id: "source-community-6",
          title: "PHP FIG",
          url: "https://www.php-fig.org/",
          note: "معايير PHP الرسمية مثل PSR وتنظيم الكود والتوافق بين المكتبات.",
        },
        {
          id: "source-community-7",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/questions/tagged/laravel",
          note: "البحث عن حلول لمشكلات Laravel وEloquent وPHP وMySQL وأخطاء التطبيقات.",
        },
        {
          id: "source-community-8",
          title: "Dev.to Laravel",
          url: "https://dev.to/t/laravel",
          note: "مقالات وتجارب تقنية ومناقشات حول Laravel وBackend Development.",
        },
        {
          id: "source-community-9",
          title: "GitHub Laravel",
          url: "https://github.com/laravel",
          note: "متابعة مستودعات Laravel الرسمية والمساهمة في تطوير المشاريع مفتوحة المصدر.",
        },
        {
          id: "source-community-10",
          title: "PHP Community",
          url: "https://www.php.net/community.php",
          note: "مصادر ومجتمعات PHP الرسمية للتواصل ومتابعة أخبار اللغة وتطويرها.",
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
        title: "PHP Fundamentals",
        url: "https://www.php.net/manual/en/",
        note: "تعلم Variables وData Types وOperators وConditions وLoops وFunctions وArrays وStrings.",
      },
      {
        id: "knowledge-2",
        title: "Modern PHP 8+",
        url: "https://www.php.net/releases/",
        note: "فهم Named Arguments وMatch Expressions وEnums وAttributes وConstructor Property Promotion وReadonly Properties.",
      },
      {
        id: "knowledge-3",
        title: "PHP Object-Oriented Programming",
        url: "https://www.php.net/manual/en/language.oop5.php",
        note: "فهم Classes وObjects وInheritance وEncapsulation وAbstraction وPolymorphism.",
      },
      {
        id: "knowledge-4",
        title: "PHP Interfaces & Traits",
        url: "https://www.php.net/manual/en/language.oop5.interfaces.php",
        note: "فهم Interfaces وTraits وAbstract Classes وإعادة استخدام الكود وتنظيم العلاقات بين الكلاسات.",
      },
      {
        id: "knowledge-5",
        title: "SOLID Principles",
        url: "https://en.wikipedia.org/wiki/SOLID",
        note: "فهم Single Responsibility وOpen/Closed وLiskov Substitution وInterface Segregation وDependency Inversion.",
      },
      {
        id: "knowledge-6",
        title: "PHP Namespaces & Autoloading",
        url: "https://www.php.net/manual/en/language.namespaces.php",
        note: "تنظيم الكلاسات باستخدام Namespaces وفهم Autoloading ومنع تعارض أسماء الكلاسات.",
      },
      {
        id: "knowledge-7",
        title: "Composer Dependency Management",
        url: "https://getcomposer.org/doc/",
        note: "إدارة مكتبات PHP باستخدام Composer وفهم composer.json وcomposer.lock وAutoloading.",
      },
      {
        id: "knowledge-8",
        title: "PHP PSR Standards",
        url: "https://www.php-fig.org/psr/",
        note: "فهم معايير PHP-FIG مثل PSR-4 وPSR-12 وPSR-3 وPSR-7 لتنظيم الكود وتوحيد أسلوب التطوير.",
      },
      {
        id: "knowledge-9",
        title: "PHP Error & Exception Handling",
        url: "https://www.php.net/manual/en/language.exceptions.php",
        note: "التعامل مع Errors وExceptions باستخدام Try وCatch وFinally وإنشاء Custom Exceptions.",
      },
      {
        id: "knowledge-10",
        title: "PHP Security Fundamentals",
        url: "https://www.php.net/manual/en/security.php",
        note: "فهم تأمين تطبيقات PHP والتعامل الآمن مع المدخلات والجلسات وكلمات المرور والملفات.",
      },
      {
        id: "knowledge-11",
        title: "Backend Development Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side",
        note: "فهم Client وServer وHTTP Requests وResponses وBackend Architecture ودورة حياة تطبيقات الويب.",
      },
      {
        id: "knowledge-12",
        title: "Laravel Fundamentals",
        url: "https://laravel.com/docs",
        note: "فهم Laravel Architecture وMVC وRouting وControllers وModels وViews وMiddleware.",
      },
      {
        id: "knowledge-13",
        title: "Laravel Installation & Configuration",
        url: "https://laravel.com/docs/installation",
        note: "إنشاء مشاريع Laravel وتجهيز بيئة التطوير وإعداد PHP Extensions وEnvironment Variables.",
      },
      {
        id: "knowledge-14",
        title: "Laravel Application Structure",
        url: "https://laravel.com/docs/structure",
        note: "فهم مجلدات Laravel وتنظيم ملفات App وBootstrap وConfig وDatabase وRoutes وResources.",
      },
      {
        id: "knowledge-15",
        title: "Laravel Request Lifecycle",
        url: "https://laravel.com/docs/lifecycle",
        note: "فهم استقبال HTTP Requests وBootstrap Application وتنفيذ Middleware وRouting وإرجاع Responses.",
      },
      {
        id: "knowledge-16",
        title: "Laravel Routing",
        url: "https://laravel.com/docs/routing",
        note: "إنشاء Routes وفهم Route Parameters وNamed Routes وRoute Groups وResource Routes وRoute Model Binding.",
      },
      {
        id: "knowledge-17",
        title: "Laravel Controllers",
        url: "https://laravel.com/docs/controllers",
        note: "تنظيم منطق التطبيق باستخدام Controllers وResource Controllers وSingle Action Controllers.",
      },
      {
        id: "knowledge-18",
        title: "Laravel Middleware",
        url: "https://laravel.com/docs/middleware",
        note: "التحكم في HTTP Requests باستخدام Middleware وتنفيذ Authentication وAuthorization وRequest Filtering.",
      },
      {
        id: "knowledge-19",
        title: "Laravel Requests & Responses",
        url: "https://laravel.com/docs/requests",
        note: "التعامل مع HTTP Requests وHeaders وCookies وInput وJSON Responses وRedirects.",
      },
      {
        id: "knowledge-20",
        title: "Laravel Blade Templating",
        url: "https://laravel.com/docs/blade",
        note: "إنشاء واجهات ديناميكية باستخدام Blade Templates وLayouts وComponents وDirectives.",
      },
      {
        id: "knowledge-21",
        title: "Laravel Service Container",
        url: "https://laravel.com/docs/container",
        note: "فهم Dependency Injection وService Container وإدارة اعتماديات التطبيق وربط الخدمات.",
      },
      {
        id: "knowledge-22",
        title: "Laravel Service Providers",
        url: "https://laravel.com/docs/providers",
        note: "فهم Service Providers وطريقة تسجيل الخدمات وإعداد التطبيق وتنفيذ Bootstrap Logic.",
      },
      {
        id: "knowledge-23",
        title: "Laravel Facades",
        url: "https://laravel.com/docs/facades",
        note: "فهم Facades واستخدام خدمات Laravel من خلال واجهات موحدة مع فهم آلية عملها.",
      },
      {
        id: "knowledge-24",
        title: "Laravel Artisan CLI",
        url: "https://laravel.com/docs/artisan",
        note: "استخدام Artisan Commands لإنشاء Controllers وModels وMigrations وCommands وإدارة المشروع.",
      },
      {
        id: "knowledge-25",
        title: "Laravel Configuration & Environment",
        url: "https://laravel.com/docs/configuration",
        note: "إدارة Configuration Files وEnvironment Variables وفصل إعدادات Development وTesting وProduction.",
      },
      {
        id: "knowledge-26",
        title: "MySQL Fundamentals",
        url: "https://dev.mysql.com/doc/",
        note: "فهم قواعد البيانات العلائقية والجداول والأعمدة والمفاتيح الأساسية والخارجية وأنواع البيانات.",
      },
      {
        id: "knowledge-27",
        title: "SQL Fundamentals",
        url: "https://www.w3schools.com/sql/",
        note: "إتقان SELECT وINSERT وUPDATE وDELETE وJOIN وGROUP BY وHAVING وSubqueries.",
      },
      {
        id: "knowledge-28",
        title: "Database Design & Normalization",
        url: "https://dev.mysql.com/doc/refman/8.4/en/",
        note: "تصميم قواعد البيانات وفهم ERD وNormalization وRelationships وتقليل تكرار البيانات.",
      },
      {
        id: "knowledge-29",
        title: "Laravel Migrations",
        url: "https://laravel.com/docs/migrations",
        note: "إنشاء وإدارة وتعديل Database Schema باستخدام Migrations والتحكم في إصدارات قاعدة البيانات.",
      },
      {
        id: "knowledge-30",
        title: "Laravel Seeders & Factories",
        url: "https://laravel.com/docs/seeding",
        note: "إنشاء بيانات تجريبية باستخدام Seeders وFactories وFaker وتجهيز قواعد البيانات للاختبار.",
      },
      {
        id: "knowledge-31",
        title: "Laravel Eloquent ORM",
        url: "https://laravel.com/docs/eloquent",
        note: "التعامل مع قواعد البيانات باستخدام Models وEloquent Queries وMass Assignment وModel Events.",
      },
      {
        id: "knowledge-32",
        title: "Eloquent Relationships",
        url: "https://laravel.com/docs/eloquent-relationships",
        note: "فهم One-to-One وOne-to-Many وMany-to-Many وHas Many Through وPolymorphic Relationships.",
      },
      {
        id: "knowledge-33",
        title: "Laravel Query Builder",
        url: "https://laravel.com/docs/queries",
        note: "كتابة استعلامات قواعد البيانات باستخدام Query Builder وJoins وAggregations وAdvanced Queries.",
      },
      {
        id: "knowledge-34",
        title: "Laravel Database Transactions",
        url: "https://laravel.com/docs/database#database-transactions",
        note: "استخدام Transactions وCommit وRollback للحفاظ على سلامة واتساق البيانات.",
      },
      {
        id: "knowledge-35",
        title: "Database Indexing & Optimization",
        url: "https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html",
        note: "فهم Indexes وComposite Indexes وExecution Plans وتحسين سرعة Database Queries.",
      },
      {
        id: "knowledge-36",
        title: "Laravel Authentication",
        url: "https://laravel.com/docs/authentication",
        note: "تنفيذ تسجيل الدخول والخروج وإدارة المستخدمين والجلسات وAuthentication Guards.",
      },
      {
        id: "knowledge-37",
        title: "Laravel Authorization",
        url: "https://laravel.com/docs/authorization",
        note: "التحكم في الصلاحيات باستخدام Gates وPolicies وRole-Based Access Control.",
      },
      {
        id: "knowledge-38",
        title: "Laravel Validation",
        url: "https://laravel.com/docs/validation",
        note: "التحقق من صحة البيانات باستخدام Validation Rules وForm Requests وCustom Validation.",
      },
      {
        id: "knowledge-39",
        title: "Laravel API Development",
        url: "https://laravel.com/docs/routing",
        note: "بناء RESTful APIs وتنظيم API Routes والتعامل مع HTTP Methods وJSON Responses.",
      },
      {
        id: "knowledge-40",
        title: "Laravel API Resources",
        url: "https://laravel.com/docs/eloquent-resources",
        note: "تنسيق البيانات وإرجاع JSON Responses منظمة باستخدام API Resources وResource Collections.",
      },
      {
        id: "knowledge-41",
        title: "Laravel Sanctum",
        url: "https://laravel.com/docs/sanctum",
        note: "تأمين APIs باستخدام Personal Access Tokens وAuthentication لتطبيقات SPA.",
      },
      {
        id: "knowledge-42",
        title: "Laravel Passport & OAuth2",
        url: "https://laravel.com/docs/passport",
        note: "فهم OAuth2 Authentication وإدارة Access Tokens والتكامل مع التطبيقات الخارجية.",
      },
      {
        id: "knowledge-43",
        title: "HTTP & REST Architecture",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        note: "فهم HTTP Methods وStatus Codes وHeaders وREST Principles وRequest وResponse Lifecycle.",
      },
      {
        id: "knowledge-44",
        title: "Laravel File Storage",
        url: "https://laravel.com/docs/filesystem",
        note: "رفع وإدارة الملفات والصور باستخدام Storage Disks وLocal Storage وCloud Storage.",
      },
      {
        id: "knowledge-45",
        title: "Laravel Mail & Notifications",
        url: "https://laravel.com/docs/mail",
        note: "إرسال Emails وإدارة Notifications باستخدام Mailables وNotification Channels.",
      },
      {
        id: "knowledge-46",
        title: "Laravel Queues & Jobs",
        url: "https://laravel.com/docs/queues",
        note: "تنفيذ المهام في الخلفية باستخدام Jobs وQueues وWorkers وتحسين أداء التطبيقات.",
      },
      {
        id: "knowledge-47",
        title: "Laravel Events & Listeners",
        url: "https://laravel.com/docs/events",
        note: "تطبيق Event-Driven Architecture وفصل الأحداث عن العمليات باستخدام Events وListeners.",
      },
      {
        id: "knowledge-48",
        title: "Laravel Task Scheduling",
        url: "https://laravel.com/docs/scheduling",
        note: "جدولة المهام الدورية باستخدام Task Scheduler وCron Jobs وتنفيذ العمليات التلقائية.",
      },
      {
        id: "knowledge-49",
        title: "Laravel Cache",
        url: "https://laravel.com/docs/cache",
        note: "تحسين الأداء باستخدام Cache وRedis وإدارة تخزين البيانات المؤقتة وCache Invalidation.",
      },
      {
        id: "knowledge-50",
        title: "Laravel Broadcasting & WebSockets",
        url: "https://laravel.com/docs/broadcasting",
        note: "إنشاء تطبيقات Real-Time باستخدام Broadcasting وEvents وWebSockets.",
      },
      {
        id: "knowledge-51",
        title: "Laravel Testing Fundamentals",
        url: "https://laravel.com/docs/testing",
        note: "كتابة Unit Tests وFeature Tests واختبار HTTP Requests وDatabase Operations.",
      },
      {
        id: "knowledge-52",
        title: "PHPUnit Testing",
        url: "https://docs.phpunit.de/",
        note: "اختبار الوظائف والكلاسات البرمجية والتحقق من النتائج باستخدام Unit Testing وAssertions.",
      },
      {
        id: "knowledge-53",
        title: "Pest PHP Testing",
        url: "https://pestphp.com/docs",
        note: "كتابة اختبارات PHP وLaravel باستخدام Pest وFeature Testing وDatasets.",
      },
      {
        id: "knowledge-54",
        title: "Web Application Security",
        url: "https://owasp.org/www-project-top-ten/",
        note: "فهم CSRF وXSS وSQL Injection وBroken Access Control وAuthentication Security وSecure Coding.",
      },
      {
        id: "knowledge-55",
        title: "Laravel Security Best Practices",
        url: "https://laravel.com/docs/security",
        note: "تأمين تطبيقات Laravel باستخدام Password Hashing وCSRF Protection وMass Assignment Protection والتحقق من المدخلات.",
      },
      {
        id: "knowledge-56",
        title: "Design Patterns",
        url: "https://refactoring.guru/design-patterns",
        note: "فهم Repository وFactory وStrategy وObserver وAdapter وSingleton وأنماط تصميم البرمجيات.",
      },
      {
        id: "knowledge-57",
        title: "Clean Code & Clean Architecture",
        url: "https://martinfowler.com/",
        note: "كتابة كود واضح وقابل للصيانة وتطبيق Separation of Concerns وDependency Inversion.",
      },
      {
        id: "knowledge-58",
        title: "Laravel Service Layer Architecture",
        url: "https://laravel.com/docs/container",
        note: "تنظيم Business Logic وفصل مسؤوليات Controllers وServices وتحسين قابلية إعادة الاستخدام والاختبار.",
      },
      {
        id: "knowledge-59",
        title: "Repository Pattern",
        url: "https://martinfowler.com/eaaCatalog/repository.html",
        note: "فهم Repository Pattern وفصل منطق الوصول إلى البيانات عن Business Logic عند الحاجة.",
      },
      {
        id: "knowledge-60",
        title: "REST API Best Practices",
        url: "https://restfulapi.net/",
        note: "تصميم API Endpoints واستخدام HTTP Status Codes وPagination وFiltering وSorting وVersioning.",
      },
      {
        id: "knowledge-61",
        title: "API Documentation with OpenAPI",
        url: "https://swagger.io/specification/",
        note: "توثيق REST APIs باستخدام OpenAPI وSwagger وتوضيح Endpoints وParameters وResponses.",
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
        note: "محرر الأكواد الأساسي لتطوير PHP وLaravel مع دعم Extensions وDebugging وGit.",
      },
      {
        id: "tool-2",
        title: "PhpStorm",
        url: "https://www.jetbrains.com/phpstorm/",
        note: "IDE متخصص في PHP وLaravel يوفر Code Completion وRefactoring وDebugging وتحليل الكود.",
      },
      {
        id: "tool-3",
        title: "Laravel Herd",
        url: "https://herd.laravel.com/",
        note: "إعداد بيئة تطوير محلية لتشغيل PHP وLaravel بسهولة على macOS وWindows.",
      },
      {
        id: "tool-4",
        title: "Laravel Installer",
        url: "https://laravel.com/docs/installation",
        note: "إنشاء مشاريع Laravel جديدة وتجهيز الهيكل الأساسي للتطبيق.",
      },
      {
        id: "tool-5",
        title: "Composer",
        url: "https://getcomposer.org/",
        note: "إدارة مكتبات PHP والاعتماديات البرمجية وتشغيل Autoloading.",
      },
      {
        id: "tool-6",
        title: "Packagist",
        url: "https://packagist.org/",
        note: "البحث عن مكتبات PHP Packages وتثبيتها باستخدام Composer.",
      },
      {
        id: "tool-7",
        title: "PHP",
        url: "https://www.php.net/",
        note: "لغة البرمجة الأساسية لتطوير Backend وبناء تطبيقات الويب باستخدام Laravel.",
      },
      {
        id: "tool-8",
        title: "Laravel",
        url: "https://laravel.com/",
        note: "إطار العمل الأساسي لبناء تطبيقات Backend وREST APIs وإدارة قواعد البيانات.",
      },
      {
        id: "tool-9",
        title: "Laracasts",
        url: "https://laracasts.com/",
        note: "منصة تعليمية متخصصة في Laravel وPHP وTesting وJavaScript وتطوير التطبيقات.",
      },
      {
        id: "tool-10",
        title: "Laravel News",
        url: "https://laravel-news.com/",
        note: "متابعة آخر أخبار Laravel والحزم والمكتبات والتحديثات التقنية.",
      },
      {
        id: "tool-11",
        title: "MySQL",
        url: "https://www.mysql.com/",
        note: "إدارة قواعد البيانات العلائقية وتخزين البيانات وتنفيذ SQL Queries.",
      },
      {
        id: "tool-12",
        title: "phpMyAdmin",
        url: "https://www.phpmyadmin.net/",
        note: "إدارة قواعد بيانات MySQL وMariaDB من خلال واجهة رسومية.",
      },
      {
        id: "tool-13",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "إدارة قواعد البيانات وكتابة SQL Queries واستعراض الجداول والعلاقات.",
      },
      {
        id: "tool-14",
        title: "TablePlus",
        url: "https://tableplus.com/",
        note: "إدارة MySQL وPostgreSQL وقواعد البيانات المختلفة باستخدام واجهة رسومية.",
      },
      {
        id: "tool-15",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار REST APIs وإرسال HTTP Requests وفحص JSON Responses وAuthentication.",
      },
      {
        id: "tool-16",
        title: "Insomnia",
        url: "https://insomnia.rest/",
        note: "اختبار APIs وإدارة Requests وEnvironment Variables ومراجعة استجابات السيرفر.",
      },
      {
        id: "tool-17",
        title: "Bruno",
        url: "https://www.usebruno.com/",
        note: "اختبار APIs باستخدام Collections محلية وملفات قابلة لإدارة الإصدارات عبر Git.",
      },
      {
        id: "tool-18",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الكود وتتبع التعديلات والعمل باستخدام Branches وCommits.",
      },
      {
        id: "tool-19",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة المشروعات البرمجية وإدارة Pull Requests وIssues والتعاون بين المطورين.",
      },
      {
        id: "tool-20",
        title: "GitHub Desktop",
        url: "https://desktop.github.com/",
        note: "إدارة Git Repositories وتنفيذ Commit وPush وPull من خلال واجهة رسومية.",
      },
      {
        id: "tool-21",
        title: "XAMPP",
        url: "https://www.apachefriends.org/",
        note: "إنشاء بيئة تطوير محلية تحتوي على Apache وPHP وMariaDB لتشغيل تطبيقات الويب.",
      },
      {
        id: "tool-22",
        title: "Laragon",
        url: "https://laragon.org/",
        note: "إعداد بيئة تطوير محلية على Windows لتشغيل PHP وMySQL وLaravel وإدارة المشاريع.",
      },
      {
        id: "tool-23",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "تشغيل التطبيقات والخدمات داخل Containers وإنشاء بيئات تطوير واختبار موحدة.",
      },
      {
        id: "tool-24",
        title: "Laravel Sail",
        url: "https://laravel.com/docs/sail",
        note: "إدارة بيئة Laravel المحلية باستخدام Docker وDocker Compose.",
      },
      {
        id: "tool-25",
        title: "Redis",
        url: "https://redis.io/",
        note: "تخزين البيانات المؤقتة وتحسين الأداء وإدارة Queues وSessions.",
      },
      {
        id: "tool-26",
        title: "Laravel Horizon",
        url: "https://laravel.com/docs/horizon",
        note: "مراقبة وإدارة Queues وBackground Jobs في تطبيقات Laravel.",
      },
      {
        id: "tool-27",
        title: "Laravel Telescope",
        url: "https://laravel.com/docs/telescope",
        note: "مراقبة Requests وQueries وExceptions وJobs وEvents أثناء التطوير.",
      },
      {
        id: "tool-28",
        title: "Laravel Debugbar",
        url: "https://github.com/barryvdh/laravel-debugbar",
        note: "تحليل Queries وExecution Time وMemory Usage أثناء تطوير تطبيقات Laravel.",
      },
      {
        id: "tool-29",
        title: "Laravel Pint",
        url: "https://laravel.com/docs/pint",
        note: "تنسيق كود PHP تلقائيًا باستخدام Laravel Coding Style.",
      },
      {
        id: "tool-30",
        title: "PHPStan",
        url: "https://phpstan.org/",
        note: "تحليل كود PHP واكتشاف الأخطاء المحتملة وتحسين جودة الكود باستخدام Static Analysis.",
      },
      {
        id: "tool-31",
        title: "Larastan",
        url: "https://github.com/larastan/larastan",
        note: "إجراء Static Analysis لمشروعات Laravel باستخدام PHPStan وفهم Laravel-specific Code.",
      },
      {
        id: "tool-32",
        title: "PHPUnit",
        url: "https://phpunit.de/",
        note: "كتابة وتشغيل Unit Tests وIntegration Tests للتحقق من صحة وظائف التطبيق.",
      },
      {
        id: "tool-33",
        title: "Pest PHP",
        url: "https://pestphp.com/",
        note: "كتابة اختبارات PHP وLaravel بطريقة مختصرة وواضحة باستخدام Testing Framework حديث.",
      },
      {
        id: "tool-34",
        title: "Mockery",
        url: "https://docs.mockery.io/",
        note: "إنشاء Mock Objects واختبار الكلاسات والاعتماديات البرمجية بشكل مستقل.",
      },
      {
        id: "tool-35",
        title: "PHP Xdebug",
        url: "https://xdebug.org/",
        note: "تصحيح أخطاء PHP باستخدام Breakpoints وStep Debugging وتحليل الأداء.",
      },
      {
        id: "tool-36",
        title: "PHP CS Fixer",
        url: "https://cs.symfony.com/",
        note: "تنسيق كود PHP وتطبيق Coding Standards وتحسين اتساق أسلوب كتابة الكود.",
      },
      {
        id: "tool-37",
        title: "PHP_CodeSniffer",
        url: "https://github.com/PHPCSStandards/PHP_CodeSniffer",
        note: "فحص كود PHP واكتشاف مخالفات Coding Standards مثل PSR-12.",
      },
      {
        id: "tool-38",
        title: "Nginx",
        url: "https://nginx.org/",
        note: "تشغيل تطبيقات الويب وإدارة HTTP Requests وReverse Proxy وWeb Server Configuration.",
      },
      {
        id: "tool-39",
        title: "Apache",
        url: "https://httpd.apache.org/",
        note: "إعداد وتشغيل Web Servers واستضافة تطبيقات PHP وLaravel.",
      },
      {
        id: "tool-40",
        title: "Linux Ubuntu",
        url: "https://ubuntu.com/",
        note: "إدارة السيرفرات والملفات والصلاحيات والخدمات وتشغيل تطبيقات Laravel في بيئة Linux.",
      },
      {
        id: "tool-41",
        title: "DigitalOcean",
        url: "https://www.digitalocean.com/",
        note: "استضافة تطبيقات Laravel وإدارة VPS وCloud Servers وDatabases.",
      },
      {
        id: "tool-42",
        title: "Laravel Forge",
        url: "https://forge.laravel.com/",
        note: "إعداد وإدارة سيرفرات Laravel ونشر التطبيقات وإدارة Nginx وSSL.",
      },
      {
        id: "tool-43",
        title: "Laravel Vapor",
        url: "https://vapor.laravel.com/",
        note: "نشر تطبيقات Laravel على AWS باستخدام Serverless Infrastructure.",
      },
      {
        id: "tool-44",
        title: "Ploi",
        url: "https://ploi.io/",
        note: "إدارة السيرفرات ونشر تطبيقات Laravel وإعداد قواعد البيانات وSSL.",
      },
      {
        id: "tool-45",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "أتمتة Testing وCode Quality وDeployment باستخدام CI/CD Workflows.",
      },
      {
        id: "tool-46",
        title: "GitLab CI/CD",
        url: "https://docs.gitlab.com/ci/",
        note: "إعداد Pipelines لأتمتة اختبار وبناء ونشر تطبيقات PHP وLaravel.",
      },
      {
        id: "tool-47",
        title: "Sentry",
        url: "https://sentry.io/",
        note: "تتبع Exceptions والأخطاء ومراقبة أداء تطبيقات Laravel في بيئة Production.",
      },
      {
        id: "tool-48",
        title: "New Relic",
        url: "https://newrelic.com/",
        note: "مراقبة أداء التطبيقات والسيرفرات وتحليل زمن تنفيذ Requests واكتشاف Bottlenecks.",
      },
      {
        id: "tool-49",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        note: "تحسين أمان وأداء التطبيقات باستخدام CDN وDNS وWAF وDDoS Protection.",
      },
      {
        id: "tool-50",
        title: "Mailtrap",
        url: "https://mailtrap.io/",
        note: "اختبار رسائل البريد الإلكتروني أثناء تطوير تطبيقات Laravel والتحقق من Mail Templates.",
      },
      {
        id: "tool-51",
        title: "Mailpit",
        url: "https://mailpit.axllent.org/",
        note: "استقبال وفحص رسائل البريد الإلكتروني محليًا أثناء تطوير واختبار التطبيقات.",
      },
      {
        id: "tool-52",
        title: "Meilisearch",
        url: "https://www.meilisearch.com/",
        note: "إضافة بحث سريع ومتقدم إلى تطبيقات Laravel والتكامل مع Laravel Scout.",
      },
      {
        id: "tool-53",
        title: "Laravel Scout",
        url: "https://laravel.com/docs/scout",
        note: "إضافة Full-Text Search إلى Eloquent Models والتكامل مع محركات البحث.",
      },
      {
        id: "tool-54",
        title: "Stripe",
        url: "https://stripe.com/",
        note: "دمج أنظمة الدفع الإلكتروني والاشتراكات والفواتير داخل تطبيقات Laravel.",
      },
      {
        id: "tool-55",
        title: "Laravel Cashier",
        url: "https://laravel.com/docs/billing",
        note: "إدارة الاشتراكات والمدفوعات والفواتير والتكامل مع Stripe وPaddle.",
      },
      {
        id: "tool-56",
        title: "Spatie Laravel Packages",
        url: "https://spatie.be/open-source",
        note: "مجموعة مكتبات مفيدة في Laravel مثل Permissions وMedia Library وActivity Log.",
      },
      {
        id: "tool-57",
        title: "Filament",
        url: "https://filamentphp.com/",
        note: "إنشاء Admin Panels وDashboards وForms وTables باستخدام Laravel.",
      },
      {
        id: "tool-58",
        title: "Livewire",
        url: "https://livewire.laravel.com/",
        note: "إنشاء واجهات تفاعلية باستخدام PHP وLaravel مع تقليل الحاجة إلى JavaScript.",
      },
      {
        id: "tool-59",
        title: "Inertia.js",
        url: "https://inertiajs.com/",
        note: "بناء تطبيقات أحادية الصفحة باستخدام Laravel مع React أو Vue دون إنشاء API منفصل.",
      },
      {
        id: "tool-60",
        title: "Laravel Reverb",
        url: "https://laravel.com/docs/reverb",
        note: "إنشاء تطبيقات Real-Time باستخدام WebSockets والتكامل مع Laravel Broadcasting.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Laravel CRUD Application",
        url: "https://laravel.com/docs/quickstart",
        note: "بناء تطبيق إدارة مهام (Task Manager) متكامل يشمل إنشاء النماذج (Models)، والـ Migrations، والتحكم في المسارات (Routes)، وعرض البيانات باستخدام Blade Templates.",
      },
      {
        id: "practice-2",
        title: "RESTful API Development with Sanctum",
        url: "https://laravel.com/docs/sanctum",
        note: "تطوير واجهة برمجة تطبيقات (API) آمنة باستخدام Laravel Sanctum للمصادقة، مع استخدام API Resources لتنسيق مخرجات JSON وحماية المسارات بـ Middleware.",
      },
      {
        id: "practice-3",
        title: "Advanced Eloquent Relationships",
        url: "https://laravel.com/docs/eloquent-relationships",
        note: "تطبيق علاقات معقدة بين الجداول (One-to-Many, Many-to-Many, Polymorphic) في مشروع متجر إلكتروني، مع استخدام Eager Loading لتجنب مشكلة استعلامات N+1.",
      },
      {
        id: "practice-4",
        title: "Role-Based Access Control (RBAC)",
        url: "https://spatie.be/docs/laravel-permission",
        note: "تنفيذ نظام صلاحيات متقدم باستخدام حزمة Spatie Permission لتحديد الأدوار (Roles) والصلاحيات (Permissions) وتقييد وصول المستخدمين للوحة التحكم.",
      },
      {
        id: "practice-5",
        title: "Laravel Livewire Interactive UI",
        url: "https://livewire.laravel.com/docs",
        note: "بناء واجهات مستخدم تفاعلية وديناميكية (مثل نماذج البحث الفوري أو سلة التسوق) باستخدام Laravel Livewire دون الحاجة لكتابة كود JavaScript معقد.",
      },
      {
        id: "practice-6",
        title: "Queues and Background Jobs",
        url: "https://laravel.com/docs/queues",
        note: "تنفيذ معالجة غير متزامنة للمهام الثقيلة مثل إرسال رسائل البريد الإلكتروني الجماعية أو معالجة الصور باستخدام Laravel Queues و Redis.",
      },
      {
        id: "practice-7",
        title: "Automated Testing with Pest/PHPUnit",
        url: "https://laravel.com/docs/testing",
        note: "كتابة اختبارات Unit و Feature للتأكد من صحة منطق الأعمال، واختبار نقاط النهاية (Endpoints)، والتحقق من عمليات قاعدة البيانات باستخدام Laravel testing helpers.",
      },
      {
        id: "practice-8",
        title: "File Storage and Uploads",
        url: "https://laravel.com/docs/filesystem",
        note: "تنفيذ نظام رفع ملفات آمن مع دعم التخزين المحلي و Amazon S3، وإنشاء Symbolic Link للملفات العامة، والتحقق من صحة أنواع وأحجام الملفات.",
      },
      {
        id: "practice-9",
        title: "Events and Listeners Implementation",
        url: "https://laravel.com/docs/events",
        note: "تطبيق نظام الأحداث والاستماع لها، مثل إرسال إشعار تلقائي عند إتمام طلب شراء، مع استخدام Event Subscribers لتنظيم الكود.",
      },
      {
        id: "practice-10",
        title: "Laravel Package Development",
        url: "https://laravel.com/docs/packages",
        note: "إنشاء حزمة Laravel مخصصة (Custom Package) قابلة لإعادة الاستخدام، تتضمن Service Providers، و Commands، و Configs، ونشرها على Packagist.",
      },
      {
        id: "practice-11",
        title: "Real-Time Chat with Laravel Reverb",
        url: "https://laravel.com/docs/reverb",
        note: "تطوير تطبيق محادثة فورية باستخدام Laravel Reverb أو Pusher، مع بث الأحداث (Broadcasting) وتحديث الواجهات في الوقت الفعلي.",
      },
      {
        id: "practice-12",
        title: "Admin Panel with Filament",
        url: "https://filamentphp.com/docs",
        note: "بناء لوحة تحكم إدارية احترافية وسريعة باستخدام FilamentPHP، تتضمن جداول بيانات، ونماذج إنشاء/تعديل، ورسوم بيانية، وإدارة صلاحيات.",
      },
      {
        id: "practice-13",
        title: "Caching and Performance Optimization",
        url: "https://laravel.com/docs/cache",
        note: "تحسين أداء التطبيق من خلال تطبيق استراتيجيات التخزين المؤقت (Cache) للاستعلامات المتكررة، واستخدام Tagging، وتطبيق Memoization.",
      },
      {
        id: "practice-14",
        title: "Full-Stack with Inertia.js and Vue/React",
        url: "https://laravel.com/docs/starter-kits",
        note: "تطوير تطبيق Full-Stack حديث باستخدام Laravel Breeze/Jetstream مع Inertia.js لربط Backend بـ Vue.js أو React بسلاسة دون بناء API منفصل.",
      },
      {
        id: "practice-15",
        title: "Multi-Tenancy Application Setup",
        url: "https://laravel.com/docs",
        note: "تصميم تطبيق يدعم تعدد المستأجرين (Multi-Tenancy) حيث يكون لكل عميل قاعدة بيانات منفصلة أو Schema منفصل مع عزل تام للبيانات.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "500 Server Error / White Screen",
        url: "https://laravel.com/docs/errors",
        note: "مراجعة ملفات السجل في storage/logs/laravel.log، والتحقق من صلاحيات المجلدات، والتأكد من صحة إعدادات ملف .env ووجود مفتاح التطبيق (APP_KEY).",
      },
      {
        id: "troubleshooting-2",
        title: "Mass Assignment Exception",
        url: "https://laravel.com/docs/eloquent#mass-assignment",
        note: "التأكد من تعريف خصائص $fillable أو $guarded في الـ Model بشكل صحيح للسماح أو منع حفظ بيانات محددة عبر دوال create أو update.",
      },
      {
        id: "troubleshooting-3",
        title: "N+1 Query Problem",
        url: "https://laravel.com/docs/eloquent-relationships#eager-loading",
        note: "استخدام أداة Laravel Telescope أو Debugbar لاكتشاف الاستعلامات المتكررة، وحلها باستخدام دالة with() لتحميل العلاقات مسبقاً (Eager Loading).",
      },
      {
        id: "troubleshooting-4",
        title: "CSRF Token Mismatch",
        url: "https://laravel.com/docs/csrf",
        note: "التأكد من وجود حقل @csrf في نماذج HTML، ومطابقة إعدادات SESSION_DOMAIN و SAME_SITE في ملف config/session.php مع بيئة الاستضافة.",
      },
      {
        id: "troubleshooting-5",
        title: "Route Not Found (404)",
        url: "https://laravel.com/docs/routing",
        note: "مراجعة ترتيب المسارات في web.php، ومسح ذاكرة التخزين المؤقت للمسارات عبر php artisan route:clear، والتحقق من أسماء الـ Controllers والـ Methods.",
      },
      {
        id: "troubleshooting-6",
        title: "Database Migration Errors",
        url: "https://laravel.com/docs/migrations",
        note: "التحقق من ترتيب ملفات الـ Migration لضمان إنشاء الجداول المرجعية أولاً، ومراجعة قيود المفاتيح الخارجية (Foreign Key Constraints) وأنواع البيانات.",
      },
      {
        id: "troubleshooting-7",
        title: "Queue Jobs Failing or Stuck",
        url: "https://laravel.com/docs/queues#failed-jobs",
        note: "مراجعة جدول failed_jobs، والتأكد من تشغيل Worker عبر php artisan queue:work، وفحص إعدادات Supervisor في بيئة الإنتاج، ومعالجة استثناءات الوظائف.",
      },
      {
        id: "troubleshooting-8",
        title: "Composer Dependency Conflicts",
        url: "https://getcomposer.org/doc/",
        note: "مراجعة متطلبات إصدار PHP، وتحديث حزم composer عبر composer update، وحل تعارضات الإصدارات باستخدام composer why-not أو تعديل composer.json.",
      },
      {
        id: "troubleshooting-9",
        title: "File Upload / Permission Denied",
        url: "https://laravel.com/docs/filesystem",
        note: "التحقق من صلاحيات الكتابة لمجلدات storage و bootstrap/cache، والتأكد من إنشاء الرابط الرمزي الصحيح عبر php artisan storage:link.",
      },
      {
        id: "troubleshooting-10",
        title: "Session Data Not Persisting",
        url: "https://laravel.com/docs/session",
        note: "مراجعة إعدادات محرك الجلسة (Session Driver) في .env، والتأكد من مرور الطلبات عبر Middleware web، وفحص إعدادات ملفات تعريف الارتباط (Cookies).",
      },
      {
        id: "troubleshooting-11",
        title: "CORS Issues in Laravel API",
        url: "https://laravel.com/docs/routing#cors",
        note: "مراجعة ملف config/cors.php للتأكد من السماح بـ allowed_origins، و allowed_methods، و allowed_headers المطلوبة من قبل تطبيق الواجهة الأمامية.",
      },
      {
        id: "troubleshooting-12",
        title: "Memory Exhausted in Artisan Commands",
        url: "https://laravel.com/docs/eloquent#cursors",
        note: "تجنب تحميل مجموعات بيانات ضخمة في الذاكرة دفعة واحدة، واستخدام chunk() أو cursor() لمعالجة السجلات على دفعات صغيرة لتقليل استهلاك الذاكرة.",
      },
      {
        id: "troubleshooting-13",
        title: "Class Not Found / Autoloading Issues",
        url: "https://getcomposer.org/doc/03-cli.md#dump-autoload",
        note: "التحقق من مساحات الأسماء (Namespaces) وأسماء الملفات، وإعادة بناء ملف التحميل التلقائي عبر composer dump-autoload لحل مشكلات عدم العثور على الفئات.",
      },
      {
        id: "troubleshooting-14",
        title: "Eloquent Relationship Returns Null",
        url: "https://laravel.com/docs/eloquent-relationships",
        note: "مراجعة أسماء المفاتيح الخارجية (Foreign Keys) في تعريف العلاقة، والتأكد من تطابق أنواع البيانات (مثل unsignedBigInteger) بين الجداول المرتبطة.",
      },
      {
        id: "troubleshooting-15",
        title: "Stale Configuration or Cache Data",
        url: "https://laravel.com/docs/configuration#configuration-caching",
        note: "مسح ذاكرة التخزين المؤقت للإعدادات، والمسارات، والعروض، والأحداث عبر php artisan optimize:clear عند إجراء تغييرات على ملفات config أو .env.",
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
          title: "مراجعة المهام والمتطلبات",
          url: "https://www.atlassian.com/software/jira",
          note: "مراجعة المهام المسندة على لوحة المشروع، وفهم متطلبات الـ User Story، وتحديد الجداول والحقول المطلوبة في قاعدة البيانات.",
        },
        {
          id: "junior-day-2",
          title: "إنشاء Migrations و Models",
          url: "https://laravel.com/docs/migrations",
          note: "كتابة ملفات الـ Migration لإنشاء الجداول مع تحديد أنواع البيانات والقيود، وإنشاء الـ Models المقترنة بها مع تعريف الـ Fillable.",
        },
        {
          id: "junior-day-3",
          title: "بناء Controllers و Routes",
          url: "https://laravel.com/docs/controllers",
          note: "إنشاء Resource Controllers لتنظيم منطق الأعمال، وربطها بمسارات واضحة في web.php أو api.php مع تطبيق Middleware الأساسية.",
        },
        {
          id: "junior-day-4",
          title: "تطوير واجهات Blade أو Inertia",
          url: "https://laravel.com/docs/blade",
          note: "تحويل البيانات المرسلة من الـ Controller إلى عروض مرئية باستخدام Blade Components أو Vue/React عبر Inertia.js مع تطبيق التنسيق المطلوب.",
        },
        {
          id: "junior-day-5",
          title: "التحقق من صحة البيانات (Validation)",
          url: "https://laravel.com/docs/validation",
          note: "استخدام Form Requests أو دالة validate في الـ Controller لضمان صحة مدخلات المستخدم وعرض رسائل الخطأ المناسبة في الواجهة.",
        },
        {
          id: "junior-day-6",
          title: "كتابة استعلامات Eloquent",
          url: "https://laravel.com/docs/queries",
          note: "بناء استعلامات قاعدة البيانات باستخدام Query Builder أو Eloquent ORM، مع تطبيق الشروط، والفرز، والصفحات (Pagination).",
        },
        {
          id: "junior-day-7",
          title: "تصحيح الأخطاء (Debugging)",
          url: "https://laravel.com/docs/telescope",
          note: "استخدام دوال dd()، و logger()، أو Laravel Telescope لتتبع تدفق البيانات، واكتشاف الأخطاء، ومراقبة استعلامات قاعدة البيانات.",
        },
        {
          id: "junior-day-8",
          title: "كتابة اختبارات أساسية",
          url: "https://laravel.com/docs/testing",
          note: "كتابة Feature Tests بسيطة للتأكد من أن نقاط النهاية (Endpoints) تعيد رموز الحالة الصحيحة وتحدث قاعدة البيانات كما هو متوقع.",
        },
        {
          id: "junior-day-9",
          title: "إدارة الكود باستخدام Git",
          url: "https://git-scm.com/doc",
          note: "إنشاء Feature Branch، وإجراء Commits وصفية، ورفع الكود (Push)، وفتح Pull Request لمراجعة الكود من قبل المطورين الأقدم.",
        },
        {
          id: "junior-day-10",
          title: "حضور اجتماعات الفريق",
          url: "https://scrumguides.org/",
          note: "المشاركة في Daily Standup لمناقشة ما تم إنجازه، والعوائق التقنية، والتنسيق مع مطوري الواجهة الأمامية أو مصممي قواعد البيانات.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تصميم هندسة التطبيق (Architecture)",
          url: "https://laravel.com/docs/architecture",
          note: "تقرير بنية المشروع (مثل DDD أو Modular Monolith)، وتنظيم الـ Services، و Repositories، و Actions لضمان قابلية التوسع والصيانة.",
        },
        {
          id: "senior-day-2",
          title: "مراجعة الكود (Code Review)",
          url: "https://github.com/features/code-review",
          note: "مراجعة طلبات السحب (PRs) للتركيز على مبادئ SOLID، والأمان، والأداء، وإمكانية إعادة الاستخدام، واقتراح تحسينات معمارية.",
        },
        {
          id: "senior-day-3",
          title: "تحسين أداء قاعدة البيانات",
          url: "https://laravel.com/docs/eloquent-performance",
          note: "تحليل استعلامات البطء (Slow Queries)، وإضافة الفهارس (Indexes) المناسبة، وتحسين استخدام Eager Loading، وتطبيق استراتيجيات التخزين المؤقت (Redis).",
        },
        {
          id: "senior-day-4",
          title: "تصميم ومراجعة عقود API",
          url: "https://laravel.com/docs/api-testing",
          note: "التنسيق مع فرق الواجهة الأمامية أو تطبيقات الجواب لتصميم واجهات برمجة تطبيقات متسقة، واستخدام API Resources، وتوثيقها عبر Swagger أو Scribe.",
        },
        {
          id: "senior-day-5",
          title: "إدارة البنية التحتية و CI/CD",
          url: "https://laravel.com/docs/deployment",
          note: "إعداد ومراجعة خطوط أنابيب النشر (GitHub Actions)، وإدارة الخوادم عبر Laravel Forge أو Envoyer، وضبط إعدادات Nginx و PHP-FPM.",
        },
        {
          id: "senior-day-6",
          title: "تصميم أنظمة المعالجة غير المتزامنة",
          url: "https://laravel.com/docs/horizon",
          note: "تصميم تدفقات عمل معقدة باستخدام Queues، و Jobs، و Event Listeners، ومراقبتها وإدارتها بكفاءة باستخدام Laravel Horizon.",
        },
        {
          id: "senior-day-7",
          title: "تعزيز أمان التطبيق",
          url: "https://laravel.com/docs/security",
          note: "مراجعة الثغرات الأمنية المحتملة مثل XSS، و SQL Injection، و CSRF، وضمان تشفير البيانات الحساسة، وتطبيق سياسات المصادقة والتفويض الصارمة.",
        },
        {
          id: "senior-day-8",
          title: "قيادة استراتيجية الاختبارات",
          url: "https://laravel.com/docs/testing",
          note: "تحديد تغطية الاختبارات المطلوبة، وكتابة اختبارات Integration و End-to-End معقدة، وإعداد بيئة اختبار موثوقة (Docker / Dusk).",
        },
        {
          id: "senior-day-9",
          title: "توجيه وتطوير الفريق",
          url: "https://laravel.com/docs",
          note: "عقد جلسات إرشاد (Mentorship) للمطورين المبتدئين، ومشاركة أفضل الممارسات، ومساعدة الفريق في حل المشكلات التقنية المعقدة.",
        },
        {
          id: "senior-day-10",
          title: "إدارة الديون التقنية والترقيات",
          url: "https://laravel.com/docs/upgrade",
          note: "تخطيط وتنفيذ ترقيات إصدارات Laravel و PHP، وإعادة هيكلة الكود القديم (Refactoring)، وتحديث الحزم التابعة لضمان استقرار المشروع.",
        },
        {
          id: "senior-day-11",
          title: "مراقبة بيئة الإنتاج",
          url: "https://sentry.io/",
          note: "مراجعة لوحات مراقبة الأخطاء (Sentry) وأداء التطبيق (New Relic)، والتحقيق في الحوادث الحرجة، وتطبيق إصلاحات سريعة وآمنة.",
        },
        {
          id: "senior-day-12",
          title: "تقييم ودمج التقنيات الجديدة",
          url: "https://laravel.com/docs",
          note: "تقييم حزم ومكتبات طرف ثالث جديدة (مثل Filament, Reverb, أو Octane) من حيث الجدوى، والأداء، والأمان، قبل دمجها في بيئة الإنتاج.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Laravel Developer
     * ----------------------------------------------------- */

    skills: [
      "PHP Fundamentals",
      "Object-Oriented Programming (OOP)",
      "PSR Standards (PSR-4, PSR-12)",
      "Laravel Framework",
      "Eloquent ORM",
      "Laravel Blade Templating",
      "RESTful API Development",
      "API Resources & Transformers",
      "Laravel Sanctum & Passport",
      "Database Design & Normalization",
      "MySQL / PostgreSQL",
      "Migrations, Seeders, and Factories",
      "Authentication & Authorization",
      "Gates and Policies",
      "Spatie Laravel Permission",
      "Laravel Livewire",
      "Inertia.js",
      "Vue.js / React (Laravel Integration)",
      "Queues and Background Jobs",
      "Events and Listeners",
      "Task Scheduling (Cron)",
      "Caching Strategies (Redis, Memcached)",
      "Performance Optimization",
      "Application Security (XSS, CSRF, SQLi Prevention)",
      "Automated Testing",
      "PHPUnit",
      "Pest PHP",
      "Feature Testing",
      "Unit Testing",
      "Composer & Dependency Management",
      "Artisan CLI",
      "Laravel Mix / Vite",
      "Git & GitHub / GitLab",
      "CI/CD Pipelines (GitHub Actions)",
      "Docker & Containerization",
      "Laravel Forge / Envoyer",
      "Nginx / Apache Configuration",
      "Debugging & Profiling (Laravel Telescope, Ray)",
      "Problem Solving",
      "Technical Documentation",
      "Team Collaboration",
      "Agile & Scrum",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Laravel Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير البرمجيات / تطوير الواجهات الخلفية (Laravel)",

      level: "الدور الوظيفي",

      title: "Laravel Developer",

      arabicTitle: "مطور لارافيل",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات الاحترافية والمشروعات التطبيقية والمشكلات والحلول ومؤشرات الأداء اللازمة لتصميم وتطوير وبناء تطبيقات ويب قوية وآمنة وقابلة للتوسع باستخدام PHP وإطار عمل Laravel.",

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
        "يقوم Laravel Developer بتصميم وتطوير وصيانة الواجهات الخلفية (Backend) وتطبيقات الويب باستخدام PHP وإطار عمل Laravel. يعمل على بناء واجهات برمجة التطبيقات (RESTful APIs)، وإدارة قواعد البيانات عبر Eloquent ORM، وتنفيذ أنظمة المصادقة والصلاحيات، ومعالجة المهام في الخلفية (Queues & Jobs)، وكتابة الاختبارات الآلية، وضمان أمان وأداء التطبيق، والتكامل السلس مع واجهات الواجهة الأمامية أو خدمات الطرف الثالث.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير تطبيقات الويب باستخدام PHP وإطار عمل Laravel",
        "تصميم قواعد البيانات وإنشاء Migrations و Seeders و Factories",
        "بناء واستعلام البيانات بكفاءة باستخدام Eloquent ORM والعلاقات المعقدة",
        "تطوير واجهات برمجة تطبيقات (RESTful APIs) آمنة وقابلة للتوسع",
        "تنفيذ أنظمة المصادقة والتفويض باستخدام Laravel Sanctum أو Passport",
        "إدارة حالة التطبيق والبيانات المؤقتة باستخدام Sessions و Cache و Redis",
        "بناء واجهات مستخدم ديناميكية وتفاعلية باستخدام Blade أو Livewire أو Inertia.js",
        "معالجة المهام الثقيلة في الخلفية باستخدام Queues و Jobs",
        "أتمتة المهام الدورية والعمليات المجدولة باستخدام Laravel Task Scheduling",
        "تطبيق مبادئ الأمان والحماية من ثغرات XSS و CSRF و SQL Injection",
        "كتابة اختبارات Unit و Feature شاملة باستخدام PHPUnit أو Pest",
        "تحسين أداء التطبيق واستعلامات قاعدة البيانات وتجنب مشكلة N+1",
        "إدارة الحزم والتبعيات البرمجية بكفاءة باستخدام Composer",
        "استخدام Laravel Artisan CLI لزيادة الإنتاجية وأتمتة المهام المتكررة",
        "نشر وإدارة التطبيقات على الخوادم باستخدام Laravel Forge أو Envoyer أو Docker",
        "اكتشاف الأخطاء ومراقبة الأداء باستخدام Laravel Telescope و Logs",
        "إدارة الإصدارات والتعاون على الكود باستخدام Git و GitHub/GitLab",
        "العمل ضمن فرق تطوير البرمجيات باتباع منهجيات Agile و Scrum",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في تطوير PHP و Laravel و Eloquent ORM وبناء واجهات برمجة التطبيقات وتطوير الواجهات الخلفية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Laravel Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور لارافيل حسب مستوى الخبرة، بداية من بناء نماذج البيانات وواجهات API البسيطة، وحتى تصميم هندسة النظام، وتحسين أداء قواعد البيانات، وقيادة فريق التطوير الخلفي.",

      junior: "Junior Laravel Developer",

      senior: "Senior Laravel Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة النظرية والمهارات البرمجية والأدوات والمشروعات التطبيقية والمشكلات التقنية ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Software Development / Backend Development (Laravel)",

      level: "ROLE PROFILE",

      title: "Laravel Developer",

      arabicTitle: "Laravel Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and performance metrics for designing, building, and maintaining robust, secure, and scalable web applications using PHP and the Laravel framework.",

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
        "A Laravel Developer designs, develops, and maintains backend systems and web applications using PHP and the Laravel framework. The role involves building RESTful APIs, managing databases via Eloquent ORM, implementing authentication and authorization systems, processing background tasks (Queues & Jobs), writing automated tests, ensuring application security and performance, and seamlessly integrating with frontend interfaces or third-party services.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Developing web applications using PHP and the Laravel framework",
        "Designing databases and creating Migrations, Seeders, and Factories",
        "Building and querying data efficiently using Eloquent ORM and complex relationships",
        "Developing secure and scalable RESTful APIs",
        "Implementing authentication and authorization using Laravel Sanctum or Passport",
        "Managing application state and temporary data using Sessions, Cache, and Redis",
        "Building dynamic and interactive user interfaces using Blade, Livewire, or Inertia.js",
        "Processing heavy background tasks using Queues and Jobs",
        "Automating recurring tasks and scheduled operations using Laravel Task Scheduling",
        "Applying security best practices to prevent XSS, CSRF, and SQL Injection",
        "Writing comprehensive Unit and Feature tests using PHPUnit or Pest",
        "Optimizing application performance and database queries, avoiding N+1 problems",
        "Managing packages and software dependencies efficiently using Composer",
        "Utilizing Laravel Artisan CLI to boost productivity and automate repetitive tasks",
        "Deploying and managing applications on servers using Laravel Forge, Envoyer, or Docker",
        "Debugging and monitoring application performance using Laravel Telescope and Logs",
        "Managing source code and collaborating using Git and GitHub/GitLab",
        "Working within software development teams following Agile and Scrum methodologies",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering PHP, Laravel, Eloquent ORM, RESTful API development, and modern backend engineering.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Laravel Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a Laravel Developer at different experience levels, from building data models and simple APIs to designing system architecture, optimizing database performance, and leading backend development teams.",

      junior: "Junior Laravel Developer",

      senior: "Senior Laravel Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines theoretical knowledge, programming skills, professional tools, practical projects, technical troubleshooting, performance metrics, and daily work examples in one place.",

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
      "[Laravel Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-laravel-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Laravel Developer] Failed to register profile.");

    return;
  }

  console.info("[Laravel Developer] Profile registered successfully.");
})();
