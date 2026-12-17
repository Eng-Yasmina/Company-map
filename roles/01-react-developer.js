(() => {
  "use strict";

  /* =========================================================
   * 1. React Developer DATA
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
          note: "دورات شاملة في React وJavaScript وTypeScript وNext.js وFrontend Development وبناء تطبيقات ويب متكاملة.",
        },
        {
          id: "source-yt-2",
          title: "Traversy Media",
          url: "https://www.youtube.com/@TraversyMedia",
          note: "شروحات عملية لبناء React Applications باستخدام Components وHooks وReact Router وContext API وواجهات API.",
        },
        {
          id: "source-yt-3",
          title: "Programming with Mosh",
          url: "https://www.youtube.com/@programmingwithmosh",
          note: "تعلم React وJavaScript وTypeScript وFrontend Architecture وComponent-Based Development من خلال تطبيقات عملية.",
        },
        {
          id: "source-yt-4",
          title: "Fireship",
          url: "https://www.youtube.com/@Fireship",
          note: "شروحات سريعة ومتقدمة حول React Ecosystem وNext.js وTypeScript وFrontend Frameworks وأحدث تقنيات تطوير الويب.",
        },
        {
          id: "source-yt-5",
          title: "The Net Ninja",
          url: "https://www.youtube.com/@NetNinja",
          note: "دورات تطبيقية في React وReact Hooks وReact Router وRedux وFirebase وNext.js وبناء مشروعات Frontend.",
        },
        {
          id: "source-yt-6",
          title: "Web Dev Simplified",
          url: "https://www.youtube.com/@WebDevSimplified",
          note: "شرح React Components وHooks وState Management وJavaScript وCSS وتطوير واجهات تفاعلية.",
        },
        {
          id: "source-yt-7",
          title: "Jack Herrington",
          url: "https://www.youtube.com/@jherr",
          note: "محتوى متقدم حول React Architecture وTypeScript وNext.js وPerformance Optimization وFrontend Engineering.",
        },
        {
          id: "source-yt-8",
          title: "Codevolution",
          url: "https://www.youtube.com/@Codevolution",
          note: "دروس منظمة في React Fundamentals وHooks وContext API وRedux Toolkit وReact Router وTypeScript.",
        },
        {
          id: "source-yt-9",
          title: "Academind",
          url: "https://www.youtube.com/@academind",
          note: "دورات متخصصة في React وNext.js وJavaScript وTypeScript وState Management وModern Web Development.",
        },
        {
          id: "source-yt-10",
          title: "Kevin Powell",
          url: "https://www.youtube.com/@KevinPowell",
          note: "تعلم CSS المتقدم وResponsive Design وFlexbox وGrid وModern CSS لبناء واجهات React احترافية.",
        },
        {
          id: "source-yt-11",
          title: "Theo - t3.gg",
          url: "https://www.youtube.com/@t3dotgg",
          note: "مناقشات تقنية حول React وTypeScript وNext.js وTanStack وFrontend Architecture وأدوات المطورين الحديثة.",
        },
        {
          id: "source-yt-12",
          title: "Josh tried coding",
          url: "https://www.youtube.com/@joshtriedcoding",
          note: "محتوى حول React وFrontend Engineering وComponent Design وواجهات المستخدم وتطوير التطبيقات الحديثة.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "React",
          url: "https://www.facebook.com/react",
          note: "متابعة أخبار React والتحديثات الرسمية والمقالات والمصادر المتعلقة بتطوير واجهات المستخدم.",
        },
        {
          id: "source-fb-2",
          title: "freeCodeCamp",
          url: "https://www.facebook.com/freecodecamp/",
          note: "متابعة الدورات التعليمية والمقالات والمشروعات الخاصة بـ React وJavaScript وFrontend Development.",
        },
        {
          id: "source-fb-3",
          title: "JavaScript",
          url: "https://www.facebook.com/javascript/",
          note: "متابعة المحتوى التعليمي والمناقشات المتعلقة بلغة JavaScript وتقنيات تطوير الويب.",
        },
        {
          id: "source-fb-4",
          title: "Frontend Mentor",
          url: "https://www.facebook.com/frontendmentor/",
          note: "متابعة تحديات ومشروعات Frontend لتطوير مهارات بناء واجهات React وتحسين جودة التصميم.",
        },
        {
          id: "source-fb-5",
          title: "GitHub",
          url: "https://www.facebook.com/github",
          note: "متابعة أخبار أدوات التطوير وإدارة الأكواد والمشروعات مفتوحة المصدر وممارسات التعاون البرمجي.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "React",
          url: "https://www.instagram.com/reactjs/",
          note: "متابعة المحتوى والمعلومات المتعلقة بمكتبة React ومجتمع تطوير واجهات المستخدم.",
        },
        {
          id: "source-ig-2",
          title: "JavaScript",
          url: "https://www.instagram.com/javascript.js/",
          note: "محتوى تعليمي ونصائح برمجية حول JavaScript وES6+ والمفاهيم المستخدمة في React Development.",
        },
        {
          id: "source-ig-3",
          title: "freeCodeCamp",
          url: "https://www.instagram.com/freecodecamp/",
          note: "محتوى تعليمي ومصادر لتطوير مهارات React وJavaScript وWeb Development.",
        },
        {
          id: "source-ig-4",
          title: "Frontend Mentor",
          url: "https://www.instagram.com/frontendmentor/",
          note: "أفكار مشروعات وتحديات عملية لتطوير مهارات Frontend وResponsive UI Design.",
        },
        {
          id: "source-ig-5",
          title: "Vercel",
          url: "https://www.instagram.com/vercel/",
          note: "متابعة أخبار Next.js وFrontend Frameworks وتقنيات نشر تطبيقات الويب وتحسين الأداء.",
        },
        {
          id: "source-ig-6",
          title: "Figma",
          url: "https://www.instagram.com/figma/",
          note: "محتوى حول UI Design وDesign Systems وPrototyping والتعاون بين المصممين ومطوري React.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "freeCodeCamp",
          url: "https://www.tiktok.com/@freecodecamp",
          note: "مقاطع تعليمية ونصائح برمجية حول JavaScript وReact وFrontend Development.",
        },
        {
          id: "source-tt-2",
          title: "JavaScript",
          url: "https://www.tiktok.com/tag/javascript",
          note: "مقاطع قصيرة لشرح مفاهيم JavaScript وDOM وES6+ والبرمجة التفاعلية.",
        },
        {
          id: "source-tt-3",
          title: "React Development",
          url: "https://www.tiktok.com/tag/reactjs",
          note: "متابعة شروحات ومشروعات React Components وHooks وواجهات المستخدم.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "React Community",
          url: "https://react.dev/community",
          note: "المجتمع الرسمي لـ React ومصادر المشاركة والتعلم والمساهمة في منظومة React.",
        },
        {
          id: "source-community-2",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/questions/tagged/reactjs",
          note: "البحث عن حلول لمشكلات React Components وHooks وState Management وRendering.",
        },
        {
          id: "source-community-3",
          title: "Reddit ReactJS",
          url: "https://www.reddit.com/r/reactjs/",
          note: "مناقشات وتجارب عملية حول React وLibraries وFrontend Architecture وأفضل الممارسات.",
        },
        {
          id: "source-community-4",
          title: "Reddit JavaScript",
          url: "https://www.reddit.com/r/javascript/",
          note: "مجتمع لمناقشة JavaScript وES6+ والمكتبات والأدوات المستخدمة في تطوير الويب.",
        },
        {
          id: "source-community-5",
          title: "Reddit Web Development",
          url: "https://www.reddit.com/r/webdev/",
          note: "متابعة النقاشات المتعلقة بتطوير الويب وFrontend Engineering وReact Applications.",
        },
        {
          id: "source-community-6",
          title: "GitHub Community",
          url: "https://github.com/orgs/community/discussions",
          note: "مناقشة المشروعات البرمجية والمساهمة في Open Source Projects والتعاون بين المطورين.",
        },
        {
          id: "source-community-7",
          title: "DEV Community",
          url: "https://dev.to/",
          note: "مقالات وتجارب عملية حول React وJavaScript وTypeScript وFrontend Architecture.",
        },
        {
          id: "source-community-8",
          title: "Frontend Mentor Community",
          url: "https://www.frontendmentor.io/community",
          note: "مجتمع لمشاركة مشروعات Frontend والحصول على Feedback وتحسين مهارات بناء الواجهات.",
        },
        {
          id: "source-community-9",
          title: "TanStack Community",
          url: "https://tanstack.com/",
          note: "مصادر ومناقشات حول TanStack Query وRouter وTable وإدارة البيانات في تطبيقات React.",
        },
        {
          id: "source-community-10",
          title: "Next.js Community",
          url: "https://github.com/vercel/next.js/discussions",
          note: "مناقشة مشكلات Next.js وApp Router وServer Components وRendering وDeployment.",
        },
        {
          id: "source-community-11",
          title: "Redux Community",
          url: "https://redux.js.org/",
          note: "مصادر ومناقشات حول Redux Toolkit وإدارة الحالة المعقدة في تطبيقات React.",
        },
        {
          id: "source-community-12",
          title: "TypeScript Community",
          url: "https://github.com/microsoft/TypeScript/discussions",
          note: "مناقشة TypeScript وType Safety وGenerics وIntegration مع React Applications.",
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
        title: "React Developer Roadmap",
        url: "https://roadmap.sh/react",
        note: "فهم مسار React Development والمهارات والمفاهيم المطلوبة لبناء تطبيقات ويب حديثة باستخدام React وJavaScript وTypeScript.",
      },
      {
        id: "knowledge-2",
        title: "React Fundamentals",
        url: "https://react.dev/learn",
        note: "تعلم أساسيات React وفهم Components وJSX وProps وState وطرق بناء واجهات المستخدم التفاعلية.",
      },
      {
        id: "knowledge-3",
        title: "JavaScript Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "إتقان JavaScript وES6+ وVariables وFunctions وObjects وArrays وPromises وAsync/Await لبناء تطبيقات React.",
      },
      {
        id: "knowledge-4",
        title: "TypeScript for React",
        url: "https://www.typescriptlang.org/docs/",
        note: "تعلم Static Typing وInterfaces وTypes وGenerics واستخدام TypeScript لتنظيم React Applications وتقليل الأخطاء.",
      },
      {
        id: "knowledge-5",
        title: "JSX Fundamentals",
        url: "https://react.dev/learn/writing-markup-with-jsx",
        note: "فهم JSX وكتابة HTML-like Syntax داخل JavaScript وإنشاء واجهات المستخدم باستخدام React Components.",
      },
      {
        id: "knowledge-6",
        title: "React Components",
        url: "https://react.dev/learn/your-first-component",
        note: "فهم Functional Components وتقسيم واجهات المستخدم إلى وحدات مستقلة قابلة لإعادة الاستخدام والصيانة.",
      },
      {
        id: "knowledge-7",
        title: "Props & Component Composition",
        url: "https://react.dev/learn/passing-props-to-a-component",
        note: "تعلم تمرير البيانات بين Components باستخدام Props وتنظيم Component Composition وبناء واجهات مرنة.",
      },
      {
        id: "knowledge-8",
        title: "React State Management",
        url: "https://react.dev/learn/state-a-components-memory",
        note: "فهم State وكيفية إدارة البيانات المتغيرة داخل Components وتحديث واجهة المستخدم بناءً على التفاعلات.",
      },
      {
        id: "knowledge-9",
        title: "React Hooks",
        url: "https://react.dev/reference/react/hooks",
        note: "تعلم استخدام Hooks لإدارة State وEffects وContext وReferences وإعادة استخدام منطق Components.",
      },
      {
        id: "knowledge-10",
        title: "useState Hook",
        url: "https://react.dev/reference/react/useState",
        note: "فهم إدارة Component State وتحديث البيانات والتعامل مع User Interactions داخل React Applications.",
      },
      {
        id: "knowledge-11",
        title: "useEffect Hook",
        url: "https://react.dev/reference/react/useEffect",
        note: "فهم Synchronization مع External Systems وإدارة Side Effects وSubscriptions وCleanup Functions.",
      },
      {
        id: "knowledge-12",
        title: "useContext Hook",
        url: "https://react.dev/reference/react/useContext",
        note: "تعلم مشاركة البيانات بين Components باستخدام Context API وتقليل Prop Drilling.",
      },
      {
        id: "knowledge-13",
        title: "useReducer Hook",
        url: "https://react.dev/reference/react/useReducer",
        note: "فهم إدارة الحالات المعقدة باستخدام Reducers وActions وتنظيم State Transitions.",
      },
      {
        id: "knowledge-14",
        title: "useMemo & useCallback",
        url: "https://react.dev/reference/react",
        note: "فهم Memoization وتحسين الأداء وتقليل الحسابات وإعادة إنشاء Functions غير الضرورية.",
      },
      {
        id: "knowledge-15",
        title: "React Custom Hooks",
        url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
        note: "تعلم إنشاء Custom Hooks لإعادة استخدام Logic بين Components وتنظيم الكود وتقليل التكرار.",
      },
      {
        id: "knowledge-16",
        title: "React Component Lifecycle",
        url: "https://react.dev/learn/lifecycle-of-reactive-effects",
        note: "فهم مراحل حياة Components وآلية Rendering وRe-rendering وEffects وComponent Updates.",
      },
      {
        id: "knowledge-17",
        title: "React Conditional Rendering",
        url: "https://react.dev/learn/conditional-rendering",
        note: "تعلم عرض Components وElements بناءً على Conditions وحالات المستخدم والبيانات المتاحة.",
      },
      {
        id: "knowledge-18",
        title: "React Lists & Keys",
        url: "https://react.dev/learn/rendering-lists",
        note: "فهم Rendering Lists واستخدام Keys لتنظيم العناصر المتكررة وتحسين عملية تحديث واجهة المستخدم.",
      },
      {
        id: "knowledge-19",
        title: "React Forms",
        url: "https://react.dev/reference/react-dom/components/form",
        note: "تعلم بناء Forms وإدارة Form State والتعامل مع User Input وSubmission وValidation.",
      },
      {
        id: "knowledge-20",
        title: "Controlled & Uncontrolled Components",
        url: "https://react.dev/learn/sharing-state-between-components",
        note: "فهم الفرق بين Controlled وUncontrolled Inputs وإدارة قيم النماذج داخل React Applications.",
      },
      {
        id: "knowledge-21",
        title: "React Event Handling",
        url: "https://react.dev/learn/responding-to-events",
        note: "تعلم التعامل مع Click وChange وSubmit وKeyboard Events وتنفيذ التفاعلات داخل Components.",
      },
      {
        id: "knowledge-22",
        title: "React Router",
        url: "https://reactrouter.com/",
        note: "فهم Client-Side Routing وإنشاء Pages وNested Routes وDynamic Routes والتنقل بين صفحات التطبيق.",
      },
      {
        id: "knowledge-23",
        title: "React Context API",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
        note: "تعلم إدارة ومشاركة Global State بين Components باستخدام Providers وConsumers.",
      },
      {
        id: "knowledge-24",
        title: "Redux Fundamentals",
        url: "https://redux.js.org/tutorials/essentials/part-1-overview-concepts",
        note: "فهم Centralized State Management وStore وActions وReducers وSelectors في التطبيقات الكبيرة.",
      },
      {
        id: "knowledge-25",
        title: "Redux Toolkit",
        url: "https://redux-toolkit.js.org/",
        note: "تعلم إدارة Global State باستخدام Redux Toolkit وcreateSlice وconfigureStore وAsync Thunks.",
      },
      {
        id: "knowledge-26",
        title: "Zustand State Management",
        url: "https://zustand.docs.pmnd.rs/",
        note: "فهم إدارة الحالة باستخدام Zustand وإنشاء Stores بسيطة ومشاركة البيانات بين Components.",
      },
      {
        id: "knowledge-27",
        title: "TanStack Query",
        url: "https://tanstack.com/query/latest",
        note: "تعلم Server State Management وData Fetching وCaching وMutations وBackground Refetching.",
      },
      {
        id: "knowledge-28",
        title: "API Integration",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
        note: "فهم ربط React Applications مع REST APIs باستخدام Fetch وHTTP Requests ومعالجة Responses والأخطاء.",
      },
      {
        id: "knowledge-29",
        title: "Axios",
        url: "https://axios-http.com/docs/intro",
        note: "تعلم إرسال HTTP Requests باستخدام Axios وإدارة Interceptors وHeaders وRequest Configuration.",
      },
      {
        id: "knowledge-30",
        title: "React Performance Optimization",
        url: "https://react.dev/learn/render-and-commit",
        note: "فهم React Rendering وتحليل أسباب Re-renders وتحسين أداء Components وإدارة تحديثات واجهة المستخدم.",
      },
      {
        id: "knowledge-31",
        title: "React Memoization",
        url: "https://react.dev/reference/react/memo",
        note: "فهم React.memo وMemoization وتقليل إعادة Rendering للمكونات عند عدم تغير البيانات المطلوبة.",
      },
      {
        id: "knowledge-32",
        title: "React Lazy Loading",
        url: "https://react.dev/reference/react/lazy",
        note: "تعلم Code Splitting وLazy Loading وتحميل Components عند الحاجة لتقليل حجم JavaScript Bundle.",
      },
      {
        id: "knowledge-33",
        title: "React Suspense",
        url: "https://react.dev/reference/react/Suspense",
        note: "فهم Suspense وإدارة Loading States وتحسين تجربة المستخدم أثناء تحميل Components والبيانات.",
      },
      {
        id: "knowledge-34",
        title: "React Error Boundaries",
        url: "https://react.dev/reference/react/Component",
        note: "فهم التعامل مع أخطاء Rendering باستخدام Error Boundaries وتوفير Fallback UI للحفاظ على استقرار التطبيق.",
      },
      {
        id: "knowledge-35",
        title: "Next.js Fundamentals",
        url: "https://nextjs.org/docs",
        note: "تعلم بناء React Applications باستخدام Next.js وفهم Routing وRendering وServer Components وData Fetching.",
      },
      {
        id: "knowledge-36",
        title: "Server-Side Rendering (SSR)",
        url: "https://nextjs.org/docs/app",
        note: "فهم Server-Side Rendering وتحسين Initial Page Load وSEO وطريقة عرض صفحات React على الخادم.",
      },
      {
        id: "knowledge-37",
        title: "Static Site Generation (SSG)",
        url: "https://nextjs.org/docs/app",
        note: "فهم Static Rendering وإنشاء صفحات HTML مسبقًا وتحسين سرعة تحميل المواقع والمحتوى الثابت.",
      },
      {
        id: "knowledge-38",
        title: "React Server Components",
        url: "https://react.dev/reference/rsc/server-components",
        note: "فهم Server Components والفرق بينها وبين Client Components وتنظيم تنفيذ الكود بين الخادم والمتصفح.",
      },
      {
        id: "knowledge-39",
        title: "CSS for React Applications",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        note: "إتقان CSS وSelectors وFlexbox وGrid وResponsive Layouts وتنسيق واجهات React.",
      },
      {
        id: "knowledge-40",
        title: "CSS Modules",
        url: "https://github.com/css-modules/css-modules",
        note: "فهم Scoped CSS واستخدام CSS Modules لتنظيم Styles ومنع تعارض أسماء Classes بين Components.",
      },
      {
        id: "knowledge-41",
        title: "Tailwind CSS",
        url: "https://tailwindcss.com/docs",
        note: "تعلم Utility-First CSS وبناء واجهات React باستخدام Responsive Utilities وDesign Tokens.",
      },
      {
        id: "knowledge-42",
        title: "Styled Components",
        url: "https://styled-components.com/docs",
        note: "فهم CSS-in-JS وكتابة Component-Based Styles وإدارة Dynamic Styling داخل React Applications.",
      },
      {
        id: "knowledge-43",
        title: "Material UI",
        url: "https://mui.com/material-ui/getting-started/",
        note: "تعلم استخدام React UI Components الجاهزة وبناء Dashboards وForms وNavigation Interfaces.",
      },
      {
        id: "knowledge-44",
        title: "Shadcn UI",
        url: "https://ui.shadcn.com/docs",
        note: "فهم بناء واجهات قابلة للتخصيص باستخدام Reusable Components وTailwind CSS وRadix UI.",
      },
      {
        id: "knowledge-45",
        title: "React Accessibility",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "فهم Web Accessibility وSemantic HTML وARIA Attributes وKeyboard Navigation وتصميم واجهات مناسبة لجميع المستخدمين.",
      },
      {
        id: "knowledge-46",
        title: "React Testing Fundamentals",
        url: "https://testing-library.com/docs/react-testing-library/intro/",
        note: "تعلم اختبار React Components والتحقق من User Interactions وRendering والنتائج المتوقعة.",
      },
      {
        id: "knowledge-47",
        title: "Vitest for React",
        url: "https://vitest.dev/guide/",
        note: "فهم Unit Testing وComponent Testing باستخدام Vitest واختبار Functions وModules داخل React Projects.",
      },
      {
        id: "knowledge-48",
        title: "Playwright Testing",
        url: "https://playwright.dev/docs/intro",
        note: "تعلم End-to-End Testing ومحاكاة تفاعلات المستخدم واختبار مسارات التطبيق في المتصفحات المختلفة.",
      },
      {
        id: "knowledge-49",
        title: "Git & GitHub",
        url: "https://docs.github.com/en/get-started",
        note: "تعلم Version Control وإدارة Branches وCommits وPull Requests والتعاون على React Projects.",
      },
      {
        id: "knowledge-50",
        title: "React Application Architecture",
        url: "https://react.dev/learn/thinking-in-react",
        note: "فهم Component Architecture وFeature-Based Structure وفصل Business Logic عن UI وتنظيم المشاريع الكبيرة القابلة للتوسع.",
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
          title: "Hand-Drawn Website Layouts",
          period: "1980s–1990s",
          url: "https://www.computerhistory.org/",
          note: "قبل أدوات تصميم الواجهات الحديثة، كان المطورون والمصممون يرسمون تخطيطات صفحات الويب على الورق، ويحددون أماكن Navigation وContent وImages وForms قبل تحويلها إلى HTML.",
        },
        {
          id: "before-2",
          title: "HTML Written by Hand",
          period: "1990s",
          url: "https://www.w3.org/History/19921103-hypertext/hypertext/WWW/MarkUp/MarkUp.html",
          note: "كتابة صفحات الويب يدويًا باستخدام HTML Tags لإنشاء العناوين والروابط والصور والجداول والنماذج قبل ظهور أطر JavaScript الحديثة.",
        },
        {
          id: "before-3",
          title: "Manual CSS Styling",
          period: "1990s–2000s",
          url: "https://www.w3.org/Style/CSS/",
          note: "كتابة CSS يدويًا لتنسيق الألوان والخطوط والمسافات وتخطيطات الصفحات، مع تكرار القواعد بين الصفحات وإصلاح مشكلات التوافق مع المتصفحات.",
        },
        {
          id: "before-4",
          title: "JavaScript DOM Manipulation",
          period: "1990s–2000s",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
          note: "إضافة التفاعلات مباشرة باستخدام JavaScript وDOM APIs، مثل تغيير محتوى العناصر والتحكم في Events وإظهار وإخفاء أجزاء الواجهة دون Component Architecture.",
        },
        {
          id: "before-5",
          title: "Manual Cross-Browser Testing",
          period: "1990s–2000s",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
          note: "فتح الموقع يدويًا في Internet Explorer وNetscape ومتصفحات أخرى لمراجعة اختلافات CSS وJavaScript والتأكد من أن الواجهة تعمل بشكل مقبول.",
        },
        {
          id: "before-6",
          title: "Static HTML Page Assembly",
          period: "1990s–2000s",
          url: "https://www.w3.org/History.html",
          note: "إنشاء كل صفحة HTML بشكل منفصل ونسخ Header وFooter وNavigation يدويًا بين الملفات، قبل انتشار Component-Based Development.",
        },
        {
          id: "before-7",
          title: "Manual UI Asset Preparation",
          period: "1990s–2000s",
          url: "https://www.blender.org/",
          note: "تجهيز الصور والأيقونات والرسومات والأزرار بشكل منفصل، وضبط أحجامها وصيغها يدويًا قبل دمجها في صفحات الويب.",
        },
        {
          id: "before-8",
          title: "Manual Website Performance Checks",
          period: "2000s",
          url: "https://developer.mozilla.org/en-US/docs/Web/Performance",
          note: "فحص أوقات تحميل الصفحات وأحجام الصور والملفات يدويًا، وملاحظة بطء الواجهة قبل انتشار أدوات Performance Auditing المتخصصة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "JavaScript",
          year: 1995,
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
          note: "لغة البرمجة الأساسية لبناء React Applications والتعامل مع Events وAPIs والبيانات ومنطق التطبيق.",
        },
        {
          id: "tool-2",
          title: "Sass",
          year: 2006,
          url: "https://sass-lang.com/",
          note: "كتابة CSS باستخدام Variables وMixins وNesting وتنظيم Styles داخل المشروعات الكبيرة.",
        },
        {
          id: "tool-3",
          title: "jQuery",
          year: 2006,
          url: "https://jquery.com/",
          note: "مكتبة JavaScript تاريخية للتعامل مع DOM وEvents وAJAX، وما زالت موجودة في مشروعات قديمة تحتاج إلى صيانة.",
        },
        {
          id: "tool-4",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات الأكواد وتتبع التعديلات وإنشاء Branches وMerges والتعاون البرمجي.",
        },
        {
          id: "tool-5",
          title: "npm",
          year: 2010,
          url: "https://www.npmjs.com/",
          note: "إدارة وتثبيت JavaScript Packages وDependencies المستخدمة في React Applications.",
        },
        {
          id: "tool-6",
          title: "React",
          year: 2013,
          url: "https://react.dev/",
          note: "المكتبة الأساسية لبناء واجهات المستخدم باستخدام Components وHooks وState Management.",
        },
        {
          id: "tool-7",
          title: "React DOM",
          year: 2013,
          url: "https://react.dev/reference/react-dom",
          note: "حزمة React المسؤولة عن عرض واجهات المستخدم داخل المتصفح والتعامل مع Browser DOM.",
        },
        {
          id: "tool-8",
          title: "Create React App",
          year: 2016,
          url: "https://github.com/facebook/create-react-app",
          note: "أداة تاريخية لإنشاء مشروعات React دون إعداد Webpack وBabel يدويًا؛ أصبحت Deprecated للمشروعات الجديدة، لكنها مهمة لفهم وصيانة التطبيقات القديمة.",
        },
        {
          id: "tool-9",
          title: "Styled Components",
          year: 2016,
          url: "https://styled-components.com/",
          note: "كتابة Component-Based CSS باستخدام Tagged Template Literals وإدارة Dynamic Styling داخل React.",
        },
        {
          id: "tool-10",
          title: "Storybook",
          year: 2016,
          url: "https://storybook.js.org/",
          note: "تطوير وتوثيق واختبار React Components بصورة مستقلة عن التطبيق الأساسي.",
        },
        {
          id: "tool-11",
          title: "Jest",
          year: 2014,
          url: "https://jestjs.io/",
          note: "اختبار JavaScript Functions وReact Components والتحقق من السلوك والنتائج المتوقعة.",
        },
        {
          id: "tool-12",
          title: "Redux Toolkit",
          year: 2019,
          url: "https://redux-toolkit.js.org/",
          note: "إدارة Global State باستخدام Slices وReducers وActions وStore وAsync Thunks.",
        },
        {
          id: "tool-13",
          title: "React Router",
          year: 2014,
          url: "https://reactrouter.com/",
          note: "إدارة التنقل والصفحات وNested Routes وURL Parameters داخل تطبيقات React.",
        },
        {
          id: "tool-14",
          title: "Next.js",
          year: 2016,
          url: "https://nextjs.org/",
          note: "إطار عمل React لتطوير Full-Stack Web Applications باستخدام App Router وServer Components وRendering Strategies.",
        },
        {
          id: "tool-15",
          title: "Formik",
          year: 2017,
          url: "https://formik.org/",
          note: "إدارة Form State وValidation وSubmission داخل تطبيقات React.",
        },
        {
          id: "tool-16",
          title: "React Developer Tools",
          year: 2015,
          url: "https://react.dev/learn/react-developer-tools",
          note: "أدوات لفحص React Components ومراجعة Props وState وتحليل Component Hierarchy وأداء Rendering.",
        },
        {
          id: "tool-17",
          title: "React Testing Library",
          year: 2018,
          url: "https://testing-library.com/docs/react-testing-library/intro/",
          note: "اختبار React Components من منظور المستخدم والتحقق من التفاعلات وعناصر واجهة المستخدم.",
        },
        {
          id: "tool-18",
          title: "Emotion",
          year: 2017,
          url: "https://emotion.sh/",
          note: "مكتبة CSS-in-JS لإنشاء وإدارة التنسيقات الديناميكية داخل React Components.",
        },
        {
          id: "tool-19",
          title: "Material UI",
          year: 2014,
          url: "https://mui.com/",
          note: "مكتبة UI Components جاهزة لبناء واجهات React باستخدام Material Design.",
        },
        {
          id: "tool-20",
          title: "Ant Design",
          year: 2015,
          url: "https://ant.design/",
          note: "مكتبة مكونات احترافية لبناء Dashboards وEnterprise Interfaces وAdmin Panels.",
        },
        {
          id: "tool-21",
          title: "Chrome DevTools",
          year: 2009,
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص واجهات React وتصحيح JavaScript ومراجعة Network Requests وCSS وتحليل الأداء والذاكرة.",
        },
        {
          id: "tool-22",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم UI/UX وإنشاء Prototypes وDesign Systems وتسليم التصميمات إلى React Developers.",
        },
        {
          id: "tool-23",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "محرر أكواد احترافي لتطوير تطبيقات React وJavaScript وTypeScript مع دعم Extensions وDebugging وTerminal.",
        },
        {
          id: "tool-24",
          title: "WebStorm",
          year: 2010,
          url: "https://www.jetbrains.com/webstorm/",
          note: "بيئة تطوير متكاملة لبناء React Applications وإدارة JavaScript وTypeScript وFrontend Projects.",
        },
        {
          id: "tool-25",
          title: "TypeScript",
          year: 2012,
          url: "https://www.typescriptlang.org/",
          note: "إضافة Static Typing إلى JavaScript وتحسين Type Safety وتنظيم React Components وApplication Logic.",
        },
        {
          id: "tool-26",
          title: "Webpack",
          year: 2012,
          url: "https://webpack.js.org/",
          note: "تجميع JavaScript وCSS والصور والملفات الأخرى في Bundles جاهزة للتشغيل والنشر.",
        },
        {
          id: "tool-27",
          title: "Vite",
          year: 2020,
          url: "https://vite.dev/",
          note: "أداة تطوير وبناء سريعة لمشروعات React مع Hot Module Replacement وProduction Build Optimization.",
        },
        {
          id: "tool-28",
          title: "Axios",
          year: 2014,
          url: "https://axios-http.com/",
          note: "إرسال HTTP Requests والتعامل مع REST APIs وإدارة Interceptors وError Handling.",
        },
        {
          id: "tool-29",
          title: "React Hook Form",
          year: 2019,
          url: "https://react-hook-form.com/",
          note: "إدارة Forms وInput Validation وتحسين أداء النماذج وتقليل عمليات Rendering.",
        },
        {
          id: "tool-30",
          title: "Yup",
          year: 2017,
          url: "https://github.com/jquense/yup",
          note: "إنشاء Validation Schemas للتحقق من بيانات Forms ومدخلات المستخدمين.",
        },
        {
          id: "tool-31",
          title: "Tailwind CSS",
          year: 2017,
          url: "https://tailwindcss.com/",
          note: "تصميم واجهات React باستخدام Utility-First CSS وبناء Responsive Layouts بسرعة.",
        },
        {
          id: "tool-32",
          title: "CSS Modules",
          year: 2015,
          url: "https://github.com/css-modules/css-modules",
          note: "تنظيم CSS Styles داخل Components ومنع تعارض أسماء Classes بين أجزاء التطبيق.",
        },
        {
          id: "tool-33",
          title: "Chakra UI",
          year: 2019,
          url: "https://www.chakra-ui.com/",
          note: "بناء واجهات React باستخدام Accessible Components وResponsive Styling.",
        },
        {
          id: "tool-34",
          title: "Framer Motion / Motion",
          year: 2018,
          url: "https://motion.dev/",
          note: "إنشاء Animations وTransitions وGesture Interactions وحركات واجهات React.",
        },
        {
          id: "tool-35",
          title: "GSAP",
          year: 2008,
          url: "https://gsap.com/",
          note: "إنشاء Animations احترافية وTimeline Sequences وScroll-Based Interactions.",
        },
        {
          id: "tool-36",
          title: "Lottie",
          year: 2017,
          url: "https://airbnb.io/lottie/",
          note: "عرض Animations بصيغة JSON داخل تطبيقات React باستخدام Lottie Animation Assets.",
        },
        {
          id: "tool-37",
          title: "Three.js",
          year: 2010,
          url: "https://threejs.org/",
          note: "إنشاء تجارب ورسومات ثلاثية الأبعاد داخل المتصفح باستخدام WebGL وWebGPU.",
        },
        {
          id: "tool-38",
          title: "Blender",
          year: 1994,
          url: "https://www.blender.org/",
          note: "إنشاء وتعديل النماذج ثلاثية الأبعاد والرسوم المتحركة وتجهيز الأصول لمشروعات الويب.",
        },
        {
          id: "tool-39",
          title: "React Three Fiber",
          year: 2019,
          url: "https://r3f.docs.pmnd.rs/",
          note: "دمج Three.js مع React وإنشاء 3D Scenes باستخدام Components وHooks.",
        },
        {
          id: "tool-40",
          title: "Lucide Icons",
          year: 2022,
          url: "https://lucide.dev/",
          note: "مكتبة أيقونات قابلة للتخصيص والدمج داخل React Interfaces.",
        },
        {
          id: "tool-41",
          title: "Jotai",
          year: 2020,
          url: "https://jotai.org/",
          note: "إدارة الحالة باستخدام Atomic State Architecture وتقسيم البيانات إلى Atoms مستقلة.",
        },
        {
          id: "tool-42",
          title: "Zustand",
          year: 2019,
          url: "https://zustand.docs.pmnd.rs/",
          note: "مكتبة خفيفة لإدارة State ومشاركة البيانات بين Components داخل تطبيقات React.",
        },
        {
          id: "tool-43",
          title: "SWR",
          year: 2019,
          url: "https://swr.vercel.app/",
          note: "مكتبة لجلب البيانات وإدارة Caching وRevalidation وRemote Data داخل تطبيقات React.",
        },
        {
          id: "tool-44",
          title: "TanStack Query",
          year: 2019,
          url: "https://tanstack.com/query/latest",
          note: "إدارة Server State وData Fetching وCaching وBackground Refetching وAPI Synchronization.",
        },
        {
          id: "tool-45",
          title: "Recoil",
          year: 2020,
          url: "https://recoiljs.org/",
          note: "مكتبة لإدارة الحالة باستخدام Atoms وSelectors، مناسبة لفهم وصيانة بعض تطبيقات React القائمة عليها.",
        },
        {
          id: "tool-46",
          title: "Vitest",
          year: 2021,
          url: "https://vitest.dev/",
          note: "كتابة Unit Tests وIntegration Tests لمشروعات React وJavaScript وTypeScript.",
        },
        {
          id: "tool-47",
          title: "Playwright",
          year: 2020,
          url: "https://playwright.dev/",
          note: "تنفيذ End-to-End Testing ومحاكاة تفاعلات المستخدم واختبار تطبيقات React على متصفحات مختلفة.",
        },
        {
          id: "tool-48",
          title: "Cypress",
          year: 2017,
          url: "https://www.cypress.io/",
          note: "اختبار واجهات React وتنفيذ Component Testing وEnd-to-End Testing.",
        },
        {
          id: "tool-49",
          title: "MSW",
          year: 2019,
          url: "https://mswjs.io/",
          note: "محاكاة REST وGraphQL APIs أثناء التطوير والاختبار دون الاعتماد على Backend حقيقي.",
        },
        {
          id: "tool-50",
          title: "ESLint",
          year: 2013,
          url: "https://eslint.org/",
          note: "تحليل JavaScript وTypeScript واكتشاف الأخطاء البرمجية وتحسين Code Quality.",
        },
        {
          id: "tool-51",
          title: "Prettier",
          year: 2017,
          url: "https://prettier.io/",
          note: "تنسيق الأكواد البرمجية وتوحيد Code Formatting داخل مشروعات React.",
        },
        {
          id: "tool-52",
          title: "Husky",
          year: 2013,
          url: "https://typicode.github.io/husky/",
          note: "تشغيل Git Hooks تلقائيًا لتنفيذ Linting وTesting قبل عمليات Commit.",
        },
        {
          id: "tool-53",
          title: "npm Workspaces",
          year: 2020,
          url: "https://docs.npmjs.com/cli/using-npm/workspaces",
          note: "تنظيم وإدارة Packages متعددة داخل Monorepos باستخدام npm.",
        },
        {
          id: "tool-54",
          title: "pnpm",
          year: 2017,
          url: "https://pnpm.io/",
          note: "إدارة Dependencies بكفاءة وتنظيم Monorepos ومشروعات JavaScript الكبيرة.",
        },
        {
          id: "tool-55",
          title: "Bun",
          year: 2022,
          url: "https://bun.sh/",
          note: "بيئة JavaScript Runtime وأداة لإدارة Packages وتشغيل Scripts وتطوير تطبيقات الويب.",
        },
        {
          id: "tool-56",
          title: "Redux Toolkit",
          year: 2019,
          url: "https://redux-toolkit.js.org/",
          note: "إدارة Global State باستخدام Slices وReducers وActions وStore وAsync Thunks، ويُستخدم في التطبيقات التي تحتاج إلى State Architecture مركزية.",
        },
        {
          id: "tool-57",
          title: "TanStack Router",
          year: 2022,
          url: "https://tanstack.com/router/latest",
          note: "إدارة Routing باستخدام Type-Safe Navigation وRoute Loaders وSearch Parameters.",
        },
        {
          id: "tool-58",
          title: "Zod",
          year: 2021,
          url: "https://zod.dev/",
          note: "التحقق من البيانات باستخدام Schemas وRuntime Validation وType Inference.",
        },
        {
          id: "tool-59",
          title: "Radix UI",
          year: 2021,
          url: "https://www.radix-ui.com/",
          note: "مكونات واجهات غير مزخرفة مع التركيز على Accessibility والتحكم الكامل في التصميم.",
        },
        {
          id: "tool-60",
          title: "shadcn/ui",
          year: 2023,
          url: "https://ui.shadcn.com/",
          note: "مجموعة UI Components قابلة للتخصيص باستخدام React وTailwind CSS وRadix UI.",
        },
        {
          id: "tool-61",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وإرسال HTTP Requests وفحص Responses وإدارة Collections وEnvironments.",
        },
        {
          id: "tool-62",
          title: "Insomnia",
          year: 2014,
          url: "https://insomnia.rest/",
          note: "اختبار REST وGraphQL APIs وإدارة الطلبات والبيانات وبيئات التطوير.",
        },
        {
          id: "tool-63",
          title: "Lighthouse",
          year: 2016,
          url: "https://developer.chrome.com/docs/lighthouse/",
          note: "تحليل Performance وAccessibility وSEO وBest Practices لتطبيقات React.",
        },
        {
          id: "tool-64",
          title: "WebPageTest",
          year: 2008,
          url: "https://www.webpagetest.org/",
          note: "قياس سرعة تحميل صفحات الويب وتحليل Rendering Performance وNetwork Requests.",
        },
        {
          id: "tool-65",
          title: "Rollup Visualizer",
          year: 2017,
          url: "https://github.com/btd/rollup-plugin-visualizer",
          note: "تحليل أحجام JavaScript Bundles وتحديد Dependencies الكبيرة وفرص تحسين حجم التطبيق.",
        },
        {
          id: "tool-66",
          title: "Vercel",
          year: 2015,
          url: "https://vercel.com/",
          note: "نشر React وNext.js Applications وإدارة Preview Deployments وProduction Environments.",
        },
        {
          id: "tool-67",
          title: "Netlify",
          year: 2014,
          url: "https://www.netlify.com/",
          note: "استضافة تطبيقات Frontend وإدارة Build Pipelines وDeploy Previews وEnvironment Variables.",
        },
        {
          id: "tool-68",
          title: "Firebase",
          year: 2012,
          url: "https://firebase.google.com/",
          note: "دمج Authentication وFirestore وCloud Storage وHosting داخل React Applications.",
        },
        {
          id: "tool-69",
          title: "Cloudflare Pages",
          year: 2021,
          url: "https://pages.cloudflare.com/",
          note: "نشر Frontend Applications وإدارة Builds والاستفادة من شبكة Cloudflare.",
        },
        {
          id: "tool-70",
          title: "Supabase",
          year: 2020,
          url: "https://supabase.com/",
          note: "ربط React Applications بقاعدة بيانات PostgreSQL وAuthentication وStorage وRealtime APIs.",
        },
        {
          id: "tool-71",
          title: "Sentry",
          year: 2012,
          url: "https://sentry.io/",
          note: "مراقبة أخطاء React Applications وتتبع Exceptions وتحليل المشكلات في بيئة الإنتاج.",
        },
        {
          id: "tool-72",
          title: "Datadog",
          year: 2010,
          url: "https://www.datadoghq.com/",
          note: "مراقبة أداء Frontend Applications وتحليل Errors وReal User Monitoring وApplication Performance.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي داخل IDE لكتابة React Components وTypeScript وUnit Tests، وشرح الأكواد واقتراح تحسينات للـCodebase.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد AI لتحليل متطلبات الواجهات وتحويلها إلى React Components، وشرح React Hooks وDebugging ومراجعة Architecture واقتراح حلول للأخطاء.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "مساعد AI لتحليل React Codebases وكتابة Components وTypeScript وRefactoring ومراجعة مشاكل State Management وPerformance.",
        },
        {
          id: "ai-4",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "مساعد AI لتحليل الكود وتصميم React Components وشرح Errors وإنشاء Test Cases ومراجعة واجهات المستخدم.",
        },
        {
          id: "ai-5",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "AI Code Editor يفهم ملفات المشروع ويساعد في بناء React Components وتعديل عدة ملفات وتحليل الأخطاء وتشغيل أوامر التطوير والاختبارات.",
        },
        {
          id: "ai-6",
          title: "v0 by Vercel",
          year: 2023,
          url: "https://v0.app/",
          note: "أداة AI لتوليد واجهات React وNext.js من وصف نصي أو صور وتصميمات، مع إمكانية إنتاج مكونات قابلة للتعديل باستخدام Tailwind CSS وshadcn/ui.",
        },
        {
          id: "ai-7",
          title: "Codeium / Windsurf",
          year: 2022,
          url: "https://windsurf.com/",
          note: "بدأ Codeium كمساعد AI للبرمجة، وتطور إلى Windsurf كبيئة تطوير Agentic تساعد في فهم المشروع وتعديل الملفات وتنفيذ مهام متعددة الخطوات. تحققي من الاسم والخطة المتاحة قبل اعتماد المنتج في Workflow.",
        },
        {
          id: "ai-8",
          title: "Replit Agent",
          year: 2024,
          url: "https://replit.com/ai",
          note: "AI Agent لبناء تطبيقات ويب من وصف طبيعي، وإنشاء واجهات React وربطها بالخدمات والبيانات وتشغيل التطبيق ومعاينة النتيجة.",
        },
        {
          id: "ai-9",
          title: "Bolt.new",
          year: 2024,
          url: "https://bolt.new/",
          note: "بيئة AI داخل المتصفح لإنشاء وتعديل وتشغيل تطبيقات React وJavaScript مع Live Preview وإدارة ملفات المشروع.",
        },
        {
          id: "ai-10",
          title: "Lovable",
          year: 2024,
          url: "https://lovable.dev/",
          note: "منصة AI لبناء تطبيقات ويب من وصف نصي، وإنشاء React UI وربط المشروع بخدمات مثل Supabase مع إمكانية تعديل الكود وتطويره.",
        },
        {
          id: "ai-11",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "Coding Agent يعمل من Terminal وIDE لفهم React Repositories وإنشاء Features وتعديل Components وتشغيل Tests وتحليل Build Errors وتنفيذ Refactoring عبر ملفات متعددة.",
        },
        {
          id: "ai-12",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "Coding Agent لتنفيذ مهام React وNext.js داخل Codebase، مثل بناء Features وإصلاح Bugs وكتابة Tests وتشغيل أوامر المشروع وتجهيز تغييرات قابلة للمراجعة.",
        },
        {
          id: "ai-13",
          title: "Gemini CLI",
          year: 2025,
          url: "https://github.com/google-gemini/gemini-cli",
          note: "Terminal AI Agent يساعد في فهم React Projects وكتابة Components وتعديل الملفات وتشغيل Build وTest Commands وتحليل Logs.",
        },
        {
          id: "ai-14",
          title: "GitHub Copilot Coding Agent",
          year: 2025,
          url: "https://github.com/features/copilot",
          note: "Agent يستقبل مهام من GitHub Issues ويحلل Repository ويعدل React Components ويضيف Tests ويجهز Pull Requests لمراجعة المطور.",
        },
        {
          id: "ai-15",
          title: "Figma Make",
          year: 2025,
          url: "https://www.figma.com/ai/",
          note: "أداة AI لتحويل الأفكار والتصميمات إلى Interactive Prototypes وتجارب واجهات قابلة للتعديل، وتساعد في استكشاف UI قبل تنفيذها داخل React Codebase.",
        },
        {
          id: "ai-16",
          title: "Google Jules",
          year: 2024,
          url: "https://jules.google/",
          note: "Coding Agent يعمل على مهام تطوير داخل GitHub Repositories، مثل إصلاح Bugs وتعديل React Components وإضافة Tests وتجهيز تغييرات لمراجعتها.",
        },
        {
          id: "ai-17",
          title: "Playwright Test Agents",
          year: 2025,
          url: "https://playwright.dev/docs/test-agents",
          note: "Agents رسمية من Playwright تشمل Planner لإنشاء Test Plans وGenerator لتوليد الاختبارات وHealer للمساعدة في إصلاح الاختبارات المتعطلة.",
        },
        {
          id: "ai-18",
          title: "React Frontend Skills",
          year: 2026,
          url: "https://github.com/PyModel/react-frontend-skills",
          note: "مجموعة Agent Skills متخصصة في React وNext.js وTypeScript وTailwind وTesting، تزود Coding Agents بقواعد وممارسات عملية لتحسين Architecture وPerformance وجودة الكود.",
        },
        {
          id: "ai-19",
          title: "v0 Design Mode",
          year: 2025,
          url: "https://v0.app/",
          note: "واجهة عمل لتعديل التصميمات المولدة بالذكاء الاصطناعي ومراجعة مكونات الواجهة بصريًا وتحويل التعديلات إلى كود قابل للتطوير.",
        },
        {
          id: "ai-20",
          title: "MCP Servers for Frontend Development",
          year: 2025,
          url: "https://modelcontextprotocol.io/",
          note: "ربط AI Agents بأدوات التصميم والمتصفح والاختبار والتوثيق من خلال Model Context Protocol، مثل استخدام Figma وPlaywright ضمن Workflow واحد.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * المشروعات والتطبيقات العملية
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "React Personal Portfolio",
        url: "https://react.dev/learn",
        note: "إنشاء Portfolio Website باستخدام React Components وProps وCSS لعرض المعلومات الشخصية والمهارات والمشروعات بطريقة احترافية.",
      },
      {
        id: "practice-2",
        title: "Interactive To-Do Application",
        url: "https://react.dev/learn/state-a-components-memory",
        note: "بناء تطبيق لإدارة المهام باستخدام useState وEvent Handling مع إمكانية إضافة المهام وتعديلها وحذفها وتغيير حالتها.",
      },
      {
        id: "practice-3",
        title: "Weather Forecast Application",
        url: "https://openweathermap.org/api",
        note: "تطوير تطبيق طقس باستخدام React وREST APIs وAxios لعرض درجات الحرارة وحالة الطقس والتوقعات مع إدارة Loading وError States.",
      },
      {
        id: "practice-4",
        title: "E-Commerce Frontend",
        url: "https://reactrouter.com/",
        note: "بناء متجر إلكتروني باستخدام React وReact Router يتضمن Products Listing وProduct Details وShopping Cart وCheckout UI.",
      },
      {
        id: "practice-5",
        title: "Shopping Cart System",
        url: "https://redux-toolkit.js.org/",
        note: "إنشاء نظام Shopping Cart باستخدام Redux Toolkit لإدارة المنتجات والكميات والأسعار والإجمالي وعمليات الإضافة والحذف.",
      },
      {
        id: "practice-6",
        title: "Admin Dashboard",
        url: "https://mui.com/material-ui/getting-started/",
        note: "تطوير لوحة تحكم إدارية باستخدام React وMaterial UI تتضمن Sidebar وNavigation وTables وStatistics Cards وCharts.",
      },
      {
        id: "practice-7",
        title: "Authentication System",
        url: "https://reactrouter.com/",
        note: "بناء واجهات Login وRegistration وForgot Password مع Form Validation وProtected Routes وإدارة حالة المستخدم.",
      },
      {
        id: "practice-8",
        title: "REST API Integration Project",
        url: "https://jsonplaceholder.typicode.com/",
        note: "إنشاء تطبيق يتصل بـ REST API لعرض البيانات وإضافتها وتعديلها وحذفها باستخدام Fetch أو Axios وإدارة حالات الطلبات.",
      },
      {
        id: "practice-9",
        title: "Movie Search Application",
        url: "https://www.omdbapi.com/",
        note: "تطوير تطبيق للبحث عن الأفلام وعرض تفاصيلها وتصنيفاتها باستخدام API Integration وSearch وFiltering وPagination.",
      },
      {
        id: "practice-10",
        title: "Real-Time Chat Interface",
        url: "https://socket.io/docs/v4/",
        note: "إنشاء واجهة محادثة تفاعلية باستخدام React وWebSockets وSocket.IO لعرض الرسائل وتحديث المحادثات في الوقت الفعلي.",
      },
      {
        id: "practice-11",
        title: "Task Management Application",
        url: "https://react.dev/learn",
        note: "بناء تطبيق لإدارة المشروعات والمهام باستخدام Components وHooks وContext API مع دعم إنشاء المهام وتصنيفها وتتبع تقدمها.",
      },
      {
        id: "practice-12",
        title: "React Blog Platform",
        url: "https://nextjs.org/docs",
        note: "تطوير منصة مقالات باستخدام React أو Next.js تتضمن عرض المقالات وصفحات التفاصيل والتصنيفات والبحث ونظام التعليقات.",
      },
      {
        id: "practice-13",
        title: "Multi-Step Form",
        url: "https://react-hook-form.com/",
        note: "إنشاء نموذج متعدد المراحل باستخدام React Hook Form وZod مع Validation وإدارة البيانات والتنقل بين خطوات النموذج.",
      },
      {
        id: "practice-14",
        title: "Advanced Data Table",
        url: "https://tanstack.com/table/latest",
        note: "بناء جدول بيانات احترافي يدعم Sorting وFiltering وPagination وGlobal Search واختيار الصفوف وعرض البيانات الديناميكية.",
      },
      {
        id: "practice-15",
        title: "Kanban Board Application",
        url: "https://dndkit.com/",
        note: "إنشاء لوحة Kanban باستخدام React وDrag and Drop لإدارة المهام ونقلها بين أعمدة To Do وIn Progress وCompleted.",
      },
      {
        id: "practice-16",
        title: "Expense Tracker",
        url: "https://recharts.org/",
        note: "تطوير تطبيق لإدارة المصروفات والإيرادات باستخدام React وCharts وForms مع تصنيف العمليات وعرض التقارير المالية.",
      },
      {
        id: "practice-17",
        title: "React Component Library",
        url: "https://storybook.js.org/docs",
        note: "إنشاء مكتبة Components قابلة لإعادة الاستخدام تشمل Buttons وInputs وModals وCards وDropdowns مع توثيقها باستخدام Storybook.",
      },
      {
        id: "practice-18",
        title: "Progressive Web App",
        url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps",
        note: "تطوير React Application تدعم PWA وService Workers وWeb App Manifest والعمل دون اتصال بالإنترنت عند توفر الموارد المخزنة.",
      },
      {
        id: "practice-19",
        title: "React Performance Optimization",
        url: "https://react.dev/learn/react-developer-tools",
        note: "تحسين تطبيق React من خلال React DevTools وCode Splitting وLazy Loading وتحليل Re-renders واستهلاك الموارد.",
      },
      {
        id: "practice-20",
        title: "Full-Stack React Application",
        url: "https://nextjs.org/docs",
        note: "إنشاء تطبيق متكامل باستخدام Next.js وReact يتضمن Authentication وDatabase Integration وAPI Routes وDashboard وCRUD Operations.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات التقنية والأخطاء والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "trouble-1",
        title: "Components Not Rendering",
        url: "https://react.dev/learn/your-first-component",
        note: `
        problem:
          "عدم ظهور Component داخل واجهة المستخدم أو ظهور شاشة فارغة رغم وجود الكود.",
        solution:
          "مراجعة Export وImport وJSX Structure والتأكد من استخدام Component بشكل صحيح وفحص Browser Console بحثًا عن Rendering Errors.",`,
      },
      {
        id: "trouble-2",
        title: "Invalid Hook Call",
        url: "https://react.dev/warnings/invalid-hook-call-warning",
        note: `
        problem:
          "ظهور Invalid Hook Call Warning عند استخدام React Hooks داخل Components.",
        solution:
          "التأكد من استدعاء Hooks في المستوى الأعلى من Function Components أو Custom Hooks، ومراجعة توافق إصدارات React وReact DOM وعدم وجود نسخ React متعددة.",   `,
      },
      {
        id: "trouble-3",
        title: "Too Many Re-renders",
        url: "https://react.dev/reference/react/useState",
        note: `
        problem:
          "حدوث Rendering متكرر بصورة غير طبيعية نتيجة تحديث State أثناء Rendering أو وجود تحديثات متكررة.",
        solution:
          "مراجعة أماكن استدعاء setState والتأكد من عدم تنفيذها مباشرة أثناء Rendering واستخدام Event Handlers وEffects بصورة صحيحة.",`,
      },
      {
        id: "trouble-4",
        title: "useEffect Infinite Loop",
        url: "https://react.dev/reference/react/useEffect",
        note: `
        problem:
          "دخول Component في حلقة متكررة من Effects وRe-renders بسبب Dependencies غير مستقرة أو تحديثات State متكررة.",
        solution:
          "مراجعة Dependency Array وتحديد القيم التي يحتاج Effect إلى مراقبتها وإضافة Cleanup عند الحاجة وتجنب تحديث State دون ضرورة.",`,
      },
      {
        id: "trouble-5",
        title: "Missing Key Prop",
        url: "https://react.dev/learn/rendering-lists",
        note: `
        problem:
          "ظهور Warning عند إنشاء Lists باستخدام map دون تحديد Unique Key لكل عنصر.",
        solution:
          "إضافة Key ثابت وفريد لكل عنصر باستخدام معرف البيانات مثل item.id وتجنب استخدام Index عندما تكون القائمة قابلة لإعادة الترتيب أو التعديل.",`,
      },
      {
        id: "trouble-6",
        title: "Props Drilling",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
        note: `
        problem:
          "تمرير Props عبر مستويات كثيرة من Components مما يجعل الكود معقدًا وصعب الصيانة.",
        solution:
          "استخدام Component Composition أو Context API أو State Management Libraries مثل Redux Toolkit وZustand حسب حجم التطبيق.",`,
      },
      {
        id: "trouble-7",
        title: "State Not Updating",
        url: "https://react.dev/learn/updating-objects-in-state",
        note: `
        problem:
          "عدم ظهور التغييرات الجديدة بعد تحديث Objects أو Arrays داخل React State.",
        solution:
          "تحديث State باستخدام Immutable Updates وإنشاء نسخة جديدة من Objects وArrays بدل تعديل البيانات الأصلية مباشرة.",`,
      },
      {
        id: "trouble-8",
        title: "Controlled Input Warning",
        url: "https://react.dev/reference/react-dom/components/input",
        note: `
        problem:
          "ظهور تحذيرات عند تحول Input بين Controlled وUncontrolled بسبب اختلاف قيمة البيانات بين undefined وString.",
        solution:
          "تحديد Initial State بقيمة مناسبة مثل String فارغ واستخدام value وonChange بصورة متسقة.",`,
      },
      {
        id: "trouble-9",
        title: "API Request Failed",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
        note: `
        problem:
          "فشل تحميل البيانات من API أو ظهور Network Errors أو HTTP Error Responses.",
        solution:
          "مراجعة API URL وHTTP Method وHeaders وAuthentication وNetwork Requests وإضافة Error Handling والتحقق من Response Status.",`,
      },
      {
        id: "trouble-10",
        title: "CORS Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
        note: `
        problem:
          "ظهور CORS Policy Error عند محاولة الاتصال بخادم API من نطاق مختلف.",
        solution:
          "ضبط CORS Headers في الخادم للسماح بالنطاقات المطلوبة والـ Methods والـ Headers المناسبة، وعدم اعتبار إعدادات المتصفح بديلًا عن إصلاح الخادم.",`,
      },
      {
        id: "trouble-11",
        title: "Memory Leaks",
        url: "https://react.dev/reference/react/useEffect",
        note: `
        problem:
          "زيادة استهلاك الذاكرة بسبب عدم تنظيف Subscriptions أو Event Listeners أو Timers بعد انتهاء استخدام Component.",
        solution:
          "استخدام Cleanup Functions داخل Effects وإلغاء Subscriptions والطلبات القابلة للإلغاء وإزالة Event Listeners عند انتهاء الحاجة إليها.",`,
      },
      {
        id: "trouble-12",
        title: "Slow React Rendering",
        url: "https://react.dev/learn/react-developer-tools",
        note: `
        problem:
          "بطء واجهة المستخدم نتيجة كثرة Re-renders أو تنفيذ عمليات حسابية ثقيلة داخل Components.",
        solution:
          "تحليل Rendering باستخدام React DevTools Profiler ومراجعة Component Structure واستخدام Memoization عند وجود تحسن فعلي في الأداء.",`,
      },
      {
        id: "trouble-13",
        title: "React Router Navigation Issues",
        url: "https://reactrouter.com/",
        note: `
        problem:
          "فشل التنقل بين الصفحات أو ظهور Not Found عند فتح Routes مباشرة.",
        solution:
          "مراجعة Route Configuration وNested Routes وRouter Provider وإعدادات Server Fallback للمسارات عند النشر.",
        `,
      },
      {
        id: "trouble-14",
        title: "Redux State Not Updating",
        url: "https://redux-toolkit.js.org/",
        note: `
        problem:
          "عدم ظهور التغييرات المتوقعة داخل Components بعد تنفيذ Redux Actions.",
        solution:
          "مراجعة Store Configuration وReducers وSelectors وDispatch والتأكد من الاشتراك في State الصحيحة.",`,
      },
      {
        id: "trouble-15",
        title: "Hydration Mismatch",
        url: "https://nextjs.org/docs/messages/react-hydration-error",
        note: `
        problem:
          "ظهور Hydration Errors في تطبيقات Next.js بسبب اختلاف HTML الناتج من Server Rendering عن Client Rendering.",
        solution:
          "التأكد من تطابق المحتوى الأولي بين الخادم والمتصفح وتجنب استخدام قيم متغيرة مثل الوقت أو بيانات المتصفح أثناء Initial Rendering دون معالجة مناسبة.",`,
      },
      {
        id: "trouble-16",
        title: "Build Compilation Errors",
        url: "https://vite.dev/guide/",
        note: `
        problem:
          "فشل Build بسبب Syntax Errors أو Missing Dependencies أو Import Paths غير صحيحة.",
        solution:
          "مراجعة Build Logs وDependency Versions وModule Imports وإصلاح TypeScript وESLint Errors وإعادة تشغيل Build.",
        `,
      },
      {
        id: "trouble-17",
        title: "Dependency Conflicts",
        url: "https://docs.npmjs.com/",
        note: `
        problem:
          "حدوث تعارض بين إصدارات Packages أو ظهور Dependency Resolution Errors أثناء تثبيت المكتبات.",
        solution:
          "مراجعة package.json وLockfile والتأكد من توافق إصدارات Dependencies واستخدام إصدارات متوافقة قبل إعادة التثبيت.",
        `,
      },
      {
        id: "trouble-18",
        title: "Images Not Loading",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img",
        note: `
        problem:
          "عدم ظهور الصور داخل Components بسبب مسارات خاطئة أو فشل تحميل الملفات.",
        solution:
          "مراجعة Image Paths وPublic Assets وImport Statements وNetwork Tab والتأكد من صحة مصادر الصور.",
        `,
      },
      {
        id: "trouble-19",
        title: "CSS Styling Conflicts",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade",
        note: `
        problem:
          "تداخل Styles بين Components وظهور اختلافات غير متوقعة في تصميم الواجهة.",
        solution:
          "مراجعة CSS Specificity وCascade وClass Names واستخدام CSS Modules أو Scoped Styling لتنظيم التنسيقات.",
        `,
      },
      {
        id: "trouble-20",
        title: "Form Validation Errors",
        url: "https://react-hook-form.com/",
        note: `
        problem:
          "عدم ظهور رسائل Validation أو قبول بيانات غير صحيحة داخل Forms.",
        solution:
          "مراجعة Validation Rules وForm State وInput Registration واختبار حالات البيانات الصحيحة والخاطئة والفارغة.",
        `,
      },
      {
        id: "trouble-21",
        title: "React Strict Mode Double Execution",
        url: "https://react.dev/reference/react/StrictMode",
        note: `
        problem:
          "ملاحظة تنفيذ بعض Effects أكثر من مرة أثناء التطوير مما يؤدي إلى تكرار عمليات غير متوقعة.",
        solution:
          "فهم سلوك Strict Mode في بيئة التطوير والتأكد من أن Effects قابلة للتنظيف وإعادة التنفيذ دون آثار جانبية غير مرغوبة.",
          `,
      },
      {
        id: "trouble-22",
        title: "Lazy Loading Failure",
        url: "https://react.dev/reference/react/lazy",
        note: `
        problem:
          "فشل تحميل Component بشكل ديناميكي أو ظهور خطأ أثناء تحميل JavaScript Chunk.",
        solution:
          "مراجعة Dynamic Imports وFile Paths وBuild Output وإضافة Suspense Fallback والتحقق من إعدادات نشر الملفات.",`,
      },
      {
        id: "trouble-23",
        title: "Accessibility Problems",
        url: "https://www.w3.org/WAI/WCAG22/quickref/",
        note: `
        problem:
          "عدم إمكانية استخدام بعض عناصر الواجهة باستخدام Keyboard أو Screen Readers.",
        solution:
          "استخدام Semantic HTML وAccessible Labels وARIA عند الحاجة ودعم Keyboard Navigation واختبار Focus Management.",`,
      },
      {
        id: "trouble-24",
        title: "Production Runtime Errors",
        url: "https://sentry.io/",
        note: `
        problem:
          "ظهور أخطاء في Production رغم عمل التطبيق بصورة صحيحة أثناء التطوير.",
        solution:
          "مراجعة Production Logs وEnvironment Variables وBuild Configuration وSource Maps واستخدام Error Monitoring لتحديد Root Cause.",
        `,
      },
      {
        id: "trouble-25",
        title: "React Testing Failures",
        url: "https://testing-library.com/docs/react-testing-library/intro/",
        note: `
        problem:
          "فشل Component Tests بسبب اختلاف النتائج المتوقعة أو عدم اكتمال Async Operations.",
        solution:
          "مراجعة Test Assertions وMock Data وAsync Updates واستخدام Testing Library لمحاكاة سلوك المستخدم الحقيقي.",
        `,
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
          title: "مراجعة مهام React Development",
          url: "https://www.atlassian.com/software/jira",
          note: "مراجعة Daily Tasks وUser Stories وفهم متطلبات الواجهات والوظائف المطلوبة وتحديد Components التي تحتاج إلى تطوير.",
        },
        {
          id: "junior-day-2",
          title: "إنشاء React Components",
          url: "https://react.dev/learn/your-first-component",
          note: "إنشاء Functional Components وتنظيم JSX وتقسيم واجهات المستخدم إلى أجزاء مستقلة قابلة لإعادة الاستخدام.",
        },
        {
          id: "junior-day-3",
          title: "التعامل مع Props وState",
          url: "https://react.dev/learn",
          note: "تمرير البيانات بين Components باستخدام Props وإدارة البيانات المتغيرة باستخدام useState وتنفيذ التفاعلات الأساسية.",
        },
        {
          id: "junior-day-4",
          title: "تنفيذ React Hooks",
          url: "https://react.dev/reference/react/hooks",
          note: "استخدام useState وuseEffect وuseRef لتنفيذ وظائف الواجهة وإدارة State والتعامل مع External Systems.",
        },
        {
          id: "junior-day-5",
          title: "تطوير واجهات Responsive",
          url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
          note: "تنفيذ صفحات متوافقة مع Desktop وTablet وMobile باستخدام CSS وFlexbox وGrid وMedia Queries.",
        },
        {
          id: "junior-day-6",
          title: "تنفيذ Forms وInput Validation",
          url: "https://react-hook-form.com/",
          note: "إنشاء Registration Forms وLogin Forms والتعامل مع Inputs والتحقق من البيانات وإظهار رسائل الأخطاء.",
        },
        {
          id: "junior-day-7",
          title: "ربط React مع REST APIs",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
          note: "جلب البيانات من APIs باستخدام Fetch أو Axios وعرض النتائج داخل Components والتعامل مع Loading وError States.",
        },
        {
          id: "junior-day-8",
          title: "تنفيذ React Router",
          url: "https://reactrouter.com/",
          note: "إنشاء Routes للصفحات المختلفة وإعداد Navigation Links والتنقل بين صفحات التطبيق دون إعادة تحميل الصفحة بالكامل.",
        },
        {
          id: "junior-day-9",
          title: "بناء Reusable UI Components",
          url: "https://react.dev/learn/thinking-in-react",
          note: "إنشاء Buttons وCards وModals وInputs قابلة لإعادة الاستخدام وتنظيم Component Structure.",
        },
        {
          id: "junior-day-10",
          title: "استخدام Tailwind CSS",
          url: "https://tailwindcss.com/docs",
          note: "تنفيذ تصميمات الواجهات باستخدام Utility Classes وتطبيق الألوان والمسافات والتنسيقات المتجاوبة.",
        },
        {
          id: "junior-day-11",
          title: "اختبار React Components",
          url: "https://testing-library.com/docs/react-testing-library/intro/",
          note: "كتابة اختبارات بسيطة للمكونات والتأكد من ظهور العناصر واستجابة Buttons وForms لتفاعلات المستخدم.",
        },
        {
          id: "junior-day-12",
          title: "إصلاح Frontend Bugs",
          url: "https://react.dev/learn/react-developer-tools",
          note: "مراجعة Browser Console وReact DevTools وإعادة إنتاج الأخطاء وفحص Components وتنفيذ الإصلاحات المطلوبة.",
        },
        {
          id: "junior-day-13",
          title: "مراجعة Git Changes",
          url: "https://git-scm.com/docs",
          note: "تنظيم Commits وإدارة Branches ورفع التعديلات وإنشاء Pull Requests والتعامل مع ملاحظات Code Review.",
        },
        {
          id: "junior-day-14",
          title: "المشاركة في Daily Stand-up",
          url: "https://scrumguides.org/",
          note: "عرض المهام المنجزة ومناقشة المشكلات التقنية وتوضيح خطة العمل التالية والتنسيق مع Frontend Team.",
        },
        {
          id: "junior-day-15",
          title: "مراجعة UI Consistency",
          url: "https://storybook.js.org/docs",
          note: "التأكد من اتساق الألوان والخطوط والمسافات وأحجام العناصر بين الصفحات ومراجعة Reusable Components.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تخطيط React Application Architecture",
          url: "https://react.dev/learn/thinking-in-react",
          note: "تصميم Application Architecture وتحديد Component Hierarchy وFeature Modules وData Flow وفصل UI عن Business Logic.",
        },
        {
          id: "senior-day-2",
          title: "مراجعة Component Architecture",
          url: "https://react.dev/learn/your-first-component",
          note: "مراجعة Component Composition وReusability وSeparation of Concerns والتأكد من قابلية المشروع للتوسع والصيانة.",
        },
        {
          id: "senior-day-3",
          title: "إدارة Global State",
          url: "https://redux-toolkit.js.org/",
          note: "تحديد استراتيجية State Management ومراجعة Redux Toolkit أو Zustand أو Context API وتنظيم Global State وServer State.",
        },
        {
          id: "senior-day-4",
          title: "تحسين React Performance",
          url: "https://react.dev/learn/react-developer-tools",
          note: "تحليل Component Rendering وRe-renders واستخدام React Profiler وتحديد Bottlenecks وتحسين استجابة التطبيق.",
        },
        {
          id: "senior-day-5",
          title: "مراجعة API Integration",
          url: "https://tanstack.com/query/latest",
          note: "مراجعة Data Fetching وCaching وError Handling وRequest Lifecycle والتأكد من كفاءة التكامل بين Frontend وBackend.",
        },
        {
          id: "senior-day-6",
          title: "إدارة Routing Architecture",
          url: "https://reactrouter.com/",
          note: "مراجعة Nested Routes وProtected Routes وDynamic Routing وتنظيم Navigation وتجربة الانتقال بين صفحات التطبيق.",
        },
        {
          id: "senior-day-7",
          title: "مراجعة Authentication & Authorization",
          url: "https://react.dev/learn",
          note: "مراجعة User Authentication Flow وإدارة حالة المستخدم وتكامل Token-Based Authentication وتنفيذ واجهات الصلاحيات والأدوار.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Design Systems",
          url: "https://storybook.js.org/docs",
          note: "إنشاء ومراجعة Design Systems وComponent Libraries وتوحيد UI Patterns وTypography وColors وSpacing بين أجزاء التطبيق.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Code Quality",
          url: "https://eslint.org/docs/latest/",
          note: "تنفيذ Code Reviews ومراجعة Clean Code وTypeScript وComponent Design وNaming Conventions وMaintainability.",
        },
        {
          id: "senior-day-10",
          title: "تحسين Bundle Size",
          url: "https://web.dev/articles/reduce-javascript-payloads-with-code-splitting",
          note: "تحليل JavaScript Bundle ومراجعة Dependencies وتنفيذ Code Splitting وLazy Loading لتقليل حجم الملفات المحملة.",
        },
        {
          id: "senior-day-11",
          title: "مراجعة Accessibility",
          url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
          note: "التأكد من توافق الواجهات مع WCAG ومراجعة Semantic HTML وKeyboard Navigation وScreen Reader Compatibility.",
        },
        {
          id: "senior-day-12",
          title: "إدارة Automated Testing",
          url: "https://playwright.dev/docs/intro",
          note: "مراجعة Unit Tests وIntegration Tests وEnd-to-End Tests وتحليل Test Coverage وضمان استقرار الوظائف الأساسية.",
        },
        {
          id: "senior-day-13",
          title: "مراجعة Next.js Rendering Strategies",
          url: "https://nextjs.org/docs",
          note: "تقييم Server Components وClient Components وSSR وSSG وStreaming وفقًا لطبيعة الصفحات ومتطلبات الأداء وSEO.",
        },
        {
          id: "senior-day-14",
          title: "إدارة Frontend Security",
          url: "https://cheatsheetseries.owasp.org/",
          note: "مراجعة مخاطر XSS وSecure Data Handling وAuthentication Flows والتحقق من المدخلات وحماية المعلومات الحساسة.",
        },
        {
          id: "senior-day-15",
          title: "مراقبة Web Performance",
          url: "https://web.dev/articles/vitals",
          note: "متابعة Core Web Vitals وLCP وINP وCLS وتحليل تجربة المستخدم وأداء الصفحات باستخدام Performance Monitoring Tools.",
        },
        {
          id: "senior-day-16",
          title: "إدارة Production Deployment",
          url: "https://vercel.com/docs",
          note: "مراجعة Build Configuration وEnvironment Variables وDeployment Pipelines وProduction Releases والتأكد من استقرار التطبيق.",
        },
        {
          id: "senior-day-17",
          title: "مراجعة Technical Debt",
          url: "https://martinfowler.com/bliki/TechnicalDebt.html",
          note: "تحديد Components المعقدة والكود المتكرر والاعتماديات القديمة ووضع خطة Refactoring وتحسين بنية المشروع.",
        },
        {
          id: "senior-day-18",
          title: "حل Production Issues",
          url: "https://sentry.io/",
          note: "تحليل Production Errors ومراجعة Error Reports وStack Traces وتحديد Root Causes وقيادة تنفيذ الإصلاحات.",
        },
        {
          id: "senior-day-19",
          title: "التنسيق مع Backend Developers",
          url: "https://swagger.io/specification/",
          note: "مراجعة API Contracts وData Schemas وAuthentication وResponse Structures وضمان التكامل الصحيح بين Frontend وBackend.",
        },
        {
          id: "senior-day-20",
          title: "توجيه React Developers",
          url: "https://react.dev/learn",
          note: "تقديم التوجيه الفني للمطورين الأقل خبرة ومراجعة Pull Requests وشرح React Best Practices ومساعدتهم في حل المشكلات المعقدة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "React Development Research",
          description:
            "استخدام AI للبحث في React Ecosystem والمكتبات والمعمارية المناسبة للمشروع، وتحليل متطلبات الواجهات واختيار الحلول التقنية.",
          days: [
            {
              id: "ai-research-1",
              title: "Research React Architecture",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لتحليل متطلبات المشروع والبحث عن أفضل طريقة لتنظيم React Components وFeature-Based Architecture وCustom Hooks وData Flow، مع مقارنة الحلول المقترحة بمتطلبات التطبيق الفعلية.",
            },
            {
              id: "ai-research-2",
              title: "Research React Libraries",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن المكتبات المناسبة للمشروع ومقارنة React Router وTanStack Query وRedux Toolkit وZustand وReact Hook Form وZod من حيث الاستخدام والأداء والصيانة.",
            },
            {
              id: "ai-research-3",
              title: "Research UI Component Libraries",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لمقارنة shadcn/ui وMaterial UI وAnt Design وChakra UI وMantine، وتحديد المكتبة المناسبة حسب Design System وAccessibility وCustomization ومتطلبات المشروع.",
            },
            {
              id: "ai-research-4",
              title: "Research React Performance Techniques",
              url: "https://react.dev/learn",
              note: "يستخدم AI للبحث عن تقنيات تحسين الأداء مثل Code Splitting وLazy Loading وMemoization وVirtualization وReact Compiler، وتحديد الحالات التي تحتاج إلى تحسين بدلًا من إضافة Optimizations غير ضرورية.",
            },
            {
              id: "ai-research-5",
              title: "Research Next.js Rendering Strategies",
              url: "https://nextjs.org/docs",
              note: "يستخدم AI لمقارنة Server Components وClient Components وSSR وSSG وISR وStreaming، وتحديد Rendering Strategy المناسبة حسب طبيعة الصفحات وSEO وData Requirements.",
            },
            {
              id: "ai-research-6",
              title: "Research React Testing Tools",
              url: "https://www.perplexity.ai/",
              note: "يستخدم AI لمقارنة Vitest وReact Testing Library وPlaywright وCypress وStorybook، وتحديد الأدوات المناسبة لاختبار Components وUser Interactions وEnd-to-End Workflows.",
            },
            {
              id: "ai-research-7",
              title: "Research React Security Practices",
              url: "https://cheatsheetseries.owasp.org/",
              note: "يستخدم AI للبحث عن React Security Best Practices ومراجعة مخاطر XSS وUnsafe HTML Rendering وToken Storage وDependency Vulnerabilities وطرق حماية Frontend Applications.",
            },
          ],
        },

        analysis: {
          title: "AI-Powered React Code Analysis",
          description:
            "استخدام AI لفحص React Codebase وتحليل Components وRendering وAPI Integration والأخطاء ومشكلات الأداء وتجربة المستخدم.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze React Codebase",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor لفهم Project Structure وتحليل Components وHooks وContext Providers وAPI Services، وتحديد العلاقات بين الملفات ونقاط التعقيد والتكرار داخل React Application.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Component Reusability",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لمراجعة Component Structure واكتشاف تكرار UI Logic وProps غير الضرورية، واقتراح Component Composition وReusable Components وCustom Hooks مع الحفاظ على وضوح الكود.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze React Rendering Issues",
              url: "https://react.dev/learn/react-developer-tools",
              note: "يستخدم React DevTools Profiler مع AI لتحليل Component Re-renders وتحديد أسباب إعادة الرسم غير الضرورية ومراجعة State Updates وProps Changes وContext Dependencies.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Frontend API Integration",
              url: "https://tanstack.com/query/latest",
              note: "يستخدم AI لمراجعة API Calls وTanStack Query Configuration وتحليل Caching وRequest States وError Handling وData Synchronization واكتشاف مشكلات تكرار Requests أوStale Data.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze UI Against Figma Designs",
              url: "https://www.figma.com/",
              note: "يستخدم AI لمقارنة React Implementation مع Figma Designs واكتشاف الاختلافات في Spacing وTypography وColors وComponent Dimensions وResponsive Behavior، مع مراجعة النتائج بصريًا.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze JavaScript Bundle Size",
              url: "https://bundlephobia.com/",
              note: "يستخدم AI لتحليل Dependencies وBundle Analyzer Reports واكتشاف المكتبات كبيرة الحجم والـUnused Code والفرص المتاحة لتطبيق Tree Shaking وDynamic Imports وCode Splitting.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyze Core Web Vitals",
              url: "https://pagespeed.web.dev/",
              note: "يستخدم AI لتحليل Lighthouse Reports وCore Web Vitals مثل LCP وINP وCLS، وتحديد مشكلات Rendering وLarge JavaScript Bundles وImage Loading وLayout Shifts.",
            },
            {
              id: "ai-analysis-8",
              title: "Analyze Frontend Production Errors",
              url: "https://sentry.io/",
              note: "يستخدم Sentry مع AI Error Analysis لمراجعة JavaScript Exceptions وReact Component Errors وStack Traces وAffected Releases، وتحديد الأخطاء المتكررة وتأثيرها على المستخدمين.",
            },
            {
              id: "ai-analysis-9",
              title: "Analyze Accessibility Issues",
              url: "https://www.deque.com/axe/",
              note: "يستخدم AI مع axe-core لتحليل Accessibility Violations واكتشاف مشكلات Semantic HTML وARIA Attributes وKeyboard Navigation وForm Labels وColor Contrast، ثم يراجع النتائج وفق WCAG.",
            },
          ],
        },

        production: {
          title: "AI-Assisted React Development",
          description:
            "استخدام AI للمساعدة في كتابة React Components وHooks وPages وAPI Integrations وTests وتحسين الكود الحالي.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate React Components",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوGitHub Copilot لتوليد Functional Components باستخدام JSX وProps وTypeScript، وتحويل UI Requirements إلى Components منظمة وقابلة لإعادة الاستخدام.",
            },
            {
              id: "ai-production-2",
              title: "Convert Figma Designs into React Code",
              url: "https://www.builder.io/",
              note: "يستخدم Builder.io Visual Copilot أوFigma Make للمساعدة في تحويل Figma Designs إلى React UI Code، ثم يراجع المطور HTML Structure وCSS وResponsive Behavior ويضبط الكود ليتوافق مع المشروع.",
            },
            {
              id: "ai-production-3",
              title: "Generate Custom React Hooks",
              url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
              note: "يستخدم AI لإنشاء Custom Hooks لإعادة استخدام Logic مثل useDebounce وuseLocalStorage وuseFetch وusePagination، مع مراجعة Dependencies وCleanup Logic وتجنب مشاكل State Synchronization.",
            },
            {
              id: "ai-production-4",
              title: "Generate React Forms & Validation",
              url: "https://react-hook-form.com/",
              note: "يستخدم GitHub Copilot أوCursor لإنشاء Forms باستخدام React Hook Form وZod، وتنفيذ Input Validation وError Messages وConditional Fields وForm Submission.",
            },
            {
              id: "ai-production-5",
              title: "Generate API Integration",
              url: "https://tanstack.com/query/latest",
              note: "يستخدم AI لإنشاء API Services وCustom Hooks باستخدام Fetch أوAxios وTanStack Query، وتنفيذ Queries وMutations وCaching وLoading States وError Handling.",
            },
            {
              id: "ai-production-6",
              title: "Generate State Management Logic",
              url: "https://redux-toolkit.js.org/",
              note: "يستخدم AI للمساعدة في إنشاء Redux Toolkit Slices أوZustand Stores وتنظيم Global State وActions وSelectors وAsync Logic، مع مراجعة فصل Server State عن Client State.",
            },
            {
              id: "ai-production-7",
              title: "Generate React Router Configuration",
              url: "https://reactrouter.com/",
              note: "يستخدم AI لإنشاء Route Configurations وNested Routes وProtected Routes وLoaders وError Boundaries، وتنظيم Navigation حسب User Roles وApplication Structure.",
            },
            {
              id: "ai-production-8",
              title: "Generate React Unit Tests",
              url: "https://vitest.dev/",
              note: "يستخدم GitHub Copilot أوClaude Code لإنشاء Unit Tests باستخدام Vitest وReact Testing Library، واختبار Component Rendering وProps وState Changes وUser Interactions.",
            },
            {
              id: "ai-production-9",
              title: "Generate End-to-End Tests",
              url: "https://playwright.dev/",
              note: "يستخدم AI لإنشاء Playwright Tests تحاكي User Journeys مثل Login وRegistration وCheckout وDashboard Navigation، والتحقق من النتائج باستخدام Assertions وBrowser Automation.",
            },
            {
              id: "ai-production-10",
              title: "Refactor React Components",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوClaude Code لإعادة تنظيم Components المعقدة وتقليل Code Duplication وفصل Business Logic إلى Hooks وServices وتحسين TypeScript Types دون تغيير سلوك التطبيق.",
            },
            {
              id: "ai-production-11",
              title: "Generate Storybook Stories",
              url: "https://storybook.js.org/",
              note: "يستخدم AI لإنشاء Storybook Stories لمكونات React المختلفة وتجهيز Controls وArgs وInteraction Tests، وتوثيق حالات الاستخدام المختلفة لكل Component داخل Design System.",
            },
            {
              id: "ai-production-12",
              title: "Generate React Documentation",
              url: "https://react.dev/",
              note: "يستخدم AI لإنشاء Technical Documentation للمكونات والـHooks والـAPI Services وProject Architecture، وتوضيح Props وTypes وDependencies وطرق استخدام كل جزء داخل المشروع.",
            },
          ],
        },

        automation: {
          title: "React Development Automation",
          description:
            "ربط AI مع أدوات التطوير والاختبار وCI/CD لأتمتة Code Review وTesting وVisual Regression وPerformance Monitoring.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate React Code Reviews",
              url: "https://www.coderabbit.ai/",
              note: "يستخدم CodeRabbit لتحليل Pull Requests ومراجعة React Components وHooks وTypeScript وCode Quality، واكتشاف Bugs المحتملة ومشكلات Performance وSecurity قبل دمج التعديلات.",
            },
            {
              id: "ai-automation-2",
              title: "Automate React Testing",
              url: "https://github.com/features/actions",
              note: "يستخدم GitHub Actions لتشغيل ESLint وTypeScript Checks وVitest وReact Testing Library تلقائيًا عند Push أوPull Request، ومنع دمج التعديلات التي تفشل في الفحوصات المطلوبة.",
            },
            {
              id: "ai-automation-3",
              title: "Automate End-to-End Testing",
              url: "https://playwright.dev/",
              note: "يربط Playwright مع GitHub Actions لتشغيل Browser Tests تلقائيًا بعد كل تحديث، وحفظ HTML Reports وScreenshots وVideos وTrace Files عند حدوث Failures.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Visual Regression Testing",
              url: "https://www.chromatic.com/",
              note: "يستخدم Chromatic مع Storybook لمقارنة صور React Components بين الإصدارات واكتشاف Visual Changes غير المتوقعة، ومراجعة Snapshot Changes قبل اعتماد التعديلات.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Dependency Security Checks",
              url: "https://docs.github.com/en/code-security",
              note: "يستخدم Dependabot وGitHub Code Security لمتابعة Vulnerable Dependencies وDependency Updates، وإنشاء Pull Requests للتحديثات الأمنية مع مراجعة تأثيرها على توافق المشروع.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Frontend Error Monitoring",
              url: "https://sentry.io/",
              note: "يربط Sentry مع React Application لمراقبة Runtime Errors وUnhandled Exceptions وPerformance Issues، وإرسال Alerts عند ظهور أخطاء مؤثرة بعد Deployment.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Performance Audits",
              url: "https://developer.chrome.com/docs/lighthouse/",
              note: "يستخدم Lighthouse CI لتشغيل Performance Audits تلقائيًا على الصفحات المهمة، ومتابعة LCP وCLS وAccessibility وBundle Size، وإيقاف التغييرات التي تخالف Performance Budgets المحددة.",
            },
            {
              id: "ai-automation-8",
              title: "Automate Figma-to-Development Handoff",
              url: "https://www.figma.com/developers/api",
              note: "يربط Figma API مع n8n وAI APIs لاستخراج Design Updates وComponent Specifications وتجهيز Development Tasks، ثم يرسل إشعارات للمطورين عند تغير التصميمات المعتمدة.",
            },
            {
              id: "ai-automation-9",
              title: "Automate Release Workflows",
              url: "https://vercel.com/docs",
              note: "يربط GitHub مع Vercel وGitHub Actions لتشغيل Build وTests وإنشاء Preview Deployments لكل Pull Request، ثم تنفيذ Production Deployment بعد اجتياز الموافقات المطلوبة.",
            },
            {
              id: "ai-automation-10",
              title: "Automate React Project Documentation",
              url: "https://n8n.io/",
              note: "يستخدم n8n مع GitHub API وLLM APIs لتجميع تغييرات Pull Requests وتجهيز Release Notes وتحديث Documentation عند إضافة Components أوتعديل APIs، مع مراجعة المطور للمحتوى قبل نشره.",
            },
          ],
        },

        appBuilder: {
          title: "AI React Application Builders",
          description:
            "استخدام AI App Builders لتوليد React وNext.js Applications كاملة أوواجهات جاهزة من خلال وصف المشروع أورفع تصميمات، ثم تخصيص الكود وربطه بالـBackend واختباره ونشره.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build React Apps with Lovable",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لبناء Web Applications من خلال وصف المشروع باللغة الطبيعية، وتوليد React وTypeScript UI وربط التطبيق بخدمات مثل Supabase Authentication وDatabase وStorage، ثم مراجعة الكود وتخصيصه قبل النشر.",
            },
            {
              id: "ai-builder-2",
              title: "Build React Interfaces with v0",
              url: "https://v0.app/",
              note: "يستخدم v0 لتوليد React وNext.js Interfaces باستخدام Natural Language Prompts، وإنشاء Pages وDashboards وForms وReusable Components بالاعتماد على Tailwind CSS وshadcn/ui، ثم نقل الكود إلى المشروع وتطويره.",
            },
            {
              id: "ai-builder-3",
              title: "Build Full Stack Apps with Bolt",
              url: "https://bolt.new/",
              note: "يستخدم Bolt.new لإنشاء وتشغيل Web Applications من خلال Browser-Based Development Environment، وتوليد React Interfaces وربط APIs وDatabase Services وتعديل الملفات وتشغيل التطبيق ومعاينة النتائج.",
            },
            {
              id: "ai-builder-4",
              title: "Build React Apps with Replit Agent",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لبناء Web Applications من وصف الفكرة، وإنشاء React Frontend وBackend Integrations وDatabase Connections، وتشغيل التطبيق داخل Replit Workspace واختبار الوظائف ونشر المشروع.",
            },
            {
              id: "ai-builder-5",
              title: "Convert Figma Designs into React Apps",
              url: "https://www.builder.io/",
              note: "يستخدم Builder.io Visual Copilot لتحويل Figma Designs إلى React Components وFrontend Code، ثم يراجع Component Structure وCSS وResponsive Layout ويعيد تنظيم الكود ليتوافق مع Architecture المشروع.",
            },
            {
              id: "ai-builder-6",
              title: "Build UI with Figma Make",
              url: "https://www.figma.com/make/",
              note: "يستخدم Figma Make لتحويل Prompts وDesign Context إلى Interactive UI Prototypes، وتجربة Layouts وUser Flows وتطوير الأفكار بصريًا قبل نقل التصميم إلى React Application Production Code.",
            },
            {
              id: "ai-builder-7",
              title: "Build Websites with Framer AI",
              url: "https://www.framer.com/ai/",
              note: "يستخدم Framer AI لتوليد Websites وLanding Pages من وصف المشروع، وإنشاء Layouts وResponsive Sections وContent، واختبار تجربة المستخدم ونشر المواقع التسويقية. Framer ليس بديلًا مباشرًا عن React Codebase مخصص.",
            },
            {
              id: "ai-builder-8",
              title: "Build React Admin Dashboards",
              url: "https://v0.app/",
              note: "يستخدم v0 لتوليد Admin Dashboards وData Tables وCharts وFilters وForms باستخدام React وNext.js، ثم يربط المكونات بالـBackend APIs ويضيف Authentication وRole-Based Access Control.",
            },
            {
              id: "ai-builder-9",
              title: "Build React Apps with AI Coding Environments",
              url: "https://replit.com/",
              note: "يستخدم Replit Agent أوBolt لبناء Prototype متكامل، وتشغيل React Application داخل بيئة التطوير، وتجربة API Connections وDatabase Operations وUser Workflows قبل نقل المشروع إلى Production Infrastructure مناسبة.",
            },
            {
              id: "ai-builder-10",
              title: "Customize Generated React Code",
              url: "https://www.cursor.com/",
              note: "يستورد الكود الناتج من Lovable أوv0 أوBolt إلى Cursor، ثم ينظم Project Structure ويضبط TypeScript وReusable Components وAPI Integrations وTesting وSecurity، ويجهز التطبيق لمتطلبات Production.",
            },
            {
              id: "ai-builder-11",
              title: "Test AI-Generated React Applications",
              url: "https://playwright.dev/",
              note: "يستخدم Playwright لاختبار التطبيقات المولدة بالـAI من خلال Browser Automation، والتحقق من Navigation وForms وAuthentication وAPI Workflows وResponsive Behavior، واكتشاف الأخطاء قبل النشر.",
            },
            {
              id: "ai-builder-12",
              title: "Deploy AI-Built React Applications",
              url: "https://vercel.com/",
              note: "ينشر React أوNext.js Applications على Vercel، ويضبط Environment Variables وBuild Settings وPreview Deployments وProduction Domains، ويتأكد من سلامة التطبيق بعد النشر باستخدام Logs وMonitoring.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI React Development Agent",
          description:
            "استخدام Coding Agent لديه صلاحية قراءة ملفات المشروع وتعديل React Components وتشغيل Terminal وTests وتحليل نتائج التنفيذ لتنفيذ مهام تطوير متعددة الخطوات.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Delegate React Codebase Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code أوCursor Agent بقراءة Project Files وتحليل Component Hierarchy وRouting وState Management وAPI Services، وتجهيز خريطة توضح بنية المشروع والملفات المرتبطة بالمهمة.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate Complete React Feature Development",
              url: "https://www.cursor.com/",
              note: "يطلب من Cursor Agent تنفيذ Feature كاملة تشمل React Components وCustom Hooks وAPI Integration وForm Validation وRouting، مع تعديل الملفات المطلوبة وتشغيل المشروع للتحقق من الوظيفة.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate Figma-to-React Implementation",
              url: "https://www.anthropic.com/claude-code",
              note: "يعطي Agent إمكانية الوصول إلى Design References وProject Files، ويطلب منه تنفيذ Figma Design باستخدام React وCSS أوTailwind، وإنشاء Components ومراجعة Responsive Behavior مع مقارنة النتيجة بالتصميم.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate React Bug Fixing",
              url: "https://www.cursor.com/",
              note: "يفوض Cursor Agent بإعادة إنتاج Bug وتحليل Browser Errors وComponent State وAPI Responses، وتحديد الملفات المتأثرة واقتراح وتنفيذ الإصلاح ثم تشغيل الاختبارات للتحقق من النتيجة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate React Performance Optimization",
              url: "https://www.anthropic.com/claude-code",
              note: "يطلب من Claude Code تحليل Rendering Logic وDependencies وBundle Reports، وتحديد فرص تحسين Component Rendering وCode Splitting وLazy Loading، ثم تنفيذ التعديلات وقياس الأداء قبل وبعد.",
            },
            {
              id: "ai-agent-single-6",
              title: "Delegate React Testing",
              url: "https://playwright.dev/",
              note: "يفوض Coding Agent بإنشاء Vitest وReact Testing Library وPlaywright Tests للـFeatures الجديدة، وتشغيل الاختبارات وتحليل Failures وإصلاح Test Code عند الحاجة دون إخفاء أخطاء التطبيق.",
            },
            {
              id: "ai-agent-single-7",
              title: "Delegate React Refactoring",
              url: "https://www.cursor.com/",
              note: "يطلب من Agent إعادة تنظيم Large Components وتقسيم Business Logic إلى Custom Hooks وServices وتحسين TypeScript Types وتقليل Code Duplication، مع الحفاظ على Existing Behavior وتشغيل Regression Tests.",
            },
            {
              id: "ai-agent-single-8",
              title: "Delegate Pull Request Preparation",
              url: "https://github.com/features/copilot",
              note: "يستخدم GitHub Copilot Coding Agent أوCursor Agent لمراجعة التغييرات وتجهيز Tests وDocumentation وPull Request Description، وتوضيح الملفات المعدلة والمخاطر المحتملة قبل مراجعة المطور المسؤول.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent React Development Team",
          description:
            "تقسيم مهام React Development بين Agents متخصصة في البحث وتحليل المشروع وتنفيذ الكود والاختبار والمراجعة، مع تنسيق المهام باستخدام LangGraph أوOrchestration Framework مشابه.",
          agents: {
            researchAgent: {
              title: "React Research Agent",
              description:
                "مسؤول عن تحليل متطلبات الواجهة والبحث في React Ecosystem والمكتبات والحلول التقنية المناسبة قبل بدء التنفيذ.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research React Project Requirements",
                  url: "https://www.perplexity.ai/",
                  note: "يحلل Product Requirements وUI Specifications وFigma References، ويحدد React Features وComponents وInteractions المطلوبة، ويجمع المعلومات اللازمة لتجهيز Technical Implementation Plan.",
                },
                {
                  id: "multi-research-2",
                  title: "Research React Libraries & Solutions",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن المكتبات المناسبة لتنفيذ المطلوب، ويقارن React Router وTanStack Query وZustand وRedux Toolkit وUI Libraries حسب متطلبات المشروع وتوافق الإصدارات.",
                },
                {
                  id: "multi-research-3",
                  title: "Research UI Implementation Patterns",
                  url: "https://react.dev/learn",
                  note: "يبحث عن أفضل Component Patterns وCustom Hooks وState Management Strategies وAccessibility Practices، ويجهز توصيات قابلة للتنفيذ لفريق التطوير.",
                },
              ],
            },

            analysisAgent: {
              title: "React Analysis Agent",
              description:
                "مسؤول عن تحليل Codebase والتصميمات والمتطلبات وتحديد Component Structure وTechnical Dependencies ومخاطر التنفيذ.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze React Project Structure",
                  url: "https://www.cursor.com/",
                  note: "يفحص Project Files وComponents وHooks وRoutes وAPI Services، ويحدد الملفات التي يجب تعديلها والاعتماديات المرتبطة بكل Feature.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Figma UI Specifications",
                  url: "https://www.figma.com/",
                  note: "يحلل Figma Frames وComponents وDesign Tokens وResponsive Variants، ويحول التصميم إلى Implementation Specifications تشمل Layout وSpacing وTypography وInteractions.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze State & API Dependencies",
                  url: "https://tanstack.com/query/latest",
                  note: "يحدد Data Flow بين Components وGlobal State وServer State، ويراجع API Contracts وRequest Dependencies وCaching Requirements لتحديد طريقة التكامل المناسبة.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Analyze Performance & Technical Risks",
                  url: "https://react.dev/learn/react-developer-tools",
                  note: "يحلل Component Complexity وRendering Behavior وBundle Size وPerformance Reports، ويحدد المخاطر المحتملة مثل Unnecessary Re-renders وLarge Dependencies وPoor Loading Strategies.",
                },
              ],
            },

            executionAgent: {
              title: "React Execution Agent",
              description:
                "مسؤول عن تنفيذ React Features وتطوير Components وربط APIs وكتابة الاختبارات بناءً على Implementation Plan.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Build React Components",
                  url: "https://www.cursor.com/",
                  note: "ينفذ UI Components باستخدام React وTypeScript، وينظم Props وComponent Composition وReusable Elements وفق Component Specifications المعتمدة.",
                },
                {
                  id: "multi-execution-2",
                  title: "Implement Application State & Logic",
                  url: "https://redux-toolkit.js.org/",
                  note: "ينفذ State Management وCustom Hooks وForm Logic وUser Interactions باستخدام الأدوات المناسبة، مع فصل UI Logic عن Business Logic.",
                },
                {
                  id: "multi-execution-3",
                  title: "Implement API Integration",
                  url: "https://tanstack.com/query/latest",
                  note: "يربط React Components بالـBackend APIs باستخدام Fetch أوAxios وTanStack Query، وينفذ Queries وMutations وCaching وLoading وError States.",
                },
                {
                  id: "multi-execution-4",
                  title: "Implement React Routing",
                  url: "https://reactrouter.com/",
                  note: "ينفذ Application Routes وNested Routes وProtected Pages وNavigation Flows، ويربط الصفحات بحالة المستخدم والصلاحيات المطلوبة.",
                },
                {
                  id: "multi-execution-5",
                  title: "Implement React Tests",
                  url: "https://playwright.dev/",
                  note: "ينشئ Unit وIntegration وEnd-to-End Tests باستخدام Vitest وReact Testing Library وPlaywright، ويشغلها لتأكيد سلامة Features الجديدة.",
                },
              ],
            },

            supervisorAgent: {
              title: "React Development Supervisor Agent",
              description:
                "مسؤول عن تنسيق Agents ومراجعة جودة التنفيذ والتأكد من توافق الكود مع المتطلبات والمعايير قبل تسليم التعديلات للمطور المسؤول.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate React Multi-Agent Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنسيق Research وAnalysis وExecution Agents، وتمرير Implementation Specifications بين المراحل ومتابعة حالة المهام والنتائج.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review React Architecture & Code Quality",
                  url: "https://eslint.org/",
                  note: "يراجع Component Structure وHooks Usage وTypeScript Types وCode Duplication وSeparation of Concerns، ويشغل ESLint وTypeScript Checks لاكتشاف المشكلات قبل الدمج.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Validate UI Against Requirements",
                  url: "https://www.chromatic.com/",
                  note: "يقارن React Implementation مع Figma Specifications وStorybook Stories وVisual Regression Results، ويتحقق من Responsive Layout وUI Consistency وComponent Behavior.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Review Automated Test Results",
                  url: "https://playwright.dev/",
                  note: "يراجع Vitest وReact Testing Library وPlaywright Results، ويتأكد من تغطية السيناريوهات الأساسية ووجود Evidence للأخطاء وعدم تجاهل Failed Tests أوإخفائها.",
                },
                {
                  id: "multi-supervisor-5",
                  title: "Review Production Readiness",
                  url: "https://sentry.io/",
                  note: "يراجع Build Results وPerformance Metrics وSecurity Findings وProduction Error Monitoring، ويجهز تقريرًا بالمشكلات والمخاطر المتبقية قبل موافقة Senior React Developer على الدمج أوالإطلاق.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------* ROLE SKILLS
     * المهارات الأساسية لتخصص React Developer
     * ----------------------------------------------------- */

    skills: [
      "Frontend Development Fundamentals",
      "React.js",
      "React DOM",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "JSX",
      "TSX",
      "ES6+",
      "DOM Manipulation",
      "Virtual DOM",
      "React Rendering",
      "React Reconciliation",
      "React Components",
      "Functional Components",
      "Class Components",
      "Component Composition",
      "Reusable Components",
      "Props & State",
      "State Management",
      "React Hooks",
      "useState",
      "useEffect",
      "useContext",
      "useReducer",
      "useRef",
      "useMemo",
      "useCallback",
      "useLayoutEffect",
      "Custom Hooks",
      "React Lifecycle",
      "Conditional Rendering",
      "List Rendering",
      "Event Handling",
      "Forms & Form Validation",
      "Controlled Components",
      "Uncontrolled Components",
      "React Router",
      "Client-Side Routing",
      "Nested Routes",
      "Dynamic Routing",
      "Protected Routes",
      "React Context API",
      "Redux Toolkit",
      "Redux",
      "Zustand",
      "Jotai",
      "Recoil",
      "TanStack Query",
      "React Query",
      "SWR",
      "Server State Management",
      "Client State Management",
      "API Integration",
      "REST API",
      "GraphQL",
      "Axios",
      "Fetch API",
      "Async JavaScript",
      "Promises",
      "Async/Await",
      "Error Handling",
      "Loading States",
      "Data Fetching",
      "Authentication",
      "Authorization",
      "JWT Authentication",
      "OAuth 2.0",
      "Firebase Authentication",
      "Responsive Web Design",
      "Mobile-First Design",
      "CSS Flexbox",
      "CSS Grid",
      "CSS Modules",
      "Sass / SCSS",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Chakra UI",
      "Ant Design",
      "Shadcn UI",
      "Styled Components",
      "Emotion",
      "CSS-in-JS",
      "Design Systems",
      "Component Libraries",
      "Figma to React",
      "UI Implementation",
      "Accessibility (WCAG)",
      "Semantic HTML",
      "ARIA Attributes",
      "SEO Fundamentals",
      "React Helmet",
      "Next.js",
      "Server-Side Rendering (SSR)",
      "Static Site Generation (SSG)",
      "Incremental Static Regeneration (ISR)",
      "React Server Components",
      "Server Components",
      "Client Components",
      "Next.js App Router",
      "Next.js Pages Router",
      "Vite",
      "Webpack",
      "Babel",
      "ESLint",
      "Prettier",
      "NPM",
      "Yarn",
      "PNPM",
      "Git & GitHub",
      "Git Branching",
      "Pull Requests",
      "Code Reviews",
      "Unit Testing",
      "Integration Testing",
      "End-to-End Testing",
      "React Testing Library",
      "Jest",
      "Vitest",
      "Cypress",
      "Playwright",
      "Storybook",
      "Component Testing",
      "Test-Driven Development (TDD)",
      "Debugging",
      "React DevTools",
      "Browser DevTools",
      "Performance Optimization",
      "React Profiler",
      "Code Splitting",
      "Lazy Loading",
      "React Suspense",
      "Memoization",
      "Virtualization",
      "Bundle Optimization",
      "Tree Shaking",
      "Image Optimization",
      "Web Performance",
      "Core Web Vitals",
      "Progressive Web Apps (PWA)",
      "Service Workers",
      "WebSockets",
      "Real-Time Applications",
      "Internationalization (i18n)",
      "Localization (l10n)",
      "Framer Motion",
      "Motion for React",
      "GSAP",
      "Three.js Integration",
      "React Three Fiber",
      "Drei",
      "WebGL Fundamentals",
      "Canvas API",
      "Animation & Transitions",
      "Micro Interactions",
      "Frontend Architecture",
      "Clean Code",
      "SOLID Principles",
      "Design Patterns",
      "Atomic Design",
      "Feature-Based Architecture",
      "Scalable React Applications",
      "Security Best Practices",
      "XSS Prevention",
      "Frontend Deployment",
      "Vercel",
      "Netlify",
      "Cloud Deployment",
      "CI/CD",
      "Agile & Scrum",
      "Problem Solving",
      "Technical Documentation",
      "Team Collaboration",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص React Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير البرمجيات / تطوير واجهات React",

      level: "الدور الوظيفي",

      title: "React Developer",

      arabicTitle: "مطور واجهات React",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء اللازمة لتصميم وتطوير وبناء تطبيقات ويب تفاعلية باستخدام React وJavaScript وTypeScript، مع التركيز على إدارة الحالة وتكامل APIs وتحسين الأداء وبناء واجهات مستخدم قابلة لإعادة الاستخدام والتوسع.",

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
        "يقوم React Developer بتصميم وتطوير وتنفيذ واجهات المستخدم التفاعلية باستخدام React لبناء تطبيقات ويب حديثة وسريعة وقابلة للتوسع. يتولى إنشاء Components قابلة لإعادة الاستخدام وإدارة Props وState واستخدام React Hooks وتنظيم Application Architecture وإدارة البيانات باستخدام Context API وRedux Toolkit وZustand وغيرها من حلول State Management. كما يعمل على ربط الواجهات مع REST APIs وGraphQL وتنفيذ Authentication وRouting والتحقق من المدخلات وتصميم Responsive Layouts وتحسين Rendering Performance وتقليل استهلاك الموارد. ويشارك أيضًا في كتابة الاختبارات ومعالجة الأخطاء وتحسين Accessibility وSEO وتنفيذ Animations والتكامل مع Next.js بالتعاون مع فرق UI/UX وBackend وQA وDevOps.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير واجهات المستخدم باستخدام React.js وJavaScript وTypeScript",

        "بناء Functional Components وتنظيم Component Architecture",

        "إنشاء Reusable Components قابلة لإعادة الاستخدام",

        "إدارة Props وState والتحكم في تدفق البيانات بين Components",

        "استخدام React Hooks مثل useState وuseEffect وuseMemo وuseCallback",

        "إنشاء Custom Hooks لإعادة استخدام Business Logic",

        "إدارة Global State باستخدام Context API وRedux Toolkit وZustand",

        "إدارة Server State باستخدام TanStack Query وSWR",

        "تطوير Client-Side Routing باستخدام React Router",

        "إنشاء Protected Routes وأنظمة التنقل بين الصفحات",

        "التكامل مع REST APIs وGraphQL باستخدام Fetch وAxios",

        "تنفيذ Authentication وAuthorization وإدارة Sessions",

        "بناء Forms تفاعلية وتنفيذ Input Validation",

        "تصميم Responsive User Interfaces باستخدام CSS وTailwind CSS",

        "تحويل تصميمات Figma إلى React Components",

        "استخدام Component Libraries مثل Material UI وAnt Design وShadcn UI",

        "تطبيق Accessibility وSemantic HTML وARIA Attributes",

        "تنفيذ Animations وTransitions باستخدام Framer Motion وGSAP",

        "تحسين Rendering Performance وتقليل Unnecessary Re-renders",

        "تطبيق Lazy Loading وCode Splitting وReact Suspense",

        "استخدام React DevTools وBrowser DevTools في Debugging",

        "كتابة Unit Tests وIntegration Tests وEnd-to-End Tests",

        "تطوير تطبيقات باستخدام Next.js وServer-Side Rendering",

        "تحسين SEO وCore Web Vitals وتجربة المستخدم",

        "تنفيذ Internationalization وLocalization لدعم اللغات المتعددة",

        "التكامل مع Three.js وReact Three Fiber عند بناء تجارب ثلاثية الأبعاد",

        "إدارة Git وGitHub وCode Reviews وPull Requests",

        "نشر التطبيقات باستخدام Vercel وNetlify وCloud Platforms",

        "التعاون مع UI/UX Designers وBackend Developers وQA Engineers",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. تغطي المكتبة React Fundamentals وAdvanced React وState Management وAPI Integration وTesting وPerformance Optimization وNext.js وFrontend Architecture. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في React Development وJavaScript وTypeScript وFrontend Architecture وState Management وNext.js.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة React Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور React حسب مستوى الخبرة، بداية من بناء Components وتنفيذ واجهات المستخدم وربط APIs وحتى تصميم Frontend Architecture وتحسين الأداء وقيادة القرارات التقنية.",

      junior: "Junior React Developer",

      senior: "Senior React Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة البرمجية والمهارات التقنية والأدوات والمشروعات التطبيقية والمشكلات التقنية ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Software Development / React Development",

      level: "ROLE PROFILE",

      title: "React Developer",

      arabicTitle: "React Frontend Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and performance metrics for building, developing, testing, and maintaining modern React applications using JavaScript and TypeScript, with a focus on reusable components, state management, API integration, responsive interfaces, and frontend performance optimization.",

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
        "A React Developer designs, develops, and maintains interactive user interfaces and modern web applications using React. The role involves building reusable components, managing application state, implementing React Hooks, organizing frontend architecture, and handling data flow between components. React Developers integrate REST APIs and GraphQL services, implement authentication and routing, build responsive layouts, and develop accessible user experiences. They also work with state management solutions such as Redux Toolkit, Context API, and Zustand, optimize rendering performance, implement testing strategies, and integrate frameworks such as Next.js. Collaboration with UI/UX Designers, Backend Developers, QA Engineers, and DevOps Engineers is essential to delivering scalable, reliable, and high-performance applications.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Frontend application development using React.js, JavaScript, and TypeScript",

        "Functional component development and component architecture",

        "Reusable and modular React component development",

        "Props, State, and component data flow management",

        "React Hooks including useState, useEffect, useMemo, and useCallback",

        "Custom Hooks development and business logic reuse",

        "Global state management using Context API, Redux Toolkit, and Zustand",

        "Server state management using TanStack Query and SWR",

        "Client-side routing using React Router",

        "Protected routes and application navigation",

        "REST API and GraphQL integration using Fetch API and Axios",

        "Authentication, authorization, and session management",

        "Interactive forms and input validation",

        "Responsive UI development using CSS, Flexbox, Grid, and Tailwind CSS",

        "Figma to React implementation",

        "Component libraries including Material UI, Ant Design, and Shadcn UI",

        "Web accessibility, semantic HTML, and ARIA attributes",

        "UI animations and transitions using Framer Motion and GSAP",

        "React rendering and unnecessary re-render optimization",

        "Lazy loading, code splitting, and React Suspense",

        "Application debugging using React DevTools and Browser DevTools",

        "Unit, integration, and end-to-end testing",

        "Next.js application development and server-side rendering",

        "SEO optimization and Core Web Vitals improvement",

        "Internationalization and localization implementation",

        "Three.js and React Three Fiber integration for interactive 3D experiences",

        "Version control using Git and GitHub",

        "Code reviews, branching, and pull request management",

        "Application deployment using Vercel, Netlify, and cloud platforms",

        "Collaboration with UI/UX Designers, Backend Developers, and QA Engineers",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official documentation, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. It covers React Fundamentals, Advanced React, State Management, API Integration, Testing, Performance Optimization, Next.js, and Frontend Architecture. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering React Development, JavaScript, TypeScript, Frontend Architecture, State Management, and Next.js.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a React Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a React Developer at different experience levels, from component development and API integration to frontend architecture, performance optimization, and technical leadership.",

      junior: "Junior React Developer",

      senior: "Senior React Developer",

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
      "[React Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-react-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[React Developer] Failed to register profile.");

    return;
  }

  console.info("[React Developer] Profile registered successfully.");
})();
