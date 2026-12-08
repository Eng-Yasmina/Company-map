(() => {
  "use strict";

  /* =========================================================
   * 1. QA Engineer DATA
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
          title: "Ministry of Testing",
          url: "https://www.youtube.com/@MinistryOfTesting",
          note: "محتوى متخصص في Software Testing وQuality Assurance وممارسات الاختبار الحديثة.",
        },
        {
          id: "source-yt-2",
          title: "Test Automation University",
          url: "https://www.youtube.com/@TestAutomationUniversity",
          note: "دروس عملية في Test Automation وأدوات الاختبار وأتمتة البرمجيات.",
        },
        {
          id: "source-yt-3",
          title: "Selenium",
          url: "https://www.youtube.com/@SeleniumHQ",
          note: "شروحات وأخبار Selenium وأتمتة اختبارات تطبيقات الويب.",
        },
        {
          id: "source-yt-4",
          title: "Cypress",
          url: "https://www.youtube.com/@Cypress_io",
          note: "تعلم اختبارات الواجهات وEnd-to-End Testing باستخدام Cypress.",
        },
        {
          id: "source-yt-5",
          title: "Playwright",
          url: "https://www.youtube.com/@Playwrightdev",
          note: "تعلم Browser Automation واختبارات تطبيقات الويب باستخدام Playwright.",
        },
        {
          id: "source-yt-6",
          title: "Postman",
          url: "https://www.youtube.com/@postman",
          note: "شروحات API Testing واختبار الخدمات والتعامل مع REST APIs.",
        },
        {
          id: "source-yt-7",
          title: "BrowserStack",
          url: "https://www.youtube.com/@BrowserStack",
          note: "اختبار التوافق بين المتصفحات والأجهزة وممارسات Cross-Browser Testing.",
        },
        {
          id: "source-yt-8",
          title: "LambdaTest",
          url: "https://www.youtube.com/@LambdaTest",
          note: "محتوى عن Test Automation وCross-Browser Testing وContinuous Testing.",
        },
        {
          id: "source-yt-9",
          title: "Atlassian",
          url: "https://www.youtube.com/@Atlassian",
          note: "تعلم إدارة المهام وBugs وTest Workflows باستخدام أدوات Atlassian.",
        },
        {
          id: "source-yt-10",
          title: "SmartBear",
          url: "https://www.youtube.com/@SmartBearSoftware",
          note: "محتوى متخصص في API Testing وSoftware Testing وأدوات ضمان الجودة.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Ministry of Testing",
          url: "https://www.facebook.com/ministryoftesting/",
          note: "متابعة أخبار مجتمع Software Testing والفعاليات والمناقشات المهنية.",
        },
        {
          id: "source-fb-2",
          title: "Selenium",
          url: "https://www.facebook.com/SeleniumHQ/",
          note: "متابعة أخبار Selenium وأتمتة اختبارات المتصفح.",
        },
        {
          id: "source-fb-3",
          title: "Postman",
          url: "https://www.facebook.com/getpostman/",
          note: "محتوى وأخبار حول API Development وAPI Testing.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Postman",
          url: "https://www.instagram.com/postman/",
          note: "محتوى تعليمي وأخبار حول APIs والاختبار والتطوير.",
        },
        {
          id: "source-ig-2",
          title: "BrowserStack",
          url: "https://www.instagram.com/browserstack/",
          note: "نصائح حول اختبار التطبيقات والمتصفحات والأجهزة.",
        },
        {
          id: "source-ig-3",
          title: "Atlassian",
          url: "https://www.instagram.com/atlassian/",
          note: "محتوى عن التعاون وإدارة المشاريع وتحسين سير العمل.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Ministry of Testing Community",
          url: "https://www.ministryoftesting.com/",
          note: "مجتمع عالمي لمتخصصي Software Testing لمشاركة الخبرات والمناقشات والموارد التعليمية.",
        },
        {
          id: "source-community-2",
          title: "Reddit Software Testing",
          url: "https://www.reddit.com/r/softwaretesting/",
          note: "مناقشات وتجارب عملية حول الاختبار اليدوي والأتمتة والمسارات المهنية.",
        },
        {
          id: "source-community-3",
          title: "Reddit Quality Assurance",
          url: "https://www.reddit.com/r/QualityAssurance/",
          note: "مجتمع لمناقشة مشكلات QA وأدوات الاختبار وفرص العمل.",
        },
        {
          id: "source-community-4",
          title: "Reddit Test Automation",
          url: "https://www.reddit.com/r/testautomation/",
          note: "مناقشات متخصصة حول Automation Frameworks وأدوات الاختبار الآلي.",
        },
        {
          id: "source-community-5",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/questions/tagged/software-testing",
          note: "حل المشكلات التقنية المتعلقة بالاختبارات وأدوات الأتمتة والبرمجة.",
        },
        {
          id: "source-community-6",
          title: "Software Testing Club",
          url: "https://www.softwaretestingclub.com/",
          note: "مجتمع مهني لتبادل المعرفة والخبرات في Software Testing.",
        },
        {
          id: "source-community-7",
          title: "Playwright Community",
          url: "https://github.com/microsoft/playwright",
          note: "متابعة النقاشات والمشكلات والمساهمات المتعلقة بإطار Playwright.",
        },
        {
          id: "source-community-8",
          title: "Cypress Community",
          url: "https://github.com/cypress-io/cypress",
          note: "متابعة التطوير والمشكلات التقنية وأمثلة الاستخدام الخاصة بـ Cypress.",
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
        title: "Software Testing Fundamentals",
        url: "https://www.istqb.org/",
        note: "أساسيات اختبار البرمجيات ودور QA في التأكد من جودة التطبيقات والأنظمة.",
      },
      {
        id: "knowledge-2",
        title: "Software Testing Life Cycle (STLC)",
        url: "https://www.istqb.org/",
        note: "مراحل دورة الاختبار بداية من تحليل المتطلبات والتخطيط وحتى تنفيذ الاختبارات وإغلاقها.",
      },
      {
        id: "knowledge-3",
        title: "Software Development Life Cycle (SDLC)",
        url: "https://www.atlassian.com/agile/software-development",
        note: "فهم دورة تطوير البرمجيات ومراحل التخطيط والتصميم والتطوير والاختبار والإطلاق والصيانة.",
      },
      {
        id: "knowledge-4",
        title: "Manual Testing",
        url: "https://www.istqb.org/",
        note: "اختبار التطبيقات يدويًا للتحقق من الوظائف وتجربة المستخدم واكتشاف الأخطاء.",
      },
      {
        id: "knowledge-5",
        title: "Test Planning",
        url: "https://www.istqb.org/",
        note: "إعداد خطة الاختبار وتحديد النطاق والأهداف والموارد والمخاطر ومعايير الدخول والخروج.",
      },
      {
        id: "knowledge-6",
        title: "Test Case Design",
        url: "https://www.istqb.org/",
        note: "كتابة حالات اختبار واضحة تحتوي على Preconditions وSteps وTest Data وExpected Results.",
      },
      {
        id: "knowledge-7",
        title: "Test Scenarios",
        url: "https://www.istqb.org/",
        note: "تحويل متطلبات النظام إلى سيناريوهات تغطي الاستخدامات الأساسية والحالات البديلة.",
      },
      {
        id: "knowledge-8",
        title: "Bug Reporting & Defect Lifecycle",
        url: "https://www.atlassian.com/agile/software-development/bug-tracking",
        note: "فهم دورة حياة الأخطاء من الاكتشاف والتسجيل إلى الإصلاح وإعادة الاختبار والإغلاق.",
      },
      {
        id: "knowledge-9",
        title: "Severity & Priority",
        url: "https://www.istqb.org/",
        note: "التمييز بين شدة تأثير الخطأ وأولوية إصلاحه وتحديد مستوى خطورة المشكلات.",
      },
      {
        id: "knowledge-10",
        title: "Functional Testing",
        url: "https://www.istqb.org/",
        note: "التحقق من أن وظائف التطبيق تعمل وفق المتطلبات والمواصفات المحددة.",
      },
      {
        id: "knowledge-11",
        title: "Non-Functional Testing",
        url: "https://www.istqb.org/",
        note: "اختبار خصائص الجودة مثل الأداء والأمان وسهولة الاستخدام والتوافق والاعتمادية.",
      },
      {
        id: "knowledge-12",
        title: "Regression Testing",
        url: "https://www.istqb.org/",
        note: "إعادة اختبار الوظائف السابقة للتأكد من أن التعديلات الجديدة لم تؤثر سلبًا على النظام.",
      },
      {
        id: "knowledge-13",
        title: "Smoke & Sanity Testing",
        url: "https://www.istqb.org/",
        note: "التمييز بين الاختبارات الأولية للتأكد من استقرار البناء والاختبارات المحدودة للتحقق من تغيير معين.",
      },
      {
        id: "knowledge-14",
        title: "Integration Testing",
        url: "https://www.istqb.org/",
        note: "التحقق من صحة التفاعل بين مكونات النظام والخدمات المختلفة.",
      },
      {
        id: "knowledge-15",
        title: "System & Acceptance Testing",
        url: "https://www.istqb.org/",
        note: "اختبار النظام بالكامل والتحقق من مطابقته لمتطلبات المستخدم والعمل التجاري.",
      },
      {
        id: "knowledge-16",
        title: "Exploratory Testing",
        url: "https://www.ministryoftesting.com/",
        note: "استكشاف التطبيق بصورة منظمة لاكتشاف مشكلات غير متوقعة لا تغطيها حالات الاختبار المكتوبة.",
      },
      {
        id: "knowledge-17",
        title: "Boundary Value Analysis",
        url: "https://www.istqb.org/",
        note: "اختبار القيم الموجودة عند حدود النطاقات المسموح بها لاكتشاف أخطاء الإدخال والتحقق.",
      },
      {
        id: "knowledge-18",
        title: "Equivalence Partitioning",
        url: "https://www.istqb.org/",
        note: "تقسيم بيانات الاختبار إلى مجموعات متكافئة لتقليل عدد الاختبارات مع الحفاظ على التغطية.",
      },
      {
        id: "knowledge-19",
        title: "Decision Table Testing",
        url: "https://www.istqb.org/",
        note: "استخدام جداول القرارات لاختبار الأنظمة التي تعتمد على مجموعة من الشروط والنتائج.",
      },
      {
        id: "knowledge-20",
        title: "State Transition Testing",
        url: "https://www.istqb.org/",
        note: "اختبار انتقال النظام بين الحالات المختلفة والتحقق من صحة كل انتقال.",
      },
      {
        id: "knowledge-21",
        title: "API Testing",
        url: "https://learning.postman.com/",
        note: "اختبار واجهات البرمجة والتحقق من Requests وResponses وStatus Codes والبيانات.",
      },
      {
        id: "knowledge-22",
        title: "REST API Fundamentals",
        url: "https://restfulapi.net/",
        note: "فهم مبادئ REST وHTTP Methods وHeaders وParameters وJSON Responses.",
      },
      {
        id: "knowledge-23",
        title: "HTTP Status Codes",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
        note: "فهم أكواد الاستجابة مثل 200 و201 و400 و401 و403 و404 و500.",
      },
      {
        id: "knowledge-24",
        title: "SQL for QA Engineers",
        url: "https://www.w3schools.com/sql/",
        note: "استخدام SQL للتحقق من البيانات وتنفيذ عمليات SELECT وJOIN وGROUP BY ومراجعة نتائج النظام.",
      },
      {
        id: "knowledge-25",
        title: "Database Testing",
        url: "https://www.postgresql.org/docs/",
        note: "التحقق من سلامة البيانات والقيود والعلاقات بين الجداول وصحة العمليات على قواعد البيانات.",
      },
      {
        id: "knowledge-26",
        title: "Test Automation Fundamentals",
        url: "https://testautomationu.applitools.com/",
        note: "فهم مبادئ أتمتة الاختبارات واختيار الحالات المناسبة للأتمتة وإدارة الاختبارات الآلية.",
      },
      {
        id: "knowledge-27",
        title: "Selenium WebDriver",
        url: "https://www.selenium.dev/documentation/",
        note: "أتمتة تفاعلات المتصفح واختبار عناصر صفحات الويب باستخدام Selenium.",
      },
      {
        id: "knowledge-28",
        title: "Cypress Testing",
        url: "https://docs.cypress.io/",
        note: "كتابة اختبارات End-to-End وComponent Testing لتطبيقات الويب.",
      },
      {
        id: "knowledge-29",
        title: "Playwright Testing",
        url: "https://playwright.dev/docs/intro",
        note: "أتمتة اختبارات المتصفح ودعم المتصفحات المختلفة وكتابة اختبارات مستقرة وقابلة للتوسع.",
      },
      {
        id: "knowledge-30",
        title: "Appium Mobile Testing",
        url: "https://appium.io/docs/en/latest/",
        note: "أتمتة اختبارات تطبيقات Android وiOS باستخدام Appium.",
      },
      {
        id: "knowledge-31",
        title: "Performance Testing",
        url: "https://grafana.com/docs/k6/latest/",
        note: "قياس أداء التطبيقات وسرعة الاستجابة وقدرة النظام على التعامل مع أعداد مختلفة من المستخدمين.",
      },
      {
        id: "knowledge-32",
        title: "Load & Stress Testing",
        url: "https://jmeter.apache.org/usermanual/",
        note: "اختبار سلوك النظام تحت أحمال الاستخدام المختلفة وتحديد حدود الأداء ونقاط الاختناق.",
      },
      {
        id: "knowledge-33",
        title: "Security Testing Fundamentals",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "فهم أساسيات اختبار أمان التطبيقات واكتشاف المشكلات الأمنية بالتنسيق مع فرق الأمن.",
      },
      {
        id: "knowledge-34",
        title: "OWASP Top 10",
        url: "https://owasp.org/www-project-top-ten/",
        note: "التعرف على أبرز مخاطر أمان تطبيقات الويب واستخدامها كمرجع في مراجعة متطلبات الأمان.",
      },
      {
        id: "knowledge-35",
        title: "Cross-Browser Testing",
        url: "https://www.browserstack.com/guide/cross-browser-testing",
        note: "التحقق من توافق التطبيق مع المتصفحات وإصداراتها المختلفة.",
      },
      {
        id: "knowledge-36",
        title: "Mobile Application Testing",
        url: "https://developer.android.com/training/testing",
        note: "اختبار وظائف تطبيقات الموبايل وتجربة المستخدم والتوافق مع الأجهزة وأنظمة التشغيل.",
      },
      {
        id: "knowledge-37",
        title: "Accessibility Testing",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "التحقق من إمكانية استخدام التطبيقات بواسطة مختلف المستخدمين وفق معايير WCAG.",
      },
      {
        id: "knowledge-38",
        title: "Agile Testing",
        url: "https://www.atlassian.com/agile/software-development",
        note: "فهم دور QA داخل فرق Agile والتعاون المستمر مع المطورين وProduct Owners.",
      },
      {
        id: "knowledge-39",
        title: "Scrum & Kanban",
        url: "https://www.atlassian.com/agile",
        note: "فهم إدارة العمل باستخدام Scrum وKanban وتنظيم مهام الاختبار داخل Sprint.",
      },
      {
        id: "knowledge-40",
        title: "Shift-Left Testing",
        url: "https://www.ministryoftesting.com/",
        note: "دمج الاختبار مبكرًا في دورة التطوير لاكتشاف المشكلات قبل وصولها إلى المراحل المتأخرة.",
      },
      {
        id: "knowledge-41",
        title: "Continuous Testing & CI/CD",
        url: "https://docs.github.com/en/actions",
        note: "دمج الاختبارات في خطوط CI/CD وتشغيلها تلقائيًا أثناء عمليات التطوير والنشر.",
      },
      {
        id: "knowledge-42",
        title: "Test Coverage & Traceability",
        url: "https://www.istqb.org/",
        note: "قياس تغطية الاختبارات وربط المتطلبات بحالات الاختبار والنتائج لضمان عدم إغفال المتطلبات.",
      },
      {
        id: "knowledge-43",
        title: "Test Metrics & Reporting",
        url: "https://www.atlassian.com/software/jira",
        note: "قياس مؤشرات الاختبار مثل Pass Rate وFail Rate وDefect Density وTest Execution Progress.",
      },
      {
        id: "knowledge-44",
        title: "Software Quality Assurance Standards",
        url: "https://iso25000.com/",
        note: "التعرف على نماذج جودة البرمجيات ومعايير تقييم خصائص المنتج البرمجي.",
      },
      {
        id: "knowledge-45",
        title: "ISTQB Foundation Level",
        url: "https://www.istqb.org/certifications/certified-tester-foundation-level",
        note: "منهج تأسيسي منظم لفهم المصطلحات ومبادئ وممارسات اختبار البرمجيات.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة مهام الاختبار وتتبع الأخطاء وتنظيم Sprint ومتابعة حالة المشكلات.",
      },
      {
        id: "tool-2",
        title: "TestRail",
        url: "https://www.testrail.com/",
        note: "إدارة Test Cases وTest Suites وTest Runs وتقارير نتائج الاختبار.",
      },
      {
        id: "tool-3",
        title: "Zephyr",
        url: "https://smartbear.com/test-management/zephyr/",
        note: "إدارة الاختبارات وربط حالات الاختبار بمهام Jira ومتابعة تقدم التنفيذ.",
      },
      {
        id: "tool-4",
        title: "Xray",
        url: "https://www.getxray.app/",
        note: "إدارة دورة حياة الاختبار داخل Jira وربط المتطلبات والاختبارات والأخطاء.",
      },
      {
        id: "tool-5",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار REST APIs وإرسال Requests والتحقق من Responses وتشغيل Collections.",
      },
      {
        id: "tool-6",
        title: "Swagger UI",
        url: "https://swagger.io/tools/swagger-ui/",
        note: "استعراض API Documentation وتجربة Endpoints والتحقق من سلوك الخدمات.",
      },
      {
        id: "tool-7",
        title: "Swagger Editor",
        url: "https://editor.swagger.io/",
        note: "إنشاء ومراجعة مواصفات OpenAPI وتوثيق واجهات البرمجة.",
      },
      {
        id: "tool-8",
        title: "Selenium",
        url: "https://www.selenium.dev/",
        note: "أتمتة اختبارات المتصفح والتحقق من وظائف تطبيقات الويب.",
      },
      {
        id: "tool-9",
        title: "Cypress",
        url: "https://www.cypress.io/",
        note: "تنفيذ اختبارات End-to-End وComponent Testing لتطبيقات الويب.",
      },
      {
        id: "tool-10",
        title: "Playwright",
        url: "https://playwright.dev/",
        note: "أتمتة اختبارات الويب عبر Chromium وFirefox وWebKit.",
      },
      {
        id: "tool-11",
        title: "Appium",
        url: "https://appium.io/",
        note: "أتمتة اختبارات تطبيقات Android وiOS.",
      },
      {
        id: "tool-12",
        title: "Robot Framework",
        url: "https://robotframework.org/",
        note: "إطار عمل مفتوح المصدر لأتمتة اختبارات البرمجيات باستخدام Keyword-Driven Testing.",
      },
      {
        id: "tool-13",
        title: "Katalon Studio",
        url: "https://katalon.com/",
        note: "منصة لاختبار تطبيقات الويب والموبايل وواجهات API وأتمتة الاختبارات.",
      },
      {
        id: "tool-14",
        title: "BrowserStack",
        url: "https://www.browserstack.com/",
        note: "اختبار توافق التطبيقات مع المتصفحات والأجهزة وأنظمة التشغيل المختلفة.",
      },
      {
        id: "tool-15",
        title: "LambdaTest",
        url: "https://www.lambdatest.com/",
        note: "تنفيذ اختبارات Cross-Browser وReal Device Testing على بيئات متعددة.",
      },
      {
        id: "tool-16",
        title: "Apache JMeter",
        url: "https://jmeter.apache.org/",
        note: "اختبار الأداء والأحمال وقياس استجابة التطبيقات والخدمات.",
      },
      {
        id: "tool-17",
        title: "Grafana k6",
        url: "https://grafana.com/oss/k6/",
        note: "كتابة وتشغيل اختبارات الأداء وLoad Testing باستخدام JavaScript.",
      },
      {
        id: "tool-18",
        title: "LoadRunner",
        url: "https://www.opentext.com/products/loadrunner-professional",
        note: "اختبار الأداء وتحليل سلوك الأنظمة تحت ضغط المستخدمين.",
      },
      {
        id: "tool-19",
        title: "OWASP ZAP",
        url: "https://www.zaproxy.org/",
        note: "اختبار أمان تطبيقات الويب واكتشاف بعض الثغرات الأمنية في بيئات مصرح بها.",
      },
      {
        id: "tool-20",
        title: "Burp Suite",
        url: "https://portswigger.net/burp",
        note: "منصة لاختبار أمان تطبيقات الويب وتحليل HTTP Requests وResponses.",
      },
      {
        id: "tool-21",
        title: "MySQL Workbench",
        url: "https://www.mysql.com/products/workbench/",
        note: "إدارة قواعد بيانات MySQL وتنفيذ SQL Queries والتحقق من البيانات.",
      },
      {
        id: "tool-22",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "إدارة قواعد البيانات وتنفيذ الاستعلامات والتحقق من العلاقات والبيانات.",
      },
      {
        id: "tool-23",
        title: "pgAdmin",
        url: "https://www.pgadmin.org/",
        note: "إدارة PostgreSQL وفحص الجداول والاستعلامات والبيانات.",
      },
      {
        id: "tool-24",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "كتابة وتعديل أكواد الاختبارات الآلية وملفات الإعداد والScripts.",
      },
      {
        id: "tool-25",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الأكواد وتتبع التعديلات والتعاون على Test Automation Projects.",
      },
      {
        id: "tool-26",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة الأكواد ومشاركة مشاريع الاختبار وإدارة التعاون البرمجي.",
      },
      {
        id: "tool-27",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "تشغيل الاختبارات تلقائيًا ضمن CI/CD Workflows.",
      },
      {
        id: "tool-28",
        title: "Jenkins",
        url: "https://www.jenkins.io/",
        note: "أتمتة عمليات البناء والاختبار والنشر وتشغيل Test Suites.",
      },
      {
        id: "tool-29",
        title: "Allure Report",
        url: "https://allurereport.org/",
        note: "إنشاء تقارير مرئية لنتائج الاختبارات الآلية وتحليل حالات النجاح والفشل.",
      },
      {
        id: "tool-30",
        title: "ReportPortal",
        url: "https://reportportal.io/",
        note: "تجميع وتحليل نتائج الاختبارات وإدارة تقارير Test Automation.",
      },
      {
        id: "tool-31",
        title: "Fiddler",
        url: "https://www.telerik.com/fiddler",
        note: "مراقبة وتحليل حركة HTTP وHTTPS وفحص Requests وResponses.",
      },
      {
        id: "tool-32",
        title: "Charles Proxy",
        url: "https://www.charlesproxy.com/",
        note: "تحليل Network Traffic ومراجعة الاتصالات بين التطبيقات والخدمات.",
      },
      {
        id: "tool-33",
        title: "Chrome DevTools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص عناصر الواجهة وConsole وNetwork وPerformance أثناء اختبار تطبيقات الويب.",
      },
      {
        id: "tool-34",
        title: "Android Studio",
        url: "https://developer.android.com/studio",
        note: "تشغيل واختبار تطبيقات Android واستخدام Emulator وتحليل سجلات التطبيق.",
      },
      {
        id: "tool-35",
        title: "Xcode",
        url: "https://developer.apple.com/xcode/",
        note: "تطوير وتشغيل واختبار تطبيقات iOS واستخدام iOS Simulator.",
      },
      {
        id: "tool-36",
        title: "Charles Proxy for Mobile Testing",
        url: "https://www.charlesproxy.com/",
        note: "فحص اتصالات تطبيقات الموبايل وتحليل استجابات الخدمات أثناء الاختبار.",
      },
      {
        id: "tool-37",
        title: "Accessibility Insights",
        url: "https://accessibilityinsights.io/",
        note: "فحص إمكانية الوصول واكتشاف مشكلات التوافق مع معايير Accessibility.",
      },
      {
        id: "tool-38",
        title: "Axe DevTools",
        url: "https://www.deque.com/axe/devtools/",
        note: "اكتشاف مشكلات Accessibility في صفحات الويب ومراجعة توافقها مع WCAG.",
      },
      {
        id: "tool-39",
        title: "Test Automation University",
        url: "https://testautomationu.applitools.com/",
        note: "منصة تعليمية مجانية لتعلم أدوات وتقنيات Test Automation.",
      },
      {
        id: "tool-40",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "توثيق Test Plans وTest Strategies وBug Reports والإجراءات الفنية.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Manual Testing Fundamentals",
        url: "https://www.ministryoftesting.com/",
        note: "تطبيق أساسيات الاختبار اليدوي على تطبيق ويب، وكتابة Test Cases والتحقق من وظائف الموقع وسلوك المستخدم.",
      },
      {
        id: "practice-2",
        title: "Test Case Design",
        url: "https://www.guru99.com/test-case.html",
        note: "كتابة Test Cases باستخدام Equivalence Partitioning وBoundary Value Analysis وDecision Tables.",
      },
      {
        id: "practice-3",
        title: "Bug Reporting",
        url: "https://www.atlassian.com/agile/software-development/bug-tracking",
        note: "اكتشاف الأخطاء وتوثيقها باستخدام Bug Reports واضحة تشمل Steps to Reproduce وExpected Result وActual Result وSeverity.",
      },
      {
        id: "practice-4",
        title: "Exploratory Testing",
        url: "https://www.ministryoftesting.com/",
        note: "اختبار التطبيقات بطريقة استكشافية لاكتشاف المشكلات غير المتوقعة وتحليل سلوك النظام.",
      },
      {
        id: "practice-5",
        title: "Web Application Testing",
        url: "https://www.selenium.dev/documentation/",
        note: "اختبار النماذج والأزرار والروابط وتسجيل الدخول والبحث والتنقل بين صفحات تطبيقات الويب.",
      },
      {
        id: "practice-6",
        title: "API Testing",
        url: "https://learning.postman.com/",
        note: "اختبار REST APIs باستخدام Postman والتحقق من Requests وResponses وStatus Codes وHeaders وJSON.",
      },
      {
        id: "practice-7",
        title: "Database Testing",
        url: "https://www.postgresql.org/docs/",
        note: "استخدام SQL للتحقق من البيانات وعمليات الإدخال والتحديث والحذف والتأكد من تكامل البيانات.",
      },
      {
        id: "practice-8",
        title: "Cross-Browser Testing",
        url: "https://www.browserstack.com/",
        note: "اختبار توافق الموقع مع Chrome وFirefox وSafari وEdge واكتشاف اختلافات العرض والسلوك.",
      },
      {
        id: "practice-9",
        title: "Responsive Testing",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "اختبار واجهات المواقع على أحجام الشاشات المختلفة والتأكد من توافق التصميم مع الهواتف والأجهزة اللوحية.",
      },
      {
        id: "practice-10",
        title: "Mobile Application Testing",
        url: "https://appium.io/docs/en/latest/",
        note: "اختبار تطبيقات Android وiOS والتحقق من الوظائف والتنقل والأداء والتوافق.",
      },
      {
        id: "practice-11",
        title: "Selenium Automation",
        url: "https://www.selenium.dev/documentation/",
        note: "إنشاء Automated Test Scripts باستخدام Selenium وPython أو Java لاختبار وظائف تطبيقات الويب.",
      },
      {
        id: "practice-12",
        title: "Playwright Automation",
        url: "https://playwright.dev/docs/intro",
        note: "إنشاء اختبارات آلية باستخدام Playwright للتحقق من الواجهات والتنقل والتفاعلات وسيناريوهات المستخدم.",
      },
      {
        id: "practice-13",
        title: "Cypress Testing",
        url: "https://docs.cypress.io/",
        note: "تطبيق End-to-End Testing واختبار واجهات المستخدم والتفاعلات وسيناريوهات العمل.",
      },
      {
        id: "practice-14",
        title: "Performance Testing",
        url: "https://jmeter.apache.org/",
        note: "اختبار أداء التطبيقات باستخدام JMeter وقياس Response Time وThroughput وسلوك النظام تحت الضغط.",
      },
      {
        id: "practice-15",
        title: "Load Testing",
        url: "https://k6.io/docs/",
        note: "تنفيذ Load Testing باستخدام k6 لمحاكاة عدد كبير من المستخدمين وتقييم قدرة التطبيق على التعامل مع الزيارات.",
      },
      {
        id: "practice-16",
        title: "Security Testing Fundamentals",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "تطبيق اختبارات أمنية أساسية على بيئات تجريبية مصرح بها واكتشاف مشكلات التحقق من المدخلات وإدارة الجلسات.",
      },
      {
        id: "practice-17",
        title: "Regression Testing",
        url: "https://www.guru99.com/regression-testing.html",
        note: "إعادة تنفيذ الاختبارات بعد تحديثات الكود للتأكد من عدم تأثر الوظائف السابقة بالتغييرات الجديدة.",
      },
      {
        id: "practice-18",
        title: "Smoke & Sanity Testing",
        url: "https://www.browserstack.com/guide/smoke-testing",
        note: "تنفيذ اختبارات سريعة للتأكد من استقرار الوظائف الأساسية قبل بدء الاختبارات التفصيلية.",
      },
      {
        id: "practice-19",
        title: "Test Management with Jira",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة Test Cases وBug Reports وTest Cycles ومتابعة تقدم الاختبارات باستخدام Jira.",
      },
      {
        id: "practice-20",
        title: "Test Documentation",
        url: "https://www.atlassian.com/software/confluence",
        note: "إعداد Test Plans وTest Scenarios وTest Reports وتوثيق نتائج الاختبارات.",
      },
      {
        id: "practice-21",
        title: "CI/CD Testing Integration",
        url: "https://docs.github.com/en/actions",
        note: "ربط Automated Tests مع GitHub Actions لتشغيل الاختبارات تلقائيًا عند تحديث الكود.",
      },
      {
        id: "practice-22",
        title: "Git for QA Engineers",
        url: "https://git-scm.com/doc",
        note: "استخدام Git لمتابعة تغييرات الكود والتعامل مع Branches وCommits والتعاون مع فريق التطوير.",
      },
      {
        id: "practice-23",
        title: "Agile & Scrum Testing",
        url: "https://scrumguides.org/",
        note: "المشاركة في Sprint Planning وDaily Standups وSprint Reviews والتعاون مع فريق التطوير أثناء دورة العمل.",
      },
      {
        id: "practice-24",
        title: "Accessibility Testing",
        url: "https://www.w3.org/WAI/test-evaluate/",
        note: "اختبار إمكانية الوصول باستخدام أدوات الفحص ومراجعة لوحة المفاتيح والتباين وخصائص عناصر الواجهة.",
      },
      {
        id: "practice-25",
        title: "Test Automation Framework",
        url: "https://pytest.org/",
        note: "بناء إطار اختبار باستخدام Pytest وتنظيم الاختبارات وإعادة استخدام الوظائف وإعداد تقارير النتائج.",
      },
      {
        id: "practice-26",
        title: "QA Portfolio Project",
        url: "https://github.com/",
        note: "تنفيذ مشروع اختبار متكامل لتطبيق تجريبي يشمل Test Plan وTest Cases وBug Reports وAPI Testing وAutomation Tests وتوثيق النتائج داخل GitHub.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Application Crashes",
        url: "https://developer.android.com/studio/debug",
        note: "تحليل Crash Logs وStack Traces ومراجعة خطوات إعادة المشكلة وتحديد الظروف التي تؤدي إلى توقف التطبيق.",
      },
      {
        id: "troubleshooting-2",
        title: "Login & Authentication Failures",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "مراجعة بيانات تسجيل الدخول والجلسات وAuthentication APIs ورسائل الأخطاء وسلوك انتهاء صلاحية الجلسة.",
      },
      {
        id: "troubleshooting-3",
        title: "API Response Errors",
        url: "https://learning.postman.com/",
        note: "فحص Request وResponse وHeaders وPayload ومراجعة Status Codes لتحديد سبب فشل الاتصال.",
      },
      {
        id: "troubleshooting-4",
        title: "HTTP 500 Internal Server Error",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/500",
        note: "مراجعة استجابة الخادم والتنسيق مع فريق Backend لتحليل Server Logs والاستثناءات البرمجية.",
      },
      {
        id: "troubleshooting-5",
        title: "HTTP 404 Not Found",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/404",
        note: "التحقق من صحة URL ومسارات الصفحات ووجود الموارد المطلوبة واكتشاف الروابط غير الصحيحة.",
      },
      {
        id: "troubleshooting-6",
        title: "Broken UI Elements",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص عناصر الواجهة باستخدام Browser DevTools ومراجعة HTML وCSS وJavaScript وتحديد سبب عدم ظهور العناصر أو عملها.",
      },
      {
        id: "troubleshooting-7",
        title: "Cross-Browser Compatibility Issues",
        url: "https://www.browserstack.com/",
        note: "مقارنة سلوك التطبيق بين المتصفحات المختلفة ومراجعة اختلافات CSS وJavaScript ودعم خصائص المتصفح.",
      },
      {
        id: "troubleshooting-8",
        title: "Responsive Design Problems",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "فحص Media Queries وأبعاد العناصر وOverflow ومراجعة اختلافات التصميم على أحجام الشاشات.",
      },
      {
        id: "troubleshooting-9",
        title: "Flaky Automated Tests",
        url: "https://playwright.dev/docs/test-retries",
        note: "تحليل الاختبارات غير المستقرة ومراجعة Timing وWait Conditions وTest Data والاعتماديات الخارجية.",
      },
      {
        id: "troubleshooting-10",
        title: "Selenium Element Not Found",
        url: "https://www.selenium.dev/documentation/webdriver/elements/",
        note: "مراجعة Locators وDOM Structure وتوقيت تحميل العناصر وتحديث محددات الاختبار عند تغير الواجهة.",
      },
      {
        id: "troubleshooting-11",
        title: "Playwright Test Failures",
        url: "https://playwright.dev/docs/debug",
        note: "استخدام Trace Viewer وScreenshots وVideos لتحديد سبب فشل الاختبارات الآلية.",
      },
      {
        id: "troubleshooting-12",
        title: "Cypress Timeout Errors",
        url: "https://docs.cypress.io/app/core-concepts/retry-ability",
        note: "مراجعة توقيت تحميل العناصر وعمليات الشبكة وآليات Retry والتأكد من استقرار ظروف الاختبار.",
      },
      {
        id: "troubleshooting-13",
        title: "Database Data Mismatch",
        url: "https://www.postgresql.org/docs/",
        note: "مراجعة SQL Queries والعلاقات بين الجداول وTest Data والتحقق من صحة البيانات المعروضة.",
      },
      {
        id: "troubleshooting-14",
        title: "Slow Application Response",
        url: "https://jmeter.apache.org/",
        note: "قياس Response Time وتحليل Network Requests ومراجعة أداء الخادم وقاعدة البيانات.",
      },
      {
        id: "troubleshooting-15",
        title: "Load Testing Failures",
        url: "https://k6.io/docs/",
        note: "تحليل نتائج Load Tests ومراجعة عدد المستخدمين الافتراضيين ومعدلات الطلبات وأخطاء الخادم.",
      },
      {
        id: "troubleshooting-16",
        title: "Mobile App Installation Problems",
        url: "https://developer.android.com/studio/debug",
        note: "مراجعة توافق إصدار النظام وصلاحيات التطبيق ومتطلبات التثبيت وسجلات الجهاز.",
      },
      {
        id: "troubleshooting-17",
        title: "Push Notification Issues",
        url: "https://firebase.google.com/docs/cloud-messaging",
        note: "مراجعة إعدادات Firebase Cloud Messaging وDevice Tokens وصلاحيات الإشعارات وحالة الاتصال.",
      },
      {
        id: "troubleshooting-18",
        title: "File Upload Failures",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file",
        note: "اختبار أنواع الملفات وأحجامها والتحقق من قيود الرفع واستجابات API ورسائل الخطأ.",
      },
      {
        id: "troubleshooting-19",
        title: "Session Timeout Problems",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "مراجعة إعدادات Session Expiration وCookies وسلوك تسجيل الخروج وانتهاء صلاحية الجلسات.",
      },
      {
        id: "troubleshooting-20",
        title: "Regression Test Failures",
        url: "https://www.browserstack.com/guide/regression-testing",
        note: "تحليل الاختبارات التي فشلت بعد تحديثات التطبيق ومقارنة النتائج بالإصدارات السابقة وتحديد الوظائف المتأثرة.",
      },
      {
        id: "troubleshooting-21",
        title: "Incorrect Test Data",
        url: "https://www.postgresql.org/docs/",
        note: "مراجعة بيانات الاختبار وإعداد Test Environment والتأكد من صلاحية البيانات وعدم وجود تعارض بين السيناريوهات.",
      },
      {
        id: "troubleshooting-22",
        title: "Environment Configuration Issues",
        url: "https://docs.docker.com/",
        note: "مراجعة إعدادات بيئات Development وTesting وStaging والتحقق من متغيرات البيئة والاعتماديات.",
      },
      {
        id: "troubleshooting-23",
        title: "CI/CD Pipeline Test Failures",
        url: "https://docs.github.com/en/actions",
        note: "تحليل Pipeline Logs ومراجعة إعدادات تشغيل الاختبارات والاعتماديات وصلاحيات الوصول.",
      },
      {
        id: "troubleshooting-24",
        title: "Accessibility Testing Failures",
        url: "https://www.w3.org/WAI/test-evaluate/",
        note: "اكتشاف مشكلات Keyboard Navigation وColor Contrast وLabels وScreen Reader Compatibility.",
      },
      {
        id: "troubleshooting-25",
        title: "Duplicate Bug Reports",
        url: "https://www.atlassian.com/software/jira",
        note: "مراجعة تقارير الأخطاء الحالية ومقارنة خطوات إعادة المشكلة والنتائج لتجنب تسجيل نفس المشكلة أكثر من مرة.",
      },
      {
        id: "troubleshooting-26",
        title: "Intermittent Network Failures",
        url: "https://developer.chrome.com/docs/devtools/network/",
        note: "تحليل Network Requests وTimeouts وFailed Requests ومراجعة تأثير الاتصال غير المستقر.",
      },
      {
        id: "troubleshooting-27",
        title: "Incorrect Application Calculations",
        url: "https://www.guru99.com/test-case.html",
        note: "مراجعة قواعد الحساب وBoundary Values وTest Data ومقارنة النتائج المتوقعة بالنتائج الفعلية.",
      },
      {
        id: "troubleshooting-28",
        title: "Production Bugs",
        url: "https://sentry.io/",
        note: "تحليل تقارير الأخطاء وStack Traces ومعلومات الإصدار والبيئة لتحديد أسباب المشكلات التي تظهر للمستخدمين.",
      },
      {
        id: "troubleshooting-29",
        title: "Test Coverage Gaps",
        url: "https://pytest-cov.readthedocs.io/",
        note: "مراجعة تغطية الاختبارات وتحديد الوظائف والسيناريوهات غير المختبرة وإضافة Test Cases مناسبة.",
      },
      {
        id: "troubleshooting-30",
        title: "Unclear Bug Reproduction Steps",
        url: "https://www.atlassian.com/agile/software-development/bug-tracking",
        note: "تحسين Bug Reports بإضافة خطوات واضحة وبيانات الاختبار وبيئة التشغيل وScreenshots أو Recordings والنتائج المتوقعة والفعلية.",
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
          title: "مراجعة متطلبات المشروع",
          url: "https://www.atlassian.com/agile/project-management/requirements",
          note: "قراءة User Stories وAcceptance Criteria وفهم الوظائف المطلوبة وتحديد النقاط التي تحتاج إلى توضيح قبل بدء الاختبار.",
        },
        {
          id: "junior-day-2",
          title: "كتابة Test Cases",
          url: "https://www.guru99.com/test-case.html",
          note: "تحويل متطلبات المشروع إلى Test Cases واضحة تشمل خطوات التنفيذ والنتائج المتوقعة.",
        },
        {
          id: "junior-day-3",
          title: "تنفيذ Manual Testing",
          url: "https://www.ministryoftesting.com/",
          note: "اختبار وظائف التطبيق يدويًا والتأكد من أن الأزرار والنماذج والروابط وسيناريوهات المستخدم تعمل بالشكل المطلوب.",
        },
        {
          id: "junior-day-4",
          title: "تسجيل Bug Reports",
          url: "https://www.atlassian.com/software/jira",
          note: "توثيق الأخطاء المكتشفة على Jira مع خطوات إعادة المشكلة ودرجة الخطورة والنتيجة المتوقعة والفعلية.",
        },
        {
          id: "junior-day-5",
          title: "اختبار واجهات المستخدم",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "مراجعة عناصر الواجهة والتأكد من سلامة التصميم والتفاعلات والتنقل بين الصفحات.",
        },
        {
          id: "junior-day-6",
          title: "اختبار API باستخدام Postman",
          url: "https://learning.postman.com/",
          note: "إرسال API Requests والتحقق من Status Codes وResponse Body والتأكد من صحة البيانات.",
        },
        {
          id: "junior-day-7",
          title: "مراجعة الأخطاء بعد الإصلاح",
          url: "https://www.atlassian.com/agile/software-development/bug-tracking",
          note: "إعادة اختبار المشكلات التي قام فريق التطوير بإصلاحها والتأكد من اختفاء الخطأ.",
        },
        {
          id: "junior-day-8",
          title: "تنفيذ Regression Testing",
          url: "https://www.browserstack.com/guide/regression-testing",
          note: "إعادة اختبار الوظائف الأساسية للتأكد من أن التعديلات الجديدة لم تؤثر على أجزاء أخرى من التطبيق.",
        },
        {
          id: "junior-day-9",
          title: "Cross-Browser Testing",
          url: "https://www.browserstack.com/",
          note: "اختبار التطبيق على متصفحات مختلفة والتأكد من توافق الوظائف والتصميم.",
        },
        {
          id: "junior-day-10",
          title: "Responsive Testing",
          url: "https://developer.chrome.com/docs/devtools/device-mode/",
          note: "مراجعة تجربة المستخدم على الهواتف والأجهزة اللوحية وأحجام الشاشات المختلفة.",
        },
        {
          id: "junior-day-11",
          title: "تحديث Test Documentation",
          url: "https://www.atlassian.com/software/confluence",
          note: "تحديث نتائج الاختبارات وحالة Test Cases وتوثيق المشكلات والوظائف التي تم اختبارها.",
        },
        {
          id: "junior-day-12",
          title: "إعداد Daily QA Report",
          url: "https://www.atlassian.com/software/jira",
          note: "تجميع عدد الاختبارات المنفذة والناجحة والفاشلة والأخطاء المفتوحة والمغلقة وإرسال ملخص للفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إدارة QA Strategy",
          url: "https://www.atlassian.com/agile/software-development/testing",
          note: "تحديد استراتيجية الاختبار المناسبة للمشروع وتوزيع أنواع الاختبارات وتحديد معايير الجودة.",
        },
        {
          id: "senior-day-2",
          title: "إعداد Test Plan",
          url: "https://www.guru99.com/test-plan.html",
          note: "إعداد خطة اختبار شاملة تتضمن Scope وObjectives وResources وTest Environments وEntry and Exit Criteria.",
        },
        {
          id: "senior-day-3",
          title: "مراجعة Test Coverage",
          url: "https://pytest-cov.readthedocs.io/",
          note: "تقييم مدى تغطية الاختبارات لمتطلبات المشروع والوظائف الأساسية والسيناريوهات الحرجة.",
        },
        {
          id: "senior-day-4",
          title: "قيادة Test Automation",
          url: "https://playwright.dev/docs/intro",
          note: "مراجعة وتطوير Automation Framework وتحديد الاختبارات المناسبة للأتمتة ومتابعة جودة Test Scripts.",
        },
        {
          id: "senior-day-5",
          title: "مراجعة Performance Testing",
          url: "https://jmeter.apache.org/",
          note: "تحليل نتائج اختبارات الأداء والضغط وتحديد Bottlenecks ومناقشة فرص تحسين أداء التطبيق مع فريق التطوير.",
        },
        {
          id: "senior-day-6",
          title: "إدارة API Testing",
          url: "https://learning.postman.com/",
          note: "مراجعة تغطية API Tests والتحقق من صحة التكامل بين الخدمات ومتابعة مشكلات Backend.",
        },
        {
          id: "senior-day-7",
          title: "التنسيق مع فريق التطوير",
          url: "https://www.atlassian.com/agile",
          note: "مناقشة الأخطاء ذات الأولوية العالية ومراجعة أسبابها والتنسيق بشأن مواعيد الإصلاح ومتطلبات القبول.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Defect Triage",
          url: "https://www.atlassian.com/software/jira",
          note: "مراجعة الأخطاء المفتوحة وتحديد Severity وPriority وترتيب الإصلاحات بالتعاون مع Product Managers وDevelopers.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Release Readiness",
          url: "https://www.atlassian.com/software/jira",
          note: "تقييم نتائج الاختبارات والأخطاء المتبقية ومراجعة معايير قبول الإصدار قبل الموافقة على الإطلاق.",
        },
        {
          id: "senior-day-10",
          title: "إدارة CI/CD Testing",
          url: "https://docs.github.com/en/actions",
          note: "متابعة دمج الاختبارات الآلية داخل CI/CD Pipelines والتأكد من تنفيذها بنجاح مع تحديثات الكود.",
        },
        {
          id: "senior-day-11",
          title: "تحليل Root Cause",
          url: "https://sentry.io/",
          note: "تحليل أسباب الأخطاء المتكررة ومراجعة Logs وStack Traces ووضع إجراءات تقلل تكرار المشكلات.",
        },
        {
          id: "senior-day-12",
          title: "إدارة QA Team",
          url: "https://www.atlassian.com/agile",
          note: "توزيع مهام الاختبار ومتابعة أداء أعضاء الفريق ومراجعة جودة التقارير والنتائج.",
        },
        {
          id: "senior-day-13",
          title: "تحسين QA Processes",
          url: "https://www.ministryoftesting.com/",
          note: "تقييم عمليات الاختبار الحالية وتقليل الوقت المستهلك في المهام المتكررة وتحسين كفاءة دورة الاختبار.",
        },
        {
          id: "senior-day-14",
          title: "مراجعة Security & Accessibility Testing",
          url: "https://owasp.org/www-project-web-security-testing-guide/",
          note: "متابعة الاختبارات الأمنية واختبارات إمكانية الوصول والتأكد من تغطية المتطلبات الأساسية للجودة.",
        },
        {
          id: "senior-day-15",
          title: "إعداد QA Metrics Dashboard",
          url: "https://lookerstudio.google.com/",
          note: "متابعة مؤشرات مثل Defect Density وTest Coverage وAutomation Pass Rate وDefect Resolution Time.",
        },
        {
          id: "senior-day-16",
          title: "تطوير QA Roadmap",
          url: "https://www.atlassian.com/agile/project-management/roadmaps",
          note: "وضع خطة طويلة المدى لتطوير عمليات الاختبار والأتمتة وتحسين الجودة وتحديد الموارد والأولويات المطلوبة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Social Media Manager
     * ----------------------------------------------------- */

    skills: [
      "Software Quality Assurance (QA)",
      "Manual Testing",
      "Automation Testing",
      "Test Case Design",
      "Test Scenario Development",
      "Test Planning",
      "Test Execution",
      "Bug Reporting",
      "Defect Tracking",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "Exploratory Testing",
      "Functional Testing",
      "Non-Functional Testing",
      "API Testing",
      "Postman",
      "REST API",
      "SQL & Database Testing",
      "Selenium WebDriver",
      "Playwright",
      "Cypress",
      "Appium",
      "Pytest",
      "JavaScript Testing",
      "Python Testing",
      "Java Testing",
      "Performance Testing",
      "Load Testing",
      "Stress Testing",
      "JMeter",
      "K6",
      "Cross-Browser Testing",
      "Cross-Platform Testing",
      "Mobile Application Testing",
      "Responsive Testing",
      "Web Application Testing",
      "Security Testing Fundamentals",
      "OWASP Testing",
      "Accessibility Testing",
      "HTML & CSS Fundamentals",
      "Chrome DevTools",
      "Git & GitHub",
      "CI/CD Testing",
      "GitHub Actions",
      "Jira",
      "Test Documentation",
      "Test Management",
      "Agile & Scrum",
      "SDLC",
      "STLC",
      "Root Cause Analysis",
      "Defect Triage",
      "Test Automation Frameworks",
      "QA Metrics & Reporting",
      "Problem Solving",
      "Analytical Thinking",
      "Attention to Detail",
      "Critical Thinking",
      "Communication Skills",
      "Developer Collaboration",
      "Quality Assurance Strategy",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Social Media Manager
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تكنولوجيا المعلومات / ضمان جودة البرمجيات",

      level: "الدور الوظيفي",

      title: "QA Engineer",

      arabicTitle: "مهندس ضمان جودة البرمجيات",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات والمشروعات العملية والمشكلات التقنية وأمثلة المهام اليومية لفهم مجال اختبار البرمجيات وضمان جودة التطبيقات والمواقع.",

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
        "يتولى مهندس ضمان جودة البرمجيات التأكد من أن التطبيقات والمواقع تعمل وفق المتطلبات المحددة وبالجودة المطلوبة، من خلال تصميم وتنفيذ الاختبارات اليدوية والآلية واكتشاف الأخطاء وتوثيقها ومتابعة إصلاحها. يعمل بالتعاون مع فرق التطوير وتحليل الأعمال وإدارة المنتجات لضمان تقديم منتجات مستقرة وسهلة الاستخدام.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تحليل متطلبات المشروع وتحديد سيناريوهات الاختبار",

        "إعداد Test Plans وTest Cases وTest Scenarios",

        "تنفيذ Manual Testing وFunctional Testing",

        "اكتشاف الأخطاء وتوثيق Bug Reports ومتابعة إصلاحها",

        "تنفيذ Regression Testing وSmoke Testing",

        "اختبار REST APIs باستخدام Postman",

        "اختبار قواعد البيانات باستخدام SQL",

        "تطوير Automated Tests باستخدام Selenium وPlaywright وCypress",

        "اختبار أداء التطبيقات باستخدام JMeter وK6",

        "اختبار تطبيقات الموبايل والويب والمتصفحات المختلفة",

        "مراجعة Security Testing وAccessibility Testing",

        "دمج الاختبارات الآلية داخل CI/CD Pipelines",

        "إدارة الاختبارات والأخطاء باستخدام Jira",

        "إعداد تقارير الجودة ومؤشرات الأداء",

        "التعاون مع فرق التطوير وتحسين عمليات ضمان الجودة",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية وأدلة لحل المشكلات وأمثلة للمهام اليومية حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل ويمكن تطويرها وإضافة مصادر وأدوات ومشروعات جديدة إليها.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر التعليمية الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Software Testing وQuality Assurance وAutomation Testing.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة QA Engineer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس ضمان جودة البرمجيات حسب مستوى الخبرة، بداية من تنفيذ الاختبارات اليدوية وتوثيق الأخطاء وصولًا إلى إدارة استراتيجية الاختبار والأتمتة وتحسين جودة المنتجات.",

      junior: "Junior QA Engineer",

      senior: "Senior QA Engineer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية وأدوات الاختبار والمشروعات التطبيقية ومشكلات الجودة وحلولها ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Information Technology / Software Quality Assurance",

      level: "ROLE PROFILE",

      title: "QA Engineer",

      arabicTitle: "Software Quality Assurance Engineer",

      intro:
        "A professional resource library covering learning materials, testing tools, practical projects, troubleshooting guides, and daily responsibilities for understanding software testing and ensuring the quality of web and mobile applications.",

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
        "A QA Engineer ensures that software applications and websites meet defined requirements and quality standards through manual and automated testing, defect identification, documentation, and verification. The role involves close collaboration with developers, business analysts, and product managers to deliver reliable, stable, and user-friendly software.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Requirements analysis and test scenario identification",

        "Test Plans, Test Cases, and Test Scenarios",

        "Manual Testing and Functional Testing",

        "Bug Reporting and Defect Tracking",

        "Regression Testing and Smoke Testing",

        "REST API Testing using Postman",

        "Database Testing using SQL",

        "Test Automation using Selenium, Playwright, and Cypress",

        "Performance Testing using JMeter and K6",

        "Mobile, Web, and Cross-Browser Testing",

        "Security Testing and Accessibility Testing",

        "CI/CD Testing Integration",

        "Test Management using Jira",

        "QA Metrics and Quality Reporting",

        "Developer Collaboration and QA Process Improvement",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file that can be extended with additional resources, tools, and projects.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official learning resources, expert channels, and professional communities covering Software Testing, Quality Assurance, and Test Automation.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a QA Engineer",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from executing manual tests and documenting defects to managing test automation strategies and improving software quality.",

      junior: "Junior QA Engineer",

      senior: "Senior QA Engineer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines testing knowledge, professional tools, practical projects, quality troubleshooting, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص QA Engineer داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[QA Engineer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-qa-engineer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[QA Engineer] Failed to register profile.");

    return;
  }

  console.info("[QA Engineer] Profile registered successfully.");
})();
