(() => {
  "use strict";

  /* =========================================================
   * 1. Software Tester DATA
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
          note: "محتوى تعليمي متخصص في Software Testing وطرق الاختبار الحديثة وتطوير مهارات المختبرين.",
        },
        {
          id: "source-yt-2",
          title: "Software Testing Mentor",
          url: "https://www.youtube.com/@SoftwareTestingMentor",
          note: "شروحات عملية في Manual Testing وAutomation Testing وAPI Testing.",
        },
        {
          id: "source-yt-3",
          title: "Test Automation University",
          url: "https://testautomationu.applitools.com/",
          note: "دورات تعليمية مجانية في أتمتة الاختبارات وأدوات الاختبار والبرمجة.",
        },
        {
          id: "source-yt-4",
          title: "Selenium",
          url: "https://www.youtube.com/@SeleniumHQ",
          note: "مصادر وشروحات متعلقة بأداة Selenium وأتمتة اختبارات المتصفحات.",
        },
        {
          id: "source-yt-5",
          title: "Postman",
          url: "https://www.youtube.com/@postman",
          note: "تعلم API Testing واختبار REST APIs وإدارة Collections.",
        },
        {
          id: "source-yt-6",
          title: "Playwright",
          url: "https://www.youtube.com/@Playwrightdev",
          note: "شروحات وأمثلة عملية لأتمتة اختبارات تطبيقات الويب باستخدام Playwright.",
        },
        {
          id: "source-yt-7",
          title: "Cypress",
          url: "https://www.youtube.com/@Cypressio",
          note: "تعلم اختبارات الواجهات وتجربة المستخدم وأتمتة اختبارات الويب.",
        },
        {
          id: "source-yt-8",
          title: "Guru99",
          url: "https://www.youtube.com/@guru99com",
          note: "شروحات للمبتدئين في Software Testing وManual Testing وTest Automation.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Ministry of Testing",
          url: "https://www.facebook.com/ministryoftesting/",
          note: "متابعة مجتمع اختبار البرمجيات والمناقشات والفعاليات التعليمية.",
        },
        {
          id: "source-fb-2",
          title: "Postman",
          url: "https://www.facebook.com/getpostman/",
          note: "متابعة أخبار Postman ومصادر تعلم اختبار واجهات البرمجة.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Ministry of Testing",
          url: "https://www.instagram.com/ministryoftesting/",
          note: "محتوى ومناقشات متعلقة بمجتمع Software Testing.",
        },
        {
          id: "source-ig-2",
          title: "Postman",
          url: "https://www.instagram.com/postman/",
          note: "نصائح ومحتوى تعليمي حول API Development وAPI Testing.",
        },
        {
          id: "source-ig-3",
          title: "Selenium",
          url: "https://www.instagram.com/seleniumhq/",
          note: "متابعة محتوى وأخبار Selenium وأتمتة الاختبارات.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Ministry of Testing Community",
          url: "https://www.ministryoftesting.com/",
          note: "مجتمع عالمي لمختبري البرمجيات لمشاركة الخبرات والمقالات والفعاليات.",
        },
        {
          id: "source-community-2",
          title: "Reddit Software Testing",
          url: "https://www.reddit.com/r/softwaretesting/",
          note: "مناقشات وتجارب عملية حول Manual Testing وAutomation Testing.",
        },
        {
          id: "source-community-3",
          title: "Reddit Quality Assurance",
          url: "https://www.reddit.com/r/QualityAssurance/",
          note: "مجتمع لمناقشة مشكلات الجودة وأدوات الاختبار والمسارات المهنية.",
        },
        {
          id: "source-community-4",
          title: "Software Testing Stack Exchange",
          url: "https://sqa.stackexchange.com/",
          note: "أسئلة وإجابات تقنية حول اختبار البرمجيات وأتمتة الاختبارات.",
        },
        {
          id: "source-community-5",
          title: "ISTQB",
          url: "https://www.istqb.org/",
          note: "المصدر الرسمي لمناهج وشهادات الاختبار المعتمدة من ISTQB.",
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
        note: "فهم أساسيات اختبار البرمجيات وأهدافه ودوره في تحسين جودة المنتجات واكتشاف العيوب.",
      },
      {
        id: "knowledge-2",
        title: "Software Development Life Cycle (SDLC)",
        url: "https://www.geeksforgeeks.org/software-development-life-cycle-sdlc/",
        note: "مراحل تطوير البرمجيات من جمع المتطلبات والتحليل والتصميم إلى التطوير والاختبار والنشر والصيانة.",
      },
      {
        id: "knowledge-3",
        title: "Software Testing Life Cycle (STLC)",
        url: "https://www.geeksforgeeks.org/software-testing-life-cycle-stlc/",
        note: "مراحل عملية الاختبار بداية من تحليل المتطلبات والتخطيط وحتى تنفيذ الاختبارات وإغلاقها.",
      },
      {
        id: "knowledge-4",
        title: "Manual Testing",
        url: "https://www.guru99.com/manual-testing.html",
        note: "اختبار التطبيقات يدويًا للتحقق من الوظائف وسلوك النظام دون الاعتماد على Scripts آلية.",
      },
      {
        id: "knowledge-5",
        title: "Test Case Design",
        url: "https://www.istqb.org/",
        note: "كتابة حالات اختبار واضحة تشمل المدخلات والخطوات والنتائج المتوقعة والنتائج الفعلية.",
      },
      {
        id: "knowledge-6",
        title: "Test Scenarios",
        url: "https://www.guru99.com/test-scenario.html",
        note: "تحويل متطلبات المشروع إلى سيناريوهات عملية تغطي الاستخدامات الأساسية والاستثنائية.",
      },
      {
        id: "knowledge-7",
        title: "Test Plan",
        url: "https://www.guru99.com/test-plan.html",
        note: "إعداد خطة اختبار تحدد النطاق والأهداف والموارد والاستراتيجية والجدول الزمني.",
      },
      {
        id: "knowledge-8",
        title: "Bug Life Cycle",
        url: "https://www.guru99.com/defect-life-cycle.html",
        note: "فهم دورة حياة العيوب من اكتشافها وتسجيلها وحتى إصلاحها وإعادة اختبارها وإغلاقها.",
      },
      {
        id: "knowledge-9",
        title: "Bug Reporting",
        url: "https://www.atlassian.com/agile/software-development/bug-tracking",
        note: "توثيق الأخطاء بطريقة واضحة تشمل خطوات إعادة الإنتاج والنتيجة المتوقعة والفعلية والأدلة.",
      },
      {
        id: "knowledge-10",
        title: "Severity vs Priority",
        url: "https://www.browserstack.com/guide/bug-severity-vs-priority",
        note: "التمييز بين شدة تأثير الخطأ وأولوية إصلاحه وفق احتياجات المشروع.",
      },
      {
        id: "knowledge-11",
        title: "Functional Testing",
        url: "https://www.guru99.com/functional-testing.html",
        note: "التحقق من أن وظائف التطبيق تعمل وفق المتطلبات المحددة.",
      },
      {
        id: "knowledge-12",
        title: "Non-Functional Testing",
        url: "https://www.guru99.com/non-functional-testing.html",
        note: "اختبار خصائص الجودة مثل الأداء والأمان وسهولة الاستخدام والاعتمادية.",
      },
      {
        id: "knowledge-13",
        title: "Regression Testing",
        url: "https://www.guru99.com/regression-testing.html",
        note: "إعادة اختبار الوظائف المتأثرة بعد التعديلات البرمجية للتأكد من عدم ظهور أخطاء جديدة.",
      },
      {
        id: "knowledge-14",
        title: "Smoke Testing",
        url: "https://www.guru99.com/smoke-testing.html",
        note: "اختبار أساسي وسريع للتأكد من أن أهم وظائف النظام تعمل قبل بدء الاختبارات التفصيلية.",
      },
      {
        id: "knowledge-15",
        title: "Sanity Testing",
        url: "https://www.guru99.com/sanity-testing.html",
        note: "اختبار محدود للتحقق من أن تغييرًا أو إصلاحًا معينًا يعمل بالشكل المتوقع.",
      },
      {
        id: "knowledge-16",
        title: "Exploratory Testing",
        url: "https://www.ministryoftesting.com/",
        note: "استكشاف التطبيق بشكل منظم لاكتشاف سلوكيات غير متوقعة ومشكلات لا تغطيها حالات الاختبار التقليدية.",
      },
      {
        id: "knowledge-17",
        title: "Boundary Value Analysis",
        url: "https://www.guru99.com/equivalence-partitioning-boundary-value-analysis.html",
        note: "اختبار القيم الحدية للمدخلات لاكتشاف الأخطاء المرتبطة بالحد الأدنى والأقصى.",
      },
      {
        id: "knowledge-18",
        title: "Equivalence Partitioning",
        url: "https://www.guru99.com/equivalence-partitioning.html",
        note: "تقسيم المدخلات إلى مجموعات متكافئة لتقليل عدد حالات الاختبار مع الحفاظ على التغطية المناسبة.",
      },
      {
        id: "knowledge-19",
        title: "API Testing",
        url: "https://learning.postman.com/docs/introduction/overview/",
        note: "اختبار واجهات البرمجة والتحقق من Requests وResponses وStatus Codes والبيانات المعادة.",
      },
      {
        id: "knowledge-20",
        title: "REST API Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        note: "فهم HTTP Methods مثل GET وPOST وPUT وPATCH وDELETE وطريقة تبادل البيانات.",
      },
      {
        id: "knowledge-21",
        title: "SQL for Software Testing",
        url: "https://www.w3schools.com/sql/",
        note: "استخدام SQL للتحقق من البيانات واختبار عمليات الإدخال والتعديل والحذف والاستعلام.",
      },
      {
        id: "knowledge-22",
        title: "Database Testing",
        url: "https://www.guru99.com/data-testing.html",
        note: "التحقق من سلامة البيانات واتساقها وصحة العلاقات بين الجداول.",
      },
      {
        id: "knowledge-23",
        title: "Automation Testing Fundamentals",
        url: "https://testautomationu.applitools.com/",
        note: "فهم مفهوم أتمتة الاختبارات ومتى تستخدم وكيفية اختيار حالات الاختبار المناسبة للأتمتة.",
      },
      {
        id: "knowledge-24",
        title: "Selenium WebDriver",
        url: "https://www.selenium.dev/documentation/",
        note: "أتمتة التفاعل مع المتصفحات واختبار تطبيقات الويب باستخدام Selenium WebDriver.",
      },
      {
        id: "knowledge-25",
        title: "Playwright Testing",
        url: "https://playwright.dev/docs/intro",
        note: "إنشاء اختبارات آلية لتطبيقات الويب مع دعم المتصفحات المختلفة وأدوات التحقق والتتبع.",
      },
      {
        id: "knowledge-26",
        title: "Cypress Testing",
        url: "https://docs.cypress.io/",
        note: "اختبار تطبيقات الويب من خلال اختبارات End-to-End وComponent Testing.",
      },
      {
        id: "knowledge-27",
        title: "Performance Testing",
        url: "https://www.guru99.com/performance-testing.html",
        note: "قياس سرعة واستجابة واستقرار التطبيق تحت أحمال استخدام مختلفة.",
      },
      {
        id: "knowledge-28",
        title: "Load Testing",
        url: "https://grafana.com/docs/k6/latest/testing-guides/load-testing/",
        note: "اختبار قدرة التطبيق على التعامل مع عدد متوقع من المستخدمين والطلبات المتزامنة.",
      },
      {
        id: "knowledge-29",
        title: "Stress Testing",
        url: "https://www.guru99.com/stress-testing.html",
        note: "تقييم سلوك التطبيق عند تجاوز مستويات الاستخدام المتوقعة وتحديد حدود التحمل.",
      },
      {
        id: "knowledge-30",
        title: "Security Testing Fundamentals",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "فهم أساسيات اختبار أمان التطبيقات واكتشاف نقاط الضعف وفق ممارسات اختبار آمنة ومصرح بها.",
      },
      {
        id: "knowledge-31",
        title: "OWASP Top 10",
        url: "https://owasp.org/www-project-top-ten/",
        note: "التعرف على أهم فئات مخاطر أمان تطبيقات الويب وكيفية تقييمها.",
      },
      {
        id: "knowledge-32",
        title: "Cross-Browser Testing",
        url: "https://www.browserstack.com/guide/cross-browser-testing",
        note: "التحقق من توافق التطبيق مع المتصفحات وأنظمة التشغيل المختلفة.",
      },
      {
        id: "knowledge-33",
        title: "Mobile Application Testing",
        url: "https://appium.io/docs/en/latest/",
        note: "اختبار تطبيقات Android وiOS والتحقق من الوظائف والأداء والتوافق وتجربة المستخدم.",
      },
      {
        id: "knowledge-34",
        title: "Responsive Testing",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "اختبار توافق واجهات المواقع مع أحجام الشاشات المختلفة والأجهزة المحمولة.",
      },
      {
        id: "knowledge-35",
        title: "Accessibility Testing",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "التحقق من إمكانية استخدام التطبيق بواسطة الأشخاص ذوي الإعاقة وفق إرشادات WCAG.",
      },
      {
        id: "knowledge-36",
        title: "Agile Testing",
        url: "https://www.agilealliance.org/agile101/",
        note: "فهم دور الاختبار داخل فرق Agile والتعاون المستمر بين المطورين والمختبرين وأصحاب المنتج.",
      },
      {
        id: "knowledge-37",
        title: "Scrum Framework",
        url: "https://scrumguides.org/",
        note: "فهم Sprint Planning وDaily Scrum وSprint Review وRetrospective.",
      },
      {
        id: "knowledge-38",
        title: "CI/CD Testing",
        url: "https://docs.github.com/en/actions",
        note: "دمج الاختبارات الآلية في عمليات البناء والنشر للتحقق من جودة التغييرات البرمجية.",
      },
      {
        id: "knowledge-39",
        title: "Git & Version Control",
        url: "https://git-scm.com/doc",
        note: "فهم إدارة إصدارات الأكواد والتعاون مع المطورين ومراجعة التغييرات.",
      },
      {
        id: "knowledge-40",
        title: "ISTQB Foundation Level",
        url: "https://www.istqb.org/certifications/certified-tester-foundation-level",
        note: "دراسة منهج ISTQB CTFL لفهم المصطلحات والمبادئ الأساسية وممارسات اختبار البرمجيات.",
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
        note: "إدارة مهام الاختبار وتسجيل الأخطاء ومتابعة دورة حياة العيوب داخل فرق Agile.",
      },
      {
        id: "tool-2",
        title: "TestRail",
        url: "https://www.testrail.com/",
        note: "إدارة Test Cases وخطط الاختبار وتنفيذ الاختبارات ومتابعة نتائجها.",
      },
      {
        id: "tool-3",
        title: "Zephyr",
        url: "https://www.smartbear.com/test-management/zephyr/",
        note: "إدارة الاختبارات وحالات الاختبار وربطها بمهام Jira.",
      },
      {
        id: "tool-4",
        title: "TestLink",
        url: "https://testlink.org/",
        note: "أداة لإدارة حالات الاختبار وخطط الاختبار ومتابعة نتائج التنفيذ.",
      },
      {
        id: "tool-5",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار REST APIs وإرسال Requests والتحقق من Responses وإنشاء Collections.",
      },
      {
        id: "tool-6",
        title: "Swagger UI",
        url: "https://swagger.io/tools/swagger-ui/",
        note: "استكشاف API Documentation وتجربة Requests ومراجعة استجابات الخدمات.",
      },
      {
        id: "tool-7",
        title: "Selenium",
        url: "https://www.selenium.dev/",
        note: "أتمتة اختبارات المتصفحات وتطوير اختبارات Web Applications.",
      },
      {
        id: "tool-8",
        title: "Playwright",
        url: "https://playwright.dev/",
        note: "أتمتة اختبارات الويب عبر Chromium وFirefox وWebKit.",
      },
      {
        id: "tool-9",
        title: "Cypress",
        url: "https://www.cypress.io/",
        note: "تنفيذ اختبارات End-to-End وComponent Testing لتطبيقات الويب.",
      },
      {
        id: "tool-10",
        title: "Appium",
        url: "https://appium.io/",
        note: "أتمتة اختبارات تطبيقات الموبايل على Android وiOS.",
      },
      {
        id: "tool-11",
        title: "BrowserStack",
        url: "https://www.browserstack.com/",
        note: "اختبار المواقع والتطبيقات على متصفحات وأجهزة وأنظمة تشغيل مختلفة.",
      },
      {
        id: "tool-12",
        title: "LambdaTest",
        url: "https://www.lambdatest.com/",
        note: "اختبار توافق المواقع عبر المتصفحات والأجهزة المختلفة.",
      },
      {
        id: "tool-13",
        title: "Apache JMeter",
        url: "https://jmeter.apache.org/",
        note: "تنفيذ اختبارات الأداء والأحمال وقياس استجابة التطبيقات والخدمات.",
      },
      {
        id: "tool-14",
        title: "Grafana k6",
        url: "https://grafana.com/docs/k6/latest/",
        note: "كتابة وتنفيذ اختبارات Load Testing وPerformance Testing باستخدام JavaScript.",
      },
      {
        id: "tool-15",
        title: "OWASP ZAP",
        url: "https://www.zaproxy.org/",
        note: "أداة لاختبار أمان تطبيقات الويب في بيئات مصرح باختبارها.",
      },
      {
        id: "tool-16",
        title: "Burp Suite",
        url: "https://portswigger.net/burp",
        note: "منصة لاختبار أمان تطبيقات الويب وتحليل حركة HTTP ضمن نطاقات اختبار مصرح بها.",
      },
      {
        id: "tool-17",
        title: "MySQL",
        url: "https://www.mysql.com/",
        note: "التحقق من البيانات وتنفيذ استعلامات SQL واختبار قواعد البيانات.",
      },
      {
        id: "tool-18",
        title: "PostgreSQL",
        url: "https://www.postgresql.org/",
        note: "اختبار قواعد البيانات العلائقية ومراجعة صحة البيانات والعلاقات.",
      },
      {
        id: "tool-19",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "إدارة قواعد البيانات وتنفيذ SQL Queries وفحص البيانات.",
      },
      {
        id: "tool-20",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "كتابة Scripts الاختبار وتطوير مشاريع Automation Testing.",
      },
      {
        id: "tool-21",
        title: "IntelliJ IDEA",
        url: "https://www.jetbrains.com/idea/",
        note: "تطوير اختبارات Java وإدارة مشاريع Automation Testing.",
      },
      {
        id: "tool-22",
        title: "PyCharm",
        url: "https://www.jetbrains.com/pycharm/",
        note: "كتابة اختبارات Python وإدارة مشاريع Test Automation.",
      },
      {
        id: "tool-23",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الأكواد والتعاون على مشاريع الاختبار والأتمتة.",
      },
      {
        id: "tool-24",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة مشاريع الاختبار ومشاركة Scripts وإدارة التعاون البرمجي.",
      },
      {
        id: "tool-25",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "تشغيل الاختبارات الآلية داخل CI/CD Workflows والتحقق من التغييرات.",
      },
      {
        id: "tool-26",
        title: "Jenkins",
        url: "https://www.jenkins.io/",
        note: "أتمتة عمليات البناء والاختبار والنشر وتشغيل Test Suites.",
      },
      {
        id: "tool-27",
        title: "Chrome DevTools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص واجهات المواقع وطلبات الشبكة وأخطاء JavaScript وأداء الصفحات.",
      },
      {
        id: "tool-28",
        title: "Charles Proxy",
        url: "https://www.charlesproxy.com/",
        note: "فحص وتحليل حركة الشبكة وطلبات HTTP وHTTPS أثناء اختبار التطبيقات.",
      },
      {
        id: "tool-29",
        title: "Fiddler",
        url: "https://www.telerik.com/fiddler",
        note: "مراقبة وتحليل طلبات واستجابات HTTP وHTTPS أثناء الاختبار.",
      },
      {
        id: "tool-30",
        title: "Allure Report",
        url: "https://allurereport.org/",
        note: "إنشاء تقارير مرئية لنتائج الاختبارات الآلية وتوثيق حالات النجاح والفشل.",
      },
      {
        id: "tool-31",
        title: "ReportPortal",
        url: "https://reportportal.io/",
        note: "إدارة نتائج الاختبارات وتحليل التقارير ومتابعة جودة عمليات Automation Testing.",
      },
      {
        id: "tool-32",
        title: "LambdaTest KaneAI",
        url: "https://www.lambdatest.com/kaneai",
        note: "استخدام تقنيات الذكاء الاصطناعي للمساعدة في إنشاء وتنفيذ اختبارات البرمجيات.",
      },
      {
        id: "tool-33",
        title: "Accessibility Insights",
        url: "https://accessibilityinsights.io/",
        note: "اكتشاف مشكلات إمكانية الوصول ومراجعة توافق واجهات المستخدم.",
      },
      {
        id: "tool-34",
        title: "WAVE Accessibility",
        url: "https://wave.webaim.org/",
        note: "فحص إمكانية الوصول إلى صفحات الويب واكتشاف مشكلات التصميم والمحتوى.",
      },
      {
        id: "tool-35",
        title: "Miro",
        url: "https://miro.com/",
        note: "رسم User Flows وMind Maps وتخطيط سيناريوهات الاختبار والتعاون بين الفرق.",
      },
      {
        id: "tool-36",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم وثائق الاختبار وتوثيق Test Cases وملاحظات المشروع.",
      },
      {
        id: "tool-37",
        title: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        note: "توثيق متطلبات الاختبار وإجراءات الجودة والمعرفة الفنية للفريق.",
      },
      {
        id: "tool-38",
        title: "Test Automation University",
        url: "https://testautomationu.applitools.com/",
        note: "منصة تعليمية لتعلم أدوات وتقنيات وأطر أتمتة الاختبارات.",
      },
      {
        id: "tool-39",
        title: "ISTQB",
        url: "https://www.istqb.org/",
        note: "مراجعة المناهج الرسمية والشهادات المهنية في مجال Software Testing.",
      },
      {
        id: "tool-40",
        title: "ReqView",
        url: "https://www.reqview.com/",
        note: "إدارة متطلبات المشاريع وربطها بحالات الاختبار ومتابعة التغطية.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Complete Manual Testing Project",
        url: "https://www.guru99.com/manual-testing.html",
        note: "اختبار موقع ويب بشكل يدوي يشمل تسجيل الدخول وإنشاء الحساب والبحث والتنقل والنماذج والتحقق من النتائج المتوقعة والفعلية.",
      },
      {
        id: "practice-2",
        title: "Test Case Design Project",
        url: "https://www.istqb.org/",
        note: "إنشاء مجموعة Test Cases لمتجر إلكتروني تشمل المدخلات والخطوات والنتائج المتوقعة وحالات النجاح والفشل.",
      },
      {
        id: "practice-3",
        title: "Test Scenario Development",
        url: "https://www.guru99.com/test-scenario.html",
        note: "تحويل متطلبات تطبيق حقيقي إلى Test Scenarios تغطي الوظائف الأساسية والحالات الاستثنائية.",
      },
      {
        id: "practice-4",
        title: "Bug Reporting & Documentation",
        url: "https://www.atlassian.com/software/jira",
        note: "اكتشاف الأخطاء وتوثيقها باستخدام Jira مع كتابة خطوات إعادة الإنتاج وExpected Result وActual Result وإرفاق Screenshots.",
      },
      {
        id: "practice-5",
        title: "Login & Registration Testing",
        url: "https://www.guru99.com/test-scenario.html",
        note: "اختبار تسجيل الدخول وإنشاء الحساب واستعادة كلمة المرور والتحقق من صحة المدخلات ورسائل الخطأ.",
      },
      {
        id: "practice-6",
        title: "E-commerce Website Testing",
        url: "https://www.browserstack.com/guide/what-is-functional-testing",
        note: "اختبار متجر إلكتروني يشمل المنتجات والتصنيفات والبحث والفلاتر وسلة التسوق وإتمام الطلب.",
      },
      {
        id: "practice-7",
        title: "Regression Testing Project",
        url: "https://www.guru99.com/regression-testing.html",
        note: "إعداد وتنفيذ مجموعة Regression Tests بعد تعديل وظائف التطبيق للتأكد من عدم تأثر الخصائص الموجودة.",
      },
      {
        id: "practice-8",
        title: "Smoke & Sanity Testing",
        url: "https://www.guru99.com/smoke-testing.html",
        note: "تنفيذ اختبارات سريعة للتحقق من الوظائف الأساسية بعد إصدار نسخة جديدة أو تطبيق إصلاح برمجي.",
      },
      {
        id: "practice-9",
        title: "Exploratory Testing Project",
        url: "https://www.ministryoftesting.com/",
        note: "استكشاف تطبيق ويب وتسجيل السلوكيات غير المتوقعة والمشكلات التي قد لا تغطيها حالات الاختبار المكتوبة.",
      },
      {
        id: "practice-10",
        title: "Boundary Value Analysis",
        url: "https://www.guru99.com/equivalence-partitioning-boundary-value-analysis.html",
        note: "اختبار الحقول الرقمية وأعمار المستخدمين وكلمات المرور باستخدام القيم الدنيا والعليا والقيم القريبة من الحدود.",
      },
      {
        id: "practice-11",
        title: "Equivalence Partitioning",
        url: "https://www.guru99.com/equivalence-partitioning.html",
        note: "تقسيم المدخلات إلى مجموعات صحيحة وغير صحيحة واختيار حالات اختبار تمثل كل مجموعة.",
      },
      {
        id: "practice-12",
        title: "API Testing with Postman",
        url: "https://learning.postman.com/docs/introduction/overview/",
        note: "اختبار REST APIs باستخدام GET وPOST وPUT وPATCH وDELETE والتحقق من Status Codes وResponse Body.",
      },
      {
        id: "practice-13",
        title: "API Collection Testing",
        url: "https://learning.postman.com/docs/collections/collections-overview/",
        note: "إنشاء Postman Collection تحتوي على مجموعة Requests وAssertions واختبارات للتحقق من استجابات API.",
      },
      {
        id: "practice-14",
        title: "Database Testing with SQL",
        url: "https://www.w3schools.com/sql/",
        note: "تنفيذ SQL Queries للتحقق من تسجيل البيانات وتحديثها وحذفها وصحة العلاقات بين الجداول.",
      },
      {
        id: "practice-15",
        title: "Selenium Automation Project",
        url: "https://www.selenium.dev/documentation/",
        note: "إنشاء Automated Tests باستخدام Selenium لاختبار تسجيل الدخول والتنقل والنماذج والوظائف الأساسية.",
      },
      {
        id: "practice-16",
        title: "Playwright End-to-End Testing",
        url: "https://playwright.dev/docs/intro",
        note: "بناء مشروع E2E Automation لاختبار رحلة المستخدم من تسجيل الدخول إلى تنفيذ عملية شراء.",
      },
      {
        id: "practice-17",
        title: "Cypress Automation Project",
        url: "https://docs.cypress.io/",
        note: "إنشاء اختبارات آلية لواجهات المستخدم والتحقق من التفاعلات والروابط والنماذج والنتائج.",
      },
      {
        id: "practice-18",
        title: "Mobile Application Testing",
        url: "https://appium.io/docs/en/latest/",
        note: "اختبار تطبيق Android أو iOS والتحقق من التنقل والإشعارات والأذونات والنماذج وتوافق الشاشات.",
      },
      {
        id: "practice-19",
        title: "Cross-Browser Testing",
        url: "https://www.browserstack.com/",
        note: "اختبار الموقع على Chrome وFirefox وSafari وEdge ومقارنة ظهور العناصر والوظائف.",
      },
      {
        id: "practice-20",
        title: "Responsive Testing",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "اختبار واجهات الموقع على أحجام شاشات مختلفة والتأكد من عدم وجود تداخل أو اختفاء للعناصر.",
      },
      {
        id: "practice-21",
        title: "Performance Testing Project",
        url: "https://jmeter.apache.org/",
        note: "تنفيذ اختبار أداء لتطبيق تجريبي وقياس Response Time وThroughput ومعدلات الأخطاء.",
      },
      {
        id: "practice-22",
        title: "Load Testing with K6",
        url: "https://grafana.com/docs/k6/latest/",
        note: "إنشاء سيناريو Load Testing لخدمة تجريبية ومراجعة قدرتها على التعامل مع عدد متوقع من الطلبات المتزامنة.",
      },
      {
        id: "practice-23",
        title: "Security Testing Fundamentals",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "تنفيذ مراجعات أمنية أساسية على تطبيق تجريبي أو بيئة مصرح بها، وتوثيق الملاحظات وفق إرشادات OWASP.",
      },
      {
        id: "practice-24",
        title: "Accessibility Testing",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "مراجعة إمكانية الوصول للصفحات باستخدام لوحة المفاتيح وفحص التباين وتسميات عناصر النماذج.",
      },
      {
        id: "practice-25",
        title: "Test Documentation Project",
        url: "https://www.testrail.com/",
        note: "إنشاء Test Plan وTest Cases وTest Execution Report وتنظيم مستندات الاختبار لمشروع متكامل.",
      },
      {
        id: "practice-26",
        title: "Agile Testing Simulation",
        url: "https://scrumguides.org/",
        note: "محاكاة العمل داخل Sprint تشمل تحليل User Stories وكتابة Acceptance Criteria وتنفيذ الاختبارات وتسجيل العيوب.",
      },
      {
        id: "practice-27",
        title: "CI/CD Automated Testing",
        url: "https://docs.github.com/en/actions",
        note: "ربط اختبارات Automation بمشروع تجريبي على GitHub Actions لتشغيل الاختبارات تلقائيًا عند تحديث الكود.",
      },
      {
        id: "practice-28",
        title: "Defect Management Project",
        url: "https://www.atlassian.com/software/jira",
        note: "إدارة دورة حياة مجموعة من الأخطاء بداية من تسجيلها وتصنيفها حسب Severity وPriority وحتى إعادة الاختبار والإغلاق.",
      },
      {
        id: "practice-29",
        title: "QA Portfolio Project",
        url: "https://github.com/",
        note: "إنشاء Portfolio يحتوي على Test Plans وTest Cases وBug Reports وPostman Collections ومشروعات Automation موثقة.",
      },
      {
        id: "practice-30",
        title: "Complete Software Testing Project",
        url: "https://www.ministryoftesting.com/",
        note: "تنفيذ مشروع اختبار متكامل لتطبيق تجريبي يشمل تحليل المتطلبات والتخطيط والاختبار اليدوي واختبار API والأتمتة والتقارير النهائية.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Application Crashes During Testing",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "مراجعة Console Errors وNetwork Requests وسجلات التطبيق وتحديد خطوات إعادة المشكلة والظروف التي تؤدي إلى حدوثها.",
      },
      {
        id: "troubleshooting-2",
        title: "Login Authentication Failure",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "مراجعة بيانات تسجيل الدخول واستجابات API وإدارة الجلسات ورسائل الخطأ والتحقق من سلوك المصادقة.",
      },
      {
        id: "troubleshooting-3",
        title: "Test Case Failure",
        url: "https://www.testrail.com/",
        note: "مراجعة خطوات الاختبار والبيانات المستخدمة والنتائج المتوقعة والنتائج الفعلية والتأكد من أن المشكلة ليست في بيئة الاختبار.",
      },
      {
        id: "troubleshooting-4",
        title: "Intermittent Bugs",
        url: "https://www.ministryoftesting.com/",
        note: "تكرار الاختبار في ظروف مختلفة وتسجيل التوقيت والبيانات والبيئة وسجلات النظام للبحث عن أسباب المشكلة المتقطعة.",
      },
      {
        id: "troubleshooting-5",
        title: "Environment Configuration Issues",
        url: "https://docs.github.com/en/actions",
        note: "مراجعة متغيرات البيئة وإعدادات الاتصال وإصدارات البرمجيات والبيانات المستخدمة في بيئات Development وTesting وStaging.",
      },
      {
        id: "troubleshooting-6",
        title: "Test Data Issues",
        url: "https://www.w3schools.com/sql/",
        note: "التحقق من صحة بيانات الاختبار وتكرارها والعلاقات بين السجلات وإعادة تجهيز Test Data مناسبة.",
      },
      {
        id: "troubleshooting-7",
        title: "API Returns 400 Bad Request",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/400",
        note: "مراجعة Request Body وParameters وHeaders وصيغة JSON والحقول المطلوبة وأنواع البيانات.",
      },
      {
        id: "troubleshooting-8",
        title: "API Returns 401 Unauthorized",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401",
        note: "التحقق من صلاحية بيانات المصادقة والـ Token وطريقة إرسال Authorization Header.",
      },
      {
        id: "troubleshooting-9",
        title: "API Returns 403 Forbidden",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/403",
        note: "مراجعة صلاحيات المستخدم والأدوار والسياسات التي تتحكم في الوصول إلى المورد المطلوب.",
      },
      {
        id: "troubleshooting-10",
        title: "API Returns 404 Not Found",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404",
        note: "مراجعة Endpoint والمسار ومعاملات URL والتأكد من وجود المورد المطلوب في بيئة الاختبار.",
      },
      {
        id: "troubleshooting-11",
        title: "API Returns 500 Internal Server Error",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/500",
        note: "توثيق Request وResponse ووقت حدوث المشكلة وإبلاغ فريق Backend لمراجعة سجلات الخادم.",
      },
      {
        id: "troubleshooting-12",
        title: "Incorrect API Response Data",
        url: "https://learning.postman.com/",
        note: "مقارنة Response Body بالنتائج المتوقعة ومراجعة أنواع البيانات والحقول والقيم والتحقق من مصدر البيانات.",
      },
      {
        id: "troubleshooting-13",
        title: "Database Data Mismatch",
        url: "https://www.postgresql.org/docs/",
        note: "مقارنة البيانات المعروضة في التطبيق بالبيانات الموجودة في قاعدة البيانات ومراجعة عمليات الإدخال والتحديث والعلاقات.",
      },
      {
        id: "troubleshooting-14",
        title: "Automation Element Not Found",
        url: "https://playwright.dev/docs/locators",
        note: "مراجعة Locators وSelectors وانتظار ظهور العناصر والتأكد من تحميل الصفحة قبل تنفيذ خطوات الاختبار.",
      },
      {
        id: "troubleshooting-15",
        title: "Automation Test Timeout",
        url: "https://playwright.dev/docs/test-timeouts",
        note: "فحص أوقات الانتظار وحالة التطبيق والطلبات البطيئة والتأكد من استخدام Assertions وانتظارات مناسبة بدل التأخيرات الثابتة.",
      },
      {
        id: "troubleshooting-16",
        title: "Flaky Automated Tests",
        url: "https://playwright.dev/docs/test-retries",
        note: "تحليل الاختبارات غير المستقرة ومراجعة التزامن والبيانات المشتركة وانتظار العناصر واعتماد الاختبارات على بعضها.",
      },
      {
        id: "troubleshooting-17",
        title: "Selenium WebDriver Session Failure",
        url: "https://www.selenium.dev/documentation/",
        note: "مراجعة إعدادات WebDriver وإصدارات المتصفح والاعتمادات وطريقة إنشاء وإغلاق جلسات الاختبار.",
      },
      {
        id: "troubleshooting-18",
        title: "Cypress Test Execution Failure",
        url: "https://docs.cypress.io/app/references/error-messages",
        note: "مراجعة رسائل الأخطاء وSelectors وإعدادات الاختبار وحالة التطبيق والطلبات الشبكية.",
      },
      {
        id: "troubleshooting-19",
        title: "Mobile App Installation Failure",
        url: "https://appium.io/docs/en/latest/",
        note: "مراجعة توافق إصدار التطبيق مع الجهاز وإعدادات المحاكي وصلاحيات التثبيت وسجلات النظام.",
      },
      {
        id: "troubleshooting-20",
        title: "Cross-Browser Compatibility Issues",
        url: "https://www.browserstack.com/guide/cross-browser-testing",
        note: "مقارنة سلوك التطبيق بين المتصفحات وفحص CSS وJavaScript والخصائص غير المدعومة.",
      },
      {
        id: "troubleshooting-21",
        title: "Responsive Layout Problems",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "فحص Breakpoints وأبعاد العناصر وOverflow وMedia Queries على أحجام الشاشات المختلفة.",
      },
      {
        id: "troubleshooting-22",
        title: "Slow Application Response",
        url: "https://jmeter.apache.org/",
        note: "قياس Response Time وتحليل الطلبات البطيئة ومراجعة أداء الخادم وقاعدة البيانات بالتعاون مع فريق التطوير.",
      },
      {
        id: "troubleshooting-23",
        title: "High Error Rate During Load Testing",
        url: "https://grafana.com/docs/k6/latest/",
        note: "تحليل نتائج Load Testing ومراجعة معدل الأخطاء وزمن الاستجابة والموارد المتاحة وحدود بيئة الاختبار.",
      },
      {
        id: "troubleshooting-24",
        title: "Regression Test Failures",
        url: "https://www.guru99.com/regression-testing.html",
        note: "تحديد الوظائف المتأثرة بالتعديلات الجديدة ومقارنة نتائج الاختبارات السابقة والحالية ومراجعة التغييرات البرمجية.",
      },
      {
        id: "troubleshooting-25",
        title: "Duplicate Bug Reports",
        url: "https://www.atlassian.com/software/jira",
        note: "البحث في سجل العيوب ومقارنة خطوات إعادة الإنتاج والنتائج والبيئة قبل إنشاء Bug Report جديد.",
      },
      {
        id: "troubleshooting-26",
        title: "Cannot Reproduce Reported Bug",
        url: "https://www.ministryoftesting.com/",
        note: "طلب معلومات إضافية عن البيئة والبيانات والمتصفح وإصدارات التطبيق والخطوات المستخدمة لإعادة المشكلة.",
      },
      {
        id: "troubleshooting-27",
        title: "Incorrect Expected Results",
        url: "https://www.istqb.org/",
        note: "مراجعة Acceptance Criteria والمتطلبات مع Business Analyst أو Product Owner لتحديد السلوك الصحيح قبل تسجيل العيب.",
      },
      {
        id: "troubleshooting-28",
        title: "Test Execution Blocked",
        url: "https://www.testrail.com/",
        note: "تحديد الاعتمادات أو المتطلبات غير المكتملة أو مشكلات البيئة التي تمنع تنفيذ الاختبار وتوثيق أسباب الحظر.",
      },
      {
        id: "troubleshooting-29",
        title: "CI/CD Pipeline Test Failure",
        url: "https://docs.github.com/en/actions",
        note: "مراجعة Test Logs وDependencies وEnvironment Variables ونتائج الاختبارات لتحديد سبب فشل Pipeline.",
      },
      {
        id: "troubleshooting-30",
        title: "Test Coverage Gaps",
        url: "https://www.istqb.org/",
        note: "مقارنة المتطلبات بحالات الاختبار وتحديد الوظائف والسيناريوهات غير المغطاة وإضافة حالات اختبار مناسبة.",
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
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "قراءة User Stories وAcceptance Criteria وفهم الوظائف المطلوبة وتحديد النقاط التي تحتاج إلى توضيح قبل بدء الاختبار.",
        },
        {
          id: "junior-day-2",
          title: "إعداد Test Cases",
          url: "https://www.istqb.org/",
          note: "كتابة حالات الاختبار للوظائف الجديدة وتحديد خطوات التنفيذ والمدخلات والنتائج المتوقعة.",
        },
        {
          id: "junior-day-3",
          title: "تنفيذ Manual Testing",
          url: "https://www.guru99.com/manual-testing.html",
          note: "اختبار صفحات التطبيق ووظائفه يدويًا ومقارنة النتائج الفعلية بالنتائج المتوقعة.",
        },
        {
          id: "junior-day-4",
          title: "اختبار تسجيل الدخول والحسابات",
          url: "https://www.guru99.com/test-scenario.html",
          note: "فحص تسجيل الدخول وإنشاء الحساب واستعادة كلمة المرور والتحقق من صحة المدخلات ورسائل الخطأ.",
        },
        {
          id: "junior-day-5",
          title: "تسجيل الأخطاء على Jira",
          url: "https://www.atlassian.com/software/jira",
          note: "توثيق Bugs المكتشفة مع خطوات إعادة الإنتاج وScreenshots وتحديد Severity وPriority بالتنسيق مع الفريق.",
        },
        {
          id: "junior-day-6",
          title: "تنفيذ Smoke Testing",
          url: "https://www.guru99.com/smoke-testing.html",
          note: "التحقق من الوظائف الأساسية بعد استلام نسخة جديدة من التطبيق والتأكد من صلاحيتها لبدء الاختبارات التفصيلية.",
        },
        {
          id: "junior-day-7",
          title: "تنفيذ Regression Testing",
          url: "https://www.guru99.com/regression-testing.html",
          note: "إعادة اختبار الوظائف المهمة بعد إصلاح الأخطاء أو تنفيذ تعديلات جديدة على التطبيق.",
        },
        {
          id: "junior-day-8",
          title: "اختبار REST APIs باستخدام Postman",
          url: "https://learning.postman.com/",
          note: "إرسال Requests وفحص Status Codes وResponse Body والتحقق من صحة البيانات المعادة.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة بيانات الاختبار",
          url: "https://www.w3schools.com/sql/",
          note: "تجهيز Test Data والتحقق من صحة السجلات والبيانات باستخدام استعلامات SQL بسيطة.",
        },
        {
          id: "junior-day-10",
          title: "اختبار واجهات المستخدم",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "مراجعة الأزرار والنماذج والقوائم والروابط والتأكد من عمل العناصر بالشكل المتوقع.",
        },
        {
          id: "junior-day-11",
          title: "اختبار توافق المتصفحات والموبايل",
          url: "https://www.browserstack.com/",
          note: "فحص التطبيق على متصفحات وأحجام شاشات مختلفة وتوثيق مشكلات العرض والتوافق.",
        },
        {
          id: "junior-day-12",
          title: "إعداد تقرير نتائج الاختبار",
          url: "https://www.testrail.com/",
          note: "تجميع حالات الاختبار المنفذة وتحديد Passed وFailed وBlocked وتوثيق العيوب المفتوحة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إعداد Test Strategy",
          url: "https://www.istqb.org/",
          note: "تحديد استراتيجية الاختبار ونطاق التغطية وأنواع الاختبارات والأدوات المناسبة للمشروع وفق المخاطر والأهداف.",
        },
        {
          id: "senior-day-2",
          title: "مراجعة متطلبات المنتج",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "مراجعة المتطلبات وAcceptance Criteria واكتشاف الغموض والتعارضات قبل انتقال المهام إلى مرحلة التنفيذ.",
        },
        {
          id: "senior-day-3",
          title: "قيادة Test Planning",
          url: "https://www.testrail.com/",
          note: "تحديد نطاق الاختبار والموارد والجدول الزمني والمسؤوليات ومعايير الدخول والخروج من مراحل الاختبار.",
        },
        {
          id: "senior-day-4",
          title: "مراجعة Test Cases والتغطية",
          url: "https://www.istqb.org/",
          note: "مراجعة جودة حالات الاختبار والتأكد من تغطية المتطلبات والسيناريوهات الأساسية والاستثنائية.",
        },
        {
          id: "senior-day-5",
          title: "إدارة Defect Triage",
          url: "https://www.atlassian.com/software/jira",
          note: "مناقشة الأخطاء مع المطورين وProduct Owners وتحديد Severity وPriority وترتيب الإصلاحات.",
        },
        {
          id: "senior-day-6",
          title: "مراجعة Automation Framework",
          url: "https://playwright.dev/docs/intro",
          note: "مراجعة بنية مشروع الأتمتة وجودة الاختبارات وإعادة استخدام المكونات وتقليل الاختبارات غير المستقرة.",
        },
        {
          id: "senior-day-7",
          title: "إدارة API Testing",
          url: "https://learning.postman.com/",
          note: "مراجعة تغطية اختبارات API والتحقق من المصادقة والصلاحيات وصحة البيانات وحالات الاستجابة المختلفة.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Performance Testing",
          url: "https://grafana.com/docs/k6/latest/",
          note: "تحديد سيناريوهات الأداء ومراجعة نتائج Load Testing وتحليل Response Time ومعدلات الأخطاء بالتعاون مع فريق Backend.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Security Testing",
          url: "https://owasp.org/www-project-web-security-testing-guide/",
          note: "مراجعة نتائج اختبارات الأمان ومتابعة الملاحظات المكتشفة والتنسيق مع الفريق الأمني لمعالجتها.",
        },
        {
          id: "senior-day-10",
          title: "متابعة CI/CD Testing",
          url: "https://docs.github.com/en/actions",
          note: "مراجعة الاختبارات الآلية داخل Pipelines والتحقق من نتائج التنفيذ ومعالجة أسباب فشل الاختبارات.",
        },
        {
          id: "senior-day-11",
          title: "اجتماع مع فريق التطوير",
          url: "https://www.atlassian.com/agile/scrum",
          note: "مناقشة العيوب المفتوحة والمشكلات المتكررة والتغييرات الجديدة وتحديد متطلبات الاختبار قبل الإصدارات.",
        },
        {
          id: "senior-day-12",
          title: "متابعة Release Testing",
          url: "https://www.istqb.org/",
          note: "مراجعة نتائج الاختبارات النهائية والتحقق من معايير الجودة والمخاطر المتبقية قبل إصدار المنتج.",
        },
        {
          id: "senior-day-13",
          title: "تحليل QA Metrics",
          url: "https://www.atlassian.com/software/jira",
          note: "تحليل Test Coverage وDefect Density وPass Rate وDefect Leakage ومتابعة مؤشرات جودة المنتج.",
        },
        {
          id: "senior-day-14",
          title: "تحسين عمليات الاختبار",
          url: "https://www.ministryoftesting.com/",
          note: "تحديد نقاط الضعف في عمليات QA وتحسين إجراءات التوثيق والتخطيط والتنفيذ والأتمتة.",
        },
        {
          id: "senior-day-15",
          title: "Mentoring & Knowledge Sharing",
          url: "https://testautomationu.applitools.com/",
          note: "مساعدة أعضاء الفريق الأقل خبرة ومراجعة Test Cases ومشاركة أفضل ممارسات الاختبار والأتمتة.",
        },
        {
          id: "senior-day-16",
          title: "إدارة QA Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "تحديد أهداف تطوير جودة البرمجيات وترتيب مشروعات الاختبار والأتمتة وتوزيع الموارد ومتابعة التنفيذ.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Software Tester
     * ----------------------------------------------------- */

    skills: [
      "Software Testing Fundamentals",
      "Manual Testing",
      "Test Case Design",
      "Test Scenario Creation",
      "Test Plan Preparation",
      "Test Execution",
      "Bug Reporting",
      "Defect Lifecycle Management",
      "Bug Tracking",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "Functional Testing",
      "Non-Functional Testing",
      "Exploratory Testing",
      "Usability Testing",
      "Compatibility Testing",
      "Cross-Browser Testing",
      "Cross-Platform Testing",
      "API Testing",
      "Postman",
      "REST API Testing",
      "JSON & XML Validation",
      "SQL & Database Testing",
      "Basic Programming",
      "HTML & CSS Fundamentals",
      "JavaScript Fundamentals",
      "Automation Testing Fundamentals",
      "Selenium WebDriver",
      "Playwright",
      "Cypress",
      "JUnit",
      "TestNG",
      "Pytest",
      "Git & GitHub",
      "JIRA",
      "TestRail",
      "Agile & Scrum",
      "SDLC",
      "STLC",
      "Software Quality Assurance",
      "Risk-Based Testing",
      "Test Documentation",
      "Requirements Analysis",
      "Analytical Thinking",
      "Attention to Detail",
      "Problem Solving",
      "Communication Skills",
      "Critical Thinking",
      "Quality Reporting",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Software Tester
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تكنولوجيا المعلومات / اختبار البرمجيات",

      level: "الدور الوظيفي",

      title: "Software Tester",

      arabicTitle: "مختبر البرمجيات",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات والمشروعات العملية والمشكلات الشائعة ومهام العمل اليومية لفهم اختبار البرمجيات وضمان جودة التطبيقات والمواقع.",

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
        "يتولى اختبار البرمجيات والتطبيقات والمواقع الإلكترونية للتأكد من عملها وفق المتطلبات المحددة، واكتشاف الأخطاء والمشكلات قبل وصول المنتج إلى المستخدم النهائي. يقوم بإعداد سيناريوهات وحالات الاختبار، وتنفيذ الاختبارات اليدوية والآلية، وتوثيق الأخطاء ومتابعة إصلاحها بالتعاون مع المطورين وفريق الجودة.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "فهم متطلبات البرمجيات وتحليلها",

        "إعداد Test Plans وTest Cases وTest Scenarios",

        "تنفيذ Manual Testing",

        "اكتشاف الأخطاء وتوثيقها ومتابعتها",

        "تنفيذ Functional Testing وRegression Testing",

        "اختبار واجهات المستخدم وتجربة الاستخدام",

        "تنفيذ API Testing باستخدام Postman",

        "اختبار قواعد البيانات باستخدام SQL",

        "اختبار التوافق مع المتصفحات والأجهزة المختلفة",

        "التعرف على Automation Testing وأدواته",

        "التعاون مع المطورين وفرق Agile وScrum",

        "إعداد تقارير الجودة ونتائج الاختبارات",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة ليوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Software Testing وQuality Assurance وAutomation Testing.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Software Tester",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمختبر البرمجيات حسب مستوى الخبرة، بداية من تنفيذ الاختبارات اليدوية واكتشاف الأخطاء وصولًا إلى إدارة استراتيجيات الاختبار وتحسين جودة المنتجات البرمجية.",

      junior: "Junior Software Tester",

      senior: "Senior Software Tester",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة النظرية والأدوات والتطبيقات العملية والمشكلات الشائعة ومهام العمل اليومية في مكان واحد.",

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

      crumb: "Information Technology / Software Testing",

      level: "ROLE PROFILE",

      title: "Software Tester",

      arabicTitle: "Software Quality & Testing Specialist",

      intro:
        "A professional resource library covering learning materials, technical references, testing tools, practical projects, troubleshooting guides, and daily responsibilities for software testing and quality assurance.",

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
        "Tests software applications and websites to ensure they meet specified requirements and function correctly before reaching end users. Designs test scenarios and test cases, performs manual and automated testing, documents defects, and collaborates with developers and quality teams to verify fixes and maintain product quality.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Software requirements analysis",

        "Test Plans, Test Cases, and Test Scenarios",

        "Manual Testing",

        "Bug Detection, Reporting, and Tracking",

        "Functional and Regression Testing",

        "User Interface and Usability Testing",

        "API Testing with Postman",

        "Database Testing using SQL",

        "Cross-Browser and Cross-Platform Testing",

        "Automation Testing Fundamentals",

        "Agile and Scrum Collaboration",

        "Test Documentation and Quality Reporting",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional testing tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering Software Testing, Quality Assurance, and Automation Testing.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Software Tester",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from manual test execution and bug detection to test strategy management and software quality improvement.",

      junior: "Junior Software Tester",

      senior: "Senior Software Tester",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines theoretical knowledge, professional tools, practical applications, troubleshooting guides, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Software Tester داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Software Tester] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-software-tester",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Software Tester] Failed to register profile.");

    return;
  }

  console.info("[Software Tester] Profile registered successfully.");
})();
