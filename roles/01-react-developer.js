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

    tools: [
      {
        id: "tool-1",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "محرر أكواد احترافي لتطوير تطبيقات React وJavaScript وTypeScript مع دعم Extensions وDebugging وTerminal.",
      },
      {
        id: "tool-2",
        title: "WebStorm",
        url: "https://www.jetbrains.com/webstorm/",
        note: "بيئة تطوير متكاملة لبناء React Applications وإدارة JavaScript وTypeScript وFrontend Projects.",
      },
      {
        id: "tool-3",
        title: "React Developer Tools",
        url: "https://react.dev/learn/react-developer-tools",
        note: "أدوات لفحص React Components ومراجعة Props وState وتحليل Component Hierarchy وأداء Rendering.",
      },
      {
        id: "tool-4",
        title: "Chrome DevTools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص واجهات React وتصحيح JavaScript ومراجعة Network Requests وCSS وتحليل الأداء والذاكرة.",
      },
      {
        id: "tool-5",
        title: "React",
        url: "https://react.dev/",
        note: "المكتبة الأساسية لبناء واجهات المستخدم باستخدام Components وHooks وState Management.",
      },
      {
        id: "tool-6",
        title: "React DOM",
        url: "https://react.dev/reference/react-dom",
        note: "أدوات React لعرض واجهات المستخدم داخل المتصفح والتعامل مع DOM وBrowser Rendering.",
      },
      {
        id: "tool-7",
        title: "Next.js",
        url: "https://nextjs.org/",
        note: "إطار عمل React لتطوير Full-Stack Web Applications باستخدام App Router وServer Components وRendering Strategies.",
      },
      {
        id: "tool-8",
        title: "Vite",
        url: "https://vite.dev/",
        note: "أداة تطوير وبناء سريعة لمشروعات React مع Hot Module Replacement وProduction Build Optimization.",
      },
      {
        id: "tool-9",
        title: "Create React App",
        url: "https://github.com/facebook/create-react-app",
        note: "أداة تاريخية لإنشاء مشروعات React؛ تُستخدم لفهم المشروعات القديمة، بينما يُفضل Vite أو أطر React الحديثة للمشروعات الجديدة.",
      },
      {
        id: "tool-10",
        title: "TypeScript",
        url: "https://www.typescriptlang.org/",
        note: "إضافة Static Typing إلى JavaScript وتحسين Type Safety وتنظيم React Components وApplication Logic.",
      },
      {
        id: "tool-11",
        title: "JavaScript",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "لغة البرمجة الأساسية لبناء React Applications والتعامل مع Events وAPIs والبيانات.",
      },
      {
        id: "tool-12",
        title: "React Router",
        url: "https://reactrouter.com/",
        note: "إدارة التنقل والصفحات وNested Routes وURL Parameters داخل تطبيقات React.",
      },
      {
        id: "tool-13",
        title: "TanStack Router",
        url: "https://tanstack.com/router/latest",
        note: "إدارة Routing باستخدام Type-Safe Navigation وRoute Loaders وSearch Parameters.",
      },
      {
        id: "tool-14",
        title: "Redux Toolkit",
        url: "https://redux-toolkit.js.org/",
        note: "إدارة Global State باستخدام Slices وReducers وActions وStore وAsync Thunks.",
      },
      {
        id: "tool-15",
        title: "Zustand",
        url: "https://zustand.docs.pmnd.rs/",
        note: "مكتبة خفيفة لإدارة State ومشاركة البيانات بين Components داخل تطبيقات React.",
      },
      {
        id: "tool-16",
        title: "Jotai",
        url: "https://jotai.org/",
        note: "إدارة الحالة باستخدام Atomic State Architecture وتقسيم البيانات إلى Atoms مستقلة.",
      },
      {
        id: "tool-17",
        title: "Recoil",
        url: "https://recoiljs.org/",
        note: "مكتبة لإدارة الحالة باستخدام Atoms وSelectors، مناسبة لفهم بعض تطبيقات React القائمة عليها.",
      },
      {
        id: "tool-18",
        title: "TanStack Query",
        url: "https://tanstack.com/query/latest",
        note: "إدارة Server State وData Fetching وCaching وBackground Refetching وAPI Synchronization.",
      },
      {
        id: "tool-19",
        title: "SWR",
        url: "https://swr.vercel.app/",
        note: "مكتبة لجلب البيانات وإدارة Caching وRevalidation وRemote Data داخل تطبيقات React.",
      },
      {
        id: "tool-20",
        title: "Axios",
        url: "https://axios-http.com/",
        note: "إرسال HTTP Requests والتعامل مع REST APIs وإدارة Interceptors وError Handling.",
      },
      {
        id: "tool-21",
        title: "React Hook Form",
        url: "https://react-hook-form.com/",
        note: "إدارة Forms وInput Validation وتحسين أداء النماذج وتقليل عمليات Rendering.",
      },
      {
        id: "tool-22",
        title: "Formik",
        url: "https://formik.org/",
        note: "إدارة Form State وValidation وSubmission داخل تطبيقات React.",
      },
      {
        id: "tool-23",
        title: "Zod",
        url: "https://zod.dev/",
        note: "التحقق من البيانات باستخدام Schemas وRuntime Validation وType Inference.",
      },
      {
        id: "tool-24",
        title: "Yup",
        url: "https://github.com/jquense/yup",
        note: "إنشاء Validation Schemas للتحقق من بيانات Forms ومدخلات المستخدمين.",
      },
      {
        id: "tool-25",
        title: "Tailwind CSS",
        url: "https://tailwindcss.com/",
        note: "تصميم واجهات React باستخدام Utility-First CSS وبناء Responsive Layouts بسرعة.",
      },
      {
        id: "tool-26",
        title: "Sass",
        url: "https://sass-lang.com/",
        note: "كتابة CSS باستخدام Variables وMixins وNesting وتنظيم Styles داخل المشروعات الكبيرة.",
      },
      {
        id: "tool-27",
        title: "CSS Modules",
        url: "https://github.com/css-modules/css-modules",
        note: "تنظيم CSS Styles داخل Components ومنع تعارض أسماء Classes بين أجزاء التطبيق.",
      },
      {
        id: "tool-28",
        title: "Styled Components",
        url: "https://styled-components.com/",
        note: "كتابة Component-Based CSS باستخدام Tagged Template Literals وإدارة Dynamic Styling.",
      },
      {
        id: "tool-29",
        title: "Emotion",
        url: "https://emotion.sh/",
        note: "مكتبة CSS-in-JS لإنشاء وإدارة التنسيقات الديناميكية داخل React Components.",
      },
      {
        id: "tool-30",
        title: "Material UI",
        url: "https://mui.com/",
        note: "مكتبة UI Components جاهزة لبناء واجهات React باستخدام Material Design.",
      },
      {
        id: "tool-31",
        title: "Ant Design",
        url: "https://ant.design/",
        note: "مكتبة مكونات احترافية لبناء Dashboards وEnterprise Interfaces وAdmin Panels.",
      },
      {
        id: "tool-32",
        title: "Chakra UI",
        url: "https://www.chakra-ui.com/",
        note: "بناء واجهات React باستخدام Accessible Components وResponsive Styling.",
      },
      {
        id: "tool-33",
        title: "shadcn/ui",
        url: "https://ui.shadcn.com/",
        note: "مجموعة UI Components قابلة للتخصيص باستخدام React وTailwind CSS وRadix UI.",
      },
      {
        id: "tool-34",
        title: "Radix UI",
        url: "https://www.radix-ui.com/",
        note: "مكونات واجهات غير مزخرفة مع التركيز على Accessibility والتحكم الكامل في التصميم.",
      },
      {
        id: "tool-35",
        title: "Lucide Icons",
        url: "https://lucide.dev/",
        note: "مكتبة أيقونات قابلة للتخصيص والدمج داخل React Interfaces.",
      },
      {
        id: "tool-36",
        title: "Framer Motion",
        url: "https://motion.dev/",
        note: "إنشاء Animations وTransitions وGesture Interactions وحركات واجهات React.",
      },
      {
        id: "tool-37",
        title: "GSAP",
        url: "https://gsap.com/",
        note: "إنشاء Animations احترافية وTimeline Sequences وScroll-Based Interactions.",
      },
      {
        id: "tool-38",
        title: "Lottie",
        url: "https://airbnb.io/lottie/",
        note: "عرض Animations بصيغة JSON داخل تطبيقات React باستخدام Lottie Animation Assets.",
      },
      {
        id: "tool-39",
        title: "Three.js",
        url: "https://threejs.org/",
        note: "إنشاء تجارب ورسومات ثلاثية الأبعاد داخل المتصفح باستخدام WebGL وWebGPU.",
      },
      {
        id: "tool-40",
        title: "React Three Fiber",
        url: "https://r3f.docs.pmnd.rs/",
        note: "دمج Three.js مع React وإنشاء 3D Scenes باستخدام Components وHooks.",
      },
      {
        id: "tool-41",
        title: "Blender",
        url: "https://www.blender.org/",
        note: "إنشاء وتعديل النماذج ثلاثية الأبعاد والرسوم المتحركة وتجهيز الأصول لمشروعات الويب.",
      },
      {
        id: "tool-42",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "تصميم UI/UX وإنشاء Prototypes وDesign Systems وتسليم التصميمات إلى React Developers.",
      },
      {
        id: "tool-43",
        title: "Storybook",
        url: "https://storybook.js.org/",
        note: "تطوير وتوثيق واختبار React Components بصورة مستقلة عن التطبيق الأساسي.",
      },
      {
        id: "tool-44",
        title: "Vitest",
        url: "https://vitest.dev/",
        note: "كتابة Unit Tests وIntegration Tests لمشروعات React وJavaScript وTypeScript.",
      },
      {
        id: "tool-45",
        title: "Jest",
        url: "https://jestjs.io/",
        note: "اختبار JavaScript Functions وReact Components والتحقق من السلوك والنتائج المتوقعة.",
      },
      {
        id: "tool-46",
        title: "React Testing Library",
        url: "https://testing-library.com/docs/react-testing-library/intro/",
        note: "اختبار React Components من منظور المستخدم والتحقق من التفاعلات وعناصر واجهة المستخدم.",
      },
      {
        id: "tool-47",
        title: "Playwright",
        url: "https://playwright.dev/",
        note: "تنفيذ End-to-End Testing ومحاكاة تفاعلات المستخدم واختبار تطبيقات React على متصفحات مختلفة.",
      },
      {
        id: "tool-48",
        title: "Cypress",
        url: "https://www.cypress.io/",
        note: "اختبار واجهات React وتنفيذ Component Testing وEnd-to-End Testing.",
      },
      {
        id: "tool-49",
        title: "MSW",
        url: "https://mswjs.io/",
        note: "محاكاة REST وGraphQL APIs أثناء التطوير والاختبار دون الاعتماد على Backend حقيقي.",
      },
      {
        id: "tool-50",
        title: "ESLint",
        url: "https://eslint.org/",
        note: "تحليل JavaScript وTypeScript واكتشاف الأخطاء البرمجية وتحسين Code Quality.",
      },
      {
        id: "tool-51",
        title: "Prettier",
        url: "https://prettier.io/",
        note: "تنسيق الأكواد البرمجية وتوحيد Code Formatting داخل مشروعات React.",
      },
      {
        id: "tool-52",
        title: "Husky",
        url: "https://typicode.github.io/husky/",
        note: "تشغيل Git Hooks تلقائيًا لتنفيذ Linting وTesting قبل عمليات Commit.",
      },
      {
        id: "tool-53",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الأكواد وتتبع التعديلات وإنشاء Branches وMerges والتعاون البرمجي.",
      },
      {
        id: "tool-54",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة React Projects وإدارة Pull Requests ومراجعة الأكواد والتعاون في Open Source.",
      },
      {
        id: "tool-55",
        title: "GitLab",
        url: "https://about.gitlab.com/",
        note: "إدارة Source Code وMerge Requests وCI/CD Pipelines ومشروعات Frontend.",
      },
      {
        id: "tool-56",
        title: "npm",
        url: "https://www.npmjs.com/",
        note: "إدارة وتثبيت JavaScript Packages وDependencies المستخدمة في React Applications.",
      },
      {
        id: "tool-57",
        title: "pnpm",
        url: "https://pnpm.io/",
        note: "إدارة Dependencies بكفاءة وتنظيم Monorepos ومشروعات JavaScript الكبيرة.",
      },
      {
        id: "tool-58",
        title: "Bun",
        url: "https://bun.sh/",
        note: "بيئة JavaScript Runtime وأداة لإدارة Packages وتشغيل Scripts وتطوير تطبيقات الويب.",
      },
      {
        id: "tool-59",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار REST APIs وإرسال HTTP Requests وفحص Responses وإدارة Collections وEnvironments.",
      },
      {
        id: "tool-60",
        title: "Insomnia",
        url: "https://insomnia.rest/",
        note: "اختبار REST وGraphQL APIs وإدارة الطلبات والبيانات وبيئات التطوير.",
      },
      {
        id: "tool-61",
        title: "Lighthouse",
        url: "https://developer.chrome.com/docs/lighthouse/",
        note: "تحليل Performance وAccessibility وSEO وBest Practices لتطبيقات React.",
      },
      {
        id: "tool-62",
        title: "WebPageTest",
        url: "https://www.webpagetest.org/",
        note: "قياس سرعة تحميل صفحات الويب وتحليل Rendering Performance وNetwork Requests.",
      },
      {
        id: "tool-63",
        title: "Bundle Analyzer",
        url: "https://www.npmjs.com/package/rollup-plugin-visualizer",
        note: "تحليل أحجام JavaScript Bundles وتحديد Dependencies الكبيرة وفرص تحسين حجم التطبيق.",
      },
      {
        id: "tool-64",
        title: "Vercel",
        url: "https://vercel.com/",
        note: "نشر React وNext.js Applications وإدارة Preview Deployments وProduction Environments.",
      },
      {
        id: "tool-65",
        title: "Netlify",
        url: "https://www.netlify.com/",
        note: "استضافة تطبيقات Frontend وإدارة Build Pipelines وDeploy Previews وEnvironment Variables.",
      },
      {
        id: "tool-66",
        title: "Cloudflare Pages",
        url: "https://pages.cloudflare.com/",
        note: "نشر Frontend Applications وإدارة Builds والاستفادة من شبكة Cloudflare.",
      },
      {
        id: "tool-67",
        title: "Firebase",
        url: "https://firebase.google.com/",
        note: "دمج Authentication وFirestore وCloud Storage وHosting داخل React Applications.",
      },
      {
        id: "tool-68",
        title: "Supabase",
        url: "https://supabase.com/",
        note: "ربط React Applications بقاعدة بيانات PostgreSQL وAuthentication وStorage وRealtime APIs.",
      },
      {
        id: "tool-69",
        title: "Sentry",
        url: "https://sentry.io/",
        note: "مراقبة أخطاء React Applications وتتبع Exceptions وتحليل المشكلات في بيئة الإنتاج.",
      },
      {
        id: "tool-70",
        title: "Datadog",
        url: "https://www.datadoghq.com/",
        note: "مراقبة أداء Frontend Applications وتحليل Errors وReal User Monitoring وApplication Performance.",
      },
    ],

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
