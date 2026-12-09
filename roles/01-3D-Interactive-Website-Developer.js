(() => {
  "use strict";

  /* =========================================================
   * 1. 3D Interactive Website Developer DATA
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
          title: "Three.js Journey",
          url: "https://www.youtube.com/@ThreejsJourney",
          note: "تعلم Three.js من الأساسيات إلى بناء تجارب 3D Interactive Websites و3D Scenes وLighting وMaterials وShaders.",
        },
        {
          id: "source-yt-2",
          title: "Bruno Simon",
          url: "https://www.youtube.com/@BrunoSimon",
          note: "مصدر ملهم لتعلم Creative Web Development وInteractive 3D Websites وThree.js وPhysics و3D Portfolio Experiences.",
        },
        {
          id: "source-yt-3",
          title: "Three.js",
          url: "https://www.youtube.com/@threejs",
          note: "متابعة شروحات وأمثلة Three.js وتعلم إنشاء المشاهد ثلاثية الأبعاد والتفاعل مع الكاميرا والإضاءة والخامات.",
        },
        {
          id: "source-yt-4",
          title: "Codrops",
          url: "https://www.youtube.com/@codrops",
          note: "استكشاف تجارب Creative Coding وWebGL وGLSL وInteractive Web Design والمؤثرات البصرية المتقدمة.",
        },
        {
          id: "source-yt-5",
          title: "The Coding Train",
          url: "https://www.youtube.com/@TheCodingTrain",
          note: "تعلم Creative Coding وGenerative Art وInteractive Graphics وMathematical Visualizations.",
        },
        {
          id: "source-yt-6",
          title: "SimonDev",
          url: "https://www.youtube.com/@simondev758",
          note: "شروحات متقدمة في WebGL وThree.js و3D Graphics وGame Development وRendering Techniques.",
        },
        {
          id: "source-yt-7",
          title: "Drei / React Three Fiber",
          url: "https://www.youtube.com/@pmndrs",
          note: "التعرف على React Three Fiber ومكتبات pmndrs وأدوات بناء تجارب 3D باستخدام React.",
        },
        {
          id: "source-yt-8",
          title: "Fireship",
          url: "https://www.youtube.com/@Fireship",
          note: "شروحات سريعة حول Three.js وWebGL وReact وJavaScript وأحدث تقنيات تطوير الويب.",
        },
        {
          id: "source-yt-9",
          title: "Blender",
          url: "https://www.youtube.com/@BlenderOfficial",
          note: "تعلم تصميم النماذج ثلاثية الأبعاد وMaterials وTexturing وAnimation وتجهيز الأصول للاستخدام داخل الويب.",
        },
        {
          id: "source-yt-10",
          title: "Grant Abbitt",
          url: "https://www.youtube.com/@grabbitt",
          note: "دروس عملية في Blender وLow Poly Modeling و3D Assets وTexturing وتصميم العناصر ثلاثية الأبعاد.",
        },
        {
          id: "source-yt-11",
          title: "Kevin Powell",
          url: "https://www.youtube.com/@KevinPowell",
          note: "تعلم CSS المتقدم وResponsive Design وAnimations وواجهة المستخدم التي تكمل تجارب 3D Websites.",
        },
        {
          id: "source-yt-12",
          title: "GSAP",
          url: "https://www.youtube.com/@GreenSockLearning",
          note: "تعلم GSAP وScrollTrigger وTimeline Animations وربط الحركة والتفاعلات ثلاثية الأبعاد بحركة الصفحة.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Three.js",
          url: "https://www.facebook.com/threejs/",
          note: "متابعة أخبار Three.js وأمثلة تطوير المشاهد ثلاثية الأبعاد وتجارب WebGL.",
        },
        {
          id: "source-fb-2",
          title: "Blender",
          url: "https://www.facebook.com/Blender3D/",
          note: "متابعة مجتمع Blender وأعمال 3D Modeling وAnimation ومواد التعلم والتصميم ثلاثي الأبعاد.",
        },
        {
          id: "source-fb-3",
          title: "GSAP",
          url: "https://www.facebook.com/greensock/",
          note: "متابعة أدوات GSAP وأمثلة Web Animations وScroll-Based Interactions.",
        },
        {
          id: "source-fb-4",
          title: "CodePen",
          url: "https://www.facebook.com/CodePen/",
          note: "استكشاف مشاريع Frontend وCreative Coding وCSS Animations والتجارب التفاعلية.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Three.js",
          url: "https://www.instagram.com/three.js/",
          note: "استكشاف مشاهد 3D وأمثلة Three.js وأفكار Interactive Web Experiences.",
        },
        {
          id: "source-ig-2",
          title: "Bruno Simon",
          url: "https://www.instagram.com/bruno_simon/",
          note: "الإلهام من تجارب 3D Websites وInteractive Portfolios وCreative Web Development.",
        },
        {
          id: "source-ig-3",
          title: "Blender",
          url: "https://www.instagram.com/blender.official/",
          note: "استكشاف أعمال 3D Modeling وRendering وAnimation ومواد التصميم ثلاثي الأبعاد.",
        },
        {
          id: "source-ig-4",
          title: "Spline",
          url: "https://www.instagram.com/spline/",
          note: "اكتشاف أفكار Interactive 3D Design و3D Web Experiences وNo-Code 3D Scenes.",
        },
        {
          id: "source-ig-5",
          title: "Codrops",
          url: "https://www.instagram.com/codrops/",
          note: "متابعة أحدث التجارب الإبداعية في WebGL وCreative Coding وInteractive Web Design.",
        },
        {
          id: "source-ig-6",
          title: "Awwwards",
          url: "https://www.instagram.com/awwwards/",
          note: "استكشاف مواقع الويب الإبداعية والتصميمات الحائزة على جوائز وتجارب 3D Websites.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Three.js Discourse",
          url: "https://discourse.threejs.org/",
          note: "مجتمع متخصص في Three.js لمناقشة WebGL و3D Rendering وMaterials وLighting وحل المشكلات التقنية.",
        },
        {
          id: "source-community-2",
          title: "Three.js GitHub",
          url: "https://github.com/mrdoob/three.js",
          note: "استكشاف الكود المصدري والأمثلة والمشروعات والمساهمات المتعلقة بمكتبة Three.js.",
        },
        {
          id: "source-community-3",
          title: "React Three Fiber GitHub",
          url: "https://github.com/pmndrs/react-three-fiber",
          note: "متابعة تطوير React Three Fiber ومناقشة بناء مشاهد 3D باستخدام React.",
        },
        {
          id: "source-community-4",
          title: "Reddit Three.js",
          url: "https://www.reddit.com/r/threejs/",
          note: "مناقشة مشاريع Three.js والتحديات التقنية وأفكار Interactive 3D Websites.",
        },
        {
          id: "source-community-5",
          title: "Reddit WebGL",
          url: "https://www.reddit.com/r/webgl/",
          note: "مجتمع لمناقشة WebGL وGPU Rendering وShaders وReal-Time Graphics.",
        },
        {
          id: "source-community-6",
          title: "Reddit Blender",
          url: "https://www.reddit.com/r/blender/",
          note: "مجتمع متخصص في Blender و3D Modeling وTexturing وRendering وAnimation.",
        },
        {
          id: "source-community-7",
          title: "Reddit Web Development",
          url: "https://www.reddit.com/r/webdev/",
          note: "مناقشة تطوير المواقع وFrontend Engineering وJavaScript وInteractive Web Applications.",
        },
        {
          id: "source-community-8",
          title: "GSAP Community",
          url: "https://gsap.com/community/",
          note: "مجتمع لمشاركة حلول Animation وScrollTrigger وTimeline وInteractive Web Experiences.",
        },
        {
          id: "source-community-9",
          title: "Blender Artists",
          url: "https://blenderartists.org/",
          note: "مجتمع متخصص في 3D Modeling وBlender وMaterials وLighting وRendering.",
        },
        {
          id: "source-community-10",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/",
          note: "البحث عن حلول مشكلات JavaScript وThree.js وReact وWebGL وPerformance Optimization.",
        },
        {
          id: "source-community-11",
          title: "CodePen Community",
          url: "https://codepen.io/",
          note: "استكشاف ومشاركة تجارب Creative Coding وCSS وJavaScript وWeb Animations.",
        },
        {
          id: "source-community-12",
          title: "Awwwards",
          url: "https://www.awwwards.com/",
          note: "استكشاف المواقع الإبداعية والاتجاهات الحديثة في Interactive Design و3D Web Experiences.",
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
        title: "3D Web Development Roadmap",
        url: "https://roadmap.sh/frontend",
        note: "فهم مسار Frontend Development والمهارات المطلوبة لبناء مواقع ويب تفاعلية ثلاثية الأبعاد.",
      },
      {
        id: "knowledge-2",
        title: "Three.js Fundamentals",
        url: "https://threejs.org/manual/",
        note: "تعلم أساسيات Three.js وبناء Scenes وCameras وRenderers وObjects و3D Environments.",
      },
      {
        id: "knowledge-3",
        title: "3D Graphics Fundamentals",
        url: "https://threejs.org/manual/",
        note: "فهم أساسيات الرسومات ثلاثية الأبعاد مثل Coordinates وVertices وFaces وMeshes وTransforms.",
      },
      {
        id: "knowledge-4",
        title: "WebGL Fundamentals",
        url: "https://webglfundamentals.org/",
        note: "فهم كيفية استخدام GPU لرسم الرسومات ثلاثية الأبعاد داخل المتصفح والتعامل مع Graphics Pipeline.",
      },
      {
        id: "knowledge-5",
        title: "WebGPU Fundamentals",
        url: "https://webgpufundamentals.org/",
        note: "التعرف على WebGPU ومفاهيم GPU Programming وRendering وCompute Shaders.",
      },
      {
        id: "knowledge-6",
        title: "JavaScript for 3D Development",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "إتقان JavaScript وES Modules وClasses وPromises وAsync/Await وDOM Events لبناء تطبيقات 3D.",
      },
      {
        id: "knowledge-7",
        title: "TypeScript Fundamentals",
        url: "https://www.typescriptlang.org/docs/",
        note: "تعلم Static Typing وInterfaces وGenerics وTypes وتنظيم مشروعات 3D كبيرة باستخدام TypeScript.",
      },
      {
        id: "knowledge-8",
        title: "React Fundamentals",
        url: "https://react.dev/learn",
        note: "فهم Components وProps وState وHooks وLifecycle لبناء واجهات تفاعلية لمشروعات 3D.",
      },
      {
        id: "knowledge-9",
        title: "React Three Fiber",
        url: "https://r3f.docs.pmnd.rs/",
        note: "تعلم بناء وإدارة Three.js Scenes باستخدام React Components وHooks وDeclarative 3D Rendering.",
      },
      {
        id: "knowledge-10",
        title: "Drei Fundamentals",
        url: "https://drei.docs.pmnd.rs/",
        note: "التعرف على مكتبة Drei واستخدام Helpers الجاهزة للكاميرات والإضاءة والخامات والنماذج والحركة.",
      },
      {
        id: "knowledge-11",
        title: "Scene Graph",
        url: "https://threejs.org/docs/#api/en/core/Object3D",
        note: "فهم تنظيم عناصر المشهد ثلاثي الأبعاد في Hierarchical Structure وإدارة Parent وChild Objects.",
      },
      {
        id: "knowledge-12",
        title: "3D Coordinate Systems",
        url: "https://threejs.org/manual/",
        note: "فهم Cartesian Coordinates ومحاور X وY وZ وWorld Space وLocal Space.",
      },
      {
        id: "knowledge-13",
        title: "3D Transformations",
        url: "https://threejs.org/docs/#api/en/core/Object3D",
        note: "فهم Position وRotation وScale وQuaternion والتحكم في تحويلات المجسمات ثلاثية الأبعاد.",
      },
      {
        id: "knowledge-14",
        title: "Geometry Fundamentals",
        url: "https://threejs.org/docs/#api/en/core/BufferGeometry",
        note: "فهم Vertices وIndices وNormals وUV Coordinates وBufferGeometry وبناء الأشكال ثلاثية الأبعاد.",
      },
      {
        id: "knowledge-15",
        title: "3D Materials",
        url: "https://threejs.org/docs/#api/en/materials/Material",
        note: "فهم Materials وTextures وSurface Properties وكيفية تحديد مظهر المجسمات داخل المشهد.",
      },
      {
        id: "knowledge-16",
        title: "Physically Based Rendering (PBR)",
        url: "https://threejs.org/docs/#api/en/materials/MeshStandardMaterial",
        note: "فهم PBR وRoughness وMetalness وAlbedo وNormal Maps للحصول على خامات واقعية.",
      },
      {
        id: "knowledge-17",
        title: "Texture Mapping",
        url: "https://threejs.org/docs/#api/en/textures/Texture",
        note: "تعلم UV Mapping وTexture Coordinates وImage Textures وNormal Maps وRoughness Maps.",
      },
      {
        id: "knowledge-18",
        title: "Lighting in 3D",
        url: "https://threejs.org/docs/#api/en/lights/Light",
        note: "فهم أنواع الإضاءة مثل Ambient وDirectional وPoint وSpot Lights وتأثيرها على المشهد.",
      },
      {
        id: "knowledge-19",
        title: "Shadows & Shadow Mapping",
        url: "https://threejs.org/docs/#api/en/lights/shadows/LightShadow",
        note: "تعلم Shadow Mapping وإعداد الظلال وتحسين جودتها وأثرها على أداء المشاهد ثلاثية الأبعاد.",
      },
      {
        id: "knowledge-20",
        title: "3D Cameras",
        url: "https://threejs.org/docs/#api/en/cameras/PerspectiveCamera",
        note: "فهم PerspectiveCamera وOrthographicCamera وField of View وCamera Position وProjection.",
      },
      {
        id: "knowledge-21",
        title: "Orbit Controls",
        url: "https://threejs.org/docs/#examples/en/controls/OrbitControls",
        note: "تعلم التحكم في الكاميرا باستخدام Mouse وTouch وZoom وPan وOrbit Interactions.",
      },
      {
        id: "knowledge-22",
        title: "GLTF & GLB Formats",
        url: "https://www.khronos.org/gltf/",
        note: "فهم صيغ GLTF وGLB المستخدمة لنقل المجسمات والخامات والأنيميشن إلى تطبيقات الويب.",
      },
      {
        id: "knowledge-23",
        title: "3D Model Loading",
        url: "https://threejs.org/docs/#examples/en/loaders/GLTFLoader",
        note: "تعلم تحميل نماذج 3D باستخدام GLTFLoader وإدارة Assets والأنيميشن والخامات.",
      },
      {
        id: "knowledge-24",
        title: "Blender Fundamentals",
        url: "https://docs.blender.org/manual/en/latest/",
        note: "فهم واجهة Blender وأدوات Modeling وSculpting وMaterials وLighting وRendering.",
      },
      {
        id: "knowledge-25",
        title: "3D Modeling",
        url: "https://docs.blender.org/manual/en/latest/modeling/index.html",
        note: "تعلم إنشاء المجسمات باستخدام Mesh Modeling وExtrusion وBevel وSubdivision وTopology.",
      },
      {
        id: "knowledge-26",
        title: "UV Unwrapping",
        url: "https://docs.blender.org/manual/en/latest/modeling/meshes/uv/index.html",
        note: "فهم تحويل الأسطح ثلاثية الأبعاد إلى UV Maps لتطبيق الصور والخامات على المجسمات.",
      },
      {
        id: "knowledge-27",
        title: "3D Animation Fundamentals",
        url: "https://docs.blender.org/manual/en/latest/animation/index.html",
        note: "تعلم Keyframes وTimeline وInterpolation وAnimation Curves وتحريك المجسمات ثلاثية الأبعاد.",
      },
      {
        id: "knowledge-28",
        title: "GLSL Shaders",
        url: "https://thebookofshaders.com/",
        note: "فهم Vertex Shaders وFragment Shaders وUniforms وVaryings وShader Programming.",
      },
      {
        id: "knowledge-29",
        title: "Shader Materials",
        url: "https://threejs.org/docs/#api/en/materials/ShaderMaterial",
        note: "تعلم إنشاء Custom Shader Materials والتحكم في مظهر المجسمات باستخدام GLSL.",
      },
      {
        id: "knowledge-30",
        title: "Shader Mathematics",
        url: "https://thebookofshaders.com/",
        note: "فهم Vector Mathematics وNoise Functions وSine Waves وProcedural Patterns والمؤثرات البصرية.",
      },
      {
        id: "knowledge-31",
        title: "Post Processing",
        url: "https://threejs.org/docs/#manual/en/introduction/How-to-use-post-processing",
        note: "تعلم تطبيق المؤثرات البصرية بعد عملية Rendering مثل Bloom وBlur وDepth of Field وColor Correction.",
      },
      {
        id: "knowledge-32",
        title: "GSAP Animation",
        url: "https://gsap.com/docs/v3/",
        note: "فهم Tween وTimeline وEasing وStagger لبناء Animations احترافية لعناصر الويب والمجسمات.",
      },
      {
        id: "knowledge-33",
        title: "ScrollTrigger",
        url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/",
        note: "تعلم ربط حركة المجسمات والكاميرا بحركة Scroll وإنشاء Scroll-Based 3D Experiences.",
      },
      {
        id: "knowledge-34",
        title: "Framer Motion",
        url: "https://motion.dev/docs/react",
        note: "بناء واجهات React متحركة وإضافة Page Transitions وMicro Interactions وUI Animations.",
      },
      {
        id: "knowledge-35",
        title: "3D Physics",
        url: "https://pmndrs.github.io/cannon-es/",
        note: "فهم Rigid Bodies وCollisions وGravity وPhysics Simulation لإضافة تفاعلات واقعية.",
      },
      {
        id: "knowledge-36",
        title: "Raycasting & Interaction",
        url: "https://threejs.org/docs/#api/en/core/Raycaster",
        note: "فهم Raycasting واكتشاف تفاعل المستخدم مع المجسمات باستخدام Mouse وTouch وPointer Events.",
      },
      {
        id: "knowledge-37",
        title: "3D Interaction Design",
        url: "https://www.awwwards.com/",
        note: "فهم مبادئ تصميم التفاعلات ثلاثية الأبعاد وتجربة المستخدم داخل المواقع الإبداعية.",
      },
      {
        id: "knowledge-38",
        title: "Responsive 3D Websites",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
        note: "تعلم تكييف Canvas و3D Scenes والكاميرات والتفاعلات مع أحجام الشاشات المختلفة.",
      },
      {
        id: "knowledge-39",
        title: "Web Accessibility",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "فهم Accessibility وKeyboard Navigation وReduced Motion والبدائل المناسبة للمحتوى ثلاثي الأبعاد.",
      },
      {
        id: "knowledge-40",
        title: "Web Performance Fundamentals",
        url: "https://web.dev/learn/performance",
        note: "فهم Core Web Vitals وRendering Performance وLoading Strategies وتحسين سرعة المواقع.",
      },
      {
        id: "knowledge-41",
        title: "WebGL Performance Optimization",
        url: "https://threejs.org/manual/",
        note: "تعلم تقليل Draw Calls وتحسين Geometry وTextures وإدارة GPU Resources وRendering Cost.",
      },
      {
        id: "knowledge-42",
        title: "3D Asset Optimization",
        url: "https://gltf.report/",
        note: "فهم تحسين أحجام النماذج والخامات وتقليل Polygon Count وضغط ملفات GLTF وGLB.",
      },
      {
        id: "knowledge-43",
        title: "Draco Compression",
        url: "https://google.github.io/draco/",
        note: "تعلم ضغط Geometry ثلاثية الأبعاد لتقليل حجم الملفات وتسريع تحميل النماذج.",
      },
      {
        id: "knowledge-44",
        title: "KTX2 & Basis Universal",
        url: "https://www.khronos.org/ktx/",
        note: "فهم ضغط Textures وتحسين نقلها واستهلاك الذاكرة باستخدام GPU Texture Compression.",
      },
      {
        id: "knowledge-45",
        title: "Web Workers",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API",
        note: "فهم تنفيذ المهام الحسابية خارج Main Thread للحفاظ على استجابة واجهة المستخدم.",
      },
      {
        id: "knowledge-46",
        title: "Web Vitals",
        url: "https://web.dev/articles/vitals",
        note: "قياس وتحسين LCP وINP وCLS وتأثير تجارب 3D الثقيلة على أداء الموقع.",
      },
      {
        id: "knowledge-47",
        title: "Web Audio API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API",
        note: "تعلم إضافة المؤثرات الصوتية والتفاعلات الصوتية وربط الصوت بتجارب 3D Interactive Websites.",
      },
      {
        id: "knowledge-48",
        title: "Creative Coding",
        url: "https://thebookofshaders.com/",
        note: "فهم استخدام البرمجة والرياضيات لإنشاء Generative Art وProcedural Graphics وتجارب بصرية مبتكرة.",
      },
      {
        id: "knowledge-49",
        title: "Web Design Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics",
        note: "فهم Typography وLayout وColor Theory وVisual Hierarchy وCSS لتصميم واجهات 3D Websites.",
      },
      {
        id: "knowledge-50",
        title: "3D Website Architecture",
        url: "https://r3f.docs.pmnd.rs/",
        note: "فهم تنظيم مشروعات React Three Fiber وفصل Components وScenes وAssets وInteractions وUI وAnimation Logic.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "محرر أكواد أساسي لتطوير 3D Interactive Websites باستخدام JavaScript وTypeScript وReact وThree.js.",
      },
      {
        id: "tool-2",
        title: "WebStorm",
        url: "https://www.jetbrains.com/webstorm/",
        note: "بيئة تطوير متكاملة لمشروعات JavaScript وTypeScript وReact وFrontend Engineering.",
      },
      {
        id: "tool-3",
        title: "Three.js",
        url: "https://threejs.org/",
        note: "مكتبة JavaScript لإنشاء وتشغيل المشاهد ثلاثية الأبعاد داخل المتصفح باستخدام WebGL وWebGPU.",
      },
      {
        id: "tool-4",
        title: "React Three Fiber",
        url: "https://r3f.docs.pmnd.rs/",
        note: "بناء مشاهد Three.js باستخدام React Components وإدارة 3D Scenes بطريقة Declarative.",
      },
      {
        id: "tool-5",
        title: "Drei",
        url: "https://drei.docs.pmnd.rs/",
        note: "مجموعة أدوات مساعدة لـ React Three Fiber تتضمن Cameras وControls وLoaders وEnvironments وHelpers.",
      },
      {
        id: "tool-6",
        title: "React",
        url: "https://react.dev/",
        note: "بناء واجهات المستخدم التفاعلية وإدارة Components وState وHooks في مواقع 3D.",
      },
      {
        id: "tool-7",
        title: "Next.js",
        url: "https://nextjs.org/",
        note: "تطوير 3D Websites باستخدام React مع Routing وServer Rendering وOptimization وDeployment.",
      },
      {
        id: "tool-8",
        title: "TypeScript",
        url: "https://www.typescriptlang.org/",
        note: "إضافة Static Typing وتنظيم الأكواد وتحسين قابلية الصيانة في مشروعات Three.js وReact Three Fiber.",
      },
      {
        id: "tool-9",
        title: "Vite",
        url: "https://vite.dev/",
        note: "تشغيل وإدارة مشروعات Frontend بسرعة مع دعم Three.js وReact وTypeScript وHot Module Replacement.",
      },
      {
        id: "tool-10",
        title: "GSAP",
        url: "https://gsap.com/",
        note: "إنشاء Animations احترافية للمجسمات ثلاثية الأبعاد وعناصر الواجهة وحركات Scroll-Based Experiences.",
      },
      {
        id: "tool-11",
        title: "GSAP ScrollTrigger",
        url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/",
        note: "ربط Animations بحركة Scroll والتحكم في توقيت حركة الكاميرا والمجسمات أثناء التنقل في الصفحة.",
      },
      {
        id: "tool-12",
        title: "Motion",
        url: "https://motion.dev/",
        note: "إضافة UI Animations وTransitions وGestures وInteractive Effects لمشروعات React.",
      },
      {
        id: "tool-13",
        title: "Framer",
        url: "https://www.framer.com/",
        note: "تصميم ونشر مواقع تفاعلية واستخدام أدوات التصميم والحركة لبناء تجارب ويب إبداعية.",
      },
      {
        id: "tool-14",
        title: "Spline",
        url: "https://spline.design/",
        note: "تصميم مشاهد ثلاثية الأبعاد تفاعلية بدون الحاجة إلى كتابة كل تفاصيل الكود وإمكانية دمجها في مواقع الويب.",
      },
      {
        id: "tool-15",
        title: "Blender",
        url: "https://www.blender.org/",
        note: "إنشاء وتعديل 3D Models وMaterials وTextures وAnimations وتجهيز الأصول لمشروعات Three.js.",
      },
      {
        id: "tool-16",
        title: "Blockbench",
        url: "https://www.blockbench.net/",
        note: "إنشاء نماذج Low Poly وVoxel و3D Assets خفيفة يمكن استخدامها في تجارب الويب التفاعلية.",
      },
      {
        id: "tool-17",
        title: "Adobe Substance 3D Painter",
        url: "https://www.adobe.com/products/substance3d-painter.html",
        note: "إنشاء وتحرير PBR Textures وإضافة تفاصيل واقعية إلى المجسمات ثلاثية الأبعاد.",
      },
      {
        id: "tool-18",
        title: "Material Maker",
        url: "https://www.materialmaker.org/",
        note: "إنشاء Procedural Materials وTextures باستخدام Node-Based Workflow.",
      },
      {
        id: "tool-19",
        title: "Quixel Megascans",
        url: "https://quixel.com/megascans",
        note: "الوصول إلى مكتبة 3D Assets وMaterials وTextures وScans لاستخدامها في البيئات ثلاثية الأبعاد.",
      },
      {
        id: "tool-20",
        title: "Poly Haven",
        url: "https://polyhaven.com/",
        note: "الحصول على HDRIs وTextures و3D Models عالية الجودة لاستخدامها في المشاهد ثلاثية الأبعاد.",
      },
      {
        id: "tool-21",
        title: "Sketchfab",
        url: "https://sketchfab.com/",
        note: "استكشاف وتحميل ومراجعة نماذج ثلاثية الأبعاد بصيغ مناسبة لمشروعات الويب وفق تراخيص كل نموذج.",
      },
      {
        id: "tool-22",
        title: "Kenney Assets",
        url: "https://kenney.nl/assets",
        note: "الحصول على مكتبات مجانية من 3D Models وGame Assets وUI Assets للمشروعات التفاعلية.",
      },
      {
        id: "tool-23",
        title: "Khronos glTF Sample Assets",
        url: "https://github.com/KhronosGroup/glTF-Sample-Assets",
        note: "مجموعة نماذج GLTF وGLB للاختبار والتعلم وتجربة تحميل المجسمات والخامات والأنيميشن.",
      },
      {
        id: "tool-24",
        title: "The Book of Shaders",
        url: "https://thebookofshaders.com/",
        note: "تعلم GLSL وFragment Shaders وProcedural Graphics وإنشاء مؤثرات بصرية مخصصة.",
      },
      {
        id: "tool-25",
        title: "ShaderToy",
        url: "https://www.shadertoy.com/",
        note: "إنشاء وتجربة ومشاركة GLSL Shaders ومشاهدة تقنيات Real-Time Graphics.",
      },
      {
        id: "tool-26",
        title: "GLSL Editor",
        url: "https://editor.thebookofshaders.com/",
        note: "كتابة وتجربة GLSL Fragment Shaders ومشاهدة نتائج التأثيرات البصرية مباشرة.",
      },
      {
        id: "tool-27",
        title: "WebGL",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API",
        note: "واجهة برمجية للوصول إلى GPU وإنشاء رسومات ثنائية وثلاثية الأبعاد داخل المتصفح.",
      },
      {
        id: "tool-28",
        title: "WebGPU",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API",
        note: "واجهة حديثة للتعامل مع GPU وتطوير Rendering وCompute Workloads مع ضرورة مراعاة دعم المتصفحات.",
      },
      {
        id: "tool-29",
        title: "OGL",
        url: "https://github.com/oframe/ogl",
        note: "مكتبة WebGL خفيفة لبناء تجارب 3D وShaders وCreative Interactive Websites.",
      },
      {
        id: "tool-30",
        title: "Babylon.js",
        url: "https://www.babylonjs.com/",
        note: "محرك 3D Web متكامل لبناء المشاهد التفاعلية والألعاب والتجارب ثلاثية الأبعاد داخل المتصفح.",
      },
      {
        id: "tool-31",
        title: "PlayCanvas",
        url: "https://playcanvas.com/",
        note: "منصة ومحرك WebGL لتطوير تجارب 3D Interactive Applications وBrowser-Based 3D Experiences.",
      },
      {
        id: "tool-32",
        title: "Cannon-es",
        url: "https://github.com/pmndrs/cannon-es",
        note: "محرك Physics لإضافة Gravity وCollision Detection وRigid Body Simulation إلى مشروعات Three.js.",
      },
      {
        id: "tool-33",
        title: "Rapier",
        url: "https://rapier.rs/",
        note: "محرك Physics سريع لإدارة Collisions وRigid Bodies وPhysical Interactions في التطبيقات ثلاثية الأبعاد.",
      },
      {
        id: "tool-34",
        title: "Leva",
        url: "https://github.com/pmndrs/leva",
        note: "إنشاء واجهات تحكم Debug Panels لتعديل Lighting وMaterials وCamera و3D Scene Parameters أثناء التطوير.",
      },
      {
        id: "tool-35",
        title: "lil-gui",
        url: "https://lil-gui.georgealways.com/",
        note: "أداة GUI للتحكم في قيم المشاهد ثلاثية الأبعاد واختبار الإضاءة والخامات والحركة.",
      },
      {
        id: "tool-36",
        title: "Tweakpane",
        url: "https://tweakpane.github.io/docs/",
        note: "إنشاء واجهات تحكم تفاعلية لضبط Parameters وUniforms وAnimation Settings في مشروعات 3D.",
      },
      {
        id: "tool-37",
        title: "gltf-transform",
        url: "https://gltf-transform.dev/",
        note: "تحسين ومعالجة GLTF وGLB وتقليل حجم النماذج وتحسين Textures وGeometry.",
      },
      {
        id: "tool-38",
        title: "glTF Report",
        url: "https://gltf.report/",
        note: "فحص ملفات GLTF وGLB وتحليل مكونات النماذج والخامات والأحجام والأداء.",
      },
      {
        id: "tool-39",
        title: "KTX-Software",
        url: "https://github.com/KhronosGroup/KTX-Software",
        note: "إنشاء ومعالجة KTX2 Textures واستخدام ضغط الخامات لتحسين أداء GPU.",
      },
      {
        id: "tool-40",
        title: "Draco",
        url: "https://google.github.io/draco/",
        note: "ضغط 3D Geometry لتقليل حجم ملفات المجسمات وتحسين نقلها عبر الإنترنت.",
      },
      {
        id: "tool-41",
        title: "Lottie",
        url: "https://lottiefiles.com/",
        note: "إضافة Vector Animations خفيفة إلى واجهات المستخدم بجانب تجارب 3D.",
      },
      {
        id: "tool-42",
        title: "Rive",
        url: "https://rive.app/",
        note: "إنشاء Interactive Animations وState Machines وواجهة رسومية تفاعلية متكاملة مع مواقع الويب.",
      },
      {
        id: "tool-43",
        title: "Lenis",
        url: "https://lenis.darkroom.engineering/",
        note: "إضافة Smooth Scrolling وتحسين تجربة التنقل وربط Scroll Interactions مع GSAP.",
      },
      {
        id: "tool-44",
        title: "Locomotive Scroll",
        url: "https://scroll.locomotive.ca/",
        note: "أداة للتحكم في Scroll Experiences وإنشاء صفحات ذات حركة وتفاعلات بصرية.",
      },
      {
        id: "tool-45",
        title: "Tailwind CSS",
        url: "https://tailwindcss.com/",
        note: "إنشاء واجهات UI متجاوبة وتنظيم Styling لمواقع 3D Interactive Websites باستخدام Utility Classes.",
      },
      {
        id: "tool-46",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "تصميم واجهات المستخدم وتخطيط الصفحات وتجهيز UI Components قبل تنفيذ الموقع ثلاثي الأبعاد.",
      },
      {
        id: "tool-47",
        title: "Spline Viewer",
        url: "https://viewer.spline.design/",
        note: "دمج وعرض مشاهد Spline ثلاثية الأبعاد داخل صفحات الويب.",
      },
      {
        id: "tool-48",
        title: "CodePen",
        url: "https://codepen.io/",
        note: "تجربة ومشاركة أكواد HTML وCSS وJavaScript وإنشاء نماذج أولية لتفاعلات ومؤثرات 3D.",
      },
      {
        id: "tool-49",
        title: "StackBlitz",
        url: "https://stackblitz.com/",
        note: "تطوير وتجربة تطبيقات React وThree.js وTypeScript مباشرة داخل المتصفح.",
      },
      {
        id: "tool-50",
        title: "CodeSandbox",
        url: "https://codesandbox.io/",
        note: "إنشاء وتجربة مشروعات React وThree.js ومشاركة نماذج Interactive Web Experiences.",
      },
      {
        id: "tool-51",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الأكواد وتتبع التعديلات وتنظيم تطوير مشروعات 3D Websites.",
      },
      {
        id: "tool-52",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة مشروعات Three.js وReact Three Fiber وإدارة الأكواد والتعاون البرمجي.",
      },
      {
        id: "tool-53",
        title: "Vercel",
        url: "https://vercel.com/",
        note: "نشر واستضافة 3D Websites ومشروعات React وNext.js مع إدارة Deployments.",
      },
      {
        id: "tool-54",
        title: "Netlify",
        url: "https://www.netlify.com/",
        note: "نشر مواقع الويب التفاعلية وإدارة Build وHosting وContinuous Deployment.",
      },
      {
        id: "tool-55",
        title: "Cloudflare Pages",
        url: "https://pages.cloudflare.com/",
        note: "استضافة ونشر Frontend Applications وتقديم ملفات 3D Assets عبر شبكة CDN.",
      },
      {
        id: "tool-56",
        title: "Chrome DevTools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص أداء مواقع الويب وتحليل JavaScript وNetwork وRendering وMemory أثناء تشغيل 3D Scenes.",
      },
      {
        id: "tool-57",
        title: "Spector.js",
        url: "https://spector.babylonjs.com/",
        note: "تحليل WebGL Commands وDraw Calls وTextures وShaders واكتشاف مشكلات Rendering.",
      },
      {
        id: "tool-58",
        title: "Stats.js",
        url: "https://github.com/mrdoob/stats.js",
        note: "مراقبة FPS وRendering Performance واستهلاك الموارد أثناء تشغيل مشاهد Three.js.",
      },
      {
        id: "tool-59",
        title: "Lighthouse",
        url: "https://developer.chrome.com/docs/lighthouse/",
        note: "تحليل Performance وAccessibility وSEO وBest Practices لمواقع 3D Interactive Websites.",
      },
      {
        id: "tool-60",
        title: "Awwwards",
        url: "https://www.awwwards.com/",
        note: "اكتشاف أفضل المواقع الإبداعية ودراسة تصميم وتجربة المستخدم والتفاعلات ثلاثية الأبعاد كمصدر إلهام.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التدريب العملي والمشروعات والتحديات
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Three.js Fundamentals Practice",
        url: "https://threejs.org/manual/",
        note: "تطبيق عملي لبناء أول 3D Scene باستخدام Scene وCamera وRenderer وGeometry وMesh وLighting.",
      },
      {
        id: "practice-2",
        title: "Three.js Examples",
        url: "https://threejs.org/examples/",
        note: "تنفيذ وتعديل أمثلة Three.js الرسمية لفهم Rendering وMaterials وTextures وControls و3D Interactions.",
      },
      {
        id: "practice-3",
        title: "Three.js Editor",
        url: "https://threejs.org/editor/",
        note: "إنشاء وتعديل مشاهد ثلاثية الأبعاد وتجربة Cameras وLights وMaterials وObjects بطريقة مرئية.",
      },
      {
        id: "practice-4",
        title: "React Three Fiber Playground",
        url: "https://r3f.docs.pmnd.rs/",
        note: "بناء مشاهد تفاعلية باستخدام React Three Fiber وتطبيق Components وHooks وCanvas و3D Objects.",
      },
      {
        id: "practice-5",
        title: "Drei Components Practice",
        url: "https://drei.docs.pmnd.rs/",
        note: "تنفيذ مشروعات صغيرة باستخدام Drei مثل Environment وFloat وText وOrbitControls وContactShadows.",
      },
      {
        id: "practice-6",
        title: "Spline Interactive Projects",
        url: "https://app.spline.design/",
        note: "إنشاء مشاهد 3D تفاعلية وتطبيق Mouse Interactions وHover Effects وObject Animations.",
      },
      {
        id: "practice-7",
        title: "Blender Modeling Challenges",
        url: "https://www.blender.org/",
        note: "تصميم مجسمات Low Poly وProduct Models و3D Environments وتجهيزها للتصدير إلى GLB.",
      },
      {
        id: "practice-8",
        title: "Sketchfab 3D Models Practice",
        url: "https://sketchfab.com/3d-models",
        note: "التدرب على استيراد وفحص نماذج 3D واستخدامها داخل Three.js مع مراعاة تراخيص الاستخدام.",
      },
      {
        id: "practice-9",
        title: "GLTF Sample Models",
        url: "https://github.com/KhronosGroup/glTF-Sample-Assets",
        note: "تجربة تحميل نماذج GLTF وGLB وفحص Animations وMaterials وTextures وModel Hierarchy.",
      },
      {
        id: "practice-10",
        title: "GLSL Shader Exercises",
        url: "https://thebookofshaders.com/",
        note: "إنشاء Fragment Shaders وتجربة Noise وPatterns وGradients وProcedural Visual Effects.",
      },
      {
        id: "practice-11",
        title: "ShaderToy Experiments",
        url: "https://www.shadertoy.com/",
        note: "تنفيذ تجارب GLSL وتحليل Shader Effects وتطوير مؤثرات بصرية قابلة للاستخدام في تجارب الويب.",
      },
      {
        id: "practice-12",
        title: "GSAP Animation Challenges",
        url: "https://gsap.com/resources/",
        note: "تطبيق Tween وTimeline وStagger وEasing لتحريك المجسمات وعناصر واجهة المستخدم.",
      },
      {
        id: "practice-13",
        title: "ScrollTrigger Projects",
        url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/",
        note: "بناء صفحات Scrollytelling تربط حركة الكاميرا والمجسمات بحركة المستخدم أثناء التمرير.",
      },
      {
        id: "practice-14",
        title: "CodePen Creative Coding",
        url: "https://codepen.io/",
        note: "إنشاء تجارب قصيرة باستخدام HTML وCSS وJavaScript وThree.js وWebGL وتطوير أفكار تفاعلية.",
      },
      {
        id: "practice-15",
        title: "Codrops Creative Experiments",
        url: "https://tympanus.net/codrops/",
        note: "إعادة تنفيذ أفكار Creative Web Design وWebGL Effects وInteractive Animations بهدف تطوير المهارات الإبداعية.",
      },
      {
        id: "practice-16",
        title: "WebGL Fundamentals Exercises",
        url: "https://webglfundamentals.org/",
        note: "تطبيق أساسيات WebGL وفهم Graphics Pipeline وBuffers وShaders وGPU Rendering.",
      },
      {
        id: "practice-17",
        title: "Babylon.js Playground",
        url: "https://playground.babylonjs.com/",
        note: "تجربة بناء مشاهد ثلاثية الأبعاد مباشرة في المتصفح وتطبيق Materials وLighting وInteractions.",
      },
      {
        id: "practice-18",
        title: "PlayCanvas Editor",
        url: "https://playcanvas.com/",
        note: "بناء مشاهد وتجارب 3D تفاعلية باستخدام محرر مرئي وJavaScript وWebGL.",
      },
      {
        id: "practice-19",
        title: "Three.js Product Configurator",
        url: "https://threejs.org/examples/",
        note: "بناء Product Configurator يسمح بتغيير ألوان المنتج والخامات والزوايا والإضاءة بشكل تفاعلي.",
      },
      {
        id: "practice-20",
        title: "Interactive 3D Portfolio",
        url: "https://bruno-simon.com/",
        note: "تنفيذ Portfolio ثلاثي الأبعاد يحتوي على شخصية أو مركبة تفاعلية وعالم افتراضي ونقاط تنقل ومحتوى شخصي.",
      },
      {
        id: "practice-21",
        title: "3D Landing Page",
        url: "https://www.awwwards.com/",
        note: "تصميم Landing Page تحتوي على Hero 3D Scene وAnimated Typography وScroll-Based Interactions.",
      },
      {
        id: "practice-22",
        title: "3D E-commerce Experience",
        url: "https://threejs.org/examples/",
        note: "بناء تجربة متجر تسمح باستعراض المنتجات ثلاثية الأبعاد وتغيير الخامات والألوان والتفاعل مع المنتج.",
      },
      {
        id: "practice-23",
        title: "Interactive 3D Architecture",
        url: "https://www.babylonjs.com/",
        note: "إنشاء تجربة Architectural Visualization تسمح باستكشاف المباني والغرف والتحكم في الكاميرا والإضاءة.",
      },
      {
        id: "practice-24",
        title: "3D Scrollytelling Website",
        url: "https://gsap.com/",
        note: "بناء موقع يعتمد على Scroll Sections مع انتقالات بين المشاهد وتحريك المجسمات والكاميرا بشكل متزامن.",
      },
      {
        id: "practice-25",
        title: "Physics-Based Interactions",
        url: "https://rapier.rs/",
        note: "تطبيق Gravity وCollisions وRigid Bodies وإنشاء تجارب تفاعلية تعتمد على محاكاة الفيزياء.",
      },
      {
        id: "practice-26",
        title: "Raycasting Interaction Challenge",
        url: "https://threejs.org/docs/#api/en/core/Raycaster",
        note: "إنشاء Objects تستجيب للنقر واللمس والتحويم باستخدام Raycasting وPointer Events.",
      },
      {
        id: "practice-27",
        title: "3D Animation Showcase",
        url: "https://docs.blender.org/manual/en/latest/animation/index.html",
        note: "تصميم وتحريك مجموعة من المجسمات باستخدام Keyframes ثم تصديرها وتشغيلها داخل Three.js.",
      },
      {
        id: "practice-28",
        title: "3D Performance Optimization",
        url: "https://threejs.org/manual/",
        note: "تحسين المشاهد من خلال تقليل Draw Calls وPolygon Count وتحسين Textures وإدارة GPU Resources.",
      },
      {
        id: "practice-29",
        title: "3D Responsive Website",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
        note: "تطوير تجربة 3D تعمل على Desktop وTablet وMobile مع تكييف Camera وCanvas وTouch Interactions.",
      },
      {
        id: "practice-30",
        title: "Complete 3D Website Project",
        url: "https://github.com/pmndrs/react-three-fiber",
        note: "تنفيذ مشروع متكامل باستخدام React وThree.js وGSAP وBlender يشمل التصميم والتفاعل والتحميل والأداء والنشر.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * استكشاف الأخطاء وإصلاح المشكلات التقنية
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "trouble-1",
        title: "Black Screen in Three.js",
        url: "https://threejs.org/docs/",
        note: "تشخيص ظهور شاشة سوداء من خلال مراجعة Camera Position وScene Objects وRenderer وCanvas وJavaScript Errors.",
      },
      {
        id: "trouble-2",
        title: "WebGL Context Lost",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event",
        note: "تشخيص فقدان WebGL Context والتعامل مع أحداث Context Lost وContext Restored وإدارة موارد GPU.",
      },
      {
        id: "trouble-3",
        title: "Three.js Rendering Issues",
        url: "https://threejs.org/manual/",
        note: "حل مشكلات عدم ظهور المجسمات ومراجعة Scene Hierarchy وCamera Frustum وVisibility وRender Order.",
      },
      {
        id: "trouble-4",
        title: "Incorrect Camera Perspective",
        url: "https://threejs.org/docs/#api/en/cameras/PerspectiveCamera",
        note: "تشخيص مشكلات Perspective وField of View وAspect Ratio وNear وFar Clipping Planes.",
      },
      {
        id: "trouble-5",
        title: "Broken 3D Model Loading",
        url: "https://threejs.org/docs/#examples/en/loaders/GLTFLoader",
        note: "تشخيص فشل تحميل GLTF وGLB ومراجعة File Paths وNetwork Requests وLoader Configuration.",
      },
      {
        id: "trouble-6",
        title: "Missing Textures",
        url: "https://threejs.org/docs/#api/en/textures/TextureLoader",
        note: "حل مشكلات عدم ظهور Textures ومراجعة Image Paths وUV Mapping وTexture Color Space.",
      },
      {
        id: "trouble-7",
        title: "Incorrect Material Colors",
        url: "https://threejs.org/docs/#api/en/materials/MeshStandardMaterial",
        note: "تشخيص اختلاف الألوان بسبب Color Management وTone Mapping وLighting وMaterial Properties.",
      },
      {
        id: "trouble-8",
        title: "Lighting Problems",
        url: "https://threejs.org/docs/#api/en/lights/Light",
        note: "حل مشكلات ضعف الإضاءة أو اختفاء تفاصيل المجسمات من خلال مراجعة Light Intensity وPosition وEnvironment Maps.",
      },
      {
        id: "trouble-9",
        title: "Shadows Not Working",
        url: "https://threejs.org/docs/#api/en/lights/shadows/LightShadow",
        note: "تشخيص مشكلات الظلال ومراجعة Shadow Map وCastShadow وReceiveShadow وإعدادات الإضاءة.",
      },
      {
        id: "trouble-10",
        title: "Incorrect Model Scale",
        url: "https://threejs.org/docs/#api/en/core/Object3D",
        note: "حل مشكلات أحجام المجسمات غير المناسبة ومراجعة Object Scale وModel Units وBounding Boxes.",
      },
      {
        id: "trouble-11",
        title: "GLTF Animation Not Playing",
        url: "https://threejs.org/docs/#api/en/animation/AnimationMixer",
        note: "تشخيص توقف Animations ومراجعة AnimationMixer وAnimation Clips وDelta Time وAnimation Actions.",
      },
      {
        id: "trouble-12",
        title: "React Three Fiber Canvas Issues",
        url: "https://r3f.docs.pmnd.rs/",
        note: "تشخيص مشكلات Canvas وReact Components وHooks وRendering Lifecycle داخل React Three Fiber.",
      },
      {
        id: "trouble-13",
        title: "React Three Fiber Performance",
        url: "https://r3f.docs.pmnd.rs/advanced/scaling-performance",
        note: "حل مشكلات انخفاض الأداء ومراجعة React Re-renders وuseFrame وObject Instancing وإدارة المشاهد.",
      },
      {
        id: "trouble-14",
        title: "Infinite Render Loops",
        url: "https://react.dev/reference/react/useEffect",
        note: "تشخيص حلقات إعادة Rendering الناتجة عن State Updates وEffects وDependencies غير الصحيحة.",
      },
      {
        id: "trouble-15",
        title: "Memory Leaks in Three.js",
        url: "https://threejs.org/manual/",
        note: "اكتشاف تسرب الذاكرة الناتج عن عدم تحرير Geometries وMaterials وTextures وRender Targets.",
      },
      {
        id: "trouble-16",
        title: "GPU Performance Bottlenecks",
        url: "https://developer.chrome.com/docs/devtools/performance/",
        note: "تحليل اختناقات GPU وRendering وDraw Calls وTexture Memory باستخدام أدوات فحص الأداء.",
      },
      {
        id: "trouble-17",
        title: "Low FPS in 3D Scenes",
        url: "https://threejs.org/manual/",
        note: "تشخيص انخفاض FPS ومراجعة Polygon Count وLighting وShadows وPost Processing وRendering Resolution.",
      },
      {
        id: "trouble-18",
        title: "High Draw Calls",
        url: "https://threejs.org/docs/#api/en/objects/InstancedMesh",
        note: "تقليل Draw Calls باستخدام InstancedMesh وGeometry Reuse وMaterial Reuse وتحسين تنظيم المجسمات.",
      },
      {
        id: "trouble-19",
        title: "Shader Compilation Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API",
        note: "تشخيص أخطاء GLSL ومراجعة Shader Syntax وUniform Types وVaryings وShader Compilation Logs.",
      },
      {
        id: "trouble-20",
        title: "Shader Artifacts",
        url: "https://thebookofshaders.com/",
        note: "حل التشوهات البصرية في Shaders ومراجعة Precision وUV Coordinates وInterpolation وNumerical Operations.",
      },
      {
        id: "trouble-21",
        title: "Incorrect Normal Mapping",
        url: "https://threejs.org/docs/#api/en/materials/MeshStandardMaterial",
        note: "تشخيص أخطاء Normal Maps ومراجعة UV Coordinates وTexture Settings وNormal Scale واتجاهات الأسطح.",
      },
      {
        id: "trouble-22",
        title: "Raycasting Not Detecting Objects",
        url: "https://threejs.org/docs/#api/en/core/Raycaster",
        note: "حل مشكلات عدم اكتشاف المجسمات ومراجعة Pointer Coordinates وCamera وLayers وObject Visibility.",
      },
      {
        id: "trouble-23",
        title: "OrbitControls Issues",
        url: "https://threejs.org/docs/#examples/en/controls/OrbitControls",
        note: "تشخيص مشكلات Camera Controls وOrbit وZoom وPan وTarget وEvent Handling.",
      },
      {
        id: "trouble-24",
        title: "GSAP Animation Conflicts",
        url: "https://gsap.com/docs/v3/",
        note: "حل تعارض Animations ومراجعة Timelines وTweens وOverwrite وAnimation Cleanup.",
      },
      {
        id: "trouble-25",
        title: "ScrollTrigger Synchronization",
        url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/",
        note: "تشخيص عدم تزامن Scroll Animations مع 3D Scenes ومراجعة Trigger Positions وRefresh وScrub.",
      },
      {
        id: "trouble-26",
        title: "Mobile Touch Interaction Problems",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events",
        note: "حل مشكلات اللمس والتفاعل على الهواتف ومراجعة Pointer Events وTouch Input وTouch Action.",
      },
      {
        id: "trouble-27",
        title: "Responsive Canvas Problems",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver",
        note: "تشخيص مشكلات Canvas Resizing ومزامنة Renderer Size وCamera Aspect Ratio مع أبعاد الشاشة.",
      },
      {
        id: "trouble-28",
        title: "WebGL Browser Compatibility",
        url: "https://caniuse.com/webgl",
        note: "تشخيص مشكلات دعم WebGL واختلاف قدرات GPU والمتصفحات وتوفير Fallback Experiences مناسبة.",
      },
      {
        id: "trouble-29",
        title: "CORS Errors for 3D Assets",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
        note: "تشخيص مشكلات Cross-Origin عند تحميل Models وTextures وHDR Environments من مصادر خارجية.",
      },
      {
        id: "trouble-30",
        title: "Large GLB File Sizes",
        url: "https://gltf-transform.dev/",
        note: "تحليل أحجام ملفات GLB وتحسين Geometry وTextures واستخدام Mesh Compression وTexture Compression.",
      },
      {
        id: "trouble-31",
        title: "Slow Initial 3D Loading",
        url: "https://web.dev/learn/performance",
        note: "تحسين وقت التحميل الأولي باستخدام Lazy Loading وAsset Preloading وCode Splitting وتحميل الموارد تدريجيًا.",
      },
      {
        id: "trouble-32",
        title: "Post Processing Performance",
        url: "https://threejs.org/manual/",
        note: "تشخيص انخفاض الأداء الناتج عن Bloom وDepth of Field وMultiple Render Passes وتقليل تكلفة المؤثرات.",
      },
      {
        id: "trouble-33",
        title: "Z-Fighting Problems",
        url: "https://threejs.org/docs/",
        note: "تشخيص تداخل الأسطح بسبب تقارب Depth Values ومراجعة Near وFar Clipping وGeometry Positioning.",
      },
      {
        id: "trouble-34",
        title: "Blender to Three.js Export Issues",
        url: "https://docs.blender.org/manual/en/latest/addons/import_export/scene_gltf2.html",
        note: "حل مشكلات تصدير النماذج من Blender إلى GLTF وGLB ومراجعة Materials وTransforms وAnimations.",
      },
      {
        id: "trouble-35",
        title: "Production Deployment Errors",
        url: "https://vercel.com/docs",
        note: "تشخيص أخطاء النشر وAsset Paths وBuild Configuration وEnvironment Variables وProduction Loading.",
      },
      {
        id: "trouble-36",
        title: "Chrome DevTools Debugging",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "استخدام Console وNetwork وPerformance وMemory وRendering Panels لتحديد المشكلات التقنية.",
      },
      {
        id: "trouble-37",
        title: "WebGL Debugging with Spector.js",
        url: "https://spector.babylonjs.com/",
        note: "فحص WebGL Commands وDraw Calls وTextures وShaders لتحديد مشكلات Rendering.",
      },
      {
        id: "trouble-38",
        title: "Three.js Resource Disposal",
        url: "https://threejs.org/manual/",
        note: "معالجة الموارد غير المستخدمة وتنفيذ Dispose للـ Geometries وMaterials وTextures عند إزالة المشاهد.",
      },
      {
        id: "trouble-39",
        title: "Accessibility and Reduced Motion",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html",
        note: "معالجة مشكلات Accessibility وإتاحة بدائل للحركة وتقليل المؤثرات عند تفعيل Reduced Motion.",
      },
      {
        id: "trouble-40",
        title: "Web Performance Auditing",
        url: "https://developer.chrome.com/docs/lighthouse/",
        note: "تحليل أداء الموقع بعد النشر واكتشاف مشكلات تحميل الأصول وRendering وCore Web Vitals.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * 3D Interactive Website Developer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة متطلبات 3D Website",
          url: "https://www.atlassian.com/software/jira",
          note: "مراجعة مهام المشروع وفهم متطلبات التصميم ثلاثي الأبعاد والصفحات التفاعلية والـ User Stories وتحديد العناصر المطلوب تنفيذها.",
        },
        {
          id: "junior-day-2",
          title: "إنشاء 3D Scene باستخدام Three.js",
          url: "https://threejs.org/docs/",
          note: "إنشاء Scene جديدة وإضافة Camera وRenderer وObjects وتجهيز البيئة الأساسية لعرض العناصر ثلاثية الأبعاد داخل المتصفح.",
        },
        {
          id: "junior-day-3",
          title: "إنشاء 3D Objects وGeometry",
          url: "https://threejs.org/docs/#api/en/geometries/BoxGeometry",
          note: "إنشاء أشكال ثلاثية الأبعاد باستخدام BoxGeometry وSphereGeometry وPlaneGeometry وتعديل أبعادها ومواقعها داخل المشهد.",
        },
        {
          id: "junior-day-4",
          title: "تطبيق Materials وTextures",
          url: "https://threejs.org/docs/#api/en/materials/MeshStandardMaterial",
          note: "إضافة Materials وTextures إلى المجسمات والتحكم في الألوان والخامات والشفافية والخصائص البصرية لتحسين شكل العناصر ثلاثية الأبعاد.",
        },
        {
          id: "junior-day-5",
          title: "إضافة Lighting إلى 3D Scene",
          url: "https://threejs.org/docs/#api/en/lights/DirectionalLight",
          note: "إضافة AmbientLight وDirectionalLight وPointLight وضبط شدة الإضاءة والظلال للحصول على مظهر واقعي ومتناسق.",
        },
        {
          id: "junior-day-6",
          title: "تنفيذ Camera Controls",
          url: "https://threejs.org/docs/#examples/en/controls/OrbitControls",
          note: "إضافة OrbitControls للسماح للمستخدم بتدوير المشهد والتقريب والإبعاد والتحرك حول المجسمات باستخدام Mouse أو Touch.",
        },
        {
          id: "junior-day-7",
          title: "استيراد 3D Models",
          url: "https://threejs.org/docs/#examples/en/loaders/GLTFLoader",
          note: "تحميل ملفات GLTF وGLB وإضافتها إلى المشهد ثلاثي الأبعاد والتعامل مع Models وMeshes وMaterials المستوردة.",
        },
        {
          id: "junior-day-8",
          title: "إنشاء Animations بسيطة",
          url: "https://threejs.org/docs/#api/en/animation/AnimationMixer",
          note: "تنفيذ حركات بسيطة للمجسمات مثل Rotation وTranslation وScaling والتحكم في Animation Loop باستخدام requestAnimationFrame.",
        },
        {
          id: "junior-day-9",
          title: "ربط Mouse Interactions بالمجسمات",
          url: "https://threejs.org/docs/#api/en/core/Raycaster",
          note: "استخدام Raycaster لاكتشاف العناصر التي يضغط عليها المستخدم وتنفيذ تفاعلات مثل تغيير الألوان أو عرض معلومات المجسمات.",
        },
        {
          id: "junior-day-10",
          title: "بناء واجهة HTML وCSS حول المشهد",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
          note: "إنشاء Navigation وButtons وCards وText Sections وOverlay Elements ودمجها مع Canvas الخاص بالمشهد ثلاثي الأبعاد.",
        },
        {
          id: "junior-day-11",
          title: "تنفيذ Scroll-Based Animations",
          url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/",
          note: "ربط حركة الكاميرا والمجسمات بموضع التمرير باستخدام GSAP ScrollTrigger لإنشاء تجربة تفاعلية أثناء التنقل بين أقسام الصفحة.",
        },
        {
          id: "junior-day-12",
          title: "تطبيق Responsive 3D Layout",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries",
          note: "ضبط أحجام Canvas والكاميرا والعناصر ثلاثية الأبعاد لتناسب Desktop وTablet وMobile مع مراعاة اختلاف أبعاد الشاشات.",
        },
        {
          id: "junior-day-13",
          title: "تحسين أداء 3D Scene",
          url: "https://threejs.org/manual/#en/optimize-lots-of-objects",
          note: "مراجعة عدد المجسمات والـ Draw Calls وحجم Textures والتأكد من تحرير الموارد غير المستخدمة لتقليل استهلاك الذاكرة وتحسين Rendering Performance.",
        },
        {
          id: "junior-day-14",
          title: "اختبار 3D Interactions",
          url: "https://playwright.dev/docs/intro",
          note: "اختبار أزرار التحكم والتفاعلات والـ Animations وتحميل المجسمات والتأكد من عمل التجربة بصورة صحيحة على المتصفحات والأجهزة المختلفة.",
        },
        {
          id: "junior-day-15",
          title: "رفع التعديلات باستخدام Git",
          url: "https://git-scm.com/docs",
          note: "تنظيم التعديلات وإنشاء Commits وBranches وPull Requests ومراجعة ملاحظات الفريق قبل دمج التغييرات في المشروع.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تخطيط 3D Website Architecture",
          url: "https://threejs.org/docs/",
          note: "تصميم البنية التقنية للموقع وتحديد طريقة تنظيم Scenes وCameras وRenderers و3D Assets وInteraction Systems لضمان قابلية التوسع والصيانة.",
        },
        {
          id: "senior-day-2",
          title: "تصميم Advanced 3D Experiences",
          url: "https://threejs.org/",
          note: "تخطيط تجارب ثلاثية الأبعاد متقدمة تشمل Interactive Product Configurators و3D Landing Pages وVirtual Environments وInteractive Storytelling.",
        },
        {
          id: "senior-day-3",
          title: "إدارة Three.js Rendering Pipeline",
          url: "https://threejs.org/manual/",
          note: "مراجعة Rendering Pipeline وإدارة Scene Graph وCamera Projection وRender Loop وWebGL Renderer وتحسين طريقة عرض العناصر ثلاثية الأبعاد.",
        },
        {
          id: "senior-day-4",
          title: "تطوير Advanced Shader Materials",
          url: "https://threejs.org/docs/#api/en/materials/ShaderMaterial",
          note: "تطوير Custom Shaders باستخدام GLSL وVertex Shaders وFragment Shaders لإنشاء تأثيرات بصرية متقدمة مثل Dissolve وDistortion وProcedural Materials.",
        },
        {
          id: "senior-day-5",
          title: "تنفيذ Advanced Lighting & Shadows",
          url: "https://threejs.org/manual/#en/shadows",
          note: "تصميم نظام إضاءة متقدم ومراجعة Shadow Mapping وEnvironment Maps وTone Mapping لتحقيق توازن بين الجودة البصرية وأداء Rendering.",
        },
        {
          id: "senior-day-6",
          title: "إدارة 3D Assets Pipeline",
          url: "https://gltf-transform.dev/",
          note: "تنظيم واستيراد وتحسين ملفات GLTF وGLB ومراجعة Meshes وMaterials وTextures وAnimations وتجهيز الأصول ثلاثية الأبعاد للاستخدام داخل الموقع.",
        },
        {
          id: "senior-day-7",
          title: "تطوير Complex Animation Systems",
          url: "https://gsap.com/docs/v3/",
          note: "تصميم أنظمة Animation متقدمة باستخدام GSAP وTimeline وScrollTrigger وربط حركة المجسمات والكاميرات بتفاعلات المستخدم وتسلسل المحتوى.",
        },
        {
          id: "senior-day-8",
          title: "بناء WebGL Interaction Systems",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API",
          note: "تصميم أنظمة تفاعل متقدمة بين المستخدم والمشهد ثلاثي الأبعاد وإدارة Pointer Events وRaycasting وTouch Interactions وInteractive States.",
        },
        {
          id: "senior-day-9",
          title: "تطوير React Three Fiber Applications",
          url: "https://r3f.docs.pmnd.rs/",
          note: "بناء تجارب ثلاثية الأبعاد باستخدام React Three Fiber وتنظيم Components وHooks وCanvas وScene State وإدارة دورة حياة العناصر ثلاثية الأبعاد.",
        },
        {
          id: "senior-day-10",
          title: "إدارة 3D State & Interaction Logic",
          url: "https://zustand.docs.pmnd.rs/",
          note: "تصميم State Management للتعامل مع اختيارات المستخدم وحالة المجسمات والكاميرا والواجهات التفاعلية ومزامنة البيانات بين مكونات الموقع.",
        },
        {
          id: "senior-day-11",
          title: "تحسين WebGL Performance",
          url: "https://threejs.org/manual/#en/optimize-lots-of-objects",
          note: "تحليل Draw Calls وGPU Usage وTexture Memory وGeometry Complexity واستخدام InstancedMesh وLOD وFrustum Culling عند الحاجة لتحسين الأداء.",
        },
        {
          id: "senior-day-12",
          title: "تطوير Post Processing Effects",
          url: "https://threejs.org/docs/#examples/en/postprocessing/EffectComposer",
          note: "إدارة Post Processing Pipeline وإضافة Bloom وDepth of Field وVignette وColor Correction لتحقيق تأثيرات بصرية احترافية مع مراقبة تكلفتها على الأداء.",
        },
        {
          id: "senior-day-13",
          title: "إدارة Responsive 3D Architecture",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver",
          note: "تصميم نظام متكامل للتعامل مع اختلاف أحجام الشاشات وكثافة البكسلات وتغيير Aspect Ratio وضبط Camera وRendering Resolution حسب الجهاز.",
        },
        {
          id: "senior-day-14",
          title: "تحسين Loading & Asset Streaming",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
          note: "تنفيذ Lazy Loading وProgressive Asset Loading وتحميل المجسمات حسب الحاجة ومراقبة مراحل التحميل لتقليل Initial Loading Time.",
        },
        {
          id: "senior-day-15",
          title: "مراجعة Web Accessibility",
          url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
          note: "التأكد من إمكانية استخدام الموقع دون الاعتماد الكامل على المشهد ثلاثي الأبعاد وتوفير Keyboard Navigation وAccessible Controls وبدائل نصية للمحتوى البصري.",
        },
        {
          id: "senior-day-16",
          title: "إدارة WebGL Context & Memory",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API",
          note: "مراجعة إدارة GPU Resources وTexture Disposal وGeometry Disposal وMaterial Disposal ومعالجة WebGL Context Loss لمنع تسرب الذاكرة ومشكلات التشغيل.",
        },
        {
          id: "senior-day-17",
          title: "مراجعة 3D Website Security",
          url: "https://owasp.org/www-project-top-ten/",
          note: "مراجعة أمان تحميل الملفات الخارجية وAsset Sources وThird-Party Libraries والتحقق من المدخلات وحماية APIs المرتبطة بالتجارب التفاعلية.",
        },
        {
          id: "senior-day-18",
          title: "إدارة 3D Testing & Debugging",
          url: "https://playwright.dev/docs/intro",
          note: "تطوير استراتيجيات اختبار للـ Rendering وUser Interactions وResponsive Behavior وAsset Loading ومراجعة المشكلات عبر متصفحات وأجهزة مختلفة.",
        },
        {
          id: "senior-day-19",
          title: "مراقبة Production Performance",
          url: "https://web.dev/articles/vitals",
          note: "مراقبة Core Web Vitals وLoading Performance وJavaScript Errors وRendering Issues وتحليل تجربة المستخدم بعد نشر الموقع.",
        },
        {
          id: "senior-day-20",
          title: "إدارة Deployment & Build Optimization",
          url: "https://vite.dev/guide/build",
          note: "مراجعة Production Builds وCode Splitting وTree Shaking وAsset Compression وCaching وإعداد عملية نشر مستقرة لمواقع 3D Interactive.",
        },
        {
          id: "senior-day-21",
          title: "التنسيق مع 3D Artists وUI/UX Designers",
          url: "https://www.blender.org/",
          note: "مراجعة النماذج ثلاثية الأبعاد والتصميمات والحركات مع فريق التصميم وتحديد متطلبات Polygon Count وTextures وMaterials وتوافق الأصول مع الموقع.",
        },
        {
          id: "senior-day-22",
          title: "إدارة Technical Code Review",
          url: "https://github.com/",
          note: "مراجعة جودة الكود وتنظيم Components وReusable Systems وRendering Logic وAnimation Architecture والتأكد من الالتزام بالمعايير البرمجية.",
        },
        {
          id: "senior-day-23",
          title: "حل Production Rendering Issues",
          url: "https://sentry.io/",
          note: "تحليل المشكلات التي تظهر في بيئة الإنتاج مثل Black Screens وWebGL Context Loss وAsset Loading Failures وFrame Rate Drops وتحديد Root Causes.",
        },
        {
          id: "senior-day-24",
          title: "تقييم تقنيات 3D الجديدة",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API",
          note: "تقييم التقنيات الحديثة مثل WebGPU وWebGL وAdvanced Rendering Libraries ودراسة مدى ملاءمتها لمتطلبات المشروع والأداء والتوافق مع المتصفحات.",
        },
        {
          id: "senior-day-25",
          title: "توجيه 3D Web Developers",
          url: "https://threejs.org/manual/",
          note: "مراجعة أعمال المطورين وتوجيههم في Three.js وReact Three Fiber وGLSL وPerformance Optimization ومشاركة أفضل الممارسات لبناء تجارب 3D احترافية.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص 3D Interactive Website Developer
     * ----------------------------------------------------- */

    skills: [
      "3D Interactive Web Development",
      "Frontend Development Fundamentals",
      "HTML5",
      "Semantic HTML",
      "CSS3",
      "Advanced CSS",
      "Responsive Web Design",
      "CSS Flexbox",
      "CSS Grid",
      "CSS Animations",
      "CSS Transitions",
      "JavaScript",
      "JavaScript ES6+",
      "TypeScript",
      "DOM Manipulation",
      "Browser APIs",
      "Asynchronous JavaScript",
      "React.js",
      "React Hooks",
      "React Components",
      "React State Management",
      "React Context API",
      "Next.js",
      "Vite",
      "Three.js",
      "Three.js Fundamentals",
      "WebGL",
      "WebGPU Fundamentals",
      "React Three Fiber",
      "React Drei",
      "3D Scene Management",
      "3D Geometry",
      "3D Meshes",
      "Vertices & Faces",
      "3D Coordinate Systems",
      "Vector Mathematics",
      "Linear Algebra Fundamentals",
      "3D Cameras",
      "Perspective Camera",
      "Orthographic Camera",
      "Camera Controls",
      "OrbitControls",
      "Camera Animation",
      "3D Lighting",
      "Ambient Lighting",
      "Directional Lighting",
      "Point Lighting",
      "Spot Lighting",
      "3D Shadows",
      "3D Materials",
      "Physically Based Rendering (PBR)",
      "Texture Mapping",
      "UV Mapping",
      "Normal Maps",
      "Environment Maps",
      "Reflection & Refraction",
      "GLTF & GLB Models",
      "GLTFLoader",
      "3D Asset Integration",
      "3D Model Optimization",
      "Blender Fundamentals",
      "3D Modeling",
      "3D Sculpting Fundamentals",
      "3D Rigging Fundamentals",
      "3D Animation",
      "AnimationMixer",
      "Keyframe Animation",
      "Procedural Animation",
      "Motion Design",
      "GSAP",
      "GSAP Timeline",
      "GSAP ScrollTrigger",
      "Scroll-Based 3D Animation",
      "Interactive Storytelling",
      "Mouse Interaction",
      "Touch Interaction",
      "Raycasting",
      "Object Selection",
      "Interactive 3D Objects",
      "Drag & Drop Interactions",
      "3D Product Configurators",
      "Interactive 3D Environments",
      "Virtual Showrooms",
      "GLSL",
      "Vertex Shaders",
      "Fragment Shaders",
      "Custom Shader Development",
      "Shader Materials",
      "Post Processing",
      "Bloom Effects",
      "Depth of Field",
      "Color Grading",
      "3D Rendering",
      "Real-Time Rendering",
      "GPU Rendering Fundamentals",
      "WebGL Performance Optimization",
      "Draw Call Optimization",
      "Polygon Optimization",
      "Texture Compression",
      "3D Asset Compression",
      "Level of Detail (LOD)",
      "Lazy Loading",
      "Code Splitting",
      "Memory Management",
      "Frame Rate Optimization",
      "Responsive 3D Experiences",
      "Mobile 3D Optimization",
      "Cross-Browser Compatibility",
      "Web Accessibility",
      "UI/UX Design Principles",
      "Interaction Design",
      "Visual Design",
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "3D Asset Pipeline",
      "API Integration",
      "REST API Fundamentals",
      "JSON Data Handling",
      "Git & GitHub",
      "Version Control",
      "npm",
      "Package Management",
      "Webpack Fundamentals",
      "Vite Build Optimization",
      "Web Development Testing",
      "Unit Testing",
      "Integration Testing",
      "Browser Debugging",
      "WebGL Debugging",
      "Chrome DevTools",
      "Performance Profiling",
      "Lighthouse",
      "Web Deployment",
      "Vercel",
      "Netlify",
      "Cloud Hosting Fundamentals",
      "Clean Code",
      "Component Architecture",
      "Reusable 3D Components",
      "Design Patterns",
      "Problem Solving",
      "Creative Thinking",
      "Technical Documentation",
      "Agile & Scrum",
      "Team Collaboration",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص 3D Interactive Website Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير الويب / تطوير المواقع التفاعلية ثلاثية الأبعاد",

      level: "الدور الوظيفي",

      title: "3D Interactive Website Developer",

      arabicTitle: "مطور مواقع الويب التفاعلية ثلاثية الأبعاد",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمهارات والمشروعات العملية والمشكلات والحلول وأمثلة يوم العمل اللازمة لتصميم وتطوير مواقع ويب تفاعلية ثلاثية الأبعاد باستخدام Three.js وWebGL وReact Three Fiber وتقنيات الرسوم المتحركة والعرض الفوري داخل المتصفح.",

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
        "يقوم 3D Interactive Website Developer بتصميم وتطوير تجارب مواقع ويب تفاعلية ثلاثية الأبعاد تجمع بين Frontend Development و3D Graphics Programming وInteractive Animation. ويعمل على إنشاء المشاهد ثلاثية الأبعاد وإدارة الكاميرات والإضاءة والخامات والمجسمات باستخدام Three.js وWebGL وReact Three Fiber، بالإضافة إلى دمج نماذج 3D Models من Blender باستخدام GLTF وGLB، وإنشاء تفاعلات المستخدم باستخدام Raycasting وMouse Interactions وScroll-Based Animations. كما يتولى تحسين أداء Rendering وتقليل استهلاك GPU والذاكرة وتحسين تحميل الأصول ثلاثية الأبعاد، وتطوير تجارب متجاوبة مع أجهزة الكمبيوتر والهواتف بالتعاون مع UI/UX Designers و3D Artists وFrontend Developers.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تصميم وتطوير Interactive 3D Websites وتجارب الويب الغامرة",

        "إنشاء 3D Scenes وإدارة Objects وMeshes وGeometries",

        "استخدام Three.js وWebGL في تطوير الرسومات ثلاثية الأبعاد",

        "تطوير 3D Applications باستخدام React Three Fiber",

        "إنشاء وإدارة Cameras وLighting وMaterials وTextures",

        "دمج 3D Models باستخدام GLTF وGLB وBlender",

        "إنشاء 3D Animations باستخدام AnimationMixer وKeyframes",

        "تطوير Scroll-Based Animations باستخدام GSAP وScrollTrigger",

        "تنفيذ Interactive Object Controls باستخدام Raycasting",

        "تطوير Interactive Product Configurators",

        "إنشاء Virtual Showrooms وInteractive 3D Environments",

        "برمجة Custom Shaders باستخدام GLSL",

        "تنفيذ Post Processing Effects مثل Bloom وDepth of Field",

        "تحسين Real-Time Rendering وأداء WebGL",

        "تقليل Draw Calls وPolygon Counts وأحجام Textures",

        "تحسين GPU Usage وMemory Management وFrame Rates",

        "تطوير Responsive 3D Experiences للأجهزة المختلفة",

        "دمج HTML UI Elements مع 3D Canvas",

        "ربط تطبيقات 3D مع REST APIs ومصادر البيانات الخارجية",

        "تطوير Reusable React Components و3D Components",

        "اختبار التفاعلات واكتشاف Rendering Bugs ومشكلات WebGL",

        "نشر مواقع الويب ثلاثية الأبعاد وإدارة Production Builds",

        "التعاون مع UI/UX Designers و3D Artists وFrontend Teams",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. تشمل المكتبة تقنيات Frontend Development وThree.js وWebGL وReact Three Fiber و3D Modeling وAnimation وPerformance Optimization. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Three.js وWebGL وReact Three Fiber وBlender و3D Modeling وInteractive Web Development وMotion Design.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* Knowledge */

      knowledgeTitle: "مكتبة المعرفة",

      knowledgeHelp:
        "مراجع تقنية لتعلم 3D Graphics Programming وWeb Rendering و3D Mathematics وAnimation وInteractive Development وتحسين أداء تطبيقات الويب ثلاثية الأبعاد.",

      /* Tools */

      toolsTitle: "الأدوات والمنصات التقنية",

      toolsHelp:
        "مجموعة الأدوات المستخدمة في البرمجة ثلاثية الأبعاد وتصميم النماذج والرسوم المتحركة وتطوير الواجهات واختبار الأداء ونشر تجارب الويب التفاعلية.",

      /* Practice */

      practiceTitle: "المشروعات والتطبيق العملي",

      practiceHelp:
        "تطبيق المهارات من خلال بناء مواقع ثلاثية الأبعاد ومشروعات تفاعلية باستخدام Three.js وReact Three Fiber وGSAP وBlender وتحسين الأداء الفعلي.",

      /* Troubleshooting */

      troubleshootingTitle: "المشكلات التقنية والحلول",

      troubleshootingHelp:
        "دليل لتشخيص أخطاء WebGL وRendering و3D Assets وAnimations وCamera Controls وGPU Performance ومشكلات التوافق مع الأجهزة والمتصفحات.",

      /* A Day in the Role */

      dayTitle: "يوم في حياة 3D Interactive Website Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور المواقع التفاعلية ثلاثية الأبعاد حسب مستوى الخبرة، بداية من بناء المشاهد والمجسمات وإضافة التفاعلات والحركات وحتى تحسين Rendering Performance وإدارة 3D Architecture وقيادة الحلول التقنية المتقدمة.",

      junior: "Junior 3D Interactive Website Developer",

      senior: "Senior 3D Interactive Website Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة البرمجية ومهارات 3D Graphics والأدوات والمشروعات التطبيقية والمشكلات التقنية والحلول ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Web Development / Interactive 3D Development",

      level: "ROLE PROFILE",

      title: "3D Interactive Website Developer",

      arabicTitle: "3D Interactive Web Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and performance metrics for designing and developing immersive 3D interactive websites using Three.js, WebGL, React Three Fiber, real-time rendering, and modern frontend technologies.",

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
        "A 3D Interactive Website Developer specializes in designing and developing immersive, interactive, and visually engaging 3D web experiences. The role combines frontend engineering, 3D graphics programming, real-time rendering, and interactive animation. Developers build 3D scenes, manage cameras, lighting, materials, and geometries using Three.js, WebGL, and React Three Fiber. They integrate 3D models created with Blender through GLTF and GLB formats, implement user interactions using Raycasting and mouse controls, and develop scroll-based animations. The role also involves optimizing GPU performance, rendering efficiency, memory usage, asset loading, and responsive experiences across desktop and mobile devices. Collaboration with UI/UX Designers, 3D Artists, and Frontend Developers is essential.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Interactive 3D website and immersive web experience development",

        "3D scene management and object manipulation",

        "Three.js and WebGL graphics programming",

        "React Three Fiber application development",

        "Camera, lighting, materials, and texture management",

        "3D model integration using GLTF, GLB, and Blender",

        "3D animation using AnimationMixer and keyframes",

        "Scroll-based animations using GSAP and ScrollTrigger",

        "Interactive object controls using Raycasting",

        "Interactive 3D product configurator development",

        "Virtual showrooms and interactive 3D environments",

        "Custom shader programming using GLSL",

        "Post-processing effects including Bloom and Depth of Field",

        "Real-time rendering and WebGL optimization",

        "Draw call, polygon count, and texture optimization",

        "GPU usage, memory management, and frame rate optimization",

        "Responsive 3D experiences across desktop and mobile devices",

        "Integration of HTML UI elements with 3D Canvas",

        "REST API and external data source integration",

        "Reusable React and 3D component development",

        "Interactive testing and WebGL debugging",

        "Production builds and 3D website deployment",

        "Collaboration with UI/UX Designers, 3D Artists, and Frontend Teams",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. It covers frontend engineering, Three.js, WebGL, React Three Fiber, 3D modeling, animation, and performance optimization. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering Three.js, WebGL, React Three Fiber, Blender, 3D Modeling, Interactive Web Development, and Motion Design.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* Knowledge */

      knowledgeTitle: "Knowledge library",

      knowledgeHelp:
        "Technical references covering 3D graphics programming, web rendering, 3D mathematics, animation, interactive development, and performance optimization for 3D web applications.",

      /* Tools */

      toolsTitle: "Tools & technologies",

      toolsHelp:
        "Professional tools for 3D programming, modeling, animation, frontend development, performance testing, and deployment of interactive web experiences.",

      /* Practice */

      practiceTitle: "Practical projects & exercises",

      practiceHelp:
        "Apply technical skills by building interactive 3D websites and real-world projects using Three.js, React Three Fiber, GSAP, Blender, and modern web technologies.",

      /* Troubleshooting */

      troubleshootingTitle: "Troubleshooting & solutions",

      troubleshootingHelp:
        "A technical troubleshooting guide covering WebGL errors, rendering issues, 3D assets, animations, camera controls, GPU performance, and browser compatibility.",

      /* A Day in the Role */

      dayTitle: "A day in the life of a 3D Interactive Website Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a 3D Interactive Website Developer at different experience levels, from building 3D scenes and interactive animations to optimizing rendering performance, managing 3D architecture, and leading advanced technical solutions.",

      junior: "Junior 3D Interactive Website Developer",

      senior: "Senior 3D Interactive Website Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines programming knowledge, 3D graphics skills, professional tools, practical projects, troubleshooting guides, technical solutions, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[3D Interactive Website Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-3d-interactive-website-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error(
      "[3D Interactive Website Developer] Failed to register profile.",
    );

    return;
  }

  console.info(
    "[3D Interactive Website Developer] Profile registered successfully.",
  );
})();
