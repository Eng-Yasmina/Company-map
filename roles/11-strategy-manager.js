(() => {
  "use strict";

  /* =========================================================
   * 1. STRATEGY MANAGER DATA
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
          title: "Harvard Business Review",
          url: "https://www.youtube.com/@harvardbusinessreview",
          note: "محتوى عن القيادة الاستراتيجية، اتخاذ القرارات، إدارة التغيير، وتنفيذ الاستراتيجية داخل المؤسسات.",
        },
        {
          id: "youtube-2",
          title: "McKinsey & Company",
          url: "https://www.youtube.com/@mckinsey",
          note: "تحليلات عن Corporate Strategy وBusiness Transformation والنمو وإدارة الأداء.",
        },
        {
          id: "youtube-3",
          title: "Boston Consulting Group",
          url: "https://www.youtube.com/@bcg",
          note: "دراسات وحالات عملية عن الاستراتيجية المؤسسية والتحول الرقمي والميزة التنافسية.",
        },
        {
          id: "youtube-4",
          title: "Bain & Company",
          url: "https://www.youtube.com/@bainandcompany",
          note: "أفكار عملية عن الاستراتيجية والنمو وتحسين الأداء وإدارة المحافظ والمبادرات.",
        },
        {
          id: "youtube-5",
          title: "Strategyzer",
          url: "https://www.youtube.com/@strategyzer",
          note: "شرح Business Model Innovation وStrategic Planning وتصميم نماذج الأعمال وتحويل الأفكار إلى مبادرات.",
        },
        {
          id: "youtube-6",
          title: "MIT Sloan Management",
          url: "https://www.youtube.com/@mitsloan",
          note: "محتوى أكاديمي وتطبيقي عن الإدارة الاستراتيجية والابتكار والتحول المؤسسي والقيادة.",
        },
        {
          id: "youtube-7",
          title: "Stanford Graduate School of Business",
          url: "https://www.youtube.com/@stanfordgsb",
          note: "محاضرات ومناقشات عن القيادة، الاستراتيجية، المنافسة، والنمو وإدارة المؤسسات.",
        },
        {
          id: "youtube-8",
          title: "World Economic Forum",
          url: "https://www.youtube.com/@wef",
          note: "متابعة الاتجاهات الاقتصادية والتكنولوجية والجيوسياسية التي تؤثر على قرارات الشركات واستراتيجياتها.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "Harvard Business Review",
          url: "https://www.facebook.com/HBR",
          note: "مقالات ومناقشات عن الإدارة والقيادة وتنفيذ الاستراتيجية.",
        },
        {
          id: "facebook-2",
          title: "McKinsey & Company",
          url: "https://www.facebook.com/McKinsey",
          note: "أبحاث ورؤى عن الأسواق والتحول المؤسسي واستراتيجيات النمو.",
        },
        {
          id: "facebook-3",
          title: "Boston Consulting Group",
          url: "https://www.facebook.com/BostonConsultingGroup",
          note: "محتوى عن الاستراتيجية والابتكار والتحول وإدارة الأعمال.",
        },
        {
          id: "facebook-4",
          title: "Strategyzer",
          url: "https://www.facebook.com/Strategyzer",
          note: "أفكار وأدوات لتطوير الاستراتيجية ونماذج الأعمال.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "Harvard Business Review",
          url: "https://www.instagram.com/harvard_business_review/",
          note: "أفكار مختصرة عن الإدارة والقيادة واتخاذ القرارات.",
        },
        {
          id: "instagram-2",
          title: "McKinsey & Company",
          url: "https://www.instagram.com/mckinseyco/",
          note: "ملخصات أبحاث واتجاهات اقتصادية وإدارية واستراتيجية.",
        },
        {
          id: "instagram-3",
          title: "Boston Consulting Group",
          url: "https://www.instagram.com/bcg/",
          note: "محتوى عن الابتكار والتحول والاستراتيجيات المؤسسية.",
        },
        {
          id: "instagram-4",
          title: "World Economic Forum",
          url: "https://www.instagram.com/worldeconomicforum/",
          note: "اتجاهات عالمية تساعد على فهم البيئة الخارجية والمخاطر والفرص المستقبلية.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "Harvard Business Review",
          url: "https://www.tiktok.com/@harvardbusinessreview",
          note: "محتوى مختصر عن الإدارة والقيادة والتفكير الاستراتيجي.",
        },
        {
          id: "tiktok-2",
          title: "McKinsey & Company",
          url: "https://www.tiktok.com/@mckinsey",
          note: "أفكار ومقتطفات حول الاقتصاد والأعمال والتحول المؤسسي.",
        },
        {
          id: "tiktok-3",
          title: "World Economic Forum",
          url: "https://www.tiktok.com/@worldeconomicforum",
          note: "موضوعات عن مستقبل الأعمال والتكنولوجيا والاقتصاد العالمي.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "Strategic Management Society",
          url: "https://strategicmanagement.net/",
          note: "مجتمع متخصص في الإدارة الاستراتيجية والبحث والتطبيقات المهنية.",
        },
        {
          id: "community-2",
          title: "Association for Strategic Planning",
          url: "https://www.strategyassociation.org/",
          note: "مجتمع مهني يهتم بالتخطيط الاستراتيجي وتنفيذ الاستراتيجية وقياس نتائجها.",
        },
        {
          id: "community-3",
          title: "Strategyzer Community",
          url: "https://www.strategyzer.com/",
          note: "مصادر وممارسات حول تطوير الاستراتيجيات ونماذج الأعمال والابتكار.",
        },
        {
          id: "community-4",
          title: "MIT Sloan Management Review",
          url: "https://sloanreview.mit.edu/",
          note: "مقالات وأبحاث ومناقشات عن القيادة والاستراتيجية والتحول الرقمي.",
        },
        {
          id: "community-5",
          title: "Harvard Business Review",
          url: "https://hbr.org/",
          note: "محتوى مهني وأبحاث ودراسات حالة في الاستراتيجية والإدارة والقيادة.",
        },
        {
          id: "community-6",
          title: "Chartered Management Institute",
          url: "https://www.managers.org.uk/",
          note: "مجتمع ومصادر مهنية لتطوير مهارات الإدارة والقيادة والتخطيط.",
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
        title: "Balanced Scorecard Institute — Strategic Planning Basics",
        url: "https://balancedscorecard.org/BSC-Basics/Strategic-Planning-Basics/",
        note: "فهم Strategic Management وStrategy Execution ومراحل تحليل الوضع الحالي وصياغة الاستراتيجية وتنفيذها وقياس نتائجها.",
      },
      {
        id: "knowledge-2",
        title: "Association for Strategic Planning",
        url: "https://www.strategyassociation.org/",
        note: "مرجع مهني للتخطيط الاستراتيجي وتطوير الكفاءات والمنهجيات المستخدمة في إدارة وتنفيذ الاستراتيجية.",
      },
      {
        id: "knowledge-3",
        title: "Harvard Business Review — Strategy",
        url: "https://hbr.org/topic/subject/strategy",
        note: "مقالات ودراسات حالة عن Corporate Strategy والميزة التنافسية والنمو واتخاذ القرارات وإدارة التغيير.",
      },
      {
        id: "knowledge-4",
        title: "McKinsey — Strategy & Corporate Finance",
        url: "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights",
        note: "أبحاث عن الاستراتيجية المؤسسية وتخصيص الموارد والتحول وإدارة المحافظ وتحقيق القيمة والنمو.",
      },
      {
        id: "knowledge-5",
        title: "BCG — Strategy",
        url: "https://www.bcg.com/capabilities/strategy",
        note: "مفاهيم وأمثلة عن الاستراتيجية التنافسية واستراتيجيات النمو وإعادة تشكيل الأعمال والتحول المؤسسي.",
      },
      {
        id: "knowledge-6",
        title: "Bain & Company — Insights",
        url: "https://www.bain.com/insights/",
        note: "دراسات عن Corporate Strategy وOperating Model وPerformance Improvement وM&A وإدارة التغيير.",
      },
      {
        id: "knowledge-7",
        title: "MIT Sloan Management Review",
        url: "https://sloanreview.mit.edu/",
        note: "أبحاث عن الإدارة الاستراتيجية والابتكار والتحول الرقمي والقيادة وبناء القدرات المؤسسية.",
      },
      {
        id: "knowledge-8",
        title: "Strategyzer — Business Strategy",
        url: "https://www.strategyzer.com/",
        note: "تعلم تصميم وتطوير نماذج الأعمال واختبار الاستراتيجيات وتحويلها إلى مبادرات قابلة للتنفيذ.",
      },
      {
        id: "knowledge-9",
        title: "Balanced Scorecard Institute — Strategy Execution",
        url: "https://balancedscorecard.org/solutions/strategy-execution/",
        note: "دراسة كيفية تحويل الخطة الاستراتيجية إلى أهداف ومبادرات ومؤشرات ومسؤوليات وآليات متابعة.",
      },
      {
        id: "knowledge-10",
        title: "World Economic Forum — Strategic Intelligence",
        url: "https://intelligence.weforum.org/",
        note: "متابعة الاتجاهات العالمية والتغيرات الاقتصادية والتكنولوجية والجيوسياسية وتأثيرها على استراتيجيات المؤسسات.",
      },
      {
        id: "knowledge-11",
        title: "OECD — Economic Outlook",
        url: "https://www.oecd.org/en/topics/economic-outlook.html",
        note: "تحليل المؤشرات الاقتصادية والتوقعات والاتجاهات التي تساعد في تقييم المخاطر والفرص الاستراتيجية.",
      },
      {
        id: "knowledge-12",
        title: "World Bank — Data",
        url: "https://data.worldbank.org/",
        note: "الوصول إلى بيانات اقتصادية وسكانية وتنموية لدعم تحليل الأسواق وتقييم فرص التوسع الجغرافي.",
      },
      {
        id: "knowledge-13",
        title: "IMF — World Economic Outlook",
        url: "https://www.imf.org/en/Publications/WEO",
        note: "تقارير وتوقعات اقتصادية تساعد في فهم التضخم والنمو والأسواق والمخاطر الاقتصادية.",
      },
      {
        id: "knowledge-14",
        title: "Strategy Management Group — Strategic Planning Resources",
        url: "https://balancedscorecard.org/",
        note: "مراجع عن Strategic Planning وStrategy Maps وBalanced Scorecard وPerformance Management.",
      },
      {
        id: "knowledge-15",
        title: "Corporate Finance Institute — Business Strategy",
        url: "https://corporatefinanceinstitute.com/resources/management/",
        note: "دروس في الإدارة والاستراتيجية وتحليل الأعمال والأداء المالي والتخطيط واتخاذ القرارات.",
      },
      {
        id: "knowledge-16",
        title: "Anaplan — Connected Planning",
        url: "https://www.anaplan.com/",
        note: "التعرف على الربط بين الخطط الاستراتيجية والميزانيات والتوقعات والموارد والسيناريوهات.",
      },
      {
        id: "knowledge-17",
        title: "Gartner — Strategy and Leadership Insights",
        url: "https://www.gartner.com/en/insights",
        note: "أبحاث واتجاهات تساعد القيادات في تقييم الأولويات والمخاطر والقدرات والتحولات المؤسسية.",
      },
      {
        id: "knowledge-18",
        title:
          "Harvard Business School — Institute for Strategy and Competitiveness",
        url: "https://www.isc.hbs.edu/",
        note: "دراسة الاستراتيجية التنافسية وتحليل الصناعة وPorter's Five Forces وخلق القيمة والميزة التنافسية.",
      },
      {
        id: "knowledge-19",
        title:
          "The Institute of Strategy and Competitiveness — Strategy Resources",
        url: "https://www.isc.hbs.edu/strategy/Pages/default.aspx",
        note: "فهم كيفية بناء استراتيجية متماسكة تعتمد على اختيار موقع تنافسي واضح وأنشطة متكاملة.",
      },
      {
        id: "knowledge-20",
        title: "Harvard Business Review — Strategy Execution",
        url: "https://hbr.org/topic/subject/strategy-execution",
        note: "التعرف على تحديات تنفيذ الاستراتيجية وربط الأهداف بالموارد والمسؤوليات وقياس الأداء.",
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
          title: "Ansoff Matrix",
          year: 1957,
          url: "",
          note: "تحديد مسارات نمو الشركة من خلال اختراق السوق وتطوير السوق وتطوير المنتجات والتنويع، وتقييم المخاطر والفرص المرتبطة بكل مسار.",
        },
        {
          id: "before-2",
          title: "BCG Growth-Share Matrix",
          year: 1970,
          url: "",
          note: "تحليل محفظة المنتجات ووحدات الأعمال وفق معدل نمو السوق والحصة السوقية النسبية، لتحديد أولويات الاستثمار والتوسع أو تقليل الإنفاق.",
        },
        {
          id: "before-3",
          title: "OKRs (Objectives and Key Results)",
          year: 1970,
          url: "",
          note: "تحويل التوجهات الاستراتيجية إلى Objectives واضحة وKey Results قابلة للقياس، وربط أولويات الإدارات ومتابعة التقدم بصورة دورية.",
        },
        {
          id: "before-4",
          title: "Porter's Five Forces",
          year: 1979,
          url: "",
          note: "تحليل جاذبية الصناعة وشدة المنافسة من خلال المنافسين الحاليين والداخلين الجدد والمنتجات البديلة وقوة الموردين والعملاء.",
        },
        {
          id: "before-5",
          title: "Porter's Generic Competitive Strategies",
          year: 1980,
          url: "",
          note: "تحديد أسلوب المنافسة المناسب للشركة من خلال قيادة التكلفة أو التمايز أو التركيز على شريحة سوقية محددة.",
        },
        {
          id: "before-6",
          title: "Value Chain Analysis",
          year: 1985,
          url: "",
          note: "تحليل الأنشطة الأساسية والداعمة داخل الشركة لتحديد مصادر القيمة والتكلفة والميزة التنافسية وفرص تحسين الكفاءة والربحية.",
        },
        {
          id: "before-7",
          title: "Balanced Scorecard",
          year: 1992,
          url: "",
          note: "ترجمة الاستراتيجية إلى أهداف ومؤشرات ومبادرات من خلال أربعة أبعاد: المالي والعملاء والعمليات الداخلية والتعلم والنمو.",
        },
        {
          id: "before-8",
          title: "Strategic Planning & Alignment",
          year: null,
          url: "",
          note: "تحويل رؤية الشركة ورسالتها إلى Strategic Objectives وأولويات واضحة، والتأكد من توافق خطط الإدارات والموارد مع الاتجاه الاستراتيجي.",
        },
        {
          id: "before-9",
          title: "Strategy Execution Management",
          year: null,
          url: "",
          note: "متابعة تحويل الاستراتيجية إلى مبادرات وبرامج تنفيذية، وتحديد المسؤوليات والموارد والجداول الزمنية ومراحل الإنجاز.",
        },
        {
          id: "before-10",
          title: "Strategic Performance Management",
          year: null,
          url: "",
          note: "إنشاء نظام لمتابعة الأداء الاستراتيجي من خلال KPIs وTargets وPerformance Reviews، وتحليل الفجوات بين النتائج الفعلية والمستهدفة.",
        },
        {
          id: "before-11",
          title: "Strategy Maps",
          year: null,
          url: "",
          note: "توضيح العلاقات بين الأهداف الاستراتيجية وكيف تؤثر القدرات والعمليات الداخلية ونتائج العملاء في تحقيق النتائج المالية.",
        },
        {
          id: "before-12",
          title: "Strategic Initiative Portfolio Management",
          year: null,
          url: "",
          note: "إدارة محفظة المبادرات الاستراتيجية وتقييمها وترتيبها حسب القيمة المتوقعة والتكلفة والمخاطر والموارد والارتباط بأهداف الشركة.",
        },
        {
          id: "before-13",
          title: "Strategic Resource Allocation",
          year: null,
          url: "",
          note: "توزيع الميزانيات والموارد البشرية والتقنية بين الإدارات والمبادرات وفق الأولويات والعائد المتوقع والقدرة التنفيذية.",
        },
        {
          id: "before-14",
          title: "Enterprise Planning & Budget Alignment",
          year: null,
          url: "",
          note: "ربط الأهداف الاستراتيجية بالميزانيات والخطط المالية والتشغيلية، والتأكد من أن الموارد المخصصة تدعم الأولويات المعتمدة.",
        },
        {
          id: "before-15",
          title: "Scenario Planning",
          year: null,
          url: "",
          note: "إعداد سيناريوهات مستقبلية متعددة واختبار تأثير التغيرات الاقتصادية والتنافسية والتكنولوجية على أهداف الشركة وخططها.",
        },
        {
          id: "before-16",
          title: "Strategic Risk Management",
          year: null,
          url: "",
          note: "تحديد المخاطر التي قد تعطل تنفيذ الاستراتيجية، وتقييم احتمالاتها وتأثيراتها ووضع خطط الاستجابة والتخفيف.",
        },
        {
          id: "before-17",
          title: "Change Management",
          year: null,
          url: "",
          note: "إدارة التغييرات التنظيمية والثقافية والتشغيلية المطلوبة لتنفيذ الاستراتيجية، والتعامل مع مقاومة التغيير وقياس مستوى التبني.",
        },
        {
          id: "before-18",
          title: "Cross-Functional Governance",
          year: null,
          url: "",
          note: "تنظيم التعاون بين الإدارات وتحديد صلاحيات اتخاذ القرار وآليات التصعيد ومراجعة المبادرات وحل التعارض بين الأولويات.",
        },
        {
          id: "before-19",
          title: "Executive & Board Reporting",
          year: null,
          url: "",
          note: "إعداد تقارير دورية للإدارة العليا ومجلس الإدارة توضح الأداء الاستراتيجي والانحرافات والمخاطر والقرارات المطلوبة.",
        },
        {
          id: "before-20",
          title: "Strategy Review & Corrective Actions",
          year: null,
          url: "",
          note: "قيادة المراجعات الاستراتيجية الدورية، وتحليل أسباب التأخر أو ضعف الأداء، وتحديد الإجراءات التصحيحية وتحديث الأولويات عند الحاجة.",
        },
        {
          id: "before-21",
          title: "Strategic KPI Framework",
          year: null,
          url: "",
          note: "تحديد مؤشرات الأداء المناسبة مثل Strategy Execution Rate وStrategic Initiative Completion وRevenue Growth وMarket Share وROI وForecast Accuracy وBudget Variance.",
        },
        {
          id: "before-22",
          title: "Business Model & Growth Strategy",
          year: null,
          url: "",
          note: "تقييم نموذج العمل وفرص النمو والتوسع الجغرافي وتطوير المنتجات والشراكات، وربط القرارات بقدرات الشركة والعائد المتوقع.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Project",
          year: 1984,
          url: "https://www.microsoft.com/en-us/microsoft-365/project/project-management-software",
          note: "تخطيط البرامج والمشروعات المرتبطة بالاستراتيجية ومتابعة الجداول الزمنية والموارد والاعتماديات ومراحل التنفيذ.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "بناء النماذج المالية والاستراتيجية وتحليل البيانات والميزانيات والتوقعات ومقارنة السيناريوهات وقياس الانحرافات.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد Strategic Presentations وExecutive Briefings وعرض النتائج والتوصيات والمخاطر على الإدارة العليا ومجلس الإدارة.",
        },
        {
          id: "tool-4",
          title: "Salesforce",
          year: 1999,
          url: "https://www.salesforce.com/",
          note: "استخدام بيانات العملاء والمبيعات والفرص التجارية لفهم الأداء وتحديد فرص النمو وتطوير الأسواق والقطاعات المستهدفة.",
        },
        {
          id: "tool-5",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "متابعة المبادرات والمشروعات والمهام المرتبطة بالأهداف الاستراتيجية، خصوصًا في المؤسسات التقنية وفرق المنتجات والتحول الرقمي.",
        },
        {
          id: "tool-6",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل البيانات وتصميم لوحات معلومات تفاعلية تساعد الإدارة على فهم الأداء والاتجاهات والعلاقات بين مؤشرات الشركة.",
        },
        {
          id: "tool-7",
          title: "Workday Adaptive Planning",
          year: 2003,
          url: "https://www.workday.com/en-us/products/adaptive-planning/overview.html",
          note: "إعداد الخطط المالية والتشغيلية والتوقعات وتحليل الفروقات ومقارنة السيناريوهات لدعم القرارات المتعلقة بالموارد والاستثمار. بدأ المنتج باسم Adaptive Planning قبل استحواذ Workday على الشركة.",
        },
        {
          id: "tool-8",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "التعاون في إعداد الخطط والجداول والتوقعات وتحليل الميزانيات ومتابعة مؤشرات الأداء مع الفرق المختلفة.",
        },
        {
          id: "tool-9",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل تغير اهتمام الجمهور بالموضوعات والمنتجات والأسواق عبر الزمن والمناطق الجغرافية، كمؤشر مساعد لفهم اتجاهات السوق.",
        },
        {
          id: "tool-10",
          title: "Google Slides",
          year: 2007,
          url: "https://workspace.google.com/products/slides/",
          note: "إعداد العروض التنفيذية ومشاركة الخطط والتوصيات ونتائج مراجعات الأداء مع أصحاب المصلحة.",
        },
        {
          id: "tool-11",
          title: "Crunchbase",
          year: 2007,
          url: "https://www.crunchbase.com/",
          note: "البحث عن الشركات والمنافسين والاستثمارات وجولات التمويل والمستثمرين لفهم تحركات السوق والقطاعات الناشئة.",
        },
        {
          id: "tool-12",
          title: "Statista",
          year: 2007,
          url: "https://www.statista.com/",
          note: "الوصول إلى إحصاءات وتقارير السوق والصناعة والمستهلكين لدعم أبحاث السوق والتخطيط، مع الرجوع إلى المصادر الأصلية للتحقق من البيانات.",
        },
        {
          id: "tool-13",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "تنظيم المبادرات الاستراتيجية وتحديد المسؤوليات والمواعيد ومتابعة تنفيذ الخطط والاعتماديات بين الفرق.",
        },
        {
          id: "tool-14",
          title: "ClearPoint Strategy",
          year: null,
          url: "https://www.clearpointstrategy.com/",
          note: "إدارة الخطط الاستراتيجية وBalanced Scorecard وOKRs وKPIs والتقارير التنفيذية ومتابعة المبادرات. سنة إطلاق المنتج غير مؤكدة هنا.",
        },
        {
          id: "tool-15",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "رسم خرائط الاستراتيجية والهياكل التنظيمية والعمليات والعلاقات بين الأهداف والمبادرات وتوضيح الاعتماديات.",
        },
        {
          id: "tool-16",
          title: "Strategyzer",
          year: 2010,
          url: "https://www.strategyzer.com/",
          note: "استخدام Business Model Canvas وValue Proposition Canvas لتحليل نماذج الأعمال وتطوير المبادرات والفرص الاستراتيجية. تأسست Strategyzer في 2010، بينما ظهرت أدواتها الأساسية قبل ذلك.",
        },
        {
          id: "tool-17",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "إدارة ورش التخطيط الاستراتيجي ورسم Strategy Maps وتحليل أصحاب المصلحة وتنظيم المبادرات والتعاون بين الإدارات.",
        },
        {
          id: "tool-18",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "تنظيم المبادرات والبرامج الاستراتيجية وأصحاب المسؤولية ومؤشرات الأداء في قواعد بيانات مرنة قابلة للتخصيص.",
        },
        {
          id: "tool-19",
          title: "Dealroom",
          year: 2013,
          url: "https://dealroom.co/",
          note: "تحليل منظومات الشركات الناشئة والاستثمارات والأسواق والتقنيات والفرص التجارية لدعم قرارات النمو والتوسع.",
        },
        {
          id: "tool-20",
          title: "Cascade Strategy",
          year: 2014,
          url: "https://www.cascade.app/",
          note: "منصة لإدارة الاستراتيجية وتنفيذها، وربط الأهداف والمبادرات ومؤشرات الأداء ومتابعة التقدم عبر الفرق. تأسست الشركة في 2014.",
        },
        {
          id: "tool-21",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://powerbi.microsoft.com/",
          note: "إنشاء Dashboards لمتابعة KPIs والأداء المالي والتشغيلي وتقدم المبادرات الاستراتيجية ومقارنة النتائج الفعلية بالمستهدف.",
        },
        {
          id: "tool-22",
          title: "SAP Analytics Cloud",
          year: 2015,
          url: "https://www.sap.com/products/technology-platform/cloud-analytics.html",
          note: "التخطيط والتحليلات ولوحات المعلومات والتوقعات لدعم قرارات الإدارة ومتابعة الأداء المؤسسي. ظهر المنتج أولًا باسم SAP Cloud for Planning وSAP Cloud for Analytics قبل اعتماد اسم SAP Analytics Cloud.",
        },
        {
          id: "tool-23",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير ولوحات معلومات تربط مصادر البيانات المختلفة وتعرض مؤشرات الأداء والتسويق والمبيعات. أُطلق باسم Google Data Studio في 2016.",
        },
        {
          id: "tool-24",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق الخطط الاستراتيجية ومحاضر الاجتماعات والقرارات والمبادرات ومكتبة المعرفة المؤسسية ومتابعة المسؤوليات.",
        },
        {
          id: "tool-25",
          title: "Pigment",
          year: 2019,
          url: "https://www.pigment.com/",
          note: "التخطيط المؤسسي وتحليل السيناريوهات وربط الأداء المالي والتشغيلي بالقرارات الاستراتيجية وبناء توقعات متكاملة.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "AlphaSense",
          year: 2011,
          url: "https://www.alpha-sense.com/",
          note: "منصة استخبارات سوقية مدعومة بالذكاء الاصطناعي، تساعد في البحث داخل تقارير الشركات ومكالمات الأرباح والأبحاث والمستندات السوقية، واستخراج المعلومات والإشارات التي تدعم Strategic Intelligence. تأسست الشركة في 2011.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل التقارير الاستراتيجية وتلخيص الأبحاث، ومقارنة السيناريوهات، واستخراج المخاطر والافتراضات، وصياغة مسودات التوصيات والعروض التنفيذية. يجب التحقق من البيانات والمصادر قبل اعتماد القرارات.",
        },
        {
          id: "ai-3",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تحليل ملفات Excel والتقارير، وتلخيص اجتماعات الإدارة، وإعداد العروض التنفيذية في PowerPoint اعتمادًا على بيانات ومستندات المؤسسة المتاحة.",
        },
        {
          id: "ai-4",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات الاستراتيجية الطويلة والتقارير المالية ودراسات السوق، واستخراج التناقضات والمخاطر والافتراضات ومقارنة البدائل.",
        },
        {
          id: "ai-5",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث وتحليل المعلومات وتلخيص التقارير ودراسة الاتجاهات وإعداد مسودات الخطط والعروض الاستراتيجية، مع مراجعة دقة المصادر والأرقام.",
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
        title: "Annual Strategic Planning",
        note: "أنشئ خطة استراتيجية سنوية لشركة، وحدد الرؤية والأهداف طويلة الأجل والأولويات الاستراتيجية والنتائج المطلوب تحقيقها، ثم حوّلها إلى مبادرات قابلة للتنفيذ.",
      },
      {
        id: "practice-2",
        title: "Corporate Strategy Development",
        note: "ضع استراتيجية مؤسسية لشركة تعمل في أكثر من قطاع، وحدد الأسواق والأنشطة التي يجب أن تستثمر فيها الشركة أو تتوسع فيها أو تعيد هيكلتها أو تتوقف عنها.",
      },
      {
        id: "practice-3",
        title: "Strategic Situation Assessment",
        note: "قيّم الوضع الحالي للشركة من خلال تحليل الأداء المالي والتشغيلي والسوقي والقدرات الداخلية، ثم حدد أهم نقاط القوة والضعف والفرص والمخاطر.",
      },
      {
        id: "practice-4",
        title: "PESTLE Strategic Assessment",
        note: "حلل العوامل السياسية والاقتصادية والاجتماعية والتكنولوجية والقانونية والبيئية التي قد تؤثر على استراتيجية الشركة خلال السنوات القادمة، وحدد تأثير كل عامل على القرارات.",
      },
      {
        id: "practice-5",
        title: "Competitive Positioning Strategy",
        note: "حلل المنافسين الرئيسيين ومصادر ميزتهم التنافسية، ثم حدد موقع الشركة في السوق والخيارات المتاحة لتحسين قدرتها على المنافسة.",
      },
      {
        id: "practice-6",
        title: "Strategic SWOT Workshop",
        note: "قم بإدارة ورشة SWOT مع القيادات والإدارات المختلفة، وحوّل النتائج من قائمة ملاحظات عامة إلى اختيارات استراتيجية ومبادرات لها أولويات ومسؤوليات.",
      },
      {
        id: "practice-7",
        title: "Strategic Objectives Design",
        note: "حوّل التوجه العام للشركة إلى أهداف استراتيجية محددة، واربط كل هدف بنتيجة قابلة للقياس وموعد مستهدف ومالك مسؤول عن تحقيقه.",
      },
      {
        id: "practice-8",
        title: "Strategy Map Development",
        note: "صمم Strategy Map يوضح العلاقة بين الأهداف المالية وأهداف العملاء والعمليات الداخلية والتعلم والنمو، وكيف تساهم هذه الأهداف في تحقيق الاستراتيجية.",
      },
      {
        id: "practice-9",
        title: "Balanced Scorecard Implementation",
        note: "أنشئ Balanced Scorecard للشركة، وحدد الأهداف والمؤشرات والمستهدفات والمبادرات في المنظورات الأربعة، ثم صمم آلية دورية لمراجعة النتائج.",
      },
      {
        id: "practice-10",
        title: "Strategic KPI Framework",
        note: "صمم إطار KPIs يربط بين الأهداف الاستراتيجية والأداء الفعلي، مع تحديد طريقة الحساب ومصدر البيانات والمسؤولية ودورية القياس لكل مؤشر.",
      },
      {
        id: "practice-11",
        title: "Strategy Execution Roadmap",
        note: "حوّل الخطة الاستراتيجية إلى Roadmap ربع سنوي، وحدد المبادرات والمراحل والاعتماديات والموارد والمسؤولين ونقاط مراجعة التقدم.",
      },
      {
        id: "practice-12",
        title: "Strategic Initiative Portfolio",
        note: "أنشئ قائمة بالمبادرات الاستراتيجية المقترحة، وقارن بينها حسب القيمة المتوقعة والتكلفة والجهد والمخاطر والتوافق مع الأهداف، ثم حدد ترتيب التنفيذ.",
      },
      {
        id: "practice-13",
        title: "Strategic Resource Allocation",
        note: "وزّع الميزانية والموارد البشرية والتقنية على المبادرات الاستراتيجية، مع تبرير التخصيص بناءً على الأولوية والعائد المتوقع والقدرة التنفيذية.",
      },
      {
        id: "practice-14",
        title: "Strategic Budget Alignment",
        note: "راجع الميزانية السنوية وقارنها بالأولويات الاستراتيجية، وحدد ما إذا كانت الموارد المالية المخصصة تدعم الأهداف أم توجد فجوات بين الخطة والميزانية.",
      },
      {
        id: "practice-15",
        title: "Scenario Planning",
        note: "أنشئ ثلاثة سيناريوهات لمستقبل الشركة: متفائل وأساسي ومتحفظ، مع تحديد الافتراضات والمؤشرات المبكرة والقرارات المطلوبة في كل سيناريو.",
      },
      {
        id: "practice-16",
        title: "Strategic Risk Management",
        note: "أنشئ Strategic Risk Register يتضمن المخاطر الاستراتيجية واحتمالية حدوثها وتأثيرها ومؤشرات الإنذار المبكر وخطط الاستجابة والجهة المسؤولة.",
      },
      {
        id: "practice-17",
        title: "Market Expansion Strategy",
        note: "قيّم دخول الشركة إلى سوق جغرافي جديد، وادرس حجم السوق والمنافسة والطلب والتكاليف والمتطلبات التنظيمية والقدرات المطلوبة قبل التوصية بالدخول.",
      },
      {
        id: "practice-18",
        title: "Growth Strategy Design",
        note: "طور خطة نمو للشركة باستخدام خيارات مثل زيادة الحصة السوقية وتطوير المنتجات ودخول أسواق جديدة وتنويع الأنشطة، وحدد أفضل مسار بناءً على الأدلة.",
      },
      {
        id: "practice-19",
        title: "Strategic Business Case",
        note: "أعد Business Case لمبادرة استراتيجية كبيرة، واشرح المشكلة والفرصة والبدائل والتكلفة والعائد المتوقع والمخاطر والموارد والنتائج القابلة للقياس.",
      },
      {
        id: "practice-20",
        title: "Build vs Buy vs Partner Analysis",
        note: "قيّم ما إذا كان الأفضل بناء قدرة أو منتج داخليًا أو شراء حل جاهز أو الدخول في شراكة، وقارن الخيارات من حيث التكلفة والوقت والمخاطر والميزة التنافسية.",
      },
      {
        id: "practice-21",
        title: "Strategic Partnership Evaluation",
        note: "قيّم شريكًا استراتيجيًا محتملًا من حيث التوافق مع أهداف الشركة والقدرات التي يضيفها والقيمة المشتركة والمخاطر وشروط التعاون.",
      },
      {
        id: "practice-22",
        title: "M&A Strategic Fit Assessment",
        note: "حلل مدى توافق شركة مستهدفة للاستحواذ مع استراتيجية المؤسسة، وادرس التكامل التشغيلي والمالي والفرص المتوقعة ومخاطر عدم تحقق Synergies.",
      },
      {
        id: "practice-23",
        title: "Operating Model Alignment",
        note: "راجع الهيكل التشغيلي وتوزيع المسؤوليات والعمليات وآليات اتخاذ القرار، وحدد التعديلات المطلوبة حتى يصبح Operating Model داعمًا للاستراتيجية.",
      },
      {
        id: "practice-24",
        title: "Strategic Transformation Program",
        note: "صمم برنامج تحول مؤسسي يتضمن الوضع الحالي والمستهدف ومراحل التحول والمبادرات والموارد والحوكمة ومؤشرات قياس النجاح.",
      },
      {
        id: "practice-25",
        title: "Strategy Governance Framework",
        note: "ضع نظام حوكمة لمتابعة الاستراتيجية، وحدد صلاحيات اتخاذ القرار والاجتماعات الدورية وآلية التصعيد ومسؤوليات ملاك المبادرات.",
      },
      {
        id: "practice-26",
        title: "Executive Strategy Review",
        note: "جهّز مراجعة استراتيجية للإدارة العليا تعرض التقدم مقابل الأهداف والانحرافات والمخاطر والقرارات التي تحتاج إلى موافقة أو تدخل.",
      },
      {
        id: "practice-27",
        title: "Cross-Functional Alignment",
        note: "نظّم جلسة بين الإدارات المالية والتشغيلية والتجارية والتقنية لتوحيد فهم الأولويات الاستراتيجية وحل التعارضات بين الخطط والموارد.",
      },
      {
        id: "practice-28",
        title: "Strategic Performance Dashboard",
        note: "صمم Dashboard تعرض تقدم الأهداف والمبادرات وKPIs والميزانية والمخاطر، مع توضيح حالة كل مؤشر والاتجاهات التي تستدعي تدخل الإدارة.",
      },
      {
        id: "practice-29",
        title: "Strategy Refresh Assessment",
        note: "راجع الاستراتيجية الحالية في ضوء تغيرات السوق والأداء والافتراضات، وحدد ما يجب الاستمرار فيه أو تعديله أو إيقافه.",
      },
      {
        id: "practice-30",
        title: "Strategic Change Management",
        note: "ضع خطة لإدارة التغيير الناتج عن مبادرة استراتيجية، تشمل أصحاب المصلحة والتواصل والتدريب ومقاومة التغيير ومؤشرات تبني التغيير.",
      },
      {
        id: "practice-31",
        title: "Strategic Value Realization",
        note: "تابع ما إذا كانت المبادرات الاستراتيجية تحقق القيمة المتوقعة، وقارن المنافع الفعلية بالمستهدفات والتكاليف، وحدد أسباب فجوات القيمة.",
      },
      {
        id: "practice-32",
        title: "End-to-End Strategy Management Simulation",
        note: "نفّذ محاكاة متكاملة تبدأ بتحليل وضع الشركة وصياغة الاستراتيجية وتحديد الأهداف والمبادرات والميزانية والموارد، ثم إدارة التنفيذ ومراجعة KPIs ورفع تقرير نهائي للإدارة العليا.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Strategic Goals Are Too Vague",
        note: "الإدارة تحدد أهدافًا مثل أن نصبح الأفضل في السوق دون تعريف واضح لمعنى النجاح. عالج المشكلة بتحويل التوجهات العامة إلى نتائج محددة ومؤشرات ومستهدفات ومواعيد ومسؤوليات.",
      },
      {
        id: "troubleshooting-2",
        title: "Strategy Is Not Aligned with Business Reality",
        note: "الخطة الاستراتيجية تفترض قدرات أو موارد غير متاحة حاليًا. أعد تقييم القدرات والميزانية والقيود التشغيلية، ثم عدّل نطاق الخطة أو مراحل تنفيذها.",
      },
      {
        id: "troubleshooting-3",
        title: "Conflicting Strategic Priorities",
        note: "الإدارات تتنافس على الأولويات والموارد، وكل إدارة تعتبر مبادراتها الأكثر أهمية. استخدم معايير موحدة لتقييم القيمة والتأثير والتكلفة والمخاطر، ثم ارفع القرارات المتعارضة للجهة صاحبة الصلاحية.",
      },
      {
        id: "troubleshooting-4",
        title: "Too Many Strategic Initiatives",
        note: "الشركة تطلق مبادرات كثيرة في وقت واحد، ما يؤدي إلى تشتيت الموارد وتأخر التنفيذ. راجع المحفظة الاستراتيجية، وأوقف أو أجّل المبادرات الأقل قيمة، وركز على عدد يمكن تنفيذه بفاعلية.",
      },
      {
        id: "troubleshooting-5",
        title: "Strategy Execution Gap",
        note: "الخطة معتمدة لكن لا تتحول إلى أنشطة ونتائج فعلية. افحص وضوح ملاك المبادرات والموارد والمواعيد والاعتماديات وآلية المتابعة، ثم أنشئ خطة تنفيذ بمسؤوليات ومراحل واضحة.",
      },
      {
        id: "troubleshooting-6",
        title: "KPIs Do Not Reflect Strategic Objectives",
        note: "المؤشرات تقيس أنشطة يومية لكنها لا توضح مدى التقدم نحو الأهداف الاستراتيجية. اربط كل KPI بنتيجة استراتيجية محددة، وراجع ما إذا كان يقيس Outcome أم مجرد Output أو Activity.",
      },
      {
        id: "troubleshooting-7",
        title: "Departments Use Different KPI Definitions",
        note: "كل إدارة تحسب المؤشر نفسه بطريقة مختلفة، فتظهر أرقام متعارضة في التقارير. أنشئ KPI Dictionary يحدد التعريف والمعادلة ومصدر البيانات والمالك ودورية التحديث.",
      },
      {
        id: "troubleshooting-8",
        title: "Strategic Dashboard Shows Inconsistent Results",
        note: "لوحة الأداء تعرض أرقامًا مختلفة عن التقارير المالية أو التشغيلية. تحقق من مصادر البيانات وتوقيت التحديث والفلاتر وقواعد الحساب، واعتمد مصدرًا موحدًا لكل مؤشر.",
      },
      {
        id: "troubleshooting-9",
        title: "Strategic Initiatives Keep Missing Deadlines",
        note: "المبادرات تتأخر باستمرار بسبب الاعتماديات أو نقص الموارد أو عدم وضوح المسؤوليات. حلل أسباب التأخير، وحدد المسار الحرج، وأعد توزيع الموارد أو عدّل الجدول بموافقة أصحاب القرار.",
      },
      {
        id: "troubleshooting-10",
        title: "Budget Is Not Supporting the Strategy",
        note: "الميزانية المعتمدة لا تعكس الأولويات الاستراتيجية. قارن الإنفاق بالمبادرات ذات القيمة الأعلى، وحدد فجوات التمويل، وقدم بدائل لإعادة التخصيص أو تعديل نطاق التنفيذ.",
      },
      {
        id: "troubleshooting-11",
        title: "Strategic Forecasts Are Repeatedly Inaccurate",
        note: "التوقعات لا تتوافق مع النتائج الفعلية بسبب افتراضات ضعيفة أو تغيرات غير محسوبة. راجع نموذج التوقعات ومصادر البيانات والافتراضات، وقارن التوقعات السابقة بالنتائج لتصحيح المنهجية.",
      },
      {
        id: "troubleshooting-12",
        title: "Market Conditions Have Changed",
        note: "تغيرت ظروف السوق أو المنافسة أو القوانين بعد اعتماد الخطة. قيّم تأثير التغير على الافتراضات والأهداف والمبادرات، وحدد ما إذا كان يستدعي تعديل الاستراتيجية أو طريقة تنفيذها.",
      },
      {
        id: "troubleshooting-13",
        title: "Competitor Introduces a Disruptive Offering",
        note: "منافس يطلق منتجًا أو نموذج أعمال يهدد موقع الشركة. حلل أثر العرض الجديد على العملاء والأسعار والقيمة التنافسية، ثم قيّم خيارات الاستجابة دون اتخاذ قرارات متسرعة.",
      },
      {
        id: "troubleshooting-14",
        title: "Growth Strategy Is Not Profitable",
        note: "الإيرادات تنمو لكن الهوامش أو التدفقات النقدية تتراجع. حلل Unit Economics وتكلفة اكتساب العملاء والتكاليف التشغيلية وهوامش المنتجات، وحدد مصادر النمو غير المربح.",
      },
      {
        id: "troubleshooting-15",
        title: "Market Expansion Underperforms",
        note: "السوق الجديد لا يحقق المبيعات أو الحصة السوقية المستهدفة. راجع فرضيات حجم السوق والطلب والتسعير وقنوات التوزيع والمنافسة والقدرات المحلية، ثم حدد تعديل خطة الدخول أو إيقافها.",
      },
      {
        id: "troubleshooting-16",
        title: "Strategic Assumptions Are No Longer Valid",
        note: "القرارات مبنية على افتراضات قديمة عن العملاء أو المنافسين أو التكاليف. أنشئ سجلًا للافتراضات، واختبر الأكثر تأثيرًا، وحدد إشارات مبكرة تستدعي مراجعتها.",
      },
      {
        id: "troubleshooting-17",
        title: "Leadership Disagrees on Strategic Direction",
        note: "القيادات تختلف حول الأسواق أو المنتجات أو أولويات النمو. اعرض البدائل على أساس الأدلة والعوائد والمخاطر والقدرات، وسهّل عملية الوصول إلى قرار موثق بدلًا من تحويل الخلاف إلى نقاش شخصي.",
      },
      {
        id: "troubleshooting-18",
        title: "Middle Management Does Not Support the Strategy",
        note: "المديرون لا يترجمون الأهداف الاستراتيجية إلى خطط إداراتهم. وضّح أثر الاستراتيجية على كل إدارة، واربط أهداف المديرين بالمبادرات المشتركة، وعالج فجوات الفهم والموارد والصلاحيات.",
      },
      {
        id: "troubleshooting-19",
        title: "Initiative Ownership Is Unclear",
        note: "عدة إدارات تشارك في مبادرة واحدة دون وجود مسؤول نهائي عن النتيجة. حدد Accountable Owner واضحًا، ووزع أدوار التنفيذ والاستشارة والموافقة باستخدام RACI أو آلية حوكمة مناسبة.",
      },
      {
        id: "troubleshooting-20",
        title: "Strategic Risks Are Identified Too Late",
        note: "المخاطر تظهر بعد أن تؤثر بالفعل على النتائج. أنشئ Risk Register بمؤشرات إنذار مبكر وحدود تصعيد ومسؤوليات وخطط استجابة، وراجع المخاطر في اجتماعات الأداء.",
      },
      {
        id: "troubleshooting-21",
        title: "Transformation Program Faces Resistance",
        note: "الموظفون والمديرون يقاومون تغيير العمليات أو الهيكل أو أنظمة العمل. حدد مصادر المقاومة، واشرح أسباب التغيير وتأثيره، ووفّر التدريب والدعم وآليات قياس التبني.",
      },
      {
        id: "troubleshooting-22",
        title: "Strategic Transformation Is Not Delivering Benefits",
        note: "المشروع يحقق مخرجات تقنية أو تشغيلية دون تحقيق المنافع التجارية المتوقعة. اربط كل مخرج بمؤشر Benefit Realization، وحدد المسؤول عن تحقيق القيمة بعد التسليم.",
      },
      {
        id: "troubleshooting-23",
        title: "Operating Model Conflicts with Strategy",
        note: "الهيكل والصلاحيات والعمليات الحالية تعطل الاتجاه الاستراتيجي الجديد. حلل نقاط التعارض، وصمم تعديلات في الحوكمة والعمليات والقدرات دون إعادة هيكلة غير ضرورية.",
      },
      {
        id: "troubleshooting-24",
        title: "Strategic Partnership Fails to Deliver Value",
        note: "الشراكة لا تحقق الإيرادات أو الوصول إلى السوق أو القدرات المتوقعة. راجع مؤشرات الشراكة والالتزامات والأدوار والاقتصاديات، ثم تفاوض على خطة تصحيح أو إنهاء منظم.",
      },
      {
        id: "troubleshooting-25",
        title: "M&A Synergies Are Not Realized",
        note: "الاستحواذ تم لكن الوفورات أو فرص النمو المتوقعة لم تتحقق. راجع خطة التكامل وملاك المنافع والاعتماديات والثقافة والأنظمة، وافصل بين أسباب التقييم الخاطئ ومشكلات التنفيذ.",
      },
      {
        id: "troubleshooting-26",
        title: "Strategy Depends on a Single Critical Capability",
        note: "نجاح الخطة يتوقف على قدرة أو فريق أو نظام لا يمكنه تلبية الطلب. حدد فجوة القدرة، وقارن خيارات التطوير الداخلي والتوظيف والشراكة والاستعانة بمصادر خارجية.",
      },
      {
        id: "troubleshooting-27",
        title: "Executive Reports Are Too Operational",
        note: "التقارير تعرض تفاصيل مهام كثيرة ولا تساعد الإدارة على اتخاذ قرارات استراتيجية. اختصرها إلى النتائج والانحرافات والمخاطر والقرارات المطلوبة والتوصيات المدعومة بالأرقام.",
      },
      {
        id: "troubleshooting-28",
        title: "Management Reviews Do Not Lead to Decisions",
        note: "اجتماعات مراجعة الاستراتيجية تنتهي بعرض المؤشرات دون قرارات أو إجراءات. جهّز مسبقًا الاستثناءات والخيارات المطلوبة، ووثق القرار والمالك والموعد وآلية المتابعة.",
      },
      {
        id: "troubleshooting-29",
        title: "Strategic Plan Becomes Outdated",
        note: "الخطة لا تتم مراجعتها رغم تغير السوق والأداء والقدرات. ضع دورية مراجعة واضحة، وحدد أحداثًا تستدعي مراجعة استثنائية، واحتفظ بسجل للتعديلات وأسبابها.",
      },
      {
        id: "troubleshooting-30",
        title: "Strategy Team Is Seen as a Reporting Function",
        note: "الإدارات تنظر إلى فريق الاستراتيجية باعتباره جهة تجمع الأرقام وتعد العروض فقط. أعد توجيه العمل نحو تحليل أسباب النتائج وتقييم الخيارات وحل المعوقات ومتابعة تحقق القيمة بالتعاون مع أصحاب التنفيذ.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Business Analyst
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Strategic Objectives",
          url: "https://balancedscorecard.org/",
          note: "يبدأ اليوم بمراجعة الأهداف الاستراتيجية المعتمدة والتأكد من فهم الأولويات والمبادرات التي يعمل عليها الفريق، وأي تغييرات أو توجيهات صدرت من الإدارة.",
        },
        {
          id: "junior-day-2",
          title: "Monitor Strategic KPIs",
          url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
          note: "يتابع مؤشرات الأداء الاستراتيجية ويحدّث البيانات من الإدارات المختلفة، ويتحقق من القيم المتأخرة أو غير المتسقة قبل إدراجها في تقارير الأداء.",
        },
        {
          id: "junior-day-3",
          title: "Track Strategic Initiatives",
          url: "https://www.pmi.org/learning/library/strategic-project-office-aligning-portfolio-7026",
          note: "يتواصل مع ملاك المبادرات لمعرفة نسبة الإنجاز والمراحل المكتملة والعوائق والاعتماديات، ويسجل أي تأخير يحتاج إلى متابعة أو تصعيد.",
        },
        {
          id: "junior-day-4",
          title: "Prepare Performance Reports",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يجمع نتائج الأداء المالي والتشغيلي والاستراتيجي، ويقارن الفعلي بالمستهدف، ويجهز ملخصًا يوضح الانحرافات والاتجاهات المهمة.",
        },
        {
          id: "junior-day-5",
          title: "Analyze Performance Variances",
          url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
          note: "يفحص المؤشرات التي لم تحقق المستهدف، ويتعاون مع الإدارات لفهم أسباب الانحراف، ويفصل بين مشكلة في التنفيذ ومشكلة في الافتراضات أو المؤشر نفسه.",
        },
        {
          id: "junior-day-6",
          title: "Conduct Market Intelligence Review",
          url: "https://www.oecd.org/en/data.html",
          note: "يراقب تحركات المنافسين واتجاهات الصناعة والتغيرات الاقتصادية والتنظيمية، ويجمع المعلومات التي قد تؤثر على المبادرات أو القرارات الاستراتيجية.",
        },
        {
          id: "junior-day-7",
          title: "Support Strategic Planning Workshops",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يجهز البيانات والعروض ومحاور النقاش لورش التخطيط، ويسجل القرارات والملاحظات والافتراضات والمهام الناتجة عن الاجتماعات.",
        },
        {
          id: "junior-day-8",
          title: "Update Strategy Roadmap",
          url: "https://www.pmi.org/standards/governance",
          note: "يحدّث الجدول الزمني للمبادرات الاستراتيجية والمراحل والمسؤوليات والاعتماديات، ويتأكد من توافق التحديثات مع آخر القرارات المعتمدة.",
        },
        {
          id: "junior-day-9",
          title: "Coordinate with Department Managers",
          url: "https://www.pmi.org/learning/library/framework-aligning-strategy-execution-9349",
          note: "يتواصل مع مديري الإدارات لجمع تحديثات الخطط التشغيلية والموارد والمخاطر، ويتحقق من ارتباط أنشطتهم بالأهداف الاستراتيجية.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Strategic Analysis",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يحلل بيانات أو مبادرة محددة باستخدام Excel أو Power BI أو أدوات البحث، ويجهز النتائج والافتراضات ومصادر البيانات لمراجعتها مع مدير الاستراتيجية.",
        },
        {
          id: "junior-day-11",
          title: "Maintain Strategic Risk Register",
          url: "https://hr.un.org/sites/hr.un.org/files/4.5.1.6_Strategic%20Planning%20Guide_0.pdf",
          note: "يحدّث سجل المخاطر الاستراتيجية، ويتابع تغير احتمالية المخاطر وتأثيرها وخطط الاستجابة، ويرفع المخاطر الجديدة إلى المسؤول المختص.",
        },
        {
          id: "junior-day-12",
          title: "Support Budget and Resource Reviews",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يجمع بيانات الميزانيات والموارد الخاصة بالمبادرات، ويقارن التخصيصات بالاحتياجات الفعلية، ويساعد في تحديد فجوات التمويل أو القدرة التنفيذية.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Executive Presentation Materials",
          url: "https://www.pmi.org/learning/library/strategic-project-office-aligning-portfolio-7026",
          note: "يجهز شرائح العرض الخاصة بمراجعات الاستراتيجية، ويعرض المؤشرات والانحرافات والمخاطر والقرارات المطلوبة بصورة مختصرة وواضحة.",
        },
        {
          id: "junior-day-14",
          title: "Follow Up on Strategic Decisions",
          url: "https://www.pmi.org/standards/governance",
          note: "يراجع سجل القرارات الصادرة عن الاجتماعات، ويتأكد من تحديد المسؤولين والمواعيد، ويتابع الإجراءات المفتوحة حتى تظهر في تقارير التقدم.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Enterprise Strategic Performance",
          url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
          note: "يبدأ بمراجعة الأداء الاستراتيجي للمؤسسة ككل، ويربط نتائج الإيرادات والربحية والحصة السوقية والقدرات التشغيلية بالتوجهات والأهداف المعتمدة.",
        },
        {
          id: "senior-day-2",
          title: "Lead Strategic Performance Review",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يقود اجتماع مراجعة الأداء مع القيادات، ويناقش الانحرافات المهمة وأسبابها والقرارات المطلوبة، ويحدد الإجراءات التصحيحية وأصحاب المسؤولية.",
        },
        {
          id: "senior-day-3",
          title: "Evaluate Strategic Priorities",
          url: "https://www.pmi.org/learning/library/decisions-maximize-strategic-benefits-5842",
          note: "يراجع المبادرات والأولويات الحالية في ضوء التغيرات والنتائج والموارد، ويحدد ما يجب تسريعه أو إعادة تصميمه أو تأجيله أو إيقافه.",
        },
        {
          id: "senior-day-4",
          title: "Challenge Strategic Assumptions",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يفحص الافتراضات الأساسية التي تقوم عليها الخطة، مثل نمو السوق والتكاليف والطلب والقدرات، ويطلب أدلة محدثة قبل استمرار القرارات عالية التأثير.",
        },
        {
          id: "senior-day-5",
          title: "Align Strategy with Financial Planning",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يتعاون مع الإدارة المالية لمراجعة الميزانيات والتوقعات والتدفقات النقدية، والتأكد من أن الموارد المالية تدعم الأولويات الاستراتيجية.",
        },
        {
          id: "senior-day-6",
          title: "Lead Strategic Initiative Portfolio Reviews",
          url: "https://www.pmi.org/standards/governance",
          note: "يراجع محفظة المبادرات مع ملاكها، ويقيّم القيمة المحققة مقابل التكلفة والوقت والمخاطر، ويتخذ أو يرفع قرارات إعادة ترتيب الأولويات.",
        },
        {
          id: "senior-day-7",
          title: "Assess Market and Competitive Changes",
          url: "https://www.oecd.org/en/data.html",
          note: "يدرس التطورات المهمة في السوق والمنافسة والتكنولوجيا والتنظيمات، ويحدد انعكاساتها على موقع الشركة وخياراتها الاستراتيجية.",
        },
        {
          id: "senior-day-8",
          title: "Evaluate Growth and Expansion Opportunities",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يراجع فرص النمو ودخول الأسواق وتطوير المنتجات والشراكات، ويقارن البدائل من حيث العائد المتوقع والملاءمة الاستراتيجية والقدرة على التنفيذ.",
        },
        {
          id: "senior-day-9",
          title: "Resolve Cross-Functional Strategic Conflicts",
          url: "https://www.pmi.org/learning/library/framework-aligning-strategy-execution-9349",
          note: "يعالج التعارضات بين الإدارات حول الموارد والأولويات والاعتماديات، ويقود النقاش للوصول إلى قرارات تخدم أهداف المؤسسة ككل.",
        },
        {
          id: "senior-day-10",
          title: "Review Strategic Risks and Scenarios",
          url: "https://hr.un.org/sites/hr.un.org/files/4.5.1.6_Strategic%20Planning%20Guide_0.pdf",
          note: "يراجع المخاطر الرئيسية والسيناريوهات البديلة، ويتأكد من وجود مؤشرات إنذار مبكر وخطط استجابة واضحة للمخاطر التي قد تغير مسار الاستراتيجية.",
        },
        {
          id: "senior-day-11",
          title: "Oversee Transformation Programs",
          url: "https://www.pmi.org/learning/library/2019/04/07/15/52/guidelines-successful-benefits-realization-9909",
          note: "يتابع برامج التحول المؤسسي الكبرى، ويراجع الحوكمة والمنافع المتوقعة ومراحل التنفيذ ومقاومة التغيير، ويصعّد المعوقات التي تتطلب تدخلًا قياديًا.",
        },
        {
          id: "senior-day-12",
          title: "Lead Strategic Governance Meetings",
          url: "https://www.pmi.org/standards/governance",
          note: "يقود اجتماعات الحوكمة الاستراتيجية، ويتأكد من وضوح صلاحيات القرار والتزامات الإدارات وحالة المبادرات وآليات التصعيد والمتابعة.",
        },
        {
          id: "senior-day-13",
          title: "Advise Executive Leadership",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يعرض على الإدارة العليا بدائل استراتيجية مدعومة بالبيانات، ويوضح المفاضلات بين النمو والربحية والمخاطر والموارد والآثار طويلة الأجل.",
        },
        {
          id: "senior-day-14",
          title: "Manage Strategy Team Priorities",
          url: "https://www.pmi.org/learning/library/strategic-project-office-aligning-portfolio-7026",
          note: "يوزع أعمال فريق الاستراتيجية بين التحليل والتخطيط ومتابعة التنفيذ، ويراجع جودة المخرجات ويحدد الأولويات ومواعيد التسليم.",
        },
        {
          id: "senior-day-15",
          title: "Coach Strategy Team Members",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يراجع تحليلات أعضاء الفريق وعروضهم، ويساعدهم على تحسين بناء الفرضيات واختيار الأدلة وصياغة التوصيات والتواصل مع القيادات.",
        },
        {
          id: "senior-day-16",
          title: "Review Strategic Partnerships and Investments",
          url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
          note: "يدرس الشراكات والاستثمارات والفرص المؤسسية المهمة، ويتحقق من توافقها مع الاستراتيجية والقيمة المتوقعة والمخاطر والقدرات المطلوبة.",
        },
        {
          id: "senior-day-17",
          title: "Present Strategy Progress to Executives",
          url: "https://www.pmi.org/learning/library/strategic-project-office-aligning-portfolio-7026",
          note: "يقدم تقريرًا تنفيذيًا عن التقدم الاستراتيجي، ويشرح ما تحقق وما تعطل وأسباب ذلك، ويعرض القرارات التي تحتاج إلى اعتماد أو تدخل.",
        },
        {
          id: "senior-day-18",
          title: "Refresh Strategic Direction and Roadmap",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يراجع مع القيادة مدى صلاحية الاتجاه الاستراتيجي وخارطة التنفيذ، ويقترح التعديلات اللازمة بناءً على الأداء والبيئة الخارجية والقدرات المتاحة.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Strategic Research",
          description:
            "استخدام AI لجمع الأدلة وفهم البيئة الداخلية والخارجية، واختبار الافتراضات التي تُبنى عليها قرارات الاستراتيجية.",
          days: [
            {
              id: "strategy-manager-research-strategy-frameworks",
              title: "Research Strategic Management Frameworks",
              url: "https://balancedscorecard.org/",
              note: "استخدمي AI لمقارنة Balanced Scorecard وStrategy Map وOKRs وطرق ربط الأهداف بالمبادرات. المطلوب مش تلخيص النظريات، لكن تحديد الإطار الأنسب لطبيعة المؤسسة وتحويله إلى طريقة متابعة قابلة للتطبيق.",
            },
            {
              id: "strategy-manager-research-industry-intelligence",
              title: "Research Industry and Market Intelligence",
              url: "https://www.oecd.org/en/data.html",
              note: "اطلبي من AI تجميع مؤشرات الصناعة وحجم السوق ومعدلات النمو والتغيرات الاقتصادية والتنظيمية. راجعي كل رقم من مصدره الأصلي، وسجلي تاريخ البيانات والدولة والمنهجية قبل استخدامه في توصية استراتيجية.",
            },
            {
              id: "strategy-manager-research-competitive-landscape",
              title: "Analyze Competitors and Strategic Positioning",
              url: "https://www.oecd.org/en/data.html",
              note: "استخدمي AI لتنظيم المعلومات المتاحة عن المنافسين: المنتجات، الأسعار، الأسواق، قنوات التوزيع، الشراكات والتحركات الجديدة. الناتج يكون Competitor Intelligence Brief يوضح ما تغير وما قد يعنيه ذلك للشركة.",
            },
            {
              id: "strategy-manager-research-strategic-foresight",
              title: "Explore Strategic Foresight and Future Trends",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "استخدمي AI لاستخراج الاتجاهات طويلة الأجل وبناء إشارات مبكرة للتغيرات المحتملة في التكنولوجيا والعملاء والتنظيمات. فرّقي بين Trend مدعوم بأدلة وPrediction غير مؤكد.",
            },
            {
              id: "strategy-manager-research-investment-appraisal",
              title: "Research Investment Appraisal Methods",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "اطلبي مقارنة طرق تقييم المبادرات والاستثمارات مثل NPV وIRR وCost-Benefit Analysis وPayback Period. حددي متى تكون كل طريقة مناسبة، وما الافتراضات التي قد تجعل النتيجة مضللة.",
            },
            {
              id: "strategy-manager-research-governance",
              title: "Research Strategy Governance Practices",
              url: "https://www.pmi.org/standards/governance",
              note: "استخدمي AI للبحث عن نماذج حوكمة الاستراتيجية ومحافظ المبادرات وصلاحيات اللجان وآليات التصعيد. قارني الممارسات بما هو موجود داخل المؤسسة وحددي الفجوات.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Strategic Analysis",
          description:
            "تحويل بيانات الأداء والسوق والموارد إلى تشخيص استراتيجي وبدائل قابلة للمناقشة مع الإدارة.",
          days: [
            {
              id: "strategy-manager-analysis-enterprise-performance",
              title: "Analyze Enterprise Strategic Performance",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "استخدمي AI لمراجعة بيانات الإيرادات والربحية والحصة السوقية والإنتاجية ورضا العملاء، وربط كل مؤشر بهدفه الاستراتيجي. تحققي من تعريف المؤشر ومصدره وفترة المقارنة قبل استخلاص أي نتيجة.",
            },
            {
              id: "strategy-manager-analysis-strategy-kpi-variance",
              title: "Diagnose Strategic KPI Variances",
              url: "https://balancedscorecard.org/",
              note: "حللي الفجوة بين Actual وTarget، واطلبي من AI اقتراح محركات محتملة للانحراف. اختبري كل سبب بالبيانات، وحددي هل المشكلة في التنفيذ أم الافتراضات أم تصميم الـ KPI.",
            },
            {
              id: "strategy-manager-analysis-initiative-portfolio",
              title: "Evaluate Strategic Initiative Portfolio",
              url: "https://www.pmi.org/standards/governance",
              note: "استخدمي AI لتجميع بيانات المبادرات حسب القيمة المتوقعة والتكلفة والمدة والمخاطر والاعتماديات والموارد. قارني المبادرات لاكتشاف التكرار والتعارض والمنافسة على نفس الموارد، ثم جهزي خيارات إعادة ترتيب المحفظة.",
            },
            {
              id: "strategy-manager-analysis-resource-allocation",
              title: "Analyze Strategic Resource Allocation",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "اربطي المبادرات بالميزانيات والموظفين والقدرات التشغيلية. استخدمي AI لاكتشاف الفجوات بين الأولويات والموارد المتاحة، واختبري أثر نقل الموارد من مبادرة لأخرى.",
            },
            {
              id: "strategy-manager-analysis-market-position",
              title: "Assess Market Position and Competitive Advantage",
              url: "https://www.oecd.org/en/data.html",
              note: "ادمجي بيانات السوق والمنافسين والأداء الداخلي لتقييم موقع الشركة. استخدمي SWOT وPESTLE وPorter's Five Forces كأدوات تحليل، وليس كقوائم شكلية؛ اربطي كل استنتاج بدليل وتأثير محتمل.",
            },
            {
              id: "strategy-manager-analysis-strategic-scenarios",
              title: "Build Strategic Scenarios and Sensitivity Analysis",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "اطلبي من AI بناء سيناريوهات Base وUpside وDownside بناءً على تغيرات الطلب والتكلفة والأسعار والتمويل. اختبري تأثير كل سيناريو على الإيرادات والربحية والموارد، وحددي المؤشرات التي تستدعي تغيير الخطة.",
            },
            {
              id: "strategy-manager-analysis-growth-opportunities",
              title: "Evaluate Growth and Expansion Opportunities",
              url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
              note: "استخدمي AI لمقارنة فرص دخول سوق جديد أو إطلاق منتج أو التوسع الجغرافي أو بناء شراكة. قيّمي حجم الفرصة والملاءمة الاستراتيجية والقدرات المطلوبة والتكلفة والمخاطر والوقت اللازم لتحقيق القيمة.",
            },
            {
              id: "strategy-manager-analysis-strategic-risk",
              title: "Assess Strategic Risks and Assumptions",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "استخدمي AI لمراجعة سجل المخاطر والافتراضات الحرجة والاعتماديات الخارجية. حددي المخاطر التي قد تغير اتجاه المؤسسة، واحتمالية حدوثها وتأثيرها ومؤشرات الإنذار المبكر وخيارات الاستجابة.",
            },
            {
              id: "strategy-manager-analysis-benefits-realization",
              title: "Evaluate Strategic Benefits Realization",
              url: "https://www.pmi.org/learning/library/2019/04/07/15/52/guidelines-successful-benefits-realization-9909",
              note: "قارني المنافع التي تحققت فعليًا بالمنافع التي بُنيت عليها الموافقة على المبادرة. استخدمي AI لتحديد فجوات القياس وأسباب عدم تحقق القيمة، والتمييز بين إنجاز المشروع وتحقيق المنفعة التجارية.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Strategy Deliverables",
          description:
            "إنتاج مستندات الإدارة الاستراتيجية والتقارير التنفيذية التي تُستخدم في المراجعات والحوكمة واتخاذ القرار.",
          days: [
            {
              id: "strategy-manager-production-strategy-performance-pack",
              title: "Prepare Strategic Performance Review Pack",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "استخدمي AI لتجهيز تقرير مراجعة الأداء: الأهداف، KPIs، Actual مقابل Target، الاتجاهات، الانحرافات، التفسير، والإجراءات المطلوبة. راجعي الأرقام ومصدر كل مؤشر قبل إرساله للقيادات.",
            },
            {
              id: "strategy-manager-production-initiative-portfolio-report",
              title: "Create Strategic Initiative Portfolio Report",
              url: "https://www.pmi.org/standards/governance",
              note: "جهزي تقريرًا موحدًا لكل المبادرات يتضمن المالك والحالة والتقدم والتكلفة والمنافع والمخاطر والاعتماديات والقرارات المطلوبة. استخدمي AI لاكتشاف المبادرات المتأخرة أو التي تحتاج تدخلًا إداريًا.",
            },
            {
              id: "strategy-manager-production-strategy-roadmap",
              title: "Build and Maintain Strategy Roadmap",
              url: "https://www.pmi.org/standards/governance",
              note: "استخدمي AI لتحويل الأهداف الاستراتيجية إلى محاور ومبادرات ومراحل زمنية ومخرجات ومسؤوليات. تأكدي من أن خارطة الطريق مرتبطة بالموارد والميزانية والاعتماديات وليست مجرد Timeline.",
            },
            {
              id: "strategy-manager-production-executive-decision-memo",
              title: "Draft Executive Strategic Decision Memo",
              url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
              note: "اطلبي من AI إعداد مذكرة قرار تعرض المشكلة والفرصة والأدلة والبدائل والتكلفة والمخاطر والتوصية والقرار المطلوب. يجب أن تظهر المفاضلات بوضوح، لا أن تخفيها خلف توصية واحدة.",
            },
            {
              id: "strategy-manager-production-strategic-business-case",
              title: "Develop Strategic Business Case",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "استخدمي AI في إعداد مسودة Business Case تشمل Strategic Case وEconomic Case وCommercial Case وFinancial Case وManagement Case. راجعي الافتراضات والتكاليف والمنافع والبدائل مع الإدارات المختصة.",
            },
            {
              id: "strategy-manager-production-strategy-risk-register",
              title: "Prepare Strategic Risk and Scenario Report",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "حوّلي نتائج التحليل إلى تقرير للمخاطر الاستراتيجية يتضمن وصف الخطر ومحركاته وتأثيره ومؤشرات الإنذار المبكر والمالك وخطة الاستجابة والسيناريوهات البديلة.",
            },
            {
              id: "strategy-manager-production-strategy-workshop",
              title: "Prepare Strategic Planning Workshop Pack",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "استخدمي AI لإعداد أجندة الورشة والأسئلة الاستراتيجية وملخص الوضع الحالي والبيانات والسيناريوهات. بعد الورشة، حوّلي النقاش إلى قرارات وافتراضات ومهام ومسؤوليات ومواعيد.",
            },
            {
              id: "strategy-manager-production-governance-dashboard",
              title: "Create Strategy Governance Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "جهزي Dashboard للقيادة تعرض حالة الأهداف والمبادرات والمنافع والمخاطر والقرارات المتأخرة. اجعلي كل رقم قابلًا للتتبع إلى مصدره، مع إظهار تاريخ آخر تحديث.",
            },
            {
              id: "strategy-manager-production-strategy-review-presentation",
              title: "Prepare Executive Strategy Review Presentation",
              url: "https://www.pmi.org/standards/governance",
              note: "استخدمي AI لتحويل نتائج التحليل إلى عرض تنفيذي يبدأ بالرسالة الأساسية، ثم الأداء والفجوات والفرص والمخاطر والبدائل والقرارات المطلوبة. احذفي التفاصيل التشغيلية التي لا تؤثر على القرار.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Strategy Automation",
          description:
            "أتمتة الأعمال المتكررة في متابعة الاستراتيجية، مع إبقاء التحقق والموافقة والقرارات الجوهرية تحت مسؤولية البشر.",
          days: [
            {
              id: "strategy-manager-automation-kpi-collection",
              title: "Automate Strategic KPI Data Collection",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اربطي مصادر البيانات المعتمدة لتجميع مؤشرات الأداء دوريًا بدل طلبها يدويًا من كل إدارة. أضيفي فحوصات لاكتشاف القيم الناقصة أو غير المنطقية، ولا تسمحي بتحديث التقرير النهائي قبل مراجعة الاستثناءات.",
            },
            {
              id: "strategy-manager-automation-kpi-alerts",
              title: "Set Up Strategic KPI Alerts",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "أنشئي تنبيهات عند انخفاض KPI عن الحد المعتمد أو تأخر تحديثه أو تغير اتجاهه بصورة غير معتادة. وجّهي التنبيه إلى مالك المؤشر مع القيمة والفترة والمصدر والإجراء المطلوب.",
            },
            {
              id: "strategy-manager-automation-initiative-updates",
              title: "Automate Strategic Initiative Status Updates",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "أنشئي Workflow يطلب تحديثات المبادرات من ملاكها، ويجمع نسبة الإنجاز والمخاطر والعوائق والقرارات المطلوبة، ثم يحدث سجل المتابعة بعد اعتماد صاحب المبادرة.",
            },
            {
              id: "strategy-manager-automation-decision-log",
              title: "Automate Strategic Decision and Action Tracking",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "حوّلي مخرجات اجتماعات الاستراتيجية إلى مسودات Decision Log وAction Tracker، مع المسؤول والموعد والحالة. يجب أن يراجع المشاركون القرارات المستخرجة من محاضر الاجتماعات قبل اعتمادها.",
            },
            {
              id: "strategy-manager-automation-market-monitoring",
              title: "Automate Market and Competitor Monitoring",
              url: "https://www.oecd.org/en/data.html",
              note: "أنشئي عملية دورية لمتابعة مصادر السوق والمنافسين والتغيرات التنظيمية، ثم استخدمي AI لتلخيص التغيرات المهمة ومقارنتها بالتقرير السابق. لا تعتمدي على ملخص AI دون فتح المصدر والتحقق منه.",
            },
            {
              id: "strategy-manager-automation-strategy-reporting",
              title: "Automate Monthly Strategy Reporting",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اربطي تحديث البيانات وتجهيز الرسوم والجداول وإرسال مسودة التقرير بجدول زمني شهري. يراجع فريق الاستراتيجية التعليقات والتفسيرات قبل نشر النسخة المعتمدة.",
            },
            {
              id: "strategy-manager-automation-risk-escalation",
              title: "Automate Strategic Risk Escalation",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "أنشئي تنبيهات للمخاطر التي تجاوزت عتبات التصعيد أو تأخرت خطط معالجتها. اجعلي النظام يطلب تحديثًا من مالك الخطر ويحتفظ بسجل للتغييرات والتصعيدات.",
            },
            {
              id: "strategy-manager-automation-roadmap-dependencies",
              title: "Monitor Roadmap Dependencies and Milestones",
              url: "https://www.pmi.org/standards/governance",
              note: "استخدمي Workflow لمتابعة المراحل الرئيسية والاعتماديات بين المبادرات، وإظهار أثر تأخر مبادرة على المبادرات الأخرى. لا يغير النظام مواعيد الخطة المعتمدة دون موافقة المسؤول.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Strategy Applications",
          description:
            "بناء تطبيقات داخلية تساعد فريق الاستراتيجية والقيادات على متابعة الأداء والمبادرات والقرارات من مكان واحد.",
          days: [
            {
              id: "strategy-manager-app-strategy-command-center",
              title: "Build Strategy Command Center",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني واجهة مركزية تعرض الأهداف الاستراتيجية والمبادرات والـ KPIs والمخاطر والقرارات المفتوحة. كل عنصر يكون مرتبطًا بمالك ومصدر بيانات وتاريخ تحديث وحالة واضحة.",
            },
            {
              id: "strategy-manager-app-kpi-management",
              title: "Build Strategic KPI Management App",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "أنشئي تطبيقًا لتعريف المؤشرات وتحديد طريقة حسابها ومصدرها والمالك والمستهدف ودورية التحديث. أضيفي سجلًا للتغييرات حتى لا تتغير تعريفات المؤشرات دون توثيق.",
            },
            {
              id: "strategy-manager-app-initiative-portfolio",
              title: "Build Strategic Initiative Portfolio Tracker",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني تطبيقًا لإدارة المبادرات يشمل Business Owner وStrategic Objective وBudget وMilestones وBenefits وRisks وDependencies. أضيفي تنبيهات للمبادرات المتأخرة أو التي تحتاج قرارًا.",
            },
            {
              id: "strategy-manager-app-strategy-roadmap",
              title: "Build Strategy Roadmap Application",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "أنشئي واجهة لعرض خارطة الطريق حسب المحور الاستراتيجي والربع الزمني والمرحلة والجهة المسؤولة. يجب أن تظهر الاعتماديات والتغييرات المعتمدة وتاريخ كل تحديث.",
            },
            {
              id: "strategy-manager-app-strategy-scenario",
              title: "Build Strategic Scenario Simulator",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني أداة تسمح بتغيير افتراضات مثل نمو السوق والتكلفة والطلب والميزانية، ثم تعرض أثر السيناريو على النتائج المتوقعة. اعرضي الافتراضات والمعادلات بوضوح ولا تقدمي النتائج كتوقعات مؤكدة.",
            },
            {
              id: "strategy-manager-app-resource-allocation",
              title: "Build Strategic Resource Allocation Tool",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "أنشئي تطبيقًا يقارن احتياجات المبادرات من الميزانية والموظفين والقدرات بالموارد المتاحة. أظهري حالات التعارض والسيناريوهات البديلة لمساعدة الإدارة في مناقشة إعادة التخصيص.",
            },
            {
              id: "strategy-manager-app-strategic-risk",
              title: "Build Strategic Risk Register App",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني سجلًا للمخاطر الاستراتيجية يضم الوصف والاحتمالية والتأثير والمالك ومؤشرات الإنذار وخطة الاستجابة والحالة. احتفظي بتاريخ التقييمات والتغييرات والموافقات.",
            },
            {
              id: "strategy-manager-app-executive-dashboard",
              title: "Build Executive Strategy Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئي Dashboard للقيادة يربط الأهداف بالأداء والمبادرات والمنافع والمخاطر. أضيفي Drill-through للوصول إلى تفاصيل المؤشر أو المبادرة، مع توضيح آخر تحديث ومصدر البيانات.",
            },
            {
              id: "strategy-manager-app-decision-tracker",
              title: "Build Strategic Decision and Action Tracker",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني تطبيقًا يسجل القرارات الاستراتيجية والبدائل التي تمت مناقشتها والجهة المعتمدة والمسؤول عن التنفيذ والموعد والحالة. أضيفي متابعة للقرارات المتأخرة والإجراءات التي لم تُغلق.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Strategy Manager AI Copilot",
          description:
            "مساعد استراتيجي يعمل مع مدير الاستراتيجية على متابعة تنفيذ الخطة وتحليل الأداء وتجهيز القرارات والتقارير، اعتمادًا على بيانات المؤسسة المعتمدة.",
          days: [
            {
              id: "strategy-manager-agent-strategy-copilot",
              title: "Strategy Management Copilot",
              url: "https://learn.microsoft.com/en-us/ai/",
              note: "يستقبل أهداف المؤسسة وخارطة الطريق والـ KPIs وتقارير الإدارات، ثم يساعد المدير في فهم حالة الاستراتيجية وتحديد الموضوعات التي تحتاج مراجعة.",
            },
            {
              id: "strategy-manager-agent-performance-review",
              title: "Strategic Performance Review Assistant",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يراجع نتائج المؤشرات مقارنة بالمستهدف والفترات السابقة، ويحدد الانحرافات والاتجاهات غير المعتادة، ويجهز أسئلة للمتابعة مع الإدارات بدل اختراع أسباب غير موجودة في البيانات.",
            },
            {
              id: "strategy-manager-agent-initiative-monitor",
              title: "Strategic Initiative Monitoring Assistant",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يتابع تحديثات المبادرات والمراحل والاعتماديات والمخاطر، ويكشف المبادرات المتأخرة أو التي لا تحقق المنافع المتوقعة، ويقترح نقاطًا تحتاج تدخل المدير.",
            },
            {
              id: "strategy-manager-agent-market-intelligence",
              title: "Market Intelligence Assistant",
              url: "https://www.oecd.org/en/data.html",
              note: "يجمع المعلومات من مصادر السوق المعتمدة ويلخص تحركات المنافسين والتغيرات الخارجية، ويقدم روابط المصادر وتواريخها حتى يستطيع المدير التحقق من الأدلة.",
            },
            {
              id: "strategy-manager-agent-scenario-analysis",
              title: "Strategic Scenario Analysis Assistant",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "يساعد في بناء سيناريوهات بديلة واختبار الافتراضات وتحليل أثرها على الأهداف والموارد. يوضح المتغيرات التي تغير النتيجة ولا يختار اتجاه المؤسسة نيابة عن الإدارة.",
            },
            {
              id: "strategy-manager-agent-resource-review",
              title: "Strategic Resource Review Assistant",
              url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
              note: "يقارن الموارد والميزانيات المطلوبة بالمخصصات المتاحة، ويحدد المبادرات التي تتنافس على الموارد نفسها ويجهز بدائل لإعادة التوزيع.",
            },
            {
              id: "strategy-manager-agent-executive-reporting",
              title: "Executive Reporting Assistant",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يجهز مسودة Executive Summary وStrategy Review Pack وDecision Memo، ويربط كل استنتاج بالمؤشر أو المستند الذي يدعمه، ويضع علامات على البيانات الناقصة.",
            },
            {
              id: "strategy-manager-agent-decision-followup",
              title: "Strategic Decision Follow-up Assistant",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يتابع القرارات والإجراءات الناتجة عن اجتماعات القيادة، ويرسل تذكيرات ويجهز قائمة بالقرارات المتأخرة أو التي تحتاج تصعيدًا، بعد اعتماد قواعد المتابعة من الفريق.",
            },
          ],
        },

        multiAgent: {
          title: "Strategy Management Multi-Agent System",
          description:
            "فريق من وكلاء AI متخصصين، يعملون على قاعدة معرفة استراتيجية مشتركة، ويجمعون نتائجهم في صورة واحدة تساعد مدير الاستراتيجية على إدارة الأداء والمحفظة والقرارات.",
          agents: {
            strategyResearchAgent: {
              title: "Strategy Research Agent",
              description:
                "يجمع الأطر والممارسات الاستراتيجية والأبحاث ذات الصلة، ويجهز ملخصات بحثية بمصادر قابلة للتحقق.",
              days: [
                {
                  id: "strategy-manager-multi-research-frameworks",
                  title: "Strategic Framework Research",
                  url: "https://balancedscorecard.org/",
                  note: "يجمع الأطر المناسبة للمشكلة ويقارن بينها، ويوضح متى يستخدم كل إطار وما البيانات المطلوبة لتطبيقه.",
                },
                {
                  id: "strategy-manager-multi-research-foresight",
                  title: "Strategic Foresight Research",
                  url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
                  note: "يراقب الاتجاهات طويلة الأجل والإشارات المبكرة ويجهز ملخصًا للتغيرات التي قد تؤثر على استراتيجية المؤسسة.",
                },
              ],
            },

            marketIntelligenceAgent: {
              title: "Market Intelligence Agent",
              description:
                "مسؤول عن تحليل السوق والصناعة والمنافسة والتغيرات الخارجية.",
              days: [
                {
                  id: "strategy-manager-multi-market-sizing",
                  title: "Market and Industry Analysis",
                  url: "https://www.oecd.org/en/data.html",
                  note: "يجمع بيانات السوق والنمو والطلب والاتجاهات الاقتصادية، ويوضح الفجوات والقيود في البيانات قبل استخدامها في القرار.",
                },
                {
                  id: "strategy-manager-multi-competitor-analysis",
                  title: "Competitor Intelligence",
                  url: "https://www.oecd.org/en/data.html",
                  note: "يراقب المنافسين ويقارن عروضهم وأسعارهم وتحركاتهم ومواقعهم التنافسية، ويصدر تنبيهًا عند ظهور تغير مهم مدعوم بمصدر.",
                },
              ],
            },

            performanceAgent: {
              title: "Strategic Performance Agent",
              description:
                "يراقب الأهداف الاستراتيجية ومؤشرات الأداء والانحرافات على مستوى المؤسسة.",
              days: [
                {
                  id: "strategy-manager-multi-performance-monitor",
                  title: "Enterprise KPI Monitoring",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يتابع قيم المؤشرات مقارنة بالمستهدف والاتجاه السابق، ويكشف القيم الناقصة والتغيرات غير المعتادة ويحدد المؤشرات التي تحتاج مراجعة.",
                },
                {
                  id: "strategy-manager-multi-variance-analysis",
                  title: "Strategic Variance Diagnosis",
                  url: "https://balancedscorecard.org/",
                  note: "يحلل فجوات الأداء ويقترح أسئلة لاختبار أسباب الانحراف، مع الفصل بين الحقائق والفرضيات والتفسيرات التي تحتاج تأكيدًا من الإدارة.",
                },
              ],
            },

            portfolioAgent: {
              title: "Strategic Portfolio Agent",
              description:
                "يدير التحليل الموحد لمحفظة المبادرات ومدى توافقها مع الأولويات الاستراتيجية.",
              days: [
                {
                  id: "strategy-manager-multi-portfolio-review",
                  title: "Initiative Portfolio Analysis",
                  url: "https://www.pmi.org/standards/governance",
                  note: "يقارن المبادرات من حيث القيمة والتكلفة والمدة والمخاطر والاعتماديات، ويكشف التداخل والتعارض والمبادرات التي لا تدعم هدفًا واضحًا.",
                },
                {
                  id: "strategy-manager-multi-initiative-benefits",
                  title: "Benefits Realization Monitoring",
                  url: "https://www.pmi.org/learning/library/2019/04/07/15/52/guidelines-successful-benefits-realization-9909",
                  note: "يتابع المنافع المتوقعة والمتحققة لكل مبادرة، ويحدد فجوات تحقيق القيمة ويطلب أدلة من مالك المنفعة.",
                },
              ],
            },

            financialStrategyAgent: {
              title: "Strategic Finance Agent",
              description:
                "يربط الأولويات الاستراتيجية بالميزانيات والتوقعات والتكاليف والعوائد.",
              days: [
                {
                  id: "strategy-manager-multi-financial-alignment",
                  title: "Financial Strategy Alignment",
                  url: "https://www.gov.uk/government/publications/the-green-book--2",
                  note: "يقارن التكلفة والعائد المتوقع والموارد المالية للمبادرات، ويختبر مدى توافق الخطة الاستراتيجية مع القدرة المالية للمؤسسة.",
                },
                {
                  id: "strategy-manager-multi-investment-appraisal",
                  title: "Investment and Business Case Review",
                  url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
                  note: "يراجع نماذج الأعمال ودراسات الجدوى والافتراضات المالية، ويحدد الحساسية للمخاطر والتغيرات في التكاليف أو الإيرادات.",
                },
              ],
            },

            resourceAgent: {
              title: "Strategic Resource Agent",
              description:
                "يراجع احتياجات المبادرات من الميزانية والموارد البشرية والقدرات التشغيلية.",
              days: [
                {
                  id: "strategy-manager-multi-resource-capacity",
                  title: "Resource and Capacity Analysis",
                  url: "https://www.pmi.org/standards/governance",
                  note: "يجمع احتياجات المبادرات من الموارد ويقارنها بالطاقة المتاحة، ويكشف الاختناقات والتعارضات بين الإدارات.",
                },
                {
                  id: "strategy-manager-multi-resource-options",
                  title: "Resource Allocation Scenarios",
                  url: "https://www.gov.uk/government/publications/the-green-book--2",
                  note: "يبني سيناريوهات لتوزيع الموارد ويعرض أثر كل بديل على الأولويات والنتائج والمخاطر، دون تنفيذ إعادة التخصيص بنفسه.",
                },
              ],
            },

            strategicRiskAgent: {
              title: "Strategic Risk Agent",
              description:
                "يتابع المخاطر والافتراضات والسيناريوهات التي قد تؤثر على قدرة المؤسسة على تحقيق استراتيجيتها.",
              days: [
                {
                  id: "strategy-manager-multi-risk-register",
                  title: "Strategic Risk Monitoring",
                  url: "https://www.iso.org/iso-31000-risk-management.html",
                  note: "يراجع سجل المخاطر والمالكين وخطط الاستجابة ومؤشرات الإنذار المبكر، ويكشف المخاطر التي تحتاج تحديثًا أو تصعيدًا.",
                },
                {
                  id: "strategy-manager-multi-scenario-planning",
                  title: "Strategic Scenario Planning",
                  url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
                  note: "يبني سيناريوهات مستقبلية ويختبر أثرها على الأهداف والموارد والقدرات، ويحدد الإشارات التي تستدعي مراجعة الخطة.",
                },
              ],
            },

            governanceAgent: {
              title: "Strategy Governance Agent",
              description:
                "يتابع الحوكمة الاستراتيجية وسجلات القرارات والمسؤوليات وآليات التصعيد.",
              days: [
                {
                  id: "strategy-manager-multi-governance-review",
                  title: "Strategic Governance Review",
                  url: "https://www.pmi.org/standards/governance",
                  note: "يراجع وضوح صلاحيات اللجان وملاك المبادرات ومسارات التصعيد، ويكشف القرارات أو الموافقات التي لم تُوثق بصورة سليمة.",
                },
                {
                  id: "strategy-manager-multi-decision-log",
                  title: "Decision and Action Log Management",
                  url: "https://learn.microsoft.com/en-us/power-automate/",
                  note: "يجمع القرارات والإجراءات والمسؤوليات والمواعيد من محاضر الاجتماعات المعتمدة، ويجهز سجل متابعة موحدًا للمراجعة.",
                },
              ],
            },

            transformationAgent: {
              title: "Strategic Transformation Agent",
              description:
                "يتابع برامج التحول والمنافع والتغيير التنظيمي والاعتماديات بين البرامج.",
              days: [
                {
                  id: "strategy-manager-multi-transformation-progress",
                  title: "Transformation Program Monitoring",
                  url: "https://www.pmi.org/learning/library/2019/04/07/15/52/guidelines-successful-benefits-realization-9909",
                  note: "يتابع تقدم برامج التحول والمراحل والمنافع والمخاطر، ويكشف الفجوات بين التسليمات الفنية والنتائج التجارية المطلوبة.",
                },
                {
                  id: "strategy-manager-multi-change-impact",
                  title: "Strategic Change Impact Analysis",
                  url: "https://www.pmi.org/standards/governance",
                  note: "يحلل أثر التغييرات في الأولويات أو المواعيد أو الموارد على الإدارات والمبادرات المرتبطة، ويجهز قائمة بالاعتماديات المتأثرة.",
                },
              ],
            },

            executiveReportingAgent: {
              title: "Executive Strategy Reporting Agent",
              description:
                "يجمع نتائج الوكلاء ويحولها إلى تقارير تنفيذية وملخصات وقرارات مطلوبة.",
              days: [
                {
                  id: "strategy-manager-multi-executive-report",
                  title: "Executive Strategy Reporting",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع نتائج الأداء والمحفظة والتمويل والمخاطر في تقرير تنفيذي واحد، ويعرض أهم التطورات والانحرافات والقرارات المطلوبة مع مصادرها.",
                },
                {
                  id: "strategy-manager-multi-board-pack",
                  title: "Leadership and Governance Pack",
                  url: "https://www.pmi.org/standards/governance",
                  note: "يجهز مسودة مواد اجتماعات القيادة والحوكمة، ويتأكد من اتساق الأرقام والتواريخ والحالات بين التقارير المختلفة قبل مراجعتها واعتمادها.",
                },
              ],
            },

            strategyOrchestratorAgent: {
              title: "Strategy Orchestrator Agent",
              description:
                "ينسق العمل بين الوكلاء المتخصصين، ويجمع النتائج في تحليل متكامل دون أن يحل محل مدير الاستراتيجية أو القيادة التنفيذية.",
              days: [
                {
                  id: "strategy-manager-multi-orchestrator-review",
                  title: "Coordinate Strategic Analysis",
                  url: "https://learn.microsoft.com/en-us/ai/",
                  note: "يستقبل سؤالًا استراتيجيًا، ويقسمه إلى مهام بحث وأداء وتمويل ومخاطر ومحفظة، ثم يجمع النتائج مع توضيح المصادر والافتراضات والتعارضات.",
                },
                {
                  id: "strategy-manager-multi-orchestrator-decision",
                  title: "Prepare Integrated Decision Brief",
                  url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
                  note: "ينتج ملخصًا موحدًا يعرض المشكلة والحقائق والبدائل والأثر المالي والتشغيلي والمخاطر والقرارات المطلوبة، ويحدد النقاط التي لا تزال تحتاج بيانات أو موافقة بشرية.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Strategy Manager
     * ----------------------------------------------------- */

    skills: [
      "Strategic Management",
      "Strategy Development",
      "Corporate Strategy",
      "Strategic Planning",
      "Strategic Execution",
      "Strategy Implementation",
      "Strategy Governance",
      "Strategy Monitoring",
      "Strategy Review",
      "Strategic Alignment",
      "Strategic Decision Making",
      "Strategic Leadership",
      "Long-Term Planning",
      "Business Planning",
      "Business Transformation",
      "Business Growth Strategy",
      "Competitive Strategy",
      "Market Expansion Strategy",
      "Business Model Innovation",
      "Strategic Positioning",
      "Value Creation",
      "Competitive Advantage Development",
      "Strategic Portfolio Management",
      "Strategic Initiative Management",
      "Strategic Program Management",
      "Strategic Roadmap Development",
      "Strategy Execution Roadmaps",
      "Strategic Prioritization",
      "Resource Allocation",
      "Strategic Budgeting",
      "Strategic Investment Planning",
      "Capital Allocation",
      "Operating Model Design",
      "Organizational Alignment",
      "Business Performance Management",
      "Performance Management",
      "Balanced Scorecard",
      "Strategy Maps",
      "Objectives and Key Results (OKRs)",
      "Key Performance Indicators (KPIs)",
      "Strategic KPI Frameworks",
      "Performance Measurement",
      "Performance Monitoring",
      "Performance Reporting",
      "Strategic Dashboards",
      "Benefits Realization",
      "Value Realization Management",
      "Strategic Initiative Tracking",
      "Strategic Portfolio Reviews",
      "Strategic Governance Frameworks",
      "Executive Business Reviews",
      "Management Reporting",
      "Executive Reporting",
      "Corporate Performance Management",
      "Market Research",
      "Market Intelligence",
      "Industry Analysis",
      "Competitive Intelligence",
      "Competitive Benchmarking",
      "Market Sizing",
      "TAM / SAM / SOM Analysis",
      "SWOT Analysis",
      "PESTLE Analysis",
      "Porter's Five Forces",
      "VRIO Analysis",
      "Value Chain Analysis",
      "Ansoff Matrix",
      "BCG Matrix",
      "Scenario Planning",
      "Scenario Analysis",
      "Strategic Forecasting",
      "Strategic Risk Management",
      "Risk Assessment",
      "Strategic Opportunity Assessment",
      "Business Case Development",
      "Business Case Evaluation",
      "Financial Analysis",
      "Financial Planning",
      "Financial Modeling",
      "Budget Analysis",
      "Financial Forecasting",
      "Revenue Growth Analysis",
      "Profitability Analysis",
      "Cost-Benefit Analysis",
      "Return on Investment (ROI)",
      "Investment Evaluation",
      "Business Model Analysis",
      "Unit Economics",
      "Mergers and Acquisitions Strategy",
      "M&A Integration Oversight",
      "Strategic Partnership Management",
      "Cross-Functional Leadership",
      "Stakeholder Management",
      "Executive Stakeholder Management",
      "C-Suite Communication",
      "Board-Level Communication",
      "Executive Presentations",
      "Strategic Workshop Facilitation",
      "Change Management",
      "Organizational Change Management",
      "Transformation Management",
      "Transformation Roadmaps",
      "Business Process Improvement",
      "Continuous Improvement",
      "Decision Analysis",
      "Problem Solving",
      "Root Cause Analysis",
      "Systems Thinking",
      "Critical Thinking",
      "Analytical Thinking",
      "Commercial Acumen",
      "Financial Acumen",
      "Leadership",
      "Team Management",
      "Strategic Team Development",
      "Coaching and Mentoring",
      "Performance Management",
      "Conflict Resolution",
      "Negotiation",
      "Influencing Skills",
      "Decision Facilitation",
      "Project and Program Coordination",
      "Agile Strategy Execution",
      "Portfolio Prioritization",
      "Risk Mitigation Planning",
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Microsoft Power BI",
      "Tableau",
      "Looker Studio",
      "Google Sheets",
      "Google Slides",
      "Cascade Strategy",
      "ClearPoint Strategy",
      "Anaplan",
      "Pigment",
      "Workday Adaptive Planning",
      "SAP Analytics Cloud",
      "Strategyzer",
      "Miro",
      "Lucidchart",
      "Similarweb",
      "Statista",
      "Crunchbase",
      "Dealroom",
      "AlphaSense",
      "Gartner",
      "Notion",
      "Airtable",
      "Asana",
      "Jira",
      "Microsoft Project",
      "Salesforce",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Strategy Manager باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "الاستراتيجية والأعمال / إدارة الاستراتيجية",
      level: "المستوى المهني",
      title: "Strategy Manager",
      arabicTitle: "مدير الاستراتيجية",
      intro:
        "تعرّف على دور مدير الاستراتيجية في قيادة التخطيط الاستراتيجي، وتحويل أهداف المؤسسة إلى مبادرات قابلة للتنفيذ، وتنسيق الموارد والإدارات، ومتابعة الأداء لضمان تحقيق النتائج والأولويات طويلة الأجل.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "مدير الاستراتيجية مسؤول عن قيادة عملية التخطيط الاستراتيجي ومتابعة تنفيذها داخل المؤسسة. يعمل على فهم الوضع الحالي للشركة والبيئة التنافسية، وتحديد الأولويات والأهداف الاستراتيجية بالتعاون مع الإدارة العليا، ثم تحويل هذه الأهداف إلى مبادرات وخطط تنفيذية واضحة. يشرف على إعداد Strategy Roadmaps وKPIs وBalanced Scorecards، ويساعد في توزيع الموارد والميزانيات وفقًا للأولويات، ويتابع تقدم المبادرات ويعالج التعارضات والمخاطر والانحرافات. كما يقود مراجعات الأداء الاستراتيجي، وينسق بين الإدارات المختلفة، ويقدم التوصيات والتقارير التنفيذية للقيادات. قد يشمل نطاق عمله إدارة برامج التحول المؤسسي والنمو والتوسع والشراكات الاستراتيجية، حسب حجم المؤسسة وهيكلها.",
      focus: "مجالات التركيز",
      focusItems: [
        "قيادة إعداد وتحديث الخطة الاستراتيجية وربطها برؤية المؤسسة وأهدافها طويلة الأجل.",
        "تحويل الأهداف الاستراتيجية إلى مبادرات وخطط تنفيذية وRoadmaps بمسؤوليات ومواعيد واضحة.",
        "إدارة محفظة المبادرات وترتيب الأولويات وفقًا للقيمة والتكلفة والمخاطر والموارد المتاحة.",
        "تطوير أطر قياس الأداء الاستراتيجي باستخدام KPIs وOKRs وBalanced Scorecard.",
        "متابعة تقدم المبادرات وتحليل الانحرافات والتأكد من تحقيق النتائج والمنافع المستهدفة.",
        "تنسيق العمل بين الإدارات والقيادات وحل التعارضات المتعلقة بالأولويات والموارد.",
        "إدارة مراجعات الاستراتيجية والحوكمة والمخاطر والتغييرات التي تؤثر على التنفيذ.",
        "إعداد التقارير والعروض التنفيذية وتقديم التوصيات والخيارات الاستراتيجية للإدارة العليا.",
      ],
      organize: "فهم حدود الدور",
      organizeText:
        "Strategy Manager يقود التخطيط الاستراتيجي وتنفيذ الاستراتيجية ومتابعة المبادرات والأداء والتنسيق بين الإدارات. Strategy Analyst يركز بصورة أكبر على جمع البيانات وتحليل الأسواق والأداء المالي وبناء النماذج والتوصيات التي تدعم القرارات. Business Strategist يركز على تحديد الاتجاه الاستراتيجي والاختيارات طويلة الأجل، وقد يكون دوره استشاريًا أو تحليليًا حسب المؤسسة. Business Development Manager يركز على تطوير فرص النمو والأسواق والشراكات التجارية. Project Manager يدير نطاق المشروع وجدوله وموارده ومخاطره، بينما Strategy Manager يضمن أن المبادرات والمشروعات تخدم الأهداف الاستراتيجية للمؤسسة. قد تتداخل هذه المسؤوليات في الشركات الصغيرة أو حسب الهيكل التنظيمي.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "استكشف القنوات والمجتمعات والمراجع التي تساعدك على تطوير مهارات التخطيط الاستراتيجي وقيادة التنفيذ وإدارة الأداء المؤسسي.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة مدير الاستراتيجية",
      dayIntro:
        "اكتشف كيف يدير Strategy Manager العمل الاستراتيجي اليومي، من متابعة المؤشرات والمبادرات والتنسيق مع الإدارات إلى قيادة مراجعات الأداء والتواصل مع الإدارة العليا.",
      junior: "مبتدئ",
      senior: "خبير",
      noDaysJunior: "لا توجد مهام للمستوى المبتدئ حاليًا.",
      noDaysSenior: "لا توجد مهام للمستوى الخبير حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يختلف نطاق Strategy Manager حسب حجم المؤسسة وهيكلها. قد يركز الدور على Corporate Strategy أو Strategy Execution أو Strategic Planning أو Enterprise Transformation أو Performance Management. في بعض الشركات يكون مدير الاستراتيجية مسؤولًا عن فريق متخصص، وفي شركات أخرى يعمل كحلقة وصل مباشرة بين الإدارة العليا والإدارات التنفيذية. لا يعني المسمى بالضرورة امتلاك صلاحية تنفيذ جميع المبادرات؛ فقد تكون مسؤولية التنفيذ موزعة على ملاك المبادرات داخل الإدارات.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك وبيانات التخصص وفق إعدادات المنصة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Strategy & Business / Strategy Management",
      level: "Professional Level",
      title: "Strategy Manager",
      arabicTitle: "Strategy Manager",
      intro:
        "Explore how a Strategy Manager leads strategic planning, translates organizational goals into actionable initiatives, aligns resources and departments, and monitors performance to achieve long-term business priorities and results.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the Role",
      roleSummaryText:
        "A Strategy Manager leads the organization's strategic planning process and oversees the coordination and monitoring of strategy execution. The role involves understanding the company's current position and competitive environment, working with senior leadership to define strategic priorities and objectives, and translating those objectives into actionable initiatives and execution plans. Strategy Managers oversee strategy roadmaps, KPIs, and balanced scorecards; support resource and budget allocation; monitor initiative progress; and address execution gaps, risks, and cross-functional conflicts. They lead strategic performance reviews, coordinate across departments, and prepare executive reports and recommendations for leadership. Depending on the organization, the role may also cover enterprise transformation, growth programs, market expansion, and strategic partnerships.",
      focus: "Key Focus Areas",
      focusItems: [
        "Leading the development and refresh of the corporate strategy in alignment with the organization's vision and long-term objectives.",
        "Translating strategic objectives into initiatives, execution plans, and roadmaps with clear ownership and timelines.",
        "Managing the strategic initiative portfolio and prioritizing work based on value, cost, risk, and available resources.",
        "Developing strategic performance frameworks using KPIs, OKRs, and the Balanced Scorecard.",
        "Monitoring initiative progress, analyzing performance gaps, and ensuring targeted outcomes and benefits are achieved.",
        "Aligning departments and leadership teams and resolving conflicts related to priorities and resources.",
        "Managing strategy reviews, governance, risks, and changes that affect execution.",
        "Preparing executive reports and presentations and presenting strategic recommendations and options to senior leadership.",
      ],
      organize: "Understanding the Role",
      organizeText:
        "A Strategy Manager leads strategic planning, strategy execution, initiative monitoring, performance reviews, and cross-functional alignment. A Strategy Analyst focuses more on gathering and analyzing market and financial data, building models, and preparing recommendations that support decisions. A Business Strategist focuses on defining strategic direction and long-term choices, with responsibilities that may be advisory or analytical. A Business Development Manager focuses on growth opportunities, new markets, and commercial partnerships. A Project Manager manages project scope, schedules, resources, and risks, while a Strategy Manager ensures that initiatives and projects contribute to organizational strategic objectives. Responsibilities may overlap in smaller organizations or vary by organizational structure.",
      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and references covering strategic planning, strategy execution, and enterprise performance management.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Strategy Manager",
      dayIntro:
        "Explore how a Strategy Manager handles daily strategic responsibilities, from monitoring KPIs and initiatives and coordinating departments to leading performance reviews and engaging with senior leadership.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No junior-level tasks are currently available.",
      noDaysSenior: "No senior-level tasks are currently available.",
      dayNumber: "Task",
      profileNote:
        "The scope of a Strategy Manager varies according to organizational size and structure. The role may focus on corporate strategy, strategy execution, strategic planning, enterprise transformation, or performance management. In some companies, the manager leads a dedicated strategy team; in others, the role acts as a direct link between senior leadership and operational departments. The title does not necessarily imply direct authority over every initiative, as execution ownership may remain with initiative leaders across the organization.",
      tabList: "Role Sections",
      savingNote:
        "Your progress and role data are saved according to the platform settings.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Strategy Manager داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Strategy Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "11-strategy-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Strategy Manager] Failed to register profile.");
    return;
  }

  console.info("[Strategy Manager] Profile registered successfully.");
})();
