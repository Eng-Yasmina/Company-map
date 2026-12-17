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

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Paper-Based Test Checklists",
          year: 1950,
          url: "https://en.wikipedia.org/wiki/Software_testing",
          note: "قبل انتشار أدوات الاختبار، كان المختبرون يستخدمون قوائم ورقية للتحقق من وظائف الأنظمة والعمليات خطوة بخطوة، وتسجيل ما إذا كانت النتائج مطابقة للمتطلبات.",
        },
        {
          id: "before-2",
          title: "Manual Test Case Sheets",
          year: 1960,
          url: "https://en.wikipedia.org/wiki/Software_testing",
          note: "كتابة خطوات الاختبار والبيانات المستخدمة والنتائج المتوقعة يدويًا على أوراق، ثم تنفيذ كل سيناريو وتسجيل النتيجة الفعلية ومقارنتها بالمتوقعة.",
        },
        {
          id: "before-3",
          title: "Paper-Based Bug Reports",
          year: 1970,
          url: "https://en.wikipedia.org/wiki/Software_bug",
          note: "تسجيل الأخطاء في نماذج ورقية تتضمن وصف المشكلة وخطوات إعادة ظهورها والنتيجة المتوقعة والفعلية، ثم إرسالها إلى فريق التطوير لمراجعتها.",
        },
        {
          id: "before-4",
          title: "Manual Regression Testing Records",
          year: 1980,
          url: "https://en.wikipedia.org/wiki/Regression_testing",
          note: "الاحتفاظ بسجلات الاختبارات التي سبق تنفيذها وإعادة تشغيلها يدويًا بعد تعديل البرنامج، للتأكد من أن الإصلاحات والتحديثات لم تسبب أعطالًا في وظائف أخرى.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "MySQL",
          year: 1995,
          url: "https://www.mysql.com/",
          note: "التحقق من البيانات وتنفيذ SQL Queries ومراجعة صحة السجلات والعلاقات داخل قواعد البيانات أثناء اختبار التطبيقات.",
        },
        {
          id: "tool-2",
          title: "Apache JMeter",
          year: 1998,
          url: "https://jmeter.apache.org/",
          note: "تنفيذ اختبارات الأداء والأحمال وقياس استجابة التطبيقات والخدمات وواجهات APIs تحت مستويات مختلفة من ضغط المستخدمين.",
        },
        {
          id: "tool-3",
          title: "Selenium",
          year: 2004,
          url: "https://www.selenium.dev/",
          note: "أتمتة اختبارات المتصفحات والتحكم في عناصر صفحات الويب والتحقق من سلوك Web Applications باستخدام لغات برمجة متعددة.",
        },
        {
          id: "tool-4",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "إدارة مهام الاختبار وتسجيل الأخطاء ومتابعة دورة حياة العيوب، وربط Bug Reports بمتطلبات المشروع ومهام التطوير داخل فرق Agile.",
        },
        {
          id: "tool-5",
          title: "IntelliJ IDEA",
          year: 2001,
          url: "https://www.jetbrains.com/idea/",
          note: "تطوير اختبارات Java وإدارة مشاريع Automation Testing وتشغيل Debugging ومراجعة الكود المستخدم في الاختبارات.",
        },
        {
          id: "tool-6",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "اختبار قواعد البيانات العلائقية ومراجعة صحة البيانات والعلاقات والقيود وتنفيذ الاستعلامات للتحقق من نتائج العمليات.",
        },
        {
          id: "tool-7",
          title: "TestLink",
          year: 2003,
          url: "https://testlink.org/",
          note: "إدارة Test Cases وخطط الاختبار وربط حالات الاختبار بالمتطلبات ومتابعة نتائج التنفيذ والتغطية الاختبارية.",
        },
        {
          id: "tool-8",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات الأكواد والتعاون على مشاريع الاختبار والأتمتة، ومتابعة التغييرات التي قد تؤثر على نتائج الاختبارات.",
        },
        {
          id: "tool-9",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة مشاريع الاختبار ومشاركة Automation Scripts وإدارة Pull Requests والتعاون البرمجي ومراجعة تغييرات الاختبارات.",
        },
        {
          id: "tool-10",
          title: "PyCharm",
          year: 2010,
          url: "https://www.jetbrains.com/pycharm/",
          note: "كتابة اختبارات Python وإدارة مشاريع Test Automation وتشغيل Debugging والعمل مع أطر اختبار مثل Pytest.",
        },
        {
          id: "tool-11",
          title: "OWASP ZAP",
          year: 2010,
          url: "https://www.zaproxy.org/",
          note: "فحص أمان تطبيقات الويب واكتشاف بعض الثغرات والمشكلات الأمنية في بيئات مصرح باختبارها، مع إمكانية استخدامه في اختبارات الأمان الآلية.",
        },
        {
          id: "tool-12",
          title: "Appium",
          year: 2012,
          url: "https://appium.io/",
          note: "أتمتة اختبارات تطبيقات الموبايل على Android وiOS، والتحقق من تفاعل المستخدم مع الشاشات والعناصر والوظائف المختلفة.",
        },
        {
          id: "tool-13",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وإرسال Requests والتحقق من Responses وStatus Codes وHeaders، وإنشاء Collections وAutomated API Tests.",
        },
        {
          id: "tool-14",
          title: "Jenkins",
          year: 2011,
          url: "https://www.jenkins.io/",
          note: "أتمتة عمليات البناء والاختبار والنشر وتشغيل Test Suites ضمن CI/CD Pipelines، والتحقق من التغييرات قبل وصولها إلى بيئات الإنتاج.",
        },
        {
          id: "tool-15",
          title: "BrowserStack",
          year: 2011,
          url: "https://www.browserstack.com/",
          note: "اختبار المواقع والتطبيقات على متصفحات وأجهزة وأنظمة تشغيل مختلفة، والتحقق من Cross-Browser Compatibility دون الحاجة إلى امتلاك كل الأجهزة فعليًا.",
        },
        {
          id: "tool-16",
          title: "Chrome DevTools",
          year: 2011,
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص واجهات المواقع وطلبات الشبكة وأخطاء JavaScript وConsole Logs وأداء الصفحات، لتحديد أسباب المشكلات أثناء الاختبار.",
        },
        {
          id: "tool-17",
          title: "Swagger UI",
          year: 2011,
          url: "https://swagger.io/tools/swagger-ui/",
          note: "استكشاف API Documentation وتجربة Requests ومراجعة استجابات الخدمات والتحقق من توافق التنفيذ مع OpenAPI Specification.",
        },
        {
          id: "tool-18",
          title: "Charles Proxy",
          year: 2002,
          url: "https://www.charlesproxy.com/",
          note: "فحص وتحليل حركة الشبكة وطلبات HTTP وHTTPS أثناء اختبار التطبيقات، ومراجعة البيانات المتبادلة بين التطبيق والخادم.",
        },
        {
          id: "tool-19",
          title: "Fiddler",
          year: 2003,
          url: "https://www.telerik.com/fiddler",
          note: "مراقبة وتحليل Requests وResponses الخاصة بـHTTP وHTTPS، واكتشاف مشكلات الاتصال والتكامل بين الواجهات والخدمات.",
        },
        {
          id: "tool-20",
          title: "Cypress",
          year: 2015,
          url: "https://www.cypress.io/",
          note: "تنفيذ اختبارات End-to-End وComponent Testing لتطبيقات الويب باستخدام JavaScript وTypeScript، مع أدوات لمراقبة الاختبارات وتصحيح الأخطاء.",
        },
        {
          id: "tool-21",
          title: "TestRail",
          year: 2015,
          url: "https://www.testrail.com/",
          note: "إدارة Test Cases وخطط الاختبار وتنفيذ الاختبارات ومتابعة نتائجها، وقياس Test Coverage وتنظيم دورات الاختبار.",
        },
        {
          id: "tool-22",
          title: "Zephyr",
          year: 2008,
          url: "https://www.smartbear.com/test-management/zephyr/",
          note: "إدارة الاختبارات وحالات الاختبار وخطط التنفيذ وربط نتائج الاختبار بمهام Jira ومتطلبات المشروع.",
        },
        {
          id: "tool-23",
          title: "LambdaTest",
          year: 2018,
          url: "https://www.lambdatest.com/",
          note: "اختبار توافق المواقع عبر المتصفحات والأجهزة المختلفة، وتشغيل اختبارات Automation على بيئات سحابية متعددة.",
        },
        {
          id: "tool-24",
          title: "Grafana k6",
          year: 2017,
          url: "https://grafana.com/docs/k6/latest/",
          note: "كتابة وتنفيذ اختبارات Load Testing وPerformance Testing باستخدام JavaScript، وقياس قدرة الخدمات وواجهات APIs على تحمل الأحمال.",
        },
        {
          id: "tool-25",
          title: "Allure Report",
          year: 2015,
          url: "https://allurereport.org/",
          note: "إنشاء تقارير مرئية لنتائج الاختبارات الآلية، وعرض حالات النجاح والفشل وبيانات التنفيذ لمساعدة الفريق في تحليل جودة الاختبارات.",
        },
        {
          id: "tool-26",
          title: "ReportPortal",
          year: 2016,
          url: "https://reportportal.io/",
          note: "تجميع نتائج الاختبارات وتحليل التقارير ومتابعة جودة عمليات Automation Testing، مع المساعدة في تصنيف حالات الفشل المتكررة.",
        },
        {
          id: "tool-27",
          title: "Accessibility Insights",
          year: 2018,
          url: "https://accessibilityinsights.io/",
          note: "اكتشاف مشكلات إمكانية الوصول ومراجعة توافق واجهات المستخدم مع إرشادات Accessibility، باستخدام فحوصات آلية واختبارات يدوية.",
        },
        {
          id: "tool-28",
          title: "WAVE Accessibility",
          year: 2001,
          url: "https://wave.webaim.org/",
          note: "فحص إمكانية الوصول إلى صفحات الويب واكتشاف مشكلات مثل نقص النصوص البديلة ومشكلات العناوين والتباين وبعض أخطاء بنية الصفحة.",
        },
        {
          id: "tool-29",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "كتابة Scripts الاختبار وتطوير مشاريع Automation Testing باستخدام Extensions وDebugging ودعم لغات مثل JavaScript وPython.",
        },
        {
          id: "tool-30",
          title: "Playwright",
          year: 2020,
          url: "https://playwright.dev/",
          note: "أتمتة اختبارات الويب عبر Chromium وFirefox وWebKit، وتنفيذ End-to-End Tests والتحقق من سلوك الصفحات والـ APIs والتعامل مع الاختبارات المتوازية.",
        },
        {
          id: "tool-31",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "رسم User Flows وMind Maps وتخطيط سيناريوهات الاختبار وتحليل مسارات المستخدم والتعاون بين فرق QA وProduct وDevelopment.",
        },
        {
          id: "tool-32",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم وثائق الاختبار وتوثيق Test Cases وملاحظات المشروع ونتائج الاختبارات والمعرفة الفنية للفريق.",
        },
        {
          id: "tool-33",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق متطلبات الاختبار وإجراءات الجودة والمعرفة الفنية للفريق، وإنشاء صفحات مشتركة لخطط الاختبار وتقارير العيوب.",
        },
        {
          id: "tool-34",
          title: "Test Automation University",
          year: 2018,
          url: "https://testautomationu.applitools.com/",
          note: "منصة تعليمية لتعلم أدوات وتقنيات وأطر أتمتة الاختبارات، من أساسيات الاختبار إلى Automation Frameworks المتقدمة.",
        },
        {
          id: "tool-35",
          title: "ISTQB",
          year: 2002,
          url: "https://www.istqb.org/",
          note: "مراجعة المناهج الرسمية والشهادات المهنية في مجال Software Testing، والتعرف على مفاهيم Test Design وTest Management وSoftware Quality.",
        },
        {
          id: "tool-36",
          title: "ReqView",
          year: 2014,
          url: "https://www.reqview.com/",
          note: "إدارة متطلبات المشاريع وربطها بحالات الاختبار ومتابعة Requirements Traceability وقياس مدى تغطية المتطلبات بالاختبارات.",
        },
        {
          id: "tool-37",
          title: "Burp Suite",
          year: 2003,
          url: "https://portswigger.net/burp",
          note: "منصة لاختبار أمان تطبيقات الويب وتحليل حركة HTTP وHTTPS واكتشاف المشكلات الأمنية ضمن نطاقات اختبار مصرح بها.",
        },
        {
          id: "tool-38",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "إدارة قواعد البيانات وتنفيذ SQL Queries وفحص البيانات والتحقق من صحة النتائج بعد تنفيذ العمليات داخل التطبيق.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحويل المتطلبات إلى Test Scenarios وTest Cases، واقتراح Edge Cases وNegative Testing، وكتابة Bug Reports وAutomation Scripts وتحليل أسباب فشل الاختبارات. يجب مراجعة السيناريوهات والنتائج قبل اعتمادها.",
        },
        {
          id: "ai-2",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعدة QA Automation Engineer في كتابة Test Scripts باستخدام Playwright وSelenium وCypress، واقتراح Unit Tests وAPI Tests وشرح أخطاء الكود داخل بيئة التطوير.",
        },
        {
          id: "ai-3",
          title: "Applitools Eyes",
          year: 2015,
          url: "https://applitools.com/platform/eyes/",
          note: "استخدام Visual AI لمقارنة واجهات التطبيق واكتشاف الاختلافات البصرية مثل تغير أماكن العناصر والألوان والتنسيقات، مع تقليل الإنذارات الناتجة عن الاختلافات غير المؤثرة.",
        },
        {
          id: "ai-4",
          title: "Tricentis Testim",
          year: 2016,
          url: "https://www.tricentis.com/products/automate-continuous-testing-tosca/testim",
          note: "إنشاء اختبارات Web وMobile باستخدام Smart Locators وتقنيات AI للمساعدة في الحفاظ على استقرار الاختبارات عند تغير واجهات المستخدم، وتحليل نتائج التنفيذ.",
        },
        {
          id: "ai-5",
          title: "Katalon Studio",
          year: 2016,
          url: "https://katalon.com/",
          note: "منصة Automation Testing تدعم إنشاء وتشغيل اختبارات Web وAPI وMobile وDesktop، مع إمكانيات AI-assisted test generation وتحليل نتائج الاختبار عبر أدواتها المدعومة.",
        },
        {
          id: "ai-6",
          title: "mabl",
          year: 2017,
          url: "https://www.mabl.com/",
          note: "منصة AI-Native Test Automation لإنشاء وتشغيل اختبارات Web وAPI وMobile، وتحليل حالات الفشل والمساعدة في صيانة الاختبارات عند تغير التطبيق.",
        },
        {
          id: "ai-7",
          title: "Functionize",
          year: 2014,
          url: "https://www.functionize.com/",
          note: "استخدام AI في إنشاء اختبارات التطبيقات وتنفيذها وصيانتها، مع دعم Natural Language Testing وSmart Locators لتقليل مجهود تحديث الاختبارات عند تغير الواجهات.",
        },
        {
          id: "ai-8",
          title: "testRigor",
          year: 2019,
          url: "https://testrigor.com/",
          note: "إنشاء اختبارات End-to-End باستخدام أوامر باللغة الطبيعية بدل كتابة تفاصيل برمجية كثيرة، والتحقق من سلوك التطبيق من منظور المستخدم.",
        },
        {
          id: "ai-9",
          title: "Applitools Autonomous",
          year: 2024,
          url: "https://applitools.com/",
          note: "الاستفادة من قدرات AI في إنشاء اختبارات الواجهات وتحليلها وتوسيع تغطية Visual Testing، مع استخدام Visual AI للتحقق من صحة المظهر والسلوك المرئي.",
        },
        {
          id: "ai-10",
          title: "LambdaTest KaneAI (TestMu AI)",
          year: 2024,
          url: "https://www.testmu.ai/kaneai/",
          note: "استخدام AI Agent لإنشاء اختبارات Web وMobile وAPI من تعليمات باللغة الطبيعية، وتحويل السيناريوهات إلى خطوات قابلة للتنفيذ مع دعم تصدير الاختبارات إلى أطر Automation مختلفة.",
        },
        {
          id: "ai-11",
          title: "Momentic",
          year: 2023,
          url: "https://momentic.ai/",
          note: "إنشاء اختبارات End-to-End باستخدام وصف باللغة الطبيعية وAI-powered Locators، والتحقق من مسارات المستخدم وتقليل الاعتماد على Selectors التقليدية الهشة.",
        },
        {
          id: "ai-12",
          title: "Qodo",
          year: 2023,
          url: "https://www.qodo.ai/",
          note: "مساعدة المطورين وفرق QA في إنشاء Unit Tests وتحسين Test Coverage ومراجعة الكود واكتشاف بعض المشكلات قبل دمج التغييرات في المشروع.",
        },
        {
          id: "ai-13",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل المتطلبات والوثائق وسجلات الأخطاء، واقتراح Test Cases وEdge Cases وكتابة Scripts للاختبارات الآلية وشرح أسباب فشل السيناريوهات.",
        },
        {
          id: "ai-14",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل ملفات المشروع ومتطلبات الاختبار وكتابة Test Plans وTest Cases، ومراجعة Automation Code وتحليل Logs واقتراح سيناريوهات لم يتم تغطيتها.",
        },
        {
          id: "ai-15",
          title: "Katalon StudioAssist",
          year: 2024,
          url: "https://katalon.com/",
          note: "استخدام إمكانيات AI داخل بيئة Katalon للمساعدة في إنشاء الاختبارات وفهمها وتحسينها، وتسريع كتابة Test Scripts وتقليل العمل اليدوي في Automation Testing.",
        },
        {
          id: "ai-16",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "تحليل Codebase وكتابة وتعديل Automation Scripts واختبارات API وUI، وتشغيل الاختبارات ومراجعة التغييرات عبر ملفات المشروع باستخدام AI Coding Agent.",
        },
        {
          id: "ai-17",
          title: "GitHub Copilot Coding Agent",
          year: 2025,
          url: "https://github.com/features/copilot",
          note: "تنفيذ مهام برمجية من خلال Issues وPull Requests، مثل إضافة اختبارات أو تعديل Test Scripts وإصلاح بعض حالات الفشل، مع مراجعة النتائج قبل الدمج.",
        },
        {
          id: "ai-18",
          title: "Playwright Test Agents",
          year: 2025,
          url: "https://playwright.dev/docs/test-agents",
          note: "مجموعة Agents مخصصة للاختبار تشمل Planner لتحليل التطبيق وإنشاء خطة اختبار، وGenerator لتوليد الاختبارات، وHealer للمساعدة في إصلاح الاختبارات التي تفشل بسبب تغيرات التطبيق.",
        },
        {
          id: "ai-19",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "تحليل مشروع الاختبارات من خلال Terminal، وإنشاء وتعديل Test Suites وتشغيل Playwright أو Pytest أو غيرها من الأدوات، وفحص Logs ومحاولة إصلاح الاختبارات المتأثرة بالتغييرات.",
        },
        {
          id: "ai-20",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "تنفيذ مهام QA داخل مستودعات الكود مثل كتابة الاختبارات وإصلاح Bugs وتشغيل Test Suites وتحليل نتائج التنفيذ، مع مراجعة التعديلات والتأكد من عدم إضعاف الاختبارات.",
        },
        {
          id: "ai-21",
          title: "Kiro",
          year: 2025,
          url: "https://kiro.dev/",
          note: "استخدام Spec-Driven Development لتحويل متطلبات التطبيق إلى Specifications وDesign Documents وImplementation Tasks، والاستفادة منها في بناء Test Scenarios مرتبطة بالمتطلبات.",
        },
        {
          id: "ai-22",
          title: "mabl Agents",
          year: 2025,
          url: "https://www.mabl.com/",
          note: "استخدام قدرات Agentic Testing للمساعدة في إنشاء الاختبارات وتنفيذها وتحليل نتائجها وصيانتها، مع دعم توسيع الاختبارات عبر واجهات المستخدم وواجهات APIs.",
        },
        {
          id: "ai-23",
          title: "Stagehand",
          year: 2025,
          url: "https://www.stagehand.dev/",
          note: "إطار عمل Browser Automation يعتمد على AI للتعامل مع صفحات الويب باستخدام أوامر مثل Observe وAct وExtract، ويمكن استخدامه لبناء سيناريوهات اختبار تعتمد على فهم عناصر الصفحة.",
        },
        {
          id: "ai-24",
          title: "Shiplight",
          year: 2026,
          url: "https://shiplight.ai/",
          note: "أداة للتحقق من تطبيقات الويب باستخدام AI Agents ضمن دورة التطوير، والمساعدة في اكتشاف مشكلات واجهات المستخدم وسلوك التطبيق بعد التغييرات البرمجية.",
        },
        {
          id: "ai-25",
          title:
            "Oracle Agentic Testing and Lifecycle Automation Suite (ATLAS)",
          year: 2026,
          url: "https://github.com/oracle/fusion-ai-studio",
          note: "استخدام Agents لتوليد وتشغيل Test Cases والتحقق من مسارات العمل وسلوك مكونات التطبيقات، وإنتاج تقارير تساعد في اكتشاف المشكلات بعد تعديل تطبيقات وWorkflows مبنية باستخدام Oracle AI Agent Studio.",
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

      aiAssisted: {
        research: {
          title: "AI-Assisted Testing Research",
          description:
            "استخدام AI لفهم متطلبات المنتج والبحث عن سيناريوهات الاختبار وتقنيات QA والأدوات المناسبة لاكتشاف العيوب مبكرًا.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Testing Scenarios",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتحليل User Stories وAcceptance Criteria واقتراح Test Scenarios تشمل Positive Testing وNegative Testing وBoundary Value Analysis وEdge Cases. يراجع السيناريوهات مقابل متطلبات المنتج ويتأكد من عدم إضافة سلوك غير مطلوب.",
            },
            {
              id: "ai-research-2",
              title: "Research Software Testing Techniques",
              url: "https://www.istqb.org/",
              note: "يستخدم Claude أو ChatGPT للبحث عن تقنيات الاختبار المناسبة لكل وظيفة، مثل Equivalence Partitioning وDecision Table Testing وState Transition Testing وExploratory Testing. يرجع إلى ISTQB للتحقق من المفاهيم واختيار التقنية المناسبة لطبيعة الوظيفة.",
            },
            {
              id: "ai-research-3",
              title: "Research Application Compatibility",
              url: "https://www.browserstack.com/",
              note: "يستخدم AI للمساعدة في تحديد المتصفحات وأنظمة التشغيل وأحجام الشاشات التي يجب تغطيتها في الاختبارات. يستعين بـ BrowserStack لمعرفة بيئات الاختبار المتاحة وتجهيز Compatibility Matrix بناءً على جمهور التطبيق ومتطلبات المشروع.",
            },
            {
              id: "ai-research-4",
              title: "Research API Testing Scenarios",
              url: "https://learning.postman.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل API Documentation واقتراح سيناريوهات لاختبار Status Codes وRequest Parameters وResponse Schemas وAuthentication وAuthorization وError Handling. يتحقق من السيناريوهات باستخدام OpenAPI Specification ومتطلبات الـ Backend.",
            },
            {
              id: "ai-research-5",
              title: "Research Security Testing Scenarios",
              url: "https://owasp.org/www-project-web-security-testing-guide/",
              note: "يستخدم AI للمساعدة في تحديد سيناريوهات اختبار الأمان مثل Broken Access Control وInput Validation وSession Management وAuthentication Issues. يرجع إلى OWASP Web Security Testing Guide لتحديد الاختبارات المناسبة، وينفذها فقط داخل بيئات مصرح باختبارها.",
            },
            {
              id: "ai-research-6",
              title: "Research Performance Testing Requirements",
              url: "https://grafana.com/docs/k6/latest/",
              note: "يستخدم ChatGPT لتحويل متطلبات الأداء إلى سيناريوهات Load Testing وStress Testing وSpike Testing. يحدد المستخدمين الافتراضيين ومعدلات الطلبات وResponse Time Targets، ثم يراجع القيم مع الفريق بناءً على الاستخدام المتوقع للنظام.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Testing Analysis",
          description:
            "استخدام AI لتحليل نتائج الاختبارات والـ Bugs والـ Test Coverage ومقارنة النتائج الفعلية بالمتوقعة لتحديد أسباب المشكلات.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Requirements and Test Coverage",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم ChatGPT لتحليل User Stories وربط كل Acceptance Criterion بحالات الاختبار المقابلة له. ينشئ Requirements Traceability Matrix ويساعد في اكتشاف المتطلبات التي لا تغطيها الاختبارات، ثم يراجعها مقابل Test Cases المسجلة في Jira أو Test Management Tool.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Application Test Failures",
              url: "https://playwright.dev/docs/test-reporters",
              note: "يستخدم Claude أو ChatGPT لتحليل Playwright Test Reports وError Messages وStack Traces وScreenshots. يصنف حالات الفشل إلى Application Bug أو Test Script Issue أو Environment Issue أو Timing Problem، ثم يتحقق من السبب بإعادة تنفيذ الاختبار.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze API Responses",
              url: "https://learning.postman.com/",
              note: "يستخدم AI لمقارنة API Responses بالـ Expected Results وتحليل Status Codes وResponse Body وHeaders وSchema Validation. يساعد في اكتشاف اختلافات البيانات ومشكلات Authentication وError Handling، ويتأكد من النتائج باستخدام Assertions واختبارات Postman.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Bug Patterns",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم ChatGPT لتحليل سجل Bugs في Jira وتصنيف المشكلات حسب Feature وSeverity وPriority وسبب التكرار. يبحث عن أنماط مثل تكرار أخطاء Authentication أو Checkout أو Database Validation، ويساعد في تحديد المناطق التي تحتاج إلى Regression Testing إضافي.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Visual UI Differences",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Visual AI لمقارنة Screenshots بين النسخة الحالية والنسخة المرجعية واكتشاف الاختلافات البصرية في Layout وTypography وSpacing وComponents. يراجع الاختلافات لتحديد ما إذا كانت Visual Regression Bug أم تغييرًا مقصودًا في التصميم.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Performance Test Results",
              url: "https://grafana.com/docs/k6/latest/",
              note: "يستخدم ChatGPT لتحليل تقارير k6 التي تحتوي على Response Time وThroughput وError Rate وPercentiles مثل P95 وP99. يربط النتائج بالـ Performance Thresholds ويحدد السيناريوهات التي تحتاج إلى تحقيق إضافي مع فريق التطوير.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyze QA Quality Metrics",
              url: "https://www.testrail.com/",
              note: "يستخدم AI لتحليل Test Pass Rate وTest Coverage وDefect Density وDefect Leakage وRegression Failure Rate. يحول البيانات إلى ملخصات تساعد Senior Tester أو QA Lead في تحديد اتجاه جودة المنتج والمناطق التي تحتاج إلى تحسين.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Testing Production",
          description:
            "استخدام AI لإنتاج Test Cases وTest Data وBug Reports وTest Scripts وتقارير الجودة مع مراجعة النتائج قبل اعتمادها.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Detailed Test Cases",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتحويل User Stories إلى Test Cases منظمة تشمل Test ID وPreconditions وTest Steps وTest Data وExpected Results. ينشئ حالات Positive وNegative وBoundary Testing، ثم يراجعها ويتأكد من ارتباط كل حالة بمتطلب واضح.",
            },
            {
              id: "ai-production-2",
              title: "Generate Test Data",
              url: "https://www.mockaroo.com/",
              note: "يستخدم Mockaroo لإنشاء بيانات اختبار متنوعة، ويستعين بـ ChatGPT لتحديد الحالات المطلوبة مثل بيانات صحيحة وغير صحيحة وقيم فارغة وحدود الإدخال والتكرار. يتأكد من أن البيانات لا تحتوي على معلومات شخصية حقيقية أو حساسة.",
            },
            {
              id: "ai-production-3",
              title: "Write Detailed Bug Reports",
              url: "https://www.atlassian.com/software/jira",
              note: "يستخدم ChatGPT لتحويل ملاحظات الاختبار وScreenshots وLogs إلى Bug Reports واضحة تشمل Summary وEnvironment وSteps to Reproduce وExpected Result وActual Result. يراجع التقرير ويتأكد من إمكانية إعادة إنتاج المشكلة قبل تسجيلها على Jira.",
            },
            {
              id: "ai-production-4",
              title: "Generate UI Automation Scripts",
              url: "https://playwright.dev/",
              note: "يستخدم GitHub Copilot أو Cursor للمساعدة في تحويل Test Cases إلى Playwright Scripts باستخدام Locators وAssertions وTest Fixtures. يراجع الكود ويتأكد من ثبات Locators وعدم الاعتماد على Delays عشوائية، ثم يشغل الاختبارات على بيئة الاختبار.",
            },
            {
              id: "ai-production-5",
              title: "Generate API Test Scripts",
              url: "https://learning.postman.com/",
              note: "يستخدم ChatGPT أو GitHub Copilot لإنشاء Postman Tests تتحقق من Status Codes وResponse Schema وRequired Fields وBusiness Rules. يراجع Assertions ويشغل Collection على بيئات مختلفة باستخدام Postman Environments.",
            },
            {
              id: "ai-production-6",
              title: "Generate SQL Validation Queries",
              url: "https://www.postgresql.org/docs/",
              note: "يستخدم ChatGPT للمساعدة في كتابة SQL Queries للتحقق من صحة البيانات بعد تنفيذ العمليات داخل التطبيق، مثل إنشاء الحسابات والطلبات والمدفوعات. يراجع الاستعلامات ويتأكد من مطابقتها لهيكل قاعدة البيانات، ولا ينفذ أي عمليات تعديل أو حذف على بيانات الإنتاج.",
            },
            {
              id: "ai-production-7",
              title: "Prepare Test Execution Reports",
              url: "https://www.testrail.com/",
              note: "يستخدم AI لتجميع نتائج الاختبارات وتحويلها إلى تقرير يشمل Passed وFailed وBlocked وUntested وحالة Bugs المفتوحة. يراجع الأرقام مقابل نتائج Test Runs الفعلية قبل مشاركة التقرير مع فريق التطوير وProduct Owner.",
            },
            {
              id: "ai-production-8",
              title: "Create Regression Test Suites",
              url: "https://playwright.dev/docs/test-assertions",
              note: "يستخدم Claude أو ChatGPT لتحليل الوظائف التي تأثرت بالتعديلات واقتراح Regression Test Cases مناسبة. يحول الحالات المستقرة إلى Automated Tests باستخدام Playwright أو أدوات المشروع، ويتأكد من أن الاختبارات تغطي الوظائف الأساسية دون تكرار غير ضروري.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Testing Automation",
          description:
            "ربط أدوات الاختبار والأتمتة وAI مع CI/CD وTest Management Systems لتقليل العمل اليدوي وتسريع اكتشاف المشكلات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Test Execution in CI/CD",
              url: "https://docs.github.com/en/actions",
              note: "يستخدم GitHub Actions لتشغيل Automated Tests تلقائيًا عند فتح Pull Request أو دمج تغييرات جديدة. يضيف AI للمساعدة في تفسير نتائج الاختبارات الفاشلة وتلخيص أسبابها، مع منع دمج التغييرات التي تخالف Quality Gates المعتمدة.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Browser Testing",
              url: "https://www.browserstack.com/",
              note: "يربط Playwright مع BrowserStack لتشغيل الاختبارات على متصفحات وأنظمة تشغيل وأجهزة مختلفة. يستخدم AI في تحليل نتائج الاختبارات وScreenshots عند توفر المزايا المناسبة، ويتابع Compatibility Issues التي قد لا تظهر في بيئة التطوير المحلية.",
            },
            {
              id: "ai-automation-3",
              title: "Automate API Regression Testing",
              url: "https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/",
              note: "يستخدم Postman Collections وNewman لتشغيل API Tests تلقائيًا داخل CI/CD Pipeline. يربط النتائج مع AI لتلخيص حالات الفشل واكتشاف الأنماط المتكررة، ويتأكد من تنفيذ Assertions على البيانات والاستجابات الفعلية.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Visual Regression Testing",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Visual AI لمقارنة واجهات التطبيق تلقائيًا بعد كل تحديث، واكتشاف التغييرات غير المقصودة في التصميم. يحدد Baselines المعتمدة ويتعامل مع الاختلافات الديناميكية، مع مراجعة النتائج قبل قبول تحديث الصور المرجعية.",
            },
            {
              id: "ai-automation-5",
              title: "Automate No-Code Test Execution",
              url: "https://www.mabl.com/",
              note: "يستخدم mabl لبناء وتشغيل End-to-End Tests باستخدام منصة Low-Code مدعومة بقدرات AI، ومتابعة نتائج الاختبارات واكتشاف بعض مشكلات تغيّر الواجهات والـ Flaky Tests. يراجع الاختبارات الناتجة ويتأكد من أنها تغطي Business Scenarios المطلوبة.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Test Management Workflows",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط Jira مع TestRail أو أدوات الاختبار وإرسال نتائج التنفيذ إلى الفريق. يمكن إضافة AI لتصنيف Bug Reports وتلخيص Test Failures وإنشاء إشعارات عند ظهور أخطاء حرجة، مع مراجعة البيانات قبل إنشاء أو تحديث سجلات العمل.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Performance Testing",
              url: "https://grafana.com/docs/k6/latest/",
              note: "يستخدم k6 مع GitHub Actions لتشغيل Performance Tests بشكل دوري أو عند تجهيز إصدار جديد. يرسل النتائج إلى Grafana لتحليل Response Time وThroughput وError Rate، ويستخدم AI للمساعدة في تفسير الانحرافات عن Performance Thresholds.",
            },
            {
              id: "ai-automation-8",
              title: "Automate QA Reporting",
              url: "https://www.testrail.com/",
              note: "يربط Test Management Tools مع Jira وn8n لإنشاء تقارير دورية عن Test Execution وOpen Defects وRegression Results. يستخدم AI لتحويل البيانات إلى ملخص واضح يبرز المخاطر والمشكلات المتكررة والاختبارات التي تحتاج إلى إعادة تنفيذ.",
            },
          ],
        },

        appBuilder: {
          title: "AI Testing Platform Builders",
          description:
            "استخدام منصات AI وLow-Code لبناء وتشغيل اختبارات الويب والموبايل والـ APIs والاختبارات البصرية والأداء، دون الحاجة إلى كتابة كل Test Script يدويًا.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build AI-Powered End-to-End Tests",
              url: "https://www.mabl.com/",
              note: "يستخدم mabl لبناء End-to-End Tests لرحلات المستخدم مثل Registration وLogin وCheckout وAccount Management. يستفيد من إمكانيات AI وLow-Code في إنشاء الاختبارات وصيانتها، ويتحقق من النتائج باستخدام Assertions وBusiness Rules.",
            },
            {
              id: "ai-builder-2",
              title: "Build Natural Language Test Cases",
              url: "https://testrigor.com/",
              note: "يستخدم testRigor لتحويل أوصاف الاختبار المكتوبة بلغة طبيعية إلى Automated Tests على الويب والموبايل والـ APIs حسب الإمكانيات المدعومة. ينشئ سيناريوهات من منظور المستخدم ويختبرها على بيئة فعلية للتأكد من مطابقة التنفيذ للمتطلبات.",
            },
            {
              id: "ai-builder-3",
              title: "Build AI-Assisted UI Automation",
              url: "https://www.tricentis.com/products/testim",
              note: "يستخدم Tricentis Testim لبناء UI Tests مدعومة بقدرات AI تساعد في إنشاء الاختبارات والتعامل مع تغييرات عناصر الواجهة. ينشئ اختبارات للوظائف المتكررة ويراجع Locators وAssertions لتقليل حالات فشل الاختبارات الناتجة عن تغيّر الواجهة.",
            },
            {
              id: "ai-builder-4",
              title: "Build Intelligent Test Automation",
              url: "https://www.functionize.com/",
              note: "يستخدم Functionize لبناء Automated Tests باستخدام تقنيات AI وNatural Language Processing، وتشغيل سيناريوهات اختبار الواجهات وتحليل النتائج. يراجع الاختبارات المولدة ويتأكد من تغطيتها للـ Acceptance Criteria والـ Business Logic.",
            },
            {
              id: "ai-builder-5",
              title: "Build AI-Powered Visual Tests",
              url: "https://applitools.com/",
              note: "يستخدم Applitools لإنشاء Visual Tests تقارن شكل التطبيق بالتصميم أو Baseline معتمد باستخدام Visual AI. يختبر الصفحات على أحجام شاشات ومتصفحات مختلفة، ويحدد الاختلافات المهمة دون اعتبار كل اختلاف بصري Bug تلقائيًا.",
            },
            {
              id: "ai-builder-6",
              title: "Build Cross-Browser Testing Suites",
              url: "https://www.browserstack.com/",
              note: "يستخدم BrowserStack لبناء وتشغيل Test Suites على مجموعة واسعة من المتصفحات والأجهزة وأنظمة التشغيل. يربط الاختبارات مع Playwright أو Selenium ويتابع نتائج التوافق وScreenshots وLogs من بيئات الاختبار المختلفة.",
            },
            {
              id: "ai-builder-7",
              title: "Build API Testing Collections",
              url: "https://www.postman.com/",
              note: "يستخدم Postman لبناء Collections تختبر REST APIs وAuthentication وRequest Validation وResponse Schemas وError Handling. يستعين بـ AI للمساعدة في إنشاء Requests وTest Scripts، ثم يراجع Assertions ويشغل الاختبارات باستخدام Collection Runner أو Newman.",
            },
            {
              id: "ai-builder-8",
              title: "Build Automated Mobile Testing",
              url: "https://www.katalon.com/",
              note: "يستخدم Katalon لبناء Automated Tests لتطبيقات الويب والموبايل والـ APIs من خلال بيئة Low-Code تدعم إنشاء وإدارة الاختبارات. يجهز سيناريوهات مثل Login وNavigation وForm Validation، ويتحقق من تنفيذها على الأجهزة والبيئات المستهدفة.",
            },
            {
              id: "ai-builder-9",
              title: "Build Modern Web App Tests",
              url: "https://momentic.ai/",
              note: "يستخدم Momentic لبناء اختبارات للويب باستخدام AI-assisted testing وNatural Language Workflows حسب الخصائص المتاحة في المنصة. ينشئ سيناريوهات المستخدم ويتابع تغيرات الواجهة، ثم يراجع النتائج للتأكد من عدم قبول سلوك خاطئ باعتباره نجاحًا.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent - Software Testing Execution",
          description:
            "توكيل AI Coding Agent بتنفيذ مهام اختبار متعددة الخطوات من خلال فحص الكود وتشغيل الاختبارات وتحليل النتائج وإعداد التقارير باستخدام صلاحيات محددة.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Analyze Application and Testing Requirements",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستخدم Claude Code لفحص Repository المشروع وقراءة Test Files وConfiguration وAPI Specifications. يحدد بنية التطبيق والوظائف الأساسية والاختبارات الموجودة، ثم ينشئ خطة اختبار توضح المناطق التي تحتاج إلى تغطية إضافية.",
            },
            {
              id: "ai-agent-single-2",
              title: "Create and Execute Automated Test Suites",
              url: "https://playwright.dev/",
              note: "يكلف Claude Code أو Cursor Agent بإنشاء Playwright Tests لسيناريوهات المستخدم، مثل تسجيل الحساب وإتمام الطلب وإدارة الملف الشخصي. يشغل الاختبارات ويحلل النتائج ويعدل الاختبارات عند وجود أخطاء في الكود، مع التأكد من عدم تغيير Expected Behavior لمجرد جعل الاختبار ينجح.",
            },
            {
              id: "ai-agent-single-3",
              title: "Investigate Application Bugs",
              url: "https://www.cursor.com/",
              note: "يمنح Cursor Agent صلاحية قراءة ملفات المشروع وLogs وتشغيل الاختبارات لإعادة إنتاج Bug محدد. يبحث عن السبب المحتمل داخل الكود ويقارن السلوك الفعلي بالمتوقع، ثم يقدم خطوات إعادة الإنتاج وملفات الكود المتأثرة قبل اقتراح الإصلاح.",
            },
            {
              id: "ai-agent-single-4",
              title: "Generate API Test Automation",
              url: "https://learning.postman.com/",
              note: "يكلف AI Agent بتحليل OpenAPI Specification وإنشاء API Tests تغطي Endpoints وAuthentication وValidation وError Responses. يشغل الاختبارات على Test Environment ويتحقق من Status Codes وResponse Schemas والبيانات المعادة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Perform Regression Testing",
              url: "https://playwright.dev/docs/test-retries",
              note: "يحلل AI Agent الملفات التي تغيرت في Pull Request ويحدد الوظائف المرتبطة بها والاختبارات التي يجب إعادة تشغيلها. ينفذ Regression Test Suite ويجمع حالات الفشل ويصنفها، مع التمييز بين Flaky Tests والأخطاء الحقيقية.",
            },
            {
              id: "ai-agent-single-6",
              title: "Investigate Failed CI/CD Tests",
              url: "https://docs.github.com/en/actions",
              note: "يقرأ Agent نتائج GitHub Actions وTest Reports وStack Traces عند فشل Pipeline. يحلل المرحلة التي حدث فيها الفشل ويحدد ما إذا كانت المشكلة في Application Code أو Test Code أو Test Environment، ثم يقترح خطوات المعالجة دون تجاوز Quality Gates.",
            },
            {
              id: "ai-agent-single-7",
              title: "Prepare Release Quality Report",
              url: "https://www.testrail.com/",
              note: "يجمع Agent نتائج Test Runs والـ Open Bugs والاختبارات الفاشلة والاختبارات غير المنفذة، ثم ينشئ Release Testing Report يوضح حالة الجودة والمخاطر المتبقية. يعرض التقرير على Senior Tester أو QA Lead لاتخاذ قرار الإصدار.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Software Testing Team",
          description:
            "فريق من AI Agents يتعاون على فهم المتطلبات وتحليل المخاطر وإنشاء الاختبارات وتنفيذها ومراجعة النتائج، مع وجود Supervisor Agent مسؤول عن تنسيق المراحل وتجميع التقارير.",
          agents: {
            researchAgent: {
              title: "Testing Research Agent",
              description:
                "مسؤول عن فهم متطلبات المنتج والبحث عن سيناريوهات الاختبار وتقنيات QA المناسبة.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research Functional Testing Scenarios",
                  url: "https://chatgpt.com/",
                  note: "يستقبل User Stories وAcceptance Criteria ويستخدم ChatGPT لاقتراح Functional Test Scenarios تشمل Positive وNegative وBoundary Cases. يربط كل سيناريو بمتطلب واضح ويحدد النقاط التي تحتاج إلى توضيح من Product Owner.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Testing Techniques and Coverage",
                  url: "https://www.istqb.org/",
                  note: "يبحث عن تقنيات الاختبار المناسبة لكل وظيفة، مثل Equivalence Partitioning وDecision Tables وState Transition Testing وExploratory Testing. يقدم شرحًا للتقنيات المقترحة ومتى تستخدم، مع الرجوع إلى ISTQB والمراجع المعتمدة.",
                },
                {
                  id: "multi-research-3",
                  title: "Research API and Security Testing",
                  url: "https://owasp.org/www-project-web-security-testing-guide/",
                  note: "يجمع متطلبات API Testing وSecurity Testing ويبحث عن السيناريوهات المرتبطة بـ Authentication وAuthorization وInput Validation وData Exposure. يجهز قائمة بالمخاطر والاختبارات المقترحة ويرسلها إلى Analysis Agent.",
                },
              ],
            },

            analysisAgent: {
              title: "Testing Analysis Agent",
              description:
                "مسؤول عن تحليل المتطلبات والـ Test Coverage ونتائج الاختبارات وتحديد المخاطر والأولويات.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Requirements Coverage",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يستقبل المتطلبات وسيناريوهات Research Agent ويربطها بحالات الاختبار المقترحة. يحدد المتطلبات التي لا تغطيها أي Test Case والسيناريوهات المكررة أو غير الواضحة، ثم ينشئ Coverage Report.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Bugs and Failure Patterns",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يحلل Bugs المسجلة وTest Execution Results ويصنف المشكلات حسب Severity وPriority وFeature وFailure Pattern. يبحث عن العيوب المتكررة والمناطق الأكثر تأثرًا، ويقترح أولويات Regression Testing.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze Test Execution Results",
                  url: "https://playwright.dev/docs/test-reporters",
                  note: "يفحص Test Reports وScreenshots وLogs ويحدد أسباب حالات الفشل المحتملة. يفرق بين Application Defects وAutomation Errors وEnvironment Failures، ويرسل نتائج التحليل إلى Execution Agent لمعالجة الحالات المناسبة.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Assess Release Quality Risks",
                  url: "https://www.testrail.com/",
                  note: "يحلل Test Pass Rate وFailed Tests وOpen Critical Bugs وRequirements Coverage لتحديد مخاطر الإصدار. يجهز Risk Summary يوضح الوظائف التي لم يتم اختبارها والمشكلات التي قد تؤثر على المستخدمين.",
                },
              ],
            },

            executionAgent: {
              title: "Testing Execution Agent",
              description:
                "مسؤول عن إنشاء Test Cases وTest Scripts وتشغيل الاختبارات وجمع الأدلة والنتائج.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate Test Cases and Test Data",
                  url: "https://chatgpt.com/",
                  note: "يستقبل المتطلبات المعتمدة ويستخدم ChatGPT لإنشاء Test Cases مفصلة وTest Data تغطي السيناريوهات الصحيحة والخاطئة والحالات الحدية. ينظم الحالات في Test Management Tool ويربط كل Test Case بالمتطلب المقابل.",
                },
                {
                  id: "multi-execution-2",
                  title: "Execute UI Automation Tests",
                  url: "https://playwright.dev/",
                  note: "يستخدم Playwright لتشغيل UI Automation Tests على الصفحات والوظائف الأساسية، ويجمع Screenshots وVideos وExecution Reports. يعيد الاختبارات الفاشلة عند الحاجة ويحتفظ بالأدلة التي تساعد في التحقيق في المشكلة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Execute API and Database Validation",
                  url: "https://learning.postman.com/",
                  note: "يشغل Postman Collections للتحقق من API Responses وAuthentication وBusiness Rules، ويستخدم SQL Queries المسموح بها لمراجعة البيانات الناتجة عن العمليات. يجمع النتائج ويربطها بحالات الاختبار.",
                },
                {
                  id: "multi-execution-4",
                  title: "Execute Performance Test Scenarios",
                  url: "https://grafana.com/docs/k6/latest/",
                  note: "يشغل k6 Scripts لقياس Performance تحت أحمال مختلفة ويجمع Response Time وThroughput وError Rate. يقارن النتائج بالـ Thresholds المحددة ويرسل تقارير الأداء إلى Analysis Agent.",
                },
              ],
            },

            supervisorAgent: {
              title: "Testing Supervisor Agent",
              description:
                "ينسق بين Research وAnalysis وExecution Agents ويتأكد من اكتمال التغطية واتساق النتائج قبل إعداد التقرير النهائي.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Testing Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لإدارة Workflow بين Research Agent وAnalysis Agent وExecution Agent. يحدد ترتيب المراحل وينقل المتطلبات ونتائج التحليل وحالات الاختبار بين الوكلاء، ويتابع المهام غير المكتملة.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Validate Test Coverage and Execution",
                  url: "https://www.testrail.com/",
                  note: "يجمع Test Cases وCoverage Reports وExecution Results ويتأكد من أن كل متطلب مهم تمت تغطيته. يطلب من Execution Agent استكمال الاختبارات الناقصة أو إعادة تشغيل الحالات التي لم تنتج نتائج موثوقة.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review Defect Evidence",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يراجع Bug Reports وScreenshots وLogs وSteps to Reproduce ويتأكد من وجود أدلة كافية لكل عيب. يكتشف التقارير المكررة أو غير المكتملة ويجهز قائمة بالمشكلات التي تحتاج إلى مراجعة بشرية.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final QA and Release Report",
                  url: "https://www.testrail.com/",
                  note: "يجمع نتائج الوكلاء في تقرير نهائي يشمل Test Coverage وPass Rate وFailed Tests وOpen Defects وPerformance Findings وRelease Risks. يعرض التقرير على QA Lead أو Senior Tester، ولا يتخذ قرار Go/No-Go النهائي دون موافقة المسؤول البشري.",
                },
              ],
            },
          },
        },
      },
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
