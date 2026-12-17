(() => {
  "use strict";

  /* =========================================================
   * 1. LOGO DESIGN DATA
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
          note: "تعلم Logo Design وBrand Identity والتفكير الاستراتيجي وراء بناء العلامات التجارية، مع مناقشة العلاقة بين المصمم والعميل.",
        },
        {
          id: "youtube-2",
          title: "The Futur Academy",
          url: "https://www.youtube.com/@TheFuturAcademy",
          note: "دروس ومقابلات متخصصة في تصميم الشعارات وتطوير الأفكار الإبداعية وتحويل المفاهيم إلى علامات بصرية مميزة.",
        },
        {
          id: "youtube-3",
          title: "Satori Graphics",
          url: "https://www.youtube.com/@SatoriGraphics",
          note: "شروحات عملية في Logo Design وVector Design وTypography وتقنيات بناء الشعارات باستخدام Illustrator.",
        },
        {
          id: "youtube-4",
          title: "Will Paterson",
          url: "https://www.youtube.com/@willpatersondesign",
          note: "محتوى متخصص في Logo Design وLettering وTypography وتصميم الشعارات النصية والرمزية.",
        },
        {
          id: "youtube-5",
          title: "Adobe Creative Cloud",
          url: "https://www.youtube.com/@AdobeCreativeCloud",
          note: "تعلم تقنيات Illustrator والأدوات المستخدمة في رسم الشعارات وتطوير الأشكال المتجهة وتجهيز الملفات.",
        },
        {
          id: "youtube-6",
          title: "The Logo Geek",
          url: "https://www.youtube.com/@LogoGeek",
          note: "محتوى متخصص في عملية تصميم الشعارات وبناء الهوية والتعامل مع العملاء وتطوير الممارسة المهنية.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "The Futur",
          url: "https://www.facebook.com/thefuturishere/",
          note: "متابعة محتوى التصميم والهوية البصرية والتفكير الإبداعي والعمل الاحترافي مع العملاء.",
        },
        {
          id: "facebook-2",
          title: "Behance",
          url: "https://www.facebook.com/behance/",
          note: "اكتشاف مشاريع الشعارات والهويات البصرية ومتابعة أعمال المصممين المحترفين.",
        },
        {
          id: "facebook-3",
          title: "Adobe",
          url: "https://www.facebook.com/Adobe/",
          note: "متابعة تحديثات أدوات التصميم ومشروعات الهوية البصرية والرسوم المتجهة.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "أفكار ومناقشات حول تصميم الشعارات والهوية البصرية والتفكير الإبداعي.",
        },
        {
          id: "instagram-2",
          title: "Will Paterson",
          url: "https://www.instagram.com/willpatersondesign/",
          note: "نماذج Logo Design وLettering وTypography وتحليلات بصرية للشعارات.",
        },
        {
          id: "instagram-3",
          title: "Behance",
          url: "https://www.instagram.com/behance/",
          note: "استكشاف مشاريع Logo Design وBrand Identity وعروض تقديم الهوية للعملاء.",
        },
        {
          id: "instagram-4",
          title: "It's Nice That",
          url: "https://www.instagram.com/itsnicethat/",
          note: "متابعة الاتجاهات الإبداعية والأعمال المعاصرة في تصميم العلامات والرسوم والتواصل البصري.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Adobe",
          url: "https://www.tiktok.com/@adobe",
          note: "أفكار وتقنيات سريعة في التصميم الإبداعي واستخدام أدوات Adobe.",
        },
        {
          id: "tiktok-2",
          title: "The Futur",
          url: "https://www.tiktok.com/@thefuturishere",
          note: "نصائح حول التفكير التصميمي وتطوير المفاهيم الإبداعية والعمل في مجال Branding.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Logo Geek",
          url: "https://logogeek.uk/",
          note: "مجتمع ومصدر متخصص في تصميم الشعارات، يضم مقالات وموارد وبودكاست عن عملية التصميم وبناء العلامات.",
        },
        {
          id: "community-2",
          title: "Behance",
          url: "https://www.behance.net/",
          note: "عرض مشاريع Logo Design وBrand Identity وبناء Portfolio ومتابعة أعمال المصممين.",
        },
        {
          id: "community-3",
          title: "Dribbble",
          url: "https://dribbble.com/",
          note: "اكتشاف أفكار الشعارات والرموز البصرية وTypography ومشاركة الأعمال التصميمية.",
        },
        {
          id: "community-4",
          title: "AIGA",
          url: "https://www.aiga.org/",
          note: "مجتمع مهني للمصممين يوفر موارد وفعاليات ومحتوى متعلق بممارسة التصميم والتطوير المهني.",
        },
        {
          id: "community-5",
          title: "Graphic Design Stack Exchange",
          url: "https://graphicdesign.stackexchange.com/",
          note: "مناقشة الأسئلة الفنية المتعلقة بالتصميم الجرافيكي والـ Vector Graphics والخطوط وإعداد الملفات.",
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
        title: "Logo Geek — Ultimate Guide to Logo Design",
        url: "https://logogeek.uk/logo-design/resources/",
        note: "مرجع شامل لفهم أنواع الشعارات ومبادئ تصميمها ومراحل العمل من البحث وتطوير الفكرة إلى تقديم الشعار للعميل.",
      },
      {
        id: "knowledge-2",
        title: "Adobe — Design a Logo",
        url: "https://helpx.adobe.com/ae_ar/illustrator/how-to/logo-design.html",
        note: "تعلم بناء شعار باستخدام Vector Shapes وTypography والألوان، مع تنظيم العمل وتجهيز نسخ الشعار للتصدير.",
      },
      {
        id: "knowledge-3",
        title: "Adobe Learn — Branding and Identity",
        url: "https://www.adobe.com/learn/illustrator/paths/branding-and-identity",
        note: "دروس عملية في تصميم الشعارات والهوية البصرية وتطوير الأشكال والخطوط وتطبيقات العلامة التجارية.",
      },
      {
        id: "knowledge-4",
        title: "Adobe — Develop Typographic Logo Variations",
        url: "https://www.adobe.com/learn/illustrator/web/design-typographic-logo",
        note: "تعلم اختيار الخطوط وتعديل Kerning وSpacing ومحاذاة الحروف وتطوير أكثر من معالجة للشعار النصي.",
      },
      {
        id: "knowledge-5",
        title: "Stanford — Designing Logos Using Adobe Illustrator",
        url: "https://uit.stanford.edu/service/techtraining/class/designing-logos-using-adobe-illustrator",
        note: "مرجع أكاديمي يغطي مراحل تصميم الشعار من البحث والرسم الأولي إلى Typography والتكوين والألوان وتجهيز الملفات.",
      },
      {
        id: "knowledge-6",
        title: "Sagi Haviv — Logo Design: From Concept to Presentation",
        url: "https://www.domestika.org/en/courses/1049-logo-design-from-concept-to-presentation",
        note: "دورة متخصصة في تحويل الأفكار إلى شعارات مميزة، وفهم العميل وتطوير الـ Concept واختيار Typography وتقديم الحل التصميمي.",
      },
      {
        id: "knowledge-7",
        title: "The Futur — Logo Design Principles",
        url: "https://www.youtube.com/watch?v=VnBUOjxmn1g",
        note: "مناقشة مبادئ الشعار الجيد، مثل الملاءمة والتميز وسهولة التذكر والبساطة وقابلية الاستخدام بمقاسات مختلفة.",
      },
      {
        id: "knowledge-8",
        title: "AIGA — Design Resources",
        url: "https://www.aiga.org/resources",
        note: "موارد مهنية لفهم ممارسة التصميم والتعامل مع العملاء وأخلاقيات المهنة وتطوير المسار المهني.",
      },
      {
        id: "knowledge-9",
        title: "Google Fonts Knowledge",
        url: "https://fonts.google.com/knowledge",
        note: "فهم Typography وتصنيفات الخطوط وخصائصها وكيفية اختيار الخطوط المناسبة للشعارات النصية.",
      },
      {
        id: "knowledge-10",
        title: "Adobe Typography",
        url: "https://www.adobe.com/creativecloud/design/discover/typography.html",
        note: "التعرف على أساسيات Typography واختيار الخطوط والتعامل مع الحروف والمسافات والتسلسل البصري.",
      },
      {
        id: "knowledge-11",
        title: "WIPO — Global Brand Database",
        url: "https://branddb.wipo.int/",
        note: "البحث في قواعد بيانات العلامات التجارية لفحص العلامات المسجلة ومراجعة التشابهات الأولية قبل اعتماد تصميم شعار.",
      },
      {
        id: "knowledge-12",
        title: "USPTO — Trademark Search",
        url: "https://www.uspto.gov/trademarks/search",
        note: "التعرف على البحث عن العلامات التجارية المسجلة في الولايات المتحدة، وفهم أهمية التحقق القانوني قبل استخدام العلامة.",
      },
      {
        id: "knowledge-13",
        title: "TMview",
        url: "https://www.tmdn.org/tmview/",
        note: "البحث عن العلامات التجارية المسجلة في قواعد بيانات متعددة، للمساعدة في اكتشاف العلامات المتشابهة.",
      },
      {
        id: "knowledge-14",
        title: "Brand New — UnderConsideration",
        url: "https://www.underconsideration.com/brandnew/",
        note: "تحليل مشاريع إعادة تصميم الشعارات والهويات البصرية للعلامات التجارية، ومتابعة ردود الفعل والنقد التصميمي.",
      },
      {
        id: "knowledge-15",
        title: "Logo Design Love",
        url: "https://www.logodesignlove.com/",
        note: "مقالات وأمثلة عن تصميم الشعارات والرموز والعلامات التجارية وتحليل القرارات الإبداعية وراءها.",
      },
      {
        id: "knowledge-16",
        title: "Material Design — Icons",
        url: "https://m3.material.io/styles/icons/overview",
        note: "دراسة بناء الأيقونات وتوحيد الأشكال والأحجام والـ Visual Consistency، وهي معرفة مساعدة عند تصميم الرموز والعلامات.",
      },
      {
        id: "knowledge-17",
        title: "WCAG — Understanding Contrast",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
        note: "فهم التباين وإمكانية قراءة العناصر البصرية، والاستفادة منه عند اختبار وضوح الشعار في الاستخدامات الرقمية.",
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
          note: "رسم أفكار الشعارات والرموز بالقلم والورق، وتجربة التكوينات والأشكال المختلفة قبل تنفيذ التصميم رقميًا.",
        },
        {
          id: "before-2",
          title: "Manual Lettering",
          year: "قديمًا",
          url: "",
          note: "رسم الحروف وتشكيلها يدويًا لإنشاء Wordmarks وشعارات تعتمد على حروف مخصصة بدلًا من استخدام خط جاهز.",
        },
        {
          id: "before-3",
          title: "Physical Logo Mockups",
          year: "قديمًا",
          url: "",
          note: "تنفيذ نماذج مادية للشعار على الورق واللافتات والعبوات والبطاقات لاختبار شكله قبل الإنتاج النهائي.",
        },
        {
          id: "before-4",
          title: "Pantone Physical Color Guides",
          year: 1963,
          url: "https://www.pantone.com/",
          note: "استخدام أدلة الألوان المطبوعة لتحديد درجات دقيقة ومتناسقة للشعار وتجهيزها للطباعة والإنتاج.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "الأداة الأساسية لرسم الشعارات والرموز باستخدام Vector Graphics، مع التحكم في المسارات والأشكال والألوان وإعداد النسخ المختلفة.",
        },
        {
          id: "software-2",
          title: "Adobe Photoshop",
          year: 1988,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور وتجهيز العروض البصرية وتقديم الشعار على Mockups وتطبيقات واقعية.",
        },
        {
          id: "software-3",
          title: "CorelDRAW",
          year: 1989,
          url: "https://www.coreldraw.com/",
          note: "تصميم الشعارات والرسوم المتجهة وتجهيز ملفات العلامات للاستخدام في الطباعة والإنتاج.",
        },
        {
          id: "software-4",
          title: "FontLab",
          year: 1992,
          url: "https://www.fontlab.com/",
          note: "إنشاء وتحرير الخطوط الاحترافية والتحكم في تفاصيل الحروف والمسافات والخصائص الطباعية.",
        },
        {
          id: "software-5",
          title: "Adobe Acrobat",
          year: 1993,
          url: "https://www.adobe.com/acrobat.html",
          note: "مراجعة ملفات PDF وتجهيز عروض تقديم الشعار وBrand Guidelines وملفات التسليم.",
        },
        {
          id: "software-6",
          title: "Adobe InDesign",
          year: 1999,
          url: "https://www.adobe.com/products/indesign.html",
          note: "إعداد عروض تقديم الشعار وBrand Guidelines والملفات متعددة الصفحات وملفات التسليم للطباعة.",
        },
        {
          id: "software-7",
          title: "Glyphs",
          year: 2004,
          url: "https://glyphsapp.com/",
          note: "تصميم وتحرير الخطوط والحروف وإنشاء Letterforms مخصصة عند تطوير شعارات تعتمد على Typography.",
        },
        {
          id: "software-8",
          title: "Brand New",
          year: 2006,
          url: "https://www.underconsideration.com/brandnew/",
          note: "تحليل الشعارات والهويات الجديدة وإعادة تصميم العلامات التجارية ومقارنة الحلول البصرية.",
        },
        {
          id: "software-9",
          title: "Behance",
          year: 2006,
          url: "https://www.behance.net/",
          note: "استكشاف مشاريع Logo Design وBrand Identity ودراسة طريقة عرض المشاريع وبناء Portfolio احترافي.",
        },
        {
          id: "software-10",
          title: "Logobook",
          year: 2009,
          url: "https://www.logobook.com/",
          note: "استكشاف مجموعة من الشعارات والعلامات البصرية للاستلهام ودراسة أنماط Logo Design.",
        },
        {
          id: "software-11",
          title: "Dribbble",
          year: 2009,
          url: "https://dribbble.com/",
          note: "اكتشاف أفكار الشعارات والرموز والـLettering والتكوينات البصرية.",
        },
        {
          id: "software-12",
          title: "FontBase",
          year: 2015,
          url: "https://fontba.se/",
          note: "تنظيم وإدارة مكتبات الخطوط ومعاينتها قبل استخدامها في مشاريع Logo Design.",
        },
        {
          id: "software-13",
          title: "Adobe Fonts",
          year: 2009,
          url: "https://fonts.adobe.com/",
          note: "اكتشاف الخطوط وتجربتها واختيار Typography مناسبة للشعارات النصية والهويات البصرية.",
        },
        {
          id: "software-14",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "البحث عن الخطوط وتجربة التركيبات الطباعية واختيار خطوط مناسبة لتطوير Wordmarks.",
        },
        {
          id: "software-15",
          title: "Procreate",
          year: 2011,
          url: "https://procreate.com/",
          note: "الرسم اليدوي وتطوير الأفكار الأولية للشعارات والرموز والـSketches باستخدام iPad.",
        },
        {
          id: "software-16",
          title: "LogoLounge",
          year: 2001,
          url: "https://www.logolounge.com/",
          note: "قاعدة مرجعية متخصصة في الشعارات والاتجاهات البصرية ومتابعة أعمال المصممين.",
        },
        {
          id: "software-17",
          title: "Inkscape",
          year: 2003,
          url: "https://inkscape.org/",
          note: "برنامج مجاني ومفتوح المصدر لإنشاء وتحرير Vector Graphics والشعارات بصيغ مثل SVG.",
        },
        {
          id: "software-18",
          title: "Pinterest",
          year: 2010,
          url: "https://www.pinterest.com/",
          note: "جمع المراجع البصرية وتنظيم Moodboards واستكشاف اتجاهات الشعارات والرموز والتكوينات.",
        },
        {
          id: "software-19",
          title: "Concepts",
          year: 2013,
          url: "https://concepts.app/",
          note: "تطوير الأفكار والرسم الأولي للشعارات باستخدام مساحة رسم مرنة وأدوات Vector Sketching.",
        },
        {
          id: "software-20",
          title: "PureRef",
          year: 2012,
          url: "https://www.pureref.com/",
          note: "تجميع المراجع البصرية على لوحة واحدة أثناء البحث وتطوير أفكار الشعار والاتجاه الإبداعي.",
        },
        {
          id: "software-21",
          title: "Mockup World",
          year: 2012,
          url: "https://www.mockupworld.co/",
          note: "الحصول على Mockups لعرض الشعار على بطاقات الأعمال والعبوات والملابس واللافتات.",
        },
        {
          id: "software-22",
          title: "Fontpair",
          year: 2018,
          url: "https://www.fontpair.co/",
          note: "اكتشاف تركيبات خطوط متناسقة واختيار أزواج مناسبة للعناوين والنصوص عند تطوير الشعارات النصية.",
        },
        {
          id: "software-23",
          title: "Eagle",
          year: 2017,
          url: "https://eagle.cool/",
          note: "تنظيم المراجع البصرية والشعارات والخطوط والألوان والصور في مكتبة مرئية قابلة للبحث.",
        },
        {
          id: "software-24",
          title: "Artboard Studio",
          year: 2017,
          url: "https://artboard.studio/",
          note: "إنشاء عروض واقعية لتطبيقات الشعار والهوية البصرية على المنتجات والمطبوعات والمواد التسويقية.",
        },
        {
          id: "software-25",
          title: "Affinity",
          year: 2014,
          url: "https://www.affinity.studio/",
          note: "بيئة تصميم احترافية لإنشاء وتحرير Vector Artwork والشعارات والرسوم المتجهة.",
        },
        {
          id: "software-26",
          title: "Fontself Maker",
          year: 2015,
          url: "https://www.fontself.com/",
          note: "تحويل الرسومات والحروف إلى خطوط قابلة للاستخدام، ومفيد في تطوير Lettering مخصص للشعارات.",
        },
        {
          id: "software-27",
          title: "Adobe Color",
          year: 2006,
          url: "https://color.adobe.com/",
          note: "إنشاء Color Palettes وتجربة التناغمات اللونية وتطوير أنظمة ألوان مناسبة للعلامات التجارية.",
        },
        {
          id: "software-28",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "توليد مجموعات ألوان وتجربة بدائل لونية للشعار والهوية البصرية.",
        },
        {
          id: "software-29",
          title: "WIPO Global Brand Database",
          year: 2011,
          url: "https://branddb.wipo.int/",
          note: "البحث الأولي عن علامات تجارية مسجلة ومراجعة العلامات المتشابهة بصريًا أو اسميًا قبل اعتماد التصميم.",
        },
        {
          id: "software-30",
          title: "USPTO Trademark Search",
          year: 2023,
          url: "https://www.uspto.gov/trademarks/search",
          note: "البحث في العلامات التجارية الأمريكية المسجلة، كجزء من التحقق الأولي من العلامة قبل استخدامها.",
        },
        {
          id: "software-31",
          title: "TMview",
          year: 2010,
          url: "https://www.tmdn.org/tmview/",
          note: "البحث في سجلات علامات تجارية متعددة للمساعدة في اكتشاف التشابهات المحتملة.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Looka",
          year: 2016,
          url: "https://looka.com/",
          note: "توليد مقترحات للشعارات اعتمادًا على اسم النشاط والتفضيلات البصرية، مع إمكانية إنشاء Brand Kit وتطبيقات الهوية.",
        },
        {
          id: "ai-2",
          title: "Brandmark",
          year: 2017,
          url: "https://brandmark.io/",
          note: "توليد أفكار للشعارات والرموز والألوان والخطوط اعتمادًا على وصف النشاط والكلمات المفتاحية.",
        },
        {
          id: "ai-3",
          title: "LogoAI",
          year: 2022,
          url: "https://www.logoai.com/",
          note: "إنشاء مقترحات شعارات ومواد للعلامة التجارية، مع أدوات لتطوير تطبيقات الهوية وتصميمات السوشيال ميديا.",
        },
        {
          id: "ai-4",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تطوير أفكار الشعارات وكتابة Creative Briefs واقتراح الرموز والمعاني وتحليل المنافسين وصياغة Prompts للتصميم.",
        },
        {
          id: "ai-5",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد اتجاهات بصرية ومفاهيم أولية للشعارات والرموز باستخدام الأوصاف النصية والمراجع البصرية، ثم إعادة بناء التصميم النهائي كـVector.",
        },
        {
          id: "ai-6",
          title: "Recraft",
          year: 2023,
          url: "https://www.recraft.ai/",
          note: "توليد شعارات وأيقونات ورسوم متجهة باستخدام AI، مع إمكانية تصدير SVG ومواصلة تعديل العناصر البصرية.",
        },
        {
          id: "ai-7",
          title: "Ideogram",
          year: 2023,
          url: "https://ideogram.ai/",
          note: "توليد أفكار للشعارات النصية والـWordmarks والتصميمات التي تحتوي على حروف وكلمات، مع ضرورة مراجعة شكل الحروف وإعادة ضبطها.",
        },
        {
          id: "ai-8",
          title: "Logo Diffusion",
          year: 2023,
          url: "https://logodiffusion.com/",
          note: "توليد أفكار شعارات انطلاقًا من وصف نصي أو Sketch أو صورة مرجعية، ثم تطوير النتائج إلى تصميمات قابلة للتعديل.",
        },
        {
          id: "ai-9",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://firefly.adobe.com/",
          note: "توليد وتعديل العناصر البصرية واستكشاف أفكار الرموز والتكوينات، مع إمكانية استكمال العمل داخل تطبيقات Adobe.",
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
        title: "Brand Discovery and Brief Analysis",
        note: "استلم Brief من عميل افتراضي لعلامة تجارية جديدة، واستخرج منه طبيعة النشاط والجمهور المستهدف والقيم والشخصية والانطباع المطلوب. حوّل المعلومات إلى Design Requirements واضحة قبل البدء في الرسم.",
      },
      {
        id: "practice-2",
        title: "Competitor Logo Research",
        note: "حلل شعارات 5 علامات تجارية منافسة في نفس المجال. قارن بين أنواع الشعارات والألوان والخطوط والرموز والأساليب البصرية، وحدد الفرص التي تسمح بتصميم هوية مختلفة دون تقليد المنافسين.",
      },
      {
        id: "practice-3",
        title: "Visual Moodboard Creation",
        note: "أنشئ Moodboard يحتوي على مراجع للألوان والخطوط والأشكال والرموز والأساليب البصرية المناسبة للعلامة. وضّح سبب اختيار كل اتجاه بصري وعلاقته بشخصية البراند.",
      },
      {
        id: "practice-4",
        title: "Logo Concept Exploration",
        note: "ابتكر 10 أفكار أولية لشعار واحد باستخدام Sketches سريعة. جرّب Symbol-based وWordmark وLettermark وCombination Mark، ولا تبدأ بالتنفيذ النهائي قبل استكشاف اتجاهات مختلفة.",
      },
      {
        id: "practice-5",
        title: "Logo Type Selection",
        note: "اختر نوع الشعار المناسب لثلاثة أنشطة مختلفة، مثل شركة تقنية ومطعم وعلامة أزياء. اشرح لماذا يناسب كل نشاط Wordmark أو Symbol أو Combination Mark أو Emblem.",
      },
      {
        id: "practice-6",
        title: "Symbol Design",
        note: "صمم رمزًا بصريًا لعلامة تجارية باستخدام أشكال هندسية بسيطة. اجعل الرمز مرتبطًا بفكرة البراند، وقابلًا للتذكر، وواضحًا دون الاعتماد على تفاصيل كثيرة.",
      },
      {
        id: "practice-7",
        title: "Lettermark Construction",
        note: "صمم شعارًا يعتمد على أول حرفين من اسم شركة. جرّب دمج الحروف أو تداخلها أو بناء شكل هندسي منها، مع الحفاظ على وضوح الحروف وسهولة تمييزها.",
      },
      {
        id: "practice-8",
        title: "Wordmark Typography Design",
        note: "أنشئ Wordmark يعتمد على اسم العلامة فقط. اختبر عدة خطوط، ثم عدّل المسافات والنسب وسُمك الحروف وبعض تفاصيلها للوصول إلى معالجة Typography مميزة.",
      },
      {
        id: "practice-9",
        title: "Custom Lettering",
        note: "اختر اسم علامة تجارية وصمم حروفه يدويًا بدل الاعتماد على خط جاهز. استخدم Vector Paths لتعديل أشكال الحروف وتحقيق توازن بصري بينها.",
      },
      {
        id: "practice-10",
        title: "Negative Space Logo",
        note: "صمم شعارًا يوظف Negative Space لإظهار معنى إضافي داخل الرمز. تأكد أن الفكرة الثانية مفهومة دون التأثير على قراءة الشكل الأساسي.",
      },
      {
        id: "practice-11",
        title: "Geometric Logo Construction",
        note: "أنشئ رمزًا باستخدام دوائر ومربعات وخطوط وأشكال هندسية. استخدم Grid وGeometric Proportions لبناء شكل متوازن، ثم اختبر ما إذا كانت الشبكة تحسن التصميم فعلًا أم تقيده.",
      },
      {
        id: "practice-12",
        title: "Organic Logo Exploration",
        note: "صمم رمزًا يعتمد على أشكال عضوية أو طبيعية لعلامة في مجال الغذاء أو العناية أو البيئة. حافظ على بساطة الشكل وقابليته للاستخدام في أحجام مختلفة.",
      },
      {
        id: "practice-13",
        title: "Monogram Logo Design",
        note: "أنشئ Monogram من حروف اسم مؤسس أو شركة. اختبر أكثر من طريقة لدمج الحروف، ووازن بين الجاذبية البصرية والقدرة على قراءة الحروف.",
      },
      {
        id: "practice-14",
        title: "Icon Simplification",
        note: "خذ رسمًا معقدًا وحوّله إلى رمز بسيط يصلح كشعار. احذف التفاصيل غير الضرورية مع الاحتفاظ بالخصائص البصرية التي تجعل الرمز قابلًا للتعرف.",
      },
      {
        id: "practice-15",
        title: "Logo Scalability Test",
        note: "اختبر الشعار بأحجام متعددة، من Favicon صغير إلى لافتة كبيرة. راقب وضوح التفاصيل والمسافات وسُمك الخطوط، وعدّل العناصر التي تفقد وضوحها عند التصغير.",
      },
      {
        id: "practice-16",
        title: "Black and White Logo Test",
        note: "حوّل الشعار إلى نسخة أحادية اللون واختبر مدى نجاحه دون الاعتماد على الألوان. تأكد من وضوح الشكل وتباينه وإمكانية استخدامه في الطباعة والخلفيات المختلفة.",
      },
      {
        id: "practice-17",
        title: "Color Direction Exploration",
        note: "أنشئ 3 Color Directions للشعار نفسه، مع توضيح الانطباع الذي يقدمه كل اتجاه. اختبر التباين وسهولة القراءة وملاءمة الألوان لطبيعة النشاط والجمهور.",
      },
      {
        id: "practice-18",
        title: "Logo Variations System",
        note: "أنشئ نظامًا متكاملًا للشعار يتضمن Primary Logo وSecondary Logo وSubmark وIcon. حدد متى تستخدم كل نسخة وكيف تحافظ على اتساق الهوية.",
      },
      {
        id: "practice-19",
        title: "Responsive Logo Design",
        note: "صمم نسخًا متدرجة للشعار للاستخدام في Desktop وMobile وSocial Media وFavicon. حدد العناصر التي يمكن حذفها أو اختصارها مع الحفاظ على هوية العلامة.",
      },
      {
        id: "practice-20",
        title: "Logo Clear Space Rules",
        note: "حدد Clear Space حول الشعار باستخدام وحدة قياس مأخوذة من أحد عناصره. أنشئ مخططًا يوضح المساحة الآمنة التي يجب ألا تتداخل معها عناصر أخرى.",
      },
      {
        id: "practice-21",
        title: "Logo Minimum Size Specification",
        note: "اختبر الحد الأدنى لحجم عرض الشعار في الاستخدامات الرقمية والمطبوعة. وثّق المقاسات التي يظل عندها الشعار مقروءًا، وحدد متى يجب استخدام نسخة مبسطة.",
      },
      {
        id: "practice-22",
        title: "Logo Reproduction on Backgrounds",
        note: "اختبر الشعار على خلفيات بيضاء وسوداء وملونة وصور فوتوغرافية. جهّز النسخ المناسبة لكل حالة، وحدد متى تحتاج إلى نسخة عكسية أو مساحة حماية إضافية.",
      },
      {
        id: "practice-23",
        title: "Logo Mockup Presentation",
        note: "اعرض الشعار على تطبيقات واقعية مثل بطاقة عمل وواجهة متجر وتغليف ومنشور اجتماعي. استخدم Mockups مناسبة لتوضيح الاستخدام، مع عدم السماح للعرض بإخفاء عيوب التصميم الأساسي.",
      },
      {
        id: "practice-24",
        title: "Logo Presentation Deck",
        note: "جهّز عرضًا للعميل يبدأ بالمشكلة ونتائج البحث، ثم Concept وLogo Construction والألوان والخطوط والنسخ والتطبيقات. قدم مبررات تصميمية مرتبطة بالـ Brief بدل الاكتفاء بوصف الشكل.",
      },
      {
        id: "practice-25",
        title: "Logo Design Critique",
        note: "قيّم شعاراتك باستخدام معايير الوضوح والتميّز والملاءمة والتذكر وقابلية الاستخدام. اطلب Feedback من مصممين آخرين، وافصل بين الملاحظات الموضوعية والاختلافات الشخصية في الذوق.",
      },
      {
        id: "practice-26",
        title: "Logo Redesign Challenge",
        note: "اختر شعارًا افتراضيًا يعاني من مشكلات في الوضوح أو التناسب أو الاستخدام الرقمي. أعد تصميمه مع الحفاظ على العناصر التي تمثل قيمة للعلامة، واشرح أسباب كل تغيير.",
      },
      {
        id: "practice-27",
        title: "Logo Design for Different Industries",
        note: "صمم شعارات لثلاث علامات في مجالات مختلفة مثل FinTech وRestaurant وHealthcare. تجنب استخدام الرموز والألوان النمطية دون سبب، وابنِ كل Concept على طبيعة العلامة وجمهورها.",
      },
      {
        id: "practice-28",
        title: "Arabic Logo Design",
        note: "صمم شعارًا عربيًا باستخدام Typography عربية مناسبة لطبيعة البراند. اختبر اتصال الحروف وتوازن الكتل والقراءة، وراعِ الفروق بين الحروف العربية وأشكالها في السياقات المختلفة.",
      },
      {
        id: "practice-29",
        title: "Arabic and English Bilingual Logo",
        note: "أنشئ شعارًا ثنائي اللغة لعلامة تستخدم العربية والإنجليزية. جرّب ترتيبات أفقية ورأسية، واضبط أحجام الخطوط والمسافات لتحقيق توازن دون إجبار اللغتين على تطابق بصري غير طبيعي.",
      },
      {
        id: "practice-30",
        title: "RTL and LTR Logo Applications",
        note: "اختبر استخدام الهوية في تصميمات عربية RTL وإنجليزية LTR. راجع ترتيب الاسم والرمز ومحاذاة العناصر واتجاه التطبيقات دون عكس الشعار نفسه بطريقة تضر بهويته.",
      },
      {
        id: "practice-31",
        title: "Trademark Similarity Research",
        note: "نفّذ بحثًا أوليًا عن شعارات وعلامات مشابهة في المجال والأسواق المستهدفة باستخدام قواعد بيانات العلامات التجارية. وثّق أوجه التشابه والمخاطر المحتملة، ولا تعتبر البحث الأولي بديلًا عن المراجعة القانونية.",
      },
      {
        id: "practice-32",
        title: "Final Logo File Preparation",
        note: "جهّز ملفات التسليم بصيغ AI وEPS وSVG وPDF وPNG، مع نسخ RGB للاستخدام الرقمي وCMYK للطباعة عند الحاجة. نظم الملفات والأسماء والخلفيات، وأرفق Logo Guidelines توضح الاستخدام الصحيح.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "The Logo Looks Generic",
        note: "إذا بدا الشعار مشابهًا لعشرات الشعارات الأخرى، راجع مرحلة البحث والـ Concept بدل الاكتفاء بتغيير اللون أو الخط. ابحث عن Insight خاص بالعلامة، وابتعد عن الرموز الجاهزة والمجازات المستهلكة.",
      },
      {
        id: "troubleshooting-2",
        title: "The Logo Does Not Match the Brand Personality",
        note: "إذا كان الشعار لا يعكس شخصية العلامة، قارن الشكل والألوان والخطوط بالـ Brand Attributes المتفق عليها. أعد تقييم الاتجاه البصري مع العميل، ولا تعتمد على ذوق المصمم وحده.",
      },
      {
        id: "troubleshooting-3",
        title: "The Concept Is Not Communicating the Intended Idea",
        note: "إذا لم يوصل الرمز الفكرة المطلوبة، اختبر ما إذا كان المفهوم واضحًا بصريًا دون شرح طويل. أعد صياغة الفكرة أو جرّب Metaphor بصريًا أبسط، ثم اختبره مع أشخاص من الجمهور المستهدف.",
      },
      {
        id: "troubleshooting-4",
        title: "The Logo Is Too Complicated",
        note: "إذا احتوى الشعار على تفاصيل كثيرة، حدد العناصر التي تخدم التعرف على العلامة واحذف الزخارف غير الضرورية. اختبر النسخة المبسطة في أحجام صغيرة قبل اعتمادها.",
      },
      {
        id: "troubleshooting-5",
        title: "The Logo Is Not Recognizable at Small Sizes",
        note: "إذا اختفت التفاصيل عند التصغير، راجع سمك الخطوط والمسافات الداخلية والتفاصيل الدقيقة. أنشئ Simplified Version أو Responsive Logo بدل إجبار النسخة الأساسية على العمل في كل الأحجام.",
      },
      {
        id: "troubleshooting-6",
        title: "The Logo Is Difficult to Read",
        note: "إذا كان اسم العلامة غير مقروء، راجع نوع الخط والتباعد بين الحروف والتعديلات المخصصة. اختبر القراءة من مسافة وعلى شاشات صغيرة، ووازن بين التميز ووضوح الاسم.",
      },
      {
        id: "troubleshooting-7",
        title: "Poor Typography Kerning",
        note: "إذا بدت المسافات بين الحروف غير متوازنة، افحص Kerning بين كل زوج من الحروف بدل الاعتماد على Tracking عام فقط. راجع الفراغات البصرية الناتجة عن أشكال الحروف وليس المسافات الرقمية وحدها.",
      },
      {
        id: "troubleshooting-8",
        title: "The Symbol and Wordmark Do Not Work Together",
        note: "إذا بدا الرمز منفصلًا عن الاسم، راجع النسب والمحاذاة والمسافة بينهما. اختبر أكثر من Lockup، وتأكد من أن العنصرين يبدوان كجزء من نظام بصري واحد.",
      },
      {
        id: "troubleshooting-9",
        title: "The Logo Looks Unbalanced",
        note: "إذا مال الشعار بصريًا إلى جانب معين، افحص Visual Weight وحجم الكتل والمساحات السلبية. استخدم Grid كأداة للمراجعة، لكن لا تجعل التماثل الهندسي هدفًا على حساب التوازن البصري.",
      },
      {
        id: "troubleshooting-10",
        title: "Negative Space Is Not Working",
        note: "إذا لم يظهر المعنى المخفي داخل الرمز، راجع شكل الفراغ والتباين بين الشكل والخلفية. لا تضف فكرة ثانية إذا كانت ستضعف قراءة الرمز الأساسي أو تحتاج إلى شرح مستمر.",
      },
      {
        id: "troubleshooting-11",
        title: "The Logo Depends Too Much on Color",
        note: "إذا فقد الشعار معناه عند تحويله إلى الأسود والأبيض، راجع اعتماده على التدرجات أو الفروق اللونية فقط. عزز بنية الشكل والتباين الداخلي بحيث يظل قابلًا للتعرف دون اللون.",
      },
      {
        id: "troubleshooting-12",
        title: "Poor Color Contrast",
        note: "إذا كان الشعار غير واضح على خلفية معينة، اختبر Contrast بين عناصره والخلفية. جهّز نسخًا لونية وعكسية وأحادية اللون، ولا تفترض أن لونًا واحدًا يصلح لجميع التطبيقات.",
      },
      {
        id: "troubleshooting-13",
        title: "The Logo Looks Different on Different Backgrounds",
        note: "إذا فقد الشعار وضوحه على الصور أو الخلفيات الداكنة، راجع Background Variations وClear Space. استخدم النسخة المناسبة لكل سياق بدل إضافة حدود أو ظلال عشوائية.",
      },
      {
        id: "troubleshooting-14",
        title: "The Logo Looks Like a Competitor",
        note: "إذا اكتشفت تشابهًا واضحًا مع منافس، قارن الفكرة والبنية والرمز والتكوين وليس الألوان فقط. أعد تطوير Concept مختلف، ووثّق نتيجة البحث الأولي عن العلامات المشابهة.",
      },
      {
        id: "troubleshooting-15",
        title: "The Client Rejects Every Concept",
        note: "إذا رفض العميل جميع المقترحات، اطلب منه تحديد ما لا يناسبه بأمثلة ومعايير واضحة. ارجع إلى الـ Brief والـ Brand Strategy، واكتشف هل المشكلة في التنفيذ أم في اختلاف فهم الهدف من البداية.",
      },
      {
        id: "troubleshooting-16",
        title: "The Client Keeps Changing the Direction",
        note: "إذا تغير اتجاه التصميم باستمرار، أوقف التعديلات المفتوحة وأعد تأكيد نطاق المشروع والجمهور والرسالة والأهداف. وثّق القرارات المعتمدة وحدد أثر تغيير الاتجاه على الوقت والتكلفة.",
      },
      {
        id: "troubleshooting-17",
        title: "Too Many Design Revisions",
        note: "إذا زادت جولات التعديل دون تقدم، صنّف الملاحظات إلى Concept وTypography وColor وExecution. عالج الأسباب الأساسية أولًا، واعرض التعديلات في جولات منظمة مرتبطة بمعايير قبول واضحة.",
      },
      {
        id: "troubleshooting-18",
        title: "The Client Wants to Copy a Reference Logo",
        note: "إذا طلب العميل تقليد شعار آخر، افهم العنصر الذي أعجبه مثل البساطة أو التكوين أو نوع الخط. حوّل المرجع إلى Direction عام، وابتكر Concept أصليًا لا ينسخ عناصر مميزة لعلامة أخرى.",
      },
      {
        id: "troubleshooting-19",
        title: "The Logo Works in Illustrator but Not in Real Use",
        note: "إذا بدا الشعار جيدًا على Artboard لكنه فشل في التطبيق، اختبره على المنتجات والواجهات والتغليف والحسابات الاجتماعية. راجع الحجم والتباين والمساحة المتاحة قبل اعتماد النسخة النهائية.",
      },
      {
        id: "troubleshooting-20",
        title: "Arabic Typography Looks Disconnected",
        note: "إذا ظهرت الحروف العربية غير متصلة أو بتشكيل غير صحيح، تحقق من دعم البرنامج والخط للـ Arabic Shaping واتجاه النص. راجع الحروف المتصلة وأشكالها في أول ووسط وآخر الكلمة.",
      },
      {
        id: "troubleshooting-21",
        title: "Arabic and English Versions Feel Unbalanced",
        note: "إذا بدت النسختان العربية والإنجليزية غير متوازنتين، راجع الارتفاع البصري وكثافة الحروف وطول الكلمات. اضبط حجم كل نسخة ومحاذاتها بصورة مستقلة مع الحفاظ على وحدة الهوية.",
      },
      {
        id: "troubleshooting-22",
        title: "The Logo Breaks in RTL and LTR Layouts",
        note: "إذا ظهرت تطبيقات الهوية بشكل غير صحيح في اللغتين، افصل قواعد اتجاه المحتوى عن تصميم الشعار نفسه. اختبر ترتيب العناصر والمحاذاة في الواجهات العربية والإنجليزية، ولا تعكس الرمز تلقائيًا.",
      },
      {
        id: "troubleshooting-23",
        title: "SVG Export Has Rendering Problems",
        note: "إذا ظهر SVG بشكل مختلف في المتصفح، افحص Paths وClipping Masks وGradients وEmbedded Assets. حوّل النصوص إلى Outlines عند الحاجة، ونظف الملف واختبره في أكثر من Browser.",
      },
      {
        id: "troubleshooting-24",
        title: "Missing Fonts on Another Device",
        note: "إذا تغير شكل الشعار بسبب عدم توفر الخط، احتفظ بملف المصدر القابل للتحرير مع نسخة نهائية محولة إلى Outlines. راجع تراخيص الخطوط ولا ترسل ملفات الخطوط للعميل دون حق استخدامها.",
      },
      {
        id: "troubleshooting-25",
        title: "Vector Paths Are Messy",
        note: "إذا احتوى الملف على نقاط Anchor كثيرة أو منحنيات غير نظيفة، راجع Bezier Handles وPath Direction وShape Construction. قلل النقاط غير الضرورية مع الحفاظ على نعومة المنحنيات ودقة الشكل.",
      },
      {
        id: "troubleshooting-26",
        title: "The Logo Becomes Blurry in Digital Use",
        note: "إذا ظهر الشعار مشوشًا على الشاشة، تأكد من استخدام SVG أو PNG بدقة مناسبة وحجم صحيح. راجع أبعاد التصدير وPixel Alignment، ولا تستخدم صورة صغيرة مكبرة.",
      },
      {
        id: "troubleshooting-27",
        title: "The Printed Logo Has Incorrect Colors",
        note: "إذا اختلفت ألوان الطباعة عن الشاشة، راجع Color Mode وCMYK Profile ومواصفات المطبعة. اطلب Proof عند الحاجة، ولا تعتمد على معاينة RGB وحدها للحكم على النتيجة المطبوعة.",
      },
      {
        id: "troubleshooting-28",
        title: "The Logo Has Unexpected White Background",
        note: "إذا ظهر مربع أبيض حول الشعار، تحقق من إعدادات Transparency أثناء التصدير. صدّر PNG بخلفية شفافة أو SVG مناسب، وافحص الملف الناتج قبل تسليمه.",
      },
      {
        id: "troubleshooting-29",
        title: "Trademark Conflict Risk",
        note: "إذا أظهر البحث الأولي علامة مشابهة في نفس الفئة أو السوق، لا تفترض أن تغيير اللون كافٍ لحل المشكلة. وثّق التشابه وأوقف اعتماد التصميم لحين مراجعة مختص علامات تجارية في الأسواق المعنية.",
      },
      {
        id: "troubleshooting-30",
        title: "Incomplete Final Delivery",
        note: "إذا اكتشف العميل نقصًا في الملفات بعد التسليم، راجع قائمة Deliverables المتفق عليها. جهّز ملفات المصدر والصيغ الرقمية والمطبوعة والنسخ المختلفة ودليل الاستخدام، ثم نفّذ Final Quality Check قبل إغلاق المشروع.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Logo Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Reviewing the Design Brief",
          url: "https://www.adobe.com/creativecloud/design/discover/design-brief.html",
          note: "يبدأ اليوم بمراجعة الـ Design Brief وفهم اسم العلامة ونشاطها وجمهورها والرسالة المطلوبة. يسجل الأسئلة غير الواضحة ويرفعها إلى Senior Designer أو Art Director قبل بدء التنفيذ.",
        },
        {
          id: "junior-day-2",
          title: "Collecting Visual References",
          url: "https://www.behance.net/",
          note: "يجمع مراجع بصرية من المنافسين والأسواق والمجالات القريبة، ويصنفها حسب Typography وColor وSymbols وLogo Styles. يوضح سبب ارتباط كل مرجع بالمشروع بدل جمع صور عشوائية.",
        },
        {
          id: "junior-day-3",
          title: "Preparing Moodboards",
          url: "https://www.adobe.com/creativecloud/design/discover/mood-board.html",
          note: "يجهز Moodboard أو أكثر بناءً على اتجاهات التصميم المعتمدة. يعرض الألوان والخطوط والأشكال والأسلوب البصري المقترح، ثم يراجعها مع المصمم المسؤول.",
        },
        {
          id: "junior-day-4",
          title: "Sketching Initial Concepts",
          url: "https://www.behance.net/search/projects/logo%20sketch",
          note: "يبدأ برسم أفكار أولية للشعار على الورق أو باستخدام أدوات رقمية. يستكشف أكثر من اتجاه، ويبتعد عن تحسين فكرة واحدة مبكرًا قبل استكشاف بدائل مناسبة.",
        },
        {
          id: "junior-day-5",
          title: "Building Vector Logo Drafts",
          url: "https://helpx.adobe.com/illustrator/tutorials.html",
          note: "يحوّل الأفكار المختارة إلى Vector Artwork باستخدام Adobe Illustrator أو أداة مشابهة. يضبط الأشكال والمنحنيات والنقاط والمسافات، ويجهز مسودات قابلة للمراجعة.",
        },
        {
          id: "junior-day-6",
          title: "Exploring Typography Options",
          url: "https://fonts.google.com/",
          note: "يختبر خطوطًا مختلفة لاسم العلامة، ويقارن بين الأوزان والأشكال والمسافات. يجرب Kerning وتعديلات بسيطة على الحروف تحت إشراف المصمم المسؤول.",
        },
        {
          id: "junior-day-7",
          title: "Creating Symbol Variations",
          url: "https://www.adobe.com/learn/illustrator",
          note: "ينفذ بدائل للرمز بناءً على Concept معتمد، ويختبر النسب والفراغات والاتزان. لا يغير الفكرة الأساسية دون الرجوع إلى المسؤول عن المشروع.",
        },
        {
          id: "junior-day-8",
          title: "Preparing Black and White Versions",
          url: "https://helpx.adobe.com/illustrator/using/color.html",
          note: "يجهز نسخًا أحادية اللون للشعار ويفحص وضوحها على خلفيات فاتحة وداكنة. يرفع أي مشكلة في التباين أو التفاصيل إلى Senior Designer.",
        },
        {
          id: "junior-day-9",
          title: "Testing Logo Sizes",
          url: "https://www.adobe.com/learn/illustrator",
          note: "يعرض الشعار بأحجام مختلفة على شاشات وMockups، ويلاحظ الأجزاء التي تفقد وضوحها عند التصغير. يقترح تعديلات أو نسخة مبسطة لمراجعتها.",
        },
        {
          id: "junior-day-10",
          title: "Applying Design Feedback",
          url: "https://www.figma.com/best-practices/",
          note: "يراجع ملاحظات الـ Senior أو Art Director، ويصنفها إلى تعديلات على الشكل أو الخط أو النسب أو الألوان. ينفذ التغييرات المطلوبة ويحافظ على نسخ سابقة للمقارنة.",
        },
        {
          id: "junior-day-11",
          title: "Creating Logo Mockups",
          url: "https://www.adobe.com/learn/photoshop",
          note: "يضع الشعار على تطبيقات مناسبة مثل بطاقة عمل أو عبوة أو واجهة متجر. يتأكد من أن الـ Mockup يوضح الاستخدام الحقيقي ولا يعتمد على مؤثرات تخفي مشكلات التصميم.",
        },
        {
          id: "junior-day-12",
          title: "Preparing Presentation Slides",
          url: "https://www.behance.net/",
          note: "يساعد في تجهيز شرائح عرض الشعار، بما فيها الفكرة والنسخ والألوان والخطوط والتطبيقات. يلتزم بالـ Presentation Structure المعتمد من المصمم المسؤول.",
        },
        {
          id: "junior-day-13",
          title: "Organizing Source Files",
          url: "https://helpx.adobe.com/illustrator/using/packaging-files.html",
          note: "ينظم ملفات Illustrator والنسخ والتجارب والمراجع داخل مجلدات واضحة. يستخدم أسماء ملفات مفهومة ويحافظ على النسخ القابلة للتحرير دون استبدالها بملفات التصدير.",
        },
        {
          id: "junior-day-14",
          title: "Exporting and Quality Checking",
          url: "https://helpx.adobe.com/illustrator/using/asset-export.html",
          note: "يصدر الملفات المطلوبة بصيغ SVG وPDF وPNG وغيرها وفق مواصفات المشروع. يراجع الخلفية الشفافة والألوان والأبعاد وفتح الملفات قبل إرسالها إلى Senior Designer للموافقة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Leading Brand Discovery",
          url: "https://www.interbrand.com/thinking/",
          note: "يقود جلسة Discovery مع العميل أو فريق الاستراتيجية لفهم أهداف العلامة والجمهور والسوق والمنافسين. يحول النتائج إلى Design Brief واضح ومعايير يمكن تقييم الشعار بناءً عليها.",
        },
        {
          id: "senior-day-2",
          title: "Defining the Logo Design Direction",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يحدد الاتجاهات الإبداعية المناسبة ويقرر أنواع الشعارات التي تستحق الاستكشاف. يوازن بين التميز والملاءمة وقابلية التطبيق، ويعتمد حدودًا واضحة للتجارب.",
        },
        {
          id: "senior-day-3",
          title: "Reviewing Competitor and Trademark Research",
          url: "https://www.wipo.int/en/web/global-brand-database",
          note: "يراجع تحليل المنافسين والبحث الأولي عن العلامات المشابهة في الأسواق المستهدفة. يحدد مخاطر التشابه التي تحتاج إلى تغيير Concept أو مراجعة قانونية متخصصة.",
        },
        {
          id: "senior-day-4",
          title: "Developing Creative Concepts",
          url: "https://www.behance.net/search/projects/branding",
          note: "يطور Concepts رئيسية للشعار انطلاقًا من استراتيجية العلامة، ويختبر أكثر من Metaphor أو Visual Direction. يقرر أي الأفكار تستحق الانتقال إلى مرحلة التنفيذ.",
        },
        {
          id: "senior-day-5",
          title: "Directing the Design Team",
          url: "https://www.atlassian.com/team-playbook",
          note: "يوزع مهام البحث والرسم والتجريب على أعضاء الفريق وفق خبراتهم. يحدد المطلوب من كل شخص ومعايير المراجعة ومواعيد تسليم المسودات.",
        },
        {
          id: "senior-day-6",
          title: "Reviewing Logo Construction",
          url: "https://helpx.adobe.com/illustrator/using/drawing-basics.html",
          note: "يراجع جودة البناء الهندسي والمنحنيات والنسب والـ Negative Space والـ Optical Balance. يحدد المشكلات التي تؤثر على جودة الشعار ويقدم توجيهات قابلة للتنفيذ.",
        },
        {
          id: "senior-day-7",
          title: "Approving Typography and Lettering",
          url: "https://fonts.google.com/knowledge",
          note: "يقيم اختيار الخط أو تصميم الحروف المخصصة، ويراجع القراءة وKerning وملاءمة Typography لشخصية العلامة. يعتمد المعالجة النهائية للاسم العربي أو الإنجليزي.",
        },
        {
          id: "senior-day-8",
          title: "Evaluating Logo Concepts",
          url: "https://www.interbrand.com/thinking/",
          note: "يقارن المقترحات وفق الوضوح والتميز والملاءمة وسهولة التذكر وقابلية الاستخدام. يستبعد الأفكار الضعيفة ويحدد نقاط القوة التي يجب الحفاظ عليها في الاتجاه المختار.",
        },
        {
          id: "senior-day-9",
          title: "Presenting Concepts to Stakeholders",
          url: "https://www.behance.net/",
          note: "يعرض Concepts على العميل أو الإدارة مع توضيح المشكلة والفكرة والقرارات التصميمية. يدير النقاش حول أهداف العلامة، ويحول الملاحظات العامة إلى قرارات محددة.",
        },
        {
          id: "senior-day-10",
          title: "Managing Client Feedback and Revisions",
          url: "https://www.figma.com/best-practices/",
          note: "يراجع ملاحظات العميل ويحدد ما إذا كانت تستدعي تعديلًا بصريًا أو إعادة النظر في الاتجاه. يضبط نطاق التعديلات ويمنع تحول المشروع إلى تغييرات غير محدودة دون معايير.",
        },
        {
          id: "senior-day-11",
          title: "Building the Logo System",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يشرف على إعداد Primary Logo وSecondary Logo وSubmark والنسخ الأفقية والرأسية والعكسية. يضمن وجود نظام متماسك يغطي الاستخدامات الرقمية والمطبوعة.",
        },
        {
          id: "senior-day-12",
          title: "Defining Logo Usage Guidelines",
          url: "https://www.canva.com/docs/brand-guidelines/",
          note: "يحدد Clear Space وMinimum Size والألوان المعتمدة والخلفيات والنسخ المسموح بها والاستخدامات الخاطئة. يراجع أن القواعد عملية وقابلة للتطبيق بواسطة فرق التصميم والتسويق.",
        },
        {
          id: "senior-day-13",
          title: "Supervising Real-World Applications",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يراجع تطبيق الشعار على التغليف واللافتات والمطبوعات والمواقع والحسابات الاجتماعية. يتأكد من الحفاظ على جودة الهوية في ظروف الإنتاج والاستخدام المختلفة.",
        },
        {
          id: "senior-day-14",
          title: "Coordinating with Brand and Marketing Teams",
          url: "https://www.atlassian.com/team-playbook",
          note: "يتعاون مع Brand Strategist وMarketing Designer وMarketing Team لضمان توافق الشعار مع الهوية الأوسع ورسائل العلامة. يوضح حدود استخدام الشعار وعلاقته ببقية عناصر الهوية.",
        },
        {
          id: "senior-day-15",
          title: "Handling Production and Technical Issues",
          url: "https://helpx.adobe.com/illustrator/using/printing.html",
          note: "يتابع مشكلات الطباعة والتصدير واستخدام ملفات Vector والخطوط والألوان. يراجع مواصفات الموردين ويعتمد الحلول التي تحافظ على جودة الشعار في الإنتاج.",
        },
        {
          id: "senior-day-16",
          title: "Final Quality Assurance",
          url: "https://helpx.adobe.com/illustrator/using/asset-export.html",
          note: "ينفذ مراجعة نهائية للشعار ونسخه وملفاته وتطبيقاته. يتحقق من اتساق الألوان والنسب والأسماء والصيغ، ويعتمد التسليم بعد التأكد من استيفاء متطلبات المشروع.",
        },
        {
          id: "senior-day-17",
          title: "Managing Project Scope and Timeline",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يتابع مراحل المشروع والمواعيد وجولات التعديل واعتمادات العميل. يحدد أولويات العمل ويعالج التأخير أو توسع النطاق بالتنسيق مع Project Manager أو Account Manager.",
        },
        {
          id: "senior-day-18",
          title: "Mentoring and Improving Design Standards",
          url: "https://www.adobe.com/learn",
          note: "يراجع أعمال المصممين الأقل خبرة ويشرح أسباب التعديلات المطلوبة. يطور معايير مراجعة الشعار وتنظيم الملفات والعروض والتسليم، ويساعد الفريق على تحسين جودة التفكير التصميمي.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Logo Research",
          description:
            "استخدام الذكاء الاصطناعي في فهم العلامة التجارية والبحث عن المنافسين والمراجع البصرية واستكشاف الاتجاهات المناسبة لتصميم شعار مميز.",
          days: [
            {
              id: "ai-research-1",
              title: "AI Brand Brief Analysis",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل Design Brief واستخراج اسم العلامة ونشاطها والجمهور المستهدف وقيمها وشخصيتها والرسالة التي يجب أن يعبر عنها الشعار. يطلب من الأداة تحديد المعلومات الناقصة والأسئلة التي تحتاج إلى إجابات من العميل، ثم يراجع المصمم التحليل قبل تحديد الاتجاه الإبداعي.",
            },
            {
              id: "ai-research-2",
              title: "AI Competitor Logo Research",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن العلامات المنافسة والشعارات المستخدمة في السوق المستهدف، ويجمع الروابط والمصادر المتاحة. يستعين بـ ChatGPT لتحليل الأنماط المتكررة في الرموز والألوان والخطوط وأنواع الشعارات، بهدف تحديد فرص التميز وتجنب التشابه البصري.",
            },
            {
              id: "ai-research-3",
              title: "AI Visual Reference Discovery",
              url: "https://www.behance.net/",
              note: "يجمع مراجع Logo Design من Behance ومواقع التصميم، ويستخدم ChatGPT أو Claude لتصنيفها حسب نوع الشعار مثل Wordmark وLettermark وPictorial Mark وAbstract Mark وEmblem. يحدد المصمم المراجع التي تخدم طبيعة العلامة بدل تقليد تصميم موجود.",
            },
            {
              id: "ai-research-4",
              title: "AI Logo Concept Exploration",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney أو Adobe Firefly لاستكشاف أفكار رمزية وMetaphors مرتبطة باسم العلامة ونشاطها وقيمها. يولد اتجاهات بصرية متعددة تساعد المصمم على التفكير في أشكال جديدة، مع اعتبارها مراجع استكشافية وليست شعارات نهائية جاهزة للاستخدام.",
            },
            {
              id: "ai-research-5",
              title: "AI Typography Research",
              url: "https://fonts.google.com/",
              note: "يستخدم ChatGPT أو Claude لاقتراح اتجاهات Typography تتناسب مع شخصية العلامة، مثل الخطوط الهندسية أو الكلاسيكية أو الحديثة أو المخصصة. يبحث المصمم عن الخطوط الفعلية في Google Fonts أو Adobe Fonts، ويختبر دعم العربية واللاتينية ووضوح الحروف وإمكانية تعديلها لتكوين Wordmark مميز.",
            },
            {
              id: "ai-research-6",
              title: "AI Trademark Similarity Research",
              url: "https://branddb.wipo.int/",
              note: "يستعين بالذكاء الاصطناعي لتنظيم نتائج البحث الأولي عن أسماء العلامات والرموز المشابهة، ويستخدم WIPO Global Brand Database للبحث في سجلات العلامات المتاحة. يحدد المصمم الحالات التي تستدعي مراجعة قانونية متخصصة؛ نتائج البحث الأولي لا تمثل تأكيدًا قانونيًا على إمكانية تسجيل الشعار.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Logo Analysis",
          description:
            "استخدام أدوات الذكاء الاصطناعي لتحليل أفكار الشعارات ومراجعة وضوح الرمز والتكوين والخطوط والتناسب وقابلية الاستخدام قبل اعتماد التصميم.",
          days: [
            {
              id: "ai-analysis-1",
              title: "AI Logo Concept Evaluation",
              url: "https://chatgpt.com/",
              note: "يعرض المصمم Concepts مختلفة على ChatGPT أو Claude مع شرح الـ Brief والجمهور المستهدف، ويطلب مقارنة الأفكار من حيث الملاءمة والوضوح والتميز وسهولة التذكر. يستخدم التحليل للحصول على وجهات نظر إضافية، وليس لاختيار الشعار بناءً على تقييم AI وحده.",
            },
            {
              id: "ai-analysis-2",
              title: "AI Symbol Meaning and Interpretation",
              url: "https://chatgpt.com/",
              note: "يعرض الرمز المقترح على نموذج يدعم تحليل الصور مثل ChatGPT Vision أو Claude، ويطلب وصف الانطباع الأول والمعاني المحتملة والأشكال التي قد يراها المشاهد. يقارن المصمم هذه النتائج بالرسالة المقصودة، ويحدد ما إذا كان الرمز يحتاج إلى تبسيط أو إعادة تطوير.",
            },
            {
              id: "ai-analysis-3",
              title: "AI Typography and Letterform Review",
              url: "https://fonts.google.com/",
              note: "يستخدم ChatGPT أو Claude لمراجعة اتجاه الـ Typography وتناسب الحروف مع شخصية العلامة، ثم يفحص المصمم Kerning وTracking وLetter Spacing والـ Optical Balance داخل Illustrator. يهتم بشكل خاص بالحروف العربية والاتصال بينها عند تصميم Wordmarks عربية.",
            },
            {
              id: "ai-analysis-4",
              title: "AI Logo Scalability Review",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم المصمم أدوات تحليل الصور وVision Models للحصول على ملاحظات أولية حول التفاصيل الصغيرة والفراغات والتعقيد البصري، ثم يختبر الشعار فعليًا داخل Illustrator بأحجام مختلفة، مثل Favicon وأيقونة تطبيق وبطاقة عمل ولافتة كبيرة. لا يعتمد على التحليل الآلي بدل اختبار الحجم الحقيقي.",
            },
            {
              id: "ai-analysis-5",
              title: "AI Logo Color and Contrast Analysis",
              url: "https://color.adobe.com/",
              note: "يستخدم Adobe Color وأدوات AI لاقتراح Color Variations وتحليل الانطباع البصري للألوان، ثم يختبر المصمم الشعار بالألوان الأساسية والنسخة الأحادية وعلى خلفيات فاتحة وداكنة. يتأكد من أن الشعار لا يعتمد على اللون وحده حتى يظل واضحًا عند الطباعة بالأبيض والأسود.",
            },
            {
              id: "ai-analysis-6",
              title: "AI Logo Variation Comparison",
              url: "https://chatgpt.com/",
              note: "يجمع المصمم نسخًا مختلفة من الشعار مثل Symbol Variations وTypography Variations وHorizontal وVertical Lockups، ويستخدم ChatGPT Vision أو Claude للمساعدة في وصف الفروق ومراجعة الاتساق. يحدد المصمم النسخ الأقوى وفق معايير المشروع ويعتمد النظام النهائي.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Logo Production",
          description:
            "استخدام أدوات التوليد الذكي في استكشاف الرموز والأشكال والحروف والألوان، ثم تحويل الأفكار المختارة إلى شعارات Vector قابلة للاستخدام والتطوير.",
          days: [
            {
              id: "ai-production-1",
              title: "AI Logo Concept Generation",
              url: "https://firefly.adobe.com/",
              note: "يستخدم Adobe Firefly أو Midjourney لتوليد أفكار بصرية أولية مستوحاة من نشاط العلامة واسمها وشخصيتها. يجرب Prompts مختلفة لاستكشاف Metaphors وSymbols وGeometric Forms، ثم يختار المصمم الأفكار التي يمكن تطويرها إلى شعار أصلي بدل اعتماد الصور المولدة كما هي.",
            },
            {
              id: "ai-production-2",
              title: "AI Symbol and Icon Exploration",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم أدوات Text to Vector Graphic في Adobe Illustrator لاستكشاف أشكال Vector أولية مرتبطة بالـ Logo Concept، ثم يعدل المصمم المسارات والنسب والـ Negative Space ويزيل التفاصيل غير الضرورية. الهدف هو الوصول إلى Symbol بسيط وواضح وقابل للتطبيق بأحجام مختلفة.",
            },
            {
              id: "ai-production-3",
              title: "AI Wordmark and Lettering Exploration",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستعين المصمم بـ ChatGPT أو Claude لاستكشاف اتجاهات معالجة اسم العلامة، ويستخدم Illustrator لتطوير الحروف وتعديل الـ Typography والـ Letterforms. يمكن استخدام AI لتوليد أفكار شكلية، لكن بناء الحروف وضبط المسافات والتفاصيل النهائية يتم داخل أداة Vector.",
            },
            {
              id: "ai-production-4",
              title: "AI Logo Color Exploration",
              url: "https://color.adobe.com/",
              note: "يستخدم Adobe Color مع ChatGPT أو Claude لاستكشاف Color Palettes تناسب شخصية العلامة ومجالها، ويجهز أكثر من Color Variation للشعار. يختبر المصمم النسخ الملونة والأحادية والعكسية ويتأكد من وضوحها على الخلفيات المختلفة.",
            },
            {
              id: "ai-production-5",
              title: "AI Logo Mockup Generation",
              url: "https://www.adobe.com/products/photoshop/generative-fill.html",
              note: "يستخدم Photoshop Generative Fill وAdobe Firefly لتجهيز بيئات عرض واقعية للشعار على واجهات المتاجر والعبوات واللافتات والمنتجات. يضع المصمم ملف الشعار الأصلي داخل الـ Mockup ويتأكد من دقة المنظور والإضاءة وعدم تشويه شكل العلامة.",
            },
            {
              id: "ai-production-6",
              title: "AI Logo Presentation Development",
              url: "https://www.canva.com/magic/",
              note: "يستخدم Canva Magic Studio أو Adobe Express لتسريع إعداد Presentation تعرض الفكرة الإبداعية والرمز والـ Typography والألوان وLogo Variations والتطبيقات. يراجع المصمم ترتيب الشرائح ودقة عرض الشعار ويتأكد من أن العرض يشرح القرارات التصميمية بوضوح.",
            },
            {
              id: "ai-production-7",
              title: "AI Logo System Documentation",
              url: "https://www.frontify.com/",
              note: "يستخدم ChatGPT أو Claude للمساعدة في كتابة وصف استخدام الشعار وقواعد الألوان والنسخ والمسافات والأحجام، ثم ينظم المصمم الـ Logo Assets والـ Brand Guidelines داخل Frontify أو ملف توثيق مناسب. يراجع جميع القواعد بصريًا وفنيًا قبل تسليمها.",
            },
          ],
        },

        automation: {
          title: "AI Logo Design Workflow Automation",
          description:
            "استخدام الأتمتة والذكاء الاصطناعي لتسريع معالجة طلبات تصميم الشعارات وتنظيم Concepts وملفات الهوية وتجهيز النسخ والتسليم.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automated Logo Design Brief Processing",
              url: "https://n8n.io/",
              note: "يبني Workflow باستخدام n8n يستقبل طلبات تصميم الشعارات من Forms أو Project Management Tools، ثم يرسل بيانات الـ Brief إلى OpenAI API أو Claude API لاستخراج اسم العلامة والنشاط والجمهور والـ Deliverables والموعد النهائي. ينشئ ملخصًا للمصمم ويطلب مراجعة البيانات الناقصة قبل بدء المشروع.",
            },
            {
              id: "ai-automation-2",
              title: "Automated Logo Reference Collection",
              url: "https://n8n.io/",
              note: "يربط n8n بمصادر البيانات المسموح باستخدامها لتجميع روابط المراجع والملفات التي يضيفها الفريق، ثم يستخدم نموذج AI لتصنيفها حسب نوع الشعار أو الـ Visual Style أو المجال. ينظم النتائج في Research Board مع الاحتفاظ بمصدر كل مرجع.",
            },
            {
              id: "ai-automation-3",
              title: "Automated Logo Variations Export",
              url: "https://helpx.adobe.com/illustrator/using/automation-actions-scripts.html",
              note: "يستخدم Illustrator Actions وScripts لتصدير نسخ الشعار بألوان وأحجام وصيغ مختلفة، مثل SVG وPDF وPNG، ويمكنه الاستعانة بـ Claude Code أو Cursor لكتابة Scripts تساعد في تكرار عمليات التصدير. يختبر المصمم السكربت على ملفات تجريبية ويتأكد من صحة كل نسخة.",
            },
            {
              id: "ai-automation-4",
              title: "Automated Logo File Naming and Organization",
              url: "https://n8n.io/",
              note: "يستخدم n8n مع Google Drive أو Dropbox لتنظيم ملفات الشعار حسب اسم العميل وإصدار التصميم ونوع النسخة، مثل Primary وSecondary وMonochrome وReversed. يمكن استخدام AI لاقتراح أسماء الملفات وتصنيفها، مع مراجعة المصمم قبل نقل الملفات أو استبدال أي نسخة معتمدة.",
            },
            {
              id: "ai-automation-5",
              title: "Automated Logo Delivery Checklist",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI أو n8n لإنشاء Checklist تلقائية للتأكد من وجود ملفات الشعار الأساسية والنسخ الملونة والأحادية وملفات Vector وملفات العرض وBrand Guidelines. يراجع المصمم الملفات فعليًا قبل اعتماد التسليم؛ وجود الملف في القائمة لا يعني أن جودته صحيحة.",
            },
            {
              id: "ai-automation-6",
              title: "Automated Client Feedback Management",
              url: "https://www.notion.com/product/ai",
              note: "يجمع ملاحظات العميل من أدوات إدارة المشاريع أو نماذج المراجعة، ويستخدم Notion AI أو OpenAI API لتلخيصها وتصنيفها حسب الرمز أو الخط أو الألوان أو الاستخدامات. يحول المصمم الملاحظات إلى تعديلات واضحة ويعتمد أي تغيير في الاتجاه الإبداعي بنفسه.",
            },
          ],
        },

        appBuilder: {
          title: "AI Logo Builders",
          description:
            "استخدام منصات AI المتخصصة في إنشاء الشعارات واقتراح أنظمة الهوية البصرية من اسم العلامة ونشاطها وتفضيلاتها، ثم مراجعة النتائج وتطويرها إلى Logo System احترافي.",
          days: [
            {
              id: "ai-appbuilder-1",
              title: "Build Logos with Looka",
              url: "https://looka.com/",
              note: "يستخدم Looka لإدخال اسم العلامة ومجالها واختيار تفضيلات الألوان والرموز والأنماط البصرية، ثم يحصل على اقتراحات متعددة للشعار وBrand Kit. يختار المصمم الاتجاهات القابلة للتطوير، ويفحص إمكانية تمييز الشعار وتعديله قبل استخدامه في مشروع حقيقي.",
            },
            {
              id: "ai-appbuilder-2",
              title: "Build Logos with Brandmark",
              url: "https://brandmark.io/",
              note: "يستخدم Brandmark لتوليد أفكار للشعارات من اسم العلامة والكلمات المفتاحية والألوان والأنماط المطلوبة. يستكشف البدائل التي تقترحها المنصة ويقيم جودة الرمز والـ Typography والتوازن، ثم يقرر ما إذا كانت الفكرة تستحق إعادة البناء والتطوير داخل Illustrator.",
            },
            {
              id: "ai-appbuilder-3",
              title: "Build Logos with LogoAI",
              url: "https://www.logoai.com/",
              note: "يستخدم LogoAI لإنشاء مقترحات للشعار بناءً على اسم العلامة ومجالها والـ Design Preferences، مع إمكانية استكشاف تطبيقات بصرية ومواد Branding مرتبطة بالشعار. يراجع المصمم مدى ملاءمة النتائج للعلامة ويتأكد من إمكانية الحصول على الملفات والصيغ المناسبة للاستخدام المطلوب.",
            },
            {
              id: "ai-appbuilder-4",
              title: "Build Logos with Tailor Brands",
              url: "https://www.tailorbrands.com/",
              note: "يستخدم Tailor Brands لاستكشاف تصميمات Logo مبنية على بيانات النشاط التجاري وتفضيلات المستخدم، ويقارن بين الأنماط والرموز ومعالجات الاسم المقترحة. يفحص المصمم مدى تميز الشعار وملاءمته للسوق، ولا يعتمد النتيجة لمجرد أنها مولدة تلقائيًا.",
            },
            {
              id: "ai-appbuilder-5",
              title: "Build Logo Concepts with Adobe Illustrator",
              url: "https://www.adobe.com/products/illustrator.html",
              note: "يستخدم Adobe Illustrator مع Text to Vector Graphic لاستكشاف عناصر Vector أولية من وصف نصي، ثم يبني المصمم الرمز النهائي ويضبط المسارات والنسب والـ Negative Space والـ Typography. هذه الطريقة تساعد في تطوير عناصر الشعار، لكنها لا تضمن وحدها إنشاء هوية كاملة أو شعار جاهز للتسجيل.",
            },
            {
              id: "ai-appbuilder-6",
              title: "Build Brand Presentations with Canva",
              url: "https://www.canva.com/magic/",
              note: "يستخدم Canva Magic Studio لتجهيز عروض ومقترحات بصرية حول الشعار، وإنشاء تطبيقات أولية على بطاقات العمل ومواد التسويق ووسائل التواصل. يراجع المصمم دقة استخدام الشعار ويحافظ على النسخ الأصلية المعتمدة داخل العرض.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Logo Design Agent",
          description:
            "استخدام AI Agent لديه صلاحية الوصول إلى ملفات المشروع وأدوات التصميم والـ APIs لتنفيذ مهام متعددة في تحليل ملفات الشعار وإنتاج Variations وتجهيز الأصول والتصدير والفحص الفني، مع بقاء القرارات الإبداعية والاعتماد النهائي لدى المصمم.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "AI Agent Logo Project Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يستخدم Claude Code أو Cursor Agent للوصول إلى ملفات المشروع المسموح بها، وتحليل مجلدات الشعار والنسخ والألوان والصيغ والمراجع. ينشئ تقريرًا يوضح الملفات الموجودة والنسخ الناقصة والتعارضات في أسماء الإصدارات، دون تعديل الأصول المعتمدة قبل موافقة المصمم.",
            },
            {
              id: "ai-agent-single-2",
              title: "AI Agent Logo Variation Production",
              url: "https://www.cursor.com/",
              note: "يكلف المصمم Cursor Agent أو Claude Code بكتابة Scripts للتعامل مع ملفات SVG أو Illustrator عبر الأدوات والواجهات المتاحة، وإنشاء Variations محددة مثل النسخ الأفقية والرأسية والأحادية وتغيير الألوان. يراجع المصمم كل نسخة بصريًا ويتأكد من أن التعديلات لم تغير بنية الشعار أو نسبه.",
            },
            {
              id: "ai-agent-single-3",
              title: "AI Agent Vector File Inspection",
              url: "https://www.anthropic.com/claude-code",
              note: "يستخدم Agent لفحص ملفات SVG وملفات Vector المتاحة من حيث أبعاد Artboard ووجود العناصر ومسارات الملفات وأسماء Layers وبعض الخصائص الفنية. يجهز تقريرًا بالمشكلات المحتملة، بينما تتم مراجعة جودة المنحنيات والـ Optical Balance داخل Illustrator بواسطة المصمم.",
            },
            {
              id: "ai-agent-single-4",
              title: "AI Agent Logo Export Automation",
              url: "https://www.cursor.com/",
              note: "يطلب من Agent إنشاء أو تشغيل Scripts لتصدير الشعار بالصيغ والأحجام المطلوبة، وتجهيز نسخ PNG بخلفيات شفافة وSVG وPDF للطباعة والاستخدام الرقمي. يحتاج التنفيذ إلى اتصال فعلي بأداة التصميم أو ملفات المصدر، ويختبر المصمم الملفات الناتجة قبل اعتمادها.",
            },
            {
              id: "ai-agent-single-5",
              title: "AI Agent Brand Asset Organization",
              url: "https://www.anthropic.com/claude-code",
              note: "يكلف Agent بتنظيم ملفات Logo System والـ Mockups والـ Brand Guidelines داخل مجلدات واضحة، وتوحيد Naming Convention وإعداد قائمة بالأصول الموجودة والناقصة. لا يحذف أو يستبدل الملفات الأصلية، ويحافظ على نسخ المصدر القابلة للتحرير.",
            },
            {
              id: "ai-agent-single-6",
              title: "AI Agent Logo Delivery Quality Check",
              url: "https://www.cursor.com/",
              note: "يستخدم Agent لفحص اكتمال ملفات التسليم والتأكد من وجود النسخ المطلوبة وصحة أسماء الملفات والصيغ والأبعاد والخلفيات الشفافة عند الحاجة. ينشئ تقريرًا بالمشكلات الفنية المحتملة، ثم يراجع المصمم الشعار بصريًا ويتأكد من صحة جميع التطبيقات قبل تسليمه للعميل.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Logo Design Team",
          description:
            "تكوين فريق من AI Agents يتعاون في مراحل تصميم الشعار؛ يبدأ بالبحث عن العلامة والسوق، ثم تحليل الـ Brief والاتجاهات، وبعدها تجهيز عناصر الشعار وملفاته، وأخيرًا مراجعة اكتمال النظام والتسليم. يظل Logo Designer مسؤولًا عن اختيار الـ Creative Concept واعتماد الشكل النهائي.",
          agents: {
            researchAgent: {
              title: "Logo Research Agent",
              description:
                "مسؤول عن جمع معلومات العلامة وتحليل السوق والمنافسين واستكشاف المراجع والاتجاهات البصرية المناسبة للشعار.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collect Brand Brief Information",
                  url: "https://www.perplexity.ai/",
                  note: "يستقبل بيانات العميل ويستخدم نموذج AI مثل Claude أو OpenAI API لاستخراج اسم العلامة والنشاط والجمهور والقيم والشخصية والرسالة المطلوبة. يحدد المعلومات الناقصة ويجهز أسئلة Discovery التي يحتاج المصمم إلى توجيهها للعميل.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Competitor Logos",
                  url: "https://www.behance.net/",
                  note: "يجمع أمثلة لشعارات المنافسين والمجالات القريبة من مصادر متاحة مثل Behance ومواقع العلامات الرسمية، ثم يصنفها حسب Symbol وTypography وColor وLogo Type. يوضح الأنماط المتكررة والفرص التي يمكن أن تساعد على تمييز الشعار الجديد.",
                },
                {
                  id: "multi-research-3",
                  title: "Explore Logo Visual Directions",
                  url: "https://www.midjourney.com/",
                  note: "يجهز Prompts لاستكشاف اتجاهات بصرية مختلفة باستخدام Midjourney أو Adobe Firefly، ويجمع النتائج في مجموعات مثل Geometric وMinimal وOrganic وAbstract. يعرض الاتجاهات على المصمم كمرجع إبداعي ولا يعتمد أي صورة كشعار نهائي.",
                },
                {
                  id: "multi-research-4",
                  title: "Check Preliminary Trademark References",
                  url: "https://branddb.wipo.int/",
                  note: "يستخدم مصادر البحث المتاحة مثل WIPO Global Brand Database لجمع نتائج أولية حول العلامات المتشابهة في الأسماء أو الفئات ذات الصلة، وينظم النتائج للمراجعة. يرفع الحالات المحتملة إلى المصمم والجهة القانونية، ولا يصدر حكمًا على قابلية تسجيل الشعار.",
                },
              ],
            },

            analysisAgent: {
              title: "Logo Analysis Agent",
              description:
                "مسؤول عن تحويل نتائج البحث إلى معايير تصميم واضحة، وتحليل الـ Concepts والرموز والخطوط والنسخ المطلوبة.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Logo Design Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحلل الـ Brief ونتائج Research Agent ويحولها إلى متطلبات تشمل نوع الشعار والرسالة البصرية والرمز والـ Typography والألوان والاستخدامات النهائية. يحدد التعارضات أو المتطلبات غير الواضحة ويرفعها إلى Supervisor Agent.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Evaluate Logo Concepts",
                  url: "https://chatgpt.com/",
                  note: "يقارن Concepts التي يقدمها المصمم وفق معايير مثل الوضوح والملاءمة والتميز وسهولة التذكر وقابلية التطبيق. يقدم ملاحظات تحليلية حول نقاط القوة والضعف، ولا يختار الفكرة النهائية بدل المصمم.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze Symbol and Typography",
                  url: "https://chatgpt.com/",
                  note: "يستخدم Vision Models لتحليل الانطباع الأول للرمز ومعالجة الحروف والعلاقة بينهما، ويحدد التفاصيل التي قد تسبب التباسًا أو تقلل الوضوح. يراجع المصمم النسب والمسافات والـ Negative Space والـ Kerning داخل أداة Vector.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Prepare Logo System Specifications",
                  url: "https://www.notion.com/product/ai",
                  note: "يحول متطلبات المشروع إلى قائمة بالمخرجات المطلوبة، مثل Primary Logo وSecondary Logo وSubmark والنسخ الأحادية والعكسية وColor Variations وMinimum Size وClear Space. يرسل المواصفات إلى Execution Agent بعد مراجعتها من Supervisor Agent.",
                },
              ],
            },

            executionAgent: {
              title: "Logo Execution Agent",
              description:
                "مسؤول عن تنفيذ المهام التقنية القابلة للأتمتة وتجهيز Variations وملفات Vector والتصدير وتنظيم الأصول بناءً على مواصفات المصمم.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate Logo Concept Assets",
                  url: "https://firefly.adobe.com/",
                  note: "يستخدم Adobe Firefly أو Midjourney لتوليد مراجع وعناصر استكشافية مرتبطة بالاتجاه المعتمد، ثم يجهزها في مجلدات منظمة للمصمم. لا يحول المخرجات تلقائيًا إلى شعار معتمد ولا يتخذ قرارًا بتغيير الـ Concept.",
                },
                {
                  id: "multi-execution-2",
                  title: "Prepare Vector Logo Variations",
                  url: "https://www.adobe.com/products/illustrator.html",
                  note: "يستخدم Scripts أو أدوات Vector المتاحة لإنتاج Variations محددة من ملفات المصدر، مثل النسخ الملونة والأحادية والأفقية والرأسية، وفق قواعد حددها المصمم. يلتزم بالحفاظ على النسب والعناصر الأساسية ويجهز الملفات للمراجعة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Generate Logo Mockups",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "يجهز Mockup Files أو يستخدم Photoshop Automation لوضع الشعار على تطبيقات مختلفة مثل العبوات وبطاقات العمل واللافتات والواجهات. يتأكد من استخدام ملف الشعار الأصلي وعدم تشويهه، ثم يجهز الصور لعرضها على المصمم.",
                },
                {
                  id: "multi-execution-4",
                  title: "Export Logo Asset Packages",
                  url: "https://helpx.adobe.com/illustrator/using/asset-export.html",
                  note: "يشغل Scripts لتصدير الشعار بصيغ SVG وPDF وPNG وبالأبعاد المطلوبة، وينظم الملفات حسب نوع الاستخدام. يفحص الملفات الناتجة من الناحية التقنية ويرفع أي مشكلة في التصدير إلى Supervisor Agent.",
                },
                {
                  id: "multi-execution-5",
                  title: "Organize Logo Source Files",
                  url: "https://n8n.io/",
                  note: "يستخدم n8n أو Scripts لتنظيم ملفات المصدر والنسخ النهائية والـ Mockups والـ Brand Guidelines، وتوحيد أسماء المجلدات والملفات. يحتفظ بالنسخ الأصلية وسجل الإصدارات ولا يحذف أي ملف معتمد دون موافقة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Logo Design Supervisor Agent",
              description:
                "مسؤول عن تنسيق Agents ومراجعة توافق نتائج البحث والتحليل والتنفيذ مع متطلبات المشروع، وإعداد تقرير نهائي للمصمم قبل اعتماد الشعار.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Logo Design Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المهام بين Research Agent وAnalysis Agent وExecution Agent. يتأكد من اكتمال مدخلات كل مرحلة، ويرسل الملاحظات إلى Agent المسؤول عند وجود بيانات ناقصة أو تعارض بين متطلبات المشروع ونتائج التنفيذ.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review Logo Design Deliverables",
                  url: "https://chatgpt.com/",
                  note: "يجمع تقارير البحث والتحليل والتنفيذ ويقارن المخرجات بالـ Brief ومواصفات Logo System. يمكنه استخدام Vision Models لمراجعة أولية للصور والنسخ، لكنه لا يعتبر تقييمه بديلًا عن مراجعة المصمم للرمز والـ Typography والبناء الهندسي.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Detect Missing Logo Variations",
                  url: "https://www.langchain.com/langgraph",
                  note: "يقارن قائمة الملفات المطلوبة بالنسخ التي جهزها Execution Agent، ويتأكد من وجود Primary وSecondary وMonochrome وReversed Versions وملفات التصدير المطلوبة. يعيد المهام الناقصة إلى Execution Agent ويطلب إعادة الفحص.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final Logo Handoff Report",
                  url: "https://www.notion.com/product/ai",
                  note: "ينشئ تقرير تسليم يشمل ملفات الشعار والنسخ والألوان والخطوط والـ Mockups والـ Brand Guidelines والصيغ المتاحة والملاحظات المفتوحة. يقدمه إلى Logo Designer المسؤول لمراجعة الجودة البصرية والفنية واعتماد التسليم النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Logo Designer
     * ----------------------------------------------------- */

    skills: [
      "Logo Design",
      "Brand Identity Design",
      "Brand Strategy Understanding",
      "Design Brief Analysis",
      "Brand Discovery",
      "Competitor Logo Analysis",
      "Visual Research",
      "Creative Concept Development",
      "Visual Metaphor Development",
      "Logo Type Selection",
      "Symbol Design",
      "Wordmark Design",
      "Lettermark Design",
      "Monogram Design",
      "Combination Mark Design",
      "Emblem Design",
      "Abstract Logo Design",
      "Geometric Logo Construction",
      "Negative Space Design",
      "Custom Typography",
      "Custom Lettering",
      "Arabic Typography",
      "Bilingual Logo Design",
      "Typography Selection",
      "Kerning and Tracking",
      "Letterform Construction",
      "Shape and Form Development",
      "Grid Systems",
      "Proportion and Visual Balance",
      "Optical Alignment",
      "Color Theory",
      "Logo Color Systems",
      "Black and White Logo Design",
      "Logo Simplification",
      "Responsive Logo Design",
      "Logo Variations and Lockups",
      "Clear Space Specification",
      "Minimum Size Specification",
      "Logo Scalability Testing",
      "Logo Reproduction Testing",
      "Vector Drawing",
      "Bezier Curves",
      "Path Construction and Editing",
      "Adobe Illustrator",
      "Affinity Designer",
      "CorelDRAW",
      "Inkscape",
      "Adobe Photoshop",
      "Mockup Creation",
      "Logo Presentation Design",
      "Design Critique",
      "Creative Problem Solving",
      "Design Iteration",
      "Client Communication",
      "Presentation and Art Direction",
      "Receiving and Applying Feedback",
      "Trademark Similarity Research",
      "Logo Guidelines Development",
      "Brand Asset Preparation",
      "SVG and EPS Export",
      "Print Production Basics",
      "RGB and CMYK Color Management",
      "File Organization and Handoff",
      "Attention to Detail",
      "Time Management",
      "Creative Thinking",
      "Design Decision Making",
      "Collaboration with Brand and Marketing Teams",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Logo Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / تصميم الشعارات",
      level: "التخصص",
      title: "Logo Designer",
      arabicTitle: "مصمم شعارات",
      intro:
        "مصمم الشعارات مسؤول عن ابتكار وتصميم شعارات مميزة تعبّر عن شخصية العلامة التجارية وتساعد الجمهور على التعرف عليها وتذكرها. يبدأ عمله بفهم البراند والجمهور والمنافسين، ثم تطوير الأفكار والرموز والمعالجات الطباعية، وصولًا إلى بناء شعار احترافي قابل للاستخدام في مختلف التطبيقات والأحجام.",
      overview: "نظرة عامة",
      visual: "مصادر بصرية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الدور",
      roleSummary: "ماذا يفعل Logo Designer؟",
      roleSummaryText:
        "يحوّل استراتيجية العلامة التجارية وأفكارها إلى شعار بصري واضح ومميز. يعمل على تطوير Concepts، وتصميم الرموز والحروف، واختيار Typography والألوان، واختبار الشعار في الاستخدامات المختلفة، ثم تجهيز نسخ الشعار وملفاته وإرشادات استخدامه.",
      focus: "المسؤوليات الأساسية",
      focusItems: [
        "تحليل Design Brief وفهم طبيعة العلامة التجارية والجمهور والمنافسين.",
        "البحث البصري وتطوير أفكار واتجاهات إبداعية للشعار.",
        "تصميم Symbols وWordmarks وLettermarks وMonograms.",
        "اختيار الخطوط وتطوير Custom Lettering ومعالجة Typography.",
        "بناء الشعار باستخدام Vector Tools وضبط النسب والمسافات والتوازن البصري.",
        "اختبار الشعار بالألوان والأبيض والأسود وعلى أحجام وخلفيات مختلفة.",
        "إنشاء Logo Variations وResponsive Versions للاستخدامات المتعددة.",
        "تقديم التصميم للعميل وتطويره بناءً على Feedback.",
        "إعداد Logo Guidelines وملفات التسليم النهائية.",
        "إجراء بحث أولي عن التشابه مع العلامات التجارية الأخرى.",
      ],
      organize: "كيف يعمل التخصص؟",
      organizeText:
        "يمر تصميم الشعار بمراحل مترابطة تبدأ بفهم البراند والبحث، ثم تطوير الـ Concepts والرسم والتصميم، وبعدها المراجعة والاختبار والتعديلات، وصولًا إلى اعتماد الشعار وتجهيز ملفاته وإرشادات استخدامه. نجاح الشعار لا يعتمد على جماله فقط، بل على وضوحه وتميزه وملاءمته وقابليته للتطبيق.",
      sourceTitle: "مصادر التعلم والإلهام",
      sourceHelp:
        "قنوات ومجتمعات ومراجع بصرية تساعدك على متابعة اتجاهات تصميم الشعارات وتطوير مهاراتك.",
      emptySource: "لا توجد مصادر متاحة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل Logo Designer",
      dayIntro:
        "تعرّف على المهام والمسؤوليات اليومية لمصمم الشعارات حسب مستوى الخبرة.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام Junior متاحة حاليًا.",
      noDaysSenior: "لا توجد مهام Senior متاحة حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "هذا الملف يوضح المهارات والممارسات والمسؤوليات الشائعة في تخصص تصميم الشعارات. قد تختلف طبيعة العمل حسب حجم الشركة ونوع العملاء ونطاق المشروع.",
      tabList: "أقسام الملف",
      savingNote:
        "تعلّم تصميم الشعارات من خلال الممارسة وتحليل الأعمال وبناء Portfolio يعرض أفكارك وقدرتك على حل المشكلات البصرية.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Design & Creative / Logo Design",
      level: "Specialization",
      title: "Logo Designer",
      arabicTitle: "Logo Designer",
      intro:
        "A Logo Designer creates distinctive visual marks that communicate a brand's personality and help audiences recognize and remember it. The role begins with understanding the brand, its audience, and its competitors, then moves through concept development, symbol and typography design, and the delivery of a professional logo system that works across different applications and sizes.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "What Does a Logo Designer Do?",
      roleSummaryText:
        "A Logo Designer translates brand strategy and ideas into a clear, distinctive visual mark. The role involves developing concepts, designing symbols and letterforms, selecting typography and colors, testing the logo across different use cases, and preparing logo variations, final files, and usage guidelines.",
      focus: "Core Responsibilities",
      focusItems: [
        "Analyze design briefs and understand the brand, audience, and competitors.",
        "Conduct visual research and develop creative logo directions.",
        "Design symbols, wordmarks, lettermarks, and monograms.",
        "Select typefaces and develop custom lettering and typography treatments.",
        "Build vector artwork and refine proportions, spacing, and visual balance.",
        "Test logos in color, black and white, and across different sizes and backgrounds.",
        "Create logo variations and responsive versions for different applications.",
        "Present designs to clients and refine concepts based on feedback.",
        "Prepare logo guidelines and final delivery files.",
        "Conduct preliminary research for potential trademark similarities.",
      ],
      organize: "How Does the Role Work?",
      organizeText:
        "Logo design follows connected stages: understanding the brand and conducting research, developing concepts and sketches, creating the design, reviewing and testing it, applying revisions, and finally preparing approved files and usage guidelines. A successful logo is not only visually appealing; it must also be clear, distinctive, relevant, and practical to use.",
      sourceTitle: "Learning and Inspiration Sources",
      sourceHelp:
        "Channels, communities, and visual references that help you follow logo design practices and improve your skills.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day as a Logo Designer",
      dayIntro:
        "Explore the daily tasks and responsibilities of a Logo Designer at different experience levels.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No Junior tasks are currently available.",
      noDaysSenior: "No Senior tasks are currently available.",
      dayNumber: "Day",
      profileNote:
        "This profile outlines common skills, practices, and responsibilities in logo design. Actual responsibilities may vary depending on the company, client type, and project scope.",
      tabList: "Profile Sections",
      savingNote:
        "Develop your logo design skills through hands-on practice, design analysis, and a portfolio that demonstrates your concepts and visual problem-solving abilities.",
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
      "[Logo Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-logo-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Logo Designer] Failed to register profile.");
    return;
  }

  console.info("[Logo Designer] Profile registered successfully.");
})();
