(() => {
  "use strict";

  /* =========================================================
   * 1. Rigger DATA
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
          title: "AntCGi",
          url: "https://www.youtube.com/@AntCGi",
          note: "مصدر متخصص في Character Rigging باستخدام Autodesk Maya، ويشرح بناء Skeletons وIK/FK Systems وControls وFacial Rigs وSkinning، مع تطبيقات عملية على شخصيات ثنائية ورباعية الأرجل.",
        },
        {
          id: "youtube-2",
          title: "CGDive",
          url: "https://www.youtube.com/@CGDive",
          note: "دروس متخصصة في Blender Rigging، تشمل Weight Painting وConstraints وIK/FK وFace Rigging وMechanical Rigging وبناء أنظمة تحكم قابلة للاستخدام في الإنتاج.",
        },
        {
          id: "youtube-3",
          title: "CG Cookie",
          url: "https://www.youtube.com/@cgcookie",
          note: "شروحات Blender Character Rigging، مع التركيز على فهم بنية الـRig وطريقة تصميم أنظمة التحكم بدل الاكتفاء بتطبيق خطوات جاهزة.",
        },
        {
          id: "youtube-4",
          title: "Joey Carlino",
          url: "https://www.youtube.com/@JoeyCarlino",
          note: "دروس عملية في Blender Rigging، تشمل Armatures وAutomatic Weights وIK وWeight Painting وFace Controls وتجهيز الشخصيات للتحريك.",
        },
        {
          id: "youtube-5",
          title: "Blender Studio",
          url: "https://www.youtube.com/@BlenderStudio",
          note: "محتوى إنتاجي يوضح استخدام Blender في بناء الشخصيات والـRigging ضمن مشاريع أنيميشن حقيقية، مع أمثلة على Skeletons وConstraints وDrivers.",
        },
        {
          id: "youtube-6",
          title: "Autodesk Maya Learning Channel",
          url: "https://www.youtube.com/@Autodesk",
          note: "مصدر لتعلم Maya ومتابعة تقنيات Character Setup وRigging وBifrost Modular Rigging والتحديثات المرتبطة بأدوات الإنتاج.",
        },
        {
          id: "youtube-7",
          title: "Dikko",
          url: "https://www.youtube.com/@Dikko",
          note: "شروحات متخصصة في Character Rigging وMaya، مع اهتمام ببناء أنظمة التحكم والتشوهات وتجهيز الشخصيات لعمليات Animation.",
        },
        {
          id: "youtube-8",
          title: "Royal Skies LLC",
          url: "https://www.youtube.com/@RoyalSkiesLLC",
          note: "محتوى تعليمي عن Character Animation وRigging وDeformation وIK/FK، يساعد على فهم العلاقة بين تصميم الـRig واحتياجات الـAnimator.",
        },
        {
          id: "youtube-9",
          title: "Level Pixel Level",
          url: "https://www.youtube.com/@LevelPixelLevel",
          note: "شروحات وأفكار متعلقة ببناء Rigs للشخصيات والأنظمة الإجرائية وتحسين Workflow الخاص بالـRigging.",
        },
        {
          id: "youtube-10",
          title: "Blender Rigging Fundamentals - Blender Studio",
          url: "https://studio.blender.org/training/rigging-fundamentals/",
          note: "تدريب متخصص يغطي إنشاء Skeleton وWeight Painting وConstraints وDrivers وتنظيم الـRig وإعداد أدوات تحكم سهلة الاستخدام.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "Blender",
          url: "https://www.facebook.com/Blender/",
          note: "متابعة أخبار Blender والمحتوى التعليمي والتحديثات المتعلقة بأدوات Armatures وRigging.",
        },
        {
          id: "facebook-2",
          title: "Autodesk",
          url: "https://www.facebook.com/Autodesk/",
          note: "متابعة أخبار Autodesk Maya وموارد التعلم والمستجدات المرتبطة بأدوات الإنتاج ثلاثي الأبعاد.",
        },
        {
          id: "facebook-3",
          title: "Rigging Dojo",
          url: "https://www.facebook.com/search/top?q=rigging%20dojo",
          note: "البحث عن محتوى ومناقشات متخصصة في Character Rigging وMaya وطرق تطوير أنظمة التحكم.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "Blender",
          url: "https://www.instagram.com/blender.official/",
          note: "متابعة أعمال Blender ومشاريع المجتمع والتحديثات الفنية.",
        },
        {
          id: "instagram-2",
          title: "Autodesk",
          url: "https://www.instagram.com/autodesk/",
          note: "متابعة المحتوى الإبداعي وأعمال الفنانين المستخدمين لأدوات Autodesk.",
        },
        {
          id: "instagram-3",
          title: "The Rookies",
          url: "https://www.instagram.com/therookiesco/",
          note: "استكشاف أعمال الفنانين والطلاب في مجالات Animation وVFX وCharacter Production، ومتابعة معايير عرض الأعمال الفنية.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "Blender",
          url: "https://www.tiktok.com/@blender",
          note: "مقاطع قصيرة عن Blender وأفكار وتقنيات العمل ثلاثي الأبعاد.",
        },
        {
          id: "tiktok-2",
          title: "Autodesk",
          url: "https://www.tiktok.com/@autodesk",
          note: "محتوى مختصر عن أدوات Autodesk ومشاريع التصميم والإنتاج الرقمي.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "Rigging Dojo",
          url: "https://www.riggingdojo.com/",
          note: "مجتمع ومصدر تعليمي متخصص في Character Rigging وMaya وPython وطرق بناء أنظمة Rig احترافية.",
        },
        {
          id: "community-2",
          title: "Blender Artists",
          url: "https://blenderartists.org/",
          note: "مجتمع لمستخدمي Blender لمشاركة أعمال Rigging وطلب المساعدة في مشكلات Armatures وWeight Painting وConstraints.",
        },
        {
          id: "community-3",
          title: "CGTalk",
          url: "https://forums.cgsociety.org/",
          note: "منتدى لمناقشة موضوعات Computer Graphics وCharacter Setup وAnimation وVFX وتبادل الخبرات الإنتاجية.",
        },
        {
          id: "community-4",
          title: "Polycount",
          url: "https://polycount.com/",
          note: "مجتمع متخصص في Game Art و3D Production، مفيد لفهم متطلبات تجهيز الشخصيات والأصول للألعاب والتعاون مع فرق Animation.",
        },
        {
          id: "community-5",
          title: "Autodesk AREA",
          url: "https://area.autodesk.com/",
          note: "مجتمع وموارد Autodesk للفنانين، يتضمن أعمالًا تعليمية وإنتاجية مرتبطة بـMaya وCharacter Animation.",
        },
        {
          id: "community-6",
          title: "The Rookies",
          url: "https://www.therookies.co/",
          note: "منصة لعرض أعمال الفنانين والتواصل مع مجتمع Animation وVFX و3D، ومتابعة مستوى المشاريع والـPortfolios.",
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
        title: "Autodesk Maya Rigging Documentation",
        url: "https://help.autodesk.com/view/MAYAUL/2026/ENU/",
        note: "المرجع الرسمي لتعلم أدوات Maya المستخدمة في Rigging، بما يشمل Joints وSkeletons وConstraints وSkinning وDeformers وCharacter Setup.",
      },
      {
        id: "knowledge-2",
        title: "Blender Armatures Documentation",
        url: "https://docs.blender.org/manual/en/latest/animation/armatures/index.html",
        note: "توثيق Armatures في Blender، ويشرح Bones وBone Hierarchy وPose Mode وBone Constraints وربط المجسمات بالهيكل العظمي.",
      },
      {
        id: "knowledge-3",
        title: "Blender Rigify Documentation",
        url: "https://docs.blender.org/manual/en/latest/addons/rigging/rigify/index.html",
        note: "دليل Rigify لإنشاء Character Rigs باستخدام Meta-Rigs وRig Generation، مع شرح أنظمة التحكم في الأطراف والجذع والأصابع والوجه.",
      },
      {
        id: "knowledge-4",
        title: "Blender Studio - Rigging Fundamentals",
        url: "https://studio.blender.org/training/rigging-fundamentals/",
        note: "تدريب عملي لفهم مراحل بناء Rig في Blender، بداية من Skeleton وWeight Painting وصولًا إلى Constraints وDrivers وتحسين سهولة استخدام أدوات التحكم.",
      },
      {
        id: "knowledge-5",
        title: "Blender Studio - Character Rigging",
        url: "https://studio.blender.org/training/blender-2-8-fundamentals/character-rigging/",
        note: "دروس تطبيقية عن Parenting وArmatures وIK وConstraints وVertex Groups وBone Layers، مناسبة لفهم أساسيات Character Rigging.",
      },
      {
        id: "knowledge-6",
        title: "Autodesk Bifrost Rigging Framework",
        url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-WhatsNew/files/GUID-39E7BED7-298B-48EF-AF8B-160CC865C890.htm",
        note: "مادة متخصصة في Modular Rigging باستخدام Bifrost داخل Maya، وتشرح بناء أنظمة Rig من وحدات قابلة لإعادة الاستخدام.",
      },
      {
        id: "knowledge-7",
        title: "antCGi - Rigging in Maya",
        url: "https://www.antcgi.com/rigging-in-maya",
        note: "مرجع تدريبي لبناء Character Rigs في Maya، يشمل Joint Fundamentals وConnections وConstraints وControl Creation وSet Driven Keys وUtility Nodes.",
      },
      {
        id: "knowledge-8",
        title: "Rigging Dojo",
        url: "https://www.riggingdojo.com/",
        note: "محتوى متخصص في تقنيات Rigging المتقدمة، وفهم بنية الأنظمة القابلة للتوسع وإنتاج Rigs تلبي احتياجات Animation Studios.",
      },
      {
        id: "knowledge-9",
        title: "CG Circuit - Introduction to Rigging",
        url: "https://www.cgcircuit.com/course/introduction-to-rigging",
        note: "دورة تطبيقية لبناء Full Body Character Rig في Maya، تتناول Skeleton Placement وSpine وNeck وArms وLegs وSkinning.",
      },
      {
        id: "knowledge-10",
        title: "The Art of Rigging - Learning Resources",
        url: "https://www.classcentral.com/subject/rigging",
        note: "صفحة تجمع دورات تعليمية في Rigging بمستويات مختلفة، تشمل Blender وMaya وIK/FK وWeight Painting وFacial Rigging.",
      },
      {
        id: "knowledge-11",
        title: "Rigging Fundamentals - CG Cookie",
        url: "https://www.youtube.com/watch?v=SooyhsGdN-o",
        note: "شرح لبناء Biped Character Rig في Blender، مع التركيز على فهم منطق تصميم الهيكل العظمي وأنظمة التحكم بدل حفظ الخطوات.",
      },
      {
        id: "knowledge-12",
        title: "Rigging for Beginners - Joey Carlino",
        url: "https://www.youtube.com/watch?v=m-Obo_nC3SM",
        note: "درس عملي في Blender يغطي Armatures وAutomatic Weights وBone Collections وIK وWeight Painting وFace Controls.",
      },
      {
        id: "knowledge-13",
        title: "Rig It Right! - Maya Animation Rigging Concepts",
        url: "https://www.amazon.com/s?k=Rig+It+Right+Maya+Animation+Rigging+Concepts",
        note: "كتاب تعليمي يشرح مفاهيم Character Rigging في Maya، مثل Joint Placement وIK/FK وConstraints وDeformers وSkinning وتصميم أدوات تحكم مناسبة للـAnimators.",
      },
      {
        id: "knowledge-14",
        title: "Autodesk Maya Bifrost Learning Resources",
        url: "https://help.autodesk.com/view/MAYAUL/2026/ENU/",
        note: "مرجع للتعرف على أدوات Bifrost والـProcedural Workflows التي يمكن الاستفادة منها في بناء أنظمة Rigging معيارية وقابلة للتطوير.",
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
          title: "Hand-Drawn Skeleton and Joint Diagrams",
          year: "قبل برامج 3D",
          url: "",
          note: "كان تخطيط هيكل الشخصية يتم يدويًا باستخدام رسومات تشريحية توضح أماكن العظام والمفاصل ونقاط اتصال الأطراف. كان ذلك أساسًا لتحديد Skeleton Structure قبل بناء الشخصية وتحريكها.",
        },
        {
          id: "before-2",
          title: "Stop-Motion Armature Construction",
          year: "1900s",
          url: "",
          note: "كانت الشخصيات المصنوعة من الصلصال أو المجسمات تحتوي على هياكل معدنية ومفاصل ميكانيكية تسمح بتحريك الأطراف وتثبيت الوضعيات. يُعد ذلك من الجذور العملية لفكرة الـCharacter Rigging.",
        },
        {
          id: "before-3",
          title: "Mechanical Puppet and Wire Rigging",
          year: "1920s",
          url: "",
          note: "استخدم الفنانون الأسلاك والمفاصل والآليات اليدوية للتحكم في حركة الدمى والشخصيات المصغرة، مع تصميم نقاط دوران تسمح بالحركة دون فقدان ثبات المجسم.",
        },
        {
          id: "before-4",
          title: "Traditional Character Turnaround Sheets",
          year: "1930s",
          url: "",
          note: "كانت تُرسم الشخصية من الأمام والجانب والخلف مع توضيح نسب الجسم ومواقع المفاصل. ساعدت هذه الرسومات فرق التحريك على الحفاظ على تناسق الشخصية عند بناء هيكلها.",
        },
        {
          id: "before-5",
          title: "Manual Weight and Deformation Planning",
          year: "قبل 3D Skinning Systems",
          url: "",
          note: "كان يتم التخطيط يدويًا لكيفية تحرك أجزاء الجسم حول المفاصل، وأين يجب أن ينثني الجلد أو يتغير شكل المجسم. هذه المبادئ أصبحت لاحقًا أساس Weight Painting وSkin Deformation.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Cinema 4D",
          year: 1990,
          url: "https://www.maxon.net/en/cinema-4d",
          note: "برنامج 3D يحتوي على Character Object وJoint Systems وWeighting وPose Morph، ويُستخدم في بناء وتحريك الشخصيات والمجسمات ثلاثية الأبعاد.",
        },
        {
          id: "tool-2",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "لغة برمجة مهمة لأتمتة مهام Rigging وبناء الأدوات المخصصة وإدارة المشاهد وتطوير Scripts داخل Maya وBlender.",
        },
        {
          id: "tool-3",
          title: "Autodesk 3ds Max",
          year: 1996,
          url: "https://www.autodesk.com/products/3ds-max/overview",
          note: "برنامج ثلاثي الأبعاد يحتوي على أدوات Character Rigging مثل Bones وSkin وCAT وBiped، ويُستخدم في بعض مجالات الألعاب والأنيميشن.",
        },
        {
          id: "tool-4",
          title: "Houdini",
          year: 1996,
          url: "https://www.sidefx.com/products/houdini/",
          note: "برنامج Procedural 3D يُستخدم لتطوير أنظمة Rigging إجرائية وأدوات تحكم متقدمة وأتمتة بعض مراحل Character Setup.",
        },
        {
          id: "tool-5",
          title: "Autodesk Maya",
          year: 1998,
          url: "https://www.autodesk.com/products/maya/overview",
          note: "من أشهر البرامج الاحترافية في Character Rigging، ويستخدم لإنشاء Joints وSkeletons وIK/FK Systems وConstraints وDeformers وFacial Rigs وSkinning.",
        },
        {
          id: "tool-6",
          title: "Blender",
          year: 1998,
          url: "https://www.blender.org/",
          note: "برنامج مجاني ومفتوح المصدر لإنشاء Character Rigs وArmatures وBone Constraints وDrivers وWeight Painting، مع أدوات متكاملة للـAnimation.",
        },
        {
          id: "tool-7",
          title: "Autodesk MotionBuilder",
          year: 2000,
          url: "https://www.autodesk.com/products/motionbuilder/overview",
          note: "برنامج متخصص في Character Animation وMotion Capture، يُستخدم في بعض خطوط الإنتاج لاختبار الشخصيات والـSkeletons والتعامل مع بيانات الحركة.",
        },
        {
          id: "tool-8",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات Scripts وأدوات Rigging المخصصة، ومتابعة التعديلات والتعاون مع Technical Artists وأعضاء الفريق.",
        },
        {
          id: "tool-9",
          title: "ShotGrid",
          year: 2006,
          url: "https://www.autodesk.com/products/flow-production-tracking/overview",
          note: "منصة لإدارة وتتبع مراحل الإنتاج الفني، وتنسيق المهام والمراجعات بين Rigging وModeling وAnimation وفرق الإنتاج.",
        },
        {
          id: "tool-10",
          title: "Advanced Skeleton",
          year: 2006,
          url: "https://www.animationstudios.com.au/advanced-skeleton",
          note: "أداة Rigging لـMaya تساعد على إنشاء Character Rigs متقدمة، مع أنظمة تحكم للشخصيات والوجه وتجهيزها لعمليات Animation.",
        },
        {
          id: "tool-11",
          title: "Rigify",
          year: 2010,
          url: "https://docs.blender.org/manual/en/latest/addons/rigging/rigify/index.html",
          note: "أداة Rigging ضمن منظومة Blender لتوليد Character Rigs من Meta-Rigs، وتوفير أنظمة تحكم جاهزة للأطراف والجذع والوجه.",
        },
        {
          id: "tool-12",
          title: "PureRef",
          year: 2012,
          url: "https://www.pureref.com/",
          note: "أداة لتنظيم المراجع البصرية والتشريحية ولقطات الحركة وتصميمات الشخصيات أثناء التخطيط لبناء الـRig.",
        },
        {
          id: "tool-13",
          title: "ngSkinTools",
          year: 2012,
          url: "https://www.ngskintools.com/",
          note: "أداة لتحسين Skin Weight Painting في Maya، وتوفر Layer-Based Weight Editing لتسهيل ضبط تشوهات الشخصية عند الحركة.",
        },
        {
          id: "tool-14",
          title: "mGear",
          year: 2013,
          url: "https://www.mgear-framework.com/",
          note: "Framework مفتوح المصدر لـMaya لبناء Modular Character Rigs، وتطوير أنظمة تحكم قابلة لإعادة الاستخدام داخل Production Pipelines.",
        },
        {
          id: "tool-15",
          title: "Unreal Engine Control Rig",
          year: 2019,
          url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/control-rig-in-unreal-engine",
          note: "نظام Rigging داخل Unreal Engine لبناء والتحكم في Character Rigs وتشغيلها وتعديلها داخل بيئة Real-Time.",
        },
        {
          id: "tool-16",
          title: "Rokoko Studio",
          year: 2019,
          url: "https://www.rokoko.com/products/studio",
          note: "برنامج لاستقبال ومعالجة Motion Capture Data، ويمكن استخدامه لاختبار Character Rigs ومراجعة جودة التشوهات والحركة.",
        },
        {
          id: "tool-17",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "محرر كود لتطوير Python Scripts وRigging Tools وأدوات الأتمتة، مع تنظيم الملفات وتصحيح الأخطاء وإدارة المشاريع البرمجية.",
        },
        {
          id: "tool-18",
          title: "Maya Python API",
          year: 1998,
          url: "https://help.autodesk.com/view/MAYAUL/2026/ENU/",
          note: "واجهات برمجية لتطوير أدوات Maya وأتمتة إنشاء Joints وControls وConstraints وإدارة Character Rigging Systems.",
        },
        {
          id: "tool-19",
          title: "Blender Python API",
          year: 1998,
          url: "https://docs.blender.org/api/current/",
          note: "واجهة Python لتطوير إضافات وأدوات مخصصة داخل Blender، وأتمتة إنشاء Armatures وConstraints وDrivers وإدارة بيانات الـRig.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد لتطوير Python Scripts وMaya Commands وBlender Operators، وشرح أخطاء الـRigging واقتراح حلول لمشكلات Constraints وSkinning. يجب اختبار الكود داخل البرنامج قبل استخدامه في Production.",
        },
        {
          id: "ai-2",
          title: "GitHub Copilot",
          year: 2022,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي داخل محررات الكود لإكمال Python Scripts وكتابة Functions وأدوات الأتمتة الخاصة بـMaya وBlender، مع مراجعة الكود واختباره قبل اعتماده.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "مساعد لتحليل Scripts طويلة، وتنظيم Rigging Tools، وشرح Maya Python API وBlender Python API، واقتراح تحسينات على الأدوات البرمجية.",
        },
        {
          id: "ai-4",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "مساعد للبحث التقني وفهم Documentation الخاصة ببرامج 3D، وكتابة وتفسير Python Scripts وتحديد أسباب بعض مشكلات الـRigging.",
        },
        {
          id: "ai-5",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "محرر برمجي مدعوم بالذكاء الاصطناعي يساعد على تطوير مشاريع Rigging Tools، وفهم ملفات Scripts متعددة، وإجراء تعديلات مترابطة على أدوات Maya وBlender.",
        },
        {
          id: "ai-6",
          title: "Rokoko Vision",
          year: 2023,
          url: "https://www.rokoko.com/products/vision",
          note: "أداة AI Motion Capture تستخرج بيانات حركة الجسم من الفيديو، ويمكن الاستفادة منها لاختبار Character Rigs ومراجعة استجابة المفاصل والـDeformations للحركة.",
        },
        {
          id: "ai-7",
          title: "DeepMotion",
          year: 2019,
          url: "https://www.deepmotion.com/",
          note: "منصة AI Motion Capture تحول مقاطع الفيديو إلى بيانات حركة ثلاثية الأبعاد، ويمكن استخدامها لتجربة الـSkeletons واختبار جودة الـRig بعد ربط الحركة بالشخصية.",
        },
        {
          id: "ai-8",
          title: "Move AI",
          year: 2021,
          url: "https://www.move.ai/",
          note: "تقنية Motion Capture تعتمد على الذكاء الاصطناعي لاستخراج حركة الجسم من الفيديو وتحويلها إلى بيانات يمكن استخدامها في Animation Pipelines واختبار الشخصيات المجهزة بالـRig.",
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
        title: "Create a Basic Biped Skeleton",
        note: "أنشئ Skeleton لشخصية بشرية باستخدام Joints، مع ضبط أماكن المفاصل ونسب العظام والـHierarchy، والتأكد من توافق الهيكل مع Anatomy الشخصية قبل إضافة أنظمة التحكم.",
      },
      {
        id: "practice-2",
        title: "Build a Full Body Character Rig",
        note: "أنشئ Rig متكاملًا لشخصية بشرية يشمل Spine وNeck وHead وArms وLegs وHands، مع تنظيم مجموعات التحكم وتجهيز الشخصية للتحريك.",
      },
      {
        id: "practice-3",
        title: "Create an IK Arm System",
        note: "أنشئ نظام Inverse Kinematics للذراع يسمح بتحريك اليد مع الحفاظ على اتصال الكتف والكوع والرسغ، واضبط Pole Vector للتحكم في اتجاه الكوع.",
      },
      {
        id: "practice-4",
        title: "Create an FK Arm System",
        note: "أنشئ Forward Kinematics للذراع باستخدام Controls مستقلة للكتف والكوع والرسغ، واختبر انتقال الحركة بين المفاصل مع الحفاظ على Hierarchy صحيحة.",
      },
      {
        id: "practice-5",
        title: "Build an IK/FK Switching System",
        note: "أنشئ نظامًا يسمح بالتبديل بين IK وFK للذراعين أو الساقين، مع الحفاظ على تطابق وضعية الطرف أثناء التبديل ومنع القفزات غير المرغوبة في الحركة.",
      },
      {
        id: "practice-6",
        title: "Create a Spine Rig",
        note: "صمّم نظام تحكم للعمود الفقري يسمح بالانحناء والالتواء والتحكم في الصدر والحوض، مع اختبار مرونة الحركة وتأثيرها على شكل الجسم.",
      },
      {
        id: "practice-7",
        title: "Build a Hand and Finger Rig",
        note: "أنشئ Joints وControls للأصابع والإبهام، وأضف أنظمة تحكم تسهّل تنفيذ الحركات الأساسية مثل القبض والفتح والإشارة، مع الحفاظ على حركة طبيعية للمفاصل.",
      },
      {
        id: "practice-8",
        title: "Create a Foot Roll System",
        note: "أنشئ نظام Foot Roll يسمح بتحريك القدم حول نقاط التحكم المناسبة مثل Heel وBall وToe، واختبر المشي والوقوف والالتفاف للتأكد من سلوك القدم.",
      },
      {
        id: "practice-9",
        title: "Build a Facial Rig",
        note: "أنشئ نظام تحكم للوجه باستخدام Joints أو Blend Shapes أو Combination Rig، مع إعداد Controls للحواجب والعينين والخدين والفم والفك.",
      },
      {
        id: "practice-10",
        title: "Create Eye Look-At Controls",
        note: "أنشئ نظامًا يسمح بتوجيه العينين نحو Target متحرك، مع ضبط اتجاه العينين وتناسق الحركة وإضافة Controls للتحكم في النظرات.",
      },
      {
        id: "practice-11",
        title: "Build a Jaw and Mouth Rig",
        note: "أنشئ نظامًا لتحريك الفك والشفتين وفتح الفم وإغلاقه، مع اختبار تأثير الحركة على شكل الوجه والتأكد من عدم حدوث تشوهات غير طبيعية.",
      },
      {
        id: "practice-12",
        title: "Create a Blend Shape Facial System",
        note: "أنشئ مجموعة Blend Shapes لتعبيرات الوجه مثل الابتسامة والغضب والدهشة وإغلاق العينين، ثم اربطها بـControls منظمة وسهلة الاستخدام.",
      },
      {
        id: "practice-13",
        title: "Practice Skin Weight Painting",
        note: "اربط الشخصية بالـSkeleton باستخدام Skinning، ثم اضبط Weights حول الكتفين والمرفقين والركبتين والوركين لتحسين تشوهات الجسم أثناء الحركة.",
      },
      {
        id: "practice-14",
        title: "Create a Corrective Shape System",
        note: "أنشئ Corrective Blend Shapes لمعالجة التشوهات التي تظهر في وضعيات معينة، مثل رفع الذراع أو ثني الركبة، واربطها بحالات الحركة المناسبة.",
      },
      {
        id: "practice-15",
        title: "Build a Quadruped Rig",
        note: "أنشئ Rig لحيوان رباعي الأرجل يشمل العمود الفقري والأطراف والرقبة والرأس والذيل، مع مراعاة اختلاف تركيب المفاصل وطريقة الحركة عن الشخصية البشرية.",
      },
      {
        id: "practice-16",
        title: "Create a Tail Rig",
        note: "أنشئ نظامًا لتحريك ذيل شخصية أو كائن باستخدام Joints وSpline IK أو أنظمة تحكم مناسبة، مع اختبار الانحناء والالتواء والحركة المتتابعة.",
      },
      {
        id: "practice-17",
        title: "Build a Wing Rig",
        note: "صمّم نظام تحكم للأجنحة يشمل المفاصل الرئيسية والأجزاء المتحركة، واختبر فتح الجناح وطيّه والحركة أثناء الطيران مع الحفاظ على الشكل العام.",
      },
      {
        id: "practice-18",
        title: "Create a Mechanical Rig",
        note: "أنشئ Rig لعنصر ميكانيكي مثل روبوت أو ذراع صناعية أو آلة، مع ضبط العلاقات بين الأجزاء والـConstraints بحيث تكون الحركة منطقية ومتوافقة مع التصميم.",
      },
      {
        id: "practice-19",
        title: "Build a Stretch and Squash System",
        note: "أنشئ نظام Stretch and Squash يسمح بتمدد وانضغاط أجزاء الشخصية بشكل فني، مع الحفاظ على حجم المجسم أو التحكم في تغيره حسب احتياجات الأنيميشن.",
      },
      {
        id: "practice-20",
        title: "Create a Spline IK Rig",
        note: "استخدم Spline IK لإنشاء نظام تحكم في أجزاء مرنة مثل الرقبة أو الذيل أو العمود الفقري، مع ضبط الـCurve Controls وطريقة توزيع الحركة على المفاصل.",
      },
      {
        id: "practice-21",
        title: "Build a Space Switching System",
        note: "أنشئ نظام Space Switching يسمح بتغيير مرجع التحكم بين World وBody وHead أو Hand، مع الحفاظ على موضع العنصر أثناء الانتقال بين المساحات.",
      },
      {
        id: "practice-22",
        title: "Create a Reverse Foot Rig",
        note: "أنشئ Reverse Foot System للتحكم في حركة القدم والكعب ومقدمة القدم، واختبره مع حركات المشي والجري والوقوف على أطراف الأصابع.",
      },
      {
        id: "practice-23",
        title: "Build a Deformation Test Scene",
        note: "أنشئ مشهد اختبار يحتوي على مجموعة من الوضعيات الصعبة مثل رفع الذراع وثني الركبة والالتواء والانحناء، واستخدمه لتقييم جودة الـSkinning والـDeformation.",
      },
      {
        id: "practice-24",
        title: "Create Animator-Friendly Controls",
        note: "صمّم Controls واضحة بأشكال وألوان وتسميات منظمة، واضبط Channel Attributes وLocking وVisibility بحيث يستطيع الـAnimator استخدام الـRig دون التعامل مع عناصر تقنية غير ضرورية.",
      },
      {
        id: "practice-25",
        title: "Build a Modular Rigging System",
        note: "أنشئ نظام Rig مقسمًا إلى Modules مستقلة مثل Spine وArms وLegs وFace، مع إمكانية إعادة استخدام الأجزاء وتعديلها حسب احتياجات الشخصيات المختلفة.",
      },
      {
        id: "practice-26",
        title: "Automate Rigging Tasks with Python",
        note: "اكتب Python Script لأتمتة مهام متكررة مثل إنشاء Joints أو Controls أو Constraints أو تسمية العناصر، مع إضافة Validation للتأكد من صحة النتائج.",
      },
      {
        id: "practice-27",
        title: "Create a Rigging UI Tool",
        note: "طوّر واجهة بسيطة داخل Maya أو Blender لتسهيل إنشاء Controls أو تنفيذ عمليات Skinning أو إدارة إعدادات الـRig، مع تنظيم الخيارات ورسائل الأخطاء.",
      },
      {
        id: "practice-28",
        title: "Prepare a Character Rig for Game Engine",
        note: "جهّز Character Rig للتصدير إلى Unreal Engine أو Unity، مع مراجعة Skeleton Hierarchy وNaming وRoot Bone وDeformation وتوافق نظام الحركة مع المحرك.",
      },
      {
        id: "practice-29",
        title: "Create a Rigging Quality Checklist",
        note: "أنشئ قائمة مراجعة تشمل اختبار جميع Controls وIK/FK Switching وSkin Weights وDeformations وNaming وPerformance وExport، واستخدمها قبل تسليم أي Rig.",
      },
      {
        id: "practice-30",
        title: "Complete a Production-Ready Character Rig",
        note: "نفّذ مشروع Rigging متكامل لشخصية من استلام Model جاهز إلى بناء Skeleton وControls وSkinning وFacial Rig، ثم اختبره بحركات واقعية وجهّز ملف التسليم والوثائق.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "The Character Jumps When Switching Between IK and FK",
        note: "راجع مطابقة وضعيات IK وFK قبل التبديل، وتأكد من أن الـSwitch Logic ينقل القيم المناسبة بين النظامين. افحص Constraints وOffsets وSpace Settings لمنع تغير موضع الطرف فجأة.",
      },
      {
        id: "troubleshooting-2",
        title: "The Elbow or Knee Bends in the Wrong Direction",
        note: "راجع Joint Orientation وPole Vector Position وIK Solver Settings، وتأكد من وضع الـPole Vector في الاتجاه الصحيح بالنسبة للطرف. اختبر الحركة في عدة وضعيات قبل اعتماد النظام.",
      },
      {
        id: "troubleshooting-3",
        title: "The Character Mesh Deforms Incorrectly",
        note: "افحص Skin Weights وJoint Placement وInfluence Distribution، وحدد المفصل الذي يسبب التشوه. استخدم Weight Painting وCorrective Shapes عند الحاجة لمعالجة مناطق التشوه.",
      },
      {
        id: "troubleshooting-4",
        title: "The Shoulder Collapses During Arm Movement",
        note: "راجع توزيع الـWeights حول الكتف والترقوة والصدر، واختبر حركات رفع الذراع والدوران. قد تحتاج إلى تحسين Joint Placement أو إضافة Corrective Deformations.",
      },
      {
        id: "troubleshooting-5",
        title: "The Elbow or Knee Collapses When Bent",
        note: "راجع توزيع المفاصل والـTopology وSkin Weights حول منطقة المفصل، ثم اختبر زوايا ثني مختلفة. استخدم Corrective Blend Shapes أو Additional Joints إذا كانت طبيعة التشوه تتطلب ذلك.",
      },
      {
        id: "troubleshooting-6",
        title: "The Wrist or Ankle Twists Unnaturally",
        note: "افحص Joint Orientation وTwist Distribution وSkin Weights، وتأكد من توزيع الدوران على المفاصل المناسبة بدل تركيزه على نقطة واحدة.",
      },
      {
        id: "troubleshooting-7",
        title: "The Spine Rig Feels Too Stiff",
        note: "راجع عدد المفاصل وطريقة توزيع الانحناء والـConstraints، وتأكد من أن Controls تسمح بالتحكم في الصدر والحوض والعمود الفقري بصورة مستقلة ومتناسقة.",
      },
      {
        id: "troubleshooting-8",
        title: "The Character Slides During Foot Contact",
        note: "راجع Foot Controls وGround Contact وFoot Roll وIK Target، وتأكد من ثبات القدم أثناء مرحلة الارتكاز في دورة المشي أو الجري.",
      },
      {
        id: "troubleshooting-9",
        title: "The Feet Penetrate the Ground",
        note: "افحص موضع Foot Controls وIK Handles وGround Alignment، وتأكد من أن الـRig يسمح بتثبيت القدم على مستوى الأرض دون التأثير غير المرغوب فيه على بقية الجسم.",
      },
      {
        id: "troubleshooting-10",
        title: "The Finger Controls Are Difficult to Use",
        note: "راجع تنظيم Controls وتسمياتها وحدود الحركة، واستخدم Attributes أو Custom Controls لتجميع الحركات المتكررة مثل Finger Curl وSpread وThumb Rotation.",
      },
      {
        id: "troubleshooting-11",
        title: "Facial Expressions Look Unnatural",
        note: "راجع توزيع Facial Controls وBlend Shapes والتشوهات حول العينين والفم والخدين. اختبر التعبيرات بشكل منفصل ثم اجمعها للتأكد من عدم حدوث تداخلات غير مرغوبة.",
      },
      {
        id: "troubleshooting-12",
        title: "The Eyes Do Not Follow the Target Correctly",
        note: "افحص Aim Constraints وTarget Position وEye Joint Orientation، وتأكد من توافق محاور العينين مع اتجاه النظر المطلوب.",
      },
      {
        id: "troubleshooting-13",
        title: "The Jaw and Mouth Controls Interfere with Each Other",
        note: "راجع علاقات التحكم بين الفك والشفتين وBlend Shapes، وافصل الحركات المستقلة عن المشتركة. اختبر فتح الفم والكلام والابتسام للتأكد من عدم تداخل الأنظمة.",
      },
      {
        id: "troubleshooting-14",
        title: "The Skin Weights Are Uneven or Noisy",
        note: "استخدم Weight Normalization وSmooth وPrune حسب الحاجة، وافحص توزيع الـInfluences على كل Vertex. تأكد من عدم وجود أوزان صغيرة أو غير مقصودة تؤثر على الحركة.",
      },
      {
        id: "troubleshooting-15",
        title: "The Mesh Moves with the Wrong Joint",
        note: "راجع Skin Cluster أو Armature Modifier وVertex Groups وInfluence Connections، وتأكد من ارتباط كل جزء بالمفاصل الصحيحة ومن عدم وجود تأثيرات متبقية من Bind سابق.",
      },
      {
        id: "troubleshooting-16",
        title: "The Rig Has Double Transformations",
        note: "افحص Parent Hierarchy وConstraints وSkinning Connections، وتأكد من عدم تطبيق التحويل نفسه مرتين على المجسم أو التحكم.",
      },
      {
        id: "troubleshooting-17",
        title: "Controls Do Not Follow the Character Correctly",
        note: "راجع Parent Constraints وSpace Switching وOffset Groups، وتأكد من أن كل Control مرتبط بالمرجع الصحيح دون إنشاء Dependency غير مقصودة.",
      },
      {
        id: "troubleshooting-18",
        title: "The Rig Has Broken or Circular Connections",
        note: "افحص Dependency Graph وNode Connections وConstraints، وحدد العلاقات الدائرية أو غير الصحيحة. أعد تنظيم Hierarchy وفصل عناصر التحكم عن العناصر التي تتأثر بها.",
      },
      {
        id: "troubleshooting-19",
        title: "The Rig Becomes Slow During Animation",
        note: "راجع عدد Constraints وExpressions وDeformers وNodes، وحدد العمليات الأكثر استهلاكًا للأداء. قلل الحسابات المتكررة واستخدم أنظمة أكثر كفاءة دون التأثير على جودة الحركة.",
      },
      {
        id: "troubleshooting-20",
        title: "The Rig Breaks After Renaming or Reorganizing Nodes",
        note: "افحص References وExpressions وScripts والـConnections المعتمدة على أسماء العناصر، واستخدم Naming Conventions ثابتة وNode References أكثر موثوقية عند بناء الأدوات.",
      },
      {
        id: "troubleshooting-21",
        title: "The Character Does Not Preserve Its Pose After Export",
        note: "راجع Export Settings وJoint Hierarchy وBake Animation وRoot Motion وTransform Settings، ثم اختبر الملف داخل المحرك المستهدف وليس داخل برنامج الـ3D فقط.",
      },
      {
        id: "troubleshooting-22",
        title: "The Root Motion Behaves Incorrectly",
        note: "افحص Root Bone وWorld Space وLocal Space وAnimation Curves، وتأكد من الفصل الصحيح بين حركة الشخصية داخل المشهد وحركة الجسم بالنسبة إلى الهيكل.",
      },
      {
        id: "troubleshooting-23",
        title: "The Quadruped Rig Does Not Move Naturally",
        note: "راجع توزيع المفاصل ونسب الأطراف وSpine Flexibility وFoot Placement، وقارن الحركة بمراجع تشريحية وحركية للحيوان بدل تطبيق نظام Biped دون تعديلات.",
      },
      {
        id: "troubleshooting-24",
        title: "The Tail or Spine Has Unwanted Twisting",
        note: "راجع Joint Orientations وSpline Curve وTwist Controls وInterpolation Settings، وتأكد من توزيع الدوران على طول السلسلة بصورة تدريجية.",
      },
      {
        id: "troubleshooting-25",
        title: "The Mechanical Rig Has Incorrect Movement",
        note: "افحص Pivot Positions وParenting وConstraints وRotation Axes، وتأكد من أن العلاقات الميكانيكية بين الأجزاء تتوافق مع طريقة عمل العنصر الحقيقي أو التصميم المطلوب.",
      },
      {
        id: "troubleshooting-26",
        title: "The Stretch System Changes the Character's Volume",
        note: "راجع Scale Compensation وVolume Preservation وStretch Ratios، واضبط طريقة تعويض الحجم أثناء التمدد والانضغاط بما يناسب الأسلوب الفني.",
      },
      {
        id: "troubleshooting-27",
        title: "The Rig Controls Are Visually Cluttered",
        note: "نظّم Control Shapes وColors وDisplay Layers وVisibility، وافصل المجموعات حسب أجزاء الجسم. اجعل عناصر التحكم الأساسية واضحة وأخفِ العناصر التقنية غير الضرورية.",
      },
      {
        id: "troubleshooting-28",
        title: "Python Rigging Scripts Fail on Different Characters",
        note: "راجع الافتراضات الثابتة في الكود مثل أسماء الـNodes وترتيب المفاصل ومواقعها، وأضف Validation وError Handling وConfigurable Parameters لتعمل الأدوات مع نماذج مختلفة.",
      },
      {
        id: "troubleshooting-29",
        title: "The Animator Cannot Use the Rig Efficiently",
        note: "راجع سهولة الوصول إلى Controls وNaming وChannel Settings وAnimation Spaces، واجمع ملاحظات الـAnimator حول الاستخدام الفعلي ثم حسّن واجهة التحكم دون تعقيد النظام.",
      },
      {
        id: "troubleshooting-30",
        title: "The Rig Passes Technical Checks but Fails in Production",
        note: "اختبر الـRig باستخدام Animation Scenarios حقيقية تشمل المشي والجري والقفز والالتواء وتعبيرات الوجه، وراجع الأداء والتشوهات مع الـAnimator قبل اعتماد التسليم النهائي.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Rigger
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review the Character Model and Production Brief",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-DC29C982-D04F-4C20-9DBA-4BBB33E027EF.htm",
          note: "يبدأ اليوم بمراجعة ملف الشخصية والـBrief والمراجع، وفهم نوع الـRig المطلوب والـAnimation Requirements والقيود التقنية، ثم التأكد من حالة الـModel قبل بدء العمل.",
        },
        {
          id: "junior-day-2",
          title: "Prepare the Character Mesh",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/structure.html",
          note: "يفحص الـMesh ويتأكد من نظافة الـTopology والـNaming والـScale والـTransformations، ويعالج المشكلات التي قد تؤثر على Skinning أو Deformation.",
        },
        {
          id: "junior-day-3",
          title: "Create and Position Joints",
          url: "https://help.autodesk.com/cloudhelp/2024/ENU/Maya-CharacterAnimation/files/GUID-5A485049-D0BD-4BBB-BE08-C3D502F17483.htm",
          note: "ينشئ Skeleton مبدئيًا ويحدد مواقع Joints وفق Anatomy الشخصية، مع مراجعة اتجاه المفاصل والـHierarchy بالتنسيق مع Senior Rigger.",
        },
        {
          id: "junior-day-4",
          title: "Build Basic Rig Controls",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-EDBDA3DB-4715-40EF-9ADF-412F78BFF98E.htm",
          note: "ينشئ Controls أساسية للرأس والجذع والأطراف، ويربطها بالـSkeleton باستخدام Parenting وConstraints وفق الهيكل المعتمد.",
        },
        {
          id: "junior-day-5",
          title: "Set Up IK and FK Systems",
          url: "https://docs.blender.org/manual/en/latest/animation/constraints/tracking/ik_solver.html",
          note: "يساعد في إعداد أنظمة IK وFK للأطراف، ويختبر حركة اليدين والقدمين والمفاصل ويتأكد من استجابة Controls بصورة صحيحة.",
        },
        {
          id: "junior-day-6",
          title: "Apply Skinning to the Character",
          url: "https://help.autodesk.com/cloudhelp/2024/ENU/Maya-CharacterAnimation/files/GUID-35ECFBC1-A65B-46AF-9542-213BD304C632.htm",
          note: "يربط المجسم بالهيكل العظمي باستخدام Skin Cluster أو Armature، ويضبط الإعدادات الأولية للـInfluences وWeight Distribution.",
        },
        {
          id: "junior-day-7",
          title: "Refine Skin Weights",
          url: "https://docs.blender.org/manual/en/latest/sculpt_paint/weight_paint/index.html",
          note: "يراجع Weight Painting في مناطق الكتف والمرفق والورك والركبة والرسغ، ويعالج التشوهات الواضحة تحت إشراف Senior Rigger.",
        },
        {
          id: "junior-day-8",
          title: "Test Character Deformations",
          url: "https://docs.blender.org/manual/en/3.6/animation/drivers/workflow_examples.html",
          note: "يختبر مجموعة من الوضعيات الأساسية مثل رفع الذراع وثني الركبة والالتواء والانحناء، ويسجل المشكلات التي تحتاج إلى تحسين.",
        },
        {
          id: "junior-day-9",
          title: "Organize Rig Controls and Hierarchy",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Basics/files/GUID-8AE22982-B840-4E7B-A098-B4D15D01CCE4.htm",
          note: "ينظم أسماء العناصر ومجموعات التحكم والـOutliner وDisplay Layers، ويتأكد من سهولة الوصول إلى العناصر التي يحتاجها الـAnimator.",
        },
        {
          id: "junior-day-10",
          title: "Assist with Facial Rig Setup",
          url: "https://docs.blender.org/manual/en/latest/animation/shape_keys/index.html",
          note: "يساعد في تجهيز Facial Controls أو Blend Shapes أو Joints الخاصة بالوجه، ويراجع استجابة العينين والفك والفم وفق التصميم المطلوب.",
        },
        {
          id: "junior-day-11",
          title: "Run Basic Rig Tests",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-EDBDA3DB-4715-40EF-9ADF-412F78BFF98E.htm",
          note: "ينفذ اختبارات للحركة تشمل IK/FK Switching وFoot Roll وSpine Controls وHand Controls، ويتأكد من عدم وجود قفزات أو Connections غير صحيحة.",
        },
        {
          id: "junior-day-12",
          title: "Fix Assigned Rigging Issues",
          url: "https://help.autodesk.com/cloudhelp/2024/ENU/Maya-CharacterAnimation/files/GUID-35ECFBC1-A65B-46AF-9542-213BD304C632.htm",
          note: "يعالج المشكلات المسندة إليه مثل Weight Errors أو Control Misalignment أو Naming Issues، ويوثق ما تم إصلاحه وما يحتاج إلى مراجعة إضافية.",
        },
        {
          id: "junior-day-13",
          title: "Support Animation Team Feedback",
          url: "https://www.autodesk.com/learn/ondemand/collection/maya",
          note: "يستقبل ملاحظات الـAnimators حول سهولة استخدام الـRig أو جودة التشوهات، وينفذ التحسينات المتفق عليها بالتنسيق مع Senior Rigger.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Rig Files for Review and Handoff",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Basics/files/GUID-5D8A2E6B-5C1B-4A5A-9D7B-8B2A9F0F3C2A.htm",
          note: "ينظم ملفات المشروع والنسخ النهائية، ويجهز نسخة قابلة للمراجعة مع توضيح Controls المتاحة والمشكلات المعروفة وحالة الاختبارات.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Define Rigging Requirements",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-EDBDA3DB-4715-40EF-9ADF-412F78BFF98E.htm",
          note: "يراجع متطلبات الشخصية مع Lead Animator وArt Director وTechnical Director، ويحدد مستوى تعقيد الـRig وأنظمة التحكم والتشوهات المطلوبة حسب طبيعة الإنتاج.",
        },
        {
          id: "senior-day-2",
          title: "Design the Rig Architecture",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-5A485049-D0BD-4BBB-BE08-C3D502F17483.htm",
          note: "يحدد بنية Skeleton وControl Hierarchy وIK/FK Systems وDeformation Setup، ويختار طريقة البناء التي تحقق المرونة والأداء وسهولة الصيانة.",
        },
        {
          id: "senior-day-3",
          title: "Plan Rigging Modules and Reusable Systems",
          url: "https://mgear4.readthedocs.io/en/latest/",
          note: "يصمم Modular Rigging Architecture للأطراف والجذع والوجه، ويحدد الأجزاء التي يمكن إعادة استخدامها لتقليل وقت بناء الشخصيات المتشابهة.",
        },
        {
          id: "senior-day-4",
          title: "Build Advanced Character Controls",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-EDBDA3DB-4715-40EF-9ADF-412F78BFF98E.htm",
          note: "ينفذ أو يراجع أنظمة التحكم المتقدمة مثل Space Switching وReverse Foot وStretch Systems وAdvanced IK/FK، مع التأكد من استقرار العلاقات بين العناصر.",
        },
        {
          id: "senior-day-5",
          title: "Develop Advanced Deformation Systems",
          url: "https://docs.blender.org/manual/en/3.6/animation/drivers/workflow_examples.html",
          note: "يطور حلولًا للتشوهات الصعبة باستخدام Skinning وCorrective Blend Shapes وAdditional Joints وDeformers، مع اختبار النتائج في الوضعيات القصوى.",
        },
        {
          id: "senior-day-6",
          title: "Oversee Facial Rigging",
          url: "https://docs.blender.org/manual/en/latest/animation/shape_keys/index.html",
          note: "يراجع بنية Facial Rig ويحدد العلاقة بين Joints وBlend Shapes وControls، ويتأكد من قدرة النظام على تنفيذ التعبيرات المطلوبة دون تعارضات.",
        },
        {
          id: "senior-day-7",
          title: "Develop Specialized Character Rigs",
          url: "https://www.autodesk.com/learn/ondemand/collection/maya",
          note: "يتولى بناء أو الإشراف على Rigs متخصصة مثل Quadruped وCreature وMechanical Rigs، ويعدل أنظمة التحكم وفق التركيب التشريحي أو الميكانيكي لكل نموذج.",
        },
        {
          id: "senior-day-8",
          title: "Review Skinning and Deformation Quality",
          url: "https://help.autodesk.com/cloudhelp/2022/ENU/Maya-CharacterAnimation/files/GUID-CF2C698A-44BB-4CA0-BCB9-DB36500DA812.htm",
          note: "يراجع جودة Skin Weights وJoint Orientations وDeformation Behavior، ويحدد أولويات الإصلاح في المناطق التي تؤثر بشكل مباشر على أداء الشخصية.",
        },
        {
          id: "senior-day-9",
          title: "Collaborate with Animators on Rig Usability",
          url: "https://www.autodesk.com/learn/ondemand/collection/maya",
          note: "يجتمع مع الـAnimators لمراجعة تجربة استخدام الـRig، ويلاحظ طريقة تعاملهم مع Controls ويحدد التعديلات التي تجعل التحريك أسرع وأكثر دقة.",
        },
        {
          id: "senior-day-10",
          title: "Develop Python Rigging Tools",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
          note: "يكتب أو يراجع Scripts وأدوات Python لأتمتة إنشاء الـRig وإدارة العناصر وتنفيذ الفحوصات، مع التأكد من إمكانية استخدامها على شخصيات متعددة.",
        },
        {
          id: "senior-day-11",
          title: "Optimize Rig Performance",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Basics/files/GUID-8AE22982-B840-4E7B-A098-B4D15D01CCE4.htm",
          note: "يراجع عدد Nodes وConstraints وExpressions وDeformers، ويعالج اختناقات الأداء التي تؤثر على Playback أو تعامل الـAnimators مع المشهد.",
        },
        {
          id: "senior-day-12",
          title: "Maintain Rigging Pipeline Standards",
          url: "https://mgear4.readthedocs.io/en/latest/",
          note: "يضع أو يراجع Naming Conventions وRigging Templates وValidation Rules وFile Structures، لضمان اتساق الأصول وسهولة انتقالها بين مراحل الإنتاج.",
        },
        {
          id: "senior-day-13",
          title: "Review Junior Riggers' Work",
          url: "https://www.autodesk.com/learn/ondemand/collection/maya",
          note: "يراجع أعمال أعضاء الفريق من حيث Skeleton Placement وControls وSkinning وDeformation، ويقدم ملاحظات تقنية واضحة تساعدهم على تحسين جودة التنفيذ.",
        },
        {
          id: "senior-day-14",
          title: "Coordinate with Technical Directors",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
          note: "يتعاون مع Technical Directors وPipeline Developers لحل مشكلات التوافق وتطوير أدوات الإنتاج وربط أنظمة Rigging ببقية مراحل العمل.",
        },
        {
          id: "senior-day-15",
          title: "Test Rigs Across Production Scenarios",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-EDBDA3DB-4715-40EF-9ADF-412F78BFF98E.htm",
          note: "يشرف على اختبار الشخصيات بحركات متنوعة تشمل المشي والجري والقفز والالتواء والتفاعل مع العناصر، ويتأكد من استقرار الـRig تحت ظروف التحريك الفعلية.",
        },
        {
          id: "senior-day-16",
          title: "Manage Rigging Revisions",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يرتب طلبات التعديل القادمة من Animation وModeling وProduction، ويحدد الأولويات وتأثير كل تعديل على الملفات والأنظمة المرتبطة.",
        },
        {
          id: "senior-day-17",
          title: "Approve Final Character Rigs",
          url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-6CAEA6C2-D4F9-422D-8E0F-522171B47C35.htm",
          note: "يتأكد من اجتياز الـRig للاختبارات الفنية واختبارات الاستخدام، ويراجع سهولة التحكم وجودة التشوهات والأداء قبل اعتماد التسليم.",
        },
        {
          id: "senior-day-18",
          title: "Plan Team Development and Future Improvements",
          url: "https://mgear4.readthedocs.io/en/latest/",
          note: "يحدد احتياجات الفريق من التدريب والأدوات، ويراجع فرص تحسين Modular Rigging وAutomation وRigging Pipeline لتقليل الوقت ورفع جودة الإنتاج.",
        },
      ],

      aiAssisted: {
        /* -----------------------------------------------------
         * AI-ASSISTED RESEARCH
         * --------------------------------------------------- */

        research: {
          title: "AI-Assisted Rigging Research",
          description:
            "استخدام AI لمساعدة Rigger في دراسة Anatomy وCharacter Topology وRigging Techniques والبحث عن حلول لمشكلات Skeleton وSkinning وDeformation، وتجميع المراجع الفنية قبل بناء الـRig.",
          days: [
            {
              id: "ai-research-1",
              title: "Researching Character Anatomy and Joint Placement",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لدراسة Anatomy الخاصة بالشخصية ومراجعة مراجع Human أو Creature Anatomy، وفهم أماكن المفاصل ومدى الحركة الطبيعي لكل جزء. يستفيد من AI في شرح العلاقات التشريحية واقتراح نقاط تحتاج إلى مراجعة، لكنه يعتمد على مراجع تشريحية موثوقة وخبرته في تحديد Joint Placement النهائي.",
            },
            {
              id: "ai-research-2",
              title: "Researching Rigging Techniques",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن حلول Rigging متقدمة مثل Ribbon Rigs وSpline IK وReverse Foot وSpace Switching وCorrective Deformers، ويطلب روابط للمراجع الفنية والدروس الرسمية. يقارن الحلول حسب نوع الشخصية ومتطلبات الإنتاج بدل تطبيق أي Technique لمجرد أنها شائعة.",
            },
            {
              id: "ai-research-3",
              title: "Analyzing Character Topology",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لمراجعة صور Wireframe وTopology الخاصة بالشخصية، ومناقشة أماكن Edge Loops والمناطق المتوقع تعرضها للانحناء والالتواء. يحدد المناطق التي تحتاج إلى فحص إضافي مثل الكتف والورك والمرفق، مع الرجوع إلى الـMesh الفعلي داخل Maya أو Blender لأن تحليل الصور وحده لا يثبت جودة الـTopology.",
            },
            {
              id: "ai-research-4",
              title: "Investigating Skinning and Deformation Problems",
              url: "https://www.perplexity.ai/",
              note: "يصف المشكلة التي تظهر أثناء Skinning أو Weight Painting إلى AI، مثل Shoulder Collapse أو Volume Loss أو Twisting Artifacts، ويبحث عن حلول مرتبطة بنوع الـDeformer والـSkeleton المستخدم. يراجع الحلول في وثائق Maya أو Blender قبل تطبيقها على الشخصية.",
            },
            {
              id: "ai-research-5",
              title: "Exploring Automated Rigging Solutions",
              url: "https://www.autodesk.com/products/flow-studio/overview",
              note: "يدرس أدوات Auto Rigging مثل Autodesk Flow Studio لفهم إمكانيات إنشاء Joints تلقائيًا وتجهيز الشخصيات للتحريك. يقارن نتائجها مع متطلبات المشروع، خصوصًا إذا كانت الشخصية Humanoid أو ذات Anatomy غير تقليدية، ويحدد متى يكون Auto Rig مناسبًا كبداية ومتى يحتاج إلى Rigging يدوي متخصص.",
            },
            {
              id: "ai-research-6",
              title: "Researching Rigging Pipeline Improvements",
              url: "https://mgear4.readthedocs.io/en/latest/",
              note: "يستخدم Claude أو ChatGPT لدراسة Modular Rigging وReusable Components وRigging Pipelines، ويبحث عن طرق تحسين بناء الشخصيات المتكررة باستخدام mGear وMaya Python. يحول نتائج البحث إلى أفكار قابلة للتجربة بدل اعتبار اقتراحات AI بديلًا عن اختبار الأدوات داخل Production Pipeline.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI-ASSISTED ANALYSIS
         * --------------------------------------------------- */

        analysis: {
          title: "AI-Assisted Rigging Analysis",
          description:
            "استخدام AI لمساعدة Rigger في تحليل بنية الـRig وجودة الـSkinning والـDeformation والـControls، واكتشاف المشكلات المحتملة وتفسير نتائج الاختبارات الفنية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyzing Skeleton Hierarchy",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستخدم Claude أو ChatGPT مع معلومات Skeleton Hierarchy وأسماء الـJoints والـParenting، لمراجعة تنظيم الهيكل واكتشاف احتمالات وجود عناصر مكررة أو Naming Inconsistencies أو Parent Relationships غير منطقية. يمكنه توليد Python Script لفحص الـHierarchy داخل Maya، ثم يراجع Rigger النتائج في المشهد الفعلي.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyzing Skin Weight Distribution",
              url: "https://docs.blender.org/manual/en/latest/sculpt_paint/weight_paint/index.html",
              note: "يستخدم AI للمساعدة في تفسير Weight Distribution والبحث عن أسباب التشوهات في مناطق الكتف والورك والمرفق والركبة. يمكنه تحليل تقارير أو بيانات Vertex Weights التي يجمعها Script، واقتراح مناطق تحتاج إلى مراجعة، لكن تعديل الأوزان النهائي يحتاج إلى اختبار بصري وPose Testing.",
            },
            {
              id: "ai-analysis-3",
              title: "Evaluating Character Deformations",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-EDBDA3DB-4715-40EF-9ADF-412F78BFF98E.htm",
              note: "يجمع صورًا أو Playblasts من Extreme Poses ويستخدم AI للمساعدة في تصنيف مشكلات Deformation مثل Volume Loss وMesh Intersections وJoint Collapsing. يحدد المناطق التي تستحق التحقيق ويقارنها بالـReference Poses، بينما يعتمد الحكم النهائي على مراجعة Rigger داخل الـDCC Software.",
            },
            {
              id: "ai-analysis-4",
              title: "Reviewing IK and FK Behavior",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-CharacterAnimation/files/GUID-EDBDA3DB-4715-40EF-9ADF-412F78BFF98E.htm",
              note: "يستخدم AI لمراجعة نتائج اختبارات IK/FK Switching وPole Vector وFoot Roll وStretch Systems، ويحلل التقارير أو الحالات التي تظهر فيها Snapping أو Unexpected Rotation أو Broken Connections. يحدد خطوات Debugging المحتملة قبل تعديل الـConstraints أو الـControllers.",
            },
            {
              id: "ai-analysis-5",
              title: "Evaluating Rig Performance",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستعين بـClaude Code أو ChatGPT لتحليل بيانات Performance يجمعها Python Scripts من Maya، مثل عدد Nodes وConstraints وExpressions وDeformers وزمن تنفيذ بعض العمليات. يساعد AI في تحديد المناطق التي تستحق Profiling أو Optimization، ولا يعتبر عدد الـNodes وحده دليلًا كافيًا على بطء الـRig.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyzing Facial Rig Behavior",
              url: "https://docs.blender.org/manual/en/latest/animation/shape_keys/index.html",
              note: "يراجع صور التعبيرات وحركة الفك والعينين والفم، ويستخدم AI للمساعدة في تصنيف مشكلات Facial Deformation مثل Intersections أو Inconsistent Shapes أو ضعف انتقال التعبيرات. يربط الملاحظات بالـBlend Shapes أو Facial Joints أو Controls التي تحتاج إلى مراجعة.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyzing Rig Test Results",
              url: "https://www.autodesk.com/learn/ondemand/collection/maya",
              note: "يجمع نتائج Rig Validation وPose Tests وAnimation Tests في تقرير، ويستخدم AI لتصنيف الأخطاء حسب شدتها وتأثيرها على استخدام الـRig. يفرق بين المشاكل التي تمنع التحريك والملاحظات التحسينية، ويحدد أولويات الإصلاح بالتنسيق مع Animation Team.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI-ASSISTED PRODUCTION
         * --------------------------------------------------- */

        production: {
          title: "AI-Assisted Rigging Production",
          description:
            "استخدام AI لتسريع إنتاج Rigging Scripts وRig Documentation وValidation Tools، والمساعدة في بناء أنظمة التحكم وإصلاح المشكلات المتكررة داخل Maya وBlender.",
          days: [
            {
              id: "ai-production-1",
              title: "Generating Python Rigging Scripts",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستخدم Claude Code أو Cursor أو GitHub Copilot لتوليد Maya Python Scripts تنشئ Joints وControllers وGroups وConstraints وفق Naming Conventions محددة. يختبر الكود على Scene تجريبية ويتأكد من صحة الـHierarchy والـConnections قبل استخدامه على Character Production Asset.",
            },
            {
              id: "ai-production-2",
              title: "Building Reusable Rigging Components",
              url: "https://mgear4.readthedocs.io/en/latest/",
              note: "يستخدم AI للمساعدة في تطوير Python Tools أو mGear Components قابلة لإعادة الاستخدام، مثل Arm Module وLeg Module وSpine Module. يحدد Inputs وOutputs والـNaming Rules، ثم يختبر كل Component على أكثر من Character للتأكد من قابليته لإعادة الاستخدام.",
            },
            {
              id: "ai-production-3",
              title: "Creating Rig Controls and Constraints",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يطلب من AI كتابة Scripts لإنشاء NURBS Controls وControl Groups وربطها بالـSkeleton باستخدام Parent أو Point أو Orient Constraints. يراجع Transform Spaces وOffset Groups وFreeze Transformations، ويتأكد من عدم وجود Double Transform أو Circular Connections.",
            },
            {
              id: "ai-production-4",
              title: "Developing Skinning Helper Tools",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستخدم Claude Code أو ChatGPT لتطوير أدوات تساعد في نسخ Skin Weights بين Meshes متشابهة أو فحص Influence Limits أو تجهيز Weight Validation Reports. يراجع تطابق الـTopology والـJoint Mapping قبل نقل الأوزان، ثم يفحص النتيجة على مجموعة من Extreme Poses.",
            },
            {
              id: "ai-production-5",
              title: "Creating Rig Validation Scripts",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يولد Python Scripts لفحص وجود Joints المطلوبة وControllers الأساسية وConnections والـNaming Conventions والـUnwanted Nodes، مع إصدار تقرير يوضح العناصر الناقصة أو المخالفة للـPipeline Standards. يختبر الـScript على ملفات سليمة وأخرى تحتوي على أخطاء معروفة للتأكد من دقته.",
            },
            {
              id: "ai-production-6",
              title: "Developing Facial Rig Helpers",
              url: "https://docs.blender.org/manual/en/latest/animation/shape_keys/index.html",
              note: "يستخدم AI لتوليد Scripts تساعد في تنظيم Blend Shapes أو Shape Keys وربطها بالـFacial Controls، وتجهيز واجهة بسيطة لتجربة التعبيرات. يراجع حدود القيم والـNaming والـConnections ويتأكد من عدم حدوث تعارضات بين حركات الفك والعينين والفم.",
            },
            {
              id: "ai-production-7",
              title: "Documenting Rig Architecture",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI أو Claude لإنشاء Rig Documentation تشرح Skeleton Hierarchy وControl Groups وIK/FK Switching وNaming Conventions والـKnown Issues. يعتمد على معلومات الـScene الفعلية والـScripts المستخدمة، ويراجع التوثيق قبل تسليمه إلى Animators وTechnical Directors.",
            },
            {
              id: "ai-production-8",
              title: "Preparing Rig Handoff Documentation",
              url: "https://www.autodesk.com/learn/ondemand/collection/maya",
              note: "يستخدم AI لإعداد Handoff Notes توضح Controls المتاحة وطريقة استخدامها والـRig Limitations والاختبارات التي تم تنفيذها. يضيف صورًا توضيحية وروابط للملفات المطلوبة، ويتأكد من أن الـAnimator يستطيع فهم النظام واستخدامه دون الحاجة إلى شرح متكرر.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI-ASSISTED AUTOMATION
         * --------------------------------------------------- */

        automation: {
          title: "AI-Assisted Rigging Automation",
          description:
            "استخدام AI Coding Assistants وPython APIs وWorkflow Automation لأتمتة المهام المتكررة في بناء الـRig وفحصه وإدارة الملفات وإصدار تقارير الجودة.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Character Scene Preparation",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستخدم Claude Code أو Cursor لتطوير Script يفتح Character Scene ويجمع Meshes وJoints وMaterials، ويفحص Naming وScale وTransforms ووجود العناصر المطلوبة قبل بدء Rigging. يصدر تقريرًا بالمشكلات التي تحتاج إلى إصلاح بدل إجراء تغييرات تلقائية على الـProduction Asset.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Skeleton Creation",
              url: "https://www.blender.org/api/",
              note: "يستخدم AI لتطوير Blender Python أو Maya Python Tools تنشئ Skeleton مبدئيًا وفق Template أو Joint Placement Data محدد مسبقًا. يختبر الـTool على نماذج مختلفة، ويتأكد من صحة Joint Orientations والـHierarchy قبل اعتماد الهيكل.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Repetitive Rig Builds",
              url: "https://mgear4.readthedocs.io/en/latest/",
              note: "يستخدم mGear مع Python Scripts لأتمتة إنشاء أجزاء متكررة من الـRig، مثل Arms وLegs وSpines، ويمكن الاستعانة بـClaude Code لتطوير أو تعديل هذه الأدوات. يراجع اختلافات الشخصيات قبل إعادة استخدام الـTemplate حتى لا تنتقل افتراضات غير مناسبة إلى Character جديد.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Rig Quality Checks",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يبني Validation Scripts تفحص العناصر المطلوبة في كل Rig، مثل Missing Connections وNaming Errors وUnexpected Constraints وUnweighted Vertices عند توفر طريقة مناسبة لجمع بياناتها. يمكن جدولة الفحص ضمن Pipeline، مع حفظ تقرير مستقل لكل Character Version.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Pose-Based Deformation Tests",
              url: "https://www.blender.org/api/",
              note: "يستخدم Python API لتجهيز مجموعة Test Poses وتحريك Controls إلى زوايا محددة، ثم حفظ Screenshots أو Playblasts لمراجعة Deformation. يمكن استخدام AI لتصنيف الملاحظات البصرية ومقارنة النتائج، لكن لا يعتمد على فحص الصور وحده لإثبات صحة الـRig.",
            },
            {
              id: "ai-automation-6",
              title: "Automating Rig Documentation Generation",
              url: "https://n8n.io/",
              note: "يربط n8n بين تقارير Rig Validation وملفات المشروع وNotion أو أدوات التوثيق، ويستخدم AI لتحويل النتائج إلى تقرير منظم لكل Character. يحتفظ بمعلومات الإصدار وتاريخ الفحص والمشكلات المفتوحة حتى لا تختلط تقارير نسخ مختلفة من الـRig.",
            },
            {
              id: "ai-automation-7",
              title: "Automating Rig Delivery Checks",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستخدم Python Scripts مع أدوات Pipeline للتحقق من وجود الملفات المطلوبة وسلامة Scene Structure ووجود Controls الأساسية قبل التسليم. يمكن إضافة Workflow لإرسال تقرير إلى Production أو Technical Director، مع إبقاء قرار اعتماد الـRig النهائي بيد المسؤول الفني.",
            },
          ],
        },

        /* -----------------------------------------------------
         * AI RIGGING APP BUILDERS
         * --------------------------------------------------- */

        appBuilder: {
          title: "AI Rigging and Character Setup Builders",
          description:
            "استخدام منصات AI المتخصصة في إنشاء الشخصيات وتجهيزها للـRigging، وأدوات AI Coding لبناء تطبيقات داخلية تساعد Rigger في إنشاء Rigging Systems وفحصها وإدارة الـPipeline. يجب التفريق بين Auto Rigging للشخصيات وبين بناء أدوات Rigging مخصصة للإنتاج.",
          days: [
            {
              id: "ai-app-1",
              title: "Generating and Auto-Rigging 3D Characters",
              url: "https://www.autodesk.com/products/flow-studio/overview",
              note: "يستخدم Autodesk Flow Studio لإنشاء Character من Text Prompt أو Reference Image باستخدام أدوات توليد الشخصيات، ثم تطبيق AI Rigging لإضافة Joints وتجهيز الشخصية للتحريك. يراجع الـMesh والـJoint Placement والـRig الناتج، ويمكن تصدير الأصول المدعومة إلى Maya أو Blender لاستكمال التعديلات المتقدمة. الأداة مناسبة كبداية سريعة للشخصيات المدعومة، وليست بديلًا عن Custom Rigging للشخصيات المعقدة أو ذات المتطلبات الخاصة.",
            },
            {
              id: "ai-app-2",
              title: "Building Custom Rigging Tools with AI Coding",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أو Claude Code لإنشاء Maya Python Tools أو Blender Add-ons، مثل Custom Control Builder أو Joint Placement Helper أو Rig Validation Panel. يحدد الـWorkflow المطلوب ويزود Coding Agent بالـAPI Documentation، ثم يراجع الكود ويختبره داخل البرنامج المستهدف قبل استخدامه في الإنتاج.",
            },
            {
              id: "ai-app-3",
              title: "Building Modular Character Rig Systems",
              url: "https://mgear4.readthedocs.io/en/latest/",
              note: "يستخدم AI Coding Assistant لتطوير أدوات فوق mGear تساعد في إنشاء Modular Rigging Systems، بحيث يستطيع الفريق تركيب Modules مختلفة للشخصيات مثل Spine وArms وLegs وHands. يختبر توافق المكونات والـNaming والـConnections على أكثر من Character، ويحافظ على إمكانية تعديل كل Module بصورة مستقلة.",
            },
            {
              id: "ai-app-4",
              title: "Building a Rig Quality Control Dashboard",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لبناء Internal Dashboard يستقبل تقارير Rig Validation ويعرض حالة كل Character والاختبارات التي اجتازها والمشكلات المفتوحة. يمكن ربطه ببيانات Pipeline أو JSON Reports، مع فصل واجهة العرض عن صلاحيات تعديل ملفات Maya وBlender.",
            },
            {
              id: "ai-app-5",
              title: "Building Rigging Pipeline Utilities",
              url: "https://bolt.new/",
              note: "يستخدم Bolt لبناء Prototype لواجهة داخلية تدير Character Assets وRig Versions وNaming Standards وHandoff Status وKnown Issues. يربط الواجهة بـBackend أو Pipeline API آمن عند الحاجة، ولا يمنح التطبيق صلاحية تعديل ملفات الإنتاج دون آلية تحقق وموافقة.",
            },
            {
              id: "ai-app-6",
              title: "Building Blender Rigging Add-ons",
              url: "https://www.blender.org/api/",
              note: "يستخدم Claude Code أو Cursor لتطوير Blender Add-ons تعتمد على bpy API، مثل أدوات إنشاء Controllers أو تنظيم Armature أو فحص Weight Groups أو تجهيز Test Poses. يختبر الإضافة على نسخ Blender المستهدفة ويتأكد من توافقها مع Character Assets مختلفة قبل توزيعها على الفريق.",
            },
          ],
        },
      },

      /* -----------------------------------------------------
       * AI AGENT
       * --------------------------------------------------- */

      aiAgent: {
        /* -----------------------------------------------------
         * SINGLE RIGGER AGENT
         * --------------------------------------------------- */

        singleAgent: {
          title: "AI Rigging Agent",
          description:
            "وكيل AI متخصص في مساعدة Rigger داخل Maya أو Blender، يستطيع قراءة ملفات المشروع وتقارير الفحص، وتشغيل Scripts محددة، وإنشاء Rigging Components وإجراء اختبارات آلية عند امتلاكه صلاحيات الوصول المناسبة. يحتاج إلى قيود واضحة على تعديل الـScenes والـProduction Assets، مع مراجعة بشرية قبل اعتماد أي Rig.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Inspecting Character Assets",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستخدم Agent متصل بـMaya Python API أو Blender Python API لفحص Character Scene، وجمع معلومات عن Meshes وJoints وTransforms وNaming وHierarchy. ينتج Asset Inspection Report يوضح العناصر الناقصة أو المخالفات المحتملة قبل بدء Rigging.",
            },
            {
              id: "ai-agent-single-2",
              title: "Preparing Skeleton Structures",
              url: "https://www.blender.org/api/",
              note: "يقرأ Agent مواصفات الشخصية وSkeleton Template معتمدًا، ويجهز Script لإنشاء أو ترتيب Joint Hierarchy وParent Relationships وNaming. ينفذ الإنشاء داخل نسخة تجريبية من Scene، ويطلب مراجعة Rigger لمواضع المفاصل والـOrientations قبل اعتماد Skeleton.",
            },
            {
              id: "ai-agent-single-3",
              title: "Building Rig Controls",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "ينفذ Agent خطوات محددة لبناء NURBS Controllers وGroups وConstraints وفق Rig Template، ويضبط أسماء العناصر والـConnections المطلوبة. يفحص وجود العناصر ويصدر تقريرًا عن أي Connection فشل، ويعرض النتيجة على Rigger لمراجعة Control Behavior.",
            },
            {
              id: "ai-agent-single-4",
              title: "Assisting with Skinning Operations",
              url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
              note: "يستطيع Agent تشغيل Scripts معتمدة لفحص Skin Cluster وInfluences وWeight Data، أو نقل Skin Weights في الحالات التي تتطابق فيها شروط النقل. لا يغير Weight Distribution على Character نهائي دون مراجعة، ويجهز Test Poses لتقييم جودة التشوهات بعد العملية.",
            },
            {
              id: "ai-agent-single-5",
              title: "Running Rig Validation Tests",
              url: "https://www.blender.org/api/",
              note: "يشغل Agent مجموعة اختبارات على Rig محدد، مثل فحص الـHierarchy والـConstraints والـControllers والـUnweighted Vertices والـMissing Connections. يحفظ نتائج كل اختبار ويحدد Pass أو Fail وفق Rules محددة مسبقًا، بدل أن يقرر جودة الـRig بناءً على تقييم لغوي غير قابل للقياس.",
            },
            {
              id: "ai-agent-single-6",
              title: "Debugging Rigging Scripts",
              url: "https://www.cursor.com/",
              note: "يقرأ Agent Python Errors وStack Traces والـScript المسؤول عن المشكلة، ويقترح إصلاحات متوافقة مع Maya أو Blender API. يمكنه تعديل الكود وتشغيل Unit Tests أو Scene Tests في بيئة تجريبية، ثم يطلب مراجعة Rigger قبل دمج الإصلاح في أدوات الإنتاج.",
            },
            {
              id: "ai-agent-single-7",
              title: "Generating Rig Documentation",
              url: "https://www.notion.com/product/ai",
              note: "يجمع Agent معلومات الـRig من تقارير الفحص والـScene Metadata والـScripts المستخدمة، ثم ينشئ Documentation توضح Control Hierarchy وIK/FK Systems وKnown Issues وطريقة الاستخدام. يربط المستند بإصدار Character Asset الصحيح حتى لا يستخدم Animator تعليمات تخص نسخة قديمة.",
            },
            {
              id: "ai-agent-single-8",
              title: "Preparing Rig for Animation Handoff",
              url: "https://www.autodesk.com/learn/ondemand/collection/maya",
              note: "يراجع Agent متطلبات التسليم ويجمع نتائج الاختبارات والملفات والتوثيق وملاحظات الاستخدام. ينشئ Handoff Package أو Checklist، ويحدد الاختبارات الفاشلة والمشكلات المعروفة، ثم يترك اعتماد التسليم النهائي للـSenior Rigger أو Rigging Supervisor.",
            },
          ],
        },

        /* -----------------------------------------------------
         * MULTI-AGENT RIGGING SYSTEM
         * --------------------------------------------------- */

        multiAgent: {
          title: "Multi-Agent Rigging System",
          description:
            "نظام يقسم عملية Rigging إلى Agents متخصصين: Research Agent لدراسة الشخصية والمتطلبات، Analysis Agent لتحليل الـMesh والـSkeleton والـDeformation، Execution Agent لبناء الأدوات والـRig وتشغيل الاختبارات، وSupervisor Agent لمراجعة النتائج والتنسيق بين المراحل. يمكن استخدام LangGraph لإدارة سير العمل، مع تحديد صلاحيات الوصول إلى Maya أو Blender بصورة منفصلة.",

          agents: {
            /* -----------------------------------------------
             * RESEARCH AGENT
             * --------------------------------------------- */

            researchAgent: {
              title: "Rigging Research Agent",
              description:
                "مسؤول عن دراسة Character Brief وAnatomy والمراجع الفنية ومتطلبات التحريك، وتجميع المعرفة التي يحتاج إليها باقي الـAgents قبل بدء بناء الـRig.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Analyzing Character Rigging Requirements",
                  url: "https://chatgpt.com/",
                  note: "يقرأ Research Agent Character Brief وAnimation Requirements، ويستخرج نوع الشخصية والـMovement Requirements والـRig Features المطلوبة مثل IK/FK وFacial Controls وSecondary Controls. يجهز Requirements Summary يراجعه Rigger قبل الانتقال إلى التصميم.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Researching Anatomy and Rigging References",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن Anatomy References وRigging Tutorials وTechnical Documentation المناسبة لنوع الشخصية، ويجمع معلومات عن Joint Placement وDeformation Techniques والـControl Systems. يرفق مصادر المعلومات ويستبعد الحلول غير المتوافقة مع متطلبات المشروع.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Evaluating Available Rigging Approaches",
                  url: "https://www.autodesk.com/products/flow-studio/overview",
                  note: "يقارن بين Traditional Rigging وModular Rigging وAI Auto Rigging باستخدام Flow Studio، ويحدد مزايا وقيود كل Approach حسب طبيعة الـCharacter والـProduction Requirements. يرسل توصية فنية إلى Analysis Agent دون اختيار طريقة التنفيذ بشكل مستقل.",
                },
              ],
            },

            /* -----------------------------------------------
             * ANALYSIS AGENT
             * --------------------------------------------- */

            analysisAgent: {
              title: "Rigging Analysis Agent",
              description:
                "مسؤول عن تحليل بنية الـCharacter والـMesh والـSkeleton والـSkin Weights والـRig Performance، وتحديد المشكلات والاختبارات المطلوبة قبل التنفيذ.",
              days: [
                {
                  id: "ai-agent-analysis-1",
                  title: "Inspecting Mesh and Topology",
                  url: "https://www.blender.org/api/",
                  note: "يستخدم Analysis Agent Scripts لفحص بيانات Mesh مثل Vertex Count وFace Structure وNormals وNaming وTransformations، ويقارنها بالـRequirements المعتمدة. يحدد المناطق التي تحتاج إلى مراجعة قبل Skinning أو Deformation.",
                },
                {
                  id: "ai-agent-analysis-2",
                  title: "Evaluating Skeleton and Joint Hierarchy",
                  url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
                  note: "يحلل Joint Hierarchy وJoint Orientations وParent Relationships، ويبحث عن العناصر المفقودة أو العلاقات غير المتوافقة مع Skeleton Template. يخرج تقريرًا بالمشكلات التي تحتاج إلى تدخل Rigger قبل بناء Controls.",
                },
                {
                  id: "ai-agent-analysis-3",
                  title: "Detecting Skinning and Deformation Issues",
                  url: "https://docs.blender.org/manual/en/latest/sculpt_paint/weight_paint/index.html",
                  note: "يستقبل Weight Data وTest Pose Results وصور Deformation، ويصنف المشكلات المحتملة مثل Weight Leakage وVolume Loss وMesh Intersections. يربط كل مشكلة بالمنطقة المتأثرة والـJoint المسؤول المحتمل، مع توضيح أن السبب يحتاج إلى تحقق داخل البرنامج.",
                },
                {
                  id: "ai-agent-analysis-4",
                  title: "Preparing Rig Architecture Recommendations",
                  url: "https://mgear4.readthedocs.io/en/latest/",
                  note: "يجمع نتائج Research Agent وبيانات فحص الـCharacter، ثم يقترح Rig Architecture مناسبة تشمل Skeleton Structure وControl Hierarchy وIK/FK Setup وDeformation Strategy وReusable Modules. يقدم البدائل والقيود الفنية إلى Supervisor Agent للمراجعة.",
                },
              ],
            },

            /* -----------------------------------------------
             * EXECUTION AGENT
             * --------------------------------------------- */

            executionAgent: {
              title: "Rigging Execution Agent",
              description:
                "مسؤول عن تنفيذ خطوات Rigging المسموح بها داخل Maya أو Blender، وإنشاء Controls وConnections وتشغيل Validation Scripts وإعداد الملفات والتقارير.",
              days: [
                {
                  id: "ai-agent-execution-1",
                  title: "Building Skeleton and Joint Structures",
                  url: "https://www.blender.org/api/",
                  note: "يستقبل Execution Agent Skeleton Specification المعتمد، ويشغل Python Script لإنشاء Joints أو ترتيب Armature Hierarchy وNaming وفق الـTemplate. يحفظ العمل في نسخة مستقلة ويعرض النتيجة على Supervisor للمراجعة قبل اعتمادها.",
                },
                {
                  id: "ai-agent-execution-2",
                  title: "Generating Rig Controls and Connections",
                  url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
                  note: "ينفذ Scripts لإنشاء Controllers وGroups وConstraints وIK Handles وPole Vector Controls وفق Rig Architecture المعتمدة. يفحص وجود العناصر والـConnections ويجهز Test Scene للتحقق من استجابة كل Control.",
                },
                {
                  id: "ai-agent-execution-3",
                  title: "Applying Approved Skinning Operations",
                  url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
                  note: "ينفذ عمليات Skinning المسموح بها، مثل تطبيق Skin Cluster أو نقل Weights من نموذج مرجعي متوافق أو تشغيل Weight Cleanup Script. يحفظ نسخة قبل التعديل ويشغل Deformation Tests بعد العملية، ولا يعتمد الأوزان النهائية دون مراجعة فنية.",
                },
                {
                  id: "ai-agent-execution-4",
                  title: "Running Automated Rig Tests",
                  url: "https://www.blender.org/api/",
                  note: "يشغل مجموعة Test Cases تشمل Joint Rotation وIK/FK Switching وFoot Roll وSpine Controls وFacial Controls، ويسجل نتائج كل اختبار. يحفظ Screenshots أو Playblasts وتقارير الأخطاء حتى يستطيع Analysis Agent مراجعة النتائج.",
                },
                {
                  id: "ai-agent-execution-5",
                  title: "Preparing Rig Files and Documentation",
                  url: "https://n8n.io/",
                  note: "ينظم الملفات الناتجة والـTest Reports والـDocumentation ويربطها بإصدار الـCharacter Asset. يمكنه استخدام n8n لإرسال إشعار إلى الفريق عند اكتمال الاختبارات أو ظهور Failures، مع عدم نقل الملفات إلى Production أو استبدال النسخ المعتمدة دون موافقة.",
                },
              ],
            },

            /* -----------------------------------------------
             * SUPERVISOR AGENT
             * --------------------------------------------- */

            supervisorAgent: {
              title: "Rigging Supervisor Agent",
              description:
                "مسؤول عن تنسيق الـAgents ومراجعة قرارات Rig Architecture ونتائج الاختبارات والتأكد من أن التنفيذ يتبع Rigging Standards. لا يحل محل Senior Rigger في تقييم الجودة الفنية أو اعتماد Character Rig النهائي.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Coordinating Rigging Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المهام بين Research Agent وAnalysis Agent وExecution Agent، بحيث لا يبدأ التنفيذ قبل اكتمال Requirements وArchitecture Review. يحتفظ بحالة كل خطوة ويعيد المهمة إلى Agent المسؤول عند وجود معلومات ناقصة.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Reviewing Rig Architecture Decisions",
                  url: "https://www.langchain.com/langgraph",
                  note: "يقارن Supervisor Agent بين Rig Architecture المقترحة ومتطلبات الشخصية، ويتأكد من أن الاختيارات متوافقة مع نوع التحريك والـProduction Pipeline. يطلب مراجعة بشرية عند وجود قرارات معقدة مثل Custom Deformation Systems أو Specialized Creature Rigging.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Validating Rig Build Results",
                  url: "https://help.autodesk.com/cloudhelp/2026/ENU/Maya-Tech-Docs/CommandsPython/",
                  note: "يراجع تقارير Execution Agent ويتأكد من إنشاء العناصر المطلوبة وصحة الـHierarchy والـConnections ونجاح الاختبارات المحددة. يقارن النتائج بالـRig Specification ويحدد الاختبارات التي فشلت أو لم يتم تنفيذها.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Reviewing Deformation Test Evidence",
                  url: "https://docs.blender.org/manual/en/latest/sculpt_paint/weight_paint/index.html",
                  note: "يجمع Supervisor نتائج Weight Validation وPose Tests وPlayblasts، ويراجع المشكلات التي صنفها Analysis Agent. يحدد ما إذا كان يجب إعادة Skinning أو تعديل Controls أو إضافة Corrective Deformers، ثم يطلب موافقة Senior Rigger على الإصلاحات المؤثرة.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Monitoring Production Pipeline Quality",
                  url: "https://n8n.io/",
                  note: "يراقب مراحل تجهيز Character Rig من خلال تقارير الفحص والملفات وحالة المهام، ويكشف عن تكرار أخطاء Naming أو Missing Connections أو فشل الاختبارات بين الشخصيات. يجهز Quality Report للفريق حتى يتم تحسين Rigging Standards والأدوات المستخدمة.",
                },
                {
                  id: "ai-agent-supervisor-6",
                  title: "Preparing Final Rig Approval Review",
                  url: "https://www.autodesk.com/learn/ondemand/collection/maya",
                  note: "يجمع Supervisor نتائج جميع الـAgents في Final Rig Review Report يتضمن Rig Architecture وControl Tests وSkinning Quality وKnown Issues وHandoff Documentation. يعرض التقرير على Senior Rigger أو Rigging Supervisor البشري لاتخاذ قرار اعتماد الـRig وتسليمه إلى Animation Team.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Rigger
     * ----------------------------------------------------- */

    skills: [
      "3D Character Rigging",
      "Character Setup",
      "Skeleton Creation",
      "Joint Placement",
      "Joint Orientation",
      "Bone Hierarchy",
      "Biped Rigging",
      "Quadruped Rigging",
      "Creature Rigging",
      "Facial Rigging",
      "Mechanical Rigging",
      "Prop Rigging",
      "Body Rigging",
      "Hand and Finger Rigging",
      "Eye and Jaw Rigging",
      "Spine Rigging",
      "Tail and Wing Rigging",
      "IK Systems",
      "FK Systems",
      "IK/FK Switching",
      "Pole Vector Setup",
      "Reverse Foot Rigging",
      "Spline IK",
      "Stretch and Squash Systems",
      "Space Switching",
      "Control Rig Design",
      "Animator-Friendly Controls",
      "Control Hierarchy Organization",
      "Custom Attributes",
      "Constraints and Connections",
      "Drivers and Expressions",
      "Deformation Systems",
      "Skinning",
      "Weight Painting",
      "Weight Normalization",
      "Corrective Blend Shapes",
      "Blend Shape Rigging",
      "Deformers",
      "Facial Expression Systems",
      "Muscle and Joint Deformation Awareness",
      "Rigging for Animation",
      "Rigging for Games",
      "Rigging for Film and VFX",
      "Real-Time Rigging",
      "Modular Rigging",
      "Procedural Rigging",
      "Rigging Automation",
      "Python Scripting",
      "Maya Python API",
      "Blender Python API",
      "Rigging Tool Development",
      "Rigging Debugging",
      "Rig Validation and Quality Control",
      "Rig Performance Optimization",
      "Animation Testing",
      "Motion Capture Integration Awareness",
      "Skeleton Export and Engine Integration",
      "Unreal Engine Control Rig",
      "Unity Humanoid Rigging",
      "Autodesk Maya",
      "Blender",
      "Rigify",
      "Advanced Skeleton",
      "mGear",
      "ngSkinTools",
      "Autodesk MotionBuilder",
      "Houdini",
      "Autodesk 3ds Max",
      "Cinema 4D",
      "Git and Version Control",
      "Technical Documentation",
      "Problem Solving",
      "Attention to Detail",
      "Analytical Thinking",
      "Communication with Animators",
      "Collaboration with Modelers and Technical Artists",
      "Production Pipeline Awareness",
      "Time and Task Management",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Rigger باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / تجهيز الشخصيات للتحريك",
      level: "التخصص الوظيفي",
      title: "Rigger",
      arabicTitle: "متخصص تجهيز الشخصيات للتحريك",
      intro:
        "الـRigger مسؤول عن بناء الهياكل العظمية وأنظمة التحكم للشخصيات والكائنات والعناصر ثلاثية الأبعاد، وتجهيزها للتحريك بطريقة مرنة ومستقرة. يعمل على إنشاء Joints وSkeletons وIK/FK Systems وControls، وضبط Skinning وWeight Painting وDeformations، لضمان تحرك المجسم بشكل طبيعي واستجابة عناصر التحكم بدقة. يتعاون بشكل مباشر مع الـAnimators و3D Artists وTechnical Artists، وقد يتخصص في Character Rigging أو Facial Rigging أو Creature Rigging أو Mechanical Rigging أو Technical Rigging.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم العمل",
      roleSummary: "عن دور Rigger",
      roleSummaryText:
        "يحوّل المجسم ثلاثي الأبعاد من نموذج ثابت إلى شخصية أو عنصر قابل للتحريك، من خلال بناء Skeleton Hierarchy وتصميم Controls وربطها بالمجسم وضبط أنظمة التشوه. يركز على سهولة استخدام الـRig وجودة الحركة واستقرار النظام، مع مراعاة احتياجات الـAnimator ومتطلبات الإنتاج.",
      focus: "المحاور الأساسية للتخصص",
      focusItems: [
        "إنشاء Skeletons وJoints وتحديد مواقع المفاصل واتجاهاتها.",
        "بناء أنظمة IK وFK وIK/FK Switching وControl Systems.",
        "ضبط Skinning وWeight Painting وتحسين تشوهات المجسم أثناء الحركة.",
        "تطوير Facial Rigs وCreature Rigs وMechanical Rigs حسب طبيعة المشروع.",
        "اختبار الـRig وتحسين أدائه وتطوير أدوات وأتمتة مهام Rigging باستخدام Python.",
      ],
      organize: "التخصصات الفرعية وطبيعة العمل",
      organizeText:
        "يمكن أن يتخصص Rigger في Character Rigging لتجهيز الشخصيات البشرية، أو Facial Rigging للتحكم في تعبيرات الوجه، أو Creature Rigging للكائنات والحيوانات، أو Mechanical Rigging للآلات والعناصر الميكانيكية. وهناك Technical Rigger يركز على تطوير الأدوات والأنظمة الإجرائية وأتمتة الـRigging Pipeline. تختلف التخصصات والمسؤوليات حسب الاستوديو ونوع الإنتاج.",
      sourceTitle: "المصادر المرئية",
      sourceHelp:
        "قنوات ومجتمعات تعليمية ومهنية تساعدك على تعلم تقنيات Rigging ومتابعة أساليب بناء أنظمة التحكم وتجهيز الشخصيات للتحريك.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم العمل في دور Rigger",
      dayIntro:
        "تختلف المهام اليومية حسب مستوى الخبرة ونوع المشروع، لكنها تتمحور حول بناء أنظمة التحكم والهيكل العظمي وضبط التشوهات واختبار الـRig بالتعاون مع فريق التحريك والإنتاج.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام يومية مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "هذا الملف يوضح المهارات والأدوات والمهام الشائعة في تخصص Rigging. قد تختلف المتطلبات الفعلية حسب مجال الإنتاج والبرنامج المستخدم، سواء في الألعاب أو الأفلام أو الأنيميشن أو المؤثرات البصرية.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم عرض محتوى التخصص وفق البيانات المسجلة في المكتبة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Design & Creative / Character Setup",
      level: "Professional Role",
      title: "Rigger",
      arabicTitle: "Rigger",
      intro:
        "A Rigger builds skeletal structures and control systems for 3D characters, creatures, and objects, preparing them for flexible and reliable animation. The role involves creating joints, skeletons, IK/FK systems, and animator controls, as well as configuring skinning, weight painting, and deformations to ensure natural movement and predictable control behavior. Riggers work closely with animators, 3D artists, and technical artists. They may specialize in Character Rigging, Facial Rigging, Creature Rigging, Mechanical Rigging, or Technical Rigging.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the Rigger Role",
      roleSummaryText:
        "A Rigger transforms a static 3D model into an animatable character or object by building a skeleton hierarchy, designing controls, connecting them to the model, and configuring deformation systems. The role focuses on rig usability, movement quality, and system stability while meeting animator needs and production requirements.",
      focus: "Core Areas of Focus",
      focusItems: [
        "Creating skeletons and joints, including joint placement and orientation.",
        "Building IK, FK, IK/FK switching, and control systems.",
        "Configuring skinning and weight painting to improve mesh deformations.",
        "Developing facial, creature, and mechanical rigs according to project requirements.",
        "Testing and optimizing rigs while developing Python tools and automation workflows.",
      ],
      organize: "Specializations and Work Structure",
      organizeText:
        "A Rigger may specialize in Character Rigging for humanoid characters, Facial Rigging for facial expressions, Creature Rigging for animals and fictional creatures, or Mechanical Rigging for machines and mechanical objects. A Technical Rigger focuses on tools, procedural systems, and rigging pipeline automation. Responsibilities vary by studio and production type.",
      sourceTitle: "Visual Sources",
      sourceHelp:
        "Educational channels and professional communities for learning rigging techniques, exploring control systems, and preparing characters for animation.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Role",
      dayIntro:
        "Daily responsibilities vary by experience level and project type, but generally focus on building control systems and skeletons, refining deformations, and testing rigs in collaboration with animation and production teams.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the Junior level yet.",
      noDaysSenior: "No daily tasks have been added for the Senior level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile covers common skills, tools, and responsibilities in rigging. Actual requirements vary by production field and software, including games, film, animation, and visual effects.",
      tabList: "Role Profile Sections",
      savingNote:
        "Role content is displayed according to the data registered in the library.",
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
      "[Rigger] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-rigger",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Rigger] Failed to register profile.");
    return;
  }

  console.info("[Rigger] Profile registered successfully.");
})();
