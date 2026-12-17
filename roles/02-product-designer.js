(() => {
  "use strict";

  /* =========================================================
   * 1. PRODUCT DESIGN DATA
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
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "محتوى عن Product Design Thinking وDesign Strategy وفهم القيمة التجارية للتصميم والتواصل مع أصحاب المصلحة.",
        },
        {
          id: "youtube-2",
          title: "Nielsen Norman Group",
          url: "https://www.youtube.com/@NNgroup",
          note: "شروحات متخصصة في UX Research وInteraction Design وUsability وطرق تقييم وتحسين المنتجات الرقمية.",
        },
        {
          id: "youtube-3",
          title: "Figma",
          url: "https://www.youtube.com/@Figma",
          note: "دروس عملية في تصميم المنتجات باستخدام Figma وPrototyping وDesign Systems والتعاون بين فرق التصميم.",
        },
        {
          id: "youtube-4",
          title: "DesignCourse",
          url: "https://www.youtube.com/@DesignCourse",
          note: "شروحات تطبيقية في UI Design وUX وResponsive Interfaces وتحويل الأفكار إلى واجهات رقمية.",
        },
        {
          id: "youtube-5",
          title: "Mizko",
          url: "https://www.youtube.com/@Mizko",
          note: "محتوى عملي عن Product Design وFigma وDesign Systems وPortfolio وتطوير مهارات المصمم.",
        },
        {
          id: "youtube-6",
          title: "AJ&Smart",
          url: "https://www.youtube.com/@AJandSmart",
          note: "ورش عمل ومناهج Design Sprint وProblem Solving وProduct Discovery والتعاون بين فرق المنتجات.",
        },
        {
          id: "youtube-7",
          title: "Femke",
          url: "https://www.youtube.com/@femkedesign",
          note: "محتوى عن العمل الفعلي داخل فرق Product Design، والتعاون مع Product Managers وEngineers وتطوير التصميمات.",
        },
      ],
      facebook: [],
      instagram: [
        {
          id: "instagram-1",
          title: "Figma",
          url: "https://www.instagram.com/figma/",
          note: "أمثلة مرئية وإعلانات وموارد متعلقة بأدوات تصميم المنتجات وواجهات المستخدم.",
        },
        {
          id: "instagram-2",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "محتوى بصري عن التفكير التصميمي والاستراتيجية الإبداعية وتقديم قيمة التصميم للأعمال.",
        },
        {
          id: "instagram-3",
          title: "Mobbin",
          url: "https://www.instagram.com/mobbin.design/",
          note: "أمثلة من واجهات وتدفقات استخدام منتجات رقمية حقيقية للاستلهام ودراسة أنماط التصميم.",
        },
      ],
      tiktok: [],
      communities: [
        {
          id: "community-1",
          title: "Figma Community",
          url: "https://www.figma.com/community",
          note: "مجتمع لمشاركة ملفات التصميم وUI Kits وDesign Systems وPrototypes والتعلم من أعمال المصممين.",
        },
        {
          id: "community-2",
          title: "Designer Hangout",
          url: "https://designerhangout.co/",
          note: "مجتمع مهني لمصممي UX والمنتجات الرقمية لتبادل الخبرات ومناقشة تحديات العمل.",
        },
        {
          id: "community-3",
          title: "UX Stack Exchange",
          url: "https://ux.stackexchange.com/",
          note: "مجتمع للأسئلة والنقاشات المتخصصة حول UX وProduct Design وقرارات التصميم وتجربة المستخدم.",
        },
        {
          id: "community-4",
          title: "ADPList",
          url: "https://adplist.org/",
          note: "منصة للتواصل مع مصممي منتجات وخبراء المجال والاستفادة من جلسات الإرشاد المهني ومراجعة الأعمال.",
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
        title: "Nielsen Norman Group – UX & Product Design",
        url: "https://www.nngroup.com/",
        note: "مرجع متخصص في UX Research وInteraction Design وUsability وInformation Architecture واتخاذ قرارات تصميم مبنية على الأدلة.",
      },
      {
        id: "knowledge-2",
        title: "Interaction Design Foundation",
        url: "https://www.interaction-design.org/",
        note: "دورات ومراجع في Human-Centered Design وInteraction Design وUser Research وDesign Thinking.",
      },
      {
        id: "knowledge-3",
        title: "Google – Material Design 3",
        url: "https://m3.material.io/",
        note: "مرجع لتصميم واجهات المنتجات الرقمية، وأنظمة الألوان والخطوط والمكونات والتفاعلات وإمكانية الوصول.",
      },
      {
        id: "knowledge-4",
        title: "Apple Human Interface Guidelines",
        url: "https://developer.apple.com/design/human-interface-guidelines/",
        note: "إرشادات تصميم المنتجات والتطبيقات على منصات Apple، مع مبادئ التنقل والتفاعل والمكونات وتجربة الاستخدام.",
      },
      {
        id: "knowledge-5",
        title: "Figma Learn",
        url: "https://help.figma.com/hc/en-us",
        note: "تعلم أدوات Figma وComponents وAuto Layout وVariables وPrototyping وDesign Systems والتعاون مع فرق العمل.",
      },
      {
        id: "knowledge-6",
        title: "Google UX Design Certificate",
        url: "https://grow.google/certificates/ux-design/",
        note: "مسار تعليمي يغطي مراحل التصميم من فهم المستخدم وتحديد المشكلة إلى Wireframes وPrototypes واختبار قابلية الاستخدام.",
      },
      {
        id: "knowledge-7",
        title: "IDEO Design Thinking",
        url: "https://designthinking.ideo.com/",
        note: "تعلم منهجيات Design Thinking وفهم احتياجات الناس وتوليد الأفكار واختبار الحلول وتحويلها إلى فرص تصميم.",
      },
      {
        id: "knowledge-8",
        title: "Baymard Institute",
        url: "https://baymard.com/",
        note: "أبحاث متخصصة في Ecommerce UX وسلوك المستخدمين وتحسين تجارب التسوق والبحث عن المنتجات والدفع والتحويل.",
      },
      {
        id: "knowledge-9",
        title: "Laws of UX",
        url: "https://lawsofux.com/",
        note: "مجموعة مبادئ نفسية وإدراكية تساعد Product Designer على فهم سلوك المستخدم وتطبيق مبادئ التصميم في القرارات اليومية.",
      },
      {
        id: "knowledge-10",
        title: "Smashing Magazine",
        url: "https://www.smashingmagazine.com/",
        note: "مقالات متخصصة في UX وUI وResponsive Design وAccessibility وDesign Systems والتعاون بين التصميم والتطوير.",
      },
      {
        id: "knowledge-11",
        title: "A List Apart",
        url: "https://alistapart.com/",
        note: "مقالات عن تصميم وتطوير تجارب الويب، وContent Strategy وAccessibility وDesign Systems والتصميم المتمحور حول المستخدم.",
      },
      {
        id: "knowledge-12",
        title: "W3C Web Accessibility Initiative",
        url: "https://www.w3.org/WAI/",
        note: "مرجع لمعايير Accessibility وWCAG وكيفية تصميم منتجات رقمية قابلة للاستخدام من مختلف فئات المستخدمين.",
      },
      {
        id: "knowledge-13",
        title: "Product Talk",
        url: "https://www.producttalk.org/",
        note: "محتوى عن Continuous Discovery وOpportunity Mapping وفرضيات المنتج واكتشاف احتياجات المستخدمين قبل بناء الحلول.",
      },
      {
        id: "knowledge-14",
        title: "Teresa Torres – Continuous Discovery",
        url: "https://www.producttalk.org/",
        note: "منهجيات تساعد فرق المنتجات على إجراء Discovery مستمر وربط احتياجات العملاء بفرص التحسين وقرارات التصميم.",
      },
      {
        id: "knowledge-15",
        title: "The Design of Everyday Things",
        url: "https://jnd.org/the-design-of-everyday-things-revised-and-expanded-edition/",
        note: "كتاب لفهم Human-Centered Design وMental Models وAffordances وFeedback وأسباب أخطاء الاستخدام.",
      },
      {
        id: "knowledge-16",
        title: "Refactoring UI",
        url: "https://www.refactoringui.com/",
        note: "مرجع عملي لتحسين جودة الواجهات من خلال Typography وSpacing وColor وVisual Hierarchy وبناء تصميمات أكثر اتساقًا.",
      },
      {
        id: "knowledge-17",
        title: "ProductPlan – Product Roadmap Guide",
        url: "https://www.productplan.com/learn/",
        note: "محتوى لفهم Product Roadmaps وأولويات المنتج وربط قرارات التصميم بأهداف المنتج وخطط التنفيذ.",
      },
      {
        id: "knowledge-18",
        title: "Web.dev",
        url: "https://web.dev/",
        note: "تعلم أساسيات جودة تجارب الويب مثل Performance وAccessibility وResponsive Design وCore Web Vitals، بما يساعد المصمم على مراعاة قيود التنفيذ.",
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
          title: "Hand-Drawn Interface Sketching",
          year: "قبل انتشار برامج التصميم",
          url: "",
          note: "رسم الأفكار الأولية للواجهات على الورق، وتحديد أماكن الأزرار والقوائم والمحتوى قبل الانتقال إلى التصميم الرقمي.",
        },
        {
          id: "before-2",
          title: "Paper Wireframing",
          year: "قبل انتشار برامج التصميم",
          url: "",
          note: "إنشاء مخططات ورقية منخفضة التفاصيل لتحديد هيكل الصفحات وترتيب العناصر ومسارات التنقل بين الشاشات.",
        },
        {
          id: "before-3",
          title: "Paper Prototyping",
          year: "قبل انتشار برامج التصميم",
          url: "",
          note: "استخدام أوراق تمثل شاشات المنتج، وتحريكها يدويًا لمحاكاة انتقال المستخدم بين الصفحات واختبار سهولة الاستخدام.",
        },
        {
          id: "before-4",
          title: "Physical Card Sorting",
          year: "قبل انتشار أدوات البحث الرقمية",
          url: "",
          note: "كتابة أسماء الصفحات والمحتويات على بطاقات ورقية، ثم مطالبة المستخدمين بتجميعها وترتيبها لفهم طريقة تصنيف المعلومات وبناء Information Architecture.",
        },
        {
          id: "before-5",
          title: "In-Person Usability Testing",
          year: "قبل انتشار أدوات الاختبار الرقمية",
          url: "",
          note: "مراقبة مستخدمين حقيقيين أثناء تنفيذ مهام محددة على المنتج، وتسجيل الأخطاء والتردد ونقاط الصعوبة يدويًا.",
        },
        {
          id: "before-6",
          title: "Customer Interviews",
          year: "قبل انتشار أدوات البحث الرقمية",
          url: "",
          note: "إجراء مقابلات مباشرة مع العملاء لفهم احتياجاتهم ومشكلاتهم ودوافعهم، واكتشاف الفرص التي يمكن أن يتحول إليها منتج أو Feature جديدة.",
        },
        {
          id: "before-7",
          title: "Focus Groups",
          year: "قبل انتشار أدوات البحث الرقمية",
          url: "",
          note: "تنظيم جلسات نقاش مع مجموعات من المستخدمين لفهم آرائهم وتوقعاتهم وردود أفعالهم تجاه أفكار المنتجات والحلول المقترحة.",
        },
        {
          id: "before-8",
          title: "Physical User Journey Mapping",
          year: "قبل انتشار أدوات التعاون الرقمية",
          url: "",
          note: "رسم مراحل تجربة المستخدم على لوحات ورقية، وتحديد احتياجاته ومشكلاته ونقاط الاحتكاك في كل مرحلة.",
        },
        {
          id: "before-9",
          title: "Manual Product Roadmapping",
          year: "قبل انتشار أدوات إدارة المنتجات",
          url: "",
          note: "تخطيط مراحل تطوير المنتج والميزات والأولويات والمواعيد باستخدام الجداول واللوحات الورقية، ومناقشة القرارات مع الفرق المعنية.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "إنشاء الرسومات المتجهة والأيقونات والرسوم التوضيحية والأصول البصرية المستخدمة داخل واجهات المنتجات الرقمية.",
        },
        {
          id: "software-2",
          title: "Adobe Photoshop",
          year: 1990,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور وتجهيز الأصول البصرية وتحسين الصور المستخدمة داخل واجهات المنتجات.",
        },
        {
          id: "software-3",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "متابعة Product Backlog وDesign Tasks وBugs، وتنظيم العمل بين Product Managers وDesigners وEngineering Teams.",
        },
        {
          id: "software-4",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل زيارات المواقع ومصادر اكتساب المستخدمين وسلوكهم وقياس التفاعلات والتحويلات. تطور المنتج لاحقًا إلى Google Analytics 4.",
        },
        {
          id: "software-5",
          title: "UserTesting",
          year: 2007,
          url: "https://www.usertesting.com/",
          note: "اختبار المنتجات مع مستخدمين حقيقيين وجمع تسجيلات الجلسات وردود الفعل حول تجربة الاستخدام.",
        },
        {
          id: "software-6",
          title: "Optimal Workshop",
          year: 2007,
          url: "https://www.optimalworkshop.com/",
          note: "تنفيذ Card Sorting وTree Testing واختبار Information Architecture وتنظيم المحتوى.",
        },
        {
          id: "software-7",
          title: "Mixpanel",
          year: 2009,
          url: "https://mixpanel.com/",
          note: "تحليل سلوك المستخدمين داخل المنتجات الرقمية وقياس تفاعلهم مع Features ومتابعة Conversion وRetention.",
        },
        {
          id: "software-8",
          title: "Sketch",
          year: 2010,
          url: "https://www.sketch.com/",
          note: "تصميم واجهات المنتجات الرقمية وإدارة Components وLibraries وإنشاء Prototypes على macOS.",
        },
        {
          id: "software-9",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "استكشاف الخطوط واختيار Typography مناسبة للواجهات مع دعم لغات متعددة.",
        },
        {
          id: "software-10",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "لوحات تعاونية لتخطيط Product Discovery وDesign Thinking وUser Journeys وBrainstorming وورش العمل.",
        },
        {
          id: "software-11",
          title: "Amplitude",
          year: 2012,
          url: "https://amplitude.com/",
          note: "Product Analytics لتحليل User Journeys وRetention وFunnels واكتشاف فرص تحسين المنتج وقياس أثر التغييرات.",
        },
        {
          id: "software-12",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "تنظيم بيانات أبحاث المستخدمين وProduct Feedback وFeature Requests، وبناء قواعد بيانات وجداول تعاونية لمتابعة العمل.",
        },
        {
          id: "software-13",
          title: "Lookback",
          year: 2013,
          url: "https://www.lookback.com/",
          note: "إجراء User Interviews وUsability Testing وتسجيل جلسات المستخدمين ومراقبة تفاعلهم مع المنتج.",
        },
        {
          id: "software-14",
          title: "Aha!",
          year: 2013,
          url: "https://www.aha.io/",
          note: "تخطيط Product Strategy وProduct Roadmaps وربط أهداف المنتج بالميزات والمبادرات وأولويات التطوير.",
        },
        {
          id: "software-15",
          title: "Webflow",
          year: 2013,
          url: "https://webflow.com/",
          note: "بناء ونشر مواقع تفاعلية دون كتابة الكود التقليدي بالكامل، واستخدامها لاختبار الأفكار وعرض نماذج المنتجات.",
        },
        {
          id: "software-16",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم سلوك المستخدم من خلال Heatmaps وSession Recordings وFeedback Surveys واكتشاف نقاط الاحتكاك داخل التجربة.",
        },
        {
          id: "software-17",
          title: "Productboard",
          year: 2014,
          url: "https://www.productboard.com/",
          note: "تنظيم Product Feedback وربط احتياجات المستخدمين بأولويات تطوير المنتج، وإدارة Feature Requests وProduct Roadmaps.",
        },
        {
          id: "software-18",
          title: "Framer",
          year: 2014,
          url: "https://www.framer.com/",
          note: "إنشاء نماذج ومواقع تفاعلية وتجربة الأفكار بصريًا، مع إمكانية نشر مواقع دون بناء نظام تطوير تقليدي كامل.",
        },
        {
          id: "software-19",
          title: "Zeplin",
          year: 2014,
          url: "https://zeplin.io/",
          note: "تسهيل Design Handoff من خلال مشاركة التصميمات والمواصفات والأصول والإرشادات مع المطورين.",
        },
        {
          id: "software-20",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "إنشاء واستكشاف Color Palettes واختيار مجموعات ألوان متناسقة للمنتجات الرقمية.",
        },
        {
          id: "software-21",
          title: "ProtoPie",
          year: 2015,
          url: "https://www.protopie.io/",
          note: "إنشاء Prototypes متقدمة تحاكي التفاعلات المعقدة وسلوك الواجهات، واختبار الأفكار قبل بدء التطوير.",
        },
        {
          id: "software-22",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "الأداة الأساسية لتصميم واجهات المنتجات الرقمية وإنشاء Components وAuto Layout وDesign Systems وPrototypes والتعاون مع فريق التصميم والتطوير.",
        },
        {
          id: "software-23",
          title: "Storybook",
          year: 2016,
          url: "https://storybook.js.org/",
          note: "استعراض وتوثيق UI Components بشكل مستقل، ومراجعة حالات المكونات والتعاون مع Frontend Developers.",
        },
        {
          id: "software-24",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق Design Decisions وProduct Requirements وResearch Findings وتنظيم ملفات ومراجع المشروع ومشاركة المعرفة.",
        },
        {
          id: "software-25",
          title: "Coda",
          year: 2017,
          url: "https://coda.io/",
          note: "إنشاء مستندات تفاعلية تجمع التوثيق والجداول وقواعد البيانات وسير العمل، لتنظيم Product Requirements وقرارات الفريق.",
        },
        {
          id: "software-26",
          title: "Dovetail",
          year: 2017,
          url: "https://dovetail.com/",
          note: "تحليل مقابلات المستخدمين وتنظيم الملاحظات واستخراج Research Insights وربط النتائج بقرارات التصميم والمنتج.",
        },
        {
          id: "software-27",
          title: "Zeroheight",
          year: 2017,
          url: "https://zeroheight.com/",
          note: "توثيق Design Systems وربط قواعد التصميم والمكونات والإرشادات بفرق التصميم والتطوير.",
        },
        {
          id: "software-28",
          title: "Stark",
          year: 2017,
          url: "https://www.getstark.co/",
          note: "فحص Accessibility داخل التصميمات، بما يشمل Color Contrast وقراءة الواجهات ومراجعة متطلبات الوصول.",
        },
        {
          id: "software-29",
          title: "LottieFiles",
          year: 2017,
          url: "https://lottiefiles.com/",
          note: "إنشاء واستكشاف Animations خفيفة وإضافتها إلى حالات التفاعل والتحميل والتوجيه داخل المنتجات.",
        },
        {
          id: "software-30",
          title: "Maze",
          year: 2018,
          url: "https://maze.co/",
          note: "اختبار Prototypes وإجراء Usability Testing وجمع ملاحظات المستخدمين وتحليل نتائج الاختبارات.",
        },
        {
          id: "software-31",
          title: "Mobbin",
          year: 2018,
          url: "https://mobbin.com/",
          note: "مكتبة مرجعية لواجهات وتدفقات استخدام تطبيقات ومواقع حقيقية، تساعد على دراسة أنماط التصميم وحلول المنتجات.",
        },
        {
          id: "software-32",
          title: "Linear",
          year: 2019,
          url: "https://linear.app/",
          note: "إدارة Issues وProduct Projects ومتابعة تنفيذ التصميمات والميزات والتعاون مع فرق التطوير.",
        },
        {
          id: "software-33",
          title: "Iconify",
          year: 2019,
          url: "https://iconify.design/",
          note: "البحث عن الأيقونات واستخدام مكتبات Icon Sets متنوعة داخل تصميمات المنتجات.",
        },
        {
          id: "software-34",
          title: "Microsoft Clarity",
          year: 2020,
          url: "https://clarity.microsoft.com/",
          note: "تحليل تفاعل المستخدمين مع المواقع من خلال Session Recordings وHeatmaps واكتشاف نقاط التعثر.",
        },
        {
          id: "software-35",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل استخدام المنتج من خلال Events وFunnels وEngagement وUser Behavior لفهم أداء التجربة وقياس نتائج التغييرات.",
        },
        {
          id: "software-36",
          title: "Penpot",
          year: 2021,
          url: "https://penpot.app/",
          note: "أداة مفتوحة المصدر لتصميم الواجهات وبناء Design Systems وPrototypes والتعاون بين المصممين والمطورين.",
        },
        {
          id: "software-37",
          title: "FigJam",
          year: 2021,
          url: "https://www.figma.com/figjam/",
          note: "تنظيم Design Workshops وBrainstorming وUser Flows وJourney Mapping وAffinity Mapping وProduct Discovery Sessions.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل Product Briefs وإنشاء User Personas وUser Stories واقتراح أسئلة المقابلات وتحليل نتائج الأبحاث وصياغة UX Copy وتوليد أفكار للميزات.",
        },
        {
          id: "ai-2",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مقابلات المستخدمين والمستندات الطويلة، وتجميع الملاحظات في Themes، وصياغة Research Findings وProduct Requirements وUX Content.",
        },
        {
          id: "ai-3",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المراجع والصور والمستندات، وتوليد أفكار لتدفقات الاستخدام وكتابة محتوى الواجهات وتلخيص نتائج البحث.",
        },
        {
          id: "ai-4",
          title: "Uizard Autodesigner",
          year: 2023,
          url: "https://uizard.io/",
          note: "توليد واجهات أولية متعددة الشاشات من وصف نصي أو أفكار مكتوبة، ثم تعديلها واستخدامها كنقطة بداية للـWireframes والـPrototypes.",
        },
        {
          id: "ai-5",
          title: "Relume AI",
          year: 2023,
          url: "https://www.relume.io/",
          note: "إنشاء Sitemaps وWireframes وهيكل صفحات المواقع من وصف المشروع، مع إمكانية نقل النتائج إلى Figma وWebflow.",
        },
        {
          id: "ai-6",
          title: "v0",
          year: 2023,
          url: "https://v0.app/",
          note: "توليد واجهات ومكونات وتطبيقات ويب من وصف نصي، وتحويل أفكار التصميم إلى نماذج قابلة للتجربة والتطوير.",
        },
        {
          id: "ai-7",
          title: "Figma AI",
          year: 2024,
          url: "https://www.figma.com/ai/",
          note: "استخدام ميزات الذكاء الاصطناعي داخل Figma لتسريع مهام التصميم، مثل توليد المحتوى وتعديل الصور وتنظيم Layers واستكشاف الأفكار.",
        },
        {
          id: "ai-8",
          title: "Bolt.new",
          year: 2024,
          url: "https://bolt.new/",
          note: "بناء نماذج تطبيقات ويب تفاعلية من وصف باللغة الطبيعية، وتجربة Product Concepts وتدفقات الاستخدام قبل الاستثمار في التطوير الكامل.",
        },
        {
          id: "ai-9",
          title: "Lovable",
          year: 2024,
          url: "https://lovable.dev/",
          note: "تحويل وصف فكرة المنتج إلى تطبيق ويب قابل للتجربة، مما يساعد Product Designer على اختبار الأفكار والتفاعل مع نموذج عملي بدل الاكتفاء بالتصميم الثابت.",
        },
        {
          id: "ai-10",
          title: "Figma Make",
          year: 2025,
          url: "https://www.figma.com/ai/",
          note: "تحويل الأفكار والتصميمات إلى تجارب تفاعلية قابلة للتجربة باستخدام أوامر نصية، واستكشاف سلوك المنتج قبل تسليمه للتطوير.",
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
        title: "Product Problem Discovery",
        note: "اختر منتجًا رقميًا وحدد مشكلة محتملة في تجربته. اجمع ملاحظات أولية عن المستخدمين، وافصل بين المشكلة الفعلية والأعراض التي تظهر أثناء الاستخدام.",
      },
      {
        id: "practice-2",
        title: "Product Design Brief",
        note: "أنشئ Design Brief يتضمن خلفية المشروع والمشكلة والجمهور المستهدف وأهداف المنتج والقيود والنتائج المتوقعة من التصميم.",
      },
      {
        id: "practice-3",
        title: "User Research Planning",
        note: "ضع خطة بحث لتحديد احتياجات المستخدمين، وحدد Research Questions والمنهجيات المناسبة مثل Interviews وSurveys وUsability Testing.",
      },
      {
        id: "practice-4",
        title: "User Interviews",
        note: "أجرِ مقابلات مع مستخدمين محتملين، واستخدم أسئلة مفتوحة لفهم أهدافهم وسلوكياتهم والمشكلات التي يواجهونها أثناء استخدام المنتجات المشابهة.",
      },
      {
        id: "practice-5",
        title: "Competitor Product Analysis",
        note: "حلل 3 منتجات منافسة من حيث Features وUser Flows وNavigation وVisual Design وUsability، واستخرج فرص التحسين والاختلاف.",
      },
      {
        id: "practice-6",
        title: "User Persona Development",
        note: "أنشئ User Personas اعتمادًا على بيانات بحثية، وحدد أهداف كل فئة واحتياجاتها وسلوكياتها والعقبات التي تواجهها.",
      },
      {
        id: "practice-7",
        title: "Jobs To Be Done",
        note: "استخدم JTBD Framework لفهم المهمة التي يحاول المستخدم إنجازها والنتيجة التي يريد الوصول إليها، بدل التركيز على الخصائص الديموغرافية فقط.",
      },
      {
        id: "practice-8",
        title: "User Journey Mapping",
        note: "ارسم رحلة المستخدم من بداية احتياجه حتى تحقيق هدفه، وحدد Touchpoints وPain Points وEmotions وفرص تحسين التجربة.",
      },
      {
        id: "practice-9",
        title: "Problem Statement",
        note: "حوّل نتائج البحث إلى Problem Statement واضحة تحدد المستخدم والاحتياج والمشكلة دون افتراض الحل مسبقًا.",
      },
      {
        id: "practice-10",
        title: "Opportunity Mapping",
        note: "استخدم Opportunity Mapping لربط احتياجات المستخدمين بالمشكلات والفرص، ثم حدد المجالات التي تستحق الاستثمار في التصميم.",
      },
      {
        id: "practice-11",
        title: "Feature Prioritization",
        note: "رتب Features المقترحة باستخدام RICE أو Impact vs Effort، ووازن بين قيمة المستخدم وتأثير الميزة وتكلفة تنفيذها.",
      },
      {
        id: "practice-12",
        title: "Information Architecture",
        note: "صمم Information Architecture لمنتج رقمي، ونظم الصفحات والأقسام والمحتوى بطريقة تساعد المستخدم على الوصول إلى ما يحتاج إليه.",
      },
      {
        id: "practice-13",
        title: "User Flow Design",
        note: "ارسم User Flows لعمليات مثل التسجيل والبحث والشراء واستعادة كلمة المرور، مع تضمين الحالات البديلة والأخطاء المحتملة.",
      },
      {
        id: "practice-14",
        title: "Task Flow Optimization",
        note: "حلل عدد الخطوات والتفاعلات المطلوبة لإتمام مهمة معينة، وابحث عن طرق لتقليل الاحتكاك دون حذف معلومات أو خطوات ضرورية.",
      },
      {
        id: "practice-15",
        title: "Low-Fidelity Wireframes",
        note: "أنشئ Low-Fidelity Wireframes للشاشات الأساسية، مع التركيز على هيكل المحتوى وترتيب العناصر ومسارات الاستخدام قبل التفاصيل البصرية.",
      },
      {
        id: "practice-16",
        title: "High-Fidelity UI Design",
        note: "حوّل Wireframes إلى واجهات تفصيلية باستخدام Typography وColors وSpacing وComponents وVisual Hierarchy متناسقة.",
      },
      {
        id: "practice-17",
        title: "Interactive Prototyping",
        note: "أنشئ Interactive Prototype في Figma يوضح التنقل والتفاعلات والحالات المختلفة، واجعله قابلًا للاختبار مع مستخدمين حقيقيين.",
      },
      {
        id: "practice-18",
        title: "Responsive Product Design",
        note: "صمم تجربة متجاوبة للمنتج على Mobile وTablet وDesktop، مع مراعاة اختلاف المساحات وأولويات المحتوى وأنماط التفاعل.",
      },
      {
        id: "practice-19",
        title: "Design System Creation",
        note: "أنشئ Design System يحتوي على Color Tokens وTypography وSpacing وComponents وUsage Guidelines لضمان اتساق الواجهات.",
      },
      {
        id: "practice-20",
        title: "Component Library Development",
        note: "صمم مكتبة Components قابلة لإعادة الاستخدام، وحدد Variants وProperties وStates مثل Default وHover وFocus وDisabled.",
      },
      {
        id: "practice-21",
        title: "Design Tokens",
        note: "أنشئ Design Tokens للألوان والخطوط والمسافات والحدود والظلال، ونظمها بطريقة تسهل صيانتها وتطبيقها عبر المنتج.",
      },
      {
        id: "practice-22",
        title: "UI States Design",
        note: "صمم حالات Empty State وLoading وError وSuccess وDisabled وNo Results، وتأكد أن كل حالة توضح للمستخدم ما يحدث والخطوة التالية.",
      },
      {
        id: "practice-23",
        title: "Microinteractions Design",
        note: "صمم Microinteractions للتأكيد على الإجراءات وإظهار Feedback وتوضيح التغييرات، مع الحفاظ على سرعة الاستخدام وعدم تشتيت المستخدم.",
      },
      {
        id: "practice-24",
        title: "Accessibility Audit",
        note: "راجع التصميم وفق WCAG، وافحص Color Contrast وKeyboard Navigation وFocus States وText Readability وScreen Reader Considerations.",
      },
      {
        id: "practice-25",
        title: "RTL Product Interface",
        note: "صمم واجهة عربية تدعم RTL، وراجع اتجاه النصوص والأيقونات والمحاذاة والتنقل والأرقام والنماذج، مع اختبار التبديل بين العربية والإنجليزية.",
      },
      {
        id: "practice-26",
        title: "Usability Testing",
        note: "جهز جلسات اختبار للمستخدمين باستخدام Prototype، وحدد Tasks وSuccess Criteria، ثم سجل الصعوبات والأخطاء وسلوك المستخدمين.",
      },
      {
        id: "practice-27",
        title: "A/B Testing Design Variants",
        note: "أنشئ نسختين من عنصر أو تدفق داخل المنتج، وحدد Hypothesis ومؤشر النجاح، ثم قارن النتائج لتقييم تأثير الاختلاف التصميمي.",
      },
      {
        id: "practice-28",
        title: "Product Analytics Review",
        note: "استخدم GA4 أو Amplitude لتحليل Funnels وConversion وRetention، وحدد الشاشات أو الخطوات التي تحتاج إلى دراسة تصميمية إضافية.",
      },
      {
        id: "practice-29",
        title: "Design Handoff",
        note: "جهز التصميمات للتسليم إلى Frontend Developers، ونظم Components وAssets وSpacing وResponsive Behavior والتفاعلات والحالات الخاصة.",
      },
      {
        id: "practice-30",
        title: "Design QA",
        note: "راجع التنفيذ الفعلي مقارنة بتصميم Figma، وافحص Layout وTypography وSpacing وInteractions وResponsive Behavior، وسجل الفروقات المطلوبة.",
      },
      {
        id: "practice-31",
        title: "Product Design Metrics",
        note: "حدد مؤشرات لقياس أثر التصميم مثل Task Success Rate وTime on Task وError Rate وConversion Rate وUser Satisfaction.",
      },
      {
        id: "practice-32",
        title: "Stakeholder Design Presentation",
        note: "جهز عرضًا يشرح المشكلة والبحث والبدائل التصميمية والقرار النهائي، واربط قرارات التصميم بأهداف المستخدم والمنتج والأعمال.",
      },
      {
        id: "practice-33",
        title: "Design Critique Session",
        note: "نظم جلسة Design Critique مع المصممين وفريق المنتج، واطلب Feedback محددًا حول قابلية الاستخدام والاتساق البصري وتحقيق أهداف المهمة.",
      },
      {
        id: "practice-34",
        title: "Design-to-Development Collaboration",
        note: "شارك في مناقشة التصميم مع المطورين، وراجع Technical Constraints وEdge Cases، وابحث عن حلول تحافظ على تجربة المستخدم ضمن إمكانيات التنفيذ.",
      },
      {
        id: "practice-35",
        title: "End-to-End Product Design Project",
        note: "نفذ مشروعًا متكاملًا يبدأ من Discovery وResearch، ثم Problem Definition وInformation Architecture وWireframes وUI Design وPrototyping وUsability Testing، وينتهي بـDeveloper Handoff وDesign QA.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unclear Product Requirements",
        note: "المشكلة: يستلم المصمم طلبًا مثل نحتاج Dashboard جديدة دون معرفة الهدف الحقيقي. الحل: يعقد جلسة مع Product Manager وأصحاب المصلحة لتحديد المشكلة والمستخدمين والنتيجة المطلوبة والقيود قبل البدء في التصميم.",
      },
      {
        id: "troubleshooting-2",
        title: "Designing Without User Research",
        note: "المشكلة: يبدأ التصميم اعتمادًا على افتراضات الفريق فقط. الحل: يحدد الأسئلة الحرجة ويجمع أدلة من Interviews أو Existing Analytics أو Usability Testing قبل تثبيت القرارات المهمة.",
      },
      {
        id: "troubleshooting-3",
        title: "Conflicting Stakeholder Feedback",
        note: "المشكلة: الإدارة تريد تصميمًا، والتسويق يريد آخر، والمطورون لديهم قيود مختلفة. الحل: يرجع إلى أهداف المنتج واحتياجات المستخدم والأدلة، ويعرض Trade-offs واضحة للوصول إلى قرار موحد.",
      },
      {
        id: "troubleshooting-4",
        title: "Too Many Features in One Screen",
        note: "المشكلة: تحتوي الشاشة على عناصر كثيرة بسبب طلب كل Stakeholder إضافة خصائص جديدة. الحل: يراجع Information Hierarchy وFeature Prioritization، ويفصل المهام الأساسية عن الثانوية ويستخدم Progressive Disclosure عند الحاجة.",
      },
      {
        id: "troubleshooting-5",
        title: "Poor User Flow",
        note: "المشكلة: المستخدم يحتاج إلى خطوات كثيرة أو يضيع بين الشاشات. الحل: يرسم Current User Flow ويحدد نقاط الاحتكاك، ثم يعيد تنظيم الخطوات ويختبر المسار البديل.",
      },
      {
        id: "troubleshooting-6",
        title: "High User Drop-off",
        note: "المشكلة: يترك المستخدمون عملية التسجيل أو الدفع قبل إكمالها. الحل: يحلل Funnel باستخدام Product Analytics، ويحدد خطوة الانسحاب، ثم يدرس أسبابها باختبارات الاستخدام والبيانات قبل اقتراح التغييرات.",
      },
      {
        id: "troubleshooting-7",
        title: "Low Conversion Rate",
        note: "المشكلة: عدد الزوار كبير لكن التحويل إلى تسجيل أو شراء منخفض. الحل: يفحص User Journey وValue Proposition وCTA وForm Friction والثقة ووضوح الأسعار، ويختبر الفرضيات بدل تغيير الواجهة عشوائيًا.",
      },
      {
        id: "troubleshooting-8",
        title: "Inconsistent UI Components",
        note: "المشكلة: الأزرار والحقول والألوان تختلف بين الشاشات. الحل: يبني أو يحدث Design System، ويوحد Components وDesign Tokens، ويحدد قواعد الاستخدام والمراجعة.",
      },
      {
        id: "troubleshooting-9",
        title: "Design System Adoption Problems",
        note: "المشكلة: فريق التصميم أو التطوير لا يستخدم المكتبة المشتركة. الحل: يراجع سهولة الوصول إلى Components وجودة التوثيق، ويعالج المكونات الناقصة، وينسق مع الفريق على آلية اعتماد واضحة.",
      },
      {
        id: "troubleshooting-10",
        title: "Responsive Layout Breakage",
        note: "المشكلة: التصميم يبدو جيدًا على Desktop لكنه يتكسر على Mobile. الحل: يراجع Breakpoints وContent Priority وFlexible Layouts، ويحدد سلوك المكونات عند تغير المساحة ويختبر الشاشات الفعلية.",
      },
      {
        id: "troubleshooting-11",
        title: "Accessibility Issues",
        note: "المشكلة: بعض المستخدمين لا يستطيعون قراءة المحتوى أو التفاعل مع الواجهة. الحل: يراجع Contrast وFocus States وKeyboard Navigation وSemantic Structure، ويطبق معايير WCAG المناسبة.",
      },
      {
        id: "troubleshooting-12",
        title: "Arabic RTL Layout Problems",
        note: "المشكلة: تتداخل الأيقونات والنصوص والأرقام عند تحويل الواجهة من LTR إلى RTL. الحل: يراجع Direction وText Alignment وBidirectional Content وIcon Behavior، ويختبر اللغتين على جميع المقاسات.",
      },
      {
        id: "troubleshooting-13",
        title: "Unclear Visual Hierarchy",
        note: "المشكلة: لا يستطيع المستخدم معرفة العنصر الأهم أو الإجراء الرئيسي. الحل: يعيد ترتيب Typography وContrast وSpacing وVisual Weight، ويختبر مدى وضوح المهمة الأساسية.",
      },
      {
        id: "troubleshooting-14",
        title: "Users Misunderstand Interface Elements",
        note: "المشكلة: المستخدمون لا يفهمون معنى الأيقونات أو الأزرار أو المصطلحات. الحل: يستخدم Labels واضحة وFamiliar Patterns وContextual Feedback، ثم يتحقق من الفهم باختبارات الاستخدام.",
      },
      {
        id: "troubleshooting-15",
        title: "Empty States Are Confusing",
        note: "المشكلة: تظهر شاشة فارغة دون تفسير أو توجيه. الحل: يصمم Empty State يوضح سبب عدم وجود البيانات ويقدم CTA مناسبًا أو إرشادات تساعد المستخدم على الخطوة التالية.",
      },
      {
        id: "troubleshooting-16",
        title: "Missing Error and Loading States",
        note: "المشكلة: التصميم يغطي الحالة الطبيعية فقط ولا يوضح ما يحدث عند فشل الطلب أو انتظار البيانات. الحل: يحدد جميع UI States مع المطورين ويصمم Loading وError وSuccess وRetry وEmpty States.",
      },
      {
        id: "troubleshooting-17",
        title: "Prototype Does Not Represent Real Behavior",
        note: "المشكلة: Prototype لا يعكس تدفق الاستخدام الفعلي أو يحتوي على تفاعلات ناقصة. الحل: يراجع User Flows والسيناريوهات الأساسية والبديلة، ويحدد نطاق النموذج قبل إجراء الاختبارات.",
      },
      {
        id: "troubleshooting-18",
        title: "Usability Testing Reveals Unexpected Problems",
        note: "المشكلة: يفشل المستخدمون في تنفيذ مهام كان الفريق يعتقد أنها واضحة. الحل: يوثق نقاط التعثر ويصنف شدتها وتكرارها، ويحدد السبب قبل تعديل الواجهة وإعادة الاختبار.",
      },
      {
        id: "troubleshooting-19",
        title: "Design Feedback Is Subjective",
        note: "المشكلة: يتلقى المصمم تعليقات مثل التصميم مش عاجبني أو محتاج يبقى أجمل. الحل: يطلب Feedback مرتبطًا بهدف محدد مثل وضوح المهمة أو سهولة الاستخدام أو الاتساق مع Design System، ويطلب أمثلة قابلة للنقاش.",
      },
      {
        id: "troubleshooting-20",
        title: "Scope Creep",
        note: "المشكلة: تتوسع متطلبات التصميم باستمرار أثناء التنفيذ. الحل: يرجع إلى Design Brief وScope المتفق عليه، ويوثق الطلبات الجديدة ويقيم أثرها على الوقت والأولوية والجودة مع Product Manager.",
      },
      {
        id: "troubleshooting-21",
        title: "Technical Constraints Conflict with Design",
        note: "المشكلة: يكتشف المطورون أن التصميم غير قابل للتنفيذ ضمن البنية أو الوقت المتاح. الحل: يناقش Technical Constraints مبكرًا، ويقترح بدائل تحافظ على القيمة الأساسية للتجربة وتوازن بين الجودة وتكلفة التنفيذ.",
      },
      {
        id: "troubleshooting-22",
        title: "Developer Handoff Gaps",
        note: "المشكلة: المطورون لا يعرفون تفاصيل التفاعلات أو المقاسات أو الحالات المختلفة. الحل: يجهز Handoff منظمًا يحتوي على Components وAssets وSpecifications وResponsive Rules وInteraction States.",
      },
      {
        id: "troubleshooting-23",
        title: "Implementation Differs from Design",
        note: "المشكلة: المنتج المطور لا يطابق التصميم المعتمد. الحل: ينفذ Design QA ويقارن الشاشات مع Figma، ويوثق Visual Bugs ويحدد أولويات الإصلاح ويتابعها مع المطورين.",
      },
      {
        id: "troubleshooting-24",
        title: "Performance-Affecting Design Decisions",
        note: "المشكلة: بعض المؤثرات أو الصور أو التفاعلات تسبب بطئًا في المنتج. الحل: يراجع حجم الأصول والأنيميشن والتفاعلات مع المطورين، ويبحث عن بدائل بصرية أخف دون الإضرار بالوضوح.",
      },
      {
        id: "troubleshooting-25",
        title: "Design Decisions Lack Evidence",
        note: "المشكلة: يعتمد الفريق على تفضيلات شخصية بدل بيانات المستخدمين. الحل: يوضح الفرضيات، ويجمع أدلة من Research أو Analytics أو Testing، ويفصل بين ما تم إثباته وما لا يزال يحتاج إلى تحقق.",
      },
      {
        id: "troubleshooting-26",
        title: "Conflicting Product Metrics",
        note: "المشكلة: تحسين Conversion يؤدي إلى تراجع مؤشر آخر مثل Retention أو User Satisfaction. الحل: يراجع تعريف المقاييس والـTrade-offs، ويوازن بين مؤشرات الأداء قصيرة وطويلة المدى بدل تحسين رقم واحد بمعزل عن بقية التجربة.",
      },
      {
        id: "troubleshooting-27",
        title: "A/B Test Results Are Inconclusive",
        note: "المشكلة: لا يظهر الاختبار فرقًا واضحًا بين التصميمين. الحل: يراجع Hypothesis وحجم العينة ومدة الاختبار وجودة البيانات، ويتجنب إعلان فائز دون أدلة كافية.",
      },
      {
        id: "troubleshooting-28",
        title: "Design Priorities Keep Changing",
        note: "المشكلة: تتغير أولويات العمل مع كل اجتماع أو طلب جديد. الحل: يتفق مع Product Manager على Prioritization Framework واضح، ويربط كل مهمة بأهداف المنتج وتأثيرها والجهد المطلوب.",
      },
      {
        id: "troubleshooting-29",
        title: "Design Debt Accumulation",
        note: "المشكلة: تتراكم اختلافات التصميم والحلول المؤقتة مع مرور الوقت. الحل: يوثق Design Debt ويحدد تأثيره على المستخدم وسرعة التطوير، ويقترح خطة تدريجية لمعالجة المكونات والتجارب القديمة.",
      },
      {
        id: "troubleshooting-30",
        title: "Product Design Has No Measurable Impact",
        note: "المشكلة: ينتهي المشروع دون معرفة ما إذا كان التصميم قد حسن تجربة المستخدم أو أداء المنتج. الحل: يحدد Success Metrics قبل الإطلاق، ويتابع النتائج بعد التنفيذ، ويقارنها بالوضع السابق ويستخلص فرص التحسين التالية.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Product Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Product Team Stand-up",
          url: "https://www.atlassian.com/agile/scrum/standups",
          note: "يبدأ اليوم باجتماع مع Product Manager وDesign Team وDevelopers لمراجعة ما تم إنجازه، والمهام الحالية، والعوائق التي قد تؤثر على تسليم التصميمات.",
        },
        {
          id: "junior-day-2",
          title: "Review Product Requirements",
          url: "https://www.atlassian.com/agile/project-management/user-stories",
          note: "يراجع User Stories وAcceptance Criteria وDesign Brief لفهم المطلوب، ويسأل عن الحالات غير الواضحة قبل البدء في رسم الشاشات.",
        },
        {
          id: "junior-day-3",
          title: "Explore Existing Product",
          url: "https://www.nngroup.com/articles/ia-vs-navigation/",
          note: "يتصفح المنتج الحالي ويفهم Navigation وUser Flows وUI Patterns، ويراجع المكونات المستخدمة حتى يحافظ على الاتساق مع التصميم الموجود.",
        },
        {
          id: "junior-day-4",
          title: "Research Review",
          url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
          note: "يراجع نتائج User Interviews وUsability Testing أو Research Reports السابقة، ويستخرج الملاحظات المرتبطة بالمهمة التي يعمل عليها.",
        },
        {
          id: "junior-day-5",
          title: "Competitor Reference Analysis",
          url: "https://www.nngroup.com/articles/competitive-usability-evaluations/",
          note: "يبحث عن حلول مشابهة في المنتجات المنافسة، ويحلل أنماط الواجهات والتفاعلات، ويجمع References تساعده على فهم البدائل الممكنة.",
        },
        {
          id: "junior-day-6",
          title: "User Flow Preparation",
          url: "https://www.figma.com/resource-library/user-flow/",
          note: "يرسم User Flow للمهمة المطلوبة مثل التسجيل أو البحث أو إتمام عملية شراء، ويعرض المسار على المصمم المسؤول للتأكد من اكتماله.",
        },
        {
          id: "junior-day-7",
          title: "Wireframe Creation",
          url: "https://www.figma.com/resource-library/what-is-wireframing/",
          note: "ينشئ Wireframes للشاشات المطلوبة باستخدام Figma، ويركز على توزيع المحتوى وترتيب العناصر وتسلسل الخطوات قبل إضافة التفاصيل البصرية.",
        },
        {
          id: "junior-day-8",
          title: "UI Screen Design",
          url: "https://www.figma.com/resource-library/ui-design/",
          note: "يحول Wireframes إلى واجهات UI باستخدام Design System المعتمد، ويراعي Typography وSpacing وColors وComponents والـResponsive Layout.",
        },
        {
          id: "junior-day-9",
          title: "Component and Design System Work",
          url: "https://help.figma.com/hc/en-us/categories/360002051613-Design",
          note: "يستخدم Components الموجودة ويحدث Variants أو Properties عند الحاجة، ويبلغ المسؤول عن Design System بأي مكون ناقص أو غير مناسب.",
        },
        {
          id: "junior-day-10",
          title: "Prototype Development",
          url: "https://help.figma.com/hc/en-us/articles/360040314193-Create-interactive-prototypes",
          note: "يربط الشاشات داخل Figma Prototype لتوضيح التنقل والتفاعلات الأساسية، ويجهز النموذج لمراجعته مع الفريق أو اختباره.",
        },
        {
          id: "junior-day-11",
          title: "Design Review and Feedback",
          url: "https://www.nngroup.com/articles/design-critiques/",
          note: "يعرض التصميم على Senior Product Designer أو Design Lead، ويستقبل الملاحظات حول Hierarchy وUsability وConsistency، ثم ينفذ التعديلات المتفق عليها.",
        },
        {
          id: "junior-day-12",
          title: "Developer Collaboration",
          url: "https://www.figma.com/dev-mode/",
          note: "يناقش التصميم مع Frontend Developers، ويوضح حالات المكونات والتفاعلات والأصول المطلوبة، ويتأكد من فهم تفاصيل التنفيذ.",
        },
        {
          id: "junior-day-13",
          title: "Design QA",
          url: "https://www.nngroup.com/articles/heuristic-evaluation/",
          note: "يراجع النسخة المطورة مقارنة بتصميم Figma، ويفحص Spacing وTypography وResponsive Behavior وInteractions، ويسجل الفروقات التي تحتاج إلى إصلاح.",
        },
        {
          id: "junior-day-14",
          title: "Task Documentation and Handoff",
          url: "https://www.atlassian.com/agile/project-management",
          note: "ينظم ملفات Figma ويسمي الشاشات والمكونات بوضوح، ويحدث حالة المهام في Jira أو Linear، ويرسل ملخصًا بما تم إنجازه وما يحتاج إلى متابعة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Product Strategy Alignment",
          url: "https://www.productplan.com/glossary/product-strategy/",
          note: "يبدأ بمراجعة أهداف المنتج مع Product Manager وProduct Lead، ويفهم مؤشرات الأداء والأولويات التجارية، ويحدد كيف يمكن للتصميم أن يساهم في تحقيقها.",
        },
        {
          id: "senior-day-2",
          title: "Product Discovery Workshop",
          url: "https://www.producttalk.org/opportunity-solution-tree/",
          note: "يقود جلسة Discovery مع Product Manager وUX Researcher وStakeholders لفهم المشكلة والفرص والقيود، وتحديد الأسئلة التي تحتاج إلى بحث قبل اعتماد الحل.",
        },
        {
          id: "senior-day-3",
          title: "Opportunity and Problem Framing",
          url: "https://www.nngroup.com/articles/problem-statements/",
          note: "يراجع Research Insights وCustomer Feedback وProduct Analytics، ويحدد فرص التحسين ويربطها باحتياجات المستخدم وأهداف المنتج.",
        },
        {
          id: "senior-day-4",
          title: "Design Direction Definition",
          url: "https://www.nngroup.com/articles/design-thinking/",
          note: "يحدد Design Direction للمشكلة، ويقارن بين الحلول الممكنة، ويعرض Trade-offs المتعلقة بالتجربة والتكلفة والوقت والجدوى التقنية.",
        },
        {
          id: "senior-day-5",
          title: "Cross-Functional Alignment",
          url: "https://www.atlassian.com/team-playbook",
          note: "ينسق مع Product Manager وEngineering Lead وUX Researcher وBusiness Stakeholders لضمان اتفاق الفريق على نطاق الحل وأولوياته ومعايير نجاحه.",
        },
        {
          id: "senior-day-6",
          title: "Complex User Flow Architecture",
          url: "https://www.nngroup.com/articles/task-flows/",
          note: "يراجع User Journeys وInformation Architecture للتدفقات المعقدة، ويحدد الحالات البديلة والأخطاء والاستثناءات التي قد تؤثر على تجربة المستخدم.",
        },
        {
          id: "senior-day-7",
          title: "High-Level Product Design",
          url: "https://www.nngroup.com/articles/ux-design-process/",
          note: "يقود تصميم الحلول الرئيسية والواجهات المعقدة، ويتأكد من اتساقها مع Product Vision وDesign Principles واحتياجات المستخدمين.",
        },
        {
          id: "senior-day-8",
          title: "Design System Governance",
          url: "https://www.designsystems.com/",
          note: "يشرف على تطور Design System، ويراجع جودة Components وDesign Tokens وDocumentation، وينسق مع Frontend Team بشأن اعتماد المكونات وتحديثها.",
        },
        {
          id: "senior-day-9",
          title: "Design Critique Leadership",
          url: "https://www.nngroup.com/articles/design-critiques/",
          note: "يقود جلسات Design Critique لمراجعة أعمال المصممين، ويقدم Feedback مرتبطًا بالأهداف والأدلة وقابلية الاستخدام، ويساعد الفريق على تحسين جودة قراراته.",
        },
        {
          id: "senior-day-10",
          title: "Usability and Design Validation",
          url: "https://www.nngroup.com/articles/usability-testing-101/",
          note: "يراجع خطط الاختبار مع UX Researcher، ويشارك في تحليل النتائج وتحديد مشكلات التجربة ذات التأثير الأكبر، ويقرر ما يحتاج إلى تعديل قبل الإطلاق.",
        },
        {
          id: "senior-day-11",
          title: "Product Metrics and Design Impact",
          url: "https://www.productplan.com/glossary/product-metrics/",
          note: "يتعاون مع Product Analyst لمراجعة Conversion وRetention وTask Success وFunnel Drop-off، ويحدد ما إذا كانت التغييرات التصميمية تحقق الأثر المطلوب.",
        },
        {
          id: "senior-day-12",
          title: "Technical Feasibility Review",
          url: "https://www.atlassian.com/agile/product-management/technical-debt",
          note: "يناقش الحلول التصميمية مع Engineering Lead، ويراجع Technical Constraints وPerformance وImplementation Complexity، ويوازن بين جودة التجربة وإمكانية التنفيذ.",
        },
        {
          id: "senior-day-13",
          title: "Design Roadmap and Prioritization",
          url: "https://www.productplan.com/glossary/product-roadmap/",
          note: "يشارك في ترتيب أولويات أعمال التصميم حسب User Impact وBusiness Value وEffort وDependencies، ويحدد ما يجب تنفيذه الآن وما يمكن تأجيله.",
        },
        {
          id: "senior-day-14",
          title: "Executive Design Presentation",
          url: "https://www.nngroup.com/articles/presenting-ux-work/",
          note: "يعرض قرارات التصميم والفرص والنتائج على الإدارة وأصحاب القرار، ويربط Design Rationale بأهداف المنتج والبيانات ومؤشرات النجاح.",
        },
        {
          id: "senior-day-15",
          title: "Mentoring Product Designers",
          url: "https://www.nngroup.com/articles/ux-career-advice/",
          note: "يراجع أعمال Junior وMid-Level Designers، ويوجههم في Problem Solving وResearch Interpretation وInteraction Design وVisual Quality، ويساعدهم على تطوير استقلاليتهم.",
        },
        {
          id: "senior-day-16",
          title: "Design Quality and Consistency Audit",
          url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
          note: "يراجع أجزاء مختلفة من المنتج للتأكد من اتساق الواجهات والتفاعلات والـResponsive Behavior وAccessibility، ويحدد Design Debt وخطة معالجته.",
        },
        {
          id: "senior-day-17",
          title: "Design-to-Development Delivery",
          url: "https://www.figma.com/dev-mode/",
          note: "يتابع Handoff للمشروعات الرئيسية، ويحسم الأسئلة التصميمية مع المطورين، ويراجع التنفيذ الفعلي ويضمن عدم فقدان القرارات الأساسية أثناء التطوير.",
        },
        {
          id: "senior-day-18",
          title: "Long-Term Product Experience Improvement",
          url: "https://www.nngroup.com/articles/ux-strategy/",
          note: "يراجع التغيرات في احتياجات المستخدمين وأداء المنتج، ويحدد فرص تطوير التجربة على المدى الطويل، ويقترح مبادرات تصميمية مرتبطة باتجاه المنتج ونموه.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Product Design Research",
          description:
            "استخدام AI لمساعدة Product Designer في فهم المستخدمين والسوق والمنافسين ومتطلبات المنتج، واكتشاف المشكلات والفرص قبل البدء في تصميم الحلول.",
          days: [
            {
              id: "ai-research-1",
              title: "AI-Assisted Product Requirements Analysis",
              url: "https://chatgpt.com/",
              note: "استخدام ChatGPT أو Claude لتحليل Product Requirements وUser Stories وAcceptance Criteria، واستخراج User Needs وBusiness Goals وFunctional Requirements والأسئلة غير الواضحة التي تحتاج إلى مناقشة مع Product Manager.",
            },
            {
              id: "ai-research-2",
              title: "AI-Assisted UX Research Synthesis",
              url: "https://www.dovetail.com/",
              note: "استخدام Dovetail AI لتنظيم وتحليل Interview Transcripts وResearch Notes وCustomer Feedback، واستخراج Themes وPatterns وUser Pain Points، مع مراجعة الاستنتاجات بالرجوع إلى الأدلة الأصلية.",
            },
            {
              id: "ai-research-3",
              title: "AI User Persona & Journey Research",
              url: "https://www.anthropic.com/claude",
              note: "استخدام Claude لتنظيم نتائج أبحاث المستخدمين وتحويلها إلى User Segments وPersona Drafts وJourney Maps، مع الاعتماد على بيانات بحث حقيقية وعدم اختراع خصائص أو احتياجات للمستخدمين.",
            },
            {
              id: "ai-research-4",
              title: "Competitor UX Research",
              url: "https://www.perplexity.ai/",
              note: "استخدام Perplexity للبحث عن تجارب المنتجات المنافسة ومراجعة Features وNavigation وOnboarding وPricing Flows، وتجميع المراجع والملاحظات التي تساعد في مقارنة الحلول دون نسخ تصميم المنافسين.",
            },
            {
              id: "ai-research-5",
              title: "AI-Assisted Design Inspiration Research",
              url: "https://www.figma.com/figjam/",
              note: "استخدام ChatGPT وFigJam لتنظيم Design References وResearch Findings وتصنيف الأفكار حسب User Problems وDesign Opportunities وInteraction Patterns، وتجهيز لوحة مرجعية تساعد الفريق في تحديد اتجاه التصميم.",
            },
            {
              id: "ai-research-6",
              title: "Product Opportunity Discovery",
              url: "https://www.producttalk.org/",
              note: "استخدام AI للمساعدة في ربط Customer Feedback وProduct Analytics وResearch Insights بالفرص المحتملة لتحسين المنتج، وصياغة Opportunity Statements وأسئلة بحث واختبار قبل اختيار الحل النهائي.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Product Design Analysis",
          description:
            "استخدام AI لتحليل تجربة المستخدم وتقييم User Flows وInformation Architecture وUI Decisions واكتشاف مشكلات الاستخدام وإمكانية الوصول قبل تسليم التصميم.",
          days: [
            {
              id: "ai-analysis-1",
              title: "AI-Assisted User Flow Analysis",
              url: "https://www.figma.com/figjam/",
              note: "استخدام AI لتنظيم خطوات User Flows وتحليل المسارات الأساسية والبديلة، واكتشاف الخطوات غير الضرورية ونقاط التعقيد والحالات التي قد تمنع المستخدم من إتمام المهمة.",
            },
            {
              id: "ai-analysis-2",
              title: "AI-Assisted Information Architecture Review",
              url: "https://www.nngroup.com/articles/information-architecture-ia/",
              note: "استخدام Claude أو ChatGPT لمراجعة Navigation Structure وContent Hierarchy وPage Relationships، واقتراح طرق بديلة لتنظيم المعلومات، ثم التحقق منها باستخدام Card Sorting أو Tree Testing عند الحاجة.",
            },
            {
              id: "ai-analysis-3",
              title: "AI-Assisted UX Heuristic Evaluation",
              url: "https://www.nngroup.com/articles/ten-usability-heuristics/",
              note: "تقديم Screenshots وUser Flows إلى AI لمساعدته في مراجعة Visibility of System Status وConsistency وError Prevention وUser Control، واستخراج مشكلات Usability المحتملة التي تحتاج إلى تقييم بشري.",
            },
            {
              id: "ai-analysis-4",
              title: "UI Accessibility Analysis",
              url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
              note: "استخدام AI وأدوات Accessibility Testing لفحص Color Contrast وTypography وForm Labels وKeyboard Navigation وInterface States، وتحديد المشكلات المحتملة وفق WCAG مع اختبار الواجهة بأدوات متخصصة.",
            },
            {
              id: "ai-analysis-5",
              title: "AI-Assisted Design Critique",
              url: "https://www.anthropic.com/claude",
              note: "عرض تصميمات Figma أو Screenshots على Claude للحصول على Design Critique يتعلق بالـVisual Hierarchy وSpacing وConsistency وInformation Clarity، ثم مقارنة الملاحظات بأهداف التصميم واحتياجات المستخدم.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyzing Product Design Impact",
              url: "https://amplitude.com/product-analytics",
              note: "استخدام AI للمساعدة في تفسير Product Analytics المرتبطة بالتصميم مثل Task Completion وConversion Rate وFunnel Drop-off وFeature Adoption، وربط نتائج الاستخدام بالتغييرات التي حدثت في تجربة المنتج دون افتراض أن التصميم وحده سبب التغير.",
            },
            {
              id: "ai-analysis-7",
              title: "AI-Assisted Design System Audit",
              url: "https://www.figma.com/",
              note: "استخدام AI لمراجعة Components وVariants وDesign Tokens واكتشاف الاختلافات المتكررة بين الشاشات، مثل اختلاف Button Styles أوSpacing أوTypography، وتجهيز قائمة بالمكونات التي تحتاج إلى توحيد.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Product Design Production",
          description:
            "استخدام AI لتسريع إنتاج مخرجات التصميم من User Flows وWireframes إلى UI Screens وPrototypes وDesign System Components، مع احتفاظ Product Designer بالتحكم في جودة الحل النهائي.",
          days: [
            {
              id: "ai-production-1",
              title: "AI-Assisted User Flow & Wireframe Generation",
              url: "https://www.figma.com/ai/",
              note: "استخدام Figma AI والـDesign Tools المتاحة للمساعدة في تحويل Product Requirements إلى أفكار أولية للشاشات وWireframes وتدفقات الاستخدام، ثم مراجعة Structure وContent Hierarchy قبل اعتمادها.",
            },
            {
              id: "ai-production-2",
              title: "Generating UI Design Concepts",
              url: "https://www.figma.com/make/",
              note: "استخدام Figma Make لتحويل وصف تجربة أو فكرة إلى نماذج تفاعلية أولية، واستكشاف Layouts وInteraction Concepts وScreen Variations، ثم استخدام النتائج كمدخل لتصميم المنتج الفعلي.",
            },
            {
              id: "ai-production-3",
              title: "AI-Assisted UI Screen Creation",
              url: "https://www.uizard.io/",
              note: "استخدام Uizard لتحويل Text Prompts أو Sketches أو Screenshots إلى UI Mockups قابلة للتعديل، وتجهيز بدائل أولية للشاشات قبل نقل الاتجاه المعتمد إلى Design System الخاص بالمنتج.",
            },
            {
              id: "ai-production-4",
              title: "AI-Assisted Interactive Prototyping",
              url: "https://www.figma.com/prototyping/",
              note: "استخدام Figma Prototyping وAI-assisted workflows لتجهيز نماذج تفاعلية توضح Navigation وInteractions وUser Flows، ثم مراجعة حالات Success وError وLoading وEmpty States قبل اختبار النموذج.",
            },
            {
              id: "ai-production-5",
              title: "AI-Assisted Design Asset Generation",
              url: "https://www.adobe.com/products/firefly.html",
              note: "استخدام Adobe Firefly لإنشاء أو تعديل الصور والرسوم البصرية المستخدمة في واجهات المنتج، مثل Illustrations وBackgrounds وVisual Assets، مع الالتزام بالهوية البصرية ومتطلبات الترخيص والاستخدام.",
            },
            {
              id: "ai-production-6",
              title: "Design System Component Development",
              url: "https://www.figma.com/",
              note: "استخدام AI Coding Assistants للمساعدة في تحويل Design Specifications إلى Component Ideas وVariant Structures وDesign Token Documentation، بالتعاون مع Frontend Developers لضمان توافق التصميم مع إمكانيات التنفيذ.",
            },
            {
              id: "ai-production-7",
              title: "AI-Assisted Design Documentation",
              url: "https://www.atlassian.com/software/confluence",
              note: "استخدام AI لتنظيم Design Decisions وComponent Guidelines وInteraction Rules وResponsive Behavior وEdge Cases في Documentation واضحة تسهل على المطورين تنفيذ التصميم.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Product Design Automation",
          description:
            "أتمتة المهام المتكررة في دورة التصميم مثل استقبال المتطلبات وتجهيز Design Tasks ومراجعة الملفات وتوثيق الملاحظات ومتابعة Design Handoff.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Product Design Task Creation",
              url: "https://n8n.io/",
              note: "إنشاء Workflow باستخدام n8n يستقبل Product Requirements أو Feature Requests من Jira أو Linear، ويستخدم AI لاستخراج Design Tasks وOpen Questions وDependencies، ثم يجهزها للمراجعة قبل إضافتها إلى Design Backlog.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Design Feedback Organization",
              url: "https://www.dovetail.com/",
              note: "ربط Research Feedback وUsability Findings بأداة تنظيم البيانات، واستخدام AI لتصنيف الملاحظات حسب Severity وUser Impact وFeature، ثم تجهيز قائمة بالأولويات التي تحتاج إلى مراجعة المصمم.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Design QA Checklists",
              url: "https://www.figma.com/",
              note: "استخدام Scripts وAI Assistants لتجهيز Design QA Checklists تشمل Typography وSpacing وComponents وResponsive States وAccessibility، ومراجعة العناصر المتكررة قبل تسليم التصميم للمطورين.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Design Handoff Documentation",
              url: "https://www.figma.com/dev-mode/",
              note: "استخدام Figma Dev Mode مع Automation Workflows لتجهيز معلومات المكونات والـAssets والـDesign Specifications، وإنشاء ملخصات للمطورين عند تحديث الشاشات أو المكونات.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Design Review Notifications",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يراقب تحديثات مهام التصميم في Jira أو Linear، ويرسل إشعارات للفريق عند جاهزية Prototype أو اكتمال Design Review أو وجود ملاحظات تحتاج إلى معالجة.",
            },
            {
              id: "ai-automation-6",
              title: "Automating Design System Documentation Updates",
              url: "https://www.storybook.js.org/",
              note: "ربط تحديثات Components وDesign Tokens بمستندات Design System وStorybook، واستخدام AI للمساعدة في كتابة Release Notes وComponent Documentation، مع مراجعة المطورين والمصممين قبل النشر.",
            },
          ],
        },

        appBuilder: {
          title: "AI Product Design App Builders",
          description:
            "استخدام منصات AI لبناء نماذج تفاعلية وتطبيقات أولية وتجارب قابلة للاختبار، حتى يستطيع Product Designer تحويل الأفكار وUser Flows إلى نماذج عملية يمكن مناقشتها مع المستخدمين والفريق.",
          days: [
            {
              id: "ai-app-1",
              title: "Building Interactive Product Prototypes",
              url: "https://www.figma.com/make/",
              note: "استخدام Figma Make لإنشاء نماذج تفاعلية من وصف المنتج أو التصميم، وتجربة Navigation وInteractions وScreen States قبل الدخول في مرحلة التطوير الفعلي.",
            },
            {
              id: "ai-app-2",
              title: "Building Functional Product Prototypes",
              url: "https://lovable.dev/",
              note: "استخدام Lovable لتحويل Product Concept وUser Flow إلى Web Application Prototype يحتوي على شاشات وتفاعلات وواجهات حقيقية، ويمكن ربطه بـBackend أو Supabase لاختبار سيناريوهات أكثر واقعية.",
            },
            {
              id: "ai-app-3",
              title: "Building UI Prototypes from Design Prompts",
              url: "https://v0.app/",
              note: "استخدام v0 لتوليد واجهات React من وصف تجربة المستخدم أو Screenshots أو Design References، واستكشاف Layout Alternatives وResponsive Interfaces، ثم مراجعة الكود والـInteractions مع فريق التطوير.",
            },
            {
              id: "ai-app-4",
              title: "Building No-Code Product Experiences",
              url: "https://www.framer.com/ai/",
              note: "استخدام Framer AI لبناء تجارب Web تفاعلية وصفحات ومنتجات أولية بسرعة، واختبار Content Structure وNavigation وResponsive Behavior قبل اعتماد اتجاه التجربة.",
            },
            {
              id: "ai-app-5",
              title: "Building AI-Powered Product Research Tools",
              url: "https://replit.com/ai",
              note: "استخدام Replit Agent لبناء أدوات داخلية تساعد في جمع نتائج User Research وتصنيف Feedback وتحليل Survey Responses وعرض Insights في واجهة تفاعلية، مع ربطها بمصادر بيانات حقيقية.",
            },
            {
              id: "ai-app-6",
              title: "Building Design System Documentation Apps",
              url: "https://www.builder.io/",
              note: "استخدام Builder.io وأدوات AI Coding لبناء واجهات توثيق وعرض للمكونات والصفحات، وربط Design Tokens وComponent Examples بمراجع يمكن لفريق التصميم والتطوير الرجوع إليها.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Product Designer Agent",
          description:
            "وكيل ذكاء اصطناعي يمتلك صلاحيات محددة للوصول إلى Product Requirements وResearch Documents وFigma وDesign Tools وDevelopment Environments، وينفذ مهام تصميم متعددة الخطوات من تحليل المشكلة إلى تجهيز Prototype وDocumentation، مع مراجعة Product Designer للقرارات الإبداعية وتجربة المستخدم.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Autonomous Product Requirements Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يقرأ الوكيل Product Briefs وUser Stories وAcceptance Criteria من المصادر المتصلة، ويستخرج User Needs وFunctional Requirements وEdge Cases وOpen Questions، ثم يجهز Design Task Breakdown للمراجعة.",
            },
            {
              id: "ai-agent-single-2",
              title: "Autonomous UX Research Synthesis",
              url: "https://www.dovetail.com/",
              note: "يحلل الوكيل Research Transcripts وCustomer Feedback وUsability Findings باستخدام الأدوات المتاحة، ويصنف الملاحظات ويستخرج Patterns وPain Points ويربط كل Insight بالمصدر الذي يدعمه.",
            },
            {
              id: "ai-agent-single-3",
              title: "Autonomous User Flow Generation",
              url: "https://www.figma.com/",
              note: "يحول الوكيل المتطلبات إلى User Flow Draft يوضح Main Path وAlternative Paths وError States وSuccess States، ويمكنه تجهيز Diagram باستخدام أدوات الرسم المتصلة به قبل مراجعته من Product Designer.",
            },
            {
              id: "ai-agent-single-4",
              title: "Autonomous UI Prototype Creation",
              url: "https://www.figma.com/make/",
              note: "يستخدم الوكيل أدوات Figma Make أو واجهات Prototype Builders المتصلة به لتحويل Design Brief إلى نموذج أولي قابل للتفاعل، ويجهز أكثر من Layout Option وفق Design Constraints محددة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Design System Component Assistance",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أو Claude Code للوصول إلى Design System Codebase أو ملفات Tokens وComponent Documentation، ويقترح Components وVariants أو تحديثات متوافقة مع النظام الحالي، مع عدم تعديل المكونات المشتركة أو نشرها دون مراجعة.",
            },
            {
              id: "ai-agent-single-6",
              title: "Autonomous Design QA Review",
              url: "https://playwright.dev/",
              note: "يستخدم الوكيل Playwright لفتح النسخة المطورة ومقارنة سلوك الشاشات بالـExpected User Flows، والتحقق من Navigation وResponsive Behavior وForm States وInteractions، وتجهيز قائمة بالمشكلات التي تحتاج إلى فحص بصري وبشري.",
            },
            {
              id: "ai-agent-single-7",
              title: "Design Handoff & Documentation Execution",
              url: "https://www.figma.com/dev-mode/",
              note: "يجمع الوكيل Design Specifications وComponent References وInteraction Details وEdge Cases، ثم يجهز Handoff Documentation وTask Updates في الأدوات المتصلة به، ويطلب اعتماد المصمم قبل اعتبار المهمة مكتملة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Product Design System",
          description:
            "منظومة متعددة الوكلاء تتعاون لتنفيذ دورة Product Design. يجمع Research Agent أدلة المستخدمين، ويحولها Analysis Agent إلى متطلبات وفرص تصميم، وينفذ Execution Agent النماذج والمخرجات، بينما يراجع Supervisor Agent الجودة والاتساق مع أهداف المنتج.",
          agents: {
            researchAgent: {
              title: "Product Design Research Agent",
              description:
                "مسؤول عن جمع وتحليل المعلومات المتعلقة بالمستخدمين والمنتج والمنافسين، وتحويلها إلى Research Findings موثقة.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "User Research Data Collection",
                  url: "https://www.dovetail.com/",
                  note: "يجمع Research Notes وInterview Transcripts وSurvey Responses وCustomer Feedback من المصادر المتصلة، ويرتبها حسب Feature وUser Segment وResearch Question.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Competitor Experience Research",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات موثقة عن تجارب المنافسين وFeatures وNavigation وOnboarding وInteraction Patterns، ويربط الملاحظات بالمصادر حتى يمكن مراجعتها.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "User Needs & Pain Points Discovery",
                  url: "https://www.anthropic.com/claude",
                  note: "يحلل بيانات البحث لاستخراج User Needs وPain Points وBehavior Patterns، ويجهز Evidence-backed Insights وResearch Questions إضافية للفريق.",
                },
              ],
            },

            analysisAgent: {
              title: "Product Design Analysis Agent",
              description:
                "مسؤول عن تحويل Research Findings ومتطلبات المنتج إلى Problem Statements وDesign Opportunities وUser Flows ومعايير تقييم الحلول.",
              days: [
                {
                  id: "ai-agent-analysis-1",
                  title: "Problem Framing & Opportunity Analysis",
                  url: "https://www.producttalk.org/",
                  note: "يراجع نتائج البحث وProduct Requirements ويحدد المشكلة الأساسية والفرص المحتملة، ويربط كل Opportunity باحتياجات المستخدم والأهداف التجارية.",
                },
                {
                  id: "ai-agent-analysis-2",
                  title: "User Flow & Journey Analysis",
                  url: "https://www.figma.com/figjam/",
                  note: "يحلل User Journeys وTask Flows ويحدد الخطوات الأساسية والبديلة ونقاط التعقيد والحالات الاستثنائية، ثم يجهز Flow Draft قابلًا للمراجعة.",
                },
                {
                  id: "ai-agent-analysis-3",
                  title: "UX & Accessibility Evaluation",
                  url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
                  note: "يراجع الحلول المقترحة وفق Usability Heuristics وAccessibility Requirements، ويحدد مشكلات Contrast وNavigation وContent Clarity وInteraction States التي تحتاج إلى معالجة.",
                },
                {
                  id: "ai-agent-analysis-4",
                  title: "Product Design Success Criteria",
                  url: "https://amplitude.com/product-analytics",
                  note: "يربط الحل التصميمي بمؤشرات قابلة للقياس مثل Task Success وConversion وFeature Adoption وUser Engagement، ويحدد ما يجب مراقبته بعد إطلاق التغيير.",
                },
              ],
            },

            executionAgent: {
              title: "Product Design Execution Agent",
              description:
                "مسؤول عن تنفيذ مخرجات التصميم الأولية والنماذج التفاعلية والتوثيق ومهام Design QA باستخدام أدوات التصميم والتطوير المتصلة به.",
              days: [
                {
                  id: "ai-agent-execution-1",
                  title: "UI Wireframe & Prototype Execution",
                  url: "https://www.figma.com/make/",
                  note: "يحول User Flows وDesign Requirements إلى Wireframes وPrototype Drafts باستخدام Figma Make أو أدوات التصميم المتصلة، مع الحفاظ على Design Constraints المحددة للمشروع.",
                },
                {
                  id: "ai-agent-execution-2",
                  title: "Design System Component Preparation",
                  url: "https://www.cursor.com/",
                  note: "يستخدم Coding Agent للمساعدة في إعداد Component Specifications وDesign Tokens وVariant Documentation، أو تجهيز تعديلات على Component Codebase عندما تكون صلاحيات الوصول متاحة.",
                },
                {
                  id: "ai-agent-execution-3",
                  title: "Interactive Prototype Development",
                  url: "https://lovable.dev/",
                  note: "ينفذ Prototype تفاعليًا يوضح تجربة الاستخدام والـNavigation والـInteractions باستخدام Lovable أو أدوات بناء التطبيقات، مع توضيح الأجزاء التي تستخدم Mock Data والأجزاء المتصلة ببيانات حقيقية.",
                },
                {
                  id: "ai-agent-execution-4",
                  title: "Design QA & Handoff Preparation",
                  url: "https://playwright.dev/",
                  note: "يفحص User Flows والـResponsive States والتفاعلات الأساسية في النسخة المطورة باستخدام أدوات الاختبار المتاحة، ثم يجهز Bug List وDesign Handoff Notes للمراجعة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Product Design Supervisor Agent",
              description:
                "يدير التعاون بين الوكلاء ويتأكد من أن مخرجات البحث والتحليل والتنفيذ متوافقة مع Product Requirements وDesign System وUser Needs، ويرفع القرارات التي تتطلب حكمًا بشريًا إلى Product Designer.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Product Design Workflow Orchestration",
                  url: "https://www.langchain.com/langgraph",
                  note: "يقسم Product Design Task إلى مراحل Research وAnalysis وExecution، ويوزع المهام على الوكلاء ويتابع الاعتماد بين المخرجات حتى لا يبدأ التنفيذ قبل اكتمال المتطلبات الأساسية.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Research & Design Evidence Verification",
                  url: "https://www.anthropic.com/claude",
                  note: "يتحقق من أن Design Decisions مبنية على Research Findings وProduct Requirements حقيقية، ويراجع الروابط والأدلة ويحدد أي استنتاج غير مدعوم بمعلومات كافية.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Design System Consistency Review",
                  url: "https://www.figma.com/",
                  note: "يقارن المخرجات مع Design System المعتمد ويفحص استخدام Components وVariants وTypography وSpacing وColor Tokens، ويرصد أي اختلافات تحتاج إلى اعتماد المصمم المسؤول.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Prototype & Usability Quality Review",
                  url: "https://playwright.dev/",
                  note: "يجمع نتائج اختبار Prototype وDesign QA، ويتأكد من تغطية Main Flows وError States وEmpty States وResponsive Behavior، ويعيد المهام إلى Execution Agent عند وجود مشكلات.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Product Design Decision Brief",
                  url: "https://www.gamma.app/",
                  note: "يجمع Research Insights وDesign Alternatives وTrade-offs وPrototype Results وSuccess Metrics في ملخص واضح يعرض المشكلة والحل المقترح والأدلة والمخاطر والأسئلة التي تحتاج إلى قرار من Product Designer وProduct Manager.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Product Designer
     * ----------------------------------------------------- */

    skills: [
      "Product Design",
      "Product Thinking",
      "Product Discovery",
      "Product Strategy Alignment",
      "User-Centered Design",
      "Human-Centered Design",
      "Design Thinking",
      "Problem Discovery",
      "Problem Framing",
      "Opportunity Mapping",
      "Jobs To Be Done",
      "User Research",
      "User Interviews",
      "User Personas",
      "User Journey Mapping",
      "Empathy Mapping",
      "Customer Needs Analysis",
      "Competitive Analysis",
      "UX Research Interpretation",
      "Information Architecture",
      "User Flows",
      "Task Flows",
      "Wireframing",
      "Low-Fidelity Prototyping",
      "High-Fidelity Prototyping",
      "Interaction Design",
      "UI Design",
      "Visual Hierarchy",
      "Typography",
      "Color Theory",
      "Layout and Grid Systems",
      "Spacing and Alignment",
      "Responsive Design",
      "Mobile-First Design",
      "Design Systems",
      "Component Libraries",
      "Design Tokens",
      "Component Variants",
      "Microinteractions",
      "UI States Design",
      "Empty State Design",
      "Accessibility and WCAG",
      "RTL Interface Design",
      "Usability Testing",
      "Heuristic Evaluation",
      "A/B Testing",
      "Design Validation",
      "Product Analytics",
      "Conversion Optimization",
      "User Behavior Analysis",
      "Design Metrics",
      "Task Success Rate Analysis",
      "Figma",
      "FigJam",
      "Miro",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Framer",
      "Sketch",
      "Penpot",
      "Maze",
      "Dovetail",
      "UserTesting",
      "Hotjar",
      "Microsoft Clarity",
      "Google Analytics 4",
      "Amplitude",
      "Mixpanel",
      "Storybook",
      "Zeroheight",
      "Stark",
      "Mobbin",
      "Notion",
      "Jira",
      "Linear",
      "Design Handoff",
      "Developer Collaboration",
      "Design QA",
      "Technical Feasibility Assessment",
      "Design Critique",
      "Stakeholder Management",
      "Cross-Functional Collaboration",
      "Product Prioritization",
      "Impact vs Effort Analysis",
      "RICE Prioritization",
      "Design Documentation",
      "Presentation Skills",
      "Critical Thinking",
      "Analytical Thinking",
      "Problem Solving",
      "Communication",
      "Creative Thinking",
      "Attention to Detail",
      "Time Management",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Product Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المنتج والتصميم / تصميم المنتجات",
      level: "التخصص المهني",
      title: "Product Designer",
      arabicTitle: "مصمم المنتجات الرقمية",
      intro:
        "مسؤول عن تحويل احتياجات المستخدمين ومشكلات الأعمال إلى منتجات رقمية سهلة الاستخدام وذات قيمة، من خلال المشاركة في اكتشاف المشكلة وتخطيط الحل وتصميم التجربة والواجهات واختبارها ومتابعة تنفيذها.",

      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ماذا يفعل Product Designer؟",
      roleSummaryText:
        "يعمل Product Designer على دورة تصميم المنتج من فهم المشكلة واحتياجات المستخدمين إلى بناء الحل والتحقق من فعاليته. يجمع بين UX Research وUX Design وUI Design وInteraction Design، ويتعاون مع Product Managers والمطورين وأصحاب المصلحة لضمان أن المنتج يحل مشكلة حقيقية، ويقدم تجربة جيدة، ويدعم أهداف العمل.",

      focus: "المسؤوليات الأساسية",
      focusItems: [
        "فهم مشكلات المستخدمين واحتياجاتهم وأهداف المنتج والأعمال.",
        "المشاركة في Product Discovery وتحليل الفرص وتحديد المشكلات التي تستحق الحل.",
        "تحليل المنافسين والمنتجات المشابهة واكتشاف فرص التميز والتحسين.",
        "تصميم User Journeys وInformation Architecture وUser Flows.",
        "إنشاء Wireframes وPrototypes لتحويل الأفكار إلى حلول قابلة للاختبار.",
        "تصميم واجهات UI متناسقة وسهلة الاستخدام ومتجاوبة مع مختلف الأجهزة.",
        "بناء Design Systems وReusable Components للحفاظ على جودة واتساق المنتج.",
        "اختبار التصميمات مع المستخدمين وتحسينها بناءً على نتائج البحث والبيانات.",
        "التعاون مع Product Managers وUX Researchers وDevelopers في قرارات المنتج.",
        "تجهيز Design Handoff ومراجعة التنفيذ من خلال Design QA.",
        "متابعة تأثير التصميم على مؤشرات المنتج وتجربة المستخدم.",
      ],

      organize: "كيف ينظم عمله؟",
      organizeText:
        "يبدأ بفهم أهداف المنتج والمشكلة التي يحاول حلها، ثم يشارك في البحث وتحليل احتياجات المستخدمين والفرص المتاحة. بعد ذلك يحدد بنية الحل وتدفقات الاستخدام، وينشئ Wireframes وواجهات تفاعلية، ثم يختبرها ويحسنها. يتعاون مع المطورين أثناء التنفيذ، ويراجع جودة المنتج النهائي ويتابع أثر التصميم على مؤشرات الأداء.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "مصادر تساعدك على فهم Product Design ومتابعة منهجيات التصميم والأدوات والممارسات المستخدمة في سوق العمل.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم عمل Product Designer",
      dayIntro:
        "تعرف على المهام اليومية والاختلاف بين مسؤوليات المصمم المبتدئ والمصمم صاحب الخبرة.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "المهمة",

      profileNote:
        "Product Designer لا يقتصر دوره على تصميم واجهات UI؛ بل يشارك في فهم المشكلة واكتشاف الفرص وتصميم تجربة المنتج والتحقق من نجاح الحل. يتعاون بشكل مستمر مع Product Manager وUX Researcher وEngineering Team، وقد تختلف حدود المسؤوليات حسب حجم الشركة وهيكل فريق المنتج.",
      tabList: "أقسام ملف التخصص",
      savingNote: "المحتوى مرجع للتعلم والتطبيق العملي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Product & Design / Product Design",
      level: "Professional Role",
      title: "Product Designer",
      arabicTitle: "Digital Product Designer",
      intro:
        "Responsible for transforming user needs and business problems into valuable, easy-to-use digital products through problem discovery, solution planning, experience and interface design, validation, and implementation follow-up.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "What does a Product Designer do?",
      roleSummaryText:
        "A Product Designer works across the product design lifecycle, from understanding problems and user needs to creating solutions and validating their effectiveness. The role combines UX Research, UX Design, UI Design, and Interaction Design, collaborating with Product Managers, developers, and stakeholders to ensure the product solves real problems, delivers a good experience, and supports business goals.",

      focus: "Core Responsibilities",
      focusItems: [
        "Understand user problems, needs, product goals, and business objectives.",
        "Participate in Product Discovery, opportunity analysis, and problem definition.",
        "Analyze competitors and similar products to identify opportunities for differentiation and improvement.",
        "Design User Journeys, Information Architecture, and User Flows.",
        "Create Wireframes and Prototypes to turn ideas into testable solutions.",
        "Design consistent, usable, and responsive UI across different devices.",
        "Build Design Systems and reusable components to maintain product quality and consistency.",
        "Test designs with users and improve them based on research findings and data.",
        "Collaborate with Product Managers, UX Researchers, and Developers on product decisions.",
        "Prepare Design Handoff and review implementation through Design QA.",
        "Track the impact of design on product metrics and user experience.",
      ],

      organize: "How is the work organized?",
      organizeText:
        "The process begins with understanding product goals and the problem being solved, followed by research, user needs analysis, and opportunity discovery. The designer then defines the solution structure and user flows, creates wireframes and interactive interfaces, and validates them through testing. They collaborate with developers during implementation, review the final product, and monitor the impact of design on performance metrics.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Resources for understanding Product Design and following professional design methodologies, tools, and practices.",
      emptySource: "No sources are currently available.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day as a Product Designer",
      dayIntro:
        "Explore daily responsibilities and the differences between junior and experienced product designers.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Task",

      profileNote:
        "A Product Designer does more than create UI screens. The role includes understanding problems, discovering opportunities, designing product experiences, and validating solutions. Product Designers work closely with Product Managers, UX Researchers, and Engineering Teams, while exact responsibilities vary by company size and product team structure.",
      tabList: "Role Profile Sections",
      savingNote:
        "This content is a reference for learning and practical application.",
    },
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
      "[Product Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-product-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Product Designer] Failed to register profile.");
    return;
  }

  console.info("[Product Designer] Profile registered successfully.");
})();
