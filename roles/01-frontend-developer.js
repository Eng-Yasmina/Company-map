(() => {
  "use strict";

  /* =========================================================
   * 1. Frontend Developer DATA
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
          title: "Traversy Media",
          url: "https://www.youtube.com/@TraversyMedia",
          note: "شروحات عملية في HTML وCSS وJavaScript وReact وNext.js وتطوير واجهات المستخدم.",
        },
        {
          id: "source-yt-2",
          title: "The Net Ninja",
          url: "https://www.youtube.com/@NetNinja",
          note: "مسارات تعليمية منظمة في Frontend Development وJavaScript وTypeScript وReact وVue.",
        },
        {
          id: "source-yt-3",
          title: "Web Dev Simplified",
          url: "https://www.youtube.com/@WebDevSimplified",
          note: "شرح مفاهيم Frontend المتقدمة وتطوير الواجهات والتعامل مع DOM وCSS وJavaScript.",
        },
        {
          id: "source-yt-4",
          title: "Kevin Powell",
          url: "https://www.youtube.com/@KevinPowell",
          note: "مصدر متخصص في CSS وResponsive Design وCSS Grid وFlexbox وتصميم واجهات احترافية.",
        },
        {
          id: "source-yt-5",
          title: "JavaScript Mastery",
          url: "https://www.youtube.com/@javascriptmastery",
          note: "مشروعات عملية باستخدام React وNext.js وTailwind CSS وواجهات API.",
        },
        {
          id: "source-yt-6",
          title: "freeCodeCamp",
          url: "https://www.youtube.com/@freecodecamp",
          note: "دورات طويلة ومجانية في HTML وCSS وJavaScript وReact وTypeScript وتطوير الويب.",
        },
        {
          id: "source-yt-7",
          title: "Fireship",
          url: "https://www.youtube.com/@Fireship",
          note: "شرح سريع للتقنيات الحديثة وأطر العمل ومكتبات Frontend وأحدث اتجاهات تطوير الويب.",
        },
        {
          id: "source-yt-8",
          title: "Codevolution",
          url: "https://www.youtube.com/@Codevolution",
          note: "دروس متخصصة في React وNext.js وRedux وTypeScript وإدارة حالة التطبيقات.",
        },
        {
          id: "source-yt-9",
          title: "JavaScript Info",
          url: "https://javascript.info/",
          note: "دروس تفصيلية في JavaScript من الأساسيات وحتى المفاهيم المتقدمة.",
        },
        {
          id: "source-yt-10",
          title: "Frontend Mentor",
          url: "https://www.youtube.com/@FrontendMentor",
          note: "مصادر وأمثلة تساعد على تطوير مهارات تنفيذ واجهات المستخدم من تصميمات حقيقية.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "freeCodeCamp",
          url: "https://www.facebook.com/freecodecamp",
          note: "متابعة الدورات التعليمية والمقالات والمصادر المجانية الخاصة بتطوير الويب.",
        },
        {
          id: "source-fb-2",
          title: "MDN Web Docs",
          url: "https://www.facebook.com/Mozilla",
          note: "متابعة أخبار تقنيات الويب ومعايير HTML وCSS وJavaScript.",
        },
        {
          id: "source-fb-3",
          title: "Frontend Mentor",
          url: "https://www.facebook.com/frontendmentor",
          note: "مشروعات وتحديات عملية لتحسين مهارات Frontend وتنفيذ التصميمات.",
        },
        {
          id: "source-fb-4",
          title: "JavaScript",
          url: "https://www.facebook.com/javascript",
          note: "محتوى ومناقشات متعلقة بلغة JavaScript وتطوير تطبيقات الويب.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Frontend Mentor",
          url: "https://www.instagram.com/frontendmentor/",
          note: "أفكار وتحديات تصميمية تساعد على بناء Portfolio احترافي لمطور الواجهات.",
        },
        {
          id: "source-ig-2",
          title: "JavaScript Mastery",
          url: "https://www.instagram.com/javascriptmastery/",
          note: "مشروعات وأفكار عملية في React وJavaScript وتطوير واجهات المستخدم.",
        },
        {
          id: "source-ig-3",
          title: "freeCodeCamp",
          url: "https://www.instagram.com/freecodecamp/",
          note: "محتوى تعليمي ونصائح ومصادر لتطوير المهارات البرمجية.",
        },
        {
          id: "source-ig-4",
          title: "Web Dev Simplified",
          url: "https://www.instagram.com/webdevsimplified/",
          note: "مفاهيم ونصائح عملية في HTML وCSS وJavaScript وFrontend Development.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "Web Dev Simplified",
          url: "https://www.tiktok.com/@webdevsimplified",
          note: "مقاطع تعليمية قصيرة حول JavaScript وCSS وتطوير واجهات الويب.",
        },
        {
          id: "source-tt-2",
          title: "Fireship",
          url: "https://www.tiktok.com/@fireship_dev",
          note: "محتوى سريع حول تقنيات الويب الحديثة ومكتبات وأطر عمل Frontend.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Frontend Mentor Community",
          url: "https://www.frontendmentor.io/",
          note: "مجتمع متخصص في تحديات Frontend ومشاركة المشروعات والحصول على مراجعات للكود والتصميم.",
        },
        {
          id: "source-community-2",
          title: "freeCodeCamp Community",
          url: "https://forum.freecodecamp.org/",
          note: "مجتمع تعليمي لمناقشة مشكلات البرمجة ومشاركة الحلول والمشروعات.",
        },
        {
          id: "source-community-3",
          title: "Reddit Frontend",
          url: "https://www.reddit.com/r/Frontend/",
          note: "مناقشات وتجارب عملية حول Frontend Development وأفضل الممارسات والتقنيات.",
        },
        {
          id: "source-community-4",
          title: "Reddit JavaScript",
          url: "https://www.reddit.com/r/javascript/",
          note: "مجتمع لمناقشة JavaScript ومكتباتها وأطر العمل ومشروعات التطوير.",
        },
        {
          id: "source-community-5",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/",
          note: "البحث عن حلول للمشكلات البرمجية وأخطاء JavaScript وCSS وReact.",
        },
        {
          id: "source-community-6",
          title: "React Community",
          url: "https://react.dev/community",
          note: "المصادر والمجتمعات الرسمية للتواصل مع مطوري React ومتابعة الأخبار والمناقشات.",
        },
        {
          id: "source-community-7",
          title: "Dev.to",
          url: "https://dev.to/",
          note: "مقالات وتجارب تقنية ومناقشات حول Frontend وJavaScript وWeb Development.",
        },
        {
          id: "source-community-8",
          title: "Hashnode",
          url: "https://hashnode.com/",
          note: "مجتمع للمطورين لنشر المقالات التقنية ومشاركة الخبرات والمشروعات.",
        },
        {
          id: "source-community-9",
          title: "MDN Web Docs",
          url: "https://developer.mozilla.org/",
          note: "مرجع موثوق لتعلم وفهم تقنيات الويب ومعايير HTML وCSS وJavaScript.",
        },
        {
          id: "source-community-10",
          title: "W3C Community",
          url: "https://www.w3.org/community/",
          note: "مجتمعات متخصصة في معايير الويب وتطوير تقنيات الواجهات وإمكانية الوصول.",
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
        title: "Frontend Development Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        note: "فهم أساسيات تطوير واجهات المستخدم وبنية تطبيقات الويب ودور HTML وCSS وJavaScript.",
      },
      {
        id: "knowledge-2",
        title: "HTML5 Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        note: "تعلم بناء صفحات الويب باستخدام HTML والعناصر الدلالية والنماذج والجداول والوسائط.",
      },
      {
        id: "knowledge-3",
        title: "Semantic HTML",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics",
        note: "استخدام العناصر الدلالية لتحسين بنية الصفحات وإمكانية الوصول وSEO.",
      },
      {
        id: "knowledge-4",
        title: "CSS Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        note: "فهم Selectors وProperties وValues وBox Model وCascade وSpecificity.",
      },
      {
        id: "knowledge-5",
        title: "CSS Box Model",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model",
        note: "فهم Content وPadding وBorder وMargin وكيفية التحكم في أبعاد العناصر.",
      },
      {
        id: "knowledge-6",
        title: "CSS Flexbox",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout",
        note: "إنشاء تخطيطات مرنة والتحكم في توزيع العناصر ومحاذاتها داخل الصفحات.",
      },
      {
        id: "knowledge-7",
        title: "CSS Grid",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout",
        note: "تصميم تخطيطات ثنائية الأبعاد والتحكم في الصفوف والأعمدة والمسافات.",
      },
      {
        id: "knowledge-8",
        title: "Responsive Web Design",
        url: "https://web.dev/learn/design/",
        note: "تطوير واجهات متوافقة مع أحجام الشاشات المختلفة باستخدام Responsive Layouts.",
      },
      {
        id: "knowledge-9",
        title: "CSS Media Queries",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries",
        note: "تطبيق التصميم المتجاوب باستخدام Breakpoints وMedia Queries.",
      },
      {
        id: "knowledge-10",
        title: "CSS Animations & Transitions",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations",
        note: "إنشاء الحركات والانتقالات والتأثيرات البصرية باستخدام CSS.",
      },
      {
        id: "knowledge-11",
        title: "JavaScript Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "تعلم Variables وData Types وFunctions وConditions وLoops وObjects وArrays.",
      },
      {
        id: "knowledge-12",
        title: "JavaScript ES6+",
        url: "https://javascript.info/",
        note: "فهم Arrow Functions وDestructuring وSpread Operator وModules وTemplate Literals.",
      },
      {
        id: "knowledge-13",
        title: "DOM Manipulation",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
        note: "التعامل مع عناصر HTML باستخدام JavaScript وتعديل المحتوى والخصائص والاستماع للأحداث.",
      },
      {
        id: "knowledge-14",
        title: "JavaScript Events",
        url: "https://developer.mozilla.org/en-US/docs/Web/Events",
        note: "فهم Event Handling وEvent Bubbling وEvent Delegation والتفاعل مع المستخدم.",
      },
      {
        id: "knowledge-15",
        title: "Asynchronous JavaScript",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS",
        note: "فهم Callbacks وPromises وAsync/Await والتعامل مع العمليات غير المتزامنة.",
      },
      {
        id: "knowledge-16",
        title: "Fetch API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
        note: "التعامل مع APIs وإرسال HTTP Requests واستقبال البيانات ومعالجة الاستجابات.",
      },
      {
        id: "knowledge-17",
        title: "JSON Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON",
        note: "فهم JSON واستخدامه في تبادل البيانات بين Frontend وBackend.",
      },
      {
        id: "knowledge-18",
        title: "TypeScript Fundamentals",
        url: "https://www.typescriptlang.org/docs/",
        note: "إضافة Static Typing إلى JavaScript واستخدام Interfaces وTypes وGenerics.",
      },
      {
        id: "knowledge-19",
        title: "React Fundamentals",
        url: "https://react.dev/learn",
        note: "فهم Components وProps وState وEvents وHooks وبناء واجهات تفاعلية.",
      },
      {
        id: "knowledge-20",
        title: "React Hooks",
        url: "https://react.dev/reference/react",
        note: "استخدام useState وuseEffect وuseMemo وuseCallback وCustom Hooks لإدارة منطق التطبيقات.",
      },
      {
        id: "knowledge-21",
        title: "React Router",
        url: "https://reactrouter.com/",
        note: "إدارة التنقل بين الصفحات والمسارات الديناميكية وNested Routes.",
      },
      {
        id: "knowledge-22",
        title: "State Management",
        url: "https://redux.js.org/",
        note: "فهم إدارة حالة التطبيقات واستخدام Redux Toolkit وContext API عند الحاجة.",
      },
      {
        id: "knowledge-23",
        title: "Next.js Fundamentals",
        url: "https://nextjs.org/docs",
        note: "بناء تطبيقات React باستخدام Next.js وفهم App Router وServer Components وClient Components.",
      },
      {
        id: "knowledge-24",
        title: "Vue.js Fundamentals",
        url: "https://vuejs.org/guide/introduction.html",
        note: "فهم Vue Components وReactivity وComposition API وبناء تطبيقات واجهات المستخدم.",
      },
      {
        id: "knowledge-25",
        title: "Angular Fundamentals",
        url: "https://angular.dev/overview",
        note: "التعرف على Components وServices وDependency Injection وRouting في Angular.",
      },
      {
        id: "knowledge-26",
        title: "Tailwind CSS",
        url: "https://tailwindcss.com/docs",
        note: "إنشاء واجهات المستخدم باستخدام Utility Classes وتطبيق التصميم المتجاوب.",
      },
      {
        id: "knowledge-27",
        title: "Bootstrap Framework",
        url: "https://getbootstrap.com/docs/",
        note: "استخدام Grid System وComponents وUtilities لبناء واجهات ويب متجاوبة.",
      },
      {
        id: "knowledge-28",
        title: "Sass / SCSS",
        url: "https://sass-lang.com/documentation/",
        note: "تنظيم CSS باستخدام Variables وMixins وNesting وPartials.",
      },
      {
        id: "knowledge-29",
        title: "CSS Architecture",
        url: "https://getbem.com/",
        note: "تنظيم ملفات CSS وتقليل التعارض باستخدام منهجيات مثل BEM وModular CSS.",
      },
      {
        id: "knowledge-30",
        title: "Web Accessibility (WCAG)",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "تطوير واجهات قابلة للاستخدام من جميع الأشخاص مع مراعاة Semantic HTML وKeyboard Navigation وARIA.",
      },
      {
        id: "knowledge-31",
        title: "Frontend Web Performance",
        url: "https://web.dev/learn/performance/",
        note: "تحسين سرعة تحميل الصفحات وتقليل JavaScript وتحسين الصور والموارد.",
      },
      {
        id: "knowledge-32",
        title: "Core Web Vitals",
        url: "https://web.dev/articles/vitals",
        note: "فهم مؤشرات LCP وINP وCLS وقياس تجربة المستخدم وأداء الموقع.",
      },
      {
        id: "knowledge-33",
        title: "Web Security Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/Security",
        note: "فهم أساسيات أمن الويب ومخاطر XSS وCSRF وCORS والتعامل الآمن مع البيانات.",
      },
      {
        id: "knowledge-34",
        title: "HTTP & HTTPS",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        note: "فهم HTTP Methods وStatus Codes وHeaders وCookies وRequest وResponse.",
      },
      {
        id: "knowledge-35",
        title: "REST API Fundamentals",
        url: "https://restfulapi.net/",
        note: "فهم مبادئ REST والتعامل مع Endpoints وResources وHTTP Methods.",
      },
      {
        id: "knowledge-36",
        title: "Browser Rendering",
        url: "https://web.dev/articles/howbrowserswork",
        note: "فهم كيفية تحويل HTML وCSS وJavaScript إلى واجهة مرئية داخل المتصفح.",
      },
      {
        id: "knowledge-37",
        title: "Browser Developer Tools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "استخدام أدوات المتصفح لفحص DOM وCSS وJavaScript والشبكة والأداء.",
      },
      {
        id: "knowledge-38",
        title: "Web SEO Fundamentals",
        url: "https://developers.google.com/search/docs",
        note: "تحسين بنية صفحات الويب والعناوين والروابط والبيانات المنظمة لتسهيل فهرستها.",
      },
      {
        id: "knowledge-39",
        title: "Git & Version Control",
        url: "https://git-scm.com/doc",
        note: "إدارة إصدارات الكود باستخدام Git وفهم Branches وCommits وMerging.",
      },
      {
        id: "knowledge-40",
        title: "GitHub Collaboration",
        url: "https://docs.github.com/en",
        note: "إدارة المستودعات البرمجية والتعاون باستخدام Pull Requests وIssues وCode Reviews.",
      },
      {
        id: "knowledge-41",
        title: "Vite Build Tool",
        url: "https://vite.dev/guide/",
        note: "فهم إعداد بيئة التطوير وتشغيل المشاريع وتحسين Build باستخدام Vite.",
      },
      {
        id: "knowledge-42",
        title: "Webpack Fundamentals",
        url: "https://webpack.js.org/concepts/",
        note: "فهم Module Bundling وLoaders وPlugins وإدارة أصول تطبيقات الويب.",
      },
      {
        id: "knowledge-43",
        title: "NPM & Package Management",
        url: "https://docs.npmjs.com/",
        note: "إدارة المكتبات والاعتماديات البرمجية باستخدام npm وpackage.json.",
      },
      {
        id: "knowledge-44",
        title: "Frontend Testing Fundamentals",
        url: "https://testing-library.com/docs/",
        note: "فهم اختبار واجهات المستخدم والمكونات والتفاعلات باستخدام Testing Libraries.",
      },
      {
        id: "knowledge-45",
        title: "Unit Testing with Vitest",
        url: "https://vitest.dev/guide/",
        note: "كتابة Unit Tests والتحقق من صحة الوظائف والمكونات البرمجية.",
      },
      {
        id: "knowledge-46",
        title: "End-to-End Testing",
        url: "https://playwright.dev/docs/intro",
        note: "اختبار تدفقات المستخدم الكاملة والتأكد من عمل التطبيق داخل المتصفحات المختلفة.",
      },
      {
        id: "knowledge-47",
        title: "Component-Based Architecture",
        url: "https://react.dev/learn/thinking-in-react",
        note: "تقسيم الواجهات إلى Components قابلة لإعادة الاستخدام وتنظيم العلاقات بينها.",
      },
      {
        id: "knowledge-48",
        title: "Progressive Web Apps (PWA)",
        url: "https://web.dev/learn/pwa/",
        note: "تطوير تطبيقات ويب تدعم التثبيت والعمل دون اتصال وبعض إمكانيات التطبيقات الأصلية.",
      },
      {
        id: "knowledge-49",
        title: "Internationalization (i18n)",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl",
        note: "دعم تعدد اللغات والعملات والتواريخ واتجاهات الكتابة مثل RTL وLTR.",
      },
      {
        id: "knowledge-50",
        title: "Frontend Architecture & Best Practices",
        url: "https://martinfowler.com/",
        note: "فهم تنظيم المشروعات الكبيرة وفصل المسؤوليات وإدارة المكونات والاعتماديات وتحسين قابلية الصيانة.",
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
      title: "Hand-Coded HTML Documents",
      period: "بدايات الويب",
      year: 1990,
      url: "https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html",
      note: "كانت صفحات الويب تُكتب يدويًا باستخدام HTML داخل ملفات نصية، مع تحديد العناوين والفقرات والروابط والصور دون الاعتماد على محررات مرئية أو أنظمة تصميم جاهزة.",
    },
    {
      title: "Manual CSS Styling",
      period: "بدايات تنسيق صفحات الويب",
      year: 1996,
      url: "https://www.w3.org/Style/CSS/",
      note: "كان المطور يكتب قواعد CSS يدويًا لتنسيق الألوان والخطوط والمسافات وتخطيط الصفحات، مع اختبار التعديلات مباشرة داخل المتصفح.",
    },
    {
      title: "Table-Based Layouts",
      period: "قبل انتشار CSS Layout Systems",
      year: 1997,
      url: "https://www.w3.org/TR/html401/struct/tables.html",
      note: "اعتمد المطورون على جداول HTML لتنظيم أعمدة وصفوف صفحات الويب وتحديد أماكن الصور والنصوص والقوائم، قبل انتشار تقنيات CSS الحديثة لتخطيط الواجهات.",
    },
    {
      title: "Manual Image Slicing",
      period: "عصر المواقع المعتمدة على الصور",
      year: 1998,
      url: "https://www.adobe.com/products/photoshop.html",
      note: "كان المصمم يجهز عناصر الواجهة كصور منفصلة باستخدام برامج تحرير الصور، ثم يقطع التصميم إلى أجزاء ويضعها داخل صفحات HTML مع ضبط أبعادها وروابطها يدويًا.",
    },
    {
      title: "Manual Cross-Browser Testing",
      period: "قبل أدوات الاختبار الآلي",
      year: 2000,
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing",
      note: "كان المطور يفتح الموقع على متصفحات وإصدارات مختلفة، ويفحص اختلافات عرض HTML وCSS وسلوك JavaScript يدويًا، ثم يضيف تعديلات خاصة لمعالجة مشكلات التوافق.",
    },
  ],

  // 3.2 ما قبل الذكاء الاصطناعي
  beforeAI: [
    {
      title: "HTML",
      year: 1991,
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      note: "لغة بناء هيكل صفحات الويب، وتُستخدم لتعريف العناوين والفقرات والصور والروابط والنماذج والعناصر الدلالية التي تعرضها المتصفحات.",
    },
    {
      title: "JavaScript",
      year: 1995,
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      note: "لغة البرمجة الأساسية لإضافة التفاعلات إلى صفحات الويب، والتعامل مع DOM والأحداث والبيانات وواجهات APIs.",
    },
    {
      title: "CSS",
      year: 1996,
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      note: "لغة تنسيق واجهات الويب والتحكم في الألوان والخطوط والمسافات والتخطيطات والحركات واستجابة الصفحات لأحجام الشاشات المختلفة.",
    },
    {
      title: "Apache HTTP Server",
      year: 1995,
      url: "https://httpd.apache.org/",
      note: "خادم ويب يُستخدم لاستضافة صفحات ومشروعات Frontend وتقديم ملفات HTML وCSS وJavaScript والصور إلى المتصفحات.",
    },
    {
      title: "PHP",
      year: 1995,
      url: "https://www.php.net/",
      note: "لغة تعمل على الخادم، ويتعامل معها مطور Frontend عند التكامل مع مواقع وتطبيقات مبنية باستخدام PHP أو أنظمة مثل WordPress.",
    },
    {
      title: "Sass",
      year: 2006,
      url: "https://sass-lang.com/",
      note: "معالج CSS مسبق يوفر Variables وMixins وNesting وتقسيم ملفات التنسيق إلى وحدات منظمة تسهّل صيانة الواجهات الكبيرة.",
    },
    {
      title: "jQuery",
      year: 2006,
      url: "https://jquery.com/",
      note: "مكتبة JavaScript لتسهيل التعامل مع DOM والأحداث وطلبات AJAX والحركات، وكانت من الأدوات الشائعة لبناء تفاعلات صفحات الويب.",
    },
    {
      title: "Git",
      year: 2005,
      url: "https://git-scm.com/",
      note: "نظام Version Control لتتبع تغييرات الأكواد وإدارة Branches وCommits وMerges والعمل الجماعي على مشروعات Frontend.",
    },
    {
      title: "GitHub",
      year: 2008,
      url: "https://github.com/",
      note: "منصة لاستضافة Git Repositories وإدارة Pull Requests ومراجعة الأكواد وتتبع Issues والتعاون بين المطورين.",
    },
    {
      title: "Google Fonts",
      year: 2010,
      url: "https://fonts.google.com/",
      note: "مكتبة خطوط تساعد المطور على اختيار الخطوط المناسبة وإضافتها إلى صفحات الويب لتحسين وضوح النصوص واتساق الهوية البصرية.",
    },
    {
      title: "Firefox Developer Tools",
      year: 2008,
      url: "https://firefox-source-docs.mozilla.org/devtools-user/",
      note: "أدوات مدمجة في Firefox لفحص HTML وCSS وJavaScript وتحليل الشبكة والأداء واكتشاف مشكلات الواجهات أثناء التطوير.",
    },
    {
      title: "Chrome DevTools",
      year: 2009,
      url: "https://developer.chrome.com/docs/devtools/",
      note: "مجموعة أدوات لفحص DOM وCSS وتشغيل JavaScript وتحليل Network Requests وPerformance واكتشاف أخطاء الواجهة داخل Chrome.",
    },
    {
      title: "Node.js",
      year: 2009,
      url: "https://nodejs.org/",
      note: "بيئة تشغيل JavaScript خارج المتصفح، وتُستخدم لتشغيل أدوات التطوير وإدارة الحزم وتشغيل خوادم التطوير وبناء تطبيقات Frontend.",
    },
    {
      title: "NPM",
      year: 2010,
      url: "https://www.npmjs.com/",
      note: "مدير حزم JavaScript لتثبيت المكتبات وإدارة Dependencies وتشغيل Scripts الخاصة ببناء واختبار مشروعات الويب.",
    },
    {
      title: "WebStorm",
      year: 2010,
      url: "https://www.jetbrains.com/webstorm/",
      note: "بيئة تطوير متخصصة في JavaScript وTypeScript توفر Code Navigation وRefactoring وDebugging وتكاملًا مع أدوات Frontend.",
    },
    {
      title: "Bootstrap",
      year: 2011,
      url: "https://getbootstrap.com/",
      note: "CSS Framework يوفر Grid System ومكونات جاهزة وUtilities لبناء واجهات متجاوبة بسرعة وبأسلوب موحد.",
    },
    {
      title: "AngularJS",
      year: 2010,
      url: "https://angularjs.org/",
      note: "إطار JavaScript لبناء تطبيقات Single Page Applications باستخدام Data Binding وDirectives وDependency Injection. وهو الإصدار القديم المنفصل عن Angular الحديث.",
    },
    {
      title: "CodePen",
      year: 2012,
      url: "https://codepen.io/",
      note: "بيئة تجريبية عبر المتصفح لكتابة HTML وCSS وJavaScript وعرض النتائج مباشرة وإنشاء نماذج أولية ومشاركة الأكواد.",
    },
    {
      title: "JSFiddle",
      year: 2009,
      url: "https://jsfiddle.net/",
      note: "أداة عبر الإنترنت لتجربة ومشاركة أكواد HTML وCSS وJavaScript واختبار سلوك أجزاء صغيرة من الواجهة.",
    },
    {
      title: "Angular",
      year: 2016,
      url: "https://angular.dev/",
      note: "إطار عمل متكامل لبناء تطبيقات Frontend كبيرة باستخدام TypeScript وComponents وServices وRouting وDependency Injection.",
    },
    {
      title: "Visual Studio Code",
      year: 2015,
      url: "https://code.visualstudio.com/",
      note: "محرر أكواد أساسي لتطوير واجهات الويب، مع دعم HTML وCSS وJavaScript وTypeScript والإضافات وDebugging وGit.",
    },
    {
      title: "Webpack",
      year: 2012,
      url: "https://webpack.js.org/",
      note: "Module Bundler يجمع ملفات JavaScript وCSS والصور والموارد الأخرى وينظمها لإعداد نسخ قابلة للتشغيل والنشر.",
    },
    {
      title: "React",
      year: 2013,
      url: "https://react.dev/",
      note: "مكتبة JavaScript لبناء واجهات مستخدم قائمة على Components قابلة لإعادة الاستخدام، مع Hooks وإدارة التفاعلات والحالة.",
    },
    {
      title: "GitHub Desktop",
      year: 2015,
      url: "https://desktop.github.com/",
      note: "واجهة رسومية لإدارة مستودعات Git وتنفيذ Commit وPush وPull وBranch ومراجعة تغييرات الملفات دون الاعتماد الكامل على Terminal.",
    },
    {
      title: "Postman",
      year: 2012,
      url: "https://www.postman.com/",
      note: "اختبار REST APIs وإرسال HTTP Requests وفحص Responses وإدارة Collections وEnvironments للتحقق من التكامل بين الواجهة والخدمات الخلفية.",
    },
    {
      title: "Insomnia",
      year: 2014,
      url: "https://insomnia.rest/",
      note: "أداة لإرسال HTTP Requests واختبار REST وGraphQL APIs وفحص استجابات Backend قبل ربطها بمكونات الواجهة.",
    },
    {
      title: "Vite",
      year: 2020,
      url: "https://vite.dev/",
      note: "أداة Build وDevelopment Server توفر تشغيلًا سريعًا لمشروعات JavaScript وReact وVue وغيرها، مع Hot Module Replacement.",
    },
    {
      title: "Vue.js",
      year: 2014,
      url: "https://vuejs.org/",
      note: "إطار JavaScript لبناء واجهات تفاعلية باستخدام Components وReactivity وComposition API وتنظيم تطبيقات الويب.",
    },
    {
      title: "TypeScript",
      year: 2012,
      url: "https://www.typescriptlang.org/",
      note: "لغة مبنية على JavaScript تضيف Static Typing وأدوات تحليل تساعد على اكتشاف الأخطاء وتنظيم التطبيقات الكبيرة.",
    },
    {
      title: "Material UI",
      year: 2014,
      url: "https://mui.com/",
      note: "مكتبة React Components مبنية على مبادئ Material Design، وتوفر عناصر واجهة جاهزة قابلة للتخصيص.",
    },
    {
      title: "Jest",
      year: 2014,
      url: "https://jestjs.io/",
      note: "إطار اختبار JavaScript يُستخدم لكتابة Unit Tests والتحقق من وظائف الكود وسلوك المكونات البرمجية.",
    },
    {
      title: "React Testing Library",
      year: 2018,
      url: "https://testing-library.com/docs/react-testing-library/intro/",
      note: "مكتبة لاختبار مكونات React من منظور المستخدم، والتحقق من ظهور العناصر والتفاعلات والسلوك المتوقع.",
    },
    {
      title: "ESLint",
      year: 2013,
      url: "https://eslint.org/",
      note: "أداة Static Analysis لتحليل JavaScript وTypeScript واكتشاف الأخطاء ومخالفات قواعد كتابة الكود.",
    },
    {
      title: "Prettier",
      year: 2017,
      url: "https://prettier.io/",
      note: "أداة تنسيق تلقائي للكود توحد أسلوب كتابة JavaScript وTypeScript وCSS وHTML داخل المشروع.",
    },
    {
      title: "Figma",
      year: 2016,
      url: "https://www.figma.com/",
      note: "أداة لمراجعة UI Designs وPrototypes وDesign Systems وقياسات العناصر والألوان والخطوط قبل تحويل التصميم إلى كود Frontend.",
    },
    {
      title: "Penpot",
      year: 2017,
      url: "https://penpot.app/",
      note: "منصة تصميم مفتوحة المصدر لمراجعة الواجهات والنماذج الأولية والتعاون بين المصممين ومطوري Frontend.",
    },
    {
      title: "Storybook",
      year: 2016,
      url: "https://storybook.js.org/",
      note: "بيئة لتطوير وعرض واختبار UI Components بشكل مستقل عن التطبيق الرئيسي، وتوثيق حالات المكونات المختلفة.",
    },
    {
      title: "Chakra UI",
      year: 2019,
      url: "https://chakra-ui.com/",
      note: "مكتبة مكونات React لبناء واجهات قابلة للتخصيص مع مراعاة Accessibility وتوفير أدوات تنسيق وتخطيط جاهزة.",
    },
    {
      title: "Tailwind CSS",
      year: 2017,
      url: "https://tailwindcss.com/",
      note: "Utility-First CSS Framework لبناء الواجهات باستخدام Classes جاهزة للتحكم في التخطيط والألوان والمسافات والاستجابة.",
    },
    {
      title: "Framer Motion",
      year: 2019,
      url: "https://motion.dev/",
      note: "مكتبة لإنشاء Animations وTransitions وتفاعلات حركية داخل واجهات React. تُعرف حاليًا باسم Motion for React.",
    },
    {
      title: "Next.js",
      year: 2016,
      url: "https://nextjs.org/",
      note: "إطار مبني على React لتطوير تطبيقات الويب مع Routing وRendering وتحسين الأداء وSEO وإدارة البيانات.",
    },
    {
      title: "Cypress",
      year: 2017,
      url: "https://www.cypress.io/",
      note: "منصة لاختبار تطبيقات الويب وأتمتة تفاعلات المستخدم والتحقق من تدفقات العمل داخل المتصفح.",
    },
    {
      title: "Lighthouse",
      year: 2016,
      url: "https://developer.chrome.com/docs/lighthouse/",
      note: "أداة لتحليل صفحات الويب وقياس الأداء وإمكانية الوصول وSEO وأفضل الممارسات، مع تقارير توضح فرص التحسين.",
    },
    {
      title: "Font Awesome",
      year: 2012,
      url: "https://fontawesome.com/",
      note: "مكتبة أيقونات توفر رموزًا جاهزة للاستخدام داخل واجهات الويب والتطبيقات.",
    },
    {
      title: "GSAP",
      year: 2008,
      url: "https://gsap.com/",
      note: "مكتبة JavaScript لإنشاء Animations متقدمة والتحكم في الحركة والتوقيت والتفاعلات داخل صفحات الويب.",
    },
    {
      title: "Sentry",
      year: 2012,
      url: "https://sentry.io/",
      note: "منصة لمراقبة أخطاء JavaScript وتتبع Exceptions وتحليل أداء التطبيقات واكتشاف المشكلات التي تظهر في بيئة الإنتاج.",
    },
    {
      title: "Webpack Bundle Analyzer",
      year: 2016,
      url: "https://www.npmjs.com/package/webpack-bundle-analyzer",
      note: "أداة لتحليل أحجام ملفات JavaScript الناتجة عن Webpack، وتحديد المكتبات والاعتماديات التي تزيد حجم ملفات التطبيق.",
    },
    {
      title: "Puppeteer",
      year: 2017,
      url: "https://pptr.dev/",
      note: "مكتبة للتحكم في Chrome وChromium برمجيًا، وتُستخدم في أتمتة المتصفح واختبار الصفحات والتقاط Screenshots.",
    },
    {
      title: "Playwright",
      year: 2020,
      url: "https://playwright.dev/",
      note: "إطار لاختبار تطبيقات الويب عبر Chromium وFirefox وWebKit، وتنفيذ End-to-End Tests ومحاكاة تفاعلات المستخدم.",
    },
    {
      title: "WebPageTest",
      year: 2008,
      url: "https://www.webpagetest.org/",
      note: "منصة لتحليل سرعة تحميل صفحات الويب واختبار الأداء من مواقع وأجهزة واتصالات مختلفة.",
    },
    {
      title: "PageSpeed Insights",
      year: 2013,
      url: "https://pagespeed.web.dev/",
      note: "أداة من Google لتحليل أداء صفحات الويب وCore Web Vitals وتقديم توصيات لتحسين سرعة وتجربة المستخدم.",
    },
    {
      title: "Lucide Icons",
      year: 2022,
      url: "https://lucide.dev/",
      note: "مكتبة أيقونات مفتوحة المصدر توفر رموز SVG قابلة للاستخدام والتخصيص داخل واجهات الويب.",
    },
    {
      title: "Vitest",
      year: 2021,
      url: "https://vitest.dev/",
      note: "إطار اختبار سريع لمشروعات JavaScript وTypeScript، ويتكامل بصورة جيدة مع بيئات Vite.",
    },
    {
      title: "React Router",
      year: 2014,
      url: "https://reactrouter.com/",
      note: "مكتبة لإدارة التنقل والمسارات داخل تطبيقات React، وتنظيم الصفحات والروابط ومعالجة انتقال المستخدم بينها.",
    },
    {
      title: "TanStack Query",
      year: 2019,
      url: "https://tanstack.com/query/latest",
      note: "مكتبة لإدارة Server State وعمليات جلب البيانات من APIs، مع دعم Caching وRefetching وإدارة حالات التحميل والأخطاء.",
    },
    {
      title: "Zustand",
      year: 2019,
      url: "https://zustand.docs.pmnd.rs/",
      note: "مكتبة خفيفة لإدارة الحالة المشتركة داخل تطبيقات React دون الحاجة إلى إعدادات معقدة.",
    },
    {
      title: "Netlify",
      year: 2014,
      url: "https://www.netlify.com/",
      note: "منصة لنشر مواقع Frontend وإدارة Hosting وBuild Processes وContinuous Deployment وربط المشروعات بمستودعات Git.",
    },
    {
      title: "Vercel",
      year: 2015,
      url: "https://vercel.com/",
      note: "منصة لنشر تطبيقات Frontend وNext.js وإدارة Preview Deployments وProduction Deployments وربط النشر بمستودعات Git.",
    },
    {
      title: "Cloudflare Pages",
      year: 2021,
      url: "https://pages.cloudflare.com/",
      note: "منصة لاستضافة ونشر تطبيقات الويب الثابتة وربطها بمستودعات Git وتشغيل عمليات Build وDeployment.",
    },
    {
      title: "Nginx",
      year: 2004,
      url: "https://nginx.org/",
      note: "خادم ويب يُستخدم لتقديم ملفات Frontend الثابتة وإدارة Reverse Proxy وCaching وتوجيه الطلبات إلى الخدمات الخلفية.",
    },
    {
      title: "Web Components",
      year: 2011,
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_components",
      note: "مجموعة معايير ويب تتيح إنشاء عناصر HTML مخصصة وقابلة لإعادة الاستخدام باستخدام Custom Elements وShadow DOM وHTML Templates.",
    },
    {
      title: "Web Accessibility Evaluation Tool (WAVE)",
      year: 2011,
      url: "https://wave.webaim.org/",
      note: "أداة لفحص إمكانية الوصول إلى صفحات الويب واكتشاف مشكلات مثل غياب النصوص البديلة وضعف التباين ومشكلات بنية العناصر.",
    },
  ],

  // 3.3 الذكاء الاصطناعي
  ai: [
    {
      title: "GitHub Copilot",
      year: 2021,
      url: "https://github.com/features/copilot",
      note: "مساعد برمجي داخل بيئات التطوير يساعد مطور Frontend في كتابة HTML وCSS وJavaScript وTypeScript، وإنشاء Components والاختبارات وشرح الكود وتنفيذ مهام متعددة الخطوات من خلال Agent Mode.",
    },
    {
      title: "ChatGPT",
      year: 2022,
      url: "https://chatgpt.com/",
      note: "مساعد عام لمطور Frontend في تحليل متطلبات الواجهة وتحويل التصميمات إلى خطة تنفيذ، وكتابة Components وCSS وJavaScript، وتشخيص أخطاء المتصفح وتحسين Accessibility وResponsive Design.",
    },
    {
      title: "Cursor",
      year: 2023,
      url: "https://cursor.com/",
      note: "بيئة تطوير مدعومة بالذكاء الاصطناعي تفهم Codebase وتساعد في بناء وتعديل Components وPages عبر ملفات متعددة، وإعادة هيكلة الكود وتشغيل أوامر المشروع واختبار التغييرات باستخدام Agent Workflows.",
    },
    {
      title: "Claude",
      year: 2023,
      url: "https://claude.ai/",
      note: "نموذج ذكاء اصطناعي يساعد في تحليل تصميمات الواجهات وشرح React وCSS وTypeScript ومراجعة Frontend Architecture وكتابة Components ومعالجة مشكلات الأداء وإمكانية الوصول.",
    },
    {
      title: "Gemini",
      year: 2023,
      url: "https://gemini.google.com/",
      note: "مساعد ذكاء اصطناعي يساعد في تحليل الصور ولقطات التصميم وشرح الأكواد وتوليد مكونات الواجهة ومراجعة HTML وCSS وJavaScript واقتراح تحسينات لتجربة المستخدم.",
    },
    {
      title: "v0 by Vercel",
      year: 2023,
      url: "https://v0.app/",
      note: "منصة متخصصة في توليد واجهات الويب من وصف نصي أو مراجع بصرية، مع إنشاء React Components وصفحات باستخدام تقنيات مثل Next.js وTailwind CSS وshadcn/ui، وإتاحة معاينة النتائج وتعديلها وتصديرها إلى مشروع قابل للتطوير.",
    },
    {
      title: "Lovable",
      year: 2024,
      url: "https://lovable.dev/",
      note: "منصة Prompt-to-App تحول وصف المنتج إلى تطبيق ويب بواجهات تفاعلية، وتساعد في إنشاء الصفحات والمكونات وربط الواجهات بالخدمات والبيانات، مع إمكانية مزامنة الكود مع GitHub ومتابعة التطوير خارجيًا.",
    },
    {
      title: "Bolt.new",
      year: 2024,
      url: "https://bolt.new/",
      note: "منصة AI Development تعمل داخل المتصفح لإنشاء وتعديل وتشغيل تطبيقات الويب من خلال Prompts، وتتعامل مع ملفات المشروع والحزم وTerminal وLive Preview، وتناسب بناء نماذج أولية وتطبيقات Frontend قابلة للتطوير.",
    },
    {
      title: "Windsurf",
      year: 2024,
      url: "https://windsurf.com/",
      note: "بيئة تطوير Agentic تساعد مطور Frontend على فهم المشروع وتعديل ملفات متعددة وتنفيذ مهام بناء الواجهات وتشغيل الأوامر والتحقق من التغييرات من خلال وكلاء برمجيين.",
    },
    {
      title: "Figma Make",
      year: 2025,
      url: "https://www.figma.com/make/",
      note: "أداة AI داخل Figma لتحويل وصف نصي أو تصميم مرجعي إلى تجارب وواجهات تفاعلية قابلة للمعاينة والتعديل، وتساعد في استكشاف الأفكار وتحويل التصورات إلى نماذج أولية قبل دمجها في مسار التطوير الفعلي.",
    },
    {
      title: "GitHub Copilot Coding Agent",
      year: 2025,
      url: "https://github.com/features/copilot",
      note: "وكيل برمجي يستقبل مهام Frontend من خلال GitHub Issues، ويستطيع فحص المستودع وتعديل Components وStyles وملفات المشروع وتشغيل الاختبارات وإنشاء Pull Request لمراجعة التغييرات قبل دمجها.",
    },
    {
      title: "Claude Code",
      year: 2025,
      url: "https://docs.anthropic.com/en/docs/claude-code/overview",
      note: "Coding Agent يعمل من Terminal وبيئات التطوير، ويمكنه تحليل مشروع Frontend وتعديل ملفات React وCSS وTypeScript وتشغيل Dev Server والاختبارات وأوامر التحليل وإصلاح الأخطاء وتنفيذ مهام متعددة الخطوات.",
    },
    {
      title: "OpenAI Codex",
      year: 2025,
      url: "https://openai.com/codex/",
      note: "وكيل هندسة برمجيات ينفذ مهام Frontend داخل بيئة عمل، مثل بناء صفحات ومكونات وتعديل Styles وإصلاح Bugs وتشغيل الاختبارات ومراجعة التغييرات، مع إمكانية تفويض مهام مستقلة ومتوازية.",
    },
    {
      title: "Google Antigravity",
      year: 2025,
      url: "https://antigravity.google/",
      note: "بيئة تطوير Agent-First تتيح تفويض مهام بناء واجهات الويب إلى وكلاء AI، مثل إنشاء صفحات React وتعديل Components وتشغيل التطبيق والتحقق من النتائج عبر بيئة التطوير والمتصفح.",
    },
    {
      title: "Gemini Code Assist",
      year: 2024,
      url: "https://codeassist.google/",
      note: "مساعد برمجي من Google يعمل داخل بيئات التطوير، ويساعد في كتابة JavaScript وTypeScript وReact وCSS وشرح الأكواد وتحليل الأخطاء وتوليد الاختبارات.",
    },
    {
      title: "Devin",
      year: 2024,
      url: "https://devin.ai/",
      note: "وكيل هندسة برمجيات مستقل نسبيًا يستطيع التعامل مع مستودعات Frontend واستخدام Terminal وEditor والمتصفح لتنفيذ مهام مثل بناء Features وإصلاح Bugs وتشغيل الاختبارات وفتح تغييرات لمراجعتها.",
    },
    {
      title: "JetBrains Junie",
      year: 2025,
      url: "https://www.jetbrains.com/junie/",
      note: "Coding Agent داخل بيئات JetBrains يساعد في فهم مشروع Frontend وتنفيذ مهام متعددة الخطوات وتعديل الملفات وتشغيل الأوامر والاختبارات والتحقق من النتائج.",
    },
    {
      title: "OpenCode",
      year: 2025,
      url: "https://opencode.ai/",
      note: "Coding Agent مفتوح المصدر يعمل من Terminal وبيئات التطوير، ويدعم نماذج متعددة لمساعدة المطور على فهم مشروع Frontend وتعديل الملفات وتشغيل الأوامر والاختبارات.",
    },
    {
      title: "Cline",
      year: 2024,
      url: "https://cline.bot/",
      note: "وكيل برمجي مفتوح المصدر داخل VS Code، يستطيع قراءة ملفات المشروع وتعديل Components وStyles وتشغيل أوامر Terminal واستخدام المتصفح والأدوات الخارجية وفق موافقة المطور.",
    },
    {
      title: "Replit Agent",
      year: 2024,
      url: "https://replit.com/ai",
      note: "وكيل بناء تطبيقات داخل بيئة Replit السحابية، يحول وصف الفكرة إلى تطبيق ويب ويكتب الكود ويشغل المشروع ويختبره ويساعد في إصلاح الأخطاء ونشر النسخة الناتجة.",
    },
    {
      title: "Builder.io Visual Copilot",
      year: 2023,
      url: "https://www.builder.io/m/design-to-code",
      note: "أداة Design-to-Code تحول تصميمات Figma إلى كود واجهات قابل للتعديل، وتساعد في توليد Components وربط التصميم بأنظمة React وHTML وCSS وتقليل العمل اليدوي في نقل التصميم إلى الكود.",
    },
    {
      title: "Locofy.ai",
      year: 2022,
      url: "https://www.locofy.ai/",
      note: "منصة Design-to-Code تحول تصميمات Figma إلى كود Frontend، وتساعد في إنشاء React وNext.js وHTML وCSS وتحديد المكونات والروابط وتجهيز واجهات قابلة للتطوير بعد مراجعة المطور.",
    },
    {
      title: "Anima",
      year: 2017,
      url: "https://www.animaapp.com/",
      note: "منصة لتحويل تصميمات Figma إلى كود Frontend قابل للتعديل، وتساعد في توليد React وHTML وCSS وتسريع تنفيذ الواجهات من التصميمات مع ضرورة مراجعة بنية الكود الناتج.",
    },
    {
      title: "Framer AI",
      year: 2023,
      url: "https://www.framer.com/ai/",
      note: "أداة لبناء مواقع وصفحات ويب من وصف نصي، وتساعد في توليد تخطيطات الصفحات والمحتوى والتصميمات المتجاوبة وتعديلها بصريًا داخل Framer ثم نشر الموقع من المنصة.",
    },
    {
      title: "MCP Servers for Frontend Development",
      year: 2025,
      url: "https://modelcontextprotocol.io/",
      note: "خوادم MCP تربط Coding Agents بأدوات ومصادر خارجية يحتاجها مطور Frontend، مثل المتصفح وFigma والتوثيق ومكونات الواجهة وبيئة التطوير، وتتيح تنفيذ عمليات الفحص والتعديل والاختبار وفق الصلاحيات الممنوحة.",
    },
    {
      title: "Frontend Agent Skills",
      year: 2025,
      url: "https://agentskills.io/",
      note: "ملفات تعليمات ومهارات قابلة لإعادة الاستخدام توجه Coding Agents إلى اتباع قواعد المشروع في بناء Components وResponsive Layouts وAccessibility وDesign Systems والاختبارات، بدل الاعتماد على Prompt عام في كل مهمة.",
    },
    {
      title: "Playwright MCP",
      year: 2025,
      url: "https://github.com/microsoft/playwright-mcp",
      note: "خادم MCP يتيح لوكلاء AI التفاعل مع المتصفح باستخدام Playwright، وفحص صفحات الويب والتنقل بينها والتعامل مع عناصر الواجهة والتحقق من السلوك الفعلي للتطبيق أثناء التطوير والاختبار.",
    },
    {
      title: "Storybook MCP",
      year: 2025,
      url: "https://storybook.js.org/",
      note: "تكامل يتيح لوكلاء AI الاستفادة من سياق مكونات Storybook وتوثيقها وحالاتها، لمساعدة المطور في اختيار المكونات الموجودة وإعادة استخدامها والتحقق من اتساق الواجهة مع Design System.",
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
        title: "Responsive Personal Portfolio Website",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        note: "إنشاء موقع Portfolio شخصي باستخدام HTML وCSS وJavaScript مع تصميم Responsive يعرض المهارات والمشروعات والخبرات.",
      },
      {
        id: "practice-2",
        title: "Modern Landing Page Development",
        url: "https://web.dev/learn/css/",
        note: "تصميم Landing Page احترافية لمنتج أو خدمة باستخدام CSS وFlexbox وGrid وAnimations مع الاهتمام بتجربة المستخدم.",
      },
      {
        id: "practice-3",
        title: "Responsive E-commerce Website",
        url: "https://www.frontendmentor.io/",
        note: "تطوير متجر إلكتروني متكامل يحتوي على صفحات المنتجات والتصنيفات وسلة التسوق وواجهة Checkout مع دعم جميع أحجام الشاشات.",
      },
      {
        id: "practice-4",
        title: "JavaScript Interactive Dashboard",
        url: "https://javascript.info/",
        note: "إنشاء Dashboard تفاعلية باستخدام JavaScript لعرض البيانات والإحصائيات والرسوم البيانية والتعامل مع المستخدم.",
      },
      {
        id: "practice-5",
        title: "React Task Management Application",
        url: "https://react.dev/learn",
        note: "بناء تطبيق لإدارة المهام باستخدام React مع Components وProps وState وHooks وإضافة وإزالة وتعديل المهام.",
      },
      {
        id: "practice-6",
        title: "React E-commerce Application",
        url: "https://react.dev/",
        note: "إنشاء متجر إلكتروني باستخدام React يتضمن Product Listing وProduct Details وShopping Cart وFiltering وSearch.",
      },
      {
        id: "practice-7",
        title: "API Integration Project",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
        note: "تطوير واجهة Frontend تتصل بواجهة REST API لجلب البيانات وعرضها ومعالجة Loading وError وEmpty States.",
      },
      {
        id: "practice-8",
        title: "Weather Application",
        url: "https://openweathermap.org/api",
        note: "إنشاء تطبيق طقس باستخدام JavaScript أو React مع API لعرض درجات الحرارة وحالة الطقس والبحث عن المدن.",
      },
      {
        id: "practice-9",
        title: "Authentication UI Development",
        url: "https://react.dev/learn",
        note: "تصميم وتنفيذ واجهات Login وRegister وForgot Password وReset Password مع Form Validation وحالات تسجيل الدخول.",
      },
      {
        id: "practice-10",
        title: "React Dashboard with Charts",
        url: "https://recharts.org/",
        note: "إنشاء لوحة تحكم باستخدام React وCharts لعرض المبيعات والإيرادات ومؤشرات الأداء والبيانات الإحصائية.",
      },
      {
        id: "practice-11",
        title: "CSS Animation Project",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations",
        note: "تنفيذ مجموعة من الحركات والتأثيرات البصرية باستخدام CSS Animations وTransitions وKeyframes لتحسين تجربة المستخدم.",
      },
      {
        id: "practice-12",
        title: "Advanced CSS Grid Layout",
        url: "https://css-tricks.com/snippets/css/complete-guide-grid/",
        note: "إنشاء تخطيطات معقدة باستخدام CSS Grid تشمل Dashboards وProduct Galleries وMagazine Layouts.",
      },
      {
        id: "practice-13",
        title: "Tailwind CSS Website",
        url: "https://tailwindcss.com/docs",
        note: "تطوير موقع كامل باستخدام Tailwind CSS وإنشاء مكونات واجهات قابلة لإعادة الاستخدام وتصميم Responsive.",
      },
      {
        id: "practice-14",
        title: "TypeScript React Application",
        url: "https://www.typescriptlang.org/docs/",
        note: "بناء تطبيق React باستخدام TypeScript مع تحديد Types وInterfaces وProps وAPI Response Types لتحسين جودة الكود.",
      },
      {
        id: "practice-15",
        title: "Next.js Website Development",
        url: "https://nextjs.org/docs",
        note: "تطوير موقع باستخدام Next.js مع App Router وLayouts وPages وServer Components وClient Components.",
      },
      {
        id: "practice-16",
        title: "Next.js Blog Platform",
        url: "https://nextjs.org/docs/app",
        note: "إنشاء منصة تدوين تحتوي على صفحات المقالات والتصنيفات والبحث وDynamic Routing وتحسين SEO.",
      },
      {
        id: "practice-17",
        title: "Frontend State Management",
        url: "https://redux-toolkit.js.org/",
        note: "تنفيذ تطبيق يستخدم Redux Toolkit لإدارة الحالة المشتركة بين المكونات والتعامل مع البيانات والعمليات غير المتزامنة.",
      },
      {
        id: "practice-18",
        title: "React Context API Project",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
        note: "إنشاء تطبيق لإدارة Theme وAuthentication وLanguage باستخدام React Context API وuseContext.",
      },
      {
        id: "practice-19",
        title: "Form Validation Application",
        url: "https://react-hook-form.com/",
        note: "إنشاء نماذج تسجيل وطلب خدمات باستخدام React Hook Form وZod مع التحقق من المدخلات وعرض رسائل الأخطاء.",
      },
      {
        id: "practice-20",
        title: "Reusable Component Library",
        url: "https://storybook.js.org/docs",
        note: "إنشاء مكتبة UI Components تشمل Buttons وInputs وModals وDropdowns وCards مع توثيقها باستخدام Storybook.",
      },
      {
        id: "practice-21",
        title: "Figma to React Implementation",
        url: "https://www.figma.com/",
        note: "تحويل تصميمات Figma إلى صفحات React دقيقة مع مطابقة الألوان والخطوط والمسافات والتخطيطات والتفاعلات.",
      },
      {
        id: "practice-22",
        title: "Accessibility Improvement Project",
        url: "https://www.w3.org/WAI/WCAG22/quickref/",
        note: "تحسين إمكانية الوصول للموقع باستخدام Semantic HTML وARIA وKeyboard Navigation وColor Contrast وفق WCAG.",
      },
      {
        id: "practice-23",
        title: "Frontend Performance Optimization",
        url: "https://web.dev/learn/performance/",
        note: "تحسين سرعة الموقع من خلال Code Splitting وLazy Loading وImage Optimization وتقليل JavaScript Bundle Size.",
      },
      {
        id: "practice-24",
        title: "Progressive Web Application",
        url: "https://web.dev/learn/pwa/",
        note: "إنشاء PWA تدعم التثبيت على الأجهزة وService Workers وOffline Experience وتحسين تجربة الاستخدام.",
      },
      {
        id: "practice-25",
        title: "Frontend Unit Testing",
        url: "https://vitest.dev/guide/",
        note: "كتابة Unit Tests لاختبار JavaScript Functions وReact Components والتحقق من صحة النتائج باستخدام Vitest.",
      },
      {
        id: "practice-26",
        title: "React Component Testing",
        url: "https://testing-library.com/docs/react-testing-library/intro/",
        note: "اختبار مكونات React من منظور المستخدم باستخدام React Testing Library والتحقق من التفاعلات والنتائج.",
      },
      {
        id: "practice-27",
        title: "End-to-End Testing Project",
        url: "https://playwright.dev/docs/intro",
        note: "إنشاء اختبارات End-to-End لسيناريوهات تسجيل الدخول والتصفح والبحث وإضافة المنتجات وإتمام الطلبات باستخدام Playwright.",
      },
      {
        id: "practice-28",
        title: "Frontend CI/CD Deployment",
        url: "https://docs.github.com/en/actions",
        note: "إعداد GitHub Actions لتشغيل Linting وTesting وBuild تلقائيًا عند تحديث الكود وتجهيز عملية النشر.",
      },
      {
        id: "practice-29",
        title: "Real-Time Chat Interface",
        url: "https://socket.io/docs/v4/",
        note: "تطوير واجهة محادثة تفاعلية باستخدام React وSocket.IO مع عرض الرسائل الفورية وحالات الاتصال والإشعارات.",
      },
      {
        id: "practice-30",
        title: "Complete Frontend Developer Portfolio",
        url: "https://github.com/",
        note: "إنشاء Portfolio احترافي يحتوي على مشروعات HTML وCSS وJavaScript وReact وTypeScript وNext.js والاختبارات وتحسين الأداء مع نشر جميع المشروعات.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "HTML Structure and Semantic Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        note: "مراجعة بنية HTML واستخدام Semantic Elements المناسبة والتحقق من ترتيب العناصر وإغلاق الوسوم بصورة صحيحة.",
      },
      {
        id: "troubleshooting-2",
        title: "CSS Styles Not Applying",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        note: "فحص CSS Selectors وSpecificity وInheritance وترتيب ملفات CSS والتأكد من عدم وجود قواعد تتعارض مع التنسيقات المطلوبة.",
      },
      {
        id: "troubleshooting-3",
        title: "Responsive Layout Issues",
        url: "https://web.dev/learn/design/",
        note: "مراجعة Media Queries وFlexbox وGrid وViewport Settings واختبار التصميم على أحجام شاشات وأجهزة مختلفة.",
      },
      {
        id: "troubleshooting-4",
        title: "Flexbox Alignment Problems",
        url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
        note: "مراجعة Flex Direction وJustify Content وAlign Items وFlex Wrap وأبعاد العناصر لتصحيح مشكلات المحاذاة والتوزيع.",
      },
      {
        id: "troubleshooting-5",
        title: "CSS Grid Layout Problems",
        url: "https://css-tricks.com/snippets/css/complete-guide-grid/",
        note: "مراجعة Grid Template Columns وRows وGap وGrid Areas والتأكد من توافق أحجام العناصر مع مساحة الحاوية.",
      },
      {
        id: "troubleshooting-6",
        title: "JavaScript Undefined or Null Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "فحص قيم المتغيرات ومصادر البيانات واستخدام Optional Chaining وNullish Coalescing والتحقق من وجود القيم قبل استخدامها.",
      },
      {
        id: "troubleshooting-7",
        title: "JavaScript Asynchronous Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
        note: "مراجعة Promises وAsync/Await وTry/Catch والتأكد من معالجة الأخطاء وانتظار العمليات غير المتزامنة بصورة صحيحة.",
      },
      {
        id: "troubleshooting-8",
        title: "DOM Manipulation Issues",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
        note: "التأكد من صحة DOM Selectors وتوقيت تنفيذ JavaScript والتحقق من وجود العناصر قبل التعامل معها.",
      },
      {
        id: "troubleshooting-9",
        title: "Event Listener Not Working",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
        note: "مراجعة Event Binding وEvent Propagation وEvent Delegation والتأكد من ربط الأحداث بالعناصر الصحيحة.",
      },
      {
        id: "troubleshooting-10",
        title: "API Request Failure",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
        note: "فحص API Endpoint وHTTP Method وHeaders وAuthentication وNetwork Response والتأكد من معالجة HTTP Errors.",
      },
      {
        id: "troubleshooting-11",
        title: "CORS Policy Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS",
        note: "مراجعة إعدادات Cross-Origin Resource Sharing والتنسيق مع فريق Backend لضبط Access-Control-Allow-Origin والـ Preflight Requests.",
      },
      {
        id: "troubleshooting-12",
        title: "React Component Not Rendering",
        url: "https://react.dev/learn",
        note: "مراجعة Component Structure وJSX وImports وConditional Rendering والتأكد من إرجاع العناصر بصورة صحيحة.",
      },
      {
        id: "troubleshooting-13",
        title: "React State Not Updating",
        url: "https://react.dev/reference/react/useState",
        note: "مراجعة State Updates واستخدام Setter Functions والتأكد من عدم تعديل Objects أو Arrays بصورة مباشرة.",
      },
      {
        id: "troubleshooting-14",
        title: "React Infinite Re-rendering",
        url: "https://react.dev/reference/react/useEffect",
        note: "مراجعة State Updates وuseEffect Dependencies والتأكد من عدم وجود تحديثات متكررة للحالة تؤدي إلى إعادة العرض باستمرار.",
      },
      {
        id: "troubleshooting-15",
        title: "React Props Drilling Problems",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
        note: "تحسين تمرير البيانات بين المكونات باستخدام Component Composition أو Context API أو State Management مناسب.",
      },
      {
        id: "troubleshooting-16",
        title: "React List Key Warnings",
        url: "https://react.dev/learn/rendering-lists",
        note: "إضافة Unique Keys ثابتة لعناصر القوائم باستخدام معرفات البيانات بدلًا من القيم غير المستقرة.",
      },
      {
        id: "troubleshooting-17",
        title: "React Form Validation Errors",
        url: "https://react-hook-form.com/",
        note: "مراجعة Form State وValidation Rules وInput Registration والتحقق من رسائل الخطأ والقيم المرسلة.",
      },
      {
        id: "troubleshooting-18",
        title: "React Context State Issues",
        url: "https://react.dev/reference/react/useContext",
        note: "التحقق من Provider Placement وContext Value والتأكد من أن المكونات المستهلكة تستخدم السياق الصحيح.",
      },
      {
        id: "troubleshooting-19",
        title: "TypeScript Type Errors",
        url: "https://www.typescriptlang.org/docs/",
        note: "مراجعة Type Definitions وInterfaces وGenerics وFunction Parameters وتصحيح عدم توافق أنواع البيانات.",
      },
      {
        id: "troubleshooting-20",
        title: "Next.js Hydration Errors",
        url: "https://nextjs.org/docs/messages/react-hydration-error",
        note: "مراجعة الاختلاف بين HTML الناتج من Server Rendering والواجهة المعروضة في المتصفح والتأكد من ثبات البيانات أثناء Hydration.",
      },
      {
        id: "troubleshooting-21",
        title: "Next.js Routing Problems",
        url: "https://nextjs.org/docs/app/building-your-application/routing",
        note: "مراجعة App Router وFile Structure وDynamic Routes وLayouts والتأكد من تطابق مسارات الصفحات مع بنية المشروع.",
      },
      {
        id: "troubleshooting-22",
        title: "Next.js Server and Client Component Errors",
        url: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
        note: "مراجعة حدود Server Components وClient Components والتأكد من استخدام Client Directives عند الحاجة إلى State أو Browser APIs.",
      },
      {
        id: "troubleshooting-23",
        title: "Frontend Build Failures",
        url: "https://vite.dev/guide/",
        note: "مراجعة Build Logs وDependencies وEnvironment Variables وImport Paths لتحديد أسباب فشل عملية Build.",
      },
      {
        id: "troubleshooting-24",
        title: "NPM Dependency Conflicts",
        url: "https://docs.npmjs.com/",
        note: "مراجعة Package Versions وDependency Tree وLock Files والتأكد من توافق المكتبات وإصداراتها.",
      },
      {
        id: "troubleshooting-25",
        title: "Frontend Performance and Slow Rendering",
        url: "https://web.dev/learn/performance/",
        note: "تحليل الأداء باستخدام Browser Performance Tools ومراجعة Large Bundles وUnnecessary Re-renders وHeavy Assets وتطبيق التحسينات المناسبة.",
      },
      {
        id: "troubleshooting-26",
        title: "Large Images and Slow Page Loading",
        url: "https://web.dev/learn/images/",
        note: "تحسين الصور باستخدام WebP وAVIF وResponsive Images وLazy Loading وتحديد أبعاد الصور لتقليل وقت التحميل.",
      },
      {
        id: "troubleshooting-27",
        title: "Cross-Browser Compatibility Issues",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        note: "اختبار الموقع على متصفحات مختلفة ومراجعة دعم CSS وJavaScript واستخدام Feature Detection وProgressive Enhancement.",
      },
      {
        id: "troubleshooting-28",
        title: "Accessibility and Keyboard Navigation Issues",
        url: "https://www.w3.org/WAI/WCAG22/quickref/",
        note: "مراجعة Semantic HTML وARIA Labels وKeyboard Navigation وFocus Management وColor Contrast لتحسين إمكانية الوصول.",
      },
      {
        id: "troubleshooting-29",
        title: "Frontend Security Vulnerabilities",
        url: "https://owasp.org/www-project-top-ten/",
        note: "مراجعة مخاطر XSS وUnsafe Rendering وSensitive Data Exposure واستخدام ممارسات آمنة في التعامل مع مدخلات المستخدم والبيانات.",
      },
      {
        id: "troubleshooting-30",
        title: "Frontend Deployment and Environment Errors",
        url: "https://vercel.com/docs",
        note: "مراجعة Environment Variables وBuild Configuration وDeployment Logs وRouting Settings والتأكد من تطابق بيئة الإنتاج مع إعدادات المشروع.",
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
          title: "مراجعة مهام اليوم",
          url: "https://www.atlassian.com/software/jira",
          note: "مراجعة المهام المسندة إليه على Jira وفهم المطلوب تنفيذه وتحديد الأولويات ومراجعة المتطلبات والتصميمات المرتبطة بكل مهمة.",
        },
        {
          id: "junior-day-2",
          title: "كتابة HTML Structure",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
          note: "إنشاء هيكل صفحات الويب باستخدام HTML وSemantic Elements وتنظيم المحتوى والعناوين والنماذج والروابط.",
        },
        {
          id: "junior-day-3",
          title: "تنسيق الصفحات باستخدام CSS",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
          note: "تنفيذ تصميم الصفحات باستخدام CSS وتطبيق الألوان والخطوط والمسافات وFlexbox وGrid بما يتوافق مع التصميم المطلوب.",
        },
        {
          id: "junior-day-4",
          title: "تنفيذ Responsive Design",
          url: "https://web.dev/learn/design/",
          note: "ضبط واجهات الموقع لتعمل على Desktop وTablet وMobile باستخدام Media Queries والتأكد من تناسب العناصر مع أحجام الشاشات المختلفة.",
        },
        {
          id: "junior-day-5",
          title: "إضافة التفاعلات باستخدام JavaScript",
          url: "https://javascript.info/",
          note: "تنفيذ التفاعلات الأساسية مثل Dropdown Menus وModals وTabs وForm Validation وEvent Handling.",
        },
        {
          id: "junior-day-6",
          title: "تطوير React Components",
          url: "https://react.dev/learn",
          note: "إنشاء Components قابلة لإعادة الاستخدام واستخدام Props وState وJSX لتنظيم صفحات التطبيق.",
        },
        {
          id: "junior-day-7",
          title: "ربط الواجهات بواجهات API",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
          note: "استخدام Fetch API لجلب البيانات من Backend وعرضها داخل الواجهة ومعالجة حالات Loading وError.",
        },
        {
          id: "junior-day-8",
          title: "تنفيذ صفحات Figma",
          url: "https://www.figma.com/",
          note: "تحويل تصميمات Figma إلى واجهات HTML وCSS وReact مع الالتزام بالأبعاد والألوان والخطوط والتفاصيل البصرية.",
        },
        {
          id: "junior-day-9",
          title: "تصحيح أخطاء الواجهة",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "استخدام Chrome DevTools لفحص العناصر ومراجعة Console Errors وNetwork Requests واكتشاف مشكلات التنسيق والتفاعلات.",
        },
        {
          id: "junior-day-10",
          title: "اختبار الصفحات على المتصفحات",
          url: "https://developer.mozilla.org/en-US/docs/Web",
          note: "التأكد من عمل الصفحات على Chrome وFirefox وEdge واختبار Responsive Layout وسلوك العناصر المختلفة.",
        },
        {
          id: "junior-day-11",
          title: "استخدام Git في إدارة الكود",
          url: "https://git-scm.com/doc",
          note: "تنظيم التعديلات باستخدام Git وإنشاء Branches وCommits ورفع التحديثات إلى GitHub للمراجعة.",
        },
        {
          id: "junior-day-12",
          title: "حضور اجتماعات الفريق",
          url: "https://scrumguides.org/",
          note: "المشاركة في Daily Stand-up ومناقشة المهام المنجزة والمشكلات التي تواجهه والتنسيق مع UI/UX وBackend وQA.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تخطيط مهام فريق Frontend",
          url: "https://www.atlassian.com/agile/project-management",
          note: "مراجعة أولويات المشروع وتوزيع المهام على المطورين وتحديد المسؤوليات والتأكد من وضوح المتطلبات ومواعيد التسليم.",
        },
        {
          id: "senior-day-2",
          title: "تصميم Frontend Architecture",
          url: "https://react.dev/learn",
          note: "تحديد بنية التطبيق وتنظيم Modules وComponents وFeatures وRouting وState Management بما يحقق قابلية الصيانة والتوسع.",
        },
        {
          id: "senior-day-3",
          title: "مراجعة الكود البرمجي",
          url: "https://github.com/features/code-review",
          note: "إجراء Code Reviews لمراجعة جودة الكود وقابلية القراءة وإعادة الاستخدام والأمان والأداء والالتزام بمعايير المشروع.",
        },
        {
          id: "senior-day-4",
          title: "تطوير Design System",
          url: "https://storybook.js.org/docs",
          note: "قيادة تطوير Design System موحد يشمل الألوان والخطوط والمسافات والمكونات المشتركة ومعايير استخدام الواجهات.",
        },
        {
          id: "senior-day-5",
          title: "إدارة React State Architecture",
          url: "https://redux-toolkit.js.org/",
          note: "اختيار وتنظيم آليات إدارة الحالة داخل التطبيق وتحديد متى يتم استخدام Local State أو Context API أو Redux Toolkit.",
        },
        {
          id: "senior-day-6",
          title: "مراجعة تكامل Frontend مع Backend",
          url: "https://swagger.io/specification/",
          note: "مراجعة API Contracts وData Models وAuthentication وError Handling والتنسيق مع Backend Developers لضمان تكامل الواجهات والخدمات.",
        },
        {
          id: "senior-day-7",
          title: "تحسين Frontend Performance",
          url: "https://web.dev/learn/performance/",
          note: "تحليل Core Web Vitals وBundle Size وRendering Performance وتنفيذ Code Splitting وLazy Loading وتحسين تحميل الموارد.",
        },
        {
          id: "senior-day-8",
          title: "قيادة تطوير Next.js Applications",
          url: "https://nextjs.org/docs",
          note: "الإشراف على تطوير التطبيقات باستخدام Next.js ومراجعة Routing وRendering Strategies وServer Components وSEO.",
        },
        {
          id: "senior-day-9",
          title: "إدارة Frontend Testing Strategy",
          url: "https://playwright.dev/docs/intro",
          note: "تحديد استراتيجية الاختبارات وتشمل Unit Testing وComponent Testing وIntegration Testing وEnd-to-End Testing بالتعاون مع QA.",
        },
        {
          id: "senior-day-10",
          title: "مراجعة Accessibility Compliance",
          url: "https://www.w3.org/WAI/WCAG22/quickref/",
          note: "مراجعة التزام الواجهات بمعايير WCAG والتحقق من دعم Keyboard Navigation وScreen Readers وSemantic HTML.",
        },
        {
          id: "senior-day-11",
          title: "إدارة Frontend CI/CD",
          url: "https://docs.github.com/en/actions",
          note: "مراجعة Pipelines الخاصة بالاختبارات وLinting وBuild وDeployment والتأكد من جودة الكود قبل دمجه ونشره.",
        },
        {
          id: "senior-day-12",
          title: "حل المشكلات التقنية المعقدة",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "تحليل المشكلات المتعلقة بالأداء والذاكرة وRendering وAPI Integration والتنسيق مع الفرق المختلفة للوصول إلى حلول مستقرة.",
        },
        {
          id: "senior-day-13",
          title: "مراجعة Frontend Security",
          url: "https://owasp.org/www-project-top-ten/",
          note: "مراجعة ممارسات الأمان داخل الواجهات والتأكد من سلامة التعامل مع مدخلات المستخدم وAuthentication وSensitive Data.",
        },
        {
          id: "senior-day-14",
          title: "التنسيق مع UI/UX Designers",
          url: "https://www.figma.com/",
          note: "مراجعة التصميمات الجديدة ومناقشة تجربة المستخدم والتأكد من إمكانية تنفيذ المكونات والتفاعلات وفق المعايير التقنية.",
        },
        {
          id: "senior-day-15",
          title: "إدارة Technical Debt",
          url: "https://martinfowler.com/bliki/TechnicalDebt.html",
          note: "تحديد الأجزاء التي تحتاج إلى Refactoring ومعالجة التكرار والتعقيد وتحسين بنية المشروع دون التأثير على الوظائف الحالية.",
        },
        {
          id: "senior-day-16",
          title: "تقييم التقنيات والمكتبات الجديدة",
          url: "https://developer.mozilla.org/en-US/docs/Web",
          note: "تقييم Frameworks وLibraries وأدوات التطوير الجديدة من حيث الأداء والاستقرار والتوافق والتكلفة ومدى ملاءمتها للمشروع.",
        },
        {
          id: "senior-day-17",
          title: "متابعة Frontend Production Issues",
          url: "https://sentry.io/",
          note: "مراجعة تقارير الأخطاء ومراقبة الأداء في بيئة الإنتاج وتحليل المشكلات المتكررة وتحديد أولويات الإصلاح.",
        },
        {
          id: "senior-day-18",
          title: "توجيه وتدريب المطورين",
          url: "https://github.com/",
          note: "تقديم Technical Guidance للمطورين الأقل خبرة ومراجعة تنفيذ المهام ومشاركة أفضل الممارسات في كتابة الكود وبناء الواجهات.",
        },
      ],

aiAssisted: {
  research: {
    title: "Frontend Research with AI",
    description:
      "استخدام أدوات الذكاء الاصطناعي للبحث في تقنيات Frontend والـ Frameworks والـ Libraries ومعايير تطوير الواجهات، ومقارنة الحلول قبل اختيار التقنية المناسبة للمشروع.",
    days: [
      {
        id: "ai-research-1",
        title: "Research Frontend Frameworks",
        url: "https://react.dev/",
        note: "يستخدم المطور ChatGPT أو Claude أو Perplexity لمقارنة React وVue وAngular وSvelte من حيث Component Architecture وState Management وPerformance وEcosystem، ثم يراجع الوثائق الرسمية ويقيّم مدى ملاءمة كل Framework لطبيعة المشروع."
      },
      {
        id: "ai-research-2",
        title: "Research JavaScript Libraries",
        url: "https://www.npmjs.com/",
        note: "يستخدم المطور ChatGPT أو Claude للبحث عن Libraries مناسبة لمهام مثل Form Validation وData Fetching وAnimations وDate Handling، ومقارنة حجم المكتبة واعتمادياتها وتوافقها مع المشروع، ثم يتحقق من الإصدارات والتحديثات وعدد الاعتماديات من npm والوثائق الرسمية."
      },
      {
        id: "ai-research-3",
        title: "Research UI Component Libraries",
        url: "https://ui.shadcn.com/",
        note: "يستخدم المطور ChatGPT أو Perplexity لمقارنة أدوات بناء الواجهات مثل shadcn/ui وMUI وAnt Design وChakra UI، وتحليل Customization وAccessibility وTheming وComponent APIs، ثم يختار المكتبة التي تتناسب مع Design System الخاص بالمشروع."
      },
      {
        id: "ai-research-4",
        title: "Research Frontend Performance Techniques",
        url: "https://web.dev/learn/performance/",
        note: "يستخدم المطور ChatGPT أو Claude للبحث عن حلول تحسين Rendering وBundle Size وCode Splitting وLazy Loading وImage Optimization، ثم يراجع التوصيات مع web.dev وChrome DevTools ويحدد التحسينات المناسبة بناءً على قياسات فعلية."
      },
      {
        id: "ai-research-5",
        title: "Research Accessibility Standards",
        url: "https://www.w3.org/WAI/WCAG22/quickref/",
        note: "يستخدم المطور ChatGPT أو Claude لفهم متطلبات WCAG وطرق تطبيق Semantic HTML وARIA Attributes وKeyboard Navigation وScreen Reader Support، ثم يراجع المعايير الرسمية ويختبر الواجهة باستخدام أدوات Accessibility Testing."
      },
      {
        id: "ai-research-6",
        title: "Research Frontend Security Practices",
        url: "https://cheatsheetseries.owasp.org/",
        note: "يستخدم المطور ChatGPT أو Claude للبحث عن مخاطر Frontend Security مثل Cross-Site Scripting وCross-Site Request Forgery وInsecure Token Storage وDependency Vulnerabilities، ثم يراجع OWASP Cheat Sheet Series ويحدد ممارسات الحماية المناسبة."
      }
    ]
  },

  analysis: {
    title: "Frontend Analysis with AI",
    description:
      "استخدام أدوات AI لتحليل الكود والواجهات والأداء والأخطاء وتجربة المستخدم، واكتشاف المشكلات وتحديد التحسينات المطلوبة.",
    days: [
      {
        id: "ai-analysis-1",
        title: "Analyze Frontend Codebase",
        url: "https://docs.github.com/en/copilot",
        note: "يستخدم المطور GitHub Copilot Chat أو Cursor أو Claude Code لفهم Project Structure وتتبع العلاقات بين Components وHooks وServices وRoutes وState Management، وتحديد الملفات المتأثرة بالمهمة وتحليل تأثير التعديلات قبل تنفيذها."
      },
      {
        id: "ai-analysis-2",
        title: "Analyze UI Implementation against Figma",
        url: "https://www.figma.com/",
        note: "يستخدم المطور Claude أو ChatGPT مع Screenshots وتصميمات Figma لمقارنة الواجهة المنفذة بالتصميم، واكتشاف الاختلافات في Spacing وTypography وColors وComponent Dimensions وResponsive Behavior، ثم يتحقق من التفاصيل باستخدام Browser DevTools."
      },
      {
        id: "ai-analysis-3",
        title: "Analyze Frontend Runtime Errors",
        url: "https://sentry.io/",
        note: "يستخدم المطور Sentry مع أدوات مثل Claude أو ChatGPT لتحليل Stack Traces وBrowser Errors وFailed Requests بعد إزالة البيانات الحساسة، وتصنيف المشكلات حسب تكرارها وتأثيرها على المستخدمين، ثم يتتبع السبب داخل الكود ويختبر الإصلاح."
      },
      {
        id: "ai-analysis-4",
        title: "Analyze React Rendering Performance",
        url: "https://react.dev/learn/react-developer-tools",
        note: "يستخدم المطور React Developer Tools وProfiler لجمع معلومات عن Component Re-renders وRendering Time، ثم يستعين بـ Claude أو ChatGPT لتفسير النتائج واكتشاف احتمالات Unnecessary Re-renders وExpensive Components ومشكلات State Updates، ويتحقق من التحسينات بالقياس قبل وبعد."
      },
      {
        id: "ai-analysis-5",
        title: "Analyze Core Web Vitals",
        url: "https://pagespeed.web.dev/",
        note: "يستخدم المطور ChatGPT أو Claude لتحليل تقارير Lighthouse وPageSpeed Insights ومؤشرات LCP وINP وCLS، وتحديد أسباب بطء تحميل الصفحات أو تأخر التفاعل أو تحرك العناصر، ثم يراجع النتائج باستخدام Chrome DevTools وWeb Vitals."
      },
      {
        id: "ai-analysis-6",
        title: "Analyze Frontend Accessibility",
        url: "https://www.deque.com/axe/devtools/",
        note: "يستخدم المطور axe DevTools أو Lighthouse لاكتشاف Accessibility Violations، ويستعين بـ ChatGPT أو Claude لفهم أسبابها واقتراح إصلاحات Semantic HTML وARIA وColor Contrast وKeyboard Navigation، ثم يعيد الاختبار ويتحقق من سلوك الواجهة مع أدوات الوصول."
      },
      {
        id: "ai-analysis-7",
        title: "Analyze Frontend Bundle Size",
        url: "https://bundlephobia.com/",
        note: "يستخدم المطور ChatGPT أو Claude لتحليل Bundle Reports وDependency Trees واكتشاف المكتبات كبيرة الحجم والـ Duplicate Dependencies والـ Unused Code، ويستخدم أدوات مثل Bundlephobia وWebpack Bundle Analyzer لتحديد فرص Tree Shaking وCode Splitting وتقليل حجم الملفات."
      }
    ]
  },

  production: {
    title: "Frontend Production with AI",
    description:
      "استخدام أدوات AI للمساعدة في إنتاج Components وPages وStyling وAPI Integrations وTests وDocumentation، مع مراجعة جودة الكود وسلوكه قبل دمجه.",
    days: [
      {
        id: "ai-production-1",
        title: "Generate React Components",
        url: "https://react.dev/",
        note: "يستخدم المطور GitHub Copilot أو Cursor أو Claude Code لتوليد React Components بناءً على متطلبات الواجهة، مثل Cards وTables وNavigation Bars وModals وReusable Form Components، ثم يراجع Props وState وComponent Composition ويتأكد من قابلية إعادة الاستخدام."
      },
      {
        id: "ai-production-2",
        title: "Convert Figma Designs into Frontend Code",
        url: "https://www.figma.com/",
        note: "يستخدم المطور Figma مع أدوات مثل Builder.io Visual Copilot أو Anima لتحويل التصميمات إلى مسودات React وHTML وCSS، ثم يراجع Responsive Layout وTypography وSpacing وComponent Structure ويعيد تنظيم الكود ليتوافق مع معايير المشروع."
      },
      {
        id: "ai-production-3",
        title: "Generate Responsive CSS Layouts",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        note: "يستخدم المطور GitHub Copilot أو Cursor لتوليد CSS وFlexbox وGrid وMedia Queries من وصف التصميم، ويطلب اقتراح Responsive Breakpoints وLayout Adjustments، ثم يختبر النتائج على أحجام شاشات مختلفة ويتأكد من عدم حدوث Overflow أو Layout Shifts."
      },
      {
        id: "ai-production-4",
        title: "Generate Frontend Forms and Validation",
        url: "https://react-hook-form.com/",
        note: "يستخدم المطور Claude Code أو GitHub Copilot لإنشاء Forms باستخدام React Hook Form وZod، بما يشمل Input Fields وValidation Rules وError Messages وConditional Fields، ثم يختبر Required Fields وInvalid Inputs وSubmission States والحالات غير المتوقعة."
      },
      {
        id: "ai-production-5",
        title: "Integrate Frontend with REST APIs",
        url: "https://tanstack.com/query/latest",
        note: "يستخدم المطور Cursor أو GitHub Copilot لإنشاء API Services وربط React Components بالـ Backend باستخدام Fetch أو Axios وTanStack Query، مع إعداد Loading وError وRetry وCaching وData Refetching، ثم يراجع API Contracts ويتحقق من التعامل الصحيح مع Responses."
      },
      {
        id: "ai-production-6",
        title: "Generate Next.js Pages and Components",
        url: "https://nextjs.org/docs",
        note: "يستخدم المطور Claude Code أو Cursor لتوليد Next.js App Router Pages وLayouts وServer Components وClient Components وDynamic Routes، ثم يراجع Rendering Strategy وData Fetching وMetadata وSEO وServer/Client Boundaries."
      },
      {
        id: "ai-production-7",
        title: "Generate Frontend Unit and Component Tests",
        url: "https://vitest.dev/",
        note: "يستخدم المطور GitHub Copilot أو Qodo لتوليد Unit Tests وComponent Tests باستخدام Vitest وReact Testing Library، ويطلب تغطية User Interactions وProps وState Changes وForm Validation وError States، ثم يشغل الاختبارات ويراجع صحة Assertions."
      },
      {
        id: "ai-production-8",
        title: "Generate End-to-End Tests",
        url: "https://playwright.dev/",
        note: "يستخدم المطور Claude Code أو GitHub Copilot لإنشاء Playwright Tests تحاكي User Journeys مثل تسجيل الدخول والبحث وإضافة المنتجات وإرسال النماذج، ثم يشغل الاختبارات على المتصفحات المختلفة ويراجع Screenshots وTraces عند حدوث فشل."
      },
      {
        id: "ai-production-9",
        title: "Refactor Frontend Code",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        note: "يستخدم المطور Claude Code أو Cursor لتحليل Components الكبيرة واقتراح تقسيمها إلى وحدات أصغر، وتقليل تكرار الكود وتحسين Hooks وSeparation of Concerns، ثم يراجع Git Diff ويشغل Tests وLinting للتأكد من عدم تغيير السلوك الحالي."
      },
      {
        id: "ai-production-10",
        title: "Generate Frontend Technical Documentation",
        url: "https://storybook.js.org/docs",
        note: "يستخدم المطور GitHub Copilot أو Claude Code لإعداد Component Documentation وProps Descriptions وUsage Examples وStorybook Stories، ثم يراجع التوثيق ليتأكد من مطابقته للكود الفعلي ويسهل على أعضاء الفريق استخدام المكونات."
      }
    ]
  },

  automation: {
    title: "Frontend Workflow Automation with AI",
    description:
      "ربط أدوات AI بمنصات التطوير والاختبار والتصميم وأدوات إدارة المشروعات لأتمتة مراجعة الكود والاختبارات والتوثيق ومتابعة أخطاء الواجهة.",
    days: [
      {
        id: "ai-automation-1",
        title: "Automate Frontend Pull Request Reviews",
        url: "https://www.coderabbit.ai/",
        note: "يربط المطور CodeRabbit مع GitHub Repository لمراجعة Pull Requests تلقائيًا واكتشاف احتمالات Bugs وCode Quality Issues وSecurity Problems، ويستخدم GitHub Actions لتشغيل Linting وTests، ثم يراجع المطور التعليقات ويقرر التعديلات التي سيتم اعتمادها."
      },
      {
        id: "ai-automation-2",
        title: "Automate Frontend Testing Pipelines",
        url: "https://docs.github.com/en/actions",
        note: "يستخدم المطور GitHub Actions لتشغيل Workflow عند Push أو Pull Request، بحيث يتم تنفيذ ESLint وTypeScript Checks وVitest وPlaywright وProduction Build، ويمكن استخدام GitHub Copilot للمساعدة في إنشاء Workflow Configuration ومراجعة نتائج الفشل."
      },
      {
        id: "ai-automation-3",
        title: "Automate UI Regression Testing",
        url: "https://percy.io/",
        note: "يستخدم المطور Playwright مع Percy أو Chromatic لتصوير الواجهات ومقارنة Screenshots بين الإصدارات واكتشاف Visual Regressions، ويستعين بـ AI Tools لتلخيص الاختلافات وتحديد المكونات المتأثرة، ثم يراجع التغييرات البصرية قبل اعتمادها."
      },
      {
        id: "ai-automation-4",
        title: "Automate Frontend Error Notifications",
        url: "https://n8n.io/",
        note: "يربط المطور Sentry مع n8n لاستقبال Error Events الجديدة، ثم يستخدم OpenAI API أو Claude API لتصنيف الأخطاء حسب النوع والتأثير والصفحات المتأثرة، ويرسل ملخصًا إلى Slack أو Jira مع الاحتفاظ برابط الخطأ الأصلي للمراجعة."
      },
      {
        id: "ai-automation-5",
        title: "Automate Design-to-Development Handoffs",
        url: "https://www.figma.com/developers/api",
        note: "يربط المطور Figma API مع n8n أو أدوات Automation لمتابعة تغييرات التصميمات واستخراج معلومات Components وDesign Tokens، ثم يستخدم AI API لإعداد ملخص بالتغييرات وإرساله إلى فريق Frontend أو إنشاء مهام مراجعة في Jira."
      },
      {
        id: "ai-automation-6",
        title: "Automate Frontend Documentation Updates",
        url: "https://docs.github.com/en/actions",
        note: "يستخدم GitHub Actions لمتابعة تغييرات Components وAPI Interfaces وStorybook Files، ثم يرسل الملفات المتأثرة إلى Claude API أو OpenAI API لإعداد مسودات تحديث Documentation وUsage Examples، ويطلب مراجعة المطور قبل دمج التحديثات."
      },
      {
        id: "ai-automation-7",
        title: "Automate Dependency Security Checks",
        url: "https://docs.npmjs.com/auditing-package-dependencies-for-security-vulnerabilities",
        note: "يستخدم المطور GitHub Actions لتشغيل npm audit وDependabot Security Updates عند تغييرات Dependencies، ويستعين بـ GitHub Copilot أو Claude لفهم تقارير الثغرات وتقييم تأثير تحديث الحزم، ثم يختبر التحديثات قبل دمجها."
      }
    ]
  },

  appBuilder: {
    title: "AI App Builders & Frontend Generation",
    description:
      "استخدام منصات AI لبناء واجهات ومواقع وتطبيقات تفاعلية من وصف المتطلبات أو التصميمات، وتوليد Pages وComponents وRouting وAPI Integrations، ثم مراجعة الكود وتجربة المستخدم والأداء قبل النشر.",
    days: [
      {
        id: "ai-app-builder-1",
        title: "Generate Complete Web Applications from Prompts",
        url: "https://lovable.dev/",
        note: "يستخدم المطور Lovable لوصف فكرة التطبيق والصفحات والوظائف المطلوبة، مثل إنشاء SaaS Dashboard أو Customer Portal أو E-commerce Interface، ويطلب توليد واجهات React وربطها بخدمات مثل Supabase. يراجع Routing وComponents وAuthentication وDatabase Integrations ويتأكد من أن التطبيق يطابق المتطلبات الفعلية."
      },
      {
        id: "ai-app-builder-2",
        title: "Generate React and Next.js Interfaces",
        url: "https://v0.app/",
        note: "يستخدم المطور v0 لتوليد React وNext.js UI من وصف نصي أو صور مرجعية، مع استخدام Tailwind CSS وshadcn/ui في بناء Components مثل Dashboards وLanding Pages وTables وForms. ينقل الكود إلى المشروع ويراجع Component Structure وResponsive Behavior وAccessibility قبل اعتماده."
      },
      {
        id: "ai-app-builder-3",
        title: "Build Full-Stack Applications with AI",
        url: "https://bolt.new/",
        note: "يستخدم المطور Bolt.new لوصف تطبيق متكامل وتوليد واجهاته وكود المشروع وتشغيله داخل بيئة التطوير، مع إمكانية ربطه بخدمات مثل Supabase. يراجع Frontend Architecture وAPI Integrations وDatabase Connections وAuthentication، ويختبر الوظائف الأساسية قبل نشر التطبيق."
      },
      {
        id: "ai-app-builder-4",
        title: "Generate and Run Web Applications in the Browser",
        url: "https://replit.com/ai",
        note: "يستخدم المطور Replit Agent لوصف تطبيق ويب مطلوب، مثل CRM Dashboard أو Booking Platform أو Project Management Tool، ويطلب إنشاء صفحات React وNavigation وForms وAPI Connections وتشغيل التطبيق داخل Replit. يختبر User Flows ويتحقق من الكود الناتج والـ Dependencies قبل نشره."
      },
      {
        id: "ai-app-builder-5",
        title: "Convert Figma Designs into Working Interfaces",
        url: "https://www.builder.io/",
        note: "يستخدم المطور Builder.io Visual Copilot لتحويل تصميمات Figma إلى مسودات Frontend Code باستخدام Frameworks مثل React، ثم ينقل المكونات إلى المشروع ويراجع CSS وResponsive Layout وComponent Reusability، ويعدل الكود ليتوافق مع Design System الحالي."
      },
      {
        id: "ai-app-builder-6",
        title: "Generate Interactive UI Prototypes",
        url: "https://www.figma.com/make/",
        note: "يستخدم المطور Figma Make لتحويل وصف تجربة المستخدم أو الأفكار والتصميمات إلى Interactive Prototypes، ويجرب Navigation وUser Flows وInteractions قبل بدء التطوير الكامل. يراجع قابلية تنفيذ الواجهات ويستخدم النتائج للتنسيق مع UI/UX Designers."
      },
      {
        id: "ai-app-builder-7",
        title: "Generate Admin Dashboards and Data Interfaces",
        url: "https://v0.app/",
        note: "يستخدم المطور v0 لتوليد Admin Dashboards تحتوي على Data Tables وCharts وFilters وSearch وForms وSidebar Navigation باستخدام React وshadcn/ui. يربط المكونات بمصادر البيانات الحقيقية ويراجع Loading States وEmpty States وError Handling وصلاحيات الوصول."
      },
      {
        id: "ai-app-builder-8",
        title: "Generate Responsive Landing Pages",
        url: "https://www.framer.com/ai/",
        note: "يستخدم المطور Framer AI لتوليد Landing Pages من وصف المنتج والجمهور المستهدف والأقسام المطلوبة، مع تجهيز Layouts وTypography وResponsive Design. يراجع المحتوى والتسلسل البصري وسلوك الصفحة على الموبايل ويضبط SEO وPerformance قبل النشر."
      },
      {
        id: "ai-app-builder-9",
        title: "Build AI-Powered Frontend Features",
        url: "https://platform.openai.com/docs/",
        note: "يستخدم المطور Cursor أو Claude Code لإنشاء واجهات تفاعلية لخصائص AI مثل Chat Interfaces وAI Search وContent Generation وFile Upload Experiences، ويربطها بـ Backend APIs التي تستدعي OpenAI API أو غيرها من مزودي النماذج. يراجع Streaming Responses وLoading States وError Handling، ويتأكد من عدم وضع API Keys أو الأسرار داخل Frontend Code."
      },
      {
        id: "ai-app-builder-10",
        title: "Generate Frontend Code from Natural Language",
        url: "https://www.cursor.com/",
        note: "يستخدم المطور Cursor Agent لوصف تعديلات على مشروع قائم، مثل إنشاء صفحة جديدة أو إضافة Component أو بناء Navigation Flow أو إعادة تصميم Form، ويطلب من الأداة قراءة الملفات المرتبطة وتنفيذ التعديلات. يراجع الملفات المعدلة وGit Diff ويشغل Tests وBuild للتأكد من سلامة التطبيق."
      },
      {
        id: "ai-app-builder-11",
        title: "Test AI-Generated Applications",
        url: "https://playwright.dev/",
        note: "يستخدم المطور Claude Code أو GitHub Copilot لتوليد Playwright Tests للتطبيقات المنشأة بواسطة AI Builders، ويختبر Navigation وForms وAuthentication وResponsive Layout وAPI Interactions. يراجع Test Results وScreenshots وBrowser Traces ويصلح المشكلات قبل النشر."
      },
      {
        id: "ai-app-builder-12",
        title: "Prepare AI-Generated Applications for Production",
        url: "https://vercel.com/",
        note: "يستخدم المطور Vercel لنشر تطبيقات React وNext.js التي تم إنشاؤها أو تطويرها باستخدام v0 أو Lovable أو Cursor، ويجهز Environment Variables وBuild Settings وPreview Deployments وProduction Domains. يراجع Build Logs وRuntime Errors وPerformance وSecurity Settings قبل إتاحة التطبيق للمستخدمين."
      }
    ]
  }
},

aiAgent: {
  singleAgent: {
    title: "AI Frontend Developer Agent",
    description:
      "استخدام Coding Agents لديها صلاحية قراءة ملفات المشروع وتعديل الكود وتشغيل الأوامر والاختبارات لتنفيذ مهام Frontend متعددة الخطوات، مع مراجعة المطور للتغييرات والنتائج قبل دمجها.",
    days: [
      {
        id: "ai-agent-single-1",
        title: "Build Complete Frontend Features",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        note: "يستخدم المطور Claude Code أو Cursor Agent لقراءة المشروع وفهم بنيته، ثم يطلب تنفيذ Feature كاملة تشمل React Components وRouting وState Management وAPI Integration وForm Validation. ينفذ الـ Agent التعديلات داخل الملفات ويشغل الأوامر والاختبارات، بينما يراجع المطور Architecture وBusiness Requirements والنتيجة النهائية."
      },
      {
        id: "ai-agent-single-2",
        title: "Implement Figma Designs into Existing Projects",
        url: "https://www.cursor.com/",
        note: "يعطي المطور Cursor Agent أو Claude Code التصميمات والمتطلبات، ويطلب منه فحص المشروع وتحديد المكونات والملفات المطلوبة ثم تنفيذ الواجهة باستخدام React وCSS أو Tailwind. يراجع المطور Pixel Accuracy وResponsive Layout وDesign System Consistency قبل اعتماد التعديلات."
      },
      {
        id: "ai-agent-single-3",
        title: "Debug and Fix Frontend Issues",
        url: "https://docs.github.com/en/copilot",
        note: "يستخدم المطور GitHub Copilot Coding Agent أو Claude Code لتحليل Bug Report وStack Trace، وفحص الملفات المرتبطة وإعادة إنتاج المشكلة محليًا، ثم تنفيذ الإصلاح وإضافة Regression Tests. يراجع المطور سبب المشكلة والتغييرات ويتأكد من عدم ظهور أخطاء جديدة."
      },
      {
        id: "ai-agent-single-4",
        title: "Refactor Frontend Architecture",
        url: "https://www.cursor.com/",
        note: "يطلب المطور من Cursor Agent أو Claude Code تحليل مشروع Frontend وتحديد Components المتكررة والملفات شديدة التعقيد، ثم تنفيذ Refactoring وتقسيم Features وتنظيم Hooks وServices. يشغل الـ Agent Tests وLinting، ويراجع المطور Git Diff ويتأكد من الحفاظ على السلوك الحالي."
      },
      {
        id: "ai-agent-single-5",
        title: "Generate and Execute Frontend Tests",
        url: "https://playwright.dev/",
        note: "يستخدم المطور Claude Code أو Cursor Agent لتحليل User Flows وإنشاء Unit وIntegration وEnd-to-End Tests باستخدام Vitest وReact Testing Library وPlaywright، ثم تشغيل الاختبارات وتحليل حالات الفشل وإصلاحها. يراجع المطور جودة Test Coverage وصحة السيناريوهات قبل اعتماد النتائج."
      },
      {
        id: "ai-agent-single-6",
        title: "Optimize Frontend Performance",
        url: "https://web.dev/learn/performance/",
        note: "يمنح المطور Claude Code أو Cursor Agent إمكانية فحص المشروع وتقارير Performance، ويطلب تحليل Bundle Size وRendering وImage Loading وCode Splitting وتنفيذ التحسينات المقترحة. يقارن المطور القياسات قبل وبعد باستخدام Lighthouse وChrome DevTools ويتأكد من عدم التأثير على تجربة المستخدم."
      },
      {
        id: "ai-agent-single-7",
        title: "Review and Prepare Pull Requests",
        url: "https://github.com/features/copilot",
        note: "يستخدم المطور GitHub Copilot Coding Agent أو Claude Code لمراجعة التغييرات وتشغيل Tests وLinting وإنشاء Pull Request يحتوي على ملخص التعديلات والملفات المتأثرة. يراجع المطور الكود والاختبارات والصلاحيات قبل الموافقة على الدمج."
      }
    ]
  },

  multiAgent: {
    title: "Multi-Agent Frontend Development Team",
    description:
      "تقسيم تطوير Frontend Feature بين مجموعة Agents متخصصة تتعاون من خلال Orchestration Framework مثل LangGraph؛ بحيث يتولى كل Agent مرحلة البحث والتحليل والتنفيذ والاختبار، بينما يراجع Supervisor النتائج ويتأكد من اكتمال المهمة.",
    agents: {
      researchAgent: {
        title: "Frontend Research Agent",
        description:
          "مسؤول عن فهم المتطلبات والبحث في التقنيات والوثائق الرسمية وتحديد الحلول المناسبة قبل بدء التنفيذ.",
        days: [
          {
            id: "ai-multi-research-1",
            title: "Research Frontend Implementation Options",
            url: "https://react.dev/",
            note: "يستقبل Research Agent متطلبات Feature جديدة ويستخدم أدوات مثل Perplexity وClaude للبحث عن React Patterns وLibraries وImplementation Approaches، ويراجع الوثائق الرسمية ويجهز تقريرًا يقارن الحلول ومخاطرها واعتمادياتها."
          },
          {
            id: "ai-multi-research-2",
            title: "Research Existing Project Standards",
            url: "https://docs.github.com/en/copilot",
            note: "يستخدم Research Agent أدوات مثل GitHub Copilot أو Claude Code لفحص Documentation وPackage Files وProject Conventions واستخراج قواعد Coding Style وComponent Structure وTesting Strategy، ثم يقدم ملخصًا لباقي الفريق."
          }
        ]
      },

      analysisAgent: {
        title: "Frontend Analysis Agent",
        description:
          "مسؤول عن تحليل متطلبات المهمة والكود الحالي والتصميمات والاعتماديات وتحديد خطة التنفيذ والاختبارات المطلوبة.",
        days: [
          {
            id: "ai-multi-analysis-1",
            title: "Analyze Frontend Requirements",
            url: "https://www.figma.com/",
            note: "يحلل Analysis Agent متطلبات Feature وتصميمات Figma، ويحدد الصفحات والمكونات والـ States والـ User Interactions وResponsive Breakpoints المطلوبة، ثم يجهز Implementation Plan واضحة تشمل الملفات المتوقع تعديلها."
          },
          {
            id: "ai-multi-analysis-2",
            title: "Analyze Technical Dependencies",
            url: "https://www.npmjs.com/",
            note: "يفحص Analysis Agent Dependencies وExisting Components وAPI Contracts باستخدام أدوات مثل Claude Code وCursor، ويحدد التعارضات المحتملة والمكتبات المطلوبة وتأثير التغيير على بقية أجزاء التطبيق، ثم يرسل توصياته إلى Execution Agent."
          }
        ]
      },

      executionAgent: {
        title: "Frontend Execution Agent",
        description:
          "مسؤول عن تنفيذ التعديلات البرمجية وبناء الواجهات وربطها بالـ APIs وإضافة الاختبارات بناءً على خطة التنفيذ المعتمدة.",
        days: [
          {
            id: "ai-multi-execution-1",
            title: "Implement Frontend Components and Pages",
            url: "https://docs.anthropic.com/en/docs/claude-code/overview",
            note: "يستخدم Execution Agent أدوات مثل Claude Code أو Cursor Agent لإنشاء React Components وPages وHooks وCSS أو Tailwind Styles بناءً على Implementation Plan، ثم يربط المكونات بالـ APIs وينفذ User Interactions المطلوبة."
          },
          {
            id: "ai-multi-execution-2",
            title: "Implement API Integration and State Management",
            url: "https://tanstack.com/query/latest",
            note: "ينفذ Execution Agent API Services وData Fetching وState Management باستخدام TanStack Query أو الأدوات المعتمدة في المشروع، ويضيف Loading وError وEmpty States وForm Validation، ثم يجهز Unit وComponent Tests للتحقق من التنفيذ."
          },
          {
            id: "ai-multi-execution-3",
            title: "Run Frontend Tests and Build",
            url: "https://vitest.dev/",
            note: "يشغل Execution Agent اختبارات Vitest وReact Testing Library وPlaywright وProduction Build، ويحلل نتائج الفشل ويصلح المشكلات التي تقع ضمن نطاق المهمة، ثم يقدم تقارير الاختبارات والملفات المعدلة إلى Supervisor Agent."
          }
        ]
      },

      supervisorAgent: {
        title: "Frontend Supervisor Agent",
        description:
          "مسؤول عن تنسيق عمل الـ Agents ومراجعة مخرجات البحث والتحليل والتنفيذ والتأكد من مطابقة النتيجة للمتطلبات ومعايير الجودة.",
        days: [
          {
            id: "ai-multi-supervisor-1",
            title: "Coordinate Frontend Development Agents",
            url: "https://langchain-ai.github.io/langgraph/",
            note: "يستخدم Supervisor Agent إطار LangGraph لتنظيم انتقال المهمة بين Research وAnalysis وExecution Agents، وتمرير المتطلبات والنتائج بينهم، وتحديد ما إذا كانت هناك معلومات ناقصة أو حاجة لإعادة مرحلة معينة قبل إكمال التنفيذ."
          },
          {
            id: "ai-multi-supervisor-2",
            title: "Review Frontend Code Quality",
            url: "https://www.coderabbit.ai/",
            note: "يراجع Supervisor Agent التغييرات باستخدام أدوات مثل CodeRabbit وESLint وTypeScript Checks، ويتحقق من Component Reusability وAccessibility وError Handling وCoding Standards، ويطلب تعديلات من Execution Agent عند اكتشاف مشكلات."
          },
          {
            id: "ai-multi-supervisor-3",
            title: "Validate Final Frontend Delivery",
            url: "https://playwright.dev/",
            note: "يقارن Supervisor Agent النتيجة النهائية بالمتطلبات والتصميمات ويجمع نتائج Playwright وVitest وBuild Checks، ويتأكد من نجاح User Flows وعدم وجود Regression واضح. يجهز Delivery Summary يوضح ما تم تنفيذه والمشكلات المتبقية، ويترك الموافقة النهائية للمطور المسؤول."
          }
        ]
      }
    }
  }
},

    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Frontend Developer
     * ----------------------------------------------------- */

    skills: [
      "Frontend Development Fundamentals",
      "HTML5",
      "Semantic HTML",
      "CSS3",
      "CSS Selectors",
      "CSS Box Model",
      "CSS Flexbox",
      "CSS Grid",
      "Responsive Web Design",
      "Mobile-First Design",
      "Media Queries",
      "CSS Animations",
      "CSS Transitions",
      "CSS Variables",
      "SASS / SCSS",
      "JavaScript Fundamentals",
      "ES6+",
      "DOM Manipulation",
      "Event Handling",
      "Asynchronous JavaScript",
      "Promises",
      "Async / Await",
      "Fetch API",
      "JSON",
      "TypeScript",
      "React.js",
      "React Hooks",
      "React Context API",
      "React Router",
      "Next.js",
      "Vue.js",
      "Angular",
      "Component-Based Architecture",
      "State Management",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
      "API Integration",
      "REST API",
      "GraphQL Fundamentals",
      "Axios",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Shadcn UI",
      "Styled Components",
      "CSS Modules",
      "UI Development",
      "UI Implementation",
      "Figma to Code",
      "Design Systems",
      "Reusable Components",
      "Frontend Architecture",
      "Clean Code",
      "Code Refactoring",
      "Web Accessibility (WCAG)",
      "SEO Fundamentals",
      "Web Performance Optimization",
      "Core Web Vitals",
      "Lazy Loading",
      "Code Splitting",
      "Image Optimization",
      "Browser Rendering",
      "Cross-Browser Compatibility",
      "Progressive Web Apps (PWA)",
      "Web Security Fundamentals",
      "Authentication & Authorization",
      "JWT Authentication",
      "Form Validation",
      "Frontend Testing",
      "Jest",
      "Vitest",
      "React Testing Library",
      "Cypress",
      "Playwright",
      "Git & GitHub",
      "Git Branching",
      "npm",
      "Yarn",
      "Vite",
      "Webpack",
      "Babel",
      "ESLint",
      "Prettier",
      "Chrome DevTools",
      "Browser Developer Tools",
      "Deployment & Hosting",
      "Vercel",
      "Netlify",
      "Problem Solving",
      "Debugging",
      "Technical Documentation",
      "Team Collaboration",
      "Agile & Scrum",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Frontend Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير البرمجيات / تطوير الواجهات الأمامية",

      level: "الدور الوظيفي",

      title: "Frontend Developer",

      arabicTitle: "مطور الواجهات الأمامية",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات الاحترافية والمشروعات التطبيقية والمشكلات والحلول ومؤشرات الأداء اللازمة لتصميم وتطوير وبناء واجهات ويب تفاعلية وسريعة ومتجاوبة باستخدام HTML وCSS وJavaScript وأطر العمل الحديثة.",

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
        "يقوم Frontend Developer بتصميم وتطوير وتنفيذ واجهات المستخدم التي يتفاعل معها الزوار والمستخدمون داخل مواقع الويب وتطبيقات الويب. يعمل على تحويل تصميمات UI/UX إلى صفحات وعناصر تفاعلية باستخدام HTML وCSS وJavaScript وأطر العمل مثل React وNext.js وVue وAngular. كما يتولى ربط الواجهات بواجهات API، وإدارة حالة التطبيق، وتحسين سرعة التحميل والأداء، وضمان توافق التصميم مع مختلف الأجهزة والمتصفحات، مع الاهتمام بإمكانية الوصول وتجربة المستخدم وجودة الكود.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "بناء صفحات الويب باستخدام HTML5 وSemantic HTML",

        "تنسيق وتصميم الواجهات باستخدام CSS3 وSASS",

        "إنشاء تصميمات Responsive لجميع أحجام الشاشات",

        "تطوير التفاعلات باستخدام JavaScript وES6+",

        "بناء تطبيقات تفاعلية باستخدام React.js",

        "تطوير تطبيقات الويب باستخدام Next.js",

        "استخدام Vue.js وAngular في تطوير الواجهات",

        "بناء Component-Based Architecture",

        "إنشاء وإدارة Reusable UI Components",

        "إدارة حالة التطبيقات باستخدام Redux وZustand",

        "التكامل مع REST APIs وGraphQL",

        "تحويل تصميمات Figma إلى واجهات برمجية",

        "تطبيق Design Systems وUI Libraries",

        "تطوير النماذج Forms والتحقق من البيانات Validation",

        "تحسين Web Performance وCore Web Vitals",

        "تطبيق SEO Fundamentals على صفحات الويب",

        "تحسين Accessibility وفق معايير WCAG",

        "اختبار الواجهات باستخدام Jest وPlaywright وCypress",

        "اكتشاف الأخطاء وإصلاحها باستخدام Browser DevTools",

        "إدارة الإصدارات باستخدام Git وGitHub",

        "تجهيز التطبيقات للنشر باستخدام Vercel وNetlify",

        "تطبيق مبادئ Web Security في الواجهات الأمامية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Frontend Development وHTML وCSS وJavaScript وReact وNext.js وتصميم واجهات المستخدم.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Frontend Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور الواجهات الأمامية حسب مستوى الخبرة، بداية من بناء صفحات الويب ومكونات React وحتى تصميم معمارية التطبيقات وتحسين الأداء وقيادة تطوير واجهات المستخدم.",

      junior: "Junior Frontend Developer",

      senior: "Senior Frontend Developer",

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

      crumb: "Software Development / Frontend Development",

      level: "ROLE PROFILE",

      title: "Frontend Developer",

      arabicTitle: "Frontend Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and performance metrics for designing, building, and maintaining responsive, interactive, and high-performance web interfaces using modern frontend technologies.",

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
        "A Frontend Developer designs, develops, and implements the user interfaces that visitors interact with across websites and web applications. The role involves transforming UI/UX designs into functional and interactive interfaces using HTML, CSS, JavaScript, and modern frameworks such as React, Next.js, Vue, and Angular. Frontend Developers integrate applications with APIs, manage application state, optimize loading speed and performance, ensure cross-browser and responsive compatibility, and maintain accessibility, usability, and code quality.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Building web pages using HTML5 and Semantic HTML",

        "Styling interfaces using CSS3 and SASS",

        "Creating responsive layouts for all screen sizes",

        "Developing interactive functionality using JavaScript and ES6+",

        "Building interactive applications with React.js",

        "Developing web applications using Next.js",

        "Using Vue.js and Angular for frontend development",

        "Implementing component-based architecture",

        "Creating and maintaining reusable UI components",

        "Managing application state using Redux and Zustand",

        "Integrating REST APIs and GraphQL services",

        "Converting Figma designs into functional interfaces",

        "Implementing design systems and UI libraries",

        "Building forms and implementing data validation",

        "Optimizing web performance and Core Web Vitals",

        "Applying SEO fundamentals to web pages",

        "Improving accessibility according to WCAG standards",

        "Testing interfaces using Jest, Playwright, and Cypress",

        "Debugging applications using browser developer tools",

        "Managing source code with Git and GitHub",

        "Preparing applications for deployment using Vercel and Netlify",

        "Applying web security fundamentals in frontend applications",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering Frontend Development, HTML, CSS, JavaScript, React, Next.js, and modern user interface development.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Frontend Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a Frontend Developer at different experience levels, from building web pages and React components to designing application architecture, optimizing performance, and leading frontend development projects.",

      junior: "Junior Frontend Developer",

      senior: "Senior Frontend Developer",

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
      "[Frontend Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-frontend-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Frontend Developer] Failed to register profile.");

    return;
  }

  console.info("[Frontend Developer] Profile registered successfully.");
})();
