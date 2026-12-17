(() => {
  "use strict";

  /* =========================================================
   * 1. UI/UX DESIGN DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
  youtube: [
    {
      id: "youtube-1",
      title: "Nielsen Norman Group",
      url: "https://www.youtube.com/@NNgroup",
      note: "مرجع متخصص في UX Research وUsability Testing وInteraction Design وHeuristic Evaluation وفهم سلوك المستخدمين.",
    },
    {
      id: "youtube-2",
      title: "Figma",
      url: "https://www.youtube.com/@Figma",
      note: "شرح عملي لتصميم واجهات وتجارب المستخدم باستخدام Figma وComponents وAuto Layout وPrototyping وDesign Systems.",
    },
    {
      id: "youtube-3",
      title: "AJ&Smart",
      url: "https://www.youtube.com/@AJSmart",
      note: "تطبيقات عملية لـ Design Thinking وDesign Sprints وUX Workshops واكتشاف المشكلات وتحويلها إلى حلول.",
    },
    {
      id: "youtube-4",
      title: "The Futur",
      url: "https://www.youtube.com/@thefutur",
      note: "محتوى عن التفكير التصميمي واستراتيجية التصميم والتواصل مع العملاء وأصحاب المصلحة وتقديم الحلول التصميمية.",
    },
    {
      id: "youtube-5",
      title: "Mizko",
      url: "https://www.youtube.com/@Mizko",
      note: "شروحات عملية في UI/UX Design وFigma وPortfolio وDesign Systems وتصميم المنتجات الرقمية.",
    },
    {
      id: "youtube-6",
      title: "DesignCourse",
      url: "https://www.youtube.com/@DesignCourse",
      note: "تعلم تصميم واجهات المواقع والتطبيقات وتحسين جودة UI وفهم العلاقة بين التصميم والتنفيذ باستخدام HTML وCSS.",
    },
    {
      id: "youtube-7",
      title: "Flux Academy",
      url: "https://www.youtube.com/@FluxAcademy",
      note: "محتوى عن تصميم المواقع وتجربة المستخدم وWeb Design وResponsive Design وتحويل التصميم إلى مواقع فعلية.",
    },
    {
      id: "youtube-8",
      title: "CareerFoundry",
      url: "https://www.youtube.com/@CareerFoundry",
      note: "شرح مفاهيم UX وUI Research وWireframing وPrototyping والمسارات المهنية ومشروعات التصميم.",
    },
  ],

  facebook: [
    {
      id: "facebook-1",
      title: "Figma Community",
      url: "https://www.facebook.com/figma/",
      note: "متابعة تحديثات Figma وأفكار التصميم والموارد المتعلقة بواجهات وتجارب المستخدم.",
    },
  ],

  instagram: [
    {
      id: "instagram-1",
      title: "Nielsen Norman Group",
      url: "https://www.instagram.com/nngroup/",
      note: "مفاهيم مختصرة عن UX Research وUsability وInteraction Design ومبادئ تصميم التجارب.",
    },
    {
      id: "instagram-2",
      title: "Figma",
      url: "https://www.instagram.com/figma/",
      note: "أفكار وإلهام وتحديثات حول أدوات التصميم والتعاون وبناء واجهات المنتجات الرقمية.",
    },
    {
      id: "instagram-3",
      title: "Muzli",
      url: "https://www.instagram.com/muzli.design/",
      note: "إلهام بصري وأمثلة لتصميم المواقع والتطبيقات والواجهات وأنظمة التصميم.",
    },
    {
      id: "instagram-4",
      title: "UX Collective",
      url: "https://www.instagram.com/uxcollective/",
      note: "مقالات وأفكار عن UX Design وDesign Thinking وتجارب المنتجات الرقمية.",
    },
  ],

  tiktok: [],

  communities: [
    {
      id: "community-1",
      title: "UX Stack Exchange",
      url: "https://ux.stackexchange.com/",
      note: "مجتمع أسئلة وإجابات متخصص في UX وUsability وInteraction Design وInformation Architecture.",
    },
    {
      id: "community-2",
      title: "Interaction Design Foundation Community",
      url: "https://www.interaction-design.org/community",
      note: "مجتمع تعليمي لمناقشة مفاهيم UX وUI والتصميم المتمحور حول المستخدم.",
    },
    {
      id: "community-3",
      title: "Figma Community",
      url: "https://www.figma.com/community",
      note: "استكشاف ملفات التصميم والمكونات والقوالب والـ UI Kits ومشاركة الأعمال مع مجتمع المصممين.",
    },
    {
      id: "community-4",
      title: "Designer Hangout",
      url: "https://www.designerhangout.co/",
      note: "مجتمع مهني لمصممي المنتجات وتجربة المستخدم لتبادل الخبرات ومناقشة تحديات التصميم.",
    },
  ],
},

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمراجع المعرفية
     * ----------------------------------------------------- */

    knowledge: [
  {
    id: "knowledge-1",
    title: "Nielsen Norman Group",
    url: "https://www.nngroup.com/articles/",
    note: "مرجع أساسي لفهم UX Research وUsability وHeuristic Evaluation وInteraction Design وUser Journey وطرق تقييم التجارب.",
  },
  {
    id: "knowledge-2",
    title: "Interaction Design Foundation",
    url: "https://www.interaction-design.org/literature",
    note: "مكتبة تعليمية تغطي UX Design وUI Design وHuman-Computer Interaction وDesign Thinking وInformation Architecture.",
  },
  {
    id: "knowledge-3",
    title: "Google UX Design Certificate",
    url: "https://grow.google/certificates/ux-design/",
    note: "مسار تعليمي يغطي مراحل تصميم تجربة المستخدم من البحث وتحديد المشكلة إلى Wireframes وPrototypes واختبار الاستخدام.",
  },
  {
    id: "knowledge-4",
    title: "Figma Learn",
    url: "https://help.figma.com/hc/en-us",
    note: "تعلم استخدام Figma في تصميم الواجهات وبناء Components وAuto Layout وVariants وPrototypes وتنظيم ملفات التصميم.",
  },
  {
    id: "knowledge-5",
    title: "Material Design 3",
    url: "https://m3.material.io/",
    note: "مرجع لفهم Design Systems وTypography وColor وComponents وNavigation وInteraction Patterns في المنتجات الرقمية.",
  },
  {
    id: "knowledge-6",
    title: "Apple Human Interface Guidelines",
    url: "https://developer.apple.com/design/human-interface-guidelines/",
    note: "دليل تصميم تجارب تطبيقات Apple، ويغطي أنماط التفاعل والتنقل والمكونات وإمكانية الوصول وتجربة المستخدم على الأجهزة المختلفة.",
  },
  {
    id: "knowledge-7",
    title: "IDEO Design Thinking",
    url: "https://designthinking.ideo.com/",
    note: "فهم منهجية Design Thinking واكتشاف احتياجات المستخدمين وتحويل المشكلات إلى فرص وحلول قابلة للاختبار.",
  },
  {
    id: "knowledge-8",
    title: "Baymard Institute",
    url: "https://baymard.com/research",
    note: "أبحاث متخصصة في E-commerce UX وتحسين صفحات المنتجات والبحث والفلاتر وعملية Checkout وتجربة التسوق.",
  },
  {
    id: "knowledge-9",
    title: "W3C Web Accessibility Initiative",
    url: "https://www.w3.org/WAI/",
    note: "تعلم Accessibility ومعايير WCAG وتصميم واجهات يمكن استخدامها بواسطة أشخاص لديهم احتياجات وقدرات مختلفة.",
  },
  {
    id: "knowledge-10",
    title: "Smashing Magazine",
    url: "https://www.smashingmagazine.com/",
    note: "مقالات متخصصة في UX وUI وFrontend وResponsive Design وAccessibility وDesign Systems.",
  },
  {
    id: "knowledge-11",
    title: "Laws of UX",
    url: "https://lawsofux.com/",
    note: "شرح مبادئ علم النفس الإدراكي التي تؤثر في تصميم الواجهات، مثل Hick's Law وFitts's Law وJakob's Law وGestalt Principles.",
  },
  {
    id: "knowledge-12",
    title: "Web Content Accessibility Guidelines",
    url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
    note: "المعايير الأساسية لتقييم إمكانية الوصول إلى المواقع والتطبيقات، بما يشمل الإدراك والتشغيل والفهم والتوافق.",
  },
  {
    id: "knowledge-13",
    title: "A List Apart",
    url: "https://alistapart.com/",
    note: "مقالات عن تصميم الويب وتجربة المستخدم وإمكانية الوصول والتصميم المتجاوب والتعاون بين التصميم والتطوير.",
  },
  {
    id: "knowledge-14",
    title: "Web.dev",
    url: "https://web.dev/",
    note: "فهم الجوانب التقنية المؤثرة في تجربة المستخدم مثل Core Web Vitals والأداء وإمكانية الوصول وتجربة الويب.",
  },
],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمواقع المستخدمة في التخصص
     * ----------------------------------------------------- */

    tools: {
  beforeSoftware: [
    {
      id: "before-1",
      title: "Paper Sketching and Interface Drawing",
      year: "قبل 1980s",
      url: "",
      note: "كان تصميم الشاشات يبدأ برسومات يدوية على الورق لتحديد أماكن النصوص والأزرار والقوائم والعناصر البصرية، قبل تنفيذ الواجهة على الكمبيوتر.",
    },
    {
      id: "before-2",
      title: "Paper Wireframes",
      year: "1980s",
      url: "",
      note: "رسم تخطيطي للشاشات باستخدام الورق والقلم لتحديد Layout وNavigation وتسلسل المحتوى، وتجربة أكثر من تصور قبل الانتقال للتصميم الرقمي.",
    },
    {
      id: "before-3",
      title: "Index Cards and Card Sorting",
      year: "1980s",
      url: "",
      note: "استخدام بطاقات ورقية تحمل أسماء الصفحات أو المحتوى، ثم مطالبة المستخدمين بتجميعها وتصنيفها لفهم طريقة تفكيرهم وتنظيم Information Architecture.",
    },
    {
      id: "before-4",
      title: "Paper Prototyping",
      year: "1980s",
      url: "",
      note: "إنشاء نماذج أولية من الشاشات الورقية، مع تغيير الأوراق أثناء تفاعل المستخدم لمحاكاة التنقل بين الصفحات واختبار الفكرة قبل البرمجة.",
    },
    {
      id: "before-5",
      title: "User Interviews and Observation",
      year: "قبل انتشار أدوات UX الرقمية",
      url: "",
      note: "إجراء مقابلات ومراقبة المستخدمين أثناء تنفيذ مهام حقيقية، وتدوين احتياجاتهم والصعوبات التي تواجههم لاكتشاف المشكلات قبل اقتراح الحلول التصميمية.",
    },
    {
      id: "before-6",
      title: "Usability Testing Sessions",
      year: "قبل انتشار أدوات UX الرقمية",
      url: "",
      note: "عرض النماذج أو المنتجات على مستخدمين حقيقيين ومراقبة طريقة تعاملهم معها، وتسجيل الأخطاء والتردد والمهام التي لم يستطيعوا إكمالها.",
    },
    {
      id: "before-7",
      title: "Manual Affinity Mapping",
      year: "1990s",
      url: "",
      note: "كتابة ملاحظات المستخدمين على Sticky Notes ثم تجميع الملاحظات المتشابهة على الحائط لاكتشاف الأنماط والمشكلات المتكررة وتحويل نتائج البحث إلى Insights.",
    },
  ],

  beforeAI: [
    {
      id: "tool-1",
      title: "Adobe Illustrator",
      year: 1987,
      url: "https://www.adobe.com/products/illustrator.html",
      note: "إنشاء الأيقونات والرسومات المتجهة والـIllustrations والعناصر البصرية المستخدمة في واجهات المنتجات الرقمية.",
    },
    {
      id: "tool-2",
      title: "Adobe Photoshop",
      year: 1990,
      url: "https://www.adobe.com/products/photoshop.html",
      note: "تعديل الصور وتجهيز الأصول البصرية ومعالجة الصور المستخدمة في تصميم الواجهات والمنتجات الرقمية.",
    },
    {
      id: "tool-3",
      title: "Adobe After Effects",
      year: 1993,
      url: "https://www.adobe.com/products/aftereffects.html",
      note: "تصميم الحركات والأنيميشن والـMicrointeractions والعروض التفاعلية المستخدمة في واجهات المنتجات الرقمية.",
    },
    {
      id: "tool-4",
      title: "Behance",
      year: 2006,
      url: "https://www.behance.net/",
      note: "استكشاف مشاريع التصميم الكاملة وUX Case Studies وعرض الأعمال وبناء Portfolio احترافي.",
    },
    {
      id: "tool-5",
      title: "UserTesting",
      year: 2007,
      url: "https://www.usertesting.com/",
      note: "الحصول على ملاحظات من مستخدمين حقيقيين أثناء تنفيذ مهام محددة داخل المواقع والتطبيقات، وتحليل تسجيلات جلسات الاختبار.",
    },
    {
      id: "tool-6",
      title: "Optimal Workshop",
      year: 2007,
      url: "https://www.optimalworkshop.com/",
      note: "أدوات Card Sorting وTree Testing لاختبار Information Architecture وتنظيم المحتوى والقوائم وطرق التنقل داخل المنتج.",
    },
    {
      id: "tool-7",
      title: "Dribbble",
      year: 2009,
      url: "https://dribbble.com/",
      note: "استكشاف أعمال UI Designers والحصول على مراجع بصرية وأفكار لتصميم المواقع والتطبيقات، مع ضرورة التمييز بين الإلهام البصري والتجارب المثبتة بحثيًا.",
    },
    {
      id: "tool-8",
      title: "Awwwards",
      year: 2009,
      url: "https://www.awwwards.com/",
      note: "اكتشاف مواقع متميزة في التصميم والتفاعل والحركة ومتابعة اتجاهات Web Design وتجارب الاستخدام على الويب.",
    },
    {
      id: "tool-9",
      title: "Google Fonts",
      year: 2010,
      url: "https://fonts.google.com/",
      note: "استكشاف واختيار الخطوط المناسبة للواجهات، مع دعم خطوط متعددة اللغات ومنها العربية، وتجربة الأوزان والتناسق بين Typography Styles.",
    },
    {
      id: "tool-10",
      title: "Sketch",
      year: 2010,
      url: "https://www.sketch.com/",
      note: "تصميم واجهات المنتجات الرقمية وبناء Components وLibraries وإنشاء Prototypes والتعاون في ملفات التصميم.",
    },
    {
      id: "tool-11",
      title: "Miro",
      year: 2011,
      url: "https://miro.com/",
      note: "إنشاء User Journey Maps وService Blueprints وFlowcharts وتنظيم جلسات Design Thinking والتعاون الجماعي.",
    },
    {
      id: "tool-12",
      title: "Lookback",
      year: 2013,
      url: "https://www.lookback.com/",
      note: "إجراء مقابلات واختبارات استخدام مباشرة أو عن بُعد، وتسجيل تفاعل المشاركين مع المنتجات الرقمية ومراجعة ملاحظاتهم مع الفريق.",
    },
    {
      id: "tool-13",
      title: "Unsplash",
      year: 2013,
      url: "https://unsplash.com/",
      note: "الحصول على صور عالية الجودة لاستخدامها في تصميم واجهات المواقع والتطبيقات والنماذج الأولية.",
    },
    {
      id: "tool-14",
      title: "Webflow",
      year: 2013,
      url: "https://webflow.com/",
      note: "تحويل التصميمات إلى مواقع ويب باستخدام Visual Development مع التحكم في Layouts وResponsive Design، واختبار التجربة على موقع فعلي.",
    },
    {
      id: "tool-15",
      title: "Coolors",
      year: 2014,
      url: "https://coolors.co/",
      note: "إنشاء Color Palettes وتجربة مجموعات الألوان واختيار أنظمة لونية متناسقة للواجهات.",
    },
    {
      id: "tool-16",
      title: "Hotjar",
      year: 2014,
      url: "https://www.hotjar.com/",
      note: "تحليل سلوك المستخدمين باستخدام Heatmaps وSession Recordings وFeedback لفهم مشكلات التجربة ومناطق التفاعل الضعيف.",
    },
    {
      id: "tool-17",
      title: "Zeplin",
      year: 2014,
      url: "https://zeplin.io/",
      note: "تنظيم وتسليم التصميمات إلى المطورين مع توضيح المواصفات والأبعاد والألوان والأصول البصرية المستخدمة في الواجهة.",
    },
    {
      id: "tool-18",
      title: "Figma",
      year: 2015,
      url: "https://www.figma.com/",
      note: "الأداة الأساسية لتصميم واجهات المواقع والتطبيقات وإنشاء Components وAuto Layout وVariants وInteractive Prototypes والتعاون مع الفريق.",
    },
    {
      id: "tool-19",
      title: "Color Hunt",
      year: 2015,
      url: "https://colorhunt.co/",
      note: "استكشاف Color Palettes جاهزة واختيار مجموعات ألوان متناسقة يمكن استخدامها كنقطة بداية لبناء نظام ألوان الواجهة.",
    },
    {
      id: "tool-20",
      title: "Notion",
      year: 2016,
      url: "https://www.notion.com/",
      note: "توثيق UX Research وDesign Decisions وProject Notes وتنظيم ملفات ومراجع المشروع ومشاركة المعرفة بين أعضاء الفريق.",
    },
    {
      id: "tool-21",
      title: "Storybook",
      year: 2016,
      url: "https://storybook.js.org/",
      note: "استعراض وتوثيق UI Components بصورة مستقلة عن التطبيق، ومراجعة حالات المكونات والتعاون بين المصممين والمطورين أثناء بناء Design System.",
    },
    {
      id: "tool-22",
      title: "Dovetail",
      year: 2017,
      url: "https://dovetail.com/",
      note: "تحليل مقابلات المستخدمين وملاحظات البحث وتصنيف البيانات النوعية واستخراج الأنماط والرؤى التي تساعد في اتخاذ قرارات التصميم.",
    },
    {
      id: "tool-23",
      title: "Whimsical",
      year: 2017,
      url: "https://whimsical.com/",
      note: "رسم User Flows وSitemaps وWireframes وFlowcharts لتوضيح بنية المنتج ومسارات الاستخدام.",
    },
    {
      id: "tool-24",
      title: "Stark",
      year: 2017,
      url: "https://www.getstark.co/",
      note: "فحص Accessibility داخل التصميمات ومراجعة Color Contrast وبعض متطلبات الوصول في الواجهات.",
    },
    {
      id: "tool-25",
      title: "Maze",
      year: 2018,
      url: "https://maze.co/",
      note: "اختبار Prototypes مع المستخدمين وتنفيذ Usability Tests وتحليل نجاح المهام ومشكلات الاستخدام.",
    },
    {
      id: "tool-26",
      title: "Iconify",
      year: 2018,
      url: "https://iconify.design/",
      note: "البحث عن الأيقونات واستخدام مكتبات Icons متعددة داخل تصميمات المنتجات الرقمية.",
    },
    {
      id: "tool-27",
      title: "Mobbin",
      year: 2018,
      url: "https://mobbin.com/",
      note: "مكتبة مرجعية لواجهات تطبيقات ومواقع حقيقية تساعد في دراسة UI Patterns وأنماط التنقل وتدفقات الاستخدام.",
    },
    {
      id: "tool-28",
      title: "Useberry",
      year: 2018,
      url: "https://www.useberry.com/",
      note: "اختبار تصميمات Figma وقياس First Click وTask Completion وجمع الملاحظات من المشاركين لفهم مدى وضوح الواجهة.",
    },
    {
      id: "tool-29",
      title: "Google Analytics 4",
      year: 2020,
      url: "https://analytics.google.com/",
      note: "تحليل سلوك المستخدمين والأحداث والتحويلات ومسارات الاستخدام لفهم أداء التجربة الرقمية واكتشاف نقاط التسرب.",
    },
    {
      id: "tool-30",
      title: "Microsoft Clarity",
      year: 2020,
      url: "https://clarity.microsoft.com/",
      note: "تحليل تسجيلات الجلسات وHeatmaps واكتشاف سلوكيات مثل Rage Clicks ومناطق التفاعل الضعيف.",
    },
    {
      id: "tool-31",
      title: "Penpot",
      year: 2021,
      url: "https://penpot.app/",
      note: "أداة تصميم مفتوحة المصدر لإنشاء UI Designs وComponents وPrototypes والتعاون بين المصممين والمطورين.",
    },
    {
      id: "tool-32",
      title: "FigJam",
      year: 2021,
      url: "https://www.figma.com/figjam/",
      note: "تنظيم جلسات Brainstorming وUser Journey Mapping وAffinity Mapping وUser Flows وورش العمل مع الفريق.",
    },
    {
      id: "tool-33",
      title: "LottieFiles",
      year: 2017,
      url: "https://lottiefiles.com/",
      note: "استكشاف وإنشاء واستخدام Animations خفيفة لتحسين Microinteractions وحالات التحميل والتفاعل داخل المنتجات الرقمية.",
    },
    {
      id: "tool-34",
      title: "Framer",
      year: 2014,
      url: "https://www.framer.com/",
      note: "تصميم ونشر مواقع تفاعلية مع إمكانيات Prototyping وResponsive Design وAnimations، واختبار الأفكار من خلال تجربة قابلة للتفاعل.",
    },
    {
      id: "tool-35",
      title: "Contrast Checker",
      year: 2010,
      url: "https://webaim.org/resources/contrastchecker/",
      note: "فحص التباين بين النصوص والخلفيات للتأكد من وضوح المحتوى وتحسين Accessibility وفق متطلبات WCAG.",
    },
  ],

  ai: [
    {
      id: "ai-1",
      title: "ChatGPT",
      year: 2022,
      url: "https://chatgpt.com/",
      note: "المساعدة في إعداد Interview Questions وUser Personas وUser Stories وتحليل ملاحظات البحث واقتراح UX Improvements. يجب التحقق من الاستنتاجات بالرجوع إلى بيانات المستخدمين الحقيقية.",
    },
    {
      id: "ai-2",
      title: "Uizard",
      year: 2023,
      url: "https://uizard.io/",
      note: "تحويل الأفكار المكتوبة والرسومات اليدوية ولقطات الشاشة إلى Wireframes وUI Mockups قابلة للتعديل، لتسريع مرحلة Ideation وبناء النماذج الأولية.",
    },
    {
      id: "ai-3",
      title: "Claude",
      year: 2023,
      url: "https://claude.ai/",
      note: "تحليل ملاحظات مقابلات المستخدمين والمستندات الطويلة، وتجميع Themes وPain Points، والمساعدة في كتابة UX Copy ومراجعة قرارات التصميم.",
    },
    {
      id: "ai-4",
      title: "Gemini",
      year: 2023,
      url: "https://gemini.google.com/",
      note: "المساعدة في تحليل المستندات والصور والمراجع، وتلخيص نتائج البحث واقتراح User Flows وأفكار أولية لتحسين تجربة الاستخدام.",
    },
    {
      id: "ai-5",
      title: "Relume",
      year: 2023,
      url: "https://www.relume.io/",
      note: "إنشاء Sitemaps وWebsite Wireframes ومحتوى أولي للصفحات باستخدام AI، للمساعدة في التخطيط الهيكلي للمواقع قبل تصميم الواجهات النهائية.",
    },
    {
      id: "ai-6",
      title: "UX Pilot",
      year: 2023,
      url: "https://uxpilot.ai/",
      note: "توليد Wireframes وUI Screens وUser Flows من وصف نصي، وتسريع استكشاف الأفكار الأولية مع إمكانية نقل التصميمات إلى Figma ومراجعتها.",
    },
    {
      id: "ai-7",
      title: "Attention Insight",
      year: 2019,
      url: "https://attentioninsight.com/",
      note: "تحليل التصميمات باستخدام Predictive Eye-Tracking وHeatmaps لتقدير مناطق جذب الانتباه، واستخدام النتائج كمؤشرات أولية قبل إجراء اختبارات فعلية مع المستخدمين.",
    },
    {
      id: "ai-8",
      title: "Figma Make",
      year: 2025,
      url: "https://www.figma.com/make/",
      note: "تحويل وصف نصي أو تصميم موجود إلى Prototype تفاعلي قابل للتجربة والتعديل، للمساعدة في اختبار الأفكار والانتقال من التصميم إلى نموذج يعمل بسرعة.",
    },
    {
      id: "ai-9",
      title: "Google Stitch",
      year: 2025,
      url: "https://stitch.withgoogle.com/",
      note: "توليد واجهات UI من وصف نصي أو صور مرجعية، واستكشاف اتجاهات تصميم متعددة وإنشاء نماذج أولية يمكن تطويرها لاحقًا داخل أدوات التصميم.",
    },
    {
      id: "ai-10",
      title: "Claude Design",
      year: 2026,
      url: "https://claude.ai/",
      note: "إنشاء Prototypes وتصميمات أولية من وصف المشروع والمراجع، واستكشاف أفكار للواجهات والعروض وتجربة اتجاهات تصميم مختلفة قبل اعتمادها وتطويرها.",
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
    title: "Analyze an Existing Digital Product",
    note: "اختر موقعًا أو تطبيقًا حقيقيًا وحلّل التجربة من أول دخول المستخدم حتى تنفيذ المهمة الأساسية. راجع سهولة الاستخدام والتنقل والوضوح والتناسق البصري، واكتب قائمة بالمشكلات وفرص التحسين.",
  },
  {
    id: "practice-2",
    title: "Conduct User Interviews",
    note: "أجرِ مقابلات مع 5 مستخدمين محتملين لفهم أهدافهم واحتياجاتهم والمشكلات التي يواجهونها أثناء استخدام منتج معين. جهّز أسئلة مفتوحة وسجّل الأنماط المتكررة.",
  },
  {
    id: "practice-3",
    title: "Create User Personas",
    note: "استخدم نتائج البحث لإنشاء 2–3 User Personas تشمل الأهداف والدوافع والاحتياجات والإحباطات والسلوكيات. اربط كل Persona بأدلة حقيقية بدل الاعتماد على التخمين.",
  },
  {
    id: "practice-4",
    title: "Build an Empathy Map",
    note: "أنشئ Empathy Map توضح ما يقوله المستخدم ويفكر فيه ويفعله ويشعر به أثناء استخدام خدمة معينة، واستخرج الاحتياجات والمشكلات التي لا تظهر بشكل مباشر.",
  },
  {
    id: "practice-5",
    title: "Create a User Journey Map",
    note: "ارسم رحلة المستخدم من اكتشاف المنتج حتى تحقيق هدفه، وحدد مراحل التجربة ونقاط الاتصال والمشاعر والمشكلات والفرص التي يمكن تحسينها.",
  },
  {
    id: "practice-6",
    title: "Perform Competitive Analysis",
    note: "حلّل 4 منتجات منافسة وقارن بينها في تجربة التسجيل والبحث والتنقل وإتمام المهام. استخرج الأنماط المشتركة ونقاط القوة والضعف والفرص التنافسية.",
  },
  {
    id: "practice-7",
    title: "Conduct Heuristic Evaluation",
    note: "قيّم واجهة منتج باستخدام Nielsen's 10 Usability Heuristics. اكتشف مشكلات الاتساق ووضوح النظام والتحكم ومنع الأخطاء، وصنّفها حسب شدة تأثيرها على المستخدم.",
  },
  {
    id: "practice-8",
    title: "Create a Problem Statement",
    note: "اختر مشكلة اكتشفتها أثناء البحث، واكتب Problem Statement يوضح المستخدم واحتياجه والسبب وراء هذا الاحتياج، دون اقتراح الحل قبل فهم المشكلة.",
  },
  {
    id: "practice-9",
    title: "Create How Might We Questions",
    note: "حوّل مشكلات المستخدمين إلى أسئلة How Might We تساعد الفريق على استكشاف الحلول، مثل: كيف يمكننا تسهيل عملية حجز موعد لمستخدم جديد؟",
  },
  {
    id: "practice-10",
    title: "Build an Information Architecture",
    note: "اختر موقعًا يحتوي على أقسام كثيرة، وأعد تنظيم المحتوى في مجموعات منطقية بناءً على احتياجات المستخدمين، ثم أنشئ Sitemap توضح العلاقات بين الصفحات.",
  },
  {
    id: "practice-11",
    title: "Run a Card Sorting Exercise",
    note: "جهّز بطاقات تمثل أقسام ومحتوى موقع، واطلب من مستخدمين تصنيفها في مجموعات وتسميتها. حلّل النتائج لمعرفة التصنيف الذي يتوافق مع طريقة تفكيرهم.",
  },
  {
    id: "practice-12",
    title: "Design User Flows",
    note: "ارسم User Flow لمهمة مثل التسجيل أو استعادة كلمة المرور أو شراء منتج. وضّح نقاط البداية والقرارات والمسارات البديلة وحالات الخطأ.",
  },
  {
    id: "practice-13",
    title: "Create Low-Fidelity Wireframes",
    note: "صمّم مجموعة Wireframes لشاشات تطبيق باستخدام Figma أو الورق. ركّز على توزيع المحتوى وتسلسل الإجراءات ووظائف العناصر دون الاهتمام بالتفاصيل البصرية.",
  },
  {
    id: "practice-14",
    title: "Develop High-Fidelity UI Screens",
    note: "حوّل الـ Wireframes إلى واجهات عالية الدقة، مع تحديد Typography وColor Palette وSpacing وGrid وComponents والتسلسل البصري.",
  },
  {
    id: "practice-15",
    title: "Build a Reusable Component Library",
    note: "أنشئ مكتبة Components داخل Figma تشمل Buttons وInputs وCards وNavigation Elements، واستخدم Variants وAuto Layout لتنظيم الحالات وإعادة الاستخدام.",
  },
  {
    id: "practice-16",
    title: "Create an Interactive Prototype",
    note: "اربط الشاشات والتفاعلات داخل Figma لبناء Prototype يسمح للمستخدم بتنفيذ مهمة كاملة، واختبر الانتقالات والأزرار والمسارات البديلة.",
  },
  {
    id: "practice-17",
    title: "Design a Responsive Website",
    note: "صمّم الصفحة نفسها لثلاثة مقاسات: Desktop وTablet وMobile. راجع تغير توزيع المحتوى والقوائم والأزرار والصور وسهولة الاستخدام على كل شاشة.",
  },
  {
    id: "practice-18",
    title: "Design a Mobile Application",
    note: "صمّم تجربة تطبيق هاتف تشمل Onboarding وHome وNavigation وProfile وإحدى الوظائف الأساسية، مع مراعاة أنماط التفاعل المناسبة للأجهزة المحمولة.",
  },
  {
    id: "practice-19",
    title: "Improve an E-commerce Checkout",
    note: "حلّل تجربة Checkout لمتجر إلكتروني، واكتشف أسباب التعقيد مثل كثرة الحقول أو عدم وضوح الشحن والدفع، ثم صمّم مسار شراء أبسط واختبره.",
  },
  {
    id: "practice-20",
    title: "Design Form Validation",
    note: "صمّم نماذج تسجيل وطلب تتضمن حالات Default وFocus وError وSuccess وDisabled. اكتب رسائل واضحة تساعد المستخدم على تصحيح أخطائه.",
  },
  {
    id: "practice-21",
    title: "Design Empty, Loading and Error States",
    note: "أنشئ حالات واجهة مختلفة للصفحة نفسها، مثل عدم وجود بيانات والتحميل وفشل الاتصال ونجاح العملية، مع توضيح ما يحدث والخطوة التالية للمستخدم.",
  },
  {
    id: "practice-22",
    title: "Conduct Usability Testing",
    note: "اطلب من 5 مستخدمين تنفيذ مهام داخل Prototype دون شرح طريقة الاستخدام. راقب أماكن التردد والأخطاء، ثم وثّق المشكلات حسب الأولوية.",
  },
  {
    id: "practice-23",
    title: "Run First Click Testing",
    note: "اعرض شاشة على مجموعة مستخدمين واطلب منهم تحديد المكان الذي سيضغطون عليه لبدء مهمة معينة. حلّل أول نقرة لمعرفة مدى وضوح عناصر التنقل والإجراءات.",
  },
  {
    id: "practice-24",
    title: "Analyze UX Metrics",
    note: "حلّل نتائج تجربة استخدام باستخدام Task Success Rate وTime on Task وError Rate وConversion Rate، واربط الأرقام بالملاحظات السلوكية لتحديد أسباب المشكلات.",
  },
  {
    id: "practice-25",
    title: "Review Accessibility",
    note: "راجع تصميمًا وفق مبادئ WCAG، وافحص تباين الألوان وحالات التركيز وتسميات عناصر التحكم وترتيب التنقل بلوحة المفاتيح ووضوح رسائل الخطأ.",
  },
  {
    id: "practice-26",
    title: "Design an Arabic RTL Interface",
    note: "صمّم نسخة عربية من واجهة إنجليزية، وراجع اتجاه القراءة والمحاذاة والقوائم والأيقونات والنصوص المختلطة والأرقام لضمان تجربة RTL طبيعية.",
  },
  {
    id: "practice-27",
    title: "Create a Design System",
    note: "أنشئ Design System يتضمن Color Tokens وTypography Scale وSpacing وGrid وComponents وVariants وقواعد الاستخدام، ثم طبّقه على أكثر من شاشة.",
  },
  {
    id: "practice-28",
    title: "Prepare Developer Handoff",
    note: "جهّز ملف Figma للتسليم إلى المطورين، ونظّم أسماء الصفحات والمكونات والحالات والأبعاد والألوان والتفاعلات والأصول المطلوبة، ووثّق السلوك المتوقع.",
  },
  {
    id: "practice-29",
    title: "Conduct Design QA",
    note: "قارن الواجهة المنفذة بالتصميم الأصلي بعد التطوير. افحص المسافات والخطوط والألوان والاستجابة والتفاعلات وحالات الخطأ، وسجّل الفروقات مع لقطات توضيحية.",
  },
  {
    id: "practice-30",
    title: "Build a Complete UI/UX Case Study",
    note: "نفّذ مشروعًا متكاملًا يبدأ بالبحث وفهم المشكلة وتحليل المنافسين، ثم User Flows وWireframes وUI Design وPrototype واختبارات الاستخدام. وثّق القرارات والنتائج ودورك في المشروع.",
  },
],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
  {
    id: "troubleshooting-1",
    title: "Users Cannot Complete the Main Task",
    note: "راقب المستخدمين أثناء تنفيذ المهمة وحدد الخطوة التي يتوقفون عندها. افحص وضوح التعليمات وتسلسل الإجراءات ونقاط القرار، ثم اختبر تعديلًا محددًا بدل إعادة تصميم المنتج بالكامل.",
  },
  {
    id: "troubleshooting-2",
    title: "Users Cannot Find Important Features",
    note: "راجع Information Architecture وتسميات الأقسام ونظام Navigation. استخدم First Click Testing أو Tree Testing لتحديد هل المشكلة في تنظيم المحتوى أم في طريقة عرض الخيارات.",
  },
  {
    id: "troubleshooting-3",
    title: "Confusing User Flow",
    note: "ارسم المسار الفعلي الذي يسلكه المستخدم، وحدد الخطوات الزائدة والقرارات غير الواضحة والمسارات المسدودة. أعد تنظيم التدفق واختبره باستخدام Prototype.",
  },
  {
    id: "troubleshooting-4",
    title: "High Registration Drop-Off",
    note: "افحص Funnel التسجيل وعدد الحقول وطلبات البيانات وتوقيت التحقق ورسائل الخطأ. اختبر تقليل الخطوات وتأجيل البيانات غير الضرورية وتوضيح سبب طلب المعلومات.",
  },
  {
    id: "troubleshooting-5",
    title: "High Checkout Abandonment",
    note: "راجع وضوح الأسعار والشحن والضرائب وخيارات الدفع وطلب إنشاء الحساب. استخدم Session Recordings وUsability Testing لاكتشاف نقاط الاحتكاك قبل اقتراح تغييرات في التصميم.",
  },
  {
    id: "troubleshooting-6",
    title: "Primary CTA Is Not Noticeable",
    note: "راجع التسلسل البصري ومكان الزر وحجمه ونصه والتباين مع العناصر المحيطة. اختبر هل يفهم المستخدم الإجراء الأساسي دون الاعتماد على اللون وحده.",
  },
  {
    id: "troubleshooting-7",
    title: "Poor Visual Hierarchy",
    note: "إذا لم يعرف المستخدم أين يبدأ القراءة أو ما العنصر الأهم، راجع Typography وSpacing وContrast وأحجام العناصر. أعد ترتيب المحتوى وفق أهمية المعلومات والمهام.",
  },
  {
    id: "troubleshooting-8",
    title: "Inconsistent UI Components",
    note: "إذا ظهرت أزرار وحقول وبطاقات بتصميمات أو سلوكيات مختلفة، راجع Component Library وDesign Tokens، وحدد المكونات المعتمدة واستخدمها بدل إنشاء عناصر منفصلة لكل شاشة.",
  },
  {
    id: "troubleshooting-9",
    title: "Figma Components Are Difficult to Maintain",
    note: "راجع تنظيم Components وVariants وProperties وتسميات الطبقات. افصل المكونات الأساسية عن المركبة، وتجنب إنشاء Variants غير ضرورية تجعل المكتبة معقدة.",
  },
  {
    id: "troubleshooting-10",
    title: "Responsive Layout Breaks on Mobile",
    note: "افحص سلوك Grid وAuto Layout وأحجام الصور والنصوص والقوائم عند تغيير العرض. حدد نقاط التحول المناسبة واختبر المحتوى الفعلي على أكثر من مقاس شاشة.",
  },
  {
    id: "troubleshooting-11",
    title: "Arabic RTL Layout Is Broken",
    note: "راجع اتجاه الصفحة والمحاذاة وترتيب العناصر والأيقونات والنصوص المختلطة والأرقام. اختبر حالات تحتوي على عربي وإنجليزي وأرقام وروابط داخل المكون نفسه.",
  },
  {
    id: "troubleshooting-12",
    title: "Typography Is Difficult to Read",
    note: "افحص نوع الخط وحجمه ووزنه وارتفاع السطر وطول السطر والتباعد بين الحروف. اختبر النصوص الحقيقية على أحجام الشاشات المختلفة، مع مراعاة خصائص الخط العربي.",
  },
  {
    id: "troubleshooting-13",
    title: "Poor Color Contrast",
    note: "استخدم أدوات Contrast Checking لمراجعة النصوص والأزرار وحالات الواجهة وفق متطلبات WCAG. عدّل الألوان مع الحفاظ على الهوية البصرية ولا تعتمد على اللون وحده لتوضيح الحالة.",
  },
  {
    id: "troubleshooting-14",
    title: "Users Make Repeated Form Errors",
    note: "راجع ترتيب الحقول وأنواع الإدخال والتعليمات والتحقق من البيانات. استخدم Inline Validation ورسائل محددة بجوار الحقول، واحتفظ بالبيانات المدخلة عند حدوث الخطأ.",
  },
  {
    id: "troubleshooting-15",
    title: "Users Do Not Understand Error Messages",
    note: "استبدل الرسائل العامة أو الأكواد برسائل توضح ما حدث وكيفية إصلاحه. اجعل الرسالة قريبة من العنصر المتسبب في المشكلة، مع توضيح الحالات التي تحتاج إلى إعادة المحاولة.",
  },
  {
    id: "troubleshooting-16",
    title: "Confusing Empty States",
    note: "وضّح للمستخدم سبب عدم وجود محتوى، مثل أنه لم يضف عناصر بعد أو أن البحث لم يعثر على نتائج. أضف إجراءً مناسبًا يساعده على الانتقال للخطوة التالية.",
  },
  {
    id: "troubleshooting-17",
    title: "Missing Loading Feedback",
    note: "إذا ضغط المستخدم على زر ولم يظهر أي رد فعل، أضف Loading State أو Progress Indicator مناسبًا. وضّح أن النظام استقبل الإجراء وامنع تكرار الطلبات غير المقصود.",
  },
  {
    id: "troubleshooting-18",
    title: "Prototype Does Not Work as Expected",
    note: "راجع Connections وInteractions وOverlays وNavigation داخل Figma. اختبر المسارات من البداية للنهاية وتأكد أن كل زر يقود إلى الحالة أو الشاشة الصحيحة.",
  },
  {
    id: "troubleshooting-19",
    title: "Usability Testing Participants Get Confused",
    note: "افحص صياغة المهام وطريقة تقديم الاختبار واحتمال وجود تلميحات توجه المستخدم. تأكد من أن السيناريو واقعي وأن المشكلة ليست ناتجة عن تعليمات غير واضحة.",
  },
  {
    id: "troubleshooting-20",
    title: "Conflicting User Research Results",
    note: "راجع حجم العينة وطريقة اختيار المشاركين وسياق كل دراسة. قارن بين النتائج النوعية والكمية، وتحقق من اختلاف شرائح المستخدمين قبل اعتبار النتائج متناقضة.",
  },
  {
    id: "troubleshooting-21",
    title: "Stakeholders Disagree with Design Decisions",
    note: "اربط القرارات بأهداف المستخدم ونتائج البحث وبيانات الاستخدام ومبادئ التصميم. اعرض البدائل والمفاضلات بوضوح، واستخدم Prototype أو اختبارًا صغيرًا لحسم الخلاف.",
  },
  {
    id: "troubleshooting-22",
    title: "Developers Cannot Implement the Design",
    note: "راجع تفاصيل التصميم والحالات الاستثنائية والقيود التقنية مع المطورين. وضّح السلوك المتوقع وناقش بدائل قابلة للتنفيذ دون فقدان الهدف الأساسي من التجربة.",
  },
  {
    id: "troubleshooting-23",
    title: "Implemented UI Does Not Match Figma",
    note: "قارن التنفيذ بالتصميم وافحص Spacing وTypography وColors وResponsive Behavior وComponent States. أنشئ قائمة Design QA واضحة ورتّب الفروقات حسب تأثيرها.",
  },
  {
    id: "troubleshooting-24",
    title: "Design Looks Good but Usability Is Poor",
    note: "لا تعتبر الجودة البصرية دليلًا على جودة التجربة. راجع قابلية اكتشاف الوظائف وتسلسل المهام والوضوح وسهولة الوصول، ثم نفّذ Usability Testing لتحديد المشكلة.",
  },
  {
    id: "troubleshooting-25",
    title: "Users Ignore Important Information",
    note: "راجع مكان المعلومات وطريقة عرضها وتوقيتها داخل رحلة المستخدم. استخدم Visual Hierarchy وProgressive Disclosure لعرض المعلومات المهمة في اللحظة المناسبة دون إغراق الشاشة.",
  },
  {
    id: "troubleshooting-26",
    title: "Too Many UI Elements on One Screen",
    note: "حدد العناصر الضرورية للمهمة الحالية، وانقل التفاصيل الثانوية إلى أماكن مناسبة أو مراحل لاحقة. استخدم Grouping وProgressive Disclosure مع الحفاظ على سهولة الوصول للمعلومات.",
  },
  {
    id: "troubleshooting-27",
    title: "Low Adoption of a New Feature",
    note: "تحقق من قابلية اكتشاف الميزة وفهم فائدتها وسهولة الوصول إليها. راجع Onboarding وUser Feedback وAnalytics قبل افتراض أن المشكلة في التصميم البصري.",
  },
  {
    id: "troubleshooting-28",
    title: "Accessibility Problems in the Interface",
    note: "راجع Keyboard Navigation وFocus States وScreen Reader Labels وColor Contrast وحجم العناصر التفاعلية. اجمع بين الفحص الآلي والاختبار اليدوي وفق WCAG.",
  },
  {
    id: "troubleshooting-29",
    title: "Poor Performance Affects User Experience",
    note: "إذا كانت الواجهة بطيئة أو ثقيلة، تعاون مع المطورين لتحليل الصور والموارد والتحميل والانتقالات. راجع Core Web Vitals وقلل المؤثرات أو العناصر التي لا تضيف قيمة للتجربة.",
  },
  {
    id: "troubleshooting-30",
    title: "UX Improvements Do Not Improve Product Metrics",
    note: "راجع المشكلة الأصلية والفرضية ومؤشرات القياس والعينة وفترة المقارنة. تحقق من أن التغيير وصل إلى المستخدمين المستهدفين، وأن المقياس المختار يعكس التحسن الفعلي في التجربة.",
  },
],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة UI Designer
     * ----------------------------------------------------- */

    days: {
  junior: [
    {
      id: "junior-day-1",
      title: "Review Product Requirements",
      url: "https://www.atlassian.com/agile/project-management/user-stories",
      note: "يبدأ يومه بمراجعة Product Requirements وUser Stories مع Product Manager أو Senior Designer لفهم الوظائف المطلوبة والمستخدم المستهدف والمشكلة التي يحاول الفريق حلها.",
    },
    {
      id: "junior-day-2",
      title: "Explore Existing Product Experience",
      url: "https://www.nngroup.com/articles/heuristic-evaluation/",
      note: "يتصفح الموقع أو التطبيق الحالي وينفذ المهام الأساسية بنفسه، ويسجل مشكلات التنقل والوضوح والتفاعل والتناسق البصري، ثم يناقش الملاحظات مع الفريق.",
    },
    {
      id: "junior-day-3",
      title: "Conduct Competitor Research",
      url: "https://www.nngroup.com/articles/competitive-usability-evaluations/",
      note: "يحلل منتجات منافسة ويراجع طريقة تنفيذها للوظائف المطلوبة، مثل التسجيل والبحث والشراء. يوثق الأنماط الجيدة والاختلافات والفرص التي يمكن دراستها.",
    },
    {
      id: "junior-day-4",
      title: "Assist in User Research",
      url: "https://www.nngroup.com/articles/user-interviews/",
      note: "يساعد في تجهيز أسئلة المقابلات والاستبيانات وسيناريوهات البحث، وقد يشارك في جلسات User Interviews لتسجيل احتياجات المستخدمين وسلوكياتهم.",
    },
    {
      id: "junior-day-5",
      title: "Organize Research Findings",
      url: "https://www.nngroup.com/articles/affinity-diagram/",
      note: "ينظم ملاحظات البحث باستخدام Affinity Mapping ويجمع المشكلات المتشابهة، ثم يساعد في إعداد User Personas وEmpathy Maps وResearch Summaries.",
    },
    {
      id: "junior-day-6",
      title: "Create User Journey Maps",
      url: "https://www.nngroup.com/articles/journey-mapping-101/",
      note: "يرسم رحلة المستخدم لمهمة محددة، ويوضح المراحل ونقاط التفاعل والمشاعر والمشكلات التي يواجهها المستخدم، ثم يراجعها مع Senior UX Designer.",
    },
    {
      id: "junior-day-7",
      title: "Prepare Information Architecture",
      url: "https://www.nngroup.com/articles/information-architecture-ia/",
      note: "يساعد في تنظيم الصفحات والأقسام وإنشاء Sitemap وContent Hierarchy، ويراجع أسماء القوائم والتصنيفات لضمان سهولة فهمها.",
    },
    {
      id: "junior-day-8",
      title: "Design User Flows",
      url: "https://www.figma.com/resource-library/user-flow/",
      note: "يرسم مسارات الاستخدام للوظائف المطلوبة، ويوضح الخطوات ونقاط القرار والمسارات البديلة وحالات الخطأ، ثم يناقشها مع الفريق قبل بدء تصميم الشاشات.",
    },
    {
      id: "junior-day-9",
      title: "Create Wireframes",
      url: "https://www.figma.com/resource-library/what-is-wireframing/",
      note: "ينشئ Low-Fidelity وMid-Fidelity Wireframes باستخدام Figma، مع التركيز على توزيع المحتوى وتسلسل المهام ووظائف العناصر قبل إضافة التفاصيل البصرية.",
    },
    {
      id: "junior-day-10",
      title: "Design UI Screens",
      url: "https://www.figma.com/resource-library/ui-design/",
      note: "يحوّل الـ Wireframes إلى واجهات بصرية تشمل Typography وColors وSpacing وComponents، مع الالتزام بـ Design System المستخدم داخل الشركة.",
    },
    {
      id: "junior-day-11",
      title: "Build Interactive Prototypes",
      url: "https://help.figma.com/hc/en-us/articles/360040314193-Create-interactive-prototypes",
      note: "يربط الشاشات داخل Figma ويضيف Interactions وTransitions حتى يتمكن الفريق من تجربة المسار كاملًا قبل بدء التطوير.",
    },
    {
      id: "junior-day-12",
      title: "Participate in Usability Testing",
      url: "https://www.nngroup.com/articles/usability-testing-101/",
      note: "يساعد في تجهيز جلسات الاختبار ومراقبة المستخدمين أثناء تنفيذ المهام، ويسجل نقاط التردد والأخطاء والأسئلة التي تظهر أثناء التجربة.",
    },
    {
      id: "junior-day-13",
      title: "Refine Designs Based on Feedback",
      url: "https://www.nngroup.com/articles/design-critiques/",
      note: "يراجع ملاحظات Senior Designer وProduct Manager ونتائج الاختبارات، ويعدّل الشاشات والتفاعلات لمعالجة المشكلات التي تم اكتشافها.",
    },
    {
      id: "junior-day-14",
      title: "Prepare Developer Handoff",
      url: "https://www.figma.com/dev-mode/",
      note: "ينظم ملف Figma ويسمي الصفحات والمكونات ويوضح الحالات والأبعاد والتفاعلات والأصول المطلوبة، ثم يشرح التصميم للمطورين ويجيب عن أسئلتهم.",
    },
  ],

  senior: [
    {
      id: "senior-day-1",
      title: "Align Design with Product Strategy",
      url: "https://www.productplan.com/glossary/product-strategy/",
      note: "يبدأ بمراجعة أهداف المنتج مع Product Manager وProduct Lead، ويحدد أولويات تجربة المستخدم والوظائف التي تحتاج إلى بحث أو إعادة تصميم بناءً على تأثيرها على المستخدم والعمل.",
    },
    {
      id: "senior-day-2",
      title: "Define UX Research Direction",
      url: "https://www.nngroup.com/articles/which-ux-research-methods/",
      note: "يحدد أسئلة البحث والمنهجية المناسبة ويقرر متى يحتاج الفريق إلى Interviews أو Surveys أو Usability Testing أو Behavioral Analytics، ويحدد معايير جودة النتائج.",
    },
    {
      id: "senior-day-3",
      title: "Lead Discovery Workshops",
      url: "https://www.atlassian.com/team-playbook/plays",
      note: "يدير جلسات Discovery مع أصحاب المصلحة والمطورين وفريق المنتج لفهم المشكلة وتوحيد الرؤية وتحديد الفرضيات والفرص قبل اعتماد الحل التصميمي.",
    },
    {
      id: "senior-day-4",
      title: "Review Complex User Journeys",
      url: "https://www.nngroup.com/articles/journey-mapping-101/",
      note: "يراجع الرحلات الأساسية والمعقدة داخل المنتج، ويحدد نقاط الاحتكاك والتداخل بين الوظائف، ويبحث عن فرص لتبسيط التجربة وتحسين إتمام المهام.",
    },
    {
      id: "senior-day-5",
      title: "Define Information Architecture",
      url: "https://www.nngroup.com/articles/information-architecture-ia/",
      note: "يشرف على تنظيم المعلومات والصفحات ونظام التنقل، ويتأكد من أن الهيكل يدعم احتياجات المستخدم الحالية ويمكن تطويره مع توسع المنتج.",
    },
    {
      id: "senior-day-6",
      title: "Establish UX and UI Design Standards",
      url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
      note: "يحدد أو يراجع قواعد التصميم المشتركة، بما يشمل Interaction Patterns وComponent Usage وAccessibility وResponsive Behavior، لضمان اتساق التجربة عبر المنتج.",
    },
    {
      id: "senior-day-7",
      title: "Oversee Design System",
      url: "https://www.designsystems.com/",
      note: "يراجع Design System وComponent Library وDesign Tokens، وينسق مع UI Designers والمطورين لتقليل التكرار وضمان توافق المكونات بين Figma والتنفيذ الفعلي.",
    },
    {
      id: "senior-day-8",
      title: "Lead Concept Validation",
      url: "https://www.nngroup.com/articles/prototype-testing/",
      note: "يقيّم مفاهيم الحلول قبل استثمار وقت التطوير، ويحدد نوع Prototype وأسئلة الاختبار ومعايير النجاح، ثم يقرر هل الحل جاهز للتنفيذ أم يحتاج إلى تعديل.",
    },
    {
      id: "senior-day-9",
      title: "Review Usability Testing Results",
      url: "https://www.nngroup.com/articles/usability-metrics/",
      note: "يراجع تسجيلات الاختبارات وTask Success Rate وError Rate وملاحظات المستخدمين، ويحدد المشكلات ذات الأولوية والتغييرات المطلوبة في التجربة.",
    },
    {
      id: "senior-day-10",
      title: "Connect Design Decisions to Product Metrics",
      url: "https://amplitude.com/docs",
      note: "يتعاون مع Product Analyst لمراجعة Conversion Rate وRetention وTask Completion وBehavioral Analytics، ويربط نتائج القياس بالفرضيات والقرارات التصميمية.",
    },
    {
      id: "senior-day-11",
      title: "Resolve Design and Technical Trade-offs",
      url: "https://www.nngroup.com/articles/ux-engineering/",
      note: "يناقش القيود التقنية مع Engineering Lead وFrontend Developers، ويقارن بين البدائل الممكنة من حيث تجربة المستخدم وتكلفة التنفيذ والأداء وقابلية التوسع.",
    },
    {
      id: "senior-day-12",
      title: "Lead Accessibility and RTL Reviews",
      url: "https://www.w3.org/WAI/standards-guidelines/rtl/",
      note: "يراجع التجارب من منظور Accessibility وInclusive Design وLocalization، ويتأكد من جودة النسخ العربية واتجاه RTL وتوافق الواجهات مع متطلبات WCAG.",
    },
    {
      id: "senior-day-13",
      title: "Conduct Design Critiques",
      url: "https://www.nngroup.com/articles/design-critiques/",
      note: "يقود جلسات Design Review لمناقشة الحلول التي يقدمها أعضاء الفريق، ويقدم ملاحظات عملية تستند إلى احتياجات المستخدم والأبحاث ومبادئ التصميم.",
    },
    {
      id: "senior-day-14",
      title: "Mentor Junior Designers",
      url: "https://www.nngroup.com/articles/ux-career-advice/",
      note: "يراجع أعمال المصممين الأقل خبرة ويساعدهم على تطوير مهارات البحث والتفكير التصميمي وبناء الواجهات، ويعلمهم كيفية تبرير القرارات بالأدلة.",
    },
    {
      id: "senior-day-15",
      title: "Collaborate with Product and Engineering",
      url: "https://www.atlassian.com/agile/product-management",
      note: "يشارك في اجتماعات التخطيط ومراجعة المتطلبات مع Product Managers وDevelopers، ويوضح سلوك الواجهات والحالات الاستثنائية ويحل التعارضات قبل التنفيذ.",
    },
    {
      id: "senior-day-16",
      title: "Oversee Design QA",
      url: "https://www.nngroup.com/articles/heuristic-evaluation/",
      note: "يراجع الواجهات بعد تنفيذها ويقارنها بالتصميمات المعتمدة، ويفحص Responsive Behavior وInteractions وComponent States والتفاصيل البصرية، ثم يتابع إصلاح الفروقات المهمة.",
    },
    {
      id: "senior-day-17",
      title: "Evaluate Post-Launch Experience",
      url: "https://www.nngroup.com/articles/ux-metrics/",
      note: "يراجع Feedback وSupport Tickets وAnalytics بعد الإطلاق، ويحدد ما إذا كانت التغييرات حققت الهدف المتوقع أو ظهرت مشكلات جديدة تحتاج إلى معالجة.",
    },
    {
      id: "senior-day-18",
      title: "Present Design Strategy to Leadership",
      url: "https://www.nngroup.com/articles/presenting-ux-work/",
      note: "يعرض نتائج الأبحاث وأولويات التحسين والفرص التصميمية على الإدارة، ويوضح تأثير القرارات على تجربة المستخدم وأهداف المنتج والموارد المطلوبة للتنفيذ.",
    },
        ],
  
  /* -----------------------------------------------------
   * AI-ASSISTED UI/UX DESIGNER
   * --------------------------------------------------- */

  aiAssisted: {
    research: {
      title: "AI-Assisted UX Research",
      description: "يستخدم UI/UX Designer الذكاء الاصطناعي في دراسة المستخدمين والسوق والمنافسين وتحليل المقابلات والـFeedback، وتحويل المعلومات إلى Insights وResearch Findings تساعد في فهم المشكلة قبل تصميم الحل.",
      days: [
        {
          id: "ai-research-1",
          title: "AI-Powered User Research",
          url: "https://chatgpt.com/",
          note: "يستخدم ChatGPT أو Claude لتنظيم Research Questions واقتراح Interview Questions وSurvey Questions بناءً على أهداف البحث، ثم يراجع الأسئلة ويتأكد من أنها محايدة ولا توجه المستخدم لإجابة معينة.",
        },
        {
          id: "ai-research-2",
          title: "Analyze User Interviews with AI",
          url: "https://dovetail.com/",
          note: "يستخدم Dovetail لتجميع تسجيلات وملاحظات User Interviews والاستفادة من AI في تفريغ المقابلات وتلخيصها واستخراج Themes وPatterns، ثم يرجع إلى الاقتباسات الأصلية للتحقق من دقة الاستنتاجات.",
        },
        {
          id: "ai-research-3",
          title: "Research Competitor User Experiences",
          url: "https://www.perplexity.ai/",
          note: "يستخدم Perplexity للبحث عن المنافسين ومراجعات المستخدمين والوظائف المتاحة لديهم، ويجمع الأدلة المتعلقة بتجربة التسجيل والبحث والشراء والتنقل، ثم يميز بين المعلومات الموثقة والافتراضات.",
        },
        {
          id: "ai-research-4",
          title: "Generate User Research Summaries",
          url: "https://claude.ai/",
          note: "يقدم ملاحظات البحث وInterview Transcripts إلى Claude لتجميع المشكلات المتكررة واحتياجات المستخدمين والاقتباسات المهمة، ويجهز Research Summary مع ربط كل Insight بالأدلة التي تدعمه.",
        },
        {
          id: "ai-research-5",
          title: "Build Evidence-Based User Personas",
          url: "https://chatgpt.com/",
          note: "يستخدم ChatGPT لتنظيم نتائج البحث في User Personas تشمل الأهداف والسلوكيات والاحتياجات والإحباطات، مع الاعتماد على بيانات المستخدمين الفعلية وعدم اختراع خصائص ديموغرافية أو سلوكيات غير موجودة في البحث.",
        },
        {
          id: "ai-research-6",
          title: "Map User Journey Insights",
          url: "https://www.figma.com/figjam/",
          note: "يستخدم AI لتجميع نتائج البحث حسب مراحل Customer Journey، ويحول الملاحظات إلى Opportunities وPain Points وQuestions، ثم ينظمها بصريًا داخل FigJam لمراجعتها مع الفريق.",
        },
        {
          id: "ai-research-7",
          title: "Analyze Customer Feedback",
          url: "https://dovetail.com/",
          note: "يحلل Reviews وSupport Tickets وSurvey Responses باستخدام Dovetail AI لتصنيف الملاحظات حسب الموضوع والمشكلة والمرحلة التي حدثت فيها، ثم يراجع عينات من البيانات الأصلية للتأكد من صحة التصنيف.",
        },
      ],
    },

    analysis: {
      title: "AI-Assisted UX and UI Analysis",
      description: "يستخدم AI لتحليل User Behavior وUsability Testing وUser Journeys وواجهات المنتج، واكتشاف نقاط الاحتكاك ومشكلات Accessibility والاتساق البصري، ثم يربط النتائج بالأدلة الفعلية.",
      days: [
        {
          id: "ai-analysis-1",
          title: "Analyze User Behavior",
          url: "https://www.fullstory.com/",
          note: "يستخدم Fullstory لتحليل جلسات المستخدمين وDigital Experience، ويستفيد من إمكانات AI المتاحة لتلخيص الأنماط والمشكلات، ثم يراجع Session Replays لفهم أسباب التردد أو التخلي عن المهام.",
        },
        {
          id: "ai-analysis-2",
          title: "Analyze Product Funnels",
          url: "https://amplitude.com/",
          note: "يستخدم Amplitude لتحليل Funnels وUser Paths وConversion، ويستعين بـAI للمساعدة في استكشاف الأسئلة المتعلقة بسلوك المستخدمين، ثم يتعاون مع Product Analyst للتحقق من البيانات وتفسير النتائج.",
        },
        {
          id: "ai-analysis-3",
          title: "Analyze Usability Testing Results",
          url: "https://maze.co/",
          note: "يستخدم Maze لجمع نتائج Usability Tests وتحليل نجاح المهام وملاحظات المشاركين، ويستفيد من أدوات AI المتاحة لتلخيص النتائج واكتشاف الأنماط، ثم يراجع تسجيلات وملاحظات الاختبار الأصلية.",
        },
        {
          id: "ai-analysis-4",
          title: "Identify User Journey Friction",
          url: "https://chatgpt.com/",
          note: "يقدم User Flows وAnalytics Findings وResearch Notes إلى ChatGPT لتحديد المراحل التي قد تسبب Confusion أو Drop-off، ويحول الملاحظات إلى فرضيات قابلة للاختبار بدل التعامل معها كأسباب مؤكدة.",
        },
        {
          id: "ai-analysis-5",
          title: "AI-Assisted Heuristic Evaluation",
          url: "https://claude.ai/",
          note: "يستخدم Claude لمراجعة Screenshots وUser Flows وفق مبادئ Usability Heuristics، مثل Visibility of System Status وError Prevention وConsistency، ثم يراجع كل مشكلة ويحدد مدى تأثيرها على المستخدم.",
        },
        {
          id: "ai-analysis-6",
          title: "Accessibility and Inclusive Design Analysis",
          url: "https://www.deque.com/axe/",
          note: "يستخدم axe DevTools لفحص Accessibility في الواجهة المنفذة، ويستعين بـAI لتفسير المشكلات واقتراح حلول، ثم يتحقق من Contrast وKeyboard Navigation وScreen Reader Compatibility وفق WCAG.",
        },
        {
          id: "ai-analysis-7",
          title: "Analyze Visual Design Consistency",
          url: "https://applitools.com/",
          note: "يستخدم Applitools Visual AI لمقارنة الواجهات واكتشاف التغييرات البصرية غير المتوقعة، ويجمع النتائج مع مراجعة Design System لتحديد مشكلات الاتساق بين الشاشات.",
        },
        {
          id: "ai-analysis-8",
          title: "Prioritize UX Problems",
          url: "https://chatgpt.com/",
          note: "يستخدم ChatGPT لتنظيم المشكلات المكتشفة حسب Frequency وSeverity وUser Impact وBusiness Impact، ويجهز قائمة أولويات أولية يراجعها مع Product Manager وUX Lead قبل اعتماد خطة التحسين.",
        },
      ],
    },

    production: {
      title: "AI-Assisted UI/UX Production",
      description: "يستخدم AI لتسريع إنتاج Research Artifacts وUser Flows وWireframes وUI Concepts وPrototypes وUX Documentation، مع مراجعة كل مخرج للتأكد من ارتباطه باحتياجات المستخدم الحقيقية.",
      days: [
        {
          id: "ai-production-1",
          title: "Generate User Research Artifacts",
          url: "https://www.dovetail.com/",
          note: "يستخدم Dovetail AI للمساعدة في إعداد Research Summaries وAffinity Themes وInsight Reports من بيانات البحث، ثم يراجع الأدلة والاقتباسات قبل اعتماد أي Insight.",
        },
        {
          id: "ai-production-2",
          title: "Create User Journey Maps",
          url: "https://www.figma.com/figjam/",
          note: "يستخدم ChatGPT أو Claude لتحويل نتائج البحث إلى مراحل Journey وUser Actions وPain Points وOpportunities، ثم ينظمها داخل FigJam ويعدلها بالتعاون مع الفريق.",
        },
        {
          id: "ai-production-3",
          title: "Generate Information Architecture",
          url: "https://www.relume.io/",
          note: "يستخدم Relume لتوليد Sitemap وWebsite Structure وWireframes مبدئية من وصف المشروع، ثم يراجع ترتيب الصفحات وتسميات الأقسام ومدى توافقها مع احتياجات المستخدم.",
        },
        {
          id: "ai-production-4",
          title: "Generate UX User Flows",
          url: "https://chatgpt.com/",
          note: "يقدم المتطلبات والسيناريوهات إلى ChatGPT ليقترح User Flows تشمل Main Flow وAlternative Paths وError States، ثم يحولها إلى Flowcharts داخل FigJam ويراجع منطق كل مسار.",
        },
        {
          id: "ai-production-5",
          title: "Generate Low-Fidelity Wireframes",
          url: "https://uizard.io/",
          note: "يستخدم Uizard لتحويل وصف الوظائف أو Sketches إلى Wireframes أولية، ثم يراجع توزيع المحتوى وتسلسل المهام والـInteraction Patterns قبل الانتقال إلى التصميم التفصيلي.",
        },
        {
          id: "ai-production-6",
          title: "Generate High-Fidelity UI Concepts",
          url: "https://www.figma.com/ai/",
          note: "يستخدم Figma Make لاستكشاف واجهات وتجارب تفاعلية من Prompts، ويختبر بدائل Layout وComponents وInteractions، ثم ينقل الاتجاه المعتمد إلى Design System منظم.",
        },
        {
          id: "ai-production-7",
          title: "Create Interactive Prototypes",
          url: "https://www.figma.com/ai/",
          note: "يستعين بـFigma Make أو أدوات Prototyping المدعومة بالـAI لإنشاء نموذج تفاعلي أولي، ويختبر Navigation وForm States وUser Flows قبل عرضه على المستخدمين أو فريق المنتج.",
        },
        {
          id: "ai-production-8",
          title: "Generate UX Writing and Microcopy",
          url: "https://claude.ai/",
          note: "يستخدم Claude لاقتراح Onboarding Text وButton Labels وError Messages وEmpty States وTooltips، ثم يراجع وضوح النص ونبرته وإمكانية فهمه في سياق الاستخدام.",
        },
        {
          id: "ai-production-9",
          title: "Prepare UX and UI Documentation",
          url: "https://www.notion.com/product/ai",
          note: "يستخدم Notion AI لتنظيم Research Findings وDesign Decisions وUser Flows وUsability Findings وDesign Guidelines، ويحدث المستندات بعد مراجعة الفريق.",
        },
      ],
    },

    automation: {
      title: "AI-Assisted UI/UX Workflow Automation",
      description: "يستخدم AI وWorkflow Automation لربط البحث والتحليل والتصميم والاختبار وإدارة المهام، وتقليل الأعمال اليدوية المتكررة دون أتمتة القرارات التي تحتاج إلى فهم المستخدم.",
      days: [
        {
          id: "ai-automation-1",
          title: "Automate User Feedback Collection",
          url: "https://n8n.io/",
          note: "يستخدم n8n لربط Survey Forms وSupport Systems وFeedback Channels، ويجمع الردود في مصدر منظم ثم يرسلها إلى LLM لتصنيفها حسب نوع المشكلة والوظيفة المتأثرة.",
        },
        {
          id: "ai-automation-2",
          title: "Automate Interview Transcription and Summaries",
          url: "https://dovetail.com/",
          note: "يستخدم Dovetail لتفريغ المقابلات وتنظيم التسجيلات وتلخيص الجلسات، ويجهز Research Notes قابلة للبحث والمراجعة بدل مراجعة التسجيلات بالكامل في كل مرة.",
        },
        {
          id: "ai-automation-3",
          title: "Automate Research Insight Reports",
          url: "https://n8n.io/",
          note: "يبني Workflow يجمع ملاحظات البحث من المصادر المتاحة ويرسلها إلى LLM لإنتاج ملخص دوري عن المشكلات والأنماط المتكررة، مع الاحتفاظ بروابط البيانات الأصلية للمراجعة.",
        },
        {
          id: "ai-automation-4",
          title: "Automate Design Review Notifications",
          url: "https://www.figma.com/developers/api",
          note: "يربط Figma API بأدوات مثل Slack وJira عبر n8n لإرسال إشعارات عند تحديث ملفات التصميم أو إضافة تعليقات أو تغيير حالة المراجعة، وفق الأحداث التي تدعمها التكاملات المستخدمة.",
        },
        {
          id: "ai-automation-5",
          title: "Automate UX Issue Classification",
          url: "https://n8n.io/",
          note: "يستقبل Workflow نتائج Usability Testing وSupport Tickets ويستخدم LLM لتصنيفها إلى Navigation وAccessibility وContent وInteraction Problems، ثم يرسل الحالات المهمة إلى الفريق لمراجعتها.",
        },
        {
          id: "ai-automation-6",
          title: "Automate Design QA Reports",
          url: "https://applitools.com/",
          note: "يجمع نتائج Visual Regression وAccessibility Checks ويرسل ملخصًا إلى Jira أو Slack، ويستخدم AI لتلخيص الفروقات المحتملة مع إبقاء قرار اعتبارها Bugs أو Intentional Changes للمراجع البشري.",
        },
        {
          id: "ai-automation-7",
          title: "Automate UX Documentation Updates",
          url: "https://www.notion.com/product/ai",
          note: "يستخدم Notion AI وWorkflow Integrations لتحديث Research Notes وDesign Decisions وMeeting Summaries عند تغير حالة المشروع، مع مراجعة المستندات قبل اعتبارها مرجعًا رسميًا.",
        },
      ],
    },

    appBuilder: {
      title: "AI UI/UX Experience Builders",
      description: "يستخدم UI/UX Designer منصات AI لبناء نماذج وتجارب رقمية قابلة للتجربة، وتحويل الأفكار والـUser Flows إلى Prototypes أو تطبيقات أولية لاختبار الفرضيات قبل الاستثمار الكامل في التطوير.",
      days: [
        {
          id: "ai-builder-1",
          title: "Build User Experience Prototypes with Figma Make",
          url: "https://www.figma.com/ai/",
          note: "يبني Prototype تفاعليًا من وصف المشكلة والـUser Flow داخل Figma Make، ويختبر سيناريوهات الاستخدام والتنقل والحالات المختلفة قبل اعتماد الحل.",
        },
        {
          id: "ai-builder-2",
          title: "Build Website Structures with Relume",
          url: "https://www.relume.io/",
          note: "يستخدم Relume AI لإنشاء Sitemap وWireframes وWebsite Components من وصف المشروع، ثم يراجع Information Architecture وتسلسل الصفحات قبل نقل التصميم إلى Figma أو Webflow.",
        },
        {
          id: "ai-builder-3",
          title: "Build Functional Web Prototypes with Lovable",
          url: "https://lovable.dev/",
          note: "يحول User Stories وUser Flows إلى Web Application Prototype يعمل فعليًا، ويختبر Registration وForms وNavigation والعمليات الأساسية، ويمكنه استخدام Supabase للخدمات الخلفية عند الحاجة.",
        },
        {
          id: "ai-builder-4",
          title: "Build Interactive Interfaces with v0",
          url: "https://v0.app/",
          note: "يستخدم v0 لتوليد واجهات Web وComponents من Prompts أو Visual References، ويختبر Responsive Layout وUI States والتفاعلات، ثم يراجع الكود مع Frontend Developer.",
        },
        {
          id: "ai-builder-5",
          title: "Build User Testing Prototypes",
          url: "https://maze.co/",
          note: "يجهز Prototype أو يربط التصميمات المتاحة بمنصة Maze لإنشاء Usability Tests، وتحديد المهام التي سيجربها المشاركون وجمع النتائج وتحليلها.",
        },
        {
          id: "ai-builder-6",
          title: "Build Interactive Websites with Framer AI",
          url: "https://www.framer.com/ai/",
          note: "يستخدم Framer AI لبناء مواقع وصفحات تفاعلية من Prompts، ويختبر Responsive Layout وNavigation وAnimations، خاصة في Landing Pages والمنتجات التي تحتاج إلى تجربة Web قابلة للنشر.",
        },
        {
          id: "ai-builder-7",
          title: "Build Full Product Prototypes with Replit Agent",
          url: "https://replit.com/ai",
          note: "يستخدم Replit Agent لتحويل وصف المنتج والـUser Flows إلى Prototype يعمل في المتصفح، ويختبر الوظائف والواجهات مع إمكانية تعديل الكود، مع مراجعة الجودة والأمان قبل أي استخدام إنتاجي.",
        },
      ],
    },
  },

  /* -----------------------------------------------------
   * AI AGENT UI/UX DESIGNER
   * --------------------------------------------------- */

  aiAgent: {
    singleAgent: {
      title: "AI UI/UX Research and Design Agent",
      description: "وكيل AI متصل بمصادر البحث وأدوات التصميم والـAnalytics والاختبار، يستطيع تنفيذ مهام متعددة المراحل مثل تحليل Interviews وتجميع Insights وبناء User Flows وتجهيز Prototypes وإعداد تقارير UX، مع مراجعة المصمم للنتائج والقرارات الحساسة.",
      days: [
        {
          id: "single-agent-day-1",
          title: "Collect and Organize User Research",
          url: "https://dovetail.com/",
          note: "يصل Agent إلى Research Data المصرح له باستخدامها، ويجمع Interview Notes وSurvey Responses وFeedback، ثم يصنفها حسب الموضوع والمستخدم والمرحلة مع الاحتفاظ بالمراجع الأصلية.",
        },
        {
          id: "single-agent-day-2",
          title: "Generate Evidence-Based Research Insights",
          url: "https://platform.openai.com/docs/",
          note: "يستخدم Agent نموذجًا لغويًا لتحليل Research Data واستخراج Themes وPain Points وUser Needs، ويربط كل Insight بالأدلة المتاحة ويضع علامة على الاستنتاجات التي تحتاج إلى تحقق إضافي.",
        },
        {
          id: "single-agent-day-3",
          title: "Analyze Product User Journeys",
          url: "https://amplitude.com/",
          note: "يتصل Agent بمصادر Product Analytics المصرح بها ويحلل Funnels وUser Paths وDrop-off Points، ثم يربط النتائج بالـUser Journeys ويجهز فرضيات لتحسين التجربة.",
        },
        {
          id: "single-agent-day-4",
          title: "Generate User Flows and Wireframes",
          url: "https://www.figma.com/developers/api",
          note: "يقرأ Agent متطلبات Feature وResearch Findings، ويقترح User Flows وScreen Requirements، ثم يستخدم Figma API أو أدوات تصميم متصلة لإنشاء مخرجات أولية قابلة للمراجعة.",
        },
        {
          id: "single-agent-day-5",
          title: "Build Interactive UX Prototypes",
          url: "https://v0.app/",
          note: "يستخدم Agent أدوات بناء الواجهات مثل v0 أو Lovable لإنشاء Prototype من User Stories وFlow معتمد، ويختبر المسارات الأساسية ويجهز رابطًا للمراجعة دون اعتماد الناتج تلقائيًا.",
        },
        {
          id: "single-agent-day-6",
          title: "Prepare and Run Usability Test Workflows",
          url: "https://maze.co/",
          note: "يساعد Agent في تحويل User Flows إلى Test Scenarios وTask Instructions، وتجهيز إعدادات الاختبار عبر التكاملات المتاحة، ثم يجمع النتائج بعد تنفيذ الاختبارات الفعلية بواسطة المشاركين.",
        },
        {
          id: "single-agent-day-7",
          title: "Analyze Usability Test Results",
          url: "https://maze.co/",
          note: "يقرأ Agent نتائج الاختبارات وملاحظات المشاركين ويصنف المشكلات حسب Task Failure وConfusion وNavigation Issues، ثم يجهز تقريرًا يربط كل مشكلة بالمهمة التي ظهرت خلالها.",
        },
        {
          id: "single-agent-day-8",
          title: "Perform Accessibility and Design QA",
          url: "https://www.deque.com/axe/",
          note: "يشغل Agent أدوات Accessibility وVisual Testing المتصلة به، ويجمع النتائج ويحدد العناصر التي تحتاج إلى مراجعة، مع عدم اعتبار الفحص الآلي بديلًا عن الاختبارات اليدوية ومراجعة المصمم.",
        },
        {
          id: "single-agent-day-9",
          title: "Prepare UX Improvement Backlog",
          url: "https://www.atlassian.com/software/jira",
          note: "يحول Agent المشكلات المؤكدة والفرص التصميمية إلى Draft Tasks في Jira، ويضيف وصف المشكلة والأدلة وتأثيرها والاقتراح الأولي، ثم ينتظر اعتماد Product Manager أو UX Lead للأولويات.",
        },
        {
          id: "single-agent-day-10",
          title: "Generate UX Research and Design Reports",
          url: "https://www.notion.com/product/ai",
          note: "يجمع Agent نتائج البحث والتحليل والاختبارات والتوصيات في تقرير منظم داخل Notion، ويضيف روابط الأدلة والمستندات حتى يستطيع الفريق مراجعة مصدر كل استنتاج.",
        },
      ],
    },

    multiAgent: {
      title: "Multi-Agent UI/UX Design System",
      description: "نظام من Agents متخصصين يعملون معًا خلال دورة UX/UI؛ Research Agent يجمع الأدلة ويفهم المستخدم، Analysis Agent يدرس السلوك والمشكلات، Execution Agent ينفذ المخرجات التصميمية والاختبارات، وSupervisor Agent يراجع جودة العمل وينظم انتقال المهام. يمكن استخدام LangGraph لتنسيق الـWorkflow وإدارة الموافقات البشرية.",
      agents: {
        researchAgent: {
          title: "UX Research Agent",
          description: "متخصص في البحث عن المستخدمين وتحليل المقابلات والـFeedback والمنافسين واستخراج احتياجات المستخدمين والفرص التصميمية.",
          days: [
            {
              id: "research-agent-day-1",
              title: "Collect User Research Data",
              url: "https://dovetail.com/",
              note: "يجمع Agent Interview Transcripts وSurvey Responses وSupport Feedback من المصادر المصرح بها، وينظمها حسب نوع المستخدم والموضوع والوظيفة المرتبطة بها.",
            },
            {
              id: "research-agent-day-2",
              title: "Extract User Needs and Pain Points",
              url: "https://platform.openai.com/docs/",
              note: "يحلل Agent الملاحظات ويستخرج User Needs وPain Points وBehavior Patterns، ويربط النتائج بالاقتباسات والبيانات الأصلية بدل إنشاء Personas أو احتياجات غير مدعومة.",
            },
            {
              id: "research-agent-day-3",
              title: "Conduct Competitor Experience Research",
              url: "https://www.perplexity.ai/",
              note: "يبحث Agent عن المنتجات المنافسة وتجاربها ووظائفها ومراجعات المستخدمين، ويجمع الأدلة والروابط في Competitive UX Report يراجعه المصمم.",
            },
            {
              id: "research-agent-day-4",
              title: "Prepare User Journey Research",
              url: "https://www.figma.com/figjam/",
              note: "ينظم Agent مراحل رحلة المستخدم والأهداف والمشكلات ونقاط التفاعل بناءً على نتائج البحث، ويجهز Journey Map أولية لمناقشتها مع UX Designer.",
            },
          ],
        },

        analysisAgent: {
          title: "UX/UI Analysis Agent",
          description: "متخصص في تحليل User Behavior وUsability وAccessibility والاتساق البصري، وربط المشكلات المكتشفة بأدلة من البحث والاختبارات والـAnalytics.",
          days: [
            {
              id: "analysis-agent-day-1",
              title: "Analyze User Behavior and Funnels",
              url: "https://amplitude.com/",
              note: "يقرأ Agent بيانات Product Analytics المصرح بها، ويحلل Funnels وUser Paths وConversion Events ويحدد المراحل التي تستحق تحقيقًا إضافيًا.",
            },
            {
              id: "analysis-agent-day-2",
              title: "Identify Usability Problems",
              url: "https://maze.co/",
              note: "يحلل Agent نتائج Usability Testing وTask Success وUser Feedback، ويجمع المشكلات المتكررة حسب الشاشة والمهمة وتأثيرها على إتمام رحلة المستخدم.",
            },
            {
              id: "analysis-agent-day-3",
              title: "Perform Heuristic and Interface Analysis",
              url: "https://claude.ai/",
              note: "يفحص Agent Screenshots وUser Flows وفق مبادئ Usability Heuristics، ويقترح المشكلات المحتملة في وضوح النظام والتنقل والاتساق ومنع الأخطاء.",
            },
            {
              id: "analysis-agent-day-4",
              title: "Run Accessibility and Visual Checks",
              url: "https://applitools.com/",
              note: "ينسق Agent تشغيل Visual Regression وAccessibility Checks باستخدام الأدوات المتاحة، ويجمع النتائج في تقرير واحد مع تحديد الحالات التي تحتاج إلى مراجعة يدوية.",
            },
            {
              id: "analysis-agent-day-5",
              title: "Prioritize UX Improvement Opportunities",
              url: "https://platform.openai.com/docs/",
              note: "يرتب Agent المشكلات بناءً على الأدلة والتكرار وشدة التأثير وعدد المستخدمين المتأثرين، ويجهز قائمة توصيات أولية دون اتخاذ قرار المنتج النهائي.",
            },
          ],
        },

        executionAgent: {
          title: "UI/UX Execution Agent",
          description: "متخصص في تحويل مخرجات البحث والقرارات المعتمدة إلى User Flows وWireframes وPrototypes وDocumentation وTasks قابلة للتنفيذ.",
          days: [
            {
              id: "execution-agent-day-1",
              title: "Generate Information Architecture and Sitemap",
              url: "https://www.relume.io/",
              note: "يستخدم Agent متطلبات المنتج وResearch Findings لإنشاء Sitemap وPage Structure أولية عبر Relume، ثم يجهزها للمراجعة قبل اعتماد الهيكل.",
            },
            {
              id: "execution-agent-day-2",
              title: "Generate User Flows and Wireframes",
              url: "https://uizard.io/",
              note: "يحول Agent User Stories وScreen Requirements إلى User Flows وWireframe Concepts باستخدام أدوات التصميم المتصلة، ويجهز بدائل قابلة للمراجعة.",
            },
            {
              id: "execution-agent-day-3",
              title: "Build Interactive Product Prototype",
              url: "https://lovable.dev/",
              note: "ينشئ Agent Prototype يعمل من المتطلبات والـUser Flow المعتمد، ويضيف الشاشات والتنقلات والوظائف الأساسية، ثم يختبر السيناريوهات المطلوبة قبل عرض النموذج.",
            },
            {
              id: "execution-agent-day-4",
              title: "Prepare Usability Testing Scenarios",
              url: "https://maze.co/",
              note: "يحول Agent User Flows إلى Test Scenarios وTask Instructions وSuccess Criteria، ويجهز الاختبار على Maze لمراجعته قبل دعوة المشاركين.",
            },
            {
              id: "execution-agent-day-5",
              title: "Prepare Design Documentation and Handoff",
              url: "https://www.notion.com/product/ai",
              note: "يجمع Agent Design Decisions وComponent Guidelines وInteraction States وResearch Findings، ويجهز Documentation وHandoff Tasks للمطورين.",
            },
            {
              id: "execution-agent-day-6",
              title: "Create UX Improvement Tasks",
              url: "https://www.atlassian.com/software/jira",
              note: "ينشئ Draft Tickets للمشكلات التي تم التحقق منها، ويضيف Steps to Reproduce وEvidence وExpected Behavior وSuggested Improvements، ثم يترك اعتمادها للفريق.",
            },
          ],
        },

        supervisorAgent: {
          title: "UI/UX Supervisor Agent",
          description: "يشرف على دورة العمل بين Research وAnalysis وExecution Agents، ويتحقق من أن التصميمات والتوصيات مدعومة بأدلة ومتوافقة مع المتطلبات وDesign System، ويطلب موافقة بشرية قبل القرارات النهائية.",
          days: [
            {
              id: "supervisor-agent-day-1",
              title: "Coordinate UX Research and Design Agents",
              url: "https://docs.langchain.com/oss/javascript/langgraph/overview",
              note: "يستخدم LangGraph لتنظيم انتقال المهام بين Research وAnalysis وExecution Agents، ويضمن أن كل مرحلة تستلم المتطلبات والبيانات والمخرجات السابقة بصورة منظمة.",
            },
            {
              id: "supervisor-agent-day-2",
              title: "Validate Research Evidence",
              url: "https://dovetail.com/",
              note: "يراجع Supervisor تقارير Research Agent ويتأكد من وجود مصادر تدعم الـInsights، ويطلب الرجوع إلى المقابلات والبيانات الأصلية عند وجود استنتاجات غير مؤكدة.",
            },
            {
              id: "supervisor-agent-day-3",
              title: "Review UX Analysis Results",
              url: "https://amplitude.com/",
              note: "يقارن Supervisor نتائج Analysis Agent مع بيانات Analytics وUsability Testing، ويحدد التناقضات أو الفجوات التي تحتاج إلى تحقيق إضافي قبل اعتماد التوصيات.",
            },
            {
              id: "supervisor-agent-day-4",
              title: "Validate UI/UX Execution Outputs",
              url: "https://www.figma.com/",
              note: "يفحص Supervisor الـUser Flows وWireframes وPrototypes الناتجة، ويتأكد من توافقها مع Product Requirements وAccessibility وDesign System قبل إرسالها للمراجعة البشرية.",
            },
            {
              id: "supervisor-agent-day-5",
              title: "Manage Design QA and Testing",
              url: "https://applitools.com/",
              note: "يجمع Supervisor نتائج Visual Testing وAccessibility وUsability Testing، ويصنف المشكلات حسب الأولوية ويتابع إعادة الاختبار بعد تنفيذ الإصلاحات.",
            },
            {
              id: "supervisor-agent-day-6",
              title: "Manage Human Approval and Workflow",
              url: "https://docs.langchain.com/oss/javascript/langgraph/overview",
              note: "يدير Supervisor نقاط Human-in-the-Loop داخل Workflow، ويوقف التنفيذ عند القرارات التي تتطلب موافقة UX Lead أو Product Manager مثل اعتماد User Journey أو تغيير تجربة أساسية أو تسليم التصميم النهائي.",
            },
            {
              id: "supervisor-agent-day-7",
              title: "Generate Final UX Project Report",
              url: "https://www.notion.com/product/ai",
              note: "يجمع Supervisor نتائج البحث والتحليل والتصميم والاختبارات في تقرير نهائي، ويربط كل توصية بالدليل وحالة التنفيذ والقرارات التي ما زالت تحتاج إلى اعتماد.",
            },
          ],
        },
      },
    },
  },

},

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص UI/UX Designer
     * ----------------------------------------------------- */

    skills: [
  "UX Research",
  "User Interviews",
  "User Surveys",
  "User Personas",
  "Empathy Mapping",
  "User Journey Mapping",
  "Information Architecture",
  "User Flows",
  "Task Analysis",
  "Wireframing",
  "Low-Fidelity Prototyping",
  "High-Fidelity Prototyping",
  "UI Design",
  "Visual Hierarchy",
  "Typography",
  "Color Theory",
  "Layout and Grid Systems",
  "Spacing and Alignment",
  "Interaction Design",
  "Microinteractions",
  "Responsive Design",
  "Mobile-First Design",
  "Design Systems",
  "Component Libraries",
  "Design Tokens",
  "Usability Testing",
  "Heuristic Evaluation",
  "A/B Testing",
  "Accessibility and WCAG",
  "RTL Interface Design",
  "Figma",
  "FigJam",
  "Prototyping and Interaction Tools",
  "User Behavior Analysis",
  "Design Handoff",
  "Developer Collaboration",
  "Design QA",
  "Problem Solving",
  "Critical Thinking",
  "Communication",
  "Presentation Skills",
  "Stakeholder Collaboration"
],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص UI/UX Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
  ar: {
    library: "مكتبة التخصصات",
    close: "إغلاق",
    crumb: "المنتج والتصميم / تصميم الواجهات وتجربة المستخدم",
    level: "التخصص المهني",
    title: "UI/UX Designer",
    arabicTitle: "مصمم واجهات وتجربة المستخدم",
    intro: "مسؤول عن فهم احتياجات المستخدمين وتصميم تجارب رقمية سهلة وفعالة، وتحويلها إلى واجهات جذابة ومنظمة وقابلة للتنفيذ.",

    overview: "نظرة عامة",
    visual: "مصادر مرئية",
    knowledge: "المعرفة",
    tools: "الأدوات",
    practice: "التطبيق العملي",
    dayTab: "يوم في الوظيفة",

    roleSummary: "ماذا يفعل UI/UX Designer؟",
    roleSummaryText: "يجمع هذا التخصص بين تصميم تجربة المستخدم (UX) وتصميم واجهة المستخدم (UI). يبدأ بفهم المستخدم والمشكلة التي يحاول حلها، ثم ينظم المحتوى ورحلة الاستخدام، ويصمم الشاشات والتفاعلات، ويختبر سهولة الاستخدام قبل تسليم التصميم لفريق التطوير.",

    focus: "المسؤوليات الأساسية",
    focusItems: [
      "بحث احتياجات المستخدمين وتحليل سلوكهم ومشكلاتهم.",
      "تصميم User Flows وInformation Architecture لتنظيم تجربة الاستخدام.",
      "إنشاء Wireframes وPrototypes لاختبار الأفكار قبل التطوير.",
      "تصميم واجهات متناسقة باستخدام Typography وColors وLayout وComponents.",
      "بناء Design Systems ومكونات قابلة لإعادة الاستخدام.",
      "اختبار سهولة الاستخدام وتحسين التصميم بناءً على النتائج.",
      "مراعاة Responsive Design وAccessibility ودعم RTL.",
      "تسليم التصميم للمطورين ومراجعة التنفيذ لضمان مطابقته للتصميم."
    ],

    organize: "كيف ينظم عمله؟",
    organizeText: "يبدأ بفهم أهداف المشروع والمستخدمين، ثم يجمع المعلومات ويحللها، ويحدد هيكل التجربة وتدفق المهام، وبعدها ينتقل إلى تصميم الواجهات والنماذج التفاعلية. يختبر الحلول ويعدلها قبل تسليمها للمطورين، ويتابع التنفيذ بعد ذلك.",

    sourceTitle: "مصادر التعلم",
    sourceHelp: "مصادر تساعدك على فهم المجال ومتابعة الممارسات والأدوات المستخدمة في سوق العمل.",
    emptySource: "لا توجد مصادر متاحة حاليًا.",
    channelCount: "مصدر واحد",
    channelCountPlural: "مصادر",
    openLink: "فتح المصدر",

    dayTitle: "يوم عمل UI/UX Designer",
    dayIntro: "تعرف على طبيعة المهام اليومية والاختلاف بين مسؤوليات المستوى المبتدئ والمستوى المتقدم.",
    junior: "Junior",
    senior: "Senior",
    noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
    noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
    dayNumber: "المهمة",

    profileNote: "هذا التخصص يجمع بين UX Research وUI Design. في بعض الشركات يكون الدور موحدًا، وفي شركات أخرى يتم تقسيمه إلى UX Designer وUI Designer كوظيفتين منفصلتين.",
    tabList: "أقسام ملف التخصص",
    savingNote: "المحتوى مرجع للتعلم والتطبيق العملي."
  },

  en: {
    library: "Role Library",
    close: "Close",
    crumb: "Product & Design / UI and UX Design",
    level: "Professional Role",
    title: "UI/UX Designer",
    arabicTitle: "UI/UX Designer",
    intro: "Responsible for understanding user needs and designing effective digital experiences, then translating them into attractive, organized, and implementable interfaces.",

    overview: "Overview",
    visual: "Visual Sources",
    knowledge: "Knowledge",
    tools: "Tools",
    practice: "Practice",
    dayTab: "A Day in the Role",

    roleSummary: "What does a UI/UX Designer do?",
    roleSummaryText: "This role combines User Experience (UX) Design and User Interface (UI) Design. It starts with understanding users and their problems, then organizes content and user journeys, designs screens and interactions, and tests usability before handing the work over to the development team.",

    focus: "Core Responsibilities",
    focusItems: [
      "Research user needs and analyze their behavior and problems.",
      "Create User Flows and Information Architecture to organize the experience.",
      "Build Wireframes and Prototypes to validate ideas before development.",
      "Design consistent interfaces using Typography, Colors, Layout, and Components.",
      "Build Design Systems and reusable components.",
      "Conduct usability testing and improve designs based on findings.",
      "Consider Responsive Design, Accessibility, and RTL support.",
      "Hand off designs to developers and review implementation quality."
    ],

    organize: "How is the work organized?",
    organizeText: "The process starts with understanding project goals and users, followed by research and analysis. The designer defines the experience structure and task flows, then moves into interface design and interactive prototypes. Solutions are tested and refined before developer handoff, followed by implementation reviews.",

    sourceTitle: "Learning Sources",
    sourceHelp: "Resources for understanding the field and following the practices and tools used in the professional market.",
    emptySource: "No sources are currently available.",
    channelCount: "source",
    channelCountPlural: "sources",
    openLink: "Open Source",

    dayTitle: "A Day as a UI/UX Designer",
    dayIntro: "Explore the daily responsibilities and differences between junior and senior-level roles.",
    junior: "Junior",
    senior: "Senior",
    noDaysJunior: "No tasks are currently available for this level.",
    noDaysSenior: "No tasks are currently available for this level.",
    dayNumber: "Task",

    profileNote: "This role combines UX Research and UI Design. Some companies use a unified role, while others divide the responsibilities between UX Designer and UI Designer positions.",
    tabList: "Role Profile Sections",
    savingNote: "This content is a reference for learning and practical application."
  }
};

  /* =========================================================
 * 3. REGISTER PROFILE WITH CENTRAL ENGINE
 * تسجيل التخصص داخل المحرك المركزي
 * ======================================================= */

if (
  !window.RoleProfiles ||
  typeof window.RoleProfiles.register !== "function"
) {
  console.error(
    "[UI/UX Designer] RoleProfiles engine is not loaded. " +
    "Make sure role-profile.js loads before this file."
  );

  return;
}

const registered = window.RoleProfiles.register({
  id: "02-ui-ux-designer",
  ui: ui,
  data: data,
});

if (!registered) {
  console.error("[UI/UX Designer] Failed to register profile.");
  return;
}

console.info("[UI/UX Designer] Profile registered successfully.");
})();
