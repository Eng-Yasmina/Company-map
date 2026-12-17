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

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Paper-Based Test Plans",
          period: "1950s–1970s",
          url: "https://www.computerhistory.org/",
          note: "كان فريق الاختبار يكتب Test Plans وTest Scenarios وExpected Results على الورق، ويحدد خطوات الاختبار يدويًا قبل وجود Test Management Systems.",
        },
        {
          id: "before-2",
          title: "Manual Test Execution",
          period: "1950s–1980s",
          url: "https://www.computerhistory.org/",
          note: "تنفيذ الاختبارات يدويًا عن طريق تشغيل البرنامج وتجربة المدخلات ومقارنة النتائج الفعلية بالنتائج المتوقعة وتسجيل الأخطاء في مستندات ورقية.",
        },
        {
          id: "before-3",
          title: "Manual Bug Tracking Logs",
          period: "1960s–1980s",
          url: "https://www.computerhistory.org/",
          note: "تسجيل Bugs في دفاتر أو نماذج ورقية، مع وصف المشكلة وخطوات إعادة إنتاجها وتحديد درجة خطورتها ومتابعة إصلاحها يدويًا.",
        },
        {
          id: "before-4",
          title: "Manual Test Data Preparation",
          period: "1960s–1980s",
          url: "https://www.computerhistory.org/",
          note: "إعداد بيانات الاختبار يدويًا وتجهيز حالات الإدخال الصحيحة والخاطئة والحدود القصوى والدنيا للتحقق من سلوك البرنامج.",
        },
        {
          id: "before-5",
          title: "Manual Regression Testing",
          period: "1970s–1990s",
          url: "https://www.computerhistory.org/",
          note: "إعادة تنفيذ الاختبارات السابقة يدويًا بعد تعديل البرنامج للتأكد من أن التغييرات الجديدة لم تؤثر على الوظائف التي كانت تعمل بشكل صحيح.",
        },
        {
          id: "before-6",
          title: "Manual Compatibility Testing",
          period: "1980s–1990s",
          url: "https://www.computerhistory.org/",
          note: "تجربة البرنامج يدويًا على أجهزة وأنظمة تشغيل وإعدادات مختلفة، ومقارنة النتائج لاكتشاف مشكلات التوافق.",
        },
        {
          id: "before-7",
          title: "Manual Performance Testing",
          period: "1980s–1990s",
          url: "https://www.computerhistory.org/",
          note: "قياس زمن استجابة البرنامج ومراقبة استهلاك الموارد تحت ظروف تشغيل مختلفة باستخدام أدوات القياس والمراقبة المتاحة وقتها.",
        },
        {
          id: "before-8",
          title: "Manual Exploratory Testing",
          period: "1980s–1990s",
          url: "https://www.computerhistory.org/",
          note: "استكشاف البرنامج بدون خطوات اختبار ثابتة بالكامل، وتجربة سيناريوهات غير متوقعة لاكتشاف أخطاء قد لا تظهر في Test Cases التقليدية.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Selenium",
          year: 2004,
          url: "https://www.selenium.dev/",
          note: "أتمتة اختبارات المتصفح والتحقق من وظائف تطبيقات الويب باستخدام Browser Automation وWebDriver.",
        },
        {
          id: "tool-2",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة مهام الاختبار وتتبع الأخطاء وتنظيم Sprint ومتابعة حالة المشكلات.",
        },
        {
          id: "tool-3",
          title: "Jenkins",
          year: 2011,
          url: "https://www.jenkins.io/",
          note: "أتمتة عمليات البناء والاختبار والنشر وتشغيل Test Suites ضمن CI/CD Pipelines.",
        },
        {
          id: "tool-4",
          title: "Apache JMeter",
          year: 1998,
          url: "https://jmeter.apache.org/",
          note: "اختبار الأداء والأحمال وقياس استجابة التطبيقات والخدمات تحت ضغط المستخدمين.",
        },
        {
          id: "tool-5",
          title: "Appium",
          year: 2012,
          url: "https://appium.io/",
          note: "أتمتة اختبارات تطبيقات Android وiOS باستخدام واجهة موحدة للتحكم في تطبيقات الموبايل.",
        },
        {
          id: "tool-6",
          title: "Robot Framework",
          year: 2005,
          url: "https://robotframework.org/",
          note: "إطار عمل مفتوح المصدر لأتمتة اختبارات البرمجيات باستخدام Keyword-Driven Testing.",
        },
        {
          id: "tool-7",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وإرسال Requests والتحقق من Responses وتشغيل Collections.",
        },
        {
          id: "tool-8",
          title: "Swagger Editor",
          year: 2015,
          url: "https://editor.swagger.io/",
          note: "إنشاء ومراجعة مواصفات OpenAPI وتوثيق واجهات البرمجة.",
        },
        {
          id: "tool-9",
          title: "Swagger UI",
          year: 2015,
          url: "https://swagger.io/tools/swagger-ui/",
          note: "استعراض API Documentation وتجربة Endpoints والتحقق من سلوك الخدمات.",
        },
        {
          id: "tool-10",
          title: "MySQL Workbench",
          year: 2005,
          url: "https://www.mysql.com/products/workbench/",
          note: "إدارة قواعد بيانات MySQL وتنفيذ SQL Queries والتحقق من البيانات.",
        },
        {
          id: "tool-11",
          title: "pgAdmin",
          year: 1998,
          url: "https://www.pgadmin.org/",
          note: "إدارة PostgreSQL وفحص الجداول والاستعلامات والبيانات.",
        },
        {
          id: "tool-12",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "إدارة قواعد البيانات وتنفيذ الاستعلامات والتحقق من العلاقات والبيانات.",
        },
        {
          id: "tool-13",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "كتابة وتعديل أكواد الاختبارات الآلية وملفات الإعداد وTest Scripts باستخدام Extensions متعددة.",
        },
        {
          id: "tool-14",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات الأكواد وتتبع التعديلات والتعاون على Test Automation Projects.",
        },
        {
          id: "tool-15",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة الأكواد ومشاركة مشاريع الاختبار وإدارة التعاون البرمجي وPull Requests.",
        },
        {
          id: "tool-16",
          title: "GitHub Actions",
          year: 2019,
          url: "https://github.com/features/actions",
          note: "تشغيل الاختبارات تلقائيًا ضمن CI/CD Workflows عند تحديث الكود أو إنشاء Pull Requests.",
        },
        {
          id: "tool-17",
          title: "Cypress",
          year: 2017,
          url: "https://www.cypress.io/",
          note: "تنفيذ اختبارات End-to-End وComponent Testing لتطبيقات الويب مع أدوات Debugging مدمجة.",
        },
        {
          id: "tool-18",
          title: "Playwright",
          year: 2020,
          url: "https://playwright.dev/",
          note: "أتمتة اختبارات الويب عبر Chromium وFirefox وWebKit مع دعم مختلف المتصفحات وأنظمة التشغيل.",
        },
        {
          id: "tool-19",
          title: "Katalon Studio",
          year: 2015,
          url: "https://katalon.com/",
          note: "منصة لاختبار تطبيقات الويب والموبايل وواجهات API وأتمتة الاختبارات من خلال واجهة موحدة.",
        },
        {
          id: "tool-20",
          title: "BrowserStack",
          year: 2011,
          url: "https://www.browserstack.com/",
          note: "اختبار توافق التطبيقات مع المتصفحات والأجهزة وأنظمة التشغيل المختلفة، بما يشمل Real Device Testing.",
        },
        {
          id: "tool-21",
          title: "LambdaTest / TestMu AI",
          year: 2018,
          url: "https://www.testmu.ai/",
          note: "منصة لاختبار التطبيقات على متصفحات وأجهزة متعددة، وتطورت إلى TestMu AI مع خدمات AI Testing وKaneAI.",
        },
        {
          id: "tool-22",
          title: "LoadRunner",
          year: 1993,
          url: "https://www.opentext.com/products/loadrunner-professional",
          note: "اختبار الأداء وتحليل سلوك الأنظمة تحت ضغط المستخدمين ومحاكاة أعداد كبيرة من Virtual Users.",
        },
        {
          id: "tool-23",
          title: "Grafana k6",
          year: 2017,
          url: "https://grafana.com/oss/k6/",
          note: "كتابة وتشغيل اختبارات الأداء وLoad Testing باستخدام JavaScript وقياس استجابة الخدمات.",
        },
        {
          id: "tool-24",
          title: "OWASP ZAP",
          year: 2010,
          url: "https://www.zaproxy.org/",
          note: "اختبار أمان تطبيقات الويب واكتشاف بعض الثغرات الأمنية في بيئات مصرح بها.",
        },
        {
          id: "tool-25",
          title: "Burp Suite",
          year: 2003,
          url: "https://portswigger.net/burp",
          note: "منصة لاختبار أمان تطبيقات الويب وتحليل HTTP Requests وResponses وفحص نقاط الضعف.",
        },
        {
          id: "tool-26",
          title: "Allure Report",
          year: 2015,
          url: "https://allurereport.org/",
          note: "إنشاء تقارير مرئية لنتائج الاختبارات الآلية وتحليل حالات النجاح والفشل والـTest Steps.",
        },
        {
          id: "tool-27",
          title: "ReportPortal",
          year: 2016,
          url: "https://reportportal.io/",
          note: "تجميع وتحليل نتائج الاختبارات وإدارة تقارير Test Automation ومراجعة حالات الفشل.",
        },
        {
          id: "tool-28",
          title: "Fiddler",
          year: 2003,
          url: "https://www.telerik.com/fiddler",
          note: "مراقبة وتحليل حركة HTTP وHTTPS وفحص Requests وResponses واكتشاف مشكلات الاتصال.",
        },
        {
          id: "tool-29",
          title: "Charles Proxy",
          year: 2002,
          url: "https://www.charlesproxy.com/",
          note: "تحليل Network Traffic ومراجعة الاتصالات بين تطبيقات الويب والموبايل والخدمات الخلفية.",
        },
        {
          id: "tool-30",
          title: "Chrome DevTools",
          year: 2009,
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص عناصر الواجهة وConsole وNetwork وPerformance أثناء اختبار تطبيقات الويب.",
        },
        {
          id: "tool-31",
          title: "Android Studio",
          year: 2013,
          url: "https://developer.android.com/studio",
          note: "تشغيل واختبار تطبيقات Android واستخدام Emulator وتحليل سجلات التطبيق.",
        },
        {
          id: "tool-32",
          title: "Xcode",
          year: 2003,
          url: "https://developer.apple.com/xcode/",
          note: "تطوير وتشغيل واختبار تطبيقات iOS واستخدام iOS Simulator.",
        },
        {
          id: "tool-33",
          title: "Accessibility Insights",
          year: 2018,
          url: "https://accessibilityinsights.io/",
          note: "فحص إمكانية الوصول واكتشاف مشكلات التوافق مع معايير Accessibility.",
        },
        {
          id: "tool-34",
          title: "Axe DevTools",
          year: 2015,
          url: "https://www.deque.com/axe/devtools/",
          note: "اكتشاف مشكلات Accessibility في صفحات الويب ومراجعة توافقها مع WCAG.",
        },
        {
          id: "tool-35",
          title: "TestRail",
          year: 2004,
          url: "https://www.testrail.com/",
          note: "إدارة Test Cases وTest Suites وTest Runs وتقارير نتائج الاختبار.",
        },
        {
          id: "tool-36",
          title: "Zephyr",
          year: 2007,
          url: "https://smartbear.com/test-management/zephyr/",
          note: "إدارة الاختبارات وربط حالات الاختبار بمهام Jira ومتابعة تقدم التنفيذ.",
        },
        {
          id: "tool-37",
          title: "Xray",
          year: 2013,
          url: "https://www.getxray.app/",
          note: "إدارة دورة حياة الاختبار داخل Jira وربط المتطلبات والاختبارات والأخطاء.",
        },
        {
          id: "tool-38",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق Test Plans وTest Strategies وBug Reports والإجراءات الفنية ومشاركة المعرفة بين أعضاء الفريق.",
        },
        {
          id: "tool-39",
          title: "Test Automation University",
          year: 2019,
          url: "https://testautomationu.applitools.com/",
          note: "منصة تعليمية مجانية لتعلم أدوات وتقنيات Test Automation وSoftware Quality Engineering.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي لكتابة Test Scripts واقتراح Unit Tests وشرح الأكواد وتحسين Selenium وPlaywright Automation داخل IDE.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد AI لتحليل Requirements وتحويلها إلى Test Scenarios وTest Cases وEdge Cases، وكتابة Bug Reports وAutomation Scripts ومراجعة نتائج الاختبار.",
        },
        {
          id: "ai-3",
          title: "Applitools Eyes",
          year: 2013,
          url: "https://applitools.com/",
          note: "Visual AI Testing لاكتشاف الاختلافات البصرية بين واجهات التطبيق والإصدارات المختلفة، مع تقليل التنبيهات الناتجة عن اختلافات العرض غير المؤثرة.",
        },
        {
          id: "ai-4",
          title: "Mabl",
          year: 2016,
          url: "https://www.mabl.com/",
          note: "منصة AI-powered Test Automation لإنشاء وتشغيل وصيانة اختبارات Web وAPI وMobile، مع تحليل النتائج والمساعدة في إصلاح الاختبارات المتأثرة بتغييرات الواجهة.",
        },
        {
          id: "ai-5",
          title: "Functionize",
          year: 2014,
          url: "https://www.functionize.com/",
          note: "منصة AI Testing لإنشاء اختبارات التطبيقات باللغة الطبيعية وتشغيلها وصيانتها، مع استخدام Machine Learning لتقليل مشاكل تغيّر عناصر الواجهة.",
        },
        {
          id: "ai-6",
          title: "Tricentis Testim",
          year: 2016,
          url: "https://www.tricentis.com/products/testim",
          note: "منصة Test Automation تستخدم AI-based Locators لتقليل تعطل الاختبارات عند تغيّر عناصر الواجهة، مع إنشاء وتشغيل اختبارات Web وMobile.",
        },
        {
          id: "ai-7",
          title: "testRigor",
          year: 2019,
          url: "https://testrigor.com/",
          note: "إنشاء اختبارات آلية باستخدام أوامر باللغة الإنجليزية بدلًا من كتابة Selectors وAutomation Code بالكامل، مع دعم Web وMobile وAPI Testing.",
        },
        {
          id: "ai-8",
          title: "Katalon StudioAssist",
          year: 2023,
          url: "https://katalon.com/",
          note: "مساعد AI داخل Katalon لدعم إنشاء Test Cases وAutomation Scripts وشرح الأكواد وتحسين تنفيذ الاختبارات.",
        },
        {
          id: "ai-9",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "مساعد AI لتحليل متطلبات المنتج وإنشاء Test Plans وTest Cases واكتشاف الحالات الحدّية ومراجعة Test Automation Code وتحليل أسباب فشل الاختبارات.",
        },
        {
          id: "ai-10",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "مساعد AI لتحليل Requirements وLogs وTest Results وإنشاء Test Scenarios وكتابة Automation Scripts ومراجعة الكود.",
        },
        {
          id: "ai-11",
          title: "Qodo",
          year: 2023,
          url: "https://www.qodo.ai/",
          note: "منصة AI لتحسين جودة الكود ومراجعة Pull Requests وتوليد Unit Tests واكتشاف Bugs ومخاطر التغييرات البرمجية.",
        },
        {
          id: "ai-12",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "AI Code Editor يفهم Test Automation Projects ويساعد في إنشاء وتعديل Playwright وCypress وSelenium Tests وتحليل ملفات الاختبار وتشغيلها.",
        },
        {
          id: "ai-13",
          title: "Momentic",
          year: 2023,
          url: "https://momentic.ai/",
          note: "منصة AI-native لاختبار تطبيقات الويب والموبايل باستخدام أوصاف قريبة من اللغة الطبيعية وAI Locators، مع تنفيذ الاختبارات ومتابعة تغييرات الواجهة.",
        },
        {
          id: "ai-14",
          title: "BrowserStack AI Agents",
          year: 2025,
          url: "https://www.browserstack.com/",
          note: "وكلاء AI لدعم مراحل الاختبار المختلفة، من تحليل المتطلبات وتخطيط الاختبارات إلى إنشاء Test Cases وتشغيلها وتحليل النتائج عبر بيئات المتصفحات والأجهزة.",
        },
        {
          id: "ai-15",
          title: "KaneAI by TestMu AI",
          year: 2024,
          url: "https://www.testmu.ai/kane-ai",
          note: "AI Testing Agent يحول تعليمات اللغة الطبيعية إلى اختبارات آلية، ويساعد في إنشاء وتعديل وتشغيل Test Cases على المتصفحات والأجهزة وواجهات API.",
        },
        {
          id: "ai-16",
          title: "Playwright Test Agents",
          year: 2025,
          url: "https://playwright.dev/docs/test-agents",
          note: "مجموعة Agents رسمية من Playwright تشمل Planner لتحويل المتطلبات إلى Test Plans، وGenerator لإنشاء الاختبارات، وHealer لمحاولة إصلاح الاختبارات المتعطلة. يجب مراجعة التغييرات ونتائج التنفيذ.",
        },
        {
          id: "ai-17",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "Coding Agent يعمل من Terminal وIDE لفهم Test Automation Projects وإنشاء Test Scripts وتشغيل Test Suites وتحليل Logs وإصلاح الاختبارات، مع مراجعة التغييرات قبل اعتمادها.",
        },
        {
          id: "ai-18",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "Coding Agent لتنفيذ مهام QA Engineering مثل إنشاء Unit وIntegration Tests وإصلاح Bugs وتحليل Repositories وتشغيل الاختبارات وتجهيز تغييرات قابلة للمراجعة.",
        },
        {
          id: "ai-19",
          title: "GitHub Copilot Coding Agent",
          year: 2025,
          url: "https://github.com/features/copilot",
          note: "Agent يستقبل مهام الاختبار وإصلاح Bugs من GitHub Issues، ويحلل Repository ويعدل Test Files ويشغل الاختبارات ويجهز Pull Requests لمراجعة فريق QA والمطورين.",
        },
        {
          id: "ai-20",
          title: "Gemini CLI",
          year: 2025,
          url: "https://github.com/google-gemini/gemini-cli",
          note: "Terminal AI Agent يساعد في تحليل Test Automation Repositories وكتابة Test Scripts وتشغيل أوامر الاختبار وفحص Logs والتعامل مع أدوات التطوير.",
        },
        {
          id: "ai-21",
          title: "Postman AI",
          year: 2025,
          url: "https://www.postman.com/",
          note: "إمكانيات AI داخل Postman تساعد في إنشاء API Requests وكتابة Tests وشرح Responses وتوثيق APIs، مع تطور قدرات Agent Mode لدعم مهام API Testing.",
        },
        {
          id: "ai-22",
          title: "QA Wolf",
          year: 2020,
          url: "https://www.qawolf.com/",
          note: "منصة وخدمة Managed QA تستخدم Automation وAI لدعم إنشاء وصيانة اختبارات End-to-End وتشغيلها ومتابعة فشلها، مع إمكانية تسليم الاختبارات ككود قابل للمراجعة.",
        },
        {
          id: "ai-23",
          title: "Applitools Autonomous",
          year: 2025,
          url: "https://applitools.com/",
          note: "قدرات Autonomous Testing من Applitools لتوسيع الاختبارات البصرية والوظيفية باستخدام AI، واكتشاف تغييرات الواجهة وتحليل نتائج الاختبار.",
        },
        {
          id: "ai-24",
          title: "MCP Servers for QA Automation",
          year: 2025,
          url: "https://modelcontextprotocol.io/",
          note: "ربط AI Agents بأدوات QA مثل Playwright وBrowser وAPI Testing وTest Management من خلال Model Context Protocol، لتنفيذ سيناريوهات اختبار فعلية ضمن صلاحيات محددة ومراجعة بشرية.",
        },
        {
          id: "ai-25",
          title: "Playwright MCP",
          year: 2024,
          url: "https://github.com/microsoft/playwright-mcp",
          note: "MCP Server يتيح لـAI Agents التحكم في المتصفح وفحص صفحات الويب وتنفيذ User Flows واختبار Forms وNavigation والتحقق من سلوك التطبيق باستخدام Playwright.",
        },
        {
          id: "ai-26",
          title: "AI Testing Skills",
          year: 2025,
          url: "https://agentskills.io/",
          note: "مجموعة إرشادات ومهارات متخصصة يمكن تزويد Coding Agents بها لمساعدتهم في كتابة Test Cases واتباع Testing Conventions وتشغيل أدوات الاختبار وتحليل النتائج.",
        },
        {
          id: "ai-27",
          title: "DeepEval",
          year: 2023,
          url: "https://deepeval.com/",
          note: "إطار عمل لاختبار وتقييم تطبيقات LLM وRAG باستخدام Metrics مثل Faithfulness وAnswer Relevancy وHallucination Detection، للتحقق من جودة مخرجات أنظمة AI.",
        },
        {
          id: "ai-28",
          title: "promptfoo",
          year: 2023,
          url: "https://www.promptfoo.dev/",
          note: "منصة مفتوحة المصدر لاختبار ومقارنة LLM Applications وPrompts، وتشغيل Evaluation وRed Teaming لاكتشاف مخاطر مثل Prompt Injection والمخرجات غير الآمنة.",
        },
        {
          id: "ai-29",
          title: "Langfuse",
          year: 2023,
          url: "https://langfuse.com/",
          note: "منصة LLM Observability لمراقبة AI Applications وتحليل Traces وPrompts وToken Usage وتقييم جودة Responses أثناء الاختبار والتشغيل.",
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
      aiAssisted: {
        research: {
          title: "QA Research & Testing Strategy",
          description:
            "استخدام AI للبحث في متطلبات المنتج وأنواع الاختبارات وأدوات QA، وتحديد أفضل استراتيجيات الاختبار حسب طبيعة التطبيق والمخاطر المحتملة.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Software Requirements",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لتحليل User Stories وAcceptance Criteria واستخراج Test Scenarios المحتملة، وتحديد المتطلبات الغامضة والحالات التي تحتاج إلى توضيح من Product Owner قبل بدء الاختبار.",
            },
            {
              id: "ai-research-2",
              title: "Research Testing Techniques",
              url: "https://www.ministryoftesting.com/",
              note: "يستخدم AI للبحث عن Testing Techniques مثل Boundary Value Analysis وEquivalence Partitioning وDecision Table Testing وState Transition Testing، واختيار الأساليب المناسبة لتغطية سيناريوهات التطبيق.",
            },
            {
              id: "ai-research-3",
              title: "Research Test Automation Frameworks",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity لمقارنة Playwright وCypress وSelenium وWebdriverIO، وتحليل قدرات كل Framework في Browser Automation وCross-Browser Testing وParallel Execution وCI/CD Integration.",
            },
            {
              id: "ai-research-4",
              title: "Research API Testing Solutions",
              url: "https://www.postman.com/",
              note: "يستخدم AI للبحث عن طرق اختبار REST وGraphQL APIs باستخدام Postman وNewman وKarate وREST Assured، ومقارنة إمكانيات API Validation وAuthentication وContract Testing.",
            },
            {
              id: "ai-research-5",
              title: "Research Performance Testing Tools",
              url: "https://www.perplexity.ai/",
              note: "يستخدم AI لمقارنة k6 وJMeter وGatling وLocust، وتحديد الأدوات المناسبة لتنفيذ Load Testing وStress Testing وSpike Testing وتحليل Response Time وThroughput.",
            },
            {
              id: "ai-research-6",
              title: "Research AI-Powered Testing Platforms",
              url: "https://www.mabl.com/",
              note: "يبحث عن منصات AI Testing مثل mabl وtestRigor وTricentis Testim وFunctionize، ويقارن قدراتها في إنشاء الاختبارات وتحديد العناصر وتحديث Test Scripts وتحليل نتائج التنفيذ.",
            },
            {
              id: "ai-research-7",
              title: "Research Security & Accessibility Testing",
              url: "https://owasp.org/www-project-web-security-testing-guide/",
              note: "يستخدم AI للبحث عن Security Testing Practices وفق OWASP، وأدوات مثل OWASP ZAP وaxe-core وWAVE، لتحديد اختبارات الثغرات الأمنية وإمكانية الوصول المطلوبة للمشروع.",
            },
          ],
        },

        analysis: {
          title: "AI-Powered QA Analysis",
          description:
            "استخدام AI لتحليل نتائج الاختبارات وBug Reports وApplication Behavior واكتشاف المخاطر والأنماط المتكررة في مشكلات الجودة.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Requirements & Test Coverage",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لمقارنة User Stories مع Test Cases الحالية، واكتشاف المتطلبات التي لا تغطيها الاختبارات وتحديد Missing Scenarios وEdge Cases واقتراح حالات إضافية.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Bug Reports & Error Patterns",
              url: "https://sentry.io/",
              note: "يستخدم Sentry مع AI Error Analysis لتحليل Error Reports وStack Traces وError Frequency، واكتشاف الأنماط المتكررة وربط الأخطاء بالإصدارات أوالمتصفحات أوأنواع المستخدمين المتأثرة.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Test Execution Results",
              url: "https://www.mabl.com/",
              note: "يستخدم mabl لتحليل نتائج Automated Tests واكتشاف Test Failures وFlaky Tests والتغيرات في سلوك التطبيق، ومراجعة تفاصيل التنفيذ لتحديد ما إذا كان الفشل ناتجًا عن Bug أوTest Environment أوTest Script.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze UI Visual Differences",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Visual AI لمقارنة Screenshots واكتشاف Visual Regressions والاختلافات في Layout وTypography وUI Elements، مع مراجعة ما إذا كانت التغييرات المرئية مقصودة أم تمثل مشكلة.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze API Responses",
              url: "https://www.postman.com/",
              note: "يستخدم AI لمراجعة API Responses وStatus Codes وJSON Schemas وResponse Times، واكتشاف اختلافات البيانات ومشكلات Validation وAuthentication وAPI Contract Violations.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Performance Test Results",
              url: "https://grafana.com/",
              note: "يستخدم Grafana مع AI Assistants لتحليل Performance Metrics مثل Latency وThroughput وError Rate وResource Utilization، وربط ارتفاع زمن الاستجابة بالضغط على الخدمات أوقاعدة البيانات.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyze Security Testing Findings",
              url: "https://www.zaproxy.org/",
              note: "يستخدم OWASP ZAP مع AI للمساعدة في تفسير Security Scan Findings وتصنيف المخاطر المحتملة مثل XSS وSQL Injection وSecurity Misconfiguration، ثم يتحقق من النتائج لتجنب اعتبار False Positives ثغرات مؤكدة.",
            },
            {
              id: "ai-analysis-8",
              title: "Analyze Flaky Test Patterns",
              url: "https://www.browserstack.com/",
              note: "يستخدم AI لتحليل الاختبارات غير المستقرة التي تنجح أحيانًا وتفشل أحيانًا أخرى، ومراجعة Browser Logs وNetwork Activity وExecution History لتحديد أسباب Timing Issues وUnstable Test Data وEnvironment Problems.",
            },
          ],
        },

        production: {
          title: "AI-Assisted QA Test Development",
          description:
            "استخدام AI للمساعدة في تحويل المتطلبات إلى اختبارات عملية، وكتابة Test Scripts، وتحسين Test Automation والتحقق من جودة التطبيق.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Test Cases from User Stories",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لتحويل User Stories وAcceptance Criteria إلى Manual Test Cases تشمل Preconditions وTest Steps وExpected Results وNegative Scenarios وEdge Cases، ثم يراجعها QA Engineer قبل إضافتها إلى Test Management System.",
            },
            {
              id: "ai-production-2",
              title: "Generate Test Data",
              url: "https://www.mockaroo.com/",
              note: "يستخدم AI وMockaroo لإنشاء Test Data متنوعة تشمل Valid وInvalid Inputs وBoundary Values وDifferent User Roles، مع تجنب استخدام بيانات شخصية حقيقية داخل بيئات الاختبار.",
            },
            {
              id: "ai-production-3",
              title: "Generate Playwright Test Scripts",
              url: "https://playwright.dev/",
              note: "يستخدم GitHub Copilot أوCursor للمساعدة في كتابة Playwright Test Scripts تشمل Browser Navigation وLocators وAssertions وForm Submissions وUser Interactions، ثم يشغل الاختبارات ويتحقق من ثباتها.",
            },
            {
              id: "ai-production-4",
              title: "Generate API Test Scripts",
              url: "https://learning.postman.com/",
              note: "يستخدم GitHub Copilot أوChatGPT لإنشاء Postman Tests وJavaScript Assertions للتحقق من Status Codes وResponse Schemas وData Validation وAuthentication وAPI Error Handling.",
            },
            {
              id: "ai-production-5",
              title: "Generate Selenium Automation Tests",
              url: "https://www.selenium.dev/documentation/",
              note: "يستخدم AI للمساعدة في إنشاء Selenium WebDriver Scripts باستخدام Java أوPython أوJavaScript، وتنفيذ Browser Actions وExplicit Waits وAssertions وتنظيم Page Object Model.",
            },
            {
              id: "ai-production-6",
              title: "Generate BDD Scenarios",
              url: "https://cucumber.io/docs/",
              note: "يستخدم AI لتحويل Business Requirements إلى Gherkin Scenarios بصيغة Given وWhen وThen، وتجهيز Acceptance Tests باستخدام Cucumber وربطها بخطوات التنفيذ الفعلية.",
            },
            {
              id: "ai-production-7",
              title: "Generate Accessibility Tests",
              url: "https://www.deque.com/axe/",
              note: "يستخدم AI للمساعدة في كتابة Accessibility Test Scenarios، وتشغيل axe-core للتحقق من Color Contrast وARIA Attributes وKeyboard Navigation وForm Labels، ثم مراجعة النتائج يدويًا.",
            },
            {
              id: "ai-production-8",
              title: "Generate Performance Test Scripts",
              url: "https://grafana.com/docs/k6/latest/",
              note: "يستخدم AI للمساعدة في كتابة k6 Scripts لمحاكاة Virtual Users وHTTP Requests وLoad Profiles، وتحديد Thresholds وChecks لمراقبة Response Time وError Rate وThroughput.",
            },
            {
              id: "ai-production-9",
              title: "Improve Automation Test Maintenance",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوGitHub Copilot لإعادة تنظيم Test Scripts وتحسين Locators وReusable Fixtures وTest Helpers، وإصلاح الاختبارات المتأثرة بتغييرات UI مع التأكد من أن التعديل لا يخفي Bugs حقيقية.",
            },
            {
              id: "ai-production-10",
              title: "Generate QA Documentation",
              url: "https://www.atlassian.com/software/confluence",
              note: "يستخدم AI لتجهيز Test Reports وTest Execution Summaries وRegression Test Documentation وRelease Testing Notes، وتحويل نتائج الاختبارات إلى تقارير واضحة للفريق والإدارة.",
            },
          ],
        },

        automation: {
          title: "QA Testing Automation & AI Workflows",
          description:
            "ربط AI مع Test Automation Frameworks وBug Tracking Systems وCI/CD Pipelines لأتمتة تنفيذ الاختبارات وتحليل النتائج وإرسال التقارير.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Test Execution",
              url: "https://github.com/features/actions",
              note: "يستخدم GitHub Actions لتشغيل Playwright أوCypress أوAPI Tests تلقائيًا عند Push أوPull Request، وحفظ Test Reports وScreenshots وExecution Logs عند حدوث Failures.",
            },
            {
              id: "ai-automation-2",
              title: "Automate AI Test Case Generation",
              url: "https://www.mabl.com/",
              note: "يستخدم mabl لتسريع إنشاء وإدارة Automated Tests باستخدام AI Capabilities، وتطوير End-to-End Tests ومراجعة التغييرات في التطبيق مع التحقق من صحة السيناريوهات قبل اعتمادها.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Cross-Browser Testing",
              url: "https://www.browserstack.com/",
              note: "يستخدم BrowserStack لتشغيل Automated Tests على متصفحات وأنظمة تشغيل وأجهزة مختلفة، وجمع Screenshots وLogs وExecution Results لاكتشاف Compatibility Issues.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Visual Regression Testing",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Visual AI لتشغيل Visual Regression Tests تلقائيًا ومقارنة واجهات التطبيق بالـBaseline Screenshots، واكتشاف التغييرات المرئية غير المتوقعة داخل صفحات التطبيق.",
            },
            {
              id: "ai-automation-5",
              title: "Automate API Regression Testing",
              url: "https://www.postman.com/",
              note: "يستخدم Postman وNewman لتشغيل API Collections تلقائيًا عند تحديث Backend أوقبل Deployment، والتحقق من API Responses وAuthentication وValidation وData Integrity.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Bug Reporting",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط Test Automation Results مع Jira API وn8n لإنشاء Bug Reports تلقائيًا عند فشل الاختبارات، وإرفاق Failure Details وScreenshots وLogs وEnvironment Information، مع مراجعة QA Engineer قبل اعتماد التذكرة.",
            },
            {
              id: "ai-automation-7",
              title: "Automate QA Notifications",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط GitHub Actions وJira وSlack وAI APIs، وتجهيز Workflow يرسل Test Execution Summary ويصنف Failures ويلفت انتباه الفريق للأخطاء الحرجة.",
            },
            {
              id: "ai-automation-8",
              title: "Automate Performance Monitoring",
              url: "https://grafana.com/",
              note: "يربط k6 مع Grafana Dashboards لمتابعة Performance Test Results وLatency وThroughput وError Rates، وإرسال تنبيهات عند تجاوز Thresholds المحددة.",
            },
            {
              id: "ai-automation-9",
              title: "Automate Security Testing",
              url: "https://www.zaproxy.org/",
              note: "يستخدم OWASP ZAP Automation Framework لتشغيل Security Scans ضمن CI/CD Pipeline، وحفظ النتائج وتصنيف Alerts وإرسال تقارير للمراجعة قبل إصدار التطبيق.",
            },
            {
              id: "ai-automation-10",
              title: "Automate QA Reporting",
              url: "https://lookerstudio.google.com/",
              note: "يستخدم n8n وGoogle Sheets أوLooker Studio لتجميع Test Execution Data وDefect Metrics وAutomation Pass Rate وOpen Bugs، ويمكن استخدام LLM API لتجهيز Executive Summary من البيانات الفعلية.",
            },
          ],
        },

        appBuilder: {
          title: "AI QA Testing Platform Builders",
          description:
            "استخدام منصات AI Testing لإنشاء Automated Testing Workflows وEnd-to-End Tests وVisual Regression Tests وAPI Tests من خلال واجهات مرئية أوتعليمات باللغة الطبيعية، دون الحاجة إلى كتابة كل Test Script يدويًا.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build Tests with mabl",
              url: "https://www.mabl.com/",
              note: "يستخدم mabl لإنشاء End-to-End Tests وAPI Tests وBrowser Tests باستخدام Low-Code Testing Platform، والاستفادة من AI Capabilities في تطوير الاختبارات وتحليل التنفيذ ومتابعة تغييرات التطبيق.",
            },
            {
              id: "ai-builder-2",
              title: "Build Tests with testRigor",
              url: "https://testrigor.com/",
              note: "يستخدم testRigor لإنشاء Automated Tests باستخدام تعليمات قريبة من اللغة الطبيعية، مثل تسجيل الدخول وإضافة منتج إلى السلة وإتمام عملية الشراء، ثم تنفيذ السيناريوهات والتحقق من النتائج.",
            },
            {
              id: "ai-builder-3",
              title: "Build Tests with Tricentis Testim",
              url: "https://www.tricentis.com/products/automate-continuous-testing-tosca/testim",
              note: "يستخدم Tricentis Testim لإنشاء Web UI Tests وتحديد عناصر الصفحة وإدارة Test Steps والاستفادة من Smart Locators وAI Capabilities لتقليل مشاكل صيانة الاختبارات عند تغير واجهات التطبيق.",
            },
            {
              id: "ai-builder-4",
              title: "Build Tests with Functionize",
              url: "https://www.functionize.com/",
              note: "يستخدم Functionize لإنشاء وإدارة Automated Tests باستخدام AI-Powered Testing Platform، وتحويل السيناريوهات المطلوبة إلى اختبارات قابلة للتنفيذ ومتابعة التغييرات في واجهات التطبيق.",
            },
            {
              id: "ai-builder-5",
              title: "Build Tests with Autify",
              url: "https://autify.com/",
              note: "يستخدم Autify لإنشاء Web Application Tests من خلال تسجيل تفاعلات المستخدم وإدارة سيناريوهات الاختبار، والاستفادة من AI Features في صيانة الاختبارات والتعامل مع تغييرات التطبيق.",
            },
            {
              id: "ai-builder-6",
              title: "Build Visual Tests with Applitools",
              url: "https://applitools.com/",
              note: "يستخدم Applitools لإنشاء Visual Testing Workflows ومقارنة Screenshots عبر المتصفحات والأجهزة، وتحديد Visual Differences باستخدام Visual AI بدلًا من الاعتماد على Pixel Comparison التقليدي فقط.",
            },
            {
              id: "ai-builder-7",
              title: "Build Browser Tests with BrowserStack",
              url: "https://www.browserstack.com/",
              note: "يستخدم BrowserStack لإنشاء وتشغيل Testing Workflows على Real Devices وReal Browsers، وربط Playwright وSelenium وAppium مع منصات الاختبار السحابية لتوسيع Test Coverage.",
            },
            {
              id: "ai-builder-8",
              title: "Build API Testing Workflows with Postman",
              url: "https://www.postman.com/",
              note: "يستخدم Postman لإنشاء API Collections وAutomated Test Scripts وEnvironment Configurations وMonitors، وربطها بـCI/CD لتشغيل API Testing Workflows دون الحاجة إلى بناء Testing Infrastructure من الصفر.",
            },
            {
              id: "ai-builder-9",
              title: "Build Low-Code Automation with Katalon",
              url: "https://katalon.com/",
              note: "يستخدم Katalon لإنشاء Web وAPI وMobile Tests باستخدام Low-Code Test Authoring، وتنظيم Test Suites وTest Data وExecution Environments، ثم ربط الاختبارات بـCI/CD Pipelines.",
            },
            {
              id: "ai-builder-10",
              title: "Build AI-Powered Testing Workflows",
              url: "https://www.momentic.ai/",
              note: "يستخدم Momentic لإنشاء End-to-End Tests باستخدام AI-Assisted Authoring وNatural Language Instructions، وتنفيذ سيناريوهات المستخدم والتحقق من سلوك التطبيق مع متابعة نتائج الاختبارات.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI QA Testing Agent",
          description:
            "استخدام AI Agent لديه صلاحية الوصول إلى Test Repositories وBrowser Automation Tools وAPIs وTest Reports لتنفيذ مهام QA متعددة الخطوات وتحليل نتائجها.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Delegate Test Scenario Generation",
              url: "https://www.cursor.com/",
              note: "يفوض Cursor Agent بتحليل User Stories وAcceptance Criteria وإنشاء Test Scenarios وTest Cases تشمل Positive وNegative وBoundary وEdge Cases، ثم يراجع QA Engineer مدى توافقها مع متطلبات المنتج.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate Playwright Test Development",
              url: "https://playwright.dev/",
              note: "يفوض Claude Code أوCursor Agent بقراءة Test Repository وإنشاء Playwright Tests جديدة، وتنفيذ Browser Navigation وAssertions وForm Interactions، وتشغيل الاختبارات وإصلاح مشكلات Test Scripts.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate Automated Regression Testing",
              url: "https://www.anthropic.com/claude-code",
              note: "يطلب من Claude Code تنفيذ Regression Test Suite بعد تعديل Feature، ومراجعة نتائج Playwright أوCypress Tests وتحليل Failures وتحديد الوظائف المتأثرة وإعداد تقرير بالنتائج.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate API Testing",
              url: "https://learning.postman.com/",
              note: "يفوض AI Agent بقراءة API Documentation وPostman Collections، وإنشاء API Test Cases والتحقق من Status Codes وResponse Schemas وAuthentication وError Handling، وتشغيل الاختبارات وتوثيق النتائج.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate Bug Investigation",
              url: "https://sentry.io/",
              note: "يعطي Agent صلاحية قراءة Bug Reports وApplication Logs وStack Traces وTest Execution History، ويطلب منه ربط الأعراض بالسيناريوهات المتأثرة وتجهيز خطوات إعادة المشكلة وEvidence للمطورين.",
            },
            {
              id: "ai-agent-single-6",
              title: "Delegate Test Failure Analysis",
              url: "https://www.cursor.com/",
              note: "يفوض Cursor Agent بتحليل Failed Test Results وScreenshots وBrowser Logs وNetwork Requests، وتصنيف المشكلة كاحتمال Application Bug أوFlaky Test أوEnvironment Issue، ثم اقتراح الخطوة التالية دون اعتبار الفشل دليلًا قاطعًا على سبب معين.",
            },
            {
              id: "ai-agent-single-7",
              title: "Delegate QA Documentation",
              url: "https://www.atlassian.com/software/jira",
              note: "يفوض Agent بجمع Test Results وBug Reports وExecution Logs وتجهيز QA Summary وRelease Testing Report وتحديث Jira Issues، مع مراجعة QA Engineer قبل اعتماد التقارير أوتغيير حالات التذاكر.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent QA Testing Team",
          description:
            "تقسيم مهام ضمان الجودة بين مجموعة AI Agents متخصصة في تحليل المتطلبات وتصميم الاختبارات وتنفيذها وتحليل النتائج، مع تنسيق العمل باستخدام LangGraph أوAgent Orchestration Framework مشابه.",
          agents: {
            researchAgent: {
              title: "QA Research Agent",
              description:
                "مسؤول عن تحليل متطلبات المنتج والبحث في Testing Techniques وDocumentation وتجهيز المعلومات اللازمة لتصميم الاختبارات.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research Product Requirements",
                  url: "https://www.perplexity.ai/",
                  note: "يحلل User Stories وProduct Documentation ويبحث عن Technical Requirements وBusiness Rules والسيناريوهات المحتملة، ويحدد النقاط الغامضة التي تحتاج إلى مراجعة Product Owner.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Testing Techniques",
                  url: "https://www.ministryoftesting.com/",
                  note: "يبحث عن Testing Techniques المناسبة لكل Feature، مثل Boundary Value Analysis وDecision Tables وExploratory Testing وRisk-Based Testing، ويجهز توصيات لتغطية السيناريوهات.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Testing Tools & Frameworks",
                  url: "https://www.perplexity.ai/",
                  note: "يقارن Testing Tools مثل Playwright وPostman وk6 وBrowserStack وApplitools حسب طبيعة التطبيق وبيئة الاختبار والتكامل المطلوب مع CI/CD.",
                },
              ],
            },

            analysisAgent: {
              title: "QA Analysis Agent",
              description:
                "مسؤول عن تحليل المخاطر والمتطلبات والاختبارات الحالية وتحديد Test Coverage وTest Scenarios المطلوبة.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Requirements Coverage",
                  url: "https://chatgpt.com/",
                  note: "يقارن Requirements وAcceptance Criteria مع Existing Test Cases، ويكتشف المتطلبات غير المغطاة والسيناريوهات المفقودة ويجهز Requirements Traceability Matrix.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Identify Risk-Based Test Scenarios",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يحلل Features حسب Impact وLikelihood وBusiness Criticality، ويحدد الوظائف التي تحتاج إلى أولوية اختبار أعلى مثل Authentication وPayments وUser Permissions وData Processing.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze Test Execution Results",
                  url: "https://www.mabl.com/",
                  note: "يفحص Test Reports وFailed Scenarios وExecution History، ويحدد Flaky Tests والأنماط المتكررة في الأخطاء وTest Coverage Gaps، ثم يجهز Analysis Report.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Analyze Performance & Security Risks",
                  url: "https://grafana.com/",
                  note: "يحلل Performance Metrics وSecurity Scan Results وApplication Logs، ويحدد Bottlenecks وPotential Vulnerabilities والمخاطر التي يجب اختبارها قبل Release.",
                },
              ],
            },

            executionAgent: {
              title: "QA Execution Agent",
              description:
                "مسؤول عن إنشاء Test Scripts وتنفيذ Manual وAutomated Test Scenarios وجمع الأدلة ونتائج الاختبارات.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate QA Test Cases",
                  url: "https://www.cursor.com/",
                  note: "ينشئ Test Cases من Requirements وAnalysis Report، ويحدد Preconditions وTest Steps وExpected Results وTest Data، ثم يحفظها في Test Management Repository.",
                },
                {
                  id: "multi-execution-2",
                  title: "Execute Browser Automation Tests",
                  url: "https://playwright.dev/",
                  note: "يستخدم Playwright لتنفيذ Browser Tests تشمل Login وNavigation وForms وUser Workflows وAssertions، ويحفظ Screenshots وVideos وTrace Files عند فشل الاختبارات.",
                },
                {
                  id: "multi-execution-3",
                  title: "Execute API Testing",
                  url: "https://www.postman.com/",
                  note: "يشغل Postman Collections أوAPI Test Scripts للتحقق من Endpoints وAuthentication وRequest Validation وResponse Data وError Handling، ويسجل النتائج لكل سيناريو.",
                },
                {
                  id: "multi-execution-4",
                  title: "Execute Performance & Visual Tests",
                  url: "https://grafana.com/docs/k6/latest/",
                  note: "يشغل k6 Performance Tests وApplitools Visual Tests وفق Test Plan المعتمد، ويجمع Performance Metrics وVisual Differences وExecution Evidence.",
                },
                {
                  id: "multi-execution-5",
                  title: "Collect Bug Evidence",
                  url: "https://www.browserstack.com/",
                  note: "يجمع Screenshots وBrowser Logs وNetwork Logs وVideos وDevice Information من Test Execution، ويجهز Evidence واضحًا يساعد المطور على إعادة المشكلة وفهمها.",
                },
              ],
            },

            supervisorAgent: {
              title: "QA Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل الـAgents ومراجعة جودة الاختبارات والنتائج والتأكد من اكتمال التغطية قبل تجهيز Release Report.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Multi-Agent QA Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنسيق انتقال المهام بين Research وAnalysis وExecution Agents، وتمرير Requirements وTest Plans وExecution Results ومتابعة حالة كل مرحلة.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review Test Case Quality",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يراجع Test Cases للتأكد من ارتباطها بالمتطلبات ووضوح Preconditions وTest Steps وExpected Results، ويكتشف التكرار والسيناريوهات غير المغطاة قبل اعتماد Test Suite.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Validate Test Execution Results",
                  url: "https://playwright.dev/",
                  note: "يراجع نتائج Playwright وAPI وPerformance Tests ويتأكد من وجود Evidence لكل Failure، ويفصل بين Application Bugs وEnvironment Issues وFlaky Tests قبل إصدار حكم على جودة التطبيق.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Review Defect Severity & Priority",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يجمع Bug Reports ويقترح Severity وPriority حسب Business Impact وReproducibility وAffected Users، ويرفع الحالات الحرجة إلى QA Lead وProduct Manager للمراجعة.",
                },
                {
                  id: "multi-supervisor-5",
                  title: "Prepare Release Quality Report",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع Test Coverage وPass Rate وFailed Tests وOpen Defects وCritical Risks وPerformance Results، ويجهز Release Quality Report يوضح مدى جاهزية الإصدار دون اتخاذ قرار الإطلاق النهائي بدلًا من المسؤول البشري.",
                },
              ],
            },
          },
        },
      },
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
