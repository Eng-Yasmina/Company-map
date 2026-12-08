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

    tools: [
      {
        id: "tool-1",
        title: "Selenium WebDriver",
        url: "https://www.selenium.dev/",
        note: "أتمتة اختبارات المتصفحات باستخدام لغات مثل Java وPython وJavaScript.",
      },
      {
        id: "tool-2",
        title: "Playwright",
        url: "https://playwright.dev/",
        note: "أتمتة اختبارات الويب ودعم Chromium وFirefox وWebKit.",
      },
      {
        id: "tool-3",
        title: "Cypress",
        url: "https://www.cypress.io/",
        note: "تنفيذ End-to-End Testing وComponent Testing لتطبيقات الويب.",
      },
      {
        id: "tool-4",
        title: "Appium",
        url: "https://appium.io/",
        note: "أتمتة اختبارات تطبيقات الموبايل على Android وiOS.",
      },
      {
        id: "tool-5",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار REST APIs وإنشاء Collections وتشغيل API Automation.",
      },
      {
        id: "tool-6",
        title: "Rest Assured",
        url: "https://rest-assured.io/",
        note: "اختبار REST APIs باستخدام Java والتحقق من Responses وStatus Codes.",
      },
      {
        id: "tool-7",
        title: "Karate",
        url: "https://karatelabs.io/",
        note: "تنفيذ API Testing وWeb Automation وPerformance Testing باستخدام Framework موحد.",
      },
      {
        id: "tool-8",
        title: "JMeter",
        url: "https://jmeter.apache.org/",
        note: "اختبار أداء التطبيقات وواجهات API وتنفيذ Load Testing.",
      },
      {
        id: "tool-9",
        title: "Grafana k6",
        url: "https://grafana.com/oss/k6/",
        note: "تنفيذ Performance Testing وLoad Testing باستخدام JavaScript.",
      },
      {
        id: "tool-10",
        title: "JUnit 5",
        url: "https://junit.org/junit5/",
        note: "إنشاء وتشغيل Unit Tests وAutomated Tests باستخدام Java.",
      },
      {
        id: "tool-11",
        title: "TestNG",
        url: "https://testng.org/",
        note: "إدارة Test Suites وParallel Testing وData-Driven Testing.",
      },
      {
        id: "tool-12",
        title: "Pytest",
        url: "https://pytest.org/",
        note: "كتابة وتشغيل اختبارات Python وإدارة Fixtures وAssertions.",
      },
      {
        id: "tool-13",
        title: "Cucumber",
        url: "https://cucumber.io/",
        note: "تنفيذ BDD Testing وكتابة السيناريوهات باستخدام Gherkin.",
      },
      {
        id: "tool-14",
        title: "Allure Report",
        url: "https://allurereport.org/",
        note: "إنشاء تقارير مرئية لنتائج Automation Testing وتحليل حالات الاختبار.",
      },
      {
        id: "tool-15",
        title: "JIRA",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة المهام والـ Bugs وTest Activities ضمن فرق Agile.",
      },
      {
        id: "tool-16",
        title: "TestRail",
        url: "https://www.testrail.com/",
        note: "إدارة Test Cases وTest Plans ومتابعة نتائج الاختبارات.",
      },
      {
        id: "tool-17",
        title: "Azure DevOps",
        url: "https://azure.microsoft.com/en-us/products/devops",
        note: "إدارة Work Items وTest Plans وCI/CD Pipelines.",
      },
      {
        id: "tool-18",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات كود الاختبارات والتعاون في تطوير Automation Frameworks.",
      },
      {
        id: "tool-19",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة المشاريع البرمجية وإدارة Pull Requests وGitHub Actions.",
      },
      {
        id: "tool-20",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "تشغيل الاختبارات الآلية ضمن CI/CD Workflows.",
      },
      {
        id: "tool-21",
        title: "Jenkins",
        url: "https://www.jenkins.io/",
        note: "إنشاء Pipelines لتشغيل الاختبارات الآلية ومتابعة نتائج التنفيذ.",
      },
      {
        id: "tool-22",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "إنشاء بيئات اختبار موحدة باستخدام Containers.",
      },
      {
        id: "tool-23",
        title: "Kubernetes",
        url: "https://kubernetes.io/",
        note: "إدارة واختبار التطبيقات والخدمات داخل بيئات Containers.",
      },
      {
        id: "tool-24",
        title: "IntelliJ IDEA",
        url: "https://www.jetbrains.com/idea/",
        note: "تطوير Automation Frameworks واختبارات Java وتصحيح الأخطاء البرمجية.",
      },
      {
        id: "tool-25",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "كتابة وتشغيل اختبارات JavaScript وPython وTypeScript وتطوير Automation Scripts.",
      },
      {
        id: "tool-26",
        title: "PyCharm",
        url: "https://www.jetbrains.com/pycharm/",
        note: "تطوير اختبارات Python وأتمتة الاختبارات وتصحيح الأخطاء.",
      },
      {
        id: "tool-27",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "الاتصال بقواعد البيانات وتنفيذ SQL Queries والتحقق من البيانات.",
      },
      {
        id: "tool-28",
        title: "pgAdmin",
        url: "https://www.pgadmin.org/",
        note: "إدارة PostgreSQL ومراجعة الجداول والاستعلامات وبيانات الاختبار.",
      },
      {
        id: "tool-29",
        title: "BrowserStack",
        url: "https://www.browserstack.com/",
        note: "اختبار توافق المواقع والتطبيقات على متصفحات وأجهزة وأنظمة تشغيل مختلفة.",
      },
      {
        id: "tool-30",
        title: "LambdaTest",
        url: "https://www.lambdatest.com/",
        note: "تنفيذ Cross-Browser Testing وCloud-Based Automation Testing.",
      },
      {
        id: "tool-31",
        title: "OWASP ZAP",
        url: "https://www.zaproxy.org/",
        note: "مراجعة أمن تطبيقات الويب واكتشاف بعض المخاطر الأمنية ضمن بيئات اختبار مصرح بها.",
      },
      {
        id: "tool-32",
        title: "Burp Suite",
        url: "https://portswigger.net/burp",
        note: "تحليل طلبات واستجابات HTTP ومراجعة أمان تطبيقات الويب ضمن نطاقات اختبار مصرح بها.",
      },
      {
        id: "tool-33",
        title: "Charles Proxy",
        url: "https://www.charlesproxy.com/",
        note: "فحص Network Traffic وطلبات API وتحليل الاتصال بين التطبيقات والخوادم.",
      },
      {
        id: "tool-34",
        title: "Fiddler",
        url: "https://www.telerik.com/fiddler",
        note: "تحليل HTTP وHTTPS Traffic وفحص Requests وResponses أثناء الاختبار.",
      },
      {
        id: "tool-35",
        title: "WireMock",
        url: "https://wiremock.org/",
        note: "إنشاء Mock APIs ومحاكاة استجابات الخدمات أثناء اختبار التكامل.",
      },
      {
        id: "tool-36",
        title: "Pact",
        url: "https://pact.io/",
        note: "تنفيذ Contract Testing والتحقق من التوافق بين الخدمات المختلفة.",
      },
      {
        id: "tool-37",
        title: "SonarQube",
        url: "https://www.sonarsource.com/products/sonarqube/",
        note: "تحليل جودة كود الاختبارات واكتشاف المشكلات البرمجية ومراجعة Code Quality.",
      },
      {
        id: "tool-38",
        title: "Allure TestOps",
        url: "https://qameta.io/",
        note: "إدارة الاختبارات وتحليل النتائج ومتابعة Test Automation على مستوى الفرق.",
      },
      {
        id: "tool-39",
        title: "ReportPortal",
        url: "https://reportportal.io/",
        note: "إدارة نتائج الاختبارات الآلية وتحليل حالات الفشل وتتبع الاختبارات غير المستقرة.",
      },
      {
        id: "tool-40",
        title: "Maven",
        url: "https://maven.apache.org/",
        note: "إدارة Dependencies وبناء وتشغيل مشاريع Automation Testing باستخدام Java.",
      },
      {
        id: "tool-41",
        title: "Gradle",
        url: "https://gradle.org/",
        note: "إدارة بناء مشاريع Java وKotlin وتشغيل الاختبارات ضمن Build Pipelines.",
      },
      {
        id: "tool-42",
        title: "npm",
        url: "https://www.npmjs.com/",
        note: "إدارة مكتبات JavaScript وDependencies المستخدمة في Automation Frameworks.",
      },
      {
        id: "tool-43",
        title: "Allure CLI",
        url: "https://allurereport.org/docs/",
        note: "إنشاء وعرض تقارير الاختبارات من نتائج تنفيذ Automation Suites.",
      },
      {
        id: "tool-44",
        title: "LeetCode",
        url: "https://leetcode.com/",
        note: "التدرب على Data Structures وAlgorithms وتحسين مهارات البرمجة وحل المشكلات.",
      },
      {
        id: "tool-45",
        title: "Swagger / OpenAPI",
        url: "https://swagger.io/",
        note: "استكشاف وتوثيق واختبار واجهات REST API اعتمادًا على مواصفات OpenAPI.",
      },
    ],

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
