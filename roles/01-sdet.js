(() => {
  "use strict";

  /* =========================================================
   * 1. Software Development Engineer in Test (SDET) DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * Software Development Engineer in Test (SDET)
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "source-yt-1",
          title: "LambdaTest",
          url: "https://www.youtube.com/@LambdaTest",
          note: "شروحات عملية في Automation Testing وSelenium وPlaywright وCypress واختبار التطبيقات.",
        },
        {
          id: "source-yt-2",
          title: "Test Automation University",
          url: "https://testautomationu.applitools.com/",
          note: "دورات تعليمية متخصصة في Test Automation وProgramming وAPI Testing وأطر الاختبار.",
        },
        {
          id: "source-yt-3",
          title: "Selenium",
          url: "https://www.youtube.com/@SeleniumHQ",
          note: "تعلم Selenium WebDriver وأتمتة اختبارات المتصفحات.",
        },
        {
          id: "source-yt-4",
          title: "Playwright",
          url: "https://www.youtube.com/@Playwrightdev",
          note: "تعلم أتمتة اختبارات الويب باستخدام Playwright وكتابة اختبارات موثوقة.",
        },
        {
          id: "source-yt-5",
          title: "Cypress",
          url: "https://www.youtube.com/@Cypressio",
          note: "شروحات اختبار تطبيقات الويب باستخدام Cypress وكتابة End-to-End Tests.",
        },
        {
          id: "source-yt-6",
          title: "Postman",
          url: "https://www.youtube.com/@postman",
          note: "تعلم API Testing وAPI Automation واختبار خدمات REST.",
        },
        {
          id: "source-yt-7",
          title: "freeCodeCamp",
          url: "https://www.youtube.com/@freecodecamp",
          note: "دروس في Python وJava وJavaScript وSoftware Testing وAutomation Frameworks.",
        },
        {
          id: "source-yt-8",
          title: "Automation Step by Step",
          url: "https://www.youtube.com/@RaghavPal",
          note: "تطبيقات عملية في Selenium وAPI Testing وJenkins وCI/CD وأتمتة الاختبارات.",
        },
        {
          id: "source-yt-9",
          title: "Naveen AutomationLabs",
          url: "https://www.youtube.com/@NaveenAutomationLabs",
          note: "محتوى متخصص في Automation Frameworks وSelenium وAPI Testing وJava.",
        },
        {
          id: "source-yt-10",
          title: "Gaurav Singh",
          url: "https://www.youtube.com/@TestingMiniBytes",
          note: "شروحات عملية في Software Testing وAutomation Testing وTest Framework Design.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Selenium",
          url: "https://www.facebook.com/SeleniumHQ/",
          note: "متابعة أخبار Selenium وأدوات أتمتة اختبارات المتصفحات.",
        },
        {
          id: "source-fb-2",
          title: "Postman",
          url: "https://www.facebook.com/getpostman/",
          note: "متابعة تحديثات Postman وAPI Development وAPI Testing.",
        },
        {
          id: "source-fb-3",
          title: "LambdaTest",
          url: "https://www.facebook.com/LambdaTest/",
          note: "محتوى حول Cross-Browser Testing وAutomation Testing.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Postman",
          url: "https://www.instagram.com/postman/",
          note: "محتوى تعليمي وأخبار حول API Development وTesting.",
        },
        {
          id: "source-ig-2",
          title: "freeCodeCamp",
          url: "https://www.instagram.com/freecodecamp/",
          note: "محتوى تعليمي في البرمجة وتطوير البرمجيات.",
        },
        {
          id: "source-ig-3",
          title: "Selenium",
          url: "https://www.instagram.com/seleniumhq/",
          note: "متابعة أخبار وأدوات Selenium Automation.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Software Testing Stack Exchange",
          url: "https://sqa.stackexchange.com/",
          note: "مجتمع متخصص في Software Testing وAutomation وQuality Engineering.",
        },
        {
          id: "source-community-2",
          title: "Reddit Quality Assurance",
          url: "https://www.reddit.com/r/QualityAssurance/",
          note: "مناقشات وتجارب عملية حول QA وSDET والمسارات المهنية.",
        },
        {
          id: "source-community-3",
          title: "Reddit Software Testing",
          url: "https://www.reddit.com/r/softwaretesting/",
          note: "مجتمع لمناقشة أدوات الاختبار ومشكلات Automation وطرق تحسين جودة البرمجيات.",
        },
        {
          id: "source-community-4",
          title: "Ministry of Testing",
          url: "https://www.ministryoftesting.com/",
          note: "مجتمع عالمي لمتخصصي Software Testing وQuality Engineering.",
        },
        {
          id: "source-community-5",
          title: "Selenium Users",
          url: "https://groups.google.com/g/selenium-users",
          note: "مناقشات تقنية حول Selenium WebDriver ومشكلاته واستخداماته.",
        },
        {
          id: "source-community-6",
          title: "Playwright Community",
          url: "https://github.com/microsoft/playwright",
          note: "متابعة المشروع والمشاركة في مناقشة المشكلات والتطوير عبر GitHub.",
        },
        {
          id: "source-community-7",
          title: "Test Automation University Community",
          url: "https://testautomationu.applitools.com/",
          note: "مصادر تعليمية ومسارات تدريبية لمتخصصي Automation Testing.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمفاهيم والاختصارات
     * Software Development Engineer in Test (SDET)
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "SDET Fundamentals",
        url: "https://testautomationu.applitools.com/",
        note: "فهم دور SDET في الجمع بين Software Development وQuality Engineering وTest Automation.",
      },
      {
        id: "knowledge-2",
        title: "Software Testing Fundamentals",
        url: "https://www.istqb.org/",
        note: "أساسيات اختبار البرمجيات ومبادئ الاختبار ومراحل الاختبار وأنواع الاختبارات.",
      },
      {
        id: "knowledge-3",
        title: "Software Development Life Cycle (SDLC)",
        url: "https://www.atlassian.com/agile/software-development",
        note: "فهم دورة حياة تطوير البرمجيات من تحليل المتطلبات والتصميم إلى التطوير والاختبار والنشر.",
      },
      {
        id: "knowledge-4",
        title: "Software Testing Life Cycle (STLC)",
        url: "https://www.istqb.org/",
        note: "مراحل دورة اختبار البرمجيات بداية من تحليل المتطلبات وحتى إغلاق الاختبارات.",
      },
      {
        id: "knowledge-5",
        title: "Programming Fundamentals",
        url: "https://www.freecodecamp.org/learn/",
        note: "تعلم أساسيات البرمجة باستخدام Java أو Python أو JavaScript لبناء اختبارات آلية.",
      },
      {
        id: "knowledge-6",
        title: "Object-Oriented Programming (OOP)",
        url: "https://docs.oracle.com/javase/tutorial/java/concepts/",
        note: "فهم Classes وObjects وInheritance وEncapsulation وPolymorphism لبناء Automation Frameworks.",
      },
      {
        id: "knowledge-7",
        title: "Data Structures & Algorithms",
        url: "https://leetcode.com/",
        note: "فهم هياكل البيانات والخوارزميات وتحسين جودة وكفاءة كود الاختبارات.",
      },
      {
        id: "knowledge-8",
        title: "Selenium WebDriver",
        url: "https://www.selenium.dev/documentation/",
        note: "أتمتة اختبارات المتصفحات والتعامل مع العناصر والنماذج والتنقل والتفاعلات.",
      },
      {
        id: "knowledge-9",
        title: "Playwright",
        url: "https://playwright.dev/docs/intro",
        note: "تعلم Browser Automation وEnd-to-End Testing باستخدام Playwright.",
      },
      {
        id: "knowledge-10",
        title: "Cypress",
        url: "https://docs.cypress.io/",
        note: "اختبار تطبيقات الويب وتنفيذ End-to-End وComponent Testing.",
      },
      {
        id: "knowledge-11",
        title: "WebDriver Protocol",
        url: "https://www.w3.org/TR/webdriver2/",
        note: "فهم البروتوكول القياسي للتحكم في المتصفحات وتنفيذ اختبارات الويب الآلية.",
      },
      {
        id: "knowledge-12",
        title: "Test Automation Framework Design",
        url: "https://testautomationu.applitools.com/",
        note: "تصميم Automation Frameworks قابلة لإعادة الاستخدام والصيانة والتوسع.",
      },
      {
        id: "knowledge-13",
        title: "Page Object Model (POM)",
        url: "https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/",
        note: "تنظيم كود اختبارات الواجهات وفصل عناصر الصفحة عن منطق الاختبار.",
      },
      {
        id: "knowledge-14",
        title: "API Testing Fundamentals",
        url: "https://learning.postman.com/docs/",
        note: "اختبار REST APIs والتحقق من Requests وResponses وStatus Codes والبيانات.",
      },
      {
        id: "knowledge-15",
        title: "REST API Architecture",
        url: "https://restfulapi.net/",
        note: "فهم REST Principles وHTTP Methods وEndpoints وResources وتصميم واجهات API.",
      },
      {
        id: "knowledge-16",
        title: "GraphQL Testing",
        url: "https://graphql.org/learn/",
        note: "فهم GraphQL Queries وMutations وSchemas واختبار واجهات GraphQL.",
      },
      {
        id: "knowledge-17",
        title: "HTTP Protocol",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        note: "فهم HTTP Methods وHeaders وStatus Codes وCookies وAuthentication.",
      },
      {
        id: "knowledge-18",
        title: "JSON & XML",
        url: "https://www.json.org/",
        note: "قراءة وتحليل والتحقق من البيانات المستخدمة في Requests وAPI Responses.",
      },
      {
        id: "knowledge-19",
        title: "SQL & Database Testing",
        url: "https://www.postgresql.org/docs/",
        note: "اختبار قواعد البيانات والتحقق من البيانات والعلاقات والاستعلامات باستخدام SQL.",
      },
      {
        id: "knowledge-20",
        title: "Database Transactions",
        url: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
        note: "فهم Transactions وACID Properties والتحقق من سلامة البيانات أثناء تنفيذ العمليات.",
      },
      {
        id: "knowledge-21",
        title: "Git & Version Control",
        url: "https://git-scm.com/doc",
        note: "إدارة إصدارات كود الاختبارات والتعاون مع المطورين باستخدام Git وBranches وPull Requests.",
      },
      {
        id: "knowledge-22",
        title: "JUnit",
        url: "https://junit.org/junit5/docs/current/user-guide/",
        note: "كتابة وتشغيل Unit Tests باستخدام Java وتنظيم نتائج الاختبارات.",
      },
      {
        id: "knowledge-23",
        title: "TestNG",
        url: "https://testng.org/",
        note: "تنظيم الاختبارات باستخدام Test Suites وAnnotations وData Providers وParallel Execution.",
      },
      {
        id: "knowledge-24",
        title: "Pytest",
        url: "https://docs.pytest.org/",
        note: "بناء وتشغيل اختبارات Python باستخدام Fixtures وAssertions وPlugins.",
      },
      {
        id: "knowledge-25",
        title: "BDD & Gherkin",
        url: "https://cucumber.io/docs/gherkin/",
        note: "كتابة سيناريوهات الاختبار بصيغة Given وWhen وThen وربط المتطلبات بالاختبارات.",
      },
      {
        id: "knowledge-26",
        title: "Behavior-Driven Development (BDD)",
        url: "https://cucumber.io/docs/bdd/",
        note: "التعاون بين Business وDevelopment وTesting باستخدام سيناريوهات سلوكية واضحة.",
      },
      {
        id: "knowledge-27",
        title: "CI/CD Fundamentals",
        url: "https://docs.github.com/en/actions",
        note: "دمج الاختبارات الآلية في عمليات Build وIntegration وDeployment.",
      },
      {
        id: "knowledge-28",
        title: "Jenkins",
        url: "https://www.jenkins.io/doc/",
        note: "تشغيل Automation Tests تلقائيًا وإدارة Pipelines وربط الاختبارات بعمليات التطوير.",
      },
      {
        id: "knowledge-29",
        title: "Docker Fundamentals",
        url: "https://docs.docker.com/get-started/",
        note: "تشغيل بيئات الاختبار داخل Containers لضمان الاتساق بين بيئات التطوير والاختبار.",
      },
      {
        id: "knowledge-30",
        title: "Kubernetes Testing Basics",
        url: "https://kubernetes.io/docs/home/",
        note: "فهم بيئات Kubernetes واختبار التطبيقات والخدمات التي تعمل داخل Clusters.",
      },
      {
        id: "knowledge-31",
        title: "Performance Testing",
        url: "https://grafana.com/docs/k6/latest/",
        note: "اختبار الأداء وتحليل Load وStress وSpike Testing وقياس استجابة الأنظمة.",
      },
      {
        id: "knowledge-32",
        title: "Security Testing Fundamentals",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "فهم أساسيات اختبار أمان تطبيقات الويب واكتشاف المخاطر الشائعة بصورة مصرح بها.",
      },
      {
        id: "knowledge-33",
        title: "OWASP Top 10",
        url: "https://owasp.org/www-project-top-ten/",
        note: "التعرف على أشهر مخاطر أمن تطبيقات الويب وكيفية مراعاتها أثناء اختبار الجودة.",
      },
      {
        id: "knowledge-34",
        title: "Test-Driven Development (TDD)",
        url: "https://martinfowler.com/bliki/TestDrivenDevelopment.html",
        note: "فهم منهجية كتابة الاختبارات قبل تنفيذ الكود وتحسين تصميم البرمجيات.",
      },
      {
        id: "knowledge-35",
        title: "Microservices Testing",
        url: "https://martinfowler.com/articles/microservices.html",
        note: "اختبار الأنظمة المبنية على Microservices والتحقق من التواصل بين الخدمات.",
      },
      {
        id: "knowledge-36",
        title: "Contract Testing",
        url: "https://docs.pact.io/",
        note: "التحقق من توافق العقود بين الخدمات والمستهلكين في الأنظمة الموزعة.",
      },
      {
        id: "knowledge-37",
        title: "Test Reporting & Metrics",
        url: "https://allurereport.org/docs/",
        note: "تحليل نتائج الاختبارات ومعدلات النجاح والفشل والتغطية وتوليد تقارير واضحة.",
      },
      {
        id: "knowledge-38",
        title: "Flaky Tests Management",
        url: "https://martinfowler.com/articles/nonDeterminism.html",
        note: "فهم الاختبارات غير المستقرة وأسباب اختلاف نتائجها وتحسين موثوقية Automation Suites.",
      },
      {
        id: "knowledge-39",
        title: "Mobile Automation Testing",
        url: "https://appium.io/docs/en/latest/",
        note: "أتمتة اختبار تطبيقات Android وiOS باستخدام Appium.",
      },
      {
        id: "knowledge-40",
        title: "Quality Engineering",
        url: "https://www.ministryoftesting.com/",
        note: "فهم دور هندسة الجودة في دورة تطوير البرمجيات ودمج الجودة في جميع مراحل الإنتاج.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * Software Development Engineer in Test (SDET)
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Manual Test Case Design",
          year: 1950,
          url: "https://www.istqb.org/",
          note: "تصميم حالات الاختبار يدويًا قبل وجود أدوات Test Management، عن طريق كتابة خطوات الاختبار والنتائج المتوقعة على الورق، وتحديد المدخلات والحالات الطبيعية والاستثنائية.",
        },
        {
          id: "before-2",
          title: "Desk Checking",
          year: 1960,
          url: "https://www.istqb.org/",
          note: "مراجعة منطق البرنامج والكود يدويًا خطوة بخطوة، ومحاولة تتبع مسار التنفيذ واكتشاف الأخطاء قبل تشغيل البرنامج أو أثناء مراجعته.",
        },
        {
          id: "before-3",
          title: "Flowcharts and Decision Tables",
          year: 1970,
          url: "https://www.istqb.org/",
          note: "رسم مسارات البرنامج وشروط اتخاذ القرار باستخدام Flowcharts وDecision Tables لتحديد سيناريوهات الاختبار والحالات المختلفة التي يجب التحقق منها.",
        },
        {
          id: "before-4",
          title: "Paper-Based Test Logs",
          year: 1970,
          url: "https://www.istqb.org/",
          note: "تسجيل نتائج الاختبارات يدويًا في دفاتر وجداول ورقية، مع توثيق Pass وFail والخطوات التي أدت إلى ظهور المشكلة.",
        },
        {
          id: "before-5",
          title: "Manual Defect Tracking",
          year: 1980,
          url: "https://www.istqb.org/",
          note: "تسجيل الأخطاء ومتابعتها يدويًا باستخدام نماذج وتقارير ورقية، مع وصف المشكلة والبيئة التي ظهرت فيها والأولوية والمسؤول عن إصلاحها.",
        },
        {
          id: "before-6",
          title: "Manual Regression Testing",
          year: 1990,
          url: "https://www.istqb.org/",
          note: "إعادة تنفيذ الاختبارات السابقة يدويًا بعد كل تعديل في البرنامج للتأكد من أن إصلاح Bug أو إضافة Feature جديدة لم تؤثر على وظائف أخرى.",
        },
        {
          id: "before-7",
          title: "Manual Browser Compatibility Testing",
          year: 1995,
          url: "https://developer.mozilla.org/en-US/docs/Web",
          note: "فتح المواقع يدويًا على متصفحات وأنظمة تشغيل مختلفة، ومراجعة اختلافات عرض الصفحات وسلوك JavaScript وCSS واكتشاف مشكلات التوافق.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "JUnit",
          year: 1997,
          url: "https://junit.org/",
          note: "إطار عمل Java لاختبار الوحدات البرمجية باستخدام Assertions وTest Methods، ويُستخدم كأساس لكثير من Java Automation Frameworks.",
        },
        {
          id: "tool-2",
          title: "Apache JMeter",
          year: 1998,
          url: "https://jmeter.apache.org/",
          note: "اختبار أداء التطبيقات وواجهات API وتنفيذ Load Testing وStress Testing وقياس استجابة الأنظمة تحت أحمال مختلفة.",
        },
        {
          id: "tool-3",
          title: "Selenium WebDriver",
          year: 2004,
          url: "https://www.selenium.dev/",
          note: "أتمتة اختبارات المتصفحات باستخدام لغات مثل Java وPython وJavaScript، والتحكم في عناصر الواجهة ومحاكاة تفاعلات المستخدم.",
        },
        {
          id: "tool-4",
          title: "TestNG",
          year: 2004,
          url: "https://testng.org/",
          note: "إدارة Test Suites وParallel Testing وData-Driven Testing وتنظيم الاختبارات باستخدام Java Annotations.",
        },
        {
          id: "tool-5",
          title: "Maven",
          year: 2004,
          url: "https://maven.apache.org/",
          note: "إدارة Dependencies وبناء وتشغيل مشاريع Automation Testing باستخدام Java، وتنظيم الاختبارات وإضافات التنفيذ والتقارير.",
        },
        {
          id: "tool-6",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات كود الاختبارات وتتبع التعديلات وإنشاء Branches وMerges والتعاون في تطوير Automation Frameworks.",
        },
        {
          id: "tool-7",
          title: "Cucumber",
          year: 2008,
          url: "https://cucumber.io/",
          note: "تنفيذ Behavior-Driven Development (BDD) وكتابة سيناريوهات الاختبار باستخدام Gherkin بصيغة Given وWhen وThen لتسهيل التعاون بين QA وDevelopers وBusiness Teams.",
        },
        {
          id: "tool-8",
          title: "JIRA",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة المهام والـ Bugs وTest Activities ضمن فرق Agile، ومتابعة دورة حياة المشكلة من تسجيلها حتى إصلاحها والتحقق منها.",
        },
        {
          id: "tool-9",
          title: "IntelliJ IDEA",
          year: 2001,
          url: "https://www.jetbrains.com/idea/",
          note: "بيئة تطوير متكاملة لتطوير Automation Frameworks واختبارات Java وتصحيح الأخطاء البرمجية وإدارة المشاريع.",
        },
        {
          id: "tool-10",
          title: "Pytest",
          year: 2009,
          url: "https://pytest.org/",
          note: "كتابة وتشغيل اختبارات Python وإدارة Fixtures وAssertions وParameterized Tests، مع دعم إضافات لتوسيع قدرات الاختبار.",
        },
        {
          id: "tool-11",
          title: "Jenkins",
          year: 2011,
          url: "https://www.jenkins.io/",
          note: "إنشاء CI/CD Pipelines لتشغيل الاختبارات الآلية تلقائيًا بعد تغييرات الكود، ومتابعة نتائج التنفيذ وإرسال تقارير الفشل.",
        },
        {
          id: "tool-12",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وإنشاء Collections وتشغيل API Automation والتحقق من Status Codes وResponse Bodies وAuthentication.",
        },
        {
          id: "tool-13",
          title: "Rest Assured",
          year: 2010,
          url: "https://rest-assured.io/",
          note: "اختبار REST APIs باستخدام Java والتحقق من Requests وResponses وStatus Codes وHeaders وJSON Data ضمن Automated Test Suites.",
        },
        {
          id: "tool-14",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "إنشاء بيئات اختبار موحدة باستخدام Containers، لتشغيل التطبيقات وقواعد البيانات وخدمات الاختبار بنفس الإعدادات عبر أجهزة الفريق وCI Pipelines.",
        },
        {
          id: "tool-15",
          title: "Appium",
          year: 2013,
          url: "https://appium.io/",
          note: "أتمتة اختبارات تطبيقات الموبايل على Android وiOS، والتحكم في عناصر التطبيق ومحاكاة تفاعلات المستخدم على الأجهزة الحقيقية والمحاكيات.",
        },
        {
          id: "tool-16",
          title: "IntelliJ IDEA",
          year: 2001,
          url: "https://www.jetbrains.com/idea/",
          note: "بيئة تطوير متكاملة لكتابة Java Automation Frameworks وتشغيل الاختبارات وتصحيح الأخطاء وإدارة Dependencies.",
        },
        {
          id: "tool-17",
          title: "Karate",
          year: 2017,
          url: "https://karatelabs.io/",
          note: "تنفيذ API Testing وWeb Automation وبعض اختبارات الأداء باستخدام Framework موحد، مع كتابة سيناريوهات الاختبار بصيغة سهلة القراءة.",
        },
        {
          id: "tool-18",
          title: "Cypress",
          year: 2017,
          url: "https://www.cypress.io/",
          note: "تنفيذ End-to-End Testing وComponent Testing لتطبيقات الويب، مع أدوات مدمجة لمراجعة الأخطاء والطلبات والتفاعلات أثناء الاختبار.",
        },
        {
          id: "tool-19",
          title: "Grafana k6",
          year: 2017,
          url: "https://grafana.com/oss/k6/",
          note: "تنفيذ Performance Testing وLoad Testing باستخدام JavaScript، وقياس استجابة APIs والخدمات تحت أحمال متزايدة.",
        },
        {
          id: "tool-20",
          title: "WireMock",
          year: 2011,
          url: "https://wiremock.org/",
          note: "إنشاء Mock APIs ومحاكاة استجابات الخدمات أثناء اختبار التكامل، بما في ذلك حالات النجاح والفشل والتأخير وأخطاء الخادم.",
        },
        {
          id: "tool-21",
          title: "Pact",
          year: 2013,
          url: "https://pact.io/",
          note: "تنفيذ Contract Testing والتحقق من التوافق بين الخدمات المختلفة، والتأكد من أن تغييرات API لا تكسر توقعات الأنظمة المستهلكة لها.",
        },
        {
          id: "tool-22",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "الاتصال بقواعد البيانات وتنفيذ SQL Queries والتحقق من البيانات الناتجة عن عمليات التطبيق، ومراجعة Database State أثناء الاختبار.",
        },
        {
          id: "tool-23",
          title: "pgAdmin",
          year: 1998,
          url: "https://www.pgadmin.org/",
          note: "إدارة PostgreSQL ومراجعة الجداول والاستعلامات وبيانات الاختبار والتحقق من نتائج عمليات التطبيق على قاعدة البيانات.",
        },
        {
          id: "tool-24",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة المشاريع البرمجية وإدارة Pull Requests ومراجعة الأكواد والتعاون في تطوير Automation Frameworks.",
        },
        {
          id: "tool-25",
          title: "GitHub Actions",
          year: 2019,
          url: "https://github.com/features/actions",
          note: "تشغيل الاختبارات الآلية ضمن CI/CD Workflows عند Push أو Pull Request، وإظهار نتائج الاختبارات وإيقاف الدمج عند فشل الشروط المطلوبة.",
        },
        {
          id: "tool-26",
          title: "Azure DevOps",
          year: 2018,
          url: "https://azure.microsoft.com/en-us/products/devops",
          note: "إدارة Work Items وTest Plans وTest Cases وCI/CD Pipelines، وربط نتائج الاختبارات بدورة تطوير وتسليم البرمجيات.",
        },
        {
          id: "tool-27",
          title: "Playwright",
          year: 2020,
          url: "https://playwright.dev/",
          note: "أتمتة اختبارات الويب ودعم Chromium وFirefox وWebKit، مع إمكانيات Auto-waiting وParallel Execution وTrace Viewer وAPI Testing.",
        },
        {
          id: "tool-28",
          title: "Allure Report",
          year: 2012,
          url: "https://allurereport.org/",
          note: "إنشاء تقارير مرئية لنتائج Automation Testing وتحليل حالات الاختبار وعرض Steps وAttachments وScreenshots ونتائج التنفيذ.",
        },
        {
          id: "tool-29",
          title: "Allure CLI",
          year: 2012,
          url: "https://allurereport.org/docs/",
          note: "تشغيل أوامر إنشاء وعرض تقارير Allure اعتمادًا على ملفات نتائج الاختبارات التي تنتجها أطر الأتمتة المختلفة.",
        },
        {
          id: "tool-30",
          title: "SonarQube",
          year: 2006,
          url: "https://www.sonarsource.com/products/sonarqube/",
          note: "تحليل جودة الكود واكتشاف Bugs وCode Smells وSecurity Issues ومراجعة Code Quality داخل مشاريع الاختبارات والتطبيقات.",
        },
        {
          id: "tool-31",
          title: "OWASP ZAP",
          year: 2010,
          url: "https://www.zaproxy.org/",
          note: "مراجعة أمن تطبيقات الويب واكتشاف بعض المخاطر الأمنية باستخدام Passive وActive Scanning ضمن بيئات اختبار مصرح بها.",
        },
        {
          id: "tool-32",
          title: "Burp Suite",
          year: 2003,
          url: "https://portswigger.net/burp",
          note: "تحليل طلبات واستجابات HTTP ومراجعة أمان تطبيقات الويب وفحص Authentication وSession Management ضمن نطاقات اختبار مصرح بها.",
        },
        {
          id: "tool-33",
          title: "Charles Proxy",
          year: 2002,
          url: "https://www.charlesproxy.com/",
          note: "فحص Network Traffic وطلبات API وتحليل الاتصال بين التطبيقات والخوادم، ويُستخدم أيضًا لمراجعة اتصالات تطبيقات الموبايل.",
        },
        {
          id: "tool-34",
          title: "Fiddler",
          year: 2003,
          url: "https://www.telerik.com/fiddler",
          note: "تحليل HTTP وHTTPS Traffic وفحص Requests وResponses أثناء الاختبار، واكتشاف مشكلات الاتصال والبيانات المرسلة والمستقبلة.",
        },
        {
          id: "tool-35",
          title: "BrowserStack",
          year: 2011,
          url: "https://www.browserstack.com/",
          note: "اختبار توافق المواقع والتطبيقات على متصفحات وأجهزة وأنظمة تشغيل مختلفة باستخدام Real Devices وCloud Browsers.",
        },
        {
          id: "tool-36",
          title: "TestRail",
          year: 2009,
          url: "https://www.testrail.com/",
          note: "إدارة Test Cases وTest Plans وTest Runs ومتابعة نتائج الاختبارات اليدوية والآلية وتنظيم تغطية الاختبار.",
        },
        {
          id: "tool-37",
          title: "Kubernetes",
          year: 2014,
          url: "https://kubernetes.io/",
          note: "إدارة وتشغيل التطبيقات والخدمات داخل بيئات Containers، ومساعدة فرق الاختبار على التحقق من سلوك التطبيقات الموزعة وبيئات Staging.",
        },
        {
          id: "tool-38",
          title: "IntelliJ IDEA",
          year: 2001,
          url: "https://www.jetbrains.com/idea/",
          note: "تطوير Automation Frameworks واختبارات Java وتصحيح الأخطاء البرمجية وإدارة مشاريع الاختبار.",
        },
        {
          id: "tool-39",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "كتابة وتشغيل اختبارات JavaScript وPython وTypeScript وتطوير Automation Scripts وإدارة ملفات الاختبار باستخدام Extensions وTerminal.",
        },
        {
          id: "tool-40",
          title: "PyCharm",
          year: 2010,
          url: "https://www.jetbrains.com/pycharm/",
          note: "بيئة تطوير Python لكتابة اختبارات Pytest وتطوير Automation Frameworks وتصحيح الأخطاء وإدارة بيئات التشغيل.",
        },
        {
          id: "tool-41",
          title: "npm",
          year: 2010,
          url: "https://www.npmjs.com/",
          note: "إدارة مكتبات JavaScript وDependencies المستخدمة في Automation Frameworks وتشغيل Test Scripts من خلال Package Scripts.",
        },
        {
          id: "tool-42",
          title: "Gradle",
          year: 2007,
          url: "https://gradle.org/",
          note: "إدارة بناء مشاريع Java وKotlin وتشغيل الاختبارات وإدارة Dependencies ضمن Build Pipelines.",
        },
        {
          id: "tool-43",
          title: "LambdaTest / TestMu AI",
          year: 2018,
          url: "https://www.testmuai.com/",
          note: "منصة Cloud Testing كانت تُعرف باسم LambdaTest وأصبحت TestMu AI، وتوفر اختبار المتصفحات والأجهزة وتشغيل Automation Suites. تُستخدم KaneAI ضمن المنصة لإنشاء الاختبارات بمساعدة الذكاء الاصطناعي.",
        },
        {
          id: "tool-44",
          title: "ReportPortal",
          year: 2016,
          url: "https://reportportal.io/",
          note: "إدارة نتائج الاختبارات الآلية وتحليل حالات الفشل وتتبع Flaky Tests وتجميع نتائج التنفيذ من Automation Frameworks المختلفة.",
        },
        {
          id: "tool-45",
          title: "Allure TestOps",
          year: 2018,
          url: "https://qameta.io/",
          note: "منصة لإدارة الاختبارات وتحليل النتائج ومتابعة Test Automation على مستوى الفرق، وربط Test Cases بنتائج التنفيذ والتقارير.",
        },
        {
          id: "tool-46",
          title: "LeetCode",
          year: 2015,
          url: "https://leetcode.com/",
          note: "التدرب على Data Structures وAlgorithms وتحسين مهارات البرمجة وحل المشكلات، وهي مهارات مهمة لبناء Automation Frameworks قوية.",
        },
        {
          id: "tool-47",
          title: "Swagger / OpenAPI",
          year: 2011,
          url: "https://swagger.io/",
          note: "استكشاف وتوثيق واختبار REST API اعتمادًا على مواصفات OpenAPI، وفهم Endpoints وParameters وSchemas وAuthentication قبل كتابة API Tests.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد AI لتحليل Requirements وكتابة Test Cases وTest Scenarios وBoundary Value Tests وEdge Cases، وشرح Automation Code ومساعدة QA Engineer في تحليل Bugs وكتابة Bug Reports.",
        },
        {
          id: "ai-2",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي داخل IDE لكتابة Selenium وPlaywright وPytest Scripts واقتراح Assertions وTest Data وشرح أخطاء الاختبارات وتحسين Automation Code.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "مساعد AI لتحليل متطلبات الأنظمة وكتابة Test Plans وAutomation Scripts ومراجعة Framework Architecture وتحليل Logs وStack Traces ومساعدة QA في تحديد أسباب فشل الاختبارات.",
        },
        {
          id: "ai-4",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "مساعد AI لتحليل وثائق المتطلبات وAPI Specifications وكتابة Test Scenarios وTest Data وAutomation Code، وشرح نتائج الاختبارات والأخطاء.",
        },
        {
          id: "ai-5",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "AI Code Editor يفهم Automation Repository ويساعد في إنشاء Test Frameworks وتعديل ملفات الاختبارات وتشغيل Scripts وإصلاح الأخطاء ومراجعة تغييرات متعددة الملفات.",
        },
        {
          id: "ai-6",
          title: "mabl",
          year: 2017,
          url: "https://www.mabl.com/",
          note: "منصة Agentic Testing لأتمتة اختبارات Web وMobile وAPI، وتساعد في إنشاء الاختبارات وتشغيلها وتحليل النتائج وصيانة الاختبارات عند تغير واجهة التطبيق.",
        },
        {
          id: "ai-7",
          title: "Applitools",
          year: 2013,
          url: "https://applitools.com/",
          note: "منصة Visual AI Testing لمقارنة لقطات الواجهات واكتشاف الاختلافات البصرية ومشكلات Layout وRendering التي قد لا تكشفها Assertions التقليدية.",
        },
        {
          id: "ai-8",
          title: "Katalon StudioAssist",
          year: 2024,
          url: "https://katalon.com/",
          note: "مساعد AI داخل منظومة Katalon لدعم إنشاء الاختبارات وتوليد Scripts وتحليل الأخطاء وتسريع Test Automation ضمن Web وMobile وAPI Testing.",
        },
        {
          id: "ai-9",
          title: "TestMu AI KaneAI",
          year: 2024,
          url: "https://www.testmuai.com/kane-ai/",
          note: "AI Testing Agent ينشئ Test Cases وAutomation Workflows من تعليمات باللغة الطبيعية، ويساعد في تنفيذ الاختبارات وصيانتها وتصديرها إلى أطر مثل Playwright وSelenium وAppium.",
        },
        {
          id: "ai-10",
          title: "testRigor",
          year: 2019,
          url: "https://testrigor.com/",
          note: "منصة AI Test Automation تتيح كتابة اختبارات بلغة قريبة من اللغة الطبيعية، وتشغيلها على Web وMobile وAPI وتقليل الاعتماد على كتابة Locators وScripts يدويًا.",
        },
        {
          id: "ai-11",
          title: "Tricentis Testim",
          year: 2016,
          url: "https://www.tricentis.com/products/automate-continuous-testing-tct/testim",
          note: "منصة AI-Assisted Test Automation تساعد في إنشاء اختبارات End-to-End وصيانة Locators وتقليل الاختبارات المتعطلة عند تغير عناصر واجهة المستخدم.",
        },
        {
          id: "ai-12",
          title: "Functionize",
          year: 2014,
          url: "https://www.functionize.com/",
          note: "منصة AI-Powered Testing لإنشاء اختبارات التطبيقات وتنفيذها وصيانتها، مع استخدام الذكاء الاصطناعي لفهم عناصر الواجهة وتقليل مجهود تحديث الاختبارات.",
        },
        {
          id: "ai-13",
          title: "QA Wolf",
          year: 2019,
          url: "https://www.qawolf.com/",
          note: "منصة وخدمة لأتمتة اختبارات End-to-End باستخدام Playwright وAppium، مع إنشاء الاختبارات وصيانتها وتحليل حالات الفشل. توفر إمكانية امتلاك الفريق لكود الاختبارات بدل الاعتماد على منصة مغلقة فقط.",
        },
        {
          id: "ai-14",
          title: "Momentic",
          year: 2023,
          url: "https://momentic.ai/",
          note: "منصة AI-Native لأتمتة اختبارات الويب والموبايل باستخدام تعليمات عالية المستوى، وتساعد في إنشاء خطوات الاختبار والتعامل مع تغييرات واجهة المستخدم وتقليل صيانة Locators.",
        },
        {
          id: "ai-15",
          title: "Autify Aximo",
          year: 2024,
          url: "https://autify.com/",
          note: "Agentic Testing من Autify يساعد على استكشاف التطبيقات وتنفيذ سيناريوهات الاختبار بصورة آلية، واكتشاف المشكلات أثناء التنقل في واجهات التطبيق.",
        },
        {
          id: "ai-16",
          title: "Playwright Test Agents",
          year: 2025,
          url: "https://playwright.dev/docs/test-agents",
          note: "مجموعة Agents رسمية من Playwright تشمل Planner لإنشاء Test Plans وGenerator لتوليد الاختبارات وHealer للمساعدة في إصلاح الاختبارات المتعطلة. مناسبة لفرق التطوير التي تريد الاحتفاظ باختباراتها ككود قابل للمراجعة.",
        },
        {
          id: "ai-17",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "Coding Agent يعمل من Terminal وIDE لفهم Automation Repository وكتابة Playwright وSelenium وPytest Tests وتشغيلها وتحليل Logs وإصلاح الاختبارات وتعديل عدة ملفات.",
        },
        {
          id: "ai-18",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "Coding Agent لتنفيذ مهام QA Automation داخل Codebase، مثل كتابة Test Suites وإصلاح Bugs وإضافة Assertions وتشغيل الاختبارات وتحليل نتائج التنفيذ وتجهيز تغييرات قابلة للمراجعة.",
        },
        {
          id: "ai-19",
          title: "Gemini CLI",
          year: 2025,
          url: "https://github.com/google-gemini/gemini-cli",
          note: "Terminal AI Agent يساعد في إنشاء وتعديل Automation Scripts وتشغيل Test Commands وتحليل Logs وStack Traces والعمل على ملفات المشروع باستخدام سياق Repository.",
        },
        {
          id: "ai-20",
          title: "GitHub Copilot Coding Agent",
          year: 2025,
          url: "https://github.com/features/copilot",
          note: "Agent يستقبل مهام من GitHub Issues ويحلل Repository وينفذ تغييرات في ملفات الاختبارات ويضيف Tests ويجهز Pull Requests لمراجعة QA Engineer وDeveloper.",
        },
        {
          id: "ai-21",
          title: "TestSprite",
          year: 2025,
          url: "https://www.testsprite.com/",
          note: "AI Testing Agent يساعد في تحليل متطلبات التطبيق واستكشاف الواجهة وتوليد Test Plans وAutomated Tests وتشغيلها، ويمكن دمجه مع Coding Agents للتحقق من التطبيقات التي يتم إنشاؤها.",
        },
        {
          id: "ai-22",
          title: "Qodo",
          year: 2023,
          url: "https://www.qodo.ai/",
          note: "منصة AI لمساعدة المطورين في كتابة Unit Tests ومراجعة الكود وتحليل التغييرات، وتوليد اختبارات تغطي الحالات المختلفة قبل دمج Pull Requests.",
        },
        {
          id: "ai-23",
          title: "Keploy",
          year: 2022,
          url: "https://keploy.io/",
          note: "أداة Open Source لتسجيل API Interactions وتحويلها إلى Test Cases وMocks قابلة لإعادة التشغيل، مع مساعدة في إنشاء اختبارات تكامل اعتمادًا على سلوك التطبيق الفعلي.",
        },
        {
          id: "ai-24",
          title: "DeepEval",
          year: 2023,
          url: "https://deepeval.com/",
          note: "إطار عمل لتقييم واختبار تطبيقات LLM وAI، وقياس جودة الإجابات والملاءمة والهلوسة واسترجاع المعلومات، ويُستخدم عند اختبار Chatbots وAI Features داخل المنتجات.",
        },
        {
          id: "ai-25",
          title: "promptfoo",
          year: 2023,
          url: "https://www.promptfoo.dev/",
          note: "أداة لاختبار وتقييم LLM Applications وPrompts، ومقارنة النماذج واكتشاف مشكلات مثل Prompt Injection وData Leakage وعدم الالتزام بالتعليمات.",
        },
        {
          id: "ai-26",
          title: "Langfuse",
          year: 2023,
          url: "https://langfuse.com/",
          note: "منصة Observability لتتبع طلبات LLM وPrompts وResponses وToken Usage وLatency، وتساعد QA Engineers في تحليل سلوك تطبيقات الذكاء الاصطناعي أثناء الاختبار وبعد النشر.",
        },
        {
          id: "ai-27",
          title: "MCP for Playwright",
          year: 2024,
          url: "https://github.com/microsoft/playwright-mcp",
          note: "ربط AI Agents بمتصفح حقيقي من خلال Model Context Protocol لتنفيذ Browser Interactions وفحص الصفحات وتجربة User Flows. يجب تقييد صلاحيات المتصفح والبيانات المتاحة للـAgent.",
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
        title: "Automated Testing Framework Development",
        url: "https://www.selenium.dev/documentation/",
        note: "Build a scalable automated testing framework using Java, Python, or JavaScript with reusable components, test utilities, assertions, and reporting.",
      },
      {
        id: "practice-2",
        title: "Selenium Web Automation",
        url: "https://www.selenium.dev/documentation/",
        note: "Automate real-world web application scenarios including login, registration, navigation, forms, and checkout workflows.",
      },
      {
        id: "practice-3",
        title: "Playwright End-to-End Testing",
        url: "https://playwright.dev/docs/intro",
        note: "Create end-to-end automated tests using Playwright, including browser interactions, assertions, fixtures, and cross-browser testing.",
      },
      {
        id: "practice-4",
        title: "Cypress Automation Project",
        url: "https://docs.cypress.io/",
        note: "Build automated UI tests using Cypress and validate user journeys, application behavior, and browser interactions.",
      },
      {
        id: "practice-5",
        title: "API Automation Testing",
        url: "https://rest-assured.io/",
        note: "Create automated API test suites covering HTTP methods, request parameters, headers, authentication, response validation, and negative scenarios.",
      },
      {
        id: "practice-6",
        title: "Postman API Test Automation",
        url: "https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/",
        note: "Write JavaScript assertions in Postman to validate API responses, status codes, response times, and data structures.",
      },
      {
        id: "practice-7",
        title: "Test Framework with Pytest",
        url: "https://docs.pytest.org/",
        note: "Develop a Python automation framework using Pytest fixtures, parametrization, markers, assertions, and reusable test functions.",
      },
      {
        id: "practice-8",
        title: "Mobile Application Automation",
        url: "https://appium.io/docs/en/latest/",
        note: "Automate Android and iOS application scenarios using Appium and validate mobile user journeys across different devices.",
      },
      {
        id: "practice-9",
        title: "BDD Testing with Cucumber",
        url: "https://cucumber.io/docs/",
        note: "Implement Behavior-Driven Development using Gherkin scenarios, feature files, step definitions, and automated acceptance tests.",
      },
      {
        id: "practice-10",
        title: "Database Testing Automation",
        url: "https://www.postgresql.org/docs/",
        note: "Create automated database validation tests covering CRUD operations, data integrity, relationships, and consistency between APIs and databases.",
      },
      {
        id: "practice-11",
        title: "CI/CD Test Integration",
        url: "https://docs.github.com/en/actions",
        note: "Integrate automated test suites into GitHub Actions pipelines and execute tests automatically during builds and deployments.",
      },
      {
        id: "practice-12",
        title: "Dockerized Test Environment",
        url: "https://docs.docker.com/",
        note: "Run automated testing frameworks inside Docker containers to create consistent and reproducible testing environments.",
      },
      {
        id: "practice-13",
        title: "Cross-Browser Testing",
        url: "https://www.selenium.dev/documentation/",
        note: "Validate application behavior across Chrome, Firefox, Safari, and Edge using automated browser testing.",
      },
      {
        id: "practice-14",
        title: "Performance Testing Automation",
        url: "https://k6.io/docs/",
        note: "Build performance test scenarios using k6 to measure response times, throughput, concurrent users, and application behavior under load.",
      },
      {
        id: "practice-15",
        title: "Visual Regression Testing",
        url: "https://playwright.dev/docs/test-snapshots",
        note: "Implement screenshot comparison tests to detect unintended visual changes across application releases.",
      },
      {
        id: "practice-16",
        title: "Test Data Management",
        url: "https://fakerjs.dev/",
        note: "Generate realistic test data, manage test fixtures, and create reusable datasets for automated testing scenarios.",
      },
      {
        id: "practice-17",
        title: "Parallel Test Execution",
        url: "https://playwright.dev/docs/test-parallel",
        note: "Configure parallel test execution to reduce test suite runtime while maintaining test isolation and reliability.",
      },
      {
        id: "practice-18",
        title: "Test Reporting and Allure Integration",
        url: "https://allurereport.org/docs/",
        note: "Generate detailed automated testing reports containing test results, execution history, screenshots, and failure information.",
      },
      {
        id: "practice-19",
        title: "Flaky Test Investigation",
        url: "https://martinfowler.com/articles/nonDeterminism.html",
        note: "Identify unstable automated tests caused by timing issues, shared state, network dependencies, and inconsistent test data.",
      },
      {
        id: "practice-20",
        title: "Contract Testing",
        url: "https://docs.pact.io/",
        note: "Implement consumer-driven contract testing to verify communication agreements between microservices and APIs.",
      },
      {
        id: "practice-21",
        title: "Microservices Integration Testing",
        url: "https://testcontainers.com/",
        note: "Create integration testing environments using containers to validate interactions between services, databases, and external dependencies.",
      },
      {
        id: "practice-22",
        title: "Accessibility Automation Testing",
        url: "https://www.deque.com/axe/",
        note: "Integrate accessibility checks into automated browser tests to identify common accessibility issues.",
      },
      {
        id: "practice-23",
        title: "Security Testing Automation",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "Build authorized automated security checks into application testing workflows to identify common security weaknesses.",
      },
      {
        id: "practice-24",
        title: "Test Automation Architecture",
        url: "https://martinfowler.com/articles/practical-test-pyramid.html",
        note: "Design a maintainable test architecture using unit, integration, API, and end-to-end testing layers.",
      },
      {
        id: "practice-25",
        title: "AI-Assisted Test Automation",
        url: "https://www.selenium.dev/documentation/",
        note: "Explore AI-assisted test generation, test case optimization, failure analysis, and maintenance of automated testing suites.",
      },
      {
        id: "practice-26",
        title: "Real-World SDET Portfolio Project",
        url: "https://github.com/",
        note: "Build a complete testing project covering UI automation, API testing, database validation, CI/CD integration, reporting, and technical documentation.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Element Not Found",
        url: "https://playwright.dev/docs/locators",
        note: "Review element locators, page structure, loading behavior, and element visibility. Prefer stable selectors over fragile positional selectors.",
      },
      {
        id: "troubleshooting-2",
        title: "Stale Element Reference",
        url: "https://www.selenium.dev/documentation/webdriver/troubleshooting/errors/",
        note: "Re-identify elements after DOM updates and avoid relying on previously stored element references when the page changes.",
      },
      {
        id: "troubleshooting-3",
        title: "Flaky Automated Tests",
        url: "https://martinfowler.com/articles/nonDeterminism.html",
        note: "Investigate timing dependencies, shared test data, asynchronous operations, external services, and inconsistent execution environments.",
      },
      {
        id: "troubleshooting-4",
        title: "Synchronization and Timeout Issues",
        url: "https://playwright.dev/docs/actionability",
        note: "Use appropriate condition-based waiting strategies and investigate slow network requests, delayed rendering, and asynchronous application behavior.",
      },
      {
        id: "troubleshooting-5",
        title: "Test Automation False Failures",
        url: "https://www.selenium.dev/documentation/webdriver/troubleshooting/",
        note: "Determine whether failures originate from application defects, test logic, environment instability, or incorrect assertions.",
      },
      {
        id: "troubleshooting-6",
        title: "API Response Validation Failure",
        url: "https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/",
        note: "Inspect response status codes, headers, payload structure, expected data types, and API contract changes.",
      },
      {
        id: "troubleshooting-7",
        title: "Authentication and Token Issues",
        url: "https://learning.postman.com/docs/sending-requests/authorization/",
        note: "Review token expiration, authentication configuration, permissions, environment variables, and session management.",
      },
      {
        id: "troubleshooting-8",
        title: "Browser Compatibility Failures",
        url: "https://playwright.dev/docs/browsers",
        note: "Compare browser versions, rendering behavior, supported features, browser configurations, and application-specific compatibility issues.",
      },
      {
        id: "troubleshooting-9",
        title: "Parallel Execution Conflicts",
        url: "https://playwright.dev/docs/test-parallel",
        note: "Investigate shared test data, concurrent database operations, common accounts, and dependencies between parallel tests.",
      },
      {
        id: "troubleshooting-10",
        title: "Test Data Dependency Problems",
        url: "https://fakerjs.dev/",
        note: "Use isolated test data, controlled setup and teardown, unique test records, and reliable cleanup procedures.",
      },
      {
        id: "troubleshooting-11",
        title: "Database Validation Mismatch",
        url: "https://www.postgresql.org/docs/",
        note: "Review database transactions, data types, relationships, asynchronous updates, and differences between expected and actual database records.",
      },
      {
        id: "troubleshooting-12",
        title: "CI/CD Pipeline Test Failures",
        url: "https://docs.github.com/en/actions",
        note: "Inspect pipeline logs, environment variables, dependencies, permissions, build configuration, and test execution artifacts.",
      },
      {
        id: "troubleshooting-13",
        title: "Docker Test Environment Issues",
        url: "https://docs.docker.com/engine/",
        note: "Review container configuration, networking, mounted volumes, environment variables, resource allocation, and dependency availability.",
      },
      {
        id: "troubleshooting-14",
        title: "Appium Mobile Automation Failures",
        url: "https://appium.io/docs/en/latest/",
        note: "Review device connectivity, application permissions, driver configuration, platform versions, and element identification.",
      },
      {
        id: "troubleshooting-15",
        title: "WebDriver Session Creation Failure",
        url: "https://www.selenium.dev/documentation/webdriver/",
        note: "Check browser and driver compatibility, browser installation, execution permissions, and session configuration.",
      },
      {
        id: "troubleshooting-16",
        title: "Broken Test Assertions",
        url: "https://docs.pytest.org/",
        note: "Review expected results, assertion logic, test requirements, application state, and data preparation.",
      },
      {
        id: "troubleshooting-17",
        title: "Unstable API Tests",
        url: "https://k6.io/docs/",
        note: "Investigate network instability, rate limits, inconsistent external dependencies, response time variations, and test environment availability.",
      },
      {
        id: "troubleshooting-18",
        title: "Performance Test Bottlenecks",
        url: "https://k6.io/docs/",
        note: "Analyze latency, throughput, resource utilization, concurrent requests, and server-side performance metrics.",
      },
      {
        id: "troubleshooting-19",
        title: "Memory Leaks During Test Execution",
        url: "https://developer.chrome.com/docs/devtools/memory-problems/",
        note: "Investigate unreleased resources, browser sessions, retained objects, event listeners, and long-running test processes.",
      },
      {
        id: "troubleshooting-20",
        title: "Screenshot Comparison Failures",
        url: "https://playwright.dev/docs/test-snapshots",
        note: "Review viewport dimensions, fonts, animations, dynamic content, browser rendering, and screenshot comparison thresholds.",
      },
      {
        id: "troubleshooting-21",
        title: "Test Reports Missing Results",
        url: "https://allurereport.org/docs/",
        note: "Review report configuration, result directories, test adapters, CI artifacts, and report generation steps.",
      },
      {
        id: "troubleshooting-22",
        title: "Microservices Integration Failures",
        url: "https://testcontainers.com/",
        note: "Investigate service dependencies, network communication, database availability, service readiness, and contract mismatches.",
      },
      {
        id: "troubleshooting-23",
        title: "Contract Testing Failures",
        url: "https://docs.pact.io/",
        note: "Review consumer expectations, provider responses, contract versions, and compatibility between dependent services.",
      },
      {
        id: "troubleshooting-24",
        title: "Test Execution Performance Problems",
        url: "https://playwright.dev/docs/test-parallel",
        note: "Analyze slow test cases, unnecessary browser initialization, redundant setup operations, and opportunities for safe parallel execution.",
      },
      {
        id: "troubleshooting-25",
        title: "JavaScript Async Test Failures",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
        note: "Review Promise handling, asynchronous execution, missing await statements, rejected promises, and unhandled exceptions.",
      },
      {
        id: "troubleshooting-26",
        title: "Automation Framework Maintenance Issues",
        url: "https://martinfowler.com/articles/practical-test-pyramid.html",
        note: "Refactor duplicated test logic, improve reusable components, remove obsolete tests, and maintain clear framework architecture.",
      },
      {
        id: "troubleshooting-27",
        title: "Test Environment Configuration Problems",
        url: "https://docs.docker.com/",
        note: "Validate environment-specific settings, dependency versions, secrets management, network access, and infrastructure configuration.",
      },
      {
        id: "troubleshooting-28",
        title: "Accessibility Test Failures",
        url: "https://www.deque.com/axe/",
        note: "Investigate missing labels, keyboard navigation, contrast issues, semantic HTML, and accessibility rule violations.",
      },
      {
        id: "troubleshooting-29",
        title: "Test Coverage Gaps",
        url: "https://martinfowler.com/articles/practical-test-pyramid.html",
        note: "Compare requirements with existing test scenarios and identify missing boundary cases, negative scenarios, and critical user journeys.",
      },
      {
        id: "troubleshooting-30",
        title: "Automated Test Suite Failure After Deployment",
        url: "https://github.com/",
        note: "Compare application releases, inspect changed components and API contracts, review test environment configuration, and identify regressions.",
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
          title: "Review Test Requirements",
          url: "https://www.atlassian.com/software/jira",
          note: "Review user stories, acceptance criteria, technical requirements, and existing test cases to understand expected application behavior.",
        },
        {
          id: "junior-day-2",
          title: "Write and Execute Test Cases",
          url: "https://www.guru99.com/test-case.html",
          note: "Create manual and automated test cases covering positive scenarios, negative scenarios, boundary conditions, and expected results.",
        },
        {
          id: "junior-day-3",
          title: "Develop Basic UI Automation",
          url: "https://playwright.dev/docs/intro",
          note: "Write automated browser tests for common user journeys such as login, registration, navigation, and form submission.",
        },
        {
          id: "junior-day-4",
          title: "Perform API Testing",
          url: "https://learning.postman.com/",
          note: "Validate API endpoints, request methods, response status codes, headers, payloads, and authentication behavior.",
        },
        {
          id: "junior-day-5",
          title: "Execute Regression Tests",
          url: "https://www.selenium.dev/documentation/",
          note: "Run existing automated tests to verify that recent application changes have not affected previously working functionality.",
        },
        {
          id: "junior-day-6",
          title: "Report and Track Bugs",
          url: "https://www.atlassian.com/software/jira",
          note: "Document defects with reproduction steps, expected results, actual results, screenshots, logs, and severity.",
        },
        {
          id: "junior-day-7",
          title: "Review Automation Test Results",
          url: "https://allurereport.org/docs/",
          note: "Analyze passed and failed tests, inspect execution reports, and investigate failures with guidance from senior engineers.",
        },
        {
          id: "junior-day-8",
          title: "Validate Database Records",
          url: "https://www.postgresql.org/docs/",
          note: "Execute basic SQL queries to verify application data, database records, and consistency between API responses and stored information.",
        },
        {
          id: "junior-day-9",
          title: "Participate in Code Reviews",
          url: "https://github.com/",
          note: "Review test automation code, understand framework conventions, and receive feedback on code quality and maintainability.",
        },
        {
          id: "junior-day-10",
          title: "Attend Agile Team Meetings",
          url: "https://www.atlassian.com/agile",
          note: "Participate in daily stand-ups, sprint planning, backlog refinement, and discussions with developers and QA team members.",
        },
        {
          id: "junior-day-11",
          title: "Maintain Automated Test Scripts",
          url: "https://playwright.dev/docs/intro",
          note: "Update selectors, assertions, test data, and automation scripts when application functionality changes.",
        },
        {
          id: "junior-day-12",
          title: "Prepare Testing Summary",
          url: "https://allurereport.org/docs/",
          note: "Prepare a daily summary of executed tests, detected defects, unresolved issues, and testing progress.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Design Test Automation Architecture",
          url: "https://martinfowler.com/articles/practical-test-pyramid.html",
          note: "Design scalable automation architecture, define testing layers, establish framework standards, and select suitable testing technologies.",
        },
        {
          id: "senior-day-2",
          title: "Lead Automation Framework Development",
          url: "https://playwright.dev/docs/intro",
          note: "Guide the development of reusable automation frameworks, shared utilities, test fixtures, reporting, and execution strategies.",
        },
        {
          id: "senior-day-3",
          title: "Define Test Automation Strategy",
          url: "https://martinfowler.com/articles/practical-test-pyramid.html",
          note: "Establish automation priorities, testing coverage targets, framework architecture, quality standards, and long-term automation objectives.",
        },
        {
          id: "senior-day-4",
          title: "Review Pull Requests and Test Code",
          url: "https://github.com/",
          note: "Review automation code, evaluate framework design decisions, identify maintainability issues, and provide technical feedback.",
        },
        {
          id: "senior-day-5",
          title: "Manage CI/CD Testing Pipelines",
          url: "https://docs.github.com/en/actions",
          note: "Monitor automated testing pipelines, optimize execution stages, manage test artifacts, and ensure reliable test feedback during deployments.",
        },
        {
          id: "senior-day-6",
          title: "Investigate Complex Test Failures",
          url: "https://martinfowler.com/articles/nonDeterminism.html",
          note: "Lead root cause analysis for intermittent failures, integration defects, environment instability, and complex automation issues.",
        },
        {
          id: "senior-day-7",
          title: "Lead API and Contract Testing",
          url: "https://docs.pact.io/",
          note: "Define API testing strategies, review service contracts, validate integrations, and ensure compatibility between distributed services.",
        },
        {
          id: "senior-day-8",
          title: "Review Performance Testing Results",
          url: "https://k6.io/docs/",
          note: "Analyze performance metrics, identify bottlenecks, review load test results, and collaborate with development and infrastructure teams.",
        },
        {
          id: "senior-day-9",
          title: "Coordinate with Development Teams",
          url: "https://www.atlassian.com/software/jira",
          note: "Work with developers, architects, product managers, and DevOps engineers to resolve quality issues and improve release readiness.",
        },
        {
          id: "senior-day-10",
          title: "Optimize Test Execution",
          url: "https://playwright.dev/docs/test-parallel",
          note: "Improve test execution speed, optimize parallelization, reduce redundant test cases, and improve overall pipeline efficiency.",
        },
        {
          id: "senior-day-11",
          title: "Establish Quality Metrics",
          url: "https://allurereport.org/docs/",
          note: "Monitor automation coverage, test stability, defect trends, execution duration, failure rates, and release quality indicators.",
        },
        {
          id: "senior-day-12",
          title: "Manage Test Environment Strategy",
          url: "https://testcontainers.com/",
          note: "Define reliable test environments, coordinate infrastructure requirements, manage dependencies, and improve environment consistency.",
        },
        {
          id: "senior-day-13",
          title: "Mentor Junior SDETs",
          url: "https://www.selenium.dev/documentation/",
          note: "Provide technical guidance, conduct code reviews, share automation best practices, and support professional development within the team.",
        },
        {
          id: "senior-day-14",
          title: "Review Release Quality",
          url: "https://github.com/",
          note: "Evaluate testing results, outstanding defects, regression coverage, and deployment risks before recommending release readiness.",
        },
        {
          id: "senior-day-15",
          title: "Improve Test Automation Reliability",
          url: "https://martinfowler.com/articles/nonDeterminism.html",
          note: "Identify flaky tests, improve test isolation, reduce external dependencies, and establish reliable execution practices.",
        },
        {
          id: "senior-day-16",
          title: "Plan Testing Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "Prioritize automation initiatives, allocate engineering resources, define technical milestones, and align testing objectives with product strategy.",
        },
        {
          id: "senior-day-17",
          title: "Explore New Testing Technologies",
          url: "https://github.com/",
          note: "Evaluate new automation tools, AI-assisted testing capabilities, framework improvements, and emerging quality engineering practices.",
        },
        {
          id: "senior-day-18",
          title: "Prepare Engineering Quality Reports",
          url: "https://allurereport.org/docs/",
          note: "Present testing performance, automation coverage, quality trends, technical risks, and improvement recommendations to engineering leadership.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI Software Testing Research",
          description:
            "استخدام AI للبحث في متطلبات الأنظمة واستراتيجيات الاختبار وأدوات Automation وAPI Testing وPerformance Testing، واختيار التقنيات المناسبة للـSoftware Under Test.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Testing Requirements",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لتحليل User Stories وAcceptance Criteria وTechnical Requirements، واستخراج Functional Scenarios وNegative Scenarios وBoundary Conditions وEdge Cases التي يجب اختبارها.",
            },
            {
              id: "ai-research-2",
              title: "Research Test Automation Frameworks",
              url: "https://www.perplexity.ai/",
              note: "يستخدم AI لمقارنة Playwright وSelenium وCypress وWebdriverIO حسب نوع التطبيق واللغات المستخدمة ومتطلبات Browser Coverage وParallel Execution وCI/CD Integration.",
            },
            {
              id: "ai-research-3",
              title: "Research API & Contract Testing",
              url: "https://docs.pact.io/",
              note: "يستخدم AI للبحث في REST وGraphQL API Testing وContract Testing وSchema Validation، ومقارنة أدوات مثل Postman وPact وSchemathesis وKarate حسب طبيعة الخدمات والتكاملات.",
            },
            {
              id: "ai-research-4",
              title: "Research AI Testing Platforms",
              url: "https://www.mabl.com/",
              note: "يستخدم AI لمقارنة منصات مثل mabl وtestRigor وTricentis Testim وFunctionize وKatalon، وفهم إمكانيات Test Generation وSelf-Healing وAutonomous Testing وTest Maintenance.",
            },
            {
              id: "ai-research-5",
              title: "Research AI Coding Agents for Testing",
              url: "https://www.anthropic.com/claude-code",
              note: "يستخدم AI للبحث في إمكانيات Claude Code وCursor وGitHub Copilot Coding Agent في قراءة Codebases وتوليد Unit Tests وIntegration Tests وE2E Tests وتشغيل الاختبارات وإصلاح حالات الفشل.",
            },
            {
              id: "ai-research-6",
              title: "Research Performance Testing Tools",
              url: "https://k6.io/docs/",
              note: "يستخدم AI لمقارنة k6 وJMeter وGatling وLocust، وفهم Load Testing وStress Testing وSpike Testing وSoak Testing واختيار Performance Metrics المناسبة مثل Response Time وThroughput وError Rate.",
            },
            {
              id: "ai-research-7",
              title: "Research Visual & Accessibility Testing",
              url: "https://applitools.com/",
              note: "يستخدم AI للبحث في Visual Regression Testing وVisual AI وAccessibility Testing، ومقارنة Applitools وaxe-core وLighthouse وPlaywright Accessibility Checks.",
            },
            {
              id: "ai-research-8",
              title: "Research Security Testing",
              url: "https://owasp.org/www-project-web-security-testing-guide/",
              note: "يستخدم AI لفهم OWASP Testing Guide وAPI Security Testing وAuthentication Testing وAuthorization Testing وSQL Injection وXSS وBroken Access Control، وتحديد الاختبارات الأمنية المناسبة للتطبيق.",
            },
          ],
        },

        analysis: {
          title: "AI-Powered Test Analysis",
          description:
            "استخدام AI لتحليل Test Results وApplication Logs وCode Coverage وAPI Responses وPerformance Metrics واكتشاف أسباب فشل الاختبارات ومخاطر جودة البرمجيات.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Test Requirements Coverage",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لمقارنة Requirements وAcceptance Criteria مع Test Cases الحالية، واكتشاف المتطلبات غير المغطاة وتحديد Missing Scenarios وBoundary Cases وNegative Test Cases.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Automation Framework Code",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor لتحليل Playwright أوSelenium Test Code، ومراجعة Fixtures وPage Objects وLocators وAssertions وTest Data Management، وتحديد مشاكل Maintainability وCode Duplication.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Failed Test Executions",
              url: "https://allurereport.org/docs/",
              note: "يستخدم AI لتحليل Allure Reports وStack Traces وScreenshots وExecution Logs، وتصنيف أسباب الفشل إلى Application Bugs أوAutomation Issues أوEnvironment Problems أوFlaky Tests.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze API Test Results",
              url: "https://www.postman.com/",
              note: "يستخدم AI لتحليل API Requests وResponses وHeaders وJSON Payloads وStatus Codes، واكتشاف مشكلات Validation وAuthentication وData Consistency وUnexpected API Behavior.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Test Coverage & Code Changes",
              url: "https://www.qodo.ai/",
              note: "يستخدم Qodo أوAI Coding Assistants لمراجعة Code Changes وExisting Tests وCoverage Reports، وتحديد الأجزاء التي تحتاج إلى Unit Tests أوIntegration Tests إضافية قبل دمج التعديلات.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Flaky Test Patterns",
              url: "https://martinfowler.com/articles/nonDeterminism.html",
              note: "يستخدم AI لمقارنة نتائج الاختبارات عبر Runs متعددة، واكتشاف الاختبارات التي تفشل بصورة غير مستقرة بسبب Timing أوRace Conditions أوShared Test Data أوNetwork Dependencies.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyze Performance Test Reports",
              url: "https://grafana.com/docs/k6/latest/",
              note: "يستخدم AI لتحليل k6 Reports وLatency Percentiles وThroughput وError Rates وResource Utilization، وتحديد Performance Bottlenecks ومقارنة النتائج بالـPerformance Thresholds المطلوبة.",
            },
            {
              id: "ai-analysis-8",
              title: "Analyze Visual Regression Results",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Visual AI لتحليل الاختلافات بين Baseline Screenshots والنتائج الجديدة، والتمييز بين UI Regressions الحقيقية والاختلافات البصرية المتوقعة التي تحتاج إلى مراجعة.",
            },
            {
              id: "ai-analysis-9",
              title: "Analyze Security Test Findings",
              url: "https://www.zaproxy.org/",
              note: "يستخدم AI لمراجعة نتائج OWASP ZAP Security Scans وSecurity Findings، وتصنيف Vulnerabilities حسب الخطورة وتأثيرها على التطبيق، واقتراح خطوات التحقق والإصلاح.",
            },
            {
              id: "ai-analysis-10",
              title: "Analyze Defect Trends",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم AI لتحليل Defect History وJira Issues وBug Categories وReopened Defects، واكتشاف المناطق الأكثر عرضة للأخطاء وتحديد أولويات Regression Testing.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Test Engineering",
          description:
            "استخدام AI في إنتاج Test Cases وAutomation Scripts وAPI Tests وPerformance Scripts وتحسين Test Frameworks وكتابة تقارير الاختبار.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Test Cases from Requirements",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لتحويل User Stories وAcceptance Criteria إلى Test Cases منظمة تشمل Preconditions وTest Steps وExpected Results وPositive وNegative وBoundary Scenarios.",
            },
            {
              id: "ai-production-2",
              title: "Generate Playwright Automation Scripts",
              url: "https://playwright.dev/docs/codegen",
              note: "يستخدم GitHub Copilot أوCursor لتوليد Playwright Tests باستخدام TypeScript، وتنفيذ Browser Navigation وForm Submission وAssertions وAuthentication وUser Journeys، ثم مراجعة الكود وتشغيله فعليًا.",
            },
            {
              id: "ai-production-3",
              title: "Generate Unit & Integration Tests",
              url: "https://www.qodo.ai/",
              note: "يستخدم Qodo أوGitHub Copilot لتوليد Unit Tests وIntegration Tests بناءً على Source Code وFunction Behavior، مع تغطية Normal Cases وEdge Cases وException Handling.",
            },
            {
              id: "ai-production-4",
              title: "Generate API Test Collections",
              url: "https://www.postman.com/",
              note: "يستخدم AI لإنشاء Postman Collections وJavaScript Test Scripts لاختبار API Endpoints وAuthentication وHeaders وRequest Payloads وResponse Schemas وStatus Codes.",
            },
            {
              id: "ai-production-5",
              title: "Generate Contract Tests",
              url: "https://docs.pact.io/",
              note: "يستخدم AI للمساعدة في كتابة Consumer-Driven Contract Tests باستخدام Pact، وتحديد Expected Interactions بين الخدمات والتحقق من توافق Provider Responses مع العقود المعتمدة.",
            },
            {
              id: "ai-production-6",
              title: "Generate Test Data",
              url: "https://www.k2view.com/",
              note: "يستخدم AI لتوليد Test Data تشمل Valid وInvalid Inputs وBoundary Values وDifferent User Roles وComplex Data Relationships، مع تجنب استخدام بيانات عملاء حقيقية أوكشف معلومات حساسة.",
            },
            {
              id: "ai-production-7",
              title: "Generate Performance Test Scripts",
              url: "https://k6.io/docs/",
              note: "يستخدم AI لإنشاء k6 Scripts لمحاكاة Virtual Users وConcurrent Requests وUser Journeys، وتحديد Thresholds لزمن الاستجابة ومعدل الأخطاء وThroughput وفقًا لمتطلبات الأداء.",
            },
            {
              id: "ai-production-8",
              title: "Generate Visual Regression Tests",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Eyes وVisual AI لإنشاء Visual Checkpoints ومقارنة واجهات التطبيق بين الإصدارات المختلفة، واكتشاف التغييرات غير المقصودة في Layout وTypography وComponents.",
            },
            {
              id: "ai-production-9",
              title: "Generate Accessibility Tests",
              url: "https://www.deque.com/axe/",
              note: "يستخدم AI للمساعدة في إنشاء Accessibility Test Scenarios، مع دمج axe-core وPlaywright للتحقق من Keyboard Navigation وARIA Attributes وColor Contrast وAccessibility Violations.",
            },
            {
              id: "ai-production-10",
              title: "Generate Test Framework Utilities",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوClaude Code لإنشاء Reusable Fixtures وCustom Assertions وAPI Helpers وTest Data Factories وPage Objects وShared Utilities، مع الحفاظ على قابلية الصيانة وإعادة الاستخدام.",
            },
            {
              id: "ai-production-11",
              title: "Generate Bug Reproduction Steps",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لتحويل Bug Reports وLogs وScreenshots إلى خطوات إعادة إنتاج واضحة، مع تحديد Preconditions وExpected Behavior وActual Behavior والبيانات اللازمة لإعادة المشكلة.",
            },
            {
              id: "ai-production-12",
              title: "Generate Test Documentation",
              url: "https://allurereport.org/docs/",
              note: "يستخدم AI لإعداد Test Plans وTest Suites Documentation وExecution Summaries وRegression Reports وRelease Quality Reports، مع ربط النتائج بالاختبارات الفعلية ومراجعتها قبل مشاركتها.",
            },
          ],
        },

        automation: {
          title: "AI Test Automation & Quality Engineering",
          description:
            "ربط AI Testing Tools مع GitHub وCI/CD وTest Management وMonitoring Systems لأتمتة الاختبارات وتحليل النتائج ومتابعة جودة الإصدارات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate AI Test Code Reviews",
              url: "https://www.coderabbit.ai/",
              note: "يستخدم CodeRabbit لمراجعة Pull Requests الخاصة بـTest Automation Frameworks، واكتشاف مشاكل Assertions وTest Isolation وDuplicate Code وUnreliable Locators وMissing Test Coverage.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Playwright Test Execution",
              url: "https://playwright.dev/docs/ci",
              note: "يربط Playwright مع GitHub Actions لتشغيل UI Tests وRegression Suites تلقائيًا عند فتح Pull Requests أوتحديث Branches، وحفظ Test Reports وScreenshots وTrace Files كـArtifacts.",
            },
            {
              id: "ai-automation-3",
              title: "Automate API Regression Testing",
              url: "https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/",
              note: "يستخدم Postman وNewman لتشغيل API Collections داخل CI/CD Pipeline، والتحقق من Response Codes وPayloads وAuthentication وAPI Contracts، وإيقاف Pipeline عند فشل شروط الجودة المحددة.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Test Failure Analysis",
              url: "https://allurereport.org/docs/",
              note: "يربط Test Reports وExecution Logs مع LLM APIs لتحليل Failed Tests وتصنيف أسباب الفشل وإنشاء Failure Summaries، مع الاحتفاظ بالأدلة الأصلية حتى يتمكن SDET من التحقق من التشخيص.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Visual Regression Testing",
              url: "https://applitools.com/",
              note: "يربط Applitools مع Playwright وCI/CD لتشغيل Visual Regression Tests عند كل تغيير مهم، ومراجعة الاختلافات البصرية وإدارة Baseline Updates بعد موافقة الفريق.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Performance Regression Checks",
              url: "https://k6.io/docs/using-k6/integrations/",
              note: "يربط k6 مع CI/CD وGrafana لمراقبة Performance Thresholds وتشغيل اختبارات Load محددة قبل الإصدارات، وإرسال تنبيهات عند تدهور Response Time أوارتفاع Error Rate.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Security Test Scans",
              url: "https://www.zaproxy.org/docs/automate/",
              note: "يدمج OWASP ZAP في CI/CD لتشغيل Automated Security Scans على بيئات الاختبار، وتجميع Alerts وVulnerability Reports وإرسال النتائج إلى الفريق لمراجعتها.",
            },
            {
              id: "ai-automation-8",
              title: "Automate Flaky Test Detection",
              url: "https://playwright.dev/docs/test-retries",
              note: "يستخدم Playwright Test Results وRetries وExecution History لتحديد الاختبارات غير المستقرة، ثم يحلل AI أسباب التذبذب ويقترح تحسينات في Locators وWait Conditions وTest Isolation.",
            },
            {
              id: "ai-automation-9",
              title: "Automate Bug Reporting",
              url: "https://n8n.io/",
              note: "يربط n8n مع GitHub Actions وJira وTest Reports لإنشاء Bug Tickets تلقائيًا عند فشل اختبارات محددة، وإرفاق Failure Details وLogs وScreenshots وExecution Links.",
            },
            {
              id: "ai-automation-10",
              title: "Automate Test Environment Setup",
              url: "https://testcontainers.com/",
              note: "يستخدم Testcontainers مع CI/CD لتجهيز قواعد البيانات والخدمات التابعة داخل بيئات اختبار معزولة، وتشغيل Integration Tests بصورة متكررة دون الاعتماد على بيئة مشتركة غير مستقرة.",
            },
            {
              id: "ai-automation-11",
              title: "Automate Test Result Notifications",
              url: "https://n8n.io/",
              note: "يربط n8n مع GitHub وJira وSlack أوMicrosoft Teams لإرسال Test Execution Summaries وFailed Test Alerts وRegression Status إلى أعضاء الفريق المعنيين.",
            },
            {
              id: "ai-automation-12",
              title: "Automate Quality Dashboards",
              url: "https://grafana.com/",
              note: "يربط Grafana مع Test Metrics وCI/CD Data وPerformance Results لبناء Dashboards تعرض Test Pass Rate وFailure Rate وFlaky Tests وExecution Duration وPerformance Trends.",
            },
          ],
        },

        appBuilder: {
          title: "AI Testing Platform Builders",
          description:
            "استخدام منصات AI Testing لبناء وتشغيل وصيانة حلول Automated Testing، بما يشمل Web وAPI وVisual وRegression Testing، دون الاعتماد دائمًا على كتابة كل Test Script يدويًا.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build AI-Powered E2E Tests with mabl",
              url: "https://www.mabl.com/",
              note: "يستخدم mabl لبناء Automated End-to-End Tests باستخدام Low-Code Workflows وAI-Assisted Test Creation، واختبار Web Applications وAPI Workflows ومتابعة Test Results وMaintenance.",
            },
            {
              id: "ai-builder-2",
              title: "Build Natural Language Tests with testRigor",
              url: "https://testrigor.com/",
              note: "يستخدم testRigor لتحويل Test Scenarios المكتوبة بلغة قريبة من الإنجليزية إلى Automated Tests، وتنفيذ User Journeys وRegression Testing وAPI Checks مع تقليل الاعتماد على DOM Selectors التقليدية.",
            },
            {
              id: "ai-builder-3",
              title: "Build AI Tests with Tricentis Testim",
              url: "https://www.tricentis.com/products/automate-continuous-testing-tosca/testim",
              note: "يستخدم Testim لبناء Web UI Tests باستخدام Recorder وSmart Locators وAI-Assisted Test Maintenance، واختبار User Workflows وتقليل مشكلات تحديث الاختبارات عند تغير واجهات التطبيق.",
            },
            {
              id: "ai-builder-4",
              title: "Build Autonomous Tests with Functionize",
              url: "https://www.functionize.com/",
              note: "يستخدم Functionize لإنشاء Automated Tests من وصف السيناريوهات وسلوك التطبيق، وتشغيل الاختبارات ومتابعة النتائج والاستفادة من AI في Test Maintenance وتحليل التغييرات.",
            },
            {
              id: "ai-builder-5",
              title: "Build AI Testing Workflows with Katalon",
              url: "https://katalon.com/",
              note: "يستخدم Katalon Studio وAI-Assisted Features لبناء Web وAPI وMobile وDesktop Tests، وتنظيم Test Suites وTest Data وExecution Profiles وتشغيل الاختبارات داخل CI/CD.",
            },
            {
              id: "ai-builder-6",
              title: "Build AI Visual Testing with Applitools",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Eyes وVisual AI لإنشاء Visual Regression Testing Solutions، ومقارنة الواجهات عبر Browsers وDevices وScreen Sizes، وتحليل الاختلافات البصرية ومراجعة Baseline Changes.",
            },
            {
              id: "ai-builder-7",
              title: "Build Autonomous Tests with Momentic",
              url: "https://momentic.ai/",
              note: "يستخدم Momentic لبناء End-to-End Tests باستخدام Natural Language وAI-Powered Element Identification، واختبار Web Applications وUser Flows وتقليل الاعتماد على Selectors الهشة.",
            },
            {
              id: "ai-builder-8",
              title: "Build AI Tests with Playwright Test Agents",
              url: "https://playwright.dev/docs/test-agents",
              note: "يستخدم Playwright Test Agents لبناء Workflow يتضمن Planner Agent لتحليل التطبيق وتحديد السيناريوهات، وGenerator Agent لإنشاء Playwright Tests، وHealer Agent للمساعدة في إصلاح الاختبارات عند تغير التطبيق، مع مراجعة التعديلات قبل اعتمادها.",
            },
            {
              id: "ai-builder-9",
              title: "Build AI-Powered Browser Testing",
              url: "https://www.testmu.ai/",
              note: "يستخدم TestMu AI وKaneAI لبناء وتنفيذ Automated Testing Workflows باستخدام Natural Language، واختبار التطبيقات على بيئات Browser وDevice مختلفة، مع مراجعة الاختبارات والنتائج قبل اعتمادها.",
            },
            {
              id: "ai-builder-10",
              title: "Build Managed Playwright Test Suites with QA Wolf",
              url: "https://www.qawolf.com/",
              note: "يستخدم QA Wolf لبناء وإدارة E2E Test Suites تعتمد على Playwright وAppium، والاستفادة من خدمات إنشاء الاختبارات وصيانتها وتشغيلها، مع مراجعة الاختبارات والتقارير التي يتم تسليمها للفريق.",
            },
            {
              id: "ai-builder-11",
              title: "Build AI-Assisted API Testing Workflows",
              url: "https://www.postman.com/",
              note: "يستخدم Postman مع AI Features لتوثيق APIs وإنشاء Requests وTest Scripts وتحليل Responses وتنظيم Collections وAutomated API Testing Workflows، مع التحقق من صحة Assertions والنتائج.",
            },
            {
              id: "ai-builder-12",
              title: "Build Custom Testing Agents",
              url: "https://www.langchain.com/langgraph",
              note: "يستخدم LangGraph لبناء Custom Testing Agent يقرأ Requirements ويستدعي Test Management APIs ويجهز Test Plans ويشغل أدوات مثل Playwright وPostman ويجمع النتائج ويصدر Quality Reports، مع وضع صلاحيات واضحة لمهام التنفيذ.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI SDET Engineering Agent",
          description:
            "استخدام Coding Agent لديه صلاحية قراءة Codebase وتعديل Test Files وتشغيل Terminal وAutomation Tools لتنفيذ مهام Software Testing متعددة الخطوات.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Delegate Requirements Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code أوCursor Agent بقراءة User Stories وAcceptance Criteria وSource Code، واستخراج Test Scenarios وMissing Coverage وPotential Edge Cases قبل بدء كتابة الاختبارات.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate Test Framework Development",
              url: "https://www.cursor.com/",
              note: "يفوض Cursor Agent بإنشاء Test Automation Framework باستخدام Playwright أوSelenium، وتجهيز Fixtures وPage Objects وTest Data Factories وCustom Assertions وReporting Configuration.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate End-to-End Test Development",
              url: "https://www.anthropic.com/claude-code",
              note: "يطلب من Claude Code قراءة التطبيق وتنفيذ End-to-End Tests لسيناريوهات المستخدم الأساسية، مثل Registration وLogin وCheckout وSearch وUser Permissions، ثم تشغيل الاختبارات والتحقق من النتائج.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate API & Contract Testing",
              url: "https://docs.pact.io/",
              note: "يفوض Agent بقراءة API Specifications وإنشاء API Tests وSchema Validations وContract Tests، وتشغيلها باستخدام Postman أوPact أوSchemathesis حسب التقنية المستخدمة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate Test Failure Investigation",
              url: "https://www.anthropic.com/claude-code",
              note: "يطلب من Agent فحص Failed Test Logs وScreenshots وTraces وApplication Code، وتحديد ما إذا كان السبب Application Bug أوTest Bug أوEnvironment Issue، ثم تجهيز خطوات إعادة الإنتاج.",
            },
            {
              id: "ai-agent-single-6",
              title: "Delegate Flaky Test Fixes",
              url: "https://www.cursor.com/",
              note: "يفوض Cursor Agent بتحليل Flaky Tests ومراجعة Timing وLocators وShared State وTest Data، واقتراح أوتنفيذ إصلاحات تحسن Test Isolation وExecution Reliability، ثم إعادة تشغيل الاختبارات عدة مرات.",
            },
            {
              id: "ai-agent-single-7",
              title: "Delegate Test Data Generation",
              url: "https://www.anthropic.com/claude-code",
              note: "يطلب من Agent إنشاء Test Data Factories وMock Data وAPI Fixtures وBoundary Values وNegative Test Data، مع التأكد من عدم استخدام Production Customer Data أوبيانات شخصية حقيقية.",
            },
            {
              id: "ai-agent-single-8",
              title: "Delegate Performance Test Development",
              url: "https://k6.io/docs/",
              note: "يفوض Agent بإنشاء k6 Scripts لمحاكاة User Journeys وConcurrent Requests، وتشغيل Performance Tests وتحليل Threshold Failures وLatency وThroughput، دون تشغيل أحمال مؤثرة على Production دون تصريح.",
            },
            {
              id: "ai-agent-single-9",
              title: "Delegate Test Automation Maintenance",
              url: "https://www.anthropic.com/claude-code",
              note: "يطلب من Coding Agent تحديث Test Scripts عند تغير التطبيق، وإصلاح Selectors وAssertions وFixtures وTest Data، وتشغيل Regression Tests للتأكد من عدم التأثير على الاختبارات الأخرى.",
            },
            {
              id: "ai-agent-single-10",
              title: "Delegate CI/CD Test Pipeline Improvements",
              url: "https://docs.github.com/en/actions",
              note: "يفوض Agent بمراجعة GitHub Actions Workflows وتحسين Test Execution وParallelization وCaching وArtifacts وFailure Reporting، ثم تجهيز Pull Request بالتغييرات لمراجعتها.",
            },
            {
              id: "ai-agent-single-11",
              title: "Delegate Test Documentation & Reporting",
              url: "https://allurereport.org/docs/",
              note: "يطلب من Agent تجميع Test Results وCoverage Data وFailed Scenarios وExecution Logs وإعداد Test Summary وDefect Reports وRelease Quality Documentation مرتبطة بالأدلة الفعلية.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent SDET Engineering Team",
          description:
            "تقسيم Software Testing بين Agents متخصصة في تحليل المتطلبات وتصميم الاختبارات وتنفيذها وتحليل النتائج، وتنسيق عملها باستخدام LangGraph أوOrchestration Framework مشابه.",
          agents: {
            researchAgent: {
              title: "Testing Research Agent",
              description:
                "مسؤول عن البحث في Requirements وApplication Architecture وTesting Frameworks وAPI Specifications وQuality Standards وتجهيز المعلومات اللازمة لبناء استراتيجية الاختبار.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research Application Requirements",
                  url: "https://chatgpt.com/",
                  note: "يقرأ User Stories وAcceptance Criteria وTechnical Documentation، ويستخرج Functional Requirements وBusiness Rules وPotential Failure Scenarios التي يجب أن تغطيها الاختبارات.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Testing Frameworks",
                  url: "https://www.perplexity.ai/",
                  note: "يقارن Playwright وSelenium وCypress وWebdriverIO وPostman وPact، ويجهز توصيات مبنية على Technology Stack وApplication Architecture ومتطلبات الفريق.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Test Coverage Requirements",
                  url: "https://martinfowler.com/articles/practical-test-pyramid.html",
                  note: "يبحث في Test Pyramid وTesting Strategies ويحدد توزيع الاختبارات بين Unit وIntegration وAPI وE2E وPerformance Testing، حسب مخاطر التطبيق وتكلفة صيانة كل مستوى.",
                },
                {
                  id: "multi-research-4",
                  title: "Research AI Testing Capabilities",
                  url: "https://www.mabl.com/",
                  note: "يجمع معلومات عن AI Test Generation وSelf-Healing وAutonomous Testing وVisual AI وTest Agents، ويقارن الأدوات المتاحة حسب إمكانياتها الفعلية وطرق دمجها مع المشروع.",
                },
              ],
            },

            analysisAgent: {
              title: "Testing Analysis Agent",
              description:
                "مسؤول عن تحليل Source Code وRequirements وTest Results وAPI Contracts وPerformance Reports لتحديد Coverage Gaps والمخاطر وأسباب الفشل.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Requirements & Test Coverage",
                  url: "https://www.cursor.com/",
                  note: "يحلل User Stories وExisting Test Suites ويقارنها بالمتطلبات، ويحدد Missing Test Cases وUncovered Business Rules وHigh-Risk Scenarios.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Application Source Code",
                  url: "https://www.qodo.ai/",
                  note: "يفحص Source Code وRecent Changes وDependencies لتحديد المناطق الحساسة التي تحتاج إلى Unit Tests وIntegration Tests إضافية، ويقترح أماكن الاختبار المناسبة.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze API & Integration Risks",
                  url: "https://www.postman.com/",
                  note: "يحلل API Specifications وRequest/Response Schemas وAuthentication Requirements وService Dependencies، ويحدد احتمالات Contract Mismatches وData Validation Failures.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Analyze Failed Test Reports",
                  url: "https://allurereport.org/docs/",
                  note: "يفحص Allure Reports وPlaywright Traces وApplication Logs لتصنيف Failures حسب السبب والتأثير، والتمييز بين Application Defects وAutomation Defects وEnvironment Failures.",
                },
                {
                  id: "multi-analysis-5",
                  title: "Analyze Quality & Performance Risks",
                  url: "https://grafana.com/",
                  note: "يحلل Test Metrics وPerformance Reports وDefect Trends، ويحدد Bottlenecks وFlaky Test Patterns وCritical Regression Areas ويجهز قائمة بالمخاطر ذات الأولوية.",
                },
              ],
            },

            executionAgent: {
              title: "Testing Execution Agent",
              description:
                "مسؤول عن إنشاء Test Cases وAutomation Scripts وتشغيل UI وAPI وPerformance Tests وتجهيز Test Results وفقًا لمخرجات Research وAnalysis Agents.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate Automated Test Cases",
                  url: "https://www.anthropic.com/claude-code",
                  note: "ينشئ Test Cases من Requirements وAnalysis Results، ويحول السيناريوهات المعتمدة إلى Playwright Tests وUnit Tests وIntegration Tests حسب مستوى الاختبار المطلوب.",
                },
                {
                  id: "multi-execution-2",
                  title: "Execute UI & E2E Tests",
                  url: "https://playwright.dev/",
                  note: "يشغل Playwright Test Suites على Browser Environments المختلفة، وينفذ User Journeys وForm Validations وAuthentication وNavigation وCheckout Scenarios.",
                },
                {
                  id: "multi-execution-3",
                  title: "Execute API & Contract Tests",
                  url: "https://docs.pact.io/",
                  note: "ينفذ Postman Collections وContract Tests للتحقق من API Responses وAuthentication وSchema Compatibility وService Integration Behavior.",
                },
                {
                  id: "multi-execution-4",
                  title: "Execute Performance Tests",
                  url: "https://k6.io/docs/",
                  note: "يشغل k6 Load Tests وفقًا لسيناريوهات الأداء المعتمدة، ويجمع Response Time وThroughput وError Rates وThreshold Results للمقارنة مع متطلبات الأداء.",
                },
                {
                  id: "multi-execution-5",
                  title: "Execute Visual & Accessibility Tests",
                  url: "https://applitools.com/",
                  note: "يشغل Visual Regression Tests باستخدام Applitools، ويستخدم axe-core وPlaywright لاكتشاف Accessibility Violations والتحقق من سلامة واجهات المستخدم.",
                },
                {
                  id: "multi-execution-6",
                  title: "Generate Test Execution Reports",
                  url: "https://allurereport.org/docs/",
                  note: "يجمع نتائج الاختبارات وScreenshots وTraces وLogs وFailure Details، وينشئ Execution Reports توضح Pass وFail وSkipped Tests والمشكلات التي تحتاج إلى مراجعة.",
                },
              ],
            },

            supervisorAgent: {
              title: "SDET Supervisor Agent",
              description:
                "مسؤول عن تنسيق Agents ومراجعة جودة الاختبارات وصحة النتائج وتغطية المتطلبات، وإعداد تقرير نهائي يساعد الفريق على اتخاذ قرار Release Readiness.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Multi-Agent Testing Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنسيق Research وAnalysis وExecution Agents، وتمرير Requirements وTest Plans وExecution Results بين المراحل ومتابعة حالة المهام واعتماد انتقالها للمرحلة التالية.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review Generated Test Cases",
                  url: "https://chatgpt.com/",
                  note: "يراجع Test Cases التي أنشأها Execution Agent، ويتأكد من ارتباطها بالـRequirements وتغطيتها للـEdge Cases وعدم وجود تكرار أوAssertions غير صحيحة.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review Automation Code Quality",
                  url: "https://www.coderabbit.ai/",
                  note: "يراجع Playwright وAPI Test Code من حيث Maintainability وTest Isolation وLocators وAssertions وError Handling، ويطلب تعديل الاختبارات التي تعتمد على حلول هشة.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Validate Test Execution Evidence",
                  url: "https://allurereport.org/docs/",
                  note: "يقارن Test Reports مع Screenshots وTraces وLogs وAPI Responses، ويتأكد من أن النتائج مدعومة بأدلة فعلية ولا يعتمد على استنتاجات AI وحدها.",
                },
                {
                  id: "multi-supervisor-5",
                  title: "Review Quality & Security Risks",
                  url: "https://owasp.org/www-project-api-security/",
                  note: "يراجع Defect Severity وSecurity Findings وPerformance Thresholds وRegression Failures، ويحدد المشكلات التي تمنع الإصدار أوتحتاج إلى قرار من Engineering Team.",
                },
                {
                  id: "multi-supervisor-6",
                  title: "Prepare Release Quality Assessment",
                  url: "https://allurereport.org/docs/",
                  note: "يجمع Test Coverage وPass Rate وFailed Tests وKnown Defects وPerformance Results وSecurity Findings في Release Quality Report، ويقدم توصية مبنية على الأدلة دون إصدار قرار النشر بشكل مستقل.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص SDET
     * ----------------------------------------------------- */

    skills: [
      "Software Development Engineering in Test (SDET)",

      "Software Testing Fundamentals",

      "Test Automation",

      "Automation Framework Design",

      "Java Programming",

      "Python Programming",

      "JavaScript & TypeScript",

      "Object-Oriented Programming (OOP)",

      "Data Structures & Algorithms",

      "Selenium WebDriver",

      "Playwright",

      "Cypress",

      "Appium",

      "REST API Testing",

      "Postman",

      "REST Assured",

      "API Automation",

      "SQL & Database Testing",

      "TestNG",

      "JUnit",

      "Pytest",

      "Cucumber & BDD",

      "Behavior-Driven Development",

      "Page Object Model (POM)",

      "Data-Driven Testing",

      "Keyword-Driven Testing",

      "Performance Testing",

      "JMeter",

      "K6",

      "Load Testing",

      "Stress Testing",

      "Security Testing Fundamentals",

      "Git & GitHub",

      "CI/CD Pipelines",

      "Jenkins",

      "GitHub Actions",

      "Docker",

      "Kubernetes Fundamentals",

      "Linux & Command Line",

      "Cloud Testing",

      "Cross-Browser Testing",

      "Mobile Automation Testing",

      "Test Strategy & Planning",

      "Test Coverage & Reporting",

      "Debugging & Root Cause Analysis",

      "Agile & Scrum",

      "Shift-Left Testing",

      "Continuous Testing",

      "Test Automation Architecture",

      "Code Review",

      "Technical Documentation",

      "Problem Solving",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص SDET
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير البرمجيات / الاختبار والأتمتة",

      level: "الدور الوظيفي",

      title: "SDET",

      arabicTitle: "مهندس تطوير البرمجيات في الاختبار",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية وأدوات الاختبار ومشروعات الأتمتة والمشكلات والحلول والمهارات اللازمة للعمل كمهندس SDET، مع التركيز على البرمجة وبناء أنظمة اختبار آلية متكاملة تضمن جودة البرمجيات.",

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
        "يعمل مهندس SDET على تطوير حلول برمجية لاختبار جودة التطبيقات والأنظمة بشكل آلي. يجمع بين مهارات تطوير البرمجيات ومبادئ اختبار الجودة، ويقوم ببناء Automation Frameworks وكتابة Test Scripts واختبار APIs وقواعد البيانات والأداء، بالإضافة إلى دمج الاختبارات داخل CI/CD Pipelines لضمان اكتشاف المشكلات مبكرًا قبل وصول البرمجيات إلى المستخدم النهائي.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير واختبار البرمجيات باستخدام لغات البرمجة",

        "تصميم وبناء Automation Frameworks",

        "تنفيذ Automated UI Testing باستخدام Selenium وPlaywright",

        "اختبار تطبيقات الويب والموبايل",

        "اختبار REST APIs وأتمتة اختبارات الخدمات",

        "اختبار قواعد البيانات باستخدام SQL",

        "تنفيذ Unit Testing وIntegration Testing",

        "تطبيق BDD باستخدام Cucumber",

        "اختبار الأداء باستخدام JMeter وK6",

        "دمج الاختبارات الآلية داخل CI/CD Pipelines",

        "استخدام Docker وبيئات الاختبار السحابية",

        "تحليل الأخطاء وتنفيذ Debugging وRoot Cause Analysis",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة ليوم العمل حسب المستوى الوظيفي. تشمل المكتبة البرمجة وأتمتة الاختبارات واختبار APIs والأداء والتكامل المستمر. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Software Development وTest Automation وSDET.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة SDET",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس SDET حسب مستوى الخبرة، بداية من كتابة الاختبارات الآلية وحتى تصميم وإدارة بنية الاختبار داخل أنظمة التطوير المستمر.",

      junior: "Junior SDET",

      senior: "Senior SDET",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة البرمجية وأدوات الاختبار ومشروعات الأتمتة والمشكلات التقنية ومؤشرات جودة البرمجيات وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Software Development / Testing & Automation",

      level: "ROLE PROFILE",

      title: "SDET",

      arabicTitle: "Software Development Engineer in Test",

      intro:
        "A professional resource library covering learning materials, technical references, testing tools, automation projects, troubleshooting guides, and essential skills for Software Development Engineers in Test, focusing on programming and building reliable automated testing systems.",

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
        "An SDET develops software-based solutions to automate the testing of applications and systems. Combining software engineering and quality assurance skills, SDETs build automation frameworks, write test scripts, test APIs and databases, perform performance testing, and integrate automated tests into CI/CD pipelines to identify defects early before software reaches end users.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Software development and programming",

        "Automation framework design and development",

        "Automated UI testing using Selenium and Playwright",

        "Web and mobile application testing",

        "REST API testing and service automation",

        "Database testing using SQL",

        "Unit testing and integration testing",

        "Behavior-Driven Development using Cucumber",

        "Performance testing using JMeter and K6",

        "CI/CD pipeline integration",

        "Docker and cloud-based testing environments",

        "Debugging and root cause analysis",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. It covers programming, test automation, API testing, performance testing, and continuous integration. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering software development, test automation, and SDET practices.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an SDET",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of an SDET at different experience levels, from writing automated tests to designing and managing test architecture within continuous delivery environments.",

      junior: "Junior SDET",

      senior: "Senior SDET",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines programming knowledge, testing tools, automation projects, technical troubleshooting, software quality metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص SDET داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[SDET] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-sdet",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[SDET] Failed to register profile.");

    return;
  }

  console.info("[SDET] Profile registered successfully.");
})();
