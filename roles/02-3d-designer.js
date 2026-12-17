(() => {
  "use strict";

  /* =========================================================
   * 1. 3D DESIGN DATA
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
          url: "https://www.youtube.com/@Blender",
          note: "القناة الرسمية لـBlender، وتقدم شروحات وتحديثات وعروضًا لأساليب العمل في النمذجة والإضاءة والخامات والأنيميشن.",
        },
        {
          id: "youtube-2",
          title: "Blender Guru",
          url: "https://www.youtube.com/@blenderguru",
          note: "شروحات عملية في 3D Modeling وMaterials وLighting وRendering، مناسبة لبناء الأساسيات وتطوير جودة المشاهد.",
        },
        {
          id: "youtube-3",
          title: "CG Cookie",
          url: "https://www.youtube.com/@cgcookie",
          note: "دروس منظمة في Blender والنمذجة والخامات والـSculpting والأنيميشن، مع تطبيقات عملية لمشروعات 3D.",
        },
        {
          id: "youtube-4",
          title: "Grant Abbitt",
          url: "https://www.youtube.com/@GrantAbbitt",
          note: "شروحات عملية في تصميم الشخصيات والأصول ثلاثية الأبعاد والـLow Poly Modeling والـSculpting.",
        },
        {
          id: "youtube-5",
          title: "CG Geek",
          url: "https://www.youtube.com/@CGGeek",
          note: "مشروعات وتطبيقات في إنشاء البيئات والمشاهد ثلاثية الأبعاد والمؤثرات البصرية والـRendering.",
        },
        {
          id: "youtube-6",
          title: "Ian Hubert",
          url: "https://www.youtube.com/@IanHubert2",
          note: "يعرض أساليب إنتاج مشاهد وبيئات ثلاثية الأبعاد ودمج العناصر الواقعية مع CGI باستخدام تقنيات عملية.",
        },
        {
          id: "youtube-7",
          title: "Autodesk Maya Learning Channel",
          url: "https://www.youtube.com/@MayaHowTos",
          note: "مصدر لتعلم Maya وتطبيقات Modeling وRigging وCharacter Animation وسير العمل الاحترافي.",
        },
        {
          id: "youtube-8",
          title: "Unreal Engine",
          url: "https://www.youtube.com/@UnrealEngine",
          note: "تعلم استخدام الأصول ثلاثية الأبعاد داخل بيئات Real-Time وتطوير المشاهد والتجارب التفاعلية.",
        },
        {
          id: "youtube-9",
          title: "William Faucher",
          url: "https://www.youtube.com/@WilliamFaucher",
          note: "شروحات متخصصة في الإضاءة والخامات والتصوير السينمائي والـRendering داخل Unreal Engine.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Blender",
          url: "https://www.facebook.com/Blender3D",
          note: "متابعة أخبار Blender ومشروعات المجتمع والأعمال ثلاثية الأبعاد.",
        },
        {
          id: "facebook-2",
          title: "Autodesk",
          url: "https://www.facebook.com/Autodesk",
          note: "متابعة أدوات Autodesk وأخبار برامج التصميم ثلاثي الأبعاد والمجالات الإبداعية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Blender",
          url: "https://www.instagram.com/blender.official/",
          note: "استكشاف أعمال ومشروعات Blender ومتابعة الاتجاهات البصرية في التصميم ثلاثي الأبعاد.",
        },
        {
          id: "instagram-2",
          title: "ArtStation",
          url: "https://www.instagram.com/artstationhq/",
          note: "اكتشاف أعمال 3D Artists وCharacter Artists وEnvironment Artists وتحليل جودة التنفيذ.",
        },
        {
          id: "instagram-3",
          title: "Maxon",
          url: "https://www.instagram.com/maxonc4d/",
          note: "متابعة أعمال Cinema 4D والـMotion Design والـ3D Animation.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Blender",
          url: "https://www.tiktok.com/@blender",
          note: "مشاهدة نماذج سريعة من مشروعات Blender وتقنيات التصميم ثلاثي الأبعاد.",
        },
        {
          id: "tiktok-2",
          title: "Unreal Engine",
          url: "https://www.tiktok.com/@unrealengine",
          note: "استكشاف تطبيقات Real-Time 3D والبيئات التفاعلية والمؤثرات البصرية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Blender Artists",
          url: "https://blenderartists.org/",
          note: "مجتمع لمشاركة أعمال Blender وطلب الملاحظات ومناقشة مشكلات Modeling وRendering والـWorkflow.",
        },
        {
          id: "community-2",
          title: "Polycount",
          url: "https://polycount.com/",
          note: "مجتمع متخصص في Game Art و3D Modeling وCharacter Art وEnvironment Art والـTexturing.",
        },
        {
          id: "community-3",
          title: "ArtStation",
          url: "https://www.artstation.com/",
          note: "منصة لعرض الأعمال الاحترافية وبناء Portfolio واستكشاف معايير الجودة في صناعة 3D Art.",
        },
        {
          id: "community-4",
          title: "Autodesk AREA",
          url: "https://area.autodesk.com/",
          note: "مجتمع Autodesk لمتابعة أعمال الفنانين والدروس والتجارب المتعلقة بالنمذجة والأنيميشن والمؤثرات.",
        },
        {
          id: "community-5",
          title: "CGSociety",
          url: "https://cgsociety.org/",
          note: "مجتمع للفنانين الرقميين ومبدعي 3D وCG لمشاركة المشروعات والتعرف على أعمال الصناعة.",
        },
        {
          id: "community-6",
          title: "Sketchfab Community",
          url: "https://sketchfab.com/",
          note: "استكشاف ونشر نماذج 3D تفاعلية وتحليل طريقة عرض الأصول ثلاثية الأبعاد على الويب.",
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
        title: "Blender Manual",
        url: "https://docs.blender.org/manual/en/latest/",
        note: "المرجع الرسمي لتعلم أدوات Blender وفهم Modeling وSculpting وUV Mapping وMaterials وLighting وRendering وAnimation.",
      },
      {
        id: "knowledge-2",
        title: "Blender Studio Training",
        url: "https://studio.blender.org/training/",
        note: "دروس إنتاجية متقدمة مبنية على تجارب ومشروعات حقيقية، لفهم مراحل إنشاء الأصول والمشاهد ثلاثية الأبعاد.",
      },
      {
        id: "knowledge-3",
        title: "Blender Fundamentals",
        url: "https://www.blender.org/support/tutorials/",
        note: "مصادر تعليمية للبدء في Blender وفهم أساسيات التعامل مع البرنامج وأدوات التصميم ثلاثي الأبعاد.",
      },
      {
        id: "knowledge-4",
        title: "Autodesk Maya Learning",
        url: "https://www.autodesk.com/learn/ondemand/collection/maya",
        note: "تعلم Maya في مجالات Polygon Modeling وCharacter Creation وRigging وAnimation والـProduction Workflow.",
      },
      {
        id: "knowledge-5",
        title: "Autodesk 3ds Max Learning",
        url: "https://www.autodesk.com/learn/ondemand/collection/3ds-max",
        note: "مصادر لتعلم 3ds Max وتطبيقاته في النمذجة والـVisualization والبيئات المعمارية والتصميم ثلاثي الأبعاد.",
      },
      {
        id: "knowledge-6",
        title: "Maxon Training Team",
        url: "https://www.maxon.net/en/learn",
        note: "دروس ومواد تعليمية في Cinema 4D والـMotion Graphics والـ3D Animation والـRendering.",
      },
      {
        id: "knowledge-7",
        title: "Adobe Substance 3D Tutorials",
        url: "https://helpx.adobe.com/substance-3d/tutorials.html",
        note: "تعلم إنشاء الخامات والمواد الواقعية باستخدام Substance 3D Painter وDesigner وSampler.",
      },
      {
        id: "knowledge-8",
        title: "Unreal Engine Documentation",
        url: "https://dev.epicgames.com/documentation/en-us/unreal-engine",
        note: "فهم استخدام الأصول والمشاهد ثلاثية الأبعاد داخل Unreal Engine، مع تعلم Materials وLighting وNanite وLumen والـReal-Time Rendering.",
      },
      {
        id: "knowledge-9",
        title: "SideFX Houdini Learning",
        url: "https://www.sidefx.com/learn/",
        note: "تعلم Procedural Modeling وSimulation وParticles وVFX وإنشاء الأنظمة والعناصر ثلاثية الأبعاد بطريقة إجرائية.",
      },
      {
        id: "knowledge-10",
        title: "The Gnomon Workshop",
        url: "https://www.thegnomonworkshop.com/",
        note: "تدريب احترافي في 3D Modeling وDigital Sculpting وCharacter Design وTexturing وLighting وVisual Effects.",
      },
      {
        id: "knowledge-11",
        title: "CG Spectrum",
        url: "https://www.cgspectrum.com/",
        note: "برامج ومصادر تعليمية متخصصة في 3D Modeling وAnimation وGame Art وVisual Effects.",
      },
      {
        id: "knowledge-12",
        title: "Polycount Wiki",
        url: "https://wiki.polycount.com/",
        note: "مرجع تقني مهم لفهم Game Art وTopology وUVs وBaking وTexturing وطرق تجهيز الأصول للألعاب.",
      },
      {
        id: "knowledge-13",
        title: "80 Level",
        url: "https://80.lv/",
        note: "مقالات وتحليلات لمشروعات 3D وGame Art وEnvironment Design وCharacter Art وتقنيات الإنتاج المستخدمة في الصناعة.",
      },
      {
        id: "knowledge-14",
        title: "Sketchfab Blog",
        url: "https://sketchfab.com/blogs/community/",
        note: "مقالات وأمثلة عن إنشاء النماذج ثلاثية الأبعاد وعرضها ومشاركتها وتحسين تجربة استكشافها.",
      },
      {
        id: "knowledge-15",
        title: "Unreal Engine Learning",
        url: "https://dev.epicgames.com/community/learning",
        note: "دروس ومشروعات تطبيقية لتعلم بناء البيئات والتجارب ثلاثية الأبعاد والـReal-Time Visualization.",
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
          title: "Clay Sculpting",
          year: "قديمًا",
          url: "",
          note: "النحت اليدوي بالطين لتشكيل الشخصيات والمجسمات والمنتجات قبل ظهور برامج النحت الرقمي.",
        },
        {
          id: "before-2",
          title: "Physical Maquettes",
          year: "قديمًا",
          url: "",
          note: "إنشاء نماذج مصغرة من الشخصيات أو البيئات باستخدام الطين أو الشمع أو مواد التشكيل لدراسة الشكل والحجم قبل الإنتاج.",
        },
        {
          id: "before-3",
          title: "Traditional Model Making",
          year: "قديمًا",
          url: "",
          note: "تصنيع مجسمات مادية باستخدام الخشب والفوم والبلاستيك ومواد أخرى لتمثيل المنتجات والمباني والمشاهد.",
        },
        {
          id: "before-4",
          title: "Hand-Painted Textures",
          year: "قديمًا",
          url: "",
          note: "رسم الخامات والتفاصيل يدويًا على الورق أو أسطح المجسمات لإظهار الألوان والملمس قبل استخدام أدوات الـDigital Texturing.",
        },
        {
          id: "before-5",
          title: "Traditional Matte Painting",
          year: "قديمًا",
          url: "",
          note: "رسم خلفيات ومناظر تفصيلية يدويًا لاستخدامها في الأفلام والإنتاج البصري بدلًا من بناء كل البيئة بشكل ثلاثي الأبعاد.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Autodesk 3ds Max",
          year: 1996,
          url: "https://www.autodesk.com/products/3ds-max/overview",
          note: "برنامج للنمذجة ثلاثية الأبعاد وتصميم البيئات والمنتجات والـArchitectural Visualization، مع أدوات للإضاءة والـRendering.",
        },
        {
          id: "software-2",
          title: "Houdini",
          year: 1996,
          url: "https://www.sidefx.com/products/houdini/",
          note: "برنامج متخصص في Procedural Modeling والمحاكاة والـVFX وإنشاء التأثيرات والبيئات المعقدة بطريقة قابلة للتحكم.",
        },
        {
          id: "software-3",
          title: "Autodesk Maya",
          year: 1998,
          url: "https://www.autodesk.com/products/maya/overview",
          note: "برنامج احترافي للنمذجة والـRigging والـCharacter Animation والمحاكاة وإنتاج المشاهد ثلاثية الأبعاد.",
        },
        {
          id: "software-4",
          title: "Blender",
          year: 1998,
          url: "https://www.blender.org/",
          note: "برنامج شامل ومفتوح المصدر للنمذجة والنحت والخامات والإضاءة والأنيميشن والـRendering وإنشاء المشاهد ثلاثية الأبعاد.",
        },
        {
          id: "software-5",
          title: "ZBrush",
          year: 1999,
          url: "https://www.maxon.net/en/zbrush",
          note: "أداة متخصصة في Digital Sculpting لنحت الشخصيات والتفاصيل العضوية والمجسمات عالية الدقة.",
        },
        {
          id: "software-6",
          title: "KeyShot",
          year: 2003,
          url: "https://www.keyshot.com/",
          note: "برنامج متخصص في Product Visualization لإنشاء صور واقعية للمنتجات باستخدام الخامات والإضاءة والـRendering.",
        },
        {
          id: "software-7",
          title: "Unity",
          year: 2005,
          url: "https://unity.com/",
          note: "محرك لتطوير الألعاب والتجارب التفاعلية التي تستخدم النماذج والبيئات ثلاثية الأبعاد.",
        },
        {
          id: "software-8",
          title: "Mudbox",
          year: 2007,
          url: "https://www.autodesk.com/products/mudbox/overview",
          note: "أداة للنحت الرقمي ورسم التفاصيل والخامات على المجسمات ثلاثية الأبعاد.",
        },
        {
          id: "software-9",
          title: "Cinema 4D",
          year: 1990,
          url: "https://www.maxon.net/en/cinema-4d",
          note: "برنامج متخصص في 3D Modeling وMotion Graphics وAnimation وتصميم المشاهد والإعلانات ثلاثية الأبعاد.",
        },
        {
          id: "software-10",
          title: "Marvelous Designer",
          year: 2009,
          url: "https://www.marvelousdesigner.com/",
          note: "أداة متخصصة في تصميم ومحاكاة الملابس والأقمشة للشخصيات والمشروعات ثلاثية الأبعاد.",
        },
        {
          id: "software-11",
          title: "CLO 3D",
          year: 2009,
          url: "https://www.clo3d.com/",
          note: "برنامج لتصميم الملابس ثلاثية الأبعاد ومحاكاة الأقمشة وتجربة التصميمات قبل إنتاجها فعليًا.",
        },
        {
          id: "software-12",
          title: "Marmoset Toolbag",
          year: 2009,
          url: "https://marmoset.co/toolbag/",
          note: "أداة لعمل Baking وTexturing وLighting وRendering وعرض الأصول ثلاثية الأبعاد في Portfolio احترافي.",
        },
        {
          id: "software-13",
          title: "Substance 3D Designer",
          year: 2010,
          url: "https://www.adobe.com/products/substance3d/apps/designer.html",
          note: "إنشاء Procedural Materials وخامات قابلة للتعديل وإعادة الاستخدام في مشروعات 3D.",
        },
        {
          id: "software-14",
          title: "Mixamo",
          year: 2011,
          url: "https://www.mixamo.com/",
          note: "تجهيز الشخصيات ثلاثية الأبعاد وإضافة Rigging وCharacter Animations جاهزة لتسريع إعداد الشخصيات.",
        },
        {
          id: "software-15",
          title: "RizomUV",
          year: 2016,
          url: "https://www.rizom-lab.com/",
          note: "أداة متخصصة في UV Mapping وUnwrapping وتجهيز المجسمات لعمليات Texturing.",
        },
        {
          id: "software-16",
          title: "Substance 3D Painter",
          year: 2017,
          url: "https://www.adobe.com/products/substance3d/apps/painter.html",
          note: "إنشاء ورسم الخامات مباشرة على المجسمات ثلاثية الأبعاد وإضافة التفاصيل والـMaterials الواقعية.",
        },
        {
          id: "software-17",
          title: "Substance 3D Sampler",
          year: 2019,
          url: "https://www.adobe.com/products/substance3d/apps/sampler.html",
          note: "تحويل الصور والمراجع الواقعية إلى خامات ومواد رقمية قابلة للاستخدام في التصميم ثلاثي الأبعاد.",
        },
        {
          id: "software-18",
          title: "Unreal Engine",
          year: 1998,
          url: "https://www.unrealengine.com/",
          note: "محرك لإنشاء المشاهد والبيئات والتجارب ثلاثية الأبعاد التفاعلية والـReal-Time Rendering.",
        },
        {
          id: "software-19",
          title: "V-Ray",
          year: 2002,
          url: "https://www.chaos.com/vray",
          note: "محرك Rendering احترافي لإنتاج صور واقعية للمشاهد والمنتجات والتصميمات المعمارية.",
        },
        {
          id: "software-20",
          title: "Chaos Corona",
          year: 2009,
          url: "https://www.chaos.com/corona",
          note: "محرك Rendering يستخدم في Architectural Visualization وإنتاج الصور الداخلية والخارجية الواقعية.",
        },
        {
          id: "software-21",
          title: "PureRef",
          year: 2012,
          url: "https://www.pureref.com/",
          note: "تنظيم الصور والمراجع البصرية في لوحة واحدة أثناء مراحل Concept Development وModeling وTexturing.",
        },
        {
          id: "software-22",
          title: "Sketchfab",
          year: 2012,
          url: "https://sketchfab.com/",
          note: "عرض واستكشاف النماذج ثلاثية الأبعاد بصورة تفاعلية ومشاركة الأعمال داخل Portfolio أو على الويب.",
        },
        {
          id: "software-23",
          title: "ArtStation",
          year: 2014,
          url: "https://www.artstation.com/",
          note: "إنشاء Portfolio احترافي ونشر أعمال 3D Art واستكشاف أعمال الفنانين والاستوديوهات.",
        },
        {
          id: "software-24",
          title: "Quixel Megascans",
          year: 2016,
          url: "https://quixel.com/megascans",
          note: "مكتبة أصول ومواد ومسوح ثلاثية الأبعاد واقعية تستخدم في بناء البيئات والمشاهد.",
        },
        {
          id: "software-25",
          title: "Poly Haven",
          year: 2018,
          url: "https://polyhaven.com/",
          note: "مكتبة مجانية لمواد PBR وHDRIs و3D Models تساعد في بناء المشاهد والإضاءة والخامات.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Luma AI",
          year: 2023,
          url: "https://lumalabs.ai/",
          note: "أدوات AI لإنشاء محتوى بصري وتحويل الصور أو الأوصاف إلى مشاهد ومخرجات ثلاثية الأبعاد أو فيديو، حسب الأداة المتاحة. يجب التمييز بين مخرجات الفيديو والمجسمات القابلة للتحرير.",
        },
        {
          id: "ai-2",
          title: "Meshy AI",
          year: 2023,
          url: "https://www.meshy.ai/",
          note: "إنشاء نماذج ثلاثية الأبعاد من النصوص أو الصور، مع أدوات لتوليد الخامات وتجهيز الأصول لاستخدامها في الألعاب والتصميم.",
        },
        {
          id: "ai-3",
          title: "Tripo AI",
          year: 2023,
          url: "https://www.tripo3d.ai/",
          note: "تحويل النصوص والصور إلى نماذج ثلاثية الأبعاد، مع إمكانيات لتجهيز المجسمات والخامات للاستخدام في تطبيقات 3D.",
        },
        {
          id: "ai-4",
          title: "Sloyd AI",
          year: 2023,
          url: "https://www.sloyd.ai/",
          note: "إنشاء وتخصيص نماذج ثلاثية الأبعاد بمساعدة AI، خاصة أصول الألعاب والعناصر والأغراض الجاهزة للتعديل.",
        },
        {
          id: "ai-5",
          title: "Rodin AI (Hyper3D)",
          year: 2024,
          url: "https://hyper3d.ai/",
          note: "توليد مجسمات ثلاثية الأبعاد من الصور أو النصوص، مع التركيز على التفاصيل وجودة الشكل والخامات.",
        },
        {
          id: "ai-6",
          title: "Stable Fast 3D",
          year: 2024,
          url: "https://stability.ai/",
          note: "نموذج AI لتحويل صورة واحدة إلى أصل ثلاثي الأبعاد مع تقدير الشكل والخامات، ويمكن استخدامه كنقطة بداية لتطوير المجسم.",
        },
        {
          id: "ai-7",
          title: "Microsoft TRELLIS",
          year: 2024,
          url: "https://github.com/microsoft/TRELLIS",
          note: "نموذج بحثي مفتوح المصدر لتوليد أصول ثلاثية الأبعاد من الصور أو النصوص، مع تمثيلات يمكن تحويلها إلى صيغ هندسية مناسبة لسير عمل 3D.",
        },
        {
          id: "ai-8",
          title: "Tencent Hunyuan3D",
          year: 2025,
          url: "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
          note: "نماذج مفتوحة المصدر لتوليد مجسمات ثلاثية الأبعاد من الصور أو الأوصاف، مع إمكانيات لتوليد الشكل والخامات.",
        },
        {
          id: "ai-9",
          title: "Microsoft TRELLIS.2",
          year: 2025,
          url: "https://github.com/microsoft/TRELLIS",
          note: "تطوير بحثي لتوليد أصول ثلاثية الأبعاد عالية التفاصيل من الصور، مع تمثيلات هندسية وخامات يمكن الاستفادة منها في مراحل الإنتاج.",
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
        title: "3D Software Navigation",
        note: "أنشئ مشروعًا بسيطًا داخل Blender وتدرب على التعامل مع Viewport وObject Mode وEdit Mode وTransform Tools وOutliner وProperties لفهم بيئة العمل الأساسية.",
      },
      {
        id: "practice-2",
        title: "Basic 3D Modeling",
        note: "صمم مجموعة من الأشكال البسيطة مثل الطاولة والكرسي والمصباح باستخدام Primitive Objects وعمليات Extrude وBevel وInset مع الحفاظ على تناسب الأبعاد.",
      },
      {
        id: "practice-3",
        title: "Hard Surface Modeling",
        note: "أنشئ مجسمًا لمنتج إلكتروني مثل سماعة أو جهاز تحكم باستخدام Polygon Modeling، مع الاهتمام بالحواف والتفاصيل وTopology المناسبة.",
      },
      {
        id: "practice-4",
        title: "Low Poly Modeling",
        note: "صمم مجموعة أصول Low Poly مثل الأشجار والصخور والمباني والأثاث، مع تقليل عدد الـPolygons والحفاظ على الشكل المميز لكل عنصر.",
      },
      {
        id: "practice-5",
        title: "High Poly Modeling",
        note: "أنشئ مجسمًا عالي التفاصيل لمنتج أو عنصر ميكانيكي، واستخدم Subdivision وSupporting Loops للوصول إلى أسطح دقيقة ونظيفة.",
      },
      {
        id: "practice-6",
        title: "Topology and Edge Flow",
        note: "أعد بناء مجسم موجود مع تنظيم Edge Loops وPolygon Flow، وتجنب الـN-gons غير المناسبة والتقاطعات التي تؤثر على الـShading أو Deformation.",
      },
      {
        id: "practice-7",
        title: "Organic Modeling",
        note: "صمم عنصرًا عضويًا مثل ثمرة فاكهة أو صخرة أو نبات باستخدام Sculpting أو Mesh Modeling، مع دراسة الشكل والحجم والتفاصيل الطبيعية.",
      },
      {
        id: "practice-8",
        title: "Digital Sculpting",
        note: "انحت رأس شخصية أو مجسمًا عضويًا باستخدام Sculpting Brushes، وتدرب على بناء Primary وSecondary وTertiary Forms تدريجيًا.",
      },
      {
        id: "practice-9",
        title: "Character Modeling",
        note: "أنشئ شخصية ثلاثية الأبعاد من Reference Images، واهتم بالنسب التشريحية وتوزيع التفاصيل وتكوين المجسم بصورة تسمح بتطويره لاحقًا.",
      },
      {
        id: "practice-10",
        title: "UV Unwrapping",
        note: "نفذ UV Unwrapping لمجسم منتج أو شخصية، وحدد Seams مناسبة وقلل Stretching ونظم UV Islands لاستغلال مساحة الـTexture Sheet.",
      },
      {
        id: "practice-11",
        title: "PBR Texturing",
        note: "أنشئ خامات واقعية لمجسم باستخدام Base Color وRoughness وMetallic وNormal Maps، واختبر استجابة الخامة تحت أكثر من إعداد إضاءة.",
      },
      {
        id: "practice-12",
        title: "Procedural Materials",
        note: "صمم خامة خشب أو معدن أو حجر باستخدام Procedural Nodes، واجعل خصائصها قابلة للتعديل بدل الاعتماد على Texture Image واحدة.",
      },
      {
        id: "practice-13",
        title: "Texture Baking",
        note: "انقل تفاصيل مجسم High Poly إلى Low Poly باستخدام Normal Baking، ثم اختبر النتيجة واكتشف أخطاء الـProjection والـArtifacts.",
      },
      {
        id: "practice-14",
        title: "Realistic Lighting",
        note: "أنشئ مشهد Product Lighting باستخدام Key Light وFill Light وRim Light، وجرّب توزيع مصادر الإضاءة للحصول على تفاصيل وظلال متوازنة.",
      },
      {
        id: "practice-15",
        title: "HDRI Lighting",
        note: "استخدم HDRI لإضاءة مجسم داخل مشهد ثلاثي الأبعاد، وقارن بين عدة بيئات إضاءة وتأثيرها على الانعكاسات والخامات.",
      },
      {
        id: "practice-16",
        title: "Camera Composition",
        note: "أنشئ عدة زوايا تصوير للمجسم نفسه باستخدام Focal Length وDepth of Field وCamera Framing، واختر التكوين الذي يوضح خصائص التصميم.",
      },
      {
        id: "practice-17",
        title: "Product Visualization",
        note: "صمم مشهدًا إعلانيًا لمنتج مثل زجاجة عطر أو ساعة أو جهاز إلكتروني، مع خامات واقعية وإضاءة احترافية وخلفية تخدم المنتج.",
      },
      {
        id: "practice-18",
        title: "Interior Visualization",
        note: "أنشئ مشهد غرفة داخلية يتضمن الأثاث والخامات والإضاءة والكاميرا، مع مراعاة الأبعاد الواقعية والتناسق بين العناصر.",
      },
      {
        id: "practice-19",
        title: "Exterior Visualization",
        note: "صمم واجهة مبنى أو مشهدًا معماريًا خارجيًا، وأضف البيئة المحيطة والنباتات والإضاءة الطبيعية لإنتاج Architectural Render متكامل.",
      },
      {
        id: "practice-20",
        title: "Environment Design",
        note: "أنشئ بيئة ثلاثية الأبعاد مثل غابة أو شارع أو مدينة خيالية، باستخدام Modular Assets وTerrain وVegetation وSet Dressing.",
      },
      {
        id: "practice-21",
        title: "Character Rigging",
        note: "أنشئ Rig بسيطًا لشخصية ثلاثية الأبعاد، وأضف Skeleton وControllers واختبر حركة المفاصل وتأثيرها على Mesh Deformation.",
      },
      {
        id: "practice-22",
        title: "3D Character Animation",
        note: "حرّك شخصية لتنفيذ حركة بسيطة مثل المشي أو الجلوس أو التقاط جسم، مع الاهتمام بالتوقيت والتوازن وPrinciples of Animation.",
      },
      {
        id: "practice-23",
        title: "Object Animation",
        note: "أنشئ Animation لمنتج أو جسم متحرك باستخدام Keyframes وGraph Editor، مع ضبط Easing وTiming للحصول على حركة طبيعية.",
      },
      {
        id: "practice-24",
        title: "Motion Graphics",
        note: "صمم إعلانًا قصيرًا ثلاثي الأبعاد باستخدام Typography وShapes وAnimated Objects، مع مزامنة الحركة مع الكاميرا والإيقاع البصري.",
      },
      {
        id: "practice-25",
        title: "Physics Simulation",
        note: "أنشئ محاكاة بسيطة لتصادم الأجسام أو سقوطها أو تفاعلها مع بعضها، واضبط Collision وRigid Body Settings للحصول على نتيجة مستقرة.",
      },
      {
        id: "practice-26",
        title: "Cloth Simulation",
        note: "أنشئ محاكاة لقماش أو ستارة أو قطعة ملابس باستخدام Cloth Simulation، واضبط Properties مثل Pressure وQuality وCollision.",
      },
      {
        id: "practice-27",
        title: "Particle and VFX Simulation",
        note: "أنشئ تأثيرًا بصريًا مثل الدخان أو الشرر أو تناثر الجسيمات، باستخدام Particle Systems أو Geometry Nodes أو أدوات المحاكاة المتاحة.",
      },
      {
        id: "practice-28",
        title: "Procedural Modeling",
        note: "أنشئ نظامًا إجرائيًا لتوليد عناصر متكررة مثل واجهة مبنى أو سور أو مجموعة أشجار، باستخدام Geometry Nodes أو أدوات Procedural Modeling.",
      },
      {
        id: "practice-29",
        title: "Real-Time 3D Asset Preparation",
        note: "جهز مجسمًا للاستخدام داخل Unreal Engine أو Unity، وراجع Polygon Count وUVs وMaterials وTexture Resolution وScale قبل الاستيراد.",
      },
      {
        id: "practice-30",
        title: "3D Web Asset Optimization",
        note: "جهز نموذجًا ثلاثي الأبعاد للعرض على الويب بصيغة GLB أو glTF، وقلل حجم الخامات وعدد الـPolygons واختبر تحميله وعرضه باستخدام عارض ثلاثي الأبعاد.",
      },
      {
        id: "practice-31",
        title: "Rendering and Post-Production",
        note: "أنتج Render نهائيًا لمشهد ثلاثي الأبعاد، واضبط Samples وResolution وDenoising وColor Management، ثم نفذ معالجة لونية بسيطة بعد التصدير.",
      },
      {
        id: "practice-32",
        title: "3D Portfolio Case Study",
        note: "جهز مشروعًا متكاملًا للـPortfolio يتضمن Reference Board وWireframe وClay Render وTexture Maps وFinal Renders، مع توضيح الأدوات والمراحل التي نفذتها.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Incorrect Object Scale",
        note: "قد تظهر المجسمات بأبعاد غير واقعية أو تتصرف بصورة غير متوقعة أثناء الـBevel أو Physics Simulation. راجع Object Dimensions وTransform Values، واستخدم Apply Scale عند الحاجة قبل تنفيذ العمليات الحساسة.",
      },
      {
        id: "troubleshooting-2",
        title: "Bad Topology",
        note: "ظهور تشوهات أو صعوبة في تعديل المجسم قد ينتج عن توزيع غير منظم للـVertices وEdges. افحص Edge Flow، وأعد بناء المناطق المتضررة، وتجنب الـPoles والـN-gons في المناطق التي تحتاج إلى Deformation أو Subdivision.",
      },
      {
        id: "troubleshooting-3",
        title: "Shading Artifacts",
        note: "ظهور بقع أو ظلال غير طبيعية على سطح المجسم قد يكون بسبب Normals غير صحيحة أو Topology معقدة أو إعدادات Shading غير مناسبة. افحص Face Orientation وNormals وAuto Smooth أو إعدادات البدائل المتاحة في البرنامج.",
      },
      {
        id: "troubleshooting-4",
        title: "Non-Manifold Geometry",
        note: "قد يفشل الطباعة ثلاثية الأبعاد أو بعض عمليات الـBoolean بسبب فتحات أو حواف غير متصلة في Mesh. استخدم Mesh Analysis أو 3D Print Toolbox لتحديد المناطق غير السليمة وإصلاحها.",
      },
      {
        id: "troubleshooting-5",
        title: "Boolean Operation Errors",
        note: "قد ينتج عن Boolean ثقوب أو أسطح مشوهة بسبب تداخل المجسمات أو ضعف الـTopology. تأكد من تقاطع الأجسام بصورة صحيحة، وراجع Normals وSolver Settings، ونظف الـMesh بعد العملية.",
      },
      {
        id: "troubleshooting-6",
        title: "Subdivision Surface Distortion",
        note: "ظهور انتفاخات أو فقدان حدة الحواف بعد تطبيق Subdivision قد ينتج عن غياب Supporting Loops أو توزيع غير متوازن للـPolygons. أعد تنظيم Edge Loops واستخدم Creases أو Support Edges حسب التصميم.",
      },
      {
        id: "troubleshooting-7",
        title: "Sculpting Surface Damage",
        note: "ظهور تموجات أو تكتلات غير مقصودة أثناء النحت قد يكون بسبب كثافة غير مناسبة للـMesh أو استخدام فرشاة قوية. استخدم Remesh عند الحاجة، واضبط Brush Strength وTopology مع الحفاظ على الأشكال الأساسية.",
      },
      {
        id: "troubleshooting-8",
        title: "UV Stretching",
        note: "ظهور تفاصيل الخامة ممدودة أو مضغوطة على المجسم يدل على مشكلة في UV Layout. راجع UV Seams وUnwrap Method، وافحص Stretching باستخدام أدوات العرض المخصصة.",
      },
      {
        id: "troubleshooting-9",
        title: "Overlapping UV Islands",
        note: "تداخل UV Islands قد يؤدي إلى تكرار أو تداخل تفاصيل الخامة أثناء الـBaking أو Texturing. افحص توزيع الجزر، وحدد ما إذا كان التداخل مقصودًا، ثم أعد تنظيم UV Layout.",
      },
      {
        id: "troubleshooting-10",
        title: "Texture Seams",
        note: "ظهور خطوط واضحة بين أجزاء الخامة قد يكون نتيجة UV Seams أو اختلاف الألوان عند حدود الـTexture أو إعدادات Padding غير كافية. افحص الـUV Borders وزد Texture Padding واختبر الخامة على المجسم.",
      },
      {
        id: "troubleshooting-11",
        title: "Incorrect Normal Map",
        note: "قد تظهر تفاصيل معكوسة أو إضاءة غير طبيعية عند استخدام Normal Map بسبب اختلاف Tangent Space أو Channel Orientation أو إعدادات Baking. راجع إعدادات التصدير والاستيراد وتوافقها بين الأدوات.",
      },
      {
        id: "troubleshooting-12",
        title: "Texture Resolution Problems",
        note: "ظهور خامات مشوشة أو منخفضة الجودة قد يكون بسبب Texture Resolution صغيرة أو توزيع غير متوازن لمساحة UV. راجع Texel Density وحدد الأجزاء التي تحتاج إلى دقة أعلى.",
      },
      {
        id: "troubleshooting-13",
        title: "Unrealistic Materials",
        note: "ظهور خامات بلاستيكية أو معدنية بصورة غير مقنعة قد ينتج عن قيم غير صحيحة لـRoughness وMetallic أو ضعف التفاصيل. استخدم مراجع واقعية وقارن استجابة الخامة تحت إضاءة مختلفة.",
      },
      {
        id: "troubleshooting-14",
        title: "Missing Textures After Export",
        note: "قد تظهر المجسمات بدون خامات عند نقلها إلى برنامج آخر بسبب عدم تضمين الملفات أو اختلاف مساراتها أو عدم توافق الخامات. راجع Texture Paths وExport Settings، واستخدم Pack Resources أو Embed Textures عند دعم الصيغة لذلك.",
      },
      {
        id: "troubleshooting-15",
        title: "Unnatural Lighting",
        note: "قد يبدو المشهد مسطحًا أو شديد السطوع أو بلا عمق بسبب توزيع غير متوازن للإضاءة. راجع اتجاه الضوء وشدته وحجمه وColor Temperature، واستخدم Reference Images لمقارنة النتيجة.",
      },
      {
        id: "troubleshooting-16",
        title: "Noise in Render",
        note: "ظهور نقاط وضوضاء في الصورة النهائية قد يكون بسبب قلة Samples أو ضعف الإضاءة أو إعدادات غير مناسبة للـRender Engine. زد Samples تدريجيًا، واضبط Denoising، وراجع مصادر الضوضاء قبل زيادة وقت الرندر.",
      },
      {
        id: "troubleshooting-17",
        title: "Overexposed or Underexposed Render",
        note: "فقدان تفاصيل المناطق الفاتحة أو الداكنة قد ينتج عن Exposure أو Light Intensity غير مناسبين. راجع Color Management وExposure وLight Power، واستخدم Histogram أو مقارنة بصرية مع مرجع.",
      },
      {
        id: "troubleshooting-18",
        title: "Fireflies in Rendering",
        note: "ظهور نقاط شديدة السطوع في مناطق الظل قد ينتج عن بعض مسارات الإضاءة والانعكاسات. افحص مصادر الإضاءة والخامات اللامعة، واستخدم إعدادات Sampling وClamping المناسبة إذا كان محرك الرندر يدعمها.",
      },
      {
        id: "troubleshooting-19",
        title: "Long Rendering Time",
        note: "تأخر إنتاج الصورة النهائية قد يكون بسبب كثرة Samples أو ارتفاع Resolution أو تعقيد المشهد والخامات. حدد العناصر الأكثر استهلاكًا للموارد، واستخدم Render Previews وInstancing وDenoising قبل رفع جودة الرندر النهائي.",
      },
      {
        id: "troubleshooting-20",
        title: "Viewport Performance Issues",
        note: "بطء التعامل مع المشهد قد ينتج عن كثرة المجسمات أو الخامات الثقيلة أو Modifier Stack معقد. استخدم Simplify وViewport Display Settings وProxy Objects، وأخفِ العناصر غير المطلوبة أثناء العمل.",
      },
      {
        id: "troubleshooting-21",
        title: "Missing or Broken Rig Controls",
        note: "قد لا تعمل وحدات التحكم في الشخصية بصورة صحيحة بسبب Constraints أو Parenting أو Bone Relationships غير سليمة. افحص Rig Hierarchy وConstraints وBone Names واختبر الحركة في Pose Mode.",
      },
      {
        id: "troubleshooting-22",
        title: "Character Deformation Problems",
        note: "ظهور تشوهات عند تحريك الشخصية قد ينتج عن توزيع غير صحيح للـWeights أو تصميم Topology غير مناسب للمفاصل. نفذ Weight Painting، واختبر نطاقات الحركة، وأصلح المناطق التي تتأثر بصورة غير طبيعية.",
      },
      {
        id: "troubleshooting-23",
        title: "Animation Jitter",
        note: "ظهور اهتزاز أو حركة غير مستقرة قد يكون بسبب Keyframes متقاربة أو Curves غير منتظمة أو تعارض بين Controllers. افحص Graph Editor وInterpolation وConstraints، وقارن الحركة إطارًا بإطار.",
      },
      {
        id: "troubleshooting-24",
        title: "Unnatural Animation Timing",
        note: "قد تبدو الحركة سريعة أو بطيئة أو بلا وزن بسبب ضعف Timing وSpacing. راجع توزيع Keyframes واستخدم Animation Principles مثل Anticipation وFollow Through وEase In وEase Out.",
      },
      {
        id: "troubleshooting-25",
        title: "Cloth Simulation Clipping",
        note: "اختراق القماش لجسم الشخصية أو الأجسام المحيطة قد يكون بسبب Collision Settings أو سماكة القماش أو ضعف جودة المحاكاة. راجع Collision Distance وQuality Steps وScale، واختبر المحاكاة تدريجيًا.",
      },
      {
        id: "troubleshooting-26",
        title: "Unstable Physics Simulation",
        note: "قد تقفز الأجسام أو تخترق بعضها أو تتحرك بصورة غير واقعية بسبب إعدادات Collision أو Mass أو Solver Steps. افحص Scale وCollision Shapes وSimulation Quality، وابدأ بمشهد اختبار صغير.",
      },
      {
        id: "troubleshooting-27",
        title: "Procedural Geometry Errors",
        note: "قد ينتج عن Geometry Nodes أو Procedural Systems مجسمات مكررة أو متقاطعة أو غير منتظمة بسبب قيم Inputs أو ترتيب العمليات. اختبر كل Node Group منفردًا، وراجع Geometry Flow وInstance Transformations.",
      },
      {
        id: "troubleshooting-28",
        title: "Asset Import and Export Issues",
        note: "قد تتغير Scale أو Orientation أو Materials عند نقل الملفات بين Blender وMaya وUnreal Engine أو Unity. راجع Units وAxis Orientation وApplied Transforms وMaterial Compatibility وإعدادات صيغة التصدير.",
      },
      {
        id: "troubleshooting-29",
        title: "Real-Time 3D Performance Problems",
        note: "قد ينخفض معدل الإطارات عند عرض المشهد داخل Unreal Engine أو Unity بسبب كثرة Polygons أو Draw Calls أو Textures عالية الدقة. استخدم LODs وInstancing وTexture Compression وProfiling لتحديد الاختناقات.",
      },
      {
        id: "troubleshooting-30",
        title: "GLB and Web 3D Display Issues",
        note: "قد يظهر المجسم بصورة مختلفة أو لا يعمل عند عرضه في متصفح الويب بسبب خامات غير مدعومة أو حجم ملف كبير أو مشاكل في Animation وTexture Embedding. اختبر GLB في عارض glTF، وراجع Material Compatibility وCompression وAsset Optimization.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة ThreeD Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Reviewing Project Briefs and References",
          url: "https://www.artstation.com/learning",
          note: "يبدأ اليوم بمراجعة متطلبات المشروع والـReference Images والأبعاد والمخرجات المطلوبة، ثم يتأكد من فهم نوع المجسم ومستوى التفاصيل والصيغة النهائية للتسليم.",
        },
        {
          id: "junior-day-2",
          title: "Organizing 3D Project Files",
          url: "https://docs.blender.org/manual/en/latest/files/index.html",
          note: "ينظم ملفات المشروع والمراجع والخامات والمجسمات داخل مجلدات واضحة، ويتأكد من تسمية العناصر والـCollections بصورة تسهل على باقي أعضاء الفريق متابعة العمل.",
        },
        {
          id: "junior-day-3",
          title: "Creating Basic 3D Models",
          url: "https://docs.blender.org/manual/en/latest/modeling/index.html",
          note: "ينفذ مجسمات أساسية وفق التصميمات والمراجع المعتمدة، ويهتم بالأبعاد والنسب والشكل العام قبل الانتقال إلى التفاصيل الدقيقة.",
        },
        {
          id: "junior-day-4",
          title: "Refining Mesh Geometry",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/mesh_analysis.html",
          note: "يراجع المجسمات التي أنشأها ويعدل Topology وEdge Loops وNormals، ويعالج التشوهات قبل تسليم النموذج للمراجعة.",
        },
        {
          id: "junior-day-5",
          title: "Applying Materials and Textures",
          url: "https://docs.blender.org/manual/en/latest/render/materials/index.html",
          note: "يطبق الخامات المعتمدة على المجسمات، ويضبط Base Color وRoughness وMetallic ويتأكد من ظهور المواد بصورة مناسبة تحت إضاءة المشهد.",
        },
        {
          id: "junior-day-6",
          title: "Preparing UV Maps",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/uv/index.html",
          note: "ينفذ UV Unwrapping للأصول المطلوبة، ويراجع Seams وTexture Stretching وUV Layout قبل إرسال الملفات إلى مرحلة Texturing أو Baking.",
        },
        {
          id: "junior-day-7",
          title: "Building Simple 3D Scenes",
          url: "https://docs.blender.org/manual/en/latest/scene_layout/index.html",
          note: "يجمع المجسمات داخل مشهد ثلاثي الأبعاد، وينظم مواقع العناصر والخلفيات والكاميرات وفق التكوين المطلوب من Art Director أو Senior Designer.",
        },
        {
          id: "junior-day-8",
          title: "Setting Up Basic Lighting",
          url: "https://docs.blender.org/manual/en/latest/render/lights/index.html",
          note: "يضبط مصادر الإضاءة الأساسية داخل المشهد ويجرب زوايا واتجاهات مختلفة للوصول إلى وضوح جيد للمجسمات والخامات.",
        },
        {
          id: "junior-day-9",
          title: "Creating Preview Renders",
          url: "https://docs.blender.org/manual/en/latest/render/index.html",
          note: "ينتج صورًا تجريبية منخفضة الجودة لمراجعة التكوين والخامات والإضاءة قبل تنفيذ الرندر النهائي واستهلاك وقت المعالجة.",
        },
        {
          id: "junior-day-10",
          title: "Making Feedback Revisions",
          url: "https://www.artstation.com/learning",
          note: "ينفذ ملاحظات Senior 3D Designer أو Art Director، مثل تعديل الأبعاد أو الخامات أو الإضاءة أو زاوية الكاميرا، ثم يعرض النسخة المعدلة للمراجعة.",
        },
        {
          id: "junior-day-11",
          title: "Preparing 3D Assets for Animation",
          url: "https://docs.blender.org/manual/en/latest/animation/armatures/index.html",
          note: "يجهز المجسمات التي ستدخل مرحلة Animation، ويراجع Pivot Points وObject Hierarchy وأسماء العناصر والتجهيزات المطلوبة من فريق التحريك.",
        },
        {
          id: "junior-day-12",
          title: "Exporting and Testing Assets",
          url: "https://docs.blender.org/manual/en/latest/files/import_export/index.html",
          note: "يصدر المجسمات بالصيغة المطلوبة مثل FBX أو OBJ أو GLB، ثم يختبر فتحها داخل البرنامج أو المحرك المستهدف ويتأكد من سلامة الخامات والـScale.",
        },
        {
          id: "junior-day-13",
          title: "Maintaining Asset Quality",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/index.html",
          note: "يراجع الملفات النهائية للتأكد من نظافة المشهد وعدم وجود عناصر غير مستخدمة أو خامات مفقودة أو أخطاء في التسمية والتصدير.",
        },
        {
          id: "junior-day-14",
          title: "Updating the 3D Portfolio",
          url: "https://www.artstation.com/",
          note: "يختار الأعمال التي تم الانتهاء منها، ويجهز صورًا توضح المجسم من أكثر من زاوية مع لقطات Wireframe أو Clay Render عند الحاجة لإظهار جودة التنفيذ.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Defining the 3D Production Approach",
          url: "https://www.blender.org/features/",
          note: "يراجع أهداف المشروع والمخرجات المطلوبة، ويحدد أسلوب الإنتاج المناسب ونوع البرامج والـPipeline ومستوى التفاصيل المطلوب وفق الميزانية والوقت والاستخدام النهائي.",
        },
        {
          id: "senior-day-2",
          title: "Reviewing Visual Direction and References",
          url: "https://www.artstation.com/learning",
          note: "يحلل المراجع البصرية مع Art Director أو Creative Director، ويحدد الشكل الفني للمشروع من حيث الأسلوب والتكوين والخامات والإضاءة ومستوى الواقعية.",
        },
        {
          id: "senior-day-3",
          title: "Planning Asset Production",
          url: "https://www.autodesk.com/solutions/production-management",
          note: "يقسم المشهد أو المشروع إلى Assets ومراحل إنتاج واضحة، ويحدد أولويات النمذجة والخامات والـRigging والأنيميشن والرندر حسب احتياجات التسليم.",
        },
        {
          id: "senior-day-4",
          title: "Establishing Modeling Standards",
          url: "https://docs.blender.org/manual/en/latest/modeling/index.html",
          note: "يحدد معايير Topology وPolygon Budgets وNaming Conventions وScale وAsset Organization، لضمان اتساق المجسمات وسهولة استخدامها داخل المشروع.",
        },
        {
          id: "senior-day-5",
          title: "Creating Complex 3D Assets",
          url: "https://www.youtube.com/@PixologicZBrush",
          note: "ينفذ الأصول الأكثر تعقيدًا التي تحتاج إلى خبرة متقدمة في Hard Surface Modeling أو Organic Modeling أو Digital Sculpting، مع معالجة المشكلات الفنية أثناء الإنتاج.",
        },
        {
          id: "senior-day-6",
          title: "Supervising Texturing and Materials",
          url: "https://learn.substance3d.com/",
          note: "يراجع جودة الخامات وPBR Workflow وUV Layout وBaking Results، ويتأكد من توافق المواد مع محرك الرندر أو المنصة التي سيستخدم فيها المشروع.",
        },
        {
          id: "senior-day-7",
          title: "Developing Lighting and Rendering Direction",
          url: "https://docs.blender.org/manual/en/latest/render/lights/index.html",
          note: "يحدد أسلوب الإضاءة والكاميرات والـRender Settings، ويجرب إعدادات مختلفة للوصول إلى التوازن بين الجودة البصرية ووقت الإنتاج.",
        },
        {
          id: "senior-day-8",
          title: "Reviewing Animation and Simulation",
          url: "https://docs.blender.org/manual/en/latest/animation/index.html",
          note: "يراجع حركة الشخصيات والأجسام والمحاكاة، ويتأكد من سلامة Rigging وDeformation وTiming وPhysics قبل اعتماد اللقطات النهائية.",
        },
        {
          id: "senior-day-9",
          title: "Optimizing 3D Production Pipeline",
          url: "https://www.sidefx.com/learn/",
          note: "يحلل مراحل الإنتاج التي تستهلك وقتًا أو موارد أكثر من اللازم، ويطور استخدام Asset Libraries وProcedural Tools وAutomation لتقليل العمل المتكرر.",
        },
        {
          id: "senior-day-10",
          title: "Managing Real-Time and Game Assets",
          url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/optimizing-content-size-in-unreal-engine",
          note: "يراجع تجهيز الأصول لمحركات الألعاب والتجارب التفاعلية، ويحدد معايير LODs وTexture Resolution وDraw Calls وCollision وPerformance Budgets.",
        },
        {
          id: "senior-day-11",
          title: "Conducting Technical and Visual Reviews",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/mesh_analysis.html",
          note: "يفحص ملفات الفريق من ناحية الجودة البصرية وسلامة المجسمات والخامات والـUVs والإضاءة والتصدير، ويقدم ملاحظات محددة قابلة للتنفيذ.",
        },
        {
          id: "senior-day-12",
          title: "Coordinating with Other Departments",
          url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/importing-assets-directly-into-unreal-engine",
          note: "يتواصل مع Art Directors وGame Developers وArchitects وProduct Designers وMotion Designers حسب المشروع، لحل مشكلات التوافق بين الأصول ثلاثية الأبعاد وباقي مراحل الإنتاج.",
        },
        {
          id: "senior-day-13",
          title: "Handling Complex Production Issues",
          url: "https://docs.blender.org/manual/en/latest/troubleshooting/index.html",
          note: "يتعامل مع مشكلات مثل Render Failures وSimulation Instability وAsset Compatibility وPerformance Bottlenecks، ويحدد السبب الجذري قبل اعتماد الحل.",
        },
        {
          id: "senior-day-14",
          title: "Managing Client and Stakeholder Revisions",
          url: "https://www.autodesk.com/solutions/production-management",
          note: "يراجع ملاحظات العميل أو أصحاب المشروع، ويحدد التعديلات الضرورية وتأثيرها على الوقت والجودة، ثم يوزع المهام ويتابع تنفيذ النسخ المعدلة.",
        },
        {
          id: "senior-day-15",
          title: "Mentoring Junior 3D Designers",
          url: "https://www.artstation.com/learning",
          note: "يراجع أعمال المصممين الأقل خبرة ويوجههم في Modeling وTopology وTexturing وLighting، ويشرح أسباب المشكلات الفنية وكيفية تجنب تكرارها.",
        },
        {
          id: "senior-day-16",
          title: "Evaluating New 3D Tools and Techniques",
          url: "https://www.sidefx.com/learn/",
          note: "يختبر أدوات وتقنيات جديدة مثل Procedural Modeling وAI-Assisted Workflows وReal-Time Rendering، ويقيم مدى فائدتها الفعلية في تحسين الإنتاج.",
        },
        {
          id: "senior-day-17",
          title: "Approving Final Deliverables",
          url: "https://docs.blender.org/manual/en/latest/files/import_export/index.html",
          note: "يعتمد النسخ النهائية بعد مراجعة الجودة والأبعاد والصيغ والخامات والـAnimations، ويتأكد من مطابقة الملفات لمتطلبات العميل أو فريق التطوير.",
        },
        {
          id: "senior-day-18",
          title: "Planning Team Work and Production Capacity",
          url: "https://www.atlassian.com/software/jira",
          note: "يتابع تقدم المشروعات ويوزع المهام وفق مهارات أعضاء الفريق، ويقدر وقت التنفيذ والمخاطر الفنية ويحدد احتياجات الإنتاج للفترة القادمة.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Design Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي للبحث عن الاتجاهات البصرية وتحليل المراجع وتطوير الأفكار قبل بدء التصميم ثلاثي الأبعاد.",
          days: [
            {
              id: "ai-research-1",
              title: "Researching 3D Design Directions",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل الـProject Brief وتحويل متطلبات العميل إلى اتجاهات تصميمية واضحة، ويبحث عن أساليب مثل Minimalist وFuturistic وOrganic وIndustrial Design، ثم يقارنها بطبيعة المشروع والجمهور المستهدف.",
            },
            {
              id: "ai-research-2",
              title: "Collecting Visual References",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لتوليد أفكار وصور مرجعية أولية للأشكال والألوان والخامات والإضاءة، ثم يقارن النتائج بمراجع حقيقية من ArtStation وBehance قبل اعتماد أي اتجاه بصري.",
            },
            {
              id: "ai-research-3",
              title: "Exploring 3D Modeling Techniques",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن تقنيات Modeling وTexturing وLighting المناسبة لطبيعة التصميم، ومقارنة البرامج والـWorkflows مثل Blender وCinema 4D وMaya و3ds Max، مع الرجوع إلى التوثيق الرسمي للتحقق من المعلومات.",
            },
            {
              id: "ai-research-4",
              title: "Exploring Materials and Surface References",
              url: "https://www.adobe.com/products/substance3d.html",
              note: "يبحث عن أنواع الخامات وخصائصها الفيزيائية باستخدام مراجع Substance 3D، ويحدد خصائص مثل Roughness وMetallic وNormal Details وDisplacement قبل تنفيذ المواد داخل مشهد التصميم.",
            },
            {
              id: "ai-research-5",
              title: "Generating Early Design Concepts",
              url: "https://www.meshy.ai/",
              note: "يختبر أفكارًا أولية باستخدام Meshy لتحويل Text أو Images إلى نماذج ثلاثية الأبعاد استكشافية، ويستخدم النتائج لفهم الحجم والشكل العام والاتجاه البصري، وليس باعتبارها بالضرورة نماذج نهائية جاهزة للتسليم.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted 3D Design Analysis",
          description:
            "استخدام AI لمراجعة التصميمات وتحليل الأبعاد والتكوين والخامات والإضاءة ومدى توافق النتيجة مع متطلبات المشروع.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyzing Design Requirements",
              url: "https://claude.ai/",
              note: "يرفع الـBrief والملاحظات والمواصفات إلى Claude لتحويلها إلى Design Requirements قابلة للمراجعة، مثل الأبعاد المطلوبة والوظيفة والشكل والخامات والقيود الفنية، ثم يتأكد من عدم وجود تعارض بين المتطلبات قبل بدء التنفيذ.",
            },
            {
              id: "ai-analysis-2",
              title: "Evaluating Visual Composition",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتحليل صور الـPreview من ناحية التكوين البصري وتوزيع العناصر والتوازن والألوان ووضوح العنصر الرئيسي، ويقارن الملاحظات بالـArt Direction المعتمد قبل تعديل المشهد.",
            },
            {
              id: "ai-analysis-3",
              title: "Reviewing 3D Model Geometry",
              url: "https://www.blender.org/",
              note: "يستخدم أدوات Blender للتحقق من شكل المجسم والـMesh وNormals وTopology، ويمكنه الاستعانة بمساعد AI لشرح المشكلات واقتراح حلول، لكنه يعتمد على الفحص الفعلي داخل البرنامج للتأكد من سلامة النموذج.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyzing Materials and Lighting",
              url: "https://www.adobe.com/products/substance3d-sampler.html",
              note: "يراجع صور الرندر والخامات بمساعدة AI لتحديد مشكلات مثل اختلاف مظهر المواد عن المرجع أو ضعف التباين أو انعكاسات غير مناسبة، ثم يختبر التعديلات داخل برنامج التصميم وتحت ظروف الإضاءة الفعلية للمشهد.",
            },
            {
              id: "ai-analysis-5",
              title: "Evaluating Real-Time Design Performance",
              url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/",
              note: "عند تصميم مشاهد تفاعلية أو أصول لمحركات الألعاب، يستخدم Unreal Engine Profiler وأدوات التحليل لمراجعة استهلاك الذاكرة ووقت الإطار والخامات والـDraw Calls، ويستعين بـAI لفهم أسباب المشكلات واقتراح تحسينات قابلة للاختبار.",
            },
          ],
        },

        production: {
          title: "AI-Assisted 3D Design Production",
          description:
            "استخدام أدوات AI في إنتاج الأفكار والمجسمات والخامات والمشاهد ثلاثية الأبعاد، مع مراجعة المصمم وتطوير النتائج داخل برامج الإنتاج.",
          days: [
            {
              id: "ai-production-1",
              title: "Generating 3D Design Concepts",
              url: "https://www.midjourney.com/",
              note: "يستخدم Midjourney لتوليد Concept Images من وصف المشروع، ويجرب أكثر من اتجاه للشكل والألوان والخامات والتكوين، ثم يختار التصميم المناسب ويستخدمه كمرجع أثناء بناء النموذج ثلاثي الأبعاد.",
            },
            {
              id: "ai-production-2",
              title: "Generating 3D Models from Text and Images",
              url: "https://www.meshy.ai/",
              note: "يستخدم Meshy لتحويل وصف نصي أو صورة مرجعية إلى 3D Model مبدئي، ثم يراجع الأبعاد والـGeometry والـUVs ويعدل النموذج داخل Blender أو Maya قبل استخدامه في المشروع.",
            },
            {
              id: "ai-production-3",
              title: "Creating Alternative 3D Model Versions",
              url: "https://www.tripo3d.ai/",
              note: "يستخدم Tripo لتوليد بدائل متعددة للمجسمات من النصوص أو الصور، ويقارن النسب والتفاصيل والشكل العام، ثم يختار النسخة الأقرب للـDesign Brief ويجهزها للتحسين داخل برنامج النمذجة.",
            },
            {
              id: "ai-production-4",
              title: "Generating and Refining Materials",
              url: "https://www.adobe.com/products/substance3d-sampler.html",
              note: "يستخدم Substance 3D Sampler لتحويل الصور المرجعية إلى مواد وخامات رقمية، والاستفادة من أدوات AI في إنشاء أو تعديل الخامات وخرائط المواد، ثم يراجع Base Color وNormal وRoughness وMetallic داخل برنامج التصميم.",
            },
            {
              id: "ai-production-5",
              title: "Creating AI-Assisted 3D Scenes",
              url: "https://www.spline.design/",
              note: "يستخدم Spline لبناء مشاهد وعناصر ثلاثية الأبعاد تفاعلية، والاستفادة من إمكانيات AI المتاحة لتسريع إنشاء الأفكار والأشكال، ثم يضبط ترتيب العناصر والخامات والحركة والتفاعل وفق متطلبات العرض.",
            },
            {
              id: "ai-production-6",
              title: "Preparing Visual Presentations",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Adobe Firefly للمساعدة في تجهيز خلفيات وعناصر بصرية مساندة لعرض التصميم، ثم يدمجها مع صور الرندر النهائية بعد مراجعة التناسق البصري وعدم تغيير خصائص التصميم الأصلي أو تقديم عناصر مولدة باعتبارها جزءًا منفذًا من المجسم.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted 3D Design Automation",
          description:
            "أتمتة المهام المتكررة في تنظيم ملفات التصميم وإنتاج النسخ التجريبية وتصدير الأصول وإعداد التقارير باستخدام AI وواجهات البرامج.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating 3D Design Tasks with Python",
              url: "https://docs.blender.org/api/current/",
              note: "يستخدم Blender Python API مع Claude Code أو GitHub Copilot لإنشاء Scripts تنفذ مهام متكررة مثل إنشاء Collections وتسميات العناصر وضبط إعدادات المشهد وتجهيز كاميرات العرض، ثم يختبر السكربت على نسخة من المشروع قبل تشغيله على الملفات الأساسية.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Asset Generation Workflows",
              url: "https://www.meshy.ai/api",
              note: "يربط Meshy API مع أدوات البرمجة لتشغيل عمليات توليد المجسمات من الصور أو النصوص ضمن Workflow منظم، ويحفظ النتائج ويراجع حالة التوليد والملفات الناتجة قبل إدخالها إلى مشروع التصميم.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Material Preparation",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using/home",
              note: "ينظم خطوات تجهيز الخامات ومعالجتها وتصديرها، ويستخدم Scripts أو أدوات الأتمتة المتاحة لتوحيد أسماء الملفات وصيغ Texture Maps ومقاسات الصور، ثم يتحقق من توافقها مع البرنامج أو محرك الرندر المستهدف.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Design Review and Feedback",
              url: "https://syncsketch.com/",
              note: "يستخدم SyncSketch لمشاركة صور ولقطات التصميم واستقبال التعليقات المرتبطة بمناطق محددة، ويمكنه ربط مراحل المراجعة بأدوات مثل n8n لإرسال التنبيهات وتحديث حالة المهام وتسجيل الملاحظات.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Render and Export Preparation",
              url: "https://docs.blender.org/manual/en/latest/render/index.html",
              note: "يكتب Scripts بمساعدة AI لتجهيز Render Settings وتصدير الصور والملفات بصيغ محددة وإنشاء نسخ Preview، مع إضافة فحوصات للتأكد من وجود الكاميرات والخامات والملفات المطلوبة قبل اعتماد عملية التصدير.",
            },
            {
              id: "ai-automation-6",
              title: "Building Connected Design Workflows",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط أدوات إدارة المهام ومشاركة الملفات وخدمات AI، مثل استقبال طلب تصميم جديد وتسجيل بياناته وإرسال المراجع للفريق وإنشاء مهمة مراجعة، مع الاحتفاظ بموافقة المصمم قبل أي تغيير على ملفات الإنتاج.",
            },
          ],
        },

        appBuilder: {
          title: "AI 3D Design Builders",
          description:
            "استخدام منصات بناء وتصميم المشاهد ثلاثية الأبعاد المدعومة بالذكاء الاصطناعي لإنشاء النماذج والبيئات والعروض التفاعلية بسرعة، ثم تطوير النتائج إلى مخرجات مناسبة للمشروع.",
          days: [
            {
              id: "ai-builder-1",
              title: "Building 3D Models with AI",
              url: "https://www.meshy.ai/",
              note: "ينشئ مجسمات ثلاثية الأبعاد باستخدام Text-to-3D أو Image-to-3D في Meshy، ويحدد نوع الأصل ومستوى التفاصيل، ثم يراجع الـMesh والـTextures ويصدر النموذج لاستكمال العمل داخل Blender أو محرك الألعاب.",
            },
            {
              id: "ai-builder-2",
              title: "Building 3D Assets with Tripo",
              url: "https://www.tripo3d.ai/",
              note: "يستخدم Tripo لبناء نماذج ثلاثية الأبعاد من الصور أو الوصف النصي، ويستفيد من إمكانيات توليد النماذج ومعالجتها وتجهيزها، ثم يختبر جودة الـTopology والـUVs والملاءمة للاستخدام النهائي.",
            },
            {
              id: "ai-builder-3",
              title: "Creating Interactive 3D Experiences",
              url: "https://www.spline.design/",
              note: "يبني مشاهد وعروضًا ثلاثية الأبعاد تفاعلية باستخدام Spline، ويضيف العناصر والخامات والحركة والتفاعلات، ثم يجهز التصميم للعرض على الويب أو دمجه داخل واجهة موقع.",
            },
            {
              id: "ai-builder-4",
              title: "Building Procedural 3D Designs",
              url: "https://www.blender.org/",
              note: "يستخدم Blender مع Python Scripts مولدة بمساعدة Claude Code أو Cursor لإنشاء نماذج ومشاهد Procedural قابلة لتغيير الأبعاد والخامات والتفاصيل من خلال Parameters، ويختبر أكثر من نسخة للوصول إلى التصميم المطلوب.",
            },
            {
              id: "ai-builder-5",
              title: "Building AI-Generated 3D Environments",
              url: "https://lumalabs.ai/",
              note: "يستكشف إمكانيات Luma AI في إنشاء وتحويل المحتوى البصري إلى تجارب ومشاهد ثلاثية الأبعاد، ويستخدم النتائج كمرجع أو مادة أولية لتطوير البيئة، مع مراجعة دقة التفاصيل وقابلية الاستخدام في الـPipeline.",
            },
            {
              id: "ai-builder-6",
              title: "Publishing 3D Design Experiences",
              url: "https://docs.spline.design/",
              note: "يجهز المشاهد التفاعلية المنشأة في Spline للنشر أو الدمج في صفحات الويب، ويراجع استجابة العناصر والتفاعلات وسرعة التحميل والتوافق مع الشاشات المختلفة قبل التسليم.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent for 3D Design",
          description:
            "توظيف Coding Agent يمتلك صلاحية الوصول إلى ملفات المشروع وأدوات التصميم وواجهات البرمجة لتنفيذ مهام متعددة الخطوات، مع مراجعة المصمم للنتائج الفنية والبصرية.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Analyzing 3D Project Files",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يستخدم Claude Code أو Cursor Agent للوصول إلى ملفات المشروع وقراءة Scripts وإعدادات المشهد والـAsset Structure، ثم يطلب منه إعداد تقرير عن تنظيم الملفات والمكونات والمشكلات المحتملة قبل اقتراح أي تغييرات.",
            },
            {
              id: "ai-agent-single-2",
              title: "Generating 3D Modeling Scripts",
              url: "https://docs.blender.org/api/current/",
              note: "يطلب من Claude Code أو Cursor إنشاء Python Scripts باستخدام Blender API لتنفيذ مهام مثل بناء أشكال Parametric وتعديل أبعاد المجسمات وإنشاء Materials وتنظيم Collections، ثم يشغل السكربت على نسخة تجريبية ويفحص النتيجة داخل Blender.",
            },
            {
              id: "ai-agent-single-3",
              title: "Building and Modifying 3D Scenes",
              url: "https://docs.blender.org/api/current/",
              note: "يكلف الـAgent بإنشاء أو تعديل عناصر المشهد من خلال Blender Python API، مثل إضافة Objects وضبط Transform Values وتوزيع العناصر وإعداد الكاميرات والإضاءة، ثم يراجع المصمم النتيجة بصريًا قبل اعتمادها.",
            },
            {
              id: "ai-agent-single-4",
              title: "Preparing Materials and Textures",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using/home",
              note: "يستخدم الـAgent للمساعدة في تنظيم ملفات الخامات وتوليد Scripts لإعداد Materials وربط Texture Maps داخل المشهد، ويتأكد من صحة مسارات الملفات وإعدادات الخامات وظهورها بشكل سليم في الرندر.",
            },
            {
              id: "ai-agent-single-5",
              title: "Automating Asset Quality Checks",
              url: "https://docs.blender.org/api/current/",
              note: "يطلب من الـAgent فحص ملفات المشروع من خلال Scripts للتحقق من العناصر غير المستخدمة والخامات المفقودة وأسماء Objects والـScale والـExport Settings، ثم ينشئ قائمة بالمشكلات التي تحتاج إلى مراجعة بشرية.",
            },
            {
              id: "ai-agent-single-6",
              title: "Preparing Final Design Deliverables",
              url: "https://docs.blender.org/manual/en/latest/files/import_export/index.html",
              note: "يكلف الـAgent بتجهيز عمليات التصدير المتكررة وإنشاء نسخ من الملفات بالصيغة المطلوبة وإعداد تقارير بالمخرجات، ثم يختبر المصمم الملفات داخل البرنامج أو المحرك المستهدف ويتأكد من مطابقتها لمتطلبات العميل.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent 3D Design Workflow",
          description:
            "تقسيم دورة التصميم ثلاثي الأبعاد بين Agents متخصصة في البحث والتحليل والتنفيذ والإشراف، باستخدام Orchestration Framework لتنسيق المهام ومراجعة النتائج قبل اعتمادها.",
          agents: {
            researchAgent: {
              title: "3D Design Research Agent",
              description:
                "مسؤول عن جمع المراجع وتحليل متطلبات المشروع واقتراح الاتجاهات البصرية والتقنيات المناسبة للتصميم.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collecting Project Requirements and References",
                  url: "https://chatgpt.com/",
                  note: "يستقبل الـProject Brief ويستخرج منه نوع التصميم والاستخدام النهائي والأبعاد والأسلوب البصري والقيود الفنية، ثم يجمع مراجع من مصادر مثل ArtStation وBehance ويصنفها حسب الشكل والخامات والألوان والإضاءة.",
                },
                {
                  id: "multi-research-2",
                  title: "Exploring Modeling and Material Options",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن طرق النمذجة والخامات المناسبة للمشروع، ويقارن الأدوات والتقنيات مثل Hard Surface Modeling وProcedural Modeling وPBR Texturing، ثم يقدم مصادر وروابط يمكن للفريق التحقق منها.",
                },
                {
                  id: "multi-research-3",
                  title: "Preparing Design Concept Proposals",
                  url: "https://www.midjourney.com/",
                  note: "يستخدم Midjourney لتوليد مقترحات Concept بصريًا بناءً على اتجاهات التصميم التي جمعها، ويجهز بدائل توضح اختلاف الأشكال والألوان والتكوينات ليختار المصمم الاتجاه النهائي.",
                },
              ],
            },

            analysisAgent: {
              title: "3D Design Analysis Agent",
              description:
                "مسؤول عن تحليل المراجع والتصميمات والملفات الفنية واكتشاف الفجوات والمشكلات قبل بدء التنفيذ أو أثناء المراجعة.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyzing Design Concepts",
                  url: "https://claude.ai/",
                  note: "يقارن مقترحات التصميم بالـBrief والمراجع المعتمدة، ويحلل مدى توافق الأشكال والألوان والتفاصيل مع الهدف البصري والوظيفي للمشروع، ثم يوضح نقاط القوة والاختلافات التي تحتاج إلى قرار من المصمم.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Inspecting 3D Model Quality",
                  url: "https://www.blender.org/",
                  note: "يفحص ملفات المجسمات من خلال Blender Scripts وأدوات التحليل المتاحة، ويراجع الـMesh وNormals والـUVs والـScale والخامات، ثم يصنف المشكلات حسب تأثيرها على جودة التصميم وقابلية استخدامه.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Evaluating Scene and Render Performance",
                  url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/",
                  note: "عند استخدام Unreal Engine، يحلل بيانات الأداء ومشكلات تحميل الأصول والإضاءة والخامات، ويحدد العناصر التي تحتاج إلى Optimization، ثم يجهز توصيات قابلة للاختبار بدلًا من اعتبار التقديرات الآلية نتائج نهائية.",
                },
              ],
            },

            executionAgent: {
              title: "3D Design Execution Agent",
              description:
                "مسؤول عن تنفيذ المهام الفنية المتفق عليها باستخدام برامج التصميم وواجهات البرمجة وأدوات توليد المجسمات والخامات.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generating Initial 3D Assets",
                  url: "https://www.meshy.ai/",
                  note: "يستخدم Meshy أو Tripo لتوليد نماذج أولية من الصور أو الأوصاف التي أعدها Research Agent، ثم يحفظ النتائج بالصيغة المناسبة ويجهزها للمراجعة والتحسين داخل Blender.",
                },
                {
                  id: "multi-execution-2",
                  title: "Creating and Modifying 3D Scenes",
                  url: "https://docs.blender.org/api/current/",
                  note: "يستخدم Claude Code أو Cursor مع Blender Python API لإنشاء وتعديل عناصر المشهد، وضبط الأبعاد والمواقع والخامات والكاميرات والإضاءة وفق نتائج التحليل، مع الاحتفاظ بنسخة قابلة للرجوع إليها.",
                },
                {
                  id: "multi-execution-3",
                  title: "Preparing Textures and Design Variations",
                  url: "https://www.adobe.com/products/substance3d-sampler.html",
                  note: "يجهز الخامات وخرائط المواد ويطبق البدائل المعتمدة، ثم ينشئ نسخًا مختلفة من الألوان والـRoughness والتفاصيل السطحية لمقارنتها داخل مشهد التصميم.",
                },
                {
                  id: "multi-execution-4",
                  title: "Exporting and Packaging 3D Assets",
                  url: "https://docs.blender.org/manual/en/latest/files/import_export/index.html",
                  note: "ينفذ عمليات تجهيز وتصدير الأصول بالصيغة المطلوبة، وينظم الملفات والخامات والمرفقات، ثم يشغل فحوصات أولية للتأكد من اكتمال الحزمة قبل إرسالها إلى Supervisor Agent.",
                },
              ],
            },

            supervisorAgent: {
              title: "3D Design Supervisor Agent",
              description:
                "مسؤول عن تنسيق عمل الـAgents ومراجعة توافق النتائج مع المتطلبات وتجهيز تقرير نهائي يوضح ما تم تنفيذه وما يحتاج إلى قرار بشري.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinating Design Agents",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المهام بين Research وAnalysis وExecution Agents، ويتأكد من وصول الـBrief والمراجع ونتائج التحليل إلى Agent التنفيذ بالترتيب الصحيح.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Reviewing Design Execution Results",
                  url: "https://www.blender.org/",
                  note: "يجمع ملفات التنفيذ ونتائج الفحوصات وصور الـPreview، ويقارنها بمتطلبات المشروع ومخرجات Analysis Agent، ثم يحدد العناصر المكتملة والمشكلات التي تتطلب إعادة تنفيذ.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Managing Design Revisions",
                  url: "https://syncsketch.com/",
                  note: "ينظم ملاحظات المراجعة القادمة من المصمم أو Art Director، ويربط كل ملاحظة بالعنصر أو النسخة المعنية، ثم يعيد المهام إلى Execution Agent مع توضيح المطلوب ومعايير قبول التعديل.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Preparing Final Design Review",
                  url: "https://www.atlassian.com/software/jira",
                  note: "ينشئ تقريرًا نهائيًا يوضح حالة كل Asset والمشكلات المفتوحة ونتائج الفحص والملفات التي تم تصديرها، ويرفع العناصر التي تحتاج إلى موافقة المصمم أو Art Director قبل التسليم النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص ThreeD Designer
     * ----------------------------------------------------- */

    skills: [
      "3D Design",
      "3D Modeling",
      "Polygon Modeling",
      "Hard Surface Modeling",
      "Organic Modeling",
      "Low Poly Modeling",
      "High Poly Modeling",
      "Digital Sculpting",
      "Character Modeling",
      "Environment Modeling",
      "Product Modeling",
      "Architectural Modeling",
      "Topology and Edge Flow",
      "Mesh Optimization",
      "Subdivision Modeling",
      "Boolean Modeling",
      "Retopology",
      "UV Mapping",
      "UV Unwrapping",
      "Texel Density Management",
      "PBR Texturing",
      "Procedural Texturing",
      "Texture Painting",
      "Texture Baking",
      "Normal Map Baking",
      "Material Creation",
      "Shader Development",
      "Material Optimization",
      "Lighting Design",
      "HDRI Lighting",
      "Studio Lighting",
      "Cinematic Lighting",
      "Camera Composition",
      "3D Rendering",
      "Realistic Rendering",
      "Real-Time Rendering",
      "Render Optimization",
      "Color Management",
      "Digital Sculpting Workflow",
      "Character Design",
      "Character Rigging Fundamentals",
      "Character Animation Fundamentals",
      "Object Animation",
      "Motion Graphics Fundamentals",
      "Keyframe Animation",
      "Graph Editor",
      "Animation Principles",
      "Cloth Simulation",
      "Rigid Body Simulation",
      "Particle Systems",
      "Visual Effects Fundamentals",
      "Procedural Modeling",
      "Geometry Nodes",
      "Environment Design",
      "Scene Composition",
      "Set Dressing",
      "Product Visualization",
      "Architectural Visualization",
      "Game Asset Creation",
      "Real-Time Asset Preparation",
      "LOD Creation",
      "Collision Setup",
      "3D Asset Optimization",
      "GLB and glTF Export",
      "FBX and OBJ Export",
      "3D File Management",
      "Blender",
      "Autodesk Maya",
      "Autodesk 3ds Max",
      "Cinema 4D",
      "ZBrush",
      "Substance 3D Painter",
      "Substance 3D Designer",
      "Unreal Engine",
      "Unity",
      "Houdini",
      "Marmoset Toolbag",
      "V-Ray",
      "Corona Renderer",
      "Marvelous Designer",
      "PureRef",
      "Art Direction Understanding",
      "Visual Research",
      "Reference Analysis",
      "Technical Problem Solving",
      "Visual Quality Assurance",
      "Creative Problem Solving",
      "Portfolio Development",
      "Client Communication",
      "Team Collaboration",
      "Time Management",
      "Production Pipeline Understanding",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص ThreeD Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / التصميم ثلاثي الأبعاد",
      level: "التخصص",
      title: "3D Designer",
      arabicTitle: "مصمم ثلاثي الأبعاد",
      intro:
        "مسؤول عن إنشاء وتصميم المجسمات والمشاهد والعناصر ثلاثية الأبعاد باستخدام برامج وأدوات التصميم المتخصصة. يعمل على تحويل الأفكار والمراجع إلى نماذج رقمية من خلال النمذجة والنحت والخامات والإضاءة والرندر، وقد يمتد عمله إلى التحريك والمحاكاة وتجهيز الأصول للألعاب والتجارب التفاعلية والإعلانات والتصور المعماري.",

      overview: "نظرة عامة",
      visual: "مصادر بصرية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ماذا يفعل 3D Designer؟",
      roleSummaryText:
        "يحول الأفكار والتصميمات والمراجع إلى مجسمات ومشاهد ثلاثية الأبعاد قابلة للاستخدام في المنتجات والإعلانات والألعاب والعمارة والرسوم المتحركة والتجارب الرقمية. يبدأ بفهم الـBrief وتحليل المراجع، ثم ينفذ Modeling وSculpting وUV Mapping وTexturing وLighting وRendering وفق متطلبات المشروع. وقد يتخصص في مسار محدد مثل Character Design أو Environment Design أو Product Visualization أو Architectural Visualization أو 3D Motion Graphics.",

      focus: "المسؤوليات الأساسية",
      focusItems: [
        "تحليل متطلبات المشروع والمراجع البصرية وتحديد أسلوب التنفيذ ومستوى التفاصيل.",
        "إنشاء المجسمات باستخدام Polygon Modeling وHard Surface Modeling وDigital Sculpting.",
        "تنظيم Topology وUV Maps وتجهيز المجسمات لمراحل الخامات والإنتاج.",
        "إنشاء الخامات والمواد باستخدام PBR Texturing وProcedural Materials.",
        "إعداد الإضاءة والكاميرات والتكوين البصري لإنتاج مشاهد واضحة وواقعية أو فنية.",
        "تنفيذ Rendering وإجراء التحسينات اللازمة على جودة الصورة والأداء.",
        "إنشاء Animations وSimulations عند الحاجة إلى التحريك أو المؤثرات.",
        "تجهيز وتصدير الأصول بصيغ مناسبة للألعاب أو التطبيقات أو الويب أو الطباعة ثلاثية الأبعاد.",
        "مراجعة جودة المجسمات والملفات النهائية والتعاون مع فرق التصميم والتطوير والإنتاج.",
      ],

      organize: "مسارات العمل داخل تخصص 3D Design",
      organizeText:
        "يضم التخصص عدة مسارات تختلف حسب نوع المشروعات. 3D Modeler يركز على بناء المجسمات والهياكل الهندسية. 3D Character Artist يعمل على تصميم ونحت الشخصيات وتفاصيلها. Environment Artist ينشئ البيئات والمشاهد. Texture Artist يركز على الخامات والمواد. Lighting Artist يهتم بالإضاءة والمزاج البصري. 3D Animator يحرك الشخصيات والأجسام. 3D Generalist يجمع عدة مراحل من الإنتاج. Product Visualization Artist يقدم المنتجات بصورة ثلاثية الأبعاد، بينما Architectural Visualization Artist يتخصص في التصور المعماري. وقد يجمع المصمم الواحد أكثر من مسار حسب طبيعة الشركة والمشروع.",

      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "استكشف أعمال الفنانين ثلاثيي الأبعاد والدروس والمجتمعات المتخصصة لمتابعة تقنيات النمذجة والخامات والإضاءة والأنيميشن والـRendering.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة 3D Designer",
      dayIntro:
        "تعرف على طبيعة العمل اليومي حسب مستوى الخبرة، من إنشاء المجسمات والخامات وإعداد المشاهد إلى إدارة الـ3D Pipeline ومراجعة جودة الإنتاج وتوجيه الفريق.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام يومية متاحة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية متاحة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "3D Designer ليس بالضرورة متخصصًا في جميع مراحل الإنتاج ثلاثي الأبعاد. قد يعمل كمصمم شامل أو يركز على مسار محدد مثل Modeling أو Character Art أو Animation أو Product Visualization أو Architectural Visualization. تتحدد الأدوات والمسؤوليات حسب نوع المشروع واحتياجات فريق الإنتاج.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم حفظ تقدمك في استكشاف التخصص.",
    },

    en: {
      library: "Specialization Library",
      close: "Close",
      crumb: "Design & Creative / 3D Design",
      level: "Specialization",
      title: "3D Designer",
      arabicTitle: "3D Designer",
      intro:
        "Responsible for creating three-dimensional models, scenes, and assets using specialized design software and tools. Transforms ideas and references into digital 3D work through modeling, sculpting, texturing, lighting, and rendering. The role may also include animation, simulation, and preparing assets for games, interactive experiences, advertising, and architectural visualization.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "What does a 3D Designer do?",
      roleSummaryText:
        "Transforms ideas, designs, and visual references into three-dimensional models and scenes used in products, advertising, games, architecture, animation, and digital experiences. The process starts with understanding the brief and analyzing references, followed by modeling, sculpting, UV mapping, texturing, lighting, and rendering according to project requirements. The designer may specialize in a specific area such as Character Design, Environment Design, Product Visualization, Architectural Visualization, or 3D Motion Graphics.",

      focus: "Core Responsibilities",
      focusItems: [
        "Analyzing project requirements and visual references to determine the production approach and required level of detail.",
        "Creating 3D assets using polygon modeling, hard surface modeling, and digital sculpting.",
        "Organizing topology and UV maps and preparing models for texturing and production.",
        "Creating materials and surfaces using PBR texturing and procedural materials.",
        "Setting up lighting, cameras, and visual composition to produce clear, realistic, or stylized scenes.",
        "Producing renders and optimizing image quality and performance.",
        "Creating animations and simulations when motion or visual effects are required.",
        "Preparing and exporting assets in formats suitable for games, applications, web experiences, or 3D printing.",
        "Reviewing asset quality and final files while collaborating with design, development, and production teams.",
      ],

      organize: "Career Paths Within 3D Design",
      organizeText:
        "The field includes several paths based on project requirements. A 3D Modeler focuses on building models and geometry. A 3D Character Artist creates and sculpts characters. An Environment Artist builds environments and scenes. A Texture Artist specializes in materials and surfaces. A Lighting Artist develops lighting and visual mood. A 3D Animator creates character and object animation. A 3D Generalist handles multiple production stages. A Product Visualization Artist creates 3D product imagery, while an Architectural Visualization Artist specializes in architectural scenes. One designer may combine multiple paths depending on the company and project.",

      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Explore 3D artists' work, tutorials, and specialized communities to learn about modeling, texturing, lighting, animation, and rendering techniques.",
      emptySource: "No sources are currently available.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Life of a 3D Designer",
      dayIntro:
        "Explore daily responsibilities at different experience levels, from creating models, materials, and scenes to managing the 3D production pipeline, reviewing output quality, and guiding the team.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior:
        "No daily tasks are currently available for the Junior level.",
      noDaysSenior:
        "No daily tasks are currently available for the Senior level.",
      dayNumber: "Task",
      profileNote:
        "A 3D Designer does not necessarily specialize in every stage of 3D production. The role may be generalist or focused on a specific path such as Modeling, Character Art, Animation, Product Visualization, or Architectural Visualization. Tools and responsibilities depend on the project type and production team's needs.",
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
      "[3D Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-3d-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[3D Designer] Failed to register profile.");

    return;
  }

  console.info("[3D Designer] Profile registered successfully.");
})();
