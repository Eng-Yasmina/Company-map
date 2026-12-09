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

    tools: [
      {
        id: "tool-1",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "تصميم واجهات وتجارب المستخدم، إنشاء Wireframes وInteractive Prototypes والتعاون مع فريق التصميم والتطوير.",
      },
      {
        id: "tool-2",
        title: "FigJam",
        url: "https://www.figma.com/figjam/",
        note: "تنظيم جلسات اكتشاف المشكلة وBrainstorming وUser Journey Mapping وAffinity Mapping وورش العمل.",
      },
      {
        id: "tool-3",
        title: "Miro",
        url: "https://miro.com/",
        note: "إنشاء User Journey Maps وService Blueprints وCustomer Experience Maps وتنظيم جلسات Design Thinking.",
      },
      {
        id: "tool-4",
        title: "Maze",
        url: "https://maze.co/",
        note: "اختبار النماذج الأولية مع المستخدمين، تنفيذ Usability Tests وجمع الملاحظات وتحليل سلوك المشاركين.",
      },
      {
        id: "tool-5",
        title: "Useberry",
        url: "https://www.useberry.com/",
        note: "اختبار Figma Prototypes وقياس نجاح المهام واكتشاف مشكلات التنقل وسهولة الاستخدام.",
      },
      {
        id: "tool-6",
        title: "Optimal Workshop",
        url: "https://www.optimalworkshop.com/",
        note: "أدوات Information Architecture مثل Card Sorting وTree Testing لفهم كيفية تنظيم المحتوى والتنقل.",
      },
      {
        id: "tool-7",
        title: "Dovetail",
        url: "https://dovetail.com/",
        note: "تجميع وتحليل مقابلات المستخدمين وملاحظات البحث واستخراج الأنماط والرؤى من البيانات النوعية.",
      },
      {
        id: "tool-8",
        title: "Hotjar",
        url: "https://www.hotjar.com/",
        note: "فهم سلوك المستخدم على المواقع من خلال Heatmaps وRecordings وFeedback وتحليل نقاط التعثر.",
      },
      {
        id: "tool-9",
        title: "Microsoft Clarity",
        url: "https://clarity.microsoft.com/",
        note: "تحليل تسجيلات الجلسات وHeatmaps واكتشاف مشكلات الاستخدام والتفاعل داخل صفحات الموقع.",
      },
      {
        id: "tool-10",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل رحلة المستخدم والأحداث والتحويلات ومصادر الزيارات لفهم أداء التجربة الرقمية.",
      },
      {
        id: "tool-11",
        title: "Lookback",
        url: "https://www.lookback.com/",
        note: "إجراء مقابلات واختبارات استخدام مباشرة أو عن بُعد ومراقبة تفاعل المستخدمين مع المنتج.",
      },
      {
        id: "tool-12",
        title: "UserTesting",
        url: "https://www.usertesting.com/",
        note: "الحصول على ملاحظات حقيقية من مستخدمين أثناء تنفيذهم لمهام محددة داخل المنتجات الرقمية.",
      },
      {
        id: "tool-13",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "توثيق نتائج UX Research وUser Personas وResearch Findings وDesign Decisions وتنظيم ملفات المشروع.",
      },
      {
        id: "tool-14",
        title: "Whimsical",
        url: "https://whimsical.com/",
        note: "رسم User Flows وSitemaps وWireframes وFlowcharts لتوضيح بنية المنتج ومسارات المستخدم.",
      },
      {
        id: "tool-15",
        title: "Stark",
        url: "https://www.getstark.co/",
        note: "فحص إمكانية الوصول داخل التصميمات واختبار تباين الألوان ومراجعة بعض متطلبات Accessibility.",
      },
      {
        id: "tool-16",
        title: "Lyssna",
        url: "https://www.lyssna.com/",
        note: "تنفيذ اختبارات Preference Testing وFirst Click Testing وFive Second Testing لجمع بيانات عن قرارات المستخدمين.",
      },
    ],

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
          note: "يبدأ يومه بمراجعة الـ Product Requirements والـ User Stories مع Product Manager أو UX Lead، لفهم المشكلة التي يحاول الفريق حلها والمستخدم المستهدف والمهام المطلوبة.",
        },
        {
          id: "junior-day-2",
          title: "Analyze Existing User Flows",
          note: "يراجع مسارات الاستخدام الحالية داخل الموقع أو التطبيق، ويتتبع الخطوات التي ينفذها المستخدم للوصول إلى هدفه، ويسجل نقاط التعقيد والأسئلة التي تحتاج إلى بحث.",
        },
        {
          id: "junior-day-3",
          title: "Prepare User Research Materials",
          note: "يساعد في إعداد أسئلة مقابلات المستخدمين وسيناريوهات الاختبار ونماذج الموافقة، ويتأكد من أن الأسئلة محايدة ولا توجه المشاركين إلى إجابات محددة.",
        },
        {
          id: "junior-day-4",
          title: "Conduct User Interviews",
          note: "يشارك في مقابلات المستخدمين أو يدير مقابلات بسيطة تحت إشراف مصمم أكثر خبرة. يستمع إلى تجارب المستخدمين ويسجل الملاحظات والسلوكيات والاحتياجات المتكررة.",
        },
        {
          id: "junior-day-5",
          title: "Organize Research Findings",
          note: "ينظم ملاحظات المقابلات في مجموعات باستخدام Affinity Mapping، ويستخرج الأنماط المتكررة والأسئلة المفتوحة، ثم يعرض النتائج على UX Lead لمراجعتها.",
        },
        {
          id: "junior-day-6",
          title: "Review Competitor Experiences",
          note: "يفحص تجارب المنافسين في وظائف محددة مثل التسجيل والبحث والحجز والدفع، ويوثق الاختلافات والأنماط الجيدة ومشكلات الاستخدام التي يمكن للفريق الاستفادة منها.",
        },
        {
          id: "junior-day-7",
          title: "Create User Personas",
          note: "يساعد في إعداد User Personas اعتمادًا على نتائج البحث الفعلية، ويوثق الأهداف والاحتياجات والسلوكيات والإحباطات دون اختراع خصائص غير مدعومة بالأدلة.",
        },
        {
          id: "junior-day-8",
          title: "Map User Journeys",
          note: "يرسم User Journey Map لمهمة أو خدمة محددة، موضحًا مراحل التجربة ونقاط التفاعل ومشاعر المستخدم والمشكلات والفرص التي تحتاج إلى تحسين.",
        },
        {
          id: "junior-day-9",
          title: "Prepare Information Architecture",
          note: "يساعد في تنظيم صفحات المنتج وأقسامه وإنشاء Sitemap أو Content Hierarchy، ويراجع أسماء الأقسام والتصنيفات مع الفريق لضمان سهولة فهمها.",
        },
        {
          id: "junior-day-10",
          title: "Create User Flows",
          note: "يرسم User Flows للمهام التي يعمل عليها الفريق، ويوضح نقاط البداية والقرارات والمسارات البديلة وحالات الخطأ، ثم يراجعها مع UX Lead وProduct Manager.",
        },
        {
          id: "junior-day-11",
          title: "Build Low-Fidelity Wireframes",
          note: "ينشئ Wireframes للشاشات المطلوبة باستخدام Figma، مع التركيز على ترتيب المحتوى وتسلسل الإجراءات ومواقع العناصر الأساسية قبل الانتقال إلى التفاصيل البصرية.",
        },
        {
          id: "junior-day-12",
          title: "Develop Interactive Prototypes",
          note: "يربط الشاشات داخل Figma لتكوين Prototype قابل للتجربة، ويتأكد من أن المسارات الأساسية والأزرار والتنقل تعكس السيناريو المطلوب.",
        },
        {
          id: "junior-day-13",
          title: "Assist in Usability Testing",
          note: "يساعد في تجهيز جلسات Usability Testing ومراقبة المشاركين وتسجيل أماكن التردد والأخطاء، ثم ينظم النتائج ويرفع المشكلات إلى UX Lead.",
        },
        {
          id: "junior-day-14",
          title: "Document and Present Design Decisions",
          note: "يوثق نتائج المهام التي أنجزها والتعديلات التي اقترحها وأسباب قراراته التصميمية، ويعرض عمله في Design Review ويستقبل الملاحظات من الفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Align UX Strategy with Product Goals",
          note: "يبدأ اليوم بمراجعة أهداف المنتج مع Product Manager وProduct Lead، ويحدد المشكلات التي تستحق التركيز من منظور المستخدم وتأثيرها على نتائج العمل.",
        },
        {
          id: "senior-day-2",
          title: "Define Research Strategy",
          note: "يحدد أسئلة البحث والمنهجية المناسبة، ويقرر متى يحتاج الفريق إلى Interviews أو Surveys أو Usability Testing أو Behavioral Analytics، مع مراعاة الوقت والموارد.",
        },
        {
          id: "senior-day-3",
          title: "Lead Discovery Workshops",
          note: "يدير جلسات Discovery مع أصحاب المصلحة والمطورين وفريق المنتج لفهم المشكلة وتوحيد الرؤية واستكشاف الفرضيات والفرص قبل اعتماد الحل.",
        },
        {
          id: "senior-day-4",
          title: "Analyze Complex Research Findings",
          note: "يراجع نتائج الأبحاث الكمية والنوعية، ويقارن بين احتياجات شرائح المستخدمين، ويفصل بين الملاحظات الفردية والأنماط المتكررة التي يمكن الاعتماد عليها في اتخاذ القرارات.",
        },
        {
          id: "senior-day-5",
          title: "Prioritize UX Problems",
          note: "يرتب مشكلات تجربة المستخدم حسب شدتها وتكرارها وتأثيرها على أهداف المنتج وعدد المستخدمين المتأثرين، ثم يتفق مع فريق المنتج على أولويات المعالجة.",
        },
        {
          id: "senior-day-6",
          title: "Define Experience Architecture",
          note: "يشرف على Information Architecture وNavigation Model وUser Flows للمنتج، ويتأكد من أن الهيكل يدعم المهام الأساسية ويتوسع مع نمو المنتج.",
        },
        {
          id: "senior-day-7",
          title: "Review Critical User Journeys",
          note: "يراجع الرحلات الأساسية مثل Onboarding والبحث والشراء وإدارة الحساب، ويحدد نقاط الاحتكاك التي قد تؤثر على إتمام المهام أو ثقة المستخدم.",
        },
        {
          id: "senior-day-8",
          title: "Lead Concept Validation",
          note: "يختبر مفاهيم الحلول قبل الاستثمار في تطويرها، ويحدد نوع Prototype المناسب وأسئلة التحقق ومعايير نجاح الاختبار، ثم يقرر ما إذا كان الحل يحتاج إلى تعديل أو بحث إضافي.",
        },
        {
          id: "senior-day-9",
          title: "Facilitate Usability Testing",
          note: "يدير اختبارات استخدام للوظائف الحساسة أو المعقدة، ويراجع جودة السيناريوهات وطريقة إدارة الجلسات، ويحلل النتائج لتحديد المشكلات ذات الأولوية.",
        },
        {
          id: "senior-day-10",
          title: "Connect UX Insights to Product Metrics",
          note: "يتعاون مع Product Analyst لمراجعة مؤشرات مثل Task Success Rate وTime on Task وConversion Rate وRetention، ويربط التغيرات في الأرقام بالأبحاث والسلوك الفعلي.",
        },
        {
          id: "senior-day-11",
          title: "Resolve Cross-Functional Design Conflicts",
          note: "يتعامل مع اختلاف وجهات النظر بين Product وEngineering وBusiness، ويوضح أثر كل قرار على المستخدم والتكلفة التقنية وأهداف العمل، ويساعد الفريق على الوصول إلى حل متوازن.",
        },
        {
          id: "senior-day-12",
          title: "Review Accessibility and Inclusivity",
          note: "يراجع التجارب المهمة من منظور Accessibility وInclusive Design، ويتأكد من معالجة الحواجز التي تمنع فئات مختلفة من استخدام المنتج بفاعلية.",
        },
        {
          id: "senior-day-13",
          title: "Oversee RTL and Localization Experience",
          note: "يشرف على تجربة اللغات المختلفة، خاصة العربية، ويراجع اتجاه الواجهات والمحتوى المختلط والتنقل والمصطلحات والتجربة الثقافية للمستخدمين في الأسواق المستهدفة.",
        },
        {
          id: "senior-day-14",
          title: "Conduct Design Critiques",
          note: "يقود Design Reviews لمراجعة الحلول التي يقدمها أعضاء الفريق، ويقدم ملاحظات مبنية على احتياجات المستخدم والأدلة ومبادئ الاستخدام، وليس على التفضيلات الشخصية.",
        },
        {
          id: "senior-day-15",
          title: "Mentor Junior UX Designers",
          note: "يراجع أعمال المصممين الأقل خبرة، ويساعدهم على تطوير مهارات البحث والتحليل والتفكير التصميمي، ويشرح كيفية الدفاع عن القرارات بالأدلة.",
        },
        {
          id: "senior-day-16",
          title: "Collaborate with Engineering on Implementation",
          note: "يجتمع مع المطورين لمراجعة السيناريوهات والحالات الاستثنائية والقيود التقنية، ويتأكد من أن التنفيذ يحافظ على منطق التجربة ولا يخلق مشكلات استخدام جديدة.",
        },
        {
          id: "senior-day-17",
          title: "Evaluate Released Experiences",
          note: "يراجع تجربة المستخدم بعد الإطلاق من خلال Feedback وAnalytics وSupport Tickets والاختبارات، ويحدد الفجوة بين التجربة المصممة والتجربة الفعلية.",
        },
        {
          id: "senior-day-18",
          title: "Present UX Recommendations to Leadership",
          note: "يعرض على الإدارة نتائج الأبحاث والمشكلات ذات التأثير المرتفع والفرص المقترحة، ويوضح الأدلة والأثر المتوقع والموارد والمخاطر اللازمة لتنفيذ التحسينات.",
        },
      ],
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
