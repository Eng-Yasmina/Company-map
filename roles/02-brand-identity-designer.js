(() => {
  "use strict";

  /* =========================================================
   * 1. Brand Identity DESIGN DATA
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
          note: "شرح بناء الهوية البصرية، التفكير التصميمي، تقديم مفاهيم الهوية للعملاء، وتحويل الاستراتيجية إلى نظام بصري متكامل.",
        },
        {
          id: "youtube-2",
          title: "Satori Graphics",
          url: "https://www.youtube.com/@SatoriGraphics",
          note: "دروس عملية في تصميم الشعارات، الأنظمة البصرية، التكوين، الألوان، Typography، واستخدام Adobe Illustrator.",
        },
        {
          id: "youtube-3",
          title: "Will Paterson",
          url: "https://www.youtube.com/@willpatersondesign",
          note: "تطوير مهارات تصميم الشعارات والهوية البصرية، خصوصًا Lettering وTypography والشعارات العربية واللاتينية.",
        },
        {
          id: "youtube-4",
          title: "Adobe Creative Cloud",
          url: "https://www.youtube.com/@AdobeCreativeCloud",
          note: "تعلم تطبيقات التصميم الاحترافية وتقنيات بناء الأصول البصرية باستخدام برامج Adobe.",
        },
        {
          id: "youtube-5",
          title: "Flux Academy",
          url: "https://www.youtube.com/@FluxAcademy",
          note: "محتوى عن الهوية البصرية وتطبيقها في المواقع والتجارب الرقمية، وربط التصميم باحتياجات العلامة التجارية.",
        },
        {
          id: "youtube-6",
          title: "Brand Master Academy",
          url: "https://www.youtube.com/@BrandMasterAcademy",
          note: "فهم Brand Strategy وBrand Positioning وكيفية ترجمة شخصية العلامة إلى اتجاه بصري واضح.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "The Futur",
          url: "https://www.facebook.com/thefuturishere/",
          note: "مناقشات ومحتوى عن بناء العلامات التجارية، التفكير الإبداعي، وإدارة مشاريع التصميم.",
        },
        {
          id: "facebook-2",
          title: "Adobe",
          url: "https://www.facebook.com/Adobe/",
          note: "متابعة تحديثات أدوات التصميم ومشروعات المصممين ومصادر الإلهام البصري.",
        },
        {
          id: "facebook-3",
          title: "Behance",
          url: "https://www.facebook.com/Behance/",
          note: "اكتشاف مشروعات الهوية البصرية ودراسة طريقة عرض الأعمال الإبداعية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "أفكار مختصرة عن الهوية والعلامات التجارية والتفكير التصميمي.",
        },
        {
          id: "instagram-2",
          title: "Behance",
          url: "https://www.instagram.com/behance/",
          note: "استكشاف مشروعات Brand Identity وVisual Systems واتجاهات التصميم.",
        },
        {
          id: "instagram-3",
          title: "It's Nice That",
          url: "https://www.instagram.com/itsnicethat/",
          note: "اكتشاف أعمال واتجاهات التصميم الجرافيكي والاتجاهات الإبداعية المعاصرة.",
        },
        {
          id: "instagram-4",
          title: "Brand New",
          url: "https://www.instagram.com/underconsideration/",
          note: "متابعة تحديثات الهويات البصرية وإعادة تصميم العلامات التجارية وتحليلها.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Adobe",
          url: "https://www.tiktok.com/@adobe",
          note: "أفكار وتقنيات سريعة لاستخدام أدوات التصميم والإبداع البصري.",
        },
        {
          id: "tiktok-2",
          title: "The Futur",
          url: "https://www.tiktok.com/@thefuturishere",
          note: "محتوى سريع عن الهوية التجارية والتصميم الإبداعي والتعامل مع العملاء.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "AIGA",
          url: "https://www.aiga.org/",
          note: "مجتمع مهني للتصميم يتناول الهوية البصرية والتواصل البصري والممارسات الاحترافية.",
        },
        {
          id: "community-2",
          title: "Behance",
          url: "https://www.behance.net/",
          note: "منصة لعرض ودراسة مشروعات الهوية البصرية والأنظمة التصميمية الكاملة.",
        },
        {
          id: "community-3",
          title: "Dribbble",
          url: "https://dribbble.com/",
          note: "استكشاف تطبيقات الهوية البصرية والشعارات والألوان والخطوط والعناصر الرسومية.",
        },
        {
          id: "community-4",
          title: "Brand New",
          url: "https://www.underconsideration.com/brandnew/",
          note: "متابعة وتحليل تحديثات العلامات التجارية والهويات البصرية ومناقشة القرارات التصميمية.",
        },
        {
          id: "community-5",
          title: "The Dieline",
          url: "https://thedieline.com/",
          note: "مجتمع ومصدر متخصص في تصميم العبوات والتغليف وتطبيق الهوية على المنتجات.",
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
        title: "Adobe — Brand Identity",
        url: "https://www.adobe.com/creativecloud/design/discover/brand-identity.html",
        note: "فهم مكونات الهوية البصرية وكيفية بناء نظام متناسق يعبر عن شخصية العلامة التجارية.",
      },
      {
        id: "knowledge-2",
        title: "The Futur — Branding",
        url: "https://thefutur.com/",
        note: "دراسة العلاقة بين استراتيجية العلامة التجارية والاتجاه الإبداعي والهوية البصرية وتقديم الحلول التصميمية.",
      },
      {
        id: "knowledge-3",
        title: "AIGA — Design Resources",
        url: "https://www.aiga.org/resources",
        note: "مصادر مهنية لفهم مبادئ التصميم والتواصل البصري وأخلاقيات الممارسة التصميمية.",
      },
      {
        id: "knowledge-4",
        title: "Figma — Design Systems",
        url: "https://www.figma.com/resource-library/design-systems/",
        note: "فهم بناء أنظمة تصميم قابلة للتوسع وتنظيم الألوان والخطوط والمكونات والأصول البصرية.",
      },
      {
        id: "knowledge-5",
        title: "Material Design 3",
        url: "https://m3.material.io/",
        note: "دراسة أنظمة الألوان والخطوط والمكونات والقواعد البصرية المستخدمة في المنتجات الرقمية.",
      },
      {
        id: "knowledge-6",
        title: "Apple Human Interface Guidelines",
        url: "https://developer.apple.com/design/human-interface-guidelines/",
        note: "فهم كيفية تطبيق الهوية البصرية داخل واجهات التطبيقات والمنتجات الرقمية مع الحفاظ على الاتساق.",
      },
      {
        id: "knowledge-7",
        title: "Google Fonts Knowledge",
        url: "https://fonts.google.com/knowledge",
        note: "تعلم أساسيات Typography واختيار الخطوط وفهم خصائصها واستخدامها في الأنظمة البصرية.",
      },
      {
        id: "knowledge-8",
        title: "W3C — Web Accessibility Initiative",
        url: "https://www.w3.org/WAI/",
        note: "فهم إمكانية الوصول والتباين ووضوح العناصر البصرية عند تطبيق الهوية في البيئات الرقمية.",
      },
      {
        id: "knowledge-9",
        title: "WIPO — Global Brand Database",
        url: "https://branddb.wipo.int/",
        note: "البحث الأولي عن العلامات التجارية المسجلة والمتشابهة قبل اعتماد اسم أو عنصر بصري للعلامة.",
      },
      {
        id: "knowledge-10",
        title: "TMview",
        url: "https://www.tmdn.org/tmview/",
        note: "البحث في قواعد بيانات العلامات التجارية لفهم التشابهات المحتملة مع العلامات الموجودة.",
      },
      {
        id: "knowledge-11",
        title: "The Dieline",
        url: "https://thedieline.com/",
        note: "دراسة تطبيق الهوية البصرية على العبوات والتغليف واستخدام الألوان والخطوط والعناصر الرسومية في المنتجات.",
      },
      {
        id: "knowledge-12",
        title: "Brand New — UnderConsideration",
        url: "https://www.underconsideration.com/brandnew/",
        note: "تحليل حالات حقيقية لتصميم وتطوير الهويات البصرية وفهم أسباب نجاح أو ضعف قرارات إعادة التصميم.",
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
          title: "Hand-Drawn Logo Sketching",
          year: "قديمًا",
          url: "",
          note: "رسم أفكار الشعارات يدويًا بالقلم والورق وتجربة الأشكال والرموز والتكوينات قبل تحويل الفكرة إلى تصميم رقمي.",
        },
        {
          id: "before-2",
          title: "Physical Moodboards",
          year: "قديمًا",
          url: "",
          note: "تجميع قصاصات المجلات والصور وعينات الألوان والخامات والخطوط على لوحات مادية لتحديد الاتجاه البصري للعلامة التجارية.",
        },
        {
          id: "before-3",
          title: "Manual Typography & Lettering",
          year: "قديمًا",
          url: "",
          note: "رسم الحروف وتنسيقها يدويًا لتصميم أسماء العلامات والشعارات والعناوين قبل الاعتماد على الخطوط الرقمية.",
        },
        {
          id: "before-4",
          title: "Pantone Physical Color Guides",
          year: 1963,
          url: "https://www.pantone.com/",
          note: "استخدام أدلة الألوان المطبوعة لمقارنة درجات الألوان وتحديد أكواد موحدة يمكن الاعتماد عليها في الطباعة والإنتاج.",
        },
        {
          id: "before-5",
          title: "Physical Brand Presentation Boards",
          year: "قديمًا",
          url: "",
          note: "إعداد لوحات عرض مادية تحتوي على الشعار والألوان والخطوط وتطبيقات الهوية لشرح الفكرة للعميل قبل اعتمادها.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "الأداة الأساسية لإنشاء الشعارات والعناصر المتجهة والأنماط والأيقونات والأنظمة البصرية القابلة للتوسع.",
        },
        {
          id: "software-2",
          title: "Adobe Photoshop",
          year: 1988,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور وإنشاء التطبيقات البصرية والـMockups والعروض التقديمية للهوية.",
        },
        {
          id: "software-3",
          title: "CorelDRAW",
          year: 1989,
          url: "https://www.coreldraw.com/",
          note: "تصميم الشعارات والمواد المطبوعة والرسومات المتجهة وتجهيز ملفات الإنتاج.",
        },
        {
          id: "software-4",
          title: "Adobe Acrobat",
          year: 1993,
          url: "https://www.adobe.com/acrobat.html",
          note: "مراجعة وتصدير وتسليم ملفات Brand Guidelines والعروض التقديمية بصيغة PDF.",
        },
        {
          id: "software-5",
          title: "Adobe InDesign",
          year: 1999,
          url: "https://www.adobe.com/products/indesign.html",
          note: "تصميم Brand Guidelines وBrand Books والملفات التعريفية والمطبوعات متعددة الصفحات.",
        },
        {
          id: "software-6",
          title: "WhatTheFont",
          year: 2000,
          url: "https://www.myfonts.com/pages/whatthefont",
          note: "التعرف على الخطوط من الصور واستخدام النتائج كمرجع للبحث عن بدائل مناسبة.",
        },
        {
          id: "software-7",
          title: "Adobe Color",
          year: 2006,
          url: "https://color.adobe.com/",
          note: "إنشاء لوحات الألوان واستكشاف العلاقات اللونية وتجربة Color Harmonies.",
        },
        {
          id: "software-8",
          title: "Behance",
          year: 2006,
          url: "https://www.behance.net/",
          note: "البحث عن مشروعات الهوية الكاملة ودراسة طريقة بناء وعرض Brand Identity Case Studies.",
        },
        {
          id: "software-9",
          title: "Dribbble",
          year: 2009,
          url: "https://dribbble.com/",
          note: "استكشاف تطبيقات الشعار والألوان والخطوط والعناصر الرسومية في مشروعات التصميم.",
        },
        {
          id: "software-10",
          title: "Adobe Fonts",
          year: 2009,
          url: "https://fonts.adobe.com/",
          note: "اكتشاف الخطوط الاحترافية وتجربة عائلات الخطوط المناسبة للأنظمة البصرية.",
        },
        {
          id: "software-11",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "البحث عن الخطوط واختبارها واختيار عائلات Typography مناسبة للهوية العربية واللاتينية.",
        },
        {
          id: "software-12",
          title: "Pinterest",
          year: 2010,
          url: "https://www.pinterest.com/",
          note: "جمع المراجع البصرية وبناء Moodboards واستكشاف اتجاهات الهوية والتغليف والتصوير.",
        },
        {
          id: "software-13",
          title: "WIPO Global Brand Database",
          year: 2011,
          url: "https://branddb.wipo.int/",
          note: "إجراء بحث أولي عن العلامات التجارية والشعارات المتشابهة قبل اعتماد الهوية، دون اعتباره بديلًا عن الفحص القانوني المتخصص.",
        },
        {
          id: "software-14",
          title: "Figma",
          year: 2012,
          url: "https://www.figma.com/",
          note: "بناء الأنظمة البصرية وتطبيق الهوية على الواجهات الرقمية وتنظيم الأصول والمكونات ومشاركتها مع الفريق.",
        },
        {
          id: "software-15",
          title: "Mockup World",
          year: 2012,
          url: "https://www.mockupworld.co/",
          note: "الحصول على Mockups لعرض تطبيقات الهوية على المطبوعات والمنتجات والعبوات.",
        },
        {
          id: "software-16",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إنشاء تطبيقات الهوية اليومية وقوالب التواصل الاجتماعي والمواد التسويقية المتوافقة مع Brand Kit.",
        },
        {
          id: "software-17",
          title: "Frontify",
          year: 2013,
          url: "https://www.frontify.com/",
          note: "إدارة أصول العلامة التجارية وتنظيم إرشادات الهوية وضمان اتساق استخدامها داخل الفرق.",
        },
        {
          id: "software-18",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "توليد لوحات ألوان وتجربة التناسق بينها وتطوير Color Palettes للعلامات التجارية.",
        },
        {
          id: "software-19",
          title: "Affinity Designer",
          year: 2014,
          url: "https://www.affinity.studio/",
          note: "إنشاء الشعارات والرسومات المتجهة والعناصر البصرية والمواد التسويقية.",
        },
        {
          id: "software-20",
          title: "FontBase",
          year: 2015,
          url: "https://fontba.se/",
          note: "تنظيم وإدارة مكتبات الخطوط ومقارنة الخيارات المستخدمة في مشروعات الهوية.",
        },
        {
          id: "software-21",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق قرارات الهوية وتنظيم ملفات المشروع وملاحظات العميل ومراحل التنفيذ والتسليم.",
        },
        {
          id: "software-22",
          title: "Brandpad",
          year: 2017,
          url: "https://brandpad.io/",
          note: "إنشاء وإدارة إرشادات الهوية البصرية ومشاركة Brand Guidelines بصورة منظمة.",
        },
        {
          id: "software-23",
          title: "Eagle",
          year: 2017,
          url: "https://en.eagle.cool/",
          note: "جمع وتنظيم المراجع والصور والخطوط والأصول البصرية لمشروعات الهوية.",
        },
        {
          id: "software-24",
          title: "Artboard Studio",
          year: 2017,
          url: "https://artboard.studio/",
          note: "إنشاء عروض واقعية لتطبيق الهوية على المنتجات والتغليف والمواد التسويقية.",
        },
        {
          id: "software-25",
          title: "Stark",
          year: 2017,
          url: "https://www.getstark.co/",
          note: "فحص التباين وإمكانية الوصول والتأكد من وضوح العناصر البصرية في التطبيقات الرقمية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Looka",
          year: 2016,
          url: "https://looka.com/",
          note: "إنشاء مقترحات شعارات وهوية بصرية باستخدام الذكاء الاصطناعي، مع Brand Kit يتضمن تطبيقات للهوية ومواد تسويقية.",
        },
        {
          id: "ai-2",
          title: "Brandmark",
          year: 2017,
          url: "https://brandmark.io/",
          note: "توليد أفكار للشعارات وأنظمة بصرية أولية اعتمادًا على اسم النشاط والكلمات المفتاحية والتفضيلات التصميمية.",
        },
        {
          id: "ai-3",
          title: "Khroma",
          year: 2018,
          url: "https://www.khroma.co/",
          note: "استكشاف مجموعات لونية مقترحة بالاعتماد على تفضيلات المصمم، ومقارنة الألوان في تطبيقات بصرية مختلفة.",
        },
        {
          id: "ai-4",
          title: "Namelix",
          year: 2019,
          url: "https://namelix.com/",
          note: "اقتراح أسماء تجارية باستخدام الذكاء الاصطناعي بناءً على وصف النشاط والكلمات المفتاحية والأسلوب المطلوب.",
        },
        {
          id: "ai-5",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في Brand Strategy وAudience Research وBrand Positioning وNaming وBrand Voice وكتابة Creative Briefs وتطوير الاتجاهات الإبداعية.",
        },
        {
          id: "ai-6",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد صور ومراجع بصرية تساعد في تطوير Art Direction وMoodboards واستكشاف أساليب التصوير والألوان والاتجاهات الإبداعية.",
        },
        {
          id: "ai-7",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://firefly.adobe.com/",
          note: "توليد وتعديل الصور والعناصر البصرية والخلفيات والتأثيرات النصية باستخدام الذكاء الاصطناعي، مع إمكانية استكمال العمل داخل تطبيقات Adobe.",
        },
        {
          id: "ai-8",
          title: "Canva Magic Studio",
          year: 2023,
          url: "https://www.canva.com/magic/",
          note: "مجموعة أدوات AI للمساعدة في توليد التصميمات والصور والنصوص وتطوير محتوى تسويقي متناسق مع Brand Kit.",
        },
        {
          id: "ai-9",
          title: "Ideogram",
          year: 2023,
          url: "https://ideogram.ai/",
          note: "توليد صور وتصميمات تحتوي على نصوص وعناوين بشكل بصري، ما يجعله مفيدًا لاستكشاف البوسترات والأفكار الإعلانية الأولية.",
        },
        {
          id: "ai-10",
          title: "Recraft",
          year: 2023,
          url: "https://www.recraft.ai/",
          note: "توليد الرسوم المتجهة والأيقونات والرسوم التوضيحية وعناصر الهوية، مع إمكانيات لإنتاج ملفات SVG قابلة للتحرير.",
        },
        {
          id: "ai-11",
          title: "Kittl AI",
          year: 2023,
          url: "https://www.kittl.com/",
          note: "توليد وتطوير عناصر التصميم والرسوم والخطوط والتكوينات البصرية باستخدام AI، مع أدوات تحرير مناسبة للشعارات والملصقات والتغليف.",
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
        title: "Brand Discovery Brief",
        note: "اختر مشروعًا افتراضيًا أو علامة قائمة، واكتب Design Brief يحدد نشاط العلامة وأهدافها والجمهور المستهدف واحتياجاتها ومشكلتها الأساسية قبل البدء في التصميم.",
      },
      {
        id: "practice-2",
        title: "Brand Audit",
        note: "حلل الهوية الحالية لعلامة تجارية من حيث الشعار والألوان والخطوط والتصوير والتطبيقات، وحدد نقاط القوة والضعف ومواطن عدم الاتساق.",
      },
      {
        id: "practice-3",
        title: "Competitor Visual Analysis",
        note: "حلل الهويات البصرية لخمس علامات تعمل في نفس المجال، وقارن بينها من حيث الألوان والخطوط والشعارات والأسلوب البصري والتميّز.",
      },
      {
        id: "practice-4",
        title: "Target Audience Profile",
        note: "أنشئ ملفًا للجمهور المستهدف يوضح الفئات العمرية والاحتياجات والسلوك الشرائي والتفضيلات البصرية والعوامل المؤثرة في قراراته.",
      },
      {
        id: "practice-5",
        title: "Brand Positioning",
        note: "اكتب Brand Positioning Statement يوضح الفئة التي تستهدفها العلامة والقيمة التي تقدمها والميزة التي تجعلها مختلفة عن المنافسين.",
      },
      {
        id: "practice-6",
        title: "Brand Personality",
        note: "حدد شخصية العلامة باستخدام مجموعة صفات واضحة مثل Modern وTrustworthy وPlayful وPremium، ثم وضح كيف ستظهر هذه الصفات بصريًا.",
      },
      {
        id: "practice-7",
        title: "Brand Archetype",
        note: "اختر Brand Archetype مناسبًا للعلامة، مثل The Creator أو The Explorer أو The Caregiver، واربطه بالشخصية واللغة والاتجاه البصري.",
      },
      {
        id: "practice-8",
        title: "Visual Direction Research",
        note: "اجمع مراجع بصرية من مجالات مختلفة، ثم استخرج الاتجاهات التي تناسب العلامة واستبعد المراجع التي لا تخدم موقعها في السوق.",
      },
      {
        id: "practice-9",
        title: "Brand Moodboard",
        note: "أنشئ Moodboard متكاملًا يحتوي على الألوان والخطوط والتصوير والأنماط والعناصر الرسومية والمراجع البصرية التي تحدد اتجاه الهوية.",
      },
      {
        id: "practice-10",
        title: "Creative Direction Presentation",
        note: "جهز عرضًا يشرح الاتجاه الإبداعي المقترح للعلامة، مع توضيح العلاقة بين استراتيجية العلامة والقرارات البصرية والمراجع المختارة.",
      },
      {
        id: "practice-11",
        title: "Brand Logo System",
        note: "صمم نظام شعارات متكاملًا يتضمن Primary Logo وSecondary Logo وSubmark وIcon مع تحديد استخدام كل نسخة.",
      },
      {
        id: "practice-12",
        title: "Logo Construction",
        note: "أنشئ الشعار باستخدام Vector Shapes وGrid وGeometric Construction، وراجع التوازن البصري والنسب والمسافات بين العناصر.",
      },
      {
        id: "practice-13",
        title: "Brand Color System",
        note: "أنشئ نظام ألوان رئيسيًا وثانويًا، وحدد Color Roles مثل Primary وSecondary وAccent وBackground، مع توثيق أكواد RGB وCMYK وHEX.",
      },
      {
        id: "practice-14",
        title: "Typography System",
        note: "اختر Typography System يضم الخطوط الرئيسية والثانوية، وحدد أحجام العناوين والنصوص والأوزان والتباعد وقواعد الاستخدام.",
      },
      {
        id: "practice-15",
        title: "Arabic and English Identity",
        note: "صمم نظامًا بصريًا ثنائي اللغة يوازن بين العربية والإنجليزية في الشعار والخطوط والتكوينات دون إضعاف شخصية أي لغة.",
      },
      {
        id: "practice-16",
        title: "Graphic Elements System",
        note: "أنشئ مجموعة Graphic Elements مستوحاة من فكرة العلامة، مثل الأشكال الهندسية والخطوط والأنماط والرسوم المساندة.",
      },
      {
        id: "practice-17",
        title: "Iconography System",
        note: "صمم مجموعة أيقونات متناسقة من حيث سماكة الخطوط والنسب والزوايا والأسلوب، واختبر استخدامها بأحجام مختلفة.",
      },
      {
        id: "practice-18",
        title: "Photography Art Direction",
        note: "حدد أسلوب التصوير الخاص بالعلامة من حيث الإضاءة والألوان والتكوين والخلفيات وزوايا التصوير وطبيعة الأشخاص أو المنتجات الظاهرة.",
      },
      {
        id: "practice-19",
        title: "Illustration Style",
        note: "حدد أو صمم أسلوب Illustration مناسبًا للعلامة، وطبق قواعد ثابتة للألوان والتفاصيل والخطوط والتكوين.",
      },
      {
        id: "practice-20",
        title: "Brand Pattern Design",
        note: "صمم Pattern System قابلًا للتكرار مستمدًا من الشعار أو العناصر البصرية الأساسية، واختبره على خلفيات ومساحات مختلفة.",
      },
      {
        id: "practice-21",
        title: "Business Stationery",
        note: "طبق الهوية على Business Card وLetterhead وEnvelope وEmail Signature مع الحفاظ على التناسق البصري وسهولة الاستخدام.",
      },
      {
        id: "practice-22",
        title: "Social Media Identity",
        note: "أنشئ مجموعة قوالب لمنصات التواصل تشمل المنشورات والقصص والإعلانات وصور الحسابات، مع الحفاظ على Brand Consistency.",
      },
      {
        id: "practice-23",
        title: "Packaging Identity",
        note: "طبق الهوية على عبوة منتج حقيقية أو افتراضية، مع مراعاة مساحة الطباعة ومعلومات المنتج والخامات وأحجام العبوات المختلفة.",
      },
      {
        id: "practice-24",
        title: "Website Brand Application",
        note: "صمم تصورًا بصريًا لصفحة رئيسية لموقع العلامة يطبق نظام الألوان والخطوط والصور والأزرار والعناصر الرسومية.",
      },
      {
        id: "practice-25",
        title: "Presentation and Pitch Deck",
        note: "جهز Brand Identity Presentation تعرض المشكلة والبحث والاتجاه الإبداعي والشعار والألوان والخطوط والتطبيقات بطريقة مقنعة للعميل.",
      },
      {
        id: "practice-26",
        title: "Brand Guidelines",
        note: "أنشئ Brand Guidelines توضح قواعد استخدام الشعار والألوان والخطوط والمسافات والعناصر الرسومية والتصوير والتطبيقات.",
      },
      {
        id: "practice-27",
        title: "Cross-Platform Consistency Audit",
        note: "راجع تطبيق الهوية على الموقع والتطبيقات والتواصل الاجتماعي والمطبوعات، واكتشف الاختلافات التي تضعف اتساق العلامة.",
      },
      {
        id: "practice-28",
        title: "Brand Refresh Project",
        note: "اختر علامة لديها هوية قديمة، وحدد العناصر التي تحتاج إلى تحديث، ثم طور Brand Refresh يحافظ على عناصر التعرف الأساسية.",
      },
      {
        id: "practice-29",
        title: "Brand Repositioning Visuals",
        note: "افترض أن علامة تغير جمهورها أو موقعها في السوق، وأعد تطوير اتجاهها البصري بما يعكس التموضع الجديد دون فقدان هويتها بالكامل.",
      },
      {
        id: "practice-30",
        title: "Brand Accessibility Review",
        note: "اختبر وضوح الألوان والتباين وحجم الخطوط وقراءة النصوص، وراجع قابلية استخدام الهوية للأشخاص ذوي احتياجات الوصول المختلفة.",
      },
      {
        id: "practice-31",
        title: "Production-Ready Asset Delivery",
        note: "جهز ملفات الهوية النهائية بصيغ SVG وPDF وEPS وPNG وJPG، مع تنظيم المجلدات وتسمية الملفات وتحديد استخدام كل صيغة.",
      },
      {
        id: "practice-32",
        title: "Complete Brand Identity Case Study",
        note: "نفذ مشروع هوية متكاملًا من البحث والاستراتيجية والاتجاه الإبداعي حتى التطبيقات والـ Brand Guidelines، ثم اعرض مراحل التفكير والقرارات والنتيجة النهائية في Case Study.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Generic Brand Identity",
        note: "الهوية تبدو عامة ويمكن استخدامها لأي شركة. راجع Brand Positioning وBrand Personality، وحدد عناصر بصرية مرتبطة فعلًا بنشاط العلامة وقيمتها وشخصيتها.",
      },
      {
        id: "troubleshooting-2",
        title: "Visual Identity Does Not Match Brand Strategy",
        note: "التصميم جذاب لكنه لا يعكس مكانة العلامة أو جمهورها. ارجع إلى Brand Strategy وقارن كل قرار بصري بالرسالة والتموضع المطلوبين.",
      },
      {
        id: "troubleshooting-3",
        title: "Weak Brand Differentiation",
        note: "الهوية تشبه المنافسين بشكل واضح. أعد تحليل المنافسين وحدد Visual Territory مختلفًا، وابتعد عن تقليد الألوان والأنماط الشائعة في المجال.",
      },
      {
        id: "troubleshooting-4",
        title: "Inconsistent Logo Variations",
        note: "نسخ الشعار المختلفة لا تبدو جزءًا من نظام واحد. راجع النسب والمحاذاة والمسافات والخطوط، وأنشئ قواعد واضحة لاستخدام Primary وSecondary وSubmark.",
      },
      {
        id: "troubleshooting-5",
        title: "Logo Fails at Small Sizes",
        note: "تفاصيل الشعار تختفي عند تصغيره. أنشئ Responsive Logo Versions، واحذف التفاصيل الدقيقة من النسخ الصغيرة واختبر Minimum Size.",
      },
      {
        id: "troubleshooting-6",
        title: "Poor Color Palette",
        note: "الألوان لا تعبر عن شخصية العلامة أو يصعب استخدامها معًا. راجع Color Roles والتباين والعلاقات اللونية، واختبر اللوحة على تطبيقات فعلية.",
      },
      {
        id: "troubleshooting-7",
        title: "Typography Inconsistency",
        note: "الخطوط والأوزان والأحجام تختلف بين التطبيقات. أنشئ Typography Hierarchy واضحًا وحدد قواعد استخدام الخطوط والعناوين والنصوص.",
      },
      {
        id: "troubleshooting-8",
        title: "Arabic and English Typography Conflict",
        note: "الخط العربي واللاتيني لا يبدوان متناسقين. اختبر ارتفاع الحروف والوزن والكثافة والمسافات، واختر عائلات متوافقة بصريًا بدل فرض تطابق غير مناسب.",
      },
      {
        id: "troubleshooting-9",
        title: "Unbalanced Bilingual Logo",
        note: "إحدى اللغتين تسيطر على الشعار أو تصبح أقل وضوحًا. راجع النسب والمحاذاة وحجم النص ووزن الخط، واختبر نسخًا أفقية ورأسية مستقلة عند الحاجة.",
      },
      {
        id: "troubleshooting-10",
        title: "Weak Visual Hierarchy",
        note: "العناصر كلها تتنافس على الانتباه. حدد مستويات الأولوية البصرية باستخدام الحجم والوزن واللون والمسافات والتباين.",
      },
      {
        id: "troubleshooting-11",
        title: "Inconsistent Graphic Elements",
        note: "الأشكال والأيقونات والأنماط تبدو مأخوذة من أنظمة مختلفة. حدد قواعد موحدة للخطوط والزوايا والنسب والألوان وطريقة الرسم.",
      },
      {
        id: "troubleshooting-12",
        title: "Inconsistent Photography Style",
        note: "الصور المستخدمة لا تبدو جزءًا من العلامة نفسها. أنشئ Photography Direction يحدد الإضاءة والتكوين والألوان والخلفيات وزوايا التصوير.",
      },
      {
        id: "troubleshooting-13",
        title: "Overcomplicated Visual Identity",
        note: "الهوية تحتوي على عناصر وألوان وخطوط كثيرة. راجع العناصر الأساسية والثانوية، واحذف ما لا يخدم التعرف على العلامة أو وضوح استخدامها.",
      },
      {
        id: "troubleshooting-14",
        title: "Brand Identity Does Not Scale",
        note: "النظام البصري يعمل على تطبيق واحد لكنه يفشل في تطبيقات أخرى. اختبره على أحجام وشاشات ومنصات ومطبوعات مختلفة، وطور قواعد مرنة.",
      },
      {
        id: "troubleshooting-15",
        title: "Poor Social Media Consistency",
        note: "منشورات العلامة تبدو كأنها صادرة عن شركات مختلفة. أنشئ Templates ونظامًا ثابتًا للألوان والخطوط والتكوينات مع مساحة كافية للتنوع.",
      },
      {
        id: "troubleshooting-16",
        title: "Packaging Does Not Reflect the Brand",
        note: "تصميم العبوة لا يعكس شخصية المنتج أو لا يبرز هويته. راجع ترتيب المعلومات ومساحات الطباعة والخامات وطريقة ظهور الشعار والألوان.",
      },
      {
        id: "troubleshooting-17",
        title: "Website Looks Different from Brand Identity",
        note: "الموقع لا يطابق النظام البصري المعتمد. راجع Design Tokens والخطوط والألوان والأزرار والصور والمكونات بالتعاون مع فريق UI/UX والتطوير.",
      },
      {
        id: "troubleshooting-18",
        title: "Brand Guidelines Are Incomplete",
        note: "الفريق لا يعرف كيف يستخدم عناصر الهوية. أضف قواعد الشعار والألوان والخطوط والمسافات والأمثلة الصحيحة والخاطئة وتطبيقات الهوية.",
      },
      {
        id: "troubleshooting-19",
        title: "Client Keeps Requesting Subjective Changes",
        note: "العميل يطلب تعديلات بناءً على الذوق الشخصي دون معايير واضحة. اربط النقاش بالـ Brief والجمهور والتموضع والأهداف، واعرض بدائل مع أسباب تصميمية.",
      },
      {
        id: "troubleshooting-20",
        title: "Stakeholder Design Disagreement",
        note: "أصحاب المصلحة يختلفون حول الاتجاه البصري. اجمع الملاحظات في نقاط محددة، وارجع إلى معايير المشروع، واستخدم عرضًا مقارنًا لتوضيح أثر كل اختيار.",
      },
      {
        id: "troubleshooting-21",
        title: "Trend-Driven Design",
        note: "الهوية تعتمد على Trend مؤقت بدل شخصية العلامة. اختبر صلاحية الاتجاه على المدى الطويل، واحتفظ بالاتجاهات التي تخدم الاستراتيجية فقط.",
      },
      {
        id: "troubleshooting-22",
        title: "Low Brand Recognition",
        note: "الجمهور لا يستطيع تمييز العلامة بسهولة. راجع العناصر المميزة المتكررة، مثل الشعار والألوان والأسلوب التصويري، واختبر تذكر الهوية والتعرف عليها.",
      },
      {
        id: "troubleshooting-23",
        title: "Accessibility and Contrast Issues",
        note: "بعض النصوص أو العناصر غير واضحة بسبب ضعف التباين أو صغر الحجم. اختبر Contrast Ratios ووضوح النصوص، وقدم بدائل لونية مناسبة.",
      },
      {
        id: "troubleshooting-24",
        title: "RTL and LTR Layout Problems",
        note: "التطبيقات العربية والإنجليزية تظهر باتجاهات غير متناسقة. راجع اتجاه القراءة والمحاذاة وتسلسل العناصر وطريقة عرض الشعارات والخطوط في كل لغة.",
      },
      {
        id: "troubleshooting-25",
        title: "Brand Asset Management Problems",
        note: "الفريق يستخدم نسخًا قديمة أو ملفات غير صحيحة. أنشئ Asset Library منظمة، وحدد أسماء الملفات والإصدارات والنسخ المعتمدة وصلاحيات الوصول.",
      },
      {
        id: "troubleshooting-26",
        title: "Print Color Mismatch",
        note: "الألوان المطبوعة تختلف عن ألوان الشاشة. راجع Color Mode وCMYK Profiles ونوع الخامة وإعدادات الطباعة، واطلب Proof قبل الإنتاج النهائي.",
      },
      {
        id: "troubleshooting-27",
        title: "Brand Refresh Damages Recognition",
        note: "تحديث الهوية أدى إلى فقدان عناصر مألوفة لدى الجمهور. حدد Brand Assets التي تحمل قيمة التعرف، وطورها تدريجيًا بدل تغيير جميع العناصر مرة واحدة.",
      },
      {
        id: "troubleshooting-28",
        title: "Trademark Similarity Risk",
        note: "الشعار أو الرمز قريب من علامة أخرى. أوقف الاعتماد النهائي، ونفذ بحثًا أوليًا عن التشابهات، ثم اطلب مراجعة قانونية متخصصة قبل الاستخدام التجاري.",
      },
      {
        id: "troubleshooting-29",
        title: "Poor Design Handoff",
        note: "فريق التنفيذ لا يستطيع استخدام ملفات الهوية بسهولة. نظّم الملفات وحدد الصيغ والأحجام والألوان والخطوط وقواعد الاستخدام، وأرفق أمثلة واضحة.",
      },
      {
        id: "troubleshooting-30",
        title: "Creative Direction Does Not Match Business Needs",
        note: "الاتجاه الإبداعي جميل لكنه لا يخدم أهداف النشاط أو احتياجاته التشغيلية. أعد تقييم التطبيقات المطلوبة والجمهور وقنوات الاستخدام والميزانية قبل اعتماد النظام.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Brand Identity Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Reviewing the Brand Brief",
          url: "https://www.vfs.edu/news/vfs-graphic-design-brand-identity",
          note: "يبدأ يومه بمراجعة الـ Brand Brief وفهم نشاط العميل والجمهور المستهدف والاتجاه المطلوب، ويسجل الأسئلة والنقاط غير الواضحة لعرضها على المصمم المسؤول.",
        },
        {
          id: "junior-day-2",
          title: "Visual Research",
          url: "https://www.behance.net/",
          note: "يجمع مراجع بصرية من Behance وPinterest ومشروعات المنافسين، وينظمها في مجموعات تساعد الفريق على دراسة الاتجاهات المحتملة.",
        },
        {
          id: "junior-day-3",
          title: "Competitor Reference Collection",
          url: "https://www.brandfetch.com/",
          note: "يجمع شعارات وهويات المنافسين ويصنف الألوان والخطوط والأساليب المستخدمة، ثم يقدم ملخصًا بصريًا للمصمم المسؤول.",
        },
        {
          id: "junior-day-4",
          title: "Moodboard Preparation",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "ينشئ Moodboards بناءً على Creative Direction معتمد، ويجمع الصور والألوان والخطوط والمراجع التي تدعم الاتجاه المطلوب.",
        },
        {
          id: "junior-day-5",
          title: "Logo Exploration Support",
          url: "https://www.adobe.com/learn/illustrator",
          note: "ينفذ تجارب أولية للشعارات والرموز باستخدام Illustrator، ويجهز Variations للمراجعة دون اعتماد قرارات الهوية النهائية بمفرده.",
        },
        {
          id: "junior-day-6",
          title: "Typography Exploration",
          url: "https://fonts.google.com/",
          note: "يبحث عن خطوط مناسبة للعلامة، ويختبر الأوزان والأحجام والتوافق بين العربية والإنجليزية، ثم يعرض اختياراته على الفريق.",
        },
        {
          id: "junior-day-7",
          title: "Color Palette Preparation",
          url: "https://color.adobe.com/",
          note: "يجهز مقترحات لوحات الألوان ويختبر التباين والعلاقات اللونية، ويوثق الأكواد المستخدمة في ملفات المشروع.",
        },
        {
          id: "junior-day-8",
          title: "Graphic Asset Production",
          url: "https://www.adobe.com/learn/illustrator",
          note: "ينفذ العناصر الرسومية والأيقونات والأنماط المساندة وفق القواعد المعتمدة، ويتأكد من توافقها مع أسلوب الهوية.",
        },
        {
          id: "junior-day-9",
          title: "Social Media Applications",
          url: "https://www.canva.com/",
          note: "يطبق الهوية على قوالب المنشورات والقصص والإعلانات، ويتأكد من استخدام الألوان والخطوط والشعار بطريقة صحيحة.",
        },
        {
          id: "junior-day-10",
          title: "Stationery Design",
          url: "https://www.adobe.com/learn/illustrator",
          note: "ينفذ تصميمات Business Cards وLetterheads وEmail Signatures وفق النظام البصري المعتمد، ويراجع المحاذاة والتفاصيل.",
        },
        {
          id: "junior-day-11",
          title: "Mockup Preparation",
          url: "https://www.adobe.com/learn/photoshop",
          note: "يضع التصميمات على Mockups واقعية باستخدام Photoshop أو Artboard Studio، ويجهز صورًا توضح شكل الهوية في الاستخدام الفعلي.",
        },
        {
          id: "junior-day-12",
          title: "Brand Guidelines Updates",
          url: "https://www.canva.com/docs/brand-guidelines/",
          note: "يساعد في تحديث صفحات Brand Guidelines وإضافة أمثلة الاستخدام الصحيح والخاطئ وتوثيق الأكواد والخطوط والأصول البصرية.",
        },
        {
          id: "junior-day-13",
          title: "Design Review and Revisions",
          url: "https://www.figma.com/best-practices/",
          note: "يستقبل ملاحظات Senior Designer أو Art Director، وينفذ التعديلات المطلوبة ويتأكد من معالجة الملاحظات قبل إعادة إرسال الملفات.",
        },
        {
          id: "junior-day-14",
          title: "Asset Organization and Delivery",
          url: "https://helpx.adobe.com/illustrator/using/saving-artwork.html",
          note: "ينظم ملفات المشروع في مجلدات واضحة، ويصدر الصيغ المطلوبة، ويراجع أسماء الملفات والنسخ النهائية قبل تسليمها للمسؤول.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Brand Strategy Alignment",
          url: "https://www.shopify.com/blog/brand-guidelines",
          note: "يراجع أهداف المشروع مع العميل أو فريق الاستراتيجية، ويتأكد من أن الاتجاه البصري المقترح يعكس Brand Positioning والجمهور والقيمة التنافسية.",
        },
        {
          id: "senior-day-2",
          title: "Leading Brand Discovery",
          url: "https://www.vfs.edu/news/vfs-graphic-design-brand-identity",
          note: "يقود جلسات Discovery لفهم نشاط العلامة وتحدياتها وسوقها، ويحول المعلومات إلى Creative Brief واضح يوجه قرارات فريق التصميم.",
        },
        {
          id: "senior-day-3",
          title: "Competitor and Market Analysis",
          url: "https://www.brandfetch.com/",
          note: "يراجع المشهد البصري للمنافسين ويحدد الفرص المتاحة للتميّز، ويقرر Visual Territory الذي يمكن أن تمتلكه العلامة بصورة واضحة.",
        },
        {
          id: "senior-day-4",
          title: "Creative Direction Development",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يطور Creative Direction متكاملًا، ويحدد شخصية الهوية وأسلوب التصوير والألوان والخطوط والعناصر الرسومية قبل بدء التنفيذ الكامل.",
        },
        {
          id: "senior-day-5",
          title: "Reviewing Brand Concepts",
          url: "https://www.behance.net/search/projects/brand%20identity",
          note: "يراجع مفاهيم الهوية المقدمة من الفريق، ويقيم مدى ارتباطها بالاستراتيجية وقابليتها للتطبيق والتميّز والاستمرارية.",
        },
        {
          id: "senior-day-6",
          title: "Logo System Approval",
          url: "https://www.adobe.com/learn/illustrator",
          note: "يراجع نظام الشعارات ونسخه المختلفة ويعتمد قواعد النسب والمسافات والأحجام والنسخ المناسبة للتطبيقات المختلفة.",
        },
        {
          id: "senior-day-7",
          title: "Visual Identity System Management",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يشرف على تكامل الألوان والخطوط والأيقونات والأنماط والتصوير والعناصر الرسومية، ويتأكد من أنها تعمل كنظام بصري واحد.",
        },
        {
          id: "senior-day-8",
          title: "Arabic and English Quality Review",
          url: "https://fonts.google.com/",
          note: "يراجع جودة الهوية ثنائية اللغة، ويتأكد من التوازن البصري وسلامة Typography واتجاهات العرض في التطبيقات العربية والإنجليزية.",
        },
        {
          id: "senior-day-9",
          title: "Cross-Channel Brand Application",
          url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
          note: "يشرف على تطبيق الهوية عبر الموقع والتطبيقات والتغليف والمطبوعات والإعلانات، ويحدد التعديلات اللازمة لكل قناة دون الإخلال بالاتساق.",
        },
        {
          id: "senior-day-10",
          title: "Client Presentation",
          url: "https://www.behance.net/",
          note: "يعرض الاتجاهات والمفاهيم البصرية على العميل، ويشرح منطق القرارات التصميمية وعلاقتها بالجمهور والتموضع والأهداف التجارية.",
        },
        {
          id: "senior-day-11",
          title: "Stakeholder Feedback Management",
          url: "https://www.figma.com/best-practices/",
          note: "يجمع ملاحظات أصحاب المصلحة ويفصل بين المتطلبات الفعلية والتفضيلات الشخصية، ثم يحدد أولويات التعديلات ويتفاوض على نطاقها.",
        },
        {
          id: "senior-day-12",
          title: "Team Review and Mentoring",
          url: "https://www.adobe.com/learn",
          note: "يراجع أعمال المصممين الأقل خبرة، ويقدم توجيهات عملية حول جودة التصميم والاتساق والتفكير الإبداعي، ويوزع المهام حسب احتياجات المشروع.",
        },
        {
          id: "senior-day-13",
          title: "Brand Guidelines Governance",
          url: "https://www.canva.com/docs/brand-guidelines/",
          note: "يعتمد Brand Guidelines النهائية، ويحدد قواعد استخدام الهوية وإدارة الأصول وآلية التعامل مع التطبيقات الجديدة والتحديثات المستقبلية.",
        },
        {
          id: "senior-day-14",
          title: "Brand Quality Assurance",
          url: "https://www.adobe.com/learn/illustrator",
          note: "ينفذ مراجعة شاملة للتطبيقات النهائية، ويفحص وضوح الشعار والتباين والخطوط والألوان وجودة الملفات قبل اعتماد التسليم.",
        },
        {
          id: "senior-day-15",
          title: "Brand Refresh and Evolution",
          url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
          note: "يدرس احتياجات تحديث الهوية أو تطويرها، ويحدد ما يجب الحفاظ عليه من Brand Equity وما يحتاج إلى إعادة تصميم أو تحسين.",
        },
        {
          id: "senior-day-16",
          title: "Production and Vendor Coordination",
          url: "https://helpx.adobe.com/illustrator/using/saving-artwork.html",
          note: "يتواصل مع المطابع وموردي التغليف وفرق التطوير لضمان تنفيذ الهوية بالشكل الصحيح، ويراجع المواصفات الفنية والعينات قبل الإنتاج.",
        },
        {
          id: "senior-day-17",
          title: "Project Scope and Resource Planning",
          url: "https://www.atlassian.com/software/jira",
          note: "يتابع نطاق المشروع والجدول الزمني والموارد والمراحل المعتمدة، ويحدد المخاطر والتبعيات التي قد تؤثر على جودة التسليم أو موعده.",
        },
        {
          id: "senior-day-18",
          title: "Brand Performance and Consistency Review",
          url: "https://mailchimp.com/resources/brand-identity/",
          note: "يراجع تطبيق الهوية بعد الإطلاق بالتعاون مع فرق التسويق والمنتج، ويتابع اتساق العلامة ويقترح تحسينات بصرية بناءً على الاستخدام الفعلي.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Brand Identity Research",
          description:
            "استخدام AI في دراسة الهوية البصرية والمنافسين والاتجاهات التصميمية والخطوط والألوان، لتكوين أساس بحثي واضح قبل تطوير نظام الهوية.",
          days: [
            {
              id: "ai-research-1",
              title: "Analyzing Brand Identity Briefs",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل Brand Identity Brief واستخراج متطلبات الشعار والألوان والخطوط والتطبيقات واللغات المطلوبة، ثم يحولها إلى Design Requirements واضحة، ويحدد المعلومات الناقصة التي يجب تأكيدها مع العميل قبل بدء التصميم.",
            },
            {
              id: "ai-research-2",
              title: "Researching Competitor Visual Systems",
              url: "https://www.brandfetch.com/",
              note: "يستخدم Brandfetch لجمع معلومات وأصول بصرية متاحة عن العلامات المنافسة، مثل الشعارات والألوان والخطوط، ثم يقارنها بمراجع من Behance ومواقع المنافسين لتحديد الأنماط المتكررة والفرص المتاحة لبناء هوية مميزة.",
            },
            {
              id: "ai-research-3",
              title: "Exploring Visual Identity Directions",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لاستكشاف اتجاهات بصرية مختلفة للهوية، مثل Minimalist وGeometric وEditorial وOrganic وLuxury، ويولد مراجع للأشكال والألوان والتصوير والـGraphic Language، ثم ينتقي الاتجاهات المناسبة للـBrand Personality.",
            },
            {
              id: "ai-research-4",
              title: "Researching Logo Design Systems",
              url: "https://www.perplexity.ai/",
              note: "يبحث باستخدام Perplexity عن أنواع أنظمة الشعارات مثل Wordmark وLettermark وSymbol وCombination Mark، ويدرس استخداماتها وأمثلتها في المجالات المختلفة، ثم يقارنها بطبيعة العلامة واحتياجاتها.",
            },
            {
              id: "ai-research-5",
              title: "Exploring Arabic and Latin Typography",
              url: "https://fonts.google.com/",
              note: "يبحث عن الخطوط المناسبة للهوية باللغتين العربية والإنجليزية، ويستعين بأدوات AI للمقارنة الأولية بين الأساليب الطباعية، ثم يختبر التوافق بين الحروف والأوزان والمسافات والقراءة في أحجام واستخدامات مختلفة.",
            },
            {
              id: "ai-research-6",
              title: "Researching Color and Visual Accessibility",
              url: "https://color.adobe.com/",
              note: "يستكشف مجموعات الألوان والعلاقات بينها باستخدام Adobe Color، ويبحث عن تأثير التباين وتوزيع الألوان على وضوح الهوية في التطبيقات الرقمية والمطبوعة، ثم يراجع نسب التباين وإمكانية القراءة قبل اعتماد Color System.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Brand Identity Analysis",
          description:
            "استخدام AI في تحليل جودة نظام الهوية والشعار والخطوط والألوان والعناصر الرسومية، والتحقق من اتساقها وقابليتها للتطبيق عبر الاستخدامات المختلفة.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Evaluating Logo Concepts",
              url: "https://chatgpt.com/",
              note: "يعرض بدائل الشعار على ChatGPT أو Claude للحصول على ملاحظات أولية حول وضوح الفكرة والتكوين والتوازن البصري وعلاقة الرمز بنشاط العلامة، ثم يفحص المصمم النتائج داخل Illustrator من حيث النسب والمسارات وقابلية الاستخدام بأحجام مختلفة.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyzing Logo Scalability and Variations",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يراجع نظام الشعار ونسخه المختلفة باستخدام Illustrator، ويختبر وضوحه في الأحجام الصغيرة والكبيرة وعلى الخلفيات الفاتحة والداكنة وبالأبيض والأسود، ويمكن استخدام Scripts بمساعدة AI لتجهيز نسخ الاختبار وتسجيل النتائج.",
            },
            {
              id: "ai-analysis-3",
              title: "Reviewing Typography Compatibility",
              url: "https://fonts.google.com/",
              note: "يحلل توافق الخطوط العربية والإنجليزية من حيث الشكل والوزن والارتفاع والمسافات والتوازن بين النصوص، ويستخدم AI للمساعدة في اكتشاف الاختلافات البصرية، ثم يراجع المصمم النصوص الفعلية داخل تطبيقات الهوية.",
            },
            {
              id: "ai-analysis-4",
              title: "Evaluating Color System Consistency",
              url: "https://color.adobe.com/",
              note: "يراجع Primary وSecondary وAccent Colors ويختبر التباين بين النصوص والخلفيات، ويحلل مدى وضوح الألوان في التطبيقات المختلفة، ثم يوثق قيم RGB وHEX وCMYK وPantone عند الحاجة وفق متطلبات الإنتاج.",
            },
            {
              id: "ai-analysis-5",
              title: "Auditing Brand Graphic Elements",
              url: "https://www.figma.com/",
              note: "يراجع الأيقونات والأنماط والرسوم والعناصر المساندة ويقارن أسلوبها بالشعار والـCreative Direction، ويستخدم Figma لتنظيم المكونات واكتشاف الاختلافات بين النسخ والتطبيقات، ثم يحدد العناصر التي تحتاج إلى توحيد أو إعادة تصميم.",
            },
            {
              id: "ai-analysis-6",
              title: "Checking Brand Identity Application Quality",
              url: "https://www.frontify.com/",
              note: "يراجع تطبيق نظام الهوية على المطبوعات والتغليف والموقع والسوشيال ميديا، ويقارن المواد بالـBrand Guidelines والأصول المعتمدة، ويستخدم Frontify لإدارة الملفات والإرشادات وتحديد النسخ الصحيحة التي يجب أن تستخدمها الفرق.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Brand Identity Production",
          description:
            "استخدام AI لتسريع تطوير الشعار والنظام الطباعي واللوني والعناصر الرسومية والتطبيقات، مع تحويل المقترحات المولدة إلى ملفات تصميم احترافية قابلة للاستخدام.",
          days: [
            {
              id: "ai-production-1",
              title: "Generating Logo Design Concepts",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly لتوليد أفكار بصرية أولية للرموز والأشكال المرتبطة بالعلامة، ويجرب اتجاهات متعددة بناءً على وصف المشروع، ثم يعيد بناء الفكرة المختارة داخل Adobe Illustrator باستخدام Vector Shapes وPen Tool لضمان دقة الشعار وقابليته للتكبير.",
            },
            {
              id: "ai-production-2",
              title: "Developing Logo Variations",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Illustrator مع مساعدات AI وScripts لتطوير نسخ الشعار المختلفة مثل Primary Logo وSecondary Logo وSubmark وFavicon، ويضبط النسب والمسافات والـClear Space ويختبر كل نسخة على خلفيات وأحجام مختلفة.",
            },
            {
              id: "ai-production-3",
              title: "Creating Brand Typography Systems",
              url: "https://www.figma.com/",
              note: "يستخدم AI للمساعدة في استكشاف تركيبات الخطوط العربية والإنجليزية، ثم يبني Typography System داخل Figma أو Illustrator يحدد Heading وSubheading وBody وCaption Styles، مع ضبط الأوزان والأحجام والمسافات وقواعد الاستخدام.",
            },
            {
              id: "ai-production-4",
              title: "Developing Brand Color Systems",
              url: "https://color.adobe.com/",
              note: "يستخدم Adobe Color وأدوات توليد الصور لاستكشاف Color Palettes، ثم يبني نظام ألوان متكامل يحدد Primary وSecondary وAccent وNeutral Colors، ويوثق قيم كل لون للاستخدام الرقمي والمطبوع.",
            },
            {
              id: "ai-production-5",
              title: "Creating Brand Patterns and Graphic Elements",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Adobe Firefly لتوليد أفكار أولية للـPatterns والـGraphic Elements والـIllustrations، ثم يحول العناصر المختارة إلى Vector Assets قابلة للتكرار والتعديل داخل Illustrator، ويحافظ على اتساقها مع شكل الشعار والهوية.",
            },
            {
              id: "ai-production-6",
              title: "Producing Brand Mockups",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم Photoshop مع Generative AI لتجهيز مشاهد Mockups للعبوات والمطبوعات والمنتجات والواجهات، ثم يطبق ملفات الهوية باستخدام Smart Objects ويراجع دقة الشعار والألوان والنسب قبل عرضها على العميل.",
            },
            {
              id: "ai-production-7",
              title: "Building Brand Identity Presentation",
              url: "https://www.figma.com/",
              note: "يستخدم Figma مع أدوات AI لتنظيم عرض الهوية، ويجهز صفحات توضح الشعار ونسخه والألوان والخطوط والعناصر الرسومية والتطبيقات، ثم يضيف أمثلة الاستخدام الصحيح والخاطئ لتوضيح طريقة عمل النظام البصري.",
            },
            {
              id: "ai-production-8",
              title: "Creating Brand Guidelines",
              url: "https://www.frontify.com/",
              note: "يستخدم Frontify لتنظيم وتوثيق Brand Guidelines والأصول المعتمدة، ويجهز قواعد استخدام الشعار والألوان والخطوط والصور والـGraphic Elements، ثم يراجع المصمم الأمثلة والتفاصيل للتأكد من مطابقتها لملفات الهوية النهائية.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Brand Identity Automation",
          description:
            "أتمتة إنتاج نسخ الهوية وتنظيم الأصول وتحديث ملفات التصميم وتجهيز التطبيقات والـBrand Guidelines باستخدام Scripts وAI وواجهات البرمجة.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Logo Export Variations",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Illustrator Actions وScripts بمساعدة Claude Code أو GitHub Copilot لتجهيز نسخ الشعار تلقائيًا بأحجام وألوان وخلفيات مختلفة، وتصدير SVG وPDF وPNG وEPS وفق متطلبات المشروع، ثم يفحص الملفات للتأكد من سلامة التصدير.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Brand Asset Generation",
              url: "https://www.figma.com/developers/api",
              note: "يستخدم Figma API مع Coding Agents لإنشاء أو تحديث Design Assets وComponents وColor Styles وTypography Styles من بيانات الهوية، ويختبر التغييرات على نسخة تجريبية قبل تعديل مكتبة التصميم المعتمدة.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Brand Application Templates",
              url: "https://www.canva.com/",
              note: "يستخدم Canva Brand Kit والقوالب القابلة لإعادة الاستخدام لتجهيز تصميمات متعددة للسوشيال ميديا والعروض التقديمية والمواد التسويقية، ويضبط الألوان والخطوط والشعار حتى يتمكن فريق التسويق من إنتاج مواد متناسقة.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Brand Asset Organization",
              url: "https://www.n8n.io/",
              note: "يستخدم n8n لربط نماذج طلبات التصميم بمجلدات التخزين وأدوات إدارة المهام، ويجهز Workflow لتصنيف الملفات حسب نوع الأصل والنسخة واللغة والتطبيق، وإرسال إشعارات عند إضافة ملفات جديدة أو تحديث الأصول المعتمدة.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Brand Guideline Updates",
              url: "https://www.frontify.com/",
              note: "يربط Frontify بمصادر الأصول وأدوات إدارة المشاريع لتنظيم تحديثات الهوية، ويستخدم AI للمساعدة في تلخيص التغييرات وتجهيز ملاحظات التحديث، مع مراجعة المصمم قبل نشر أي تعديل على Brand Guidelines.",
            },
            {
              id: "ai-automation-6",
              title: "Automating Brand Quality Checks",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Scripts مولدة بمساعدة AI لفحص ملفات الهوية والتحقق من أسماء العناصر وأبعاد Artboards وصيغ الألوان ووجود الملفات المطلوبة، ويجهز تقريرًا بالمشكلات المحتملة قبل تسليم الملفات النهائية.",
            },
          ],
        },

        appBuilder: {
          title: "AI Brand Identity Builders",
          description:
            "استخدام منصات AI لبناء نماذج أولية للشعارات والأنظمة البصرية وBrand Kits والتطبيقات، ثم تطوير المخرجات إلى هوية احترافية متكاملة.",
          days: [
            {
              id: "ai-builder-1",
              title: "Building Logo Concepts with Looka",
              url: "https://looka.com/",
              note: "يستخدم Looka لإدخال اسم العلامة ونشاطها واختيار الاتجاهات البصرية والألوان، ثم يولد بدائل للشعار وتطبيقاته ويستكشف Brand Kit مبدئيًا. يراجع المصمم النتائج ويطور الشعار عند الحاجة داخل Illustrator بدل اعتماد التوليد الأولي كهوية نهائية.",
            },
            {
              id: "ai-builder-2",
              title: "Generating Brand Identity Kits with Brandmark",
              url: "https://brandmark.io/",
              note: "يستخدم Brandmark لتوليد مقترحات للشعار والألوان والخطوط والعناصر البصرية، ويقارن أكثر من اتجاه مع متطلبات المشروع، ثم يختار الأفكار القابلة للتطوير ويعيد ضبطها لتكوين نظام بصري متماسك.",
            },
            {
              id: "ai-builder-3",
              title: "Creating Brand Assets with Canva Magic Studio",
              url: "https://www.canva.com/magic/",
              note: "يستخدم Canva Magic Studio وBrand Kit لإنشاء مواد الهوية والتصميمات التسويقية، ويطبق الألوان والخطوط والشعار على قوالب مختلفة، ثم ينظم الملفات حتى يمكن لفريق التسويق إعادة استخدامها دون تغيير قواعد الهوية.",
            },
            {
              id: "ai-builder-4",
              title: "Developing Graphic Identity with Kittl",
              url: "https://www.kittl.com/",
              note: "يستخدم Kittl لتوليد وتطوير عناصر Graphic Design وTypography وIllustrations وPatterns بمساعدة AI، ويستفيد منه في تصميم الملصقات والتغليف والرسوم المساندة، ثم يراجع توافق النتائج مع النظام البصري الأساسي.",
            },
            {
              id: "ai-builder-5",
              title: "Building Brand Design Systems with Figma",
              url: "https://www.figma.com/",
              note: "يستخدم Figma مع أدوات AI لبناء مكتبة منظمة للهوية تشمل Components وColor Variables وTypography Styles وGraphic Assets، ويربط التطبيقات المختلفة بنفس القواعد لتسهيل تحديث الهوية والمحافظة على الاتساق.",
            },
            {
              id: "ai-builder-6",
              title: "Building Centralized Brand Guidelines with Frontify",
              url: "https://www.frontify.com/",
              note: "يستخدم Frontify لإنشاء وإدارة Brand Guidelines مركزية، ويجمع الشعار ونسخه والألوان والخطوط وقواعد الاستخدام والأصول المعتمدة في مساحة واحدة، ويحدد صلاحيات الوصول وآلية تحديث الملفات ومشاركتها مع الفرق.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent for Brand Identity Design",
          description:
            "توظيف Coding Agents وAI Agents المتصلة بملفات التصميم وواجهات البرمجة لتنفيذ مهام متعددة الخطوات في بناء وتنظيم ومراجعة نظام الهوية البصرية.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Analyzing Brand Identity Files",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستخدم Claude Code أو Cursor Agent لتحليل ملفات المشروع وBrand Guidelines وملفات SVG وبيانات الألوان والخطوط، ويطلب منه إعداد تقرير يوضح الأصول المتاحة والنسخ المختلفة والعناصر الناقصة قبل تنفيذ أي تغييرات.",
            },
            {
              id: "ai-agent-single-2",
              title: "Generating Logo and Asset Production Scripts",
              url: "https://www.adobe.io/",
              note: "يستخدم Claude Code أو GitHub Copilot لإنشاء Scripts تساعد في تجهيز ملفات SVG ونسخ الشعارات والأيقونات والأصول المتكررة، ويختبر الأكواد على ملفات منفصلة ويتأكد من صحة المسارات والألوان والأبعاد قبل اعتماد النتائج.",
            },
            {
              id: "ai-agent-single-3",
              title: "Building Brand Design Tokens",
              url: "https://www.figma.com/developers/api",
              note: "يطلب من الـAgent استخراج ألوان الهوية والخطوط والمسافات والقيم المتكررة وتحويلها إلى Design Tokens قابلة للاستخدام في Figma أو CSS، ثم يراجع تطابق القيم مع Brand Guidelines المعتمدة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Generating Brand Application Variations",
              url: "https://www.figma.com/developers/api",
              note: "يستخدم الـAgent مع Figma API لتجهيز نسخ مختلفة من التطبيقات البصرية اعتمادًا على Components وStyles المعتمدة، مثل Social Media Layouts وPresentation Assets، ثم يراجع المصمم التكوين والتباعد ووضوح العناصر قبل نشرها.",
            },
            {
              id: "ai-agent-single-5",
              title: "Auditing Brand Identity Assets",
              url: "https://www.frontify.com/",
              note: "يكلف الـAgent بمراجعة مكتبة الأصول ومقارنة أسماء الملفات والنسخ والألوان والصيغ مع سجل الهوية المعتمدة، ويحدد الملفات المكررة أو القديمة أو الناقصة ويجهز تقريرًا للمراجعة دون حذف أي ملفات تلقائيًا.",
            },
            {
              id: "ai-agent-single-6",
              title: "Preparing Brand Identity Delivery Packages",
              url: "https://helpx.adobe.com/illustrator/using/saving-artwork.html",
              note: "يستخدم الـAgent لتنظيم ملفات التسليم وتجهيز نسخ الشعار والأيقونات والأنماط والألوان والخطوط بالصيغ المطلوبة، ويعد قائمة تحقق تشمل ملفات المصدر والنسخ الرقمية والمطبوعة، ثم يعتمد المصمم الحزمة بعد فحص الجودة وحقوق الاستخدام.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Brand Identity Workflow",
          description:
            "تقسيم بناء الهوية البصرية بين Agents متخصصة في البحث والتحليل والتنفيذ والإشراف، مع تنسيق المهام ومراجعة الاتساق بين جميع مكونات نظام الهوية.",
          agents: {
            researchAgent: {
              title: "Brand Identity Research Agent",
              description:
                "مسؤول عن دراسة الـBrand Brief والمنافسين والمراجع البصرية والخطوط والألوان واقتراح الاتجاهات المناسبة لبناء الهوية.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collecting Brand Identity Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحلل الـBrand Brief ويستخرج احتياجات الهوية مثل Logo System وTypography وColor Palette وGraphic Elements وBrand Applications، ويجهز قائمة بالمتطلبات والملفات والمعلومات التي يجب جمعها قبل بدء التنفيذ.",
                },
                {
                  id: "multi-research-2",
                  title: "Researching Competitor Identity Systems",
                  url: "https://www.brandfetch.com/",
                  note: "يجمع هويات المنافسين ويصنف الشعارات والألوان والخطوط والعناصر الرسومية والتطبيقات، ثم يقدم مقارنة توضح التشابهات والاختلافات والفرص التي يمكن استغلالها لتطوير هوية أكثر تميزًا.",
                },
                {
                  id: "multi-research-3",
                  title: "Preparing Visual Identity Moodboards",
                  url: "https://www.midjourney.com/",
                  note: "يستخدم Midjourney لتوليد مقترحات Moodboards بناءً على متطلبات العلامة، ويجهز اتجاهات متنوعة للـTypography والألوان والأشكال والتصوير والـGraphic Language ليختار المصمم الاتجاه الذي سيتم تطويره.",
                },
              ],
            },

            analysisAgent: {
              title: "Brand Identity Analysis Agent",
              description:
                "مسؤول عن تحليل الشعار والنظام البصري ومراجعة اتساق العناصر مع الـBrand Brief واكتشاف المشكلات قبل اعتماد الهوية.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyzing Logo System Quality",
                  url: "https://www.adobe.com/products/illustrator.html",
                  note: "يراجع ملفات الشعار ونسخه ويختبر التوازن البصري والنسب والـClear Space والوضوح في الأحجام المختلفة، ويجهز ملاحظات محددة حول المشكلات التي تحتاج إلى تعديل.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Checking Typography and Color Consistency",
                  url: "https://www.figma.com/",
                  note: "يقارن الخطوط والألوان المستخدمة في التطبيقات المختلفة مع القيم المعتمدة، ويكتشف الاختلافات في الأوزان والأحجام والتباين والـColor Variables، ثم يقدم تقريرًا بالعناصر التي تحتاج إلى توحيد.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Reviewing Brand Applications",
                  url: "https://www.frontify.com/",
                  note: "يراجع تطبيق الهوية على التغليف والمطبوعات والواجهات والمنشورات، ويقارنها بالـBrand Guidelines ويحدد الاستخدامات الخاطئة للشعار أو الألوان أو العناصر الرسومية، ثم يصنف الملاحظات حسب الأولوية.",
                },
              ],
            },

            executionAgent: {
              title: "Brand Identity Execution Agent",
              description:
                "مسؤول عن تنفيذ وتجهيز عناصر الهوية والتطبيقات والملفات باستخدام أدوات التصميم والـScripts وواجهات البرمجة.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Producing Logo and Graphic Assets",
                  url: "https://www.adobe.com/products/illustrator.html",
                  note: "ينفذ عناصر الهوية المتفق عليها مثل الشعار ونسخه والأيقونات والأنماط باستخدام Illustrator، ويستخدم Scripts عند الحاجة لتجهيز الأصول المتكررة وتصديرها بصيغ منظمة.",
                },
                {
                  id: "multi-execution-2",
                  title: "Building Typography and Color Systems",
                  url: "https://www.figma.com/",
                  note: "ينشئ Typography Styles وColor Variables وComponents داخل Figma بناءً على القيم المعتمدة، ويربطها بتطبيقات الهوية حتى يمكن تعديل النظام وتحديث عناصره بصورة متسقة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Creating Brand Application Mockups",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "يطبق الهوية على Mockups للمنتجات والمطبوعات والتغليف والواجهات باستخدام Photoshop وSmart Objects، ويجهز صورًا توضح شكل النظام البصري في الاستخدام الفعلي.",
                },
                {
                  id: "multi-execution-4",
                  title: "Preparing Brand Guidelines and Export Files",
                  url: "https://www.frontify.com/",
                  note: "يجمع الأصول المعتمدة وقواعد استخدام الشعار والألوان والخطوط والتطبيقات في Brand Guidelines، ويجهز ملفات المصدر والنسخ المصدرة ويراجع اكتمالها قبل إرسالها إلى Supervisor Agent.",
                },
              ],
            },

            supervisorAgent: {
              title: "Brand Identity Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل الـAgents ومراجعة اكتمال نظام الهوية واتساق الملفات والتطبيقات مع المتطلبات قبل اعتماد المصمم المسؤول.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinating Brand Identity Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المهام بين Research Agent وAnalysis Agent وExecution Agent، ويضمن أن تنفيذ الشعار والألوان والخطوط والتطبيقات يعتمد على نتائج البحث والمتطلبات المعتمدة.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Reviewing Logo and Visual System Deliverables",
                  url: "https://www.figma.com/",
                  note: "يجمع نتائج التنفيذ ويقارن الشعار ونسخه والألوان والخطوط والعناصر الرسومية مع متطلبات المشروع، ويتأكد من اكتمال المكونات وعدم وجود اختلافات غير مقصودة بين الملفات.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Managing Brand Identity Revisions",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يجمع ملاحظات العميل والمصمم المسؤول ويحولها إلى مهام محددة، ويربط كل تعديل بالملف والعنصر المعني ويتابع حالة التنفيذ وإعادة المراجعة حتى إغلاق الملاحظات.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Preparing Final Identity Quality Review",
                  url: "https://www.frontify.com/",
                  note: "ينشئ تقريرًا نهائيًا يوضح اكتمال Logo System وTypography وColor System وGraphic Assets وBrand Applications وBrand Guidelines، ويحدد الملفات الناقصة والملاحظات المفتوحة، ثم يطلب موافقة Brand Identity Designer أو Art Director قبل التسليم.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Brand Identity Designer
     * ----------------------------------------------------- */

    skills: [
      "Brand Identity Design",
      "Brand Strategy Understanding",
      "Brand Discovery",
      "Brand Research",
      "Brand Audit",
      "Brand Positioning",
      "Brand Architecture Understanding",
      "Brand Personality Development",
      "Brand Archetypes",
      "Brand Purpose, Vision, Mission, and Values",
      "Target Audience Research",
      "Competitor Analysis",
      "Visual Differentiation",
      "Creative Brief Analysis",
      "Creative Direction",
      "Visual Concept Development",
      "Moodboard Creation",
      "Logo Design",
      "Logo System Development",
      "Symbol Design",
      "Wordmark and Lettermark Design",
      "Typography Selection",
      "Arabic and English Typography",
      "Custom Lettering",
      "Color Theory",
      "Brand Color System",
      "Visual Hierarchy",
      "Graphic Elements Design",
      "Pattern Design",
      "Iconography",
      "Illustration Direction",
      "Photography Art Direction",
      "Visual Storytelling",
      "Brand Applications",
      "Stationery Design",
      "Social Media Identity",
      "Packaging Identity",
      "Print Design",
      "Digital Brand Identity",
      "Website Brand Application",
      "Responsive Brand Identity",
      "Brand Guidelines Development",
      "Brand Book Creation",
      "Brand Consistency Management",
      "Brand Refresh",
      "Brand Repositioning Understanding",
      "Design Systems",
      "Visual Quality Assurance",
      "Accessibility and Contrast",
      "RTL and LTR Design",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe InDesign",
      "Figma",
      "Affinity Designer",
      "CorelDRAW",
      "Canva",
      "Mockup Creation",
      "Presentation Design",
      "Production-Ready File Preparation",
      "RGB and CMYK Color Management",
      "Print Production Knowledge",
      "Asset Management",
      "Trademark Awareness",
      "Client Communication",
      "Stakeholder Management",
      "Creative Problem Solving",
      "Design Critique and Feedback",
      "Project Management",
      "Cross-Functional Collaboration",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Brand Identity Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / تصميم الهوية البصرية",
      level: "التخصص",
      title: "Brand Identity Designer",
      arabicTitle: "مصمم هوية بصرية",
      intro:
        "مسؤول عن بناء نظام بصري متكامل يعبر عن شخصية العلامة التجارية ويجعلها مميزة ومتسقة عبر جميع نقاط التواصل، بداية من البحث والاتجاه الإبداعي وحتى تصميم الشعار والألوان والخطوط والتطبيقات وإرشادات الهوية.",

      overview: "نظرة عامة",
      visual: "مصادر بصرية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ماذا يفعل مصمم الهوية البصرية؟",
      roleSummaryText:
        "يحول استراتيجية العلامة التجارية وشخصيتها إلى نظام بصري متكامل يشمل الشعار وألوان العلامة والخطوط والعناصر الرسومية والتصوير والتغليف والتطبيقات الرقمية والمطبوعة. لا يقتصر عمله على تصميم شعار جميل، بل يضمن أن تظهر العلامة بصورة متناسقة ويمكن التعرف عليها في مختلف المنصات والاستخدامات.",

      focus: "المسؤوليات الأساسية",
      focusItems: [
        "بحث العلامة التجارية والجمهور والمنافسين وفهم موقع العلامة في السوق.",
        "تطوير الاتجاه الإبداعي والـ Moodboards والمفاهيم البصرية.",
        "تصميم نظام متكامل للشعار والألوان والخطوط والعناصر الرسومية.",
        "تطبيق الهوية على المطبوعات والتغليف والمواقع والتواصل الاجتماعي.",
        "إعداد Brand Guidelines وتنظيم أصول الهوية وضمان اتساق استخدامها.",
        "مراجعة جودة التطبيقات والتسليمات والتنسيق مع فرق التسويق والتصميم والتنفيذ.",
      ],

      organize: "الفرق بين Brand Identity Designer والتخصصات القريبة",
      organizeText:
        "Brand Identity Designer يركز على بناء النظام البصري الكامل للعلامة وتطبيقه عبر نقاط التواصل. Logo Designer يركز بصورة أضيق على تصميم الشعار ونظام نسخه. Brand Designer قد يجمع بين تطوير الاستراتيجية والهوية والتطبيقات، حسب طبيعة الشركة. أما Graphic Designer فيغطي نطاقًا أوسع من أعمال التصميم الجرافيكي، وقد يعمل على مشروعات لا تتعلق ببناء هوية علامة كاملة.",

      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "استكشف القنوات والمجتمعات المتخصصة لمتابعة أعمال الهوية البصرية وتحليل المشروعات والتعلم من المصممين المحترفين.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة Brand Identity Designer",
      dayIntro:
        "تعرف على طبيعة المهام والمسؤوليات اليومية حسب مستوى الخبرة، من تنفيذ عناصر الهوية إلى قيادة الاتجاه الإبداعي وإدارة مشاريع العلامات التجارية.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام يومية متاحة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية متاحة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "هذا التخصص يجمع بين التفكير الاستراتيجي للعلامة والتصميم البصري والتطبيق العملي، ويتطلب فهمًا للهوية كمنظومة متكاملة وليس مجرد مجموعة تصميمات منفصلة.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم حفظ تقدمك في استكشاف التخصص.",
    },

    en: {
      library: "Specialization Library",
      close: "Close",
      crumb: "Design & Creative / Brand Identity Design",
      level: "Specialization",
      title: "Brand Identity Designer",
      arabicTitle: "Brand Identity Designer",
      intro:
        "Responsible for building a complete visual system that expresses a brand's personality and keeps it distinctive and consistent across all touchpoints, from research and creative direction to logo, color, typography, applications, and brand guidelines.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "What does a Brand Identity Designer do?",
      roleSummaryText:
        "Transforms brand strategy and personality into a complete visual system covering the logo, brand colors, typography, graphic elements, photography, packaging, and digital and print applications. The role goes beyond creating an attractive logo: it ensures that the brand looks consistent and remains recognizable across different platforms and use cases.",

      focus: "Core Responsibilities",
      focusItems: [
        "Researching the brand, audience, competitors, and market positioning.",
        "Developing creative direction, moodboards, and visual concepts.",
        "Designing a complete system of logos, colors, typography, and graphic elements.",
        "Applying the identity to print, packaging, websites, and social media.",
        "Creating brand guidelines, organizing identity assets, and maintaining consistent usage.",
        "Reviewing application quality and deliverables while coordinating with marketing, design, and production teams.",
      ],

      organize: "Brand Identity Designer vs. Related Roles",
      organizeText:
        "A Brand Identity Designer focuses on building and applying the brand's complete visual system across its touchpoints. A Logo Designer has a narrower focus on logo creation and its variations. A Brand Designer may combine brand strategy, identity development, and applications depending on the company. A Graphic Designer covers a broader range of graphic design work, including projects that do not involve building a complete brand identity.",

      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Explore specialized channels and communities to follow identity projects, analyze design work, and learn from experienced professionals.",
      emptySource: "No sources are currently available.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Life of a Brand Identity Designer",
      dayIntro:
        "Explore daily tasks and responsibilities at different experience levels, from producing identity assets to leading creative direction and managing brand identity projects.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior:
        "No daily tasks are currently available for the Junior level.",
      noDaysSenior:
        "No daily tasks are currently available for the Senior level.",
      dayNumber: "Task",
      profileNote:
        "This role combines brand strategy thinking, visual design, and practical implementation. It requires understanding identity as a complete system rather than a collection of separate designs.",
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
      "[Brand Identity Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-brand-identity-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Brand Identity Designer] Failed to register profile.");

    return;
  }

  console.info("[Brand Identity Designer] Profile registered successfully.");
})();
