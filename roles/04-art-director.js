(() => {
  "use strict";

  /* =========================================================
   * 1. Art Director DATA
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
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "محتوى متخصص في Art Direction وCreative Direction والهوية البصرية والتفكير الإبداعي وإدارة المشروعات الإبداعية.",
        },
        {
          id: "source-yt-2",
          title: "Adobe Creative Cloud",
          url: "https://www.youtube.com/@AdobeCreativeCloud",
          note: "شروحات وأفكار عملية في التصميم الجرافيكي والتصوير والمونتاج وأدوات Adobe الإبداعية.",
        },
        {
          id: "source-yt-3",
          title: "Behance",
          url: "https://www.youtube.com/@Behance",
          note: "استعراض المشروعات الإبداعية والهويات البصرية والحملات الإعلانية وأعمال المصممين المحترفين.",
        },
        {
          id: "source-yt-4",
          title: "Satori Graphics",
          url: "https://www.youtube.com/@SatoriGraphics",
          note: "تعلم التصميم الجرافيكي والتكوين البصري والشعارات والهوية البصرية ومبادئ التصميم.",
        },
        {
          id: "source-yt-5",
          title: "Will Paterson",
          url: "https://www.youtube.com/@willpatersondesign",
          note: "محتوى متخصص في تصميم الشعارات والطباعة البصرية والهوية التجارية والتفكير التصميمي.",
        },
        {
          id: "source-yt-6",
          title: "Gareth David Studio",
          url: "https://www.youtube.com/@GarethDavidStudio",
          note: "دروس عملية في Graphic Design وBrand Identity وTypography وبرامج التصميم.",
        },
        {
          id: "source-yt-7",
          title: "Chris Do",
          url: "https://www.youtube.com/@thefuturishere",
          note: "تطوير التفكير الإبداعي والقيادة الفنية وإدارة العملاء وتسعير الخدمات الإبداعية.",
        },
        {
          id: "source-yt-8",
          title: "School of Motion",
          url: "https://www.youtube.com/@SchoolofMotion",
          note: "تعلم Motion Design والأنيميشن والسرد البصري والإنتاج الإبداعي.",
        },
        {
          id: "source-yt-9",
          title: "Piximperfect",
          url: "https://www.youtube.com/@PiXimperfect",
          note: "شروحات متقدمة في Photoshop ومعالجة الصور والإضاءة والألوان والتكوين البصري.",
        },
        {
          id: "source-yt-10",
          title: "Blender",
          url: "https://www.youtube.com/@BlenderOfficial",
          note: "تعلم التصميم ثلاثي الأبعاد والإضاءة والخامات والإخراج البصري باستخدام Blender.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Adobe",
          url: "https://www.facebook.com/Adobe/",
          note: "متابعة تحديثات أدوات Adobe والأعمال الإبداعية والتقنيات الجديدة.",
        },
        {
          id: "source-fb-2",
          title: "Behance",
          url: "https://www.facebook.com/behance/",
          note: "اكتشاف المشروعات الإبداعية وأعمال المصممين والفنانين حول العالم.",
        },
        {
          id: "source-fb-3",
          title: "AIGA",
          url: "https://www.facebook.com/AIGAdesign/",
          note: "متابعة اتجاهات التصميم الجرافيكي والهوية البصرية ومجتمع التصميم الاحترافي.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Behance",
          url: "https://www.instagram.com/behance/",
          note: "استكشاف المشروعات الإبداعية والاتجاهات البصرية وأعمال المصممين.",
        },
        {
          id: "source-ig-2",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "أفكار في Art Direction وBranding وCreative Leadership.",
        },
        {
          id: "source-ig-3",
          title: "It's Nice That",
          url: "https://www.instagram.com/itsnicethat/",
          note: "اكتشاف أعمال فنية وإبداعية واتجاهات التصميم والتصوير والاتصال البصري.",
        },
        {
          id: "source-ig-4",
          title: "AIGA",
          url: "https://www.instagram.com/aigadesign/",
          note: "مصدر للإلهام والتوجهات الحديثة في التصميم والاتصال البصري.",
        },
        {
          id: "source-ig-5",
          title: "Adobe",
          url: "https://www.instagram.com/adobe/",
          note: "متابعة الأعمال الإبداعية والتقنيات والأدوات الحديثة في التصميم.",
        },
        {
          id: "source-ig-6",
          title: "Pentagram",
          url: "https://www.instagram.com/pentagramdesign/",
          note: "استكشاف مشروعات احترافية في الهوية البصرية والعلامات التجارية والتصميم.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "Adobe",
          url: "https://www.tiktok.com/@adobe",
          note: "أفكار وتقنيات سريعة في التصميم والإبداع واستخدام أدوات Adobe.",
        },
        {
          id: "source-tt-2",
          title: "The Futur",
          url: "https://www.tiktok.com/@thefuturishere",
          note: "محتوى قصير عن التفكير الإبداعي والهوية البصرية والقيادة الفنية.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Behance",
          url: "https://www.behance.net/",
          note: "منصة لعرض واستكشاف المشروعات الإبداعية وبناء Portfolio احترافي.",
        },
        {
          id: "source-community-2",
          title: "Dribbble",
          url: "https://dribbble.com/",
          note: "مجتمع للمصممين لاستكشاف الأعمال البصرية والتصميمات والاتجاهات الإبداعية.",
        },
        {
          id: "source-community-3",
          title: "AIGA",
          url: "https://www.aiga.org/",
          note: "مجتمع مهني متخصص في التصميم والاتصال البصري وتطوير المصممين.",
        },
        {
          id: "source-community-4",
          title: "It's Nice That",
          url: "https://www.itsnicethat.com/",
          note: "منصة لاكتشاف الإبداع المعاصر والفنون والتصميم والتصوير.",
        },
        {
          id: "source-community-5",
          title: "Creative Boom",
          url: "https://www.creativeboom.com/",
          note: "مصدر للأخبار والإلهام والاتجاهات في التصميم والإعلان والفنون الإبداعية.",
        },
        {
          id: "source-community-6",
          title: "Reddit Graphic Design",
          url: "https://www.reddit.com/r/graphic_design/",
          note: "مجتمع لمناقشة التصميم الجرافيكي ومراجعة الأعمال وتبادل الخبرات.",
        },
        {
          id: "source-community-7",
          title: "Reddit Design",
          url: "https://www.reddit.com/r/Design/",
          note: "مناقشات حول التصميم والتفكير الإبداعي والاتجاهات البصرية.",
        },
        {
          id: "source-community-8",
          title: "World Brand Design Society",
          url: "https://worldbranddesign.com/",
          note: "استكشاف مشروعات Branding وPackaging وVisual Identity من وكالات ومصممين محترفين.",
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
        title: "Art Direction Fundamentals",
        url: "https://www.aiga.org/",
        note: "فهم دور الـ Art Director في تحديد الرؤية البصرية وتوجيه الأعمال الإبداعية وتحويل أهداف المشروع إلى حلول مرئية متناسقة.",
      },

      {
        id: "knowledge-2",
        title: "Creative Direction",
        url: "https://thefutur.com/",
        note: "فهم الفرق بين Art Direction وCreative Direction وكيفية قيادة الرؤية الإبداعية للمشروعات والحملات.",
      },

      {
        id: "knowledge-3",
        title: "Visual Communication",
        url: "https://www.aiga.org/",
        note: "دراسة كيفية توصيل الأفكار والرسائل باستخدام الصور والألوان والرموز والخطوط والتكوينات البصرية.",
      },

      {
        id: "knowledge-4",
        title: "Design Principles",
        url: "https://www.interaction-design.org/literature/topics/design-principles",
        note: "مبادئ التصميم الأساسية مثل التوازن والتباين والتسلسل الهرمي والوحدة والمحاذاة والتكرار.",
      },

      {
        id: "knowledge-5",
        title: "Visual Hierarchy",
        url: "https://www.interaction-design.org/literature/topics/visual-hierarchy",
        note: "تنظيم العناصر البصرية لتوجيه انتباه المشاهد وتحديد ترتيب قراءة المعلومات داخل التصميم.",
      },

      {
        id: "knowledge-6",
        title: "Typography",
        url: "https://fonts.google.com/",
        note: "اختيار الخطوط ودراسة أحجامها وأوزانها وتباعد الحروف والأسطر وتحقيق التوازن بين النص والصورة.",
      },

      {
        id: "knowledge-7",
        title: "Color Theory",
        url: "https://color.adobe.com/",
        note: "فهم عجلة الألوان والعلاقات اللونية والتباين والتناسق وتأثير الألوان في إدراك العلامة التجارية.",
      },

      {
        id: "knowledge-8",
        title: "Composition & Layout",
        url: "https://www.interaction-design.org/literature/topics/composition",
        note: "تنظيم العناصر داخل المساحة البصرية باستخدام Grid وAlignment وNegative Space والتوازن.",
      },

      {
        id: "knowledge-9",
        title: "Brand Identity Design",
        url: "https://www.pentagram.com/",
        note: "بناء الهوية البصرية للعلامات التجارية من خلال الشعارات والألوان والخطوط والعناصر والأنظمة المرئية.",
      },

      {
        id: "knowledge-10",
        title: "Brand Guidelines",
        url: "https://www.canva.com/learn/brand-guidelines/",
        note: "إعداد دليل استخدام الهوية البصرية وتحديد قواعد تطبيق الشعار والألوان والخطوط والصور.",
      },

      {
        id: "knowledge-11",
        title: "Visual Storytelling",
        url: "https://www.adobe.com/creativecloud/photography/discover/visual-storytelling.html",
        note: "استخدام الصور والمشاهد والتكوينات والألوان لبناء قصة بصرية واضحة ومؤثرة.",
      },

      {
        id: "knowledge-12",
        title: "Moodboard Development",
        url: "https://www.behance.net/",
        note: "إنشاء لوحات مرجعية تجمع الألوان والخطوط والصور والخامات والأساليب الفنية لتحديد الاتجاه البصري للمشروع.",
      },

      {
        id: "knowledge-13",
        title: "Concept Development",
        url: "https://thefutur.com/",
        note: "تحويل Brief العميل إلى فكرة إبداعية واضحة قابلة للتنفيذ والتطوير عبر مختلف المواد البصرية.",
      },

      {
        id: "knowledge-14",
        title: "Advertising Art Direction",
        url: "https://www.adsoftheworld.com/",
        note: "دراسة التوجيه الفني للإعلانات وكيفية تطوير الأفكار الإعلانية وتحويلها إلى حملات بصرية.",
      },

      {
        id: "knowledge-15",
        title: "Campaign Visual Systems",
        url: "https://www.behance.net/",
        note: "بناء نظام بصري موحد للحملات الإعلانية يضمن الاتساق عبر المنصات والمقاسات والقنوات المختلفة.",
      },

      {
        id: "knowledge-16",
        title: "Photography Art Direction",
        url: "https://www.adobe.com/creativecloud/photography/discover.html",
        note: "توجيه جلسات التصوير وتحديد الإضاءة والزوايا والخلفيات والألوان وتوزيع العناصر داخل المشهد.",
      },

      {
        id: "knowledge-17",
        title: "Lighting & Visual Mood",
        url: "https://www.studiobinder.com/blog/three-point-lighting-setup/",
        note: "فهم أنواع الإضاءة واتجاهاتها وتأثيرها على المشهد والمزاج البصري وإبراز المنتجات والأشخاص.",
      },

      {
        id: "knowledge-18",
        title: "Product Photography Direction",
        url: "https://www.adobe.com/creativecloud/photography/discover/product-photography.html",
        note: "توجيه تصوير المنتجات وتحديد زوايا العرض والخلفيات والإضاءة والعناصر المساعدة.",
      },

      {
        id: "knowledge-19",
        title: "Packaging Design",
        url: "https://worldbranddesign.com/",
        note: "فهم تصميم العبوات والتغليف والهيكل البصري وتطبيق الهوية التجارية على المنتجات.",
      },

      {
        id: "knowledge-20",
        title: "Editorial Design",
        url: "https://www.behance.net/",
        note: "تصميم المجلات والمنشورات والمواد التحريرية مع الاهتمام بتوزيع المحتوى والصور والطباعة.",
      },

      {
        id: "knowledge-21",
        title: "Digital Advertising Design",
        url: "https://www.facebook.com/business/ads-guide",
        note: "فهم متطلبات التصميم الإعلاني الرقمي ومقاسات المواد البصرية وملاءمتها للمنصات المختلفة.",
      },

      {
        id: "knowledge-22",
        title: "Social Media Visual Direction",
        url: "https://business.instagram.com/",
        note: "تطوير لغة بصرية متناسقة لمحتوى السوشيال ميديا بما يناسب طبيعة المنصة والجمهور والرسالة.",
      },

      {
        id: "knowledge-23",
        title: "Motion Design Fundamentals",
        url: "https://www.schoolofmotion.com/",
        note: "فهم مبادئ الحركة والتوقيت والانتقالات والأنيميشن واستخدامها في تطوير المحتوى الإبداعي.",
      },

      {
        id: "knowledge-24",
        title: "Video Art Direction",
        url: "https://www.adobe.com/creativecloud/video/discover.html",
        note: "تحديد الرؤية البصرية للفيديو من خلال الألوان والتكوين والإضاءة واللقطات والانتقالات.",
      },

      {
        id: "knowledge-25",
        title: "3D Design & CGI",
        url: "https://www.blender.org/",
        note: "التعرف على أساسيات التصميم ثلاثي الأبعاد والخامات والإضاءة والرندرة واستخدام CGI في الحملات.",
      },

      {
        id: "knowledge-26",
        title: "Visual Trends & Design Research",
        url: "https://www.itsnicethat.com/",
        note: "متابعة الاتجاهات البصرية الحديثة وتحليل الأساليب الإبداعية وتحديد المناسب منها للعلامة التجارية.",
      },

      {
        id: "knowledge-27",
        title: "Creative Brief Development",
        url: "https://thefutur.com/",
        note: "كتابة وفهم الـ Creative Brief وتحديد الهدف والجمهور والرسالة والمخرجات والقيود الإبداعية.",
      },

      {
        id: "knowledge-28",
        title: "Design Critique & Feedback",
        url: "https://www.aiga.org/",
        note: "تقديم الملاحظات الإبداعية وتقييم التصميمات بناءً على الأهداف والوضوح والاتساق والجودة البصرية.",
      },

      {
        id: "knowledge-29",
        title: "Creative Team Leadership",
        url: "https://thefutur.com/",
        note: "إدارة وتوجيه المصممين والمصورين والـ Motion Designers وتوزيع المهام ومراجعة المخرجات.",
      },

      {
        id: "knowledge-30",
        title: "AI in Art Direction",
        url: "https://www.adobe.com/products/firefly.html",
        note: "استخدام أدوات الذكاء الاصطناعي في استكشاف الأفكار وإنشاء المراجع البصرية وتطوير المفاهيم مع مراجعة النتائج وحقوق الاستخدام.",
      },

      {
        id: "knowledge-31",
        title: "Design Production & Print Fundamentals",
        url: "https://helpx.adobe.com/illustrator/using/printing.html",
        note: "فهم إعداد الملفات للطباعة وأنظمة الألوان CMYK وRGB والدقة وBleed وCrop Marks.",
      },

      {
        id: "knowledge-32",
        title: "Digital Design Production",
        url: "https://helpx.adobe.com/photoshop/using/export-artboards-layers.html",
        note: "إعداد وتصدير الملفات الرقمية بمقاسات وصيغ وجودة مناسبة للاستخدام على المنصات المختلفة.",
      },

      {
        id: "knowledge-33",
        title: "Creative Project Management",
        url: "https://asana.com/resources/creative-project-management",
        note: "إدارة المشروعات الإبداعية وتحديد المراحل الزمنية والموارد والمراجعات ومواعيد التسليم.",
      },

      {
        id: "knowledge-34",
        title: "Design Psychology & Consumer Perception",
        url: "https://www.interaction-design.org/literature/topics/psychology-of-design",
        note: "فهم تأثير العناصر البصرية والألوان والأشكال والصور على إدراك الجمهور وسلوكه.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية والإبداعية
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Hand-Drawn Sketches",
          year: "قبل انتشار التصميم الرقمي",
          url: "",
          note: "رسم الأفكار الأولية للشعارات والإعلانات وتكوينات الصور وتوزيع العناصر على الورق، قبل تحويل الفكرة إلى تصميم نهائي.",
        },
        {
          id: "before-2",
          title: "Paste-Up and Manual Layout",
          year: "منتصف القرن العشرين",
          url: "",
          note: "ترتيب الصور والعناوين والنصوص يدويًا باستخدام القص واللصق على لوحات التصميم، لتجهيز صفحات المجلات والإعلانات والمطبوعات قبل الطباعة.",
        },
        {
          id: "before-3",
          title: "Physical Moodboards",
          year: "منتصف القرن العشرين",
          url: "",
          note: "تجميع الصور والخامات والألوان والخطوط والمراجع المطبوعة في لوحة مادية لتحديد الاتجاه البصري للمشروع وتوحيد رؤيته مع فريق العمل والعميل.",
        },
        {
          id: "before-4",
          title: "Color Swatches and Pantone Guides",
          year: "منذ منتصف القرن العشرين",
          url: "",
          note: "استخدام عينات الألوان المطبوعة وأدلة الألوان لمقارنة الدرجات اللونية وتحديد الألوان المناسبة للهوية البصرية وضمان اتساقها أثناء الطباعة.",
        },
        {
          id: "before-5",
          title: "Storyboard and Shot Planning",
          year: "القرن العشرين",
          url: "",
          note: "رسم المشاهد وتسلسل اللقطات وتحديد زوايا التصوير والإضاءة وحركة العناصر قبل تنفيذ الإعلان أو الفيديو مع فريق التصوير والإنتاج.",
        },
        {
          id: "before-6",
          title: "Art Direction Photography",
          year: "القرن العشرين",
          url: "",
          note: "توجيه جلسات التصوير من خلال تحديد الـ Composition والـ Lighting والـ Props والخلفيات ووضع المنتجات وتعبيرات الأشخاص بما يخدم الفكرة الإعلانية.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "تصميم الشعارات والرسوم المتجهة والأيقونات والعناصر البصرية والهوية التجارية، وتجهيز الملفات القابلة للتكبير والطباعة.",
        },
        {
          id: "tool-2",
          title: "Adobe Photoshop",
          year: 1990,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور والتصميم الإعلاني والـ Compositing وتعديل الألوان وإنشاء Key Visuals وتنفيذ Photo Manipulation.",
        },
        {
          id: "tool-3",
          title: "Cinema 4D",
          year: 1990,
          url: "https://www.maxon.net/en/cinema-4d",
          note: "إنشاء مشاهد وتصميمات ثلاثية الأبعاد وإعلانات المنتجات والـ Motion Graphics والـ 3D Visuals.",
        },
        {
          id: "tool-4",
          title: "Adobe Premiere Pro",
          year: 1991,
          url: "https://www.adobe.com/products/premiere.html",
          note: "مونتاج الفيديوهات الإعلانية وتحرير المشاهد وتنظيم اللقطات والصوت وإنتاج النسخ النهائية للحملات المرئية.",
        },
        {
          id: "tool-5",
          title: "Adobe After Effects",
          year: 1993,
          url: "https://www.adobe.com/products/aftereffects.html",
          note: "إنشاء Motion Graphics والأنيميشن والمؤثرات البصرية وتحريك العناصر وتنفيذ الإعلانات المتحركة.",
        },
        {
          id: "tool-6",
          title: "Blender",
          year: 1994,
          url: "https://www.blender.org/",
          note: "إنشاء المشاهد ثلاثية الأبعاد وتصميم المنتجات والخامات والإضاءة والأنيميشن والرندرة للإعلانات والمشروعات البصرية.",
        },
        {
          id: "tool-7",
          title: "SketchUp",
          year: 2000,
          url: "https://www.sketchup.com/",
          note: "إنشاء النماذج ثلاثية الأبعاد والتصورات المكانية والديكورات والبيئات المستخدمة في تخطيط المشاهد والتصوير.",
        },
        {
          id: "tool-8",
          title: "Shutterstock",
          year: 2003,
          url: "https://www.shutterstock.com/",
          note: "البحث عن الصور والفيديوهات والرسوم التوضيحية والموارد المرئية المرخصة لاستخدامها في الحملات والمشروعات الإبداعية.",
        },
        {
          id: "tool-9",
          title: "Behance",
          year: 2006,
          url: "https://www.behance.net/",
          note: "استعراض الأعمال الاحترافية ودراسة Creative Projects وبناء Portfolio وعرض المشروعات الإبداعية والهوية البصرية.",
        },
        {
          id: "tool-10",
          title: "Adobe Color",
          year: 2006,
          url: "https://color.adobe.com/",
          note: "إنشاء لوحات الألوان واكتشاف التناسقات اللونية واستخراج الألوان من الصور وتحديد Color Palettes للمشروعات.",
        },
        {
          id: "tool-11",
          title: "Adobe Lightroom",
          year: 2007,
          url: "https://www.adobe.com/products/photoshop-lightroom.html",
          note: "معالجة الصور وتعديل الإضاءة والألوان وتوحيد المعالجة البصرية للصور المستخدمة في الحملات والهوية الإعلانية.",
        },
        {
          id: "tool-12",
          title: "Dropbox",
          year: 2007,
          url: "https://www.dropbox.com/",
          note: "تخزين ومشاركة ملفات التصميم والصور والفيديوهات وتنظيم أصول المشروعات بين أعضاء فريق الإبداع والإنتاج.",
        },
        {
          id: "tool-13",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "إدارة المشروعات الإبداعية وتوزيع المهام ومتابعة مراحل التنفيذ والمراجعة والاعتماد ومواعيد التسليم.",
        },
        {
          id: "tool-14",
          title: "Dribbble",
          year: 2009,
          url: "https://dribbble.com/",
          note: "اكتشاف اتجاهات التصميم والعناصر البصرية والأعمال الإبداعية ومراجعة أساليب تنفيذ التصميمات والواجهات.",
        },
        {
          id: "tool-15",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "البحث عن الخطوط العربية والإنجليزية واختيار Typography مناسب لشخصية العلامة التجارية والحملات الإعلانية.",
        },
        {
          id: "tool-16",
          title: "Pinterest",
          year: 2010,
          url: "https://www.pinterest.com/",
          note: "البحث عن الإلهام البصري وتجميع المراجع والصور وإنشاء Moodboards لتحديد الاتجاه الفني للمشروعات.",
        },
        {
          id: "tool-17",
          title: "Freepik",
          year: 2010,
          url: "https://www.freepik.com/",
          note: "الوصول إلى الصور والرسوم المتجهة والموكابس والموارد البصرية، مع مراجعة تراخيص الاستخدام قبل إدراجها في المشروعات التجارية.",
        },
        {
          id: "tool-18",
          title: "Procreate",
          year: 2011,
          url: "https://procreate.com/",
          note: "الرسم الرقمي وإنشاء الاسكتشات والرسوم التوضيحية والمفاهيم الإبداعية باستخدام أدوات الرسم على الأجهزة اللوحية.",
        },
        {
          id: "tool-19",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "العصف الذهني وتنظيم الأفكار وتطوير المفاهيم الإبداعية والتعاون مع الفريق من خلال لوحات العمل المرئية.",
        },
        {
          id: "tool-20",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "تنظيم مهام فريق التصميم ومتابعة مراحل الإنتاج والمراجعة والاعتماد باستخدام Boards وCards.",
        },
        {
          id: "tool-21",
          title: "Placeit",
          year: 2012,
          url: "https://placeit.net/",
          note: "إنشاء Mockups للمنتجات والملابس والتصميمات والعروض المرئية لعرض الهوية البصرية في تطبيقات واقعية.",
        },
        {
          id: "tool-22",
          title: "Google Drive",
          year: 2012,
          url: "https://drive.google.com/",
          note: "إدارة ومشاركة ملفات المشروعات الإبداعية والعروض التقديمية والمستندات وتنظيم الوصول إلى ملفات الفريق.",
        },
        {
          id: "tool-23",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إنشاء التصميمات والعروض التقديمية والمواد التسويقية ومحتوى السوشيال ميديا، ومراجعة الأفكار والتصميمات بسرعة.",
        },
        {
          id: "tool-24",
          title: "Unsplash",
          year: 2013,
          url: "https://unsplash.com/",
          note: "اكتشاف الصور الفوتوغرافية عالية الجودة لاستخدامها في المراجع البصرية والـ Moodboards والمشروعات وفق شروط الترخيص.",
        },
        {
          id: "tool-25",
          title: "Pexels",
          year: 2014,
          url: "https://www.pexels.com/",
          note: "الوصول إلى الصور والفيديوهات المجانية للاستخدام في المراجع والمشروعات الإبداعية وفق شروط المنصة.",
        },
        {
          id: "tool-26",
          title: "Coolors",
          year: 2014,
          url: "https://coolors.co/",
          note: "توليد لوحات ألوان متناسقة واختبار تركيبات لونية للمشروعات والهويات البصرية والحملات الإعلانية.",
        },
        {
          id: "tool-27",
          title: "Frame.io",
          year: 2014,
          url: "https://frame.io/",
          note: "مراجعة الفيديوهات والمشروعات المرئية ومشاركة الملاحظات والتعليقات على اللقطات مع فرق الإنتاج والمونتاج.",
        },
        {
          id: "tool-28",
          title: "ArtStation",
          year: 2014,
          url: "https://www.artstation.com/",
          note: "اكتشاف أعمال الفنانين ومصممي الشخصيات والبيئات ثلاثية الأبعاد والفنون الرقمية ودراسة أساليب الإنتاج البصري.",
        },
        {
          id: "tool-29",
          title: "Mockup World",
          year: 2015,
          url: "https://www.mockupworld.co/",
          note: "الحصول على Mockups لعرض الشعارات والهويات البصرية والتصميمات على تطبيقات ومنتجات وبيئات واقعية.",
        },
        {
          id: "tool-30",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم الواجهات والأنظمة البصرية والعروض التقديمية والتعاون مع فرق التصميم والتسويق ومراجعة النماذج.",
        },
        {
          id: "tool-31",
          title: "Envato Elements",
          year: 2016,
          url: "https://elements.envato.com/",
          note: "الحصول على قوالب التصميم والفيديو والصور والخطوط والموارد الإبداعية لتسريع مراحل الإنتاج.",
        },
        {
          id: "tool-32",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "إدارة Creative Briefs وتوثيق الأفكار والمراجع وخطط العمل ومتابعة المشروعات والمهام الإبداعية.",
        },
        {
          id: "tool-33",
          title: "Milanote",
          year: 2017,
          url: "https://milanote.com/",
          note: "تنظيم الأفكار والمراجع والصور والـ Moodboards والتخطيط للمشروعات الإبداعية في لوحات مرئية.",
        },
        {
          id: "tool-34",
          title: "LottieFiles",
          year: 2017,
          url: "https://lottiefiles.com/",
          note: "استكشاف وإدارة ملفات الأنيميشن واستخدام الرسوم المتحركة في المشروعات الرقمية والإعلانات والواجهات.",
        },
        {
          id: "tool-35",
          title: "Eagle",
          year: 2017,
          url: "https://eagle.cool/",
          note: "تنظيم مكتبات الصور والمراجع البصرية والخطوط والملفات الإبداعية، وتصنيفها لتسهيل الرجوع إليها أثناء تطوير الأفكار.",
        },
        {
          id: "tool-36",
          title: "Fontshare",
          year: 2021,
          url: "https://www.fontshare.com/",
          note: "اكتشاف خطوط احترافية واستخدامها في التصميمات والهويات البصرية مع مراجعة شروط وتراخيص الاستخدام.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد الصور والمفاهيم البصرية من Prompts، واستكشاف اتجاهات فنية مختلفة وإنشاء مراجع أولية للـ Moodboards والـ Key Visuals.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحليل Creative Briefs وتطوير الأفكار والحملات الإعلانية وكتابة Prompts وتوليد الاتجاهات الإبداعية ومراجعة المفاهيم البصرية.",
        },
        {
          id: "ai-3",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://www.adobe.com/products/firefly.html",
          note: "توليد الصور والخلفيات والعناصر البصرية وتوسيع الصور وتعديلها باستخدام Generative Fill وGenerative Expand ودمج النتائج في سير عمل Adobe.",
        },
        {
          id: "ai-4",
          title: "Runway",
          year: 2023,
          url: "https://runwayml.com/",
          note: "توليد وتعديل الفيديو باستخدام AI، وإنشاء لقطات تجريبية وتحويل الصور إلى فيديو واستكشاف الأفكار الإعلانية قبل الإنتاج النهائي.",
        },
        {
          id: "ai-5",
          title: "Ideogram",
          year: 2023,
          url: "https://ideogram.ai/",
          note: "توليد صور إعلانية ومفاهيم بصرية مع قدرات قوية في إنشاء النصوص داخل الصور، مفيد لاستكشاف تصميمات الحملات والـ Typography Concepts.",
        },
        {
          id: "ai-6",
          title: "Recraft",
          year: 2023,
          url: "https://www.recraft.ai/",
          note: "إنشاء صور ورسوم متجهة وأيقونات وعناصر بصرية متناسقة، وتطوير اتجاهات تصميمية قابلة للاستخدام في مشروعات الهوية والعلامات التجارية.",
        },
        {
          id: "ai-7",
          title: "FLUX",
          year: 2024,
          url: "https://bfl.ai/",
          note: "نماذج توليد صور من النصوص والمراجع البصرية، تُستخدم لإنتاج صور إعلانية ومفاهيم المنتجات واستكشاف أساليب فنية وتكوينات مختلفة.",
        },
        {
          id: "ai-8",
          title: "Kling AI",
          year: 2024,
          url: "https://klingai.com/",
          note: "توليد الفيديو من النصوص والصور وإنشاء حركة للمشاهد والمنتجات، واختبار الأفكار البصرية للإعلانات والفيديوهات القصيرة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Creative Campaign Art Direction",
        url: "https://www.behance.net/",
        note: "تصميم وتوجيه حملة إعلانية متكاملة تشمل الفكرة البصرية والـ Key Visual وتطبيقات الحملة على مختلف المنصات.",
      },
      {
        id: "practice-2",
        title: "Brand Visual Identity Development",
        url: "https://www.behance.net/",
        note: "تطوير هوية بصرية متكاملة لعلامة تجارية تشمل الألوان والخطوط والتكوينات والعناصر الجرافيكية وقواعد الاستخدام.",
      },
      {
        id: "practice-3",
        title: "Creative Concept Development",
        url: "https://www.adobe.com/products/photoshop.html",
        note: "تحويل Brief تسويقي إلى فكرة إبداعية واضحة وترجمتها إلى اتجاه بصري قابل للتنفيذ.",
      },
      {
        id: "practice-4",
        title: "Moodboard Creation",
        url: "https://www.pinterest.com/",
        note: "إنشاء Moodboard احترافي يحدد الأسلوب البصري والألوان والإضاءة والتصوير والخامات المستخدمة في المشروع.",
      },
      {
        id: "practice-5",
        title: "Visual Storytelling",
        url: "https://www.behance.net/",
        note: "بناء قصة بصرية متكاملة باستخدام الصور والألوان والتكوينات والعناصر الإبداعية لتوصيل رسالة العلامة التجارية.",
      },
      {
        id: "practice-6",
        title: "Social Media Campaign Art Direction",
        url: "https://www.adobe.com/express/",
        note: "توجيه التصميمات البصرية لحملة Social Media مع الحفاظ على الاتساق البصري عبر المنشورات والقصص والإعلانات.",
      },
      {
        id: "practice-7",
        title: "Advertising Key Visual Design",
        url: "https://www.adobe.com/products/photoshop.html",
        note: "ابتكار Key Visual رئيسي لحملة إعلانية يمكن تطويره إلى تصميمات متعددة بمقاسات واستخدامات مختلفة.",
      },
      {
        id: "practice-8",
        title: "Product Photography Art Direction",
        url: "https://www.behance.net/",
        note: "إعداد الاتجاه الفني لتصوير المنتجات وتحديد الإضاءة والخلفيات والزوايا والألوان وطريقة عرض المنتج.",
      },
      {
        id: "practice-9",
        title: "Commercial Photoshoot Direction",
        url: "https://www.pinterest.com/",
        note: "إعداد خطة تصوير إعلاني تشمل Creative Brief وShot List والـ Props والـ Styling وتوجيه فريق التصوير.",
      },
      {
        id: "practice-10",
        title: "Typography Art Direction",
        url: "https://fonts.google.com/",
        note: "تطوير أسلوب بصري يعتمد على Typography واختيار الخطوط والأحجام والأوزان والتسلسل البصري المناسب.",
      },
      {
        id: "practice-11",
        title: "Packaging Design Direction",
        url: "https://www.behance.net/",
        note: "توجيه تصميم عبوات المنتجات بما يتناسب مع شخصية العلامة التجارية والجمهور المستهدف وتجربة المستخدم.",
      },
      {
        id: "practice-12",
        title: "Website Visual Direction",
        url: "https://www.figma.com/",
        note: "تحديد الاتجاه البصري لموقع إلكتروني يشمل الألوان والصور والأيقونات والتكوينات والـ UI Components.",
      },
      {
        id: "practice-13",
        title: "Motion Graphics Art Direction",
        url: "https://www.adobe.com/products/aftereffects.html",
        note: "تطوير Direction بصري لفيديوهات Motion Graphics وتحديد أسلوب الحركة والألوان والانتقالات والعناصر البصرية.",
      },
      {
        id: "practice-14",
        title: "Video Commercial Art Direction",
        url: "https://www.pinterest.com/",
        note: "إعداد الرؤية الفنية لإعلان فيديو تشمل المشاهد والديكور والإضاءة والألوان والملابس والتكوين السينمائي.",
      },
      {
        id: "practice-15",
        title: "Campaign Visual Consistency",
        url: "https://www.figma.com/",
        note: "مراجعة جميع تطبيقات الحملة الإعلانية والتأكد من اتساق الهوية البصرية عبر المنصات والمقاسات المختلفة.",
      },
      {
        id: "practice-16",
        title: "Creative Team Collaboration",
        url: "https://www.figma.com/",
        note: "إدارة التعاون بين Graphic Designers وPhotographers وMotion Designers وCopywriters لتنفيذ الرؤية الإبداعية.",
      },
      {
        id: "practice-17",
        title: "Competitor Visual Analysis",
        url: "https://www.behance.net/",
        note: "تحليل الأساليب البصرية للمنافسين ودراسة اتجاهات التصميم وتحديد فرص التميز الإبداعي للعلامة التجارية.",
      },
      {
        id: "practice-18",
        title: "Brand Guidelines Development",
        url: "https://www.adobe.com/creativecloud.html",
        note: "إنشاء Brand Guidelines توضح قواعد استخدام الشعار والألوان والخطوط والصور والعناصر البصرية.",
      },
      {
        id: "practice-19",
        title: "Retail & Outdoor Advertising Direction",
        url: "https://www.behance.net/",
        note: "تطوير اتجاه بصري للإعلانات الخارجية والمواد الدعائية داخل المتاجر مع مراعاة المساحات ووضوح الرسالة.",
      },
      {
        id: "practice-20",
        title: "AI-Assisted Creative Direction",
        url: "https://www.midjourney.com/",
        note: "استخدام أدوات الذكاء الاصطناعي لتطوير الأفكار البصرية واستكشاف الاتجاهات الإبداعية وإنشاء مراجع أولية للمشروعات.",
      },
      {
        id: "practice-21",
        title: "Creative Presentation Development",
        url: "https://www.figma.com/slides/",
        note: "إعداد Creative Presentation احترافي لعرض الفكرة الإبداعية والـ Moodboard والـ Key Visual وتطبيقات المشروع على العميل.",
      },
      {
        id: "practice-22",
        title: "Rebranding Art Direction",
        url: "https://www.behance.net/",
        note: "تطوير اتجاه فني لإعادة تقديم علامة تجارية قائمة مع الحفاظ على عناصر قوتها وتحديث أسلوبها البصري.",
      },
      {
        id: "practice-23",
        title: "Creative Portfolio Development",
        url: "https://www.behance.net/",
        note: "إنشاء Portfolio يعرض المشروعات الإبداعية ودور الـ Art Director في تطوير الفكرة والاتجاه البصري والنتيجة النهائية.",
      },
      {
        id: "practice-24",
        title: "360° Campaign Art Direction",
        url: "https://www.adobe.com/creativecloud.html",
        note: "قيادة الاتجاه الفني لحملة متكاملة تشمل Digital وSocial Media وPrint وOutdoor وVideo مع الحفاظ على وحدة الفكرة.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Inconsistent Brand Visual Identity",
        url: "https://www.adobe.com/creativecloud.html",
        note: "مراجعة Brand Guidelines وتوحيد الألوان والخطوط واستخدام الشعار والعناصر البصرية عبر جميع التصميمات.",
      },
      {
        id: "troubleshooting-2",
        title: "Weak Creative Concept",
        url: "https://www.behance.net/",
        note: "إعادة تحليل Creative Brief والجمهور المستهدف والرسالة التسويقية وتطوير فكرة إبداعية أكثر وضوحًا وتميزًا.",
      },
      {
        id: "troubleshooting-3",
        title: "Poor Visual Hierarchy",
        url: "https://www.adobe.com/products/photoshop.html",
        note: "إعادة ترتيب العناصر وتحديد الأولويات البصرية وتحسين أحجام الخطوط والتباين وتوزيع المساحات.",
      },
      {
        id: "troubleshooting-4",
        title: "Weak Typography Selection",
        url: "https://fonts.google.com/",
        note: "اختيار خطوط تتناسب مع شخصية العلامة التجارية وتحسين قابلية القراءة والتناسق بين العناوين والنصوص.",
      },
      {
        id: "troubleshooting-5",
        title: "Poor Color Harmony",
        url: "https://color.adobe.com/",
        note: "مراجعة لوحة الألوان وتحسين التباين والتناسق والتأكد من توافق الألوان مع الهوية البصرية والرسالة.",
      },
      {
        id: "troubleshooting-6",
        title: "Unclear Creative Brief",
        url: "https://www.figma.com/",
        note: "إعادة صياغة الـ Brief وتوضيح الهدف والجمهور والرسالة والمخرجات المطلوبة والقيود الفنية قبل بدء التنفيذ.",
      },
      {
        id: "troubleshooting-7",
        title: "Design Does Not Match Target Audience",
        url: "https://www.behance.net/",
        note: "إعادة دراسة الجمهور المستهدف وسلوكياته واهتماماته وتعديل الاتجاه البصري ليتناسب مع توقعاته.",
      },
      {
        id: "troubleshooting-8",
        title: "Overcrowded Visual Design",
        url: "https://www.adobe.com/products/illustrator.html",
        note: "تقليل العناصر غير الضرورية وتحسين المساحات البيضاء وتبسيط التكوين مع الحفاظ على الرسالة الأساسية.",
      },
      {
        id: "troubleshooting-9",
        title: "Poor Creative Team Alignment",
        url: "https://www.figma.com/",
        note: "توضيح الرؤية الفنية ومشاركة المراجع البصرية وتحديد المسؤوليات ومراجعة مراحل التنفيذ مع الفريق.",
      },
      {
        id: "troubleshooting-10",
        title: "Low-Quality Visual Assets",
        url: "https://www.adobe.com/products/photoshop.html",
        note: "استبدال الصور والملفات منخفضة الجودة بمصادر مناسبة ومراجعة الدقة والألوان وجودة التصدير.",
      },
      {
        id: "troubleshooting-11",
        title: "Inconsistent Campaign Designs",
        url: "https://www.figma.com/",
        note: "إنشاء نظام تصميم موحد للحملة وتحديد قواعد استخدام Key Visual والألوان والخطوط والعناصر المتكررة.",
      },
      {
        id: "troubleshooting-12",
        title: "Poor Art Direction in Photography",
        url: "https://www.pinterest.com/",
        note: "مراجعة Moodboard والإضاءة والخلفيات والزوايا والـ Styling والتأكد من توافق الصور مع الفكرة الإبداعية.",
      },
      {
        id: "troubleshooting-13",
        title: "Client Rejection of Creative Concepts",
        url: "https://www.figma.com/slides/",
        note: "تقديم مبررات استراتيجية وبصرية للفكرة وربط القرارات الإبداعية بأهداف المشروع والجمهور المستهدف.",
      },
      {
        id: "troubleshooting-14",
        title: "Too Many Design Revisions",
        url: "https://www.figma.com/",
        note: "تحسين عملية اعتماد الاتجاه الإبداعي مبكرًا وتوثيق الملاحظات وتجميع Feedback في جولات مراجعة واضحة.",
      },
      {
        id: "troubleshooting-15",
        title: "Weak Key Visual",
        url: "https://www.behance.net/",
        note: "إعادة تطوير العنصر البصري الرئيسي وتحسين الفكرة والتكوين والتباين ومدى ارتباط التصميم برسالة الحملة.",
      },
      {
        id: "troubleshooting-16",
        title: "Design Inconsistency Across Platforms",
        url: "https://www.adobe.com/express/",
        note: "إعداد نسخ مختلفة من التصميم وفق متطلبات كل منصة مع الحفاظ على الهوية والرسالة والعناصر الأساسية.",
      },
      {
        id: "troubleshooting-17",
        title: "Poor Packaging Visual Communication",
        url: "https://www.behance.net/",
        note: "تحسين ترتيب المعلومات على العبوة وإبراز اسم المنتج والمزايا والعناصر الأساسية مع مراعاة مساحة التغليف.",
      },
      {
        id: "troubleshooting-18",
        title: "Visual Design Does Not Support Marketing Objectives",
        url: "https://www.adobe.com/creativecloud.html",
        note: "إعادة ربط القرارات البصرية بهدف الحملة مثل الوعي بالعلامة التجارية أو التفاعل أو المبيعات.",
      },
      {
        id: "troubleshooting-19",
        title: "Poor Motion Graphics Direction",
        url: "https://www.adobe.com/products/aftereffects.html",
        note: "مراجعة توقيت الحركة والانتقالات والإيقاع البصري والتأكد من توافق الحركة مع الرسالة والهوية.",
      },
      {
        id: "troubleshooting-20",
        title: "Unrealistic Production Requirements",
        url: "https://www.figma.com/",
        note: "مراجعة الإمكانيات والميزانية والوقت المتاح وإعادة تحديد نطاق التنفيذ بالتنسيق مع فرق الإنتاج.",
      },
      {
        id: "troubleshooting-21",
        title: "Poor Creative Presentation",
        url: "https://www.figma.com/slides/",
        note: "إعادة تنظيم العرض وتوضيح الفكرة والمراجع البصرية وتطبيقات التصميم وشرح القرارات الإبداعية.",
      },
      {
        id: "troubleshooting-22",
        title: "Visual Trend Overuse",
        url: "https://www.behance.net/",
        note: "تقييم مدى ملاءمة الترند للعلامة التجارية وتجنب استخدام الأساليب الرائجة دون ارتباط حقيقي بالاستراتيجية.",
      },
      {
        id: "troubleshooting-23",
        title: "AI-Generated Visual Inconsistency",
        url: "https://www.adobe.com/products/firefly.html",
        note: "مراجعة مخرجات الذكاء الاصطناعي وتصحيح الاختلافات البصرية والأخطاء والتأكد من اتساقها مع هوية المشروع.",
      },
      {
        id: "troubleshooting-24",
        title: "Missed Creative Deadlines",
        url: "https://trello.com/",
        note: "إعادة ترتيب أولويات الإنتاج وتقسيم المشروع إلى مراحل وتحديد مواعيد واضحة للمراجعات والاعتمادات.",
      },
      {
        id: "troubleshooting-25",
        title: "Weak Creative Differentiation",
        url: "https://www.behance.net/",
        note: "تحليل المنافسين وتحديد الأنماط البصرية المتكررة وتطوير اتجاه إبداعي يمنح العلامة التجارية شخصية مميزة.",
      },
      {
        id: "troubleshooting-26",
        title: "Incorrect File Export Settings",
        url: "https://helpx.adobe.com/photoshop/using/saving-files.html",
        note: "مراجعة إعدادات التصدير وصيغ الملفات والأبعاد ودقة الصور ونظام الألوان حسب متطلبات الطباعة أو النشر الرقمي.",
      },
      {
        id: "troubleshooting-27",
        title: "Print Production Color Issues",
        url: "https://helpx.adobe.com/illustrator/using/printing-saving.html",
        note: "مراجعة Color Profiles وCMYK وBleed وResolution والتنسيق مع المطبعة قبل اعتماد الملفات النهائية.",
      },
      {
        id: "troubleshooting-28",
        title: "Creative Burnout and Repetitive Ideas",
        url: "https://www.behance.net/",
        note: "توسيع مصادر الإلهام واستكشاف مجالات بصرية مختلفة وإجراء جلسات Creative Brainstorming مع الفريق.",
      },
      {
        id: "troubleshooting-29",
        title: "Lack of Creative Performance Insights",
        url: "https://business.facebook.com/",
        note: "التعاون مع فريق التسويق لتحليل أداء التصميمات والإعلانات واستخدام النتائج لتطوير الاتجاهات الإبداعية المستقبلية.",
      },
      {
        id: "troubleshooting-30",
        title: "Creative Quality Control Issues",
        url: "https://www.figma.com/",
        note: "إنشاء Creative Quality Checklist لمراجعة الهوية والتكوين والخطوط والألوان والمقاسات وجودة الملفات قبل التسليم.",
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
          title: "مراجعة الـ Creative Brief",
          url: "https://www.figma.com/",
          note: "قراءة متطلبات المشروع وفهم أهداف الحملة والجمهور المستهدف والرسالة المطلوبة والمخرجات الإبداعية.",
        },
        {
          id: "junior-day-2",
          title: "البحث عن Visual References",
          url: "https://www.pinterest.com/",
          note: "البحث عن مراجع بصرية وأفكار تصميم وإعلانات وصور تساعد على فهم الاتجاه الفني المطلوب.",
        },
        {
          id: "junior-day-3",
          title: "إعداد Moodboards",
          url: "https://www.behance.net/",
          note: "تجميع الصور والألوان والخطوط والتكوينات في Moodboard يوضح الأسلوب البصري المقترح للمشروع.",
        },
        {
          id: "junior-day-4",
          title: "مراجعة التصميمات",
          url: "https://www.adobe.com/products/photoshop.html",
          note: "مراجعة التصميمات من حيث التكوين والألوان والخطوط والتسلسل البصري ومدى توافقها مع الهوية.",
        },
        {
          id: "junior-day-5",
          title: "تطوير Key Visual",
          url: "https://www.adobe.com/products/illustrator.html",
          note: "المشاركة في تطوير التصميم الرئيسي للحملة وتحضير العناصر البصرية التي سيتم استخدامها في التطبيقات المختلفة.",
        },
        {
          id: "junior-day-6",
          title: "التنسيق مع Graphic Designers",
          url: "https://www.figma.com/",
          note: "متابعة تنفيذ التصميمات ومشاركة الملاحظات البصرية والتأكد من فهم متطلبات المشروع.",
        },
        {
          id: "junior-day-7",
          title: "مراجعة Social Media Creatives",
          url: "https://www.adobe.com/express/",
          note: "مراجعة تصميمات المنشورات والقصص والإعلانات والتأكد من توافقها مع الـ Creative Direction.",
        },
        {
          id: "junior-day-8",
          title: "متابعة تعديلات التصميم",
          url: "https://www.figma.com/",
          note: "تنفيذ الملاحظات المعتمدة ومراجعة النسخ الجديدة والتأكد من معالجة الأخطاء البصرية.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة Typography والألوان",
          url: "https://fonts.google.com/",
          note: "التأكد من صحة استخدام الخطوط والألوان والأوزان والمسافات بما يتوافق مع الهوية البصرية.",
        },
        {
          id: "junior-day-10",
          title: "تجهيز ملفات التسليم",
          url: "https://www.adobe.com/creativecloud.html",
          note: "تنظيم ملفات التصميم وتصدير النسخ النهائية بالمقاسات والصيغ المناسبة للمنصات المختلفة.",
        },
        {
          id: "junior-day-11",
          title: "حضور Creative Brainstorming",
          url: "https://www.miro.com/",
          note: "المشاركة في جلسات توليد الأفكار وتقديم مقترحات بصرية جديدة للحملات والمشروعات.",
        },
        {
          id: "junior-day-12",
          title: "تحديث Creative Portfolio",
          url: "https://www.behance.net/",
          note: "توثيق المشروعات والتصميمات النهائية والمراحل الإبداعية للمشاركة في تطوير الـ Portfolio.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "قيادة Creative Direction",
          url: "https://www.behance.net/",
          note: "تحديد الرؤية الفنية للمشروعات والحملات والتأكد من ارتباط الأفكار البصرية بأهداف العلامة التجارية والتسويق.",
        },
        {
          id: "senior-day-2",
          title: "تطوير Creative Concepts",
          url: "https://www.adobe.com/creativecloud.html",
          note: "تطوير الأفكار الإبداعية الرئيسية وتحويل الاستراتيجية التسويقية إلى اتجاهات بصرية واضحة وقابلة للتنفيذ.",
        },
        {
          id: "senior-day-3",
          title: "إدارة Creative Team",
          url: "https://www.figma.com/",
          note: "توزيع المهام ومتابعة أداء Graphic Designers وMotion Designers وPhotographers ومراجعة جودة المخرجات.",
        },
        {
          id: "senior-day-4",
          title: "مراجعة Creative Presentations",
          url: "https://www.figma.com/slides/",
          note: "مراجعة العروض الإبداعية قبل تقديمها للعملاء والتأكد من وضوح الفكرة وقوة المراجع والتطبيقات البصرية.",
        },
        {
          id: "senior-day-5",
          title: "اجتماع مع Marketing Team",
          url: "https://slack.com/",
          note: "مناقشة أهداف الحملات والجمهور والرسائل التسويقية وتحديد المتطلبات الإبداعية بالتعاون مع فرق التسويق والمحتوى.",
        },
        {
          id: "senior-day-6",
          title: "مراجعة Brand Visual Identity",
          url: "https://www.adobe.com/creativecloud.html",
          note: "مراجعة تطبيق الهوية البصرية عبر جميع قنوات التواصل والمواد الإعلانية والتأكد من اتساق شخصية العلامة التجارية.",
        },
        {
          id: "senior-day-7",
          title: "إدارة Photoshoot Production",
          url: "https://www.pinterest.com/",
          note: "توجيه فريق التصوير ومراجعة Shot List والإضاءة والـ Styling والديكور والتأكد من مطابقة النتائج للرؤية الفنية.",
        },
        {
          id: "senior-day-8",
          title: "الإشراف على Campaign Key Visual",
          url: "https://www.behance.net/",
          note: "اعتماد التصميم الرئيسي للحملة ومراجعة قابليته للتطبيق عبر الإعلانات الرقمية والمطبوعات والفيديو والمنصات المختلفة.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Creative Quality",
          url: "https://www.figma.com/",
          note: "مراجعة جودة التصميمات النهائية والتأكد من سلامة الهوية والتكوين والخطوط والألوان والمقاسات قبل الاعتماد.",
        },
        {
          id: "senior-day-10",
          title: "تحليل أداء Creative Assets",
          url: "https://business.facebook.com/",
          note: "مراجعة نتائج التصميمات الإعلانية بالتعاون مع Performance Marketing Team واستخدام البيانات لتطوير الاتجاهات الإبداعية.",
        },
        {
          id: "senior-day-11",
          title: "تطوير Creative Strategy",
          url: "https://www.behance.net/",
          note: "وضع توجهات إبداعية للمشروعات القادمة وتحديد الأساليب البصرية والرسائل والشخصية الفنية للعلامة التجارية.",
        },
        {
          id: "senior-day-12",
          title: "إدارة Client Feedback",
          url: "https://www.figma.com/",
          note: "مناقشة الملاحظات مع العملاء وتحويلها إلى قرارات فنية واضحة دون التأثير على جودة الفكرة الإبداعية.",
        },
        {
          id: "senior-day-13",
          title: "التنسيق مع Production Teams",
          url: "https://www.adobe.com/products/aftereffects.html",
          note: "التنسيق مع فرق الإنتاج والتصوير والمونتاج والـ Motion Graphics لضمان تنفيذ الرؤية الفنية بالمستوى المطلوب.",
        },
        {
          id: "senior-day-14",
          title: "مراجعة Creative Trends",
          url: "https://www.behance.net/",
          note: "متابعة اتجاهات التصميم والإعلانات والتصوير والتقنيات الإبداعية وتقييم مدى مناسبتها لمشروعات العلامة التجارية.",
        },
        {
          id: "senior-day-15",
          title: "إدارة Creative Workflow",
          url: "https://trello.com/",
          note: "تنظيم مراحل العمل وتوزيع الموارد ومتابعة المواعيد النهائية ومراجعات التصميم واعتمادات العملاء.",
        },
        {
          id: "senior-day-16",
          title: "تطوير الفريق الإبداعي",
          url: "https://www.adobe.com/creativecloud.html",
          note: "تقديم التوجيه الفني ومراجعة أعمال أعضاء الفريق وتطوير مهاراتهم في التفكير الإبداعي والتصميم والـ Art Direction.",
        },
        {
          id: "senior-day-17",
          title: "إدارة 360° Campaign Art Direction",
          url: "https://www.behance.net/",
          note: "الإشراف على الاتجاه الفني لحملة متكاملة تشمل Digital وSocial Media وPrint وOutdoor وVideo.",
        },
        {
          id: "senior-day-18",
          title: "تقييم Creative Performance",
          url: "https://business.facebook.com/",
          note: "مراجعة نتائج الحملات الإبداعية وتحليل أداء الأصول البصرية وتحديد فرص التطوير والتحسين.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Creative Research",
          description:
            "استخدام AI في البحث البصري وتحليل العلامات التجارية والمنافسين والاتجاهات الإبداعية، وتحويل الـ Creative Brief إلى اتجاهات فنية قابلة للتطوير.",
          days: [
            {
              id: "ai-research-1",
              title: "Analyzing Creative Briefs",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لتحليل Creative Brief واستخراج أهداف الحملة والجمهور المستهدف والرسالة الأساسية وشخصية العلامة التجارية والقيود الإبداعية، ثم يحولها إلى مجموعة أسئلة واتجاهات فنية محتملة.",
            },
            {
              id: "ai-research-2",
              title: "Researching Visual References",
              url: "https://www.pinterest.com/",
              note: "يستخدم أدوات البحث والمساعدة بالذكاء الاصطناعي لاكتشاف Visual References مرتبطة بفكرة الحملة، مثل Composition وLighting وColor Treatment وPhotography Styles، ثم ينتقي المراجع المناسبة يدويًا.",
            },
            {
              id: "ai-research-3",
              title: "Analyzing Competitor Art Direction",
              url: "https://www.perplexity.ai/",
              note: "يحلل الحملات والمواد البصرية للمنافسين ويقارن أساليب التصوير والألوان والـ Typography والرسائل الإعلانية، بهدف اكتشاف فرص للتميّز البصري.",
            },
            {
              id: "ai-research-4",
              title: "Exploring Creative Trends",
              url: "https://www.behance.net/",
              note: "يستخدم AI للمساعدة في تجميع اتجاهات التصميم والإعلانات والتصوير والـ Motion Graphics، ويقيّم مدى مناسبتها لطبيعة البراند والجمهور بدلًا من تقليد كل Trend منتشر.",
            },
            {
              id: "ai-research-5",
              title: "Developing Visual Moodboard Directions",
              url: "https://www.milanote.com/",
              note: "يستخدم AI لتنظيم الأفكار والمراجع في مجموعات بصرية مختلفة، مثل Editorial وMinimal وCinematic وCommercial Photography، وتجهيز Moodboard يوضح الاختلاف بين كل Creative Direction.",
            },
            {
              id: "ai-research-6",
              title: "Researching Photography & Production Styles",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يبحث عن أساليب التصوير والإضاءة والخلفيات والـ Styling المناسبة للحملة، ويستخدم توليد الصور لاستكشاف احتمالات بصرية أولية قبل إعداد Production Brief.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Creative Analysis",
          description:
            "استخدام AI لتحليل الأفكار والتصميمات والحملات والأصول البصرية، ومراجعة مدى اتساقها مع الرؤية الفنية والهوية التجارية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyzing Visual Composition",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم AI للمساعدة في مراجعة توزيع العناصر والتوازن البصري ونقاط التركيز والـ Negative Space والـ Visual Hierarchy، ويحدد المناطق التي تحتاج إلى تعديل.",
            },
            {
              id: "ai-analysis-2",
              title: "Evaluating Brand Visual Consistency",
              url: "https://www.adobe.com/creativecloud.html",
              note: "يقارن الأصول البصرية بالـ Brand Guidelines المعتمدة، ويراجع الألوان والخطوط وأسلوب الصور والـ Logo Usage، ويحدد الاختلافات التي تحتاج إلى مراجعة بشرية.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyzing Campaign Creative Variations",
              url: "https://www.facebook.com/business/",
              note: "يحلل نسخ الإعلانات المختلفة ويجمع الفروق في الرسائل والتكوين والألوان والصور، ويربط الملاحظات الإبداعية بنتائج الحملات مثل CTR وConversion Rate بالتعاون مع فريق Performance Marketing.",
            },
            {
              id: "ai-analysis-4",
              title: "Reviewing AI-Generated Visual Quality",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم AI للمساعدة في فحص الصور المولدة واكتشاف التشوهات البصرية ومشكلات الإضاءة والمنظور والتفاصيل غير المنطقية، مع مراجعة دقة المنتجات والشعارات والعناصر الأساسية يدويًا.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyzing Photography References",
              url: "https://chatgpt.com/",
              note: "يحلل صور المراجع من حيث زاوية التصوير والإضاءة والـ Camera Framing والـ Styling والخلفية، ويحول الملاحظات إلى تعليمات واضحة لفريق التصوير.",
            },
            {
              id: "ai-analysis-6",
              title: "Evaluating Creative Concepts",
              url: "https://www.notion.com/",
              note: "يستخدم AI لمقارنة Creative Concepts وفق معايير محددة مثل ارتباط الفكرة بالـ Brief ووضوح الرسالة وتميزها وقابليتها للتنفيذ، ويجهز مقارنة تساعد الـ Art Director في اتخاذ القرار.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyzing Campaign Performance Insights",
              url: "https://business.facebook.com/",
              note: "يستخدم AI لتلخيص نتائج الحملات وربط أداء الـ Creative Assets بالـ Audience وPlacement والرسالة الإعلانية، ويستخرج فرضيات لتحسين الاتجاه الفني في الحملات القادمة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Creative Production",
          description:
            "استخدام أدوات Generative AI في تطوير الأفكار البصرية وإنتاج الصور والفيديو والـ Creative Assets، مع الحفاظ على الرؤية الفنية والهوية البصرية التي يحددها Art Director.",
          days: [
            {
              id: "ai-production-1",
              title: "Generating Creative Concepts",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لاستكشاف أفكار بصرية متعددة انطلاقًا من Creative Brief، وتجربة أساليب فنية وتكوينات وألوان مختلفة لاختيار الاتجاه الأنسب للحملة.",
            },
            {
              id: "ai-production-2",
              title: "Creating Campaign Moodboards",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يولد صورًا مرجعية توضح شكل الحملة المقترح من حيث الإضاءة والـ Styling والـ Composition والخلفيات، ثم يجمعها في Moodboard لعرض الرؤية الفنية على الفريق أو العميل.",
            },
            {
              id: "ai-production-3",
              title: "Developing Advertising Key Visuals",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يستخدم Generative Fill وGenerative Expand وأدوات المعالجة المدعومة بالذكاء الاصطناعي لتجربة خلفيات وتكوينات وعناصر بصرية مختلفة أثناء تطوير Key Visual.",
            },
            {
              id: "ai-production-4",
              title: "Creating Product Photography Concepts",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستكشف مشاهد Product Photography مختلفة من حيث الإضاءة والـ Props والخلفيات وزوايا التصوير، مع الحفاظ على شكل المنتج الحقيقي وعدم الاعتماد على صور مولدة قد تغير تفاصيله.",
            },
            {
              id: "ai-production-5",
              title: "Developing Campaign Visual Variations",
              url: "https://www.krea.ai/",
              note: "يستخدم أدوات توليد الصور والتحكم في المراجع البصرية لتطوير Variations متعددة لنفس الفكرة، وتجربة اختلافات في الألوان والتكوين والإضاءة مع الحفاظ على الاتجاه الفني.",
            },
            {
              id: "ai-production-6",
              title: "Producing AI-Assisted Video Concepts",
              url: "https://runwayml.com/",
              note: "يستخدم Runway لتطوير Video Concepts وتجربة حركة الكاميرا والانتقالات والمشاهد السينمائية، وتجهيز Animatics أو Visual Prototypes قبل الإنتاج الفعلي.",
            },
            {
              id: "ai-production-7",
              title: "Creating Motion & Animation References",
              url: "https://www.adobe.com/products/aftereffects.html",
              note: "يستخدم أدوات AI والمساعدة الإبداعية لتطوير أفكار Motion Graphics وتجربة الحركة والإيقاع البصري، ثم يوجه Motion Designer لتنفيذ النسخة النهائية.",
            },
            {
              id: "ai-production-8",
              title: "Developing Visual Presentation",
              url: "https://gamma.app/",
              note: "يستخدم Gamma لتنظيم Creative Concepts والمراجع البصرية والـ Moodboards وتطوير عرض تقديمي يشرح الفكرة والاتجاه الفني والتطبيقات المقترحة للحملة.",
            },
            {
              id: "ai-production-9",
              title: "Preparing Multi-Platform Creative Assets",
              url: "https://www.canva.com/magic/",
              note: "يستخدم أدوات AI لتجهيز Variations أولية من الأصول الإبداعية لمقاسات Social Media وDigital Ads والعروض التقديمية، ثم يراجع المصممون التكوين النهائي لكل منصة.",
            },
            {
              id: "ai-production-10",
              title: "Developing Creative Production Briefs",
              url: "https://chatgpt.com/",
              note: "يحول الرؤية الفنية إلى Production Brief يحتوي على وصف المشاهد والـ Shot List والإضاءة والـ Props والـ Styling والـ Camera Angles ومتطلبات تسليم الصور والفيديو.",
            },
          ],
        },

        automation: {
          title: "AI Creative Workflow Automation",
          description:
            "استخدام AI وWorkflow Automation لتنظيم مراحل العمل الإبداعي من استلام الـ Brief والبحث وتطوير الأفكار إلى مراجعة الأصول والتسليم النهائي.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Creative Brief Processing",
              url: "https://n8n.io/",
              note: "يبني Workflow يستقبل Creative Brief من Forms أو Project Management Tools، ويستخدم LLM لاستخراج أهداف الحملة والجمهور والمخرجات والموعد النهائي، ثم ينشئ Project Task للمراجعة.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Visual Research Collection",
              url: "https://www.notion.com/",
              note: "ينظم مراجع الحملات والروابط والصور والملاحظات داخل Creative Research Database، ويستخدم AI لتصنيف المراجع حسب نوعها مثل Photography وTypography وColor وComposition.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Creative Concept Documentation",
              url: "https://n8n.io/",
              note: "يربط مخرجات جلسات Brainstorming بأداة LLM لتلخيص الأفكار وتجميعها حسب الاتجاه الفني، ثم يحول الأفكار المختارة إلى Concept Documents للمراجعة.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Asset Organization",
              url: "https://drive.google.com/",
              note: "يبني Workflow يستقبل ملفات التصميم والصور والفيديو ويصنفها حسب Campaign وChannel وAsset Type وVersion، ويجهز أسماء ملفات موحدة لتسهيل الوصول إليها.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Creative Approval Requests",
              url: "https://slack.com/",
              note: "يربط أدوات إدارة المشروعات وملفات التصميم بـ Slack لإرسال إشعارات عند جاهزية Creative Assets للمراجعة، وتسجيل ملاحظات الـ Art Director وحالة الاعتماد.",
            },
            {
              id: "ai-automation-6",
              title: "Automating Creative Versioning",
              url: "https://n8n.io/",
              note: "ينظم إنشاء ومتابعة نسخ التصميمات المختلفة حسب الحملة والمنصة والجمهور، ويربط كل نسخة بالـ Brief والملاحظات والاعتماد النهائي.",
            },
            {
              id: "ai-automation-7",
              title: "Automating Campaign Performance Reports",
              url: "https://www.facebook.com/business/",
              note: "يجمع تقارير أداء الإعلانات من مصادر البيانات المتاحة ويستخدم AI لتلخيص أداء الـ Creative Variations واستخراج ملاحظات إبداعية قابلة للاختبار.",
            },
            {
              id: "ai-automation-8",
              title: "Automating Creative Team Updates",
              url: "https://n8n.io/",
              note: "يربط أدوات إدارة المهام والتواصل لإرسال تحديثات دورية عن المشروعات المتأخرة والمهام المفتوحة والأصول التي تنتظر مراجعة أو اعتمادًا.",
            },
          ],
        },

        appBuilder: {
          title: "AI Creative App Building",
          description:
            "استخدام أدوات AI لبناء تطبيقات ونماذج تفاعلية تساعد Art Director في تطوير الأفكار البصرية وعرض الاتجاهات الفنية وإدارة المراجع والأصول الإبداعية.",
          days: [
            {
              id: "ai-app-1",
              title: "Building Creative Concept Presentations",
              url: "https://gamma.app/",
              note: "يبني عروضًا تقديمية تشرح Creative Concepts وتعرض الـ Moodboards والمراجع البصرية والـ Key Visuals والتطبيقات المقترحة للحملة.",
            },
            {
              id: "ai-app-2",
              title: "Building Interactive Moodboards",
              url: "https://www.milanote.com/",
              note: "ينشئ مساحات بصرية تفاعلية لتنظيم الصور والألوان والخطوط والمراجع وملاحظات الفريق، مع تقسيم الاتجاهات الفنية إلى Concepts منفصلة.",
            },
            {
              id: "ai-app-3",
              title: "Building AI Visual Generation Interfaces",
              url: "https://www.krea.ai/",
              note: "يستخدم واجهات توليد الصور والتحكم في المراجع لتجربة Prompts وVisual Styles وCreative Variations بصورة تفاعلية أثناء تطوير الفكرة.",
            },
            {
              id: "ai-app-4",
              title: "Building Creative Review Dashboards",
              url: "https://lovable.dev/",
              note: "يبني Prototype لواجهة داخلية تعرض Creative Assets حسب الحملة والنسخة والحالة، وتسمح لأعضاء الفريق بإضافة الملاحظات ومتابعة الاعتمادات.",
            },
            {
              id: "ai-app-5",
              title: "Building Brand Asset Libraries",
              url: "https://www.notion.com/",
              note: "ينظم Brand Guidelines وLogos وTypography وColor Palettes وPhotography References داخل مكتبة رقمية يسهل على الفريق البحث فيها واستخدام الأصول المعتمدة.",
            },
            {
              id: "ai-app-6",
              title: "Building Campaign Visual Prototypes",
              url: "https://runwayml.com/",
              note: "يحول الأفكار البصرية إلى Video Prototypes وMotion Concepts لعرض شكل الحملة قبل الدخول في مرحلة التصوير والإنتاج النهائي.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Art Direction Single Agent",
          description:
            "وكيل AI يساعد Art Director في تحليل الـ Brief والبحث البصري وتطوير الـ Concepts وتجهيز Production Briefs ومراجعة الأصول الإبداعية، مع ترك القرارات الفنية والاعتمادات النهائية للـ Art Director.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Creative Brief Analysis Agent",
              url: "https://chatgpt.com/",
              note: "يستقبل Creative Brief ويستخرج أهداف الحملة والجمهور والرسالة والـ Brand Personality والقيود الفنية، ثم يجهز ملخصًا بالمتطلبات والأسئلة التي تحتاج إلى توضيح.",
            },
            {
              id: "ai-agent-single-2",
              title: "Visual Research Agent",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن مراجع وحملات وأساليب بصرية مرتبطة بالمشروع، ويجمع روابط المصادر ويصنف النتائج حسب Photography وDesign وTypography وArt Styles.",
            },
            {
              id: "ai-agent-single-3",
              title: "Creative Concept Agent",
              url: "https://www.midjourney.com/",
              note: "يحول الـ Brief إلى مجموعة Creative Concept Directions ويجهز Prompts ومراجع بصرية أولية تساعد Art Director في استكشاف الاحتمالات الإبداعية.",
            },
            {
              id: "ai-agent-single-4",
              title: "Moodboard Development Agent",
              url: "https://www.milanote.com/",
              note: "ينظم المراجع والألوان والصور والـ Typography والـ Composition في Moodboard يوضح هوية كل Creative Direction ويسهل مقارنتها.",
            },
            {
              id: "ai-agent-single-5",
              title: "Art Direction Review Agent",
              url: "https://www.adobe.com/products/photoshop.html",
              note: "يفحص الأصول البصرية المتاحة ويجهز ملاحظات عن Composition وVisual Hierarchy وColor Consistency وImage Quality ومدى ارتباط التصميم بالـ Brief.",
            },
            {
              id: "ai-agent-single-6",
              title: "Production Brief Agent",
              url: "https://chatgpt.com/",
              note: "يحول الـ Creative Direction المعتمد إلى Production Brief يتضمن المشاهد والـ Shot List والإضاءة والـ Styling والـ Props والـ Camera Angles ومتطلبات التسليم.",
            },
            {
              id: "ai-agent-single-7",
              title: "Creative Presentation Agent",
              url: "https://gamma.app/",
              note: "يجمع الأفكار والمراجع والـ Moodboards والـ Key Visuals في عرض تقديمي منظم يشرح الفكرة والاتجاه الفني وتطبيقاته المختلفة.",
            },
            {
              id: "ai-agent-single-8",
              title: "Creative Asset Organization Agent",
              url: "https://www.notion.com/",
              note: "يصنف الأصول الإبداعية حسب المشروع والحملة والمنصة والنسخة، ويجهز سجلًا يوضح الملفات المعتمدة والمرفوضة والملاحظات المرتبطة بكل أصل.",
            },
          ],
        },

        multiAgent: {
          title: "Art Direction Multi-Agent System",
          description:
            "مجموعة Agents متخصصة تتعاون في تنفيذ دورة العمل الإبداعي؛ من فهم الـ Brief والبحث وتطوير الـ Concepts إلى إنتاج المراجع ومراجعة الجودة وتجهيز ملفات التسليم. الـ Art Director يظل صاحب الرؤية الفنية والمسؤول عن اعتماد الاتجاه الإبداعي.",
          agents: {
            creativeResearchAgent: {
              title: "Creative Research Agent",
              description:
                "مسؤول عن البحث البصري وتحليل السوق والمنافسين وتجميع المراجع والاتجاهات الفنية المناسبة للمشروع.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Researching Campaign References",
                  url: "https://www.behance.net/",
                  note: "يجمع أمثلة لحملات إعلانية ومشروعات بصرية مرتبطة بالـ Brief، ويصنفها حسب المجال والأسلوب الفني ونوع التنفيذ.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Analyzing Competitor Visual Identity",
                  url: "https://www.perplexity.ai/",
                  note: "يحلل الهوية البصرية للمنافسين ويستخرج الأنماط المتكررة والفرص التي يمكن استغلالها لبناء اتجاه بصري مميز.",
                },
              ],
            },

            brandAnalysisAgent: {
              title: "Brand Analysis Agent",
              description:
                "مسؤول عن تحليل شخصية العلامة التجارية والـ Brand Guidelines والتأكد من ارتباط الاتجاهات الإبداعية بهوية البراند.",
              days: [
                {
                  id: "ai-agent-brand-1",
                  title: "Analyzing Brand Guidelines",
                  url: "https://www.adobe.com/creativecloud.html",
                  note: "يستخرج قواعد الهوية البصرية من الملفات المتاحة، مثل الألوان والخطوط والشعارات وأسلوب الصور والـ Graphic Elements.",
                },
                {
                  id: "ai-agent-brand-2",
                  title: "Evaluating Brand Consistency",
                  url: "https://www.notion.com/",
                  note: "يقارن الأصول الإبداعية بالمراجع المعتمدة ويحدد الاختلافات في استخدام الهوية، ويجهز قائمة بالملاحظات التي تحتاج إلى مراجعة.",
                },
              ],
            },

            artDirectionAgent: {
              title: "Art Direction Agent",
              description:
                "يساعد في تحويل استراتيجية الحملة إلى Creative Concepts واتجاهات فنية واضحة ومترابطة.",
              days: [
                {
                  id: "ai-agent-direction-1",
                  title: "Developing Creative Directions",
                  url: "https://chatgpt.com/",
                  note: "يقترح اتجاهات فنية مختلفة بناءً على أهداف الحملة والجمهور وشخصية البراند، ويشرح الفكرة والرسالة والأسلوب البصري لكل اتجاه.",
                },
                {
                  id: "ai-agent-direction-2",
                  title: "Defining Visual Style",
                  url: "https://www.midjourney.com/",
                  note: "يجهز Visual References توضح الـ Color Palette وComposition وLighting وPhotography Style لكل اتجاه فني مقترح.",
                },
              ],
            },

            conceptGenerationAgent: {
              title: "Creative Concept Generation Agent",
              description:
                "مسؤول عن استكشاف الأفكار الإبداعية وتحويلها إلى تصورات بصرية أولية قابلة للعرض والتطوير.",
              days: [
                {
                  id: "ai-agent-concept-1",
                  title: "Generating Campaign Concepts",
                  url: "https://www.midjourney.com/",
                  note: "يحول الأفكار المعتمدة مبدئيًا إلى صور Concept Art متعددة تساعد الفريق في استكشاف شكل الحملة قبل الإنتاج.",
                },
                {
                  id: "ai-agent-concept-2",
                  title: "Developing Key Visual Prototypes",
                  url: "https://www.adobe.com/products/firefly.html",
                  note: "ينشئ تصورات أولية للـ Key Visual ويجرب الخلفيات والتكوينات والإضاءة والعناصر البصرية، مع الالتزام بمواصفات المنتج والهوية.",
                },
              ],
            },

            productionAgent: {
              title: "Creative Production Agent",
              description:
                "مسؤول عن المساعدة في تجهيز متطلبات الإنتاج البصري والتصوير والفيديو والـ Motion Graphics.",
              days: [
                {
                  id: "ai-agent-production-1",
                  title: "Preparing Photoshoot Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحول الاتجاه الفني إلى Shot List ويحدد المشاهد وزوايا التصوير والـ Props والـ Styling والإضاءة المطلوبة لكل صورة.",
                },
                {
                  id: "ai-agent-production-2",
                  title: "Developing Video Production References",
                  url: "https://runwayml.com/",
                  note: "ينشئ Video References وMotion Prototypes توضح حركة الكاميرا وانتقالات المشاهد والإيقاع البصري قبل تنفيذ التصوير والمونتاج.",
                },
              ],
            },

            visualAssetAgent: {
              title: "Visual Asset Generation Agent",
              description:
                "مسؤول عن إنتاج وتجهيز الأصول البصرية المساعدة باستخدام أدوات Generative AI وفق الاتجاه الفني المعتمد.",
              days: [
                {
                  id: "ai-agent-assets-1",
                  title: "Generating Visual Assets",
                  url: "https://www.adobe.com/products/firefly.html",
                  note: "ينتج خلفيات وعناصر بصرية وصورًا مرجعية تدعم التصميمات والحملات، مع مراجعة حقوق الاستخدام وجودة العناصر قبل تسليمها.",
                },
                {
                  id: "ai-agent-assets-2",
                  title: "Creating Creative Variations",
                  url: "https://www.krea.ai/",
                  note: "ينشئ Variations للأصول البصرية مع الحفاظ على الاتجاه الفني العام، ويجهز نسخًا للمقارنة والاختيار.",
                },
              ],
            },

            qualityControlAgent: {
              title: "Creative Quality Control Agent",
              description:
                "مسؤول عن فحص الأصول الإبداعية ومراجعة الاتساق البصري وجودة الملفات قبل الاعتماد والتسليم.",
              days: [
                {
                  id: "ai-agent-quality-1",
                  title: "Reviewing Visual Quality",
                  url: "https://www.adobe.com/products/photoshop.html",
                  note: "يفحص الصور والتصميمات بحثًا عن التشوهات البصرية ومشكلات التكوين والألوان والتفاصيل غير المتناسقة، ويجهز تقريرًا بالملاحظات.",
                },
                {
                  id: "ai-agent-quality-2",
                  title: "Checking Creative Deliverables",
                  url: "https://www.figma.com/",
                  note: "يراجع مقاسات الملفات وصيغ التصدير والنسخ المختلفة ومدى مطابقتها لمتطلبات المنصات والـ Brand Guidelines.",
                },
              ],
            },

            supervisorAgent: {
              title: "Creative Supervisor Agent",
              description:
                "ينسق العمل بين الوكلاء المتخصصين ويتابع انتقال المشروع من البحث إلى تطوير الفكرة والإنتاج والمراجعة والتسليم.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Coordinating Creative Tasks",
                  url: "https://n8n.io/",
                  note: "يستقبل Creative Brief ويقسم المشروع إلى مهام بحث وتحليل وتطوير Concepts وإنتاج ومراجعة، ويوجه كل مهمة إلى Agent المتخصص.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Reviewing Creative Deliverables",
                  url: "https://www.notion.com/",
                  note: "يجمع مخرجات الوكلاء ويقارنها بمتطلبات المشروع والاتجاه الفني المعتمد، ويحدد المهام الناقصة والملاحظات التي تحتاج قرار Art Director.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Preparing Creative Project Reports",
                  url: "https://gamma.app/",
                  note: "يجهز تقريرًا عن تقدم المشروع والاتجاهات الفنية والمراجع والأصول المنتجة وحالة المراجعات والاعتمادات، ويعرضه على Art Director لاتخاذ القرارات النهائية.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Art Director
     * ----------------------------------------------------- */

    skills: [
      "Art Direction",
      "Creative Direction",
      "Visual Storytelling",
      "Creative Concept Development",
      "Visual Communication",
      "Brand Identity Design",
      "Brand Guidelines",
      "Graphic Design",
      "Typography",
      "Color Theory",
      "Layout & Composition",
      "Visual Hierarchy",
      "Design Principles",
      "Campaign Art Direction",
      "Advertising Design",
      "Digital Art Direction",
      "Print Design",
      "Social Media Visual Direction",
      "Photography Direction",
      "Video Art Direction",
      "Motion Graphics",
      "Creative Brief Development",
      "Moodboard Creation",
      "Visual Research",
      "Creative Strategy",
      "Campaign Visual Development",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Adobe After Effects",
      "Adobe Premiere Pro",
      "Figma",
      "Blender",
      "3D Design Fundamentals",
      "AI Image Generation",
      "Creative Presentation",
      "Design Feedback & Critique",
      "Team Leadership",
      "Creative Team Management",
      "Designer Collaboration",
      "Marketing Team Collaboration",
      "Client Presentation",
      "Creative Problem Solving",
      "Attention to Detail",
      "Project Management",
      "Quality Control",
      "Visual Consistency",
      "Creative Trend Analysis",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Art Director
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التصميم والإبداع / الإدارة الفنية",

      level: "الدور الوظيفي",

      title: "Art Director",

      arabicTitle: "المدير الفني",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء لفهم دور المدير الفني في تطوير الأفكار الإبداعية وتحويلها إلى تجارب واتصالات بصرية متكاملة.",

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
        "يتولى المدير الفني قيادة الجانب البصري والإبداعي للمشروعات والحملات التسويقية، بداية من تطوير الفكرة الإبداعية وتحديد الاتجاه الفني وحتى الإشراف على تنفيذ التصميمات والصور والفيديوهات والمواد الإعلانية. يضمن اتساق الهوية البصرية وجودة المخرجات، ويوجه فريق المصممين والمصورين والمبدعين بالتعاون مع فرق التسويق والمحتوى والإنتاج.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير الأفكار والمفاهيم الإبداعية للحملات",

        "تحديد الاتجاه الفني والهوية البصرية للمشروعات",

        "إدارة وتطوير الهوية البصرية للعلامات التجارية",

        "إعداد Moodboards والمراجع البصرية",

        "الإشراف على التصميمات الإعلانية والرقمية والمطبوعة",

        "توجيه جلسات التصوير والإنتاج المرئي",

        "الإشراف على إنتاج الفيديوهات والـ Motion Graphics",

        "ضمان الاتساق البصري عبر جميع المنصات",

        "توجيه فريق المصممين ومراجعة جودة الأعمال",

        "التعاون مع فرق التسويق والمحتوى والإنتاج",

        "تقديم الأفكار الإبداعية للعملاء وأصحاب القرار",

        "متابعة الاتجاهات الفنية والتقنيات الإبداعية الحديثة",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومهارات أساسية وأمثلة ليوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على قنوات المصممين والمديرين الفنيين والخبراء في المجالات الإبداعية، وتابع مصادر الإلهام والتصميم والهوية البصرية والإعلانات والإنتاج الفني.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Art Director",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية للمدير الفني حسب مستوى الخبرة، من تطوير الأفكار الإبداعية ومراجعة التصميمات إلى قيادة الاتجاه الفني والاستراتيجية الإبداعية.",

      junior: "Junior Art Director",

      senior: "Senior Art Director",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة الفنية والأدوات والتطبيقات والمشروعات الإبداعية والمشكلات والحلول ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Design & Creative / Art Direction",

      level: "ROLE PROFILE",

      title: "Art Director",

      arabicTitle: "Art Direction & Creative Leadership Specialist",

      intro:
        "A professional resource library covering creative learning materials, visual references, professional tools, practical projects, troubleshooting, and performance metrics for understanding art direction and creative leadership.",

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
        "An Art Director leads the visual and creative direction of projects and marketing campaigns, from developing creative concepts and defining visual styles to supervising the execution of designs, photography, videos, and advertising materials. Ensures visual consistency and quality while guiding designers, photographers, and creative professionals in collaboration with marketing, content, and production teams.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Creative concept development for campaigns",

        "Defining art direction and visual styles",

        "Brand identity development and management",

        "Moodboard creation and visual research",

        "Supervising digital, print, and advertising designs",

        "Photography direction and production",

        "Video production and motion graphics supervision",

        "Maintaining visual consistency across platforms",

        "Creative team leadership and design quality control",

        "Collaboration with marketing, content, and production teams",

        "Presenting creative concepts to clients and stakeholders",

        "Monitoring creative trends and emerging technologies",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, core skills, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore creative professionals, art direction experts, design channels, and inspiration sources covering visual identity, advertising, photography, and creative production.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an Art Director",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from creative concept development and design reviews to leading visual direction and creative strategy.",

      junior: "Junior Art Director",

      senior: "Senior Art Director",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines creative knowledge, professional tools, practical projects, troubleshooting, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Art Director داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Art Director] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-art-director",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Art Director] Failed to register profile.");

    return;
  }

  console.info("[Art Director] Profile registered successfully.");
})();
