(() => {
  "use strict";

  /* =========================================================
   * 1. GRAPHIC DESIGN DATA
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
          url: "https://www.youtube.com/@TheFuturIsHere",
          note: "تعلم التفكير التصميمي وبناء الهوية البصرية والتعامل مع العملاء وتسعير الخدمات وإدارة المشاريع الإبداعية.",
        },
        {
          id: "youtube-2",
          title: "Satori Graphics",
          url: "https://www.youtube.com/@SatoriGraphics",
          note: "شروحات عملية في Graphic Design وLogo Design وTypography وBrand Identity باستخدام برامج التصميم.",
        },
        {
          id: "youtube-3",
          title: "Yes I'm a Designer",
          url: "https://www.youtube.com/@YesImaDesigner",
          note: "دروس متخصصة في Adobe Illustrator وPhotoshop وتقنيات التصميم الجرافيكي والـ Vector Art.",
        },
        {
          id: "youtube-4",
          title: "Gareth David Studio",
          url: "https://www.youtube.com/@GarethDavidStudio",
          note: "تعلم أساسيات التصميم الجرافيكي والتكوين والألوان والطباعة وتصميم الشعارات والهويات البصرية.",
        },
        {
          id: "youtube-5",
          title: "Will Paterson",
          url: "https://www.youtube.com/@willpatersondesign",
          note: "متخصص في Logo Design وBrand Identity والخطوط وتصميم العلامات التجارية.",
        },
        {
          id: "youtube-6",
          title: "Adobe Creative Cloud",
          url: "https://www.youtube.com/@AdobeCreativeCloud",
          note: "شروحات وأفكار إبداعية وتطبيقات عملية لبرامج Adobe المستخدمة في التصميم.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Adobe",
          url: "https://www.facebook.com/Adobe/",
          note: "متابعة أخبار Adobe وأدوات التصميم والتحديثات والأعمال الإبداعية.",
        },
        {
          id: "facebook-2",
          title: "Behance",
          url: "https://www.facebook.com/behance/",
          note: "اكتشاف أعمال المصممين ومشاريع Graphic Design وBranding وIllustration.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "محتوى عن التفكير الإبداعي والهوية البصرية والعمل الحر وإدارة العملاء.",
        },
        {
          id: "instagram-2",
          title: "Adobe",
          url: "https://www.instagram.com/adobe/",
          note: "استكشاف أعمال إبداعية وتقنيات التصميم والتصوير والـ Digital Art.",
        },
        {
          id: "instagram-3",
          title: "Behance",
          url: "https://www.instagram.com/behance/",
          note: "متابعة مشاريع احترافية في Branding وPackaging وEditorial Design وIllustration.",
        },
        {
          id: "instagram-4",
          title: "It's Nice That",
          url: "https://www.instagram.com/itsnicethat/",
          note: "اكتشاف اتجاهات التصميم والفنون البصرية وأعمال المصممين من مختلف أنحاء العالم.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Adobe",
          url: "https://www.tiktok.com/@adobe",
          note: "أفكار سريعة وعروض إبداعية وتقنيات مرتبطة بأدوات Adobe.",
        },
        {
          id: "tiktok-2",
          title: "The Futur",
          url: "https://www.tiktok.com/@thefuturishere",
          note: "نصائح في التصميم والتفكير الإبداعي والعمل مع العملاء وتطوير المسار المهني.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Behance",
          url: "https://www.behance.net/",
          note: "منصة لعرض ومراجعة واكتشاف المشاريع الاحترافية وبناء Portfolio للمصممين.",
        },
        {
          id: "community-2",
          title: "Dribbble",
          url: "https://dribbble.com/",
          note: "مجتمع لعرض الأعمال البصرية واكتشاف اتجاهات Graphic Design وIllustration وBranding.",
        },
        {
          id: "community-3",
          title: "AIGA",
          url: "https://www.aiga.org/",
          note: "مجتمع مهني للتصميم يضم موارد وفعاليات ومحتوى متعلق بممارسة التصميم وتطوير المسار المهني.",
        },
        {
          id: "community-4",
          title: "Adobe Community",
          url: "https://community.adobe.com/",
          note: "مجتمع لمناقشة مشكلات برامج Adobe وتبادل الخبرات والحصول على مساعدة من المستخدمين.",
        },
        {
          id: "community-5",
          title: "Graphic Design Stack Exchange",
          url: "https://graphicdesign.stackexchange.com/",
          note: "مجتمع للأسئلة والإجابات المتخصصة حول التصميم والطباعة والألوان والخطوط وبرامج التصميم.",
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
        title: "AIGA — Design Resources",
        url: "https://www.aiga.org/resources",
        note: "موارد مهنية لفهم مجال التصميم الجرافيكي وأخلاقيات المهنة والتعامل مع العملاء وتطوير المسار المهني.",
      },
      {
        id: "knowledge-2",
        title: "Adobe Learn",
        url: "https://creativecloud.adobe.com/learn",
        note: "دروس تعليمية في التصميم والتصوير والـ Illustration واستخدام برامج Adobe في تنفيذ المشاريع.",
      },
      {
        id: "knowledge-3",
        title: "Adobe Illustrator Tutorials",
        url: "https://helpx.adobe.com/illustrator/tutorials.html",
        note: "تعلم تصميم الشعارات والرسوم المتجهة Vector Graphics والأيقونات والرسومات التوضيحية.",
      },
      {
        id: "knowledge-4",
        title: "Adobe Photoshop Tutorials",
        url: "https://helpx.adobe.com/photoshop/tutorials.html",
        note: "تعلم معالجة الصور وPhoto Manipulation وCompositing وإعداد التصميمات الإعلانية.",
      },
      {
        id: "knowledge-5",
        title: "Adobe InDesign Tutorials",
        url: "https://helpx.adobe.com/indesign/tutorials.html",
        note: "تعلم تصميم المجلات والكتب والكتيبات والكتالوجات والمطبوعات متعددة الصفحات.",
      },
      {
        id: "knowledge-6",
        title: "Canva Design School",
        url: "https://www.canva.com/design-school/",
        note: "تعلم مبادئ التصميم والتكوين والألوان والخطوط والتسلسل البصري وبناء Moodboards.",
      },
      {
        id: "knowledge-7",
        title: "Graphic Design Essentials — Canva",
        url: "https://www.canva.com/design-school/courses/graphic-design-essentials/",
        note: "دورة تأسيسية في عناصر التصميم ومبادئه وTypography وColor Theory وMood Boards.",
      },
      {
        id: "knowledge-8",
        title: "Interaction Design Foundation",
        url: "https://www.interaction-design.org/",
        note: "دراسة مبادئ التصميم والتفكير البصري والتواصل المرئي وعلاقة التصميم باحتياجات المستخدم.",
      },
      {
        id: "knowledge-9",
        title: "Google Fonts Knowledge",
        url: "https://fonts.google.com/knowledge",
        note: "مرجع لفهم Typography وتصنيفات الخطوط واختيارها واستخدامها في التصميم.",
      },
      {
        id: "knowledge-10",
        title: "The Printing Industries of America",
        url: "https://www.printing.org/",
        note: "التعرف على صناعة الطباعة وعمليات الإنتاج والممارسات المهنية المرتبطة بالمطبوعات.",
      },
      {
        id: "knowledge-11",
        title: "Pantone",
        url: "https://www.pantone.com/",
        note: "فهم أنظمة الألوان واستخداماتها في الهوية البصرية والطباعة والتغليف والمنتجات.",
      },
      {
        id: "knowledge-12",
        title: "Smashing Magazine",
        url: "https://www.smashingmagazine.com/",
        note: "مقالات عن التصميم البصري والتكوين والتصميم الرقمي والرسوم التوضيحية وتجربة العرض.",
      },
      {
        id: "knowledge-13",
        title: "It's Nice That",
        url: "https://www.itsnicethat.com/",
        note: "متابعة الاتجاهات والأعمال المعاصرة في Graphic Design وIllustration وArt Direction.",
      },
      {
        id: "knowledge-14",
        title: "Creative Bloq",
        url: "https://www.creativebloq.com/",
        note: "مقالات ودروس ومراجعات وأفكار في التصميم الجرافيكي والهوية البصرية والـ Digital Art.",
      },
      {
        id: "knowledge-15",
        title: "W3C — Understanding WCAG",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/",
        note: "فهم معايير التباين وإمكانية الوصول عند تصميم المواد البصرية والواجهات الرقمية.",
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
          title: "Hand-Drawn Sketching",
          year: "قديمًا",
          url: "",
          note: "رسم الأفكار والتكوينات الأولية بالقلم والورق قبل تنفيذ التصميم رقميًا، لتجربة التوزيع والأشكال والاتجاهات البصرية.",
        },
        {
          id: "before-2",
          title: "Traditional Illustration",
          year: "قديمًا",
          url: "",
          note: "إنشاء الرسوم التوضيحية باستخدام أقلام الرصاص والألوان المائية والأحبار والألوان الزيتية بدلًا من أدوات الرسم الرقمية.",
        },
        {
          id: "before-3",
          title: "Manual Photo Retouching",
          year: "قديمًا",
          url: "",
          note: "تنقيح الصور الفوتوغرافية يدويًا باستخدام أدوات مثل الفرش والأصباغ وتقنيات التحميض والطباعة لإزالة العيوب وتحسين الصورة.",
        },
        {
          id: "before-4",
          title: "Paste-up & Camera-ready Artwork",
          year: "قديمًا",
          url: "",
          note: "تركيب النصوص والصور والعناوين يدويًا على ألواح التصميم وتجهيز النسخ النهائية للتصوير والطباعة قبل ظهور برامج النشر المكتبي.",
        },
        {
          id: "before-5",
          title: "Traditional Color Separation",
          year: "قديمًا",
          url: "",
          note: "فصل الألوان وتجهيز أفلام الطباعة يدويًا أو باستخدام تقنيات ما قبل الطباعة لإنتاج التصميمات متعددة الألوان.",
        },
        {
          id: "before-6",
          title: "Physical Typography & Lettering",
          year: "قديمًا",
          url: "",
          note: "رسم الحروف والعناوين يدويًا باستخدام أدوات الخط والتصميم الطباعي لإنشاء عناوين إعلانية وشعارات وتكوينات كتابية.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "تصميم الشعارات والـVector Graphics والأيقونات والرسوم التوضيحية والهوية البصرية.",
        },
        {
          id: "software-2",
          title: "Adobe Photoshop",
          year: 1988,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور وتعديلها وتصميم الإعلانات والـCompositing والـPhoto Manipulation.",
        },
        {
          id: "software-3",
          title: "CorelDRAW",
          year: 1989,
          url: "https://www.coreldraw.com/",
          note: "تصميم Vector Graphics واللافتات والمواد الدعائية وتجهيز ملفات الطباعة.",
        },
        {
          id: "software-4",
          title: "Adobe After Effects",
          year: 1993,
          url: "https://www.adobe.com/products/aftereffects.html",
          note: "إضافة Motion Graphics وتحريك العناصر والشعارات وتحويل التصميمات الثابتة إلى محتوى متحرك.",
        },
        {
          id: "software-5",
          title: "Adobe InDesign",
          year: 1999,
          url: "https://www.adobe.com/products/indesign.html",
          note: "تصميم المجلات والكتب والكتالوجات والبروشورات والملفات متعددة الصفحات.",
        },
        {
          id: "software-6",
          title: "WhatTheFont",
          year: 2000,
          url: "https://www.myfonts.com/pages/whatthefont",
          note: "التعرف على أسماء الخطوط من خلال رفع صورة تحتوي على النص.",
        },
        {
          id: "software-7",
          title: "Adobe Color",
          year: 2006,
          url: "https://color.adobe.com/",
          note: "إنشاء لوحات الألوان واكتشاف التناغمات اللونية واستخراج الألوان من الصور.",
        },
        {
          id: "software-8",
          title: "Behance",
          year: 2006,
          url: "https://www.behance.net/",
          note: "عرض المشاريع النهائية وبناء Portfolio واكتشاف اتجاهات التصميم والأعمال الاحترافية.",
        },
        {
          id: "software-9",
          title: "Envato Elements",
          year: 2006,
          url: "https://elements.envato.com/",
          note: "الحصول على قوالب التصميم والخطوط والـMockups والصور والرسوم والعناصر الجاهزة للمشاريع.",
        },
        {
          id: "software-10",
          title: "Adobe Lightroom",
          year: 2007,
          url: "https://www.adobe.com/products/photoshop-lightroom.html",
          note: "تحرير الصور وتصحيح الألوان والإضاءة وتجهيز الصور للاستخدام في المشاريع الإبداعية.",
        },
        {
          id: "software-11",
          title: "Dribbble",
          year: 2009,
          url: "https://dribbble.com/",
          note: "استكشاف الأعمال البصرية ومشاركة التصميمات وبناء حضور مهني للمصمم.",
        },
        {
          id: "software-12",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "اكتشاف الخطوط وتجربتها وتنزيلها واختيار Typography مناسبة للمشاريع.",
        },
        {
          id: "software-13",
          title: "Freepik",
          year: 2010,
          url: "https://www.freepik.com/",
          note: "الوصول إلى Vector Graphics وMockups وPhotos وIllustrations وDesign Assets مع مراعاة الترخيص.",
        },
        {
          id: "software-14",
          title: "Krita",
          year: 2005,
          url: "https://krita.org/",
          note: "برنامج للرسم الرقمي والتلوين والـDigital Painting والرسوم التوضيحية.",
        },
        {
          id: "software-15",
          title: "Procreate",
          year: 2011,
          url: "https://procreate.com/",
          note: "الرسم الرقمي والـIllustration وإنشاء الأعمال الفنية باستخدام iPad.",
        },
        {
          id: "software-16",
          title: "Blender",
          year: 1998,
          url: "https://www.blender.org/",
          note: "إنشاء عناصر ومشاهد ثلاثية الأبعاد واستخدامها في الإعلانات والتصميمات البصرية.",
        },
        {
          id: "software-17",
          title: "Figma",
          year: 2012,
          url: "https://www.figma.com/",
          note: "إنشاء التصميمات الرقمية والرسوم التوضيحية البسيطة والتعاون على الملفات والمكونات البصرية.",
        },
        {
          id: "software-18",
          title: "PureRef",
          year: 2012,
          url: "https://www.pureref.com/",
          note: "تجميع وترتيب المراجع البصرية على لوحة واحدة أثناء العمل على المشاريع الإبداعية.",
        },
        {
          id: "software-19",
          title: "Mockup World",
          year: 2012,
          url: "https://www.mockupworld.co/",
          note: "عرض تصميمات الشعارات والتغليف والمطبوعات على Mockups لتقديم شكل واقعي للمشروع.",
        },
        {
          id: "software-20",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إنشاء التصميمات التسويقية ومنشورات السوشيال ميديا والعروض التقديمية والمواد البصرية بسرعة.",
        },
        {
          id: "software-21",
          title: "Eagle",
          year: 2017,
          url: "https://eagle.cool/",
          note: "تنظيم وحفظ الصور والمراجع البصرية والخطوط والألوان وملفات الإلهام في مكتبة واحدة.",
        },
        {
          id: "software-22",
          title: "Artboard Studio",
          year: 2017,
          url: "https://artboard.studio/",
          note: "إنشاء عروض تقديمية واقعية للهوية البصرية والتغليف والمواد التسويقية باستخدام Mockups.",
        },
        {
          id: "software-23",
          title: "FontBase",
          year: 2015,
          url: "https://fontba.se/",
          note: "إدارة مكتبات الخطوط وتنظيمها ومعاينة الخطوط قبل استخدامها في التصميم.",
        },
        {
          id: "software-24",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "توليد Color Palettes وتجربة مجموعات الألوان وحفظها للمشاريع المختلفة.",
        },
        {
          id: "software-25",
          title: "Color Hunt",
          year: 2015,
          url: "https://colorhunt.co/",
          note: "اكتشاف لوحات ألوان جاهزة والاستلهام منها عند بناء التصميمات والهوية البصرية.",
        },
        {
          id: "software-26",
          title: "Fontpair",
          year: 2018,
          url: "https://www.fontpair.co/",
          note: "اكتشاف تركيبات خطوط متناسقة واختيار أزواج مناسبة للعناوين والنصوص.",
        },
        {
          id: "software-27",
          title: "Affinity",
          year: 2014,
          url: "https://www.affinity.studio/",
          note: "بيئة تصميم إبداعية للعمل على الصور والرسوم المتجهة والتصميمات الطباعية.",
        },
        {
          id: "software-28",
          title: "Unsplash",
          year: 2013,
          url: "https://unsplash.com/",
          note: "البحث عن صور فوتوغرافية عالية الجودة للاستخدام في التصميمات والمشاريع البصرية مع مراجعة شروط الترخيص.",
        },
        {
          id: "software-29",
          title: "Pexels",
          year: 2014,
          url: "https://www.pexels.com/",
          note: "الحصول على صور وفيديوهات يمكن الاستفادة منها في التصميم والإعلانات والمحتوى البصري وفق شروط الاستخدام.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Remove.bg",
          year: 2018,
          url: "https://www.remove.bg/",
          note: "استخدام الذكاء الاصطناعي لإزالة خلفيات الصور تلقائيًا وتجهيز العناصر لاستخدامها في التصميمات والمواد الإعلانية.",
        },
        {
          id: "ai-2",
          title: "DALL·E",
          year: 2021,
          url: "https://openai.com/dall-e/",
          note: "توليد صور من الأوصاف النصية وإنشاء أفكار بصرية ومشاهد وعناصر يمكن استخدامها كنقطة بداية للتصميم.",
        },
        {
          id: "ai-3",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تطوير الأفكار الإبداعية وكتابة Creative Briefs واقتراح اتجاهات التصميم وصياغة المحتوى الإعلاني وتحليل متطلبات المشروع.",
        },
        {
          id: "ai-4",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد صور ومشاهد فنية من الأوصاف النصية لاستكشاف Art Direction والـConcept Art والإعلانات والاتجاهات البصرية.",
        },
        {
          id: "ai-5",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://firefly.adobe.com/",
          note: "توليد وتعديل الصور والخلفيات والعناصر البصرية والتأثيرات النصية، مع إمكانيات للتكامل مع تطبيقات Adobe.",
        },
        {
          id: "ai-6",
          title: "Canva Magic Studio",
          year: 2023,
          url: "https://www.canva.com/magic/",
          note: "استخدام أدوات AI لتوليد الصور والنصوص وتعديل التصميمات وإنشاء محتوى تسويقي بسرعة.",
        },
        {
          id: "ai-7",
          title: "Ideogram",
          year: 2023,
          url: "https://ideogram.ai/",
          note: "توليد صور وتصميمات تحتوي على نصوص وعناوين بشكل بصري، ما يجعله مفيدًا للبوسترات والأفكار الإعلانية.",
        },
        {
          id: "ai-8",
          title: "Recraft",
          year: 2023,
          url: "https://www.recraft.ai/",
          note: "توليد الصور والرسوم المتجهة والأيقونات والـIllustrations والعناصر البصرية، مع إمكانيات لإنتاج ملفات قابلة للتحرير.",
        },
        {
          id: "ai-9",
          title: "Krea AI",
          year: 2023,
          url: "https://www.krea.ai/",
          note: "توليد الصور وتحسينها وتطوير التكوينات البصرية باستخدام أدوات AI، مع إمكانيات للمساعدة في استكشاف الأفكار بسرعة.",
        },
        {
          id: "ai-10",
          title: "Magnific AI",
          year: 2023,
          url: "https://magnific.ai/",
          note: "تحسين الصور وزيادة تفاصيلها ودقتها باستخدام AI، مع التحكم في مستوى التفاصيل المضافة أثناء عملية التحسين.",
        },
        {
          id: "ai-11",
          title: "Adobe Photoshop Generative Fill",
          year: 2023,
          url: "https://www.adobe.com/products/photoshop/generative-fill.html",
          note: "إضافة عناصر أو إزالة أجزاء من الصور أو توسيع المشهد باستخدام أوامر نصية داخل Photoshop.",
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
        title: "تصميم شعار لعلامة تجارية جديدة",
        note: "اختر نشاطًا تجاريًا افتراضيًا، وحدد جمهوره وشخصيته وقيمه، ثم أنشئ 3 اتجاهات مختلفة للشعار باستخدام Adobe Illustrator. اختبر وضوح الشعار بأحجام صغيرة وكبيرة، وجهزه بصيغ SVG وPDF وPNG.",
      },
      {
        id: "practice-2",
        title: "بناء Visual Identity كاملة",
        note: "أنشئ هوية بصرية لعلامة تجارية تشمل Logo وColor Palette وTypography وBrand Patterns وIcon Style وBrand Applications، ثم اجمعها في Brand Guidelines توضح قواعد الاستخدام.",
      },
      {
        id: "practice-3",
        title: "تصميم Brand Moodboard",
        note: "اختر علامة تجارية وحدد الاتجاه البصري المناسب لها، واجمع الصور والألوان والخطوط والخامات والمراجع في Moodboard تشرح الشخصية الإبداعية المقترحة قبل بدء التصميم.",
      },
      {
        id: "practice-4",
        title: "إعادة تصميم إعلان مطبوع",
        note: "اختر إعلانًا ضعيفًا من حيث التكوين أو وضوح الرسالة، وأعد تصميمه مع تحسين Visual Hierarchy وTypography وContrast وImage Placement، مع الحفاظ على الهدف التسويقي.",
      },
      {
        id: "practice-5",
        title: "تصميم Social Media Campaign",
        note: "أنشئ حملة بصرية لمنتج تتكون من 6 تصميمات مترابطة، مع الحفاظ على هوية موحدة وتنوع في التكوين والرسائل، وتجهيز المقاسات المناسبة لكل منصة.",
      },
      {
        id: "practice-6",
        title: "تصميم Product Advertisement",
        note: "اختر منتجًا وصمم إعلانًا يبرز ميزته الأساسية، باستخدام معالجة الصور والإضاءة والتكوين والعناصر البصرية، مع توجيه انتباه المشاهد إلى المنتج وCall To Action.",
      },
      {
        id: "practice-7",
        title: "تصميم Packaging",
        note: "اختر منتجًا غذائيًا أو تجميليًا، وحدد أبعاد العبوة ومعلوماتها الأساسية، ثم صمم Front وBack وSide Panels مع مراعاة التسلسل البصري ومساحات الطباعة.",
      },
      {
        id: "practice-8",
        title: "تصميم Brochure",
        note: "صمم بروشورًا تعريفيًا لشركة أو خدمة، ونظم المحتوى في صفحات واضحة باستخدام Grid System وTypography مناسبة وصور تدعم الرسالة.",
      },
      {
        id: "practice-9",
        title: "تصميم Magazine Spread",
        note: "صمم صفحتين متقابلتين لمجلة، مع توزيع العناوين والنصوص والصور باستخدام Editorial Grid، مع الاهتمام بالمسافات والتوازن وسهولة القراءة.",
      },
      {
        id: "practice-10",
        title: "تصميم Infographic",
        note: "اختر موضوعًا يحتوي على بيانات أو خطوات، وحوله إلى Infographic يوضح المعلومات بصريًا باستخدام الأيقونات والرسوم البيانية والتسلسل المنطقي.",
      },
      {
        id: "practice-11",
        title: "إنشاء Icon Set",
        note: "صمم مجموعة من 12 أيقونة لنظام أو نشاط واحد، مع توحيد Stroke Weight وGrid وCorner Radius وVisual Style، ثم صدّرها بصيغ مناسبة للاستخدام الرقمي.",
      },
      {
        id: "practice-12",
        title: "إنشاء Vector Illustration",
        note: "اختر فكرة أو مشهدًا بسيطًا وأنشئ Illustration باستخدام Adobe Illustrator، مع التحكم في الأشكال والمسارات والألوان والطبقات.",
      },
      {
        id: "practice-13",
        title: "Photo Manipulation",
        note: "اجمع عدة صور لإنشاء مشهد إعلاني مركب باستخدام Photoshop، مع ضبط Perspective وLighting وShadows وColor Matching حتى تبدو العناصر جزءًا من مشهد واحد.",
      },
      {
        id: "practice-14",
        title: "إتقان Image Retouching",
        note: "اختر صورة منتج أو صورة شخصية، ونفذ معالجة احترافية تشمل إزالة العيوب وتصحيح الألوان والإضاءة مع الحفاظ على المظهر الطبيعي والتفاصيل.",
      },
      {
        id: "practice-15",
        title: "Typography Poster",
        note: "أنشئ Poster يعتمد على النصوص كعنصر بصري أساسي، وجرب أحجام الخطوط والأوزان والمسافات والتباين وتوزيع الحروف لصناعة تكوين واضح وجذاب.",
      },
      {
        id: "practice-16",
        title: "Arabic Typography Design",
        note: "صمم Poster باللغة العربية مع اختبار الخطوط العربية والتشكيل واتجاه الكتابة وتوازن الحروف، وتأكد من سلامة اتصال الحروف ووضوح النص.",
      },
      {
        id: "practice-17",
        title: "تصميم Logo Animation",
        note: "خذ شعارًا أنشأته وحوله إلى حركة قصيرة باستخدام After Effects، مع تحديد بداية ونهاية الحركة وتوقيت ظهور العناصر دون التأثير على وضوح العلامة.",
      },
      {
        id: "practice-18",
        title: "تصميم Event Poster",
        note: "صمم Poster لفعالية يتضمن اسم الحدث والتاريخ والمكان والمتحدثين، مع ترتيب المعلومات حسب الأولوية وتجهيز نسخة للطباعة ونسخة للنشر الرقمي.",
      },
      {
        id: "practice-19",
        title: "تصميم Billboard",
        note: "صمم لوحة إعلانية خارجية لعلامة تجارية، مع تقليل النصوص واختيار عنصر بصري قوي وضمان وضوح الرسالة عند مشاهدتها من مسافة بعيدة.",
      },
      {
        id: "practice-20",
        title: "تصميم Business Stationery",
        note: "أنشئ مجموعة مطبوعات للشركة تشمل Business Card وLetterhead وEnvelope وID Card، مع توحيد الهوية وتجهيز الملفات وفق مواصفات الطباعة.",
      },
      {
        id: "practice-21",
        title: "تصميم Menu لمطعم",
        note: "صمم قائمة طعام مطبوعة أو رقمية، ونظم الأقسام والأسماء والأسعار والصور بطريقة تسهل القراءة والاختيار، مع مراعاة طبيعة المطعم وهويته.",
      },
      {
        id: "practice-22",
        title: "تصميم E-commerce Promotional Graphics",
        note: "أنشئ مجموعة تصميمات لمتجر إلكتروني تشمل Sale Banner وProduct Cards وCategory Banners وPromotional Badges، مع الحفاظ على وضوح المنتج والأسعار.",
      },
      {
        id: "practice-23",
        title: "تصميم Campaign Key Visual",
        note: "اختر حملة إعلانية وأنشئ Key Visual رئيسيًا يعبر عن الفكرة الإبداعية، ثم اشتق منه تطبيقات مختلفة للسوشيال ميديا والمطبوعات والإعلانات الخارجية.",
      },
      {
        id: "practice-24",
        title: "إعادة بناء تصميم من مرجع",
        note: "اختر تصميمًا مرجعيًا وحاول إعادة بنائه من الصفر، مع تحليل Grid وSpacing وTypography وColor Palette وImage Treatment لتطوير قدرتك على قراءة التصميم.",
      },
      {
        id: "practice-25",
        title: "تصميم باستخدام Grid Systems",
        note: "أنشئ 3 تصميمات مختلفة باستخدام Grid Systems متنوعة، وقارن بين التكوينات وطرق المحاذاة وتأثيرها على التوازن البصري وسهولة قراءة المحتوى.",
      },
      {
        id: "practice-26",
        title: "إنشاء Design System للهوية",
        note: "حول هوية بصرية موجودة إلى نظام منظم يضم الألوان والخطوط والأيقونات والأنماط والعناصر المتكررة، مع توثيق قواعد الاستخدام.",
      },
      {
        id: "practice-27",
        title: "تحضير ملفات الطباعة",
        note: "خذ تصميمًا جاهزًا للطباعة واضبط Document Size وBleed وMargins وCMYK وImage Resolution وExport Settings، ثم راجع الملف باستخدام Preflight.",
      },
      {
        id: "practice-28",
        title: "تصميم Mockups للهوية",
        note: "طبق الهوية البصرية على منتجات وتطبيقات واقعية مثل الأكواب والعبوات واللافتات والحقائب والملابس، ثم جهز عرضًا احترافيًا للعميل.",
      },
      {
        id: "practice-29",
        title: "إعداد Creative Brief",
        note: "اكتب Creative Brief لمشروع تصميم يتضمن هدف المشروع والجمهور المستهدف والرسالة الأساسية والمخرجات المطلوبة والقيود والمواعيد ومعايير النجاح.",
      },
      {
        id: "practice-30",
        title: "تحويل Feedback إلى تعديلات",
        note: "اطلب من شخص مراجعة تصميمك، وسجل الملاحظات وصنفها حسب تأثيرها على الهدف والوضوح والهوية، ثم نفذ التعديلات دون فقدان الفكرة الأساسية.",
      },
      {
        id: "practice-31",
        title: "تنظيم Design Files",
        note: "نظم ملفات مشروع كامل باستخدام Naming Conventions وLayers وGroups وLinked Assets وVersioning، بحيث يستطيع مصمم آخر استكمال العمل بسهولة.",
      },
      {
        id: "practice-32",
        title: "إنشاء Portfolio Case Study",
        note: "اختر مشروعًا ونظم عرضه ليشمل Brief والمشكلة والبحث والمراجع والاتجاهات الإبداعية والتصميمات النهائية والتطبيقات والقرارات التصميمية.",
      },
      {
        id: "practice-33",
        title: "تصميم حملة موسمية متكاملة",
        note: "صمم حملة لمناسبة موسمية تشمل Key Visual وSocial Posts وStories وWeb Banners وPrint Materials، مع ضمان الاتساق البصري بين كل المخرجات.",
      },
      {
        id: "practice-34",
        title: "تنفيذ مشروع من Client Brief",
        note: "اطلب من شخص أن يعطيك Brief كما لو كان عميلًا حقيقيًا، ثم حدد الأسئلة الناقصة وقدّم Concept Proposal ونفذ التصميم وقدم النسخة النهائية.",
      },
      {
        id: "practice-35",
        title: "محاكاة تسليم مشروع لوكالة إعلانية",
        note: "نفذ مشروع Branding أو Campaign من البداية للنهاية، وقدم Source Files وExported Assets وBrand Guidelines وMockups وملخصًا بالقرارات الإبداعية.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "العميل يرفض التصميم دون توضيح السبب",
        note: "اطلب Feedback محددًا بدل إعادة التصميم عشوائيًا. اسأله عن الرسالة والجمهور والجزء غير المناسب، واعرض عليه اختيارات واضحة مرتبطة بالـ Creative Brief.",
      },
      {
        id: "troubleshooting-2",
        title: "التصميم جميل لكنه لا يوصل الرسالة",
        note: "راجع Visual Hierarchy وحدد العنصر الذي يجب أن يراه الجمهور أولًا. قلل العناصر المنافسة، وارفع وضوح العنوان والرسالة الأساسية وCall To Action.",
      },
      {
        id: "troubleshooting-3",
        title: "ازدحام التصميم بالعناصر",
        note: "حدد العناصر الضرورية للهدف واحذف الزخارف والمعلومات غير المؤثرة. استخدم Negative Space وGrid System لتوفير مساحة بصرية وتنظيم المحتوى.",
      },
      {
        id: "troubleshooting-4",
        title: "الألوان لا تبدو متناسقة",
        note: "راجع Color Palette وحدد لونًا أساسيًا وألوانًا مساعدة وألوانًا للتأكيد. اختبر التباين بين الخلفية والنصوص، ولا تعتمد على اختيار الألوان بالانطباع فقط.",
      },
      {
        id: "troubleshooting-5",
        title: "الخطوط تجعل التصميم صعب القراءة",
        note: "راجع Font Pairing وFont Size وLine Height وLetter Spacing. قلل عدد الخطوط والأوزان المستخدمة، واختبر وضوح النص في الحجم النهائي.",
      },
      {
        id: "troubleshooting-6",
        title: "الشعار لا يعمل عند تصغير حجمه",
        note: "افحص تفاصيل الشعار والمسافات الداخلية وسُمك الخطوط. أنشئ Responsive Logo Variations أو Simplified Mark للاستخدام في الأحجام الصغيرة.",
      },
      {
        id: "troubleshooting-7",
        title: "الشعار يشبه علامة تجارية أخرى",
        note: "نفذ Competitive Visual Review وابحث عن العناصر المتشابهة في الشكل والرموز والتكوين. أعد تطوير الفكرة البصرية وتأكد من تميز العلامة قبل التسليم.",
      },
      {
        id: "troubleshooting-8",
        title: "اختلاف الألوان بين الشاشة والطباعة",
        note: "راجع Color Mode وColor Profile وخصائص الطابعة والخامة. جهز ملف CMYK وفق مواصفات المطبعة، واطلب Proof قبل اعتماد الطباعة النهائية.",
      },
      {
        id: "troubleshooting-9",
        title: "المطبعة ترفض ملف التصميم",
        note: "راجع أبعاد الملف وBleed وCrop Marks وResolution وColor Mode وFont Embedding أو تحويل الخطوط إلى Outlines عند الحاجة، ثم أعد تصدير PDF وفق مواصفات المطبعة.",
      },
      {
        id: "troubleshooting-10",
        title: "ظهور صور مشوشة في التصميم",
        note: "افحص Image Resolution والأبعاد الفعلية للصورة ومصدرها. استخدم صورًا عالية الجودة مناسبة لحجم الاستخدام، وتجنب تكبير الصور الصغيرة بشكل مبالغ فيه.",
      },
      {
        id: "troubleshooting-11",
        title: "حواف الصور المركبة تبدو غير طبيعية",
        note: "راجع Masking وFeathering وEdge Refinement، وطابق الإضاءة والظلال والألوان بين العناصر والخلفية باستخدام Adjustment Layers.",
      },
      {
        id: "troubleshooting-12",
        title: "العناصر تبدو وكأنها غير موجودة في نفس المشهد",
        note: "قارن اتجاه الإضاءة والمنظور والظلال ودرجة حرارة الألوان. وحّد مصادر الضوء وPerspective وColor Grading حتى يظهر التركيب بصورة واقعية.",
      },
      {
        id: "troubleshooting-13",
        title: "ملف Illustrator أصبح بطيئًا",
        note: "قلل العناصر المعقدة والـ Effects غير الضرورية، ونظم Layers، واستخدم Linked Images بدل تضمين ملفات ضخمة عند الحاجة، واحفظ نسخة احتياطية.",
      },
      {
        id: "troubleshooting-14",
        title: "ملف Photoshop يستهلك مساحة كبيرة",
        note: "راجع أبعاد الصور وResolution والـ Smart Objects والطبقات غير المستخدمة. استخدم نسخًا منظمة، واحفظ ملفات العمل بصيغة PSD أو PSB المناسبة.",
      },
      {
        id: "troubleshooting-15",
        title: "اختفاء الخطوط عند فتح الملف على جهاز آخر",
        note: "تحقق من توفر الخطوط المستخدمة وحقوق تضمينها. جهز نسخة PDF مناسبة، واحتفظ بنسخة قابلة للتحرير، وحول الخطوط إلى Outlines عند الحاجة للطباعة.",
      },
      {
        id: "troubleshooting-16",
        title: "الخط العربي يظهر بحروف منفصلة",
        note: "تحقق من دعم البرنامج للكتابة العربية واتجاه RTL ومحرك تشكيل النصوص. استخدم إعدادات Middle Eastern أو World-Ready Composer حسب البرنامج.",
      },
      {
        id: "troubleshooting-17",
        title: "التصميم العربي يحتوي على محاذاة واتجاه خاطئ",
        note: "راجع Paragraph Direction وText Alignment وتسلسل العناصر من اليمين إلى اليسار. اختبر علامات الترقيم والأرقام والنصوص المختلطة عربيًا وإنجليزيًا.",
      },
      {
        id: "troubleshooting-18",
        title: "التصميم لا يتناسب مع المقاس المطلوب",
        note: "لا تكتفِ بتغيير أبعاد الملف. أعد ترتيب العناصر وفق Aspect Ratio الجديد، وحدد ما يجب تكبيره أو نقله أو حذفه مع الحفاظ على التسلسل البصري.",
      },
      {
        id: "troubleshooting-19",
        title: "الحملة لا تبدو متناسقة بين التصميمات",
        note: "راجع Campaign Visual Guidelines وثبّت الألوان والخطوط وأنماط الصور والأيقونات والعناصر الرئيسية. أنشئ Templates قابلة لإعادة الاستخدام.",
      },
      {
        id: "troubleshooting-20",
        title: "التصميم لا يشبه هوية العلامة التجارية",
        note: "قارن التصميم بـ Brand Guidelines وتحقق من استخدام الشعار والألوان والخطوط ونبرة الصور والعناصر البصرية المعتمدة. صحح الاختلافات قبل التسليم.",
      },
      {
        id: "troubleshooting-21",
        title: "العميل يطلب تعديلات متكررة ومتضاربة",
        note: "اجمع الملاحظات في قائمة واحدة، وحدد صاحب القرار، وارجع إلى الـ Brief والهدف المتفق عليه. وضح تأثير كل تغيير على النطاق والوقت والتكلفة.",
      },
      {
        id: "troubleshooting-22",
        title: "المشروع يتأخر بسبب كثرة التعديلات",
        note: "استخدم Revision Rounds واضحة، وحدد مواعيد للمراجعة والاعتماد، واطلب تجميع Feedback من أصحاب المصلحة قبل بدء كل جولة تعديل.",
      },
      {
        id: "troubleshooting-23",
        title: "التصميم لا يناسب الجمهور المستهدف",
        note: "راجع خصائص الجمهور وسياق الاستخدام والرسالة المطلوبة. اختبر التصميم مع عينة مناسبة، ولا تعتمد على ذوق المصمم أو العميل وحده.",
      },
      {
        id: "troubleshooting-24",
        title: "التصميم يبدو تقليديًا أو مكررًا",
        note: "حلل المنافسين والمراجع البصرية لاكتشاف الأنماط المتكررة، ثم جرب اتجاهًا إبداعيًا مختلفًا في التكوين أو Typography أو Illustration دون التضحية بهدف المشروع.",
      },
      {
        id: "troubleshooting-25",
        title: "الملفات النهائية غير منظمة",
        note: "استخدم Folder Structure واضحة وNaming Convention ثابتة، وافصل Source Files عن Exported Assets، واحتفظ بنسخ نهائية معتمدة وتواريخها.",
      },
      {
        id: "troubleshooting-26",
        title: "تسليم ملفات ناقصة للمطور أو العميل",
        note: "استخدم Delivery Checklist تشمل الصيغ المطلوبة والأبعاد والخلفيات الشفافة والنسخ اللونية والخطوط والروابط والملفات المفتوحة.",
      },
      {
        id: "troubleshooting-27",
        title: "عدم وضوح حقوق استخدام الصور والخطوط",
        note: "راجع License Terms لكل Asset مستخدم، وحدد هل الترخيص يسمح بالاستخدام التجاري والتعديل وإعادة التوزيع. استبدل أي عنصر غير واضح الحقوق بمصدر مرخص.",
      },
      {
        id: "troubleshooting-28",
        title: "استخدام صور لا تتناسب مع جودة العلامة",
        note: "راجع جودة الصور وموضوعها والإضاءة والألوان والاتساق مع الهوية. استبدل الصور الضعيفة بمصادر مناسبة، واحتفظ بنمط بصري موحد.",
      },
      {
        id: "troubleshooting-29",
        title: "التصميم لا يحقق هدف الإعلان",
        note: "راجع العلاقة بين الرسالة والصورة والجمهور وCall To Action. تأكد أن التصميم يوضح العرض أو القيمة المقدمة، ثم اختبر أكثر من Creative Direction عند الإمكان.",
      },
      {
        id: "troubleshooting-30",
        title: "وجود أخطاء قبل إرسال التصميم للطباعة",
        note: "نفذ Preflight Checklist لمراجعة النصوص والإملاء والأرقام والهوامش والأبعاد والدقة والألوان والـ Bleed والصور والخطوط، واطلب Proof نهائي قبل الإنتاج.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Graphic Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "استلام Design Brief",
          url: "https://www.adobe.com/creativecloud/design/discover/design-brief.html",
          note: "يبدأ يومه بمراجعة طلب التصميم وفهم الهدف والجمهور والمقاسات المطلوبة والرسالة الأساسية والموعد النهائي، ويسجل أي معلومات ناقصة ليسأل عنها الـ Art Director أو Senior Designer.",
        },
        {
          id: "junior-day-2",
          title: "البحث عن Visual References",
          url: "https://www.behance.net/",
          note: "يجمع مراجع بصرية من Behance وPinterest ومصادر التصميم، ويحلل الألوان والخطوط والتكوينات المناسبة للمشروع، ثم يشارك الاتجاهات المقترحة مع الفريق.",
        },
        {
          id: "junior-day-3",
          title: "إعداد Moodboard",
          url: "https://www.adobe.com/creativecloud/design/discover/mood-board.html",
          note: "ينظم الصور والألوان والخطوط والعناصر البصرية في Moodboard يوضح الاتجاه الإبداعي المقترح قبل البدء في تنفيذ التصميم النهائي.",
        },
        {
          id: "junior-day-4",
          title: "تنفيذ Social Media Designs",
          url: "https://www.canva.com/",
          note: "ينفذ منشورات وقصصًا إعلانية وفق الهوية البصرية المعتمدة، ويطبق المقاسات المطلوبة ويحافظ على اتساق الألوان والخطوط وتوزيع العناصر.",
        },
        {
          id: "junior-day-5",
          title: "تعديل الصور وتجهيزها",
          url: "https://www.adobe.com/learn/photoshop",
          note: "يستخدم Photoshop في قص الصور وإزالة الخلفيات وتصحيح الألوان والإضاءة وتجهيز صور المنتجات للاستخدام في الإعلانات والتصميمات.",
        },
        {
          id: "junior-day-6",
          title: "تنفيذ تعديلات التصميم",
          url: "https://www.figma.com/best-practices/",
          note: "يستقبل Feedback من Senior Designer أو Art Director، ويفهم الملاحظات ثم ينفذ التعديلات المطلوبة مع الاحتفاظ بنسخة سابقة للرجوع إليها.",
        },
        {
          id: "junior-day-7",
          title: "إعداد Design Variations",
          url: "https://www.adobe.com/learn/illustrator",
          note: "ينشئ أكثر من Version للتصميم نفسه من حيث توزيع العناصر أو الصور أو الألوان، ثم يعرض البدائل على المسؤول لمراجعتها واختيار الأنسب.",
        },
        {
          id: "junior-day-8",
          title: "تطبيق الهوية البصرية",
          url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
          note: "يستخدم Brand Guidelines لتطبيق الشعار والألوان والخطوط والعناصر المعتمدة على التصميم، ويتأكد من عدم الخروج عن هوية العلامة.",
        },
        {
          id: "junior-day-9",
          title: "تجهيز ملفات الطباعة",
          url: "https://helpx.adobe.com/illustrator/using/printing.html",
          note: "يساعد في ضبط مقاسات المطبوعات والـ Bleed والهوامش وColor Mode، ويجهز ملفات PDF وفق تعليمات Senior Designer أو المطبعة.",
        },
        {
          id: "junior-day-10",
          title: "تنظيم ملفات المشروع",
          url: "https://helpx.adobe.com/illustrator/using/packaging-files.html",
          note: "يرتب Source Files والصور والخطوط والنسخ النهائية داخل مجلدات واضحة، ويستخدم أسماء ملفات تساعد الفريق على الوصول إلى الأصول بسهولة.",
        },
        {
          id: "junior-day-11",
          title: "المشاركة في Design Review",
          url: "https://www.figma.com/best-practices/",
          note: "يعرض تصميماته على الفريق ويستمع إلى الملاحظات المتعلقة بالتكوين والوضوح والهوية، ويسجل التعديلات المطلوبة قبل اعتماد التصميم.",
        },
        {
          id: "junior-day-12",
          title: "إعداد Mockups",
          url: "https://www.adobe.com/learn/photoshop",
          note: "يضع التصميمات على تطبيقات واقعية مثل العبوات والبطاقات واللافتات باستخدام Mockups، لمساعدة الفريق والعميل على تصور النتيجة النهائية.",
        },
        {
          id: "junior-day-13",
          title: "تصدير وتسليم Design Assets",
          url: "https://helpx.adobe.com/illustrator/using/asset-export.html",
          note: "يصدر التصميمات بصيغ PNG وJPG وPDF وSVG حسب الاستخدام، ويراجع الأبعاد والخلفيات وجودة الملفات قبل تسليمها للفريق.",
        },
        {
          id: "junior-day-14",
          title: "مراجعة المهام وتحديث التقدم",
          url: "https://support.atlassian.com/trello/",
          note: "يراجع المهام المنجزة والمتبقية على أداة إدارة المشاريع مثل Trello أو Asana أو Jira، ويبلغ المسؤول عن أي تأخير أو عائق يواجهه.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "مراجعة Design Brief وتحديد الاتجاه الإبداعي",
          url: "https://www.adobe.com/creativecloud/design/discover/design-brief.html",
          note: "يراجع متطلبات المشروع مع العميل أو Account Manager أو Marketing Team، ويحدد الرسالة الأساسية والجمهور والـ Deliverables والقيود، ثم يضع Creative Direction مناسبًا.",
        },
        {
          id: "senior-day-2",
          title: "تطوير Creative Concepts",
          url: "https://www.behance.net/search/projects/creative%20direction",
          note: "يبتكر عدة اتجاهات بصرية للمشروع، ويحدد الفكرة الإبداعية والتكوين والألوان والخطوط والصور، ثم يختار الاتجاه الأكثر ارتباطًا بالهدف التجاري والهوية.",
        },
        {
          id: "senior-day-3",
          title: "إدارة Brand Identity Project",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يقود تطوير الهوية البصرية من Logo System وTypography وColor Palette إلى Brand Applications وBrand Guidelines، ويتأكد من قابلية تطبيق الهوية عبر نقاط التواصل المختلفة.",
        },
        {
          id: "senior-day-4",
          title: "مراجعة أعمال فريق التصميم",
          url: "https://www.figma.com/best-practices/",
          note: "يراجع تصميمات Junior Designers وMid-Level Designers، ويقدم ملاحظات دقيقة حول Visual Hierarchy وComposition وTypography وجودة التنفيذ ومدى الالتزام بالـ Brief.",
        },
        {
          id: "senior-day-5",
          title: "قيادة Design Review Meeting",
          url: "https://www.figma.com/best-practices/",
          note: "يعرض الاتجاهات والتصميمات على Art Director أو Creative Director أو العميل، ويوضح أسباب الاختيارات البصرية، ويجمع الملاحظات ويحسم النقاط التي تحتاج قرارًا.",
        },
        {
          id: "senior-day-6",
          title: "تطوير Campaign Key Visual",
          url: "https://www.adobe.com/creativecloud/design/discover/advertising-design.html",
          note: "يحدد العنصر البصري الرئيسي للحملة ويشرف على تطويره، ثم يضمن إمكانية تحويله إلى تصميمات متعددة للسوشيال ميديا والمطبوعات والإعلانات الخارجية.",
        },
        {
          id: "senior-day-7",
          title: "حل مشكلات الهوية البصرية",
          url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
          note: "يتعامل مع حالات عدم اتساق التصميمات بين الفرق أو القنوات، ويراجع Brand Guidelines ويحدد التعديلات اللازمة للحفاظ على شخصية العلامة.",
        },
        {
          id: "senior-day-8",
          title: "التنسيق مع Marketing وContent Teams",
          url: "https://www.atlassian.com/team-playbook",
          note: "يتواصل مع فريق التسويق والمحتوى لفهم الرسائل والحملات القادمة، ويحول المتطلبات التسويقية إلى حلول بصرية قابلة للتنفيذ ومتوافقة مع استراتيجية العلامة.",
        },
        {
          id: "senior-day-9",
          title: "إدارة مشاريع Packaging وPrint",
          url: "https://helpx.adobe.com/illustrator/using/printing.html",
          note: "يراجع تصميمات العبوات والمطبوعات والأبعاد الفنية والخامات وملفات الإنتاج، ويتواصل مع الموردين أو المطابع لمعالجة أي مشكلات قبل اعتماد الإنتاج.",
        },
        {
          id: "senior-day-10",
          title: "تقييم جودة المخرجات النهائية",
          url: "https://helpx.adobe.com/acrobat/using/print-production-tools-acrobat-pro.html",
          note: "يفحص الملفات قبل التسليم من حيث الدقة والألوان والخطوط والهوامش والتراخيص والتوافق مع الاستخدام النهائي، ويتأكد من عدم وجود أخطاء تؤثر على الإنتاج أو العرض.",
        },
        {
          id: "senior-day-11",
          title: "إدارة الأولويات وتوزيع المهام",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يراجع Workload الفريق والمواعيد النهائية، ويوزع المهام حسب مهارات المصممين وتعقيد المشروع، ويتدخل عند وجود تعارض في الأولويات أو ضغط في التسليم.",
        },
        {
          id: "senior-day-12",
          title: "تطوير Design Workflow",
          url: "https://www.atlassian.com/team-playbook",
          note: "يحسن طريقة استلام الـ Briefs ومراجعة التصميمات وإدارة الملفات والتسليم، ويضع Templates وChecklists تقلل الأخطاء وتسرع تنفيذ المشاريع.",
        },
        {
          id: "senior-day-13",
          title: "تقديم Creative Presentation للعميل",
          url: "https://www.behance.net/",
          note: "يجهز عرضًا يشرح المشكلة والاتجاه الإبداعي والمراجع والتصميمات والتطبيقات المقترحة، ويدافع عن القرارات التصميمية بناءً على أهداف المشروع وليس الذوق الشخصي.",
        },
        {
          id: "senior-day-14",
          title: "إدارة Feedback والتعديلات",
          url: "https://www.figma.com/best-practices/",
          note: "يجمع ملاحظات أصحاب المصلحة ويحدد المتعارض منها، ثم يحولها إلى قرارات تصميمية واضحة، ويدير نطاق التعديلات حتى لا يتحول المشروع إلى تغييرات غير محدودة.",
        },
        {
          id: "senior-day-15",
          title: "متابعة اتجاهات التصميم والسوق",
          url: "https://www.behance.net/",
          note: "يراقب اتجاهات Graphic Design وBranding وTypography وAdvertising، ويحلل أعمال المنافسين والمراجع الحديثة لتطوير المستوى الإبداعي للفريق دون تقليد مباشر.",
        },
        {
          id: "senior-day-16",
          title: "تطوير مهارات المصممين",
          url: "https://www.adobe.com/learn",
          note: "يعقد جلسات Mentoring مع أعضاء الفريق، ويحدد نقاط القوة ومجالات التحسين، ويقدم توجيهًا عمليًا في التصميم والتفكير الإبداعي وإدارة الملفات والتعامل مع الملاحظات.",
        },
        {
          id: "senior-day-17",
          title: "تقييم أداء التصميمات الإعلانية",
          url: "https://www.facebook.com/business/learn",
          note: "يتعاون مع Marketing Team لمراجعة أداء الـ Creative Assets، ويفحص نتائج الحملات عند توفر البيانات، ويقترح تحسينات بصرية على الرسالة والتكوين والنسخ الإعلانية.",
        },
        {
          id: "senior-day-18",
          title: "اعتماد وتسليم المشروع النهائي",
          url: "https://helpx.adobe.com/illustrator/using/packaging-files.html",
          note: "يراجع جميع المخرجات ويعتمد النسخ النهائية، ويتأكد من اكتمال Source Files وExported Assets وBrand Guidelines وMockups، ثم يسلم المشروع للعميل أو الفرق المسؤولة عن النشر والإنتاج.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Design Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي في البحث عن المراجع البصرية وتحليل المنافسين وفهم اتجاهات التصميم وتجميع الأفكار قبل بدء التنفيذ.",
          days: [
            {
              id: "ai-research-1",
              title: "AI Design Brief Analysis",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل Design Brief واستخراج الهدف والجمهور المستهدف والرسالة الأساسية ونوع التصميم والمقاسات والقيود الفنية. يطلب من الأداة تحديد المعلومات الناقصة والأسئلة التي يجب توجيهها للعميل قبل البدء، ثم يراجع المصمم النتائج ويعتمدها.",
            },
            {
              id: "ai-research-2",
              title: "AI Visual Reference Research",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن اتجاهات التصميم الحالية وأمثلة الحملات الإعلانية والـ Visual Styles المناسبة للمجال، ويستعين بـ Midjourney لاستكشاف أفكار بصرية ومراجع إبداعية. يراجع المصمم المصادر ويختار المراجع المرتبطة بالـ Brief بدل الاعتماد على الصور المولدة وحدها.",
            },
            {
              id: "ai-research-3",
              title: "AI Competitor Design Analysis",
              url: "https://chatgpt.com/",
              note: "يجمع تصميمات المنافسين وإعلاناتهم ويستخدم ChatGPT أو Claude لتحليل أسلوب الألوان والخطوط والتكوين والرسائل البصرية وتكرار العناصر. يستخرج المصمم الفرص التي يمكن أن تميز التصميم الجديد دون تقليد هوية المنافسين.",
            },
            {
              id: "ai-research-4",
              title: "AI Moodboard Exploration",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney أو Adobe Firefly لتوليد صور استكشافية توضح اتجاهات بصرية مختلفة، مثل Minimal أو Editorial أو Futuristic أو Retro. يجمع المصمم النتائج في Moodboard ويقارن بينها قبل اختيار Creative Direction المناسب.",
            },
            {
              id: "ai-research-5",
              title: "AI Typography and Color Research",
              url: "https://fonts.google.com/",
              note: "يستعين بـ ChatGPT أو Claude في اقتراح مجموعات خطوط وألوان تتناسب مع طبيعة العلامة والجمهور، ثم يبحث عن الخطوط الفعلية من Google Fonts أو Adobe Fonts ويفحص دعم اللغة العربية واللاتينية ووضوح القراءة قبل اعتمادها.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Design Analysis",
          description:
            "استخدام الذكاء الاصطناعي لتحليل التصميمات ومراجعة التكوين البصري والهوية والألوان والخطوط واكتشاف المشكلات قبل اعتماد العمل.",
          days: [
            {
              id: "ai-analysis-1",
              title: "AI Design Composition Review",
              url: "https://chatgpt.com/",
              note: "يرفع المصمم نسخة من التصميم إلى ChatGPT أو Claude ويطلب مراجعة Visual Hierarchy وComposition وتوزيع العناصر ومساحات الفراغ ووضوح الرسالة. يستخدم الملاحظات كوجهة نظر إضافية، ثم يقرر بنفسه التعديلات المناسبة.",
            },
            {
              id: "ai-analysis-2",
              title: "AI Color and Contrast Analysis",
              url: "https://www.adobe.com/products/color.html",
              note: "يستخدم Adobe Color وأدوات فحص التباين لمراجعة تناسق الألوان ووضوح النصوص فوق الخلفيات، ويمكنه الاستعانة بالذكاء الاصطناعي لاقتراح Color Variations. يتحقق المصمم من التباين وإمكانية القراءة قبل اعتماد الألوان.",
            },
            {
              id: "ai-analysis-3",
              title: "AI Typography Review",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لمراجعة التدرج الطباعي وأحجام العناوين والنصوص وطول المحتوى ووضوح الرسالة، ويقارن بين الخطوط والأوزان المقترحة. يراجع المصمم النتيجة داخل التصميم الفعلي، خصوصًا في التصميمات العربية التي تحتاج ضبط اتجاه الكتابة والمسافات.",
            },
            {
              id: "ai-analysis-4",
              title: "AI Brand Consistency Check",
              url: "https://www.frontify.com/",
              note: "يستخدم أدوات إدارة الهوية مثل Frontify لمراجعة الأصول المعتمدة، ويستعين بالذكاء الاصطناعي في مقارنة التصميمات بالـ Brand Guidelines عند توفر إمكانيات التحليل المناسبة. يتحقق المصمم من استخدام الشعار والألوان والخطوط والصور والعناصر البصرية بشكل متسق.",
            },
            {
              id: "ai-analysis-5",
              title: "AI Design Feedback Analysis",
              url: "https://www.notion.com/product/ai",
              note: "يجمع Feedback من العميل أو Art Director داخل Notion AI أو ChatGPT، ويطلب تصنيف الملاحظات إلى مشكلات في التكوين أو الألوان أو المحتوى أو الهوية أو المقاسات. يحول المصمم الملاحظات إلى قائمة تعديلات واضحة، ويحدد النقاط المتعارضة التي تحتاج قرارًا بشريًا.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Design Production",
          description:
            "استخدام أدوات التصميم التوليدي والمساعدات الذكية في إنشاء العناصر البصرية وتعديل الصور وتجهيز Variations وتسريع تنفيذ التصميمات.",
          days: [
            {
              id: "ai-production-1",
              title: "AI Image Generation",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney أو Adobe Firefly لتوليد صور إعلانية وخلفيات وعناصر بصرية بناءً على Prompts محددة تشمل الموضوع والإضاءة والتكوين وزاوية التصوير والـ Visual Style. يختار المصمم النتائج المناسبة ويعدلها داخل Photoshop بدل استخدام الصورة المولدة دون مراجعة.",
            },
            {
              id: "ai-production-2",
              title: "AI Photo Editing and Background Generation",
              url: "https://www.adobe.com/products/photoshop/generative-fill.html",
              note: "يستخدم Photoshop Generative Fill وGenerative Expand لإزالة عناصر غير مرغوبة وتوسيع الصور وإنشاء أجزاء إضافية من الخلفية وتعديل المشهد. يراجع المصمم الحواف والإضاءة والظلال والتفاصيل حتى لا تظهر آثار غير طبيعية في الصورة النهائية.",
            },
            {
              id: "ai-production-3",
              title: "AI Object and Background Removal",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم أدوات مثل Photoshop وAdobe Express لإزالة الخلفيات وتحديد العناصر وعزل المنتجات والأشخاص، ثم يضبط الحواف والظلال والانعكاسات يدويًا عند الحاجة لتجهيز الصور للإعلانات والـ Compositing.",
            },
            {
              id: "ai-production-4",
              title: "AI Design Variations",
              url: "https://www.canva.com/magic/",
              note: "يستخدم Canva Magic Studio أو Adobe Express لتجربة بدائل متعددة للتصميم من حيث التكوين والألوان والصور والنصوص والمقاسات. يراجع المصمم كل Version ويختار البديل الذي يحقق الهدف الإعلاني ويحافظ على الهوية البصرية.",
            },
            {
              id: "ai-production-5",
              title: "AI Generative Vector Exploration",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم أدوات مثل Text to Vector Graphic داخل Adobe Illustrator لاستكشاف أفكار لعناصر ورسومات Vector أولية، ثم ينظف المسارات ويضبط الأشكال والألوان والتفاصيل يدويًا حتى تصبح مناسبة للاستخدام في التصميم النهائي.",
            },
            {
              id: "ai-production-6",
              title: "AI Social Media Adaptation",
              url: "https://www.adobe.com/express/",
              note: "يستخدم Adobe Express أو Canva لتكييف التصميمات مع مقاسات مختلفة مثل Instagram Posts وStories وFacebook Ads وLinkedIn Graphics. يراجع المصمم توزيع العناصر بعد تغيير المقاس، لأن إعادة التحجيم التلقائية لا تضمن الحفاظ على التكوين والـ Visual Hierarchy.",
            },
            {
              id: "ai-production-7",
              title: "AI Presentation and Mockup Preparation",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم Photoshop مع أدوات Generative AI لتجهيز مشاهد وبيئات عرض للتصميمات، ويضع الـ Artwork على Mockups للعبوات والملصقات واللافتات والمواد الدعائية. يتأكد المصمم من أن المنظور والإضاءة والـ Perspective لا تغير شكل التصميم الأصلي.",
            },
          ],
        },

        automation: {
          title: "AI Design Workflow Automation",
          description:
            "استخدام أدوات الأتمتة والذكاء الاصطناعي لتنظيم ملفات التصميم وإدارة الطلبات وتوليد نسخ متعددة وتجهيز الأصول وتسليمها.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automated Design Brief Processing",
              url: "https://n8n.io/",
              note: "يبني Workflow باستخدام n8n يستقبل Design Requests من Forms أو Project Management Tools، ثم يستخدم OpenAI API أو Claude API لاستخراج نوع التصميم والمقاسات والموعد النهائي والأصول المطلوبة. يرسل ملخصًا للمصمم لإنشاء المهمة ومراجعة البيانات قبل بدء التنفيذ.",
            },
            {
              id: "ai-automation-2",
              title: "Automated Design Asset Organization",
              url: "https://n8n.io/",
              note: "يستخدم n8n مع Google Drive أو Dropbox لتنظيم ملفات المشاريع تلقائيًا حسب العميل والحملة ونوع التصميم، ويستعين بنموذج AI لتصنيف أسماء الملفات أو اقتراح Tags ووصف للأصول. يراجع المصمم التصنيف قبل نقل الملفات أو حذف أي نسخة.",
            },
            {
              id: "ai-automation-3",
              title: "Automated Design Export",
              url: "https://helpx.adobe.com/illustrator/using/automation-actions-scripts.html",
              note: "يستخدم Illustrator Actions وScripts أو Photoshop Actions لتصدير مجموعات من التصميمات بمقاسات وصيغ مختلفة، ويمكنه استخدام Scripts مخصصة لتسمية الملفات وتجهيز نسخ متعددة. يساعد AI في كتابة أو تعديل السكربتات، لكن المصمم يختبر النتائج ويتأكد من سلامة الأبعاد والجودة.",
            },
            {
              id: "ai-automation-4",
              title: "Automated Design Task Tracking",
              url: "https://www.notion.com/product/ai",
              note: "يربط Notion أو Trello أو Asana مع n8n لتحديث حالة التصميمات وإرسال تنبيهات عند اقتراب مواعيد التسليم، ويستخدم AI لتلخيص Feedback والاجتماعات وتحويلها إلى Tasks قابلة للمتابعة.",
            },
            {
              id: "ai-automation-5",
              title: "Automated Creative Asset Delivery",
              url: "https://n8n.io/",
              note: "ينشئ Workflow يراجع وجود الملفات المطلوبة مثل Source Files وPNG وJPG وPDF وSVG، ثم ينظمها في مجلد التسليم ويرسل إشعارًا للفريق. يمكن إضافة AI لتلخيص محتويات التسليم أو كتابة وصف للأصول، مع ضرورة فحص الملفات فعليًا قبل إرسالها للعميل.",
            },
          ],
        },

        appBuilder: {
          title: "AI Graphic Design Builders",
          description:
            "استخدام منصات التصميم المدعومة بالذكاء الاصطناعي لبناء تصميمات وحملات ومحتوى بصري بسرعة، مع إمكانية تعديل النتائج وتخصيصها وفق متطلبات المشروع.",
          days: [
            {
              id: "ai-appbuilder-1",
              title: "Build Designs with Canva Magic Studio",
              url: "https://www.canva.com/magic/",
              note: "يستخدم Canva Magic Studio لإنشاء تصميمات أولية من وصف نصي، وتوليد الصور والنصوص وتعديل العناصر وتوسيع التصميمات إلى مقاسات مختلفة. يناسب إنتاج Social Media Graphics وPresentations وMarketing Materials، ويحتاج المصمم إلى مراجعة النتائج وضبطها قبل التسليم.",
            },
            {
              id: "ai-appbuilder-2",
              title: "Build Marketing Designs with Adobe Express",
              url: "https://www.adobe.com/express/",
              note: "يستخدم Adobe Express مع Firefly لإنشاء منشورات وإعلانات ومواد تسويقية من Templates أو Prompts، وتعديل الصور وتوليد Variations وتطبيق Brand Kits. يراجع المصمم تناسق المخرجات مع الهوية البصرية ومتطلبات كل منصة.",
            },
            {
              id: "ai-appbuilder-3",
              title: "Build Visual Assets with Adobe Firefly",
              url: "https://firefly.adobe.com/",
              note: "يستخدم Adobe Firefly لتوليد صور وخلفيات وعناصر بصرية باستخدام Text to Image وGenerative Fill وميزات التوليد المتاحة في المنصة. يختار المصمم المخرجات المناسبة ويكمل معالجتها داخل Photoshop أو Illustrator حسب نوع الأصل المطلوب.",
            },
            {
              id: "ai-appbuilder-4",
              title: "Build Graphic Designs with Kittl AI",
              url: "https://www.kittl.com/",
              note: "يستخدم Kittl لإنشاء تصميمات Typography وPosters وMerchandise وIllustrations، ويستفيد من أدوات AI في توليد الصور والعناصر النصية والرسومات. يضبط المصمم التكوين والخطوط والـ Vector Elements قبل تجهيز التصميم للطباعة أو النشر.",
            },
            {
              id: "ai-appbuilder-5",
              title: "Build Brand and Social Designs with Microsoft Designer",
              url: "https://designer.microsoft.com/",
              note: "يستخدم Microsoft Designer لتوليد تصميمات وصور من أوصاف نصية وإنشاء محتوى بصري سريع للسوشيال ميديا والمواد التسويقية. يراجع المصمم دقة النصوص وتناسق الألوان وملاءمة التصميم للـ Brand Guidelines قبل استخدامه.",
            },
            {
              id: "ai-appbuilder-6",
              title: "Build Reusable Design Templates",
              url: "https://www.figma.com/ai/",
              note: "يستخدم Figma مع ميزات AI المتاحة لتسريع إنشاء Layouts ومحتوى أولي وتنظيم Components وDesign Systems. يضبط المصمم الـ Auto Layout والـ Components والـ Variables يدويًا حتى تصبح الملفات قابلة لإعادة الاستخدام والتعديل بواسطة الفريق.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Design Agent",
          description:
            "توظيف AI Agent لديه صلاحية الوصول إلى ملفات المشروع وأدوات التصميم والـ APIs لتنفيذ سلسلة من المهام، مثل تحليل الأصول وإنشاء Variations وتنظيم الملفات وكتابة Scripts، مع مراجعة المصمم للنتائج الإبداعية.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "AI Agent Design Project Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يستخدم Claude Code أو Cursor Agent للوصول إلى ملفات المشروع والـ Design Assets المسموح بها، وتحليل هيكل المجلدات وأسماء الملفات والمقاسات والصيغ، ثم إنشاء تقرير يوضح الأصول الموجودة والملفات الناقصة والنسخ المكررة. يراجع المصمم التقرير قبل أي تعديل على الملفات.",
            },
            {
              id: "ai-agent-single-2",
              title: "AI Agent Design Script Generation",
              url: "https://www.cursor.com/",
              note: "يطلب من Cursor Agent أو Claude Code كتابة Scripts باستخدام Photoshop UXP أو Illustrator Scripting لتنفيذ مهام متكررة مثل تغيير المقاسات وتسمية الملفات وتصدير Variations وتجهيز Artboards. يشغل المصمم السكربت على نسخة تجريبية ويتحقق من النتائج قبل تطبيقه على المشروع بالكامل.",
            },
            {
              id: "ai-agent-single-3",
              title: "AI Agent Batch Asset Production",
              url: "https://www.anthropic.com/claude-code",
              note: "يكلف الـ Agent بتنفيذ Workflow لإنتاج نسخ متعددة من Design Assets، مثل تجهيز مجموعة Social Media Sizes أو تصدير صور المنتجات بأسماء محددة. يعتمد التنفيذ على اتصال فعلي بأدوات التصميم أو Scripts أو APIs، ويظل المصمم مسؤولًا عن مراجعة التكوين وجودة كل نسخة.",
            },
            {
              id: "ai-agent-single-4",
              title: "AI Agent Brand Asset Audit",
              url: "https://www.cursor.com/",
              note: "يستخدم Agent لفحص مجلدات الهوية البصرية ومقارنة أسماء الملفات وإصدارات الشعارات والخطوط والألوان مع بيانات Brand Guidelines المتاحة. ينتج قائمة بالأصول غير المكتملة أو التي تحتاج مراجعة، ولا يعتمد تغيير الهوية أو استبدال الملفات تلقائيًا دون موافقة المصمم.",
            },
            {
              id: "ai-agent-single-5",
              title: "AI Agent Design Quality Checks",
              url: "https://www.anthropic.com/claude-code",
              note: "يجهز Agent Scripts لفحص خصائص الملفات مثل الأبعاد والصيغ ودقة الصور ووجود الملفات المطلوبة قبل التسليم، ويمكنه إعداد تقرير عن العناصر التي تحتاج مراجعة. الفحص البرمجي لا يثبت جودة التصميم بصريًا، لذلك يراجع المصمم الألوان والتكوين والخطوط والتفاصيل بنفسه.",
            },
            {
              id: "ai-agent-single-6",
              title: "AI Agent Delivery Preparation",
              url: "https://www.cursor.com/",
              note: "يكلف الـ Agent بتنظيم مجلدات التسليم وإنشاء أسماء موحدة للملفات وتجهيز قائمة بالمخرجات المطلوبة وكتابة Documentation مختصرة للمشروع. ينفذ المصمم المراجعة النهائية ويتأكد من وجود Source Files وExported Assets والخطوط والأصول المرخصة قبل التسليم.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Graphic Design Team",
          description:
            "بناء فريق من AI Agents يتعاون في مراحل مشروع Graphic Design؛ يبدأ بالبحث وفهم الـ Brief، ثم تحليل الاتجاهات، وبعدها تجهيز الأصول والملفات، وأخيرًا مراجعة اكتمال المخرجات. يتولى المصمم اعتماد الاتجاه الإبداعي والقرارات البصرية النهائية.",
          agents: {
            researchAgent: {
              title: "Design Research Agent",
              description:
                "مسؤول عن البحث وجمع المعلومات والمراجع البصرية وتحليل المنافسين واتجاهات التصميم.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collect Design Brief Information",
                  url: "https://www.perplexity.ai/",
                  note: "يستقبل الـ Brief ويستخدم نموذج AI مثل Claude أو OpenAI API لاستخراج الهدف والجمهور ونوع التصميم والمقاسات والرسالة الأساسية. يحدد المعلومات الناقصة ويجهز قائمة أسئلة للمصمم أو العميل قبل بدء العمل.",
                },
                {
                  id: "multi-research-2",
                  title: "Search Visual References",
                  url: "https://www.behance.net/",
                  note: "يبحث عن مراجع بصرية من مصادر مثل Behance ومواقع التصميم، ويجمع روابط وأمثلة مرتبطة بالمجال والـ Visual Style المطلوب. يرفق وصفًا لكل مرجع يوضح سبب ارتباطه بالمشروع بدل تقديم مجموعة صور غير منظمة.",
                },
                {
                  id: "multi-research-3",
                  title: "Generate Visual Direction Ideas",
                  url: "https://www.midjourney.com/",
                  note: "يجهز Prompts مناسبة لتوليد اتجاهات بصرية استكشافية باستخدام Midjourney أو Adobe Firefly، ويقسم الأفكار إلى Styles مختلفة مثل Minimal وEditorial وBold وCorporate. يعرض النتائج على المصمم ليختار الاتجاه المعتمد.",
                },
              ],
            },

            analysisAgent: {
              title: "Design Analysis Agent",
              description:
                "مسؤول عن تحليل الـ Brief والمراجع والهوية البصرية وتحويلها إلى متطلبات تصميم واضحة وقابلة للتنفيذ.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Design Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحلل الـ Brief والمعلومات التي جمعها Research Agent، ويحولها إلى قائمة متطلبات تشمل الرسالة والأولوية البصرية والعناصر الإلزامية والمقاسات والاستخدامات النهائية. يحدد أي تعارض بين المتطلبات ويرفعه إلى Supervisor Agent.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Brand Guidelines",
                  url: "https://www.frontify.com/",
                  note: "يفحص بيانات الهوية المتاحة مثل الشعار والألوان والخطوط والـ Brand Assets، ويقارنها بمتطلبات المشروع. يحدد العناصر المسموح باستخدامها وأي قيود يجب مراعاتها أثناء التنفيذ.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Prepare Design Production Plan",
                  url: "https://www.notion.com/product/ai",
                  note: "يحول نتائج البحث والتحليل إلى خطة إنتاج تشمل أنواع التصميمات وعدد النسخ والمقاسات والأصول المطلوبة والأدوات المناسبة ومراحل المراجعة. يرسل الخطة إلى Execution Agent بعد اعتماد Supervisor Agent لها.",
                },
              ],
            },

            executionAgent: {
              title: "Design Execution Agent",
              description:
                "مسؤول عن تنفيذ المهام القابلة للأتمتة وتجهيز الملفات والـ Design Assets باستخدام أدوات التصميم والـ APIs والـ Scripts.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate Design Assets",
                  url: "https://firefly.adobe.com/",
                  note: "يستخدم Adobe Firefly أو Midjourney لتوليد صور وخلفيات وعناصر بصرية بناءً على الاتجاه المعتمد، ويجهز النتائج في مجلدات منفصلة مع تسجيل وصف كل أصل. لا يقرر الـ Agent وحده اعتماد التصميم أو تغيير Creative Direction.",
                },
                {
                  id: "multi-execution-2",
                  title: "Create Design Variations",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "ينفذ Scripts أو Actions متصلة بأدوات التصميم لإنشاء نسخ متعددة من التصميم، مثل تغيير المقاسات أو استبدال الصور أو تجهيز نسخ مختلفة من العناصر. يلتزم بالـ Layout والقواعد التي حددها المصمم، ثم يجهز النتائج للمراجعة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Prepare Exported Assets",
                  url: "https://helpx.adobe.com/illustrator/using/asset-export.html",
                  note: "يستخدم Scripts لتصدير الملفات بالصيغ والأبعاد المطلوبة، وتنظيمها داخل مجلدات حسب الاستخدام مثل Social Media وPrint وWeb. يفحص خصائص الملفات ويجهز تقريرًا بالملفات التي لم يتم تصديرها أو التي تحتاج مراجعة.",
                },
                {
                  id: "multi-execution-4",
                  title: "Organize Project Files",
                  url: "https://n8n.io/",
                  note: "ينفذ Workflow باستخدام n8n أو Scripts لتنظيم Source Files والصور والنسخ النهائية، وتطبيق Naming Convention موحد وتحديث حالة التسليم. لا يحذف الملفات الأصلية أو يستبدل النسخ المعتمدة دون موافقة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Design Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل بقية الـ Agents ومراجعة اكتمال المتطلبات وتوافق المخرجات مع الخطة، ثم تجهيز تقرير للمصمم قبل الاعتماد النهائي.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Design Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المهام بين Research Agent وAnalysis Agent وExecution Agent، ويتأكد من أن كل Agent يستلم البيانات المطلوبة من المرحلة السابقة. يتعامل مع المهام الناقصة أو المتعارضة ويعيدها للمرحلة المناسبة بدل تمريرها مباشرة إلى التنفيذ.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review Design Deliverables",
                  url: "https://chatgpt.com/",
                  note: "يجمع تقارير التنفيذ وخصائص الملفات ويقارنها بالـ Brief وخطة الإنتاج، ويتأكد من اكتمال المقاسات والصيغ والأصول المطلوبة. يمكنه استخدام Vision Models لمراجعة بصرية أولية، لكن لا يعتبر تقييمه بديلًا عن مراجعة المصمم.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Detect Missing Design Assets",
                  url: "https://www.langchain.com/langgraph",
                  note: "يقارن قائمة المخرجات المطلوبة بالملفات التي جهزها Execution Agent، ويحدد العناصر الناقصة أو الملفات ذات الأسماء أو الصيغ غير المطابقة. يعيد المهام غير المكتملة إلى Execution Agent ويطلب إعادة الفحص عند الحاجة.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final Design Handoff Report",
                  url: "https://www.notion.com/product/ai",
                  note: "ينشئ تقرير تسليم يشمل التصميمات النهائية والـ Source Files والـ Exported Assets والمقاسات والصيغ والملاحظات المفتوحة. يقدمه للمصمم المسؤول حتى يراجع الجودة البصرية والتوافق مع الهوية ويعتمد التسليم النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Graphic Designer
     * ----------------------------------------------------- */

    skills: [
      "Graphic Design",
      "Visual Communication",
      "Visual Storytelling",
      "Creative Thinking",
      "Concept Development",
      "Creative Direction",
      "Design Thinking",
      "Visual Research",
      "Moodboard Creation",
      "Design Brief Analysis",
      "Brand Identity Design",
      "Logo Design",
      "Brand Guidelines",
      "Visual Identity Systems",
      "Brand Applications",
      "Typography",
      "Arabic Typography",
      "Font Pairing",
      "Color Theory",
      "Color Psychology",
      "Color Management",
      "Visual Hierarchy",
      "Composition",
      "Layout Design",
      "Grid Systems",
      "Negative Space",
      "Contrast and Balance",
      "Shape and Form",
      "Design Principles",
      "Editorial Design",
      "Print Design",
      "Advertising Design",
      "Social Media Design",
      "Digital Marketing Creatives",
      "Campaign Key Visual Design",
      "Poster Design",
      "Brochure Design",
      "Flyer Design",
      "Business Stationery Design",
      "Packaging Design",
      "Label Design",
      "Billboard Design",
      "Infographic Design",
      "Presentation Design",
      "Catalog Design",
      "Magazine Layout Design",
      "Book Cover Design",
      "Menu Design",
      "Vector Illustration",
      "Digital Illustration",
      "Icon Design",
      "Pattern Design",
      "Photo Editing",
      "Photo Retouching",
      "Photo Manipulation",
      "Image Compositing",
      "Background Removal",
      "Image Color Correction",
      "Mockup Creation",
      "Prepress Preparation",
      "Print Production",
      "Print Specifications",
      "CMYK and RGB Color Modes",
      "Bleed and Crop Marks",
      "Image Resolution Management",
      "PDF Export and Preflight",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Adobe Lightroom",
      "Adobe After Effects",
      "Affinity",
      "CorelDRAW",
      "Canva",
      "Figma",
      "Procreate",
      "Krita",
      "Blender",
      "Font Management",
      "Asset Management",
      "Design File Organization",
      "File Naming Conventions",
      "Creative Presentation",
      "Portfolio Development",
      "Design Critique",
      "Feedback Implementation",
      "Client Communication",
      "Creative Brief Development",
      "Project Management",
      "Time Management",
      "Attention to Detail",
      "Problem Solving",
      "Visual Consistency",
      "Cross-Functional Collaboration",
      "Commercial Design Awareness",
      "Copyright and Licensing Awareness",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Graphic Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / التصميم الجرافيكي",
      level: "التخصص المهني",
      title: "Graphic Designer",
      arabicTitle: "مصمم جرافيك",
      intro:
        "مسؤول عن تحويل الأفكار والرسائل إلى تصميمات بصرية واضحة وجذابة تخدم أهداف العلامات التجارية والتسويق والتواصل، من خلال استخدام الألوان والخطوط والصور والتكوين والعناصر الرسومية لإنتاج محتوى بصري رقمي ومطبوع.",

      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ماذا يفعل Graphic Designer؟",
      roleSummaryText:
        "يعمل Graphic Designer على تصميم المواد البصرية التي تساعد الشركات والعلامات التجارية على إيصال رسائلها للجمهور. يحول الـ Design Brief إلى Concept بصري، ثم ينفذ التصميمات باستخدام برامج التصميم، مع مراعاة الهوية البصرية والجمهور المستهدف وطبيعة الاستخدام، سواء كان رقميًا أو مطبوعًا.",

      focus: "المسؤوليات الأساسية",
      focusItems: [
        "فهم Design Brief وأهداف المشروع والجمهور المستهدف والرسالة المطلوبة.",
        "البحث عن Visual References وتحليل المنافسين والاتجاهات البصرية المناسبة.",
        "تطوير Creative Concepts وMoodboards والاتجاهات التصميمية.",
        "تصميم الشعارات والهويات البصرية وتطبيقات العلامة التجارية.",
        "إنشاء التصميمات الإعلانية والتسويقية للمنصات الرقمية والمطبوعات.",
        "استخدام Typography وColor Theory وVisual Hierarchy لبناء تصميم واضح ومتوازن.",
        "معالجة الصور وإنشاء الرسوم التوضيحية والعناصر البصرية عند الحاجة.",
        "تصميم Packaging وBrochures وPosters وCatalogs وغيرها من المطبوعات.",
        "تجهيز التصميمات وفق المقاسات والصيغ والمواصفات الفنية المطلوبة.",
        "استقبال Feedback وتنفيذ التعديلات مع الحفاظ على الهدف الإبداعي للمشروع.",
        "تنظيم ملفات التصميم وتسليم Source Files وExported Assets بصورة احترافية.",
        "التأكد من جودة التصميم والتزامه بالهوية البصرية وحقوق استخدام الأصول.",
      ],

      organize: "كيف ينظم عمله؟",
      organizeText:
        "يبدأ بفهم الـ Brief والهدف من التصميم، ثم يجمع المراجع ويحدد الاتجاه البصري المناسب. بعد ذلك ينفذ الفكرة باستخدام أدوات التصميم، ويراجع التكوين والألوان والخطوط وجودة الصور. يعرض التصميم للمراجعة، وينفذ التعديلات، ثم يجهز الملفات النهائية حسب الاستخدام الرقمي أو الطباعة ويسلمها بالشكل المطلوب.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "مصادر تساعدك على تطوير مهارات التصميم الجرافيكي ومتابعة الاتجاهات البصرية وتعلم أدوات التصميم وممارسات المجال.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم عمل Graphic Designer",
      dayIntro:
        "تعرف على المهام اليومية والاختلاف بين مسؤوليات المصمم المبتدئ والمصمم صاحب الخبرة.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "المهمة",

      profileNote:
        "Graphic Designer ليس مجرد شخص يجيد استخدام Photoshop أو Illustrator؛ بل هو متخصص في التواصل البصري، يفهم الهدف والجمهور ويختار الطريقة المناسبة لتوصيل الرسالة. يمكن أن يعمل في مجالات متعددة مثل Branding وAdvertising وSocial Media Design وPackaging وEditorial Design وPrint Design وIllustration، وقد يتخصص في مجال واحد أو يجمع أكثر من مجال حسب طبيعة الشركة.",
      tabList: "أقسام ملف التخصص",
      savingNote: "المحتوى مرجع للتعلم والتطبيق العملي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Design & Creative / Graphic Design",
      level: "Professional Role",
      title: "Graphic Designer",
      arabicTitle: "Graphic Designer",
      intro:
        "Responsible for turning ideas and messages into clear, engaging visual designs that support brand, marketing, and communication goals. Uses typography, color, imagery, composition, and graphic elements to create digital and print materials.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "What does a Graphic Designer do?",
      roleSummaryText:
        "A Graphic Designer creates visual materials that help businesses and brands communicate messages to their audiences. The role transforms a Design Brief into a visual concept and produces design assets using professional design tools while considering brand identity, target audience, and final usage, whether digital or print.",

      focus: "Core Responsibilities",
      focusItems: [
        "Understand the Design Brief, project objectives, target audience, and required message.",
        "Research Visual References, competitors, and relevant visual trends.",
        "Develop Creative Concepts, Moodboards, and design directions.",
        "Design logos, visual identities, and brand applications.",
        "Create advertising and marketing designs for digital platforms and print.",
        "Use Typography, Color Theory, and Visual Hierarchy to create clear and balanced designs.",
        "Edit images and create illustrations and graphic assets when needed.",
        "Design Packaging, Brochures, Posters, Catalogs, and other print materials.",
        "Prepare designs according to required dimensions, formats, and technical specifications.",
        "Receive Feedback and implement revisions while preserving the project's creative objectives.",
        "Organize design files and deliver Source Files and Exported Assets professionally.",
        "Ensure design quality, brand consistency, and proper asset licensing.",
      ],

      organize: "How is the work organized?",
      organizeText:
        "The process starts with understanding the Brief and the design objective, followed by visual research and selecting an appropriate creative direction. The designer then develops the concept using design tools and reviews composition, colors, typography, and image quality. After presenting the work for review, they implement revisions, prepare final files for digital or print use, and deliver the required assets.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Resources for developing graphic design skills, following visual trends, learning design tools, and understanding professional practices.",
      emptySource: "No sources are currently available.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day as a Graphic Designer",
      dayIntro:
        "Explore daily tasks and the differences between junior and experienced graphic designers.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Task",

      profileNote:
        "A Graphic Designer is more than someone who knows how to use Photoshop or Illustrator. The role is centered on visual communication: understanding the objective and audience, then choosing the right visual approach to deliver the message. Graphic Designers may work across Branding, Advertising, Social Media Design, Packaging, Editorial Design, Print Design, and Illustration, specializing in one area or combining several depending on the company.",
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
      "[Graphic Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-graphic-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Graphic Designer] Failed to register profile.");
    return;
  }

  console.info("[Graphic Designer] Profile registered successfully.");
})();
