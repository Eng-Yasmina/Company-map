(() => {
  "use strict";

  /* =========================================================
   * 1. UX RESEARCH DATA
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
          title: "Nielsen Norman Group",
          url: "https://www.youtube.com/@NNgroup",
          note: "شروحات متخصصة في UX Research وUsability Testing وUser Interviews وطرق تقييم تجربة المستخدم.",
        },
        {
          id: "youtube-2",
          title: "Maze",
          url: "https://www.youtube.com/@maze",
          note: "محتوى عملي عن User Research وResearch Operations واختبار النماذج الأولية وتحليل نتائج الأبحاث.",
        },
        {
          id: "youtube-3",
          title: "Google UX",
          url: "https://www.youtube.com/@Google",
          note: "محتوى متعلق بتصميم المنتجات وتجربة المستخدم، ويمكن الاستفادة منه لفهم منهجيات البحث والتصميم.",
        },
        {
          id: "youtube-4",
          title: "Interaction Design Foundation",
          url: "https://www.youtube.com/@InteractionDesignFoundation",
          note: "محاضرات ومناقشات حول UX Research وHuman-Centered Design ومناهج فهم المستخدم.",
        },
        {
          id: "youtube-5",
          title: "UXtweak",
          url: "https://www.youtube.com/@UXtweak",
          note: "شروحات عن Tree Testing وCard Sorting وUsability Testing وأدوات أبحاث تجربة المستخدم.",
        },
      ],
      facebook: [],
      instagram: [
        {
          id: "instagram-1",
          title: "Nielsen Norman Group",
          url: "https://www.instagram.com/nngroup/",
          note: "محتوى مرئي ومختصر عن مبادئ UX Research وأخطاء البحث الشائعة وتحسين قابلية الاستخدام.",
        },
      ],
      tiktok: [],
      communities: [
        {
          id: "community-1",
          title: "UX Stack Exchange",
          url: "https://ux.stackexchange.com/",
          note: "مجتمع لمناقشة تحديات البحث وتجربة المستخدم ومراجعة المنهجيات والقرارات البحثية.",
        },
        {
          id: "community-2",
          title: "ResearchOps Community",
          url: "https://researchops.community/",
          note: "مجتمع متخصص في تنظيم عمليات أبحاث المستخدمين وإدارة المشاركين والبيانات وفرق البحث.",
        },
        {
          id: "community-3",
          title: "Mixed Methods",
          url: "https://www.mixedmethods.org/",
          note: "مجتمع ومصدر للتعلم حول الجمع بين البحث النوعي والكمي في فهم المستخدمين.",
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
        title: "Nielsen Norman Group – UX Research",
        url: "https://www.nngroup.com/topic/ux-research/",
        note: "مرجع أساسي لمناهج UX Research، المقابلات، الاستبيانات، Usability Testing، وتحليل سلوك المستخدم.",
      },
      {
        id: "knowledge-2",
        title: "Interaction Design Foundation – User Research",
        url: "https://www.interaction-design.org/",
        note: "تعلم أساسيات User Research وHuman-Centered Design وطرق فهم احتياجات المستخدمين.",
      },
      {
        id: "knowledge-3",
        title: "Google UX Design Certificate",
        url: "https://grow.google/certificates/ux-design/",
        note: "مسار تعليمي يغطي إجراء المقابلات، بناء Personas، إنشاء User Stories، واختبار التصميمات.",
      },
      {
        id: "knowledge-4",
        title: "18F Methods",
        url: "https://methods.18f.gov/",
        note: "دليل عملي لمناهج البحث والتصميم، وكيفية اختيار الطريقة المناسبة حسب المشكلة والمرحلة.",
      },
      {
        id: "knowledge-5",
        title: "Gov.uk Service Manual – User Research",
        url: "https://www.gov.uk/service-manual/user-research",
        note: "إرشادات عملية لإجراء أبحاث المستخدمين وتخطيط الجلسات والتعامل مع المشاركين وتحليل النتائج.",
      },
      {
        id: "knowledge-6",
        title: "MeasuringU",
        url: "https://measuringu.com/",
        note: "مصدر متخصص في قياس تجربة المستخدم، وتحليل نتائج Usability Testing، والمقاييس الكمية.",
      },
      {
        id: "knowledge-7",
        title: "Baymard Institute",
        url: "https://baymard.com/",
        note: "أبحاث ودراسات متخصصة في Ecommerce UX وسلوك المتسوقين وتحسين تجارب الشراء.",
      },
      {
        id: "knowledge-8",
        title: "W3C – Web Accessibility Initiative",
        url: "https://www.w3.org/WAI/",
        note: "تعلم Accessibility ومعايير WCAG وكيفية تقييم إمكانية استخدام المنتجات الرقمية لمختلف المستخدمين.",
      },
      {
        id: "knowledge-9",
        title: "The Design of Everyday Things",
        url: "https://jnd.org/the-design-of-everyday-things-revised-and-expanded-edition/",
        note: "كتاب لفهم Human-Centered Design وAffordances وFeedback وMental Models وأسباب أخطاء الاستخدام.",
      },
      {
        id: "knowledge-10",
        title: "Just Enough Research",
        url: "https://abookapart.com/products/just-enough-research",
        note: "كتاب عملي لفهم كيفية اختيار مناهج البحث المناسبة وتنفيذ أبحاث مفيدة دون تعقيد أو إهدار الموارد.",
      },
      {
        id: "knowledge-11",
        title: "UX Research Field Guide",
        url: "https://www.userinterviews.com/ux-research-field-guide",
        note: "دليل لفهم دورة البحث، اختيار المشاركين، إجراء المقابلات، وتجميع النتائج وتحويلها إلى Insights.",
      },
      {
        id: "knowledge-12",
        title: "Dovetail – Research Guides",
        url: "https://dovetail.com/research/",
        note: "مقالات وأدلة حول Research Planning وInterview Analysis وQualitative Research وتنظيم المعرفة البحثية.",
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
          title: "User Interviews and Field Observation",
          year: "قبل 1980s",
          url: "",
          note: "إجراء مقابلات ومراقبة المستخدمين في بيئتهم الفعلية لفهم احتياجاتهم وسلوكهم والمشكلات التي يواجهونها أثناء تنفيذ المهام.",
        },
        {
          id: "before-2",
          title: "Contextual Inquiry",
          year: "1980s",
          url: "",
          note: "مراقبة المستخدم أثناء أداء مهامه في بيئة العمل أو الاستخدام الحقيقية، وطرح أسئلة لفهم أسباب تصرفاته والعوامل المؤثرة في تجربته.",
        },
        {
          id: "before-3",
          title: "Paper Surveys and Questionnaires",
          year: "قبل انتشار الاستبيانات الرقمية",
          url: "",
          note: "إعداد استبيانات ورقية لجمع إجابات عدد كبير من المشاركين، ثم إدخال النتائج يدويًا وتصنيفها واستخراج المؤشرات الأولية.",
        },
        {
          id: "before-4",
          title: "Card Sorting",
          year: "1980s",
          url: "",
          note: "استخدام بطاقات ورقية تحمل أسماء الصفحات أو المحتوى، وطلب تجميعها من المستخدمين لفهم طريقة تصنيفهم للمعلومات وبناء Information Architecture.",
        },
        {
          id: "before-5",
          title: "Usability Testing Sessions",
          year: "1980s",
          url: "",
          note: "مراقبة المستخدمين أثناء تنفيذ مهام محددة داخل منتج أو نموذج، وتسجيل الأخطاء والتردد والمهام التي لم يستطيعوا إكمالها.",
        },
        {
          id: "before-6",
          title: "Think-Aloud Protocol",
          year: "1980s",
          url: "",
          note: "مطالبة المستخدم بالتعبير بصوت مرتفع عما يفكر فيه أثناء استخدام المنتج، حتى يستطيع الباحث فهم توقعاته وأسباب قراراته ومواطن الارتباك.",
        },
        {
          id: "before-7",
          title: "Affinity Diagramming",
          year: "1990s",
          url: "",
          note: "كتابة ملاحظات المقابلات والبحث على أوراق أو Sticky Notes، ثم تجميع الملاحظات المتشابهة لاكتشاف الأنماط والمشكلات المتكررة.",
        },
        {
          id: "before-8",
          title: "User Journey Mapping",
          year: "1990s",
          url: "",
          note: "رسم مراحل رحلة المستخدم من بداية احتياجه حتى إتمام هدفه، وتحديد نقاط التفاعل والمشاعر والمشكلات والفرص في كل مرحلة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/microsoft-365/excel",
          note: "تنظيف البيانات وتنظيم نتائج الاستبيانات وإجراء التحليلات الأساسية وإنشاء Pivot Tables والرسوم البيانية لمقارنة إجابات المشاركين.",
        },
        {
          id: "tool-2",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل السلوك الكمي ومصادر الزيارات والصفحات التي يزورها المستخدمون، وفهم نقاط التسرب في رحلة الاستخدام. تطور لاحقًا إلى Google Analytics 4.",
        },
        {
          id: "tool-3",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تجميع إجابات المشاركين وترميز البيانات وتنظيم Research Findings ومشاركة جداول التحليل مع فريق البحث.",
        },
        {
          id: "tool-4",
          title: "UserTesting",
          year: 2007,
          url: "https://www.usertesting.com/",
          note: "إجراء اختبارات مع مستخدمين حقيقيين وجمع تسجيلات الجلسات والتعليقات حول تجربة استخدام المنتج وتحليل الصعوبات أثناء تنفيذ المهام.",
        },
        {
          id: "tool-5",
          title: "Optimal Workshop",
          year: 2007,
          url: "https://www.optimalworkshop.com/",
          note: "تنفيذ Card Sorting وTree Testing واختبارات تساعد على تقييم Information Architecture وتنظيم المحتوى والتنقل.",
        },
        {
          id: "tool-6",
          title: "Google Forms",
          year: 2008,
          url: "https://forms.google.com/",
          note: "إنشاء استبيانات بسيطة وجمع إجابات المشاركين وتنظيم البيانات الأولية وربطها بـGoogle Sheets لتحليل النتائج.",
        },
        {
          id: "tool-7",
          title: "Typeform",
          year: 2012,
          url: "https://www.typeform.com/",
          note: "إنشاء Surveys وQuestionnaires بتجربة تفاعلية، واستخدام Logic وQuestion Branching لجمع بيانات أكثر ارتباطًا بإجابات المشاركين.",
        },
        {
          id: "tool-8",
          title: "Amplitude",
          year: 2012,
          url: "https://amplitude.com/",
          note: "تحليل Product Analytics وUser Behavior وRetention وFunnels لفهم كيفية استخدام المنتج ومقارنة سلوك مجموعات المستخدمين.",
        },
        {
          id: "tool-9",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "إدارة Participant Database وتتبع Recruitment وتنظيم الدراسات والمشاركين ومواعيد الجلسات ونتائج البحث.",
        },
        {
          id: "tool-10",
          title: "Lookback",
          year: 2013,
          url: "https://www.lookback.com/",
          note: "إجراء ومراقبة User Interviews وUsability Testing عن بُعد وتسجيل جلسات البحث وتوثيق تفاعل المشاركين.",
        },
        {
          id: "tool-11",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم تفاعل المستخدمين مع المواقع باستخدام Heatmaps وRecordings وFeedback Surveys واكتشاف نقاط التعثر في التجربة.",
        },
        {
          id: "tool-12",
          title: "User Interviews",
          year: 2015,
          url: "https://www.userinterviews.com/",
          note: "تجنيد المشاركين المناسبين للأبحاث وإدارة Recruitment وResearch Studies، وتحديد معايير Screening للوصول إلى الجمهور المستهدف.",
        },
        {
          id: "tool-13",
          title: "Figma",
          year: 2015,
          url: "https://www.figma.com/",
          note: "استعراض Prototypes وتجهيز سيناريوهات الاختبار والتعاون مع UI/UX Designers، واختبار تدفقات الاستخدام قبل تطوير المنتج.",
        },
        {
          id: "tool-14",
          title: "Otter.ai",
          year: 2016,
          url: "https://otter.ai/",
          note: "تفريغ وتوثيق المقابلات الصوتية وتحويل التسجيلات إلى نصوص قابلة للمراجعة والبحث، مع إمكانية استخراج ملخصات للمحادثات.",
        },
        {
          id: "tool-15",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق Research Plans وInterview Notes وResearch Reports وتنظيم المعرفة البحثية وإنشاء Research Repository للفريق.",
        },
        {
          id: "tool-16",
          title: "Dovetail",
          year: 2017,
          url: "https://dovetail.com/",
          note: "تنظيم المقابلات والتسجيلات والملاحظات، وإجراء Qualitative Data Analysis واستخراج Research Insights وتصنيف البيانات النوعية.",
        },
        {
          id: "tool-17",
          title: "Maze",
          year: 2018,
          url: "https://maze.co/",
          note: "إجراء Unmoderated Usability Testing واختبار Prototypes وجمع الملاحظات وتحليل سلوك المشاركين وTask Completion.",
        },
        {
          id: "tool-18",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تحليل البيانات النوعية باستخدام Affinity Diagrams وCollaborative Research Workshops وتجميع الملاحظات وتصنيفها مع الفريق.",
        },
        {
          id: "tool-19",
          title: "Microsoft Clarity",
          year: 2020,
          url: "https://clarity.microsoft.com/",
          note: "تحليل سلوك المستخدم من خلال Session Recordings وHeatmaps واكتشاف نقاط التعثر ومشكلات التفاعل داخل صفحات الموقع.",
        },
        {
          id: "tool-20",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل السلوك الكمي من خلال Events وFunnels وEngagement وUser Journeys لفهم أداء التجربة الرقمية.",
        },
        {
          id: "tool-21",
          title: "FigJam",
          year: 2021,
          url: "https://www.figma.com/figjam/",
          note: "تنظيم Research Workshops وAffinity Mapping وUser Journey Mapping وتجميع الأفكار والنتائج البحثية بصورة مرئية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في إعداد Research Plans وInterview Questions وتنظيم بيانات الاستبيانات وتلخيص الملاحظات الأولية واستخراج فرضيات بحثية. يجب مراجعة النتائج بالرجوع إلى البيانات الأصلية.",
        },
        {
          id: "ai-2",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل نصوص المقابلات الطويلة وResearch Notes، وتجميع Themes وPain Points والمساعدة في إعداد Research Reports واستخراج الأنماط المتكررة.",
        },
        {
          id: "ai-3",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل المستندات والمعلومات البحثية وتلخيصها، والمساعدة في تنظيم نتائج الدراسات وتوليد أسئلة مقابلات وفرضيات قابلة للاختبار.",
        },
        {
          id: "ai-4",
          title: "Elicit",
          year: 2023,
          url: "https://elicit.com/",
          note: "البحث في الأوراق العلمية والدراسات الأكاديمية واستخراج المعلومات ومقارنة نتائج الأبحاث، للمساعدة في Literature Reviews وEvidence-Based Research.",
        },
        {
          id: "ai-5",
          title: "Dovetail AI",
          year: 2023,
          url: "https://dovetail.com/",
          note: "استخدام إمكانيات AI في تلخيص المقابلات والبيانات النوعية وتصنيف الملاحظات واكتشاف Themes وInsights داخل Research Repository.",
        },
        {
          id: "ai-6",
          title: "Maze AI",
          year: 2024,
          url: "https://maze.co/",
          note: "المساعدة في تحليل نتائج اختبارات المستخدمين واستخراج الأنماط وتلخيص الملاحظات، وتسريع فهم مشكلات قابلية الاستخدام داخل الدراسات.",
        },
        {
          id: "ai-7",
          title: "Listen Labs",
          year: 2023,
          url: "https://listenlabs.ai/",
          note: "منصة AI لإجراء مقابلات بحثية صوتية مع المشاركين على نطاق واسع، وطرح أسئلة متابعة وتحليل الإجابات لاستخراج Themes وInsights. يجب مراجعة التسجيلات والنتائج الأصلية.",
        },
        {
          id: "ai-8",
          title: "Great Question",
          year: 2020,
          url: "https://www.greatquestion.com/",
          note: "منصة لإدارة دورة UX Research من تجنيد المشاركين وتنظيم الدراسات إلى تخزين النتائج وتحليلها، مع إمكانيات AI لتسريع البحث عن Insights داخل الدراسات السابقة.",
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
        title: "Research Problem Definition",
        note: "اختر منتجًا رقميًا وحدد مشكلة بحثية واضحة. فرّق بين المشكلة التي يلاحظها فريق العمل وبين السبب الحقيقي الذي يحتاج إلى التحقق منه.",
      },
      {
        id: "practice-2",
        title: "Research Objectives",
        note: "اكتب Research Objectives محددة، وحدد ما الذي تريد معرفته من البحث وما القرارات التي ستساعد النتائج في اتخاذها.",
      },
      {
        id: "practice-3",
        title: "Research Questions",
        note: "حوّل أهداف البحث إلى أسئلة بحثية محايدة لا توجّه المستخدم نحو إجابة معينة، وتجنب الأسئلة التي تفترض مسبقًا وجود مشكلة.",
      },
      {
        id: "practice-4",
        title: "Research Plan",
        note: "أنشئ Research Plan يحتوي على المشكلة والأهداف والأسئلة والمنهجية والمشاركين والجدول الزمني وطريقة تحليل النتائج.",
      },
      {
        id: "practice-5",
        title: "Choosing Research Methods",
        note: "قارن بين User Interviews وSurveys وUsability Testing وField Studies، واختر المنهج المناسب حسب نوع السؤال والوقت والموارد.",
      },
      {
        id: "practice-6",
        title: "Qualitative vs Quantitative Research",
        note: "صمم دراسة نوعية لفهم أسباب سلوك معين، ودراسة كمية لقياس مدى انتشاره، ثم حدد متى يكون دمج المنهجين مفيدًا.",
      },
      {
        id: "practice-7",
        title: "User Interview Script",
        note: "اكتب Interview Guide يتضمن مقدمة وأسئلة مفتوحة وأسئلة متابعة وختامًا، مع تجنب الأسئلة الموجهة أو الافتراضية.",
      },
      {
        id: "practice-8",
        title: "Conducting User Interviews",
        note: "نفّذ مقابلات تجريبية مع مشاركين من الفئة المستهدفة، وتدرب على الاستماع وطرح Follow-up Questions دون التأثير على إجاباتهم.",
      },
      {
        id: "practice-9",
        title: "Survey Design",
        note: "أنشئ استبيانًا يقيس سلوكًا أو تجربة محددة، واستخدم أنواع الأسئلة المناسبة وتجنب الأسئلة المركبة والخيارات المتحيزة.",
      },
      {
        id: "practice-10",
        title: "Participant Recruitment",
        note: "حدد Participant Criteria وScreening Questions، ثم أنشئ خطة لاختيار مشاركين يمثلون الفئة المستهدفة فعلًا.",
      },
      {
        id: "practice-11",
        title: "User Research Screener",
        note: "أنشئ Screening Questionnaire لاستبعاد المشاركين غير المناسبين بناءً على سلوكهم وخبرتهم الفعلية وليس مجرد بياناتهم الديموغرافية.",
      },
      {
        id: "practice-12",
        title: "Competitive Research",
        note: "حلل منتجات منافسة من حيث تجربة التسجيل والبحث والشراء، وسجل أنماط الاستخدام والاختلافات دون افتراض أن المنافس هو المعيار الصحيح.",
      },
      {
        id: "practice-13",
        title: "Contextual Inquiry",
        note: "راقب مستخدمًا أثناء تنفيذ مهمة في بيئته الطبيعية، وسجل الأدوات والخطوات والعقبات والسياق الذي يؤثر على سلوكه.",
      },
      {
        id: "practice-14",
        title: "Usability Testing Plan",
        note: "جهز اختبار قابلية استخدام يتضمن هدف الدراسة والمهام وسيناريوهات الاستخدام ومعايير النجاح وطريقة تسجيل الملاحظات.",
      },
      {
        id: "practice-15",
        title: "Moderated Usability Testing",
        note: "أدر جلسة اختبار مباشرة، واطلب من المشارك تنفيذ مهام واقعية مع التفكير بصوت مرتفع، دون مساعدته على الوصول إلى الحل.",
      },
      {
        id: "practice-16",
        title: "Unmoderated Usability Testing",
        note: "صمم اختبارًا ذاتيًا باستخدام Maze أو أداة مشابهة، واكتب تعليمات واضحة ومهام قابلة للقياس.",
      },
      {
        id: "practice-17",
        title: "Heuristic Evaluation",
        note: "قيّم واجهة رقمية باستخدام Nielsen's Usability Heuristics، وحدد مشكلات الاتساق والتغذية الراجعة ومنع الأخطاء وسهولة التحكم.",
      },
      {
        id: "practice-18",
        title: "Card Sorting",
        note: "نفّذ Open أو Closed Card Sorting لفهم كيفية تصنيف المستخدمين للمحتوى، ثم قارن نتائج المشاركين.",
      },
      {
        id: "practice-19",
        title: "Tree Testing",
        note: "اختبر قدرة المستخدم على الوصول إلى صفحات ومعلومات داخل هيكل موقع نصي، وسجل Success Rate وDirectness وTime on Task.",
      },
      {
        id: "practice-20",
        title: "First-Click Testing",
        note: "اختبر أول اختيار يقوم به المستخدم عند محاولة تنفيذ مهمة، وحدد ما إذا كان التصميم يوجهه إلى المسار الصحيح.",
      },
      {
        id: "practice-21",
        title: "Affinity Mapping",
        note: "اجمع الملاحظات من المقابلات والاختبارات في Sticky Notes، ثم صنفها إلى مجموعات تكشف الأنماط والمشكلات المتكررة.",
      },
      {
        id: "practice-22",
        title: "Interview Transcript Analysis",
        note: "حلل نصوص المقابلات باستخدام Coding وThematic Analysis، واستخرج Themes مدعومة باقتباسات وملاحظات المشاركين.",
      },
      {
        id: "practice-23",
        title: "Research Insights",
        note: "حوّل الملاحظات الخام إلى Insights تشرح ما يحدث ولماذا يمثل ذلك أهمية للمستخدم أو المنتج، مع توثيق الأدلة.",
      },
      {
        id: "practice-24",
        title: "Research Findings Prioritization",
        note: "رتب النتائج حسب تكرار المشكلة وشدتها وتأثيرها على تجربة المستخدم ومدى قوة الأدلة، ولا تعتمد على عدد مرات الذكر فقط.",
      },
      {
        id: "practice-25",
        title: "Quantitative Data Analysis",
        note: "حلل نتائج استبيان أو اختبار باستخدام Excel أو Google Sheets، واحسب النسب والمتوسطات والتوزيعات واكتشف الأنماط.",
      },
      {
        id: "practice-26",
        title: "Behavioral Analytics Research",
        note: "استخدم GA4 أو Amplitude لتحليل Funnel أو Retention، ثم صغ فرضيات بحثية تفسر السلوك الذي تظهره البيانات.",
      },
      {
        id: "practice-27",
        title: "Triangulation",
        note: "قارن نتائج المقابلات والاستبيانات وبيانات الاستخدام لتحديد نقاط الاتفاق والتعارض، وتجنب الاعتماد على مصدر واحد.",
      },
      {
        id: "practice-28",
        title: "Research Report",
        note: "اكتب تقريرًا يعرض هدف الدراسة والمنهجية والعينة والنتائج والأدلة والقيود والتوصيات، مع فصل Findings عن Recommendations.",
      },
      {
        id: "practice-29",
        title: "Research Presentation",
        note: "قدم نتائج البحث إلى Product Manager وUI/UX Designer وأصحاب القرار، واربط كل Insight بتأثيره على المنتج والقرار المطلوب.",
      },
      {
        id: "practice-30",
        title: "Research Repository",
        note: "أنشئ مستودعًا منظمًا للأبحاث يتضمن الدراسات والمشاركين والملاحظات والنتائج والتوصيات، بحيث يمكن للفريق الرجوع إليها لاحقًا.",
      },
      {
        id: "practice-31",
        title: "Research Ethics and Consent",
        note: "جهز Consent Form يوضح هدف الدراسة وطريقة استخدام البيانات والتسجيل وحقوق المشارك، مع حماية الخصوصية وعدم جمع بيانات غير ضرورية.",
      },
      {
        id: "practice-32",
        title: "End-to-End Research Project",
        note: "نفّذ مشروعًا متكاملًا لدراسة مشكلة في تطبيق أو موقع: حدد المشكلة، واكتب الخطة، وجند المشاركين، وأجرِ البحث، وحلل النتائج، وقدم تقريرًا وتوصيات.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unclear Research Objectives",
        note: "المشكلة: فريق العمل يطلب إجراء User Research دون تحديد ما يريد معرفته. الحل: اعقد جلسة Discovery مع أصحاب المصلحة، وحدد القرارات التي سيؤثر عليها البحث، ثم حوّلها إلى Research Objectives وأسئلة قابلة للتحقق.",
      },
      {
        id: "troubleshooting-2",
        title: "Research Questions Are Leading",
        note: "المشكلة: صياغة الأسئلة تدفع المشاركين إلى إجابات معينة مثل: هل أعجبك التصميم الجديد؟ الحل: استخدم أسئلة محايدة ومفتوحة مثل: كيف كانت تجربتك أثناء تنفيذ هذه المهمة؟",
      },
      {
        id: "troubleshooting-3",
        title: "Wrong Participant Selection",
        note: "المشكلة: المشاركون لا يمثلون المستخدمين المستهدفين. الحل: راجع Participant Criteria وScreening Questions، وتأكد من مطابقة سلوك المشاركين وخبراتهم مع الفئة التي تستهدفها الدراسة.",
      },
      {
        id: "troubleshooting-4",
        title: "Low Participant Recruitment",
        note: "المشكلة: صعوبة الوصول إلى عدد كافٍ من المشاركين. الحل: راجع قنوات Recruitment وشروط المشاركة والوقت والحوافز، ونسق مع فرق Customer Support وSales عند الحاجة، دون التضحية بمعايير الاختيار.",
      },
      {
        id: "troubleshooting-5",
        title: "Participant Dropout",
        note: "المشكلة: المشاركون يلغون الجلسات أو لا يكملونها. الحل: قلل خطوات الحجز، وأرسل تأكيدات وتذكيرات واضحة، وقدم تعليمات مختصرة، واحتفظ بقائمة بديلة من المشاركين.",
      },
      {
        id: "troubleshooting-6",
        title: "Participants Give Socially Desirable Answers",
        note: "المشكلة: المشاركون يقولون ما يعتقدون أن الباحث يريد سماعه بدلًا من وصف سلوكهم الحقيقي. الحل: اسأل عن تجارب سابقة ومواقف محددة، واطلب أمثلة فعلية بدل سؤالهم عما ينوون فعله.",
      },
      {
        id: "troubleshooting-7",
        title: "Interview Participants Dominate the Conversation",
        note: "المشكلة: المشارك يتحدث باستفاضة خارج موضوع الدراسة. الحل: استمع دون مقاطعة غير ضرورية، ثم استخدم أسئلة متابعة تعيده إلى الهدف مع الحفاظ على راحته.",
      },
      {
        id: "troubleshooting-8",
        title: "Participants Give Very Short Answers",
        note: "المشكلة: إجابات المشاركين مقتضبة ولا تكشف تفاصيل كافية. الحل: استخدم Probing Questions مثل: هل يمكنك شرح ذلك أكثر؟ أو ماذا حدث بعد ذلك؟ واطلب أمثلة واقعية.",
      },
      {
        id: "troubleshooting-9",
        title: "Researcher Bias",
        note: "المشكلة: توقعات الباحث تؤثر على الأسئلة أو تفسير النتائج. الحل: وثّق الافتراضات قبل الدراسة، واستخدم أسئلة محايدة، واطلب مراجعة مستقلة للترميز والنتائج عند الإمكان.",
      },
      {
        id: "troubleshooting-10",
        title: "Confirmation Bias",
        note: "المشكلة: الفريق يبحث عن أدلة تؤكد قرارًا اتخذه مسبقًا. الحل: ابحث عمدًا عن الأدلة المخالفة، وراجع الحالات التي لا تتفق مع الفرضية، وافصل بين Evidence وAssumptions.",
      },
      {
        id: "troubleshooting-11",
        title: "Small or Unrepresentative Sample",
        note: "المشكلة: العينة لا تسمح بتعميم النتائج أو تمثل فئة محدودة فقط. الحل: وضح حدود الدراسة، وراجع تنوع المشاركين، واختر حجم العينة بناءً على المنهج والغرض بدل استخدام رقم ثابت لكل الأبحاث.",
      },
      {
        id: "troubleshooting-12",
        title: "Survey Response Bias",
        note: "المشكلة: الاستبيان يجذب نوعًا معينًا من المستخدمين أو يحتوي على أسئلة تؤثر على الإجابات. الحل: راجع صياغة الأسئلة وقنوات التوزيع، واختبر الاستبيان Pilot Test قبل إطلاقه.",
      },
      {
        id: "troubleshooting-13",
        title: "Low Survey Response Rate",
        note: "المشكلة: عدد الاستجابات أقل من المتوقع. الحل: اختصر الاستبيان، وضح الغرض، واستخدم قناة مناسبة للجمهور، وراجع توقيت الإرسال ومدى ملاءمة الدعوة للمشاركة.",
      },
      {
        id: "troubleshooting-14",
        title: "Usability Test Participants Cannot Complete Tasks",
        note: "المشكلة: المشاركون لا يستطيعون إكمال المهام أثناء الاختبار. الحل: تحقق أولًا من وضوح المهمة وصحة Prototype وإعدادات الاختبار، ثم حدد هل السبب مشكلة حقيقية في التصميم أم خطأ في سيناريو الاختبار.",
      },
      {
        id: "troubleshooting-15",
        title: "Prototype Testing Limitations",
        note: "المشكلة: النموذج الأولي لا يحتوي على التفاعلات أو البيانات المطلوبة للاختبار. الحل: حدد نطاق الاختبار مسبقًا، وجهز المسارات الأساسية والبدائل، وأبلغ المشاركين بحدود النموذج دون توجيههم إلى الحل.",
      },
      {
        id: "troubleshooting-16",
        title: "Recording or Technical Failure",
        note: "المشكلة: تعطل التسجيل أو الاتصال أثناء المقابلة. الحل: اختبر الأجهزة والإنترنت والصلاحيات قبل الجلسة، واحتفظ بملاحظات يدوية ووسيلة اتصال بديلة، واحصل على موافقة المشارك قبل أي تسجيل.",
      },
      {
        id: "troubleshooting-17",
        title: "No Clear Patterns in Research Data",
        note: "المشكلة: الملاحظات متفرقة ولا تظهر Themes واضحة. الحل: راجع جودة البيانات، ونفذ Coding بطريقة منظمة، وقارن الحالات المتشابهة والمختلفة، وتجنب فرض مجموعات لا تدعمها الأدلة.",
      },
      {
        id: "troubleshooting-18",
        title: "Conflicting Research Findings",
        note: "المشكلة: المقابلات تشير إلى سلوك بينما البيانات الكمية تشير إلى نمط مختلف. الحل: راجع اختلاف العينات والسياق وتعريف المقاييس، واستخدم Triangulation أو دراسة متابعة لتفسير التعارض.",
      },
      {
        id: "troubleshooting-19",
        title: "Too Much Qualitative Data",
        note: "المشكلة: تراكم التسجيلات والملاحظات يجعل التحليل بطيئًا. الحل: استخدم Transcription وCoding Framework، وصنف البيانات حسب Research Questions، وحدد أولويات التحليل بدل قراءة كل شيء دون هيكل.",
      },
      {
        id: "troubleshooting-20",
        title: "Insights Are Too Generic",
        note: "المشكلة: النتائج مثل المستخدمون يريدون تجربة أسهل لا تساعد الفريق على اتخاذ قرار. الحل: اربط كل Insight بسلوك محدد وسياق ودليل وأثر واضح على المهمة أو المنتج.",
      },
      {
        id: "troubleshooting-21",
        title: "Findings Are Mistaken for Recommendations",
        note: "المشكلة: التقرير يخلط بين ما كشفه البحث وما يقترحه الباحث. الحل: افصل Findings عن Insights وRecommendations، واشرح الدليل الذي يدعم كل استنتاج والتوصية الناتجة عنه.",
      },
      {
        id: "troubleshooting-22",
        title: "Stakeholders Reject Research Findings",
        note: "المشكلة: أصحاب المصلحة لا يقتنعون بالنتائج لأنها تتعارض مع قراراتهم. الحل: اعرض أدلة مباشرة ومقاطع من الجلسات والبيانات، ووضح حدود الدراسة، واربط النتائج بمخاطر وقرارات العمل.",
      },
      {
        id: "troubleshooting-23",
        title: "Research Takes Too Long",
        note: "المشكلة: الدراسة تتأخر بسبب توسع نطاق البحث أو كثرة الأسئلة. الحل: حدد Must-Know Questions، واستخدم Research Scope واضحًا، واتفق على موعد تسليم وقرار محدد، دون حذف خطوات تؤثر على جودة النتائج.",
      },
      {
        id: "troubleshooting-24",
        title: "Research Conducted Too Late",
        note: "المشكلة: الفريق يطلب البحث بعد اكتمال التصميم أو التطوير. الحل: اقترح Research Activities سريعة قبل القرارات عالية المخاطر، واستخدم Prototype Testing أو Concept Testing في المراحل المبكرة.",
      },
      {
        id: "troubleshooting-25",
        title: "Product Team Ignores Research",
        note: "المشكلة: نتائج البحث لا تتحول إلى تغييرات في المنتج. الحل: شارك الفريق أثناء مراحل البحث، وقدم توصيات مرتبطة بالأولويات ومؤشرات النجاح، واتفق على Owner لكل إجراء متابعة.",
      },
      {
        id: "troubleshooting-26",
        title: "Confusing Correlation with Causation",
        note: "المشكلة: الفريق يستنتج أن عاملًا معينًا تسبب في سلوك المستخدم لمجرد ارتباطهما في البيانات. الحل: وضح حدود التحليل الارتباطي، وابحث عن عوامل أخرى، واستخدم تجارب مناسبة عندما يكون إثبات السببية مطلوبًا.",
      },
      {
        id: "troubleshooting-27",
        title: "Analytics Events Are Missing or Incorrect",
        note: "المشكلة: بيانات GA4 أو Amplitude لا تسجل بعض خطوات المستخدم أو تسجلها بشكل غير صحيح. الحل: راجع Event Tracking Plan وأسماء الأحداث والخصائص، واختبر البيانات باستخدام DebugView أو أدوات التحقق المتاحة قبل تفسير النتائج.",
      },
      {
        id: "troubleshooting-28",
        title: "Privacy and Consent Issues",
        note: "المشكلة: تسجيل بيانات شخصية أو مشاركة تسجيلات دون موافقة مناسبة. الحل: أوقف جمع البيانات غير الضرورية، وراجع Consent وAccess Permissions وData Retention Policy، واتبع المتطلبات القانونية والتنظيمية ذات الصلة.",
      },
      {
        id: "troubleshooting-29",
        title: "Research Does Not Include Accessibility Needs",
        note: "المشكلة: الدراسة لا تمثل المستخدمين ذوي الاحتياجات المختلفة أو تعتمد على تجربة استخدام واحدة. الحل: راجع تنوع المشاركين، وأدرج احتياجات Accessibility، واختبر استخدام التقنيات المساعدة عند ارتباطها بنطاق المنتج.",
      },
      {
        id: "troubleshooting-30",
        title: "Research Findings Become Outdated",
        note: "المشكلة: الفريق يعتمد على نتائج دراسة قديمة رغم تغير المنتج أو الجمهور أو ظروف السوق. الحل: وضح تاريخ الدراسة وسياقها، وراجع صلاحية النتائج قبل استخدامها، وحدد متى يلزم إجراء Research Update.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة UI Designer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Research Team Stand-up",
          url: "https://www.atlassian.com/agile/scrum/standups",
          note: "يبدأ اليوم باجتماع قصير مع UX Researcher أو Product Team لمراجعة المهام الحالية، ومواعيد المقابلات، وما يحتاج إلى تجهيز أو متابعة.",
        },
        {
          id: "junior-day-2",
          title: "Review Research Brief",
          url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
          note: "يراجع Research Brief الخاص بالدراسة، ويفهم المشكلة وأهداف البحث والأسئلة التي يريد الفريق الإجابة عنها، ويطلب توضيح أي نقاط غير مفهومة.",
        },
        {
          id: "junior-day-3",
          title: "Prepare Interview Materials",
          url: "https://www.nngroup.com/articles/interviewing-users/",
          note: "يساعد في تجهيز Interview Guide وConsent Form والمهام المطلوبة للجلسات، ويراجع صياغة الأسئلة مع الباحث الأكثر خبرة.",
        },
        {
          id: "junior-day-4",
          title: "Participant Recruitment Support",
          url: "https://www.userinterviews.com/",
          note: "يراجع بيانات المشاركين المحتملين، ويرسل الدعوات، ويتابع الردود، وينظم مواعيد الجلسات وفق معايير الاختيار المحددة.",
        },
        {
          id: "junior-day-5",
          title: "Screening Participants",
          url: "https://www.nngroup.com/articles/recruiting-test-participants/",
          note: "يفحص إجابات المشاركين على Screening Questions، ويتأكد من توافقهم مع شروط الدراسة، ويرفع الحالات غير الواضحة إلى الباحث المسؤول.",
        },
        {
          id: "junior-day-6",
          title: "Observe User Interviews",
          url: "https://www.nngroup.com/articles/participant-observation/",
          note: "يحضر مقابلات المستخدمين بصفته Observer، ويسجل الملاحظات المتعلقة بالسلوك والاقتباسات والمشكلات دون التأثير على سير الجلسة.",
        },
        {
          id: "junior-day-7",
          title: "Conduct Assigned Interview Tasks",
          url: "https://www.nngroup.com/articles/interviewing-users/",
          note: "قد يتولى تنفيذ أجزاء محددة من المقابلات أو طرح أسئلة متابعة بسيطة بعد التدريب، مع مراجعة التسجيلات والملاحظات مع Senior Researcher.",
        },
        {
          id: "junior-day-8",
          title: "Transcription and Note Organization",
          url: "https://dovetail.com/",
          note: "ينظم تسجيلات المقابلات والنصوص والملاحظات، ويضعها في Research Repository وفق قواعد التسمية والتوثيق المتبعة في الشركة.",
        },
        {
          id: "junior-day-9",
          title: "Qualitative Data Coding",
          url: "https://www.nngroup.com/articles/thematic-analysis/",
          note: "يبدأ بتصنيف الملاحظات إلى Codes مرتبطة بموضوعات الدراسة، ويراجع التصنيفات مع الباحث المسؤول لتجنب التفسير المتسرع.",
        },
        {
          id: "junior-day-10",
          title: "Survey Data Cleanup",
          url: "https://support.google.com/docs/topic/9054603",
          note: "ينظف نتائج الاستبيانات في Excel أو Google Sheets، ويراجع الإجابات غير المكتملة أو المكررة، ويجهز البيانات للتحليل.",
        },
        {
          id: "junior-day-11",
          title: "Usability Testing Preparation",
          url: "https://www.nngroup.com/articles/usability-testing-101/",
          note: "يجهز Test Scenarios وTask Instructions ويتأكد من عمل Prototype وروابط الاختبار، ويجرب السيناريو قبل الجلسات الفعلية.",
        },
        {
          id: "junior-day-12",
          title: "Usability Test Observation",
          url: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/",
          note: "يراقب جلسات الاختبار ويسجل Task Completion وUser Errors وHesitation Points، ويلاحظ الأماكن التي يواجه فيها المستخدم صعوبة.",
        },
        {
          id: "junior-day-13",
          title: "Research Findings Documentation",
          url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
          note: "يساعد في إعداد ملخص أولي للنتائج، ويربط الملاحظات بالأدلة والاقتباسات، ويراجعها مع Senior Researcher قبل مشاركتها مع الفريق.",
        },
        {
          id: "junior-day-14",
          title: "End-of-Day Research Update",
          url: "https://www.atlassian.com/software/jira",
          note: "يحدث حالة المهام والمشاركين والملفات، ويرسل ملخصًا لما تم إنجازه وما يواجهه من عوائق وما يحتاج إلى متابعة في اليوم التالي.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Research Strategy Review",
          url: "https://www.nngroup.com/articles/ux-strategy/",
          note: "يراجع أولويات المنتج وأهداف العمل، ويحدد القضايا التي تحتاج إلى بحث، ويقرر أين يجب استثمار وقت الفريق للوصول إلى قرارات ذات قيمة.",
        },
        {
          id: "senior-day-2",
          title: "Stakeholder Alignment",
          url: "https://www.atlassian.com/team-playbook/plays",
          note: "يعقد جلسة مع Product Manager وDesign Lead وBusiness Stakeholders لتوحيد فهم المشكلة، وتحديد القرارات المطلوبة، وإدارة التوقعات حول ما يستطيع البحث إثباته.",
        },
        {
          id: "senior-day-3",
          title: "Research Roadmap Planning",
          url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
          note: "يضع Research Roadmap مرتبطة بمراحل المنتج، ويحدد الدراسات المطلوبة ومواعيدها والأشخاص المسؤولين والموارد اللازمة.",
        },
        {
          id: "senior-day-4",
          title: "Methodology Selection",
          url: "https://www.nngroup.com/articles/which-ux-research-methods/",
          note: "يختار المنهج البحثي المناسب، ويوازن بين Qualitative وQuantitative Research، ويحدد ما إذا كانت الدراسة تحتاج إلى Interviews أو Surveys أو Experiments أو Mixed Methods.",
        },
        {
          id: "senior-day-5",
          title: "Research Plan Approval",
          url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
          note: "يراجع Research Plan من حيث الأهداف والمنهجية والعينة والأسئلة والمخاطر، ويتأكد أن الدراسة ستنتج أدلة تساعد على اتخاذ القرار.",
        },
        {
          id: "senior-day-6",
          title: "Complex User Interviews",
          url: "https://www.nngroup.com/articles/user-interviews/",
          note: "يقود مقابلات مع مستخدمين أو عملاء في حالات معقدة، ويستكشف الدوافع والسلوكيات والسياق، ويتعامل مع الإجابات المتناقضة بأسئلة متابعة دقيقة.",
        },
        {
          id: "senior-day-7",
          title: "Research Operations Management",
          url: "https://researchops.community/",
          note: "يشرف على Participant Recruitment وResearch Repository وإدارة الموافقات والخصوصية وتوثيق الدراسات، ويحسن Research Operations داخل الفريق.",
        },
        {
          id: "senior-day-8",
          title: "Cross-Study Analysis",
          url: "https://www.nngroup.com/articles/thematic-analysis/",
          note: "يقارن نتائج عدة دراسات وشرائح مستخدمين، ويبحث عن الأنماط المتكررة والتغيرات بمرور الوقت، ويربط الأدلة النوعية بالبيانات الكمية.",
        },
        {
          id: "senior-day-9",
          title: "Insight Validation",
          url: "https://www.nngroup.com/articles/triangulation/",
          note: "يراجع الاستنتاجات المهمة ويتأكد من قوة الأدلة واستبعاد التفسيرات البديلة، ويحدد النتائج التي تحتاج إلى دراسة إضافية قبل اعتمادها.",
        },
        {
          id: "senior-day-10",
          title: "Product Analytics Investigation",
          url: "https://amplitude.com/docs",
          note: "يتعاون مع Product Analyst لتحليل Funnels وRetention وBehavioral Events، ويحدد الأسئلة البحثية التي تفسر الأنماط التي تظهر في البيانات.",
        },
        {
          id: "senior-day-11",
          title: "Research Findings Workshop",
          url: "https://www.nngroup.com/articles/affinity-diagram/",
          note: "يقود ورشة عمل مع المصممين ومديري المنتجات لمراجعة النتائج، وبناء Affinity Maps، وتحديد فرص التحسين ذات الأولوية.",
        },
        {
          id: "senior-day-12",
          title: "Executive Research Presentation",
          url: "https://www.nngroup.com/articles/presenting-ux-work/",
          note: "يعرض النتائج على الإدارة وأصحاب القرار، ويربط Research Insights بالمخاطر والفرص التجارية وتأثيرها على Product Strategy.",
        },
        {
          id: "senior-day-13",
          title: "Research Impact Tracking",
          url: "https://www.nngroup.com/articles/ux-metrics/",
          note: "يتابع ما تم تنفيذه من توصيات الدراسات، ويراقب تأثير التغييرات على مؤشرات الاستخدام والرضا والتحويل، ويحدد ما إذا كانت هناك حاجة إلى قياس إضافي.",
        },
        {
          id: "senior-day-14",
          title: "Mentoring Junior Researchers",
          url: "https://www.nngroup.com/articles/ux-career-advice/",
          note: "يراجع Interview Guides وResearch Plans وتحليلات الباحثين المبتدئين، ويقدم Feedback على جودة الأسئلة والاستنتاجات وطريقة توثيق الأدلة.",
        },
        {
          id: "senior-day-15",
          title: "Research Quality Standards",
          url: "https://www.gov.uk/service-manual/user-research",
          note: "يطور معايير جودة البحث، مثل توحيد التوثيق ومراجعة المنهجيات وأخلاقيات البحث وحماية بيانات المشاركين.",
        },
        {
          id: "senior-day-16",
          title: "Research Repository Governance",
          url: "https://dovetail.com/",
          note: "يتأكد من تنظيم المعرفة البحثية وسهولة الوصول إليها، ويضع قواعد لإدارة الدراسات والنتائج وتحديثها ومنع تكرار الأبحاث دون داعٍ.",
        },
        {
          id: "senior-day-17",
          title: "Research Budget and Resource Planning",
          url: "https://www.atlassian.com/work-management/project-management/resource-planning",
          note: "يقدر احتياجات الدراسات من وقت الفريق والحوافز والأدوات والتجنيد الخارجي، ويحدد الأولويات في حدود الميزانية المتاحة.",
        },
        {
          id: "senior-day-18",
          title: "Research-to-Strategy Decisions",
          url: "https://www.nngroup.com/articles/ux-strategy/",
          note: "يشارك في مناقشة قرارات المنتج طويلة المدى، ويحدد ما تكشفه الأبحاث عن احتياجات السوق والمستخدمين، وما الذي ما زال يحتاج إلى تحقق قبل الاستثمار فيه.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted UX Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي لتسريع تخطيط الدراسات وتجهيز المقابلات والاستبيانات وجمع المعلومات من المصادر المتاحة، مع الحفاظ على دقة المنهجية البحثية وخصوصية المشاركين.",
          days: [
            {
              id: "ai-research-1",
              title: "Generate Research Plans",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في تحويل مشكلة المنتج إلى Research Plan يتضمن أهداف الدراسة وأسئلة البحث والمنهجية المقترحة والفئة المستهدفة والنتائج المطلوبة. يراجع الخطة ويتأكد من أن كل سؤال بحثي مرتبط بقرار يحتاج الفريق إلى اتخاذه.",
            },
            {
              id: "ai-research-2",
              title: "Prepare User Interview Guides",
              url: "https://www.anthropic.com/claude",
              note: "يستخدم Claude لإعداد Interview Guides تتضمن أسئلة مفتوحة وأسئلة متابعة وسيناريوهات مناسبة لنوع الدراسة. يراجع صياغة الأسئلة حتى لا تكون Leading Questions تؤثر على إجابات المشاركين.",
            },
            {
              id: "ai-research-3",
              title: "Design Participant Screening Questions",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في إعداد Screening Questions التي تحدد مدى توافق المشاركين مع شروط الدراسة، مثل طبيعة استخدامهم للمنتج وخبرتهم مع الخدمة وسلوكهم في تنفيذ مهمة معينة. يراجع معايير الاختيار لتجنب استبعاد مشاركين مناسبين.",
            },
            {
              id: "ai-research-4",
              title: "Conduct Secondary Research",
              url: "https://www.perplexity.ai/",
              note: "يستخدم Perplexity للبحث عن الدراسات والتقارير والإحصائيات المنشورة المتعلقة بسلوك المستخدمين والسوق والمجال الذي يعمل عليه. يراجع المصادر الأصلية وتاريخ النشر والمنهجية قبل استخدام أي معلومة في البحث.",
            },
            {
              id: "ai-research-5",
              title: "Generate Survey Drafts",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في إعداد Survey Questions واختيار أنواع الأسئلة ومقترحات الإجابات ومقياس التقييم المناسب. يراجع ترتيب الأسئلة وطول الاستبيان ويتأكد من عدم وجود أسئلة مزدوجة أو صياغات تؤثر على الإجابات.",
            },
            {
              id: "ai-research-6",
              title: "Prepare Research Discussion Materials",
              url: "https://www.notion.com/",
              note: "يستخدم Notion AI عند توفره لتنظيم Research Brief وInterview Guides وStudy Notes في مساحة عمل واحدة، وتلخيص المستندات وتجهيز المواد التي يحتاج إليها الفريق قبل بدء الدراسة.",
            },
            {
              id: "ai-research-7",
              title: "Transcribe User Interviews",
              url: "https://otter.ai/",
              note: "يستخدم Otter.ai لتفريغ تسجيلات المقابلات الصوتية إلى نصوص قابلة للبحث والمراجعة، مع الاستفادة من إمكانيات تلخيص الاجتماعات وتحديد المتحدثين عند دعم اللغة وجودة التسجيل. يراجع النص الأصلي خصوصًا عند وجود مصطلحات أو إجابات غير واضحة.",
            },
            {
              id: "ai-research-8",
              title: "Organize Research Interviews",
              url: "https://dovetail.com/",
              note: "يستخدم Dovetail لتنظيم تسجيلات المقابلات والنصوص والملاحظات داخل Research Repository، والاستفادة من خصائص AI المتاحة في تلخيص المحتوى وتصنيفه واستخراج الموضوعات المتكررة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted UX Research Analysis",
          description:
            "الاستعانة بالذكاء الاصطناعي في تحليل نتائج الدراسات النوعية والكمية، واكتشاف الأنماط المتكررة، ومقارنة الأدلة، وتحويل البيانات إلى Insights قابلة للاستخدام في قرارات المنتج.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Interview Transcripts",
              url: "https://dovetail.com/",
              note: "يستخدم Dovetail للمساعدة في مراجعة Interview Transcripts واستخراج الموضوعات المتكررة والاقتباسات المرتبطة بها. يتحقق من كل نتيجة بالرجوع إلى نص المقابلة الأصلي، ولا يعتمد على الملخص وحده.",
            },
            {
              id: "ai-analysis-2",
              title: "Perform Thematic Analysis",
              url: "https://www.nngroup.com/articles/thematic-analysis/",
              note: "يستعين بأدوات AI في اقتراح Codes وتجميع الملاحظات المتشابهة إلى Themes، ثم يراجع العلاقة بين كل Theme والأدلة التي تدعمه. يتأكد من عدم دمج تجارب مختلفة في موضوع واحد لمجرد تشابه الكلمات.",
            },
            {
              id: "ai-analysis-3",
              title: "Build Affinity Maps from Research Notes",
              url: "https://www.figma.com/figjam/",
              note: "يستخدم FigJam وأدوات AI المتاحة لتنظيم Research Notes وتجميع الأفكار والملاحظات في مجموعات أولية، ثم يراجع التصنيفات ويعيد ترتيبها بناءً على سياق الدراسة والأدلة الفعلية.",
            },
            {
              id: "ai-analysis-4",
              title: "Identify Patterns Across Research Studies",
              url: "https://dovetail.com/",
              note: "يستخدم Dovetail للبحث عبر الدراسات والمقابلات المختلفة ومقارنة Themes والاقتباسات والنتائج، بهدف اكتشاف الاحتياجات التي تتكرر عبر شرائح المستخدمين أو تظهر في أكثر من مرحلة من رحلة الاستخدام.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Survey Responses",
              url: "https://www.microsoft.com/en-us/microsoft-365/excel",
              note: "يستخدم Excel مع إمكانيات التحليل المدعومة بالذكاء الاصطناعي عند توفرها لتنظيف بيانات الاستبيانات وتنظيم الإجابات واكتشاف الأنماط الأولية. يراجع حجم العينة والإجابات المفقودة والتوزيعات قبل استخلاص أي استنتاج.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Product Usage Data",
              url: "https://amplitude.com/",
              note: "يستخدم Amplitude لتحليل سلوك المستخدمين من خلال Funnels وRetention وBehavioral Events وUser Segmentation، ويستعين بإمكانيات التحليل المتاحة لتوليد أسئلة أو تفسيرات أولية تحتاج إلى التحقق منها.",
            },
            {
              id: "ai-analysis-7",
              title: "Compare Qualitative and Quantitative Findings",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتنظيم المقارنة بين نتائج المقابلات والاستبيانات وبيانات الاستخدام، وتحديد النقاط التي تتفق فيها المصادر أو تتعارض. يراجع كل مصدر بصورة مستقلة حتى لا يعتبر وجود ارتباط بين البيانات دليلًا على علاقة سببية.",
            },
            {
              id: "ai-analysis-8",
              title: "Validate Research Insights",
              url: "https://www.nngroup.com/articles/triangulation/",
              note: "يستعين بالذكاء الاصطناعي في إعداد Evidence Matrix تربط كل Insight بالملاحظات والاقتباسات والبيانات الداعمة، وتوضح الأدلة الناقصة والتفسيرات البديلة. يقرر الباحث بنفسه مدى قوة النتيجة قبل اعتمادها.",
            },
            {
              id: "ai-analysis-9",
              title: "Prioritize Research Findings",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتنظيم النتائج وفق تكرار المشكلة وشدتها وتأثيرها على المستخدم وأهداف المنتج وقوة الأدلة. ينتج ترتيبًا أوليًا للأولويات يراجعه مع Product Manager وDesign Lead قبل تقديم التوصيات.",
            },
            {
              id: "ai-analysis-10",
              title: "Generate Research Reports",
              url: "https://www.notion.com/product/ai",
              note: "يستخدم Notion AI للمساعدة في تحويل نتائج الدراسة إلى Research Report منظم يحتوي على أهداف البحث والمنهجية والعينة والنتائج والاقتباسات والتوصيات والقيود. يراجع التقرير ويتأكد من أن كل استنتاج مدعوم بمصدر واضح.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Research Deliverables",
          description:
            "استخدام الذكاء الاصطناعي لإعداد المخرجات البحثية وتحويل البيانات والملاحظات إلى مستندات وعروض ومواد تساعد فرق المنتج والتصميم على فهم نتائج الدراسات.",
          days: [
            {
              id: "ai-production-1",
              title: "Prepare Research Insight Cards",
              url: "https://dovetail.com/",
              note: "يستخدم Dovetail لتنظيم Research Insights في بطاقات تتضمن وصف النتيجة والاقتباسات والأدلة المرتبطة بها والسياق الذي ظهرت فيه. يراجع كل بطاقة ويتأكد من أنها تعبر عن ملاحظة بحثية فعلية وليست رأيًا شخصيًا.",
            },
            {
              id: "ai-production-2",
              title: "Create Evidence-Based User Personas",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT للمساعدة في تنظيم نتائج البحث داخل User Personas توضح الأهداف والاحتياجات والسلوكيات والإحباطات. لا ينشئ شخصيات خيالية اعتمادًا على افتراضات عامة، بل يبنيها على أنماط ظهرت في بيانات المستخدمين الفعلية.",
            },
            {
              id: "ai-production-3",
              title: "Generate User Journey Research Maps",
              url: "https://www.figma.com/figjam/",
              note: "يستخدم FigJam لتنظيم مراحل User Journey وربط كل مرحلة بالأهداف والسلوكيات والمشكلات والاقتباسات والفرص البحثية. يراجع ترتيب المراحل ويحدد نقاط الاحتكاك التي تحتاج إلى دراسة أو تدخل من فريق التصميم.",
            },
            {
              id: "ai-production-4",
              title: "Prepare Research Presentations",
              url: "https://gamma.app/",
              note: "يستخدم Gamma للمساعدة في تحويل Research Findings المعتمدة إلى عرض تقديمي منظم يوضح المشكلة والمنهجية والنتائج والأدلة والتوصيات. يراجع المحتوى والمصادر والأرقام قبل تقديم العرض إلى أصحاب القرار.",
            },
            {
              id: "ai-production-5",
              title: "Generate Research Executive Summaries",
              url: "https://www.anthropic.com/claude",
              note: "يستخدم Claude لإعداد Executive Summary مختصر يوضح أهم النتائج وتأثيرها على المنتج والقرارات التي تحتاج إلى متابعة. يراجع الملخص حتى لا يؤدي الاختصار إلى حذف قيود الدراسة أو المبالغة في قوة الأدلة.",
            },
            {
              id: "ai-production-6",
              title: "Prepare Research Recommendations",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT لتحويل Research Insights إلى Recommendations مبدئية، مع توضيح المشكلة التي تعالجها كل توصية والأدلة التي تدعمها والافتراضات التي تحتاج إلى اختبار. يناقش التوصيات مع Product وDesign قبل اعتمادها.",
            },
            {
              id: "ai-production-7",
              title: "Document Research Limitations",
              url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
              note: "يستخدم أدوات AI للمساعدة في مراجعة Research Report واستخراج القيود المحتملة، مثل حجم العينة وطريقة التجنيد والتحيزات ونطاق الدراسة. يضيف الباحث القيود الفعلية ويتأكد من عدم تعميم النتائج خارج حدود العينة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted UX Research Automation",
          description:
            "إنشاء Workflows تربط أدوات البحث وإدارة المشاركين وتخزين البيانات والتحليل وإدارة المشاريع، لتقليل الأعمال اليدوية المتكررة وتحسين تنظيم العمليات البحثية.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Research Participant Recruitment",
              url: "https://n8n.io/",
              note: "يستخدم n8n لبناء Workflow يستقبل طلبات المشاركة من النماذج، وينظم بيانات المتقدمين، ويرسل إشعارات لفريق البحث لمراجعة الأشخاص المطابقين لمعايير الدراسة. لا يتم اختيار المشاركين أو التواصل معهم تلقائيًا دون الالتزام بالموافقة وسياسات الخصوصية.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Interview Scheduling",
              url: "https://calendly.com/",
              note: "يربط Calendly مع أدوات العمل الأخرى لتنظيم مواعيد المقابلات وإرسال تأكيدات وتذكيرات للمشاركين، وتحديث جدول جلسات البحث عند الحجز أو إعادة الجدولة.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Research Repository Updates",
              url: "https://n8n.io/",
              note: "يبني Workflow ينقل بيانات الدراسات والملفات والملاحظات من المصادر المتصلة إلى Research Repository، وينظمها باستخدام Project IDs وStudy Names وParticipant References وفق قواعد الفريق.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Interview Transcription Processing",
              url: "https://otter.ai/",
              note: "ينظم انتقال تسجيلات المقابلات إلى خدمة التفريغ النصي عند توفر تكامل مناسب، ثم يحفظ النصوص الناتجة في مساحة الدراسة. يراجع الباحث دقة التفريغ ويزيل أو يخفي البيانات الشخصية وفق سياسة الخصوصية.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Research Feedback Classification",
              url: "https://n8n.io/",
              note: "يستخدم n8n مع نموذج AI لتصنيف User Feedback الوارد من قنوات مختلفة إلى فئات مثل Usability وNavigation وOnboarding وAccessibility وFeature Requests. يضيف التصنيف إلى سجل الملاحظات مع الاحتفاظ بالنص الأصلي ومصدره.",
            },
            {
              id: "ai-automation-6",
              title: "Generate Research Tasks Automatically",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط نتائج البحث المعتمدة مع Jira لإنشاء Draft Tasks تتضمن وصف المشكلة والأدلة والأثر المتوقع والجهة المسؤولة. يراجع UX Researcher وProduct Manager المهام قبل إضافتها إلى Backlog.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Research Progress Reports",
              url: "https://n8n.io/",
              note: "يجمع Workflow تحديثات الدراسات ومواعيد المقابلات وحالة التجنيد والمهام المفتوحة، ثم يستخدم AI لإعداد مسودة تقرير دوري يوضح تقدم البحث والعوائق والقرارات المطلوبة.",
            },
            {
              id: "ai-automation-8",
              title: "Automate Research Repository Search",
              url: "https://dovetail.com/",
              note: "يستفيد من إمكانيات البحث والتنظيم في Dovetail لتسهيل الوصول إلى الدراسات السابقة والاقتباسات والـ Insights المرتبطة بسؤال بحثي جديد، وتقليل تكرار الدراسات التي تمت بالفعل.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered UX Research Tools",
          description:
            "استخدام منصات مدعومة بالذكاء الاصطناعي لتنفيذ الدراسات وجمع بيانات المستخدمين وتحليلها واختبار التجارب الرقمية، وليس لبناء واجهات أو تطبيقات المنتج.",
          days: [
            {
              id: "ai-appbuilder-1",
              title: "Run AI-Assisted Usability Studies",
              url: "https://maze.co/",
              note: "يستخدم Maze لإعداد واختبار Prototype Tasks، وجمع تفاعلات المشاركين وقياس نجاح المهام والاستفادة من إمكانيات التحليل المدعومة بالذكاء الاصطناعي عند توفرها. يراجع الباحث نتائج الجلسات والأدلة قبل تقديم الاستنتاجات.",
            },
            {
              id: "ai-appbuilder-2",
              title: "Conduct Remote User Research",
              url: "https://www.userinterviews.com/",
              note: "يستخدم User Interviews للعثور على مشاركين للدراسات وتنظيم عمليات التجنيد وجدولة الجلسات وإدارة المشاركين وفق معايير الدراسة، مع مراجعة توافق كل مشارك مع شروط البحث.",
            },
            {
              id: "ai-appbuilder-3",
              title: "Analyze Qualitative Research at Scale",
              url: "https://dovetail.com/",
              note: "يستخدم Dovetail لتنظيم وتحليل كميات كبيرة من المقابلات والملاحظات والتسجيلات، والاستفادة من خصائص AI في البحث والتلخيص وتصنيف البيانات، مع الرجوع إلى الأدلة الأصلية.",
            },
            {
              id: "ai-appbuilder-4",
              title: "Run AI-Assisted Surveys",
              url: "https://www.typeform.com/",
              note: "يستخدم Typeform لإنشاء استبيانات ونماذج تفاعلية لجمع إجابات المشاركين، ويستفيد من إمكانيات AI المتاحة للمساعدة في إعداد النماذج وتحليل الإجابات. يراجع تصميم الأسئلة والعينة وجودة البيانات قبل التحليل.",
            },
            {
              id: "ai-appbuilder-5",
              title: "Analyze Website User Behavior",
              url: "https://www.hotjar.com/",
              note: "يستخدم Hotjar لجمع وتحليل بيانات تجربة المستخدم من خلال Heatmaps وSession Recordings وFeedback Tools، والاستفادة من إمكانيات AI المتاحة لتلخيص الملاحظات أو اكتشاف الأنماط. يربط النتائج بسياق الدراسة ولا يعتبر التسجيل الفردي دليلًا كافيًا على مشكلة عامة.",
            },
            {
              id: "ai-appbuilder-6",
              title: "Analyze Product Analytics",
              url: "https://amplitude.com/",
              note: "يستخدم Amplitude لاستكشاف سلوك المستخدمين وتحليل مسارات الاستخدام ومعدلات التحويل والاحتفاظ، والاستفادة من إمكانيات التحليل الذكي المتاحة لتوليد أسئلة بحثية جديدة واكتشاف فرص تحتاج إلى تحقيق.",
            },
            {
              id: "ai-appbuilder-7",
              title: "Test Research Prototypes",
              url: "https://www.useberry.com/",
              note: "يستخدم Useberry لاختبار Prototypes ومواقع الويب والتطبيقات مع المشاركين، وجمع بيانات مثل نجاح المهام والتنقل والتفاعل. يستخدم النتائج لتقييم الفرضيات ومقارنة الحلول المختلفة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI UX Research Agent",
          description:
            "وكيل ذكاء اصطناعي ينفذ سلسلة من المهام البحثية المترابطة، بداية من فهم Research Brief وجمع المصادر، مرورًا بتنظيم وتحليل البيانات، وصولًا إلى إعداد Research Report وتوصيات أولية. يعمل بصلاحيات محددة ولا يعتمد أي Insight دون وجود أدلة قابلة للمراجعة.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Understand Research Brief and Define Tasks",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يستقبل الـ Agent Research Brief ويستخرج أهداف الدراسة والأسئلة البحثية والفئة المستهدفة والمنهجية والنتائج المطلوبة. يحدد المهام التي يمكنه تنفيذها والمعلومات الناقصة التي تحتاج إلى توضيح من الباحث.",
            },
            {
              id: "ai-agent-single-2",
              title: "Collect Research Sources",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يجمع الـ Agent المستندات والمقابلات والملاحظات ونتائج الاستبيانات من المصادر المتصلة والمسموح له بالوصول إليها، وينظمها حسب الدراسة ومصدر البيانات وتاريخ جمعها.",
            },
            {
              id: "ai-agent-single-3",
              title: "Prepare Research Instruments",
              url: "https://www.anthropic.com/claude",
              note: "ينشئ Draft Interview Guides وSurvey Questions وParticipant Screening Questions بناءً على أهداف الدراسة، ويتحقق من ارتباط كل سؤال بالبحث المطلوب. يعرض المسودات على UX Researcher للمراجعة قبل استخدامها مع المشاركين.",
            },
            {
              id: "ai-agent-single-4",
              title: "Organize Interview Transcripts",
              url: "https://dovetail.com/",
              note: "يستقبل Interview Transcripts من المصادر المتصلة وينظمها، ويضيف معلومات الدراسة والمشارك والموضوع، ويجهز النصوص للتحليل. يحافظ على روابط التسجيلات الأصلية حتى يمكن الرجوع إليها.",
            },
            {
              id: "ai-agent-single-5",
              title: "Identify Research Themes and Patterns",
              url: "https://dovetail.com/",
              note: "يحلل الملاحظات والنصوص ويقترح Codes وThemes والأنماط المتكررة، ثم يربط كل نتيجة بالاقتباسات والأدلة التي تدعمها. يفصل بين النتائج المؤكدة والفرضيات والتفسيرات المحتملة.",
            },
            {
              id: "ai-agent-single-6",
              title: "Cross-Reference Research with Product Data",
              url: "https://amplitude.com/",
              note: "يقارن الـ Agent النتائج النوعية مع Product Analytics المتاحة، مثل Funnels وRetention وBehavioral Events، ويحدد نقاط الاتفاق والاختلاف والأسئلة التي تحتاج إلى دراسة إضافية.",
            },
            {
              id: "ai-agent-single-7",
              title: "Generate Research Insights",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يحول النتائج إلى Draft Insights توضح المستخدم المتأثر والمشكلة والسياق والأدلة والآثار المحتملة. يرفق مصدر كل استنتاج ويحدد مستوى الثقة والقيود التي تمنع التعميم.",
            },
            {
              id: "ai-agent-single-8",
              title: "Prepare Research Report",
              url: "https://www.notion.com/product/ai",
              note: "ينظم مخرجات الدراسة في Research Report يشمل الأهداف والمنهجية والعينة والنتائج والاقتباسات والقيود والتوصيات، ويجهز نسخة مختصرة يمكن مشاركتها مع Product وDesign بعد مراجعة الباحث.",
            },
            {
              id: "ai-agent-single-9",
              title: "Create Follow-up Research Tasks",
              url: "https://www.atlassian.com/software/jira",
              note: "يحدد الأسئلة غير المحسومة والنتائج التي تحتاج إلى تحقق إضافي، ويجهز Draft Tasks لمتابعتها داخل Jira أو أداة إدارة العمل المتصلة. لا ينشئ مهامًا رسمية أو يغير أولويات الفريق دون موافقة المسؤول.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent UX Research System",
          description:
            "مجموعة من AI Agents المتخصصين في مراحل البحث المختلفة. يتعاونون في جمع البيانات وتحليلها والتحقق من النتائج وإعداد التقارير، بينما يتولى Supervisor Agent مراقبة جودة الأدلة والمنهجية والتنسيق بين الوكلاء.",
          agents: {
            researchPlanningAgent: {
              title: "Research Planning Agent",
              description:
                "مسؤول عن فهم أهداف الدراسة وتجهيز Research Plan واختيار المنهجية المقترحة وإعداد أدوات جمع البيانات ومعايير اختيار المشاركين.",
              days: [
                {
                  id: "ai-agent-planning-1",
                  title: "Analyze Research Objectives",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يحلل Research Brief ويستخرج أهداف البحث والأسئلة التي تحتاج إلى إجابة والقرارات التي ستعتمد على النتائج. يحدد المعلومات الناقصة ويطلب توضيحها قبل بدء التخطيط.",
                },
                {
                  id: "ai-agent-planning-2",
                  title: "Recommend Research Methodologies",
                  url: "https://www.nngroup.com/articles/which-ux-research-methods/",
                  note: "يقترح منهجيات مناسبة مثل User Interviews وSurveys وUsability Testing وDiary Studies وMixed Methods، بناءً على طبيعة السؤال البحثي والوقت والموارد المتاحة. يوضح أسباب الاختيار والقيود المحتملة.",
                },
                {
                  id: "ai-agent-planning-3",
                  title: "Prepare Research Instruments",
                  url: "https://chatgpt.com/",
                  note: "يجهز مسودات Interview Guides وSurvey Questions وScreening Forms وTest Scenarios، ويربط كل مجموعة أسئلة بهدف بحثي محدد قبل إرسالها إلى الباحث للمراجعة.",
                },
                {
                  id: "ai-agent-planning-4",
                  title: "Define Participant Recruitment Criteria",
                  url: "https://www.userinterviews.com/",
                  note: "يحول متطلبات الدراسة إلى Participant Screening Criteria توضح خصائص المشاركين المناسبين وشروط الاستبعاد وحجم العينة المقترح، ويجهزها للمراجعة قبل بدء التجنيد.",
                },
              ],
            },

            dataCollectionAgent: {
              title: "Research Data Collection Agent",
              description:
                "مسؤول عن تنظيم عمليات جمع البيانات والمشاركين والمواعيد والتسجيلات والمستندات المرتبطة بالدراسات البحثية.",
              days: [
                {
                  id: "ai-agent-collection-1",
                  title: "Organize Participant Recruitment",
                  url: "https://www.userinterviews.com/",
                  note: "ينظم قوائم المشاركين المحتملين ويراجع بياناتهم مقابل شروط الدراسة، ويجهز قائمة بالحالات المطابقة وغير المطابقة للمراجعة البشرية قبل تأكيد المشاركة.",
                },
                {
                  id: "ai-agent-collection-2",
                  title: "Manage Research Session Scheduling",
                  url: "https://calendly.com/",
                  note: "ينظم مواعيد المقابلات والاختبارات من خلال التكاملات المتاحة مع أدوات الجدولة، ويتابع التأكيدات وإعادة الجدولة ويرسل التذكيرات وفق إعدادات الدراسة.",
                },
                {
                  id: "ai-agent-collection-3",
                  title: "Collect Interview Records",
                  url: "https://otter.ai/",
                  note: "ينظم تسجيلات المقابلات والنصوص الناتجة عن التفريغ الصوتي، ويربط كل ملف بالمشارك والدراسة والجلسة، مع مراعاة موافقة المشاركين على التسجيل.",
                },
                {
                  id: "ai-agent-collection-4",
                  title: "Maintain Research Repository",
                  url: "https://dovetail.com/",
                  note: "يرتب ملفات الدراسة والملاحظات والنصوص والاقتباسات داخل Research Repository، ويتأكد من سهولة الوصول إليها وعدم تكرار السجلات، مع تطبيق قواعد إخفاء البيانات الشخصية.",
                },
              ],
            },

            analysisAgent: {
              title: "UX Research Analysis Agent",
              description:
                "مسؤول عن تحليل البيانات النوعية والكمية واكتشاف الموضوعات والأنماط ومقارنة الدراسات واستخراج Insights مدعومة بالأدلة.",
              days: [
                {
                  id: "ai-agent-analysis-1",
                  title: "Transcribe and Organize Research Data",
                  url: "https://dovetail.com/",
                  note: "يستقبل نصوص المقابلات والاستبيانات والملاحظات من Data Collection Agent، وينظمها حسب الدراسة والمشارك ونوع البيانات، ويتحقق من وجود مصادر أصلية يمكن الرجوع إليها.",
                },
                {
                  id: "ai-agent-analysis-2",
                  title: "Perform Qualitative Data Coding",
                  url: "https://dovetail.com/",
                  note: "يحدد Codes أولية للملاحظات والاقتباسات، ويجمعها في Themes مقترحة بناءً على المعنى والسياق، مع الاحتفاظ بكل دليل يدعم التصنيف.",
                },
                {
                  id: "ai-agent-analysis-3",
                  title: "Analyze Quantitative Research Data",
                  url: "https://www.microsoft.com/en-us/microsoft-365/excel",
                  note: "ينظم بيانات الاستبيانات ويحسب المؤشرات الوصفية التي تسمح بها البيانات، مثل التوزيعات والنسب والمتوسطات، ويحدد الإجابات المفقودة أو غير المتسقة قبل إعداد التحليل.",
                },
                {
                  id: "ai-agent-analysis-4",
                  title: "Compare Research Findings Across Sources",
                  url: "https://amplitude.com/",
                  note: "يقارن نتائج المقابلات والاستبيانات مع بيانات استخدام المنتج، ويحدد النتائج التي تدعمها أكثر من وسيلة بحثية والنقاط التي تتعارض فيها المصادر وتحتاج إلى تحقيق إضافي.",
                },
                {
                  id: "ai-agent-analysis-5",
                  title: "Generate Evidence-Based Insights",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "ينتج Draft Insights مرتبطة بالاقتباسات والبيانات والسياق، ويوضح ما هو مؤكد وما هو مجرد تفسير محتمل، ثم يرسلها إلى Supervisor Agent للتحقق من جودة الأدلة.",
                },
              ],
            },

            validationAgent: {
              title: "Research Validation Agent",
              description:
                "مسؤول عن التحقق من قوة النتائج البحثية واتساقها مع مصادر البيانات، واكتشاف التحيزات والقيود والتفسيرات البديلة قبل تقديم التوصيات.",
              days: [
                {
                  id: "ai-agent-validation-1",
                  title: "Verify Insight Evidence",
                  url: "https://www.nngroup.com/articles/triangulation/",
                  note: "يراجع كل Insight ويقارنها بالاقتباسات والملاحظات والبيانات الأصلية، ويتأكد من أن الاستنتاج لا يتجاوز ما تسمح به الأدلة أو يعمم تجربة عدد محدود من المشاركين على كل المستخدمين.",
                },
                {
                  id: "ai-agent-validation-2",
                  title: "Identify Research Biases",
                  url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/",
                  note: "يراجع تصميم الدراسة والعينة والأسئلة وطريقة جمع البيانات بحثًا عن مصادر محتملة للتحيز، مثل Sampling Bias وLeading Questions وتأثير طريقة إجراء المقابلة على الإجابات.",
                },
                {
                  id: "ai-agent-validation-3",
                  title: "Review Research Limitations",
                  url: "https://www.gov.uk/service-manual/user-research",
                  note: "يحدد القيود المرتبطة بحجم العينة وطريقة التجنيد والسياق الزمني ونطاق الدراسة، ويجهز قائمة بالنقاط التي يجب توضيحها داخل التقرير النهائي.",
                },
                {
                  id: "ai-agent-validation-4",
                  title: "Identify Contradictory Findings",
                  url: "https://dovetail.com/",
                  note: "يبحث عن الحالات التي تتعارض فيها إجابات المشاركين أو تختلف فيها النتائج بين الشرائح، ويمنع دمج هذه الاختلافات في استنتاج واحد قبل فهم أسبابها.",
                },
              ],
            },

            reportingAgent: {
              title: "UX Research Reporting Agent",
              description:
                "مسؤول عن تنظيم المخرجات البحثية وتحويل النتائج المعتمدة إلى تقارير وعروض وتوصيات قابلة للمشاركة مع Product وDesign وLeadership.",
              days: [
                {
                  id: "ai-agent-reporting-1",
                  title: "Generate Research Reports",
                  url: "https://www.notion.com/product/ai",
                  note: "يحول نتائج الدراسة إلى مسودة تقرير تتضمن Research Objectives وMethodology وParticipant Profile وFindings وEvidence وLimitations، ويربط الاستنتاجات بالمصادر التي تدعمها.",
                },
                {
                  id: "ai-agent-reporting-2",
                  title: "Prepare Executive Summaries",
                  url: "https://www.anthropic.com/claude",
                  note: "ينشئ ملخصًا موجهًا للإدارة يوضح أهم النتائج وتأثيرها على المنتج والقرارات المقترحة، مع الحفاظ على القيود البحثية وعدم حذف المعلومات التي تغير معنى النتيجة.",
                },
                {
                  id: "ai-agent-reporting-3",
                  title: "Prepare Research Presentation",
                  url: "https://gamma.app/",
                  note: "يجهز مسودة عرض تقديمي لنتائج البحث، ويقسمه إلى المشكلة والمنهجية والأدلة والـ Insights والتوصيات، مع إضافة الاقتباسات والرسوم المناسبة من البيانات المعتمدة.",
                },
                {
                  id: "ai-agent-reporting-4",
                  title: "Create Follow-up Research Tasks",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يحول الأسئلة غير المحسومة والتوصيات التي تحتاج إلى تحقق إلى Draft Tasks تحتوي على وصف واضح والأدلة المطلوبة والجهة المسؤولة، ويترك اعتمادها للفريق.",
                },
              ],
            },

            supervisorAgent: {
              title: "Research Supervisor Agent",
              description:
                "المسؤول عن تنسيق جميع الوكلاء ومراجعة جودة البحث والمنهجية وسلامة البيانات، والتأكد من أن التقارير النهائية لا تحتوي على نتائج غير موثقة أو استنتاجات مضللة.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Coordinate Research Agents",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "ينظم انتقال المهام بين Planning Agent وData Collection Agent وAnalysis Agent وValidation Agent وReporting Agent، ويتأكد من اكتمال كل مرحلة قبل بدء المرحلة التالية.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Review Research Methodology",
                  url: "https://www.nngroup.com/articles/which-ux-research-methods/",
                  note: "يراجع مدى ملاءمة المنهجية لأهداف الدراسة، ويتأكد من أن طريقة جمع البيانات والعينة والأسئلة تساعد على الإجابة عن Research Questions بالفعل.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Check Evidence Traceability",
                  url: "https://dovetail.com/",
                  note: "يتأكد من إمكانية تتبع كل Insight إلى الملاحظات والاقتباسات والبيانات الأصلية، ويوقف أي نتيجة لا يمكن إثبات مصدرها أو مراجعة سياقها.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Review Privacy and Research Ethics",
                  url: "https://www.gov.uk/service-manual/user-research",
                  note: "يراجع طريقة التعامل مع بيانات المشاركين والتسجيلات والمعلومات الشخصية، ويتأكد من الالتزام بالموافقات والصلاحيات وسياسات الاحتفاظ بالبيانات قبل مشاركة أي مخرجات.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Validate Final Research Conclusions",
                  url: "https://www.nngroup.com/articles/triangulation/",
                  note: "يقارن النتائج النهائية بمخرجات التحليل والتحقق، ويحدد التناقضات والافتراضات والقيود التي يجب توضيحها، ثم يجهز التقرير للمراجعة البشرية.",
                },
                {
                  id: "ai-agent-supervisor-6",
                  title: "Request Researcher Approval",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يعرض Research Report والـ Insights والتوصيات على UX Researcher للمراجعة والاعتماد، ولا يشارك النتائج رسميًا أو يغير بيانات الدراسة أو ينفذ إجراءات مؤثرة دون موافقة وصلاحيات واضحة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص UX Researcher
     * ----------------------------------------------------- */

    skills: [
      "UX Research",
      "User-Centered Design",
      "Research Planning",
      "Research Strategy",
      "Research Objectives Definition",
      "Research Questions Formulation",
      "Qualitative Research",
      "Quantitative Research",
      "Mixed Methods Research",
      "User Interviews",
      "In-Depth Interviews",
      "Contextual Inquiry",
      "Field Studies",
      "User Surveys",
      "Questionnaire Design",
      "Participant Recruitment",
      "Participant Screening",
      "Sampling Methods",
      "Usability Testing",
      "Moderated Usability Testing",
      "Unmoderated Usability Testing",
      "Heuristic Evaluation",
      "Card Sorting",
      "Tree Testing",
      "First-Click Testing",
      "Diary Studies",
      "Competitive Research",
      "Behavioral Research",
      "User Behavior Analysis",
      "Interview Moderation",
      "Active Listening",
      "Probing Techniques",
      "Research Ethics",
      "Informed Consent",
      "Research Data Privacy",
      "Qualitative Data Analysis",
      "Quantitative Data Analysis",
      "Thematic Analysis",
      "Affinity Mapping",
      "Research Coding",
      "Pattern Recognition",
      "Research Synthesis",
      "Insight Generation",
      "Evidence-Based Recommendations",
      "Research Findings Prioritization",
      "Research Reporting",
      "Research Presentation",
      "Research Repository Management",
      "Research Operations",
      "Research Documentation",
      "Research Impact Measurement",
      "Survey Data Analysis",
      "Statistical Literacy",
      "Excel",
      "Google Sheets",
      "Google Analytics 4",
      "Amplitude",
      "Mixpanel",
      "Maze",
      "UserTesting",
      "Dovetail",
      "Lookback",
      "Optimal Workshop",
      "Hotjar",
      "Microsoft Clarity",
      "Figma",
      "FigJam",
      "Miro",
      "Notion",
      "Stakeholder Communication",
      "Cross-Functional Collaboration",
      "Critical Thinking",
      "Analytical Thinking",
      "Problem Solving",
      "Presentation Skills",
      "Attention to Detail",
      "Time Management",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص UX Researcher باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المنتج والتصميم / أبحاث تجربة المستخدم",
      level: "التخصص المهني",
      title: "UX Researcher",
      arabicTitle: "باحث تجربة المستخدم",
      intro:
        "مسؤول عن دراسة المستخدمين وفهم احتياجاتهم وسلوكياتهم ومشكلاتهم من خلال البحث المنظم، وتحويل البيانات والملاحظات إلى Insights تساعد فرق المنتج والتصميم على اتخاذ قرارات مبنية على أدلة.",

      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ماذا يفعل UX Researcher؟",
      roleSummaryText:
        "يخطط وينفذ أبحاث المستخدمين لفهم من يستخدم المنتج، وما الذي يحتاج إليه، وكيف يتصرف أثناء استخدامه، وأين يواجه صعوبات. يستخدم المقابلات والاستبيانات واختبارات قابلية الاستخدام وتحليل البيانات، ثم يستخلص النتائج ويقدم توصيات تساعد Product Managers وUX/UI Designers على تحسين المنتج.",

      focus: "المسؤوليات الأساسية",
      focusItems: [
        "تحديد المشكلات والأسئلة التي تحتاج إلى بحث قبل اتخاذ قرارات المنتج.",
        "إعداد Research Plans وتحديد أهداف الدراسة والمنهجية المناسبة.",
        "اختيار المشاركين وتحديد معايير التوظيف والفحص Screening.",
        "إجراء User Interviews وSurveys وContextual Inquiry.",
        "تنفيذ Usability Testing ومراقبة تفاعل المستخدمين مع المنتج.",
        "تحليل البيانات النوعية والكمية واكتشاف الأنماط المتكررة.",
        "تحويل الملاحظات والبيانات إلى Research Insights مدعومة بالأدلة.",
        "إعداد Research Reports وتقديم النتائج والتوصيات لأصحاب المصلحة.",
        "تنظيم Research Repository وتوثيق المعرفة البحثية.",
        "متابعة أثر نتائج البحث على قرارات المنتج وتحسين تجربة المستخدم.",
      ],

      organize: "كيف ينظم عمله؟",
      organizeText:
        "يبدأ بفهم المشكلة والقرار الذي يحتاج الفريق إلى اتخاذه، ثم يحدد أهداف البحث والأسئلة والمنهجية المناسبة. بعد ذلك يختار المشاركين وينفذ الدراسة ويجمع البيانات، ثم يحلل النتائج ويستخرج Insights مدعومة بالأدلة. في النهاية يعرض النتائج والتوصيات على فريق المنتج والتصميم ويتابع تأثيرها على القرارات.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "مصادر تساعدك على تعلم مناهج UX Research ومتابعة الممارسات والأدوات المستخدمة في سوق العمل.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم عمل UX Researcher",
      dayIntro:
        "تعرف على المهام اليومية والاختلاف بين مسؤوليات الباحث المبتدئ والباحث صاحب الخبرة.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "المهمة",

      profileNote:
        "UX Researcher يركز على البحث المنهجي لفهم المستخدمين والتحقق من احتياجاتهم وسلوكياتهم. يختلف عن UX Designer الذي يستخدم نتائج البحث لتصميم وتحسين تجربة الاستخدام، وقد يتعاون الدوران بشكل وثيق داخل فريق المنتج.",
      tabList: "أقسام ملف التخصص",
      savingNote: "المحتوى مرجع للتعلم والتطبيق العملي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Product & Design / UX Research",
      level: "Professional Role",
      title: "UX Researcher",
      arabicTitle: "UX Researcher",
      intro:
        "Responsible for studying users and understanding their needs, behaviors, and problems through structured research, turning data and observations into insights that help product and design teams make evidence-based decisions.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "What does a UX Researcher do?",
      roleSummaryText:
        "A UX Researcher plans and conducts user research to understand who uses a product, what they need, how they behave, and where they experience difficulties. They use interviews, surveys, usability testing, and data analysis, then synthesize findings and provide recommendations that help Product Managers and UX/UI Designers improve the product.",

      focus: "Core Responsibilities",
      focusItems: [
        "Identify problems and questions that require research before product decisions are made.",
        "Prepare Research Plans and define study objectives and appropriate methodologies.",
        "Select participants and define recruitment and screening criteria.",
        "Conduct User Interviews, Surveys, and Contextual Inquiry.",
        "Run Usability Testing and observe how users interact with products.",
        "Analyze qualitative and quantitative data and identify recurring patterns.",
        "Turn observations and data into evidence-based Research Insights.",
        "Prepare Research Reports and present findings and recommendations to stakeholders.",
        "Maintain a Research Repository and document research knowledge.",
        "Track how research findings influence product decisions and user experience improvements.",
      ],

      organize: "How is the work organized?",
      organizeText:
        "The process starts by understanding the problem and the decision the team needs to make. The researcher defines objectives, questions, and the appropriate methodology. They then recruit participants, conduct the study, and collect data. After analyzing the findings and extracting evidence-based insights, they present recommendations to product and design teams and follow their impact on decisions.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Resources for learning UX Research methodologies and following professional practices and tools.",
      emptySource: "No sources are currently available.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day as a UX Researcher",
      dayIntro:
        "Explore daily tasks and the differences between junior and experienced researcher responsibilities.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Task",

      profileNote:
        "A UX Researcher focuses on systematic research to understand users and validate their needs and behaviors. A UX Designer uses research findings to design and improve user experiences. Both roles often collaborate closely within product teams.",
      tabList: "Role Profile Sections",
      savingNote:
        "This content is a reference for learning and practical application.",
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
      "[UX Researcher] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-ux-researcher",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[UX Researcher] Failed to register profile.");
    return;
  }

  console.info("[UX Researcher] Profile registered successfully.");
})();
