(() => {
  "use strict";

  /* =========================================================
   * 1. VISUAL DESIGN DATA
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
          note: "تعلم التفكير البصري والتكوين والتواصل البصري وتطوير المفاهيم الإبداعية وتحويل الأفكار إلى حلول تصميمية.",
        },
        {
          id: "youtube-2",
          title: "Satori Graphics",
          url: "https://www.youtube.com/@SatoriGraphics",
          note: "دروس عملية في Visual Design وGraphic Composition وTypography والألوان والأشكال والتصميم الإعلاني.",
        },
        {
          id: "youtube-3",
          title: "Adobe Creative Cloud",
          url: "https://www.youtube.com/@AdobeCreativeCloud",
          note: "تعلم تقنيات التصميم البصري باستخدام Illustrator وPhotoshop وInDesign، ومتابعة أساليب العمل الإبداعي.",
        },
        {
          id: "youtube-4",
          title: "Will Paterson",
          url: "https://www.youtube.com/@willpatersondesign",
          note: "تطوير مهارات التكوين البصري وتصميم الحروف والشعارات وفهم التفاصيل التي تؤثر في جودة التصميم.",
        },
        {
          id: "youtube-5",
          title: "Flux Academy",
          url: "https://www.youtube.com/@FluxAcademy",
          note: "تعلم تطبيق المبادئ البصرية في المواقع والتصميم الرقمي، مع التركيز على Layout وTypography وVisual Hierarchy.",
        },
        {
          id: "youtube-6",
          title: "DesignCourse",
          url: "https://www.youtube.com/@DesignCourse",
          note: "شرح مبادئ التصميم الرقمي والواجهات والتكوين والألوان وتحويل الأفكار إلى تصميمات قابلة للتنفيذ.",
        },
        {
          id: "youtube-7",
          title: "Yes I'm a Designer",
          url: "https://www.youtube.com/@YesImADesigner",
          note: "دروس متخصصة في تقنيات التصميم الجرافيكي والرسم المتجهي ومعالجة الصور واستخدام برامج Adobe.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Adobe",
          url: "https://www.facebook.com/Adobe/",
          note: "متابعة أدوات التصميم والإبداع الرقمي وأعمال المصممين والتحديثات التعليمية.",
        },
        {
          id: "facebook-2",
          title: "Behance",
          url: "https://www.facebook.com/Behance/",
          note: "اكتشاف مشروعات التصميم البصري ومتابعة أعمال المصممين واتجاهات التواصل البصري.",
        },
        {
          id: "facebook-3",
          title: "The Futur",
          url: "https://www.facebook.com/thefuturishere/",
          note: "محتوى عن التفكير الإبداعي والتصميم والتواصل البصري وتطوير المهارات المهنية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Behance",
          url: "https://www.instagram.com/behance/",
          note: "استكشاف مشروعات Visual Design وArt Direction وDigital Design من مصممين حول العالم.",
        },
        {
          id: "instagram-2",
          title: "It's Nice That",
          url: "https://www.instagram.com/itsnicethat/",
          note: "متابعة الأعمال الإبداعية والاتجاهات الحديثة في التصميم الجرافيكي والتوضيح البصري والفنون.",
        },
        {
          id: "instagram-3",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "أفكار عن التفكير البصري والتصميم الإبداعي وتطوير المفاهيم والحلول البصرية.",
        },
        {
          id: "instagram-4",
          title: "Adobe",
          url: "https://www.instagram.com/adobe/",
          note: "مشروعات إبداعية وأفكار تطبيقية في التصميم والرسم والتصوير والإنتاج البصري.",
        },
        {
          id: "instagram-5",
          title: "Awwwards",
          url: "https://www.instagram.com/awwwards/",
          note: "استكشاف التصميمات الرقمية المتميزة والتكوينات البصرية وتجارب المواقع الإبداعية.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Adobe",
          url: "https://www.tiktok.com/@adobe",
          note: "تقنيات سريعة وأفكار إبداعية لاستخدام أدوات التصميم ومعالجة الصور وإنشاء المحتوى البصري.",
        },
        {
          id: "tiktok-2",
          title: "The Futur",
          url: "https://www.tiktok.com/@thefuturishere",
          note: "محتوى مختصر عن التفكير التصميمي والتكوين البصري وتطوير الأفكار الإبداعية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "AIGA",
          url: "https://www.aiga.org/",
          note: "مجتمع مهني للتصميم والتواصل البصري، يوفر موارد وفعاليات وفرصًا للتعرف على المصممين المحترفين.",
        },
        {
          id: "community-2",
          title: "Behance",
          url: "https://www.behance.net/",
          note: "منصة لعرض ودراسة مشروعات التصميم البصري والإعلانات والتصميم الرقمي والتوضيح والاتجاهات الإبداعية.",
        },
        {
          id: "community-3",
          title: "Dribbble",
          url: "https://dribbble.com/",
          note: "استكشاف أعمال Visual Design وDigital Graphics وIllustration وواجهات المنتجات الرقمية.",
        },
        {
          id: "community-4",
          title: "Design Buddies",
          url: "https://www.designbuddies.community/",
          note: "مجتمع للمصممين لتبادل الخبرات والتواصل ومشاركة الأعمال والحصول على ملاحظات تطويرية.",
        },
        {
          id: "community-5",
          title: "The Dieline",
          url: "https://thedieline.com/",
          note: "مصدر متخصص في تصميم التغليف والتواصل البصري للمنتجات ودراسة تطبيقات التصميم في السوق.",
        },
        {
          id: "community-6",
          title: "Awwwards",
          url: "https://www.awwwards.com/",
          note: "مجتمع ومصدر لدراسة التصميم الرقمي والاتجاهات البصرية وتجارب المواقع الإبداعية.",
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
        title: "Adobe — Graphic Design",
        url: "https://www.adobe.com/creativecloud/design/discover/graphic-design.html",
        note: "فهم أساسيات التصميم البصري والتواصل الجرافيكي وتحويل الرسائل والأفكار إلى محتوى مرئي واضح.",
      },
      {
        id: "knowledge-2",
        title: "AIGA — Design Resources",
        url: "https://www.aiga.org/resources",
        note: "مصادر مهنية لفهم مبادئ التصميم والتواصل البصري والتفكير الإبداعي وممارسات العمل التصميمي.",
      },
      {
        id: "knowledge-3",
        title: "The Futur",
        url: "https://thefutur.com/",
        note: "تعلم التفكير التصميمي وتطوير المفاهيم الإبداعية وفهم العلاقة بين التصميم واحتياجات الجمهور وأهداف الأعمال.",
      },
      {
        id: "knowledge-4",
        title: "Interaction Design Foundation",
        url: "https://www.interaction-design.org/",
        note: "دراسة المبادئ المرتبطة بالإدراك البصري والتصميم المتمحور حول المستخدم والتواصل البصري في المنتجات الرقمية.",
      },
      {
        id: "knowledge-5",
        title: "Google Fonts Knowledge",
        url: "https://fonts.google.com/knowledge",
        note: "فهم Typography واختيار الخطوط وتنسيق النصوص وبناء تسلسل بصري واضح باستخدام الحروف.",
      },
      {
        id: "knowledge-6",
        title: "Material Design 3",
        url: "https://m3.material.io/",
        note: "دراسة أنظمة الألوان والخطوط والأشكال والمكونات والقواعد البصرية المستخدمة في المنتجات الرقمية.",
      },
      {
        id: "knowledge-7",
        title: "Apple Human Interface Guidelines",
        url: "https://developer.apple.com/design/human-interface-guidelines/",
        note: "فهم مبادئ التصميم المرئي والتسلسل البصري والتباعد والأيقونات والتناسق في واجهات التطبيقات.",
      },
      {
        id: "knowledge-8",
        title: "W3C — Web Accessibility Initiative",
        url: "https://www.w3.org/WAI/",
        note: "تعلم مبادئ إمكانية الوصول والتباين ووضوح المحتوى البصري لضمان أن يكون التصميم قابلًا للاستخدام من فئات مختلفة.",
      },
      {
        id: "knowledge-9",
        title: "Nielsen Norman Group",
        url: "https://www.nngroup.com/articles/",
        note: "فهم الإدراك البصري وVisual Hierarchy وقراءة المحتوى وسلوك المستخدم عند التعامل مع التصميمات الرقمية.",
      },
      {
        id: "knowledge-10",
        title: "Smashing Magazine",
        url: "https://www.smashingmagazine.com/",
        note: "مقالات متخصصة في التصميم الرقمي وTypography وLayout وColor Systems وResponsive Design.",
      },
      {
        id: "knowledge-11",
        title: "Laws of UX",
        url: "https://lawsofux.com/",
        note: "فهم المبادئ النفسية والإدراكية التي تؤثر على طريقة استقبال المستخدم للعناصر والمعلومات البصرية.",
      },
      {
        id: "knowledge-12",
        title: "Web.dev — Design",
        url: "https://web.dev/learn/design/",
        note: "تعلم أساسيات التصميم للويب، بما يشمل Responsive Design وTypography والتباين وتجربة العرض عبر الأجهزة.",
      },
      {
        id: "knowledge-13",
        title: "Canva Design School",
        url: "https://www.canva.com/designschool/",
        note: "دروس ومصادر لتطوير مهارات التكوين والألوان والخطوط وتصميم المواد البصرية والتسويقية.",
      },
      {
        id: "knowledge-14",
        title: "The Dieline",
        url: "https://thedieline.com/",
        note: "دراسة تصميم التغليف والاتجاهات البصرية وتطبيقات التصميم على المنتجات والعبوات.",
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
          title: "Hand-Drawn Illustrations",
          year: "قبل 1900s",
          url: "",
          note: "إنشاء الرسومات والزخارف والعناصر البصرية يدويًا باستخدام الأقلام والألوان والأحبار، وكانت أساسًا لإنتاج الإعلانات والملصقات والمواد المطبوعة.",
        },
        {
          id: "before-2",
          title: "Letterpress and Manual Typography",
          year: "1900s",
          url: "",
          note: "ترتيب الحروف والقوالب الطباعية يدويًا لإنتاج العناوين والنصوص المطبوعة، مع التحكم في أحجام الخطوط والمسافات والتكوين البصري.",
        },
        {
          id: "before-3",
          title: "Screen Printing",
          year: "1900s",
          url: "",
          note: "استخدام الشاشات والقوالب لنقل الألوان والرسومات إلى الورق والأقمشة والمواد المختلفة، وهي تقنية مهمة في إنتاج الملصقات والمواد الدعائية.",
        },
        {
          id: "before-4",
          title: "Photographic Darkroom",
          year: "1900s",
          url: "",
          note: "تحميض الصور ومعالجتها داخل غرف مظلمة باستخدام المواد الكيميائية والتحكم في التعريض والإضاءة، وهي من المراحل التاريخية لتطور معالجة الصور الرقمية.",
        },
        {
          id: "before-5",
          title: "Cut-and-Paste Graphic Layout",
          year: "1950s",
          url: "",
          note: "تجميع الصور والعناوين والنصوص يدويًا باستخدام المقص والمواد اللاصقة لإعداد Layouts الإعلانات والمجلات والملصقات قبل الطباعة.",
        },
        {
          id: "before-6",
          title: "Phototypesetting",
          year: "1960s",
          url: "",
          note: "إنتاج الحروف والنصوص باستخدام تقنيات التصوير الضوئي بدلًا من القوالب المعدنية، مما أتاح مرونة أكبر في أحجام الخطوط وتنسيق المطبوعات.",
        },
        {
          id: "before-7",
          title: "Airbrush Illustration",
          year: "1970s",
          url: "",
          note: "استخدام أدوات رش الألوان لإنتاج التدرجات والمؤثرات الواقعية والإعلانات الفنية، خصوصًا في الملصقات والأعمال التجارية قبل انتشار برامج معالجة الصور.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "CorelDRAW",
          year: 1989,
          url: "https://www.coreldraw.com/",
          note: "تصميم الرسومات المتجهة والمواد المطبوعة واللافتات والعناصر البصرية المستخدمة في الإنتاج والطباعة.",
        },
        {
          id: "tool-2",
          title: "Adobe Photoshop",
          year: 1990,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور وتصميم الإعلانات والمواد البصرية وتركيب العناصر وإنشاء التصميمات الرقمية والـPhoto Manipulation.",
        },
        {
          id: "tool-3",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "إنشاء الرسومات المتجهة والأيقونات والأشكال والإنفوجرافيك والعناصر البصرية القابلة للتكبير دون فقدان الجودة.",
        },
        {
          id: "tool-4",
          title: "Adobe InDesign",
          year: 1999,
          url: "https://www.adobe.com/products/indesign.html",
          note: "تصميم المجلات والكتيبات والملفات التعريفية والمواد التحريرية والمطبوعات متعددة الصفحات.",
        },
        {
          id: "tool-5",
          title: "Adobe After Effects",
          year: 1993,
          url: "https://www.adobe.com/products/aftereffects.html",
          note: "تحريك العناصر والتصميمات البصرية وإنشاء Motion Graphics والمحتوى المرئي المتحرك.",
        },
        {
          id: "tool-6",
          title: "Pinterest",
          year: 2010,
          url: "https://www.pinterest.com/",
          note: "جمع المراجع البصرية وإنشاء Moodboards واستكشاف أساليب التصميم والتكوين والألوان والتصوير.",
        },
        {
          id: "tool-7",
          title: "Behance",
          year: 2006,
          url: "https://www.behance.net/",
          note: "اكتشاف مشروعات التصميم البصري ودراسة Case Studies وطريقة عرض الأعمال الإبداعية وبناء Portfolio.",
        },
        {
          id: "tool-8",
          title: "Dribbble",
          year: 2009,
          url: "https://dribbble.com/",
          note: "استكشاف أعمال التصميم الرقمي والرسوم والأيقونات والتكوينات البصرية وواجهات المنتجات.",
        },
        {
          id: "tool-9",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "البحث عن الخطوط وتجربة عائلات Typography مناسبة للتصميمات العربية والإنجليزية.",
        },
        {
          id: "tool-10",
          title: "Adobe Color",
          year: 2006,
          url: "https://color.adobe.com/",
          note: "إنشاء لوحات الألوان واستكشاف العلاقات اللونية وتجربة Color Harmonies واستخراج الألوان من الصور.",
        },
        {
          id: "tool-11",
          title: "Adobe Fonts",
          year: 2009,
          url: "https://fonts.adobe.com/",
          note: "اكتشاف الخطوط الاحترافية واختيار عائلات مناسبة للمطبوعات والتصميمات الرقمية.",
        },
        {
          id: "tool-12",
          title: "Unsplash",
          year: 2013,
          url: "https://unsplash.com/",
          note: "الحصول على صور فوتوغرافية مرجعية ومواد بصرية للمشروعات والتصميمات، مع مراجعة شروط الترخيص لكل استخدام.",
        },
        {
          id: "tool-13",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "توليد لوحات ألوان متناسقة وتجربة تركيبات لونية مختلفة للمشروعات البصرية.",
        },
        {
          id: "tool-14",
          title: "Affinity Designer",
          year: 2014,
          url: "https://www.affinity.studio/",
          note: "إنشاء الرسومات المتجهة والتصميمات الجرافيكية والعناصر البصرية والمواد التسويقية.",
        },
        {
          id: "tool-15",
          title: "Affinity Photo",
          year: 2015,
          url: "https://www.affinity.studio/",
          note: "معالجة الصور وتحريرها وتنفيذ التركيبات البصرية والتعديلات الاحترافية على الصور.",
        },
        {
          id: "tool-16",
          title: "Pexels",
          year: 2014,
          url: "https://www.pexels.com/",
          note: "البحث عن صور وفيديوهات مرجعية لاستخدامها في التصميمات والعروض والمحتوى البصري وفق شروط الترخيص.",
        },
        {
          id: "tool-17",
          title: "Figma",
          year: 2015,
          url: "https://www.figma.com/",
          note: "إنشاء التصميمات الرقمية والتكوينات البصرية والـLayouts وتنظيم المكونات والأصول ومشاركتها مع فرق العمل.",
        },
        {
          id: "tool-18",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إنشاء التصميمات التسويقية والاجتماعية والعروض التقديمية والمواد البصرية باستخدام قوالب وأدوات جاهزة.",
        },
        {
          id: "tool-19",
          title: "FontBase",
          year: 2015,
          url: "https://fontba.se/",
          note: "تنظيم وإدارة مكتبات الخطوط ومقارنة الخيارات المستخدمة في مشروعات التصميم.",
        },
        {
          id: "tool-20",
          title: "Eagle",
          year: 2017,
          url: "https://en.eagle.cool/",
          note: "جمع وتنظيم الصور والمراجع والخطوط والأصول البصرية في مكتبة مرئية سهلة البحث.",
        },
        {
          id: "tool-21",
          title: "LottieFiles",
          year: 2017,
          url: "https://lottiefiles.com/",
          note: "اكتشاف وإدارة الرسوم المتحركة الخفيفة واستخدامها في التصميمات والتجارب الرقمية.",
        },
        {
          id: "tool-22",
          title: "Iconify",
          year: 2018,
          url: "https://iconify.design/",
          note: "البحث عن الأيقونات ومجموعاتها واستخدامها في التصميمات الرقمية والمواد البصرية.",
        },
        {
          id: "tool-23",
          title: "Artboard Studio",
          year: 2019,
          url: "https://artboard.studio/",
          note: "إنشاء عروض واقعية للتصميمات وتطبيقها على المنتجات والعبوات والمواد التسويقية.",
        },
        {
          id: "tool-24",
          title: "Mockup World",
          year: 2015,
          url: "https://www.mockupworld.co/",
          note: "الحصول على Mockups لعرض التصميمات على المطبوعات والمنتجات والأجهزة والمواد التسويقية.",
        },
        {
          id: "tool-25",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تنظيم جلسات التفكير الإبداعي وجمع الأفكار والمراجع وبناء Moodboards وتطوير المفاهيم.",
        },
        {
          id: "tool-26",
          title: "WhatTheFont",
          year: 2009,
          url: "https://www.myfonts.com/pages/whatthefont",
          note: "التعرف على الخطوط من الصور واستخدام النتائج للبحث عن الخطوط المناسبة أو البدائل المشابهة.",
        },
        {
          id: "tool-27",
          title: "Stark",
          year: 2017,
          url: "https://www.getstark.co/",
          note: "فحص التباين وإمكانية الوصول والتأكد من وضوح الألوان والعناصر البصرية في التصميمات الرقمية.",
        },
        {
          id: "tool-28",
          title: "WebAIM Contrast Checker",
          year: 2001,
          url: "https://webaim.org/resources/contrastchecker/",
          note: "اختبار التباين بين ألوان النص والخلفية للتأكد من وضوح المحتوى البصري وفق معايير WCAG.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://firefly.adobe.com/",
          note: "توليد الصور والخلفيات والعناصر البصرية باستخدام Text-to-Image، وتنفيذ Generative Fill لتعديل الصور وتوسيعها واستكشاف اتجاهات فنية مختلفة.",
        },
        {
          id: "ai-2",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد صور ومفاهيم بصرية من الأوصاف النصية، واستكشاف Art Directions وMoodboards وأفكار الحملات والتكوينات الفنية.",
        },
        {
          id: "ai-3",
          title: "DALL·E",
          year: 2021,
          url: "https://openai.com/",
          note: "توليد صور من الأوصاف النصية وتعديل الصور واستكشاف أفكار إبداعية للعناصر والخلفيات والمشاهد البصرية.",
        },
        {
          id: "ai-4",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تطوير Creative Concepts وDesign Directions وكتابة Image Prompts، وتحليل المراجع البصرية واقتراح أفكار للألوان والتكوين والـVisual Hierarchy.",
        },
        {
          id: "ai-5",
          title: "Canva Magic Studio",
          year: 2023,
          url: "https://www.canva.com/magic/",
          note: "استخدام أدوات AI لتوليد الصور وتعديل التصميمات وإزالة الخلفيات وتغيير أحجام المواد البصرية وتسريع إنتاج المحتوى التسويقي.",
        },
        {
          id: "ai-6",
          title: "Ideogram",
          year: 2023,
          url: "https://ideogram.ai/",
          note: "توليد تصميمات وصور من الأوصاف النصية، مع إمكانيات مفيدة لإنشاء Typography داخل الصور واستكشاف أفكار الملصقات والإعلانات.",
        },
        {
          id: "ai-7",
          title: "Recraft",
          year: 2023,
          url: "https://www.recraft.ai/",
          note: "توليد الرسومات المتجهة والأيقونات والرسومات التوضيحية والأصول البصرية، مع أدوات تساعد في الحفاظ على أسلوب بصري متناسق.",
        },
        {
          id: "ai-8",
          title: "Leonardo AI",
          year: 2023,
          url: "https://leonardo.ai/",
          note: "توليد الصور والأصول البصرية واستكشاف أنماط فنية مختلفة، وإنشاء عناصر يمكن استخدامها في الحملات والمواد الإبداعية.",
        },
        {
          id: "ai-9",
          title: "Krea AI",
          year: 2023,
          url: "https://www.krea.ai/",
          note: "توليد الصور وتحسين جودتها وتجربة التعديلات البصرية في الوقت الفعلي، مع أدوات لاستكشاف الأساليب الفنية والتكوينات.",
        },
        {
          id: "ai-10",
          title: "Magnific AI",
          year: 2023,
          url: "https://magnific.ai/",
          note: "تحسين الصور ورفع دقتها وإضافة تفاصيل بصرية باستخدام AI، مع ضرورة مراجعة التفاصيل الناتجة للحفاظ على دقة المنتج أو العنصر الأصلي.",
        },
        {
          id: "ai-11",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل الصور والمراجع البصرية وتطوير الأفكار وكتابة Prompts وتوليد اتجاهات تصميمية أولية.",
        },
        {
          id: "ai-12",
          title: "Ideogram Canvas",
          year: 2024,
          url: "https://ideogram.ai/",
          note: "تعديل وتوسيع التكوينات البصرية واستكشاف بدائل للتصميمات، مع استخدام إمكانيات التوليد لتحسين الأفكار الموجودة.",
        },
        {
          id: "ai-13",
          title: "FLUX",
          year: 2024,
          url: "https://bfl.ai/",
          note: "نماذج توليد صور من الأوصاف النصية تُستخدم في إنتاج الصور الإبداعية والتحكم في التكوين والأسلوب البصري، ويمكن دمجها في Workflows مخصصة.",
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
        title: "Visual Design Brief Analysis",
        note: "استلم Brief لمشروع تصميم افتراضي، وحدد الهدف والجمهور والرسالة الأساسية والمنصة المطلوبة والمخرجات المتوقعة قبل البدء في التنفيذ.",
      },
      {
        id: "practice-2",
        title: "Visual Research",
        note: "اجمع مراجع بصرية من Behance وDribbble وPinterest، وصنفها حسب الأسلوب والتكوين والألوان والخطوط، واستخرج الاتجاهات المناسبة للمشروع.",
      },
      {
        id: "practice-3",
        title: "Visual Moodboard",
        note: "أنشئ Moodboard يحدد الاتجاه البصري للمشروع من خلال الصور والألوان والخطوط والأشكال والملمس والتكوينات.",
      },
      {
        id: "practice-4",
        title: "Visual Hierarchy Exercise",
        note: "صمم إعلانًا يحتوي على عنوان ورسالة وصورة وCall to Action، واختبر ترتيب العناصر باستخدام الحجم والوزن واللون والتباين.",
      },
      {
        id: "practice-5",
        title: "Composition and Layout",
        note: "أنشئ عدة تكوينات لنفس المحتوى باستخدام Grid Systems وAlignment وSpacing وBalance، وقارن بينها من حيث الوضوح والتوازن.",
      },
      {
        id: "practice-6",
        title: "Color Theory Application",
        note: "صمم ثلاث نسخ من نفس التصميم باستخدام Color Harmonies مختلفة، مثل Complementary وAnalogous وTriadic، وقارن تأثير كل لوحة.",
      },
      {
        id: "practice-7",
        title: "Typography Exploration",
        note: "صمم مجموعة من العناوين باستخدام خطوط وأوزان وأحجام مختلفة، واختبر وضوح النص والتسلسل البصري والتوافق بين الخطوط.",
      },
      {
        id: "practice-8",
        title: "Arabic and English Layout",
        note: "صمم إعلانًا ثنائي اللغة، ووازن بين اتجاه RTL وLTR والمحاذاة والأحجام والمسافات دون التأثير على وضوح أي لغة.",
      },
      {
        id: "practice-9",
        title: "Shape Language Development",
        note: "أنشئ مجموعة أشكال هندسية وعناصر بصرية بأسلوب موحد، واستخدمها في تصميم Poster أو Social Media Graphic.",
      },
      {
        id: "practice-10",
        title: "Visual Contrast Exercise",
        note: "أنشئ تصميمًا يعتمد على Contrast في الحجم واللون والوزن والاتجاه والمساحات، ثم اختبر مدى وضوح العنصر الأساسي.",
      },
      {
        id: "practice-11",
        title: "Poster Design",
        note: "صمم Poster لفعالية أو حملة ثقافية، بداية من تحديد الفكرة الرئيسية وحتى اختيار التكوين والخطوط والصور والألوان.",
      },
      {
        id: "practice-12",
        title: "Social Media Visual Design",
        note: "أنشئ مجموعة منشورات وStories لحملة تسويقية، مع الحفاظ على Visual Consistency وتنوع التكوينات بين التصميمات.",
      },
      {
        id: "practice-13",
        title: "Digital Advertising Creatives",
        note: "صمم مجموعة إعلانات رقمية لنفس المنتج، مع اختبار أكثر من Visual Concept وصورة وعنوان وتوزيع للعناصر.",
      },
      {
        id: "practice-14",
        title: "Editorial Layout Design",
        note: "صمم صفحات لمجلة أو تقرير باستخدام Typography Hierarchy وColumns وGrid وImage Placement مع مراعاة سهولة القراءة.",
      },
      {
        id: "practice-15",
        title: "Infographic Design",
        note: "حول مجموعة بيانات أو معلومات إلى Infographic واضح، واستخدم الأيقونات والأرقام والألوان والتسلسل البصري لتسهيل الفهم.",
      },
      {
        id: "practice-16",
        title: "Data Visualization",
        note: "اعرض بيانات بسيطة في رسوم بيانية باستخدام Bar Charts وLine Charts وPie Charts، واختر طريقة العرض التي توصل المعلومة بدقة.",
      },
      {
        id: "practice-17",
        title: "Photo Editing and Retouching",
        note: "عالج مجموعة صور باستخدام Photoshop، واضبط Exposure وContrast وColor Balance وRetouching مع الحفاظ على مظهر طبيعي.",
      },
      {
        id: "practice-18",
        title: "Image Composition",
        note: "أنشئ تصميمًا يجمع أكثر من صورة وعنصر باستخدام Cropping وMasking وLayering وBlending، مع الحفاظ على وحدة المشهد.",
      },
      {
        id: "practice-19",
        title: "Digital Illustration",
        note: "أنشئ Illustration بسيطًا يعبر عن فكرة أو رسالة، وحدد أسلوب الرسم والألوان والخطوط وطريقة استخدامه داخل التصميم.",
      },
      {
        id: "practice-20",
        title: "Icon Design System",
        note: "صمم مجموعة أيقونات مرتبطة بموضوع واحد، مع توحيد Stroke Width وGrid وCorner Style والنسب البصرية.",
      },
      {
        id: "practice-21",
        title: "Presentation Visual Design",
        note: "صمم Presentation من عدة شرائح لعرض مشروع أو فكرة تجارية، مع تنظيم المعلومات واستخدام الصور والرسوم والتسلسل البصري.",
      },
      {
        id: "practice-22",
        title: "Landing Page Visual Design",
        note: "صمم تصورًا بصريًا لصفحة Landing Page، يشمل Hero Section وFeatures وTestimonials وCTA، مع الحفاظ على التناسق والوضوح.",
      },
      {
        id: "practice-23",
        title: "Responsive Visual Adaptation",
        note: "أعد تصميم نفس المحتوى لمقاسات Desktop وTablet وMobile، وعدل التكوين والأحجام والمسافات بما يناسب كل شاشة.",
      },
      {
        id: "practice-24",
        title: "Motion Graphics Basics",
        note: "حول تصميمًا ثابتًا إلى Motion Graphic قصير باستخدام After Effects، مع تحريك النصوص والأشكال والعناصر بطريقة تخدم الرسالة.",
      },
      {
        id: "practice-25",
        title: "Visual Campaign System",
        note: "أنشئ نظامًا بصريًا لحملة تسويقية يتضمن Key Visual رئيسيًا وتطبيقات متعددة للإعلانات والمنشورات والمواد الترويجية.",
      },
      {
        id: "practice-26",
        title: "Visual Consistency Audit",
        note: "راجع مجموعة تصميمات لنفس المشروع، وحدد الاختلافات في الألوان والخطوط والتكوينات والصور، ثم ضع قواعد للحفاظ على الاتساق.",
      },
      {
        id: "practice-27",
        title: "Accessibility Review",
        note: "اختبر تباين الألوان وحجم النصوص ووضوح الأيقونات وقابلية قراءة المعلومات، ثم عدل التصميم لتحسين إمكانية الوصول.",
      },
      {
        id: "practice-28",
        title: "Print-Ready Design",
        note: "جهز تصميم Poster أو Brochure للطباعة، واضبط CMYK وBleed وMargins وResolution وExport Settings.",
      },
      {
        id: "practice-29",
        title: "Creative Design Variations",
        note: "طور ثلاث Visual Directions مختلفة لنفس الـ Brief، مع تغيير أسلوب التكوين والألوان والصور والخطوط، ثم اشرح مميزات كل اتجاه.",
      },
      {
        id: "practice-30",
        title: "Complete Visual Design Case Study",
        note: "نفذ مشروعًا بصريًا متكاملًا من تحليل الـ Brief والبحث وتطوير المفهوم وحتى التصميمات النهائية والتطبيقات والعرض الاحترافي للعمل.",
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
        note: "كل العناصر تبدو بنفس الأهمية. حدد الرسالة الأساسية، ثم استخدم الحجم والوزن واللون والتباين والمسافات لتوجيه عين المشاهد بالترتيب الصحيح.",
      },
      {
        id: "troubleshooting-2",
        title: "Cluttered Layout",
        note: "التصميم مزدحم ويصعب فهمه. احذف العناصر غير الضرورية، وزد White Space، وأعد توزيع المحتوى باستخدام Grid واضح.",
      },
      {
        id: "troubleshooting-3",
        title: "Poor Color Combination",
        note: "الألوان تتعارض أو لا تحقق التوازن المطلوب. راجع Color Harmony وColor Temperature وContrast، واختبر اللوحة على التصميم الفعلي.",
      },
      {
        id: "troubleshooting-4",
        title: "Low Text Readability",
        note: "النص يصعب قراءته بسبب حجم الخط أو نوعه أو الخلفية. عدل Typography وLine Height وLetter Spacing والتباين بين النص والخلفية.",
      },
      {
        id: "troubleshooting-5",
        title: "Inconsistent Typography",
        note: "التصميم يستخدم خطوطًا وأوزانًا كثيرة دون نظام. حدد Typography Scale، وقلل عدد الخطوط والأوزان، وثبت قواعد العناوين والنصوص.",
      },
      {
        id: "troubleshooting-6",
        title: "Poor Composition Balance",
        note: "هناك جانب مزدحم وآخر فارغ أو توزيع العناصر غير متوازن. راجع Visual Weight وAlignment وGrid وأعد ترتيب العناصر.",
      },
      {
        id: "troubleshooting-7",
        title: "Misaligned Elements",
        note: "العناصر لا تتبع خطوطًا تنظيمية واضحة. استخدم Grid وGuides وSmart Guides، وراجع المحاذاة والمسافات بين العناصر.",
      },
      {
        id: "troubleshooting-8",
        title: "Weak Visual Focus",
        note: "المشاهد لا يعرف أين ينظر أولًا. حدد Focal Point واضحًا، وقلل المنافسة حوله، واستخدم Contrast وScale لتأكيد أهميته.",
      },
      {
        id: "troubleshooting-9",
        title: "Low-Quality Images",
        note: "الصور مشوشة أو منخفضة الدقة. استبدلها بمصادر مناسبة، واستخدم Resolution ملائمًا للاستخدام الرقمي أو الطباعة، وتجنب تكبير الصور الصغيرة بصورة مبالغ فيها.",
      },
      {
        id: "troubleshooting-10",
        title: "Unnatural Photo Manipulation",
        note: "تركيب الصور يبدو غير واقعي بسبب اختلاف الإضاءة أو الظلال أو المنظور. راجع Light Direction وColor Matching وPerspective وEdge Blending.",
      },
      {
        id: "troubleshooting-11",
        title: "Inconsistent Icon Style",
        note: "الأيقونات تختلف في سماكة الخطوط أو الأسلوب أو النسب. استخدم Icon Set موحدًا أو أعد تصميمها وفق Grid وStroke Rules ثابتة.",
      },
      {
        id: "troubleshooting-12",
        title: "Poor Image Cropping",
        note: "قص الصور يؤدي إلى فقدان عناصر مهمة أو تشويه التكوين. راجع Focal Point وAspect Ratio وSafe Areas، واختبر القص على جميع المقاسات.",
      },
      {
        id: "troubleshooting-13",
        title: "Design Does Not Match the Brief",
        note: "التصميم جذاب لكنه لا يحقق المطلوب. ارجع إلى أهداف الـ Brief والجمهور والرسالة الأساسية، وقيم كل عنصر وفق وظيفته داخل المشروع.",
      },
      {
        id: "troubleshooting-14",
        title: "Visual Style Does Not Match the Audience",
        note: "الأسلوب البصري لا يناسب الجمهور المستهدف. راجع خصائص الجمهور وسياق استخدام التصميم وتوقعاته، ثم اختبر اتجاهًا بصريًا أكثر ملاءمة.",
      },
      {
        id: "troubleshooting-15",
        title: "Arabic and English Layout Problems",
        note: "النصوص العربية والإنجليزية غير متوازنة أو اتجاهاتها غير صحيحة. راجع RTL وLTR والمحاذاة وترتيب العناصر والخطوط المستخدمة.",
      },
      {
        id: "troubleshooting-16",
        title: "Design Looks Generic",
        note: "التصميم يشبه قوالب منتشرة ولا يمتلك شخصية واضحة. أعد تطوير Visual Concept مميز، وابتعد عن الاعتماد الكامل على القوالب والعناصر الجاهزة.",
      },
      {
        id: "troubleshooting-17",
        title: "Too Many Visual Effects",
        note: "استخدام الظلال والتدرجات والـ Glow والتأثيرات يشتت الانتباه. احتفظ بالتأثيرات التي تخدم الرسالة فقط، وراجع التصميم بنسخة أبسط.",
      },
      {
        id: "troubleshooting-18",
        title: "Poor Responsive Adaptation",
        note: "التصميم يبدو جيدًا على Desktop لكنه غير مناسب للموبايل. أعد ترتيب العناصر حسب الأولوية، واضبط الأحجام والمسافات والقص لكل Breakpoint.",
      },
      {
        id: "troubleshooting-19",
        title: "Inconsistent Campaign Visuals",
        note: "تصميمات الحملة لا تبدو مرتبطة ببعضها. حدد Key Visual وقواعد ثابتة للألوان والخطوط والتكوين والصور، وطبقها على كل المخرجات.",
      },
      {
        id: "troubleshooting-20",
        title: "Weak Call to Action",
        note: "الـ CTA غير واضح أو لا يجذب الانتباه. راجع موقعه وحجمه ولونه ونصه والتباين حوله، وتأكد من ارتباطه بهدف التصميم.",
      },
      {
        id: "troubleshooting-21",
        title: "Poor Data Visualization",
        note: "الرسوم البيانية تعرض البيانات بطريقة مربكة أو مضللة. اختر Chart Type مناسبًا، وراجع المحاور والتسميات والمقاييس ودقة البيانات.",
      },
      {
        id: "troubleshooting-22",
        title: "Inconsistent Design Across Platforms",
        note: "التصميمات تختلف بصورة غير مقصودة بين المنصات. أنشئ قواعد مرئية موحدة، وراجع نسخ Desktop وMobile وSocial Media وPrint.",
      },
      {
        id: "troubleshooting-23",
        title: "Accessibility and Contrast Issues",
        note: "بعض العناصر لا تظهر بوضوح لأصحاب مشكلات الرؤية. اختبر Contrast Ratios وحجم الخطوط ووضوح الأيقونات، وعدل الألوان عند الحاجة.",
      },
      {
        id: "troubleshooting-24",
        title: "Print Color Mismatch",
        note: "الألوان المطبوعة تختلف عن التصميم على الشاشة. راجع Color Mode وCMYK Profile ونوع الورق وإعدادات الطباعة، واطلب Proof قبل الإنتاج.",
      },
      {
        id: "troubleshooting-25",
        title: "Incorrect Export Settings",
        note: "الملف النهائي يظهر بجودة ضعيفة أو أبعاد غير صحيحة. راجع File Format وResolution وColor Profile وExport Scale حسب الاستخدام.",
      },
      {
        id: "troubleshooting-26",
        title: "Oversized File and Performance Issues",
        note: "ملفات التصميم كبيرة أو بطيئة في التحميل. اضغط الصور واستخدم صيغًا مناسبة مثل WebP وSVG، وقلل العناصر غير الضرورية والطبقات الثقيلة.",
      },
      {
        id: "troubleshooting-27",
        title: "Client Feedback Conflicts",
        note: "العميل يقدم ملاحظات متعارضة. اجمع الملاحظات وصنفها حسب الأولوية، وارجع إلى الهدف والـ Brief، وقدم بدائل تشرح أثر كل اختيار.",
      },
      {
        id: "troubleshooting-28",
        title: "Design Looks Good but Does Not Communicate",
        note: "التصميم جميل بصريًا لكنه لا يوصل الرسالة. راجع وضوح الفكرة والعلاقة بين النص والصورة والتكوين، واختبر فهم التصميم مع أشخاص من الجمهور المستهدف.",
      },
      {
        id: "troubleshooting-29",
        title: "Missing Source Files and Assets",
        note: "ملفات المشروع غير منظمة أو بعض الصور والخطوط مفقودة. اجمع الأصول المستخدمة، ونظم المجلدات، واحتفظ بالملفات الأصلية والنسخ النهائية.",
      },
      {
        id: "troubleshooting-30",
        title: "Design Quality Inconsistency",
        note: "مستوى الجودة يختلف بين أجزاء المشروع. أنشئ Checklist للمراجعة تشمل المحاذاة والتباعد والألوان والخطوط والدقة والتصدير، ونفذ Final Visual QA قبل التسليم.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Visual Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Reviewing Design Briefs",
          url: "https://www.adobe.com/creativecloud/design/discover/design-brief.html",
          note: "يبدأ يومه بمراجعة طلبات التصميم وفهم الهدف والجمهور والرسالة والمقاسات المطلوبة، ويسجل أي تفاصيل ناقصة قبل البدء في التنفيذ.",
        },
        {
          id: "junior-day-2",
          title: "Visual Research and References",
          url: "https://www.behance.net/",
          note: "يجمع مراجع من Behance وPinterest وDribbble، ويبحث عن أساليب وتكوينات مناسبة للمشروع، ثم يشاركها مع المصمم المسؤول.",
        },
        {
          id: "junior-day-3",
          title: "Preparing Moodboards",
          url: "https://www.adobe.com/creativecloud/design/discover/mood-board.html",
          note: "ينظم الصور والألوان والخطوط والمراجع في Moodboard تساعد الفريق على تحديد الاتجاه البصري المناسب.",
        },
        {
          id: "junior-day-4",
          title: "Creating Social Media Designs",
          url: "https://www.canva.com/learn/social-media-design/",
          note: "ينفذ منشورات وStories وفق المقاسات والـ Templates المعتمدة، ويتأكد من وضوح الرسالة وتناسق العناصر.",
        },
        {
          id: "junior-day-5",
          title: "Typography Adjustments",
          url: "https://helpx.adobe.com/illustrator/using/formatting-type.html",
          note: "يضبط أحجام الخطوط والأوزان والمسافات والمحاذاة في التصميمات، ويتأكد من وضوح العناوين والنصوص.",
        },
        {
          id: "junior-day-6",
          title: "Color and Composition Updates",
          url: "https://helpx.adobe.com/illustrator/using/color.html",
          note: "ينفذ تعديلات على الألوان والتكوينات البصرية بناءً على توجيهات Senior Designer، ويراجع التوازن والتباين.",
        },
        {
          id: "junior-day-7",
          title: "Image Editing",
          url: "https://www.adobe.com/learn/photoshop",
          note: "يعالج الصور ويزيل العيوب البسيطة ويضبط الإضاءة والألوان والقص باستخدام Photoshop.",
        },
        {
          id: "junior-day-8",
          title: "Creating Visual Assets",
          url: "https://www.adobe.com/learn/illustrator",
          note: "يصمم أيقونات وأشكالًا وعناصر رسومية مساندة باستخدام Illustrator، ويلتزم بالأسلوب البصري المعتمد.",
        },
        {
          id: "junior-day-9",
          title: "Ad Creative Production",
          url: "https://www.facebook.com/business/learn",
          note: "ينفذ نسخًا مختلفة من الإعلانات الرقمية وفق المقاسات المطلوبة، ويجهز بدائل بصرية للنصوص والصور والعناصر.",
        },
        {
          id: "junior-day-10",
          title: "Presentation Design Support",
          url: "https://support.microsoft.com/powerpoint",
          note: "يساعد في تجهيز شرائح العروض التقديمية، وينظم النصوص والصور والرسوم البيانية وفق التسلسل البصري المطلوب.",
        },
        {
          id: "junior-day-11",
          title: "Responsive Design Adaptation",
          url: "https://www.figma.com/resource-library/responsive-design/",
          note: "يعدل التصميمات لمقاسات مختلفة مثل Desktop وMobile وStories، ويتأكد من عدم اختفاء العناصر المهمة أو ضعف وضوحها.",
        },
        {
          id: "junior-day-12",
          title: "Receiving and Applying Feedback",
          url: "https://www.figma.com/best-practices/",
          note: "يراجع ملاحظات Senior Designer أو Art Director، وينفذ التعديلات المطلوبة ويتأكد من معالجة كل نقطة قبل إعادة التسليم.",
        },
        {
          id: "junior-day-13",
          title: "Visual Quality Check",
          url: "https://www.nngroup.com/articles/visual-design/",
          note: "يفحص التصميمات قبل التسليم من حيث المحاذاة والتباعد والألوان والخطوط ودقة الصور والمقاسات والأخطاء الكتابية.",
        },
        {
          id: "junior-day-14",
          title: "Exporting and Organizing Files",
          url: "https://helpx.adobe.com/illustrator/using/collecting-assets-exporting.html",
          note: "يصدر التصميمات بالصيغة والمقاسات المطلوبة، وينظم الملفات والأصول والنسخ النهائية داخل مجلدات المشروع.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Understanding Business and Creative Objectives",
          url: "https://www.adobe.com/creativecloud/design/discover/design-brief.html",
          note: "يراجع أهداف المشروع مع مدير التسويق أو العميل، ويحدد الرسالة الأساسية والجمهور المطلوب والتأثير البصري المتوقع من التصميم.",
        },
        {
          id: "senior-day-2",
          title: "Leading Visual Research",
          url: "https://www.behance.net/",
          note: "يقود البحث البصري وتحليل المنافسين والمراجع، ويحدد الاتجاهات المناسبة ويستبعد الأساليب التي لا تخدم أهداف المشروع.",
        },
        {
          id: "senior-day-3",
          title: "Developing Creative Concepts",
          url: "https://www.adobe.com/creativecloud/design/discover/creative-process.html",
          note: "يطور عدة Visual Concepts للمشروع، ويحدد الفكرة المحورية والتكوين والألوان والخطوط وطريقة استخدام الصور والعناصر.",
        },
        {
          id: "senior-day-4",
          title: "Establishing Visual Direction",
          url: "https://www.adobe.com/creativecloud/design/discover/visual-identity.html",
          note: "يحدد Art Direction أو Visual Direction النهائي، ويضع قواعد بصرية واضحة يلتزم بها الفريق في جميع المخرجات.",
        },
        {
          id: "senior-day-5",
          title: "Reviewing Design Concepts",
          url: "https://www.nngroup.com/articles/design-critiques/",
          note: "يراجع التصميمات الأولية ويقيم مدى وضوح الرسالة والتكوين والتسلسل البصري والملاءمة للجمهور، ثم يوجه الفريق نحو التحسينات المطلوبة.",
        },
        {
          id: "senior-day-6",
          title: "Leading Campaign Visual Design",
          url: "https://www.facebook.com/business/learn",
          note: "يشرف على تطوير Key Visual للحملة، ويضمن أن جميع الإعلانات والمنشورات والمواد الترويجية تنتمي إلى نظام بصري واحد.",
        },
        {
          id: "senior-day-7",
          title: "Typography and Color Quality Review",
          url: "https://www.adobe.com/learn/illustrator",
          note: "يراجع أنظمة الألوان والخطوط المستخدمة، ويتأكد من وضوح النصوص والتباين والتوازن والتوافق مع هوية المشروع.",
        },
        {
          id: "senior-day-8",
          title: "Managing Cross-Platform Design",
          url: "https://www.figma.com/resource-library/responsive-design/",
          note: "يشرف على تطبيق التصميم عبر المواقع والتطبيقات والإعلانات والمطبوعات، ويحدد التعديلات اللازمة لكل منصة مع الحفاظ على الاتساق.",
        },
        {
          id: "senior-day-9",
          title: "Reviewing Digital Design Experiences",
          url: "https://www.nngroup.com/articles/visual-design/",
          note: "يراجع التصميمات الرقمية بالتعاون مع UI/UX Designers، ويتأكد من جودة التكوين والـ Layout والـ Responsive Behavior والتفاصيل البصرية.",
        },
        {
          id: "senior-day-10",
          title: "Presenting Creative Directions",
          url: "https://www.adobe.com/creativecloud/design/discover/design-presentation.html",
          note: "يعرض المفاهيم والاتجاهات البصرية على العميل أو أصحاب المصلحة، ويوضح أسباب الاختيارات وعلاقتها بالأهداف والجمهور.",
        },
        {
          id: "senior-day-11",
          title: "Managing Client and Stakeholder Feedback",
          url: "https://www.figma.com/best-practices/",
          note: "يناقش الملاحظات ويحدد التعديلات الضرورية، ويفصل بين المشكلات التصميمية والتفضيلات الشخصية، ويتفق على أولويات التنفيذ.",
        },
        {
          id: "senior-day-12",
          title: "Mentoring Junior Designers",
          url: "https://www.adobe.com/learn",
          note: "يراجع أعمال المصممين الأقل خبرة، ويشرح لهم أسباب التعديلات المطلوبة، ويساعدهم على تطوير مهارات التكوين والتفكير البصري.",
        },
        {
          id: "senior-day-13",
          title: "Visual Quality Assurance",
          url: "https://www.nngroup.com/articles/visual-design/",
          note: "يقود المراجعة النهائية للمخرجات، ويتأكد من جودة الصور والخطوط والألوان والمحاذاة والمقاسات وإعدادات التصدير.",
        },
        {
          id: "senior-day-14",
          title: "Coordinating with Marketing and Product Teams",
          url: "https://www.atlassian.com/team-playbook",
          note: "يتعاون مع فرق التسويق والمحتوى والمنتج والمطورين لضمان أن التصميمات تخدم أهداف الحملات والمنتجات وتجربة المستخدم.",
        },
        {
          id: "senior-day-15",
          title: "Managing Design Priorities and Workload",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يرتب أولويات طلبات التصميم ويوزع المهام على الفريق، ويتابع المواعيد النهائية والاعتمادات والتبعيات بين المشروعات.",
        },
        {
          id: "senior-day-16",
          title: "Exploring New Visual Techniques",
          url: "https://www.behance.net/",
          note: "يتابع أدوات وتقنيات التصميم الجديدة، ويختبر أساليب مناسبة لتحسين الإنتاج البصري وسرعة التنفيذ دون التضحية بالجودة.",
        },
        {
          id: "senior-day-17",
          title: "Production and Delivery Coordination",
          url: "https://helpx.adobe.com/illustrator/using/printing.html",
          note: "يتأكد من جاهزية الملفات الرقمية والمطبوعة، وينسق مع المطابع أو فرق التطوير والإنتاج لحل المشكلات الفنية قبل الإطلاق.",
        },
        {
          id: "senior-day-18",
          title: "Evaluating Visual Performance",
          url: "https://www.facebook.com/business/learn",
          note: "يراجع أداء التصميمات مع فريق التسويق أو المنتج باستخدام مؤشرات مناسبة مثل وضوح الرسالة والتفاعل ومعدلات النقر والتحويل، ويقترح تحسينات بصرية بناءً على النتائج.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Visual Research",
          description:
            "استخدام الذكاء الاصطناعي في البحث عن الاتجاهات البصرية وتحليل المراجع والأساليب الفنية والألوان والتكوينات، وتجهيز أفكار إبداعية مناسبة لهوية المشروع والجمهور المستهدف.",
          days: [
            {
              id: "ai-research-1",
              title: "Explore Visual Design References",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن اتجاهات التصميم والإعلانات والأساليب الفنية المستخدمة في المجال، ويجمع مراجع من مصادر مختلفة مع روابطها. يراجع الأعمال الأصلية ويتأكد من ملاءمتها لهوية المشروع بدل الاعتماد على نتائج البحث وحدها.",
            },
            {
              id: "ai-research-2",
              title: "Analyze Competitor Visual Identities",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في تحليل المراجع البصرية للمنافسين من حيث الألوان والخطوط والتكوين وأسلوب الصور وطريقة عرض المنتجات. ينظم الملاحظات في Competitor Visual Analysis ويحدد فرص التميز البصري.",
            },
            {
              id: "ai-research-3",
              title: "Generate Creative Moodboard Ideas",
              url: "https://www.pinterest.com/",
              note: "يستعين بأدوات AI في استكشاف أفكار للـ Moodboards، ويجمع مراجع الألوان والخامات والإضاءة والتصوير والتكوين. يختار العناصر التي تتناسب مع Creative Brief ويحولها إلى اتجاه بصري واضح.",
            },
            {
              id: "ai-research-4",
              title: "Explore Color Palette Directions",
              url: "https://coolors.co/",
              note: "يستخدم Coolors مع أدوات AI للمساعدة في استكشاف Color Palettes مناسبة للمشروع، ويختبر التباين والعلاقات بين الألوان ومدى توافقها مع الهوية البصرية والاستخدامات المختلفة.",
            },
            {
              id: "ai-research-5",
              title: "Research Typography Combinations",
              url: "https://fonts.google.com/",
              note: "يستعين بالذكاء الاصطناعي في اقتراح مجموعات خطوط مناسبة لطبيعة العلامة التجارية، ويقارن بين الخطوط من حيث الشخصية والوضوح والأوزان والتوافق بين العناوين والنصوص، مع اختبار دعم اللغات المطلوبة.",
            },
            {
              id: "ai-research-6",
              title: "Explore Photography and Lighting Styles",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly لاستكشاف اتجاهات التصوير والإضاءة والخلفيات وزوايا الكاميرا من خلال Prompts وصور مرجعية، بهدف تحديد أسلوب بصري مناسب لحملات المنتجات والإعلانات.",
            },
            {
              id: "ai-research-7",
              title: "Study Visual Trends and Art Styles",
              url: "https://www.behance.net/",
              note: "يستعين بأدوات AI في تصنيف الأفكار والاتجاهات الفنية التي يجمعها من Behance ومراجع التصميم، ويقارن بين الأساليب مثل Minimalism وEditorial Design و3D Illustration وPhotorealistic Compositing لتحديد الاتجاه الأنسب للمشروع.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Visual Design Analysis",
          description:
            "استخدام أدوات الذكاء الاصطناعي في تحليل جودة التصميمات والتكوين والألوان والخطوط والصور، ومراجعة اتساق المخرجات مع الـ Brand Guidelines وأهداف الاتصال البصري.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Visual Composition",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT مع إمكانيات تحليل الصور لمراجعة التكوين البصري وتوزيع العناصر ونقاط التركيز والتوازن والمساحات السلبية. يستفيد من الملاحظات المقترحة كمرحلة مراجعة أولية ويعتمد حكمه التصميمي في التقييم النهائي.",
            },
            {
              id: "ai-analysis-2",
              title: "Review Color Harmony and Contrast",
              url: "https://color.adobe.com/",
              note: "يستخدم Adobe Color لتحليل العلاقات بين الألوان واستكشاف Color Harmony ومراجعة التباين، ويستعين بأدوات AI في اقتراح بدائل لونية عند الحاجة. يتأكد من ملاءمة الألوان للهوية والاستخدام النهائي.",
            },
            {
              id: "ai-analysis-3",
              title: "Evaluate Typography Hierarchy",
              url: "https://chatgpt.com/",
              note: "يستخدم أدوات تحليل الصور والذكاء الاصطناعي لمراجعة وضوح التسلسل الطباعي، والتمييز بين العناوين والنصوص والتفاصيل الثانوية، واكتشاف المشكلات المحتملة في القراءة والمحاذاة والتباعد.",
            },
            {
              id: "ai-analysis-4",
              title: "Detect Visual Asset Quality Issues",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم Photoshop وأدواته المدعومة بالذكاء الاصطناعي لفحص الصور ومعالجة العيوب وتحسين الجودة وإزالة العناصر غير المرغوبة. يراجع الحواف والإضاءة والتفاصيل حتى لا تظهر آثار غير طبيعية بعد المعالجة.",
            },
            {
              id: "ai-analysis-5",
              title: "Review Brand Consistency",
              url: "https://www.frontify.com/",
              note: "يستخدم Frontify لتنظيم Brand Guidelines والأصول المعتمدة، ويستعين بالذكاء الاصطناعي والأتمتة المتاحة للمساعدة في مراجعة استخدام عناصر الهوية. يتحقق من توافق الألوان والخطوط والشعارات مع قواعد العلامة التجارية.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Advertising Creative Variations",
              url: "https://www.facebook.com/business/learn",
              note: "يستخدم أدوات التحليل المدعومة بالذكاء الاصطناعي عند توفرها لمقارنة أداء نسخ الإعلانات المختلفة، مثل اختلاف الصور والتكوين والعناوين. يربط النتائج بمؤشرات مثل CTR وConversion Rate بالتعاون مع Media Buyer بدل افتراض أن التصميم الأعلى تفاعلًا هو الأفضل في كل الحالات.",
            },
            {
              id: "ai-analysis-7",
              title: "Review Image Authenticity and Artifacts",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يفحص الصور المولدة أو المعدلة باستخدام AI لاكتشاف التشوهات البصرية والأجزاء غير المتناسقة ومشكلات الظلال والانعكاسات والتفاصيل الصغيرة، ويتأكد من عدم وجود عناصر غير مقصودة قبل التسليم.",
            },
            {
              id: "ai-analysis-8",
              title: "Prepare Visual Quality Review",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في إعداد Checklist لمراجعة التصميمات من حيث التكوين والتباين ودقة الصور والمحاذاة والالتزام بالهوية والمقاسات. ينفذ المراجعة بنفسه ويتأكد من صحة كل ملاحظة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Visual Design Production",
          description:
            "استخدام أدوات الذكاء الاصطناعي في إنتاج وتطوير الأصول البصرية، ومعالجة الصور، وإنشاء المفاهيم الإبداعية والإعلانات والتصميمات الرقمية والمطبوعات مع الحفاظ على جودة التنفيذ والهوية البصرية.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Creative Visual Concepts",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لتوليد أفكار بصرية متعددة من خلال Prompts تتضمن الموضوع والتكوين والإضاءة والألوان والأسلوب الفني، ثم يختار الاتجاه المناسب ويطوره إلى Creative Concept يخدم الـ Brief.",
            },
            {
              id: "ai-production-2",
              title: "Generate Product and Advertising Images",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly لتوليد صور إعلانية وخلفيات ومشاهد للمنتجات، ويحدد زاوية التصوير والإضاءة والمساحات المخصصة للنصوص. يراجع واقعية المنتج وتفاصيله ويتأكد من عدم تغيير خصائصه الأساسية.",
            },
            {
              id: "ai-production-3",
              title: "Create and Edit Visual Assets",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم Photoshop مع Generative Fill وGenerative Expand والأدوات المدعومة بالذكاء الاصطناعي لتعديل الصور وتوسيع الخلفيات وإزالة العناصر وإنتاج Compositing. يراجع الناتج ويضبط التفاصيل يدويًا للوصول إلى نتيجة احترافية.",
            },
            {
              id: "ai-production-4",
              title: "Generate Illustrations and Graphic Elements",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Illustrator مع خصائص Generative AI المتاحة لتجربة أفكار للأشكال والرسوم والعناصر الجرافيكية، ثم يراجع المسارات والألوان والتفاصيل ويحول العناصر المناسبة إلى Assets قابلة للاستخدام داخل التصميم.",
            },
            {
              id: "ai-production-5",
              title: "Create 3D Visual Concepts",
              url: "https://www.meshy.ai/",
              note: "يستخدم Meshy لتوليد نماذج وخامات ثلاثية الأبعاد من النصوص أو الصور المرجعية، بهدف إنتاج عناصر 3D أولية للإعلانات والمشاهد البصرية. يراجع شكل المجسم والخامات والإضاءة قبل دمجه في التصميم النهائي.",
            },
            {
              id: "ai-production-6",
              title: "Generate Backgrounds and Creative Scenes",
              url: "https://www.freepik.com/ai",
              note: "يستخدم Freepik AI لتوليد خلفيات ومشاهد وعناصر بصرية مساعدة، ويختار النتيجة المناسبة من حيث التكوين والإضاءة والألوان. يعيد ضبط المشهد ليتوافق مع المنتج والـ Brand Direction.",
            },
            {
              id: "ai-production-7",
              title: "Create Social Media Design Variations",
              url: "https://www.canva.com/magic-studio/",
              note: "يستخدم Canva Magic Studio للمساعدة في إنشاء وتعديل نسخ متعددة من التصميمات، وتكييف المحتوى مع مقاسات منصات التواصل المختلفة. يراجع توزيع العناصر والرسالة البصرية في كل مقاس بدل الاكتفاء بتغيير الأبعاد تلقائيًا.",
            },
            {
              id: "ai-production-8",
              title: "Generate Advertising Copy Layouts",
              url: "https://www.adobe.com/express/",
              note: "يستخدم Adobe Express وخصائص AI المتاحة للمساعدة في استكشاف Layouts للإعلانات والمواد الترويجية، وتجربة توزيع العناوين والصور والعناصر البصرية. يراجع التسلسل الهرمي ووضوح الرسالة قبل اعتماد التصميم.",
            },
            {
              id: "ai-production-9",
              title: "Create Presentation Visuals",
              url: "https://gamma.app/",
              note: "يستخدم Gamma للمساعدة في إعداد عروض تقديمية ذات تنظيم بصري مناسب، ويطور شكل الشرائح وتوزيع الصور والعناوين والرسوم. يراجع الهوية والألوان والتكوين حتى لا تبدو الشرائح منفصلة عن الأسلوب البصري للمشروع.",
            },
            {
              id: "ai-production-10",
              title: "Prepare Print Design Assets",
              url: "https://www.adobe.com/products/indesign.html",
              note: "يستخدم أدوات AI للمساعدة في تجهيز الصور والعناصر البصرية المستخدمة في المطبوعات، ثم يراجع ملفات InDesign من حيث جودة الصور والأبعاد والـ Bleed والألوان وإعدادات الطباعة قبل التسليم للمطبعة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Visual Design Workflow Automation",
          description:
            "استخدام أدوات Automation وAI لربط طلبات التصميم وإنتاج الأصول ومراجعتها وتنظيم الملفات وتوليد نسخ متعددة من المخرجات، وتقليل الأعمال المتكررة داخل فريق التصميم.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Design Brief Processing",
              url: "https://n8n.io/",
              note: "يبني Workflow باستخدام n8n يستقبل Design Requests من النماذج أو أدوات إدارة المشاريع، ويستخرج نوع التصميم والمقاسات والجمهور والموعد النهائي والأصول المطلوبة. يجهز Design Task منظمًا للمصمم بدل نقل المعلومات يدويًا.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Visual Asset Generation Requests",
              url: "https://n8n.io/",
              note: "يربط n8n مع خدمات توليد الصور المتاحة عبر API، بحيث يحول Prompts المعتمدة إلى طلبات إنتاج صور ويحفظ النتائج داخل مجلد المشروع. يراجع المصمم النتائج ويختار الأصول المناسبة قبل استخدامها.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Image Processing Workflows",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم Photoshop Actions وعمليات المعالجة المجمعة مع Automation لتغيير أحجام الصور وتصدير نسخ متعددة وضبط إعدادات الإخراج، ويستعين بأدوات AI في مهام إزالة الخلفيات أو تحسين الصور عند الحاجة.",
            },
            {
              id: "ai-automation-4",
              title: "Generate Multi-Platform Design Variations",
              url: "https://www.canva.com/",
              note: "ينظم عملية تجهيز نسخ التصميمات لمقاسات منصات مختلفة باستخدام أدوات Resize وBulk Create والخصائص المدعومة بالذكاء الاصطناعي عند توفرها. يراجع كل نسخة للتأكد من بقاء العناصر الأساسية والنصوص واضحة.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Design File Organization",
              url: "https://n8n.io/",
              note: "يبني Workflow لتنظيم الملفات المصدرة حسب المشروع ونوع التصميم والتاريخ والإصدار، وإرسال إشعار للفريق عند اكتمال الأصول. يحافظ على فصل ملفات العمل الأصلية عن النسخ النهائية المعتمدة.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Design Approval Requests",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط أدوات التصميم وإدارة المهام لإرسال إشعارات عند جاهزية التصميم للمراجعة، وتسجيل ملاحظات Art Director أو العميل وربطها بالإصدار المناسب. لا يعتبر التصميم معتمدًا إلا بعد تسجيل الموافقة الفعلية.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Brand Asset Retrieval",
              url: "https://www.frontify.com/",
              note: "يستفيد من تنظيم الأصول والهوية داخل Frontify مع إمكانيات التكامل المتاحة لتسهيل الوصول إلى الشعارات والخطوط والصور والـ Brand Guidelines، وتقليل استخدام نسخ قديمة أو غير معتمدة.",
            },
            {
              id: "ai-automation-8",
              title: "Generate Creative Production Reports",
              url: "https://n8n.io/",
              note: "يجمع Workflow حالة التصميمات وعدد النسخ والمراجعات والمواعيد من أدوات إدارة العمل، ثم يستخدم AI لإعداد تقرير يوضح حجم الإنتاج والمهام المتأخرة والتصميمات التي تحتاج إلى اعتماد.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Visual Creation Tools",
          description:
            "استخدام منصات AI المتخصصة في إنشاء الصور والرسوم والعناصر ثلاثية الأبعاد والفيديوهات والتصميمات الإبداعية، لتوسيع إمكانيات الإنتاج البصري وتسريع مرحلة استكشاف الأفكار.",
          days: [
            {
              id: "ai-appbuilder-1",
              title: "Generate AI Images and Artistic Concepts",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لتوليد صور ومفاهيم فنية من Prompts تفصيلية، ويستكشف أساليب مثل Photorealism وEditorial وSurrealism وProduct Photography لإنتاج اتجاهات بصرية مختلفة.",
            },
            {
              id: "ai-appbuilder-2",
              title: "Create and Edit Images with Generative AI",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly لإنشاء الصور وتعديلها وتوسيعها وتوليد عناصر جديدة داخل المشهد، مع الاستفادة من تكامله مع تطبيقات Adobe Creative Cloud في مراحل الإنتاج البصري.",
            },
            {
              id: "ai-appbuilder-3",
              title: "Generate Visual Assets and Design Templates",
              url: "https://www.freepik.com/ai",
              note: "يستخدم Freepik AI لتوليد الصور والرسوم والعناصر البصرية واستكشاف أفكار متعددة للإعلانات والمنشورات والعروض، ثم يدمج الأصول المناسبة داخل التصميم النهائي بعد مراجعتها.",
            },
            {
              id: "ai-appbuilder-4",
              title: "Create AI-Assisted Graphic Designs",
              url: "https://www.canva.com/magic-studio/",
              note: "يستخدم Canva Magic Studio لتوليد وتعديل التصميمات والعناصر المرئية وتجهيز نسخ متعددة للمحتوى التسويقي، مع مراجعة الهوية البصرية والتكوين قبل التصدير.",
            },
            {
              id: "ai-appbuilder-5",
              title: "Generate 3D Assets from Text and Images",
              url: "https://www.meshy.ai/",
              note: "يستخدم Meshy لتحويل الأوصاف النصية والصور إلى نماذج ثلاثية الأبعاد وخامات أولية، ويجهزها للاستخدام في مشاهد إعلانية أو تصميمات تحتاج إلى عناصر 3D.",
            },
            {
              id: "ai-appbuilder-6",
              title: "Create AI-Assisted Motion Graphics",
              url: "https://www.adobe.com/products/aftereffects.html",
              note: "يستخدم After Effects مع خصائص AI والتكاملات المتاحة لتطوير مشاهد Motion Graphics ومعالجة العناصر البصرية وتحريكها. يظل مسؤولًا عن توقيت الحركة والتكوين والإيقاع البصري وجودة التنفيذ.",
            },
            {
              id: "ai-appbuilder-7",
              title: "Generate AI Video Content",
              url: "https://runwayml.com/",
              note: "يستخدم Runway لتوليد وتعديل مقاطع الفيديو من النصوص والصور، وتجربة حركة الكاميرا والمشاهد والمؤثرات البصرية. يراجع استمرارية العناصر واتساق المشاهد ومدى ملاءمة الناتج للـ Creative Direction.",
            },
            {
              id: "ai-appbuilder-8",
              title: "Create AI-Powered Creative Presentations",
              url: "https://gamma.app/",
              note: "يستخدم Gamma لإنشاء عروض تقديمية بصرية من المحتوى والأفكار، ويطور توزيع الصور والعناوين والمعلومات داخل الشرائح لعرض Creative Concepts وVisual Directions على الفريق أو العميل.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Visual Designer Agent",
          description:
            "وكيل ذكاء اصطناعي يساعد Visual Designer في تنفيذ Workflow إبداعي يبدأ من Design Brief والهوية البصرية، ثم البحث عن المراجع وتوليد المفاهيم والأصول البصرية وتجهيز نسخ التصميم ومراجعة الملفات. يحتاج إلى مراجعة المصمم واعتماده قبل استخدام النتائج أو تسليمها.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Understand Creative Brief",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يستقبل الـ Agent Design Brief ويستخرج هدف المشروع والجمهور والرسالة الأساسية ونوع المخرجات والمقاسات والقيود البصرية. يحدد المعلومات الناقصة ويطلب توضيحها قبل بدء الإنتاج.",
            },
            {
              id: "ai-agent-single-2",
              title: "Retrieve Brand Guidelines and Assets",
              url: "https://www.frontify.com/",
              note: "يبحث داخل مصادر الهوية البصرية المسموح له بالوصول إليها عن الشعارات والألوان والخطوط والصور والـ Brand Guidelines، ويحدد الأصول المعتمدة التي يجب استخدامها في المشروع.",
            },
            {
              id: "ai-agent-single-3",
              title: "Research Creative Directions",
              url: "https://www.perplexity.ai/",
              note: "يجمع مراجع بصرية واتجاهات فنية مرتبطة بالـ Brief، ويصنفها حسب أسلوب التصوير والتكوين والألوان والخطوط، مع الاحتفاظ بروابط المصادر حتى يراجع المصمم الاختيارات.",
            },
            {
              id: "ai-agent-single-4",
              title: "Generate Moodboard and Concept Proposals",
              url: "https://www.midjourney.com/",
              note: "يحول الاتجاهات المختارة إلى Prompts ومقترحات Moodboard ومفاهيم بصرية أولية، ويولد بدائل متعددة للمشهد والألوان والإضاءة والتكوين. يعرض النتائج على Visual Designer لاختيار الاتجاه الإبداعي المناسب.",
            },
            {
              id: "ai-agent-single-5",
              title: "Generate Visual Production Assets",
              url: "https://www.adobe.com/products/firefly.html",
              note: "ينفذ طلبات توليد الصور والخلفيات والعناصر البصرية باستخدام أدوات AI المتصلة، ويلتزم بالوصف والأبعاد والهوية المعتمدة. يحتفظ بالنسخ الناتجة منفصلة عن الأصول النهائية المعتمدة.",
            },
            {
              id: "ai-agent-single-6",
              title: "Prepare Design Variations",
              url: "https://www.canva.com/",
              note: "يجهز نسخًا مختلفة من التصميم وفق المقاسات والمنصات المطلوبة، ويقترح بدائل في توزيع العناصر والعناوين والصور. يراجع المصمم كل نسخة للتأكد من عدم فقدان الرسالة أو اختلال التكوين.",
            },
            {
              id: "ai-agent-single-7",
              title: "Review Visual Quality and Brand Consistency",
              url: "https://chatgpt.com/",
              note: "يفحص التصميمات باستخدام إمكانيات تحليل الصور، ويقارن النتائج بقواعد الهوية والمواصفات المتاحة. يجهز قائمة بملاحظات التكوين والألوان والخطوط والعيوب المحتملة، دون اعتبار الفحص الآلي بديلًا للمراجعة البصرية.",
            },
            {
              id: "ai-agent-single-8",
              title: "Prepare Final Export Specifications",
              url: "https://www.adobe.com/creativecloud.html",
              note: "يجهز قائمة بإعدادات التصدير المطلوبة حسب الاستخدام، مثل أبعاد الصور وصيغ الملفات وResolution وColor Mode وBleed للمطبوعات. يراجع المصمم الإعدادات قبل إنتاج النسخ النهائية.",
            },
            {
              id: "ai-agent-single-9",
              title: "Organize and Deliver Design Files",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "ينظم ملفات المشروع والأصول والمخرجات حسب قواعد التسمية والإصدارات، ويجهز قائمة بالتسليمات والملفات الناقصة. لا يشارك التصميمات خارجيًا أو يستبدل النسخ المعتمدة دون موافقة المصمم.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Visual Design System",
          description:
            "مجموعة AI Agents متخصصة تتعاون في تنفيذ المشروع البصري، بداية من تحليل الـ Brief والبحث عن الاتجاهات الإبداعية، مرورًا بتوليد الأصول وإنتاج التصميمات، وصولًا إلى مراجعة الجودة والتصدير والتسليم.",
          agents: {
            creativeResearchAgent: {
              title: "Creative Research Agent",
              description:
                "مسؤول عن تحليل الـ Creative Brief والبحث البصري ودراسة المنافسين وتجميع المراجع والاتجاهات الفنية المناسبة للمشروع.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Analyze Creative Brief",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يستخرج الهدف والجمهور والرسالة ونوع المخرجات والقيود من الـ Brief، ويحدد الأسئلة التي تحتاج إلى إجابة قبل بدء البحث الإبداعي.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Research Competitor Visual Styles",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع مراجع من العلامات التجارية المنافسة ويصنف أساليبها البصرية من حيث الألوان والتكوين والتصوير والخطوط وطريقة عرض المنتجات، مع الاحتفاظ بالمصادر.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Explore Creative Trends",
                  url: "https://www.behance.net/",
                  note: "يستكشف اتجاهات التصميم والأعمال الإبداعية الحديثة ويجمع أمثلة مناسبة للمجال، ثم يميز بين الاتجاهات الملهمة والأساليب التي لا تناسب شخصية العلامة التجارية.",
                },
                {
                  id: "ai-agent-research-4",
                  title: "Prepare Visual Reference Boards",
                  url: "https://www.pinterest.com/",
                  note: "ينظم المراجع في مجموعات تتعلق بالألوان والتصوير والإضاءة والخامات والتكوين والـ Typography، ويجهز Visual Reference Board للمصمم المسؤول.",
                },
              ],
            },

            artDirectionAgent: {
              title: "Art Direction Agent",
              description:
                "مسؤول عن تحويل الـ Creative Brief والمراجع إلى مقترحات Art Direction واضحة، وتحديد أسلوب الصور والألوان والإضاءة والتكوين والشخصية البصرية للمشروع.",
              days: [
                {
                  id: "ai-agent-artdirection-1",
                  title: "Develop Creative Concepts",
                  url: "https://www.midjourney.com/",
                  note: "يحول الأفكار البحثية إلى Creative Concepts متعددة، ويقترح تكوينات ومشاهد وأساليب فنية مختلفة يمكن استخدامها في الحملة أو المشروع.",
                },
                {
                  id: "ai-agent-artdirection-2",
                  title: "Generate Art Direction Moodboards",
                  url: "https://www.adobe.com/products/firefly.html",
                  note: "ينتج صورًا مرجعية ومشاهد أولية توضح الإضاءة والألوان والخامات وزوايا التصوير، ويجمعها في Moodboards للمقارنة بين الاتجاهات الإبداعية.",
                },
                {
                  id: "ai-agent-artdirection-3",
                  title: "Define Visual Composition Guidelines",
                  url: "https://chatgpt.com/",
                  note: "يجهز وصفًا للتكوين البصري يحدد أماكن العناصر ونقاط التركيز والمساحات السلبية والعلاقة بين النص والصورة، ويعرضه على Visual Designer لمراجعته واعتماده.",
                },
                {
                  id: "ai-agent-artdirection-4",
                  title: "Maintain Creative Direction Consistency",
                  url: "https://www.frontify.com/",
                  note: "يراجع المخرجات مقابل الاتجاه البصري والـ Brand Guidelines المعتمدين، ويحدد الاختلافات في الألوان والخطوط والصور والأسلوب الفني التي تحتاج إلى تعديل.",
                },
              ],
            },

            assetGenerationAgent: {
              title: "Visual Asset Generation Agent",
              description:
                "مسؤول عن توليد ومعالجة الأصول البصرية مثل الصور والخلفيات والرسوم والعناصر ثلاثية الأبعاد والفيديوهات التي يحتاج إليها المشروع.",
              days: [
                {
                  id: "ai-agent-assets-1",
                  title: "Generate Product and Campaign Images",
                  url: "https://www.adobe.com/products/firefly.html",
                  note: "ينتج صورًا ومشاهد إعلانية بناءً على Prompts والاتجاه البصري المعتمد، مع الالتزام بوصف المنتج وألوانه وتفاصيله الأساسية وعدم اختراع خصائص غير موجودة.",
                },
                {
                  id: "ai-agent-assets-2",
                  title: "Create Backgrounds and Visual Environments",
                  url: "https://www.freepik.com/ai",
                  note: "يولد خلفيات ومشاهد وعناصر مساعدة تتناسب مع تصميم الحملة، ويجهز بدائل في الإضاءة والخامات والتكوين لاختيار الأنسب.",
                },
                {
                  id: "ai-agent-assets-3",
                  title: "Generate 3D Objects and Materials",
                  url: "https://www.meshy.ai/",
                  note: "ينشئ نماذج 3D وخامات أولية من النصوص أو الصور المرجعية، ويجهز العناصر التي يمكن استخدامها في مشاهد الإعلانات والتصميمات ثلاثية الأبعاد.",
                },
                {
                  id: "ai-agent-assets-4",
                  title: "Generate Motion and Video Assets",
                  url: "https://runwayml.com/",
                  note: "ينشئ مقاطع فيديو ومشاهد متحركة من الصور أو الأوصاف النصية، ويجهز بدائل للحركة والخلفيات والمؤثرات البصرية وفق الـ Creative Direction.",
                },
                {
                  id: "ai-agent-assets-5",
                  title: "Process and Refine Visual Assets",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "يعالج الصور والأصول الناتجة، ويجهز الخلفيات والقصاصات ويزيل العيوب الظاهرة ويضبط الأبعاد. يحافظ على الملفات الأصلية ويعرض النسخ المعدلة للمراجعة.",
                },
              ],
            },

            designExecutionAgent: {
              title: "Visual Design Execution Agent",
              description:
                "مسؤول عن تجميع الأصول المعتمدة وإنتاج التصميمات الإعلانية والرقمية وتجهيز نسخ متعددة للمقاسات والمنصات المختلفة.",
              days: [
                {
                  id: "ai-agent-execution-1",
                  title: "Assemble Campaign Key Visual",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "يجمع الصور والخلفيات والعناصر البصرية المعتمدة في Key Visual أولي، ويطبق التكوين والإضاءة والألوان وفق الاتجاه الإبداعي الذي وافق عليه المصمم.",
                },
                {
                  id: "ai-agent-execution-2",
                  title: "Generate Social Media Design Variations",
                  url: "https://www.canva.com/",
                  note: "يجهز نسخ التصميمات لمقاسات المنشورات والـ Stories والـ Ads المختلفة، ويحافظ على العناصر الأساسية للهوية والرسالة مع تعديل التكوين بما يناسب كل مقاس.",
                },
                {
                  id: "ai-agent-execution-3",
                  title: "Prepare Presentation and Marketing Visuals",
                  url: "https://gamma.app/",
                  note: "ينظم الأصول البصرية والمحتوى في عروض تقديمية ومواد تسويقية، ويجهز مسودات يمكن للمصمم تعديلها قبل تقديمها للعميل أو أصحاب المصلحة.",
                },
                {
                  id: "ai-agent-execution-4",
                  title: "Prepare Print and Digital Deliverables",
                  url: "https://www.adobe.com/products/indesign.html",
                  note: "يجهز مواصفات ومخرجات الملفات الرقمية والمطبوعة، ويراجع الأبعاد والصيغ والـ Resolution والـ Bleed وColor Mode وفق متطلبات الإنتاج.",
                },
              ],
            },

            qualityControlAgent: {
              title: "Visual Quality Control Agent",
              description:
                "مسؤول عن فحص التصميمات والأصول البصرية واكتشاف المشكلات المحتملة ومراجعة اتساقها مع الهوية والاتجاه الإبداعي قبل التسليم.",
              days: [
                {
                  id: "ai-agent-quality-1",
                  title: "Review Visual Composition",
                  url: "https://chatgpt.com/",
                  note: "يفحص التصميمات من حيث التوازن والتكوين والتسلسل البصري ونقاط التركيز والمساحات السلبية، ويجهز ملاحظات أولية يراجعها Visual Designer.",
                },
                {
                  id: "ai-agent-quality-2",
                  title: "Check Typography and Color Consistency",
                  url: "https://color.adobe.com/",
                  note: "يراجع الألوان والخطوط والتباين والعلاقات بين العناصر، ويقارنها بقواعد الهوية البصرية والمواصفات المعتمدة للمشروع.",
                },
                {
                  id: "ai-agent-quality-3",
                  title: "Detect AI Image Artifacts",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "يفحص الصور المولدة بحثًا عن تشوهات الأيدي والوجوه والمنتجات والنصوص والانعكاسات والظلال والحواف غير الطبيعية، ويحدد المناطق التي تحتاج إلى معالجة يدوية.",
                },
                {
                  id: "ai-agent-quality-4",
                  title: "Review Export and File Specifications",
                  url: "https://helpx.adobe.com/creative-cloud.html",
                  note: "يراجع صيغ الملفات والأبعاد والدقة وأوضاع الألوان وإعدادات التصدير، ويتأكد من توافقها مع متطلبات الاستخدام الرقمي أو الطباعة.",
                },
                {
                  id: "ai-agent-quality-5",
                  title: "Prepare Visual QA Report",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يجمع ملاحظات فحص الجودة في تقرير يوضح المشكلة ومكانها وتأثيرها والإجراء المقترح، ويفصل بين الأخطاء المؤكدة والملاحظات التي تحتاج إلى مراجعة بشرية.",
                },
              ],
            },

            supervisorAgent: {
              title: "Visual Design Supervisor Agent",
              description:
                "المسؤول عن تنسيق الوكلاء ومراجعة توافق المخرجات مع الـ Creative Brief والـ Art Direction والهوية البصرية، والتأكد من جودة الملفات قبل عرضها على المصمم المسؤول.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Coordinate Visual Production Agents",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "ينظم انتقال المهام بين Research Agent وArt Direction Agent وAsset Generation Agent وExecution Agent وQuality Control Agent، ويتأكد من اكتمال متطلبات كل مرحلة.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Validate Creative Brief Compliance",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يقارن المخرجات مع أهداف المشروع والجمهور والرسالة والمقاسات والقيود المحددة في الـ Brief، ويحدد العناصر التي خرجت عن المطلوب.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Review Brand Identity Compliance",
                  url: "https://www.frontify.com/",
                  note: "يراجع التزام التصميمات باستخدام الألوان والخطوط والشعارات والأصول المعتمدة، ويكشف الاختلافات التي قد تؤثر على اتساق العلامة التجارية.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Check Asset Quality and Usage Rights",
                  url: "https://www.adobe.com/legal/terms.html",
                  note: "يراجع مصادر الأصول المستخدمة وتراخيصها وشروط استخدامها التجاري وفق المعلومات المتاحة، ويحدد الصور أو العناصر التي تحتاج إلى التحقق من حقوق استخدامها قبل التسليم.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Resolve Conflicts Between Design Outputs",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "يقارن المخرجات المختلفة ويكتشف التعارض بين الصور والألوان والتكوينات والنسخ الإعلانية، ويجهز قائمة بالمشكلات التي تحتاج إلى قرار من Visual Designer أو Art Director.",
                },
                {
                  id: "ai-agent-supervisor-6",
                  title: "Request Human Approval Before Delivery",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يعرض التصميمات النهائية وتقارير الجودة ومواصفات التصدير على المصمم المسؤول، ولا يعتمد أو ينشر أو يرسل أي ملف خارجيًا دون موافقة واضحة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Visual Designer
     * ----------------------------------------------------- */

    skills: [
      "Visual Design",
      "Visual Communication",
      "Visual Storytelling",
      "Creative Concept Development",
      "Creative Brief Analysis",
      "Visual Research",
      "Art Direction Understanding",
      "Visual Direction Development",
      "Moodboard Creation",
      "Visual Hierarchy",
      "Composition and Layout",
      "Grid Systems",
      "Alignment and Spacing",
      "Balance and Proportion",
      "Contrast and Emphasis",
      "Color Theory",
      "Color Palette Development",
      "Typography",
      "Typography Hierarchy",
      "Arabic and English Typography",
      "RTL and LTR Layout",
      "Image Selection and Art Direction",
      "Photo Editing and Retouching",
      "Image Manipulation",
      "Image Composition",
      "Cropping and Masking",
      "Digital Illustration",
      "Vector Graphics",
      "Icon Design",
      "Shape Language Development",
      "Graphic Elements Design",
      "Pattern Design",
      "Poster Design",
      "Social Media Design",
      "Digital Advertising Design",
      "Editorial Design",
      "Infographic Design",
      "Data Visualization",
      "Presentation Design",
      "Landing Page Visual Design",
      "Digital Campaign Design",
      "Motion Graphics Fundamentals",
      "Responsive Visual Adaptation",
      "Visual Consistency",
      "Visual Quality Assurance",
      "Accessibility and Contrast",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Adobe After Effects",
      "Figma",
      "Affinity Designer",
      "Affinity Photo",
      "CorelDRAW",
      "Canva",
      "Mockup Creation",
      "Design Systems Understanding",
      "RGB and CMYK Color Management",
      "Print Production Knowledge",
      "Digital Asset Preparation",
      "Image Optimization",
      "File Export and Delivery",
      "Creative Problem Solving",
      "Design Critique and Feedback",
      "Client Communication",
      "Stakeholder Collaboration",
      "Time Management",
      "Project Prioritization",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Visual Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / التصميم البصري",
      level: "التخصص",
      title: "Visual Designer",
      arabicTitle: "مصمم بصري",
      intro:
        "مسؤول عن تحويل الأفكار والرسائل إلى تصميمات بصرية واضحة وجذابة تساعد على التواصل مع الجمهور، من خلال التكوين والألوان والخطوط والصور والعناصر الرسومية. يعمل على إنتاج تصميمات رقمية ومطبوعة وإعلانية مع ضمان وضوح الرسالة والاتساق البصري.",

      overview: "نظرة عامة",
      visual: "مصادر بصرية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ماذا يفعل Visual Designer؟",
      roleSummaryText:
        "يحول المعلومات والأفكار إلى حلول بصرية تخدم أهداف التواصل والتسويق والمنتجات. يحدد طريقة عرض العناصر من خلال Visual Hierarchy وComposition وTypography وColor Theory، ويصمم الإعلانات والمنشورات والملصقات والعروض التقديمية والرسوم التوضيحية والتصميمات الرقمية. يركز على جودة التواصل البصري ووضوح الرسالة، وليس مجرد جعل التصميم جميلًا.",

      focus: "المسؤوليات الأساسية",
      focusItems: [
        "تحليل Design Brief وفهم الهدف والجمهور والرسالة المطلوب توصيلها.",
        "البحث عن المراجع البصرية وتطوير Moodboards وVisual Concepts.",
        "استخدام الألوان والخطوط والتكوين والتباين لبناء تسلسل بصري واضح.",
        "تصميم الإعلانات والمنشورات والملصقات والعروض والمواد التسويقية.",
        "معالجة الصور وإنشاء الرسوم والأيقونات والعناصر الجرافيكية.",
        "تطبيق التصميمات على المنصات والمقاسات المختلفة مع الحفاظ على الاتساق.",
        "مراجعة جودة التصميم وتجهيز الملفات الرقمية والمطبوعة للتسليم.",
      ],

      organize: "الفرق بين Visual Designer والتخصصات القريبة",
      organizeText:
        "Visual Designer يركز على التواصل البصري وإنتاج التصميمات التي توصل الرسائل بوضوح عبر قنوات مختلفة. Graphic Designer يعمل في نطاق واسع من التصميم الجرافيكي، وقد يشمل تصميم المطبوعات والهوية والتغليف والإعلانات. UI Designer يركز على تصميم واجهات المنتجات الرقمية ومكوناتها وحالاتها التفاعلية. Brand Identity Designer يركز على بناء النظام البصري الكامل للعلامة التجارية. قد تتداخل هذه الأدوار في بعض الشركات، لكن تختلف مسؤولياتها حسب طبيعة الفريق والمشروع.",

      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "استكشف قنوات التصميم والمجتمعات الإبداعية لمتابعة الأعمال البصرية وتحليلها وتطوير مهاراتك من خلال أمثلة ومشروعات حقيقية.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة Visual Designer",
      dayIntro:
        "تعرف على طبيعة العمل اليومي حسب مستوى الخبرة، من تنفيذ التصميمات ومعالجة الصور إلى تطوير الاتجاهات البصرية ومراجعة أعمال الفريق وقيادة المشروعات الإبداعية.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام يومية متاحة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية متاحة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يعتمد هذا التخصص على تحويل الرسائل والأفكار إلى محتوى بصري فعال، ويتطلب الجمع بين الحس الإبداعي وفهم مبادئ التصميم والقدرة على تنفيذ مخرجات مناسبة لمختلف المنصات والاستخدامات.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم حفظ تقدمك في استكشاف التخصص.",
    },

    en: {
      library: "Specialization Library",
      close: "Close",
      crumb: "Design & Creative / Visual Design",
      level: "Specialization",
      title: "Visual Designer",
      arabicTitle: "Visual Designer",
      intro:
        "Responsible for transforming ideas and messages into clear, engaging visual designs that communicate effectively with audiences through composition, color, typography, imagery, and graphic elements. Creates digital, print, and advertising designs while maintaining message clarity and visual consistency.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "What does a Visual Designer do?",
      roleSummaryText:
        "Transforms information and ideas into visual solutions that support communication, marketing, and product goals. Uses visual hierarchy, composition, typography, and color theory to determine how information is presented. Creates advertisements, social media graphics, posters, presentations, illustrations, and digital designs. The focus is effective visual communication and message clarity, not simply making designs look attractive.",

      focus: "Core Responsibilities",
      focusItems: [
        "Analyzing design briefs and understanding objectives, audiences, and communication messages.",
        "Conducting visual research and developing moodboards and visual concepts.",
        "Using color, typography, composition, and contrast to establish clear visual hierarchy.",
        "Designing advertisements, social media graphics, posters, presentations, and marketing materials.",
        "Editing images and creating illustrations, icons, and graphic elements.",
        "Adapting designs to different platforms and formats while maintaining visual consistency.",
        "Reviewing design quality and preparing digital and print-ready deliverables.",
      ],

      organize: "Visual Designer vs. Related Roles",
      organizeText:
        "A Visual Designer focuses on visual communication and producing designs that deliver messages clearly across different channels. A Graphic Designer works across a broad range of graphic design disciplines, potentially including print, identity, packaging, and advertising. A UI Designer focuses on digital product interfaces, components, and interactive states. A Brand Identity Designer focuses on building a complete brand visual system. These roles may overlap in some companies, but their responsibilities vary depending on the team and project.",

      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Explore design channels and creative communities to discover, analyze, and learn from visual work and real-world projects.",
      emptySource: "No sources are currently available.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Life of a Visual Designer",
      dayIntro:
        "Explore daily responsibilities at different experience levels, from producing designs and editing images to developing visual directions, reviewing team output, and leading creative projects.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior:
        "No daily tasks are currently available for the Junior level.",
      noDaysSenior:
        "No daily tasks are currently available for the Senior level.",
      dayNumber: "Task",
      profileNote:
        "This role focuses on transforming messages and ideas into effective visual communication. It combines creative thinking, design principles, and the ability to produce suitable deliverables for different platforms and use cases.",
      tabList: "Specialization Profile Sections",
      savingNote: "Your progress exploring this specialization is being saved.",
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
      "[Visual Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-visual-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Visual Designer] Failed to register profile.");

    return;
  }

  console.info("[Visual Designer] Profile registered successfully.");
})();
