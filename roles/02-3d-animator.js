(() => {
  "use strict";

  /* =========================================================
   * 1. 3D ANIMATOR DATA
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
          title: "Blender",
          url: "https://www.youtube.com/@BlenderOfficial",
          note: "دروس رسمية في تحريك الشخصيات، الـAnimation Workflow، والـGraph Editor داخل Blender.",
        },
        {
          id: "youtube-2",
          title: "Pierrick Picaut",
          url: "https://www.youtube.com/@PierrickPicaut",
          note: "شرح عملي لتحريك الشخصيات ثلاثية الأبعاد، الـBody Mechanics، والـCharacter Performance.",
        },
        {
          id: "youtube-3",
          title: "Sir Wade Neistadt",
          url: "https://www.youtube.com/@SirWade",
          note: "دروس متخصصة في Character Animation، توقيت الحركة، الأداء، والـAnimation Principles.",
        },
        {
          id: "youtube-4",
          title: "The Animator's Survival Kit",
          url: "https://www.youtube.com/results?search_query=The+Animator%27s+Survival+Kit+3D+animation",
          note: "محتوى تعليمي مستند إلى مبادئ التحريك الكلاسيكية وتطبيقها على الحركة ثلاثية الأبعاد.",
        },
        {
          id: "youtube-5",
          title: "Maya Learning Channel",
          url: "https://www.youtube.com/@MayaHowTos",
          note: "شروحات Autodesk Maya، بما فيها أدوات التحريك والـGraph Editor والـCharacter Animation.",
        },
        {
          id: "youtube-6",
          title: "Unreal Engine",
          url: "https://www.youtube.com/@UnrealEngine",
          note: "مصادر عن تحريك الشخصيات داخل Unreal Engine، والـSequencer والـControl Rig والـMotion Capture.",
        },
        {
          id: "youtube-7",
          title: "CG Cookie",
          url: "https://www.youtube.com/@CGCookie",
          note: "دروس Blender تشمل أساسيات التحريك، تحريك الشخصيات، وإنتاج مشاهد ثلاثية الأبعاد.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "Blender",
          url: "https://www.facebook.com/Blender3D/",
          note: "متابعة تحديثات Blender ومحتوى المجتمع وأعمال التحريك ثلاثي الأبعاد.",
        },
        {
          id: "facebook-2",
          title: "Autodesk",
          url: "https://www.facebook.com/autodesk/",
          note: "متابعة أخبار وأدوات Autodesk Maya ومحتوى صناعة الرسوم المتحركة.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "Blender",
          url: "https://www.instagram.com/blender.official/",
          note: "استلهام من أعمال Blender ومشروعات التحريك والشخصيات ثلاثية الأبعاد.",
        },
        {
          id: "instagram-2",
          title: "The Rookies",
          url: "https://www.instagram.com/therookiesco/",
          note: "استكشاف أعمال طلاب ومحترفين في Character Animation وCG وVFX.",
        },
        {
          id: "instagram-3",
          title: "Animation Mentor",
          url: "https://www.instagram.com/animationmentor/",
          note: "متابعة أعمال ونصائح تعليمية متخصصة في Character Animation.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "Blender",
          url: "https://www.tiktok.com/@blender",
          note: "مقاطع قصيرة تعرض تقنيات Blender ونتائج التحريك ثلاثي الأبعاد.",
        },
        {
          id: "tiktok-2",
          title: "Unreal Engine",
          url: "https://www.tiktok.com/@unrealengine",
          note: "أمثلة قصيرة عن تحريك الشخصيات والمشاهد التفاعلية في Unreal Engine.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "11 Second Club",
          url: "https://www.11secondclub.com/",
          note: "مجتمع وتحديات شهرية لتطوير مهارات Character Animation من خلال تحريك مقطع صوتي قصير وتلقي النقد.",
        },
        {
          id: "community-2",
          title: "Animation Mentor",
          url: "https://www.animationmentor.com/",
          note: "مجتمع وبرامج تدريب متخصصة في تحريك الشخصيات وتطوير الأداء الحركي.",
        },
        {
          id: "community-3",
          title: "The Rookies",
          url: "https://www.therookies.co/",
          note: "مجتمع لعرض الأعمال والحصول على الإلهام والتواصل مع فنانين في صناعة التحريك والأفلام والألعاب.",
        },
        {
          id: "community-4",
          title: "Blender Artists",
          url: "https://blenderartists.org/",
          note: "مجتمع لمناقشة مشروعات Blender ومشاركة أعمال التحريك وطلب الملاحظات التقنية والفنية.",
        },
        {
          id: "community-5",
          title: "CGSociety",
          url: "https://cgsociety.org/",
          note: "مجتمع للفنانين الرقميين لمشاركة أعمال CG والتحريك والمؤثرات البصرية.",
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
        title: "Blender Studio — Animation Fundamentals",
        url: "https://studio.blender.org/training/animation-fundamentals/",
        note: "مسار تعليمي يبدأ بمبادئ التحريك الأساسية مثل Bouncing Ball وTiming وSpacing وFollow Through، ويتدرج إلى Walk Cycles وBody Mechanics وCharacter Acting.",
      },
      {
        id: "knowledge-2",
        title: "Blender Studio — Character Animation",
        url: "https://studio.blender.org/training/character-animation/",
        note: "تدريب متخصص في Character Animation وسير العمل داخل Blender، مع دروس عن Graph Editor وAnimation Workflow وتلقي الملاحظات وتحسين الأداء.",
      },
      {
        id: "knowledge-3",
        title: "Autodesk — 3D Animation Guide",
        url: "https://www.autodesk.com/solutions/media-entertainment/3d-animation",
        note: "مرجع لفهم مراحل إنتاج التحريك ثلاثي الأبعاد، وتقنيات Keyframe Animation وMotion Capture واستخدام التحريك في الأفلام والألعاب.",
      },
      {
        id: "knowledge-4",
        title: "Autodesk — 3D Animation Software Resources",
        url: "https://www.autodesk.com/solutions/3d-animation-software/",
        note: "مصادر تعليمية عن Maya و3ds Max وأدوات التحريك وسير العمل المستخدم في إنتاج الشخصيات والمشاهد ثلاثية الأبعاد.",
      },
      {
        id: "knowledge-5",
        title: "Unreal Engine — Animation Documentation",
        url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-in-unreal-engine",
        note: "توثيق تقنيات تحريك الشخصيات داخل Unreal Engine، بما يشمل Animation Blueprints وAnimation Sequences وأنظمة الحركة.",
      },
      {
        id: "knowledge-6",
        title: "Unreal Engine — Animation Learning Resources",
        url: "https://www.unrealengine.com/uses/animation",
        note: "دروس ومشروعات عملية لفهم Animation Workflows وControl Rig وتحريك الشخصيات والمشاهد السينمائية داخل Unreal Engine.",
      },
      {
        id: "knowledge-7",
        title: "The Animator's Survival Kit",
        url: "https://www.theanimatorssurvivalkit.com/",
        note: "مرجع أساسي لفهم مبادئ التحريك، التوقيت، المسافات بين الوضعيات، الوزن، المشي، الجري، وتطوير الأداء الحركي.",
      },
      {
        id: "knowledge-8",
        title: "Animation Mentor — Learning Resources",
        url: "https://www.animationmentor.com/",
        note: "مصدر متخصص في Character Animation وتطوير مهارات التمثيل الحركي، بناء الوضعيات، Body Mechanics، وتحريك الشخصيات.",
      },
      {
        id: "knowledge-9",
        title: "11 Second Club",
        url: "https://www.11secondclub.com/",
        note: "تحديات شهرية تساعد على تطبيق Lip Sync وCharacter Acting وتحريك الشخصيات اعتمادًا على مقطع صوتي مع مراجعة الأعمال.",
      },
      {
        id: "knowledge-10",
        title: "Polycount Wiki",
        url: "https://wiki.polycount.com/",
        note: "مرجع تقني لفهم تجهيز الأصول ثلاثية الأبعاد للألعاب، والتعامل مع الشخصيات والـGame Art والـProduction Pipeline.",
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
          title: "Hand-Drawn Animation",
          year: 1900,
          url: "",
          note: "رسم كل Frame يدويًا على أوراق منفصلة أو ألواح شفافة، ثم تصوير الرسومات بالتتابع لإنتاج الحركة. كانت هذه الطريقة أساس صناعة الرسوم المتحركة قبل ظهور برامج التحريك الرقمي.",
        },
        {
          id: "before-2",
          title: "Traditional Key Animation Sheets",
          year: 1920,
          url: "",
          note: "استخدام أوراق Animation Sheets لتحديد Key Poses وTiming وSpacing، مع تخطيط حركة الشخصية بين الإطارات بواسطة الرسام الرئيسي ومساعدي التحريك.",
        },
        {
          id: "before-3",
          title: "X-Sheets (Exposure Sheets)",
          year: 1930,
          url: "",
          note: "جداول ورقية لتنظيم توقيت الحركة ومزامنة الإطارات مع الصوت وحركة الكاميرا، وتحديد الرسومات التي تظهر في كل Frame أثناء الإنتاج.",
        },
        {
          id: "before-4",
          title: "Physical Stop Motion",
          year: 1930,
          url: "",
          note: "تحريك مجسمات وشخصيات حقيقية تدريجيًا وتصوير كل وضعية بصورة منفصلة، ثم تشغيل الصور بالتتابع لإنتاج الحركة.",
        },
        {
          id: "before-5",
          title: "Rotoscoping",
          year: 1915,
          url: "",
          note: "تتبع حركة ممثل حقيقي Frame by Frame باستخدام لقطات مصورة كمرجع لرسم حركة الشخصيات وتحقيق حركة بشرية أكثر واقعية.",
        },
        {
          id: "before-6",
          title: "Motion Reference Photography",
          year: 1950,
          url: "",
          note: "تصوير الممثلين والحركات الواقعية لاستخدامها كمراجع أثناء بناء Character Poses وتحليل Body Mechanics وتوقيت الحركة.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Cinema 4D",
          year: 1990,
          url: "https://www.maxon.net/en/cinema-4d",
          note: "برنامج للتحريك ثلاثي الأبعاد وMotion Graphics، مع أدوات Keyframe Animation وCharacter Animation وMoGraph لبناء الحركات والمشاهد.",
        },
        {
          id: "software-2",
          title: "Autodesk 3ds Max",
          year: 1996,
          url: "https://www.autodesk.com/products/3ds-max/overview",
          note: "برنامج لتحريك المجسمات والشخصيات والمشاهد ثلاثية الأبعاد، ويُستخدم في الألعاب والـVisualization والإنتاج المرئي.",
        },
        {
          id: "software-3",
          title: "Autodesk Maya",
          year: 1998,
          url: "https://www.autodesk.com/products/maya/overview",
          note: "برنامج احترافي لتحريك الشخصيات والمجسمات ثلاثية الأبعاد، مع أدوات Keyframe Animation وGraph Editor وAnimation Layers وMotion Paths وCharacter Rigging.",
        },
        {
          id: "software-4",
          title: "Blender",
          year: 1998,
          url: "https://www.blender.org/",
          note: "برنامج مجاني ومفتوح المصدر لتحريك الشخصيات والمجسمات، ويشمل Dope Sheet وGraph Editor وNLA Editor وPose Animation وRigging.",
        },
        {
          id: "software-5",
          title: "Autodesk MotionBuilder",
          year: 2000,
          url: "https://www.autodesk.com/products/motionbuilder/overview",
          note: "برنامج متخصص في معالجة وتحرير Motion Capture وتحريك الشخصيات البشرية باستخدام بيانات الحركة وإعادة توجيهها إلى Character Rigs.",
        },
        {
          id: "software-6",
          title: "Adobe After Effects",
          year: 1993,
          url: "https://www.adobe.com/products/aftereffects.html",
          note: "إضافة المؤثرات البصرية وتجميع اللقطات وتحسين الإخراج النهائي للفيديوهات والـAnimation Showreels باستخدام Compositing وMotion Graphics.",
        },
        {
          id: "software-7",
          title: "Unity",
          year: 2005,
          url: "https://unity.com/",
          note: "محرك ألعاب يدعم استيراد وتشغيل Animation Clips وبناء Animation Controllers وتحريك الشخصيات داخل بيئات تفاعلية.",
        },
        {
          id: "software-8",
          title: "Unreal Engine",
          year: 1998,
          url: "https://www.unrealengine.com/",
          note: "محرك Real-Time لتشغيل وتحسين تحريك الشخصيات داخل الألعاب والمشاهد السينمائية، مع أدوات Sequencer وControl Rig وAnimation Blueprints.",
        },
        {
          id: "software-9",
          title: "Mixamo",
          year: 2011,
          url: "https://www.mixamo.com/",
          note: "مكتبة شخصيات وحركات جاهزة تساعد على تطبيق Animation Clips على شخصيات ثلاثية الأبعاد وتجهيز نماذج أولية للألعاب والمشاهد.",
        },
        {
          id: "software-10",
          title: "PureRef",
          year: 2012,
          url: "https://www.pureref.com/",
          note: "تنظيم مراجع الحركة والصور والفيديوهات في لوحة واحدة لدراسة وضعيات الجسم والتعبيرات والحركة قبل وأثناء التحريك.",
        },
        {
          id: "software-11",
          title: "DaVinci Resolve",
          year: 2004,
          url: "https://www.blackmagicdesign.com/products/davinciresolve",
          note: "أداة للمونتاج وتصحيح الألوان وتجهيز النسخة النهائية من مشاهد التحريك والـDemo Reel.",
        },
        {
          id: "software-12",
          title: "Rokoko Studio",
          year: 2018,
          url: "https://www.rokoko.com/products/studio",
          note: "معالجة وتحرير بيانات Motion Capture ومزامنة حركة الجسم والوجه ونقلها إلى برامج التحريك ثلاثي الأبعاد.",
        },
        {
          id: "software-13",
          title: "Cascadeur",
          year: 2020,
          url: "https://cascadeur.com/",
          note: "برنامج متخصص في Character Animation يساعد على بناء الحركة وضبط الـPoses باستخدام Physics-Assisted Animation وتحسين Body Mechanics.",
        },
        {
          id: "software-14",
          title: "SyncSketch",
          year: 2015,
          url: "https://syncsketch.com/",
          note: "منصة لمراجعة أعمال التحريك والفيديو Frame by Frame وإضافة الملاحظات والتعليقات لتسهيل التعاون مع المخرج وفريق الإنتاج.",
        },
        {
          id: "software-15",
          title: "Autodesk Flow Production Tracking (ShotGrid)",
          year: 2014,
          url: "https://www.autodesk.com/products/flow-production-tracking/overview",
          note: "إدارة وتتبع مهام الإنتاج ومراجعات اللقطات وحالة Animation Shots والتنسيق بين أعضاء فريق الأنيميشن والإنتاج.",
        },
        {
          id: "software-16",
          title: "Move.ai",
          year: 2021,
          url: "https://www.move.ai/",
          note: "استخراج بيانات Motion Capture من الفيديو وتحويل حركة الأشخاص إلى Animation Data قابلة للاستخدام في برامج التحريك ثلاثي الأبعاد.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "DeepMotion Animate 3D",
          year: 2019,
          url: "https://www.deepmotion.com/",
          note: "تحويل فيديوهات الحركة البشرية إلى 3D Animation باستخدام AI Motion Capture، مع إمكانية استخراج بيانات الحركة وتصديرها لاستخدامها في Blender وMaya ومحركات الألعاب.",
        },
        {
          id: "ai-2",
          title: "Plask",
          year: 2021,
          url: "https://plask.ai/",
          note: "استخراج حركة الشخصيات ثلاثية الأبعاد من الفيديو باستخدام AI Motion Capture، مع أدوات تحرير الحركة وإعادة توجيهها إلى شخصيات مختلفة.",
        },
        {
          id: "ai-3",
          title: "Krikey AI",
          year: 2022,
          url: "https://www.krikey.ai/",
          note: "إنشاء وتحريك شخصيات ثلاثية الأبعاد باستخدام أدوات AI، وتوليد حركات وتعبيرات للشخصيات وإنتاج مقاطع Animation قصيرة.",
        },
        {
          id: "ai-4",
          title: "Move AI",
          year: 2022,
          url: "https://www.move.ai/",
          note: "استخراج Motion Capture من تسجيلات الفيديو دون الحاجة إلى بدلات Markers تقليدية، وتحويل الأداء البشري إلى بيانات حركة قابلة للتحرير.",
        },
        {
          id: "ai-5",
          title: "Autodesk Flow Studio",
          year: 2023,
          url: "https://www.autodesk.com/products/flow-studio/overview",
          note: "تحويل لقطات الفيديو الحقيقية إلى مشاهد CG قابلة للتحرير، مع AI Motion Capture وتتبع الكاميرا وتوليد الشخصيات والـRigging، وتصدير النتائج إلى Maya وBlender وUnreal و3ds Max.",
        },
        {
          id: "ai-6",
          title: "Runway",
          year: 2023,
          url: "https://runwayml.com/",
          note: "توليد وتعديل الفيديو باستخدام AI، وإنشاء مراجع حركية ومشاهد بصرية وتجارب Animation تساعد في مرحلة Pre-Visualization وتطوير الأفكار.",
        },
        {
          id: "ai-7",
          title: "Viggle AI",
          year: 2023,
          url: "https://viggle.ai/",
          note: "تحريك الشخصيات والصور باستخدام فيديو مرجعي للحركة، ونقل الأداء إلى شخصية أخرى لإنتاج مقاطع Character Animation سريعة.",
        },
        {
          id: "ai-8",
          title: "Cascadeur AI Tools",
          year: 2024,
          url: "https://cascadeur.com/",
          note: "مساعدة المحرك في إنشاء وتعديل Key Poses وتحسين توازن الشخصية ومسارات الحركة باستخدام أدوات AI والفيزياء، مع الاحتفاظ بالتحكم اليدوي في النتيجة.",
        },
        {
          id: "ai-9",
          title: "Rokoko Vision",
          year: 2024,
          url: "https://www.rokoko.com/products/vision",
          note: "استخراج 3D Motion Capture من فيديو عادي دون بدلات أو علامات تتبع، ثم تحرير الحركة في Rokoko Studio وتصديرها بصيغ FBX وBVH.",
        },
        {
          id: "ai-10",
          title: "Kling AI Motion Control",
          year: 2025,
          url: "https://klingai.com/",
          note: "نقل حركة الجسم وتعبيرات الأداء من فيديو مرجعي إلى شخصية أو صورة، لإنتاج مقاطع Character Animation مع التحكم في الحركة الناتجة.",
        },
        {
          id: "ai-11",
          title: "Autodesk Maya MotionMaker",
          year: 2025,
          url: "https://www.autodesk.com/solutions/motion-capture",
          note: "نظام Generative Animation داخل Maya يتوقع الحركة التالية للشخصية اعتمادًا على Keyframes ومسارات الحركة، ويساعد على توليد Animation قابلة للتحرير بدل إنشاء كل Frame يدويًا.",
        },
        {
          id: "ai-12",
          title: "Autodesk Maya FaceAnimator",
          year: 2025,
          url: "https://www.autodesk.com/solutions/motion-capture",
          note: "أداة تعتمد على AI لتوليد Facial Animation وLip Sync من الصوت باستخدام Character Rigs موجودة، بهدف تسريع تحريك الوجه والحوار.",
        },
        {
          id: "ai-13",
          title: "Meshy AI",
          year: 2024,
          url: "https://www.meshy.ai/",
          note: "توليد شخصيات ومجسمات ثلاثية الأبعاد من النصوص والصور، وتجهيز أصول 3D يمكن استخدامها لاحقًا في Rigging وCharacter Animation.",
        },
        {
          id: "ai-14",
          title: "Tripo AI",
          year: 2023,
          url: "https://www.tripo3d.ai/",
          note: "إنشاء نماذج ثلاثية الأبعاد من النصوص والصور باستخدام AI، لتسريع إنتاج الشخصيات والمجسمات التي تدخل في مراحل التحريك.",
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
        title: "Bouncing Ball Animation",
        note: "أنشئ حركة كرة ترتد على الأرض، وطبّق مبادئ Timing وSpacing وSquash and Stretch لإظهار الوزن والمرونة.",
      },
      {
        id: "practice-2",
        title: "Pendulum Animation",
        note: "حرّك بندولًا باستخدام مفاصل متصلة، وطبّق مبادئ Follow Through وOverlapping Action لفهم انتقال الحركة.",
      },
      {
        id: "practice-3",
        title: "Simple Object Animation",
        note: "حرّك مجموعة من الأجسام باستخدام Keyframes، مع ضبط التسارع والتباطؤ وتوقيت الحركة.",
      },
      {
        id: "practice-4",
        title: "Basic Walk Cycle",
        note: "أنشئ دورة مشي كاملة لشخصية ثلاثية الأبعاد، وحدد Contact وDown وPassing وUp Positions.",
      },
      {
        id: "practice-5",
        title: "Run Cycle",
        note: "صمّم دورة جري مع الاهتمام بتوزيع الوزن، وارتفاع الجسم، وحركة الذراعين، ووقت ملامسة القدم للأرض.",
      },
      {
        id: "practice-6",
        title: "Character Jump",
        note: "حرّك شخصية تقفز وتهبط، مع إظهار الاستعداد للقفز والاندفاع والهواء وامتصاص الصدمة عند الهبوط.",
      },
      {
        id: "practice-7",
        title: "Body Mechanics Exercise",
        note: "حرّك شخصية ترفع صندوقًا ثقيلًا، مع مراعاة مركز الثقل وانحناء الجسم وتوزيع الوزن بين القدمين واليدين.",
      },
      {
        id: "practice-8",
        title: "Weight Shift Animation",
        note: "أنشئ حركة انتقال وزن الشخصية من قدم إلى أخرى، مع الحفاظ على التوازن وتناسق حركة الحوض والكتفين.",
      },
      {
        id: "practice-9",
        title: "Character Lifting an Object",
        note: "حرّك شخصية تلتقط جسمًا من الأرض وترفعه، مع إظهار التفاعل بين اليدين والجسم والجاذبية.",
      },
      {
        id: "practice-10",
        title: "Push and Pull Animation",
        note: "صمّم حركة شخصية تدفع جسمًا ثقيلًا ثم تسحبه، مع اختلاف الأداء حسب مقاومة الجسم ووزنه.",
      },
      {
        id: "practice-11",
        title: "Character Throwing an Object",
        note: "حرّك شخصية ترمي كرة، مع تنسيق حركة الجسم والذراع والرسغ وتوقيت إطلاق الكرة ومتابعة الحركة.",
      },
      {
        id: "practice-12",
        title: "Character Interaction",
        note: "أنشئ مشهدًا تتفاعل فيه شخصيتان، مثل المصافحة أو تسليم غرض، مع ضبط التوقيت والمسافات ونقاط التلامس.",
      },
      {
        id: "practice-13",
        title: "Facial Expression Animation",
        note: "حرّك تعبيرات وجه شخصية باستخدام Facial Controls أو Blend Shapes لإظهار الفرح والحزن والغضب والدهشة.",
      },
      {
        id: "practice-14",
        title: "Eye Direction and Blinking",
        note: "أنشئ حركة طبيعية للعينين والجفون، مع تنسيق اتجاه النظر والرمش وتوقيت الاستجابة للمؤثرات.",
      },
      {
        id: "practice-15",
        title: "Lip Sync Animation",
        note: "زامن حركة الفم مع مقطع صوتي، وحدد أشكال الفم الأساسية Phonemes مع الحفاظ على وضوح الكلام والتعبير.",
      },
      {
        id: "practice-16",
        title: "Character Acting Shot",
        note: "أنشئ لقطة تمثيلية قصيرة تعبّر فيها الشخصية عن شعور أو قرار دون الاعتماد على الحوار، باستخدام وضعيات الجسم وتعبيرات الوجه.",
      },
      {
        id: "practice-17",
        title: "Dialogue Animation",
        note: "حرّك شخصية تتحدث في مشهد حواري، مع تنسيق Lip Sync والإيماءات وحركة الرأس والعينين وردود الفعل.",
      },
      {
        id: "practice-18",
        title: "Emotion Transition",
        note: "صمّم انتقالًا تدريجيًا بين تعبيرين مختلفين، مثل الانتقال من السعادة إلى القلق، مع الحفاظ على سلاسة الأداء.",
      },
      {
        id: "practice-19",
        title: "Anticipation and Reaction",
        note: "أنشئ حركة لشخصية تستعد لفعل شيء ثم تستجيب لحدث مفاجئ، مع توظيف Anticipation وReaction Timing.",
      },
      {
        id: "practice-20",
        title: "Follow Through and Overlapping Action",
        note: "حرّك شخصية لها شعر أو ملابس أو ذيل، بحيث تستمر الأجزاء الثانوية في الحركة بعد توقف الجسم الرئيسي.",
      },
      {
        id: "practice-21",
        title: "Quadruped Walk Cycle",
        note: "أنشئ دورة مشي لحيوان رباعي الأرجل، مع دراسة ترتيب حركة الأطراف وتوزيع الوزن وتوازن الجسم.",
      },
      {
        id: "practice-22",
        title: "Creature Movement",
        note: "صمّم حركة لكائن خيالي، وحدد خصائص حركته بناءً على حجمه ووزنه وطبيعة جسمه.",
      },
      {
        id: "practice-23",
        title: "Action Animation",
        note: "أنشئ لقطة حركة سريعة مثل اللكم أو الركل أو تفادي ضربة، مع الاهتمام بالوضوح والتوقيت والـImpact.",
      },
      {
        id: "practice-24",
        title: "Fight Choreography",
        note: "حرّك مشهد قتال قصير بين شخصيتين، مع تنظيم مراحل الهجوم والدفاع وردود الفعل واستمرارية الحركة.",
      },
      {
        id: "practice-25",
        title: "Cloth and Secondary Motion",
        note: "أضف حركة ثانوية للملابس أو الإكسسوارات أثناء المشي والجري، باستخدام أدوات المحاكاة أو التحريك اليدوي.",
      },
      {
        id: "practice-26",
        title: "Animation Polish",
        note: "راجع لقطة مكتملة وحسّن الـSpacing والـArcs والـTiming والـOverlap، وأزل الحركات غير المقصودة والتوقفات المفاجئة.",
      },
      {
        id: "practice-27",
        title: "Graph Editor Exercise",
        note: "أنشئ عدة حركات باستخدام Graph Editor، وعدّل منحنيات الحركة للتحكم في التسارع والتباطؤ والانتقالات بين الوضعيات.",
      },
      {
        id: "practice-28",
        title: "Animation Layering",
        note: "استخدم Animation Layers لإضافة حركة رأس أو يد أو تعبير وجه فوق الحركة الأساسية دون إفساد الـBase Animation.",
      },
      {
        id: "practice-29",
        title: "Motion Capture Cleanup",
        note: "استورد بيانات Motion Capture، ونظّف الاهتزازات والحركات غير المرغوبة، واضبط التوقيت والانتقالات لتصبح الحركة جاهزة للإنتاج.",
      },
      {
        id: "practice-30",
        title: "Game Animation Set",
        note: "جهّز مجموعة حركات لشخصية لعبة تشمل Idle وWalk وRun وJump وAttack وHit Reaction، واختبر الانتقالات بينها.",
      },
      {
        id: "practice-31",
        title: "Animation for Cinematics",
        note: "أنشئ لقطة سينمائية قصيرة تركز على أداء الشخصية، مع ضبط التوقيت والتعبيرات وحركة الكاميرا وتناسق المشهد.",
      },
      {
        id: "practice-32",
        title: "Animation Demo Reel",
        note: "اجمع أفضل لقطات التحريك في Showreel مرتب، مع إظهار تنوع المهارات مثل Walk Cycles وBody Mechanics وFacial Animation وCharacter Acting.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Foot Sliding",
        note: "القدم تنزلق على الأرض أثناء المشي أو الوقوف. راجع توقيت تثبيت القدم، ومواقع الـKeyframes، وحركة الحوض، وتأكد من ثبات القدم خلال Contact Phase.",
      },
      {
        id: "troubleshooting-2",
        title: "Unnatural Walk Cycle",
        note: "دورة المشي تبدو آلية أو غير طبيعية. راجع Contact وPassing Positions، وتناسق الذراعين مع الساقين، وتوزيع الوزن، واختلاف التوقيت بين مراحل الخطوة.",
      },
      {
        id: "troubleshooting-3",
        title: "Character Floating",
        note: "الشخصية تبدو وكأنها تطفو فوق الأرض. افحص ارتفاع الجسم خلال دورة الحركة، ونقاط ملامسة القدم، وثبات مركز الثقل، وراجع الـRoot Motion.",
      },
      {
        id: "troubleshooting-4",
        title: "Incorrect Weight Distribution",
        note: "الشخصية لا تبدو وكأنها تحمل وزنها الحقيقي. راجع مركز الثقل ومواقع الحوض والكتفين والقدمين، وتأكد من أن وضعية الجسم تدعم الفعل الذي تؤديه الشخصية.",
      },
      {
        id: "troubleshooting-5",
        title: "Robotic Movement",
        note: "الحركة تبدو ميكانيكية بسبب التوقيت المنتظم أو غياب التفاوت الطبيعي. أضف اختلافات مدروسة في Timing وSpacing وOverlapping Action، وراجع جودة الـPoses.",
      },
      {
        id: "troubleshooting-6",
        title: "Poor Timing and Spacing",
        note: "الحركة تبدو بطيئة أو سريعة أو غير متوازنة. راجع المسافات بين الوضعيات وعدد الإطارات بين الـKeyframes، واستخدم الـGraph Editor لضبط السرعة والتسارع.",
      },
      {
        id: "troubleshooting-7",
        title: "Weak Anticipation",
        note: "الفعل يحدث دون تمهيد واضح، فيصعب على المشاهد فهمه. أضف وضعية استعداد مناسبة قبل الحركة الأساسية، مع توقيت يوضح اتجاه الفعل.",
      },
      {
        id: "troubleshooting-8",
        title: "Missing Follow Through",
        note: "تتوقف كل أجزاء الشخصية في اللحظة نفسها، فتبدو الحركة جامدة. افصل توقيت توقف الجسم الرئيسي عن الشعر والملابس والأطراف والإكسسوارات.",
      },
      {
        id: "troubleshooting-9",
        title: "Broken Motion Arcs",
        note: "مسار اليد أو الرأس أو القدم يبدو متعرجًا أو غير طبيعي. راجع مسار الحركة Frame by Frame، وعدّل مواقع الـKeyframes لتحقيق Arcs واضحة وسلسة.",
      },
      {
        id: "troubleshooting-10",
        title: "Sudden Motion Jumps",
        note: "تحدث قفزات مفاجئة بين وضعيتين. افحص الـKeyframes والـInterpolation، وتأكد من عدم وجود قيم متضاربة أو Frames مفقودة أو انتقالات غير مقصودة.",
      },
      {
        id: "troubleshooting-11",
        title: "Character Balance Problems",
        note: "الشخصية تبدو على وشك السقوط أو تفقد توازنها دون أن يكون ذلك مقصودًا. راجع مركز الثقل وقاعدة الارتكاز وعلاقة الحوض بالقدمين.",
      },
      {
        id: "troubleshooting-12",
        title: "Poor Body Mechanics",
        note: "الفعل لا يعكس طريقة تحرك الجسم الحقيقية، مثل رفع جسم ثقيل بسهولة غير منطقية. راجع مراجع الحركة، ووزّع الجهد على الجسم، واضبط التوقيت والـPoses.",
      },
      {
        id: "troubleshooting-13",
        title: "Unnatural Arm and Leg Coordination",
        note: "حركة الأطراف غير متناسقة أثناء المشي أو الجري. راجع العلاقة بين الذراعين والساقين، وتوقيت التأرجح، وحركة الكتفين والحوض.",
      },
      {
        id: "troubleshooting-14",
        title: "IK/FK Animation Issues",
        note: "تظهر قفزات أو اختلافات في وضعية الأطراف عند التبديل بين IK وFK. افحص إعدادات الـSwitching والـMatching، وتأكد من توافق وضعيات الطرف قبل وبعد التبديل.",
      },
      {
        id: "troubleshooting-15",
        title: "Gimbal Lock or Rotation Flips",
        note: "تحدث تقلبات غير متوقعة في دوران المفاصل. راجع Rotation Order وEuler Curves، واستخدم أدوات تعديل الدوران المناسبة لتجنب الانقلابات.",
      },
      {
        id: "troubleshooting-16",
        title: "Graph Editor Curve Problems",
        note: "تظهر اهتزازات أو تسارعات غير مقصودة في الحركة. افحص منحنيات Animation Curves والـTangents، وأزل التداخلات والقيم المتطرفة غير الضرورية.",
      },
      {
        id: "troubleshooting-17",
        title: "Unnatural Facial Animation",
        note: "تعبيرات الوجه تبدو مبالغًا فيها أو غير متناسقة. راجع العلاقات بين العينين والحاجبين والفم والخدين، وقارن التعبيرات بمراجع حقيقية.",
      },
      {
        id: "troubleshooting-18",
        title: "Lip Sync Mismatch",
        note: "حركة الفم لا تتطابق مع الصوت. راجع توقيت المقاطع الصوتية والـPhonemes، واضبط أشكال الفم على الإطارات المناسبة مع مراعاة وضوح الكلمات.",
      },
      {
        id: "troubleshooting-19",
        title: "Eye Direction Errors",
        note: "الشخصية تنظر في اتجاه غير مناسب أو تبدو عيناها غير متناسقتين. افحص Eye Controls ونقطة النظر، وتأكد من أن حركة العينين مرتبطة بهدف واضح.",
      },
      {
        id: "troubleshooting-20",
        title: "Unconvincing Character Acting",
        note: "الشخصية تتحرك دون أن توصل الشعور أو النية المطلوبة. راجع الـStory Beats والـKey Poses، ووضّح ردود الفعل والتعبيرات وتوقيت الأداء.",
      },
      {
        id: "troubleshooting-21",
        title: "Object Interaction Mismatch",
        note: "لا تلامس يد الشخصية الجسم بشكل صحيح أثناء التقاطه أو الإمساك به. راجع نقاط التلامس وتوقيت الحركة، واضبط مسارات اليد والجسم لمنع الانفصال أو الاختراق.",
      },
      {
        id: "troubleshooting-22",
        title: "Character and Environment Collision",
        note: "تخترق الشخصية الأرض أو الأجسام المحيطة أثناء الحركة. افحص مسارات الحركة ونقاط التلامس، وراجع الـCollision والـConstraints أو عدّل الـKeyframes يدويًا.",
      },
      {
        id: "troubleshooting-23",
        title: "Cloth and Hair Motion Issues",
        note: "تتحرك الملابس أو الشعر بطريقة غير طبيعية أو تتداخل مع الجسم. راجع إعدادات المحاكاة والـCollision والـConstraints، واضبط الحركة الثانوية وتوقيتها.",
      },
      {
        id: "troubleshooting-24",
        title: "Motion Capture Jitter",
        note: "بيانات Motion Capture تحتوي على اهتزازات أو حركات صغيرة غير مرغوبة. نظّف البيانات باستخدام Filtering، وراجع الـFoot Contacts والـRoot Motion، ثم أجرِ Polish يدويًا.",
      },
      {
        id: "troubleshooting-25",
        title: "Animation Retargeting Errors",
        note: "تظهر اختلافات في الحركة عند نقل Animation من شخصية إلى أخرى. راجع توافق الـSkeletons والـBone Mapping والـRetargeting Settings، واضبط اختلافات النسب بين الشخصيات.",
      },
      {
        id: "troubleshooting-26",
        title: "Animation Loop Not Seamless",
        note: "تظهر قفزة عند نهاية دورة المشي أو الجري وبداية الدورة التالية. تأكد من تطابق وضعيات البداية والنهاية، ومواقع القدمين، والـRoot Transform.",
      },
      {
        id: "troubleshooting-27",
        title: "Root Motion Problems",
        note: "تتحرك الشخصية مسافة غير صحيحة أو تنحرف عن المسار المطلوب. راجع إعدادات Root Transform، وافصل حركة الجذر عن حركة الجسم عند الحاجة.",
      },
      {
        id: "troubleshooting-28",
        title: "Animation Performance Issues",
        note: "يصبح تشغيل المشهد بطيئًا بسبب كثرة المفاتيح أو المحاكاة أو العناصر المتحركة. راجع كثافة الـKeyframes، وخفّف الحسابات غير الضرورية، واستخدم مستويات التفاصيل المناسبة.",
      },
      {
        id: "troubleshooting-29",
        title: "Game Engine Animation Import Errors",
        note: "تظهر اختلافات بعد تصدير الحركة إلى Unreal Engine أو Unity. راجع إعدادات التصدير والـFrame Rate والـSkeleton وAnimation Clips، واختبر الحركة داخل المحرك نفسه.",
      },
      {
        id: "troubleshooting-30",
        title: "Animation Feedback and Revision Conflicts",
        note: "تتعارض ملاحظات المخرج أو الـAnimation Supervisor مع النسخة الحالية. اجمع الملاحظات حسب الأولوية، وحدد التغيير المطلوب في الـBlocking أو Timing أو Polish، واحتفظ بنسخ واضحة للمراجعات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة ThreeD Animation Artist
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Animation Brief",
          url: "https://www.studiobinder.com/blog/what-is-a-storyboard/",
          note: "يبدأ اليوم بمراجعة وصف اللقطة والـStoryboard والـAnimatic لفهم المطلوب من الشخصية، والفعل الأساسي، والمشاعر والتوقيت المتوقع.",
        },
        {
          id: "junior-day-2",
          title: "Study Motion References",
          url: "https://www.youtube.com/@AlanBeckerTutorials",
          note: "يجمع مراجع فيديو للحركة المطلوبة، ويدرس توزيع الوزن واتجاه الجسم وتوقيت الأطراف والتعبيرات قبل البدء في التحريك.",
        },
        {
          id: "junior-day-3",
          title: "Prepare the Animation Scene",
          url: "https://docs.blender.org/manual/en/latest/animation/index.html",
          note: "يفتح ملف المشهد ويتأكد من جاهزية الشخصية والـRig والكاميرا والـFrame Range، ويراجع إعدادات المشروع قبل العمل.",
        },
        {
          id: "junior-day-4",
          title: "Create Key Poses",
          url: "https://www.animationmentor.com/blog/12-principles-of-animation/",
          note: "يبدأ بوضع الـKey Poses الأساسية التي توضح الفعل والنية، مع الاهتمام بوضوح Silhouette وتوازن الشخصية.",
        },
        {
          id: "junior-day-5",
          title: "Build Blocking Animation",
          url: "https://www.youtube.com/@PierrickPicaut_P2DESIGN",
          note: "يربط الوضعيات الرئيسية في Blocking Pass، ويحدد توقيت الحركة والانتقالات الأساسية دون الانشغال بالتفاصيل الصغيرة.",
        },
        {
          id: "junior-day-6",
          title: "Refine Timing and Spacing",
          url: "https://docs.blender.org/manual/en/latest/editors/graph_editor/index.html",
          note: "يراجع توقيت الحركة والمسافات بين الوضعيات، ويضبط الـGraph Editor لجعل التسارع والتباطؤ متوافقين مع طبيعة الفعل.",
        },
        {
          id: "junior-day-7",
          title: "Work on Body Mechanics",
          url: "https://www.animationmentor.com/blog/",
          note: "يحسّن حركة الجسم ومركز الثقل وتوزيع الوزن، ويتأكد من أن الحركة تبدو مقنعة أثناء المشي أو الرفع أو الدفع أو القفز.",
        },
        {
          id: "junior-day-8",
          title: "Animate Secondary Motion",
          url: "https://www.animationmentor.com/blog/12-principles-of-animation/",
          note: "يضيف الحركات الثانوية مثل حركة الرأس واليدين والشعر والملابس، مع مراعاة Follow Through وOverlapping Action.",
        },
        {
          id: "junior-day-9",
          title: "Polish Character Poses",
          url: "https://www.youtube.com/@The11SecondClub",
          note: "يراجع وضعيات الشخصية ويحسّن زوايا الأطراف والكتفين والحوض، ويعالج المشكلات التي تؤثر على وضوح الحركة.",
        },
        {
          id: "junior-day-10",
          title: "Work on Facial Animation",
          url: "https://docs.blender.org/manual/en/latest/animation/shape_keys/index.html",
          note: "ينفذ تعديلات بسيطة على تعبيرات الوجه واتجاه النظر والرمش، وفقًا لمتطلبات اللقطة وتوجيهات الـLead Animator.",
        },
        {
          id: "junior-day-11",
          title: "Review Animation Feedback",
          url: "https://www.11secondclub.com/",
          note: "يعرض النسخة الحالية على الـSenior أو Animation Supervisor، ويسجل الملاحظات المتعلقة بالتوقيت والوضعيات والأداء.",
        },
        {
          id: "junior-day-12",
          title: "Fix Animation Issues",
          url: "https://docs.blender.org/manual/en/latest/animation/index.html",
          note: "يعالج الملاحظات الفنية مثل Foot Sliding أو Broken Arcs أو التداخلات، ويعيد اختبار اللقطة بعد التعديلات.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Animation Playblast",
          url: "https://docs.blender.org/manual/en/latest/render/workbench/index.html",
          note: "يصدر Playblast لمراجعة الحركة، ويتأكد من وضوح اللقطة والإطارات والكاميرا، ويرفق النسخة مع الملاحظات المطلوبة.",
        },
        {
          id: "junior-day-14",
          title: "Update and Submit Animation Shot",
          url: "https://www.autodesk.com/solutions/production-management",
          note: "يحفظ النسخة النهائية وفق نظام تسمية الملفات والإصدارات في الاستوديو، ويحدّث حالة المهمة ويسلم اللقطة للمراجعة التالية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted 3D Animation Research",
          description:
            "يستخدم 3D Animator أدوات الذكاء الاصطناعي للبحث عن مراجع الحركة وتحليل الأداء البشري وفهم Body Mechanics وAnimation Principles، واختيار أساليب التحريك والأدوات المناسبة للمشهد.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Character Motion References",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل وصف المشهد وتحديد نوع الحركة المطلوبة، مثل Walk Cycle أو Run أو Jump أو Combat أو Acting Performance. يطلب اقتراح مراجع مناسبة وتحديد مراحل الحركة والـKey Poses المتوقعة، ثم يقارنها بفيديوهات مرجعية حقيقية قبل اعتمادها.",
            },
            {
              id: "ai-research-2",
              title: "Analyze Human Movement and Body Mechanics",
              url: "https://www.deepmotion.com/animate-3d",
              note: "يستخدم DeepMotion Animate 3D لاستخراج حركة الجسم من فيديو مرجعي وفهم توزيع الوزن واتجاه الجذع وحركة الأطراف ومركز الثقل. يراجع الـMotion الناتج ويقارنه بالفيديو الأصلي لفهم الاختلافات التي تحتاج إلى تصحيح يدوي.",
            },
            {
              id: "ai-research-3",
              title: "Research Animation Techniques and Motion Styles",
              url: "https://cascadeur.com/",
              note: "يستخدم ChatGPT أو Claude للبحث عن أساليب التحريك المناسبة، مثل Realistic Animation وStylized Animation وCartoon Animation وAction Animation. يستكشف Cascadeur لفهم أدوات AI-Assisted Animation وAutoPosing وAutoPhysics، ويختار الأسلوب الذي يناسب طبيعة الشخصية والمشهد.",
            },
            {
              id: "ai-research-4",
              title: "Research Motion Capture Workflows",
              url: "https://www.rokoko.com/products/vision",
              note: "يستخدم Rokoko Vision وAutodesk Flow Studio للبحث عن طرق استخراج الحركة من فيديوهات الممثلين دون الحاجة بالضرورة إلى Motion Capture Suit. يقارن إمكانيات Body Tracking وRetargeting والتصدير إلى Blender وMaya، ويحدد الأداة المناسبة حسب نوع اللقطة وجودة الحركة المطلوبة.",
            },
            {
              id: "ai-research-5",
              title: "Research Character Animation Production Pipeline",
              url: "https://help.autodesk.com/view/MAYAUL/2026/ENU/",
              note: "يستخدم Claude أو ChatGPT لفهم مراحل إنتاج Animation Shot من Blocking إلى Spline وPolish ثم Playblast وFinal Render. يبحث عن طرق دمج Motion Capture مع Keyframe Animation، ويحدد المهام التي يمكن تسريعها بالـAI والمهام التي تحتاج إلى تدخل Animator.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted 3D Animation Analysis",
          description:
            "يستخدم Animator أدوات AI لتحليل الحركة والـKeyframes والـTiming والـSpacing والـBody Mechanics، واكتشاف المشكلات التي تؤثر على واقعية الحركة ووضوح الأداء.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Motion Capture Footage",
              url: "https://www.deepmotion.com/animate-3d",
              note: "يستخدم DeepMotion لتحليل فيديو الحركة واستخراج Body Motion وبيانات الحركة ثلاثية الأبعاد، ثم يراجع النتائج على الشخصية داخل Blender أو Maya. يحدد مشكلات مثل فقدان تتبع الأطراف أو تشوه وضعيات الجسم أو عدم دقة ملامسة القدم للأرض.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Character Poses and Body Mechanics",
              url: "https://cascadeur.com/",
              note: "يستخدم Cascadeur لتحليل وضعيات الشخصية ومركز الثقل ومسار الحركة، والاستفادة من AutoPosing وAutoPhysics في اقتراح وضعيات وحركة أكثر اتزانًا. يراجع الـAnimator النتيجة بصريًا ويعدلها بما يتناسب مع وزن الشخصية وطبيعة الفعل.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Animation Timing and Spacing",
              url: "https://docs.blender.org/manual/en/latest/editors/graph_editor/index.html",
              note: "يستخدم ChatGPT أو Claude لمساعدته في تفسير منحنيات الحركة ومراجعة Timing وSpacing وInterpolation، ويستعين بـBlender Graph Editor لفحص F-Curves والتسارع والتباطؤ. يحدد الإطارات التي تحتاج إلى تعديل ويختبر الحركة عند تشغيل اللقطة.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Animation Arcs and Foot Contact",
              url: "https://www.autodesk.com/products/flow-studio/overview",
              note: "يستخدم أدوات Motion Capture وRetargeting لتحليل مسارات حركة الأطراف واتصال القدم بالأرض، ويقارن الحركة المستخرجة بالفيديو الأصلي. يبحث عن مشكلات مثل Foot Sliding وBroken Arcs وGround Penetration وUnnatural Limb Movement ثم يحدد مواضع التصحيح.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Facial Performance and Lip Sync",
              url: "https://www.autodesk.com/products/maya/overview",
              note: "يستخدم AI Assistants لتحليل الحوار وتوقيت الكلمات والانفعالات المطلوبة، ويستعين بأدوات Facial Animation وAudio-Driven Animation المتاحة في Pipeline المشروع لمراجعة تعبيرات الوجه وحركة الفم. يقارن الأداء بالصوت والمرجع الأصلي ويعدل الـFacial Controls يدويًا للوصول إلى تعبير مقنع.",
            },
          ],
        },

        production: {
          title: "AI-Assisted 3D Animation Production",
          description:
            "يستخدم 3D Animator أدوات الذكاء الاصطناعي لتسريع إنشاء الحركة وتطوير الـKeyframes واستخراج Motion Capture وتحسين أداء الشخصيات، مع الاحتفاظ بالتحكم الفني في اللقطة النهائية.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Character Motion from Video",
              url: "https://www.deepmotion.com/animate-3d",
              note: "يستخدم DeepMotion Animate 3D لرفع فيديو مرجعي واستخراج حركة الجسم وتحويلها إلى Animation يمكن تطبيقها على شخصية 3D. يراجع Skeleton Tracking وFoot Locking وMotion Smoothing ثم يصدر الحركة بصيغ مثل FBX أو BVH أو GLB لاستكمال العمل داخل Blender أو Maya.",
            },
            {
              id: "ai-production-2",
              title: "Generate AI Motion Capture from Live Action",
              url: "https://www.autodesk.com/products/flow-studio/overview",
              note: "يستخدم Autodesk Flow Studio لاستخراج حركة الممثل من فيديو Live Action باستخدام Markerless AI Motion Capture، ثم يطبق الحركة على شخصية CG. يستطيع أيضًا استخدام Live AI Mocap لمعاينة حركة الشخصية أثناء الأداء أمام الكاميرا، ثم يصدر النتائج إلى Blender أو Maya أو Unreal لاستكمال التعديل.",
            },
            {
              id: "ai-production-3",
              title: "Generate Character Animation with Text Prompts",
              url: "https://www.autodesk.com/products/flow-studio/overview",
              note: "يستخدم Text to Animation داخل Autodesk Flow Studio لإنشاء حركة من وصف نصي، مثل Character Walking أو Running أو Performing a Gesture. يختار النتيجة المناسبة ويطبقها على الشخصية ثم يراجع Timing وPoses وMotion Transitions، ويصدر الحركة لاستكمال الـPolish في برنامج 3D.",
            },
            {
              id: "ai-production-4",
              title: "Refine Keyframes with AI-Assisted Animation",
              url: "https://cascadeur.com/",
              note: "يستخدم Cascadeur لتطوير الـKeyframes وتحسين وضعيات الشخصية باستخدام AutoPosing وAutoPhysics، ومراجعة توزيع الوزن ومسارات الحركة أثناء القفز أو السقوط أو القتال. يحتفظ بالتحكم في الـKey Poses ويعدل اقتراحات البرنامج حتى لا تفقد الحركة أسلوبها الفني.",
            },
            {
              id: "ai-production-5",
              title: "Retarget Motion to 3D Characters",
              url: "https://www.rokoko.com/products/vision",
              note: "يستخدم Rokoko Vision أو DeepMotion لاستخراج حركة من فيديو ثم تطبيقها على Character Rig مختلف باستخدام Motion Retargeting. يراجع اختلاف نسب الشخصيات وطول الأطراف ومحاذاة Pelvis وFoot Contact ويصحح الـAnimation Curves بعد نقل الحركة.",
            },
            {
              id: "ai-production-6",
              title: "Generate Facial Animation and Lip Sync",
              url: "https://www.autodesk.com/products/maya/overview",
              note: "يستخدم أدوات AI المتاحة في Pipeline المشروع للمساعدة في استخراج Facial Performance أو مزامنة حركة الفم مع الحوار، ثم يراجع الـBlend Shapes وFacial Rig Controls والتعبيرات. يتأكد من أن تعبيرات الوجه تتوافق مع نبرة الصوت ومشاعر الشخصية ولا يعتمد على التوليد الآلي وحده.",
            },
            {
              id: "ai-production-7",
              title: "Polish and Prepare Final Animation Shots",
              url: "https://docs.blender.org/manual/en/latest/animation/index.html",
              note: "يستخدم ChatGPT أو Claude للمساعدة في إعداد Checklist لمراجعة اللقطة، ويستخدم Blender أو Maya لإصلاح Foot Sliding وJittering وPenetration ومشكلات الـInterpolation. يراجع الـPlayblast والـFrame Range والـCamera Composition قبل تسليم النسخة النهائية.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted 3D Animation Automation",
          description:
            "يستخدم Animator الذكاء الاصطناعي مع Scripts وأدوات الإنتاج لأتمتة المهام المتكررة مثل تجهيز المشاهد وإدارة ملفات الحركة ومراجعة اللقطات وتصدير Animation Assets.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Blender Animation Tasks",
              url: "https://docs.blender.org/api/current/",
              note: "يستخدم GitHub Copilot أو Claude Code لتوليد Python Scripts باستخدام Blender Python API لأتمتة إنشاء Keyframes وتجهيز الـTimeline وضبط Frame Range وتنظيم الـActions وتصدير Animation Files. يشغل Scripts داخل نسخة اختبار من المشهد ويتأكد من صحة النتائج قبل تطبيقها على ملفات الإنتاج.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Maya Animation Workflows",
              url: "https://help.autodesk.com/view/MAYAUL/2026/ENU/",
              note: "يستخدم Claude Code أو GitHub Copilot للمساعدة في كتابة Python وMaya Commands لأتمتة تجهيز Animation Scenes وتنظيم الـRig Controls وإدارة Keyframes وتصدير Playblasts. يختبر الأوامر على نسخة من المشروع ويتأكد من عدم التأثير على الـRig أو الـAnimation الحالي.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Motion Capture Processing",
              url: "https://www.rokoko.com/",
              note: "يستخدم Rokoko Studio مع أدوات الأتمتة المدعومة لتنظيم Motion Capture Sessions وتجهيز بيانات الحركة ومزامنة التسجيلات وتصدير الملفات إلى برامج التحريك. يستخدم AI Assistants لكتابة Scripts تساعد في إعادة تسمية الملفات وتجميع اللقطات وتنظيم الإصدارات.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Animation Review and Feedback",
              url: "https://syncsketch.com/",
              note: "يستخدم SyncSketch لمشاركة Playblasts واستقبال الملاحظات المرتبطة بإطارات محددة، ويمكنه الاستعانة بـAI Assistants لتلخيص الملاحظات وتحويلها إلى Tasks مثل تعديل Timing أو إصلاح Foot Sliding أو إعادة وضعية معينة. يراجع الملاحظات ويؤكد تنفيذ كل تعديل على اللقطة.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Animation Asset Export",
              url: "https://docs.blender.org/api/current/",
              note: "يستخدم Python Scripts بمساعدة Claude Code أو Copilot لأتمتة تصدير Animation Clips بصيغ FBX وGLB، وتنظيم أسماء الملفات والـFrame Ranges والـExport Settings. يختبر الملفات المصدرة داخل البرنامج المستهدف ويتأكد من سلامة الـSkeleton والـAnimation قبل تسليمها.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Animation Production Tracking",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط أدوات إدارة الإنتاج وملفات التسليم والتنبيهات، ويمكن إضافة AI API لتلخيص ملاحظات Animation Supervisor وتحويلها إلى مهام ومتابعة حالة كل Shot. يراجع الـAnimator حالة اللقطة والنسخة المعتمدة قبل الانتقال إلى المرحلة التالية.",
            },
          ],
        },

        appBuilder: {
          title: "AI 3D Animation and Character Builders",
          description:
            "يستخدم 3D Animator منصات AI لبناء الشخصيات وتجهيزها للتحريك وتوليد Motion Capture أو Animation من الفيديو والوصف النصي، ثم ينقل النتائج إلى برامج الإنتاج الاحترافية لإكمال العمل.",
          days: [
            {
              id: "ai-builder-1",
              title: "Create and Animate 3D Characters with Flow Studio",
              url: "https://www.autodesk.com/products/flow-studio/overview",
              note: "يستخدم Autodesk Flow Studio لإنشاء شخصيات وأصول 3D من Text أو Images باستخدام Wonder 3D، وتجهيز الشخصيات للـAnimation باستخدام AI Rigging، ثم توليد الحركة عبر AI Motion Capture أو Text to Animation. يراجع الـCharacter Geometry والـRig والـMotion ويصدر المشهد إلى Maya أو Blender أو Unreal لاستكمال التفاصيل.",
            },
            {
              id: "ai-builder-2",
              title: "Build Motion Capture Animations with DeepMotion",
              url: "https://www.deepmotion.com/animate-3d",
              note: "يستخدم DeepMotion Animate 3D لتحويل فيديوهات الأداء البشري إلى 3D Character Animation، مع إمكانية استخدام شخصيات مخصصة بصيغ FBX وGLB وVRM. يراجع تتبع الجسم واليدين والقدمين ويستخدم Rotoscope Pose Editor لتصحيح الحركة عند الحاجة، ثم يصدر النتيجة إلى برنامج التحريك.",
            },
            {
              id: "ai-builder-3",
              title: "Build Animations from Video with Rokoko Vision",
              url: "https://www.rokoko.com/products/vision",
              note: "يستخدم Rokoko Vision لتحويل فيديو مسجل بالكاميرا إلى Motion Capture Data دون الحاجة إلى Mocap Suit في الاستخدامات المدعومة. يجهز الفيديو ويستخرج الحركة ثم يراجعها داخل Rokoko Studio ويصدرها إلى Blender أو Maya أو Unreal، مع تعديل الأخطاء الناتجة عن زوايا التصوير أو حجب أجزاء الجسم.",
            },
            {
              id: "ai-builder-4",
              title: "Build Physics-Based Character Animation with Cascadeur",
              url: "https://cascadeur.com/",
              note: "يستخدم Cascadeur لإنشاء وتحسين Character Animation باستخدام أدوات AI-Assisted مثل AutoPosing وAutoPhysics، خصوصًا في مشاهد القفز والسقوط والحركة الأكشن. يحدد الـKey Poses ويستخدم الاقتراحات الفيزيائية لتحسين التوازن ومسارات الحركة، ثم يراجع النتيجة ويصدرها إلى برنامج الإنتاج.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "3D Animation AI Agent",
          description:
            "يستخدم 3D Animator Coding Agent متصلًا ببرامج التحريك وملفات المشروع لتنفيذ مهام تقنية متعددة الخطوات، مثل فحص المشاهد وكتابة Scripts وإدارة Keyframes وتجهيز عمليات التصدير. الـAgent يساعد في التنفيذ والأتمتة، بينما يظل القرار الفني النهائي للـAnimator.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Configure a 3D Animation Coding Agent",
              url: "https://docs.blender.org/api/current/",
              note: "يجهز Claude Code أو Cursor أو GitHub Copilot للعمل مع Blender Python API أو Maya Python وMEL، ويحدد ملفات المشروع والـScripts والأوامر المسموح بها. يختبر قدرة الـAgent على قراءة بيانات المشهد وإنشاء نسخة تجريبية دون تعديل ملفات الإنتاج الأصلية.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate 3D Scene Inspection",
              url: "https://docs.blender.org/api/current/",
              note: "يكلف الـAgent بفحص Scene Objects وArmatures وActions وAnimation Data وFrame Range داخل Blender باستخدام Python API. يطلب منه إعداد تقرير عن الشخصيات الموجودة والـRig Connections والـAnimation Clips والمشكلات التقنية المحتملة قبل بدء التحريك.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate Animation Script Development",
              url: "https://docs.blender.org/api/current/",
              note: "يكلف Claude Code أو Cursor بإنشاء Blender Python Scripts لتنفيذ مهام مثل إنشاء Keyframes وتحريك Objects وتنظيم Actions وإعداد Cameras وتكرار Animation Tasks. يشغل الـAgent الكود في بيئة اختبار ويعاين النتائج، بينما يراجع Animator جودة الحركة قبل اعتمادها.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate Animation Cleanup and Retargeting Tasks",
              url: "https://www.autodesk.com/products/flow-studio/overview",
              note: "يستخدم الـAgent للمساعدة في تجهيز ملفات Motion Capture وتنظيمها وتحويلها بين مراحل الـPipeline، ويمكنه كتابة Scripts لأتمتة خطوات Retargeting وAnimation Export في الأدوات التي توفر API أو أوامر قابلة للتنفيذ. يراجع Animator محاذاة الشخصية وFoot Contact والـSkeleton قبل اعتماد الحركة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate Animation Quality Checks",
              url: "https://docs.blender.org/api/current/",
              note: "يكلف الـAgent بتشغيل Scripts تفحص Frame Range وMissing Animation Data وObjects غير المستخدمة وأسماء الـActions وإعدادات التصدير. يمكنه تجهيز تقارير عن المشكلات التقنية، لكنه لا يستطيع اعتبار الحركة فنيًا جيدة دون مراجعة بصرية من Animator.",
            },
            {
              id: "ai-agent-single-6",
              title: "Review Agent-Generated Animation Changes",
              url: "https://docs.blender.org/manual/en/latest/animation/index.html",
              note: "يراجع Animator ملفات الـBlend أو Maya Scenes والـScripts التي أنشأها الـAgent، ويقارن الـKeyframes والـAnimation Curves بالنسخة السابقة. يشغل Playblast ويعتمد التعديلات الفنية بنفسه، ولا يسمح للـAgent باستبدال النسخة النهائية أو حذف ملفات الإنتاج دون موافقة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent 3D Animation Production Team",
          description:
            "يقسم مشروع التحريك إلى مجموعة Agents متخصصة؛ Research Agent يجمع المراجع، وAnalysis Agent يحلل الحركة والمشهد، وExecution Agent ينفذ المهام التقنية، وSupervisor Agent يراجع النتائج وينسق انتقال العمل. يمكن استخدام LangGraph لتنظيم الـWorkflow، مع اعتماد الـAnimator للقرارات الفنية والنسخة النهائية.",
          agents: {
            researchAgent: {
              title: "3D Animation Research Agent",
              description:
                "مسؤول عن جمع مراجع الحركة وتحليل متطلبات اللقطة والبحث عن أساليب التحريك والأدوات المناسبة وتجهيز المعلومات التي يحتاجها باقي الفريق.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collect Character Animation References",
                  url: "https://www.youtube.com/@The11SecondClub",
                  note: "يحلل وصف اللقطة ويجمع فيديوهات مرجعية مناسبة للحركة المطلوبة، مثل المشي أو الجري أو القفز أو الأداء التمثيلي. يستخدم AI لتصنيف المراجع وتلخيص الاختلافات في Timing وPoses وBody Mechanics، ثم يقدمها إلى Analysis Agent.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Motion Capture and Animation Tools",
                  url: "https://www.autodesk.com/products/flow-studio/overview",
                  note: "يقارن الأدوات المناسبة للمشهد مثل Flow Studio وDeepMotion وRokoko Vision وCascadeur، ويحدد إمكانيات كل أداة في Motion Capture وText to Animation وRetargeting وAnimation Refinement. يرفق المصادر الرسمية والقيود التقنية لكل اختيار.",
                },
                {
                  id: "multi-research-3",
                  title: "Prepare Animation Production References",
                  url: "https://www.animationmentor.com/blog/12-principles-of-animation/",
                  note: "يجمع المبادئ الفنية المناسبة للّقطة مثل Anticipation وSquash and Stretch وFollow Through وOverlapping Action وArcs. يجهز Reference Notes توضح كيف يمكن تطبيق المبادئ على الشخصية والحركة المطلوبة.",
                },
              ],
            },

            analysisAgent: {
              title: "3D Animation Analysis Agent",
              description:
                "مسؤول عن تحليل الـAnimation Brief والمراجع وملفات المشهد والـRig وتحديد مراحل التنفيذ والمشكلات الفنية التي تحتاج إلى معالجة.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Animation Brief and Shot Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحلل وصف اللقطة والحوار والـStoryboard والـAnimatic ويحولها إلى متطلبات تحريك واضحة، مثل عدد الشخصيات والفعل الرئيسي والتعبيرات والتوقيت والـCamera Requirements. يحدد المعلومات الناقصة ويرسلها إلى Animator المسؤول قبل التنفيذ.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Character Rig and Motion Data",
                  url: "https://docs.blender.org/api/current/",
                  note: "يفحص بيانات الشخصية والـArmature والـRig Controls والـAnimation Actions باستخدام Scripts مناسبة، ويحدد مشكلات مثل Missing Bones أو اختلاف Skeleton Structure أو عدم توافق Motion Capture مع نسب الشخصية. يقدم تقريرًا بالملفات والأجزاء التي تحتاج إلى معالجة.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Break Down Animation into Production Tasks",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يقسم اللقطة إلى مهام Blocking وTiming وBody Mechanics وSecondary Motion وFacial Animation وPolishing وPlayblast. يحدد ترتيب التنفيذ والاعتماديات بين المهام وشروط قبول كل مرحلة ويرسل خطة التنفيذ إلى Execution Agent.",
                },
              ],
            },

            executionAgent: {
              title: "3D Animation Execution Agent",
              description:
                "مسؤول عن تنفيذ المهام التقنية القابلة للأتمتة، مثل تجهيز المشاهد وكتابة Scripts وتنظيم Animation Data وتشغيل أدوات Motion Capture والتصدير.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Prepare 3D Animation Scenes",
                  url: "https://docs.blender.org/api/current/",
                  note: "يستخدم Blender Python API أو Maya Python لتنفيذ مهام تجهيز المشهد مثل تنظيم Collections وObjects وضبط Frame Range وتجهيز Cameras وAnimation Tracks. ينشئ نسخة عمل منفصلة ويحافظ على ملفات الـRig والأصول الأصلية دون تغيير غير مطلوب.",
                },
                {
                  id: "multi-execution-2",
                  title: "Generate and Process Motion Capture Data",
                  url: "https://www.deepmotion.com/animate-3d",
                  note: "يستخدم DeepMotion أو Flow Studio أو Rokoko لاستخراج الحركة من الفيديو وتجهيز ملفات Motion Capture، ثم ينظم بيانات التصدير ويطبق خطوات Retargeting المدعومة. يرسل النتائج إلى Animator لمراجعة Foot Contact وBody Mechanics ودقة الحركة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Automate Animation Scene Operations",
                  url: "https://docs.blender.org/api/current/",
                  note: "ينفذ Python Scripts لإنشاء أو تعديل Keyframes وتنظيم Actions وإعداد Playblast وتصدير Animation Clips، وفق المهام التي حددها Analysis Agent. يشغل العمليات على نسخة اختبار ويسجل الملفات التي تم تعديلها ونتائج التنفيذ.",
                },
                {
                  id: "multi-execution-4",
                  title: "Prepare Animation Deliverables",
                  url: "https://help.autodesk.com/view/MAYAUL/2026/ENU/",
                  note: "يجهز ملفات Animation Export وPlayblast وScene Versions وفق متطلبات المشروع، ويتأكد من أسماء الملفات والـFrame Range والـExport Formats. ينشئ تقريرًا يوضح الملفات الجاهزة والمشكلات التقنية التي تحتاج إلى مراجعة.",
                },
              ],
            },

            supervisorAgent: {
              title: "3D Animation Supervisor Agent",
              description:
                "مسؤول عن تنسيق Agents ومراجعة اكتمال المهام والنتائج التقنية ومقارنتها بمتطلبات اللقطة، وتجهيز النسخة النهائية لمراجعة الـAnimator أو Animation Supervisor.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Multi-Agent Animation Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المعلومات بين Research Agent وAnalysis Agent وExecution Agent، وتحديد ترتيب المراحل والمهام التي يمكن تنفيذها بالتوازي وشروط الانتقال بينها. يتابع حالة كل مرحلة ويعيد المهام غير المكتملة إلى الـAgent المسؤول.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Validate Animation Technical Requirements",
                  url: "https://docs.blender.org/api/current/",
                  note: "يراجع تقارير Execution Agent ويتأكد من وجود ملفات المشهد والـAnimation Data والـExports المطلوبة، ويفحص Frame Range وأسماء الملفات وإعدادات التصدير. يحدد أي نقص تقني قبل تسليم اللقطة للمراجعة.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review Animation Quality and Consistency",
                  url: "https://cascadeur.com/",
                  note: "يجمع Playblasts ونتائج Motion Analysis ويحدد المشكلات المحتملة مثل Foot Sliding وUnnatural Poses وBroken Arcs وTiming Inconsistency. يمكنه تقديم ملاحظات أولية، لكن الـAnimator أو Animation Supervisor هو من يحكم على جودة الأداء والأسلوب الفني.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final Animation Review",
                  url: "https://syncsketch.com/",
                  note: "يجمع النسخة النهائية من اللقطة وملاحظات المراجعة والملفات المصدرة وسجل التعديلات، ويجهزها للعرض على Animation Supervisor. يتأكد من إغلاق الملاحظات التقنية وتوضيح أي نقاط ما زالت تحتاج إلى قرار فني أو موافقة بشرية.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص ThreeD Animation Artist
     * ----------------------------------------------------- */

    skills: [
      "3D Character Animation",
      "Keyframe Animation",
      "Character Acting",
      "Body Mechanics",
      "Animation Principles",
      "Timing and Spacing",
      "Pose-to-Pose Animation",
      "Straight Ahead Animation",
      "Key Pose Development",
      "Blocking and Blocking Plus",
      "Animation Polish",
      "Walk Cycle Animation",
      "Run Cycle Animation",
      "Jump and Landing Animation",
      "Idle Animation",
      "Action Animation",
      "Facial Animation",
      "Facial Expressions",
      "Lip Sync Animation",
      "Eye Direction and Gaze Control",
      "Dialogue Animation",
      "Emotion and Performance Animation",
      "Gesture and Body Language",
      "Anticipation and Follow Through",
      "Overlapping Action",
      "Squash and Stretch",
      "Arcs and Motion Paths",
      "Weight Distribution and Balance",
      "IK/FK Animation",
      "Graph Editor Workflow",
      "Animation Curves Editing",
      "Animation Layers",
      "Motion Capture Cleanup",
      "Motion Retargeting",
      "Secondary Motion",
      "Creature Animation",
      "Quadruped Animation",
      "Object Interaction Animation",
      "Character Interaction Animation",
      "Animation for Games",
      "Animation for Film and Cinematics",
      "Real-Time Animation",
      "Animation State Transitions",
      "Root Motion",
      "Animation Looping",
      "Animation Continuity",
      "Shot Composition Awareness",
      "Camera and Staging Awareness",
      "Storyboard and Animatic Interpretation",
      "Animation Reference Analysis",
      "Acting and Movement Observation",
      "Animation Playblast Review",
      "Animation Quality Control",
      "Animation Feedback Implementation",
      "Autodesk Maya",
      "Blender",
      "3ds Max",
      "Cinema 4D",
      "Cascadeur",
      "Unreal Engine",
      "Unity",
      "Rokoko Studio",
      "Mixamo",
      "Motion Capture Tools",
      "Animation Pipeline Awareness",
      "Shot Management and Version Control",
      "Collaboration with Riggers",
      "Collaboration with Modeling and Technical Art Teams",
      "Communication with Animation Supervisors",
      "Problem Solving",
      "Attention to Detail",
      "Visual Storytelling",
      "Creative Thinking",
      "Time Management",
      "Adaptability to Production Feedback",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص ThreeD Animation Artist باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / التحريك ثلاثي الأبعاد",
      level: "المستوى المهني",
      title: "3D Animator",
      arabicTitle: "مُحرّك رسوم ثلاثية الأبعاد",
      intro:
        "متخصص في إنشاء الحركة والأداء للشخصيات والمجسمات ثلاثية الأبعاد، وتحويل الوضعيات الثابتة إلى حركات مقنعة ومعبرة باستخدام مبادئ التحريك والتوقيت وتوزيع الوزن والتفاعل مع البيئة.",
      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "يعمل 3D Animator على تحريك الشخصيات والمخلوقات والأجسام ثلاثية الأبعاد في الأفلام والألعاب والإعلانات والمشاهد السينمائية. يبدأ بفهم متطلبات اللقطة والمراجع الحركية، ثم بناء الوضعيات الأساسية Blocking، وضبط Timing وSpacing، وتحسين Body Mechanics وCharacter Acting، وصولًا إلى Animation Polish وتسليم اللقطات الجاهزة للإنتاج. قد يتخصص في Character Animation أو Creature Animation أو Game Animation أو Cinematic Animation أو Motion Capture Cleanup.",
      focus: "محاور العمل الأساسية",
      focusItems: [
        "تحريك الشخصيات والمخلوقات والأجسام ثلاثية الأبعاد.",
        "تطبيق مبادئ التحريك مثل Timing وSpacing وAnticipation وFollow Through.",
        "تطوير Body Mechanics وتوزيع الوزن والتوازن وواقعية الحركة.",
        "تنفيذ Character Acting وتعبيرات الوجه وLip Sync.",
        "استخدام Graph Editor وAnimation Layers لتحسين الحركة.",
        "تنظيف بيانات Motion Capture وتجهيز الحركات للألعاب والأفلام.",
        "التعاون مع Riggers وTechnical Artists والمخرجين وفريق الإنتاج.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "مسؤولية 3D Animator الأساسية هي صناعة الحركة والأداء، وليس بناء الهيكل العظمي أو أنظمة التحكم نفسها؛ فهذه مسؤولية Rigger. يتعاون المحرّك مع الـRigger لضمان أن الشخصية والـRig يسمحان بتنفيذ الحركة المطلوبة، كما يعمل مع المخرج أو Animation Supervisor لتحقيق الرؤية الفنية للمشهد.",
      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "قنوات ومجتمعات لمتابعة تقنيات التحريك، تحليل الحركة، ومشاهدة أعمال المحترفين.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل 3D Animator",
      dayIntro:
        "تختلف المهام اليومية حسب مرحلة الإنتاج، سواء كانت Blocking أو Refinement أو Polish أو مراجعة اللقطات وتسليمها.",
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
      crumb: "Creative & Design / 3D Animation",
      level: "Professional Level",
      title: "3D Animator",
      arabicTitle: "3D Animator",
      intro:
        "A specialist who creates movement and performance for 3D characters and objects, transforming static poses into convincing and expressive animation through timing, weight, motion principles, and interaction with the environment.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Overview",
      roleSummaryText:
        "A 3D Animator creates movement for 3D characters, creatures, and objects in films, games, advertisements, and cinematic sequences. The workflow starts with understanding shot requirements and motion references, then building key poses through blocking, refining timing and spacing, improving body mechanics and character acting, and completing animation polish before production delivery. Possible specializations include Character Animation, Creature Animation, Game Animation, Cinematic Animation, and Motion Capture Cleanup.",
      focus: "Core Areas of Work",
      focusItems: [
        "Animating 3D characters, creatures, and objects.",
        "Applying animation principles such as timing, spacing, anticipation, and follow through.",
        "Developing body mechanics, weight distribution, balance, and believable movement.",
        "Creating character acting, facial expressions, and lip sync.",
        "Using the Graph Editor and animation layers to refine movement.",
        "Cleaning motion capture data and preparing animations for games and films.",
        "Collaborating with riggers, technical artists, directors, and production teams.",
      ],
      organize: "Role Responsibilities",
      organizeText:
        "The primary responsibility of a 3D Animator is creating movement and performance, not building the skeleton or control systems themselves; those are the Rigger's responsibilities. The Animator collaborates with Riggers to ensure the character rig supports the required movement and works with directors or Animation Supervisors to achieve the intended artistic vision.",
      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Channels and communities for learning animation techniques, analyzing movement, and exploring professional work.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day as a 3D Animator",
      dayIntro:
        "Daily responsibilities vary by production stage, including blocking, refinement, polish, shot reviews, and delivery.",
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
      "[3D Animator] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-3d-animator",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[3D Animator] Failed to register profile.");
    return;
  }

  console.info("[3D Animator] Profile registered successfully.");
})();
