(() => {
  "use strict";

  /* =========================================================
   * 1. UI DESIGN DATA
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
          title: "Figma",
          url: "https://www.youtube.com/@Figma",
          note: "شروحات Figma، تصميم الواجهات، Components، Auto Layout، Prototyping، وDesign Systems.",
        },
        {
          id: "youtube-2",
          title: "DesignCourse",
          url: "https://www.youtube.com/@DesignCourse",
          note: "تعلم تصميم واجهات المواقع والتطبيقات، مبادئ UI، التكوين البصري، وتطبيق التصميم على مشاريع حقيقية.",
        },
        {
          id: "youtube-3",
          title: "Mizko",
          url: "https://www.youtube.com/@Mizko",
          note: "محتوى متخصص في UI Design وUX Design وFigma وبناء Portfolio احترافي لمصممي المنتجات الرقمية.",
        },
        {
          id: "youtube-4",
          title: "Flux Academy",
          url: "https://www.youtube.com/@FluxAcademy",
          note: "تصميم مواقع الويب، Web Design، Typography، Layouts، واستخدام Figma في بناء واجهات احترافية.",
        },
        {
          id: "youtube-5",
          title: "Jesse Showalter",
          url: "https://www.youtube.com/@JesseShowalter",
          note: "شروحات عملية عن تصميم الواجهات، Figma، Design Systems، وتحويل الأفكار إلى تصاميم رقمية.",
        },
        {
          id: "youtube-6",
          title: "Bring Your Own Laptop",
          url: "https://www.youtube.com/@BringYourOwnLaptop",
          note: "دروس تطبيقية في أدوات التصميم مثل Figma وAdobe، وتنفيذ واجهات ومشاريع تصميمية.",
        },
        {
          id: "youtube-7",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "تطوير التفكير التصميمي، التكوين البصري، الهوية، عرض الأفكار، والتعامل مع العملاء ومشروعات التصميم.",
        },
      ],

      facebook: [],

      instagram: [
        {
          id: "instagram-1",
          title: "Figma",
          url: "https://www.instagram.com/figma/",
          note: "متابعة تحديثات Figma وأمثلة التصميم والموارد والأفكار المتعلقة بواجهات المستخدم.",
        },
        {
          id: "instagram-2",
          title: "Dribbble",
          url: "https://www.instagram.com/dribbble/",
          note: "استلهام أفكار UI من تصميمات المواقع والتطبيقات والواجهات الرقمية.",
        },
        {
          id: "instagram-3",
          title: "Awwwards",
          url: "https://www.instagram.com/awwwards/",
          note: "اكتشاف تصميمات مواقع متميزة واتجاهات Web Design والتجارب البصرية التفاعلية.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "community-1",
          title: "Figma Community",
          url: "https://www.figma.com/community",
          note: "مجتمع لمشاركة ملفات التصميم وUI Kits وComponents وTemplates وDesign Systems.",
        },
        {
          id: "community-2",
          title: "Designer Hangout",
          url: "https://www.designerhangout.co/",
          note: "مجتمع للمصممين لمناقشة تحديات التصميم وتبادل الخبرات المهنية.",
        },
        {
          id: "community-3",
          title: "Dribbble",
          url: "https://dribbble.com/",
          note: "منصة لعرض أعمال UI Designers واكتشاف اتجاهات التصميم والتواصل مع المصممين.",
        },
        {
          id: "community-4",
          title: "Behance",
          url: "https://www.behance.net/",
          note: "مجتمع لعرض مشاريع UI وUX ودراسات الحالة والتصميمات الرقمية الكاملة.",
        },
        {
          id: "community-5",
          title: "Designer News",
          url: "https://www.designernews.co/",
          note: "مجتمع لمناقشة أخبار وأدوات واتجاهات التصميم وتجارب المصممين.",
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
        title: "UI Design Fundamentals",
        url: "https://www.nngroup.com/articles/",
        note: "تعلم أساسيات تصميم الواجهات، الوضوح البصري، سهولة الاستخدام، وتقليل التعقيد في واجهات المنتجات الرقمية.",
      },
      {
        id: "knowledge-2",
        title: "Visual Design Principles",
        url: "https://www.interaction-design.org/",
        note: "فهم مبادئ التصميم البصري مثل Balance وContrast وAlignment وProximity وHierarchy وConsistency.",
      },
      {
        id: "knowledge-3",
        title: "Typography",
        url: "https://fonts.google.com/knowledge",
        note: "تعلم اختيار الخطوط والأوزان والأحجام وLine Height وLetter Spacing وبناء تسلسل طباعي واضح.",
      },
      {
        id: "knowledge-4",
        title: "Color Theory",
        url: "https://www.interaction-design.org/",
        note: "فهم نظرية الألوان والعلاقات بينها، وبناء Color Palettes واستخدام الألوان في توصيل المعنى والحالات المختلفة.",
      },
      {
        id: "knowledge-5",
        title: "Layout and Grid Systems",
        url: "https://web.dev/learn/css/grid",
        note: "تعلم بناء Layouts باستخدام Grid Systems وSpacing وAlignment وتوزيع العناصر داخل الواجهات.",
      },
      {
        id: "knowledge-6",
        title: "Responsive UI Design",
        url: "https://web.dev/learn/design/",
        note: "تصميم واجهات تتكيف مع أحجام الشاشات المختلفة باستخدام Responsive Design وBreakpoints وFluid Layouts.",
      },
      {
        id: "knowledge-7",
        title: "Design Systems",
        url: "https://designsystems.com/",
        note: "فهم بناء Design Systems تشمل الألوان والخطوط والمسافات والمكونات والقواعد الموحدة للتصميم.",
      },
      {
        id: "knowledge-8",
        title: "Material Design",
        url: "https://m3.material.io/",
        note: "دراسة نظام تصميم Google ومبادئ بناء الواجهات والمكونات والتفاعلات والحالات البصرية.",
      },
      {
        id: "knowledge-9",
        title: "Apple Human Interface Guidelines",
        url: "https://developer.apple.com/design/human-interface-guidelines/",
        note: "فهم إرشادات تصميم واجهات تطبيقات Apple وأنماط التفاعل والتنقل والمكونات الخاصة بمنصاتها.",
      },
      {
        id: "knowledge-10",
        title: "Accessibility in UI Design",
        url: "https://www.w3.org/WAI/",
        note: "تعلم تصميم واجهات يمكن الوصول إليها، بما يشمل Contrast وKeyboard Navigation وFocus States ووضوح النصوص.",
      },
      {
        id: "knowledge-11",
        title: "WCAG Guidelines",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "فهم معايير إمكانية الوصول WCAG وتطبيقها على الألوان والنصوص والتفاعلات والمكونات.",
      },
      {
        id: "knowledge-12",
        title: "Interaction Design",
        url: "https://www.interaction-design.org/",
        note: "فهم كيفية تصميم تفاعلات المستخدم مع الأزرار والنماذج والقوائم والتنقل والحالات المختلفة للواجهة.",
      },
      {
        id: "knowledge-13",
        title: "Microinteractions",
        url: "https://www.nngroup.com/articles/microinteractions/",
        note: "تعلم تصميم التفاصيل التفاعلية الصغيرة مثل Hover وLoading وFeedback وSuccess وError States.",
      },
      {
        id: "knowledge-14",
        title: "Mobile UI Patterns",
        url: "https://mobbin.com/",
        note: "دراسة أنماط تصميم تطبيقات الموبايل الحقيقية، مثل Onboarding وNavigation وForms وCheckout.",
      },
      {
        id: "knowledge-15",
        title: "Web Interface Patterns",
        url: "https://www.uxlibrary.org/",
        note: "دراسة أنماط واجهات الويب وطريقة تنظيم الصفحات والمكونات وتجارب الاستخدام الشائعة.",
      },
      {
        id: "knowledge-16",
        title: "Design Handoff",
        url: "https://help.figma.com/",
        note: "فهم تسليم التصميم للمطورين من خلال Specifications وMeasurements وAssets وComponents وDesign Tokens.",
      },
      {
        id: "knowledge-17",
        title: "UX Research Fundamentals",
        url: "https://www.nngroup.com/articles/",
        note: "فهم أساسيات أبحاث المستخدم التي تساعد UI Designer على اتخاذ قرارات تصميم مبنية على احتياجات حقيقية.",
      },
      {
        id: "knowledge-18",
        title: "UI Design Trends",
        url: "https://www.awwwards.com/",
        note: "متابعة اتجاهات تصميم المواقع والتجارب الرقمية واستلهام طرق جديدة في التكوين والحركة والعرض البصري.",
      },
      {
        id: "knowledge-19",
        title: "Frontend Design Fundamentals",
        url: "https://web.dev/learn/",
        note: "فهم أساسيات HTML وCSS وResponsive Layouts لمساعدة المصمم على إنتاج تصميمات قابلة للتنفيذ تقنيًا.",
      },
      {
        id: "knowledge-20",
        title: "Design Critique",
        url: "https://www.nngroup.com/articles/design-critiques/",
        note: "تعلم تقييم التصميمات وتقديم واستقبال الملاحظات بطريقة موضوعية مرتبطة بالأهداف والمستخدمين.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمواقع المستخدمة في التخصص
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "الأداة الأساسية لتصميم واجهات المواقع والتطبيقات، إنشاء Components وAuto Layout وPrototypes والتعاون مع الفريق.",
      },
      {
        id: "tool-2",
        title: "FigJam",
        url: "https://www.figma.com/figjam/",
        note: "رسم الأفكار وUser Flows وWireframes الأولية والتعاون في ورش العمل.",
      },
      {
        id: "tool-3",
        title: "Adobe Photoshop",
        url: "https://www.adobe.com/products/photoshop.html",
        note: "تحرير الصور وتجهيز العناصر البصرية ومعالجة الصور المستخدمة داخل واجهات المستخدم.",
      },
      {
        id: "tool-4",
        title: "Adobe Illustrator",
        url: "https://www.adobe.com/products/illustrator.html",
        note: "إنشاء الأيقونات والرسومات المتجهة والعناصر البصرية التوضيحية.",
      },
      {
        id: "tool-5",
        title: "Adobe After Effects",
        url: "https://www.adobe.com/products/aftereffects.html",
        note: "تصميم الحركات والأنيميشن والعروض التفاعلية المستخدمة في واجهات المنتجات الرقمية.",
      },
      {
        id: "tool-6",
        title: "Sketch",
        url: "https://www.sketch.com/",
        note: "تصميم واجهات المستخدم وإنشاء Components وPrototypes وتنظيم ملفات التصميم.",
      },
      {
        id: "tool-7",
        title: "Framer",
        url: "https://www.framer.com/",
        note: "إنشاء نماذج تفاعلية ومواقع فعلية من التصميم، واختبار الأفكار والتجارب البصرية.",
      },
      {
        id: "tool-8",
        title: "Webflow",
        url: "https://webflow.com/",
        note: "تحويل التصميمات إلى مواقع ويب باستخدام Visual Development مع التحكم في Layouts وResponsive Design.",
      },
      {
        id: "tool-9",
        title: "Penpot",
        url: "https://penpot.app/",
        note: "أداة تصميم مفتوحة المصدر لإنشاء واجهات المستخدم والنماذج الأولية والتعاون بين المصممين والمطورين.",
      },
      {
        id: "tool-10",
        title: "Miro",
        url: "https://miro.com/",
        note: "تنظيم الأفكار ورسم User Flows وخرائط الرحلة والتعاون مع فرق UX وProduct.",
      },
      {
        id: "tool-11",
        title: "Storybook",
        url: "https://storybook.js.org/",
        note: "استعراض واختبار مكونات الواجهة بشكل مستقل ومراجعة تنفيذ Design System مع المطورين.",
      },
      {
        id: "tool-12",
        title: "Zeroheight",
        url: "https://zeroheight.com/",
        note: "توثيق Design Systems ومشاركة قواعد التصميم والمكونات مع فرق التصميم والتطوير.",
      },
      {
        id: "tool-13",
        title: "Google Fonts",
        url: "https://fonts.google.com/",
        note: "اكتشاف واختيار الخطوط المناسبة للواجهات الرقمية ودعم اللغات المختلفة.",
      },
      {
        id: "tool-14",
        title: "Color Hunt",
        url: "https://colorhunt.co/",
        note: "استكشاف Color Palettes واختيار مجموعات ألوان متناسقة للتصميم.",
      },
      {
        id: "tool-15",
        title: "Coolors",
        url: "https://coolors.co/",
        note: "إنشاء وتوليد وتعديل لوحات الألوان وتجربة التناسق بين الألوان.",
      },
      {
        id: "tool-16",
        title: "Mobbin",
        url: "https://mobbin.com/",
        note: "مكتبة مرجعية لواجهات تطبيقات ومواقع حقيقية تساعد في دراسة UI Patterns وتجارب التصميم.",
      },
      {
        id: "tool-17",
        title: "Dribbble",
        url: "https://dribbble.com/",
        note: "استكشاف أعمال UI Designers والحصول على إلهام بصري لتصميم المواقع والتطبيقات.",
      },
      {
        id: "tool-18",
        title: "Behance",
        url: "https://www.behance.net/",
        note: "عرض واستكشاف مشاريع التصميم الكاملة ودراسات الحالة وبناء Portfolio احترافي.",
      },
      {
        id: "tool-19",
        title: "Awwwards",
        url: "https://www.awwwards.com/",
        note: "اكتشاف مواقع متميزة في التصميم والتفاعل والحركة ومتابعة اتجاهات Web Design.",
      },
      {
        id: "tool-20",
        title: "Contrast Checker",
        url: "https://webaim.org/resources/contrastchecker/",
        note: "فحص التباين بين النصوص والخلفيات للتأكد من وضوح المحتوى وتحسين Accessibility.",
      },
      {
        id: "tool-21",
        title: "Stark",
        url: "https://www.getstark.co/",
        note: "فحص إمكانية الوصول داخل التصميمات واختبار تباين الألوان ومحاكاة بعض حالات الرؤية.",
      },
      {
        id: "tool-22",
        title: "Unsplash",
        url: "https://unsplash.com/",
        note: "الحصول على صور عالية الجودة لاستخدامها في تصميم واجهات المواقع والتطبيقات والنماذج الأولية.",
      },
      {
        id: "tool-23",
        title: "Iconify",
        url: "https://iconify.design/",
        note: "البحث عن الأيقونات واستخدام مكتبات متعددة من الأيقونات داخل التصميمات.",
      },
      {
        id: "tool-24",
        title: "LottieFiles",
        url: "https://lottiefiles.com/",
        note: "اكتشاف واستخدام ملفات Lottie Animation لإضافة حركات خفيفة إلى واجهات المنتجات.",
      },
      {
        id: "tool-25",
        title: "Zeplin",
        url: "https://zeplin.io/",
        note: "تسليم التصميمات للمطورين وتوفير المواصفات والأبعاد والألوان والأصول المستخدمة في الواجهة.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * المشروعات والتطبيقات العملية
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "UI Design Principles",
        note: "اختر واجهة تطبيق أو موقع، وحللها من حيث Visual Hierarchy وContrast وAlignment وConsistency وProximity، ثم حدد نقاط القوة والضعف.",
      },
      {
        id: "practice-2",
        title: "Visual Hierarchy",
        note: "صمم شاشة Landing Page وحدد ترتيب العناصر حسب أهميتها، مع توظيف أحجام الخطوط والألوان والمسافات لجذب انتباه المستخدم إلى الإجراء الأساسي.",
      },
      {
        id: "practice-3",
        title: "Typography System",
        note: "أنشئ نظام Typography يتضمن Headings وBody Text وCaptions، وحدد Font Family وFont Weight وLine Height وLetter Spacing لكل مستوى.",
      },
      {
        id: "practice-4",
        title: "Color System",
        note: "أنشئ Color Palette لمشروع رقمي، وحدد Primary وSecondary وNeutral وSemantic Colors، مع توضيح استخدام كل لون في الواجهة.",
      },
      {
        id: "practice-5",
        title: "Spacing System",
        note: "أنشئ Spacing Scale موحدة مثل 4px و8px و16px و24px و32px، وطبقها على مجموعة من مكونات الواجهة.",
      },
      {
        id: "practice-6",
        title: "Grid System",
        note: "صمم Layout لموقع باستخدام Grid System، وحدد عدد الأعمدة والـ Gutters والهوامش، وطبق النظام على Desktop وTablet وMobile.",
      },
      {
        id: "practice-7",
        title: "Landing Page Design",
        note: "صمم Landing Page كاملة تشمل Hero Section وFeatures وBenefits وTestimonials وPricing وCall to Action مع تسلسل بصري واضح.",
      },
      {
        id: "practice-8",
        title: "Dashboard UI Design",
        note: "صمم Dashboard لإدارة الأعمال تحتوي على Sidebar وHeader وStatistics Cards وCharts وData Table وFilters.",
      },
      {
        id: "practice-9",
        title: "Mobile App UI Design",
        note: "صمم مجموعة شاشات لتطبيق موبايل تشمل Splash Screen وOnboarding وLogin وHome وProfile وSettings.",
      },
      {
        id: "practice-10",
        title: "E-commerce UI Design",
        note: "صمم واجهات متجر إلكتروني تشمل Homepage وProduct Listing وProduct Details وCart وCheckout مع التركيز على وضوح المنتجات والأسعار.",
      },
      {
        id: "practice-11",
        title: "Wireframe to High-Fidelity UI",
        note: "ابدأ برسم Wireframes منخفضة التفاصيل، ثم حولها إلى High-Fidelity Designs باستخدام الألوان والخطوط والصور والمكونات النهائية.",
      },
      {
        id: "practice-12",
        title: "Figma Auto Layout",
        note: "أنشئ مجموعة Components باستخدام Auto Layout، وجرب تغيير النصوص والأحجام والمحتوى وتأكد من استجابة العناصر دون كسر التصميم.",
      },
      {
        id: "practice-13",
        title: "Components and Variants",
        note: "أنشئ مكتبة Components للأزرار والحقول والبطاقات والقوائم، واستخدم Variants لتمثيل الحالات والأحجام المختلفة.",
      },
      {
        id: "practice-14",
        title: "Design Tokens",
        note: "أنشئ Design Tokens للألوان والخطوط والمسافات والـ Radius والظلال، ونظمها بطريقة تسمح بإعادة استخدامها في المشروع.",
      },
      {
        id: "practice-15",
        title: "Design System",
        note: "ابنِ Design System مصغرًا يتضمن Foundations وComponents وUsage Guidelines، وطبقه على أكثر من شاشة لضمان الاتساق.",
      },
      {
        id: "practice-16",
        title: "Responsive Design",
        note: "صمم نفس الصفحة على Desktop وTablet وMobile، وحدد كيف تتغير الأعمدة والأحجام والمسافات وطريقة عرض العناصر.",
      },
      {
        id: "practice-17",
        title: "RTL Interface Design",
        note: "صمم واجهة عربية تدعم RTL، وراجع اتجاه النصوص والأيقونات والقوائم والمحاذاة والنماذج، مع التأكد من ملاءمتها للمحتوى العربي.",
      },
      {
        id: "practice-18",
        title: "Interactive Prototyping",
        note: "أنشئ Prototype تفاعليًا في Figma يربط الشاشات والأزرار والتنقلات، واستخدم Smart Animate وInteractive Components عند الحاجة.",
      },
      {
        id: "practice-19",
        title: "Microinteractions",
        note: "صمم حالات تفاعلية للأزرار والحقول والقوائم مثل Hover وPressed وFocused وLoading وSuccess، وحدد رد الفعل البصري لكل حالة.",
      },
      {
        id: "practice-20",
        title: "Form Design",
        note: "صمم نموذج تسجيل أو طلب خدمة يشمل Labels وInputs وDropdowns وValidation Messages وError States وSuccess States.",
      },
      {
        id: "practice-21",
        title: "Empty States",
        note: "صمم Empty States لصفحات لا تحتوي على بيانات بعد، مع توضيح سبب الحالة وتقديم إجراء مناسب يساعد المستخدم على البدء.",
      },
      {
        id: "practice-22",
        title: "Accessibility Design",
        note: "راجع تصميمًا من حيث Color Contrast وFont Size وFocus Indicators وTouch Targets ووضوح النصوص، واختبر توافقه مع مبادئ WCAG.",
      },
      {
        id: "practice-23",
        title: "Iconography",
        note: "أنشئ مجموعة أيقونات متناسقة من حيث الحجم والـ Stroke Weight والأسلوب البصري، وحدد قواعد استخدامها داخل الواجهة.",
      },
      {
        id: "practice-24",
        title: "Image and Asset Optimization",
        note: "جهز الصور والرسومات المستخدمة في واجهة رقمية، وحدد الأبعاد ونسب العرض والقص المناسب، وراجع تأثيرها على وضوح التصميم والأداء.",
      },
      {
        id: "practice-25",
        title: "UI Design Critique",
        note: "اعرض تصميمًا على مجموعة من المصممين، واجمع الملاحظات وصنفها حسب تأثيرها على الوضوح والاتساق وسهولة الاستخدام، ثم نفذ التحسينات.",
      },
      {
        id: "practice-26",
        title: "Developer Handoff",
        note: "جهز ملف Figma للتسليم للمطورين، ونظم الصفحات والمكونات والأصول، وأضف المواصفات والمسافات والألوان وحالات التفاعل.",
      },
      {
        id: "practice-27",
        title: "Design QA",
        note: "قارن التصميم النهائي بالتنفيذ الفعلي في المتصفح أو التطبيق، وسجل الفروقات في Typography وSpacing وColors وLayout وResponsive Behavior.",
      },
      {
        id: "practice-28",
        title: "UI Redesign Challenge",
        note: "اختر واجهة رقمية ضعيفة بصريًا، وحلل مشكلاتها، ثم أعد تصميمها مع توضيح القرارات التي اتخذتها وأثرها المتوقع على تجربة المستخدم.",
      },
      {
        id: "practice-29",
        title: "Design Portfolio",
        note: "جهز Case Study لمشروع UI يتضمن Brief وDesign Goals وVisual Direction وWireframes وFinal UI وDesign System وPrototype.",
      },
      {
        id: "practice-30",
        title: "Complete Product UI Project",
        note: "نفذ مشروعًا متكاملًا لتصميم واجهات منتج رقمي، بداية من فهم المتطلبات وحتى Responsive Screens وComponents وPrototype وDeveloper Handoff.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Weak Visual Hierarchy",
        note: "إذا لم يعرف المستخدم أين ينظر أولًا، راجع أحجام العناصر والألوان والأوزان الطباعية والمسافات، واجعل العناصر المهمة أكثر وضوحًا من العناصر الثانوية.",
      },
      {
        id: "troubleshooting-2",
        title: "Inconsistent UI Elements",
        note: "إذا ظهرت الأزرار والحقول والبطاقات بأشكال مختلفة دون سبب، راجع Components وDesign Tokens وأنشئ قواعد موحدة للاستخدام.",
      },
      {
        id: "troubleshooting-3",
        title: "Poor Color Contrast",
        note: "إذا كانت النصوص غير واضحة فوق الخلفيات، استخدم Contrast Checker وعدّل درجات الألوان حتى تحقق متطلبات الوضوح وإمكانية الوصول.",
      },
      {
        id: "troubleshooting-4",
        title: "Typography Problems",
        note: "إذا بدت النصوص مزدحمة أو صعبة القراءة، راجع أحجام الخطوط والأوزان وLine Height وطول السطر والتباعد بين العناوين والفقرات.",
      },
      {
        id: "troubleshooting-5",
        title: "Unbalanced Layout",
        note: "إذا كانت الواجهة تبدو مزدحمة أو غير متوازنة، راجع Grid System والمحاذاة والهوامش والمسافات وتوزيع العناصر داخل الصفحة.",
      },
      {
        id: "troubleshooting-6",
        title: "Responsive Layout Breaking",
        note: "إذا انهار التصميم على الشاشات الصغيرة، راجع Breakpoints وAuto Layout وقيود العناصر، وحدد ما يجب أن يتغير أو ينتقل أو يختفي في كل حجم شاشة.",
      },
      {
        id: "troubleshooting-7",
        title: "Text Overflow",
        note: "إذا خرج النص خارج الأزرار أو البطاقات أو الحقول، اختبر النصوص الطويلة وتعدد اللغات، وراجع Auto Layout وText Resizing وقيود العرض.",
      },
      {
        id: "troubleshooting-8",
        title: "Arabic RTL Layout Issues",
        note: "إذا ظهرت الواجهة العربية باتجاه غير صحيح، راجع RTL Direction ومحاذاة النصوص وترتيب العناصر والأيقونات والأرقام والنصوص المختلطة عربيًا وإنجليزيًا.",
      },
      {
        id: "troubleshooting-9",
        title: "Poor Button Design",
        note: "إذا لم يكن الإجراء الأساسي واضحًا، راجع حجم الزر ولونه ونصه وموقعه والتباين بين Primary وSecondary Actions، وصمم حالات التفاعل المختلفة.",
      },
      {
        id: "troubleshooting-10",
        title: "Confusing Navigation",
        note: "إذا لم يستطع المستخدم الوصول إلى الصفحات بسهولة، راجع ترتيب عناصر Navigation وتسمياتها والتسلسل الهرمي والتمييز بين الصفحات الرئيسية والفرعية.",
      },
      {
        id: "troubleshooting-11",
        title: "Missing UI States",
        note: "إذا كان التصميم يعرض الحالة الطبيعية فقط، أضف Loading وEmpty وError وSuccess وDisabled وFocused States حتى تكون الواجهة مكتملة.",
      },
      {
        id: "troubleshooting-12",
        title: "Poor Form Validation",
        note: "إذا لم يفهم المستخدم سبب رفض البيانات، وضح الحقول المطلوبة ورسائل الخطأ ومكان المشكلة وطريقة إصلاحها، مع الحفاظ على البيانات المدخلة.",
      },
      {
        id: "troubleshooting-13",
        title: "Overcomplicated Interface",
        note: "إذا احتوت الشاشة على عناصر كثيرة، حدد المعلومات والإجراءات الأساسية، وقلل العناصر غير الضرورية ونظم المحتوى باستخدام Progressive Disclosure.",
      },
      {
        id: "troubleshooting-14",
        title: "Inconsistent Spacing",
        note: "إذا كانت المسافات بين العناصر عشوائية، أنشئ Spacing Scale موحدة وراجع استخدام Auto Layout وPadding وGap داخل المكونات.",
      },
      {
        id: "troubleshooting-15",
        title: "Poor Icon Consistency",
        note: "إذا ظهرت الأيقونات بأساليب وأحجام مختلفة، استخدم Icon Set موحدًا وراجع Stroke Weight وAlignment وVisual Size.",
      },
      {
        id: "troubleshooting-16",
        title: "Unclear Interaction Feedback",
        note: "إذا لم يعرف المستخدم أن الزر استجاب لضغطه، صمم Feedback واضحًا مثل Loading أوPressed أوSuccess، وتأكد من تمييز الحالات بصريًا.",
      },
      {
        id: "troubleshooting-17",
        title: "Design Does Not Match Requirements",
        note: "إذا لم يحقق التصميم المطلوب من المشروع، ارجع إلى Brief وAcceptance Criteria وسيناريوهات الاستخدام، وحدد المتطلبات التي لم يتم تمثيلها في الواجهة.",
      },
      {
        id: "troubleshooting-18",
        title: "Design Handoff Issues",
        note: "إذا واجه المطور صعوبة في فهم التصميم، نظم Layers وComponents وAssets، ووفر مواصفات واضحة وحالات التفاعل والسلوك المتوقع.",
      },
      {
        id: "troubleshooting-19",
        title: "Developer Implementation Differences",
        note: "إذا اختلف التنفيذ عن التصميم، قارن الواجهة الفعلية بملف Figma، وحدد الفروقات بدقة، وناقش الحلول مع المطور حسب القيود التقنية.",
      },
      {
        id: "troubleshooting-20",
        title: "Component Detachment",
        note: "إذا أصبحت مكونات Figma غير مرتبطة بالمكونات الأساسية، راجع Instances وVariants وComponent Properties، وأعد تنظيم المكتبة بدل تكرار العناصر.",
      },
      {
        id: "troubleshooting-21",
        title: "Design System Inconsistency",
        note: "إذا استخدم الفريق ألوانًا أو خطوطًا أو مكونات مختلفة عن النظام المعتمد، راجع Design Tokens وDocumentation وآلية تحديث المكتبة ومشاركتها.",
      },
      {
        id: "troubleshooting-22",
        title: "Accessibility Problems",
        note: "إذا كان التصميم يصعب استخدامه لبعض المستخدمين، راجع Contrast وFocus States وKeyboard Navigation وTouch Targets وتسميات العناصر.",
      },
      {
        id: "troubleshooting-23",
        title: "Poor Image Quality",
        note: "إذا ظهرت الصور مشوشة أو مقصوصة بشكل سيئ، راجع جودة الملفات وأبعادها وAspect Ratio وImage Fit وطريقة عرضها على الشاشات المختلفة.",
      },
      {
        id: "troubleshooting-24",
        title: "Too Many Design Revisions",
        note: "إذا تكررت التعديلات دون الوصول إلى نتيجة، تأكد من وضوح Brief وأهداف التصميم وصاحب القرار، واعرض الخيارات مع توضيح أسباب كل اختيار.",
      },
      {
        id: "troubleshooting-25",
        title: "Conflicting Design Feedback",
        note: "إذا حصلت على ملاحظات متعارضة من العميل أو مدير المنتج أو المطور، اربط النقاش بأهداف المستخدم والمتطلبات والقيود، واطلب تحديد الأولوية وصاحب القرار.",
      },
      {
        id: "troubleshooting-26",
        title: "Poor Mobile Usability",
        note: "إذا كانت العناصر صعبة الضغط أو القراءة على الموبايل، راجع Touch Targets وحجم الخط والمسافات وترتيب المحتوى وسهولة الوصول إلى الإجراءات الرئيسية.",
      },
      {
        id: "troubleshooting-27",
        title: "Prototype Not Working",
        note: "إذا لم تعمل التنقلات أو التفاعلات في Prototype، راجع Starting Points وInteractions وOverlays وComponent States وروابط الشاشات.",
      },
      {
        id: "troubleshooting-28",
        title: "Slow Design Workflow",
        note: "إذا استغرق تنفيذ الشاشات وقتًا طويلًا، استخدم Components وAuto Layout وVariants وTemplates، ونظم ملفات التصميم لتقليل التكرار.",
      },
      {
        id: "troubleshooting-29",
        title: "Visual Design Does Not Fit the Brand",
        note: "إذا لم تعكس الواجهة هوية الشركة، راجع Brand Guidelines والألوان والخطوط والصور والأسلوب البصري، وحافظ على الاتساق بين الهوية والمنتج.",
      },
      {
        id: "troubleshooting-30",
        title: "Design QA Issues",
        note: "إذا ظهرت أخطاء بعد تسليم التصميم، نفذ Design QA على الشاشات والأجهزة المختلفة، وسجل المشكلات حسب الأولوية وتأثيرها على المستخدم.",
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
          title: "Review Design Brief",
          note: "يبدأ اليوم بمراجعة Design Brief وفهم المطلوب من المشروع والجمهور المستهدف وأهداف الشاشة أو الصفحة والقيود المحددة.",
        },
        {
          id: "junior-day-2",
          title: "Collect UI References",
          note: "يبحث عن مراجع بصرية من مواقع وتطبيقات مشابهة، ويدرس أنماط Layouts وTypography وColors وComponents المناسبة للمشروع.",
        },
        {
          id: "junior-day-3",
          title: "Analyze Existing Interfaces",
          note: "يراجع الواجهات الحالية ويحدد مشكلاتها البصرية ومواطن عدم الاتساق، ويجمع الملاحظات التي تساعد في تحسين التصميم.",
        },
        {
          id: "junior-day-4",
          title: "Create Wireframes",
          note: "ينشئ Wireframes للشاشات المطلوبة، ويرتب المحتوى والعناصر والإجراءات الأساسية قبل الدخول في التفاصيل البصرية.",
        },
        {
          id: "junior-day-5",
          title: "Build UI Components",
          note: "يصمم عناصر متكررة مثل Buttons وInputs وCards وNavigation Bars، ويستخدم Components وVariants داخل Figma.",
        },
        {
          id: "junior-day-6",
          title: "Apply Visual Design",
          note: "يطبق الألوان والخطوط والمسافات والظلال والأيقونات على Wireframes لتحويلها إلى High-Fidelity UI.",
        },
        {
          id: "junior-day-7",
          title: "Responsive Screen Design",
          note: "يجهز نسخًا من التصميم لأحجام الشاشات المختلفة، ويراجع كيفية إعادة توزيع العناصر وتغيير أحجامها.",
        },
        {
          id: "junior-day-8",
          title: "Design Forms and States",
          note: "يصمم النماذج والحقول ورسائل الخطأ وحالات التحميل والنجاح والحالات الفارغة لضمان اكتمال الواجهة.",
        },
        {
          id: "junior-day-9",
          title: "Review Design Feedback",
          note: "يعرض التصميم على Senior Designer أو UI Lead، ويناقش الملاحظات ويحدد التعديلات المطلوبة حسب الأولوية.",
        },
        {
          id: "junior-day-10",
          title: "Update Figma Files",
          note: "ينظم صفحات Figma والـ Layers والمكونات والأصول، ويتأكد من تسمية العناصر وترتيب الملف بطريقة واضحة.",
        },
        {
          id: "junior-day-11",
          title: "Create Interactive Prototype",
          note: "يربط الشاشات والأزرار والتنقلات داخل Figma Prototype لتوضيح طريقة عمل الواجهة قبل التطوير.",
        },
        {
          id: "junior-day-12",
          title: "Developer Handoff Support",
          note: "يساعد في تجهيز ملفات التصميم للمطورين، ويوضح الأبعاد والألوان والخطوط وحالات العناصر وسلوك التفاعلات.",
        },
        {
          id: "junior-day-13",
          title: "Review Implemented UI",
          note: "يفحص النسخة التي نفذها المطور ويقارنها بالتصميم الأصلي، ويسجل الاختلافات في المسافات والألوان والأحجام والمحاذاة.",
        },
        {
          id: "junior-day-14",
          title: "Improve Design Skills",
          note: "يخصص وقتًا لمراجعة أعماله السابقة ودراسة ملاحظات الفريق وتجربة تقنيات جديدة في Figma وتحسين جودة Portfolio.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Design Requirements",
          note: "يراجع متطلبات المشروع مع Product Manager وUX Designer، ويتأكد من وضوح أهداف التصميم ونطاق العمل والقيود.",
        },
        {
          id: "senior-day-2",
          title: "Define Visual Direction",
          note: "يحدد الاتجاه البصري للمشروع من خلال Moodboards وReferences وTypography وColor Direction بما يتناسب مع هوية المنتج.",
        },
        {
          id: "senior-day-3",
          title: "Lead Design Critique",
          note: "يقود جلسة Design Critique لمراجعة أعمال الفريق، ويقدم ملاحظات مبنية على مبادئ التصميم وأهداف المنتج وليس التفضيلات الشخصية.",
        },
        {
          id: "senior-day-4",
          title: "Design System Management",
          note: "يراجع Design System ويطور Components وVariants وDesign Tokens، ويتأكد من أن النظام قابل للتوسع والاستخدام بين الفرق.",
        },
        {
          id: "senior-day-5",
          title: "Complex Interface Design",
          note: "يتولى تصميم واجهات معقدة مثل Enterprise Dashboards وAdmin Panels والأنظمة التي تحتوي على بيانات وجداول وحالات متعددة.",
        },
        {
          id: "senior-day-6",
          title: "Cross-platform Design",
          note: "يراجع اتساق الواجهات بين Web وMobile وTablet، ويحدد الاختلافات المطلوبة حسب طبيعة كل منصة وسياق الاستخدام.",
        },
        {
          id: "senior-day-7",
          title: "Accessibility Review",
          note: "يراجع التصميمات من منظور Accessibility، ويفحص Contrast وFocus States وKeyboard Navigation ووضوح المكونات.",
        },
        {
          id: "senior-day-8",
          title: "Design and Product Alignment",
          note: "يناقش الحلول البصرية مع Product Manager ويتأكد من أن التصميم يخدم أهداف المنتج واحتياجات المستخدمين.",
        },
        {
          id: "senior-day-9",
          title: "UX and UI Collaboration",
          note: "يتعاون مع UX Designer لتحويل نتائج الأبحاث وUser Flows إلى واجهات مرئية متكاملة وقابلة للتنفيذ.",
        },
        {
          id: "senior-day-10",
          title: "Design Prioritization",
          note: "يرتب مهام التصميم حسب تأثيرها على المنتج وموعد التسليم والاعتماديات، ويوزع العمل بما يتناسب مع قدرة الفريق.",
        },
        {
          id: "senior-day-11",
          title: "Prototype and Interaction Review",
          note: "يراجع Prototypes والتفاعلات المعقدة ويتأكد من أن الحالات والانتقالات تعكس السلوك المتوقع للمنتج.",
        },
        {
          id: "senior-day-12",
          title: "Developer Collaboration",
          note: "يعقد جلسات مع Frontend Developers لمناقشة قابلية تنفيذ التصميم، ومراجعة Components وResponsive Behavior والتفاصيل التقنية.",
        },
        {
          id: "senior-day-13",
          title: "Design QA Leadership",
          note: "يقود مراجعة جودة التنفيذ عبر الشاشات والأجهزة، ويحدد الفروقات الحرجة ويعمل مع المطورين على معالجتها.",
        },
        {
          id: "senior-day-14",
          title: "Brand and Product Consistency",
          note: "يتأكد من أن جميع أجزاء المنتج تحافظ على الهوية البصرية ونظام التصميم، ويراجع أي تغييرات قد تؤثر على الاتساق.",
        },
        {
          id: "senior-day-15",
          title: "Stakeholder Design Presentation",
          note: "يعرض قرارات التصميم على الإدارة وأصحاب المصلحة، ويوضح أسباب الاختيارات والبدائل وتأثيرها المتوقع على المنتج.",
        },
        {
          id: "senior-day-16",
          title: "Design Team Mentoring",
          note: "يراجع أعمال المصممين الأقل خبرة، ويساعدهم في تطوير مهاراتهم في التكوين البصري وFigma وDesign Systems والتفكير التصميمي.",
        },
        {
          id: "senior-day-17",
          title: "Design Process Improvement",
          note: "يراجع طريقة عمل فريق التصميم ويحدد فرص تحسين Workflow وHandoff وDesign Reviews وإدارة مكتبات المكونات.",
        },
        {
          id: "senior-day-18",
          title: "Design Quality Strategy",
          note: "يضع معايير جودة التصميم للفريق، ويحدد آليات مراجعة الواجهات وضمان الاتساق وقابلية الوصول وقابلية التوسع على مستوى المنتج.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص UI Designer
     * ----------------------------------------------------- */

    skills: [
      "User Interface Design (UI)",
      "Visual Design",
      "Web Design",
      "Mobile App Design",
      "Desktop Application Design",
      "Responsive Design",
      "Adaptive Design",
      "Visual Hierarchy",
      "Layout Design",
      "Grid Systems",
      "Typography",
      "Color Theory",
      "Color Systems",
      "Spacing Systems",
      "Composition",
      "Alignment",
      "Contrast",
      "Proximity",
      "Consistency",
      "Design Principles",
      "UI Patterns",
      "Interaction Design",
      "Microinteractions",
      "UI Animation",
      "Motion Design Fundamentals",
      "Wireframing",
      "High-Fidelity Design",
      "Interactive Prototyping",
      "Design Systems",
      "Component Libraries",
      "Reusable Components",
      "Component Variants",
      "Design Tokens",
      "Auto Layout",
      "Figma",
      "FigJam",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe After Effects",
      "Sketch",
      "Framer",
      "Webflow",
      "Penpot",
      "Iconography",
      "Illustration",
      "Image Editing",
      "Asset Preparation",
      "Landing Page Design",
      "Dashboard Design",
      "E-commerce UI Design",
      "SaaS Interface Design",
      "Mobile Interface Design",
      "Form Design",
      "Navigation Design",
      "Data Visualization Design",
      "Empty States Design",
      "Error States Design",
      "Loading States Design",
      "Success States Design",
      "RTL Interface Design",
      "Arabic UI Design",
      "Accessibility Design",
      "WCAG Guidelines",
      "Color Contrast Testing",
      "Design QA",
      "Developer Handoff",
      "Design Documentation",
      "HTML Fundamentals",
      "CSS Fundamentals",
      "CSS Flexbox",
      "CSS Grid",
      "Frontend Collaboration",
      "UX/UI Collaboration",
      "Design Critique",
      "Design Feedback",
      "Brand Guidelines",
      "Visual Consistency",
      "Responsive Breakpoints",
      "Cross-platform Design",
      "Portfolio Development",
      "AI-Assisted UI Design",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص UI Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المنتج والتصميم / تصميم واجهات المستخدم",
      level: "التخصص",
      title: "UI Designer",
      arabicTitle: "مصمم واجهات المستخدم",

      intro:
        "مصمم واجهات المستخدم مسؤول عن تصميم الشكل البصري والتفاعلي للمواقع والتطبيقات والمنتجات الرقمية، وتحويل المتطلبات والأفكار إلى شاشات واضحة وجذابة ومتناسقة وقابلة للتنفيذ.",

      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "عن التخصص",
      roleSummaryText:
        "يعمل UI Designer على تصميم العناصر المرئية للمنتج الرقمي، بداية من الألوان والخطوط والتخطيطات وحتى الأزرار والحقول والمكونات والحالات التفاعلية. يهتم بالاتساق البصري وسهولة قراءة الواجهة واستجابتها للشاشات المختلفة، ويتعاون مع UX Designers وProduct Managers وFrontend Developers لتحويل التصميم إلى تجربة فعلية.",

      focus: "محاور التركيز",
      focusItems: [
        "تصميم واجهات المواقع والتطبيقات والمنتجات الرقمية.",
        "تطبيق مبادئ Visual Hierarchy وTypography وColor Theory.",
        "إنشاء Wireframes وHigh-Fidelity UI وInteractive Prototypes.",
        "بناء Design Systems وReusable Components وDesign Tokens.",
        "تصميم Responsive Layouts للشاشات والأجهزة المختلفة.",
        "تصميم حالات التفاعل مثل Hover وFocus وLoading وError وSuccess.",
        "مراعاة Accessibility وRTL ودعم اللغات المختلفة.",
        "تجهيز التصميمات للتسليم ومراجعة جودة التنفيذ مع المطورين.",
      ],

      organize: "طبيعة المسؤولية",
      organizeText:
        "يركز UI Designer على الشكل البصري وطريقة عرض العناصر والتفاعلات داخل الواجهة. يتعاون مع UX Designer لفهم تدفق الاستخدام واحتياجات المستخدم، ومع Product Manager لفهم أهداف المنتج، ومع Frontend Developer لضمان تنفيذ التصميم بصورة صحيحة. وقد يجمع بعض المصممين بين UI وUX حسب طبيعة الشركة والفريق.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "مصادر تساعدك على تطوير مهارات تصميم الواجهات ومتابعة اتجاهات المجال.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة UI Designer",
      dayIntro:
        "تعرف على طبيعة العمل اليومية، من مراجعة متطلبات التصميم وإنشاء الشاشات والمكونات إلى التعاون مع المطورين ومراجعة جودة التنفيذ.",

      junior: "Junior",
      senior: "Senior",

      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",

      dayNumber: "اليوم",
      profileNote:
        "تختلف المهام حسب طبيعة المنتج، وحجم فريق التصميم، وما إذا كان الدور متخصصًا في UI فقط أو يجمع بين UI وUX.",

      tabList: "أقسام التخصص",
      savingNote:
        "احفظ المصادر والأدوات المفيدة وارجع إليها أثناء التعلم والتطبيق.",
    },

    en: {
      library: "Specialization Library",
      close: "Close",
      crumb: "Product & Design / User Interface Design",
      level: "Specialization",
      title: "UI Designer",
      arabicTitle: "User Interface Designer",

      intro:
        "A UI Designer creates the visual and interactive interfaces of websites, applications, and digital products, transforming requirements and ideas into clear, attractive, consistent, and development-ready screens.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "About the Role",
      roleSummaryText:
        "A UI Designer focuses on the visual elements of digital products, from colors, typography, and layouts to buttons, forms, components, and interactive states. The role ensures visual consistency, readability, and responsiveness across devices while collaborating with UX Designers, Product Managers, and Frontend Developers to bring designs to life.",

      focus: "Key Focus Areas",
      focusItems: [
        "Designing interfaces for websites, applications, and digital products.",
        "Applying Visual Hierarchy, Typography, and Color Theory principles.",
        "Creating Wireframes, High-Fidelity UI, and Interactive Prototypes.",
        "Building Design Systems, Reusable Components, and Design Tokens.",
        "Designing Responsive Layouts for different screen sizes and devices.",
        "Creating interaction states such as Hover, Focus, Loading, Error, and Success.",
        "Considering Accessibility, RTL layouts, and multilingual interfaces.",
        "Preparing design handoffs and reviewing implementation quality with developers.",
      ],

      organize: "Role Responsibilities",
      organizeText:
        "A UI Designer focuses on the visual appearance and presentation of interface elements and interactions. The role collaborates with UX Designers to understand user flows and needs, Product Managers to understand product goals, and Frontend Developers to ensure accurate implementation. Some designers combine UI and UX responsibilities depending on the company and team structure.",

      sourceTitle: "Learning Resources",
      sourceHelp:
        "Resources for developing interface design skills and following industry trends.",
      emptySource: "No resources available yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Life of a UI Designer",
      dayIntro:
        "Explore daily responsibilities, from reviewing design requirements and creating screens and components to collaborating with developers and reviewing implementation quality.",

      junior: "Junior",
      senior: "Senior",

      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",

      dayNumber: "Day",
      profileNote:
        "Responsibilities vary depending on the product, design team size, and whether the role focuses exclusively on UI or combines UI and UX.",

      tabList: "Specialization Sections",
      savingNote:
        "Save useful resources and tools to revisit while learning and practicing.",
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
      "[UI Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-ui-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[UI Designer] Failed to register profile.");
    return;
  }

  console.info("[UI Designer] Profile registered successfully.");
})();
