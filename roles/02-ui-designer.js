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

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Hand-Drawn Interface Sketching",
          year: "قبل برامج التصميم",
          url: "",
          note: "رسم الشاشات وتوزيع العناصر يدويًا على الورق، وتحديد أماكن الأزرار والقوائم والنصوص والصور قبل تنفيذ الواجهة باستخدام البرامج.",
        },
        {
          id: "before-2",
          title: "Paper Wireframes",
          year: "1980s",
          url: "",
          note: "إنشاء نماذج أولية منخفضة التفاصيل باستخدام الورق لتجربة ترتيب العناصر والتنقل بين الشاشات ومناقشة الأفكار قبل البدء في التصميم التفصيلي.",
        },
        {
          id: "before-3",
          title: "Storyboarding",
          year: "1980s",
          url: "",
          note: "رسم تسلسل الشاشات والخطوات التي يمر بها المستخدم، لتوضيح طريقة انتقاله بين أجزاء النظام وتحديد الحالات المختلفة للواجهة.",
        },
        {
          id: "before-4",
          title: "Cut-and-Paste Interface Mockups",
          year: "1990s",
          url: "",
          note: "تجميع عناصر الواجهة يدويًا باستخدام القص واللصق والصور المطبوعة لعرض شكل الشاشة النهائي ومناقشة توزيع العناصر قبل تنفيذها رقميًا.",
        },
        {
          id: "before-5",
          title: "Manual Design Specifications",
          year: "1990s",
          url: "",
          note: "إعداد مستندات يدوية توضح أبعاد العناصر والمسافات والألوان والخطوط وحالات الأزرار، حتى يستطيع المطور تنفيذ الواجهة وفق مواصفات المصمم.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "إنشاء الأيقونات والرسومات المتجهة والعناصر البصرية التوضيحية التي تُستخدم داخل واجهات المواقع والتطبيقات.",
        },
        {
          id: "tool-2",
          title: "Adobe Photoshop",
          year: 1990,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "تحرير الصور وتجهيز العناصر البصرية ومعالجة الصور المستخدمة داخل واجهات المستخدم، وإنشاء بعض التصميمات والـMockups.",
        },
        {
          id: "tool-3",
          title: "Adobe After Effects",
          year: 1993,
          url: "https://www.adobe.com/products/aftereffects.html",
          note: "تصميم الحركات والـMicro-interactions والأنيميشن والعروض التفاعلية المستخدمة في واجهات المنتجات الرقمية.",
        },
        {
          id: "tool-4",
          title: "WebAIM Contrast Checker",
          year: 2001,
          url: "https://webaim.org/resources/contrastchecker/",
          note: "فحص التباين بين النصوص والخلفيات وفق معايير WCAG، للتأكد من وضوح المحتوى وتحسين Accessibility.",
        },
        {
          id: "tool-5",
          title: "Behance",
          year: 2005,
          url: "https://www.behance.net/",
          note: "عرض واستكشاف مشاريع التصميم الكاملة ودراسات الحالة وبناء Portfolio احترافي يعرض مهارات UI Design.",
        },
        {
          id: "tool-6",
          title: "Awwwards",
          year: 2009,
          url: "https://www.awwwards.com/",
          note: "اكتشاف مواقع متميزة في التصميم والتفاعل والحركة، ودراسة اتجاهات Web Design وأساليب تنفيذ الواجهات الحديثة.",
        },
        {
          id: "tool-7",
          title: "Dribbble",
          year: 2009,
          url: "https://dribbble.com/",
          note: "استكشاف أعمال UI Designers والحصول على إلهام بصري لتصميم المواقع والتطبيقات، ومتابعة أساليب تصميم الشاشات والمكونات.",
        },
        {
          id: "tool-8",
          title: "Sketch",
          year: 2010,
          url: "https://www.sketch.com/",
          note: "تصميم واجهات المستخدم وإنشاء Components وPrototypes وتنظيم ملفات التصميم وأنظمة المكونات.",
        },
        {
          id: "tool-9",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "اكتشاف واختيار الخطوط المناسبة للواجهات الرقمية، ومراجعة أوزان الخطوط ودعم اللغات المختلفة مثل العربية والإنجليزية.",
        },
        {
          id: "tool-10",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تنظيم الأفكار ورسم User Flows وخرائط الرحلة وخرائط الموقع، والتعاون مع فرق UX وProduct أثناء تخطيط الواجهات.",
        },
        {
          id: "tool-11",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "إنشاء وتوليد وتعديل لوحات الألوان وتجربة التناسق بين الألوان المستخدمة في الواجهات وأنظمة التصميم.",
        },
        {
          id: "tool-12",
          title: "Framer",
          year: 2013,
          url: "https://www.framer.com/",
          note: "إنشاء نماذج تفاعلية ومواقع فعلية من التصميم، واختبار الأفكار البصرية والحركات وتجارب التفاعل.",
        },
        {
          id: "tool-13",
          title: "Webflow",
          year: 2013,
          url: "https://webflow.com/",
          note: "تحويل التصميمات إلى مواقع ويب باستخدام Visual Development، مع التحكم في Layouts وResponsive Design دون كتابة كل الكود يدويًا.",
        },
        {
          id: "tool-14",
          title: "Unsplash",
          year: 2013,
          url: "https://unsplash.com/",
          note: "البحث عن صور عالية الجودة لاستخدامها في تصميم واجهات المواقع والتطبيقات والـMockups، مع مراعاة ترخيص الصور.",
        },
        {
          id: "tool-15",
          title: "Zeplin",
          year: 2014,
          url: "https://zeplin.io/",
          note: "تسليم التصميمات للمطورين وتوفير المواصفات والأبعاد والألوان والأصول المستخدمة في الواجهة، وتسهيل Design Handoff.",
        },
        {
          id: "tool-16",
          title: "Color Hunt",
          year: 2015,
          url: "https://colorhunt.co/",
          note: "استكشاف Color Palettes جاهزة واختيار مجموعات ألوان متناسقة يمكن الاستفادة منها في تصميم الواجهات.",
        },
        {
          id: "tool-17",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "الأداة الأساسية لتصميم واجهات المواقع والتطبيقات، وإنشاء Components وAuto Layout وVariables وPrototypes والتعاون مع الفريق في نفس الملف.",
        },
        {
          id: "tool-18",
          title: "Storybook",
          year: 2016,
          url: "https://storybook.js.org/",
          note: "استعراض واختبار مكونات الواجهة بشكل مستقل ومراجعة تنفيذ Design System مع المطورين، ومقارنة حالات المكونات المختلفة.",
        },
        {
          id: "tool-19",
          title: "Iconify",
          year: 2017,
          url: "https://iconify.design/",
          note: "البحث عن الأيقونات واستخدام مكتبات متعددة من الأيقونات داخل التصميمات، مع إمكانية توحيد أسلوب الأيقونات المستخدمة في الواجهة.",
        },
        {
          id: "tool-20",
          title: "LottieFiles",
          year: 2017,
          url: "https://lottiefiles.com/",
          note: "اكتشاف وتجهيز ملفات Lottie Animation لإضافة حركات خفيفة إلى واجهات المنتجات، مثل Loading States وSuccess Animations.",
        },
        {
          id: "tool-21",
          title: "Stark",
          year: 2017,
          url: "https://www.getstark.co/",
          note: "فحص إمكانية الوصول داخل التصميمات واختبار تباين الألوان ومحاكاة بعض حالات الرؤية، للمساعدة في اكتشاف مشكلات Accessibility.",
        },
        {
          id: "tool-22",
          title: "Zeroheight",
          year: 2017,
          url: "https://zeroheight.com/",
          note: "توثيق Design Systems ومشاركة قواعد التصميم والمكونات والألوان والخطوط مع فرق التصميم والتطوير.",
        },
        {
          id: "tool-23",
          title: "Mobbin",
          year: 2018,
          url: "https://mobbin.com/",
          note: "مكتبة مرجعية لواجهات تطبيقات ومواقع حقيقية تساعد في دراسة UI Patterns والشاشات وتدفقات الاستخدام قبل تصميم تجربة جديدة.",
        },
        {
          id: "tool-24",
          title: "Penpot",
          year: 2021,
          url: "https://penpot.app/",
          note: "أداة تصميم مفتوحة المصدر لإنشاء واجهات المستخدم والنماذج الأولية والتعاون بين المصممين والمطورين، مع دعم Design Systems.",
        },
        {
          id: "tool-25",
          title: "FigJam",
          year: 2021,
          url: "https://www.figma.com/figjam/",
          note: "رسم الأفكار وUser Flows وWireframes الأولية والتعاون في ورش العمل وتنظيم الأفكار قبل تصميم الشاشات النهائية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في بناء UI Design Briefs، واقتراح محتوى الواجهات وMicrocopy وحالات Empty States وError States، ومراجعة التصميمات واقتراح تحسينات على وضوح الاستخدام.",
        },
        {
          id: "ai-2",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد صور ومفاهيم بصرية وMoodboards وخلفيات وعناصر فنية لاستخدامها كمرجع بصري أثناء تصميم الواجهات، مع مراجعة ملاءمة الصور للمنتج.",
        },
        {
          id: "ai-3",
          title: "Uizard",
          year: 2023,
          url: "https://uizard.io/",
          note: "توليد واجهات أولية من وصف نصي أو تحويل Sketches وScreenshots إلى تصميمات قابلة للتعديل، لتسريع مرحلة Wireframing واستكشاف الأفكار.",
        },
        {
          id: "ai-4",
          title: "Relume",
          year: 2023,
          url: "https://www.relume.io/",
          note: "توليد Sitemap وWireframes ومكونات أولية للمواقع باستخدام AI، ويساعد في الانتقال من وصف المشروع إلى هيكل صفحات يمكن تطويره داخل Figma أو Webflow.",
        },
        {
          id: "ai-5",
          title: "v0",
          year: 2023,
          url: "https://v0.app/",
          note: "توليد واجهات ومكونات Frontend من وصف نصي أو مرجع بصري، ويساعد UI Designer على اختبار أفكار التصميم ومراجعة شكلها في تنفيذ قريب من الواجهة الحقيقية.",
        },
        {
          id: "ai-6",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل متطلبات الواجهة ومراجعة Design Specifications واقتراح تحسينات على المحتوى والتسلسل البصري، والمساعدة في فهم HTML وCSS عند مراجعة التنفيذ مع المطورين.",
        },
        {
          id: "ai-7",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل المراجع والصور والأفكار البصرية، والمساعدة في اقتراح Layouts وDesign Variations وكتابة محتوى الواجهات ومراجعة متطلبات التصميم.",
        },
        {
          id: "ai-8",
          title: "Figma AI",
          year: 2024,
          url: "https://www.figma.com/ai/",
          note: "استخدام ميزات الذكاء الاصطناعي داخل Figma لتسريع بعض مهام التصميم، مثل توليد المحتوى وإعادة تنظيم العناصر والبحث داخل الملفات وتعديل التصميمات.",
        },
        {
          id: "ai-9",
          title: "Bolt",
          year: 2024,
          url: "https://bolt.new/",
          note: "توليد نماذج تطبيقات وواجهات ويب قابلة للتشغيل من وصف نصي، مما يساعد على اختبار الأفكار البصرية ومراجعة شكل التصميم أثناء تنفيذه.",
        },
        {
          id: "ai-10",
          title: "Lovable",
          year: 2024,
          url: "https://lovable.dev/",
          note: "إنشاء نماذج تطبيقات وواجهات تفاعلية باستخدام وصف نصي، ويمكن استخدامه لتحويل تصور UI إلى Prototype يعمل لاختبار الفكرة قبل التطوير الكامل.",
        },
        {
          id: "ai-11",
          title: "Google Stitch",
          year: 2025,
          url: "https://stitch.withgoogle.com/",
          note: "توليد تصميمات واجهات المستخدم من وصف نصي أو صور مرجعية، واستكشاف أكثر من اتجاه بصري وتحويل الأفكار إلى شاشات قابلة للتطوير.",
        },
        {
          id: "ai-12",
          title: "Figma Make",
          year: 2025,
          url: "https://www.figma.com/make/",
          note: "تحويل وصف نصي أو تصميم موجود إلى تجارب تفاعلية ونماذج قابلة للتجربة، للمساعدة في اختبار سلوك الواجهة قبل تسليمها للتطوير.",
        },
        {
          id: "ai-13",
          title: "Claude Design",
          year: 2026,
          url: "https://claude.ai/",
          note: "المساعدة في إنشاء واستكشاف تصميمات وواجهات من وصف نصي ومراجع، وتطوير نماذج أولية قابلة للمراجعة. يجب مراجعة التفاصيل البصرية وقابلية الاستخدام قبل اعتماد التصميم.",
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
          url: "https://www.figma.com/resource-library/design-brief/",
          note: "يبدأ اليوم بمراجعة Design Brief وفهم المطلوب من المشروع والجمهور المستهدف وأهداف الشاشة أو الصفحة والقيود المحددة.",
        },
        {
          id: "junior-day-2",
          title: "Collect UI References",
          url: "https://www.behance.net/",
          note: "يبحث عن مراجع بصرية من مواقع وتطبيقات مشابهة، ويدرس أنماط Layouts وTypography وColors وComponents المناسبة للمشروع.",
        },
        {
          id: "junior-day-3",
          title: "Analyze Existing Interfaces",
          url: "https://www.nngroup.com/articles/heuristic-evaluation/",
          note: "يراجع الواجهات الحالية ويحدد مشكلاتها البصرية ومواطن عدم الاتساق، ويجمع الملاحظات التي تساعد في تحسين التصميم.",
        },
        {
          id: "junior-day-4",
          title: "Create Wireframes",
          url: "https://www.figma.com/resource-library/what-is-wireframing/",
          note: "ينشئ Wireframes للشاشات المطلوبة، ويرتب المحتوى والعناصر والإجراءات الأساسية قبل الدخول في التفاصيل البصرية.",
        },
        {
          id: "junior-day-5",
          title: "Build UI Components",
          url: "https://help.figma.com/hc/en-us/articles/360038663994-Create-and-use-variants",
          note: "يصمم عناصر متكررة مثل Buttons وInputs وCards وNavigation Bars، ويستخدم Components وVariants داخل Figma.",
        },
        {
          id: "junior-day-6",
          title: "Apply Visual Design",
          url: "https://www.figma.com/resource-library/visual-design/",
          note: "يطبق الألوان والخطوط والمسافات والظلال والأيقونات على Wireframes لتحويلها إلى High-Fidelity UI.",
        },
        {
          id: "junior-day-7",
          title: "Responsive Screen Design",
          url: "https://help.figma.com/hc/en-us/articles/360040451373-Explore-auto-layout-properties",
          note: "يجهز نسخًا من التصميم لأحجام الشاشات المختلفة، ويراجع كيفية إعادة توزيع العناصر وتغيير أحجامها.",
        },
        {
          id: "junior-day-8",
          title: "Design Forms and States",
          url: "https://www.nngroup.com/articles/web-form-design/",
          note: "يصمم النماذج والحقول ورسائل الخطأ وحالات التحميل والنجاح والحالات الفارغة لضمان اكتمال الواجهة.",
        },
        {
          id: "junior-day-9",
          title: "Review Design Feedback",
          url: "https://www.nngroup.com/articles/design-critiques/",
          note: "يعرض التصميم على Senior Designer أو UI Lead، ويناقش الملاحظات ويحدد التعديلات المطلوبة حسب الأولوية.",
        },
        {
          id: "junior-day-10",
          title: "Update Figma Files",
          url: "https://help.figma.com/hc/en-us/categories/360002042553-Figma-Design",
          note: "ينظم صفحات Figma والـ Layers والمكونات والأصول، ويتأكد من تسمية العناصر وترتيب الملف بطريقة واضحة.",
        },
        {
          id: "junior-day-11",
          title: "Create Interactive Prototype",
          url: "https://help.figma.com/hc/en-us/categories/360002051613-Prototyping",
          note: "يربط الشاشات والأزرار والتنقلات داخل Figma Prototype لتوضيح طريقة عمل الواجهة قبل التطوير.",
        },
        {
          id: "junior-day-12",
          title: "Developer Handoff Support",
          url: "https://help.figma.com/hc/en-us/articles/360040528373-Guide-to-Dev-Mode",
          note: "يساعد في تجهيز ملفات التصميم للمطورين، ويوضح الأبعاد والألوان والخطوط وحالات العناصر وسلوك التفاعلات.",
        },
        {
          id: "junior-day-13",
          title: "Review Implemented UI",
          url: "https://www.nngroup.com/articles/design-quality/",
          note: "يفحص النسخة التي نفذها المطور ويقارنها بالتصميم الأصلي، ويسجل الاختلافات في المسافات والألوان والأحجام والمحاذاة.",
        },
        {
          id: "junior-day-14",
          title: "Improve Design Skills",
          url: "https://www.figma.com/resource-library/",
          note: "يخصص وقتًا لمراجعة أعماله السابقة ودراسة ملاحظات الفريق وتجربة تقنيات جديدة في Figma وتحسين جودة Portfolio.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Design Requirements",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "يراجع متطلبات المشروع مع Product Manager وUX Designer، ويتأكد من وضوح أهداف التصميم ونطاق العمل والقيود.",
        },
        {
          id: "senior-day-2",
          title: "Define Visual Direction",
          url: "https://www.interaction-design.org/literature/topics/visual-design",
          note: "يحدد الاتجاه البصري للمشروع من خلال Moodboards وReferences وTypography وColor Direction بما يتناسب مع هوية المنتج.",
        },
        {
          id: "senior-day-3",
          title: "Lead Design Critique",
          url: "https://www.nngroup.com/articles/design-critiques/",
          note: "يقود جلسة Design Critique لمراجعة أعمال الفريق، ويقدم ملاحظات مبنية على مبادئ التصميم وأهداف المنتج وليس التفضيلات الشخصية.",
        },
        {
          id: "senior-day-4",
          title: "Design System Management",
          url: "https://m3.material.io/",
          note: "يراجع Design System ويطور Components وVariants وDesign Tokens، ويتأكد من أن النظام قابل للتوسع والاستخدام بين الفرق.",
        },
        {
          id: "senior-day-5",
          title: "Complex Interface Design",
          url: "https://www.nngroup.com/articles/dashboard-design/",
          note: "يتولى تصميم واجهات معقدة مثل Enterprise Dashboards وAdmin Panels والأنظمة التي تحتوي على بيانات وجداول وحالات متعددة.",
        },
        {
          id: "senior-day-6",
          title: "Cross-platform Design",
          url: "https://m3.material.io/foundations/adaptive-design/overview",
          note: "يراجع اتساق الواجهات بين Web وMobile وTablet، ويحدد الاختلافات المطلوبة حسب طبيعة كل منصة وسياق الاستخدام.",
        },
        {
          id: "senior-day-7",
          title: "Accessibility Review",
          url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
          note: "يراجع التصميمات من منظور Accessibility، ويفحص Contrast وFocus States وKeyboard Navigation ووضوح المكونات.",
        },
        {
          id: "senior-day-8",
          title: "Design and Product Alignment",
          url: "https://www.nngroup.com/articles/design-thinking/",
          note: "يناقش الحلول البصرية مع Product Manager ويتأكد من أن التصميم يخدم أهداف المنتج واحتياجات المستخدمين.",
        },
        {
          id: "senior-day-9",
          title: "UX and UI Collaboration",
          url: "https://www.nngroup.com/articles/ux-vs-ui/",
          note: "يتعاون مع UX Designer لتحويل نتائج الأبحاث وUser Flows إلى واجهات مرئية متكاملة وقابلة للتنفيذ.",
        },
        {
          id: "senior-day-10",
          title: "Design Prioritization",
          url: "https://www.atlassian.com/agile/project-management/prioritization",
          note: "يرتب مهام التصميم حسب تأثيرها على المنتج وموعد التسليم والاعتماديات، ويوزع العمل بما يتناسب مع قدرة الفريق.",
        },
        {
          id: "senior-day-11",
          title: "Prototype and Interaction Review",
          url: "https://help.figma.com/hc/en-us/categories/360002051613-Prototyping",
          note: "يراجع Prototypes والتفاعلات المعقدة ويتأكد من أن الحالات والانتقالات تعكس السلوك المتوقع للمنتج.",
        },
        {
          id: "senior-day-12",
          title: "Developer Collaboration",
          url: "https://help.figma.com/hc/en-us/articles/360040528373-Guide-to-Dev-Mode",
          note: "يعقد جلسات مع Frontend Developers لمناقشة قابلية تنفيذ التصميم، ومراجعة Components وResponsive Behavior والتفاصيل التقنية.",
        },
        {
          id: "senior-day-13",
          title: "Design QA Leadership",
          url: "https://www.nngroup.com/articles/design-quality/",
          note: "يقود مراجعة جودة التنفيذ عبر الشاشات والأجهزة، ويحدد الفروقات الحرجة ويعمل مع المطورين على معالجتها.",
        },
        {
          id: "senior-day-14",
          title: "Brand and Product Consistency",
          url: "https://www.nngroup.com/articles/consistency-and-standards/",
          note: "يتأكد من أن جميع أجزاء المنتج تحافظ على الهوية البصرية ونظام التصميم، ويراجع أي تغييرات قد تؤثر على الاتساق.",
        },
        {
          id: "senior-day-15",
          title: "Stakeholder Design Presentation",
          url: "https://www.nngroup.com/articles/presenting-design-work/",
          note: "يعرض قرارات التصميم على الإدارة وأصحاب المصلحة، ويوضح أسباب الاختيارات والبدائل وتأثيرها المتوقع على المنتج.",
        },
        {
          id: "senior-day-16",
          title: "Design Team Mentoring",
          url: "https://www.nngroup.com/articles/mentoring-ux/",
          note: "يراجع أعمال المصممين الأقل خبرة، ويساعدهم في تطوير مهاراتهم في التكوين البصري وFigma وDesign Systems والتفكير التصميمي.",
        },
        {
          id: "senior-day-17",
          title: "Design Process Improvement",
          url: "https://www.figma.com/resource-library/design-systems/",
          note: "يراجع طريقة عمل فريق التصميم ويحدد فرص تحسين Workflow وHandoff وDesign Reviews وإدارة مكتبات المكونات.",
        },
        {
          id: "senior-day-18",
          title: "Design Quality Strategy",
          url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
          note: "يضع معايير جودة التصميم للفريق، ويحدد آليات مراجعة الواجهات وضمان الاتساق وقابلية الوصول وقابلية التوسع على مستوى المنتج.",
        },
      ],
      /* -----------------------------------------------------
       * AI-ASSISTED UI DESIGNER
       * --------------------------------------------------- */

      aiAssisted: {
        research: {
          title: "AI-Assisted Design Research",
          description:
            "يستخدم UI Designer أدوات الذكاء الاصطناعي لجمع وتحليل المراجع البصرية ودراسة أنماط الواجهات والمنافسين، واستخراج اتجاهات تصميم مناسبة للمشروع بدل البدء من الصفر.",
          days: [
            {
              id: "ai-research-1",
              title: "AI-Powered UI Reference Research",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن أنماط تصميم الواجهات الحديثة ومراجع Design Systems وممارسات UI في المنتجات المشابهة، ثم يتحقق من المصادر ويجمع المراجع المناسبة للمشروع.",
            },
            {
              id: "ai-research-2",
              title: "Competitor Interface Analysis",
              url: "https://chatgpt.com/",
              note: "يحلل لقطات شاشة من واجهات المنافسين باستخدام ChatGPT أو أدوات تحليل الصور، ويطلب مقارنة Layout وNavigation وTypography وVisual Hierarchy، مع مراجعة النتائج بنفسه بدل اعتبار استنتاجات AI حقائق مؤكدة.",
            },
            {
              id: "ai-research-3",
              title: "Visual Inspiration Discovery",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لاستكشاف اتجاهات بصرية وMoodboard Concepts وأفكار للألوان والتكوينات، ثم يختار المراجع التي تناسب هوية المنتج ويعيد تطويرها داخل Figma.",
            },
            {
              id: "ai-research-4",
              title: "Design System Research",
              url: "https://www.nngroup.com/",
              note: "يستخدم Claude أو ChatGPT لتنظيم المعلومات حول Design Systems وAccessibility وResponsive Design، ويقارن المبادئ المقترحة بمراجع متخصصة مثل Nielsen Norman Group وMaterial Design.",
            },
            {
              id: "ai-research-5",
              title: "UI Pattern and Layout Exploration",
              url: "https://uizard.io/",
              note: "يستكشف Uizard لتوليد أفكار أولية للشاشات والـLayouts من وصف نصي أو Sketch، ثم يراجع مدى ملاءمة الأنماط الناتجة لاحتياجات المستخدم قبل اعتماد أي اتجاه.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted UI Analysis",
          description:
            "يستخدم AI لفحص الواجهات وتقييم الاتساق البصري وإمكانية الوصول واكتشاف مشكلات التصميم، مع الاستعانة بالاختبارات الفعلية ومراجعة المصمم لتأكيد النتائج.",
          days: [
            {
              id: "ai-analysis-1",
              title: "AI-Powered Interface Review",
              url: "https://claude.ai/",
              note: "يرفع Screenshots للواجهة إلى Claude ويطلب مراجعة Visual Hierarchy وSpacing وTypography وAlignment وComponent Consistency، ثم يراجع الملاحظات ويحدد المشكلات الفعلية.",
            },
            {
              id: "ai-analysis-2",
              title: "Accessibility and Contrast Analysis",
              url: "https://www.deque.com/axe/",
              note: "يستخدم أدوات مثل axe DevTools لفحص Accessibility في الواجهة المنفذة، ويستعين بـAI لتفسير المشكلات واقتراح تحسينات، مع التحقق من Contrast وKeyboard Navigation وFocus States وفق WCAG.",
            },
            {
              id: "ai-analysis-3",
              title: "Design Consistency Analysis",
              url: "https://www.figma.com/",
              note: "يستعين بـClaude أو ChatGPT لمراجعة Screenshots ومقارنة أنماط Buttons وInputs وCards وTypography، ويبحث عن الاختلافات غير المقصودة بين الشاشات والمكونات.",
            },
            {
              id: "ai-analysis-4",
              title: "Responsive Layout Evaluation",
              url: "https://www.browserstack.com/",
              note: "يفحص الواجهة على أحجام شاشات ومتصفحات مختلفة باستخدام BrowserStack، ويستخدم AI للمساعدة في تصنيف مشكلات Overflow وSpacing وElement Positioning، ثم يعيد اختبار الإصلاحات.",
            },
            {
              id: "ai-analysis-5",
              title: "Visual Regression Investigation",
              url: "https://applitools.com/",
              note: "يستخدم Applitools Visual AI لمقارنة Screenshots بين إصدارات الواجهة واكتشاف التغييرات البصرية غير المتوقعة، ويميز بين التغييرات المقصودة والأخطاء التي تحتاج إلى إصلاح.",
            },
            {
              id: "ai-analysis-6",
              title: "UI Feedback Interpretation",
              url: "https://chatgpt.com/",
              note: "يجمع ملاحظات المستخدمين وفريق Product وQA، ثم يستخدم ChatGPT لتصنيفها إلى مشكلات Navigation وReadability وVisual Clarity وInteraction، ويربطها بالشاشات والمكونات المتأثرة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted UI Production",
          description:
            "يستخدم UI Designer أدوات AI لتسريع إنشاء Wireframes وHigh-Fidelity Concepts وComponents وPrototypes، ثم ينقح النتائج ويحافظ على Design System قابل للاستخدام والتطوير.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate UI Wireframes from Text",
              url: "https://uizard.io/",
              note: "يستخدم Uizard لتحويل وصف المتطلبات إلى Wireframes وشاشات أولية، ثم يراجع ترتيب المحتوى والـLayout والـUser Actions ويعدل التصميم قبل الانتقال إلى High-Fidelity UI.",
            },
            {
              id: "ai-production-2",
              title: "Generate UI Concepts with Figma Make",
              url: "https://www.figma.com/ai/",
              note: "يستخدم Figma Make لتحويل وصف الواجهة إلى تجارب تفاعلية أولية، ويختبر Layouts وInteractions مختلفة ثم يطور الاتجاه المعتمد بما يتوافق مع Design System.",
            },
            {
              id: "ai-production-3",
              title: "Generate Visual Assets",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly لتوليد أو تعديل الصور والعناصر البصرية المناسبة للواجهات، مثل Backgrounds وIllustrations، مع مراجعة جودة الصور وملاءمتها للهوية البصرية وحقوق الاستخدام.",
            },
            {
              id: "ai-production-4",
              title: "Create UI Layouts from Prompts",
              url: "https://v0.app/",
              note: "يستخدم v0 لتوليد واجهات Web من وصف نصي أو Screenshots، ويستكشف بدائل للـLayouts والـComponents، ثم يراجع الكود الناتج مع Frontend Developer قبل دمجه في المنتج.",
            },
            {
              id: "ai-production-5",
              title: "Generate Design System Components",
              url: "https://www.figma.com/ai/",
              note: "يستخدم AI للمساعدة في إنشاء Variations لمكونات مثل Buttons وCards وForms وNavigation، ثم يراجع States وVariants وSpacing ويضمن توافقها مع Design Tokens المعتمدة.",
            },
            {
              id: "ai-production-6",
              title: "Create Interactive UI Prototypes",
              url: "https://www.framer.com/ai/",
              note: "يستخدم Framer AI لإنشاء نماذج تفاعلية وصفحات Web من وصف نصي، ويختبر حركة العناصر والتنقلات والـResponsive Behavior، مع إدراك أن Framer أداة لبناء المواقع والنماذج التفاعلية وليس بديلًا عن ملف تصميم Figma كامل.",
            },
            {
              id: "ai-production-7",
              title: "Generate UI Copy and Microcopy",
              url: "https://claude.ai/",
              note: "يستخدم Claude لاقتراح نصوص Buttons وLabels وTooltips وEmpty States ورسائل الخطأ والنجاح، ثم يراجع وضوح النص وطوله ونبرته ومدى ملاءمته لسياق الواجهة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted UI Design Automation",
          description:
            "يستخدم AI والـAutomation لتقليل المهام المتكررة في تنظيم ملفات التصميم ومراجعة المكونات وتجهيز Handoff ومتابعة Design QA.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Figma Design Workflows",
              url: "https://www.figma.com/plugin-docs/",
              note: "يستعين بـAI لكتابة أو تطوير Figma Plugins باستخدام Plugin API لأتمتة مهام مثل تسمية Layers وتنظيم العناصر وفحص خصائص Components، ثم يختبر الـPlugin على ملفات تجريبية قبل استخدامه.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Design Feedback Collection",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط Forms وSlack وJira أو أدوات إدارة المهام، وتجميع Design Feedback وتحويل الملاحظات إلى Tasks منظمة، مع الاستعانة بـLLM لتصنيف التعليقات.",
            },
            {
              id: "ai-automation-3",
              title: "Generate Design Documentation",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI لتنظيم Design Decisions وComponent Guidelines وMeeting Notes وDesign Handoff Documentation، ثم يراجع المعلومات للتأكد من توافقها مع النسخة الفعلية من التصميم.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Design QA Reports",
              url: "https://applitools.com/",
              note: "يربط Visual Testing Results بأدوات إدارة المهام، ويستخدم AI لتلخيص الفروقات البصرية وتصنيف المشكلات حسب تأثيرها، ثم يراجع المصمم النتائج قبل تحويلها إلى Bugs.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Asset and Component Checks",
              url: "https://www.figma.com/plugin-docs/",
              note: "يطور Scripts أو Plugins لفحص أسماء العناصر وحالات Components ووجود الأصول المطلوبة، ويستخدم AI للمساعدة في كتابة قواعد الفحص وتحديثها وفق Design System.",
            },
            {
              id: "ai-automation-6",
              title: "Build Design Workflow Integrations",
              url: "https://n8n.io/",
              note: "ينشئ Workflow يربط Figma وJira وSlack وNotion، بحيث يتم إرسال إشعارات عند تحديث التصميم أو إضافة ملاحظات أو تغيير حالة Handoff، مع تحديد الخطوات التي تحتاج إلى موافقة بشرية.",
            },
          ],
        },

        appBuilder: {
          title: "AI UI Design Builders",
          description:
            "يستخدم UI Designer منصات توليد وبناء الواجهات لإنشاء نماذج مرئية وتفاعلية واختبار الأفكار بسرعة، وليس بالضرورة لتسليم تطبيق Production كامل.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build UI Prototypes with Figma Make",
              url: "https://www.figma.com/ai/",
              note: "يبني Prototype تفاعليًا من Prompt داخل Figma Make، ويختبر الشاشات والتنقلات وحالات الاستخدام قبل تحويل الاتجاه المعتمد إلى تصميم منظم داخل Design System.",
            },
            {
              id: "ai-builder-2",
              title: "Build Web Interfaces with v0",
              url: "https://v0.app/",
              note: "يستخدم v0 لإنشاء Web UI باستخدام Prompts وVisual References، ويولد Components وLayouts قابلة للتعديل، ثم يراجع التصميم والكود الناتج مع الفريق التقني.",
            },
            {
              id: "ai-builder-3",
              title: "Build Functional UI Prototypes with Lovable",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لبناء Prototype يعمل فعليًا من وصف الواجهة والـUser Flow، ويمكن ربطه بخدمات مثل Supabase عند الحاجة، بهدف اختبار الفكرة والتفاعلات وليس اعتماد الناتج تلقائيًا كمنتج نهائي.",
            },
            {
              id: "ai-builder-4",
              title: "Build Interactive Websites with Framer AI",
              url: "https://www.framer.com/ai/",
              note: "يستخدم Framer AI لبناء صفحات ومواقع تفاعلية من وصف نصي، ويضبط Responsive Layout وTypography وAnimations، خاصة في Landing Pages وMarketing Websites.",
            },
            {
              id: "ai-builder-5",
              title: "Build UI Prototypes with Replit Agent",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لإنشاء Prototype يعمل في المتصفح من وصف نصي، ويطلب تعديل الواجهات والتفاعلات ويختبر النتيجة مباشرة، مع مراجعة الكود وسلوك التطبيق قبل التسليم.",
            },
          ],
        },
      },

      /* -----------------------------------------------------
       * AI AGENT UI DESIGNER
       * --------------------------------------------------- */

      aiAgent: {
        singleAgent: {
          title: "AI UI Design Agent",
          description:
            "وكيل AI متصل بأدوات التصميم والملفات والـAPIs، يستطيع تنفيذ سلسلة مهام مترابطة مثل فحص Figma Files وتحليل Components وتوليد Design Documentation أو بناء Prototype، مع مراجعة المصمم للنتائج والقرارات النهائية.",
          days: [
            {
              id: "single-agent-day-1",
              title: "Inspect Figma Design Files",
              url: "https://developers.figma.com/docs/",
              note: "يستخدم Agent متصل بـFigma API لقراءة ملفات التصميم والصفحات والـComponents والـStyles، ويستخرج بنية الملف والمكونات المستخدمة ويجهز تقريرًا عن حالته.",
            },
            {
              id: "single-agent-day-2",
              title: "Analyze Design System Consistency",
              url: "https://developers.figma.com/docs/rest-api/",
              note: "يفحص Agent الـComponents وVariables وStyles ويقارن استخدامها بين الشاشات، ويحدد احتمالات وجود ألوان أو Typography أو Spacing غير متوافقة مع Design System.",
            },
            {
              id: "single-agent-day-3",
              title: "Generate Design Documentation",
              url: "https://www.notion.com/product/ai",
              note: "يقرأ Agent معلومات التصميم المعتمدة ويحولها إلى Component Documentation وUsage Guidelines وDesign Decisions داخل Notion، مع إظهار المصادر التي استند إليها.",
            },
            {
              id: "single-agent-day-4",
              title: "Generate UI Variations",
              url: "https://www.figma.com/ai/",
              note: "يستقبل Agent وصف التعديل المطلوب ويجهز بدائل للـLayouts أو Component Variants باستخدام أدوات التصميم المتاحة، ثم يعرضها على المصمم للاختيار بدل اعتماد أي تغيير تلقائيًا.",
            },
            {
              id: "single-agent-day-5",
              title: "Create UI Prototype from Requirements",
              url: "https://v0.app/",
              note: "يقرأ Agent متطلبات Feature أو User Flow ويستخدم v0 لتوليد Prototype أولي، ثم يراجع وجود الشاشات والحالات الأساسية ويجهز رابطًا للمراجعة.",
            },
            {
              id: "single-agent-day-6",
              title: "Perform Visual Design QA",
              url: "https://applitools.com/",
              note: "يشغل Agent Visual Comparison بين التصميم والتنفيذ باستخدام أدوات الاختبار المتاحة، ويجمع الفروقات المحتملة في Spacing وTypography وAlignment ويصنفها حسب الأولوية.",
            },
            {
              id: "single-agent-day-7",
              title: "Generate Accessibility Review",
              url: "https://www.deque.com/axe/",
              note: "يشغل Agent فحوصات Accessibility على الواجهة المتاحة له، ويجمع مشكلات Contrast وLabels وKeyboard Accessibility، ثم يجهز قائمة إصلاحات قابلة للمراجعة.",
            },
            {
              id: "single-agent-day-8",
              title: "Coordinate Design Handoff",
              url: "https://n8n.io/",
              note: "يتصل Agent بـFigma وJira وSlack عبر APIs أو Workflow Automation، ويجمع روابط التصميم والملاحظات والـAssets المطلوبة ويجهز Handoff Tasks للمطورين.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent UI Design System",
          description:
            "نظام يوزع مهام تصميم الواجهات على Agents متخصصين؛ Research Agent يجمع المراجع، Analysis Agent يراجع التصميم، Execution Agent ينفذ النماذج والوثائق، وSupervisor Agent ينسق العمل ويتحقق من المخرجات. يمكن تنسيق هذا النظام باستخدام LangGraph مع ربطه بأدوات التصميم والاختبار.",
          agents: {
            researchAgent: {
              title: "UI Design Research Agent",
              description:
                "متخصص في البحث عن المراجع والأنماط البصرية ودراسة المنافسين والـDesign Systems.",
              days: [
                {
                  id: "research-agent-day-1",
                  title: "Collect Visual Design References",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن مراجع UI مرتبطة بنوع المنتج والمنصة والجمهور المستهدف، ويجمع الروابط والصور والمصادر في تقرير منظم.",
                },
                {
                  id: "research-agent-day-2",
                  title: "Research Competitor Interfaces",
                  url: "https://chatgpt.com/",
                  note: "يجمع معلومات عن واجهات المنافسين ويقارن Navigation وLayouts وComponents والأنماط البصرية، ويعرض نقاط التشابه والاختلاف دون افتراض أن كل اختلاف يمثل فرصة تصميمية.",
                },
                {
                  id: "research-agent-day-3",
                  title: "Explore Design System References",
                  url: "https://m3.material.io/",
                  note: "يبحث في Material Design وApple Human Interface Guidelines ومراجع Design Systems أخرى، ويستخرج الأنماط التي قد تكون مناسبة للمنتج.",
                },
              ],
            },

            analysisAgent: {
              title: "UI Design Analysis Agent",
              description:
                "متخصص في تحليل جودة الواجهات واتساق المكونات وسهولة الوصول والاستجابة لمقاسات الشاشات المختلفة.",
              days: [
                {
                  id: "analysis-agent-day-1",
                  title: "Analyze UI Visual Hierarchy",
                  url: "https://claude.ai/",
                  note: "يفحص Screenshots ويحلل وضوح العناوين والأزرار وتسلسل المحتوى وContrast وSpacing، ويقدم ملاحظات مرتبطة بأجزاء محددة من الواجهة.",
                },
                {
                  id: "analysis-agent-day-2",
                  title: "Audit Design System Consistency",
                  url: "https://developers.figma.com/docs/rest-api/",
                  note: "يقارن Components وVariables وStyles بين الشاشات ويحدد حالات عدم الاتساق المحتملة، مع الإشارة إلى العناصر التي تحتاج مراجعة من UI Designer.",
                },
                {
                  id: "analysis-agent-day-3",
                  title: "Run Accessibility and Visual Tests",
                  url: "https://applitools.com/",
                  note: "ينسق فحوصات Visual Regression وAccessibility باستخدام Applitools وaxe، ويجمع النتائج في تقرير يفرق بين الأخطاء المؤكدة والملاحظات التي تحتاج فحصًا يدويًا.",
                },
              ],
            },

            executionAgent: {
              title: "UI Design Execution Agent",
              description:
                "متخصص في تحويل المتطلبات المعتمدة إلى UI Concepts وPrototypes وDocumentation وتنظيم مهام التسليم.",
              days: [
                {
                  id: "execution-agent-day-1",
                  title: "Generate UI Wireframes",
                  url: "https://uizard.io/",
                  note: "يحول وصف الشاشات والـUser Flow إلى Wireframes أولية باستخدام Uizard، ثم يجهزها للمراجعة قبل اعتماد التصميم.",
                },
                {
                  id: "execution-agent-day-2",
                  title: "Build Functional UI Prototype",
                  url: "https://v0.app/",
                  note: "ينفذ Prototype باستخدام v0 بناءً على المتطلبات والاتجاه البصري المعتمد، ويجهز نسخة قابلة للتجربة لمناقشتها مع Product وFrontend.",
                },
                {
                  id: "execution-agent-day-3",
                  title: "Prepare Component Documentation",
                  url: "https://www.notion.com/product/ai",
                  note: "ينشئ Documentation للمكونات وحالاتها وطرق استخدامها، ويربطها بالتصميم المعتمد حتى يستطيع فريق التطوير الرجوع إليها.",
                },
                {
                  id: "execution-agent-day-4",
                  title: "Prepare Developer Handoff Tasks",
                  url: "https://n8n.io/",
                  note: "يجمع Design Links وAssets وAcceptance Notes ويحولها إلى Handoff Tasks في أداة إدارة العمل، مع ترك مراجعة واختيار ما يتم إرساله للمطور للمصمم.",
                },
              ],
            },

            supervisorAgent: {
              title: "UI Design Supervisor Agent",
              description:
                "يدير دورة عمل الـAgents، ويتحقق من ارتباط المخرجات بالـBrief والـDesign System، ويمنع اعتماد أو نشر تغييرات تصميم دون موافقة المصمم المسؤول.",
              days: [
                {
                  id: "supervisor-agent-day-1",
                  title: "Coordinate UI Design Agents",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "يستخدم LangGraph لتنسيق انتقال المهام بين Research وAnalysis وExecution Agents، ويتأكد من وصول متطلبات التصميم والمراجع والنتائج لكل Agent بالترتيب الصحيح.",
                },
                {
                  id: "supervisor-agent-day-2",
                  title: "Validate Design Outputs",
                  url: "https://www.figma.com/",
                  note: "يقارن المخرجات بالـBrief والـDesign System ومتطلبات Responsive Design، ويطلب إعادة العمل عند وجود اختلافات جوهرية أو معلومات ناقصة.",
                },
                {
                  id: "supervisor-agent-day-3",
                  title: "Review Design QA Results",
                  url: "https://applitools.com/",
                  note: "يجمع نتائج Visual Testing وAccessibility وComponent Checks، ويصنف المشكلات حسب شدتها وتأثيرها ويمنع اعتبار الاختبارات الآلية بديلًا عن المراجعة البشرية.",
                },
                {
                  id: "supervisor-agent-day-4",
                  title: "Manage Design Approval Workflow",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "يدير مراحل المراجعة والاعتماد بين الـAgents والمصمم، ويوقف Workflow عند القرارات التي تتطلب موافقة بشرية مثل اعتماد الاتجاه البصري أو تغيير Design System أو تسليم النسخة النهائية.",
                },
              ],
            },
          },
        },
      },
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
