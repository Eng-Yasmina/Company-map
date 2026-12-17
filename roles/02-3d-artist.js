(() => {
  "use strict";

  /* =========================================================
   * 1. 3D ARTIST DATA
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
          note: "القناة الرسمية لـBlender، وتقدم شروحات وعروضًا لمراحل إنتاج الأعمال ثلاثية الأبعاد من Modeling وSculpting إلى Materials وLighting وAnimation.",
        },
        {
          id: "youtube-2",
          title: "FlippedNormals",
          url: "https://www.youtube.com/@FlippedNormals",
          note: "محتوى متخصص في Digital Sculpting وCharacter Art و3D Modeling وTexturing وتقنيات الإنتاج الاحترافي.",
        },
        {
          id: "youtube-3",
          title: "YanSculpts",
          url: "https://www.youtube.com/@YanSculpts",
          note: "دروس وعروض عملية في نحت الشخصيات والمجسمات العضوية باستخدام ZBrush وBlender، مع التركيز على الشكل والتفاصيل الفنية.",
        },
        {
          id: "youtube-4",
          title: "SpeedChar",
          url: "https://www.youtube.com/@SpeedChar",
          note: "مصدر لمتابعة Character Art وDigital Sculpting وتصميم الشخصيات ثلاثية الأبعاد وتطوير تفاصيلها.",
        },
        {
          id: "youtube-5",
          title: "Grant Abbitt",
          url: "https://www.youtube.com/@GrantAbbitt",
          note: "شروحات في Blender وLow Poly Art وCharacter Modeling وSculpting، مع مشروعات تطبيقية متنوعة.",
        },
        {
          id: "youtube-6",
          title: "CG Cookie",
          url: "https://www.youtube.com/@cgcookie",
          note: "دروس في 3D Art وBlender وModeling وMaterials وLighting وAnimation، مع التركيز على تطوير المهارات الفنية والتقنية.",
        },
        {
          id: "youtube-7",
          title: "Alessandro Baldasseroni",
          url: "https://www.youtube.com/results?search_query=Alessandro+Baldasseroni+3D+Artist",
          note: "استكشاف أعمال ودروس Character Art وSculpting وRealistic Character Creation من فنان متخصص في الشخصيات الرقمية.",
        },
        {
          id: "youtube-8",
          title: "The Gnomon Workshop",
          url: "https://www.youtube.com/@TheGnomonWorkshop",
          note: "محتوى تعليمي احترافي في Character Design وEnvironment Art وDigital Sculpting وVisual Effects.",
        },
        {
          id: "youtube-9",
          title: "Adobe Substance 3D",
          url: "https://www.youtube.com/@AdobeSubstance3D",
          note: "شروحات حول Texturing وMaterials وProcedural Workflows وإنشاء الأسطح الواقعية والمصممة بأساليب فنية.",
        },
        {
          id: "youtube-10",
          title: "Unreal Engine",
          url: "https://www.youtube.com/@UnrealEngine",
          note: "استكشاف تطبيقات 3D Art داخل محركات Real-Time، بما يشمل البيئات والإضاءة والخامات والعروض السينمائية.",
        },
        {
          id: "youtube-11",
          title: "William Faucher",
          url: "https://www.youtube.com/@WilliamFaucher",
          note: "محتوى متخصص في Cinematic Lighting وRendering وEnvironment Art باستخدام Unreal Engine.",
        },
        {
          id: "youtube-12",
          title: "Upside Tutorials",
          url: "https://www.youtube.com/@UpsideTutorials",
          note: "دروس في Game Art و3D Modeling وTexturing وUnreal Engine، مع تطبيقات عملية من خبرة الإنتاج.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Blender",
          url: "https://www.facebook.com/Blender3D",
          note: "متابعة أعمال مجتمع Blender وأخبار البرنامج والمشروعات ثلاثية الأبعاد.",
        },
        {
          id: "facebook-2",
          title: "ZBrush",
          url: "https://www.facebook.com/ZBrush",
          note: "متابعة أعمال Digital Sculpting وCharacter Art وتقنيات النحت الرقمي.",
        },
        {
          id: "facebook-3",
          title: "ArtStation",
          url: "https://www.facebook.com/ArtStationHQ",
          note: "اكتشاف أعمال الفنانين الرقميين ومتابعة المشروعات والاتجاهات الفنية في صناعة 3D.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "ArtStation",
          url: "https://www.instagram.com/artstationhq/",
          note: "استكشاف أعمال 3D Artists وCharacter Artists وEnvironment Artists وتحليل جودة التنفيذ والاتجاهات الفنية.",
        },
        {
          id: "instagram-2",
          title: "Blender",
          url: "https://www.instagram.com/blender.official/",
          note: "متابعة الأعمال الفنية والمشروعات المنفذة باستخدام Blender.",
        },
        {
          id: "instagram-3",
          title: "ZBrush",
          url: "https://www.instagram.com/pixologic_zbrush/",
          note: "استكشاف أعمال النحت الرقمي والشخصيات والمجسمات عالية التفاصيل.",
        },
        {
          id: "instagram-4",
          title: "Substance 3D",
          url: "https://www.instagram.com/adobesubstance3d/",
          note: "متابعة تقنيات الخامات والـTexturing والـMaterial Art.",
        },
        {
          id: "instagram-5",
          title: "The Rookies",
          url: "https://www.instagram.com/therookiesco/",
          note: "اكتشاف أعمال المواهب الناشئة في 3D Art وAnimation وVisual Effects وGame Development.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Blender",
          url: "https://www.tiktok.com/@blender",
          note: "مشاهدة نماذج سريعة من مشروعات Blender وتقنيات النمذجة والتحريك والتصميم ثلاثي الأبعاد.",
        },
        {
          id: "tiktok-2",
          title: "Unreal Engine",
          url: "https://www.tiktok.com/@unrealengine",
          note: "استكشاف مشاهد Real-Time وEnvironment Art والتجارب البصرية التفاعلية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "ArtStation",
          url: "https://www.artstation.com/",
          note: "منصة أساسية لعرض أعمال 3D Artists وبناء Portfolio ومتابعة مستوى الجودة المطلوب في صناعة الألعاب والأفلام والإعلانات.",
        },
        {
          id: "community-2",
          title: "Polycount",
          url: "https://polycount.com/",
          note: "مجتمع متخصص في Game Art وCharacter Art وEnvironment Art و3D Modeling وTexturing، مع نقاشات ومراجعات فنية.",
        },
        {
          id: "community-3",
          title: "Blender Artists",
          url: "https://blenderartists.org/",
          note: "مجتمع لمشاركة أعمال Blender وطلب النقد الفني ومناقشة تحديات النمذجة والخامات والإضاءة والرندر.",
        },
        {
          id: "community-4",
          title: "The Rookies",
          url: "https://www.therookies.co/",
          note: "منصة لعرض أعمال الفنانين الناشئين والتعرف على فرص التعلم والمسابقات ومتطلبات مجالات 3D وAnimation وVFX.",
        },
        {
          id: "community-5",
          title: "CGSociety",
          url: "https://cgsociety.org/",
          note: "مجتمع للفنانين الرقميين ومبدعي Computer Graphics لمشاركة الأعمال والخبرات ومتابعة صناعة CG.",
        },
        {
          id: "community-6",
          title: "Sketchfab",
          url: "https://sketchfab.com/",
          note: "منصة لاستكشاف ومشاركة النماذج ثلاثية الأبعاد وعرضها بصورة تفاعلية وتحليل تفاصيل المجسمات.",
        },
        {
          id: "community-7",
          title: "80 Level",
          url: "https://80.lv/",
          note: "منصة لمتابعة كواليس إنتاج 3D Art وGame Art وCharacter Design وEnvironment Art وتقنيات الاستوديوهات.",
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
        title: "ArtStation Learning",
        url: "https://www.artstation.com/learning",
        note: "دروس متخصصة في 3D Art وCharacter Creation وEnvironment Art وSculpting وTexturing وLighting يقدمها فنانون محترفون.",
      },
      {
        id: "knowledge-2",
        title: "Blender Manual",
        url: "https://docs.blender.org/manual/en/latest/",
        note: "المرجع الرسمي لفهم أدوات Blender وتطبيقات Modeling وSculpting وUV Mapping وMaterials وLighting وRendering وAnimation.",
      },
      {
        id: "knowledge-3",
        title: "Blender Studio Training",
        url: "https://studio.blender.org/training/",
        note: "دروس ومشروعات إنتاجية تساعد على فهم سير العمل الفني والتقني في إنتاج أعمال ثلاثية الأبعاد متكاملة.",
      },
      {
        id: "knowledge-4",
        title: "ZBrush Documentation",
        url: "https://help.maxon.net/zbr/en-us/",
        note: "مرجع أدوات النحت الرقمي وبناء الشخصيات والمجسمات العضوية والتعامل مع التفاصيل عالية الدقة.",
      },
      {
        id: "knowledge-5",
        title: "Adobe Substance 3D Tutorials",
        url: "https://helpx.adobe.com/substance-3d/tutorials.html",
        note: "تعلم Texturing وPBR Materials وProcedural Workflows وإنشاء خامات واقعية ومصممة بأساليب فنية.",
      },
      {
        id: "knowledge-6",
        title: "Unreal Engine Documentation",
        url: "https://dev.epicgames.com/documentation/en-us/unreal-engine",
        note: "تعلم استخدام الأصول والمشاهد ثلاثية الأبعاد داخل Unreal Engine، مع دراسة Materials وLighting وNanite وLumen وReal-Time Rendering.",
      },
      {
        id: "knowledge-7",
        title: "Polycount Wiki",
        url: "https://wiki.polycount.com/",
        note: "مرجع تقني لفهم Game Art وTopology وUVs وBaking وTexturing وطرق تجهيز الأصول ثلاثية الأبعاد للألعاب.",
      },
      {
        id: "knowledge-8",
        title: "80 Level",
        url: "https://80.lv/",
        note: "مقالات وتحليلات لكواليس إنتاج الأعمال ثلاثية الأبعاد وتقنيات Character Art وEnvironment Art وGame Development.",
      },
      {
        id: "knowledge-9",
        title: "The Gnomon Workshop",
        url: "https://www.thegnomonworkshop.com/",
        note: "تدريب احترافي في Digital Sculpting وCharacter Art وEnvironment Design وTexturing وLighting وVisual Effects.",
      },
      {
        id: "knowledge-10",
        title: "CG Spectrum",
        url: "https://www.cgspectrum.com/",
        note: "برامج تعليمية متخصصة في 3D Modeling وCharacter Design وGame Art وAnimation وVisual Effects.",
      },
      {
        id: "knowledge-11",
        title: "Marmoset Learning Resources",
        url: "https://marmoset.co/posts/",
        note: "مقالات وأدلة حول Baking وTexturing وLighting وRendering وتجهيز الأصول وعرضها بصورة احترافية.",
      },
      {
        id: "knowledge-12",
        title: "The Rookies Learning Resources",
        url: "https://discover.therookies.co/",
        note: "مقالات ومقابلات ودروس تعرض تجارب الفنانين ومتطلبات العمل في 3D Art وAnimation وVFX.",
      },
      {
        id: "knowledge-13",
        title: "SideFX Learning",
        url: "https://www.sidefx.com/learn/",
        note: "تعلم Procedural Art وProcedural Modeling وSimulation وParticles وVFX باستخدام Houdini.",
      },
      {
        id: "knowledge-14",
        title: "Adobe Substance 3D Community",
        url: "https://community.adobe.com/t5/substance-3d/ct-p/ct-substance-3d",
        note: "مجتمع لمناقشة مشكلات الخامات والـTexturing والـMaterial Creation وتبادل الخبرات بين المستخدمين.",
      },
      {
        id: "knowledge-15",
        title: "Anatomy for Sculptors",
        url: "https://anatomy4sculptors.com/",
        note: "مرجع بصري لفهم تشريح الجسم والعضلات والعظام والنسب، وتطبيق المعرفة في Character Sculpting وCharacter Art.",
      },
      {
        id: "knowledge-16",
        title: "PBR Guide",
        url: "https://academy.substance3d.com/courses/the-pbr-guide-part-1",
        note: "مرجع لفهم مبادئ Physically Based Rendering وكيفية بناء الخامات والمواد الرقمية بصورة متوافقة مع الإضاءة الواقعية.",
      },
      {
        id: "knowledge-17",
        title: "ArtStation Tutorials",
        url: "https://www.artstation.com/marketplace/game-dev/tutorials",
        note: "مكتبة دروس متخصصة في Game Art و3D Modeling وCharacter Creation وEnvironment Design وTexturing وRendering.",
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
          year: 1900,
          url: "",
          note: "تشكيل الشخصيات والمجسمات يدويًا باستخدام الطين والمواد القابلة للتشكيل، وهي من الطرق التقليدية التي سبقت النحت الرقمي وبرامج 3D Sculpting.",
        },
        {
          id: "before-2",
          title: "Physical Maquettes",
          year: 1920,
          url: "",
          note: "إنشاء نماذج مصغرة للشخصيات والمخلوقات والمجسمات باستخدام الطين أو الجبس أو مواد أخرى، لدراسة الشكل والتناسب قبل تنفيذ النسخة النهائية.",
        },
        {
          id: "before-3",
          title: "Hand-Painted Textures",
          year: 1950,
          url: "",
          note: "رسم تفاصيل الأسطح والخامات يدويًا على الورق أو القماش أو المجسمات، واستخدامها كمرجع لتحديد الألوان والمواد والتفاصيل البصرية.",
        },
        {
          id: "before-4",
          title: "Physical Model Making",
          year: 1960,
          url: "",
          note: "بناء مجسمات وبيئات مصغرة باستخدام الخشب والبلاستيك والمعادن والمواد الصناعية، لاستخدامها في الأفلام والتصوير والإعلانات والتصميم الصناعي.",
        },
        {
          id: "before-5",
          title: "Traditional Matte Painting",
          year: 1970,
          url: "",
          note: "رسم خلفيات وبيئات ومشاهد واسعة يدويًا على ألواح أو أسطح شفافة، لدمجها مع التصوير السينمائي وإنشاء عوالم لا يمكن تصويرها فعليًا.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Adobe Photoshop",
          year: 1988,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "معالجة الصور وإنشاء Texture Maps وتعديل المراجع وتجهيز الصور المستخدمة في مشروعات 3D، مثل Diffuse وRoughness وDisplacement Maps.",
        },
        {
          id: "software-2",
          title: "Cinema 4D",
          year: 1990,
          url: "https://www.maxon.net/en/cinema-4d",
          note: "برنامج لإنشاء المجسمات والأنيميشن والـMotion Graphics والمشاهد الإعلانية ثلاثية الأبعاد باستخدام أدوات Modeling وMaterials وLighting وRendering.",
        },
        {
          id: "software-3",
          title: "Autodesk 3ds Max",
          year: 1996,
          url: "https://www.autodesk.com/products/3ds-max/overview",
          note: "يستخدم في 3D Modeling وEnvironment Creation وArchitectural Visualization وإنتاج المشاهد ثلاثية الأبعاد، مع أدوات متقدمة للنمذجة والخامات والإضاءة.",
        },
        {
          id: "software-4",
          title: "Houdini",
          year: 1996,
          url: "https://www.sidefx.com/products/houdini/",
          note: "أداة متقدمة للـProcedural Modeling والمحاكاة والـVFX وإنشاء البيئات والتأثيرات المعقدة باستخدام Node-Based Workflow.",
        },
        {
          id: "software-5",
          title: "Autodesk Maya",
          year: 1998,
          url: "https://www.autodesk.com/products/maya/overview",
          note: "برنامج احترافي لإنشاء الشخصيات والمجسمات والـRigging والـAnimation والمحاكاة في إنتاج الأفلام والألعاب والمشروعات ثلاثية الأبعاد.",
        },
        {
          id: "software-6",
          title: "Blender",
          year: 1998,
          url: "https://www.blender.org/",
          note: "برنامج شامل ومفتوح المصدر لإنشاء الأعمال ثلاثية الأبعاد، ويغطي Modeling وSculpting وUV Mapping وTexturing وLighting وAnimation وRendering.",
        },
        {
          id: "software-7",
          title: "Unreal Engine",
          year: 1998,
          url: "https://www.unrealengine.com/",
          note: "محرك لإنشاء البيئات والمشاهد ثلاثية الأبعاد والتجارب التفاعلية والـReal-Time Rendering والعروض السينمائية باستخدام أدوات الإضاءة والخامات والمحاكاة.",
        },
        {
          id: "software-8",
          title: "ZBrush",
          year: 1999,
          url: "https://www.maxon.net/en/zbrush",
          note: "أداة احترافية للنحت الرقمي وإنشاء الشخصيات والمجسمات العضوية والتفاصيل عالية الدقة باستخدام Digital Sculpting وPolypainting.",
        },
        {
          id: "software-9",
          title: "SpeedTree",
          year: 2002,
          url: "https://www.speedtree.com/",
          note: "أداة لإنشاء الأشجار والنباتات والغطاء النباتي ثلاثي الأبعاد باستخدام Procedural Modeling، لاستخدامها في البيئات والألعاب والأعمال السينمائية.",
        },
        {
          id: "software-10",
          title: "Topogun",
          year: 2008,
          url: "https://www.topogun.com/",
          note: "أداة متخصصة في Retopology وإعادة بناء Mesh منخفض التفاصيل انطلاقًا من مجسمات High Poly، لتجهيزها للتحريك والألعاب والإنتاج.",
        },
        {
          id: "software-11",
          title: "Mixamo",
          year: 2008,
          url: "https://www.mixamo.com/",
          note: "تجهيز الشخصيات ثلاثية الأبعاد وإضافة Rigging وCharacter Animations الجاهزة، لتسريع إعداد الشخصيات وتجربة الحركة.",
        },
        {
          id: "software-12",
          title: "Marvelous Designer",
          year: 2009,
          url: "https://www.marvelousdesigner.com/",
          note: "أداة متخصصة في تصميم ومحاكاة الملابس والأقمشة للشخصيات والمشروعات ثلاثية الأبعاد، باستخدام أنماط الملابس ومحاكاة سلوك القماش.",
        },
        {
          id: "software-13",
          title: "Marmoset Toolbag",
          year: 2009,
          url: "https://marmoset.co/toolbag/",
          note: "أداة لعمل Baking وTexturing وLighting وRendering وعرض الأصول ثلاثية الأبعاد بصورة احترافية، خاصة أصول الألعاب.",
        },
        {
          id: "software-14",
          title: "Substance 3D Designer",
          year: 2010,
          url: "https://www.adobe.com/products/substance3d/apps/designer.html",
          note: "إنشاء Procedural Materials وخامات قابلة للتعديل وإعادة الاستخدام في مشروعات 3D باستخدام Node-Based Workflow.",
        },
        {
          id: "software-15",
          title: "PureRef",
          year: 2012,
          url: "https://www.pureref.com/",
          note: "تنظيم المراجع البصرية والصور والإلهام في لوحة واحدة أثناء مراحل Concept Development وModeling وSculpting وTexturing.",
        },
        {
          id: "software-16",
          title: "Sketchfab",
          year: 2012,
          url: "https://sketchfab.com/",
          note: "استكشاف وعرض ومشاركة النماذج ثلاثية الأبعاد بصورة تفاعلية، ومراجعة تفاصيل المجسمات والخامات والإضاءة من زوايا مختلفة.",
        },
        {
          id: "software-17",
          title: "Substance 3D Painter",
          year: 2014,
          url: "https://www.adobe.com/products/substance3d/apps/painter.html",
          note: "إنشاء ورسم الخامات مباشرة على المجسمات ثلاثية الأبعاد وإضافة التفاصيل والـPBR Materials باستخدام Layers وMasks وSmart Materials.",
        },
        {
          id: "software-18",
          title: "ArtStation",
          year: 2014,
          url: "https://www.artstation.com/",
          note: "إنشاء Portfolio احترافي ونشر أعمال 3D Art واستكشاف أعمال الفنانين والاستوديوهات ومتابعة اتجاهات صناعة الألعاب والأفلام.",
        },
        {
          id: "software-19",
          title: "Quixel Megascans",
          year: 2016,
          url: "https://quixel.com/megascans",
          note: "مكتبة أصول ومواد ومسوح ثلاثية الأبعاد واقعية تستخدم في بناء البيئات والمشاهد السينمائية والألعاب، مع أصول جاهزة للإدخال في برامج 3D.",
        },
        {
          id: "software-20",
          title: "RizomUV",
          year: 2017,
          url: "https://www.rizom-lab.com/",
          note: "أداة متخصصة في UV Mapping وUnwrapping وتجهيز المجسمات لعمليات Texturing وBaking مع التحكم في توزيع الـUV Islands وتقليل التشوه.",
        },
        {
          id: "software-21",
          title: "Gaea",
          year: 2018,
          url: "https://quadspinner.com/",
          note: "إنشاء التضاريس والبيئات الطبيعية باستخدام Procedural Terrain Generation، لتطوير الجبال والوديان والأنهار والمشاهد الخارجية.",
        },
        {
          id: "software-22",
          title: "Substance 3D Sampler",
          year: 2019,
          url: "https://www.adobe.com/products/substance3d/apps/sampler.html",
          note: "تحويل الصور والمراجع الواقعية إلى خامات ومواد رقمية يمكن استخدامها داخل مشروعات التصميم ثلاثي الأبعاد، مع أدوات معالجة المواد والصور.",
        },
        {
          id: "software-23",
          title: "Substance 3D Assets",
          year: 2019,
          url: "https://www.adobe.com/products/substance3d/assets.html",
          note: "مكتبة للأصول والخامات والمواد ثلاثية الأبعاد الجاهزة للاستخدام في مراحل الإنتاج الفني، بما يشمل مواد PBR و3D Assets.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Luma AI",
          year: 2023,
          url: "https://lumalabs.ai/",
          note: "إنشاء محتوى بصري ومشاهد ثلاثية الأبعاد بمساعدة AI، واستخدام أدوات التصوير وإعادة بناء المشاهد لتطوير المراجع والأصول البصرية.",
        },
        {
          id: "ai-2",
          title: "Meshy AI",
          year: 2023,
          url: "https://www.meshy.ai/",
          note: "توليد مجسمات ثلاثية الأبعاد من النصوص والصور، مع أدوات Text-to-3D وImage-to-3D وإنتاج الخامات وإعادة تصميم الأصول وتجهيز بعض الشخصيات للـRigging والـAnimation.",
        },
        {
          id: "ai-3",
          title: "Tripo AI",
          year: 2023,
          url: "https://www.tripo3d.ai/",
          note: "إنشاء نماذج ثلاثية الأبعاد من النصوص والصور، مع أدوات تحسين المجسمات وتقسيم الأجزاء وإنتاج الخامات وتجهيز الأصول لاستخدامها في الألعاب والتصميم.",
        },
        {
          id: "ai-4",
          title: "Sloyd AI",
          year: 2023,
          url: "https://www.sloyd.ai/",
          note: "إنشاء أصول ثلاثية الأبعاد باستخدام النصوص والصور والقوالب القابلة للتخصيص، خاصة Props والأدوات والمجسمات المستخدمة في الألعاب والمشاهد.",
        },
        {
          id: "ai-5",
          title: "Adobe Firefly",
          year: 2023,
          url: "https://firefly.adobe.com/",
          note: "توليد وتعديل الصور والمراجع البصرية والخامات والأفكار التصميمية باستخدام AI، لدعم مراحل Concept Art وTexture Development وتجهيز المراجع لمشروعات 3D.",
        },
        {
          id: "ai-6",
          title: "Rodin by Hyper3D",
          year: 2024,
          url: "https://hyper3d.ai/",
          note: "توليد نماذج ثلاثية الأبعاد من النصوص والصور مع التركيز على جودة التفاصيل والخامات وإمكانية تجهيز الأصول للاستخدام في مشروعات 3D.",
        },
        {
          id: "ai-7",
          title: "Stable Fast 3D",
          year: 2024,
          url: "https://stability.ai/",
          note: "نموذج AI يحول صورة واحدة إلى مجسم ثلاثي الأبعاد مع خامات وUVs، لتسريع إنشاء الأصول الأولية التي يمكن استكمال تعديلها داخل Blender أو برامج 3D أخرى.",
        },
        {
          id: "ai-8",
          title: "Microsoft TRELLIS",
          year: 2024,
          url: "https://github.com/microsoft/TRELLIS",
          note: "نموذج مفتوح المصدر لتوليد أصول ثلاثية الأبعاد من الصور، يساعد على إنشاء مجسمات يمكن استخدامها كنقطة بداية في عمليات Modeling وTexturing.",
        },
        {
          id: "ai-9",
          title: "Tencent Hunyuan3D",
          year: 2025,
          url: "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
          note: "نماذج AI لتوليد المجسمات ثلاثية الأبعاد من الصور، مع إمكانات لتوليد الشكل الهندسي والخامات وتجهيز أصول قابلة للاستخدام في برامج 3D.",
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
        title: "Create a Stylized 3D Character",
        note: "صمّم شخصية ثلاثية الأبعاد بأسلوب Stylized، بداية من جمع المراجع وتحديد النسب والـSilhouette، ثم Modeling وSculpting وإضافة التفاصيل والخامات والإضاءة، وصولًا إلى Render نهائي يعكس شخصية التصميم.",
      },
      {
        id: "practice-2",
        title: "Build a Realistic Human Bust",
        note: "أنشئ مجسمًا واقعيًا لرأس وجزء علوي من جسم إنسان، مع دراسة Anatomy وFacial Proportions وSculpting، ثم تحسين تفاصيل الوجه والجلد والشعر للحصول على نتيجة مقنعة.",
      },
      {
        id: "practice-3",
        title: "Model a Fantasy Creature",
        note: "ابتكر مخلوقًا خياليًا من خلال دراسة أشكال الحيوانات والكائنات الحية، وتصميم Silhouette مميز، ثم تنفيذ Sculpting والتفاصيل والـMaterials المناسبة لطبيعة الكائن.",
      },
      {
        id: "practice-4",
        title: "Create a Game-Ready Character",
        note: "حوّل تصميم شخصية إلى Game Asset من خلال High-Poly Sculpting، ثم Retopology وإنشاء Low-Poly Mesh، وضبط UVs وBaking وPBR Textures وتجهيز النموذج لمحرك ألعاب.",
      },
      {
        id: "practice-5",
        title: "Design a 3D Environment",
        note: "أنشئ بيئة ثلاثية الأبعاد مثل غابة أو مدينة مهجورة أو غرفة خيالية، مع بناء العناصر الرئيسية وتوزيع Props واستخدام Composition وLighting لدعم القصة البصرية للمشهد.",
      },
      {
        id: "practice-6",
        title: "Create a Modular Environment Kit",
        note: "صمّم مجموعة عناصر Modular مثل الجدران والأبواب والأرضيات والأعمدة، مع مراعاة المقاسات والمحاذاة وإمكانية إعادة استخدام الأجزاء لبناء بيئات متنوعة.",
      },
      {
        id: "practice-7",
        title: "Model Detailed 3D Props",
        note: "أنشئ مجموعة Props مثل أسلحة خيالية أو أدوات أو أثاث، مع التركيز على التصميم الوظيفي والتفاصيل والـHard Surface Modeling وجودة الحواف والخامات.",
      },
      {
        id: "practice-8",
        title: "Practice Hard Surface Sculpting and Modeling",
        note: "نمذج عنصرًا ميكانيكيًا أو صناعيًا معقدًا باستخدام Bevels وBoolean Operations وSubdivision وClean Topology، ثم راجع جودة السطح والتفاصيل من زوايا مختلفة.",
      },
      {
        id: "practice-9",
        title: "Create a Detailed Organic Asset",
        note: "أنشئ عنصرًا عضويًا مثل صخرة أو شجرة أو نبات أو جزء من جسم كائن، مع تنويع الأشكال والتفاصيل السطحية وتجنب التكرار الواضح في النتيجة.",
      },
      {
        id: "practice-10",
        title: "Build a PBR Material Library",
        note: "أنشئ مكتبة خامات PBR تشمل المعدن والخشب والحجر والجلد والقماش والبلاستيك، واضبط Base Color وRoughness وMetallic وNormal Maps واختبرها تحت إضاءات مختلفة.",
      },
      {
        id: "practice-11",
        title: "Create Realistic Skin and Facial Details",
        note: "طبّق Skin Shading على شخصية بشرية باستخدام Subsurface Scattering وRoughness Variation وMicro Details، مع مراعاة اختلاف خصائص البشرة في مناطق الوجه.",
      },
      {
        id: "practice-12",
        title: "Create Realistic Fabric and Clothing",
        note: "صمّم ملابس لشخصية باستخدام Marvelous Designer أو أدوات Sculpting، واهتم بطيات القماش وسُمكه وطريقة تفاعله مع الجسم، ثم أنشئ خامات مناسبة لنوع النسيج.",
      },
      {
        id: "practice-13",
        title: "Develop a Stylized Art Direction",
        note: "اختر اتجاهًا فنيًا Stylized وحدد لوحة الألوان والأشكال والإضاءة ومستوى التفاصيل، ثم طبّق القواعد نفسها على شخصية وبيئة ومجموعة Props لضمان الاتساق البصري.",
      },
      {
        id: "practice-14",
        title: "Recreate a Reference Artwork in 3D",
        note: "اختر Concept Art أو صورة مرجعية وحاول إعادة بناء المشهد ثلاثي الأبعاد، مع تحليل Perspective وComposition وColor Palette والإضاءة قبل بدء التنفيذ.",
      },
      {
        id: "practice-15",
        title: "Create a Cinematic Lighting Scene",
        note: "جهّز مشهدًا ثلاثي الأبعاد وجرّب Key Light وFill Light وRim Light وVolumetric Lighting، ثم أنشئ أكثر من نسخة توضح تأثير الإضاءة على الجو الدرامي للمشهد.",
      },
      {
        id: "practice-16",
        title: "Create a High-Quality Character Render",
        note: "جهّز شخصية مكتملة من حيث Modeling وTexturing وMaterials، ثم اضبط Camera وLighting وRender Settings لإنتاج صورة نهائية تصلح لعرض الأعمال الفنية.",
      },
      {
        id: "practice-17",
        title: "Create a Cinematic Environment Render",
        note: "أنشئ لقطة سينمائية لبيئة ثلاثية الأبعاد، مع تحديد نقطة التركيز البصري وعمق المشهد والـAtmosphere وتوزيع الإضاءة، ثم نفّذ Color Grading بعد الرندر.",
      },
      {
        id: "practice-18",
        title: "Design a Creature Turnaround",
        note: "أنشئ مجموعة صور للشخصية من الأمام والجانب والخلف، مع الحفاظ على النسب والتفاصيل والـSilhouette، لتوضيح التصميم وتجهيزه لمراحل الإنتاج التالية.",
      },
      {
        id: "practice-19",
        title: "Create a Character Expression Sheet",
        note: "صمّم عدة تعبيرات وجه لشخصية واحدة، مثل السعادة والغضب والحزن والدهشة، مع الحفاظ على هوية الشخصية وتشريح الوجه واتساق التفاصيل.",
      },
      {
        id: "practice-20",
        title: "Build a 3D Diorama",
        note: "أنشئ مشهد Diorama صغيرًا يحكي قصة بصرية، مثل منزل داخل غابة أو متجر خيالي، مع تصميم العناصر وتوزيعها واختيار الألوان والإضاءة المناسبة.",
      },
      {
        id: "practice-21",
        title: "Create a Stylized Foliage Set",
        note: "صمّم مجموعة نباتات وأشجار وأوراق بأسلوب فني موحد، مع تنويع الأشكال والخامات وتجهيزها للاستخدام في مشهد بيئي أو لعبة.",
      },
      {
        id: "practice-22",
        title: "Create a Destructible Environment Asset",
        note: "صمّم عنصرًا بيئيًا قابلًا للتدمير مثل جدار أو صندوق أو عمود، وأنشئ نسخًا مختلفة للحالة السليمة والمتضررة مع الحفاظ على منطقية الكسور والتفاصيل.",
      },
      {
        id: "practice-23",
        title: "Practice Texture Painting",
        note: "استخدم Substance Painter أو أدوات مشابهة لرسم الخامات مباشرة على المجسم، وأضف Wear وDirt وScratches وEdge Damage بطريقة تخدم تاريخ العنصر وطبيعته.",
      },
      {
        id: "practice-24",
        title: "Create a 3D Asset Presentation",
        note: "جهّز عرضًا احترافيًا لمجسم من خلال Beauty Render وWireframe وClay Render وTexture Maps وTurntable، مع توضيح مراحل العمل والبرامج المستخدمة.",
      },
      {
        id: "practice-25",
        title: "Create a Portfolio Art Piece",
        note: "نفّذ مشروعًا فنيًا متكاملًا من الفكرة إلى الرندر النهائي، وحدد هدفًا واضحًا للمشروع ومستوى الجودة المطلوب، ثم وثّق مراحل العمل واعرض النتيجة في Portfolio.",
      },
      {
        id: "practice-26",
        title: "Create a 3D Scene from a Concept Brief",
        note: "استقبل Brief افتراضيًا من Art Director يتضمن فكرة ومراجع وقيودًا فنية، وحوّله إلى Concept وBlockout ثم Production وFinal Render، مع توثيق القرارات الفنية.",
      },
      {
        id: "practice-27",
        title: "Optimize a 3D Asset for Real-Time Use",
        note: "راجع مجسمًا عالي التفاصيل وحسّنه للاستخدام في Real-Time Environment من خلال تقليل Polygon Count وتحسين Topology وUVs والخامات مع الحفاظ على الجودة البصرية.",
      },
      {
        id: "practice-28",
        title: "Create a Procedural 3D Asset",
        note: "استخدم Geometry Nodes أو Houdini لإنشاء أصل ثلاثي الأبعاد قابل للتعديل إجرائيًا، مثل الصخور أو المباني أو توزيع النباتات، مع توفير Parameters للتحكم في النتيجة.",
      },
      {
        id: "practice-29",
        title: "Create a 3D Portfolio Breakdown",
        note: "وثّق مشروعًا فنيًا من خلال عرض References وWireframes وSculpting مراحل وUV Layout وTexture Maps وLighting Setup والنتيجة النهائية، لتوضيح جودة التنفيذ وليس الصورة النهائية فقط.",
      },
      {
        id: "practice-30",
        title: "Complete a Production-Ready Art Test",
        note: "نفّذ Art Test بوقت محدد يتضمن تصميم شخصية أو بيئة أو Prop وفق متطلبات واضحة، مع الالتزام بالـBrief والـTechnical Constraints وتسليم الملفات والصور المطلوبة.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "The 3D Model Looks Flat or Uninteresting",
        note: "راجع Silhouette وتوزيع الكتل والتباين بين الأشكال، وتأكد من وجود تفاصيل كبيرة ومتوسطة وصغيرة. استخدم إضاءة واختبارات عرض مختلفة لتحديد سبب ضعف القراءة البصرية.",
      },
      {
        id: "troubleshooting-2",
        title: "The Character Anatomy Looks Incorrect",
        note: "قارن نسب الجسم والعضلات والمفاصل بمراجع تشريحية موثوقة، وراجع البناء العام قبل إضافة التفاصيل. استخدم Front وSide وThree-Quarter Views لاكتشاف الأخطاء التي قد لا تظهر من زاوية واحدة.",
      },
      {
        id: "troubleshooting-3",
        title: "The Face Does Not Look Believable",
        note: "راجع نسب العينين والأنف والفم والفك وعلاقة الأجزاء ببعضها، ثم افحص Facial Planes والانتقالات بين الأسطح. لا تعتمد على إضافة التفاصيل الدقيقة لإخفاء أخطاء البناء الأساسي.",
      },
      {
        id: "troubleshooting-4",
        title: "The Sculpting Surface Has Bumps or Artifacts",
        note: "راجع كثافة الـMesh والـBrush Settings والـTopology، واستخدم Smooth وRemesh عند الحاجة. افحص السطح تحت إضاءة جانبية لتحديد العيوب قبل متابعة التفاصيل.",
      },
      {
        id: "troubleshooting-5",
        title: "The Model Has Poor Topology",
        note: "افحص توزيع الـEdge Loops والـPoles والـN-gons، وحدد ما إذا كان المجسم يحتاج Retopology. راعِ مناطق التشوه والحركة إذا كان الأصل سيُستخدم في Character Animation.",
      },
      {
        id: "troubleshooting-6",
        title: "Subdivision Creates Unexpected Distortions",
        note: "راجع الـEdge Flow والـSupport Loops والـCreases، وتأكد من عدم وجود Vertices متداخلة أو Faces غير منتظمة. اختبر مستويات Subdivision تدريجيًا قبل اعتماد الشكل النهائي.",
      },
      {
        id: "troubleshooting-7",
        title: "The UV Layout Has Overlapping Islands",
        note: "افحص UV Islands واستخدم أدوات Pack وValidate، وحدد الأجزاء التي تحتاج مساحة أكبر. تأكد من أن التداخل مقصود فقط في الحالات التي تسمح بها طبيعة المشروع.",
      },
      {
        id: "troubleshooting-8",
        title: "Texture Baking Produces Seams or Artifacts",
        note: "راجع Cage وRay Distance وBake Resolution وUV Padding، وتأكد من توافق High-Poly وLow-Poly وNormal Map Settings. افحص اتجاه الـNormals قبل إعادة عملية Baking.",
      },
      {
        id: "troubleshooting-9",
        title: "The Normal Map Looks Incorrect",
        note: "تحقق من Tangent Space وNormal Map Format وChannel Orientation، وتأكد من توافق إعدادات الـBaker مع البرنامج أو المحرك الذي يعرض الخامة.",
      },
      {
        id: "troubleshooting-10",
        title: "The Materials Look Too Plastic or Artificial",
        note: "راجع Roughness وMetallic وSpecular وSubsurface Scattering، وتأكد من أن القيم تتناسب مع نوع الخامة. أضف Variation واقعيًا بدل استخدام إعدادات موحدة على كامل السطح.",
      },
      {
        id: "troubleshooting-11",
        title: "Textures Look Blurry or Low Resolution",
        note: "افحص Texture Resolution وUV Space وMipmaps وإعدادات Compression، وتأكد من توزيع مساحة الـUV حسب أهمية الأجزاء الظاهرة في الكاميرا.",
      },
      {
        id: "troubleshooting-12",
        title: "The Asset Looks Different Under Another Lighting Setup",
        note: "اختبر الخامات في بيئة إضاءة محايدة، وراجع قيم Base Color وRoughness وMetallic. تجنب ضبط الخامات لتبدو صحيحة تحت إضاءة واحدة فقط.",
      },
      {
        id: "troubleshooting-13",
        title: "The Character Does Not Match the Concept Art",
        note: "قارن Silhouette والنسب والأشكال الرئيسية والألوان بالـConcept من زوايا متطابقة، وحدد الاختلافات الأساسية قبل تعديل التفاصيل الثانوية.",
      },
      {
        id: "troubleshooting-14",
        title: "The Environment Looks Repetitive",
        note: "راجع توزيع العناصر وأحجامها واتجاهاتها، وأضف Variation مدروسًا في الأشكال والخامات والارتفاعات. استخدم Composition لخلق نقاط اهتمام بدل تكرار نفس العنصر بصورة آلية.",
      },
      {
        id: "troubleshooting-15",
        title: "The Scene Lacks Visual Focus",
        note: "حدد العنصر الأساسي الذي يجب أن يراه المشاهد أولًا، ثم استخدم Contrast وLighting وDepth وColor Hierarchy لتوجيه الانتباه إليه وتقليل المنافسة من العناصر الثانوية.",
      },
      {
        id: "troubleshooting-16",
        title: "The Lighting Makes the Model Difficult to Read",
        note: "افصل بين الإضاءة الأساسية وإضاءة الفصل عن الخلفية، وراجع شدة الظلال والـExposure وColor Temperature. جرّب Clay Render لتقييم توزيع الضوء بعيدًا عن تأثير الخامات.",
      },
      {
        id: "troubleshooting-17",
        title: "The Render Contains Noise or Fireflies",
        note: "راجع Sampling وDenoising وLight Paths وCaustics وإعدادات الإضاءة، ثم اختبر Render صغيرًا قبل رفع الجودة النهائية. تأكد من أن المشكلة ليست ناتجة عن Materials أو Lights غير مناسبة.",
      },
      {
        id: "troubleshooting-18",
        title: "Render Times Are Too Long",
        note: "حلّل أسباب البطء من خلال Scene Complexity وTexture Resolution وSubdivision وSamples وLighting. استخدم Instancing وRender Optimization وLevel of Detail عند الحاجة دون التضحية بالتفاصيل المهمة.",
      },
      {
        id: "troubleshooting-19",
        title: "The Scene Becomes Slow or Crashes",
        note: "افحص استهلاك RAM وVRAM وحجم Textures وعدد Polygons وModifiers، ثم قلل العناصر غير الضرورية واستخدم Proxy أو Linked Assets وSimplification لتخفيف المشهد.",
      },
      {
        id: "troubleshooting-20",
        title: "The Asset Has Inconsistent Scale",
        note: "راجع Units وObject Scale وReference Dimensions، واتفق على وحدة قياس موحدة مع الفريق أو محرك الألعاب. طبّق Transformations عند الحاجة قبل التصدير.",
      },
      {
        id: "troubleshooting-21",
        title: "The Model Has Flipped Normals",
        note: "استخدم Face Orientation أو أدوات فحص الـNormals لتحديد الأسطح المعكوسة، ثم أعد حساب اتجاهها وتحقق من عدم وجود Faces داخلية أو Geometry متداخلة.",
      },
      {
        id: "troubleshooting-22",
        title:
          "The Asset Looks Good in the DCC Tool but Broken in the Game Engine",
        note: "راجع Export Settings وAxis Orientation وScale وNormals وUV Channels وMaterial Slots، ثم اختبر الاستيراد في مشروع بسيط لتحديد هل المشكلة في الملف أم في إعدادات المحرك.",
      },
      {
        id: "troubleshooting-23",
        title: "The Model Has Too Many Polygons for Its Intended Use",
        note: "حدد مستوى التفاصيل المطلوب حسب المسافة والكاميرا والمنصة، ثم نفّذ Retopology أو Decimation بشكل مدروس. احتفظ بالتفاصيل البصرية المهمة من خلال Normal Maps عند الحاجة.",
      },
      {
        id: "troubleshooting-24",
        title: "The Texture Set Is Too Heavy",
        note: "راجع عدد Texture Sets ودقتها وقنواتها، وادمج أو قلل الخرائط غير الضرورية حسب متطلبات المشروع. استخدم Texture Atlases أو Compression عندما يكون ذلك مناسبًا.",
      },
      {
        id: "troubleshooting-25",
        title: "The Character's Clothing Intersects with the Body",
        note: "راجع سماكة الملابس وCloth Simulation وCollision Settings وMesh Penetration. أصلح المناطق المتداخلة يدويًا أو أعد المحاكاة بإعدادات أكثر استقرارًا.",
      },
      {
        id: "troubleshooting-26",
        title: "Hair or Foliage Looks Unnatural",
        note: "راجع اتجاه الخصل وتوزيع الكثافة والـSilhouette والتنوع في الأحجام، وتأكد من أن التفاصيل تخدم الشكل العام بدل إنتاج كتلة مزدحمة أو متكررة.",
      },
      {
        id: "troubleshooting-27",
        title: "The Scene Looks Too Clean and Unrealistic",
        note: "أضف Wear وDirt وEdge Damage وSurface Variation وفق طبيعة العنصر وبيئته، مع تجنب التوزيع العشوائي أو المبالغ فيه الذي يجعل التفاصيل تبدو مصطنعة.",
      },
      {
        id: "troubleshooting-28",
        title: "The Art Style Is Inconsistent Across Assets",
        note: "راجع Art Direction وShape Language وColor Palette وDetail Density وMaterial Response. أنشئ Style Guide بصريًا واستخدمه لمراجعة الشخصيات والبيئات والـProps.",
      },
      {
        id: "troubleshooting-29",
        title: "The Client or Art Director Rejects the Visual Direction",
        note: "ارجع إلى الـBrief والمراجع والأهداف الفنية، واعرض بدائل واضحة قبل تنفيذ تعديلات كبيرة. وثّق الملاحظات وحدد هل المشكلة في Concept أو Execution أو اختلاف التوقعات.",
      },
      {
        id: "troubleshooting-30",
        title: "The Final Portfolio Piece Does Not Communicate the Work",
        note: "راجع طريقة العرض وليس المجسم فقط. أضف زوايا مناسبة وWireframes وTexture Breakdowns وTurntable وشرحًا مختصرًا لدورك والقرارات الفنية التي اتخذتها.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة ThreeD Artist
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review the Art Brief and References",
          url: "https://www.artstation.com/learning",
          note: "يبدأ اليوم بمراجعة الـBrief والمراجع البصرية والملفات المطلوبة، وفهم نوع الأصل ثلاثي الأبعاد والـArt Style والقيود الفنية، ثم التأكد من المطلوب مع Senior Artist أو Art Director.",
        },
        {
          id: "junior-day-2",
          title: "Organize Project Files and Assets",
          url: "https://docs.blender.org/manual/en/latest/files/index.html",
          note: "يرتب ملفات المشروع والمراجع والخامات والمجسمات داخل هيكل واضح، ويتأكد من تسمية الملفات والإصدارات بشكل منظم لتسهيل التعاون مع بقية الفريق.",
        },
        {
          id: "junior-day-3",
          title: "Collect and Analyze Visual References",
          url: "https://www.pureRef.com/",
          note: "يجمع مراجع للشكل والتشريح والخامات والإضاءة والتفاصيل، ثم يحللها لتحديد الخصائص التي يجب نقلها إلى المجسم بدل الاعتماد على التخمين.",
        },
        {
          id: "junior-day-4",
          title: "Create Initial 3D Blockouts",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/primitives.html",
          note: "ينفذ Blockout أولي للشخصية أو البيئة أو الـProp باستخدام أشكال بسيطة، بهدف اختبار النسب والـSilhouette والتكوين العام قبل الدخول في التفاصيل.",
        },
        {
          id: "junior-day-5",
          title: "Model Assigned 3D Assets",
          url: "https://www.blender.org/support/tutorials/",
          note: "ينفذ أجزاء محددة من المشروع مثل Props أو عناصر بيئية أو أجزاء من شخصية، مع الالتزام بالـReference والـNaming Conventions ومعايير الجودة المتفق عليها.",
        },
        {
          id: "junior-day-6",
          title: "Work on Sculpting and Surface Details",
          url: "https://docs.blender.org/manual/en/latest/sculpt_paint/sculpting/index.html",
          note: "يضيف التفاصيل المطلوبة إلى المجسم باستخدام Sculpting أو Modeling، ويراجع شكل الأسطح والانتقالات والـSilhouette قبل الانتقال إلى المراحل التالية.",
        },
        {
          id: "junior-day-7",
          title: "Perform Basic Retopology and UV Unwrapping",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/retopology.html",
          note: "ينفذ Retopology أو ينظف الـMesh حسب متطلبات المشروع، ثم يجهز UV Layout بطريقة تسمح بإنشاء الخامات واستخدام المجسم دون مشكلات واضحة.",
        },
        {
          id: "junior-day-8",
          title: "Apply Materials and Textures",
          url: "https://learn.substance3d.com/",
          note: "يطبق الخامات والـTextures على الأصول المسندة إليه، ويضبط الخصائص الأساسية مثل Base Color وRoughness وMetallic، ثم يراجع النتيجة تحت إضاءة مناسبة.",
        },
        {
          id: "junior-day-9",
          title: "Prepare Assets for Review",
          url: "https://docs.blender.org/manual/en/latest/render/index.html",
          note: "يجهز Screenshots وClay Renders وWireframes أو Turntable حسب المطلوب، ويرسل النسخة للمراجعة مع توضيح ما تم إنجازه وأي نقاط تحتاج قرارًا.",
        },
        {
          id: "junior-day-10",
          title: "Apply Art Director Feedback",
          url: "https://www.artstation.com/learning",
          note: "ينفذ الملاحظات التي تلقاها على النسب أو التفاصيل أو الخامات أو الشكل العام، ويقارن النسخة المعدلة بالملاحظات للتأكد من معالجة المطلوب.",
        },
        {
          id: "junior-day-11",
          title: "Fix Technical Issues",
          url: "https://docs.blender.org/manual/en/latest/modeling/meshes/mesh_analysis.html",
          note: "يعالج مشكلات مثل Normals غير صحيحة أو UV Overlaps أو Mesh Intersections أو Export Errors، ويطلب مراجعة Senior Artist عند مواجهة مشكلة تتجاوز صلاحياته أو خبرته.",
        },
        {
          id: "junior-day-12",
          title: "Support Environment and Scene Assembly",
          url: "https://docs.blender.org/manual/en/latest/scene_layout/index.html",
          note: "يساعد في وضع الأصول داخل المشهد وضبط مواقعها وأحجامها، ويتأكد من توافقها مع العناصر الأخرى والـComposition العام.",
        },
        {
          id: "junior-day-13",
          title: "Document Work and Update Task Status",
          url: "https://www.atlassian.com/software/jira",
          note: "يوثق الملفات والنسخ النهائية والمشكلات التي ظهرت أثناء التنفيذ، ويحدث حالة المهام على أداة إدارة المشروع لتكون واضحة للفريق.",
        },
        {
          id: "junior-day-14",
          title: "Review Quality and Plan Next Tasks",
          url: "https://www.artstation.com/learning",
          note: "يراجع الأصول التي نفذها وفق ملاحظات الفريق ومعايير الجودة، ويحدد المهام المتبقية والأولويات لليوم التالي مع Senior Artist.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted 3D Art Research",
          description:
            "يستخدم 3D Artist أدوات الذكاء الاصطناعي للبحث عن المراجع البصرية وتحليل الأشكال والخامات والإضاءة والـArt Styles، واختيار أساليب Modeling وSculpting وTexturing المناسبة للأصل المطلوب.",
          days: [
            {
              id: "ai-research-1",
              title: "Research 3D Art References",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أو Claude لتحليل الـArt Brief وتحديد الشكل العام والـArt Style والخصائص البصرية المطلوبة في الـ3D Asset. يطلب اقتراح مراجع للشكل والتشريح والخامات والألوان والإضاءة، ثم يقارن الاقتراحات بمراجع فعلية قبل اعتماد التصميم.",
            },
            {
              id: "ai-research-2",
              title: "Research 3D Modeling Techniques",
              url: "https://www.blender.org/support/tutorials/",
              note: "يستخدم AI Assistants للبحث عن أساليب Hard Surface Modeling وOrganic Modeling وSculpting وProcedural Modeling، وتحديد التقنيات المناسبة حسب نوع الأصل. يراجع خطوات التنفيذ باستخدام Blender Documentation وMaya Documentation بدل الاعتماد على تعليمات غير مختبرة.",
            },
            {
              id: "ai-research-3",
              title: "Research AI 3D Generation Tools",
              url: "https://www.tripo3d.ai/",
              note: "يبحث عن أدوات Text-to-3D وImage-to-3D مثل Tripo وMeshy وRodin، ويقارن إمكانيات توليد المجسمات والتحكم في Polygon Count وTopology وSegmentation وExport Formats. يختار الأداة حسب استخدام الأصل، سواء كان Game Asset أو Product Visualization أو Background Prop.",
            },
            {
              id: "ai-research-4",
              title: "Research Materials and PBR Texturing",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using/features-and-workflows/generative-workflows",
              note: "يستخدم AI للبحث عن طرق إنشاء PBR Materials وتحويل الصور إلى خامات قابلة للاستخدام ثلاثي الأبعاد، ويستكشف Text-to-Texture وImage-to-Texture داخل Substance 3D Sampler. يدرس قنوات Base Color وNormal وRoughness وHeight ويتأكد من ملاءمتها للمادة الحقيقية.",
            },
            {
              id: "ai-research-5",
              title: "Research Lighting and Rendering Styles",
              url: "https://www.adobe.com/products/substance3d.html",
              note: "يستخدم ChatGPT أو Claude لتحليل المراجع المتعلقة بالإضاءة والظلال والانعكاسات والـComposition، والبحث عن إعدادات مناسبة للـStudio Lighting أو Product Rendering أو Environment Art. يحول النتائج إلى Lighting References وMaterial References قابلة للتجربة داخل Blender أو Substance 3D.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted 3D Art Analysis",
          description:
            "يستخدم 3D Artist الذكاء الاصطناعي لتحليل المجسمات والـTopology والـUVs والخامات والتكوين والإضاءة، واكتشاف المشكلات التي تؤثر على جودة الأصل وجاهزيته للاستخدام في الإنتاج.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze 3D Asset Shape and Proportions",
              url: "https://www.tripo3d.ai/",
              note: "يستخدم Tripo أو أدوات Image-to-3D لإنشاء نسخة أولية من المرجع ومقارنة الشكل العام والـSilhouette والنسب مع التصميم المطلوب. يراجع الـArtist الأبعاد والتفاصيل والتكوين داخل Blender، ولا يعتمد على المجسم المولد باعتباره نسخة نهائية دقيقة.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Mesh Topology and Geometry",
              url: "https://docs.blender.org/manual/en/latest/modeling/meshes/mesh_analysis.html",
              note: "يستخدم ChatGPT أو Claude للمساعدة في تحليل مشكلات الـMesh مثل Non-Manifold Geometry وIntersecting Faces وIncorrect Normals وExcessive Polygon Count. يستخدم Blender Mesh Analysis وأدوات الفحص الفعلية لتحديد المناطق المتضررة وإصلاحها يدويًا أو باستخدام Scripts.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze UV Layout and Texture Issues",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-painter/using",
              note: "يستخدم AI Assistants لمساعدته في فهم مشكلات UV Overlaps وTexture Stretching وIncorrect Texel Density وSeams. يراجع UV Layout وTexture Maps داخل Blender وSubstance 3D Painter، ويتأكد من أن الخامات تظهر بشكل صحيح على المجسم.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze PBR Materials and Surface Properties",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using/filters/tools/image-to-material",
              note: "يستخدم Substance 3D Sampler لتحليل صورة سطح حقيقي وإنشاء Material Maps مثل Normal وHeight وRoughness، مع الاستعانة بالـAI في فصل تأثيرات الإضاءة والظلال عن خصائص المادة. يقارن النتائج بالمرجع ويعدل الخامة لتبدو مناسبة للخشب أو المعدن أو القماش أو الحجر.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Lighting and Render Quality",
              url: "https://docs.blender.org/manual/en/latest/render/index.html",
              note: "يستخدم ChatGPT أو Claude لتحليل Render Previews وتحديد المشكلات المحتملة في توزيع الإضاءة والظلال والانعكاسات وMaterial Appearance. يراجع المشهد داخل Blender ويختبر التعديلات على Render Samples وLighting Setup بدل اعتبار تحليل الصورة وحده دليلًا على صحة إعدادات المشهد.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Asset Optimization and Production Readiness",
              url: "https://docs.blender.org/manual/en/latest/files/import_export/index.html",
              note: "يستخدم AI للمساعدة في إعداد قائمة فحص تشمل Polygon Count وUVs وTexture Resolution وMaterial Slots وObject Naming وExport Settings. يراجع الأصل وفق متطلبات Game Engine أو Animation Pipeline أو 3D Printing، ويتأكد من أن الملفات المصدرة تعمل داخل البرنامج المستهدف.",
            },
          ],
        },

        production: {
          title: "AI-Assisted 3D Art Production",
          description:
            "يستخدم 3D Artist أدوات AI لتسريع إنشاء المجسمات والخامات والتفاصيل والـTextures والـMaterials، ثم ينفذ عمليات التنظيف والتحسين والتعديل الفني داخل برامج الإنتاج ثلاثية الأبعاد.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate 3D Models from Text Prompts",
              url: "https://www.meshy.ai/",
              note: "يستخدم Meshy أو Tripo لإنشاء 3D Models من وصف نصي يحدد نوع المجسم والـArt Style والخامات والتفاصيل المطلوبة. يختار النتيجة الأقرب للتصميم، ثم يفحص Geometry وTopology وPolygon Count ويستكمل التعديلات داخل Blender أو Maya قبل اعتماد الأصل.",
            },
            {
              id: "ai-production-2",
              title: "Convert Reference Images into 3D Assets",
              url: "https://www.tripo3d.ai/",
              note: "يستخدم Tripo أو Meshy أو Rodin لتحويل صورة مرجعية أو Concept Art إلى مجسم ثلاثي الأبعاد. في المشروعات التي تتطلب دقة أكبر، يستخدم عدة زوايا مرجعية عند دعم الأداة لذلك، ثم يراجع الأجزاء غير الظاهرة في الصور ويصحح الشكل والنسب والتفاصيل.",
            },
            {
              id: "ai-production-3",
              title: "Generate and Refine 3D Geometry",
              url: "https://www.tripo3d.ai/help/getting-started/what-features-does-tripo-have",
              note: "يستخدم Tripo لإنشاء High-Detail Models أو Smart Mesh حسب الاستخدام، والاستفادة من Segmentation وRetopology والـPolygon Count Controls المتاحة. يراجع Edge Flow وMesh Density وSurface Quality ويعدل المجسم داخل Blender أو ZBrush إذا كانت هناك مشكلات لا تناسب متطلبات الإنتاج.",
            },
            {
              id: "ai-production-4",
              title: "Generate PBR Materials from Images",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using/filters/tools/image-to-material",
              note: "يستخدم Substance 3D Sampler لتحويل صورة سطح حقيقي إلى PBR Material وإنشاء Maps مثل Normal وHeight وRoughness، مع الاستفادة من AI-Powered Image to Material. يراجع الـMaps ويعدل التكرار واللون والـScale والخصائص حتى تظهر المادة بشكل واقعي على المجسم.",
            },
            {
              id: "ai-production-5",
              title: "Generate Textures from Text and Image References",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using/features-and-workflows/generative-workflows",
              note: "يستخدم Text-to-Texture وImage-to-Texture داخل Substance 3D Sampler لإنشاء خامات قابلة للتكرار من وصف نصي أو صورة مرجعية، مثل Fabric وStone وWood وMetal Surfaces. يختار أفضل Variation ويستكمل تعديلها باستخدام Layers وFilters ثم يجهزها كـMaterial.",
            },
            {
              id: "ai-production-6",
              title: "Create and Refine Character or Environment Assets",
              url: "https://www.meshy.ai/",
              note: "يستخدم أدوات AI 3D Generation لإنشاء أجزاء من الشخصيات أو Props أو Environment Assets، مثل الأثاث والصخور والأشجار والعناصر المعمارية. يفصل الأجزاء التي تحتاج إلى تعديل ويضبط التفاصيل والنسب والـMaterials، ثم يدمجها مع بقية عناصر المشهد وفق الـArt Direction.",
            },
            {
              id: "ai-production-7",
              title: "Prepare AI-Generated Assets for Final Rendering",
              url: "https://www.blender.org/",
              note: "ينقل المجسمات والخامات المولدة إلى Blender لتعديل الـGeometry والـUVs والـMaterials والـLighting والـCamera Setup. يراجع الـShading وNormals وTexture Resolution ويجهز Turntable أو Final Render، ويتأكد من أن الأصل يطابق الـArt Brief ومعايير الجودة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted 3D Art Automation",
          description:
            "يستخدم 3D Artist أدوات AI وPython APIs لأتمتة المهام المتكررة في Modeling وAsset Management وTexturing وRendering وExport، وتقليل الوقت المستغرق في تجهيز الأصول ومراجعتها.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Blender Modeling and Asset Tasks",
              url: "https://docs.blender.org/api/current/",
              note: "يستخدم Claude Code أو GitHub Copilot لتوليد Python Scripts باستخدام Blender Python API لأتمتة إنشاء Objects وModifiers وتنظيم Collections وتسمية الملفات وضبط Scene Settings. يختبر الـScripts على نسخة منفصلة من المشروع ويتأكد من عدم تغيير الأصول الأصلية بشكل غير مقصود.",
            },
            {
              id: "ai-automation-2",
              title: "Automate 3D Asset Generation Workflows",
              url: "https://www.tripo3d.ai/",
              note: "يستخدم Tripo API أو Meshy API عند توفر التكامل المناسب لأتمتة إرسال Text Prompts أو Reference Images إلى خدمات توليد المجسمات واستقبال النتائج. ينظم أسماء الملفات والإصدارات ويحتفظ بنتائج كل محاولة حتى يستطيع اختيار الأصل المناسب ومراجعته قبل إدخاله في المشروع.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Texture Preparation",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using",
              note: "يستخدم Scripts وAI Assistants لتنظيم Texture Files وMaterial Maps وإعادة تسمية الملفات وتجهيز قنوات Base Color وNormal وRoughness وMetallic. يراجع Color Space وTexture Resolution وNaming Conventions ويتأكد من توافق الملفات مع البرنامج أو الـGame Engine المستهدف.",
            },
            {
              id: "ai-automation-4",
              title: "Automate 3D Asset Quality Checks",
              url: "https://docs.blender.org/api/current/",
              note: "يستخدم Claude Code أو Copilot لإنشاء Blender Python Scripts تفحص Mesh Objects وMissing Materials وUV Layers وNormals وObject Names وPolygon Counts. تصدر الـScripts تقريرًا بالأصول التي تحتاج إلى إصلاح، بينما يراجع الـArtist النتائج بصريًا قبل إجراء التغييرات.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Rendering and Turntable Production",
              url: "https://docs.blender.org/manual/en/latest/render/index.html",
              note: "يستخدم Blender Python API مع AI Coding Assistants لإنشاء أو تحديث Camera Settings وLighting Presets وRender Settings وإعداد Turntable Animations لمجموعة من الأصول. يختبر جودة الصور والإضاءة والخامات قبل اعتماد إعدادات الإنتاج الجماعي.",
            },
            {
              id: "ai-automation-6",
              title: "Automate 3D Asset Export and Delivery",
              url: "https://docs.blender.org/api/current/",
              note: "يستخدم Python Scripts بمساعدة Claude Code أو Copilot لأتمتة Export للأصول بصيغ مثل FBX وOBJ وGLB وUSD حسب متطلبات المشروع. يراجع Scale وAxis Orientation وApplied Transforms وMaterials وTexture Paths، ثم يختبر الملفات داخل البرنامج المستهدف.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Asset Review and Production Tracking",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط أدوات إدارة المشروع وملفات الأصول وإشعارات الفريق، ويمكنه إضافة AI API لتلخيص ملاحظات Art Director وتحويلها إلى مهام مثل تعديل الخامة أو إعادة بناء جزء من المجسم. يتأكد من ربط كل ملاحظة بالنسخة الصحيحة من الأصل قبل تنفيذها.",
            },
          ],
        },

        appBuilder: {
          title: "AI 3D Asset and Environment Builders",
          description:
            "يستخدم 3D Artist منصات AI المتخصصة لبناء المجسمات والشخصيات والبيئات والخامات من النصوص والصور، وتجهيز نماذج أولية قابلة للتعديل داخل برامج 3D الاحترافية.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build 3D Assets with Meshy",
              url: "https://www.meshy.ai/",
              note: "يستخدم Meshy لإنشاء مجسمات من Text Prompts أو Images، وتوليد Textures وتجهيز بعض عمليات Retopology وRigging المتاحة في المنصة. يختار نوع الأصل والنتيجة المناسبة، ثم يصدر المجسم إلى Blender أو Maya لاستكمال التنظيف والتعديل الفني.",
            },
            {
              id: "ai-builder-2",
              title: "Build Production 3D Models with Tripo",
              url: "https://www.tripo3d.ai/",
              note: "يستخدم Tripo لبناء 3D Models من النصوص والصور ومراجع متعددة الزوايا، والاستفادة من Smart Mesh وSegmentation وAI Texturing وSmart UV وRetopology. يختار إعدادات التوليد حسب الاستخدام النهائي، ثم يراجع الـTopology والـMaterials قبل تسليم الأصل.",
            },
            {
              id: "ai-builder-3",
              title: "Build Detailed 3D Assets with Rodin",
              url: "https://hyper3d.ai/",
              note: "يستخدم Hyper3D Rodin لتحويل الصور أو المراجع إلى مجسمات ثلاثية الأبعاد بتفاصيل مناسبة للـAsset Creation وProduct Visualization. يراجع الشكل والـGeometry والـMaterials والـExport Options، ثم ينقل النموذج إلى برنامج 3D لاستكمال الـRetopology والـUVs عند الحاجة.",
            },
            {
              id: "ai-builder-4",
              title: "Build 3D Materials with Substance 3D Sampler",
              url: "https://www.adobe.com/products/substance3d-sampler.html",
              note: "يستخدم Substance 3D Sampler لإنشاء Materials من الصور أو الأوصاف النصية باستخدام Image-to-Material وText-to-Texture وImage-to-Texture. يدمج النتائج مع Layers وFilters ويصدر الـMaterial Maps لاستخدامها في Substance 3D Painter أو Blender أو برامج 3D أخرى.",
            },
            {
              id: "ai-builder-5",
              title: "Build Procedural 3D Assets with Blender",
              url: "https://www.blender.org/",
              note: "يستخدم Blender Geometry Nodes وPython API مع Claude Code أو GitHub Copilot لإنشاء أدوات Parametric وProcedural Assets، مثل تكرار العناصر المعمارية أو إنشاء الصخور والنباتات أو توزيع Props داخل البيئة. الذكاء الاصطناعي يساعد في كتابة الـNodes والـScripts، بينما يختبر الـArtist النتيجة ويتحكم في الشكل النهائي.",
            },
            {
              id: "ai-builder-6",
              title: "Build and Assemble 3D Scenes with Spline",
              url: "https://spline.design/",
              note: "يستخدم Spline لإنشاء وتعديل مشاهد 3D تفاعلية للويب، والاستفادة من إمكانيات AI المتاحة لتسريع إنشاء بعض العناصر والتجارب البصرية. يجهز Objects وMaterials وInteractions ويختبر المشهد في المتصفح، مع إدراك أن Spline مناسب أكثر للتجارب التفاعلية والويب وليس بديلًا كاملًا عن Blender أو Maya في إنتاج Game Assets أو VFX.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "3D Artist AI Production Agent",
          description:
            "يستخدم 3D Artist Coding Agent متصلًا ببرامج 3D وملفات المشروع لتنفيذ مهام تقنية متعددة الخطوات، مثل فحص المجسمات وكتابة Scripts وتنظيم الخامات وتصدير الأصول. الـAgent يساعد في تنفيذ المهام والأتمتة، بينما يظل القرار الفني النهائي للـArtist.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Configure a 3D Artist Coding Agent",
              url: "https://docs.blender.org/api/current/",
              note: "يجهز Claude Code أو Cursor أو GitHub Copilot للعمل مع Blender Python API أو Maya Python، ويحدد ملفات المشروع والأدوات والأوامر المسموح بها. يضيف تعليمات للمشروع توضح Naming Conventions وهيكل الملفات والـAsset Requirements، ويختبر قدرة الـAgent على قراءة المشهد دون إجراء تعديلات غير مطلوبة.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate 3D Asset Inspection",
              url: "https://docs.blender.org/api/current/",
              note: "يكلف الـAgent بفحص ملفات Blender Scene وتحليل Objects وMeshes وMaterials وUV Layers وCollections وPolygon Counts باستخدام Python API. يطلب منه إنشاء تقرير عن الأصول الناقصة والمشكلات التقنية والأجزاء التي تحتاج إلى مراجعة قبل بدء الإنتاج.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate Procedural Modeling Tasks",
              url: "https://docs.blender.org/api/current/",
              note: "يكلف Claude Code أو Cursor بكتابة Blender Python Scripts وGeometry Nodes Workflows لإنشاء أو تعديل أصول قابلة للتكرار مثل Props والعناصر المعمارية والبيئية. يحدد مواصفات الشكل والأبعاد والـParameters المطلوبة، ثم يراجع الـArtist النتيجة ويعدلها وفق الـArt Direction.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate Material and Texture Preparation",
              url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using",
              note: "يكلف الـAgent بتنظيم Material Libraries وTexture Maps وملفات المشروع، وكتابة Scripts لتوصيل Material Nodes وضبط أسماء القنوات وإعدادات الخامات داخل Blender عند توفر الواجهات البرمجية المناسبة. يراجع الـArtist الـShading والـPBR Values والنتيجة تحت الإضاءة قبل اعتماد الخامة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate Asset Optimization and Export",
              url: "https://docs.blender.org/api/current/",
              note: "يكلف الـAgent بفحص Polygon Counts وMesh Issues وUV Layers وMissing Textures، ثم تشغيل Scripts لتنفيذ عمليات التحسين والتصدير وفق إعدادات المشروع. يختبر الأصول المصدرة في Unity أو Unreal أو البرنامج المستهدف ويتأكد من عدم فقدان Materials أو تغيير Scale أو Orientation.",
            },
            {
              id: "ai-agent-single-6",
              title: "Review AI Agent Asset Modifications",
              url: "https://www.blender.org/",
              note: "يراجع الـArtist ملفات المشهد والـScripts والتغييرات التي نفذها الـAgent، ويقارن النسخة الجديدة بالأصل وبالمراجع الفنية. يشغل Render Preview ويتأكد من سلامة Geometry وMaterials وUVs، ويعتمد التعديلات بنفسه قبل إدخالها في Production.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent 3D Art Production Team",
          description:
            "يقسم مشروع إنشاء الأصول ثلاثية الأبعاد إلى Agents متخصصة؛ Research Agent يجمع المراجع، وAnalysis Agent يحلل الشكل والمواصفات، وExecution Agent ينفذ مهام إنشاء الأصول وتجهيزها، وSupervisor Agent يراجع النتائج وينسق انتقال العمل. يمكن استخدام LangGraph لتنظيم الـWorkflow بين الـAgents، مع اعتماد الـArtist للنتيجة الفنية النهائية.",
          agents: {
            researchAgent: {
              title: "3D Art Research Agent",
              description:
                "مسؤول عن جمع المراجع البصرية وتحليل الـArt Brief والبحث عن تقنيات Modeling وTexturing وLighting والأدوات المناسبة للأصل المطلوب.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Collect 3D Art and Design References",
                  url: "https://www.artstation.com/",
                  note: "يحلل وصف الأصل المطلوب ويجمع مراجع بصرية للشكل والتشريح والـArt Style والألوان والتفاصيل والخامات. يستخدم AI لتصنيف المراجع وتلخيص الخصائص المشتركة بينها، ثم يجهز Reference Board يراجعه Art Director أو 3D Artist.",
                },
                {
                  id: "multi-research-2",
                  title: "Research 3D Modeling and Asset Generation Tools",
                  url: "https://www.tripo3d.ai/",
                  note: "يقارن أدوات توليد المجسمات مثل Tripo وMeshy وRodin، ويبحث في إمكانيات Text-to-3D وImage-to-3D وMulti-view Generation وRetopology وExport Formats. يقدم توصية بالأداة المناسبة حسب نوع الأصل ومتطلبات الـPipeline.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Materials and Rendering References",
                  url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using",
                  note: "يجمع مراجع للخامات وPBR Maps والإضاءة والـSurface Details، ويحدد خصائص المواد المطلوبة مثل Roughness وMetallic وNormal Details. يجهز Material References وLighting References ويرسلها إلى Analysis Agent.",
                },
              ],
            },

            analysisAgent: {
              title: "3D Art Analysis Agent",
              description:
                "مسؤول عن تحليل مواصفات الأصل والمراجع والـGeometry والخامات والـUVs، وتقسيم العمل إلى مهام إنتاج واضحة وقابلة للفحص.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze 3D Asset Brief and Specifications",
                  url: "https://chatgpt.com/",
                  note: "يحول الـArt Brief إلى مواصفات قابلة للتنفيذ تشمل Asset Type وDimensions وArt Style وPolygon Budget وTexture Resolution وTarget Platform. يحدد الأجزاء التي تحتاج إلى Modeling أو Sculpting أو Texturing أو Procedural Generation.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Reference Geometry and Asset Structure",
                  url: "https://docs.blender.org/manual/en/latest/modeling/index.html",
                  note: "يحلل المراجع ويحدد الأشكال الأساسية والـSilhouette والأجزاء المنفصلة والخصائص الهندسية المطلوبة. يجهز خطة Blockout وModeling ويحدد الأجزاء التي يمكن توليدها بالـAI والأجزاء التي تحتاج إلى بناء يدوي دقيق.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze Topology, UVs and Material Requirements",
                  url: "https://docs.blender.org/manual/en/latest/modeling/meshes/index.html",
                  note: "يحدد متطلبات الـTopology والـUV Layout والـTexture Maps والـMaterial Slots حسب استخدام الأصل. يراجع احتياجات الـGame Engine أو Render Pipeline ويحولها إلى شروط قبول واضحة يلتزم بها Execution Agent.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Break Down 3D Asset Production Tasks",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يقسم عملية الإنتاج إلى Blockout وModeling وSculpting وRetopology وUV Unwrapping وTexturing وLighting وExport. يحدد ترتيب المراحل والاعتماديات بينها والمخرجات المطلوبة من كل مرحلة.",
                },
              ],
            },

            executionAgent: {
              title: "3D Art Execution Agent",
              description:
                "مسؤول عن تنفيذ المهام التقنية داخل برامج 3D، وإنشاء المجسمات الأولية وكتابة Scripts وتجهيز الخامات والـUVs وتصدير الأصول.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Generate Initial 3D Asset Models",
                  url: "https://www.meshy.ai/",
                  note: "يستخدم Meshy أو Tripo أو Rodin لتوليد مجسمات أولية من النصوص أو الصور المرجعية حسب مواصفات Analysis Agent. يصدر النماذج إلى Blender أو Maya ويجهزها لمرحلة التنظيف والتعديل.",
                },
                {
                  id: "multi-execution-2",
                  title: "Refine Geometry and Asset Topology",
                  url: "https://docs.blender.org/api/current/",
                  note: "ينفذ Scripts لمعالجة بعض مشكلات Geometry وتنظيم Mesh Objects وتطبيق Modifiers وإعداد عمليات Decimation أو Remeshing المناسبة. يلتزم بمتطلبات الـPolygon Budget والـTopology ويرسل النتيجة إلى Artist للمراجعة.",
                },
                {
                  id: "multi-execution-3",
                  title: "Generate and Apply 3D Materials",
                  url: "https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using",
                  note: "يستخدم Substance 3D Sampler لإنشاء Material Maps من الصور أو النصوص، ثم يجهز الخامات لتطبيقها على المجسم. يراجع قنوات PBR وTexture Resolution وMaterial Assignments ويتأكد من توافقها مع البرنامج المستهدف.",
                },
                {
                  id: "multi-execution-4",
                  title: "Prepare and Export Production Assets",
                  url: "https://docs.blender.org/api/current/",
                  note: "ينفذ عمليات تنظيم Scene Objects وNaming وUV Validation وTexture Path Checks وExport باستخدام Blender Python API. يجهز الملفات بصيغ FBX أو OBJ أو GLB أو USD حسب متطلبات المشروع ويختبرها قبل التسليم.",
                },
              ],
            },

            supervisorAgent: {
              title: "3D Art Supervisor Agent",
              description:
                "مسؤول عن تنسيق الـAgents ومراجعة اكتمال الأصول ومطابقة المواصفات الفنية، وتجهيز الملفات والملاحظات للمراجعة والاعتماد النهائي من 3D Artist أو Art Director.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Multi-Agent 3D Art Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنظيم انتقال المهام والنتائج بين Research Agent وAnalysis Agent وExecution Agent، وتحديد المراحل التي يمكن تنفيذها بالتوازي وشروط الانتقال بينها. يتابع اكتمال كل مرحلة ويعيد المهام غير المكتملة إلى الـAgent المسؤول.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Validate 3D Asset Specifications",
                  url: "https://docs.blender.org/api/current/",
                  note: "يراجع الأصول الناتجة ويقارنها بالمواصفات المحددة، بما يشمل Dimensions وPolygon Count وObject Structure وUVs وMaterial Assignments وTexture Resolution. يحدد العناصر التي لا تحقق شروط التسليم ويطلب إعادة معالجتها.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review Asset Visual and Technical Quality",
                  url: "https://www.blender.org/",
                  note: "يجمع Render Previews وWireframes وMaterial Previews وتقارير الفحص، ويحدد المشكلات التقنية والبصرية المحتملة مثل Distorted Geometry وIncorrect Normals وTexture Stretching وMaterial Issues. يجهز ملاحظات للمراجعة البشرية ولا يستبدل قرار Art Director في الحكم على الجودة الفنية.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Prepare Final 3D Asset Delivery",
                  url: "https://www.artstation.com/learning",
                  note: "يجمع ملفات المجسمات والخامات والـTextures والنسخ النهائية وScreenshots وTurntables وتقارير الفحص. يتأكد من تنظيم الملفات ووضوح الإصدارات وإغلاق الملاحظات الفنية، ثم يجهز حزمة التسليم لمراجعة واعتماد الـ3D Artist أو Art Director.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص ThreeD Artist
     * ----------------------------------------------------- */

    skills: [
      "3D Art and Visual Development",
      "Visual Storytelling",
      "Art Direction Understanding",
      "Concept Art Interpretation",
      "Visual Research and Reference Analysis",
      "Creative Concept Development",
      "Shape Language",
      "Silhouette Design",
      "Composition and Visual Balance",
      "Color Theory",
      "Anatomy and Human Proportions",
      "Creature Anatomy and Design",
      "Character Art",
      "Environment Art",
      "Prop Art",
      "Organic Modeling",
      "Hard Surface Modeling",
      "High-Poly Modeling",
      "Low-Poly Modeling",
      "Digital Sculpting",
      "Character Sculpting",
      "Environment Sculpting",
      "Retopology",
      "Clean Topology",
      "UV Mapping and Unwrapping",
      "PBR Texturing",
      "Texture Painting",
      "Texture Baking",
      "Material Creation",
      "Surface Detailing",
      "Procedural Texturing",
      "Character Look Development",
      "Environment Look Development",
      "Lighting and Shading",
      "Cinematic Lighting",
      "Camera Composition",
      "Rendering and Render Optimization",
      "Realistic 3D Art",
      "Stylized 3D Art",
      "Photorealistic Rendering",
      "Game Art Asset Creation",
      "Film and VFX Asset Creation",
      "Visual Effects Awareness",
      "3D Scene Assembly",
      "Asset Optimization",
      "Real-Time Rendering Awareness",
      "LOD Preparation",
      "3D Asset Presentation",
      "Turntable Rendering",
      "Wireframe and Technical Breakdown",
      "Blender",
      "ZBrush",
      "Autodesk Maya",
      "Autodesk 3ds Max",
      "Cinema 4D",
      "Substance 3D Painter",
      "Substance 3D Designer",
      "Unreal Engine",
      "Houdini",
      "Marmoset Toolbag",
      "Marvelous Designer",
      "Photoshop",
      "PureRef",
      "ArtStation Portfolio Development",
      "Visual Quality Control",
      "Attention to Detail",
      "Creative Problem Solving",
      "Time and Task Management",
      "Feedback Interpretation",
      "Collaboration with Art and Technical Teams",
      "Communication with Art Directors",
      "Production Pipeline Awareness",
      "File Organization and Version Control",
      "Continuous Learning and Artistic Development",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص ThreeD Artist باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "التصميم والإبداع / الفن ثلاثي الأبعاد",
      level: "التخصص الوظيفي",
      title: "3D Artist",
      arabicTitle: "فنان ثلاثي الأبعاد",
      intro:
        "فنان ثلاثي الأبعاد مسؤول عن ابتكار وتنفيذ أعمال فنية باستخدام تقنيات 3D، مثل تصميم الشخصيات والكائنات والبيئات والعناصر، وتطوير أشكالها وتفاصيلها وخاماتها وإضاءتها لإنتاج مشاهد وأصول بصرية ذات جودة فنية عالية. يجمع الدور بين المهارة التقنية والحس الإبداعي والقدرة على تحويل الأفكار والمراجع إلى أعمال ثلاثية الأبعاد متكاملة. وقد يتخصص الفنان في Character Art أو Environment Art أو Prop Art أو Creature Art أو Lighting أو Texturing أو يعمل كـ3D Generalist حسب طبيعة المشروع.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم العمل",
      roleSummary: "عن دور 3D Artist",
      roleSummaryText:
        "يحوّل الأفكار والـConcept Art والمراجع البصرية إلى أعمال ثلاثية الأبعاد، بداية من تطوير الشكل والـSilhouette والنمذجة والنحت، مرورًا بالخامات والتفاصيل والإضاءة، وصولًا إلى الرندر والعرض النهائي. يركز على الجودة الفنية والهوية البصرية والـVisual Storytelling، مع الالتزام بمتطلبات الإنتاج.",
      focus: "المحاور الأساسية للتخصص",
      focusItems: [
        "تصميم ونحت الشخصيات والكائنات والعناصر والبيئات ثلاثية الأبعاد.",
        "تطوير الأشكال والتفاصيل والخامات بما يتوافق مع الـArt Direction.",
        "إنشاء أعمال واقعية أو Stylized حسب أسلوب المشروع.",
        "إنتاج مشاهد وأصول ثلاثية الأبعاد بجودة فنية وتقنية مناسبة.",
        "التعاون مع Art Directors وTechnical Artists وفرق الإنتاج.",
      ],
      organize: "طبيعة العمل والتخصصات الفرعية",
      organizeText:
        "قد يعمل 3D Artist كفنان عام أو يتخصص في مجال محدد؛ مثل Character Artist لتصميم الشخصيات، وEnvironment Artist لبناء البيئات، وProp Artist لتصميم العناصر، وCreature Artist لتصميم الكائنات، وTexture Artist للخامات، وLighting Artist للإضاءة. تختلف المسؤوليات حسب الاستوديو ونوع الإنتاج، ولا يعني المسمى بالضرورة أن الفنان مسؤول عن التحريك أو البرمجة أو جميع مراحل الإنتاج.",
      sourceTitle: "المصادر المرئية",
      sourceHelp:
        "قنوات ومجتمعات تساعدك على متابعة الأعمال الفنية وتقنيات النمذجة والنحت والخامات والإضاءة وتطوير مستواك في مجال 3D Art.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم العمل في دور 3D Artist",
      dayIntro:
        "تختلف المهام اليومية حسب مستوى الخبرة وطبيعة المشروع والتخصص الفرعي، لكن العمل يدور حول تطوير الأصول الفنية ومراجعتها وتحسين جودتها والتعاون مع فريق الإنتاج.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام يومية مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "هذا الملف يوضح المهارات والمصادر والمهام الشائعة في التخصص. قد تختلف المتطلبات الفعلية حسب مجال العمل، مثل الألعاب أو الأفلام أو الإعلانات أو الإنتاج ثلاثي الأبعاد.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم عرض محتوى التخصص وفق البيانات المسجلة في المكتبة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Design & Creative / 3D Art",
      level: "Professional Role",
      title: "3D Artist",
      arabicTitle: "3D Artist",
      intro:
        "A 3D Artist creates visual artwork using 3D techniques, including characters, creatures, environments, and props. The role involves developing shapes, details, materials, lighting, and final renders to produce visually compelling 3D assets and scenes. It combines technical production skills with artistic judgment and the ability to translate ideas and references into complete 3D artwork. Depending on the project, a 3D Artist may specialize in Character Art, Environment Art, Prop Art, Creature Art, Lighting, or Texturing, or work as a 3D Generalist.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the 3D Artist Role",
      roleSummaryText:
        "A 3D Artist transforms ideas, concept art, and visual references into 3D artwork. The process can include shape development, silhouette design, modeling, sculpting, texturing, detailing, lighting, rendering, and final presentation. The role emphasizes artistic quality, visual identity, and visual storytelling while meeting production requirements.",
      focus: "Core Areas of Focus",
      focusItems: [
        "Designing and sculpting 3D characters, creatures, props, and environments.",
        "Developing shapes, details, and materials according to the art direction.",
        "Creating realistic or stylized artwork based on the project's visual style.",
        "Producing 3D assets and scenes that meet artistic and technical quality standards.",
        "Collaborating with art directors, technical artists, and production teams.",
      ],
      organize: "Work Structure and Specializations",
      organizeText:
        "A 3D Artist may work as a generalist or specialize in a specific area. Examples include Character Artist for character creation, Environment Artist for environments, Prop Artist for objects, Creature Artist for creatures, Texture Artist for materials, and Lighting Artist for lighting. Responsibilities vary by studio and production type. The title does not automatically mean the artist is responsible for animation, programming, or every production stage.",
      sourceTitle: "Visual Sources",
      sourceHelp:
        "Channels and communities for exploring 3D artwork, modeling, sculpting, texturing, lighting techniques, and professional development in 3D Art.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Role",
      dayIntro:
        "Daily responsibilities vary according to experience, project requirements, and specialization. The work generally involves developing 3D assets, reviewing artwork, improving visual quality, and collaborating with the production team.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the Junior level yet.",
      noDaysSenior: "No daily tasks have been added for the Senior level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile covers common skills, resources, and responsibilities for the role. Actual requirements may vary across industries such as games, film, advertising, and 3D production.",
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
      "[3D Artist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-3d-artist",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[3D Artist] Failed to register profile.");
    return;
  }

  console.info("[3D Artist] Profile registered successfully.");
})();
