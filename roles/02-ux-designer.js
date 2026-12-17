(() => {
  "use strict";

  /* =========================================================
   * 1. UX DESIGN DATA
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
          title: "NNgroup",
          url: "https://www.youtube.com/@NNgroup",
          note: "من أهم المصادر المتخصصة في UX Research وUsability Testing وInteraction Design وطرق تقييم تجربة المستخدم.",
        },
        {
          id: "youtube-2",
          title: "AJ&Smart",
          url: "https://www.youtube.com/@AJSmart",
          note: "ورش عمل عملية في Design Thinking وDesign Sprints وUX Workshops وحل مشكلات المنتجات.",
        },
        {
          id: "youtube-3",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "محتوى عن التفكير التصميمي، فهم احتياجات العملاء، تقديم الحلول التصميمية والتعامل مع أصحاب المصلحة.",
        },
        {
          id: "youtube-4",
          title: "Figma",
          url: "https://www.youtube.com/@Figma",
          note: "شرح عملي لاستخدام Figma في تصميم التجارب، بناء النماذج الأولية والتعاون بين فرق التصميم.",
        },
        {
          id: "youtube-5",
          title: "CareerFoundry",
          url: "https://www.youtube.com/@CareerFoundry",
          note: "محتوى تعليمي عن UX Research وUser Personas وUser Journeys وInformation Architecture ومهارات العمل.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "UX Professionals",
          url: "https://www.facebook.com/groups/uxprofessionals/",
          note: "مجتمع للنقاش وتبادل الخبرات والأسئلة المتعلقة بمجال UX والتحديات المهنية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Nielsen Norman Group",
          url: "https://www.instagram.com/nngroup/",
          note: "محتوى مختصر عن أبحاث المستخدمين وقابلية الاستخدام ومبادئ تصميم التجارب.",
        },
        {
          id: "instagram-2",
          title: "UX Collective",
          url: "https://www.instagram.com/uxcollective/",
          note: "أفكار ومقالات مرئية عن UX Design وDesign Thinking وتجارب المنتجات الرقمية.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "community-1",
          title: "UX Design Community",
          url: "https://www.uxdesigncommunity.com/",
          note: "مجتمع ومحتوى مهني يساعد المصممين على تبادل المعرفة والتواصل مع العاملين في المجال.",
        },
        {
          id: "community-2",
          title: "UX Stack Exchange",
          url: "https://ux.stackexchange.com/",
          note: "أسئلة وإجابات متخصصة حول UX Research وUsability وInformation Architecture وInteraction Design.",
        },
        {
          id: "community-3",
          title: "Interaction Design Foundation",
          url: "https://www.interaction-design.org/community",
          note: "مجتمع تعليمي لمناقشة مفاهيم UX والتصميم المتمحور حول المستخدم.",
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
        title: "Nielsen Norman Group",
        url: "https://www.nngroup.com/articles/",
        note: "مرجع أساسي لأبحاث المستخدمين، Usability، Heuristic Evaluation، User Journeys، Information Architecture ومبادئ UX المبنية على الأبحاث.",
      },
      {
        id: "knowledge-2",
        title: "Interaction Design Foundation",
        url: "https://www.interaction-design.org/literature",
        note: "مكتبة تعليمية لفهم UX Design وHuman-Computer Interaction وDesign Thinking وInteraction Design.",
      },
      {
        id: "knowledge-3",
        title: "Google UX Design Certificate",
        url: "https://grow.google/certificates/ux-design/",
        note: "مسار تعليمي يغطي مراحل تصميم تجربة المستخدم من فهم المشكلة والبحث إلى Wireframes وPrototypes واختبار التصميم.",
      },
      {
        id: "knowledge-4",
        title: "IDEO Design Thinking",
        url: "https://designthinking.ideo.com/",
        note: "فهم منهجية Design Thinking وكيفية اكتشاف احتياجات المستخدم وتحويلها إلى فرص وحلول قابلة للاختبار.",
      },
      {
        id: "knowledge-5",
        title: "Usability.gov",
        url: "https://www.usability.gov/",
        note: "مرجع لمفاهيم UX Research وUser-Centered Design وUsability Testing وتصميم الخدمات الرقمية.",
      },
      {
        id: "knowledge-6",
        title: "Baymard Institute",
        url: "https://baymard.com/research",
        note: "أبحاث متخصصة في تجربة المستخدم داخل المتاجر الإلكترونية، Checkout، Product Pages، Navigation وConversion UX.",
      },
      {
        id: "knowledge-7",
        title: "Material Design",
        url: "https://m3.material.io/",
        note: "دراسة أنظمة التفاعل والتصميم، Navigation، Components، Accessibility وأنماط الاستخدام في المنتجات الرقمية.",
      },
      {
        id: "knowledge-8",
        title: "Apple Human Interface Guidelines",
        url: "https://developer.apple.com/design/human-interface-guidelines/",
        note: "مرجع لفهم تجربة المستخدم في تطبيقات Apple وأنماط التفاعل والتنقل وإمكانية الوصول.",
      },
      {
        id: "knowledge-9",
        title: "W3C Web Accessibility Initiative",
        url: "https://www.w3.org/WAI/",
        note: "تعلم Accessibility ومعايير WCAG وكيفية تصميم تجارب رقمية قابلة للاستخدام من أشخاص بقدرات واحتياجات مختلفة.",
      },
      {
        id: "knowledge-10",
        title: "Smashing Magazine — UX",
        url: "https://www.smashingmagazine.com/category/uxdesign/",
        note: "مقالات عملية عن UX Research وUsability وInformation Architecture وDesign Patterns وتجارب الويب.",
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
          title: "User Interviews and Observation",
          year: "قبل 1980s",
          url: "",
          note: "إجراء مقابلات ومراقبة المستخدمين أثناء تنفيذ مهام حقيقية، وتدوين احتياجاتهم والصعوبات التي تواجههم لفهم المشكلة قبل تصميم الحل.",
        },
        {
          id: "before-2",
          title: "Paper Prototyping",
          year: "1980s",
          url: "",
          note: "رسم الشاشات على الورق ومحاكاة التنقل بينها يدويًا، لاختبار الأفكار الأولية واكتشاف مشكلات الاستخدام قبل بناء المنتج.",
        },
        {
          id: "before-3",
          title: "Card Sorting",
          year: "1980s",
          url: "",
          note: "استخدام بطاقات ورقية تحمل أسماء الصفحات أو المحتوى، وطلب تجميعها من المستخدمين لفهم طريقة تصنيفهم للمعلومات وبناء Information Architecture مناسبة.",
        },
        {
          id: "before-4",
          title: "Usability Testing Sessions",
          year: "1980s",
          url: "",
          note: "مراقبة المستخدمين أثناء تنفيذ مهام محددة داخل نموذج أو منتج، وتسجيل الأخطاء والتردد والمهام التي لم يستطيعوا إكمالها.",
        },
        {
          id: "before-5",
          title: "Contextual Inquiry",
          year: "1980s",
          url: "",
          note: "زيارة المستخدم في بيئة عمله أو استخدامه الفعلية، ومراقبة طريقة إنجاز المهام والعوامل المحيطة التي تؤثر في تجربته.",
        },
        {
          id: "before-6",
          title: "Affinity Diagramming",
          year: "1990s",
          url: "",
          note: "تجميع ملاحظات المقابلات والبحث على بطاقات ورقية، ثم تصنيف الملاحظات المتشابهة لاكتشاف الأنماط والاحتياجات والمشكلات المتكررة.",
        },
        {
          id: "before-7",
          title: "User Journey Mapping",
          year: "1990s",
          url: "",
          note: "رسم مراحل رحلة المستخدم من بداية احتياجه حتى إتمام هدفه، وتحديد نقاط التفاعل والمشاعر والمشكلات والفرص في كل مرحلة.",
        },
        {
          id: "before-8",
          title: "Service Blueprinting",
          year: "1984",
          url: "",
          note: "رسم خريطة توضح تفاعل المستخدم مع الخدمة، والعمليات الداخلية والموظفين والأنظمة التي تدعم التجربة، لاكتشاف مشكلات الخدمة خلف الواجهة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Adobe Photoshop",
          year: 1990,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "تعديل الصور وتجهيز الأصول البصرية المستخدمة في النماذج الأولية والعروض التوضيحية وأبحاث تجربة المستخدم.",
        },
        {
          id: "tool-2",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل مصادر الزيارات وسلوك المستخدمين داخل المواقع، وفهم الصفحات التي يزورها المستخدمون ومناطق التسرب في رحلة الاستخدام. تطور لاحقًا إلى Google Analytics 4.",
        },
        {
          id: "tool-3",
          title: "Optimal Workshop",
          year: 2007,
          url: "https://www.optimalworkshop.com/",
          note: "أدوات Information Architecture مثل Card Sorting وTree Testing لفهم كيفية تنظيم المحتوى والتنقل واختبار وضوح بنية الموقع.",
        },
        {
          id: "tool-4",
          title: "UserTesting",
          year: 2007,
          url: "https://www.usertesting.com/",
          note: "الحصول على ملاحظات حقيقية من مستخدمين أثناء تنفيذهم لمهام محددة داخل المنتجات الرقمية، ومراجعة تسجيلات جلسات الاختبار.",
        },
        {
          id: "tool-5",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "إنشاء User Journey Maps وService Blueprints وCustomer Experience Maps وتنظيم جلسات Design Thinking والتعاون مع الفريق.",
        },
        {
          id: "tool-6",
          title: "Lookback",
          year: 2013,
          url: "https://www.lookback.com/",
          note: "إجراء مقابلات واختبارات استخدام مباشرة أو عن بُعد ومراقبة تفاعل المستخدمين مع المنتج وتسجيل ملاحظاتهم.",
        },
        {
          id: "tool-7",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم سلوك المستخدم على المواقع من خلال Heatmaps وRecordings وFeedback وتحليل نقاط التعثر ومناطق التفاعل الضعيف.",
        },
        {
          id: "tool-8",
          title: "Dovetail",
          year: 2017,
          url: "https://dovetail.com/",
          note: "تجميع وتحليل مقابلات المستخدمين وملاحظات البحث واستخراج الأنماط والرؤى من البيانات النوعية، وتنظيم Research Repository.",
        },
        {
          id: "tool-9",
          title: "Whimsical",
          year: 2017,
          url: "https://whimsical.com/",
          note: "رسم User Flows وSitemaps وWireframes وFlowcharts لتوضيح بنية المنتج ومسارات المستخدم.",
        },
        {
          id: "tool-10",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق نتائج UX Research وUser Personas وResearch Findings وDesign Decisions وتنظيم ملفات المشروع ومشاركة المعرفة.",
        },
        {
          id: "tool-11",
          title: "Figma",
          year: 2015,
          url: "https://www.figma.com/",
          note: "تصميم Wireframes وInteractive Prototypes وتجربة تدفقات الاستخدام والتعاون مع فريق التصميم والتطوير.",
        },
        {
          id: "tool-12",
          title: "Maze",
          year: 2018,
          url: "https://maze.co/",
          note: "اختبار النماذج الأولية مع المستخدمين، وتنفيذ Usability Tests وجمع الملاحظات وتحليل Task Completion وطرق التنقل.",
        },
        {
          id: "tool-13",
          title: "Useberry",
          year: 2018,
          url: "https://www.useberry.com/",
          note: "اختبار Figma Prototypes وقياس نجاح المهام واكتشاف مشكلات التنقل وسهولة الاستخدام من خلال First Click وTask Analysis.",
        },
        {
          id: "tool-14",
          title: "Microsoft Clarity",
          year: 2020,
          url: "https://clarity.microsoft.com/",
          note: "تحليل تسجيلات الجلسات وHeatmaps واكتشاف مشكلات الاستخدام والتفاعل داخل صفحات الموقع، مثل Rage Clicks.",
        },
        {
          id: "tool-15",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل رحلة المستخدم والأحداث والتحويلات ومصادر الزيارات لفهم أداء التجربة الرقمية واكتشاف نقاط التسرب.",
        },
        {
          id: "tool-16",
          title: "Lyssna",
          year: 2023,
          url: "https://www.lyssna.com/",
          note: "تنفيذ Preference Testing وFirst Click Testing وFive Second Testing لجمع بيانات عن فهم المستخدمين للتصميم وقراراتهم.",
        },
        {
          id: "tool-17",
          title: "FigJam",
          year: 2021,
          url: "https://www.figma.com/figjam/",
          note: "تنظيم جلسات اكتشاف المشكلة وBrainstorming وUser Journey Mapping وAffinity Mapping وورش العمل مع الفريق.",
        },
        {
          id: "tool-18",
          title: "Stark",
          year: 2017,
          url: "https://www.getstark.co/",
          note: "فحص إمكانية الوصول داخل التصميمات واختبار تباين الألوان ومراجعة بعض متطلبات Accessibility.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في إعداد Research Plans وInterview Questions وUser Personas وتحليل الملاحظات الأولية واستخراج فرضيات بحثية. يجب مراجعة النتائج باستخدام بيانات المستخدمين الفعلية.",
        },
        {
          id: "ai-2",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل نصوص المقابلات الطويلة وResearch Notes، وتجميع Themes وPain Points والمساعدة في إعداد Research Reports وتلخيص النتائج النوعية.",
        },
        {
          id: "ai-3",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل المستندات والمراجع ونتائج البحث، والمساعدة في تنظيم المعلومات وتوليد أسئلة مقابلات المستخدمين واقتراح فرضيات قابلة للاختبار.",
        },
        {
          id: "ai-4",
          title: "Dovetail AI",
          year: 2023,
          url: "https://dovetail.com/",
          note: "استخدام AI في تلخيص المقابلات والبيانات النوعية وتصنيف الملاحظات واكتشاف Themes وInsights داخل Research Repository.",
        },
        {
          id: "ai-5",
          title: "Notion AI",
          year: 2023,
          url: "https://www.notion.com/product/ai",
          note: "تلخيص Research Documents وتنظيم ملاحظات المقابلات وتحويل المعلومات إلى تقارير وقوائم مهام قابلة للمراجعة.",
        },
        {
          id: "ai-6",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث عن دراسات UX ومقالات وأبحاث منشورة ومقارنة المصادر، مع مراجعة المراجع الأصلية قبل استخدام أي معلومة في قرارات التصميم.",
        },
        {
          id: "ai-7",
          title: "Maze AI",
          year: 2024,
          url: "https://maze.co/",
          note: "الاستفادة من إمكانيات AI في تحليل نتائج اختبارات المستخدمين واستخراج الأنماط وتلخيص الملاحظات لتسريع فهم مشكلات قابلية الاستخدام.",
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
        title: "Conduct User Interviews",
        note: "اختر منتجًا رقميًا وأجرِ مقابلات مع 5 مستخدمين محتملين. جهّز أسئلة مفتوحة لفهم أهدافهم وسلوكهم والمشكلات التي يواجهونها، ثم استخرج الأنماط المتكررة من الإجابات.",
      },
      {
        id: "practice-2",
        title: "Create User Personas",
        note: "حلّل نتائج مقابلات المستخدمين وأنشئ 2–3 User Personas تشمل الأهداف والدوافع والإحباطات والسلوكيات والاحتياجات. تجنب بناء Personas اعتمادًا على افتراضات شخصية.",
      },
      {
        id: "practice-3",
        title: "Map the User Journey",
        note: "اختر خدمة مثل حجز موعد طبي أو شراء منتج، وارسم مراحل رحلة المستخدم من اكتشاف الخدمة حتى إتمام الهدف. حدّد نقاط التفاعل والمشاعر والمشكلات والفرص التحسينية.",
      },
      {
        id: "practice-4",
        title: "Build an Empathy Map",
        note: "أنشئ Empathy Map لمستخدم حقيقي اعتمادًا على بيانات البحث، وحدّد ما يقوله ويفكر فيه ويفعله ويشعر به، ثم استخرج الاحتياجات غير الواضحة.",
      },
      {
        id: "practice-5",
        title: "Define Problem Statements",
        note: "حوّل نتائج البحث إلى Problem Statements واضحة تشرح المستخدم المستهدف واحتياجه والسبب وراء هذا الاحتياج، دون القفز مباشرة إلى اقتراح الحل.",
      },
      {
        id: "practice-6",
        title: "Create How Might We Questions",
        note: "حوّل المشكلات المكتشفة إلى أسئلة How Might We تساعد الفريق على التفكير في فرص الحل، مثل: كيف يمكننا تقليل الوقت الذي يحتاجه المستخدم لإتمام الحجز؟",
      },
      {
        id: "practice-7",
        title: "Perform Competitive Analysis",
        note: "قارن بين 4 منتجات منافسة من حيث تجربة التسجيل والتنقل والبحث وإتمام المهام. سجّل نقاط القوة والضعف والأنماط المتكررة والفرص التي لم يعالجها المنافسون.",
      },
      {
        id: "practice-8",
        title: "Conduct Heuristic Evaluation",
        note: "قيّم موقعًا أو تطبيقًا باستخدام Nielsen's 10 Usability Heuristics. اكتشف مشكلات وضوح النظام والتحكم والاتساق ومنع الأخطاء، وصنّف كل مشكلة حسب شدتها.",
      },
      {
        id: "practice-9",
        title: "Design an Information Architecture",
        note: "اختر موقعًا يحتوي على أقسام كثيرة، وأعد تنظيم محتواه في Sitemap واضحة. راعِ طريقة تفكير المستخدم وليس الهيكل الداخلي للشركة فقط.",
      },
      {
        id: "practice-10",
        title: "Run a Card Sorting Exercise",
        note: "جهّز مجموعة بطاقات تمثل محتوى موقع أو تطبيق، واطلب من مشاركين تصنيفها في مجموعات وتسميتها. حلّل النتائج لتحديد التصنيفات الأكثر منطقية للمستخدمين.",
      },
      {
        id: "practice-11",
        title: "Create a Sitemap",
        note: "ارسم الهيكل العام لمنتج رقمي يوضح الصفحات الرئيسية والفرعية والعلاقات بينها، ثم اختبر هل يستطيع المستخدم الوصول إلى المحتوى المتوقع بسهولة.",
      },
      {
        id: "practice-12",
        title: "Build User Flows",
        note: "ارسم User Flow لمهمة مثل إنشاء حساب أو استعادة كلمة المرور أو شراء منتج. وضّح نقاط البداية والقرارات والمسارات البديلة ونقاط الفشل.",
      },
      {
        id: "practice-13",
        title: "Create Task Flows",
        note: "اختر مهمة واحدة داخل التطبيق وقسّمها إلى خطوات متتابعة من منظور المستخدم. اكتشف الخطوات غير الضرورية والقرارات التي قد تسبب ارتباكًا.",
      },
      {
        id: "practice-14",
        title: "Design Low-Fidelity Wireframes",
        note: "صمّم Wireframes أولية لشاشات تطبيق باستخدام Figma أو الورق. ركّز على ترتيب المحتوى والوظائف وتسلسل المهام دون الانشغال بالألوان والتفاصيل البصرية.",
      },
      {
        id: "practice-15",
        title: "Create Mid-Fidelity Wireframes",
        note: "طوّر الـ Wireframes بإضافة محتوى أكثر واقعية وتفاصيل التفاعل والعناصر الأساسية، مع الحفاظ على التركيز على بنية التجربة قبل التصميم النهائي.",
      },
      {
        id: "practice-16",
        title: "Prototype a User Journey",
        note: "حوّل مجموعة الشاشات إلى Interactive Prototype يتيح للمستخدم تنفيذ مهمة كاملة، مثل البحث عن منتج وإضافته للسلة وإتمام الطلب.",
      },
      {
        id: "practice-17",
        title: "Conduct Moderated Usability Testing",
        note: "اطلب من 5 مستخدمين تنفيذ مهام محددة أثناء مراقبتهم. لا تشرح لهم طريقة الاستخدام، وسجّل أماكن التردد والأخطاء والأسئلة التي يطرحونها.",
      },
      {
        id: "practice-18",
        title: "Conduct Unmoderated Usability Testing",
        note: "جهّز اختبارًا عن بُعد يحتوي على مهام واضحة، واجمع تسجيلات الجلسات ونتائج إتمام المهام وملاحظات المشاركين، ثم قارن النتائج.",
      },
      {
        id: "practice-19",
        title: "Run First Click Testing",
        note: "اعرض شاشة على مستخدمين واطلب منهم تحديد المكان الذي سيضغطون عليه لبدء مهمة معينة. حلّل أول نقرة لمعرفة هل تصميم الواجهة يوجّه المستخدم بشكل صحيح.",
      },
      {
        id: "practice-20",
        title: "Analyze Usability Test Results",
        note: "حلّل نتائج الاختبارات باستخدام Task Success Rate وTime on Task وError Rate، واربط الأرقام بالملاحظات السلوكية لتحديد أولويات التحسين.",
      },
      {
        id: "practice-21",
        title: "Improve an Existing Checkout Flow",
        note: "حلّل تجربة Checkout في متجر إلكتروني وحدّد أسباب التخلي عن الشراء، مثل إجبار المستخدم على التسجيل أو كثرة الحقول أو عدم وضوح رسوم الشحن، ثم صمّم تجربة محسّنة.",
      },
      {
        id: "practice-22",
        title: "Design Empty States",
        note: "صمّم Empty States لصفحات مثل قائمة المفضلة والطلبات والإشعارات، بحيث يفهم المستخدم سبب عدم وجود محتوى ويعرف الخطوة التالية.",
      },
      {
        id: "practice-23",
        title: "Design Error Prevention and Recovery",
        note: "راجع نماذج التسجيل والدفع واكتشف الأخطاء المحتملة. صمّم Validation وError Messages وطرق استعادة الحالة دون فقدان بيانات المستخدم.",
      },
      {
        id: "practice-24",
        title: "Evaluate Mobile Navigation",
        note: "اختبر نظام التنقل في تطبيق هاتف، وقيّم وضوح القوائم وسهولة الوصول للأقسام وعدد الخطوات المطلوبة للوصول إلى الوظائف الأساسية.",
      },
      {
        id: "practice-25",
        title: "Conduct Accessibility Review",
        note: "راجع تصميمًا باستخدام مبادئ WCAG، وافحص تباين الألوان وترتيب التركيز بلوحة المفاتيح وتسميات العناصر ووضوح رسائل الخطأ.",
      },
      {
        id: "practice-26",
        title: "Design for RTL Experiences",
        note: "حوّل تجربة تطبيق من LTR إلى RTL مع مراجعة اتجاه القراءة والمحاذاة والأيقونات والتنقل وترتيب العناصر والأرقام والنصوص المختلطة عربيًا وإنجليزيًا.",
      },
      {
        id: "practice-27",
        title: "Create a Service Blueprint",
        note: "ارسم Service Blueprint لخدمة مثل توصيل الطعام، موضحًا خطوات المستخدم والموظفين والعمليات الخلفية والأنظمة التي تدعم كل نقطة تفاعل.",
      },
      {
        id: "practice-28",
        title: "Analyze Product Feedback",
        note: "اجمع مراجعات المستخدمين والشكاوى وطلبات الميزات من مصادر مختلفة، وصنّفها إلى Themes متكررة، ثم حوّلها إلى فرص بحث وتحسين.",
      },
      {
        id: "practice-29",
        title: "Present UX Research Findings",
        note: "جهّز Research Report يعرض هدف البحث والمنهجية والعينة والنتائج والأنماط المكتشفة والمشكلات والتوصيات، مع أدلة تدعم كل استنتاج.",
      },
      {
        id: "practice-30",
        title: "Prepare a UX Case Study",
        note: "وثّق مشروعًا كاملًا من فهم المشكلة والبحث إلى تعريف الاحتياجات وبناء Information Architecture وWireframes واختبار الحل والتحسينات، مع توضيح دورك وقراراتك ونتائجك.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Users Cannot Complete the Main Task",
        note: "إذا كان المستخدمون لا يستطيعون إتمام المهمة الأساسية، راقبهم أثناء تنفيذها وحدّد الخطوة التي يتوقفون عندها. افحص وضوح التعليمات وتسلسل الخطوات ونقاط القرار، ثم اختبر تعديلًا محددًا بدل إعادة تصميم التجربة بالكامل.",
      },
      {
        id: "troubleshooting-2",
        title: "High Drop-Off During Registration",
        note: "إذا كان عدد كبير من المستخدمين يغادر أثناء التسجيل، حلّل Funnel التسجيل وافحص عدد الحقول وطلبات البيانات وتوقيت طلب التحقق ورسائل الخطأ. اختبر تقليل الخطوات وتأجيل البيانات غير الضرورية.",
      },
      {
        id: "troubleshooting-3",
        title: "Users Cannot Find Important Features",
        note: "إذا لم يستطع المستخدمون العثور على وظيفة أساسية، راجع Information Architecture وتسميات الأقسام ونظام Navigation. استخدم Tree Testing وFirst Click Testing لمعرفة هل المشكلة في الهيكل أم في طريقة عرض الخيارات.",
      },
      {
        id: "troubleshooting-4",
        title: "Confusing Navigation Structure",
        note: "إذا كان المستخدم يتنقل بين صفحات كثيرة دون الوصول إلى هدفه، ارسم User Flow الفعلي وقارنه بالمسار المتوقع. أعد تنظيم القوائم وقلّل التفرعات غير الضرورية واختبر الهيكل الجديد.",
      },
      {
        id: "troubleshooting-5",
        title: "Users Misunderstand Interface Labels",
        note: "إذا كانت أسماء الأزرار أو الأقسام غير مفهومة، اختبر المصطلحات مع مستخدمين من الفئة المستهدفة. استبدل المصطلحات الداخلية أو التقنية بلغة واضحة تعبّر عن الإجراء أو النتيجة المتوقعة.",
      },
      {
        id: "troubleshooting-6",
        title: "High Error Rate in Forms",
        note: "إذا كان المستخدمون يرتكبون أخطاء متكررة في النماذج، راجع ترتيب الحقول وأنواع الإدخال والتعليمات والتحقق من البيانات. استخدم Inline Validation ورسائل محددة توضّح الخطأ وطريقة تصحيحه.",
      },
      {
        id: "troubleshooting-7",
        title: "Users Do Not Understand Error Messages",
        note: "إذا كانت رسائل الخطأ لا تساعد المستخدم، استبدل الأكواد والعبارات العامة برسائل تشرح ما حدث وما المطلوب فعله. تأكد من ظهور الرسالة بجانب العنصر المتسبب في المشكلة مع الحفاظ على البيانات المدخلة.",
      },
      {
        id: "troubleshooting-8",
        title: "Checkout Abandonment",
        note: "إذا ارتفع معدل التخلي عن الشراء، افحص تجربة Checkout من البداية للنهاية، وراجع تكاليف الشحن والضرائب وخيارات الدفع وطلب إنشاء الحساب ووضوح ملخص الطلب. اربط نتائج التحليل باختبارات استخدام فعلية.",
      },
      {
        id: "troubleshooting-9",
        title: "Users Do Not Notice Primary CTA",
        note: "إذا لم ينتبه المستخدمون إلى الإجراء الأساسي، راجع التسلسل البصري ومكان الزر ونصه وتباينه مع العناصر المحيطة. اختبر وضوحه في سياق المهمة ولا تعتمد على اللون وحده.",
      },
      {
        id: "troubleshooting-10",
        title: "Too Many Steps in a User Journey",
        note: "إذا كانت الرحلة تحتوي على خطوات كثيرة، حدّد الخطوات التي لا تضيف قيمة للمستخدم أو العمل، وافحص إمكانية دمجها أو حذفها. لا تختصر خطوات التحقق أو الأمان الضرورية دون تقييم أثر ذلك.",
      },
      {
        id: "troubleshooting-11",
        title: "Conflicting User Research Findings",
        note: "إذا اختلفت نتائج المقابلات والاستبيانات والبيانات السلوكية، راجع حجم العينة وطريقة اختيار المشاركين وسياق كل دراسة. لا تعتبر كل النتائج متناقضة بالضرورة؛ فقد تعكس اختلاف شرائح المستخدمين أو ظروف الاستخدام.",
      },
      {
        id: "troubleshooting-12",
        title: "Stakeholders Reject Research Findings",
        note: "إذا رفض أصحاب المصلحة نتائج البحث، اعرض الأدلة المباشرة مثل اقتباسات المستخدمين ونتائج الاختبارات والبيانات السلوكية، واشرح حدود الدراسة وما يمكن استنتاجه منها وما لا يمكن الجزم به.",
      },
      {
        id: "troubleshooting-13",
        title: "Insufficient User Research Participants",
        note: "إذا لم يتوفر عدد كافٍ من المشاركين، راجع معايير الاختيار وحدّد ما إذا كان يمكن استخدام مقابلات استكشافية أو اختبارات داخلية مؤقتة. وضّح أثر حجم العينة على الثقة في النتائج ولا تعرض الاستنتاجات كحقائق مؤكدة.",
      },
      {
        id: "troubleshooting-14",
        title: "Prototype Does Not Reflect Real User Behavior",
        note: "إذا أظهرت نتائج الاختبار سلوكًا مختلفًا عن المتوقع، راجع سيناريوهات الاختبار وطريقة صياغة المهام ومدى واقعية المحتوى والتفاعلات. أزل التلميحات التي توجه المستخدم إلى الحل.",
      },
      {
        id: "troubleshooting-15",
        title: "Low Usability Test Completion Rate",
        note: "إذا فشل المشاركون في إتمام المهام، حدّد هل السبب في التصميم أم في تعليمات الاختبار أم في خلل تقني في النموذج الأولي. راجع تسجيلات الجلسات واختبر السيناريو مرة أخرى.",
      },
      {
        id: "troubleshooting-16",
        title: "Confusing Empty States",
        note: "إذا لم يفهم المستخدم سبب ظهور صفحة فارغة، وضّح حالة النظام وأسباب عدم وجود بيانات والخطوة التالية المناسبة. ميّز بين عدم وجود بيانات لأول مرة وبين عدم وجود نتائج بعد البحث.",
      },
      {
        id: "troubleshooting-17",
        title: "Users Repeat the Same Actions",
        note: "إذا كرر المستخدم الضغط أو أعاد تنفيذ الإجراء، افحص Feedback النظام وحالات Loading وSuccess وDisabled. تأكد من أن الواجهة تؤكد استلام الإجراء وتمنع التكرار غير المقصود.",
      },
      {
        id: "troubleshooting-18",
        title: "Poor Mobile Usability",
        note: "إذا كانت التجربة صعبة على الهاتف، افحص أحجام العناصر القابلة للمس وتوزيع المحتوى وسهولة الوصول للأزرار وسلوك القوائم ولوحة المفاتيح. اختبر التصميم على أجهزة وأحجام شاشات مختلفة.",
      },
      {
        id: "troubleshooting-19",
        title: "Accessibility Barriers",
        note: "إذا واجه المستخدمون ذوو الاحتياجات المختلفة صعوبة في استخدام الواجهة، راجع التباين وترتيب التركيز وتسميات عناصر التحكم ودعم قارئات الشاشة. استخدم اختبارات آلية ويدوية وفق معايير WCAG.",
      },
      {
        id: "troubleshooting-20",
        title: "RTL Layout Breaks in Arabic",
        note: "إذا ظهرت مشكلات في النسخة العربية، راجع اتجاه الصفحة والنصوص المختلطة والأرقام والأيقونات والمحاذاة وترتيب المكونات. اختبر الحالات التي تجمع العربية والإنجليزية والأرقام داخل نفس الواجهة.",
      },
      {
        id: "troubleshooting-21",
        title: "Inconsistent Experience Across Screens",
        note: "إذا اختلف سلوك العناصر أو المصطلحات بين الشاشات، راجع Design Patterns والمكونات المستخدمة. وثّق القواعد المشتركة ونسّق مع UI Designer أو فريق التصميم لتوحيد التجربة.",
      },
      {
        id: "troubleshooting-22",
        title: "Design Does Not Match User Expectations",
        note: "إذا لم تتوافق الواجهة مع النموذج الذهني للمستخدم، راجع المصطلحات والرموز وتسلسل التفاعل. اختبر هل المشكلة ناتجة عن توقعات سابقة أو نمط استخدام شائع أو غياب التوضيح.",
      },
      {
        id: "troubleshooting-23",
        title: "Developers Cannot Implement the Proposed Experience",
        note: "إذا واجه فريق التطوير صعوبة في تنفيذ التصميم، راجع المتطلبات والقيود التقنية والـ User Flows وحالات الواجهة. ناقش البدائل مع المطورين مع الحفاظ على الهدف الأساسي للتجربة.",
      },
      {
        id: "troubleshooting-24",
        title: "Technical Constraints Change the User Flow",
        note: "إذا فرضت القيود التقنية تغييرًا في الرحلة، قيّم تأثير التغيير على عدد الخطوات والوضوح والثقة وإمكانية إتمام المهمة. وثّق التنازلات والبدائل واختبر التجربة المعدلة.",
      },
      {
        id: "troubleshooting-25",
        title: "Product Metrics Improve but User Experience Declines",
        note: "إذا تحسنت التحويلات بينما زادت الشكاوى أو صعوبة الاستخدام، لا تعتمد على مؤشر واحد. افحص مؤشرات النجاح والأخطاء والاحتفاظ ورضا المستخدم، وتحقق من أن التحسن لا ينتج عن دفع المستخدم إلى سلوك غير مرغوب.",
      },
      {
        id: "troubleshooting-26",
        title: "Research Recommendations Are Too Broad",
        note: "إذا كانت توصيات البحث عامة مثل تحسين تجربة المستخدم، اربط كل توصية بمشكلة محددة ودليل واضح وتأثير متوقع وخطوة قابلة للتنفيذ. رتّب التوصيات حسب الأثر والجهد والمخاطر.",
      },
      {
        id: "troubleshooting-27",
        title: "Repeated Feature Requests Without Clear Problem",
        note: "إذا طلب المستخدمون ميزة معينة باستمرار، لا تبدأ بتنفيذها مباشرة. اسأل عن المشكلة التي يحاولون حلها، وافحص السياق والبدائل الحالية، فقد تكون هناك حلول أبسط تحقق نفس الاحتياج.",
      },
      {
        id: "troubleshooting-28",
        title: "Low Adoption of a Newly Released Feature",
        note: "إذا لم يستخدم العملاء ميزة جديدة، افحص هل يعرفون بوجودها وهل يفهمون فائدتها وهل يستطيعون الوصول إليها. راجع Onboarding وDiscoverability وUser Feedback قبل اقتراح تغييرات كبيرة.",
      },
      {
        id: "troubleshooting-29",
        title: "Research Insights Become Outdated",
        note: "إذا تغير المنتج أو السوق أو سلوك المستخدمين، راجع صلاحية الدراسات السابقة وتاريخها والسياق الذي أُجريت فيه. حدّد الأجزاء التي تحتاج إلى إعادة اختبار بدل الاعتماد على نتائج قديمة.",
      },
      {
        id: "troubleshooting-30",
        title: "UX Improvements Have No Measurable Impact",
        note: "إذا لم يظهر أثر للتحسينات، راجع المشكلة الأصلية والفرضية ومؤشرات القياس وطريقة المقارنة. تأكد من أن التغيير وصل إلى المستخدمين المستهدفين وأن فترة القياس والعينة مناسبتان.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة UX Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Product Requirements",
          url: "https://www.atlassian.com/agile/product-management/requirements",
          note: "يبدأ يومه بمراجعة الـ Product Requirements والـ User Stories مع Product Manager أو UX Lead، لفهم المشكلة التي يحاول الفريق حلها والمستخدم المستهدف والمهام المطلوبة.",
        },
        {
          id: "junior-day-2",
          title: "Analyze Existing User Flows",
          url: "https://www.nngroup.com/articles/task-analysis/",
          note: "يراجع مسارات الاستخدام الحالية داخل الموقع أو التطبيق، ويتتبع الخطوات التي ينفذها المستخدم للوصول إلى هدفه، ويسجل نقاط التعقيد والأسئلة التي تحتاج إلى بحث.",
        },
        {
          id: "junior-day-3",
          title: "Prepare User Research Materials",
          url: "https://www.gov.uk/service-manual/user-research",
          note: "يساعد في إعداد أسئلة مقابلات المستخدمين وسيناريوهات الاختبار ونماذج الموافقة، ويتأكد من أن الأسئلة محايدة ولا توجه المشاركين إلى إجابات محددة.",
        },
        {
          id: "junior-day-4",
          title: "Conduct User Interviews",
          url: "https://www.nngroup.com/articles/user-interviews/",
          note: "يشارك في مقابلات المستخدمين أو يدير مقابلات بسيطة تحت إشراف مصمم أكثر خبرة. يستمع إلى تجارب المستخدمين ويسجل الملاحظات والسلوكيات والاحتياجات المتكررة.",
        },
        {
          id: "junior-day-5",
          title: "Organize Research Findings",
          url: "https://www.nngroup.com/articles/affinity-diagram/",
          note: "ينظم ملاحظات المقابلات في مجموعات باستخدام Affinity Mapping، ويستخرج الأنماط المتكررة والأسئلة المفتوحة، ثم يعرض النتائج على UX Lead لمراجعتها.",
        },
        {
          id: "junior-day-6",
          title: "Review Competitor Experiences",
          url: "https://www.nngroup.com/articles/competitive-usability-evaluations/",
          note: "يفحص تجارب المنافسين في وظائف محددة مثل التسجيل والبحث والحجز والدفع، ويوثق الاختلافات والأنماط الجيدة ومشكلات الاستخدام التي يمكن للفريق الاستفادة منها.",
        },
        {
          id: "junior-day-7",
          title: "Create User Personas",
          url: "https://www.nngroup.com/articles/persona/",
          note: "يساعد في إعداد User Personas اعتمادًا على نتائج البحث الفعلية، ويوثق الأهداف والاحتياجات والسلوكيات والإحباطات دون اختراع خصائص غير مدعومة بالأدلة.",
        },
        {
          id: "junior-day-8",
          title: "Map User Journeys",
          url: "https://www.nngroup.com/articles/journey-mapping-101/",
          note: "يرسم User Journey Map لمهمة أو خدمة محددة، موضحًا مراحل التجربة ونقاط التفاعل ومشاعر المستخدم والمشكلات والفرص التي تحتاج إلى تحسين.",
        },
        {
          id: "junior-day-9",
          title: "Prepare Information Architecture",
          url: "https://www.nngroup.com/articles/information-architecture-ia/",
          note: "يساعد في تنظيم صفحات المنتج وأقسامه وإنشاء Sitemap أو Content Hierarchy، ويراجع أسماء الأقسام والتصنيفات مع الفريق لضمان سهولة فهمها.",
        },
        {
          id: "junior-day-10",
          title: "Create User Flows",
          url: "https://www.figma.com/resource-library/user-flow/",
          note: "يرسم User Flows للمهام التي يعمل عليها الفريق، ويوضح نقاط البداية والقرارات والمسارات البديلة وحالات الخطأ، ثم يراجعها مع UX Lead وProduct Manager.",
        },
        {
          id: "junior-day-11",
          title: "Build Low-Fidelity Wireframes",
          url: "https://www.figma.com/resource-library/what-is-wireframing/",
          note: "ينشئ Wireframes للشاشات المطلوبة باستخدام Figma، مع التركيز على ترتيب المحتوى وتسلسل الإجراءات ومواقع العناصر الأساسية قبل الانتقال إلى التفاصيل البصرية.",
        },
        {
          id: "junior-day-12",
          title: "Develop Interactive Prototypes",
          url: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma",
          note: "يربط الشاشات داخل Figma لتكوين Prototype قابل للتجربة، ويتأكد من أن المسارات الأساسية والأزرار والتنقل تعكس السيناريو المطلوب.",
        },
        {
          id: "junior-day-13",
          title: "Assist in Usability Testing",
          url: "https://www.nngroup.com/articles/usability-testing-101/",
          note: "يساعد في تجهيز جلسات Usability Testing ومراقبة المشاركين وتسجيل أماكن التردد والأخطاء، ثم ينظم النتائج ويرفع المشكلات إلى UX Lead.",
        },
        {
          id: "junior-day-14",
          title: "Document and Present Design Decisions",
          url: "https://www.nngroup.com/articles/presenting-design-work/",
          note: "يوثق نتائج المهام التي أنجزها والتعديلات التي اقترحها وأسباب قراراته التصميمية، ويعرض عمله في Design Review ويستقبل الملاحظات من الفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Align UX Strategy with Product Goals",
          url: "https://www.gov.uk/service-manual/user-research",
          note: "يبدأ اليوم بمراجعة أهداف المنتج مع Product Manager وProduct Lead، ويحدد المشكلات التي تستحق التركيز من منظور المستخدم وتأثيرها على نتائج العمل.",
        },
        {
          id: "senior-day-2",
          title: "Define Research Strategy",
          url: "https://www.nngroup.com/articles/which-ux-research-methods/",
          note: "يحدد أسئلة البحث والمنهجية المناسبة، ويقرر متى يحتاج الفريق إلى Interviews أو Surveys أو Usability Testing أو Behavioral Analytics، مع مراعاة الوقت والموارد.",
        },
        {
          id: "senior-day-3",
          title: "Lead Discovery Workshops",
          url: "https://www.nngroup.com/articles/design-thinking/",
          note: "يدير جلسات Discovery مع أصحاب المصلحة والمطورين وفريق المنتج لفهم المشكلة وتوحيد الرؤية واستكشاف الفرضيات والفرص قبل اعتماد الحل.",
        },
        {
          id: "senior-day-4",
          title: "Analyze Complex Research Findings",
          url: "https://www.nngroup.com/articles/qualitative-research-methods/",
          note: "يراجع نتائج الأبحاث الكمية والنوعية، ويقارن بين احتياجات شرائح المستخدمين، ويفصل بين الملاحظات الفردية والأنماط المتكررة التي يمكن الاعتماد عليها في اتخاذ القرارات.",
        },
        {
          id: "senior-day-5",
          title: "Prioritize UX Problems",
          url: "https://www.nngroup.com/articles/prioritizing-ux-issues/",
          note: "يرتب مشكلات تجربة المستخدم حسب شدتها وتكرارها وتأثيرها على أهداف المنتج وعدد المستخدمين المتأثرين، ثم يتفق مع فريق المنتج على أولويات المعالجة.",
        },
        {
          id: "senior-day-6",
          title: "Define Experience Architecture",
          url: "https://www.nngroup.com/articles/information-architecture-ia/",
          note: "يشرف على Information Architecture وNavigation Model وUser Flows للمنتج، ويتأكد من أن الهيكل يدعم المهام الأساسية ويتوسع مع نمو المنتج.",
        },
        {
          id: "senior-day-7",
          title: "Review Critical User Journeys",
          url: "https://www.nngroup.com/articles/journey-mapping-101/",
          note: "يراجع الرحلات الأساسية مثل Onboarding والبحث والشراء وإدارة الحساب، ويحدد نقاط الاحتكاك التي قد تؤثر على إتمام المهام أو ثقة المستخدم.",
        },
        {
          id: "senior-day-8",
          title: "Lead Concept Validation",
          url: "https://www.nngroup.com/articles/concept-testing/",
          note: "يختبر مفاهيم الحلول قبل الاستثمار في تطويرها، ويحدد نوع Prototype المناسب وأسئلة التحقق ومعايير نجاح الاختبار، ثم يقرر ما إذا كان الحل يحتاج إلى تعديل أو بحث إضافي.",
        },
        {
          id: "senior-day-9",
          title: "Facilitate Usability Testing",
          url: "https://www.nngroup.com/articles/usability-testing-101/",
          note: "يدير اختبارات استخدام للوظائف الحساسة أو المعقدة، ويراجع جودة السيناريوهات وطريقة إدارة الجلسات، ويحلل النتائج لتحديد المشكلات ذات الأولوية.",
        },
        {
          id: "senior-day-10",
          title: "Connect UX Insights to Product Metrics",
          url: "https://amplitude.com/docs/analytics/product-analytics",
          note: "يتعاون مع Product Analyst لمراجعة مؤشرات مثل Task Success Rate وTime on Task وConversion Rate وRetention، ويربط التغيرات في الأرقام بالأبحاث والسلوك الفعلي.",
        },
        {
          id: "senior-day-11",
          title: "Resolve Cross-Functional Design Conflicts",
          url: "https://www.nngroup.com/articles/design-thinking/",
          note: "يتعامل مع اختلاف وجهات النظر بين Product وEngineering وBusiness، ويوضح أثر كل قرار على المستخدم والتكلفة التقنية وأهداف العمل، ويساعد الفريق على الوصول إلى حل متوازن.",
        },
        {
          id: "senior-day-12",
          title: "Review Accessibility and Inclusivity",
          url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
          note: "يراجع التجارب المهمة من منظور Accessibility وInclusive Design، ويتأكد من معالجة الحواجز التي تمنع فئات مختلفة من استخدام المنتج بفاعلية.",
        },
        {
          id: "senior-day-13",
          title: "Oversee RTL and Localization Experience",
          url: "https://www.w3.org/TR/i18n-html-tech-bidi/",
          note: "يشرف على تجربة اللغات المختلفة، خاصة العربية، ويراجع اتجاه الواجهات والمحتوى المختلط والتنقل والمصطلحات والتجربة الثقافية للمستخدمين في الأسواق المستهدفة.",
        },
        {
          id: "senior-day-14",
          title: "Conduct Design Critiques",
          url: "https://www.nngroup.com/articles/design-critiques/",
          note: "يقود Design Reviews لمراجعة الحلول التي يقدمها أعضاء الفريق، ويقدم ملاحظات مبنية على احتياجات المستخدم والأدلة ومبادئ الاستخدام، وليس على التفضيلات الشخصية.",
        },
        {
          id: "senior-day-15",
          title: "Mentor Junior UX Designers",
          url: "https://www.nngroup.com/articles/mentoring-ux/",
          note: "يراجع أعمال المصممين الأقل خبرة، ويساعدهم على تطوير مهارات البحث والتحليل والتفكير التصميمي، ويشرح كيفية الدفاع عن القرارات بالأدلة.",
        },
        {
          id: "senior-day-16",
          title: "Collaborate with Engineering on Implementation",
          url: "https://www.nngroup.com/articles/design-handoff/",
          note: "يجتمع مع المطورين لمراجعة السيناريوهات والحالات الاستثنائية والقيود التقنية، ويتأكد من أن التنفيذ يحافظ على منطق التجربة ولا يخلق مشكلات استخدام جديدة.",
        },
        {
          id: "senior-day-17",
          title: "Evaluate Released Experiences",
          url: "https://www.gov.uk/service-manual/measuring-success",
          note: "يراجع تجربة المستخدم بعد الإطلاق من خلال Feedback وAnalytics وSupport Tickets والاختبارات، ويحدد الفجوة بين التجربة المصممة والتجربة الفعلية.",
        },
        {
          id: "senior-day-18",
          title: "Present UX Recommendations to Leadership",
          url: "https://www.nngroup.com/articles/presenting-design-work/",
          note: "يعرض على الإدارة نتائج الأبحاث والمشكلات ذات التأثير المرتفع والفرص المقترحة، ويوضح الأدلة والأثر المتوقع والموارد والمخاطر اللازمة لتنفيذ التحسينات.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted UX Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي لتسريع مراحل البحث عن المستخدمين، وتجهيز المقابلات، وتحليل الملاحظات، ودراسة المنافسين، مع الاعتماد على بيانات ومصادر حقيقية.",
          days: [
            {
              id: "ai-research-1",
              title: "Generate User Interview Questions",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في إعداد Interview Questions بناءً على أهداف البحث والـ User Persona المستهدفة. يطلب أسئلة مفتوحة ومحايدة تساعد على فهم سلوك المستخدم واحتياجاته دون توجيهه لإجابة معينة، ثم يراجع الأسئلة بنفسه قبل استخدامها في المقابلات.",
            },
            {
              id: "ai-research-2",
              title: "Prepare UX Research Plans",
              url: "https://www.anthropic.com/claude",
              note: "يستخدم Claude لتنظيم Research Brief يحدد المشكلة وأسئلة البحث والفئة المستهدفة وطريقة جمع البيانات والنتائج المتوقعة. يساعده ذلك في تحويل طلبات Product Manager إلى خطة بحث واضحة يمكن تنفيذها ومراجعتها مع الفريق.",
            },
            {
              id: "ai-research-3",
              title: "Conduct Secondary UX Research",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن الدراسات والتقارير والمقالات المتعلقة بسلوك المستخدمين وأنماط الاستخدام في المجال الذي يعمل عليه. يتحقق من المصادر الأصلية وتاريخ النشر، ويفصل بين المعلومات الموثقة والافتراضات قبل إدخالها في Research Findings.",
            },
            {
              id: "ai-research-4",
              title: "Transcribe and Summarize User Interviews",
              url: "https://dovetail.com/",
              note: "يستخدم Dovetail لتنظيم تسجيلات وملاحظات مقابلات المستخدمين وتحويلها إلى نصوص قابلة للمراجعة، والاستفادة من إمكانيات AI في تلخيص المقابلات واكتشاف الموضوعات المتكررة. يراجع التسجيلات الأصلية حتى لا يفقد سياق كلام المستخدم أو يعتمد على تلخيص غير دقيق.",
            },
            {
              id: "ai-research-5",
              title: "Prepare Research Discussion Guides",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتحويل أهداف البحث إلى Discussion Guide منظم، يتضمن أسئلة البداية والأسئلة المتعمقة والسيناريوهات وأسئلة المتابعة. يراجع ترتيب الأسئلة ويتأكد من أنها لا تكشف للمشارك عن الحل الذي يريد الفريق اختباره.",
            },
            {
              id: "ai-research-6",
              title: "Analyze Competitor UX Patterns",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity لجمع معلومات عن تجارب المنافسين في التسجيل والبحث والشراء والحجز وإدارة الحساب. ينظم النتائج في Competitor Analysis، مع إضافة روابط المصادر ولقطات الواجهات التي فحصها بنفسه بدل اعتبار نتائج البحث دليلًا نهائيًا على جودة تجربة المنافس.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted UX Analysis",
          description:
            "الاستعانة بالذكاء الاصطناعي في تنظيم نتائج الأبحاث وتحليل سلوك المستخدمين واكتشاف نقاط الاحتكاك وتحديد فرص تحسين تجربة الاستخدام.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Synthesize Qualitative Research",
              url: "https://dovetail.com/",
              note: "يستخدم Dovetail للمساعدة في تصنيف مقابلات المستخدمين وملاحظات الاختبارات إلى Themes وTags، واكتشاف الموضوعات التي تكررت بين المشاركين. يراجع الأدلة المرتبطة بكل Theme قبل اعتباره Finding حقيقيًا.",
            },
            {
              id: "ai-analysis-2",
              title: "Create Evidence-Based Affinity Maps",
              url: "https://www.nngroup.com/articles/affinity-diagram/",
              note: "يستعين بأدوات AI في تجميع Research Notes المتشابهة واقتراح مجموعات أولية لمخطط Affinity Map. بعد ذلك يراجع كل مجموعة ويعيد تنظيمها وفق المعنى والسياق، حتى لا يخلط بين مشكلات مختلفة لمجرد تشابه الكلمات.",
            },
            {
              id: "ai-analysis-3",
              title: "Identify Usability Issues",
              url: "https://maze.co/",
              note: "يستخدم Maze لتنظيم نتائج Usability Tests والاستفادة من إمكانيات تحليل النتائج المدعومة بالذكاء الاصطناعي، بهدف تحديد المهام التي واجه المشاركون صعوبة فيها ومراجعة أنماط التردد والأخطاء. يربط كل مشكلة بملاحظات الاختبار الفعلية.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Product Behavior",
              url: "https://amplitude.com/",
              note: "يستخدم Amplitude لفهم سلوك المستخدمين من خلال Product Analytics، مثل Funnel Analysis وUser Journeys وRetention. يمكن الاستعانة بمساعدات التحليل المدعومة بالـ AI عند توفرها لتفسير البيانات، لكن يظل مسؤولًا عن التحقق من الأرقام وربطها بملاحظات البحث النوعي.",
            },
            {
              id: "ai-analysis-5",
              title: "Identify Session Friction",
              url: "https://www.fullstory.com/",
              note: "يستخدم Fullstory لمراجعة سلوك المستخدم داخل المنتج من خلال Session Replay وBehavioral Data، والاستفادة من إمكانيات البحث والتحليل المتاحة لتحديد أماكن التعثر أو تكرار المحاولات أو التخلي عن المهام. يراعي خصوصية المستخدمين وسياسات تسجيل البيانات.",
            },
            {
              id: "ai-analysis-6",
              title: "Review Accessibility Issues",
              url: "https://www.deque.com/axe/devtools/",
              note: "يستخدم axe DevTools لفحص مشكلات Accessibility في الواجهات، مثل مشاكل أسماء العناصر وخصائص HTML والتباين وبعض متطلبات الوصول. يمكنه الاستعانة بالـ AI في تفسير نتائج الفحص واقتراح حلول، لكنه لا يعتبر الفحص الآلي بديلًا عن الاختبار اليدوي باستخدام Keyboard وScreen Readers.",
            },
            {
              id: "ai-analysis-7",
              title: "Prioritize UX Problems",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتنظيم قائمة UX Issues وفق معايير مثل Severity وFrequency وUser Impact وBusiness Impact، واقتراح ترتيب أولي للأولويات. يراجع التقييمات مع نتائج الأبحاث والبيانات الفعلية، ولا يسمح للأداة باختراع أرقام أو تقديرات غير موجودة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted UX Design Production",
          description:
            "استخدام أدوات الذكاء الاصطناعي للمساعدة في تحويل نتائج البحث إلى Information Architecture وUser Flows وWireframes وPrototypes قابلة للمراجعة والاختبار.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Initial User Flow Ideas",
              url: "https://www.figma.com/figjam/",
              note: "يستخدم FigJam وأدواته المدعومة بالذكاء الاصطناعي للمساعدة في تنظيم الأفكار وتوليد مسارات أولية للمهام. يراجع نقاط البداية والقرارات والمسارات البديلة وحالات الخطأ، ثم يعتمد الـ User Flow النهائي بناءً على متطلبات المنتج.",
            },
            {
              id: "ai-production-2",
              title: "Generate Website Sitemap and Wireframes",
              url: "https://www.relume.io/",
              note: "يستخدم Relume لتحويل وصف المشروع إلى Sitemap ومقترحات أولية للصفحات وWireframes، خاصة في مشاريع المواقع الإلكترونية. يراجع ترتيب الصفحات والمحتوى والـ User Journey قبل نقل الهيكل المناسب إلى Figma.",
            },
            {
              id: "ai-production-3",
              title: "Generate Early UI Concepts",
              url: "https://uizard.io/",
              note: "يستخدم Uizard لإنشاء أفكار أولية لواجهات المستخدم من خلال وصف نصي أو مدخلات بصرية، بهدف استكشاف أكثر من اتجاه تصميمي بسرعة. يتعامل مع النتائج باعتبارها Concepts تحتاج إلى مراجعة وتطوير، وليست تصميمات نهائية جاهزة للتسليم.",
            },
            {
              id: "ai-production-4",
              title: "Explore AI-Powered Design Generation",
              url: "https://www.figma.com/ai/",
              note: "يستفيد من إمكانيات Figma AI المتاحة لتسريع بعض مهام التصميم وتنظيم المحتوى وتوليد أو تعديل عناصر العمل بحسب الخصائص المتاحة في حسابه. يراجع النتائج داخل ملف التصميم ويتأكد من اتساقها مع Components وStyles وDesign System الخاص بالمشروع.",
            },
            {
              id: "ai-production-5",
              title: "Create Interactive UX Prototypes",
              url: "https://www.figma.com/make/",
              note: "يستخدم Figma Make لتحويل وصف التجربة أو فكرة التصميم إلى Prototype تفاعلي يمكن استكشافه واختبار منطق التفاعل من خلاله. يراجع تدفق المهام وحالات الاستخدام المختلفة، ولا يعتبر النموذج المولد بديلًا تلقائيًا عن ملف التصميم المعتمد.",
            },
            {
              id: "ai-production-6",
              title: "Generate UX Copy and Microcopy",
              url: "https://www.anthropic.com/claude",
              note: "يستخدم Claude لاقتراح نصوص الواجهات مثل Button Labels وError Messages وEmpty States وOnboarding Instructions. يراجع وضوح النصوص ونبرتها واتساق المصطلحات مع المنتج، ويتأكد من أن الرسائل تشرح للمستخدم ما حدث وما الخطوة التالية.",
            },
            {
              id: "ai-production-7",
              title: "Prepare Developer Handoff Documentation",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في تحويل ملاحظات التصميم إلى Handoff Documentation توضح سلوك العناصر وحالات Loading وError وSuccess والـ Responsive Behavior. يراجع المواصفات مع ملف Figma والمطورين حتى لا تحتوي الوثائق على سلوك غير موجود في التصميم.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted UX Workflow Automation",
          description:
            "بناء Workflows تربط أدوات البحث والتصميم وإدارة المهام، لتقليل الأعمال اليدوية المتكررة وتسريع انتقال المعلومات بين UX Designer وباقي الفريق.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate UX Feedback Collection",
              url: "https://n8n.io/",
              note: "يبني Workflow باستخدام n8n لاستقبال User Feedback من النماذج أو البريد أو قنوات الدعم، ثم تنظيم كل ملاحظة في سجل يحتوي على مصدرها وتاريخها والصفحة أو الوظيفة المرتبطة بها. يمكن استخدام AI لتصنيف الملاحظات مبدئيًا مع الاحتفاظ بالنص الأصلي للمراجعة.",
            },
            {
              id: "ai-automation-2",
              title: "Classify and Route UX Feedback",
              url: "https://n8n.io/",
              note: "ينشئ Automation يصنف الملاحظات الواردة إلى فئات مثل Navigation وUsability وPerformance وAccessibility وContent، ثم يوجهها إلى الفريق المناسب أو يضيفها إلى Feedback Backlog. لا تتحول التصنيفات المقترحة إلى قرارات نهائية دون مراجعة بشرية.",
            },
            {
              id: "ai-automation-3",
              title: "Generate UX Research Summaries",
              url: "https://dovetail.com/",
              note: "ينظم مخرجات المقابلات والأبحاث في مساحة مركزية داخل Dovetail، ويستفيد من خصائص التحليل والتلخيص المتاحة لتقليل الوقت المطلوب لإعداد Research Summary. يحتفظ بروابط الملاحظات والمصادر الأصلية حتى يستطيع الفريق مراجعة الأدلة.",
            },
            {
              id: "ai-automation-4",
              title: "Create UX Issues from Research Findings",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط نتائج الأبحاث بأداة Jira من خلال Automation أو API، بحيث يتم إنشاء Draft Issues تحتوي على وصف المشكلة ودليلها وتأثيرها والصفحات المتأثرة. يراجع UX Designer صياغة كل Issue ويوافق عليها قبل إضافتها رسميًا إلى Backlog.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Design Review Checklists",
              url: "https://www.figma.com/developers/api",
              note: "يستفيد من Figma API مع أدوات Automation لفحص البيانات التي يمكن الوصول إليها من ملفات التصميم وتجهيز قائمة مراجعة أولية تشمل أسماء الصفحات والعناصر والـ Components والتوثيق. لا يفترض أن الـ API يستطيع فحص كل التفاصيل البصرية أو تعديل أي عنصر على Canvas دون وسيلة تكامل تدعم ذلك.",
            },
            {
              id: "ai-automation-6",
              title: "Prepare Weekly UX Reports",
              url: "https://n8n.io/",
              note: "يبني Workflow يجمع تحديثات UX Research وUsability Testing وFeedback Backlog ومؤشرات المنتج من المصادر المتصلة، ثم يستخدم AI لإعداد مسودة تقرير أسبوعي توضح المشكلات المفتوحة والتقدم والقرارات المطلوبة. يراجع الأرقام والاستنتاجات قبل مشاركة التقرير مع الإدارة.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered UX Prototyping and App Builders",
          description:
            "استخدام منصات AI لإنشاء نماذج تفاعلية وتجارب أولية قابلة للاختبار، بهدف التحقق من الأفكار وسيناريوهات الاستخدام قبل الانتقال إلى التطوير الكامل.",
          days: [
            {
              id: "ai-appbuilder-1",
              title: "Build Interactive Design Prototypes",
              url: "https://www.figma.com/make/",
              note: "يستخدم Figma Make لإنشاء تجربة تفاعلية من Prompt أو فكرة تصميم، ويختبر من خلالها ترتيب الخطوات والتنقل بين الشاشات وسلوك العناصر. يستخدم النموذج لاستكشاف الفكرة والتحقق منها، ثم يراجع التصميم النهائي داخل نظام التصميم المعتمد.",
            },
            {
              id: "ai-appbuilder-2",
              title: "Build Functional UI Prototypes",
              url: "https://v0.app/",
              note: "يستخدم v0 لإنشاء واجهات وتجارب Frontend أولية من وصف نصي، بهدف اختبار شكل الصفحة وتفاعل المستخدم مع المكونات. يراجع الناتج من ناحية Responsive Design وAccessibility واتساق المكونات قبل استخدامه في أي عرض أو اختبار.",
            },
            {
              id: "ai-appbuilder-3",
              title: "Create Product Prototypes from Prompts",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لإنشاء نموذج أولي تفاعلي لفكرة منتج أو User Journey من خلال وصف المتطلبات باللغة الطبيعية. يمكنه استخدام النموذج لاستكشاف سيناريوهات الاستخدام ومناقشتها مع Product Manager، مع مراجعة تدفق البيانات وسلوك الواجهة وعدم اعتبار النموذج منتجًا جاهزًا للإطلاق.",
            },
            {
              id: "ai-appbuilder-4",
              title: "Generate Website Experiences",
              url: "https://www.relume.io/",
              note: "يستخدم Relume لتوليد هيكل الموقع وصفحاته ومقترحات Wireframes، ثم يراجع Information Architecture وتسلسل المحتوى قبل نقل التصميم إلى أدوات التصميم أو التطوير.",
            },
            {
              id: "ai-appbuilder-5",
              title: "Build and Preview Website Experiences",
              url: "https://www.framer.com/ai/",
              note: "يستخدم Framer AI لتوليد مسودات مواقع وتجارب صفحات ويب من وصف نصي، ويختبر تنظيم المحتوى والـ Layout والتجاوب والتفاعل. يراجع تجربة الاستخدام على أحجام الشاشات المختلفة قبل اعتماد أي تصميم أو نشره.",
            },
            {
              id: "ai-appbuilder-6",
              title: "Validate Interactive Prototypes with Users",
              url: "https://maze.co/",
              note: "يرفع Prototype أو يربط تجربة التصميم بمنصة Maze لإعداد Usability Tests وقياس نجاح المهام ومراجعة أماكن التعثر. يستخدم النتائج لتعديل الـ User Flow والواجهات، بدل الاكتفاء برأي الفريق الداخلي.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI UX Designer Agent",
          description:
            "وكيل ذكاء اصطناعي يساعد UX Designer في تنفيذ Workflow متكامل يبدأ من متطلبات المنتج وبيانات المستخدمين، ثم يحلل المشكلات ويجهز مقترحات لتطوير التجربة ويوثق النتائج. يعمل ضمن صلاحيات محددة، ويحتاج إلى مراجعة المصمم قبل اعتماد القرارات أو تعديل الملفات.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Collect UX Requirements and Research Sources",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يستقبل الـ Agent وصف الميزة ومتطلبات المنتج وروابط Research Documents وUser Feedback من المصادر المسموح له بالوصول إليها. ينظم المعلومات ويحدد البيانات الناقصة، مع الاحتفاظ بمصدر كل معلومة حتى يستطيع المصمم التحقق منها.",
            },
            {
              id: "ai-agent-single-2",
              title: "Analyze User Research Evidence",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يحلل الـ Agent مقابلات المستخدمين ونتائج الاختبارات والملاحظات المتاحة، ويجمع الأدلة المتشابهة في Themes ويحدد المشكلات المتكررة. يميز بين Verified Findings وHypotheses ويفصل بين ما قاله المستخدم بالفعل وما استنتجه النموذج.",
            },
            {
              id: "ai-agent-single-3",
              title: "Generate UX Problem Statements",
              url: "https://www.anthropic.com/claude",
              note: "يحول الـ Agent نتائج البحث إلى Draft Problem Statements توضح المستخدم المتأثر والمشكلة والسياق والأثر المحتمل. يقترح أسئلة تحتاج إلى تحقق إضافي بدل اختراع احتياجات أو دوافع لم تظهر في البيانات.",
            },
            {
              id: "ai-agent-single-4",
              title: "Prepare User Journey and Flow Drafts",
              url: "https://www.figma.com/developers/api",
              note: "ينشئ الـ Agent مسودة User Journey وUser Flow بناءً على المتطلبات والـ Research Findings، ويوضح نقاط البداية والقرارات والمسارات البديلة وحالات الخطأ. يمكنه تجهيز البيانات أو استخدام تكامل مدعوم مع أدوات التصميم، لكن لا يفترض أن Figma API وحده ينفذ كل عمليات الرسم والتعديل على Canvas.",
            },
            {
              id: "ai-agent-single-5",
              title: "Generate Wireframe and Prototype Specifications",
              url: "https://www.figma.com/make/",
              note: "يجهز الـ Agent وصفًا تفصيليًا للشاشات والمكونات وحالات التفاعل، ثم يستخدم أداة Prototype متصلة عند توفرها لتوليد نموذج أولي قابل للمراجعة. يتأكد UX Designer من صحة المحتوى والتسلسل وسلوك العناصر قبل عرض النموذج على المستخدمين.",
            },
            {
              id: "ai-agent-single-6",
              title: "Check Design Consistency",
              url: "https://www.figma.com/developers/api",
              note: "يراجع الـ Agent البيانات المتاحة من ملفات التصميم والـ Design System، ويقارن أسماء المكونات والـ Tokens والمواصفات الموثقة، ثم يخرج قائمة بالملاحظات المحتملة. لا يعتمد على الفحص الآلي وحده للحكم على جودة التجربة أو التناسق البصري.",
            },
            {
              id: "ai-agent-single-7",
              title: "Create UX Tasks and Documentation",
              url: "https://www.atlassian.com/software/jira",
              note: "بعد موافقة المصمم، يحول الـ Agent المشكلات والتوصيات المعتمدة إلى Draft Tasks داخل Jira، ويضيف وصف المشكلة والأدلة والسيناريوهات ومعايير القبول. يترك إنشاء المهام النهائية أو تغيير حالة المشروع خاضعًا لصلاحيات وموافقة الفريق.",
            },
            {
              id: "ai-agent-single-8",
              title: "Prepare UX Review and Progress Report",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يجمع الـ Agent مخرجات البحث والتحليل والتصميم والمهام المرتبطة بها، ثم ينشئ تقريرًا يوضح ما تم إنجازه والمشكلات المفتوحة والقرارات التي تحتاج إلى اعتماد. يرفق مصادر المعلومات ويعرض أي تعارض أو نقص في البيانات بدل إخفائه.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent UX Design System",
          description:
            "نظام يضم مجموعة AI Agents متخصصة تعمل معًا على مراحل UX المختلفة. كل Agent لديه مسؤولية واضحة ومصادر محددة، بينما يتولى Supervisor Agent التنسيق والتحقق من جودة المخرجات، ويظل UX Designer صاحب القرار النهائي.",
          agents: {
            researchAgent: {
              title: "UX Research Agent",
              description:
                "مسؤول عن جمع وتنظيم أدلة البحث وتجهيز مواد المقابلات وتحليل ملاحظات المستخدمين ودراسة المنافسين، مع ربط كل نتيجة بمصدرها الأصلي.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Collect User Research Data",
                  url: "https://dovetail.com/",
                  note: "يجمع الـ Research Agent المقابلات والملاحظات ونتائج الاستبيانات المتاحة في المصادر المتصلة، وينظمها حسب المشروع والميزة ونوع المستخدم. لا يصل إلى بيانات خاصة أو أنظمة خارج الصلاحيات الممنوحة له.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Prepare Interview and Testing Guides",
                  url: "https://chatgpt.com/",
                  note: "ينشئ مسودات Interview Guides وUsability Testing Scenarios بناءً على Research Goals وProduct Requirements، ويقترح أسئلة محايدة تساعد على اكتشاف احتياجات المستخدمين دون توجيههم.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Research Competitor Experiences",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات ومصادر عن تجارب المنافسين في الوظائف المرتبطة بالمشروع، مثل التسجيل والبحث والشراء، وينظم المقارنة في تقرير يوضح مصدر كل ملاحظة وتاريخها.",
                },
                {
                  id: "ai-agent-research-4",
                  title: "Deliver Evidence-Based Research Findings",
                  url: "https://dovetail.com/",
                  note: "يقدم ملخصًا للأدلة والموضوعات المتكررة والاقتباسات المرتبطة بها، ويفصل النتائج المؤكدة عن الفرضيات والأسئلة التي تحتاج إلى بحث إضافي قبل إرسالها إلى Analysis Agent.",
                },
              ],
            },

            analysisAgent: {
              title: "UX Analysis Agent",
              description:
                "مسؤول عن تحليل نتائج البحث والبيانات السلوكية واكتشاف نقاط الاحتكاك وتقييم مشكلات الاستخدام وإعداد توصيات قابلة للمراجعة.",
              days: [
                {
                  id: "ai-agent-analysis-1",
                  title: "Synthesize Research Themes",
                  url: "https://dovetail.com/",
                  note: "يستقبل نتائج Research Agent ويجمع الملاحظات المتشابهة في Themes، ويربط كل Theme بالأدلة والاقتباسات التي تدعمه. يكتشف التعارضات بين آراء المستخدمين بدل دمجها في استنتاج واحد غير دقيق.",
                },
                {
                  id: "ai-agent-analysis-2",
                  title: "Identify User Journey Friction",
                  url: "https://maze.co/",
                  note: "يراجع نتائج Usability Testing وبيانات نجاح المهام لتحديد المراحل التي يواجه فيها المستخدمون صعوبة، ويقترح نقاط الاحتكاك التي تحتاج إلى مراجعة من UX Designer.",
                },
                {
                  id: "ai-agent-analysis-3",
                  title: "Connect UX Findings with Product Analytics",
                  url: "https://amplitude.com/",
                  note: "يقارن نتائج البحث النوعي مع مؤشرات الاستخدام المتاحة، مثل Funnel Drop-off وTask Completion وRetention، بهدف فهم العلاقة بين مشكلات التجربة وسلوك المستخدم الفعلي.",
                },
                {
                  id: "ai-agent-analysis-4",
                  title: "Prioritize UX Improvement Opportunities",
                  url: "https://chatgpt.com/",
                  note: "يرتب فرص التحسين في قائمة أولويات أولية وفق شدة المشكلة وتكرارها وتأثيرها على المستخدم وأهداف المنتج، مع توضيح الأدلة الناقصة وأسباب كل توصية حتى يراجعها المصمم.",
                },
              ],
            },

            executionAgent: {
              title: "UX Design Execution Agent",
              description:
                "مسؤول عن تحويل التوصيات المعتمدة إلى مخرجات تصميمية أولية، مثل User Flows وInformation Architecture وWireframe Specifications وPrototype Tasks وDeveloper Handoff Documentation.",
              days: [
                {
                  id: "ai-agent-execution-1",
                  title: "Generate User Flow Drafts",
                  url: "https://www.figma.com/figjam/",
                  note: "يستقبل المشكلات والتوصيات من Analysis Agent ويجهز مسودات User Flows توضح خطوات المستخدم والقرارات والمسارات البديلة وحالات الخطأ، ثم يعرضها على UX Designer للمراجعة.",
                },
                {
                  id: "ai-agent-execution-2",
                  title: "Prepare Information Architecture",
                  url: "https://www.figma.com/figjam/",
                  note: "يقترح تنظيم الصفحات والأقسام والتنقل بناءً على مهام المستخدم ومتطلبات المنتج، ويجهز Sitemap أو Content Hierarchy أولية يمكن للفريق تعديلها واعتمادها.",
                },
                {
                  id: "ai-agent-execution-3",
                  title: "Create Wireframe Specifications",
                  url: "https://www.relume.io/",
                  note: "يحول الـ User Flows المعتمدة إلى مواصفات للشاشات ومحتوياتها والعناصر الأساسية وحالات الاستخدام، ويمكنه استخدام أدوات Wireframing متصلة لإنتاج مسودات أولية يراجعها المصمم.",
                },
                {
                  id: "ai-agent-execution-4",
                  title: "Prepare Interactive Prototype",
                  url: "https://www.figma.com/make/",
                  note: "يجهز وصف التفاعلات والانتقالات بين الشاشات ويستخدم أداة Prototype متاحة لإنشاء نموذج تفاعلي أولي. يتحقق المصمم من صحة السيناريوهات وسلوك الواجهة قبل استخدامه في اختبار المستخدمين.",
                },
                {
                  id: "ai-agent-execution-5",
                  title: "Generate Developer Handoff Tasks",
                  url: "https://www.atlassian.com/software/jira",
                  note: "ينشئ مسودات مهام للمطورين تشمل وصف الشاشة وسلوك المكونات والحالات المختلفة والـ Acceptance Criteria والروابط إلى التصميم المعتمد، ثم يطلب موافقة UX Designer قبل إرسالها للفريق.",
                },
              ],
            },

            supervisorAgent: {
              title: "UX Supervisor Agent",
              description:
                "المسؤول عن تنسيق عمل الوكلاء ومراجعة ترابط المخرجات وجودة الأدلة والالتزام بمتطلبات المنتج والـ Design System وAccessibility، مع منع اعتماد نتائج غير موثقة.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Coordinate UX Research and Analysis Agents",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "ينظم انتقال العمل بين Research Agent وAnalysis Agent، ويتأكد من اكتمال مصادر البحث قبل بدء التحليل، ومن أن كل Finding مرتبط بمصدر يمكن الرجوع إليه.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Validate Research Evidence and Conclusions",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يراجع العلاقة بين الأدلة والاستنتاجات، ويكشف النتائج التي لا يدعمها البحث أو التي تعتمد على افتراضات غير مثبتة. يطلب استكمال البيانات عند وجود نقص بدل تمرير استنتاج غير موثوق إلى مرحلة التصميم.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Review Design System Consistency",
                  url: "https://www.figma.com/developers/api",
                  note: "يتحقق من مدى توافق مخرجات التصميم مع المعلومات المتاحة عن Components وDesign Tokens وقواعد الاستخدام، ويجهز قائمة بالمخالفات المحتملة للمراجعة البشرية.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Check Accessibility and Inclusive UX",
                  url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
                  note: "يراجع متطلبات Accessibility المرتبطة بالتصميم، مثل Keyboard Navigation وColor Contrast وLabels وFocus States، ويطلب فحصًا متخصصًا عند وجود متطلبات لا يمكن التأكد منها آليًا.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Review Multi-Agent Deliverables",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "يقارن مخرجات الوكلاء ويتأكد من عدم وجود تعارض بين Research Findings وUser Flows وWireframes وHandoff Specifications، ويجهز قائمة بالمشكلات التي تحتاج إلى قرار من UX Designer.",
                },
                {
                  id: "ai-agent-supervisor-6",
                  title: "Request Human Approval Before Execution",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يوقف أي خطوة مؤثرة مثل تعديل ملف تصميم معتمد أو إنشاء مهام رسمية أو نشر تغييرات، حتى يراجع UX Designer المخرجات ويوافق عليها. يحتفظ بسجل للقرارات والتعديلات التي تمت الموافقة عليها.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص UX Designer
     * ----------------------------------------------------- */

    skills: [
      "User-Centered Design (UCD)",
      "Design Thinking",
      "UX Research",
      "Qualitative Research",
      "Quantitative Research",
      "User Interviews",
      "User Surveys",
      "Contextual Inquiry",
      "Competitive Analysis",
      "User Personas",
      "Empathy Mapping",
      "Jobs To Be Done (JTBD)",
      "Problem Definition",
      "How Might We (HMW)",
      "Affinity Mapping",
      "User Journey Mapping",
      "Customer Journey Mapping",
      "Service Blueprinting",
      "Information Architecture (IA)",
      "Card Sorting",
      "Tree Testing",
      "Sitemap Creation",
      "User Flows",
      "Task Flows",
      "Wireframing",
      "Low-Fidelity Prototyping",
      "Mid-Fidelity Prototyping",
      "High-Fidelity Prototyping",
      "Interactive Prototyping",
      "Usability Testing",
      "Moderated Testing",
      "Unmoderated Testing",
      "Heuristic Evaluation",
      "Cognitive Walkthrough",
      "First Click Testing",
      "A/B Testing Fundamentals",
      "Research Planning",
      "Research Synthesis",
      "Research Documentation",
      "Usability Metrics",
      "Task Success Rate Analysis",
      "Time on Task Analysis",
      "Error Rate Analysis",
      "Conversion Funnel Analysis",
      "Behavioral Analytics",
      "User Feedback Analysis",
      "Accessibility (WCAG)",
      "Inclusive Design",
      "Mobile UX Design",
      "Responsive UX Design",
      "Web Application UX",
      "Mobile Application UX",
      "E-commerce UX",
      "Dashboard UX",
      "SaaS Product UX",
      "Onboarding Experience Design",
      "Checkout Experience Optimization",
      "Navigation Design",
      "Interaction Design",
      "Microinteractions",
      "UX Writing Fundamentals",
      "Content Design Fundamentals",
      "Localization",
      "RTL Experience Design",
      "Cross-Cultural UX",
      "Figma",
      "FigJam",
      "Miro",
      "Maze",
      "Useberry",
      "Dovetail",
      "Optimal Workshop",
      "Lookback",
      "UserTesting",
      "Hotjar",
      "Microsoft Clarity",
      "Google Analytics 4",
      "Notion",
      "Whimsical",
      "Design Handoff",
      "Developer Collaboration",
      "Product Manager Collaboration",
      "Stakeholder Management",
      "Design Critique",
      "Problem-Solving",
      "Critical Thinking",
      "Analytical Thinking",
      "Communication",
      "Presentation Skills",
      "Facilitation",
      "Time Management",
      "Prioritization",
      "Design Documentation",
      "Evidence-Based Decision Making",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص UX Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المنتج والتصميم / تصميم تجربة المستخدم",
      level: "المستوى الوظيفي",
      title: "UX Designer",
      arabicTitle: "مصمم تجربة المستخدم",
      intro:
        "مسؤول عن فهم احتياجات المستخدمين ومشكلاتهم وتصميم تجارب رقمية تجعل الوصول إلى الأهداف أسهل وأكثر وضوحًا وفاعلية، اعتمادًا على البحث والتحليل والاختبار.",

      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ماذا يفعل UX Designer؟",
      roleSummaryText:
        "يبحث في سلوك المستخدمين واحتياجاتهم، ويحدد مشكلات الاستخدام، وينظم المعلومات ومسارات التفاعل، ثم يصمم ويختبر الحلول قبل تنفيذها. هدفه التأكد من أن المنتج مفهوم وسهل الاستخدام ويحقق احتياجات المستخدم وأهداف العمل.",

      focus: "المسؤوليات الأساسية",
      focusItems: [
        "إجراء User Research لفهم المستخدمين واحتياجاتهم وسلوكياتهم.",
        "تحليل المشكلات وتحويلها إلى فرص وحلول تصميمية.",
        "إنشاء User Personas وUser Journeys وUser Flows.",
        "تنظيم المحتوى والتنقل باستخدام Information Architecture.",
        "إعداد Wireframes وInteractive Prototypes.",
        "تنفيذ Usability Testing وتقييم سهولة الاستخدام.",
        "تحليل الملاحظات والبيانات وتحديد فرص تحسين التجربة.",
        "التعاون مع Product Managers وUI Designers والمطورين.",
        "مراجعة Accessibility والتجارب متعددة اللغات وRTL.",
        "متابعة التجربة بعد الإطلاق واقتراح التحسينات.",
      ],

      organize: "الفرق بين UX Designer وUI Designer",
      organizeText:
        "يركز UX Designer على منطق التجربة واحتياجات المستخدم ورحلة الاستخدام وسهولة تنفيذ المهام، بينما يركز UI Designer على الشكل البصري للواجهة والألوان والخطوط والمكونات والحالات التفاعلية. الدوران متكاملان وقد يجمع شخص واحد بينهما في بعض الشركات.",

      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "مصادر تساعدك على متابعة المجال وتطوير مهارات البحث والتفكير التصميمي واختبار تجربة المستخدم.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم عمل UX Designer",
      dayIntro:
        "تعرّف على طبيعة المهام والمسؤوليات اليومية حسب مستوى الخبرة داخل فريق المنتج والتصميم.",
      junior: "Junior UX Designer",
      senior: "Senior UX Designer",
      noDaysJunior: "لا توجد مهام مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام مضافة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",

      profileNote:
        "هذا الملف يوضح المهارات والمصادر والتدريبات والمسؤوليات المرتبطة بتخصص UX Designer.",
      tabList: "أقسام الملف الوظيفي",
      savingNote:
        "المحتوى التعليمي يساعدك على فهم التخصص والتدرب عليه، لكنه لا يغني عن تنفيذ مشاريع واختبارات مع مستخدمين حقيقيين.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Product & Design / User Experience Design",
      level: "Career Level",
      title: "UX Designer",
      arabicTitle: "User Experience Designer",
      intro:
        "Responsible for understanding users' needs and problems and designing digital experiences that make tasks easier, clearer, and more effective through research, analysis, and testing.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "What does a UX Designer do?",
      roleSummaryText:
        "Researches user behavior and needs, identifies usability problems, organizes information and interaction flows, then designs and tests solutions before implementation. The goal is to make products understandable, easy to use, and aligned with both user needs and business objectives.",

      focus: "Core Responsibilities",
      focusItems: [
        "Conduct User Research to understand users, needs, and behaviors.",
        "Analyze problems and translate them into design opportunities and solutions.",
        "Create User Personas, User Journeys, and User Flows.",
        "Organize content and navigation through Information Architecture.",
        "Develop Wireframes and Interactive Prototypes.",
        "Conduct Usability Testing and evaluate ease of use.",
        "Analyze feedback and data to identify experience improvements.",
        "Collaborate with Product Managers, UI Designers, and developers.",
        "Review Accessibility and multilingual and RTL experiences.",
        "Evaluate post-launch experiences and recommend improvements.",
      ],

      organize: "UX Designer vs. UI Designer",
      organizeText:
        "A UX Designer focuses on experience logic, user needs, user journeys, and task usability. A UI Designer focuses on the visual interface, including colors, typography, components, and interaction states. The roles complement each other, and some companies combine them into one position.",

      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Resources to help you follow the field and develop your research, design thinking, and usability testing skills.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day as a UX Designer",
      dayIntro:
        "Explore the daily tasks and responsibilities at different experience levels within a product and design team.",
      junior: "Junior UX Designer",
      senior: "Senior UX Designer",
      noDaysJunior: "No tasks have been added for the Junior level yet.",
      noDaysSenior: "No tasks have been added for the Senior level yet.",
      dayNumber: "Task",

      profileNote:
        "This profile covers the skills, resources, exercises, and responsibilities associated with the UX Designer role.",
      tabList: "Role Profile Sections",
      savingNote:
        "Learning resources help you understand and practice the role, but they do not replace working on real projects and testing with actual users.",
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
      "[UX Designer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-ux-designer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[UX Designer] Failed to register profile.");
    return;
  }

  console.info("[UX Designer] Profile registered successfully.");
})();
