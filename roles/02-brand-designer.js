(() => {
  "use strict";

  /* =========================================================
   * 1. Brand DESIGN DATA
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
          note: "محتوى متخصص في Brand Strategy وBrand Identity وPositioning وCreative Direction، مع دراسات حالة ومناقشات عملية حول بناء العلامات التجارية.",
        },
        {
          id: "youtube-2",
          title: "Brand Master Academy",
          url: "https://www.youtube.com/@BrandMasterAcademy",
          note: "شرح بناء العلامات التجارية من منظور استراتيجي، بما يشمل Brand Positioning وBrand Strategy وBrand Identity وتطوير شخصية البراند.",
        },
        {
          id: "youtube-3",
          title: "Satori Graphics",
          url: "https://www.youtube.com/@SatoriGraphics",
          note: "دروس تطبيقية في Graphic Design وVisual Identity وTypography وLogo Design، تساعد على تطوير الجانب البصري للهوية.",
        },
        {
          id: "youtube-4",
          title: "Adobe Creative Cloud",
          url: "https://www.youtube.com/@AdobeCreativeCloud",
          note: "شروحات وأمثلة عملية لاستخدام Illustrator وPhotoshop وInDesign في تنفيذ عناصر الهوية البصرية والتطبيقات الإعلانية.",
        },
        {
          id: "youtube-5",
          title: "Will Paterson",
          url: "https://www.youtube.com/@willpatersondesign",
          note: "محتوى متخصص في تصميم الشعارات والـ Typography والهوية البصرية، مع نقد وتحليل لأعمال التصميم.",
        },
        {
          id: "youtube-6",
          title: "Flux Academy",
          url: "https://www.youtube.com/@FluxAcademy",
          note: "محتوى عن Branding وWeb Design وVisual Direction، وكيفية تطبيق هوية العلامة التجارية على المواقع الرقمية.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "The Futur",
          url: "https://www.facebook.com/thefuturishere/",
          note: "نقاشات ومحتوى عن الاستراتيجية الإبداعية والتصميم والـ Branding والعمل مع العملاء.",
        },
        {
          id: "facebook-2",
          title: "Adobe",
          url: "https://www.facebook.com/Adobe/",
          note: "متابعة تحديثات أدوات التصميم ومشروعات الإبداع البصري وأمثلة استخدام تطبيقات Adobe.",
        },
        {
          id: "facebook-3",
          title: "Behance",
          url: "https://www.facebook.com/Behance/",
          note: "استكشاف مشروعات Branding وVisual Identity ومتابعة أعمال المصممين والاستوديوهات الإبداعية.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "أفكار ومحتوى بصري عن Brand Strategy وBrand Identity وCreative Direction.",
        },
        {
          id: "instagram-2",
          title: "Behance",
          url: "https://www.instagram.com/behance/",
          note: "استكشاف مشروعات الهوية البصرية والـ Art Direction وأعمال المصممين من مختلف المجالات.",
        },
        {
          id: "instagram-3",
          title: "It's Nice That",
          url: "https://www.instagram.com/itsnicethat/",
          note: "متابعة الاتجاهات الإبداعية ومشروعات التصميم والهوية البصرية والتواصل البصري المعاصر.",
        },
        {
          id: "instagram-4",
          title: "Brand New",
          url: "https://www.instagram.com/underconsideration/",
          note: "متابعة تصميمات الهويات التجارية الجديدة وإعادة تصميم العلامات وتحليل القرارات البصرية.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "Adobe",
          url: "https://www.tiktok.com/@adobe",
          note: "أفكار سريعة ودروس في التصميم الإبداعي واستخدام أدوات Adobe في تنفيذ المشروعات البصرية.",
        },
        {
          id: "tiktok-2",
          title: "The Futur",
          url: "https://www.tiktok.com/@thefuturishere",
          note: "مقاطع قصيرة عن Branding وDesign Thinking والتعامل مع العملاء وتطوير المشروعات الإبداعية.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "Brand New — UnderConsideration",
          url: "https://www.underconsideration.com/brandnew/",
          note: "من أهم المراجع لمتابعة إطلاق الهويات التجارية الجديدة وإعادة تصميم العلامات وتحليل القرارات التصميمية.",
        },
        {
          id: "community-2",
          title: "AIGA",
          url: "https://www.aiga.org/",
          note: "مجتمع مهني للتصميم يتضمن موارد ومقالات وفعاليات تساعد على تطوير التفكير التصميمي والممارسة المهنية.",
        },
        {
          id: "community-3",
          title: "Behance — Branding",
          url: "https://www.behance.net/search/projects/branding",
          note: "استكشاف مشروعات Branding كاملة ومقارنة طرق تقديم الهوية البصرية وتطبيقاتها المختلفة.",
        },
        {
          id: "community-4",
          title: "Dribbble — Branding",
          url: "https://dribbble.com/tags/branding",
          note: "مصدر للإلهام البصري واستكشاف الشعارات والأنظمة البصرية والتطبيقات الإبداعية للعلامات.",
        },
        {
          id: "community-5",
          title: "The Dieline",
          url: "https://thedieline.com/",
          note: "مجتمع ومصدر متخصص في Packaging Design، يعرض تطبيقات الهوية التجارية على المنتجات والتغليف.",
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
        title: "The Complete Guide to Brand Identity Design — Adobe",
        url: "https://certifiedprofessional.adobe.com/blog/the-complete-guide-to-brand-identity-design",
        note: "مدخل لفهم Brand Identity وعناصرها الأساسية مثل Logo وTypography وColor Palette وImagery، وكيف تتكامل لتكوين هوية متماسكة.",
      },
      {
        id: "knowledge-2",
        title: "Visual Identity Design Guide — Adobe",
        url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity",
        note: "شرح تطوير Visual Identity واختيار الألوان والخطوط والصور والرموز، وتحويلها إلى نظام إرشادات قابل للتطبيق.",
      },
      {
        id: "knowledge-3",
        title: "Craft a Brand Identity That Unifies Your Marketing — Adobe",
        url: "https://www.adobe.com/creativecloud/business/teams/resources/how-to/brand-identity.html",
        note: "شرح كيفية توحيد عناصر الهوية التجارية وتطبيقها على المواد التسويقية، مع توضيح دور Typography والألوان والأصول البصرية.",
      },
      {
        id: "knowledge-4",
        title: "What Is a Style Guide and How to Create One? — Figma",
        url: "https://www.figma.com/resource-library/what-is-a-style-guide/",
        note: "شرح بناء Brand Style Guide يشمل قصة العلامة والجمهور المستهدف والشعار والألوان والخطوط والصور وقواعد الاستخدام.",
      },
      {
        id: "knowledge-5",
        title: "How to Create a Consistent Brand Style Guide — Canva",
        url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
        note: "مرجع عملي لإعداد Brand Guidelines وتنظيم الشعارات والألوان والخطوط والصور والقوالب وقواعد التواصل البصري.",
      },
      {
        id: "knowledge-6",
        title: "The Creative's Guide to Branding — Adobe",
        url: "https://business.adobe.com/content/dam/dx/us/en/resources/sdk/creatives-guide-to-branding/creatives-guide-to-branding.pdf",
        note: "دليل تدريبي يساعد المصمم على تطوير عناصر الهوية التجارية وتطبيق Typography متناسقة على مختلف مخرجات البراند.",
      },
      {
        id: "knowledge-7",
        title: "Brand Strategy — The Futur",
        url: "https://thefutur.com/",
        note: "محتوى تعليمي لفهم Brand Strategy وPositioning وBrand Messaging وValue Proposition، وربط القرارات البصرية بأهداف العلامة التجارية.",
      },
      {
        id: "knowledge-8",
        title: "Branding Resources — AIGA",
        url: "https://www.aiga.org/",
        note: "موارد مهنية ومقالات وفعاليات تساعد على فهم دور التصميم في بناء العلامات التجارية والتواصل البصري.",
      },
      {
        id: "knowledge-9",
        title: "Brand New — Identity Reviews",
        url: "https://www.underconsideration.com/brandnew/",
        note: "تحليل ومراجعة هويات تجارية حقيقية، مع دراسة أسباب نجاح أو ضعف قرارات إعادة التصميم والأنظمة البصرية الجديدة.",
      },
      {
        id: "knowledge-10",
        title: "Brand Guidelines — Adobe Express",
        url: "https://www.adobe.com/uk/express/discover/examples/brand-guidelines",
        note: "مرجع لإنشاء Brand Guidelines يوضح قواعد استخدام الشعار والألوان والخطوط والصور ونبرة التواصل.",
      },
      {
        id: "knowledge-11",
        title: "Material Design — Design Foundations",
        url: "https://m3.material.io/foundations",
        note: "مرجع لفهم Design Foundations مثل Color وTypography وShape وLayout، والاستفادة منها عند بناء أنظمة الهوية الرقمية.",
      },
      {
        id: "knowledge-12",
        title: "Apple Human Interface Guidelines",
        url: "https://developer.apple.com/design/human-interface-guidelines/",
        note: "مرجع لفهم تطبيق الاتساق البصري والـ Design Principles داخل المنتجات الرقمية، خصوصًا عند تطوير Brand Experience للتطبيقات.",
      },
      {
        id: "knowledge-13",
        title: "Google Fonts Knowledge",
        url: "https://fonts.google.com/knowledge",
        note: "مقالات تعليمية عن Typography وتصميم الخطوط واختيارها واستخدامها في أنظمة الهوية والتواصل البصري.",
      },
      {
        id: "knowledge-14",
        title: "WIPO Global Brand Database",
        url: "https://branddb.wipo.int/",
        note: "قاعدة بيانات للبحث الأولي عن العلامات التجارية المسجلة ومقارنة الأسماء والعلامات البصرية، للمساعدة في اكتشاف التشابهات المحتملة قبل اعتماد الهوية.",
      },
      {
        id: "knowledge-15",
        title: "USPTO Trademark Search",
        url: "https://www.uspto.gov/trademarks/search",
        note: "مرجع للبحث عن العلامات التجارية في الولايات المتحدة وفهم طريقة البحث عن علامات مشابهة. لا يمثل البحث وحده موافقة قانونية أو ضمانًا لعدم التعارض.",
      },
      {
        id: "knowledge-16",
        title: "TMview",
        url: "https://www.tmdn.org/tmview/",
        note: "أداة للبحث عن العلامات التجارية من مكاتب متعددة، تساعد في إجراء فحص أولي للأسماء والعلامات في الأسواق التي تغطيها قاعدة البيانات.",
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
          note: "رسم أفكار الشعارات يدويًا بالقلم والورق، وتجربة الأشكال والرموز والتكوينات قبل تحويل الفكرة إلى تصميم رقمي.",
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
          title: "Pantone Physical Color Guides",
          year: "1963",
          url: "https://www.pantone.com/",
          note: "استخدام أدلة الألوان المطبوعة لمقارنة درجات الألوان وتحديد أكواد موحدة يمكن الاعتماد عليها في الطباعة والإنتاج.",
        },
        {
          id: "before-4",
          title: "Manual Typography & Lettering",
          year: "قديمًا",
          url: "",
          note: "رسم الحروف وتنسيقها يدويًا لتصميم أسماء العلامات والشعارات والعناوين قبل الاعتماد على الخطوط الرقمية.",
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
          note: "الأداة الأساسية لإنشاء الشعارات والرسوم المتجهة والأيقونات والأنماط والعناصر البصرية القابلة للتكبير دون فقدان الجودة.",
        },
        {
          id: "software-2",
          title: "Adobe Photoshop",
          year: 1988,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور وتطوير Art Direction وتجهيز Mockups والتطبيقات الإعلانية والعناصر البصرية المستخدمة في الهوية.",
        },
        {
          id: "software-3",
          title: "CorelDRAW",
          year: 1989,
          url: "https://www.coreldraw.com/",
          note: "تصميم Vector Graphics والمواد الإعلانية والمطبوعات وتجهيز ملفات الإنتاج والطباعة.",
        },
        {
          id: "software-4",
          title: "Adobe Acrobat",
          year: 1993,
          url: "https://www.adobe.com/acrobat.html",
          note: "مراجعة وتجهيز ملفات PDF الخاصة بـ Brand Guidelines والعروض التقديمية وملفات التسليم النهائية.",
        },
        {
          id: "software-5",
          title: "Adobe InDesign",
          year: 1999,
          url: "https://www.adobe.com/products/indesign.html",
          note: "إعداد Brand Guidelines وBrand Books والملفات التعريفية والمطبوعات متعددة الصفحات.",
        },
        {
          id: "software-6",
          title: "WhatTheFont",
          year: 2000,
          url: "https://www.myfonts.com/pages/whatthefont",
          note: "التعرف على الخطوط من الصور واكتشاف خطوط قريبة من Typography المستخدمة في المراجع البصرية.",
        },
        {
          id: "software-7",
          title: "Adobe Color",
          year: 2006,
          url: "https://color.adobe.com/",
          note: "إنشاء Color Palettes واختبار العلاقات اللونية واستخراج الألوان من الصور وتطوير نظام ألوان متناسق للعلامة.",
        },
        {
          id: "software-8",
          title: "Behance",
          year: 2006,
          url: "https://www.behance.net/",
          note: "استكشاف وعرض مشروعات Brand Identity وPackaging وArt Direction وBrand Guidelines وبناء Portfolio احترافي.",
        },
        {
          id: "software-9",
          title: "Dribbble",
          year: 2009,
          url: "https://dribbble.com/",
          note: "استكشاف الأفكار البصرية والـBranding Concepts والـGraphic Assets ومتابعة أعمال المصممين.",
        },
        {
          id: "software-10",
          title: "Adobe Fonts",
          year: 2009,
          url: "https://fonts.adobe.com/",
          note: "مكتبة خطوط احترافية لاختيار الخطوط المناسبة لشخصية العلامة واستخدامها ضمن مشروعات التصميم وفق شروط الترخيص.",
        },
        {
          id: "software-11",
          title: "Pinterest",
          year: 2010,
          url: "https://www.pinterest.com/",
          note: "جمع وتنظيم المراجع البصرية وبناء Moodboards للألوان والخطوط والتغليف والتصوير والاتجاهات الإبداعية.",
        },
        {
          id: "software-12",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "البحث عن الخطوط وتجربة Typography Pairings واختيار خطوط مناسبة للاستخدام الرقمي والطباعة، مع توفر خيارات تدعم العربية.",
        },
        {
          id: "software-13",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تنظيم جلسات Brand Discovery وورش العمل وMind Maps وMoodboards وتخطيط الأفكار والاستراتيجية بصريًا.",
        },
        {
          id: "software-14",
          title: "WIPO Global Brand Database",
          year: 2011,
          url: "https://branddb.wipo.int/",
          note: "البحث الأولي عن علامات تجارية مشابهة ومراجعة العلامات المسجلة قبل اعتماد اسم أو رمز جديد. لا يغني عن الفحص القانوني المتخصص.",
        },
        {
          id: "software-15",
          title: "Figma",
          year: 2012,
          url: "https://www.figma.com/",
          note: "تطوير الهوية الرقمية وتصميم Brand Assets وواجهات المواقع والتطبيقات والقوالب ومراجعة التعاون بين أعضاء الفريق.",
        },
        {
          id: "software-16",
          title: "PureRef",
          year: 2012,
          url: "https://www.pureref.com/",
          note: "تجميع المراجع والصور على لوحة واحدة أثناء مراحل البحث وتطوير الاتجاه الإبداعي.",
        },
        {
          id: "software-17",
          title: "Mockup World",
          year: 2012,
          url: "https://www.mockupworld.co/",
          note: "الحصول على Mockups لعرض الهوية على التغليف والمنتجات والمطبوعات والأجهزة والمواد التسويقية.",
        },
        {
          id: "software-18",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إنشاء قوالب الهوية والمحتوى التسويقي والعروض التقديمية وإدارة Brand Kits لتسهيل الالتزام بقواعد البراند.",
        },
        {
          id: "software-19",
          title: "Frontify",
          year: 2013,
          url: "https://www.frontify.com/",
          note: "إدارة Brand Guidelines والأصول الرقمية وقواعد الهوية على مستوى الفرق والمؤسسات، مع دعم تنظيم ومشاركة محتوى البراند.",
        },
        {
          id: "software-20",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "توليد وتجربة لوحات الألوان وتعديلها وحفظها ومقارنة الاختيارات المناسبة لشخصية البراند.",
        },
        {
          id: "software-21",
          title: "Affinity Designer",
          year: 2014,
          url: "https://affinity.serif.com/en-us/designer/",
          note: "بديل احترافي لتصميم الرسوم المتجهة والشعارات والرسوم التوضيحية وعناصر الهوية البصرية.",
        },
        {
          id: "software-22",
          title: "FontBase",
          year: 2015,
          url: "https://fontba.se/",
          note: "إدارة وتنظيم مكتبات الخطوط ومجموعاتها لتسهيل العمل على مشروعات الهوية التي تتضمن عائلات Typography متعددة.",
        },
        {
          id: "software-23",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق Brand Strategy وCreative Briefs وBrand Voice وقرارات التصميم ومهام المشروع وملاحظات العميل.",
        },
        {
          id: "software-24",
          title: "Stark",
          year: 2017,
          url: "https://www.stark.co/",
          note: "فحص إمكانية الوصول والتباين اللوني ووضوح العناصر البصرية، خصوصًا في تطبيقات الهوية على المنتجات الرقمية.",
        },
        {
          id: "software-25",
          title: "Brandpad",
          year: 2017,
          url: "https://brandpad.io/",
          note: "إنشاء وتنظيم وتقديم Brand Guidelines رقمية تساعد فرق العمل والعملاء على الوصول إلى أصول الهوية وقواعد استخدامها.",
        },
        {
          id: "software-26",
          title: "Eagle",
          year: 2017,
          url: "https://en.eagle.cool/",
          note: "تنظيم وإدارة مكتبة المراجع البصرية والصور والألوان والتصميمات والإلهام الخاص بمشروعات البراند.",
        },
        {
          id: "software-27",
          title: "Artboard Studio",
          year: 2017,
          url: "https://artboard.studio/",
          note: "إنشاء عروض تطبيقية للهوية التجارية على المنتجات والتغليف والمواد المطبوعة والمشاهد الرقمية.",
        },
        {
          id: "software-28",
          title: "WebAIM Contrast Checker",
          year: 2000,
          url: "https://webaim.org/resources/contrastchecker/",
          note: "اختبار التباين بين ألوان النصوص والخلفيات للتأكد من سهولة القراءة وإمكانية الوصول في التطبيقات الرقمية.",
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
          title: "Namelix",
          year: 2019,
          url: "https://namelix.com/",
          note: "اقتراح أسماء تجارية باستخدام الذكاء الاصطناعي بناءً على وصف النشاط والكلمات المفتاحية وطول الاسم والأسلوب المطلوب.",
        },
        {
          id: "ai-4",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في Brand Strategy وAudience Research وBrand Positioning وNaming وBrand Voice وكتابة Creative Briefs وتطوير اتجاهات إبداعية.",
        },
        {
          id: "ai-5",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد صور ومراجع بصرية تساعد في تطوير Art Direction وMoodboards واستكشاف أساليب التصوير والألوان والاتجاهات الإبداعية.",
        },
        {
          id: "ai-6",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://firefly.adobe.com/",
          note: "توليد وتعديل الصور والعناصر البصرية والخلفيات والتأثيرات النصية باستخدام الذكاء الاصطناعي، مع إمكانية استكمال العمل داخل تطبيقات Adobe.",
        },
        {
          id: "ai-7",
          title: "Canva Magic Studio",
          year: 2023,
          url: "https://www.canva.com/magic/",
          note: "مجموعة أدوات AI للمساعدة في توليد التصميمات والصور والنصوص وتطوير محتوى تسويقي متناسق مع Brand Kit.",
        },
        {
          id: "ai-8",
          title: "Ideogram",
          year: 2023,
          url: "https://ideogram.ai/",
          note: "توليد صور وتصميمات تحتوي على نصوص وعناوين بشكل بصري، ما يجعله مفيدًا لاستكشاف Wordmarks والبوسترات والأفكار الإعلانية الأولية.",
        },
        {
          id: "ai-9",
          title: "Recraft",
          year: 2023,
          url: "https://www.recraft.ai/",
          note: "توليد الرسوم المتجهة والأيقونات والرسوم التوضيحية وعناصر الهوية، مع إمكانيات تساعد في إنتاج ملفات SVG قابلة للتحرير.",
        },
        {
          id: "ai-10",
          title: "Kittl AI",
          year: 2023,
          url: "https://www.kittl.com/",
          note: "توليد وتطوير عناصر التصميم والرسوم والخطوط والتكوينات البصرية باستخدام AI، مع أدوات تحرير مناسبة للشعارات والملصقات والتغليف.",
        },
        {
          id: "ai-11",
          title: "Khroma",
          year: 2018,
          url: "https://www.khroma.co/",
          note: "استكشاف مجموعات لونية مقترحة بالاعتماد على تفضيلات المستخدم، ومقارنة الألوان في تطبيقات تصميمية مختلفة.",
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
        title: "Brand Discovery Workshop",
        note: "نفّذ Brand Discovery لعلامة تجارية افتراضية، وحدد طبيعة النشاط والجمهور المستهدف والمنتجات والقيم والرؤية والأهداف التجارية. حوّل نتائج البحث إلى Brand Brief واضح يُستخدم كأساس لكل القرارات الاستراتيجية والبصرية.",
      },
      {
        id: "practice-2",
        title: "Brand Audit",
        note: "حلل هوية علامة تجارية موجودة من حيث الشعار والألوان والخطوط والصور ونبرة التواصل والتطبيقات. حدد نقاط القوة والضعف والتناقضات بين ما تقوله العلامة وما يظهر في تجربتها البصرية.",
      },
      {
        id: "practice-3",
        title: "Competitor Brand Analysis",
        note: "حلل 5 علامات تجارية منافسة، وقارن Positioning وVisual Identity وBrand Messaging وTarget Audience. استخرج الأنماط المتكررة والفرص التي يمكن للعلامة الجديدة استغلالها للتميز.",
      },
      {
        id: "practice-4",
        title: "Target Audience Definition",
        note: "حدد شرائح الجمهور المستهدف للعلامة، وادرس احتياجاتهم وسلوكهم الشرائي وتوقعاتهم من المنتج. أنشئ Audience Profiles تساعد على اتخاذ قرارات مناسبة في الهوية والتواصل البصري.",
      },
      {
        id: "practice-5",
        title: "Brand Positioning Exercise",
        note: "اكتب Positioning Statement يوضح الجمهور المستهدف والسوق والفئة التنافسية والقيمة التي تقدمها العلامة وسبب اختلافها. اختبر ما إذا كان التموضع واضحًا ومميزًا وقابلًا للتواصل.",
      },
      {
        id: "practice-6",
        title: "Brand Personality Development",
        note: "حدد شخصية العلامة باستخدام مجموعة Brand Attributes مثل Professional وFriendly وBold وPremium. حوّل الصفات إلى قرارات بصرية واضحة في الألوان والخطوط والأشكال والصور.",
      },
      {
        id: "practice-7",
        title: "Brand Archetype Exploration",
        note: "اختر Brand Archetype مناسبًا لطبيعة العلامة مثل Creator أو Explorer أو Caregiver أو Ruler. وضّح كيف يؤثر الاختيار على شخصية البراند ونبرة التواصل والاتجاه الإبداعي دون التعامل مع التصنيفات كقواعد جامدة.",
      },
      {
        id: "practice-8",
        title: "Brand Value Proposition",
        note: "صغ Value Proposition توضح المشكلة التي تحلها العلامة والفائدة التي تقدمها والجمهور الذي تخدمه. اربط الوعد الأساسي بالهوية البصرية ورسائل البراند بدل استخدام عبارات تسويقية عامة.",
      },
      {
        id: "practice-9",
        title: "Brand Naming Exploration",
        note: "ابتكر مجموعة أسماء لعلامة تجارية جديدة بناءً على Positioning والجمهور وشخصية البراند. قيّم الأسماء من حيث النطق والتذكر والملاءمة والمرونة، ثم نفّذ بحثًا أوليًا عن توفر الاسم والتعارضات المحتملة.",
      },
      {
        id: "practice-10",
        title: "Brand Moodboard Development",
        note: "أنشئ Moodboard يعكس الاتجاه الإبداعي للعلامة، ويضم الألوان والخطوط والصور والأنماط والأشكال والتغليف. اكتب مبررات اختيار كل عنصر وعلاقته بشخصية البراند.",
      },
      {
        id: "practice-11",
        title: "Creative Direction Development",
        note: "طوّر 3 Creative Directions مختلفة لنفس العلامة. حدد الفكرة البصرية لكل اتجاه، وطريقة استخدام الألوان والخطوط والصور والتكوينات، ثم قارن بينها وفق أهداف البراند.",
      },
      {
        id: "practice-12",
        title: "Visual Identity Concept Development",
        note: "حوّل استراتيجية العلامة إلى Concept بصري متكامل. وضّح الفكرة الرئيسية والعناصر التي ستبني عليها النظام البصري، وكيف ستظهر شخصية العلامة بصورة متناسقة عبر التطبيقات.",
      },
      {
        id: "practice-13",
        title: "Logo Design and Integration",
        note: "صمم شعارًا يناسب استراتيجية العلامة، ثم اختبر تكامله مع الألوان والخطوط وبقية عناصر الهوية. تأكد من أن الشعار جزء من نظام بصري متكامل وليس عنصرًا منفصلًا عن شخصية البراند.",
      },
      {
        id: "practice-14",
        title: "Brand Color System",
        note: "أنشئ Color Palette رئيسية وثانوية للعلامة، وحدد أدوار الألوان في الاستخدامات المختلفة. اختبر التباين والانسجام وإمكانية التطبيق على الشاشات والمطبوعات والتغليف.",
      },
      {
        id: "practice-15",
        title: "Brand Typography System",
        note: "اختر Typography System يشمل Primary Typeface وSecondary Typeface، وحدد أوزان الخطوط وأحجامها واستخداماتها. اختبر وضوح القراءة وتناسق الخطوط مع شخصية العلامة.",
      },
      {
        id: "practice-16",
        title: "Arabic and English Brand Typography",
        note: "صمم نظام Typography ثنائي اللغة لعلامة تستخدم العربية والإنجليزية. اختبر توافق الخطوط والأوزان والأحجام، وراعِ اختلاف طول الكلمات واتجاهات الكتابة RTL وLTR.",
      },
      {
        id: "practice-17",
        title: "Brand Graphic Elements",
        note: "أنشئ مجموعة Graphic Elements خاصة بالعلامة، مثل الأشكال والأنماط والخطوط والرموز والرسوم التوضيحية. حدد قواعد استخدامها حتى تضيف تميزًا للهوية دون خلق ازدحام بصري.",
      },
      {
        id: "practice-18",
        title: "Brand Iconography System",
        note: "صمم مجموعة Icons متناسقة في أسلوب الرسم وسُمك الخطوط والزوايا والنسب. اختبر استخدامها في الموقع والتطبيق والمواد التسويقية مع الحفاظ على وضوحها.",
      },
      {
        id: "practice-19",
        title: "Brand Photography Direction",
        note: "حدد أسلوب التصوير المناسب للعلامة من حيث الإضاءة والزوايا والألوان والخلفيات وطبيعة الأشخاص والمنتجات. أنشئ Photography Direction يضمن اتساق الصور عبر الحملات والقنوات.",
      },
      {
        id: "practice-20",
        title: "Brand Illustration Style",
        note: "طوّر Illustration Style خاصًا بالعلامة، وحدد طريقة رسم الشخصيات والأشكال والألوان ومستوى التفاصيل. جهّز أمثلة توضح كيفية استخدام الرسوم في المحتوى والتواصل التسويقي.",
      },
      {
        id: "practice-21",
        title: "Brand Voice and Messaging",
        note: "اكتب Brand Voice Guidelines تحدد شخصية التواصل والكلمات المفضلة والممنوعة وأسلوب مخاطبة الجمهور. أنشئ أمثلة لرسائل الموقع والإعلانات ومنشورات التواصل الاجتماعي.",
      },
      {
        id: "practice-22",
        title: "Visual Identity Applications",
        note: "طبّق الهوية على مجموعة من المواد مثل Business Cards وLetterheads وPresentations وSocial Media Templates. راجع اتساق العناصر البصرية مع قواعد النظام الأساسي.",
      },
      {
        id: "practice-23",
        title: "Social Media Brand System",
        note: "أنشئ نظامًا بصريًا لحسابات التواصل الاجتماعي يشمل قوالب المنشورات والقصص والإعلانات والأغلفة. حدد قواعد مرنة تسمح بتنوع المحتوى مع الحفاظ على التعرف على العلامة.",
      },
      {
        id: "practice-24",
        title: "Packaging Brand Identity",
        note: "طبّق الهوية على عبوة منتج افتراضي، وحدد طريقة ظهور الشعار والألوان والخطوط والمعلومات والرسوم. راعِ أحجام العبوة ومواد الطباعة والقيود الإنتاجية.",
      },
      {
        id: "practice-25",
        title: "Website Brand Experience",
        note: "صمم تصورًا بصريًا لموقع العلامة يترجم الهوية إلى تجربة رقمية. حدد أسلوب الصور والألوان والخطوط والأزرار والأيقونات وطريقة عرض المحتوى، مع مراعاة Responsive Design.",
      },
      {
        id: "practice-26",
        title: "Brand Campaign Art Direction",
        note: "طوّر Art Direction لحملة تسويقية تتضمن Key Visual ورسائل أساسية وتطبيقات متعددة. تأكد من أن الحملة تعكس هوية العلامة مع السماح بفكرة إبداعية خاصة بها.",
      },
      {
        id: "practice-27",
        title: "Brand Guidelines Creation",
        note: "أنشئ Brand Guidelines تشمل استراتيجية العلامة وLogo Usage وColor Palette وTypography وImagery وGraphic Elements وBrand Voice والتطبيقات. وضّح الاستخدامات الصحيحة والخاطئة بأمثلة عملية.",
      },
      {
        id: "practice-28",
        title: "Brand Consistency Audit",
        note: "راجع مجموعة مواد تسويقية صادرة عن العلامة عبر الموقع والسوشيال ميديا والمطبوعات. سجل حالات عدم الاتساق في الألوان والخطوط والصور والرسائل، واقترح إجراءات تصحيحية.",
      },
      {
        id: "practice-29",
        title: "Brand Refresh Project",
        note: "اختر علامة افتراضية تحتاج إلى Brand Refresh، وحدد العناصر التي يجب الاحتفاظ بها والعناصر التي تحتاج إلى تطوير. أنشئ تصورًا يحافظ على التعرف على العلامة مع تحسين ملاءمتها للسوق.",
      },
      {
        id: "practice-30",
        title: "Brand Repositioning Exercise",
        note: "افترض أن علامة تجارية تريد الانتقال من شريحة اقتصادية إلى شريحة Premium. أعد دراسة الجمهور والتموضع والقيمة والهوية البصرية، وحدد التغييرات المطلوبة والمخاطر المحتملة.",
      },
      {
        id: "practice-31",
        title: "Brand Guidelines Handoff",
        note: "جهّز ملفات الهوية والأصول الرقمية وBrand Guidelines لتسليمها إلى فريق التسويق والمطورين والموردين. نظم المجلدات والصيغ والتسميات وحدد طريقة الوصول إلى الملفات المعتمدة.",
      },
      {
        id: "practice-32",
        title: "Complete Brand Identity Case Study",
        note: "نفّذ مشروع هوية متكامل من Discovery وResearch وPositioning إلى Creative Direction وVisual Identity وApplications وBrand Guidelines. اعرض المشروع في Case Study يوضح المشكلة والقرارات والنتائج التصميمية.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "The Brand Identity Looks Generic",
        note: "إذا بدت الهوية مشابهة لهويات كثيرة في السوق، راجع Brand Positioning وBrand Personality والـ Creative Concept. ابحث عن Insight يميز العلامة، ولا تعتمد على تغيير الألوان أو الخطوط فقط.",
      },
      {
        id: "troubleshooting-2",
        title: "The Visual Identity Does Not Reflect Brand Strategy",
        note: "إذا لم تعكس العناصر البصرية الاستراتيجية المعتمدة، قارن كل قرار تصميمي بالـ Brand Attributes وPositioning. أعد تقييم الألوان والخطوط والصور والرموز بدل إجراء تعديلات شكلية منفصلة.",
      },
      {
        id: "troubleshooting-3",
        title: "Unclear Brand Positioning",
        note: "إذا لم يكن واضحًا ما الذي يميز العلامة عن المنافسين، ارجع إلى الجمهور والقيمة المقدمة والسوق والفئة التنافسية. اطلب معلومات إضافية من فريق الاستراتيجية أو العميل قبل بناء هوية على افتراضات غير مؤكدة.",
      },
      {
        id: "troubleshooting-4",
        title: "The Brand Personality Feels Inconsistent",
        note: "إذا بدت العلامة رسمية في بعض التطبيقات ومرحة بصورة غير مبررة في تطبيقات أخرى، راجع Brand Personality وBrand Voice Guidelines. حدد الصفات الأساسية وطريقة التعبير عنها بصريًا ولفظيًا.",
      },
      {
        id: "troubleshooting-5",
        title: "The Brand Looks Too Similar to Competitors",
        note: "إذا تشابهت الهوية مع المنافسين في الألوان أو الرموز أو التكوينات، حلل Visual Codes المستخدمة في الفئة. احتفظ بالعناصر الضرورية للتعرف على المجال، وابحث عن مساحة تميز حقيقية للعلامة.",
      },
      {
        id: "troubleshooting-6",
        title: "The Logo and Visual Identity Do Not Match",
        note: "إذا بدا الشعار منفصلًا عن بقية الهوية، راجع العلاقة بين أشكاله وألوانه وTypography والـ Graphic Elements. أعد ضبط النظام بحيث يعمل الشعار وبقية العناصر كمنظومة واحدة.",
      },
      {
        id: "troubleshooting-7",
        title: "The Color Palette Is Not Working",
        note: "إذا كانت الألوان غير متناسقة أو لا تعبر عن شخصية البراند، راجع أدوار Primary وSecondary وAccent Colors. اختبر الألوان في التطبيقات الفعلية وعلى الشاشات والمطبوعات، وليس داخل لوحة الألوان فقط.",
      },
      {
        id: "troubleshooting-8",
        title: "Poor Typography Consistency",
        note: "إذا ظهرت خطوط وأوزان وأحجام مختلفة دون نظام، حدد Typography Hierarchy وقواعد استخدام كل Typeface. وثّق الأوزان والأحجام والتباعد المناسب للعناوين والنصوص.",
      },
      {
        id: "troubleshooting-9",
        title: "Arabic and English Typography Looks Unbalanced",
        note: "إذا لم تتناسق الخطوط العربية والإنجليزية، اختبر الارتفاع البصري وكثافة الحروف والأوزان والمسافات. اختر خطوطًا متوافقة بصريًا، واضبط قواعد كل لغة بصورة مستقلة.",
      },
      {
        id: "troubleshooting-10",
        title: "The Brand Has No Consistent Photography Style",
        note: "إذا كانت الصور تختلف في الإضاءة والألوان والتكوين، أنشئ Photography Guidelines تحدد أسلوب التصوير والخلفيات والزوايا والمعالجة. استخدم أمثلة مرجعية واضحة لفريق المحتوى والتصوير.",
      },
      {
        id: "troubleshooting-11",
        title: "Graphic Elements Are Overused",
        note: "إذا أصبحت الأنماط والأشكال والرسوم تشتت الانتباه، راجع وظيفة كل عنصر داخل الهوية. حدد متى يستخدم ومتى لا يستخدم، وقلل العناصر التي لا تضيف قيمة واضحة.",
      },
      {
        id: "troubleshooting-12",
        title: "Brand Applications Look Different Across Channels",
        note: "إذا اختلفت الهوية بين الموقع والسوشيال ميديا والمطبوعات، راجع ملفات المصدر والقوالب وقواعد الاستخدام. حدد الأصول المعتمدة ووزعها على الفرق التي تنفذ المواد.",
      },
      {
        id: "troubleshooting-13",
        title: "The Brand Guidelines Are Too Complicated",
        note: "إذا لم يستطع فريق العمل فهم الإرشادات، اختصر القواعد غير الضرورية واستخدم أمثلة مرئية مباشرة. اجعل الدليل مرجعًا عمليًا يوضح ما يجب فعله وما يجب تجنبه.",
      },
      {
        id: "troubleshooting-14",
        title: "The Brand Guidelines Are Incomplete",
        note: "إذا لم تغط الإرشادات الاستخدامات اليومية، راجع الشعار والألوان والخطوط والصور والأيقونات والقوالب والتطبيقات الرقمية والمطبوعة. أضف القواعد التي يحتاجها كل فريق في عمله.",
      },
      {
        id: "troubleshooting-15",
        title: "Inconsistent Social Media Content",
        note: "إذا ظهرت منشورات الحساب بأساليب مختلفة، راجع Social Media Templates وBrand Assets وContent Guidelines. أنشئ نظام قوالب مرنًا يضمن الاتساق دون جعل كل المنشورات متطابقة.",
      },
      {
        id: "troubleshooting-16",
        title: "Packaging Does Not Match the Brand Experience",
        note: "إذا لم تعكس العبوة شخصية العلامة، راجع الخامات والألوان والطباعة والتكوين ومكان ظهور الشعار. اختبر التصميم على نموذج واقعي، وراعِ القيود الفنية والإنتاجية.",
      },
      {
        id: "troubleshooting-17",
        title: "The Website Does Not Follow the Brand Identity",
        note: "إذا بدا الموقع مختلفًا عن بقية نقاط التواصل، راجع Design System والألوان والخطوط والصور والمكونات. نسّق مع UI/UX Designer والمطورين لضمان تطبيق الهوية دون الإضرار بسهولة الاستخدام.",
      },
      {
        id: "troubleshooting-18",
        title: "Brand Voice Conflicts with Visual Identity",
        note: "إذا كان أسلوب الكتابة لا يتناسب مع المظهر البصري، راجع Brand Personality وTone of Voice. نسّق مع Copywriter أو Content Strategist لتوحيد طريقة التعبير عن العلامة.",
      },
      {
        id: "troubleshooting-19",
        title: "The Client Keeps Changing Brand Direction",
        note: "إذا تغيرت الرؤية باستمرار، أعد مراجعة Brand Brief وPositioning والقرارات المعتمدة. وثّق التغييرات وتأثيرها على نطاق المشروع والوقت والتكلفة قبل إعادة تنفيذ الهوية.",
      },
      {
        id: "troubleshooting-20",
        title: "Stakeholders Disagree on the Creative Direction",
        note: "إذا اختلفت الإدارة والتسويق والتصميم حول الاتجاه الإبداعي، اربط النقاش بأهداف العلامة والجمهور ومعايير الاختيار المتفق عليها. اعرض البدائل مع مبرراتها بدل تحويل القرار إلى تصويت على الأذواق.",
      },
      {
        id: "troubleshooting-21",
        title: "The Brand Identity Is Too Trend-Driven",
        note: "إذا اعتمدت الهوية على اتجاه بصري مؤقت، قيّم مدى ارتباطه بجوهر العلامة واستمراريته. احتفظ بالعناصر القابلة للاستمرار، واستخدم الاتجاهات الحديثة بصورة مدروسة داخل التطبيقات المتغيرة.",
      },
      {
        id: "troubleshooting-22",
        title: "The Brand Is Difficult to Recognize",
        note: "إذا لم يستطع الجمهور تمييز العلامة بسهولة، راجع العناصر المميزة والمتكررة مثل الألوان والرموز والخطوط وأسلوب الصور. عزز Distinctive Brand Assets دون زيادة التعقيد.",
      },
      {
        id: "troubleshooting-23",
        title: "Brand Identity Does Not Scale",
        note: "إذا لم تعمل الهوية على المساحات الصغيرة أو الكبيرة، اختبر مرونة العناصر وتفاصيلها. أنشئ نسخًا مبسطة وقواعد Responsive Applications تناسب الشاشات والأحجام المختلفة.",
      },
      {
        id: "troubleshooting-24",
        title: "Accessibility Issues in Brand Colors",
        note: "إذا كانت النصوص والعناصر غير واضحة بسبب ضعف التباين، اختبر الألوان باستخدام Contrast Checker. حدد مجموعات ألوان آمنة للاستخدام الرقمي، مع الحفاظ على شخصية العلامة.",
      },
      {
        id: "troubleshooting-25",
        title: "RTL and LTR Brand Applications Are Inconsistent",
        note: "إذا لم تعمل الهوية بصورة صحيحة في التصميمات العربية والإنجليزية، راجع المحاذاة واتجاه المحتوى وترتيب العناصر وقواعد Typography. اختبر التطبيقات في الاتجاهين دون عكس الشعار أو العناصر تلقائيًا.",
      },
      {
        id: "troubleshooting-26",
        title: "Brand Assets Are Missing or Outdated",
        note: "إذا استخدمت الفرق ملفات قديمة أو غير معتمدة، أنشئ مصدرًا مركزيًا للأصول الرقمية مع تحديد النسخ الرسمية وتواريخ التحديث. وضح صلاحيات الوصول وطريقة طلب الملفات الجديدة.",
      },
      {
        id: "troubleshooting-27",
        title: "Poor Print Color Reproduction",
        note: "إذا اختلفت الألوان عند الطباعة، راجع Color Profiles وCMYK Values ومواصفات الخامات والطباعة. اطلب Proof عند الحاجة، ووثق أي اختلاف إنتاجي مقبول عن النسخة الرقمية.",
      },
      {
        id: "troubleshooting-28",
        title: "The Brand Refresh Is Losing Brand Recognition",
        note: "إذا أدى التطوير إلى فقدان عناصر يتعرف الجمهور من خلالها على العلامة، حدد Brand Assets التي تمتلك قيمة تراكمية. احتفظ بالعناصر المهمة وطور البقية تدريجيًا مع توضيح مبررات التغيير.",
      },
      {
        id: "troubleshooting-29",
        title: "Brand Naming or Trademark Similarity Risk",
        note: "إذا ظهر اسم أو رمز مشابه لعلامة أخرى، أوقف اعتماده النهائي ووثق نتائج البحث الأولي. راجع قواعد بيانات العلامات في الأسواق المستهدفة واستعن بمختص قانوني لتقييم التعارض قبل الإطلاق.",
      },
      {
        id: "troubleshooting-30",
        title: "Poor Brand Handoff to Other Teams",
        note: "إذا لم يستطع فريق التسويق أو المطورون استخدام الهوية بصورة صحيحة، راجع تنظيم الملفات وBrand Guidelines والقوالب والأصول الرقمية. نفّذ جلسة Handoff واشرح قواعد الاستخدام والمسؤوليات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Brand Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Reviewing Brand Briefs",
          url: "https://www.vfs.edu/news/vfs-graphic-design-brand-identity",
          note: "يبدأ اليوم بمراجعة Brand Brief وفهم نشاط العلامة والجمهور والأهداف والاتجاه الإبداعي المطلوب. يسجل المعلومات الناقصة والأسئلة التي تحتاج إلى توضيح من Senior Brand Designer أو Brand Strategist.",
        },
        {
          id: "junior-day-2",
          title: "Conducting Visual Research",
          url: "https://www.behance.net/",
          note: "يجمع مراجع بصرية من السوق والمنافسين والمجالات القريبة. يصنفها حسب Typography وColor وPhotography وPackaging وGraphic Elements، ويقدمها في ملف منظم للفريق.",
        },
        {
          id: "junior-day-3",
          title: "Preparing Moodboards",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "ينشئ Moodboards للاتجاهات البصرية المقترحة باستخدام الصور والألوان والخطوط والأشكال. يوضح طبيعة كل اتجاه ويعرضه على المصمم المسؤول للمراجعة.",
        },
        {
          id: "junior-day-4",
          title: "Analyzing Competitor Identities",
          url: "https://www.brandfetch.com/",
          note: "يجمع أمثلة لهويات المنافسين ويقارن الشعارات والألوان والخطوط وأساليب التصوير والتطبيقات. يجهز ملخصًا يوضح الأنماط المتكررة والفرص البصرية المتاحة.",
        },
        {
          id: "junior-day-5",
          title: "Developing Visual Identity Assets",
          url: "https://www.adobe.com/learn/illustrator",
          note: "ينفذ عناصر الهوية المطلوبة مثل الأشكال والأنماط والأيقونات والرسوم البسيطة بناءً على Creative Direction معتمد. يحافظ على تناسق النسب والألوان والأسلوب البصري.",
        },
        {
          id: "junior-day-6",
          title: "Supporting Logo Development",
          url: "https://www.behance.net/search/projects/logo%20design",
          note: "يساعد في تطوير الشعار ونسخه المختلفة وتجربة تطبيقه مع عناصر الهوية. يجهز Variations ويعرضها للمراجعة دون اتخاذ قرارات استراتيجية منفردة.",
        },
        {
          id: "junior-day-7",
          title: "Preparing Color Palettes",
          url: "https://color.adobe.com/",
          note: "يجرب مجموعات الألوان ويجهز Primary وSecondary وAccent Colors. يسجل قيم الألوان الرقمية والمطبوعة حسب مواصفات المشروع، ويراجعها مع المصمم المسؤول.",
        },
        {
          id: "junior-day-8",
          title: "Organizing Typography",
          url: "https://fonts.google.com/",
          note: "يختبر الخطوط والأوزان والأحجام المناسبة للهوية، ويجهز نماذج للعناوين والنصوص. يتأكد من دعم اللغات المطلوبة واتساق استخدام الخطوط عبر التطبيقات.",
        },
        {
          id: "junior-day-9",
          title: "Creating Brand Applications",
          url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
          note: "ينفذ تطبيقات الهوية مثل Business Cards وLetterheads وPresentation Templates وSocial Media Posts. يلتزم بالـ Grid والقواعد البصرية المعتمدة.",
        },
        {
          id: "junior-day-10",
          title: "Preparing Social Media Templates",
          url: "https://www.canva.com/",
          note: "يجهز قوالب قابلة لإعادة الاستخدام لمنشورات وقصص السوشيال ميديا. ينظم المساحات والصور والعناوين والعناصر الثابتة بحيث يستطيع فريق المحتوى استخدامها بسهولة.",
        },
        {
          id: "junior-day-11",
          title: "Creating Brand Mockups",
          url: "https://www.adobe.com/learn/photoshop",
          note: "يضع عناصر الهوية على نماذج تطبيقية مثل التغليف والمطبوعات والواجهات. يراجع دقة الشعار والألوان والنسب، ويعرض التطبيقات على Senior Designer قبل اعتمادها.",
        },
        {
          id: "junior-day-12",
          title: "Applying Design Feedback",
          url: "https://www.figma.com/best-practices/",
          note: "يراجع ملاحظات المصمم المسؤول ويحدد التعديلات المطلوبة في الألوان والخطوط والتكوين والعناصر. ينفذ التعديلات ويحافظ على تنظيم النسخ السابقة والحالية.",
        },
        {
          id: "junior-day-13",
          title: "Updating Brand Guidelines",
          url: "https://www.canva.com/docs/brand-guidelines/",
          note: "يساعد في إعداد أو تحديث صفحات Brand Guidelines، مثل Logo Usage وColor Palette وTypography وGraphic Elements. يتأكد من أن الأمثلة مطابقة للملفات المعتمدة.",
        },
        {
          id: "junior-day-14",
          title: "Organizing and Delivering Brand Assets",
          url: "https://helpx.adobe.com/illustrator/using/saving-artwork.html",
          note: "ينظم ملفات الهوية والصيغ المختلفة داخل مجلدات واضحة، ويجهز AI وEPS وSVG وPDF وPNG حسب متطلبات المشروع. ينفذ مراجعة نهائية للملفات قبل إرسالها إلى المسؤول عن التسليم.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Leading Brand Discovery",
          url: "https://www.shopify.com/blog/brand-guidelines",
          note: "يقود جلسات Discovery مع العميل أو فريق الإدارة لفهم أهداف العمل والجمهور والسوق والمنتجات والمنافسين. يحول النتائج إلى Brand Brief ومعايير استراتيجية واضحة توجه المشروع.",
        },
        {
          id: "senior-day-2",
          title: "Reviewing Brand Research and Insights",
          url: "https://www.brandfetch.com/",
          note: "يراجع أبحاث السوق والجمهور وتحليل المنافسين، ويحدد أهم Insights التي يجب أن تنعكس في Positioning والهوية. يطلب بيانات إضافية عندما لا تكفي المعلومات المتاحة لاتخاذ قرار.",
        },
        {
          id: "senior-day-3",
          title: "Defining Brand Positioning and Personality",
          url: "https://www.shopify.com/blog/brand-guidelines",
          note: "يتعاون مع Brand Strategist أو فريق التسويق لتحديد Positioning وBrand Attributes وValue Proposition. يضمن أن تكون القرارات الاستراتيجية واضحة وقابلة للترجمة إلى تجربة بصرية وتواصلية.",
        },
        {
          id: "senior-day-4",
          title: "Setting the Creative Direction",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يحدد الاتجاه الإبداعي للهوية ويعتمد Moodboards وVisual References وPhotography Direction وTypography Direction. يوضح للفريق الحدود الإبداعية ومعايير تقييم المقترحات.",
        },
        {
          id: "senior-day-5",
          title: "Leading Brand Identity Development",
          url: "https://www.behance.net/search/projects/brand%20identity",
          note: "يشرف على تطوير الشعار والألوان والخطوط والأنماط والأيقونات والرسوم والتطبيقات. يراجع تكامل العناصر داخل نظام بصري متماسك بدل تقييم كل عنصر بمعزل عن الآخر.",
        },
        {
          id: "senior-day-6",
          title: "Directing the Design Team",
          url: "https://www.atlassian.com/software/jira",
          note: "يوزع المهام بين Brand Designers وGraphic Designers وIllustrators حسب متطلبات المشروع. يحدد الأولويات ومواعيد التسليم ومعايير الجودة، ويتابع تقدم التنفيذ.",
        },
        {
          id: "senior-day-7",
          title: "Reviewing Brand Concepts",
          url: "https://www.vfs.edu/news/vfs-graphic-design-brand-identity",
          note: "يقيم الاتجاهات الإبداعية وفق Positioning والجمهور والتميز والمرونة وقابلية التطبيق. يختار الاتجاه الأنسب ويشرح للفريق أسباب اعتماده والتعديلات المطلوبة.",
        },
        {
          id: "senior-day-8",
          title: "Approving the Logo and Visual System",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يراجع الشعار وتناسقه مع Color System وTypography وGraphic Elements. يتأكد من أن النظام يعمل على التطبيقات المختلفة ويحافظ على وضوح العلامة وتميزها.",
        },
        {
          id: "senior-day-9",
          title: "Managing Stakeholder Feedback",
          url: "https://www.figma.com/best-practices/",
          note: "يجمع ملاحظات العميل والإدارة والتسويق ويصنفها حسب تأثيرها على الاستراتيجية أو التنفيذ. يحسم التعارضات بالرجوع إلى أهداف المشروع ومعايير الاختيار بدل الاعتماد على الآراء الشخصية.",
        },
        {
          id: "senior-day-10",
          title: "Presenting Brand Concepts",
          url: "https://www.behance.net/",
          note: "يقدم الاتجاهات الإبداعية للعميل أو الإدارة، ويشرح علاقتها بالبحث والتموضع وشخصية العلامة. يعرض التطبيقات الواقعية ويوضح سبب اختيار النظام البصري المقترح.",
        },
        {
          id: "senior-day-11",
          title: "Supervising Brand Applications",
          url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
          note: "يراجع تطبيق الهوية على الموقع والتغليف والمطبوعات والسوشيال ميديا والحملات. ينسق مع UI/UX Designers وMarketing Designers وفرق الإنتاج لضمان الاتساق.",
        },
        {
          id: "senior-day-12",
          title: "Developing Brand Guidelines",
          url: "https://www.canva.com/docs/brand-guidelines/",
          note: "يشرف على إعداد Brand Guidelines التي توضح استراتيجية العلامة وقواعد الشعار والألوان والخطوط والصور والعناصر البصرية ونبرة التواصل. يتأكد من أنها عملية ومفهومة لكل الفرق.",
        },
        {
          id: "senior-day-13",
          title: "Managing Brand Consistency",
          url: "https://mailchimp.com/resources/visual-identity/",
          note: "يراجع المواد الصادرة عبر القنوات المختلفة ويتأكد من الالتزام بالهوية. يحدد حالات الانحراف ويضع إجراءات لتصحيحها، ويوفر الأصول المعتمدة للفرق المسؤولة.",
        },
        {
          id: "senior-day-14",
          title: "Coordinating with Marketing and Product Teams",
          url: "https://www.shopify.com/blog/brand-guidelines",
          note: "يتعاون مع Marketing وProduct وContent وDigital Teams لضمان توافق الهوية مع الحملات وتجربة المنتج والرسائل التسويقية. يحدد كيفية تطبيق الهوية في كل نقطة اتصال مع الجمهور.",
        },
        {
          id: "senior-day-15",
          title: "Handling Brand Refresh Projects",
          url: "https://www.canva.com/learn/your-brand-needs-a-visual-style-guide/",
          note: "يقيم الحاجة إلى تطوير الهوية أو إعادة تموضع العلامة، ويحدد العناصر التي يجب الاحتفاظ بها أو تغييرها. يوازن بين تحديث الصورة الذهنية والحفاظ على عناصر التعرف المتراكمة لدى الجمهور.",
        },
        {
          id: "senior-day-16",
          title: "Managing Brand Asset Libraries",
          url: "https://www.frontify.com/",
          note: "يشرف على تنظيم Brand Assets ونسخ الشعارات والخطوط والقوالب والإرشادات داخل مصدر مركزي. يحدد آلية تحديث الملفات ومشاركتها وصلاحيات استخدامها.",
        },
        {
          id: "senior-day-17",
          title: "Reviewing Production and Delivery Quality",
          url: "https://helpx.adobe.com/illustrator/using/saving-artwork.html",
          note: "يراجع جودة تنفيذ الهوية في الطباعة والتغليف والوسائط الرقمية. يتأكد من صحة الألوان والصيغ والأبعاد وملفات المصدر، ويعالج المشكلات مع الموردين والفرق المنفذة.",
        },
        {
          id: "senior-day-18",
          title: "Mentoring and Improving Design Standards",
          url: "https://www.adobe.com/learn",
          note: "يراجع أعمال الفريق ويقدم Feedback يساعد المصممين على تطوير التفكير الاستراتيجي والبصري. يحسن أساليب البحث والتصميم والعرض والتوثيق، ويرفع مستوى الجودة في مشروعات الهوية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Brand Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي في دراسة العلامة والسوق والمنافسين والجمهور، وجمع المراجع البصرية قبل تحديد الاتجاه الإبداعي.",
          days: [
            {
              id: "ai-research-1",
              title: "Analyzing Brand Briefs and Business Context",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل Brand Brief واستخراج نشاط العلامة والجمهور المستهدف والمنتجات والقيم والأهداف التجارية. يحول المعلومات إلى أسئلة بحثية ونقاط تحتاج إلى توضيح من العميل، ولا يعتبر استنتاجات AI بديلًا عن المعلومات المؤكدة.",
            },
            {
              id: "ai-research-2",
              title: "Researching Competitor Brand Identities",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن المنافسين وتحليل مواقعهم وهوياتهم البصرية ورسائلهم التسويقية، ويجمع النتائج في مقارنة توضح الأنماط المتكررة والاختلافات والفرص المتاحة للعلامة الجديدة. يتحقق من المعلومات من المواقع الرسمية ومصادر السوق.",
            },
            {
              id: "ai-research-3",
              title: "Exploring Brand Positioning and Personality",
              url: "https://claude.ai/",
              note: "يستخدم Claude لتحليل المعلومات المتاحة عن العلامة واقتراح Brand Attributes وBrand Personality وValue Proposition واتجاهات Positioning محتملة، ثم يناقشها مع Brand Strategist أو العميل للتأكد من توافقها مع استراتيجية العمل.",
            },
            {
              id: "ai-research-4",
              title: "Collecting Visual Identity References",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لاستكشاف اتجاهات بصرية من خلال صور Concept تشمل الألوان والتكوينات والتصوير والأشكال والأنماط، ويقارنها بمراجع حقيقية من Behance وPinterest وArtStation قبل اختيار الاتجاه المناسب.",
            },
            {
              id: "ai-research-5",
              title: "Researching Typography and Color Directions",
              url: "https://color.adobe.com/",
              note: "يستخدم أدوات مثل Adobe Color مع AI للمساعدة في استكشاف مجموعات الألوان والعلاقات بينها، ويبحث عن الخطوط المناسبة لطبيعة العلامة واللغات المطلوبة. يراجع التباين وقابلية القراءة والتطبيقات الرقمية والمطبوعة قبل اعتماد النظام.",
            },
            {
              id: "ai-research-6",
              title: "Exploring Brand Naming and Messaging",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتوليد بدائل أولية لأسماء العلامات والـTaglines والرسائل التعريفية بناءً على شخصية العلامة والجمهور. يراجع النطق والمعنى والملاءمة الثقافية، ثم يتحقق من توفر الاسم قانونيًا ورقميًا قبل تقديمه كاقتراح نهائي.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Brand Analysis",
          description:
            "استخدام AI لتحليل الهوية البصرية ومراجعة الشعار والألوان والخطوط والتطبيقات ومدى اتساقها مع شخصية العلامة ومتطلبات المشروع.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Evaluating Brand Positioning Consistency",
              url: "https://claude.ai/",
              note: "يقارن Brand Positioning وBrand Attributes والرسائل التسويقية مع الاتجاه البصري المقترح، ويستخدم Claude لاكتشاف التناقضات المحتملة، مثل هوية تبدو رسمية بينما العلامة تستهدف جمهورًا شابًا بأسلوب تواصل غير رسمي.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyzing Logo Concepts",
              url: "https://chatgpt.com/",
              note: "يعرض بدائل الشعار على أدوات AI للحصول على ملاحظات أولية حول الوضوح والتوازن والتكوين ومدى ارتباط الشكل بنشاط العلامة. يستخدم الملاحظات كوسيلة مساعدة، ثم يفحص الشعار فعليًا في أحجام صغيرة وكبيرة وبالأبيض والأسود.",
            },
            {
              id: "ai-analysis-3",
              title: "Reviewing Color and Typography Systems",
              url: "https://color.adobe.com/",
              note: "يراجع مجموعات الألوان والخطوط ويستخدم أدوات تحليل التباين وإمكانية الوصول للتأكد من وضوح النصوص وسهولة القراءة. يختبر استخدام Primary وSecondary وAccent Colors في تطبيقات مختلفة بدل الاكتفاء بجمال لوحة الألوان.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyzing Brand Applications",
              url: "https://www.figma.com/ai/",
              note: "يستخدم إمكانيات Figma AI للمساعدة في مراجعة وتطوير التصميمات داخل ملفات الهوية، ويقارن تطبيقات الشعار والألوان والخطوط على Social Media وPackaging وPresentations وWebsite Layouts، مع التأكد من الالتزام بقواعد النظام البصري.",
            },
            {
              id: "ai-analysis-5",
              title: "Auditing Brand Consistency Across Channels",
              url: "https://www.frontify.com/",
              note: "يستخدم Frontify لتنظيم أصول العلامة وإرشادات استخدامها، ويستفيد من إمكانيات إدارة الهوية المتاحة لمراجعة الملفات المعتمدة وتوحيد مصادرها. يفحص المصمم المواد المنشورة ويحدد أي اختلافات في الشعار أو الألوان أو الخطوط أو أسلوب التصوير.",
            },
            {
              id: "ai-analysis-6",
              title: "Reviewing Brand Presentation Quality",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly للمساعدة في إعداد بدائل بصرية وخلفيات وعناصر عرض، ثم يراجع الـBrand Presentation من حيث وضوح الفكرة وترابط التطبيقات ومدى تمثيلها للهوية المعتمدة، ويفصل بين الصور التوضيحية والمنتجات أو التطبيقات المنفذة فعليًا.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Brand Design Production",
          description:
            "استخدام أدوات AI لتسريع إنتاج عناصر الهوية البصرية وتطوير الشعارات والأنماط والخامات والتطبيقات، مع الحفاظ على التحكم الإبداعي والمراجعة النهائية للمصمم.",
          days: [
            {
              id: "ai-production-1",
              title: "Generating Brand Moodboards",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لتوليد Moodboard Concepts بناءً على شخصية العلامة والـCreative Direction، ويجرب اتجاهات مختلفة للألوان والتصوير والخامات والتكوينات، ثم ينتقي العناصر المناسبة ويعيد تنظيمها في لوحة مرجعية قابلة للعرض على العميل.",
            },
            {
              id: "ai-production-2",
              title: "Developing Logo Concepts with AI",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم أدوات توليد الصور مثل Adobe Firefly لاستكشاف أفكار وأشكال أولية للشعار، ثم يعيد بناء الفكرة المناسبة داخل Adobe Illustrator باستخدام Vector Shapes وPen Tool وTypography لضمان دقة المسارات وقابلية تغيير الحجم.",
            },
            {
              id: "ai-production-3",
              title: "Generating Brand Graphic Elements",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly لتوليد أفكار للـGraphic Elements والـPatterns والـIllustrations والخلفيات المرتبطة بالهوية، ثم يختار العناصر المتوافقة مع النظام البصري ويعدلها لتصبح قابلة للاستخدام المتكرر عبر التطبيقات.",
            },
            {
              id: "ai-production-4",
              title: "Creating Brand Color and Typography Variations",
              url: "https://www.figma.com/",
              note: "يستخدم Figma مع أدوات AI لتجربة بدائل لتوزيع الألوان والخطوط والعناوين داخل تطبيقات الهوية، وينشئ Variations للـSocial Posts وPresentation Layouts وBrand Collateral، ثم يراجع تناسقها مع Design System المعتمد.",
            },
            {
              id: "ai-production-5",
              title: "Producing Brand Mockups",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم Adobe Photoshop مع أدوات Generative AI لتجهيز Mockups للعبوات والمطبوعات والمنتجات والواجهات، ويطبق عليها الشعار والعناصر المعتمدة باستخدام Smart Objects وLayer Compositions، مع مراجعة دقة ظهور الشعار والألوان والنسب.",
            },
            {
              id: "ai-production-6",
              title: "Creating Brand Photography Concepts",
              url: "https://www.midjourney.com/",
              note: "يولد باستخدام Midjourney اتجاهات للـBrand Photography تشمل أسلوب التصوير والإضاءة والخلفيات وتكوين الصور وطبيعة الأشخاص أو المنتجات الظاهرة، ثم يحول الاتجاه المعتمد إلى Visual References واضحة لفريق التصوير أو الإنتاج.",
            },
            {
              id: "ai-production-7",
              title: "Preparing Brand Guidelines",
              url: "https://www.canva.com/",
              note: "يستخدم Canva مع أدوات الكتابة والتصميم المدعومة بالذكاء الاصطناعي لتجهيز مسودة صفحات Brand Guidelines، تشمل Logo Usage وColor Palette وTypography وGraphic Elements وBrand Applications، ثم يراجع القيم والأمثلة ويطابقها مع ملفات الهوية النهائية.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Brand Design Automation",
          description:
            "أتمتة المهام المتكررة في إنتاج مواد الهوية وتنظيم الأصول ومراجعة الملفات وتحديث القوالب وإدارة طلبات فرق التسويق والتصميم.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Brand Asset Organization",
              url: "https://www.n8n.io/",
              note: "يستخدم n8n لربط نماذج طلبات التصميم بمجلدات التخزين وأدوات إدارة المهام، بحيث يتم تسجيل المشروع وتصنيف نوع المخرجات وإرسال إشعار للفريق وإنشاء مجلدات منظمة للملفات والمراجع.",
            },
            {
              id: "ai-automation-2",
              title: "Generating Reusable Brand Templates",
              url: "https://www.canva.com/",
              note: "يستخدم Canva Brand Kit والقوالب القابلة لإعادة الاستخدام لتنظيم الشعارات والألوان والخطوط وتطبيقها على تصميمات Social Media وPresentations، ويجهز قوالب موحدة تقلل اختلاف التنفيذ بين أعضاء الفريق.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Design Production with Scripts",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Adobe Illustrator Scripting وواجهات البرمجة المتاحة مع Claude Code أو GitHub Copilot لإنشاء Scripts تنفذ مهام متكررة مثل تجهيز Artboards وتصدير نسخ الشعار بأحجام وصيغ متعددة وتنظيم الملفات، ثم يختبر النتائج قبل اعتمادها.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Brand Content Variations",
              url: "https://www.adobe.com/express/",
              note: "يستخدم Adobe Express وميزات إعادة تغيير حجم التصميمات والقوالب لإعداد نسخ متعددة من المواد البصرية لمقاسات القنوات المختلفة، مع مراجعة أماكن الشعار والنصوص والصور حتى لا تتأثر قواعد الهوية عند تغيير المقاس.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Brand Review Requests",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط Jira مع n8n وأدوات AI لتنظيم طلبات مراجعة التصميم، وتصنيف الملاحظات الواردة من Marketing وContent وProduct Teams، وإرسال المهام إلى المصمم المسؤول مع تسجيل حالة كل تعديل وموافقة.",
            },
            {
              id: "ai-automation-6",
              title: "Maintaining Centralized Brand Assets",
              url: "https://www.frontify.com/",
              note: "يستخدم Frontify لإدارة مكتبة أصول العلامة ومشاركة النسخ المعتمدة من الشعارات والخطوط والقوالب والإرشادات، ويضع آلية لتحديث الملفات وإبلاغ الفرق بالتغييرات لتقليل استخدام نسخ قديمة أو غير معتمدة.",
            },
          ],
        },

        appBuilder: {
          title: "AI Brand Identity Builders",
          description:
            "استخدام منصات AI لبناء نماذج أولية للهويات التجارية والشعارات والمواد التسويقية والقوالب، ثم تطوير النتائج إلى نظام هوية متكامل قابل للاستخدام.",
          days: [
            {
              id: "ai-builder-1",
              title: "Building Brand Identities with Looka",
              url: "https://looka.com/",
              note: "يستخدم Looka لإدخال اسم العلامة ونشاطها واختيار الاتجاهات البصرية والألوان، ثم يستكشف بدائل للشعار وتطبيقات الهوية وBrand Kit. يراجع النتائج ويعيد تصميم العناصر التي تحتاج إلى تميّز أو ضبط قبل استخدامها تجاريًا.",
            },
            {
              id: "ai-builder-2",
              title: "Generating Brand Kits with Brandmark",
              url: "https://brandmark.io/",
              note: "يستخدم Brandmark لتوليد أفكار للشعارات ومجموعات الألوان والخطوط وتطبيقات الهوية بناءً على وصف العلامة، ثم يقارن البدائل بالـBrand Brief ويستخدم المخرجات كنقطة بداية للتطوير وليس كنظام هوية نهائي دون مراجعة.",
            },
            {
              id: "ai-builder-3",
              title: "Building Visual Assets with Adobe Express",
              url: "https://www.adobe.com/express/",
              note: "يستخدم Adobe Express لإنشاء مواد تسويقية وقوالب بصرية متناسقة مع الهوية، ويستفيد من أدوات التصميم والتوليد المدعومة بالذكاء الاصطناعي لتجهيز Social Media Posts وFlyers وPresentations بسرعة.",
            },
            {
              id: "ai-builder-4",
              title: "Building Brand Designs with Canva",
              url: "https://www.canva.com/magic/",
              note: "يستخدم Canva Magic Studio وBrand Kit لإنشاء وتعديل تصميمات الهوية والمواد التسويقية، ويجهز قوالب موحدة لفريق التسويق مع ضبط الألوان والخطوط والشعارات والعناصر المعتمدة.",
            },
            {
              id: "ai-builder-5",
              title: "Creating AI-Assisted Graphic Designs with Kittl",
              url: "https://www.kittl.com/",
              note: "يستخدم Kittl لإنشاء تصميمات Graphic وTypography وIllustrations وPatterns بمساعدة أدوات AI، ويستفيد منه في تطوير أفكار التغليف والملصقات والملابس والمواد المطبوعة التي تحتاج إلى أسلوب بصري مميز.",
            },
            {
              id: "ai-builder-6",
              title: "Building Brand Presentation Systems",
              url: "https://www.figma.com/",
              note: "يستخدم Figma مع أدوات AI لبناء ملفات منظمة تعرض الشعار والألوان والخطوط والتطبيقات والقواعد البصرية، ويحولها إلى Components وStyles قابلة لإعادة الاستخدام والتحديث مع تطور الهوية.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent for Brand Design",
          description:
            "توظيف Coding Agents وAI Agents المتصلة بأدوات التصميم والملفات وواجهات البرمجة لتنفيذ مهام متعددة الخطوات في تنظيم وإنتاج ومراجعة أصول الهوية التجارية.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Analyzing Brand Project Documentation",
              url: "https://claude.ai/",
              note: "يستخدم Claude أو ChatGPT لتحليل Brand Brief وBrand Guidelines وملفات المشروع، ويستخرج أسماء الألوان والخطوط وقواعد الشعار والتطبيقات المطلوبة، ثم ينشئ ملخصًا منظمًا يوضح المتطلبات والعناصر الناقصة قبل بدء الإنتاج.",
            },
            {
              id: "ai-agent-single-2",
              title: "Generating Brand Design Production Scripts",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أو Claude Code لإنشاء Scripts تساعد في تجهيز ملفات الهوية، مثل توليد مجلدات المشروع وتسمية الأصول وتجهيز ملفات SVG وPNG بأحجام متعددة، مع اختبار الملفات الناتجة والتأكد من سلامة التصدير.",
            },
            {
              id: "ai-agent-single-3",
              title: "Building Brand Assets Programmatically",
              url: "https://www.adobe.io/",
              note: "يربط Coding Agent بواجهات البرمجة المتاحة في أدوات التصميم لإنشاء أو تعديل عناصر قابلة للتوليد برمجيًا، مثل SVG وDesign Tokens وملفات الألوان والخطوط، ثم يراجع المصمم التكوينات والنتائج بصريًا.",
            },
            {
              id: "ai-agent-single-4",
              title: "Generating Brand Application Variations",
              url: "https://www.figma.com/developers/api",
              note: "يستخدم Figma API مع Agent متصل بالأدوات لإنشاء أو تحديث عناصر وملفات تصميم وفق بيانات الهوية، مثل ألوان العلامة ومكوناتها والقوالب المتكررة. يراجع المصمم ترتيب العناصر والتباعد والتطبيقات قبل نشر أي تحديث.",
            },
            {
              id: "ai-agent-single-5",
              title: "Auditing Brand Asset Libraries",
              url: "https://www.frontify.com/",
              note: "يكلف الـAgent بمراجعة قوائم الملفات والأصول ومقارنة أسماء النسخ وتواريخها والبيانات الوصفية مع سجل الملفات المعتمدة، ويجهز تقريرًا يحدد الملفات القديمة أو المكررة أو الناقصة دون حذف أو استبدال أي أصل معتمد تلقائيًا.",
            },
            {
              id: "ai-agent-single-6",
              title: "Preparing Brand Delivery Packages",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Agent لتنظيم ملفات التسليم وتجهيز نسخ الشعار والألوان والخطوط والأصول بالصيغة المطلوبة، وإنشاء قائمة تحقق للملفات الناقصة، ثم يراجع المصمم حقوق استخدام الخطوط والصور ودقة الملفات قبل التسليم.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Brand Design Workflow",
          description:
            "تقسيم مشروع بناء الهوية التجارية بين Agents متخصصة في البحث والتحليل والتنفيذ والإشراف، مع تنسيق انتقال النتائج بينها ومراجعة المصمم للقرارات الإبداعية والاستراتيجية.",
          agents: {
            researchAgent: {
              title: "Brand Research Agent",
              description:
                "مسؤول عن تحليل الـBrand Brief وجمع معلومات السوق والمنافسين والمراجع البصرية واقتراح اتجاهات أولية للهوية.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collecting Brand and Market Information",
                  url: "https://www.perplexity.ai/",
                  note: "يستقبل بيانات العلامة ويبحث عن نشاطها والسوق المستهدف والمنافسين والاتجاهات البصرية المرتبطة بالمجال، ويجمع المعلومات من المواقع الرسمية ومصادر السوق في ملف بحث منظم مع روابط للتحقق.",
                },
                {
                  id: "multi-research-2",
                  title: "Analyzing Competitor Visual Identities",
                  url: "https://www.brandfetch.com/",
                  note: "يجمع أمثلة لهويات المنافسين ويصنف الشعارات والألوان والخطوط والصور والتطبيقات، ويحدد أوجه التشابه والاختلاف والأنماط البصرية المتكررة التي يجب مراعاتها عند بناء هوية مميزة.",
                },
                {
                  id: "multi-research-3",
                  title: "Preparing Creative Direction References",
                  url: "https://www.midjourney.com/",
                  note: "يستخدم Midjourney لتوليد مقترحات بصرية أولية للـMoodboards والـCreative Directions، ويجهز أكثر من اتجاه يوضح الاختلاف في الألوان والتكوين والتصوير والأسلوب الفني ليختار المصمم الأنسب.",
                },
              ],
            },

            analysisAgent: {
              title: "Brand Analysis Agent",
              description:
                "مسؤول عن مقارنة المقترحات البصرية بمتطلبات العلامة وتحليل الشعار والألوان والخطوط والتطبيقات واكتشاف مشكلات الاتساق.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Evaluating Brand Strategy Alignment",
                  url: "https://claude.ai/",
                  note: "يقارن المقترحات الإبداعية مع Brand Positioning وBrand Personality والجمهور المستهدف، ويحدد إذا كانت العناصر البصرية تعبر عن الرسائل والقيم المطلوبة، ثم يقدم ملاحظات تشرح نقاط التوافق والتعارض.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Reviewing Logo and Visual System",
                  url: "https://www.adobe.com/products/illustrator.html",
                  note: "يراجع ملفات الشعار والنظام البصري ويحلل وضوح الشعار وتناسق الألوان والخطوط والعناصر المساندة، ويجهز قائمة بالمشكلات الفنية والبصرية التي تحتاج إلى تعديل داخل برامج التصميم.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Checking Brand Application Consistency",
                  url: "https://www.figma.com/",
                  note: "يقارن تصميمات الموقع والسوشيال ميديا والمطبوعات والتغليف مع قواعد الهوية، ويحدد الاختلافات في استخدام الشعار والألوان والخطوط والتباعد، ثم يصنفها حسب الأولوية وتأثيرها على اتساق العلامة.",
                },
              ],
            },

            executionAgent: {
              title: "Brand Design Execution Agent",
              description:
                "مسؤول عن تجهيز ملفات الهوية والقوالب والعناصر البصرية والتطبيقات المتفق عليها باستخدام أدوات التصميم والواجهات البرمجية.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Creating Brand Graphic Assets",
                  url: "https://www.adobe.com/products/illustrator.html",
                  note: "يستخدم أدوات التصميم وScripts المساعدة لإنتاج عناصر الهوية مثل SVG Assets وPatterns وIcons وGraphic Elements، ويطبق القيم والألوان المعتمدة مع الحفاظ على تنظيم الملفات وقابلية تعديلها.",
                },
                {
                  id: "multi-execution-2",
                  title: "Producing Brand Mockups and Applications",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "ينفذ تطبيقات الهوية على نماذج التغليف والمطبوعات والمواد التسويقية، ويستخدم Photoshop وSmart Objects لتجهيز Mockups متعددة مع تحديث الشعار والألوان وفق الملفات المعتمدة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Building Reusable Brand Templates",
                  url: "https://www.canva.com/",
                  note: "يجهز قوالب قابلة لإعادة الاستخدام للمنشورات والعروض التقديمية والمواد التسويقية، ويطبق Brand Kit والعناصر المعتمدة، ثم يختبر القوالب للتأكد من سهولة استخدامها بواسطة فرق التسويق والمحتوى.",
                },
                {
                  id: "multi-execution-4",
                  title: "Preparing Brand Guidelines and Assets",
                  url: "https://www.figma.com/",
                  note: "يجمع ملفات الشعار والألوان والخطوط وقواعد الاستخدام والتطبيقات داخل ملف منظم، ويجهز صفحات Brand Guidelines مع أمثلة صحيحة للاستخدامات المسموحة وغير المسموحة، ثم يرسل النسخة للمراجعة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Brand Design Supervisor Agent",
              description:
                "مسؤول عن تنسيق الـAgents ومراجعة مخرجات البحث والتحليل والتنفيذ والتأكد من اكتمال متطلبات المشروع قبل عرضه على Brand Designer أو Art Director.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinating Brand Design Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم مراحل المشروع وتوزيع المهام بين Research Agent وAnalysis Agent وExecution Agent، ويضمن انتقال الـBrand Brief والمراجع والقرارات المعتمدة إلى المرحلة التالية دون فقدان السياق.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Reviewing Brand Identity Deliverables",
                  url: "https://www.figma.com/",
                  note: "يجمع نتائج التنفيذ ويقارنها بالـBrand Brief والـBrand Guidelines، ويراجع اكتمال ملفات الشعار والألوان والخطوط والتطبيقات، ثم يحدد العناصر التي تحتاج إلى تعديل أو مراجعة بشرية.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Managing Brand Revision Cycles",
                  url: "https://www.atlassian.com/software/jira",
                  note: "ينظم الملاحظات الواردة من العميل وBrand Strategist وMarketing Team، ويحول كل ملاحظة إلى مهمة واضحة مرتبطة بالعنصر المطلوب تعديله، ويتابع تنفيذها وإعادة مراجعتها.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Preparing Final Brand Delivery Review",
                  url: "https://www.frontify.com/",
                  note: "يجهز تقريرًا نهائيًا يوضح حالة الهوية والأصول والتطبيقات والملفات والإرشادات، ويحدد النسخ المعتمدة والملفات الناقصة والمشكلات المفتوحة، ثم يطلب موافقة Brand Designer أو Art Director قبل التسليم النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Brand Designer
     * ----------------------------------------------------- */

    skills: [
      "Brand Strategy Understanding",
      "Brand Discovery",
      "Brand Research",
      "Brand Audit",
      "Brand Positioning",
      "Brand Architecture Understanding",
      "Brand Personality Development",
      "Brand Archetype Understanding",
      "Brand Purpose and Values",
      "Brand Vision and Mission",
      "Value Proposition Development",
      "Target Audience Research",
      "Customer Persona Development",
      "Competitor Analysis",
      "Market Research",
      "Brand Differentiation",
      "Brand Naming",
      "Brand Messaging",
      "Brand Voice Development",
      "Tone of Voice Guidelines",
      "Creative Brief Development",
      "Creative Direction",
      "Visual Identity Design",
      "Logo Design",
      "Logo System Development",
      "Visual Concept Development",
      "Moodboard Creation",
      "Visual Research",
      "Art Direction",
      "Color Theory",
      "Brand Color Systems",
      "Typography Systems",
      "Arabic Typography",
      "Bilingual Brand Design",
      "Graphic Elements Development",
      "Pattern Design",
      "Iconography",
      "Illustration Direction",
      "Photography Direction",
      "Image Art Direction",
      "Visual Storytelling",
      "Brand Applications",
      "Packaging Design",
      "Print Design",
      "Social Media Brand Systems",
      "Digital Brand Identity",
      "Website Brand Experience",
      "Brand Campaign Design",
      "Brand Guidelines Development",
      "Brand Book Creation",
      "Brand Consistency Management",
      "Brand Refresh",
      "Brand Repositioning Understanding",
      "Responsive Brand Identity",
      "Design Systems Understanding",
      "Accessibility and Color Contrast",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe InDesign",
      "Figma",
      "Affinity Designer",
      "CorelDRAW",
      "Canva",
      "Mockup Creation",
      "Presentation Design",
      "Design Critique",
      "Creative Problem Solving",
      "Client Communication",
      "Stakeholder Management",
      "Design Team Collaboration",
      "Marketing Team Collaboration",
      "Project Management",
      "Design Handoff",
      "Brand Asset Management",
      "Trademark Research Awareness",
      "Attention to Detail",
      "Strategic Thinking",
      "Visual Communication",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Brand Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / تصميم العلامات التجارية",
      level: "التخصص",
      title: "Brand Designer",
      arabicTitle: "مصمم علامات تجارية",
      intro:
        "مصمم العلامات التجارية مسؤول عن بناء وتطوير الهوية التي تعبّر عن شخصية العلامة التجارية وتميزها في السوق. يجمع بين فهم استراتيجية البراند والتفكير الإبداعي والتصميم البصري، ويعمل على تحويل قيم العلامة ورسالتها إلى نظام متكامل يشمل الشعار والألوان والخطوط والصور والعناصر الرسومية والتطبيقات المختلفة وإرشادات الاستخدام.",
      overview: "نظرة عامة",
      visual: "مصادر بصرية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الدور",
      roleSummary: "ماذا يفعل Brand Designer؟",
      roleSummaryText:
        "يترجم استراتيجية العلامة التجارية وشخصيتها إلى تجربة بصرية متكاملة ومتناسقة. يشارك في البحث وتحليل المنافسين وتطوير الاتجاه الإبداعي، ثم يصمم عناصر الهوية ويطبقها على المواد التسويقية والرقمية والمطبوعة، ويضع Brand Guidelines تساعد الفرق المختلفة على الحفاظ على اتساق العلامة.",
      focus: "المسؤوليات الأساسية",
      focusItems: [
        "فهم العلامة التجارية وأهدافها والجمهور المستهدف والسوق والمنافسين.",
        "المشاركة في Brand Discovery وBrand Audit وتحليل الهوية الحالية.",
        "فهم Brand Positioning وBrand Personality وValue Proposition.",
        "تطوير Creative Direction وMoodboards والاتجاهات البصرية.",
        "تصميم الشعار ونظام الألوان والخطوط والعناصر الرسومية.",
        "تطوير أسلوب التصوير والأيقونات والرسوم والأنماط البصرية.",
        "تطبيق الهوية على التغليف والمطبوعات والمواقع والسوشيال ميديا والحملات.",
        "إنشاء Brand Guidelines وBrand Books وتوثيق قواعد الاستخدام.",
        "مراجعة اتساق الهوية عبر جميع نقاط التواصل مع الجمهور.",
        "التعاون مع فرق التسويق والمحتوى والمنتج والتصميم والإنتاج.",
      ],
      organize: "كيف يعمل التخصص؟",
      organizeText:
        "يبدأ العمل بفهم استراتيجية العلامة والجمهور والسوق، ثم تحويل هذه المعلومات إلى اتجاه إبداعي ونظام بصري. بعد ذلك يتم تصميم عناصر الهوية وتطبيقها واختبارها عبر القنوات المختلفة، ثم توثيق القواعد والأصول داخل Brand Guidelines. قد يشارك Brand Designer في تطوير الاستراتيجية، لكنه يركز بصورة أساسية على ترجمتها إلى هوية وتجربة بصرية متكاملة.",
      sourceTitle: "مصادر التعلم والإلهام",
      sourceHelp:
        "قنوات ومجتمعات ومراجع تساعدك على فهم بناء العلامات التجارية وتطوير الهوية البصرية ومتابعة الأعمال الإبداعية.",
      emptySource: "لا توجد مصادر متاحة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل Brand Designer",
      dayIntro:
        "تعرّف على المهام والمسؤوليات اليومية لمصمم العلامات التجارية حسب مستوى الخبرة.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام Junior متاحة حاليًا.",
      noDaysSenior: "لا توجد مهام Senior متاحة حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "هذا الملف يوضح المهارات والممارسات والمسؤوليات الشائعة في تخصص تصميم العلامات التجارية. قد تختلف طبيعة العمل حسب حجم الشركة ونوع النشاط والفريق ونطاق المشروع.",
      tabList: "أقسام الملف",
      savingNote:
        "طوّر مهاراتك في تصميم العلامات التجارية من خلال دراسة البراندات وتحليل الأسواق وبناء هويات متكاملة وتطبيقها في مشروعات عملية.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Design & Creative / Brand Design",
      level: "Specialization",
      title: "Brand Designer",
      arabicTitle: "Brand Designer",
      intro:
        "A Brand Designer builds and develops visual identities that express a brand's personality and differentiate it in the market. The role combines brand strategy understanding, creative thinking, and visual design to translate brand values and messaging into a cohesive system of logos, colors, typography, imagery, graphic elements, applications, and usage guidelines.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "What Does a Brand Designer Do?",
      roleSummaryText:
        "A Brand Designer translates brand strategy and personality into a cohesive visual experience. The role involves research, competitor analysis, and creative direction, followed by designing identity elements and applying them across marketing, digital, and print materials. Brand Designers also develop guidelines that help teams maintain brand consistency.",
      focus: "Core Responsibilities",
      focusItems: [
        "Understand the brand, its business goals, target audience, market, and competitors.",
        "Participate in brand discovery, brand audits, and existing identity analysis.",
        "Understand brand positioning, personality, and value proposition.",
        "Develop creative directions, moodboards, and visual concepts.",
        "Design logos, color systems, typography, and graphic elements.",
        "Develop photography styles, iconography, illustrations, and visual patterns.",
        "Apply brand identity across packaging, print, websites, social media, and campaigns.",
        "Create brand guidelines and brand books documenting usage rules.",
        "Review brand consistency across all audience touchpoints.",
        "Collaborate with marketing, content, product, design, and production teams.",
      ],
      organize: "How Does the Role Work?",
      organizeText:
        "The process begins with understanding brand strategy, the audience, and the market. These insights are translated into a creative direction and visual system. The designer then develops identity elements, applies and tests them across different channels, and documents the rules and assets in brand guidelines. A Brand Designer may contribute to strategy development, but primarily focuses on translating it into a cohesive visual identity and experience.",
      sourceTitle: "Learning and Inspiration Sources",
      sourceHelp:
        "Channels, communities, and references for understanding brand building, developing visual identities, and exploring creative work.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day as a Brand Designer",
      dayIntro:
        "Explore the daily tasks and responsibilities of a Brand Designer at different experience levels.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No Junior tasks are currently available.",
      noDaysSenior: "No Senior tasks are currently available.",
      dayNumber: "Day",
      profileNote:
        "This profile outlines common skills, practices, and responsibilities in brand design. Actual responsibilities may vary depending on the company, industry, team, and project scope.",
      tabList: "Profile Sections",
      savingNote:
        "Develop your brand design skills by studying brands, analyzing markets, building cohesive identities, and applying them to practical projects.",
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
      "[Brand Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-brand-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Brand Designer] Failed to register profile.");
    return;
  }

  console.info("[Brand Designer] Profile registered successfully.");
})();
