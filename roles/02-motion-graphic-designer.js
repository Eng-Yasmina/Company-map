(() => {
  "use strict";

  /* =========================================================
   * 1. Motion Graphic Designer DATA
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
          title: "Ben Marriott",
          url: "https://www.youtube.com/@BenMarriott",
          note: "دروس عملية في After Effects و2D Motion Design، تشمل Typography Animation وShape Animation والـTransitions والـMotion Principles.",
        },
        {
          id: "youtube-2",
          title: "School of Motion",
          url: "https://www.youtube.com/@SchoolofMotion",
          note: "محتوى تعليمي متخصص في Motion Graphics وAnimation وArt Direction، مع تحليل مشروعات وتقنيات مستخدمة في الصناعة.",
        },
        {
          id: "youtube-3",
          title: "Motion Design School",
          url: "https://www.youtube.com/@motiondesignschool",
          note: "دروس في 2D و3D Motion Design، وتحريك الشعارات والنصوص والأشكال، واستخدام After Effects وCinema 4D وBlender.",
        },
        {
          id: "youtube-4",
          title: "Jake In Motion",
          url: "https://www.youtube.com/@JakeInMotion",
          note: "شروحات لأدوات After Effects وEffects وExpressions وتقنيات بناء وتحسين مشروعات الموشن جرافيك.",
        },
        {
          id: "youtube-5",
          title: "Evan Abrams",
          url: "https://www.youtube.com/@ECAbrams",
          note: "دروس في تحريك الرسوم والأشكال والنصوص داخل After Effects، مع تطبيقات على Animation وCompositing.",
        },
        {
          id: "youtube-6",
          title: "Maxon",
          url: "https://www.youtube.com/@MaxonVFX",
          note: "دروس وعروض متخصصة في Cinema 4D وMoGraph وRedshift و3D Motion Design.",
        },
        {
          id: "youtube-7",
          title: "Adobe Creative Cloud",
          url: "https://www.youtube.com/@AdobeCreativeCloud",
          note: "شروحات وأفكار إبداعية لاستخدام After Effects وIllustrator وPhotoshop في التصميم والتحريك والإنتاج البصري.",
        },
        {
          id: "youtube-8",
          title: "Ben Marriott — Motion Design Tutorials",
          url: "https://www.youtube.com/results?search_query=Ben+Marriott+motion+design+tutorials",
          note: "مصدر إضافي لدراسة أساليب التحريك الإبداعي وبناء مشاهد Motion Design متكاملة.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "Adobe After Effects",
          url: "https://www.facebook.com/AfterEffects/",
          note: "متابعة أخبار After Effects وأمثلة الاستخدام والتحديثات المتعلقة بالتحريك والمؤثرات البصرية.",
        },
        {
          id: "facebook-2",
          title: "Maxon",
          url: "https://www.facebook.com/MaxonVFX/",
          note: "متابعة أعمال Cinema 4D وRedshift وتقنيات 3D Motion Graphics ومشروعات الفنانين.",
        },
        {
          id: "facebook-3",
          title: "School of Motion",
          url: "https://www.facebook.com/schoolofmotion/",
          note: "متابعة المحتوى التعليمي ومشروعات مجتمع Motion Design ومناقشات تطوير المهارات.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "Ben Marriott",
          url: "https://www.instagram.com/ben_marriott/",
          note: "استلهام أفكار 2D Animation وTypography Motion وطرق تقديم الأفكار بصريًا.",
        },
        {
          id: "instagram-2",
          title: "Motion Design School",
          url: "https://www.instagram.com/motiondesignschool/",
          note: "مشروعات وأعمال Motion Graphics و3D Animation وتقنيات التحريك المختلفة.",
        },
        {
          id: "instagram-3",
          title: "School of Motion",
          url: "https://www.instagram.com/schoolofmotion/",
          note: "عرض أعمال Motion Designers ومحتوى تعليمي وإلهام بصري من مشروعات احترافية.",
        },
        {
          id: "instagram-4",
          title: "Maxon",
          url: "https://www.instagram.com/maxonvfx/",
          note: "استكشاف أعمال 3D Motion Design والـProcedural Animation والـVisual Effects.",
        },
        {
          id: "instagram-5",
          title: "Motionographer",
          url: "https://www.instagram.com/motionographer/",
          note: "متابعة أحدث الأعمال والاتجاهات الفنية في Motion Design والإنتاج البصري المتحرك.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "Adobe",
          url: "https://www.tiktok.com/@adobe",
          note: "مقاطع قصيرة عن أدوات Adobe وتقنيات التصميم والتحريك والإنتاج الإبداعي.",
        },
        {
          id: "tiktok-2",
          title: "Maxon",
          url: "https://www.tiktok.com/@maxonvfx",
          note: "أمثلة قصيرة على Cinema 4D و3D Motion Graphics والمؤثرات البصرية.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "School of Motion Community",
          url: "https://www.schoolofmotion.com/",
          note: "مجتمع تعليمي للتواصل مع Motion Designers ومشاركة الأعمال والحصول على ملاحظات وتطوير المهارات المهنية.",
        },
        {
          id: "community-2",
          title: "Motionographer",
          url: "https://motionographer.com/",
          note: "منصة متخصصة في عرض أعمال الاستوديوهات والفنانين ومتابعة اتجاهات Motion Design والإعلانات المتحركة.",
        },
        {
          id: "community-3",
          title: "Behance — Motion Graphics",
          url: "https://www.behance.net/search/projects/motion%20graphics",
          note: "استكشاف ملفات الأعمال الاحترافية ودراسة Showreels وExplainer Videos وLogo Animation ومشروعات Motion Design.",
        },
        {
          id: "community-4",
          title: "Dribbble — Motion Design",
          url: "https://dribbble.com/tags/motion-design",
          note: "متابعة أفكار التحريك القصير وUI Motion وAnimated Illustrations والتطبيقات البصرية الرقمية.",
        },
        {
          id: "community-5",
          title: "The Rookies",
          url: "https://www.therookies.co/",
          note: "مجتمع لعرض الأعمال الإبداعية والتواصل مع فنانين وطلاب ومحترفين في Animation وMotion Design وCG.",
        },
        {
          id: "community-6",
          title: "Blender Artists",
          url: "https://blenderartists.org/",
          note: "مجتمع لمشاركة ومناقشة مشروعات Blender، بما فيها 3D Motion Graphics والتحريك الإجرائي.",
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
        title: "Adobe After Effects Tutorials",
        url: "https://helpx.adobe.com/after-effects/tutorials.html",
        note: "المصدر الرسمي لتعلم After Effects، ويشمل Animation Essentials وShape Layers وText Animation وMotion Graphics وExpressions وCompositing.",
      },
      {
        id: "knowledge-2",
        title: "Adobe Learn — After Effects",
        url: "https://www.adobe.com/learn/after-effects",
        note: "دروس تطبيقية لبناء مشروعات Motion Graphics وتحريك النصوص والأشكال وإنشاء المؤثرات والانتقالات البصرية.",
      },
      {
        id: "knowledge-3",
        title: "Adobe — Motion Graphics Templates",
        url: "https://www.adobe.com/learn/after-effects/web/create-motion-graphics",
        note: "شرح إنشاء Motion Graphics Templates بصيغة MOGRT، وتجهيز عناصر قابلة للتعديل وإعادة الاستخدام داخل Premiere Pro.",
      },
      {
        id: "knowledge-4",
        title: "School of Motion",
        url: "https://www.schoolofmotion.com/",
        note: "برامج ودروس متخصصة في Motion Design وAnimation وVisual Effects وDesign Fundamentals وتطوير المهارات المطلوبة للعمل في الاستوديوهات.",
      },
      {
        id: "knowledge-5",
        title: "Motion Design School",
        url: "https://motiondesign.school/",
        note: "مسارات تعليمية في 2D Motion و3D Animation وAfter Effects وCinema 4D وCharacter Animation وLogo Animation.",
      },
      {
        id: "knowledge-6",
        title: "Maxon — Cinema 4D Learning",
        url: "https://www.maxon.net/en/cinema-4d",
        note: "مصدر رسمي لتعلم Cinema 4D وتطبيقاته في Motion Graphics والتحريك الإجرائي والنمذجة والإضاءة والرندر.",
      },
      {
        id: "knowledge-7",
        title: "Cineversity Tutorials",
        url: "https://cineversity.maxon.net/en/tutorials",
        note: "مكتبة تعليمية من Maxon تضم دروسًا في Cinema 4D وMoGraph وRedshift وAnimation وVisual Effects.",
      },
      {
        id: "knowledge-8",
        title: "Maxon — MoGraph Basics",
        url: "https://www.maxon.net/en/cinema-4d/features/mograph-basics",
        note: "شرح أساسيات MoGraph داخل Cinema 4D، بما يشمل Cloner وEffectors والتحريك الإجرائي للأشكال والعناصر.",
      },
      {
        id: "knowledge-9",
        title: "Blender Manual — Animation",
        url: "https://docs.blender.org/manual/en/latest/animation/",
        note: "توثيق أدوات التحريك في Blender، بما يشمل Keyframes وDope Sheet وGraph Editor وNLA وAnimation Constraints.",
      },
      {
        id: "knowledge-10",
        title: "Blender Studio Training",
        url: "https://studio.blender.org/training/",
        note: "دروس ومشروعات تطبيقية في Blender تشمل التحريك والإضاءة والإنتاج ثلاثي الأبعاد وتطوير مشاهد متكاملة.",
      },
      {
        id: "knowledge-11",
        title: "Cavalry Learn",
        url: "https://cavalry.scenegroup.co/learn",
        note: "مصادر لتعلم التصميم والتحريك الإجرائي ثنائي الأبعاد، وإنشاء الرسوم المتحركة المعتمدة على البيانات والأشكال والنصوص.",
      },
      {
        id: "knowledge-12",
        title: "Rive Documentation",
        url: "https://rive.app/docs",
        note: "تعلم إنشاء الرسوم المتحركة التفاعلية باستخدام State Machines وAnimation Timelines، مع تطبيقات في واجهات المستخدم والمنتجات الرقمية.",
      },
      {
        id: "knowledge-13",
        title: "Motionographer — Articles",
        url: "https://motionographer.com/",
        note: "مقالات ودراسات حالة عن أساليب Motion Design والاتجاهات الفنية والإنتاج الإبداعي وتحليل أعمال الاستوديوهات.",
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
          title: "Hand-Drawn Storyboarding",
          year: "قديمًا",
          url: "",
          note: "رسم المشاهد وتسلسل الحركة على الورق لتخطيط الإعلان أو الفيلم وتحديد الكادرات والتوقيت قبل بدء التحريك.",
        },
        {
          id: "before-2",
          title: "Traditional Cel Animation",
          year: "قديمًا",
          url: "",
          note: "رسم كل مرحلة من مراحل الحركة على أوراق شفافة متتابعة، ثم تصويرها إطارًا بإطار لإنتاج الرسوم المتحركة.",
        },
        {
          id: "before-3",
          title: "Stop Motion Animation",
          year: "قديمًا",
          url: "",
          note: "تحريك المجسمات والعناصر الحقيقية بتغيير مواضعها وتصوير كل تغيير على هيئة إطار مستقل.",
        },
        {
          id: "before-4",
          title: "Traditional Rotoscoping",
          year: "قديمًا",
          url: "",
          note: "تتبع الحركة من لقطات فيديو حقيقية إطارًا بإطار لإنتاج حركة مرسومة أو أقنعة دقيقة للعناصر.",
        },
        {
          id: "before-5",
          title: "Optical Compositing",
          year: "قديمًا",
          url: "",
          note: "دمج لقطات وصور وعناصر بصرية باستخدام تقنيات التصوير والطباعة الضوئية قبل انتشار برامج الـDigital Compositing.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Adobe Illustrator",
          year: 1987,
          url: "https://www.adobe.com/products/illustrator.html",
          note: "إنشاء الرسوم والأيقونات والشخصيات والعناصر Vector وتجهيزها للتحريك داخل After Effects.",
        },
        {
          id: "software-2",
          title: "Adobe Photoshop",
          year: 1988,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "تحرير الصور وتجهيز الخامات والعناصر البصرية والـTextures المستخدمة في مشروعات Motion Design.",
        },
        {
          id: "software-3",
          title: "Adobe After Effects",
          year: 1993,
          url: "https://www.adobe.com/products/aftereffects.html",
          note: "الأداة الأساسية في كثير من أعمال Motion Graphics، وتستخدم لتحريك النصوص والأشكال والشعارات والرسوم التوضيحية وإنشاء المؤثرات البصرية والـCompositing.",
        },
        {
          id: "software-4",
          title: "Adobe Premiere Pro",
          year: 1991,
          url: "https://www.adobe.com/products/premiere.html",
          note: "مونتاج الفيديو وتجميع اللقطات والصوت ودمج مشاهد Motion Graphics في فيديو نهائي.",
        },
        {
          id: "software-5",
          title: "Maxon Cinema 4D",
          year: 1993,
          url: "https://www.maxon.net/en/cinema-4d",
          note: "تصميم وتحريك العناصر ثلاثية الأبعاد، وإنشاء Procedural Animation باستخدام MoGraph، وإنتاج المشاهد والإعلانات ثلاثية الأبعاد.",
        },
        {
          id: "software-6",
          title: "Autodesk Maya",
          year: 1998,
          url: "https://www.autodesk.com/products/maya/overview",
          note: "يستخدم في تحريك الشخصيات والمجسمات وإنشاء مشاهد ثلاثية الأبعاد، خاصة في مشروعات Motion Design التي تتضمن Character Animation.",
        },
        {
          id: "software-7",
          title: "Blender",
          year: 1998,
          url: "https://www.blender.org/",
          note: "برنامج مجاني ومفتوح المصدر لإنشاء وتحريك المشاهد ثلاثية الأبعاد، مع أدوات Modeling وGeometry Nodes وAnimation وRendering.",
        },
        {
          id: "software-8",
          title: "Houdini",
          year: 1996,
          url: "https://www.sidefx.com/products/houdini/",
          note: "أداة متقدمة للتحريك الإجرائي والمحاكاة والمؤثرات البصرية وإنشاء الأنظمة المعقدة باستخدام Node-Based Workflows.",
        },
        {
          id: "software-9",
          title: "DaVinci Resolve",
          year: 2004,
          url: "https://www.blackmagicdesign.com/products/davinciresolve",
          note: "مونتاج الفيديو وتصحيح الألوان ومعالجة الصوت وتجهيز النسخ النهائية من مشروعات Motion Graphics وShowreels.",
        },
        {
          id: "software-10",
          title: "Maxon Redshift",
          year: 2012,
          url: "https://www.maxon.net/en/redshift",
          note: "محرك GPU Rendering لإنتاج صور ومشاهد ثلاثية الأبعاد بجودة عالية، ويستخدم مع Cinema 4D في مشروعات Motion Graphics.",
        },
        {
          id: "software-11",
          title: "Rive",
          year: 2019,
          url: "https://rive.app/",
          note: "إنشاء رسوم متحركة تفاعلية وواجهات متحركة باستخدام State Machines، خاصة لتطبيقات الويب والموبايل وتجارب المنتجات الرقمية.",
        },
        {
          id: "software-12",
          title: "Cavalry",
          year: 2021,
          url: "https://cavalry.scenegroup.co/",
          note: "برنامج متخصص في 2D Motion Design والتحريك الإجرائي، ويتميز بإنشاء الرسوم المتحركة المعتمدة على البيانات والأشكال والنصوص.",
        },
        {
          id: "software-13",
          title: "Autograph",
          year: 2023,
          url: "https://www.maxon.net/en/product-detail/autograph",
          note: "أداة للتحريك ثنائي وثلاثي الأبعاد والـCompositing، تساعد على بناء مشاهد Motion Graphics متعددة الطبقات والتحكم في العناصر المتحركة.",
        },
        {
          id: "software-14",
          title: "Figma",
          year: 2012,
          url: "https://www.figma.com/",
          note: "تصميم العناصر والواجهات والـStoryboards البصرية وتجهيز الأصول المستخدمة في UI Motion وProduct Animation.",
        },
        {
          id: "software-15",
          title: "LottieFiles",
          year: 2017,
          url: "https://lottiefiles.com/",
          note: "معاينة ومشاركة وإدارة الرسوم المتحركة بصيغة Lottie، وتجهيز Animations خفيفة للاستخدام في المواقع والتطبيقات.",
        },
        {
          id: "software-16",
          title: "Easing",
          year: 2014,
          url: "https://easings.net/",
          note: "مرجع بصري لأنواع Easing Functions يساعد على فهم التسارع والتباطؤ وتحسين توقيت وانتقالات الحركة.",
        },
        {
          id: "software-17",
          title: "Google Fonts",
          year: 2010,
          url: "https://fonts.google.com/",
          note: "اختيار الخطوط المستخدمة في Typography Animation وتصميم العناوين والرسوم المتحركة النصية.",
        },
        {
          id: "software-18",
          title: "Mixkit",
          year: 2019,
          url: "https://mixkit.co/",
          note: "مكتبة أصول إبداعية تشمل فيديوهات ومؤثرات صوتية وموسيقى ومواد مرئية يمكن الاستفادة منها في مشروعات الفيديو وفق شروط الترخيص.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Runway",
          year: 2023,
          url: "https://runwayml.com/",
          note: "توليد الفيديو من النصوص والصور وتحويل اللقطات وتعديلها والتحكم في الحركة والكاميرا، مع استخدام النتائج كعناصر داخل مشروعات Motion Design.",
        },
        {
          id: "ai-2",
          title: "Pika",
          year: 2023,
          url: "https://pika.art/",
          note: "توليد وتحريك الصور والمشاهد القصيرة باستخدام الأوامر النصية والصور المرجعية، وإنشاء لقطات بصرية يمكن دمجها في الفيديوهات الإعلانية.",
        },
        {
          id: "ai-3",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://firefly.adobe.com/",
          note: "توليد الصور والفيديو والمؤثرات البصرية من الأوصاف النصية، مع إمكانيات لتوسيع اللقطات وتطوير العناصر المستخدمة في مشروعات الفيديو.",
        },
        {
          id: "ai-4",
          title: "Luma Dream Machine",
          year: 2024,
          url: "https://lumalabs.ai/dream-machine",
          note: "توليد مقاطع فيديو من النصوص والصور وتحريك المشاهد والكاميرا لإنتاج لقطات سينمائية قصيرة.",
        },
        {
          id: "ai-5",
          title: "Kling AI",
          year: 2024,
          url: "https://klingai.com/",
          note: "توليد فيديوهات من النصوص والصور مع التحكم في حركة العناصر والكاميرا، واستخدامها في الإعلانات والمشاهد الإبداعية.",
        },
        {
          id: "ai-6",
          title: "Hailuo AI",
          year: 2024,
          url: "https://hailuoai.video/",
          note: "توليد مقاطع فيديو من النصوص والصور وتحويل الأفكار والمشاهد الثابتة إلى لقطات متحركة.",
        },
        {
          id: "ai-7",
          title: "OpenAI Sora",
          year: 2024,
          url: "https://sora.com/",
          note: "توليد الفيديو من الأوصاف النصية والصور، واستكشاف المشاهد والحركة واللقطات الإبداعية المستخدمة في المحتوى المرئي.",
        },
        {
          id: "ai-8",
          title: "Google Veo",
          year: 2024,
          url: "https://deepmind.google/models/veo/",
          note: "توليد فيديوهات عالية الجودة من النصوص والصور، مع إمكانيات لفهم الحركة والمشهد وإنتاج لقطات يمكن استخدامها في الإنتاج الإبداعي.",
        },
        {
          id: "ai-9",
          title: "ComfyUI",
          year: 2023,
          url: "https://www.comfy.org/",
          note: "بناء Workflows مرئية لتشغيل نماذج توليد الصور والفيديو محليًا أو عبر خدمات مدعومة، والتحكم في مراحل الإنتاج باستخدام Node-Based Workflows.",
        },
        {
          id: "ai-10",
          title: "Topaz Video AI",
          year: 2022,
          url: "https://www.topazlabs.com/topaz-video",
          note: "تحسين جودة الفيديو ورفع الدقة وتقليل التشويش وإضافة إطارات وسيطة لزيادة سلاسة الحركة.",
        },
        {
          id: "ai-11",
          title: "ElevenLabs",
          year: 2022,
          url: "https://elevenlabs.io/",
          note: "توليد التعليق الصوتي وتحويل النصوص إلى كلام وأصوات متعددة، وتجهيز Voice-over لمشروعات الإعلانات والفيديو.",
        },
        {
          id: "ai-12",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تطوير أفكار الفيديو وكتابة Scripts وStoryboards واقتراح تسلسل المشاهد وكتابة Prompts لأدوات توليد الصور والفيديو.",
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
        title: "Animated Typography",
        note: "صمّم مشهدًا قصيرًا يعتمد على تحريك الكلمات والجمل، مع التحكم في توقيت ظهور الحروف واختفائها واستخدام Typography Animation لإيصال رسالة واضحة.",
      },
      {
        id: "practice-2",
        title: "Logo Animation",
        note: "حوّل شعارًا ثابتًا إلى Logo Animation، وجرّب تحريك عناصره باستخدام Position وScale وRotation وMasking مع الحفاظ على هوية العلامة.",
      },
      {
        id: "practice-3",
        title: "Shape Animation",
        note: "أنشئ مجموعة أشكال هندسية متحركة باستخدام Shape Layers، وطبّق مبادئ Timing وSpacing وEasing لإنتاج حركة متناسقة.",
      },
      {
        id: "practice-4",
        title: "Animated Icon Set",
        note: "صمّم مجموعة أيقونات متحركة بأسلوب بصري موحد، مع توحيد مدة الحركة وسرعتها وطريقة الانتقال بين الحالات.",
      },
      {
        id: "practice-5",
        title: "2D Character Animation",
        note: "أنشئ شخصية ثنائية الأبعاد من عناصر منفصلة، ثم حرّك الرأس والذراعين والجسم باستخدام Puppet Pins أو Rigging Tools.",
      },
      {
        id: "practice-6",
        title: "Explainer Video",
        note: "أنشئ فيديو توضيحيًا قصيرًا يشرح فكرة أو خدمة، باستخدام النصوص والرسوم التوضيحية والأيقونات والانتقالات المتزامنة مع التعليق الصوتي.",
      },
      {
        id: "practice-7",
        title: "Storyboard Development",
        note: "حوّل Brief إعلاني إلى Storyboard يحدد ترتيب المشاهد والعناصر البصرية والنصوص والانتقالات قبل البدء في التحريك.",
      },
      {
        id: "practice-8",
        title: "Style Frames Design",
        note: "صمّم مجموعة Style Frames توضح الشكل البصري النهائي للمشروع، بما يشمل الألوان والخطوط والتكوين والإضاءة والأسلوب الفني.",
      },
      {
        id: "practice-9",
        title: "Animated Infographic",
        note: "حوّل بيانات أو إحصائيات إلى Infographic متحرك باستخدام الرسوم البيانية والأرقام والأيقونات مع تسلسل بصري يسهل فهم المعلومات.",
      },
      {
        id: "practice-10",
        title: "Data Visualization Animation",
        note: "أنشئ رسومًا متحركة لعرض بيانات متغيرة، مثل نمو المبيعات أو توزيع الجمهور، مع اختيار أسلوب عرض مناسب ودقيق للمعلومات.",
      },
      {
        id: "practice-11",
        title: "Social Media Motion Design",
        note: "صمّم مجموعة فيديوهات قصيرة لمنصات التواصل الاجتماعي، مع مراعاة المقاسات الرأسية والمربعة والأفقية ووضوح الرسالة على الشاشات الصغيرة.",
      },
      {
        id: "practice-12",
        title: "Animated Social Media Ads",
        note: "أنشئ إعلانًا متحركًا لمنتج أو خدمة، مع إبراز القيمة الأساسية والعرض والـCall to Action خلال مدة زمنية قصيرة.",
      },
      {
        id: "practice-13",
        title: "Product Animation",
        note: "صمّم مشهدًا متحركًا يعرض منتجًا باستخدام صور أو عناصر ثلاثية الأبعاد، مع التركيز على تفاصيل المنتج وطريقة استخدامه ومميزاته.",
      },
      {
        id: "practice-14",
        title: "Kinetic Typography",
        note: "أنشئ فيديو يعتمد على حركة النصوص المتزامنة مع الإيقاع أو التعليق الصوتي، مع تنويع أحجام الكلمات واتجاهاتها وسرعة ظهورها.",
      },
      {
        id: "practice-15",
        title: "Animated Backgrounds",
        note: "صمّم خلفيات متحركة قابلة للاستخدام في الفيديوهات والعروض التقديمية والبث المباشر، مع مراعاة عدم تشتيت الانتباه عن المحتوى الرئيسي.",
      },
      {
        id: "practice-16",
        title: "Seamless Loop Animation",
        note: "أنشئ حركة متكررة تبدأ وتنتهي عند الحالة نفسها دون قفزة مرئية، مع تطبيقها على الأشكال أو الشعارات أو العناصر الزخرفية.",
      },
      {
        id: "practice-17",
        title: "Transition Design",
        note: "صمّم مجموعة انتقالات بين المشاهد باستخدام Masks وShape Layers وMotion Paths، مع الحفاظ على الاستمرارية البصرية.",
      },
      {
        id: "practice-18",
        title: "Animated Poster",
        note: "حوّل Poster ثابتًا إلى تصميم متحرك، مع تحريك العنوان والصور والعناصر الجرافيكية دون التأثير على وضوح التكوين الأساسي.",
      },
      {
        id: "practice-19",
        title: "Brand Motion Identity",
        note: "أنشئ نظام حركة لهوية علامة تجارية، يشمل Logo Animation وTypography وTransitions وAnimated Graphic Elements بأسلوب موحد.",
      },
      {
        id: "practice-20",
        title: "App Promo Animation",
        note: "أنشئ فيديو ترويجيًا لتطبيق يعرض واجهاته ومميزاته، مع تحريك شاشات التطبيق وتوضيح رحلة المستخدم بطريقة جذابة.",
      },
      {
        id: "practice-21",
        title: "UI Motion Animation",
        note: "صمّم حركات تفاعلية لعناصر واجهة المستخدم مثل الأزرار والقوائم والإشعارات والتحميل، مع توضيح الانتقال بين حالات الواجهة.",
      },
      {
        id: "practice-22",
        title: "Animated Presentation",
        note: "حوّل عرضًا تقديميًا تقليديًا إلى تجربة بصرية متحركة باستخدام النصوص والرسوم البيانية والانتقالات المدروسة.",
      },
      {
        id: "practice-23",
        title: "Audio Reactive Animation",
        note: "أنشئ مشهدًا تتفاعل فيه الأشكال والألوان والحركة مع الإيقاع الصوتي باستخدام Audio Keyframes أو أدوات Audio Reactivity.",
      },
      {
        id: "practice-24",
        title: "Music Visualizer",
        note: "صمّم Visualizer متحركًا للموسيقى، بحيث تتفاعل الخطوط والأشكال والأنماط مع الترددات والإيقاع والتغيرات الصوتية.",
      },
      {
        id: "practice-25",
        title: "3D Motion Graphics Scene",
        note: "أنشئ مشهد Motion Graphics ثلاثي الأبعاد باستخدام Cinema 4D أو Blender، مع تصميم المجسمات وتحريكها وضبط الكاميرا والإضاءة.",
      },
      {
        id: "practice-26",
        title: "Procedural Animation",
        note: "أنشئ حركة تعتمد على الأنظمة الإجرائية مثل Cloners وEffectors أو Geometry Nodes، لإنتاج تكرارات وتحولات معقدة قابلة للتحكم.",
      },
      {
        id: "practice-27",
        title: "3D Product Reveal",
        note: "أنشئ مشهدًا ثلاثي الأبعاد يكشف عن منتج تدريجيًا باستخدام Camera Animation وLighting وMaterials وحركة العناصر المحيطة.",
      },
      {
        id: "practice-28",
        title: "Visual Effects Integration",
        note: "ادمج عناصر Motion Graphics مع لقطات فيديو حقيقية باستخدام Tracking وMasking وCompositing، مع مراعاة توافق الإضاءة والمنظور.",
      },
      {
        id: "practice-29",
        title: "Motion Design for Different Platforms",
        note: "أعد إنتاج مشروع واحد بمقاسات ونسب عرض مختلفة، مع إعادة توزيع العناصر والنصوص لضمان جودة التكوين على كل منصة.",
      },
      {
        id: "practice-30",
        title: "Template Creation",
        note: "أنشئ قالب Motion Graphics قابلًا لإعادة الاستخدام، مع تنظيم الطبقات والتحكم في النصوص والألوان والعناصر القابلة للتعديل.",
      },
      {
        id: "practice-31",
        title: "Client Brief to Final Animation",
        note: "نفّذ مشروعًا كاملًا يبدأ بتحليل طلب العميل وإعداد Concept وStoryboard وStyle Frames، ثم التحريك والمراجعة والتصدير النهائي.",
      },
      {
        id: "practice-32",
        title: "Motion Design Showreel",
        note: "اجمع أفضل أعمالك في Showreel احترافي يعرض تنوع مهاراتك في Typography و2D Animation وLogo Animation و3D Motion Graphics والإعلانات.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Jerky or Choppy Animation",
        note: "الحركة تبدو متقطعة أو غير سلسة. راجع Frame Rate وKeyframes وInterpolation، وافحص المسافات بين الإطارات واضبط منحنيات الحركة داخل Graph Editor.",
      },
      {
        id: "troubleshooting-2",
        title: "Unnatural Easing",
        note: "العناصر تتوقف أو تتحرك بطريقة مفاجئة وغير مريحة بصريًا. راجع Easing Curves، وحدد ما إذا كانت الحركة تحتاج إلى Ease In أو Ease Out أو Linear Motion.",
      },
      {
        id: "troubleshooting-3",
        title: "Inconsistent Motion Timing",
        note: "سرعة العناصر ومدد حركتها غير متناسقة داخل المشروع. راجع Animation Timing وحدد إيقاعًا موحدًا يتناسب مع طبيعة الرسالة والصوت.",
      },
      {
        id: "troubleshooting-4",
        title: "Poor Visual Hierarchy",
        note: "المشاهد لا يعرف أين يركز انتباهه بسبب تنافس العناصر والنصوص. أعد ترتيب الأولويات باستخدام الحجم والتباين والتوقيت ومساحة الشاشة.",
      },
      {
        id: "troubleshooting-5",
        title: "Typography Readability Problems",
        note: "النصوص المتحركة تظهر بسرعة أو بحجم أو تباين غير مناسب. اضبط مدة القراءة وحجم الخط والمسافات والتباين، وقلل الحركة التي تعيق فهم الرسالة.",
      },
      {
        id: "troubleshooting-6",
        title: "Arabic Typography and RTL Issues",
        note: "تظهر النصوص العربية بحروف منفصلة أو بترتيب غير صحيح أو بمحاذاة غير مناسبة. استخدم دعم الكتابة العربية واتجاه RTL، واختبر الخطوط والمحاذاة داخل البرنامج قبل التصدير.",
      },
      {
        id: "troubleshooting-7",
        title: "Logo Distortion During Animation",
        note: "يتغير شكل الشعار أو نسبه أثناء الحركة. راجع Anchor Points وScale وPath Animation، وتأكد من الحفاظ على النسب الأصلية للهوية البصرية.",
      },
      {
        id: "troubleshooting-8",
        title: "Inconsistent Brand Motion",
        note: "تختلف أساليب الحركة والألوان والانتقالات بين فيديوهات العلامة التجارية. أنشئ Motion Guidelines تحدد قواعد الحركة والتوقيت والألوان والخطوط.",
      },
      {
        id: "troubleshooting-9",
        title: "Poor Transition Between Scenes",
        note: "الانتقال بين المشاهد يبدو مفاجئًا أو غير مرتبط بصريًا. راجع حركة العناصر المشتركة واتجاهاتها وتوقيت خروجها ودخولها، واستخدم انتقالًا يخدم تسلسل الفكرة.",
      },
      {
        id: "troubleshooting-10",
        title: "Shape Layer Path Errors",
        note: "تظهر تشوهات أو تغيرات غير متوقعة عند تحريك المسارات. راجع عدد وترتيب نقاط الـBezier وCorresponding Vertices وطريقة Interpolation بين المسارات.",
      },
      {
        id: "troubleshooting-11",
        title: "Masking and Matte Problems",
        note: "تظهر حواف غير نظيفة أو تختفي أجزاء من العناصر أثناء الانتقالات. افحص ترتيب الطبقات والـMask Modes والـTrack Mattes والـFeather Settings.",
      },
      {
        id: "troubleshooting-12",
        title: "Motion Tracking Misalignment",
        note: "العناصر المضافة لا تتبع حركة الفيديو بشكل صحيح. أعد تحليل نقاط التتبع، وتأكد من اختيار نقاط ثابتة وواضحة، واضبط Position وScale وRotation أو Camera Tracking حسب الحاجة.",
      },
      {
        id: "troubleshooting-13",
        title: "3D Camera Movement Problems",
        note: "حركة الكاميرا ثلاثية الأبعاد تبدو غير مستقرة أو تسبب تشوهًا في الإحساس بالمنظور. راجع Camera Path وFocal Length وDepth وKeyframe Interpolation.",
      },
      {
        id: "troubleshooting-14",
        title: "3D Object Clipping",
        note: "تختفي أجزاء من المجسم أو تخرج من إطار الكاميرا بطريقة غير مقصودة. راجع Camera Clipping Planes وObject Position وScene Composition.",
      },
      {
        id: "troubleshooting-15",
        title: "Lighting and Material Inconsistency",
        note: "تبدو المجسمات ثلاثية الأبعاد مختلفة بين اللقطات بسبب اختلاف الإضاءة أو الخامات. وحّد إعدادات Lighting وMaterials وColor Management.",
      },
      {
        id: "troubleshooting-16",
        title: "Slow Rendering",
        note: "يستغرق إخراج المشروع وقتًا أطول من المتوقع. راجع إعدادات Sampling وResolution وEffects وMotion Blur، واستخدم Proxies أو Render Optimization عند الحاجة.",
      },
      {
        id: "troubleshooting-17",
        title: "After Effects Preview Lag",
        note: "تتأخر المعاينة أثناء العمل بسبب استهلاك الذاكرة أو تعقيد الـComposition. استخدم Preview Resolution أقل، وامسح Cache عند الحاجة، وعطّل المؤثرات الثقيلة مؤقتًا.",
      },
      {
        id: "troubleshooting-18",
        title: "Missing Fonts or Assets",
        note: "تظهر ملفات المشروع بخطوط أو صور أو فيديوهات مفقودة عند فتحها على جهاز آخر. اجمع الأصول داخل مجلد المشروع، وتأكد من تثبيت الخطوط وتحديث مسارات الملفات.",
      },
      {
        id: "troubleshooting-19",
        title: "Expression Errors",
        note: "تتوقف بعض الحركات أو تظهر رسائل خطأ بسبب Expressions غير صحيحة. افحص أسماء الطبقات والخصائص المرتبطة، وتأكد من صحة الصياغة والمراجع.",
      },
      {
        id: "troubleshooting-20",
        title: "Audio and Animation Desynchronization",
        note: "لا تتزامن الحركة مع التعليق الصوتي أو الموسيقى. راجع Audio Waveform وMarkers وKeyframes، واضبط توقيت العناصر مع الكلمات والإيقاع.",
      },
      {
        id: "troubleshooting-21",
        title: "Audio Reactive Animation Not Responding",
        note: "لا تتفاعل العناصر المتحركة بشكل صحيح مع الصوت. راجع Audio Amplitude أو إعدادات التحليل والترددات، واضبط قيم Sensitivity وSmoothing.",
      },
      {
        id: "troubleshooting-22",
        title: "Seamless Loop Failure",
        note: "تظهر قفزة عند نهاية الحركة وبداية تكرارها. طابق حالة العناصر في أول وآخر إطار، وراجع Position وRotation وScale والتوقيت.",
      },
      {
        id: "troubleshooting-23",
        title: "Excessive Motion and Visual Clutter",
        note: "تحتوي اللقطة على حركات ومؤثرات كثيرة تشتت المشاهد. احذف العناصر غير الضرورية، وقلل عدد الحركات المتزامنة، ووجّه الانتباه إلى الرسالة الأساسية.",
      },
      {
        id: "troubleshooting-24",
        title: "Inconsistent Animation Across Resolutions",
        note: "يختل التكوين عند تحويل الفيديو إلى مقاسات مختلفة. أنشئ نسخًا مخصصة لكل Aspect Ratio، وأعد توزيع النصوص والعناصر بدل الاعتماد على القص التلقائي.",
      },
      {
        id: "troubleshooting-25",
        title: "Incorrect Export Settings",
        note: "تظهر جودة الفيديو منخفضة أو حجم الملف كبيرًا أو الألوان مختلفة بعد التصدير. راجع Resolution وFrame Rate وCodec وBitrate وColor Settings حسب منصة التسليم.",
      },
      {
        id: "troubleshooting-26",
        title: "Color Banding and Compression Artifacts",
        note: "تظهر خطوط أو تدرجات غير ناعمة في الخلفيات بعد التصدير. راجع Bit Depth وCodec وBitrate، واستخدم إعدادات تصدير مناسبة وأضف Dithering عند الحاجة.",
      },
      {
        id: "troubleshooting-27",
        title: "Alpha Channel and Transparency Issues",
        note: "تظهر خلفية سوداء أو تختفي الشفافية عند تسليم Animation بخلفية شفافة. تحقق من Alpha Channel وFormat وChannels، واختبر الملف في برنامج آخر.",
      },
      {
        id: "troubleshooting-28",
        title: "Project File and Dependency Problems",
        note: "لا يعمل المشروع بشكل صحيح عند نقله أو تسليمه لفريق آخر. استخدم Collect Files أو Package Project، وتأكد من تضمين الفيديوهات والصور والصوت والخامات والملفات المرتبطة.",
      },
      {
        id: "troubleshooting-29",
        title: "Client Feedback and Revision Conflicts",
        note: "تتعارض الملاحظات أو تتكرر التعديلات دون الوصول إلى نتيجة واضحة. اجمع الملاحظات في قائمة واحدة، وحدد الأولويات، واطلب اعتماد الـStoryboard أو Style Frames قبل تنفيذ التعديلات المكلفة.",
      },
      {
        id: "troubleshooting-30",
        title: "Animation Does Not Match the Creative Brief",
        note: "النتيجة النهائية جيدة بصريًا لكنها لا تحقق هدف المشروع. ارجع إلى الـBrief والجمهور المستهدف والرسالة الأساسية، ثم راجع الـConcept والـStoryboard وتسلسل المشاهد قبل إجراء تعديلات شكلية.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Motion Graphic Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review the Creative Brief",
          url: "https://www.adobe.com/creativecloud/video/discover/video-production.html",
          note: "يبدأ اليوم بمراجعة Brief المشروع لفهم الهدف والجمهور المستهدف والرسالة الأساسية والمنصة ومدة الفيديو والمخرجات المطلوبة.",
        },
        {
          id: "junior-day-2",
          title: "Collect Visual References",
          url: "https://www.behance.net/search/projects/motion%20design",
          note: "يجمع مراجع بصرية من أعمال Motion Design والإعلانات والرسوم المتحركة، ويصنفها حسب الأسلوب والألوان والحركة والتكوين.",
        },
        {
          id: "junior-day-3",
          title: "Prepare Design Assets",
          url: "https://helpx.adobe.com/after-effects/using/importing-interpreting-footage-items.html",
          note: "يجهز الأيقونات والرسوم التوضيحية والصور والخطوط والشعارات، وينظم ملفات Illustrator وPhotoshop قبل استيرادها إلى After Effects.",
        },
        {
          id: "junior-day-4",
          title: "Create Basic Storyboard",
          url: "https://www.adobe.com/creativecloud/video/discover/storyboarding.html",
          note: "يساعد في إعداد Storyboard يوضح ترتيب المشاهد والعناصر والنصوص والانتقالات، ويعرض التصور الأولي على المصمم أو الـCreative Director.",
        },
        {
          id: "junior-day-5",
          title: "Build Style Frames",
          url: "https://www.behance.net/search/projects/style%20frames",
          note: "يصمم Style Frames للمشاهد المطلوبة، مع تطبيق الألوان والخطوط والتكوين البصري المعتمد للمشروع.",
        },
        {
          id: "junior-day-6",
          title: "Create Basic Animations",
          url: "https://helpx.adobe.com/after-effects/using/keyframe-interpolation.html",
          note: "ينفذ حركات بسيطة للنصوص والأشكال والأيقونات باستخدام Keyframes وPosition وScale وOpacity داخل After Effects.",
        },
        {
          id: "junior-day-7",
          title: "Animate Typography",
          url: "https://helpx.adobe.com/after-effects/using/animating-text.html",
          note: "يحرّك العناوين والنصوص ويضبط توقيت ظهورها واختفائها، مع التأكد من وضوح القراءة وتناسق الحركة مع أسلوب المشروع.",
        },
        {
          id: "junior-day-8",
          title: "Create Transitions",
          url: "https://helpx.adobe.com/after-effects/using/animating-shape-paths-masks.html",
          note: "ينفذ انتقالات بين المشاهد باستخدام Masks وShape Layers وPosition Animation، وفق التوجيهات البصرية المعتمدة.",
        },
        {
          id: "junior-day-9",
          title: "Organize After Effects Compositions",
          url: "https://helpx.adobe.com/after-effects/using/precomposing-nesting-pre-rendering.html",
          note: "ينظم الـCompositions والـLayers ويسمي الملفات والطبقات بوضوح، ويستخدم Pre-compositions لتسهيل إدارة المشروع.",
        },
        {
          id: "junior-day-10",
          title: "Sync Animation with Audio",
          url: "https://helpx.adobe.com/after-effects/using/audio.html",
          note: "يضبط توقيت حركة العناصر مع التعليق الصوتي أو الموسيقى، ويستخدم Markers لتحديد نقاط مهمة داخل الـTimeline.",
        },
        {
          id: "junior-day-11",
          title: "Create Social Media Versions",
          url: "https://helpx.adobe.com/after-effects/using/composition-basics.html",
          note: "يجهز نسخًا من الفيديو بمقاسات مختلفة مثل 9:16 و1:1 و16:9، ويعيد توزيع العناصر بما يناسب كل منصة.",
        },
        {
          id: "junior-day-12",
          title: "Review and Fix Animation Issues",
          url: "https://helpx.adobe.com/after-effects/using/previewing.html",
          note: "يراجع الحركة ويعالج مشكلات التوقيت والانتقالات والنصوص والمحاذاة، ثم يعرض النسخة المعدلة على الـSenior Designer.",
        },
        {
          id: "junior-day-13",
          title: "Render and Export Videos",
          url: "https://helpx.adobe.com/after-effects/using/basics-rendering-exporting.html",
          note: "يصدر الفيديوهات وفق إعدادات التسليم المطلوبة، ويتأكد من الجودة وFrame Rate والصوت والأبعاد قبل إرسال الملفات.",
        },
        {
          id: "junior-day-14",
          title: "Prepare and Submit Project Files",
          url: "https://helpx.adobe.com/after-effects/using/collect-files-location.html",
          note: "ينظم ملفات المشروع والأصول المستخدمة، ويجهز نسخة قابلة للمراجعة والتعديل، ثم يسلم المخرجات مع تحديث حالة المهمة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Analyze Project Requirements",
          url: "https://www.adobe.com/creativecloud/video/discover/video-production.html",
          note: "يراجع متطلبات المشروع مع العميل أو الـCreative Director، ويحدد الهدف الاتصالي والأسلوب الفني والمخرجات والجدول الزمني.",
        },
        {
          id: "senior-day-2",
          title: "Develop Creative Direction",
          url: "https://www.behance.net/search/projects/motion%20design",
          note: "يضع التوجه الإبداعي للمشروع ويحدد Visual Style وMotion Language والألوان والخطوط وطبيعة الحركة المناسبة للعلامة والجمهور.",
        },
        {
          id: "senior-day-3",
          title: "Lead Storyboard and Concept Development",
          url: "https://www.adobe.com/creativecloud/video/discover/storyboarding.html",
          note: "يقود تطوير الـConcept والـStoryboard، ويراجع تسلسل الأفكار والرسائل والانتقالات قبل بدء الإنتاج.",
        },
        {
          id: "senior-day-4",
          title: "Approve Style Frames",
          url: "https://www.behance.net/search/projects/style%20frames",
          note: "يراجع Style Frames ويتأكد من توافقها مع الهوية البصرية والـCreative Direction، ويعتمد الشكل النهائي للمشاهد الرئيسية.",
        },
        {
          id: "senior-day-5",
          title: "Plan Motion Design Workflow",
          url: "https://helpx.adobe.com/after-effects/using/projects-workflows.html",
          note: "يحدد أسلوب التنفيذ والأدوات المطلوبة، ويقسم المشروع إلى Compositions ومشاهد ومراحل إنتاج، ويوزع المهام على أعضاء الفريق.",
        },
        {
          id: "senior-day-6",
          title: "Execute Complex Motion Design",
          url: "https://www.schoolofmotion.com/",
          note: "ينفذ المشاهد الأكثر تعقيدًا، مثل Logo Animation وKinetic Typography و3D Motion Graphics والانتقالات المركبة.",
        },
        {
          id: "senior-day-7",
          title: "Supervise 2D and 3D Integration",
          url: "https://docs.blender.org/manual/en/latest/render/index.html",
          note: "يراجع دمج عناصر 2D و3D، ويتأكد من توافق الإضاءة والخامات والكاميرا والحركة والـCompositing بين البرامج المختلفة.",
        },
        {
          id: "senior-day-8",
          title: "Review Motion Consistency",
          url: "https://www.schoolofmotion.com/",
          note: "يتأكد من اتساق أسلوب الحركة عبر جميع المشاهد، ويراجع Timing وSpacing وEasing وVisual Hierarchy وجودة الانتقالات.",
        },
        {
          id: "senior-day-9",
          title: "Review Brand Motion Identity",
          url: "https://www.adobe.com/uk/creativecloud/design/discover/visual-identity.html",
          note: "يتأكد من تطبيق قواعد الهوية الحركية للعلامة، بما يشمل حركة الشعار والخطوط والألوان والعناصر الجرافيكية وطريقة الانتقال.",
        },
        {
          id: "senior-day-10",
          title: "Coordinate with Sound Designers and Editors",
          url: "https://helpx.adobe.com/premiere-pro/using/editing-audio.html",
          note: "ينسق مع فريق الصوت والمونتاج لضبط توقيت الحركة مع التعليق الصوتي والموسيقى والمؤثرات وإيقاع الفيديو النهائي.",
        },
        {
          id: "senior-day-11",
          title: "Manage Client and Stakeholder Feedback",
          url: "https://www.figma.com/best-practices/",
          note: "يجمع الملاحظات من العميل وأصحاب المصلحة، ويحدد ما يؤثر على الرسالة أو الجودة، ثم يحولها إلى تعديلات واضحة للفريق.",
        },
        {
          id: "senior-day-12",
          title: "Optimize Production and Rendering",
          url: "https://helpx.adobe.com/after-effects/using/optimizing-performance.html",
          note: "يراجع أداء المشروعات وإعدادات الرندر والتصدير، ويعالج مشكلات الأداء وجودة الصورة وحجم الملفات ومواعيد التسليم.",
        },
        {
          id: "senior-day-13",
          title: "Mentor Junior Motion Designers",
          url: "https://www.schoolofmotion.com/",
          note: "يراجع أعمال أعضاء الفريق الأقل خبرة، ويوجههم في تصميم الحركة وتنظيم الـCompositions واستخدام الأدوات وحل المشكلات الفنية.",
        },
        {
          id: "senior-day-14",
          title: "Review Multi-Platform Deliverables",
          url: "https://helpx.adobe.com/after-effects/using/basics-rendering-exporting.html",
          note: "يراجع نسخ الفيديو المخصصة للمنصات المختلفة، ويتأكد من سلامة المقاسات والنصوص والعناصر البصرية وجودة التصدير.",
        },
        {
          id: "senior-day-15",
          title: "Approve Final Motion Graphics",
          url: "https://helpx.adobe.com/after-effects/using/previewing.html",
          note: "يتأكد من مطابقة الفيديو النهائي للـBrief والـStoryboard والهوية البصرية، ويراجع التفاصيل قبل الاعتماد والتسليم.",
        },
        {
          id: "senior-day-16",
          title: "Manage Project Delivery",
          url: "https://helpx.adobe.com/after-effects/using/collect-files-location.html",
          note: "يتابع تسليم الفيديوهات والملفات المفتوحة والأصول المستخدمة، ويتأكد من تنظيم الإصدارات والنسخ النهائية وفق متطلبات العميل.",
        },
        {
          id: "senior-day-17",
          title: "Build Reusable Motion Systems",
          url: "https://helpx.adobe.com/after-effects/using/creating-motion-graphics-templates.html",
          note: "يطور قوالب وحركات ومكونات قابلة لإعادة الاستخدام، مثل Logo Reveals وTransitions وTypography Presets لتسريع المشروعات المستقبلية.",
        },
        {
          id: "senior-day-18",
          title: "Improve Team Workflow and Quality Standards",
          url: "https://helpx.adobe.com/after-effects/using/projects-workflows.html",
          note: "يقيّم سير العمل ويحدد نقاط التأخير والأخطاء المتكررة، ويضع معايير لمراجعة الجودة وتنظيم الملفات والتعاون بين التصميم والتحريك والإنتاج.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Motion Design Research",
          description:
            "استخدام الذكاء الاصطناعي في تحليل الـ Creative Brief والبحث عن مراجع الحركة واستكشاف الأساليب البصرية والصوتية وتطوير أفكار المشاهد قبل الإنتاج.",
          days: [
            {
              id: "ai-research-1",
              title: "AI Creative Brief Analysis",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل الـ Creative Brief واستخراج الهدف والجمهور والرسالة ومدة الفيديو والمنصة والمخرجات المطلوبة. يطلب من الأداة تحديد نوع الـ Motion Design المناسب، مثل Explainer Animation أو Logo Animation أو Kinetic Typography، والأسئلة الناقصة التي يجب توضيحها قبل الإنتاج.",
            },
            {
              id: "ai-research-2",
              title: "AI Motion Design Reference Research",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن أمثلة حملات Motion Design وVideo Advertising وAnimation Styles المرتبطة بمجال المشروع، ويجمع روابط الأعمال والمصادر. يصنف المصمم المراجع حسب أسلوب الحركة والتكوين والإيقاع والألوان، ويختار ما يناسب الـ Creative Direction.",
            },
            {
              id: "ai-research-3",
              title: "AI Animation Style Exploration",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney أو Adobe Firefly لاستكشاف أشكال الشخصيات والعناصر والخلفيات والـ Visual Styles التي يمكن تحويلها إلى مشاهد متحركة. يجرب اتجاهات مثل 2D Flat و3D Stylized وPaper Cutout وIsometric، ثم يحدد المصمم الأسلوب المناسب للمشروع.",
            },
            {
              id: "ai-research-4",
              title: "AI Storyboard Ideation",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحويل فكرة الفيديو إلى تسلسل مشاهد، وتحديد ما يحدث في كل Scene والرسالة التي تظهر والزمن التقريبي لكل لقطة. يمكن استخدام أدوات توليد الصور مثل Adobe Firefly لإنتاج صور استكشافية للمشاهد، ثم يراجع المصمم التسلسل قبل اعتماده كـ Storyboard.",
            },
            {
              id: "ai-research-5",
              title: "AI Motion and Camera Reference Research",
              url: "https://www.youtube.com/",
              note: "يبحث عن مراجع للحركة باستخدام Perplexity ومصادر الفيديو، ويحلل أساليب Camera Movement وTransitions وObject Animation وCharacter Motion. يستعين بـ ChatGPT في وصف الحركة وتحويل المرجع إلى خطوات قابلة للتنفيذ داخل After Effects أو Blender.",
            },
            {
              id: "ai-research-6",
              title: "AI Sound and Music Direction Research",
              url: "https://elevenlabs.io/",
              note: "يستكشف اتجاهات التعليق الصوتي والمؤثرات الصوتية والموسيقى المناسبة للفيديو باستخدام أدوات مثل ElevenLabs وSuno، وفق طبيعة الاستخدام والترخيص المتاح. يحدد المصمم الإيقاع والمزاج الصوتي ونقاط التزامن مع الحركة قبل بدء التنفيذ.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Motion Design Analysis",
          description:
            "استخدام الذكاء الاصطناعي لتحليل المشاهد والحركة والتوقيت والتكوين والصوت، واكتشاف المشكلات التي تحتاج إلى تعديل قبل الرندر والتسليم.",
          days: [
            {
              id: "ai-analysis-1",
              title: "AI Storyboard Review",
              url: "https://chatgpt.com/",
              note: "يعرض المصمم الـ Storyboard على ChatGPT أو Claude Vision مع شرح الـ Brief، ويطلب مراجعة تسلسل المشاهد ووضوح الرسالة والعلاقة بين اللقطات. يستخدم الملاحظات لاكتشاف المشاهد المكررة أو غير الواضحة، ثم يقرر التعديلات المناسبة.",
            },
            {
              id: "ai-analysis-2",
              title: "AI Animation Timing Analysis",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل وصف الحركة والـ Timeline وتحديد توقيت ظهور العناصر والانتقالات بالنسبة لمدة الفيديو والتعليق الصوتي. يراجع المصمم Keyframes وTiming وSpacing وEasing فعليًا داخل After Effects، لأن AI لا يستطيع الحكم بدقة على جودة الحركة من وصف نصي فقط.",
            },
            {
              id: "ai-analysis-3",
              title: "AI Motion Consistency Review",
              url: "https://www.adobe.com/products/aftereffects.html",
              note: "يستخدم أدوات تحليل الفيديو المدعومة بالرؤية الحاسوبية لمراجعة تسلسل المشاهد واكتشاف اختلافات الأسلوب أو العناصر التي تظهر بشكل غير متسق. يراجع المصمم حركة الشخصيات والرموز والألوان والـ Motion Language بين المشاهد.",
            },
            {
              id: "ai-analysis-4",
              title: "AI Visual Quality Analysis",
              url: "https://chatgpt.com/",
              note: "يستعين بنماذج Vision مثل ChatGPT أو Claude لمراجعة Frames مختارة من الفيديو، ويطلب ملاحظات حول وضوح العناصر والتكوين والـ Visual Hierarchy والتباين. يفحص المصمم التفاصيل داخل After Effects، مثل الحواف والـ Motion Blur والـ Layer Overlap وأخطاء الـ Compositing.",
            },
            {
              id: "ai-analysis-5",
              title: "AI Audio and Voiceover Analysis",
              url: "https://www.descript.com/",
              note: "يستخدم Descript لتحويل التعليق الصوتي إلى نص ومراجعة التوقيت والكلمات والتوقفات، ويستعين بأدوات AI لتحديد أجزاء الصوت التي تحتاج إلى تعديل. يطابق المصمم توقيت النصوص والحركة مع الـ Voiceover داخل Timeline الفيديو.",
            },
            {
              id: "ai-analysis-6",
              title: "AI Video Performance and Export Review",
              url: "https://chatgpt.com/",
              note: "يستخدم AI للمساعدة في تحليل تقارير الرندر ومعلومات الملفات وإعدادات التصدير، مثل Resolution وFrame Rate وCodec وFile Size. يختبر المصمم الفيديو الناتج فعليًا ويتأكد من عدم وجود Dropped Frames أو مشكلات في الصوت أو الصورة قبل التسليم.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Motion Design Production",
          description:
            "استخدام أدوات الذكاء الاصطناعي في توليد العناصر والفيديوهات وتحريك الصور والشخصيات وإنشاء الصوت والمؤثرات، ثم دمج النتائج داخل برامج Motion Design.",
          days: [
            {
              id: "ai-production-1",
              title: "AI Visual Asset Generation",
              url: "https://firefly.adobe.com/",
              note: "يستخدم Adobe Firefly أو Midjourney لتوليد الشخصيات والخلفيات والعناصر البصرية التي ستدخل في المشاهد المتحركة. يحدد المصمم زاوية الكاميرا والإضاءة والألوان والتكوين، ويجهز الأصول المناسبة للاستيراد إلى Photoshop أو Illustrator أو After Effects.",
            },
            {
              id: "ai-production-2",
              title: "AI Image-to-Video Animation",
              url: "https://runwayml.com/",
              note: "يستخدم Runway لتحويل الصور الثابتة إلى مقاطع فيديو متحركة باستخدام Image-to-Video، ويحدد الحركة المطلوبة واتجاه الكاميرا وحركة العناصر. يختار المصمم اللقطات المناسبة ويضبط مدتها ويعالج الاختلافات بين الإطارات قبل دمجها في المشروع.",
            },
            {
              id: "ai-production-3",
              title: "AI Text-to-Video Scene Generation",
              url: "https://deepmind.google/models/veo/",
              note: "يستخدم نماذج توليد الفيديو مثل Google Veo لإنشاء لقطات من وصف نصي، مع تحديد محتوى المشهد وحركة الكاميرا والإضاءة والأسلوب البصري. يختار المصمم النتائج التي تخدم الـ Storyboard، ثم يدمجها مع بقية المشاهد ويضبط الاستمرارية والإيقاع في برنامج المونتاج.",
            },
            {
              id: "ai-production-4",
              title: "AI Character Animation",
              url: "https://www.adobe.com/products/character-animator.html",
              note: "يستخدم Adobe Character Animator لتحريك الشخصيات ثنائية الأبعاد اعتمادًا على أداء الوجه والصوت، أو يستكشف أدوات AI Motion Capture مثل DeepMotion لتحويل الحركة المسجلة إلى Animation. يراجع المصمم تعبيرات الشخصية والتوقيت والـ Lip Sync ويعدل الحركة عند الحاجة.",
            },
            {
              id: "ai-production-5",
              title: "AI Motion Capture and 3D Animation",
              url: "https://www.deepmotion.com/",
              note: "يستخدم DeepMotion لتحويل فيديوهات الحركة البشرية إلى Motion Data يمكن استخدامها مع شخصيات ثلاثية الأبعاد، ويجهز الناتج لاستيراده إلى Blender أو برامج 3D المناسبة. يراجع المصمم الـ Retargeting والـ Foot Contact والـ Body Mechanics ويصلح أخطاء الحركة قبل الرندر.",
            },
            {
              id: "ai-production-6",
              title: "AI Voiceover Generation",
              url: "https://elevenlabs.io/",
              note: "يستخدم ElevenLabs لتوليد Voiceover من Script مكتوب، ويختار الصوت واللغة وطريقة الإلقاء والسرعة المناسبة للمشهد. يراجع المصمم النطق والتوقفات والتوقيت، ويتأكد من ملاءمة الصوت للمحتوى وشروط استخدام الصوت والترخيص.",
            },
            {
              id: "ai-production-7",
              title: "AI Music and Sound Effects Generation",
              url: "https://suno.com/",
              note: "يستخدم Suno لاستكشاف أو إنشاء موسيقى مناسبة للفيديو، ويستخدم أدوات مثل ElevenLabs Sound Effects لتوليد مؤثرات صوتية من وصف نصي عند الحاجة. يضبط المصمم مستوى الصوت والإيقاع ونقاط التزامن مع الحركة، ويتحقق من حقوق الاستخدام التجاري.",
            },
            {
              id: "ai-production-8",
              title: "AI Video Cleanup and Compositing",
              url: "https://runwayml.com/",
              note: "يستخدم Runway وأدوات الفيديو المدعومة بالذكاء الاصطناعي لتنفيذ مهام مثل إزالة عناصر غير مرغوبة أو عزل عناصر من الفيديو أو تجهيز أجزاء تحتاج إلى Compositing. يستورد النتائج إلى After Effects لمراجعة الحواف والـ Masks والـ Color Matching والانتقالات.",
            },
            {
              id: "ai-production-9",
              title: "AI Motion Design Scene Variations",
              url: "https://www.adobe.com/products/aftereffects.html",
              note: "يستخدم أدوات التوليد الذكي لإنشاء بدائل للخلفيات والعناصر والمشاهد، ويجهز أكثر من Version للـ Visual Direction أو حركة المشهد. يدمج المصمم البدائل داخل After Effects ويضبط التوقيت والـ Transitions والـ Motion Consistency.",
            },
          ],
        },

        automation: {
          title: "AI Motion Design Workflow Automation",
          description:
            "استخدام AI وScripts وأدوات الأتمتة لتنظيم ملفات الإنتاج وإنشاء نسخ الفيديو وتحديث المهام وتجهيز الرندر والتسليم.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automated Creative Brief Processing",
              url: "https://n8n.io/",
              note: "يبني Workflow باستخدام n8n يستقبل طلبات Motion Design من Forms أو Project Management Tools، ثم يستخدم OpenAI API أو Claude API لاستخراج مدة الفيديو ونوعه والمقاسات والـ Deliverables والموعد النهائي. ينشئ ملخصًا للمشروع وقائمة مهام أولية يراجعها Motion Designer قبل اعتمادها.",
            },
            {
              id: "ai-automation-2",
              title: "Automated Storyboard and Shot Documentation",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI أو ChatGPT لتنظيم وصف المشاهد والـ Shot List والـ Voiceover والمدة المتوقعة لكل Scene. يربط البيانات بجدول إنتاج حتى يستطيع الفريق متابعة حالة كل مشهد ومراجعته قبل الانتقال إلى مرحلة التحريك.",
            },
            {
              id: "ai-automation-3",
              title: "Automated After Effects Project Setup",
              url: "https://ae-scripting.docsforadobe.dev/",
              note: "يستخدم ExtendScript أو After Effects Scripting API مع Claude Code أو Cursor للمساعدة في كتابة Scripts تنشئ Compositions وFolders وLayers بأسماء منظمة وإعدادات محددة. يختبر المصمم السكربت على مشروع تجريبي ويتأكد من صحة الـ Frame Rate والأبعاد والـ Duration قبل استخدامه.",
            },
            {
              id: "ai-automation-4",
              title: "Automated Motion Graphics Variations",
              url: "https://helpx.adobe.com/after-effects/using/creating-motion-graphics-templates.html",
              note: "يستخدم Essential Graphics وMotion Graphics Templates مع Scripts لتجهيز نسخ متعددة من الفيديو بتغيير النصوص والألوان والصور والبيانات دون إعادة بناء كل مشهد. يستعين بالـ AI لكتابة أو تعديل Scripts، ثم يراجع المصمم كل نسخة للتأكد من عدم تداخل النصوص أو خروج العناصر عن الإطار.",
            },
            {
              id: "ai-automation-5",
              title: "Automated Rendering and Export Preparation",
              url: "https://helpx.adobe.com/after-effects/using/basics-rendering-exporting.html",
              note: "يستخدم After Effects Render Queue أو Adobe Media Encoder مع Scripts لتجهيز مهام الرندر والتصدير بأكثر من Preset حسب المنصة والاستخدام. يمكن ربط إشعارات اكتمال الرندر باستخدام n8n، مع مراجعة الملفات الناتجة فعليًا قبل تسليمها.",
            },
            {
              id: "ai-automation-6",
              title: "Automated Project Asset Organization",
              url: "https://n8n.io/",
              note: "يربط n8n مع Google Drive أو Dropbox لتنظيم ملفات الفيديو والصوت والصور وملفات المشروع حسب العميل والحملة والمشهد والإصدار. يمكن استخدام AI لتصنيف الملفات وإنشاء Descriptions، مع الحفاظ على ملفات المصدر وعدم استبدال النسخ المعتمدة تلقائيًا.",
            },
            {
              id: "ai-automation-7",
              title: "Automated Video Delivery Checklist",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI أو n8n لإنشاء Checklist للتأكد من وجود الفيديو النهائي ونسخ المنصات المختلفة وملفات المصدر والأصول الصوتية والمرئية. يراجع المصمم جودة كل ملف وخصائصه الفنية قبل تغيير حالة المشروع إلى Delivered.",
            },
          ],
        },

        appBuilder: {
          title: "AI Motion Design Builders",
          description:
            "استخدام منصات AI لإنشاء فيديوهات متحركة ومشاهد بصرية وشخصيات ومقاطع إعلانية من النصوص أو الصور، ثم تطوير المخرجات داخل برامج Motion Design الاحترافية.",
          days: [
            {
              id: "ai-appbuilder-1",
              title: "Build AI Videos with Runway",
              url: "https://runwayml.com/",
              note: "يستخدم Runway لإنشاء فيديوهات من Text-to-Video وImage-to-Video حسب الموديلات والميزات المتاحة، ويجرب أوصافًا مختلفة لحركة الكاميرا والعناصر والمشهد. يختار المصمم اللقطات المناسبة ويجمعها ويعالجها داخل After Effects أو Premiere Pro لإنتاج فيديو متكامل.",
            },
            {
              id: "ai-appbuilder-2",
              title: "Build AI Video Scenes with Google Veo",
              url: "https://deepmind.google/models/veo/",
              note: "يستخدم Google Veo لإنشاء لقطات فيديو من Prompts أو صور مرجعية وفق إمكانيات الإصدار المتاح، ويحدد الحركة والبيئة والأسلوب البصري. يراجع المصمم استمرارية المشاهد وجودة التفاصيل ويستخدم اللقطات كجزء من إنتاج أكبر بدل الاعتماد على التوليد وحده.",
            },
            {
              id: "ai-appbuilder-3",
              title: "Build AI Videos with Kling AI",
              url: "https://klingai.com/",
              note: "يستخدم Kling AI لتوليد فيديوهات من النصوص والصور، واستكشاف تحريك الشخصيات والعناصر وحركة الكاميرا. يحدد المصمم المشاهد المطلوبة ويختبر أكثر من Prompt، ثم يختار اللقطات التي تناسب الـ Storyboard ويعالج الاختلافات في الحركة والاستمرارية.",
            },
            {
              id: "ai-appbuilder-4",
              title: "Build Animated Scenes with Adobe Firefly",
              url: "https://firefly.adobe.com/",
              note: "يستخدم Adobe Firefly في توليد الصور والأصول البصرية وبعض تجارب Text-to-Video وImage-to-Video وفق الميزات المتاحة في الحساب والمنطقة. يجهز المصمم العناصر والمشاهد الأولية ويكمل التحريك والمونتاج داخل After Effects أو Premiere Pro.",
            },
            {
              id: "ai-appbuilder-5",
              title: "Build Explainer Videos with Vyond",
              url: "https://www.vyond.com/",
              note: "يستخدم Vyond لإنشاء Explainer Videos باستخدام شخصيات ومشاهد وقوالب جاهزة، مع إمكانيات AI المتاحة لتسريع إنشاء الفيديو من النصوص أو المحتوى. يضبط المصمم تسلسل المشاهد والشخصيات والحركة والـ Voiceover حتى يخدم الفيديو الرسالة المطلوبة.",
            },
            {
              id: "ai-appbuilder-6",
              title: "Build AI Avatar Videos with Synthesia",
              url: "https://www.synthesia.io/",
              note: "يستخدم Synthesia لإنشاء فيديوهات تقديمية تعتمد على AI Avatars وVoiceovers من Scripts مكتوبة، ويختار الشخصية واللغة والخلفية وتوزيع المشاهد. يناسب ذلك الفيديوهات التدريبية والتوضيحية والمؤسسية، وليس بديلًا عن Motion Graphics المخصصة في كل أنواع المشاريع.",
            },
            {
              id: "ai-appbuilder-7",
              title: "Build AI Motion Content with Canva",
              url: "https://www.canva.com/magic/",
              note: "يستخدم Canva Magic Studio لإنشاء محتوى مرئي وفيديوهات قصيرة من قوالب وأوصاف نصية، ويضيف النصوص والعناصر والحركة والموسيقى المتاحة. يناسب إنتاج محتوى سريع للسوشيال ميديا، بينما تتم المشروعات المعقدة داخل After Effects أو أدوات Motion Design متخصصة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Motion Design Agent",
          description:
            "استخدام AI Agent لديه صلاحية الوصول إلى ملفات المشروع وبرامج التصميم والـ APIs والـ Scripts لتنفيذ مهام إنتاجية متعددة، مثل تحليل المشاهد وإنشاء Compositions وتجهيز Variations وفحص ملفات الرندر، مع احتفاظ المصمم بالقرارات الفنية والإبداعية.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "AI Agent Motion Project Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يستخدم Claude Code أو Cursor Agent للوصول إلى ملفات المشروع المسموح بها وتحليل هيكل مجلدات After Effects وBlender وملفات الفيديو والصوت والصور. ينشئ تقريرًا يوضح الأصول الموجودة والملفات الناقصة وإصدارات المشروع والروابط المفقودة، دون تغيير الملفات الأصلية قبل موافقة المصمم.",
            },
            {
              id: "ai-agent-single-2",
              title: "AI Agent Storyboard and Shot List Preparation",
              url: "https://www.cursor.com/",
              note: "يكلف المصمم Agent بتحليل الـ Brief وملفات النصوص والـ Voiceover، ثم إنشاء Shot List وScene Breakdown يوضح المشهد والمدة والعناصر المطلوبة والحركة المقترحة. يراجع المصمم الترتيب الإبداعي والتوقيت قبل استخدام الخطة في الإنتاج.",
            },
            {
              id: "ai-agent-single-3",
              title: "AI Agent After Effects Script Development",
              url: "https://ae-scripting.docsforadobe.dev/",
              note: "يستخدم Claude Code أو Cursor لكتابة Scripts عبر After Effects Scripting API، مثل إنشاء Compositions وLayers وKeyframes وMarkers وFolders وفق تعليمات المشروع. يشترط توفير بيئة تشغيل واتصال فعلي ببرنامج After Effects، ويختبر المصمم السكربت على نسخة تجريبية قبل تطبيقه على المشروع الأساسي.",
            },
            {
              id: "ai-agent-single-4",
              title: "AI Agent Motion Graphics Template Production",
              url: "https://helpx.adobe.com/after-effects/using/creating-motion-graphics-templates.html",
              note: "يكلف Agent بتجهيز أو تحديث Scripts وTemplates تحتوي على عناصر قابلة للتغيير مثل النصوص والألوان والصور والبيانات، باستخدام Essential Graphics وMotion Graphics Templates. يراجع المصمم الـ Layout والـ Animation Controls ويتأكد من أن القالب يعمل بشكل صحيح عند استبدال المحتوى.",
            },
            {
              id: "ai-agent-single-5",
              title: "AI Agent Video Asset Preparation",
              url: "https://www.cursor.com/",
              note: "يستخدم Agent مع Scripts وأدوات معالجة الفيديو لتنظيم اللقطات والصور والملفات الصوتية وتحويلها إلى صيغ مناسبة للمشروع، وإنشاء نسخ تجريبية أو Contact Sheets عند الحاجة. يراجع المصمم جودة الملفات ومعدلات الإطارات والألوان قبل استيرادها إلى برنامج الإنتاج.",
            },
            {
              id: "ai-agent-single-6",
              title: "AI Agent Render and Delivery Validation",
              url: "https://www.anthropic.com/claude-code",
              note: "يستخدم Agent لتشغيل أدوات فحص الملفات مثل FFmpeg وقراءة Metadata الفيديو والصوت، والتحقق من Resolution وFrame Rate وDuration وCodec وحالة الملف. ينشئ تقريرًا بالمشكلات الفنية المحتملة، بينما يراجع المصمم المحتوى والحركة والصوت بصريًا وسمعيًا قبل التسليم.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Motion Design Team",
          description:
            "بناء فريق من AI Agents يتعاون في إنتاج Motion Graphics؛ يتولى Agent البحث وتطوير المراجع، ويحلل Agent آخر الـ Storyboard والمشاهد، وينفذ Agent ثالث المهام التقنية وتجهيز الأصول، ثم يراجع Supervisor اكتمال العمل وجودة الملفات. يظل Motion Graphic Designer مسؤولًا عن اعتماد الحركة والـ Creative Direction.",
          agents: {
            researchAgent: {
              title: "Motion Research Agent",
              description:
                "مسؤول عن تحليل الـ Brief وجمع مراجع Motion Design واستكشاف الاتجاهات البصرية والصوتية المناسبة للمشروع.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Analyze Motion Design Brief",
                  url: "https://chatgpt.com/",
                  note: "يستخدم Claude أو OpenAI API لاستخراج الهدف والجمهور والمدة والمنصة ونوع الفيديو والـ Deliverables من الـ Brief. يحدد المعلومات الناقصة ويجهز ملخصًا واضحًا للمشروع يرسله إلى Analysis Agent.",
                },
                {
                  id: "multi-research-2",
                  title: "Collect Motion Design References",
                  url: "https://www.behance.net/search/projects/motion%20design",
                  note: "يجمع أمثلة من Behance ومصادر الفيديو المتاحة ويصنفها حسب أسلوب التحريك والتكوين والألوان والإيقاع والانتقالات. يحتفظ بروابط المصادر ويشرح سبب ارتباط كل مرجع بالـ Brief.",
                },
                {
                  id: "multi-research-3",
                  title: "Explore Animation Visual Styles",
                  url: "https://www.midjourney.com/",
                  note: "يستخدم Midjourney أو Adobe Firefly لتوليد صور استكشافية توضح اتجاهات مختلفة للشخصيات والخلفيات والعناصر البصرية. ينظم النتائج في مجموعات Visual Styles ويعرضها على المصمم لاختيار الاتجاه المعتمد.",
                },
                {
                  id: "multi-research-4",
                  title: "Research Motion and Sound References",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع مراجع لحركة الكاميرا والـ Transitions والـ Animation Timing والمؤثرات الصوتية والموسيقى، ويصنفها حسب المشهد والاستخدام. يرسل ملخصًا يساعد فريق التحليل في تحديد الـ Motion Language والإيقاع المناسب.",
                },
              ],
            },

            analysisAgent: {
              title: "Motion Analysis Agent",
              description:
                "مسؤول عن تحليل الـ Brief والمراجع وتحويلها إلى Storyboard وShot List ومواصفات واضحة للمشاهد والحركة والصوت.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Prepare Storyboard and Scene Breakdown",
                  url: "https://chatgpt.com/",
                  note: "يستخدم ChatGPT أو Claude لتحويل فكرة الفيديو والمراجع إلى Scene Breakdown يوضح ترتيب المشاهد والرسالة والعناصر البصرية والمدة التقريبية لكل مشهد. يراجع Motion Designer التسلسل ويعتمد الـ Storyboard قبل بدء التنفيذ.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Define Motion and Camera Specifications",
                  url: "https://chatgpt.com/",
                  note: "يحول وصف كل مشهد إلى تعليمات قابلة للتنفيذ، مثل حركة العناصر واتجاه الكاميرا وسرعة الانتقال ومواضع النصوص وتوقيت ظهورها. يحدد المصمم القيم النهائية للـ Keyframes والـ Easing داخل برنامج التحريك.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze Voiceover and Timing",
                  url: "https://www.descript.com/",
                  note: "يستخدم Descript لتحويل Voiceover إلى Transcript وتحديد الجمل والتوقفات والنقاط المهمة في الصوت. يربط Analysis Agent هذه البيانات بالمشاهد ويقترح توقيتًا مبدئيًا لظهور النصوص والحركة.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Prepare Motion Production Plan",
                  url: "https://www.notion.com/product/ai",
                  note: "يجمع مواصفات المشاهد والأصول المطلوبة والبرامج المستخدمة ومدة التنفيذ، ثم ينشئ خطة إنتاج تشمل Storyboard وStyle Frames وAnimation وSound Sync وRendering. يرسل الخطة إلى Execution Agent بعد مراجعتها من Supervisor Agent.",
                },
              ],
            },

            executionAgent: {
              title: "Motion Execution Agent",
              description:
                "مسؤول عن تجهيز الأصول وتنفيذ المهام التقنية القابلة للأتمتة داخل برامج Motion Design وتشغيل Scripts وتجهيز الفيديوهات للتسليم.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate Motion Design Assets",
                  url: "https://firefly.adobe.com/",
                  note: "يستخدم Adobe Firefly أو Midjourney لتوليد خلفيات وشخصيات وعناصر بصرية وفق Style Frames المعتمدة. ينظم الأصول حسب المشهد ويجهزها للاستيراد إلى After Effects أو Blender، مع تسجيل مصدر كل أصل.",
                },
                {
                  id: "multi-execution-2",
                  title: "Create After Effects Compositions",
                  url: "https://ae-scripting.docsforadobe.dev/",
                  note: "يشغل Scripts متصلة بـ After Effects لإنشاء Compositions وFolders وLayers وMarkers وفق مواصفات المشروع. يلتزم بالأبعاد والـ Frame Rate والمدة المحددة، ويترك مراجعة جودة التحريك للمصمم.",
                },
                {
                  id: "multi-execution-3",
                  title: "Prepare Animation and Template Variations",
                  url: "https://www.adobe.com/products/aftereffects.html",
                  note: "يستخدم Scripts وMotion Graphics Templates لإنتاج نسخ مختلفة من المشاهد بتغيير النصوص والألوان والصور والبيانات، مع الحفاظ على إعدادات الحركة الأساسية. يجهز النتائج للمراجعة ويتحقق من عدم تداخل العناصر أو خروجها عن حدود المشهد.",
                },
                {
                  id: "multi-execution-4",
                  title: "Generate and Prepare Audio Assets",
                  url: "https://elevenlabs.io/",
                  note: "يستخدم أدوات مثل ElevenLabs لتوليد Voiceover أو مؤثرات صوتية وفق النصوص المعتمدة، ويجهز الملفات بالصيغ المناسبة للمشروع. يراجع المصمم النطق والتوقيت والترخيص ومستوى الصوت قبل دمجها مع الحركة.",
                },
                {
                  id: "multi-execution-5",
                  title: "Render and Export Motion Videos",
                  url: "https://helpx.adobe.com/after-effects/using/basics-rendering-exporting.html",
                  note: "يشغل مهام الرندر والتصدير باستخدام After Effects Render Queue أو Adobe Media Encoder وفق Presets محددة، وينشئ نسخًا للمقاسات المطلوبة. يفحص Metadata والملفات الناتجة باستخدام أدوات مثل FFmpeg ويرفع أي خطأ إلى Supervisor Agent.",
                },
                {
                  id: "multi-execution-6",
                  title: "Organize Motion Project Files",
                  url: "https://n8n.io/",
                  note: "يستخدم n8n أو Scripts لتنظيم ملفات المشروع والـ Compositions والـ Assets والـ Rendered Videos حسب المشاهد والإصدارات، ويجهز مجلد التسليم مع الاحتفاظ بملفات المصدر والنسخ السابقة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Motion Design Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل Agents ومراجعة توافق نتائج البحث والتحليل والتنفيذ مع الـ Brief والـ Storyboard ومتطلبات التسليم.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Motion Design Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المهام بين Research Agent وAnalysis Agent وExecution Agent، ويتأكد من وصول بيانات الـ Brief والمراجع ومواصفات المشاهد إلى المرحلة التالية. يعيد المهام غير المكتملة إلى الـ Agent المسؤول عنها.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review Scene and Asset Completeness",
                  url: "https://chatgpt.com/",
                  note: "يقارن المشاهد والأصول التي جهزها Execution Agent بقائمة المتطلبات والـ Storyboard، ويتأكد من وجود الملفات المطلوبة لكل Scene. يستخدم نماذج Vision لمراجعة أولية للصور والـ Frames، ويرفع الملاحظات التي تحتاج إلى حكم بصري للمصمم.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Validate Video Technical Specifications",
                  url: "https://ffmpeg.org/",
                  note: "يستخدم FFmpeg وأدوات فحص Metadata للتحقق من أبعاد الفيديو وFrame Rate وDuration وCodec ووجود الصوت وسلامة الملف. يقارن النتائج بمواصفات التسليم ويرسل الملفات غير المطابقة إلى Execution Agent لإعادة التصدير.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Review Motion and Audio Synchronization",
                  url: "https://www.descript.com/",
                  note: "يجمع بيانات توقيت الـ Voiceover والـ Scene Breakdown ويقارنها بمدة الفيديو وتسلسل المشاهد، ويحدد نقاطًا محتملة تحتاج إلى مراجعة في الـ Sound Sync. لا يعتمد التزامن نهائيًا دون مشاهدة الفيديو والاستماع إليه.",
                },
                {
                  id: "multi-supervisor-5",
                  title: "Prepare Final Motion Design Handoff",
                  url: "https://www.notion.com/product/ai",
                  note: "ينشئ تقرير تسليم يشمل الفيديوهات النهائية ونسخ المنصات المختلفة وملفات المشروع والأصول الصوتية والمرئية وإعدادات التصدير والملاحظات المفتوحة. يقدمه إلى Motion Graphic Designer لمراجعة الحركة والجودة الفنية واعتماد التسليم النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Motion Graphic Designer
     * ----------------------------------------------------- */

    skills: [
      "Motion Graphics Design",
      "Motion Design Principles",
      "Visual Communication",
      "Visual Storytelling",
      "Creative Concept Development",
      "Creative Direction",
      "Art Direction Understanding",
      "Design Brief Analysis",
      "Storyboard Development",
      "Animatic Preparation",
      "Style Frames Design",
      "Visual Research",
      "Visual Hierarchy",
      "Composition and Layout",
      "Color Theory",
      "Typography",
      "Kinetic Typography",
      "Arabic Typography",
      "RTL and LTR Layout",
      "Shape Design",
      "Shape Animation",
      "Vector Illustration",
      "Icon Design and Animation",
      "Logo Animation",
      "Brand Motion Identity",
      "2D Animation",
      "2D Character Animation",
      "3D Motion Graphics",
      "3D Animation Fundamentals",
      "Product Animation",
      "Explainer Video Production",
      "Animated Infographics",
      "Data Visualization Animation",
      "Social Media Motion Design",
      "Animated Advertising Creatives",
      "UI Motion Design",
      "Animated Presentations",
      "Animated Backgrounds",
      "Seamless Loop Animation",
      "Transition Design",
      "Motion Paths",
      "Keyframe Animation",
      "Timing and Spacing",
      "Easing and Interpolation",
      "Graph Editor Workflow",
      "Motion Principles",
      "Masking and Track Mattes",
      "Motion Tracking",
      "Compositing",
      "Visual Effects Integration",
      "Audio Synchronization",
      "Audio Reactive Animation",
      "2D Rigging Fundamentals",
      "Procedural Animation",
      "Geometry Nodes",
      "MoGraph Workflow",
      "3D Camera Animation",
      "3D Lighting Fundamentals",
      "Materials and Texturing Fundamentals",
      "Rendering and Render Optimization",
      "Animation Polish",
      "Motion Design Systems",
      "Reusable Animation Templates",
      "Responsive Motion Design",
      "Multi-Platform Adaptation",
      "Video Editing Fundamentals",
      "Color Correction Fundamentals",
      "Video Export and Delivery",
      "Adobe After Effects",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "Cinema 4D",
      "Blender",
      "Houdini",
      "Autodesk Maya",
      "Cavalry",
      "Rive",
      "DaVinci Resolve",
      "LottieFiles",
      "Figma",
      "Redshift",
      "Expression-Based Animation",
      "Project File Organization",
      "Asset Management",
      "Motion Design Quality Control",
      "Client Feedback Implementation",
      "Presentation and Creative Pitching",
      "Collaboration with Designers and Editors",
      "Collaboration with Sound Designers",
      "Collaboration with 3D Artists",
      "Time Management",
      "Problem Solving",
      "Attention to Detail",
      "Creative Thinking",
      "Adaptability",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Motion Graphic Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / الموشن جرافيك",
      level: "المستوى المهني",
      title: "Motion Graphic Designer",
      arabicTitle: "مصمم موشن جرافيك",
      intro:
        "مصمم متخصص في تحويل الأفكار والرسائل إلى محتوى بصري متحرك باستخدام النصوص والرسوم والأشكال والأيقونات والعناصر ثنائية وثلاثية الأبعاد، بهدف تقديم المعلومات والقصص والإعلانات بطريقة واضحة وجذابة.",
      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "يعمل Motion Graphic Designer على تصميم وتحريك العناصر البصرية لإنتاج فيديوهات إعلانية وتوضيحية وتعليمية ومحتوى رقمي متحرك. تبدأ العملية بفهم الـCreative Brief والجمهور والرسالة المطلوبة، ثم تطوير الـConcept والـStoryboard والـStyle Frames، يليها تصميم الأصول البصرية وتحريكها باستخدام أدوات مثل After Effects وCinema 4D وBlender، ثم المراجعة والمونتاج والتصدير النهائي. يمكن أن يتخصص في 2D Motion Graphics أو 3D Motion Design أو Kinetic Typography أو Logo Animation أو Explainer Videos أو Social Media Motion Design.",
      focus: "محاور العمل الأساسية",
      focusItems: [
        "تحويل الأفكار والرسائل إلى مفاهيم بصرية قابلة للتحريك.",
        "تصميم Storyboards وStyle Frames لتحديد شكل المشاهد قبل الإنتاج.",
        "تحريك النصوص والشعارات والأشكال والأيقونات والرسوم التوضيحية.",
        "إنتاج فيديوهات إعلانية وتوضيحية ورسوم بيانية متحركة.",
        "إنشاء مشاهد 2D و3D Motion Graphics باستخدام أدوات التحريك المناسبة.",
        "ضبط Timing وSpacing وEasing والانتقالات والإيقاع البصري.",
        "دمج الحركة مع الصوت والفيديو والمؤثرات البصرية.",
        "تجهيز نسخ متعددة للمحتوى حسب المنصة والمقاسات المطلوبة.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "يجمع الدور بين التصميم الجرافيكي والتحريك؛ فالمصمم مسؤول عن جودة التكوين والألوان والخطوط والرسالة البصرية، بالإضافة إلى تنفيذ الحركة وتوقيتها. يختلف عن 3D Animator الذي يركز بشكل أكبر على تحريك الشخصيات والمجسمات وأدائها، وعن Video Editor الذي يركز على تجميع اللقطات والمونتاج. وقد تتداخل المسؤوليات حسب حجم الفريق وطبيعة الاستوديو.",
      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "قنوات ومجتمعات لمتابعة تقنيات Motion Design وتحليل الأعمال الاحترافية وتطوير المهارات الإبداعية.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل Motion Graphic Designer",
      dayIntro:
        "تختلف المهام اليومية حسب نوع المشروع، وقد تشمل تطوير الفكرة والـStoryboard وتصميم العناصر وتحريكها ومراجعة الفيديو وتسليم الملفات النهائية.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام يومية مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "المحتوى يوضح المهارات والمصادر والتطبيقات العملية المرتبطة بالتخصص.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم تنظيم بيانات التخصص داخل مكتبة الأدوار.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Creative & Design / Motion Graphics",
      level: "Professional Level",
      title: "Motion Graphic Designer",
      arabicTitle: "Motion Graphic Designer",
      intro:
        "A designer who transforms ideas and messages into animated visual content using typography, illustrations, shapes, icons, and 2D and 3D elements to communicate information, stories, and advertisements clearly and effectively.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Overview",
      roleSummaryText:
        "A Motion Graphic Designer creates and animates visual elements for advertising, explainer, educational, and digital video content. The workflow begins with understanding the creative brief, audience, and communication goal, followed by concept development, storyboarding, and style frames. The designer then creates visual assets, animates them using tools such as After Effects, Cinema 4D, and Blender, and completes the project through review, editing, and final export. Possible specializations include 2D Motion Graphics, 3D Motion Design, Kinetic Typography, Logo Animation, Explainer Videos, and Social Media Motion Design.",
      focus: "Core Areas of Work",
      focusItems: [
        "Transforming ideas and messages into animation-ready visual concepts.",
        "Creating storyboards and style frames to define scenes before production.",
        "Animating typography, logos, shapes, icons, and illustrations.",
        "Producing advertising videos, explainer videos, and animated infographics.",
        "Creating 2D and 3D motion graphics using suitable animation tools.",
        "Controlling timing, spacing, easing, transitions, and visual rhythm.",
        "Integrating animation with audio, video, and visual effects.",
        "Preparing multiple content versions for different platforms and aspect ratios.",
      ],
      organize: "Role Responsibilities",
      organizeText:
        "The role combines graphic design and animation. The designer is responsible for visual composition, colors, typography, and communication, as well as motion execution and timing. It differs from a 3D Animator, who focuses more on animating 3D characters, objects, and performances, and from a Video Editor, who primarily assembles footage and edits video sequences. Responsibilities may overlap depending on the team and studio.",
      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Channels and communities for exploring motion design techniques, studying professional work, and developing creative skills.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day as a Motion Graphic Designer",
      dayIntro:
        "Daily tasks vary by project and may include concept development, storyboarding, asset design, animation, video review, and final delivery.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the Junior level yet.",
      noDaysSenior: "No daily tasks have been added for the Senior level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile organizes the skills, learning sources, and practical activities associated with the role.",
      tabList: "Role Profile Sections",
      savingNote: "Role data is organized within the Role Library.",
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
      "[Motion Graphic Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-motion-graphic-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Motion Graphic Designer] Failed to register profile.");
    return;
  }

  console.info("[Motion Graphic Designer] Profile registered successfully.");
})();
