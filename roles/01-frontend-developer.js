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

    tools: [
      {
        id: "tool-1",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "محرر الأكواد الأساسي لتطوير واجهات الويب مع دعم Extensions وDebugging وGit.",
      },
      {
        id: "tool-2",
        title: "Chrome DevTools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص HTML وCSS وJavaScript وتحليل Network Requests واكتشاف مشكلات الأداء.",
      },
      {
        id: "tool-3",
        title: "Firefox Developer Tools",
        url: "https://firefox-source-docs.mozilla.org/devtools-user/",
        note: "فحص واجهات الويب واختبار CSS وJavaScript وتحليل أداء الصفحات.",
      },
      {
        id: "tool-4",
        title: "CodePen",
        url: "https://codepen.io/",
        note: "تجربة HTML وCSS وJavaScript وإنشاء نماذج أولية ومشاركة الأكواد.",
      },
      {
        id: "tool-5",
        title: "JSFiddle",
        url: "https://jsfiddle.net/",
        note: "تجربة ومشاركة أكواد HTML وCSS وJavaScript بسرعة.",
      },
      {
        id: "tool-6",
        title: "StackBlitz",
        url: "https://stackblitz.com/",
        note: "تطوير وتشغيل مشروعات Frontend مباشرة داخل المتصفح باستخدام بيئات تطوير متكاملة.",
      },
      {
        id: "tool-7",
        title: "CodeSandbox",
        url: "https://codesandbox.io/",
        note: "إنشاء مشروعات React وJavaScript وتجربة المكونات والتعاون في تطوير التطبيقات.",
      },
      {
        id: "tool-8",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الكود وتتبع التغييرات والعمل باستخدام Branches وCommits.",
      },
      {
        id: "tool-9",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة المشروعات البرمجية وإدارة Pull Requests والتعاون ومراجعة الأكواد.",
      },
      {
        id: "tool-10",
        title: "GitHub Desktop",
        url: "https://desktop.github.com/",
        note: "إدارة مستودعات Git وتنفيذ عمليات Commit وPush وPull وBranch من خلال واجهة رسومية.",
      },
      {
        id: "tool-11",
        title: "Node.js",
        url: "https://nodejs.org/",
        note: "تشغيل JavaScript خارج المتصفح واستخدام أدوات تطوير وبناء مشروعات Frontend.",
      },
      {
        id: "tool-12",
        title: "NPM",
        url: "https://www.npmjs.com/",
        note: "تثبيت وإدارة مكتبات JavaScript والاعتماديات البرمجية للمشروعات.",
      },
      {
        id: "tool-13",
        title: "Vite",
        url: "https://vite.dev/",
        note: "إعداد بيئة تطوير سريعة وتشغيل وبناء تطبيقات JavaScript وReact وVue.",
      },
      {
        id: "tool-14",
        title: "Webpack",
        url: "https://webpack.js.org/",
        note: "إدارة وتجميع ملفات JavaScript وCSS والصور والموارد داخل تطبيقات الويب.",
      },
      {
        id: "tool-15",
        title: "React",
        url: "https://react.dev/",
        note: "بناء واجهات مستخدم تفاعلية باستخدام Components وHooks وإدارة الحالة.",
      },
      {
        id: "tool-16",
        title: "Next.js",
        url: "https://nextjs.org/",
        note: "تطوير تطبيقات React متقدمة مع Routing وRendering وتحسين الأداء وSEO.",
      },
      {
        id: "tool-17",
        title: "Vue.js",
        url: "https://vuejs.org/",
        note: "بناء واجهات تفاعلية باستخدام Components وReactivity وComposition API.",
      },
      {
        id: "tool-18",
        title: "Angular",
        url: "https://angular.dev/",
        note: "تطوير تطبيقات Frontend كبيرة باستخدام Components وServices وRouting وTypeScript.",
      },
      {
        id: "tool-19",
        title: "TypeScript",
        url: "https://www.typescriptlang.org/",
        note: "تطوير JavaScript باستخدام Static Typing وتحسين اكتشاف الأخطاء وتنظيم الكود.",
      },
      {
        id: "tool-20",
        title: "Tailwind CSS",
        url: "https://tailwindcss.com/",
        note: "تصميم واجهات متجاوبة باستخدام Utility-First CSS Framework.",
      },
      {
        id: "tool-21",
        title: "Bootstrap",
        url: "https://getbootstrap.com/",
        note: "إنشاء واجهات متجاوبة باستخدام Grid System وComponents وCSS Utilities.",
      },
      {
        id: "tool-22",
        title: "Sass",
        url: "https://sass-lang.com/",
        note: "كتابة CSS بطريقة منظمة باستخدام Variables وMixins وNesting وPartials.",
      },
      {
        id: "tool-23",
        title: "Material UI",
        url: "https://mui.com/",
        note: "استخدام مكتبة React Components الجاهزة لبناء واجهات احترافية ومتناسقة.",
      },
      {
        id: "tool-24",
        title: "Chakra UI",
        url: "https://chakra-ui.com/",
        note: "إنشاء واجهات React باستخدام مكونات جاهزة تدعم Accessibility والتخصيص.",
      },
      {
        id: "tool-25",
        title: "shadcn/ui",
        url: "https://ui.shadcn.com/",
        note: "استخدام مكونات واجهات قابلة للتخصيص وإعادة الاستخدام في مشروعات React.",
      },
      {
        id: "tool-26",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "مراجعة التصميمات وتحويل UI Designs إلى واجهات برمجية والتعاون مع UI/UX Designers.",
      },
      {
        id: "tool-27",
        title: "Penpot",
        url: "https://penpot.app/",
        note: "مراجعة التصميمات والنماذج الأولية والتعاون بين فرق التصميم والتطوير.",
      },
      {
        id: "tool-28",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار REST APIs وفحص Requests وResponses والتأكد من صحة التكامل مع Backend.",
      },
      {
        id: "tool-29",
        title: "Insomnia",
        url: "https://insomnia.rest/",
        note: "إرسال HTTP Requests واختبار APIs وفحص استجابات الخدمات الخلفية.",
      },
      {
        id: "tool-30",
        title: "ESLint",
        url: "https://eslint.org/",
        note: "تحليل JavaScript وTypeScript واكتشاف الأخطاء ومشكلات جودة الكود.",
      },
      {
        id: "tool-31",
        title: "Prettier",
        url: "https://prettier.io/",
        note: "تنسيق الأكواد تلقائيًا وتوحيد أسلوب الكتابة داخل المشروعات.",
      },
      {
        id: "tool-32",
        title: "Vitest",
        url: "https://vitest.dev/",
        note: "كتابة وتشغيل Unit Tests وIntegration Tests لمكونات ووظائف Frontend.",
      },
      {
        id: "tool-33",
        title: "Jest",
        url: "https://jestjs.io/",
        note: "اختبار وظائف JavaScript ومكونات التطبيقات والتحقق من النتائج المتوقعة.",
      },
      {
        id: "tool-34",
        title: "React Testing Library",
        url: "https://testing-library.com/docs/react-testing-library/intro/",
        note: "اختبار مكونات React من منظور المستخدم والتحقق من التفاعلات والسلوك المتوقع.",
      },
      {
        id: "tool-35",
        title: "Playwright",
        url: "https://playwright.dev/",
        note: "تنفيذ End-to-End Tests واختبار تطبيقات الويب عبر متصفحات متعددة.",
      },
      {
        id: "tool-36",
        title: "Cypress",
        url: "https://www.cypress.io/",
        note: "اختبار واجهات المستخدم وتدفقات العمل داخل المتصفح وتنفيذ Automated Testing.",
      },
      {
        id: "tool-37",
        title: "Lighthouse",
        url: "https://developer.chrome.com/docs/lighthouse/",
        note: "قياس الأداء وإمكانية الوصول وSEO وأفضل ممارسات تطبيقات الويب.",
      },
      {
        id: "tool-38",
        title: "PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة المواقع وCore Web Vitals والحصول على توصيات لتحسين الأداء.",
      },
      {
        id: "tool-39",
        title: "WebPageTest",
        url: "https://www.webpagetest.org/",
        note: "تحليل سرعة تحميل صفحات الويب واختبار الأداء من مواقع وأجهزة مختلفة.",
      },
      {
        id: "tool-40",
        title: "Sentry",
        url: "https://sentry.io/",
        note: "تتبع أخطاء JavaScript ومراقبة أداء التطبيقات واكتشاف المشكلات في بيئة الإنتاج.",
      },
      {
        id: "tool-41",
        title: "Storybook",
        url: "https://storybook.js.org/",
        note: "تطوير وعرض واختبار UI Components بشكل مستقل عن التطبيق الرئيسي.",
      },
      {
        id: "tool-42",
        title: "Framer Motion",
        url: "https://motion.dev/",
        note: "إضافة Animations وTransitions وتفاعلات حركية إلى تطبيقات React.",
      },
      {
        id: "tool-43",
        title: "GSAP",
        url: "https://gsap.com/",
        note: "إنشاء حركات وتفاعلات بصرية متقدمة باستخدام JavaScript.",
      },
      {
        id: "tool-44",
        title: "Lucide Icons",
        url: "https://lucide.dev/",
        note: "استخدام مكتبة أيقونات مفتوحة المصدر داخل واجهات المستخدم.",
      },
      {
        id: "tool-45",
        title: "Google Fonts",
        url: "https://fonts.google.com/",
        note: "اختيار وإضافة الخطوط المناسبة لتصميم واجهات المستخدم.",
      },
      {
        id: "tool-46",
        title: "Font Awesome",
        url: "https://fontawesome.com/",
        note: "إضافة الأيقونات والرموز إلى مواقع وتطبيقات الويب.",
      },
      {
        id: "tool-47",
        title: "Vercel",
        url: "https://vercel.com/",
        note: "نشر تطبيقات Frontend وNext.js وإدارة Preview Deployments وProduction Deployments.",
      },
      {
        id: "tool-48",
        title: "Netlify",
        url: "https://www.netlify.com/",
        note: "نشر مواقع Frontend وإدارة عمليات Build وHosting وContinuous Deployment.",
      },
      {
        id: "tool-49",
        title: "Cloudflare Pages",
        url: "https://pages.cloudflare.com/",
        note: "استضافة ونشر تطبيقات الويب الثابتة وربطها بمستودعات Git.",
      },
      {
        id: "tool-50",
        title: "Can I Use",
        url: "https://caniuse.com/",
        note: "التحقق من توافق خصائص HTML وCSS وJavaScript مع المتصفحات المختلفة.",
      },
    ],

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
