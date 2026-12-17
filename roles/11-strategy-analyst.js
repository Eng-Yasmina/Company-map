(() => {
  "use strict";

  /* =========================================================
   * 1. Strategy ANALYST DATA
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
          title: "McKinsey & Company",
          url: "https://www.youtube.com/@McKinsey",
          note: "تحليلات الأسواق والاقتصاد والصناعات وأداء الشركات والتحولات التنافسية، مع دراسات تساعد محلل الاستراتيجية على فهم العوامل المؤثرة في القرارات طويلة الأجل.",
        },
        {
          id: "youtube-2",
          title: "Boston Consulting Group (BCG)",
          url: "https://www.youtube.com/user/BCG",
          note: "محتوى عن Strategic Analysis وCompetitive Advantage وMarket Trends وBusiness Transformation وGrowth Strategies.",
        },
        {
          id: "youtube-3",
          title: "Bain & Company",
          url: "https://www.youtube.com/user/BainandCompany",
          note: "دراسات وأفكار عن تحليل الأسواق والمنافسين والنمو والربحية وتحسين أداء الشركات.",
        },
        {
          id: "youtube-4",
          title: "Harvard Business Review",
          url: "https://www.youtube.com/user/HarvardBusiness",
          note: "مناقشات ودراسات حالة عن التفكير الاستراتيجي والقيادة والتحليل التنافسي واتخاذ القرارات الإدارية.",
        },
        {
          id: "youtube-5",
          title: "Institute of Management Accountants (IMA)",
          url: "https://www.youtube.com/user/IMAInstitute",
          note: "محتوى يربط التحليل الاستراتيجي بالأداء المالي وإدارة المخاطر والتخطيط والقرارات المبنية على البيانات.",
        },
        {
          id: "youtube-6",
          title: "Corporate Finance Institute (CFI)",
          url: "https://www.youtube.com/@CorporateFinanceInstitute",
          note: "شرح Financial Analysis وFinancial Modeling وValuation وBusiness Performance Analysis، وهي مهارات مهمة عند تقييم البدائل الاستراتيجية.",
        },
        {
          id: "youtube-7",
          title: "Strategyzer",
          url: "https://www.youtube.com/@Strategyzer",
          note: "شرح Business Model Canvas وValue Proposition Canvas وتحليل نماذج الأعمال واختبار الافتراضات التجارية.",
        },
        {
          id: "youtube-8",
          title: "MIT Sloan Management Review",
          url: "https://www.youtube.com/user/MITSloanManagement",
          note: "محتوى عن الاستراتيجية والابتكار والتحول الرقمي وتحليل التغيرات التي تؤثر على مستقبل المؤسسات.",
        },
        {
          id: "youtube-9",
          title: "Stanford Graduate School of Business",
          url: "https://www.youtube.com/user/stanfordbusiness",
          note: "محاضرات ومناقشات عن الاستراتيجية والأسواق ونماذج الأعمال والقرارات الإدارية وتحليل الحالات الواقعية.",
        },
        {
          id: "youtube-10",
          title: "Think School",
          url: "https://www.youtube.com/@ThinkSchool",
          note: "دراسات حالة مرئية عن استراتيجيات الشركات ونماذج الإيرادات والمنافسة والتوسع وتحليل القرارات التجارية.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "Harvard Business Review",
          url: "https://www.facebook.com/HBR",
          note: "مقالات ومناقشات عن الإدارة والاستراتيجية والقيادة وتحليل القرارات.",
        },
        {
          id: "facebook-2",
          title: "McKinsey & Company",
          url: "https://www.facebook.com/McKinsey",
          note: "تقارير وأفكار عن اتجاهات الأسواق والاقتصاد وأداء الشركات والتحولات الاستراتيجية.",
        },
        {
          id: "facebook-3",
          title: "Boston Consulting Group",
          url: "https://www.facebook.com/BCG",
          note: "محتوى عن الاستشارات الإدارية والاستراتيجية والابتكار والتنافسية.",
        },
        {
          id: "facebook-4",
          title: "Corporate Finance Institute",
          url: "https://www.facebook.com/CorporateFinanceInstitute",
          note: "مواد تعليمية في التحليل المالي وتقييم الشركات والتخطيط والأداء.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "Harvard Business Review",
          url: "https://www.instagram.com/harvard_business_review/",
          note: "أفكار مختصرة ودراسات عن الاستراتيجية والإدارة واتخاذ القرارات.",
        },
        {
          id: "instagram-2",
          title: "McKinsey & Company",
          url: "https://www.instagram.com/mckinseyco/",
          note: "ملخصات مرئية للاتجاهات الاقتصادية والتكنولوجية والتنافسية.",
        },
        {
          id: "instagram-3",
          title: "Boston Consulting Group",
          url: "https://www.instagram.com/bcg/",
          note: "محتوى عن التحول المؤسسي والنمو والاستراتيجية والابتكار.",
        },
        {
          id: "instagram-4",
          title: "Strategyzer",
          url: "https://www.instagram.com/strategyzer/",
          note: "أفكار مرئية عن نماذج الأعمال والقيمة المقدمة والابتكار التجاري.",
        },
        {
          id: "instagram-5",
          title: "Corporate Finance Institute",
          url: "https://www.instagram.com/corporatefinanceinstitute/",
          note: "مفاهيم مالية وتحليلية تساعد في فهم أداء الشركات وتقييم الخيارات الاستثمارية.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "Harvard Business Review",
          url: "https://www.tiktok.com/@harvardbusinessreview",
          note: "محتوى قصير عن التفكير الإداري والاستراتيجية والقيادة وتحليل المشكلات.",
        },
        {
          id: "tiktok-2",
          title: "McKinsey & Company",
          url: "https://www.tiktok.com/@mckinsey",
          note: "محتوى مرئي عن الاقتصاد والتكنولوجيا واتجاهات الأعمال والتحولات في الأسواق.",
        },
        {
          id: "tiktok-3",
          title: "Think School",
          url: "https://www.tiktok.com/@thethinkschool",
          note: "دراسات حالة مختصرة عن المنافسة ونماذج الأعمال واستراتيجيات الشركات.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "Strategic Management Society (SMS)",
          url: "https://www.strategicmanagement.net/",
          note: "مجتمع مهني وأكاديمي متخصص في Strategic Management والبحث الاستراتيجي والتنافسية وتحليل المؤسسات.",
        },
        {
          id: "community-2",
          title: "Association for Strategic Planning (ASP)",
          url: "https://www.strategyassociation.org/",
          note: "مجتمع مهني للتخطيط الاستراتيجي وتطوير الممارسات والأدوات المستخدمة في تحليل الاستراتيجية وتنفيذها.",
        },
        {
          id: "community-3",
          title: "Strategic Management Society — LinkedIn",
          url: "https://www.linkedin.com/company/strategic-management-society/",
          note: "متابعة النقاشات والأبحاث والفعاليات المهنية المتعلقة بالإدارة والاستراتيجية.",
        },
        {
          id: "community-4",
          title: "Institute of Management Accountants (IMA)",
          url: "https://www.imanet.org/",
          note: "مجتمع مهني مفيد لفهم العلاقة بين التحليل المالي والتخطيط وإدارة الأداء والقرارات الاستراتيجية.",
        },
        {
          id: "community-5",
          title: "Strategyzer",
          url: "https://www.strategyzer.com/",
          note: "مصادر ومجتمع حول Business Model Innovation وValue Proposition Design واختبار الفرضيات التجارية.",
        },
        {
          id: "community-6",
          title: "CFA Institute Community",
          url: "https://www.cfainstitute.org/",
          note: "مصادر مهنية في تحليل الاستثمارات والاقتصاد والأسواق وتقييم الشركات، وهي مفيدة عند العمل على القرارات الاستراتيجية ذات البعد المالي.",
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
        title: "Corporate Finance Institute — Strategic Analysis",
        url: "https://corporatefinanceinstitute.com/resources/management/strategic-analysis/",
        note: "مدخل لفهم Strategic Analysis ومراحله، من دراسة البيئة الداخلية والخارجية إلى تقييم الاستراتيجية الحالية وصياغة البدائل والتوصيات.",
      },
      {
        id: "knowledge-2",
        title: "IMA — Strategic Analysis for Management",
        url: "https://prodcm.imanet.org/-/media/IMA/Files/Home/Webinars/f091f646-385b-6693-6029-de549ce942d5_file.ashx",
        note: "مرجع يشرح أدوات التحليل الاستراتيجي، ومنها Environmental Scanning وCompetitive Analysis وSWOT وValue Chain Analysis وScenario Planning.",
      },
      {
        id: "knowledge-3",
        title: "Harvard Business Review — Strategy",
        url: "https://hbr.org/topic/subject/strategy",
        note: "مقالات وأبحاث عن الاستراتيجية المؤسسية والميزة التنافسية وتحليل الأسواق والقرارات الإدارية ودراسات الحالات.",
      },
      {
        id: "knowledge-4",
        title: "McKinsey — Strategy & Corporate Finance Insights",
        url: "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/how-we-help-clients/scfinsights",
        note: "تحليلات عن الأداء المؤسسي وخلق القيمة والقوى الاقتصادية واتجاهات الأسواق والفرص الاستراتيجية.",
      },
      {
        id: "knowledge-5",
        title: "BCG Insights",
        url: "https://www.bcg.com/insights",
        note: "تقارير ودراسات عن الاستراتيجية والنمو والابتكار والتحول الرقمي والمنافسة وتطوير أداء المؤسسات.",
      },
      {
        id: "knowledge-6",
        title: "Bain Insights",
        url: "https://www.bain.com/insights/",
        note: "دراسات عن الاستراتيجية والنمو والربحية وتجربة العملاء والميزة التنافسية والاستحواذات.",
      },
      {
        id: "knowledge-7",
        title: "MIT Sloan Management Review",
        url: "https://sloanreview.mit.edu/",
        note: "أبحاث عن الإدارة الاستراتيجية والابتكار والتحول الرقمي والقدرات التنظيمية والتغيرات التكنولوجية.",
      },
      {
        id: "knowledge-8",
        title: "Stanford Graduate School of Business — Insights",
        url: "https://www.gsb.stanford.edu/insights",
        note: "مقالات ومحاضرات ودراسات حالة عن الاستراتيجية وريادة الأعمال والأسواق ونماذج الأعمال والقيادة.",
      },
      {
        id: "knowledge-9",
        title: "Enterprise Ireland — Business Strategy Frameworks",
        url: "https://www.enterprise-ireland.com/en/insights-webinars/business-strategy-frameworks",
        note: "شرح تطبيقي لأدوات التحليل والتخطيط مثل Porter’s Five Forces وBlue Ocean Strategy وPESTLE وSWOT وBalanced Scorecard.",
      },
      {
        id: "knowledge-10",
        title: "MindTools — Strategy Analysis",
        url: "https://www.mindtools.com/your-toolkit/strategy-analysis/",
        note: "شرح أدوات مثل SWOT وVRIO وMcKinsey 7S وSkills Gap Analysis، مع توضيح ما الذي يساعد كل إطار تحليلي على اكتشافه.",
      },
      {
        id: "knowledge-11",
        title: "Strategyzer — Business Model Canvas",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "تعلم تحليل نموذج الأعمال عبر تسعة عناصر مترابطة تشمل العملاء والقيمة والقنوات والإيرادات والتكاليف والموارد والأنشطة والشراكات.",
      },
      {
        id: "knowledge-12",
        title: "World Economic Forum — Strategic Intelligence",
        url: "https://intelligence.weforum.org/",
        note: "استكشاف الترابط بين الاتجاهات العالمية والاقتصادية والتكنولوجية والاجتماعية، وفهم تأثيرها المحتمل على القطاعات والأسواق.",
      },
      {
        id: "knowledge-13",
        title: "OECD — Economic Outlook",
        url: "https://www.oecd.org/en/publications/oecd-economic-outlook.html",
        note: "تقارير اقتصادية تساعد على تحليل النمو والتضخم والتجارة والسياسات الاقتصادية وتقييم البيئة الكلية التي تعمل فيها الشركات.",
      },
      {
        id: "knowledge-14",
        title: "World Bank — Data",
        url: "https://data.worldbank.org/",
        note: "قاعدة بيانات للمؤشرات الاقتصادية والسكانية والتنموية، تُستخدم في المقارنات بين الدول ودراسات الأسواق وتقييم فرص التوسع.",
      },
      {
        id: "knowledge-15",
        title: "IMF — World Economic Outlook",
        url: "https://www.imf.org/en/Publications/WEO",
        note: "تقارير وتوقعات اقتصادية عن الناتج المحلي والتضخم والتجارة وأسعار الصرف والنمو العالمي، لدعم تحليل المخاطر والسيناريوهات.",
      },
      {
        id: "knowledge-16",
        title: "U.S. Small Business Administration — Market Research",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "مرجع عملي لدراسة الطلب وحجم السوق والعملاء والمنافسين وحواجز الدخول، مع أسئلة تساعد على بناء Market Research.",
      },
      {
        id: "knowledge-17",
        title: "Cambridge University Press — Tools for Strategy",
        url: "https://www.cambridge.org/core/elements/abs/tools-for-strategy/C843B370B13875EC6E18684BDF6749CF",
        note: "مرجع أكاديمي عن أدوات الاستراتيجية واستخدامها في تحليل الشركات وبناء الاستراتيجيات واتخاذ القرارات، مع توضيح أهمية اختيار الأداة المناسبة للمشكلة.",
      },
      {
        id: "knowledge-18",
        title: "The Strategist's Toolkit — Darden School of Business",
        url: "https://www.darden.virginia.edu/",
        note: "مرجع تطبيقي لأدوات التحليل الاستراتيجي، بما فيها تحليل الصناعة والمنافسة والقدرات والسيناريوهات والبدائل الاستراتيجية.",
      },
      {
        id: "knowledge-19",
        title: "Corporate Finance Institute — Financial Analysis",
        url: "https://corporatefinanceinstitute.com/resources/financial-analysis/",
        note: "تعلم قراءة القوائم المالية وتحليل الأداء والربحية والتدفقات النقدية والنسب المالية لدعم تقييم الوضع المالي للشركة.",
      },
      {
        id: "knowledge-20",
        title: "Gartner — Insights",
        url: "https://www.gartner.com/en/insights",
        note: "أبحاث واتجاهات سوقية وتقنية ومؤسسية تساعد على فهم تطور الصناعات والمخاطر والفرص، مع مراعاة أن بعض المحتوى يتطلب اشتراكًا.",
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
          title: "BCG Growth-Share Matrix",
          year: 1970,
          url: "",
          note: "تحليل محفظة المنتجات أو وحدات الأعمال وفق معدل نمو السوق والحصة السوقية النسبية، لتحديد أولويات الاستثمار والتوسع أو تقليل الإنفاق.",
        },
        {
          id: "before-2",
          title: "OKRs (Objectives and Key Results)",
          year: 1970,
          url: "",
          note: "تحويل الأهداف الاستراتيجية إلى Objectives واضحة وKey Results قابلة للقياس، وربط الأولويات بين الإدارات ومتابعة التقدم بصورة دورية.",
        },
        {
          id: "before-3",
          title: "Porter's Five Forces",
          year: 1979,
          url: "",
          note: "تحليل جاذبية الصناعة وشدة المنافسة من خلال المنافسين الحاليين والداخلين الجدد والمنتجات البديلة وقوة الموردين والعملاء.",
        },
        {
          id: "before-4",
          title: "Value Chain Analysis",
          year: 1985,
          url: "",
          note: "تحليل الأنشطة الأساسية والداعمة داخل الشركة لتحديد مصادر القيمة والتكلفة والميزة التنافسية وفرص تحسين الكفاءة والربحية.",
        },
        {
          id: "before-5",
          title: "Balanced Scorecard",
          year: 1992,
          url: "",
          note: "قياس تنفيذ الاستراتيجية من خلال أربعة أبعاد: الأداء المالي والعملاء والعمليات الداخلية والتعلم والنمو، وربط كل بُعد بأهداف ومؤشرات أداء.",
        },
        {
          id: "before-6",
          title: "Business Model Canvas",
          year: 2010,
          url: "https://www.strategyzer.com/library/the-business-model-canvas",
          note: "تحليل نموذج العمل من خلال شرائح العملاء والقيمة المقدمة والقنوات والعلاقات والإيرادات والموارد والأنشطة والشراكات والتكاليف.",
        },
        {
          id: "before-7",
          title: "Value Proposition Canvas",
          year: 2014,
          url: "https://www.strategyzer.com/",
          note: "تحليل احتياجات العملاء ومشكلاتهم والمنافع التي يبحثون عنها، ومقارنتها بالمنتجات والخدمات لتقييم مدى توافق العرض مع احتياجات السوق.",
        },
        {
          id: "before-8",
          title: "SWOT Analysis",
          year: null,
          url: "",
          note: "تقييم نقاط القوة والضعف الداخلية والفرص والتهديدات الخارجية، وربط النتائج بالقرارات والمبادرات الاستراتيجية.",
        },
        {
          id: "before-9",
          title: "PESTLE Analysis",
          year: null,
          url: "",
          note: "تحليل العوامل السياسية والاقتصادية والاجتماعية والتكنولوجية والقانونية والبيئية التي قد تؤثر على الشركة والسوق.",
        },
        {
          id: "before-10",
          title: "Market Sizing (TAM / SAM / SOM)",
          year: null,
          url: "",
          note: "تقدير حجم السوق الكلي TAM والسوق القابل للخدمة SAM والحصة الممكن الوصول إليها SOM، لتقييم حجم الفرصة وتحديد نطاق النمو الواقعي.",
        },
        {
          id: "before-11",
          title: "Competitive Intelligence & Benchmarking",
          year: null,
          url: "",
          note: "جمع وتحليل المعلومات عن المنافسين ومقارنة المنتجات والأسعار والتموضع والحصة السوقية والأداء لتحديد الفجوات والفرص التنافسية.",
        },
        {
          id: "before-12",
          title: "Business Requirements & Stakeholder Analysis",
          year: null,
          url: "",
          note: "فهم أهداف الإدارات وأصحاب المصلحة، وتحديد الأسئلة والاحتياجات التي يجب أن يجيب عنها التحليل الاستراتيجي قبل البدء في جمع البيانات.",
        },
        {
          id: "before-13",
          title: "Financial & Strategic Modeling",
          year: null,
          url: "",
          note: "بناء نماذج لتحليل الإيرادات والتكاليف والربحية والاستثمارات والتدفقات النقدية، وربط الافتراضات المالية بالاختيارات الاستراتيجية.",
        },
        {
          id: "before-14",
          title: "Scenario & Sensitivity Analysis",
          year: null,
          url: "",
          note: "اختبار تأثير تغير الافتراضات مثل الطلب والأسعار والتكاليف ومعدلات النمو على النتائج، ومقارنة السيناريوهات المتفائلة والأساسية والمتشائمة.",
        },
        {
          id: "before-15",
          title: "Root Cause Analysis",
          year: null,
          url: "",
          note: "تحديد الأسباب الجذرية وراء انخفاض الأداء أو تراجع الإيرادات أو فقدان الحصة السوقية، بدلًا من الاكتفاء بملاحظة الأعراض.",
        },
        {
          id: "before-16",
          title: "Strategic Options Assessment",
          year: null,
          url: "",
          note: "تحديد البدائل الاستراتيجية المتاحة ومقارنتها وفق معايير مثل العائد المتوقع والتكلفة والمخاطر والقدرات المطلوبة وسرعة التنفيذ.",
        },
        {
          id: "before-17",
          title: "Cost-Benefit Analysis",
          year: null,
          url: "",
          note: "مقارنة التكاليف المباشرة وغير المباشرة بالمنافع المتوقعة من المبادرات والمشروعات، لتقييم جدواها وأولويات الاستثمار فيها.",
        },
        {
          id: "before-18",
          title: "Strategic KPI Analysis",
          year: null,
          url: "",
          note: "تحليل مؤشرات الأداء مثل Revenue Growth وMarket Share وGross Margin وCustomer Retention وROI وForecast Accuracy وInitiative Completion Rate، ومقارنة النتائج بالمستهدفات.",
        },
        {
          id: "before-19",
          title: "Executive Reporting & Recommendation Writing",
          year: null,
          url: "",
          note: "تحويل البيانات والتحليلات إلى Insights وتوصيات واضحة، مع توضيح الأدلة والافتراضات والمخاطر والآثار المتوقعة لدعم قرارات الإدارة العليا.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Gartner",
          year: 1979,
          url: "https://www.gartner.com/",
          note: "الاستفادة من أبحاث السوق والاتجاهات التقنية والمقارنات القطاعية وتقييم الموردين لدعم Market Intelligence والتحليل الاستراتيجي. السنة تشير إلى تأسيس المؤسسة.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "أداة أساسية لتنظيف البيانات وتحليلها وبناء النماذج المالية والتوقعات والسيناريوهات والمقارنات وجداول تقييم المبادرات الاستراتيجية.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد Executive Presentations وStrategy Reports لعرض نتائج التحليل والبدائل والتوصيات والأرقام والمخاطر أمام الإدارة العليا.",
        },
        {
          id: "tool-4",
          title: "SQL — PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "استخراج البيانات من قواعد البيانات وكتابة Queries لتحليل العملاء والإيرادات والمنتجات والمعاملات واكتشاف الأنماط.",
        },
        {
          id: "tool-5",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "متابعة المبادرات والمشروعات الاستراتيجية التي تتطلب تنسيقًا بين فرق التكنولوجيا والمنتج والعمليات، ومراقبة التقدم والعوائق.",
        },
        {
          id: "tool-6",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "استكشاف البيانات وإنشاء Visual Analytics وDashboards تساعد على اكتشاف الاتجاهات والعلاقات والفجوات في الأداء.",
        },
        {
          id: "tool-7",
          title: "Workday Adaptive Planning",
          year: 2003,
          url: "https://www.workday.com/en-us/products/adaptive-planning/overview.html",
          note: "إعداد الخطط المالية والتشغيلية والتوقعات وتحليل الانحرافات ومقارنة السيناريوهات لدعم القرارات المتعلقة بالموارد والاستثمار. بدأ المنتج باسم Adaptive Planning قبل استحواذ Workday على الشركة.",
        },
        {
          id: "tool-8",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إجراء التحليلات والجداول والمقارنات التعاونية ومشاركة النماذج والافتراضات والنتائج مع أعضاء الفريق.",
        },
        {
          id: "tool-9",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل تغير الاهتمام بالموضوعات والمنتجات عبر الزمن والمناطق الجغرافية، واستخدامه كمؤشر مساعد لدراسة الطلب والاتجاهات.",
        },
        {
          id: "tool-10",
          title: "Anaplan",
          year: 2006,
          url: "https://www.anaplan.com/",
          note: "دعم التخطيط المؤسسي وربط الخطط المالية والتجارية والتشغيلية وبناء سيناريوهات وتوقعات متكاملة.",
        },
        {
          id: "tool-11",
          title: "Crunchbase",
          year: 2007,
          url: "https://www.crunchbase.com/",
          note: "بحث الشركات الناشئة والاستثمارات وجولات التمويل والمستثمرين والمنافسين لفهم ديناميكيات السوق والقطاعات الناشئة.",
        },
        {
          id: "tool-12",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل الزيارات الرقمية ومصادر الجمهور والاهتمامات والمنافسين والقنوات الرقمية لدعم Market Intelligence وCompetitive Benchmarking.",
        },
        {
          id: "tool-13",
          title: "Statista",
          year: 2007,
          url: "https://www.statista.com/",
          note: "الوصول إلى إحصاءات السوق والصناعات وسلوك المستهلكين والمؤشرات الاقتصادية لدعم Market Sizing وMarket Research، مع التحقق من المصدر الأصلي للبيانات.",
        },
        {
          id: "tool-14",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "تنظيم مهام التحليل والمشروعات الاستراتيجية وتوزيع المسؤوليات ومتابعة المواعيد والاعتماديات بين فرق العمل.",
        },
        {
          id: "tool-15",
          title: "ClearPoint Strategy",
          year: null,
          url: "https://www.clearpointstrategy.com/",
          note: "إدارة الخطط الاستراتيجية وربط الأهداف بالمبادرات وKPIs والتقارير ومتابعة الأداء المؤسسي. تاريخ إطلاق المنتج غير محدد هنا.",
        },
        {
          id: "tool-16",
          title: "Strategyzer",
          year: 2010,
          url: "https://www.strategyzer.com/",
          note: "تحليل نماذج الأعمال والقيمة المقدمة وتصميم البدائل التجارية باستخدام Business Model Canvas وValue Proposition Canvas.",
        },
        {
          id: "tool-17",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "إنشاء Strategy Maps وProcess Maps وValue Chain Diagrams وStakeholder Maps والرسوم التي توضح العلاقات والاعتماديات.",
        },
        {
          id: "tool-18",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تنظيم جلسات التحليل الاستراتيجي ورسم خرائط العلاقات والعمليات والفرضيات والسيناريوهات ومناقشة النتائج مع فرق العمل.",
        },
        {
          id: "tool-19",
          title: "Dealroom",
          year: 2013,
          url: "https://dealroom.co/",
          note: "تحليل منظومات الشركات الناشئة والاستثمارات والتقنيات والأسواق والفرص الناشئة، مع بيانات تساعد في تقييم التوسع والقطاعات.",
        },
        {
          id: "tool-20",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "بيئة تفاعلية لتوثيق خطوات التحليل وتشغيل Python ومراجعة البيانات والرسوم والنتائج بطريقة قابلة لإعادة الاستخدام.",
        },
        {
          id: "tool-21",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل بيانات الشركة وبناء Dashboards لمتابعة KPIs والإيرادات والربحية والحصة السوقية والأداء الفعلي مقابل المستهدف.",
        },
        {
          id: "tool-22",
          title: "Cascade Strategy",
          year: 2015,
          url: "https://www.cascade.app/",
          note: "تنظيم الأهداف الاستراتيجية والمبادرات والمسؤوليات ومؤشرات الأداء ومتابعة تقدم تنفيذ الاستراتيجية.",
        },
        {
          id: "tool-23",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير ولوحات بيانات تفاعلية لدمج مؤشرات الأداء والتسويق والمبيعات ومصادر البيانات المختلفة. أُطلق باسم Google Data Studio في 2016.",
        },
        {
          id: "tool-24",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق أبحاث السوق والافتراضات والملاحظات والقرارات الاستراتيجية وتنظيم مصادر المعلومات ومهام التحليل.",
        },
        {
          id: "tool-25",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "تنظيم قواعد بيانات المنافسين والأسواق والفرص والمبادرات ومتابعة مراحل البحث والتحليل وتحديث المعلومات.",
        },
        {
          id: "tool-26",
          title: "Pigment",
          year: 2019,
          url: "https://www.pigment.com/",
          note: "التخطيط والتحليل المؤسسي وبناء السيناريوهات والتوقعات وربط الأداء المالي والتشغيلي بالأهداف الاستراتيجية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "AlphaSense",
          year: 2011,
          url: "https://www.alpha-sense.com/",
          note: "منصة استخبارات سوقية مدعومة بالذكاء الاصطناعي، تساعد في البحث داخل تقارير الشركات ومكالمات الأرباح والأبحاث والمستندات السوقية لاستخراج المعلومات والإشارات التي تدعم التحليل التنافسي والاستراتيجي.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل الأسواق والمنافسين، وتلخيص الأبحاث والتقارير، واستخراج الفرضيات والاتجاهات، ومقارنة السيناريوهات وصياغة التوصيات. يجب التحقق من البيانات والمصادر قبل اعتماد النتائج.",
        },
        {
          id: "ai-3",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تحليل جداول Excel والتقارير، وتلخيص المستندات والاجتماعات، وإعداد Executive Presentations وعروض PowerPoint اعتمادًا على البيانات والمستندات المتاحة.",
        },
        {
          id: "ai-4",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل التقارير الاستراتيجية الطويلة ودراسات السوق والمستندات، واستخراج الافتراضات والمخاطر والتناقضات ومقارنة البدائل وتلخيص النتائج.",
        },
        {
          id: "ai-5",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث وتحليل المعلومات وتلخيص التقارير ودراسة الاتجاهات وإعداد مسودات التحليلات والعروض الاستراتيجية، مع التحقق من المصادر والأرقام.",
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
        title: "Strategic Situation Analysis",
        note: "اختر شركة حقيقية وحلل وضعها الحالي من خلال دراسة نموذج الأعمال والمنتجات والعملاء والإيرادات والقدرات الداخلية والمنافسة. اكتب Strategic Assessment يوضح أين تقف الشركة وما أهم القضايا الاستراتيجية التي تواجهها.",
      },
      {
        id: "practice-2",
        title: "SWOT Analysis",
        note: "نفذ SWOT Analysis لشركة تعمل في قطاع التكنولوجيا. استخرج نقاط القوة والضعف من داخل الشركة والفرص والتهديدات من السوق، ثم اربط النتائج ببعضها واقترح Strategic Implications لكل مجموعة.",
      },
      {
        id: "practice-3",
        title: "PESTLE Analysis",
        note: "حلل العوامل السياسية والاقتصادية والاجتماعية والتكنولوجية والقانونية والبيئية المؤثرة على شركة تخطط للتوسع في سوق جديد. حدد أثر كل عامل واحتمالية حدوث التغير ومدى تأثيره على القرار.",
      },
      {
        id: "practice-4",
        title: "Porter's Five Forces Analysis",
        note: "اختر صناعة مثل التجارة الإلكترونية أو الاتصالات، وحلل المنافسة الحالية والداخلين الجدد والمنتجات البديلة وقوة الموردين والعملاء. قدم تقييمًا لمدى جاذبية الصناعة والضغوط التي تؤثر على الربحية.",
      },
      {
        id: "practice-5",
        title: "Competitive Intelligence Research",
        note: "اجمع معلومات عن خمسة منافسين لشركة محددة. حلل المنتجات والأسعار والشرائح المستهدفة وقنوات التوزيع ونقاط التميز والتحركات الأخيرة، وأنشئ Competitor Intelligence Report بمصادر موثقة.",
      },
      {
        id: "practice-6",
        title: "Competitive Benchmarking",
        note: "قارن شركتك بثلاث شركات منافسة باستخدام معايير موحدة مثل Revenue Growth وMarket Position وPricing وCustomer Experience وProduct Portfolio وDistribution. حدد الفجوات والممارسات التي يمكن الاستفادة منها.",
      },
      {
        id: "practice-7",
        title: "Market Sizing — TAM, SAM, SOM",
        note: "احسب TAM وSAM وSOM لخدمة SaaS تستهدف الشركات الصغيرة. استخدم Top-Down وBottom-Up Approaches، ووثق الافتراضات وعدد العملاء المحتملين ومتوسط الإنفاق ومعدلات الوصول إلى السوق.",
      },
      {
        id: "practice-8",
        title: "Market Segmentation Analysis",
        note: "قسم سوقًا معينًا إلى شرائح بناءً على حجم العملاء والاحتياجات والسلوك والقدرة الشرائية والموقع الجغرافي. قيّم حجم كل شريحة ونموها وربحيتها ومدى ملاءمتها لقدرات الشركة.",
      },
      {
        id: "practice-9",
        title: "Market Entry Assessment",
        note: "حلل دخول شركة مصرية إلى السوق السعودي. اجمع بيانات عن حجم السوق والمنافسين والأسعار واللوائح وقنوات التوزيع والشركاء المحتملين، ثم أعد تقريرًا يقارن بين خيارات الدخول المختلفة.",
      },
      {
        id: "practice-10",
        title: "Industry Trend Analysis",
        note: "اختر قطاعًا مثل FinTech أو Healthcare أو E-commerce، وحدد أهم الاتجاهات التي تغير شكل الصناعة. صنفها حسب التأثير الزمني والتجاري، ووضح أيها يمثل فرصة أو تهديدًا للشركات العاملة في القطاع.",
      },
      {
        id: "practice-11",
        title: "Business Model Analysis",
        note: "حلل Business Model لشركة باستخدام Business Model Canvas. ادرس شرائح العملاء والقيمة المقدمة والقنوات والعلاقات ومصادر الإيرادات والموارد والأنشطة والشراكات والتكاليف، وحدد نقاط القوة والضعف.",
      },
      {
        id: "practice-12",
        title: "Value Chain Analysis",
        note: "حلل سلسلة القيمة لشركة تصنيع أو تجارة إلكترونية. افحص الأنشطة الأساسية والداعمة والتكاليف والقيمة التي تضيفها كل مرحلة، وحدد فرص تحسين الكفاءة أو التميز التنافسي.",
      },
      {
        id: "practice-13",
        title: "Financial Performance Analysis",
        note: "حلل القوائم المالية لشركة لمدة ثلاث سنوات. احسب Revenue Growth وGross Margin وOperating Margin وEBITDA Margin وCurrent Ratio وROIC، ثم اربط التغيرات المالية بالأداء والقرارات التجارية.",
      },
      {
        id: "practice-14",
        title: "Revenue Growth Decomposition",
        note: "حلل أسباب نمو أو تراجع الإيرادات عن طريق فصل تأثير السعر والكمية ومزيج المنتجات والعملاء والأسواق. حدد المحركات الأساسية للتغير، ولا تكتفِ بملاحظة أن الإيرادات ارتفعت أو انخفضت.",
      },
      {
        id: "practice-15",
        title: "Unit Economics Analysis",
        note: "احسب Customer Acquisition Cost وLifetime Value وContribution Margin وPayback Period لشركة اشتراكات. قارن النتائج بين شرائح العملاء وقنوات الاكتساب، وحدد مدى استدامة اقتصاديات النمو.",
      },
      {
        id: "practice-16",
        title: "Scenario Planning",
        note: "أنشئ ثلاثة سيناريوهات لأداء شركة خلال السنوات الثلاث القادمة: Base Case وUpside Case وDownside Case. غيّر افتراضات النمو والتكاليف والطلب وسعر الصرف، ثم حلل النتائج والقرارات المناسبة لكل سيناريو.",
      },
      {
        id: "practice-17",
        title: "Sensitivity Analysis",
        note: "أنشئ Financial Model لمشروع استثماري، واختبر تأثير تغير الأسعار والتكاليف وحجم الطلب ومعدل النمو على NPV وIRR والربحية. حدد المتغيرات الأكثر تأثيرًا على النتيجة.",
      },
      {
        id: "practice-18",
        title: "Strategic Options Assessment",
        note: "لدى شركة ثلاثة بدائل: التوسع الجغرافي أو إطلاق منتج جديد أو الاستحواذ على منافس. أنشئ Decision Matrix تقارن بين Strategic Fit وExpected Return وCost وRisk وTime to Value والقدرات المطلوبة.",
      },
      {
        id: "practice-19",
        title: "Ansoff Matrix Analysis",
        note: "طبق Ansoff Matrix على شركة تريد زيادة نموها. حدد فرص Market Penetration وMarket Development وProduct Development وDiversification، ثم قارن بين المخاطر والموارد والعوائد المتوقعة.",
      },
      {
        id: "practice-20",
        title: "BCG Matrix Assessment",
        note: "حلل Portfolio من المنتجات أو وحدات الأعمال باستخدام Market Growth وRelative Market Share. صنفها إلى Stars وCash Cows وQuestion Marks وDogs، ثم قدم توصيات أولية لتوزيع الموارد.",
      },
      {
        id: "practice-21",
        title: "Strategic Investment Analysis",
        note: "قيّم مشروعًا استثماريًا مقترحًا من خلال Capital Expenditure وOperating Costs وRevenue Forecast وCash Flow وNPV وIRR وPayback Period. اكتب Investment Assessment يوضح جدوى المشروع والافتراضات والمخاطر.",
      },
      {
        id: "practice-22",
        title: "Business Case Development",
        note: "جهز Business Case لإطلاق خدمة رقمية جديدة. حدد المشكلة والفرصة والبدائل والتكاليف والمنافع والموارد والمخاطر والعائد المتوقع، ثم قدم توصية مبنية على التحليل.",
      },
      {
        id: "practice-23",
        title: "Strategic Risk Assessment",
        note: "أنشئ Strategic Risk Register لشركة تخطط للتوسع. حدد المخاطر السوقية والمالية والتشغيلية والتنظيمية والتكنولوجية، وقيّم Probability وImpact وRisk Exposure وخطط الاستجابة.",
      },
      {
        id: "practice-24",
        title: "Mergers and Acquisitions Screening",
        note: "ادرس شركة مستهدفة للاستحواذ عليها. حلل Strategic Fit وMarket Position وFinancial Performance وRevenue Synergies وCost Synergies والمخاطر، ثم أعد Preliminary Acquisition Assessment دون افتراض أن التوافق الاستراتيجي يعني تلقائيًا جدوى الصفقة.",
      },
      {
        id: "practice-25",
        title: "Strategic Partnership Evaluation",
        note: "قيّم شراكة محتملة بين شركة تقنية ومؤسسة مالية. حلل القيمة المتبادلة والقدرات التي يقدمها كل طرف والتكاليف ونموذج الإيرادات والاعتماديات والمخاطر ومؤشرات نجاح الشراكة.",
      },
      {
        id: "practice-26",
        title: "Strategic KPI Analysis",
        note: "حلل مجموعة KPIs لشركة وقيم مدى ارتباطها بالأهداف الاستراتيجية. افحص تعريف كل مؤشر وطريقة حسابه ومصدر البيانات والمستهدف والنتائج الفعلية، وحدد المؤشرات التي تحتاج إلى تعديل.",
      },
      {
        id: "practice-27",
        title: "Strategic Performance Dashboard",
        note: "أنشئ Dashboard باستخدام Power BI أو Tableau لعرض Revenue Growth وProfitability وMarket Share وCustomer Retention وStrategic Initiative Progress. أضف Actual مقابل Target وVariance وTrend Analysis.",
      },
      {
        id: "practice-28",
        title: "Strategic Initiative Prioritization",
        note: "حلل قائمة مبادرات استراتيجية وقيّم كل مبادرة وفق Strategic Impact وFinancial Return وFeasibility وRisk وResource Requirements. رتب المبادرات باستخدام Scoring Model واشرح أسباب ترتيبك.",
      },
      {
        id: "practice-29",
        title: "Strategy Execution Gap Analysis",
        note: "قارن النتائج الفعلية للمبادرات الاستراتيجية بالأهداف المعتمدة. حدد الفجوات وأسبابها والاعتماديات والموارد غير المتاحة، ثم اقترح Corrective Actions قابلة للقياس.",
      },
      {
        id: "practice-30",
        title: "Executive Decision Brief",
        note: "حول تحليلًا طويلًا لسوق أو فرصة استثمارية إلى Executive Brief من صفحة أو صفحتين. اعرض المشكلة والبيانات المهمة والبدائل والمخاطر والتوصية والقرار المطلوب من الإدارة.",
      },
      {
        id: "practice-31",
        title: "Strategic Research Presentation",
        note: "جهز عرضًا للإدارة العليا عن سوق جديد أو تحرك تنافسي مهم. استخدم مصادر موثوقة ورسومًا بيانية واضحة، وافصل بين الحقائق والافتراضات والتوقعات والاستنتاجات.",
      },
      {
        id: "practice-32",
        title: "End-to-End Strategy Analysis Simulation",
        note: "نفذ مشروع تحليل استراتيجي متكامل لشركة تواجه تباطؤًا في النمو. اجمع بيانات السوق والمنافسين والأداء المالي والتشغيلي، وحدد الأسباب الجذرية والفرص والسيناريوهات والبدائل، ثم أعد Financial Model وDecision Matrix وExecutive Report يتضمن توصيات مدعومة بالأرقام.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unreliable Market Data",
        note: "المشكلة: بيانات السوق من مصادر مختلفة غير متطابقة أو غير موثوقة. التشخيص: راجع تاريخ النشر والمنهجية والتغطية الجغرافية وتعريف المؤشرات. الحل: قارن أكثر من مصدر، وارجع إلى المصدر الأصلي متى أمكن، ووثق جودة البيانات والقيود قبل استخدامها.",
      },
      {
        id: "troubleshooting-2",
        title: "Incomplete Competitor Information",
        note: "المشكلة: لا تتوفر معلومات كافية عن أسعار المنافسين أو إيراداتهم أو استراتيجياتهم. التشخيص: حدد المعلومات المتاحة والمفقودة ودرجة موثوقيتها. الحل: استخدم المصادر العامة والتقارير الرسمية وتحليل المنتجات والعملاء والقنوات، وافصل بين الحقائق والتقديرات.",
      },
      {
        id: "troubleshooting-3",
        title: "Inconsistent Market Sizing Results",
        note: "المشكلة: تقديرات TAM وSAM وSOM تختلف بشدة بين المصادر أو طرق الحساب. التشخيص: راجع تعريف السوق والشرائح والافتراضات ومعدلات التبني. الحل: استخدم Top-Down وBottom-Up Approaches، واشرح نطاق التقديرات بدلًا من تقديم رقم واحد باعتباره حقيقة مؤكدة.",
      },
      {
        id: "troubleshooting-4",
        title: "Biased Strategic Research",
        note: "المشكلة: التحليل يدعم قرارًا مسبقًا بدلًا من اختبار البدائل بموضوعية. التشخيص: افحص اختيار المصادر والافتراضات والأدلة المخالفة. الحل: استخدم Counterarguments وAlternative Hypotheses وIndependent Validation، وميز بين الأدلة والتفسيرات الشخصية.",
      },
      {
        id: "troubleshooting-5",
        title: "Conflicting Industry Reports",
        note: "المشكلة: تقارير الصناعة تقدم تقديرات مختلفة لحجم السوق أو معدل النمو. التشخيص: قارن التعريفات والنطاق الزمني والمنطقة الجغرافية والمنهجية. الحل: حدد سبب الاختلاف، واختر التقدير الأنسب لسؤال التحليل، ووضح حدود المقارنة.",
      },
      {
        id: "troubleshooting-6",
        title: "Incorrect Competitor Benchmarking",
        note: "المشكلة: المقارنة بين الشركة ومنافسين يختلفون في الحجم أو نموذج الأعمال أو الأسواق المستهدفة. التشخيص: افحص مدى قابلية المقارنة بين الشركات والمؤشرات. الحل: استخدم Peer Group مناسبًا وNormalize Metrics عند الحاجة، ووضح الفروق التي تمنع المقارنة المباشرة.",
      },
      {
        id: "troubleshooting-7",
        title: "Market Trends Misinterpreted",
        note: "المشكلة: يتم التعامل مع تغير مؤقت في السوق باعتباره اتجاهًا طويل الأجل. التشخيص: افحص البيانات عبر فترات متعددة وحدد الموسمية والعوامل الاستثنائية. الحل: استخدم Historical Trend Analysis وLeading Indicators وScenario Analysis قبل بناء استنتاج استراتيجي.",
      },
      {
        id: "troubleshooting-8",
        title: "Weak PESTLE or SWOT Findings",
        note: "المشكلة: التحليل يحتوي على عبارات عامة لا تساعد على اتخاذ قرار. التشخيص: افحص ارتباط كل نقطة بالشركة وأثرها واحتمالية حدوثها. الحل: حول كل عامل إلى Strategic Implication واضح، وحدد أثره الزمني وأولويته والاستجابة المحتملة.",
      },
      {
        id: "troubleshooting-9",
        title: "Financial Model Produces Unrealistic Results",
        note: "المشكلة: النموذج المالي يتوقع أرباحًا أو نموًا غير منطقي. التشخيص: راجع Revenue Drivers وCost Assumptions وFormulas وWorking Capital وCash Flow. الحل: اختبر المعادلات وافصل بين الافتراضات والبيانات الفعلية وقارن النتائج بالأداء التاريخي ومؤشرات الصناعة.",
      },
      {
        id: "troubleshooting-10",
        title: "Incorrect Financial Forecast",
        note: "المشكلة: توقعات الإيرادات أو التكاليف تختلف كثيرًا عن النتائج الفعلية. التشخيص: حلل Forecast Variance وحدد المتغيرات التي سببت الانحراف. الحل: أعد ضبط الافتراضات باستخدام Driver-Based Forecasting، وحدث التوقعات دوريًا بناءً على أحدث المعلومات.",
      },
      {
        id: "troubleshooting-11",
        title: "Revenue Growth Misdiagnosis",
        note: "المشكلة: يتم تفسير نمو الإيرادات على أنه تحسن استراتيجي رغم أن السبب قد يكون زيادة الأسعار أو حدثًا مؤقتًا. التشخيص: افصل تأثير Volume وPrice وProduct Mix وNew Customers وExisting Customers. الحل: استخدم Revenue Bridge لتحديد مصادر النمو ومدى استدامتها.",
      },
      {
        id: "troubleshooting-12",
        title: "Negative Unit Economics",
        note: "المشكلة: الشركة تنمو لكنها تخسر على مستوى كل عميل أو معاملة. التشخيص: راجع CAC وLTV وContribution Margin وCost to Serve وPayback Period. الحل: حلل النتائج حسب الشريحة والقناة والمنتج، وحدد ما إذا كان التحسن ممكنًا من التسعير أو التكاليف أو الاحتفاظ بالعملاء.",
      },
      {
        id: "troubleshooting-13",
        title: "Sensitivity Analysis Reveals High Risk",
        note: "المشكلة: تغير بسيط في افتراض واحد يؤدي إلى تراجع كبير في الجدوى المالية. التشخيص: حدد المتغيرات الأكثر حساسية وتأثيرها على NPV وIRR والربحية. الحل: ضع نطاقات افتراضات واقعية وحدد نقاط التعادل وخيارات تقليل التعرض للمخاطر.",
      },
      {
        id: "troubleshooting-14",
        title: "Conflicting Financial Data",
        note: "المشكلة: الأرقام في تقارير المالية والمبيعات وBI لا تتطابق. التشخيص: راجع تعريف الإيرادات والفترات الزمنية والعملات والضرائب ومصادر البيانات. الحل: اتفق على Source of Truth وتعريفات موحدة، وسجل أي تسويات أو فروق في التقرير.",
      },
      {
        id: "troubleshooting-15",
        title: "Strategic KPI Misalignment",
        note: "المشكلة: المؤشرات المستخدمة لا تعكس الأهداف الاستراتيجية أو تشجع على سلوك غير مرغوب. التشخيص: اربط كل KPI بالهدف الذي يقيسه، وافحص طريقة احتسابه والحوافز المرتبطة به. الحل: أعد تصميم KPI Framework يجمع بين مؤشرات النتائج والمؤشرات المحركة لها.",
      },
      {
        id: "troubleshooting-16",
        title: "Poor Dashboard Performance Visibility",
        note: "المشكلة: لوحة الأداء تعرض أرقامًا كثيرة دون أن توضح أين توجد المشكلة. التشخيص: راجع اختيار KPIs والمرئيات والفلاتر ومستوى التفصيل. الحل: نظم Dashboard حول الأهداف الاستراتيجية، وأظهر Actual مقابل Target وVariance والاتجاه والمالك والإجراء المطلوب.",
      },
      {
        id: "troubleshooting-17",
        title: "Correlation Mistaken for Causation",
        note: "المشكلة: التحليل يستنتج أن متغيرًا تسبب في نتيجة لمجرد وجود علاقة بينهما. التشخيص: افحص المتغيرات المؤثرة والعوامل الخارجية وتسلسل الأحداث. الحل: استخدم اختبارات مناسبة وتصميمًا تحليليًا يدعم الاستدلال السببي، أو صغ النتيجة باعتبارها ارتباطًا يحتاج إلى تحقق.",
      },
      {
        id: "troubleshooting-18",
        title: "Conflicting Strategic Options",
        note: "المشكلة: البدائل الاستراتيجية تبدو متقاربة ولا توجد طريقة واضحة للمفاضلة بينها. التشخيص: راجع معايير التقييم والأوزان والافتراضات. الحل: أنشئ Decision Matrix تربط Strategic Fit وReturn وRisk وFeasibility وTime to Value، واختبر تأثير تغيير الأوزان.",
      },
      {
        id: "troubleshooting-19",
        title: "Unrealistic Market Entry Assumptions",
        note: "المشكلة: دراسة دخول سوق جديد تعتمد على افتراضات مبالغ فيها بشأن العملاء أو الحصة السوقية أو سرعة التوسع. التشخيص: راجع حجم الطلب وقنوات التوزيع والتكاليف واللوائح والمنافسة. الحل: استخدم Pilot أو Market Validation وScenario Planning قبل الالتزام باستثمار كبير.",
      },
      {
        id: "troubleshooting-20",
        title: "Strategic Opportunity Overestimated",
        note: "المشكلة: فرصة سوقية تبدو جذابة نظريًا لكنها غير مناسبة لقدرات الشركة. التشخيص: قارن حجم الفرصة بالموارد والمهارات والتكنولوجيا وقنوات الوصول والربحية. الحل: أضف Capability Assessment وExecution Feasibility إلى التقييم قبل التوصية بالاستثمار.",
      },
      {
        id: "troubleshooting-21",
        title: "Poor Investment Evaluation",
        note: "المشكلة: مشروع يحصل على توصية إيجابية رغم أن عائده غير كافٍ أو مخاطره مرتفعة. التشخيص: راجع Cash Flow وDiscount Rate وNPV وIRR وPayback Period والافتراضات. الحل: قارن المشروع ببدائل الاستثمار الأخرى واستخدم Sensitivity Analysis وRisk-Adjusted Assessment.",
      },
      {
        id: "troubleshooting-22",
        title: "M&A Synergies Overestimated",
        note: "المشكلة: التقييم يفترض وفورات أو إيرادات إضافية أكبر مما يمكن تحقيقه فعليًا بعد الاستحواذ. التشخيص: افصل Cost Synergies عن Revenue Synergies وافحص تكاليف التكامل والوقت والاعتماديات. الحل: استخدم Assumption Register وIntegration Feasibility Assessment وتقديرات محافظة.",
      },
      {
        id: "troubleshooting-23",
        title: "Incomplete Strategic Risk Analysis",
        note: "المشكلة: التقرير يركز على المخاطر المالية ويتجاهل التنظيمية والتشغيلية والتكنولوجية والسمعة. التشخيص: راجع نطاق المخاطر والاعتماديات وأصحاب المصلحة. الحل: أنشئ Risk Register شاملًا مع Probability وImpact وMitigation وRisk Owner وEarly Warning Indicators.",
      },
      {
        id: "troubleshooting-24",
        title: "Scenario Planning Lacks Practical Value",
        note: "المشكلة: السيناريوهات تصف احتمالات مختلفة لكنها لا توضح ما الذي يجب على الشركة فعله. التشخيص: راجع ارتباط كل سيناريو بقرارات ونتائج ومؤشرات إنذار. الحل: اربط كل سيناريو بـ Strategic Response وTrigger Points وContingency Actions.",
      },
      {
        id: "troubleshooting-25",
        title: "Stakeholder Data Disagreement",
        note: "المشكلة: الإدارات تقدم أرقامًا أو تفسيرات مختلفة للموضوع نفسه. التشخيص: راجع تعريفات المؤشرات ومصادر البيانات والفترات وطريقة الاحتساب. الحل: نظم جلسة Data Reconciliation واتفق على تعريف موحد ومصدر معتمد لكل مؤشر.",
      },
      {
        id: "troubleshooting-26",
        title: "Analysis Paralysis",
        note: "المشكلة: يستمر جمع البيانات والتحليل دون الوصول إلى نتيجة أو توصية. التشخيص: حدد سؤال القرار والمعلومات الضرورية والبيانات التي لن تغير القرار. الحل: ضع Timebox للتحليل وDecision Criteria واضحة، وحدد مستوى الأدلة الكافي لاتخاذ القرار.",
      },
      {
        id: "troubleshooting-27",
        title: "Strategic Recommendation Rejected",
        note: "المشكلة: الإدارة ترفض التوصية بسبب ضعف عرضها أو عدم وضوح أثرها التجاري. التشخيص: راجع ارتباط التوصية بالأهداف والأرقام والمخاطر والبدائل. الحل: أعد صياغتها في Executive Decision Brief يوضح المشكلة والخيارات والمفاضلات والعائد والقرار المطلوب.",
      },
      {
        id: "troubleshooting-28",
        title: "Analysis Does Not Translate into Action",
        note: "المشكلة: يتم تسليم تقرير تحليلي جيد لكن لا تتحول نتائجه إلى مبادرات. التشخيص: افحص وضوح التوصيات والملكية والموارد والمسؤوليات. الحل: أضف Action Plan يحدد Initiative Owner وMilestones وExpected Outcomes وKPIs.",
      },
      {
        id: "troubleshooting-29",
        title: "Outdated Strategic Analysis",
        note: "المشكلة: تستمر الإدارة في استخدام تحليل لم يعد يعكس وضع السوق أو الشركة. التشخيص: راجع تاريخ البيانات والافتراضات والأحداث التي تغيرت منذ إعداد التقرير. الحل: حدد Data Refresh Cycle وTrigger Events لتحديث التحليل عند حدوث تغيرات جوهرية.",
      },
      {
        id: "troubleshooting-30",
        title: "Weak Executive Presentation",
        note: "المشكلة: العرض يحتوي على بيانات كثيرة لكنه لا يقدم رسالة واضحة لصانع القرار. التشخيص: افحص ترتيب الأفكار والرسوم والاستنتاجات والقرار المطلوب. الحل: ابدأ بالسؤال الاستراتيجي، ثم اعرض الأدلة والتحليل والبدائل والتوصية والمخاطر في تسلسل منطقي مختصر.",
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
          title: "Review Strategic Research Requests",
          url: "https://www.iiba.org/knowledgehub/business-analysis-standard/",
          note: "يبدأ اليوم بمراجعة طلبات التحليل الواردة من Strategy Manager أو الإدارة، ويفهم السؤال المطلوب الإجابة عنه والقرار الذي سيدعمه التحليل والموعد النهائي للتسليم.",
        },
        {
          id: "junior-day-2",
          title: "Collect Market Intelligence",
          url: "https://data.worldbank.org/",
          note: "يجمع معلومات عن السوق والصناعة والاقتصاد والعملاء من التقارير الرسمية وقواعد البيانات والمصادر المتخصصة، ويسجل المصدر وتاريخ البيانات ونطاقها.",
        },
        {
          id: "junior-day-3",
          title: "Monitor Competitor Activities",
          url: "https://www.sec.gov/edgar/search/",
          note: "يتابع تحركات المنافسين مثل إطلاق المنتجات وتغير الأسعار والتوسع الجغرافي والشراكات والاستثمارات، ويحدث Competitive Intelligence Tracker.",
        },
        {
          id: "junior-day-4",
          title: "Analyze Industry Trends",
          url: "https://www.oecd.org/en/data.html",
          note: "يراجع التقارير الاقتصادية والصناعية والتكنولوجية، ويحدد الاتجاهات التي قد تؤثر على الطلب والتكاليف والمنافسة ونموذج الأعمال.",
        },
        {
          id: "junior-day-5",
          title: "Prepare Market Research Datasets",
          url: "https://support.microsoft.com/en-us/excel",
          note: "ينظم بيانات السوق والعملاء والمنافسين في Excel أو Google Sheets، ويعالج التكرار والقيم المفقودة واختلاف الوحدات والعملات قبل بدء التحليل.",
        },
        {
          id: "junior-day-6",
          title: "Support SWOT and PESTLE Analysis",
          url: "https://www.cipd.org/en/knowledge/factsheets/swot-analysis-factsheet/",
          note: "يساعد في إعداد تحليلات البيئة الداخلية والخارجية، ويجمع الأدلة لكل عامل ويصنف النتائج وفق أهميتها وتأثيرها المحتمل على الشركة.",
        },
        {
          id: "junior-day-7",
          title: "Conduct Market Sizing Research",
          url: "https://www.darpa.mil/sites/default/files/attachment/2024-12/TCSP-Info-Sheet-Determining-Market-Size-082124.pdf",
          note: "يجمع أعداد العملاء المحتملين ومتوسط الإنفاق ومعدلات الاستخدام وبيانات القطاع، ويساعد في حساب TAM وSAM وSOM مع توثيق الافتراضات.",
        },
        {
          id: "junior-day-8",
          title: "Build Financial Analysis Models",
          url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
          note: "يستخدم Excel لإعداد جداول الإيرادات والتكاليف وهوامش الربح والتدفقات النقدية والتوقعات الأولية، ويراجع المعادلات والافتراضات مع المسؤول الأعلى.",
        },
        {
          id: "junior-day-9",
          title: "Perform Competitive Benchmarking",
          url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
          note: "يقارن أداء الشركة بالمنافسين باستخدام معايير موحدة، ويجهز جداول توضح الفروق في الأسعار والمنتجات والأسواق والعملاء والقنوات.",
        },
        {
          id: "junior-day-10",
          title: "Analyze Strategic KPIs",
          url: "https://balancedscorecard.org/",
          note: "يجمع مؤشرات الأداء من الإدارات المختلفة ويحسب Actual مقابل Target وVariance وGrowth Rates، ثم يحدد المؤشرات التي تحتاج إلى مراجعة.",
        },
        {
          id: "junior-day-11",
          title: "Update Strategic Dashboards",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يحدث لوحات Power BI أو Tableau ويختبر مصادر البيانات والفلاتر والمعادلات، ويتأكد من أن الرسوم تعكس الأداء الفعلي بصورة صحيحة.",
        },
        {
          id: "junior-day-12",
          title: "Support Strategic Workshops",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يجهز البيانات والمقارنات والرسوم المطلوبة للاجتماعات وورش العمل الاستراتيجية، ويسجل الأسئلة والافتراضات والقرارات والمعلومات المطلوب استكمالها.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Research Reports",
          url: "https://www.cipd.org/en/knowledge/guides/",
          note: "يحول نتائج البحث والتحليل إلى تقارير منظمة تتضمن Executive Summary والبيانات والرسوم والاستنتاجات والقيود والمصادر.",
        },
        {
          id: "junior-day-14",
          title: "Track Strategic Analysis Actions",
          url: "https://www.atlassian.com/software/jira",
          note: "يتابع طلبات البيانات والإجراءات الناتجة عن التحليلات، ويحدث حالة المهام والملفات والافتراضات، ويرفع النتائج والمعلومات الناقصة إلى Strategy Manager.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Define Strategic Analysis Priorities",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يراجع القضايا الاستراتيجية المطروحة أمام الإدارة ويحدد أولويات التحليل بناءً على أهمية القرار وتأثيره المالي والتنافسي والوقت المتاح، ويوزع المهام على فريق المحللين.",
        },
        {
          id: "senior-day-2",
          title: "Lead Market and Industry Analysis",
          url: "https://www.oecd.org/en/data.html",
          note: "يقود تحليل الأسواق والصناعات المعقدة، ويحدد حدود السوق ومصادر النمو ومحركات الطلب والمخاطر التنظيمية والتنافسية، ويراجع مدى كفاية الأدلة المستخدمة.",
        },
        {
          id: "senior-day-3",
          title: "Review Competitive Intelligence",
          url: "https://www.sec.gov/edgar/search/",
          note: "يراجع تقارير المنافسين ويتحقق من الاستنتاجات والافتراضات، ويحدد التحركات التنافسية التي قد تتطلب تغييرًا في التسعير أو التموضع أو الاستثمار.",
        },
        {
          id: "senior-day-4",
          title: "Lead Strategic Financial Analysis",
          url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
          note: "يراجع النماذج المالية والتوقعات والسيناريوهات، ويتأكد من منطق Revenue Drivers وCost Assumptions وCash Flow، ويختبر حساسية النتائج للمتغيرات الرئيسية.",
        },
        {
          id: "senior-day-5",
          title: "Evaluate Business and Investment Cases",
          url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
          note: "يقود تقييم Business Cases ومشروعات الاستثمار، ويراجع NPV وIRR وPayback Period وStrategic Fit وRisk Exposure، ويحدد ما إذا كانت الأدلة كافية لدعم التوصية.",
        },
        {
          id: "senior-day-6",
          title: "Assess Strategic Growth Opportunities",
          url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
          note: "يقارن فرص النمو مثل دخول أسواق جديدة أو إطلاق منتجات أو تطوير قنوات توزيع أو عقد شراكات، ويقيم حجم الفرصة وقدرات الشركة والعائد المتوقع.",
        },
        {
          id: "senior-day-7",
          title: "Develop Strategic Scenarios",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يقود إعداد السيناريوهات البديلة في ظل تغيرات الاقتصاد أو المنافسة أو التكنولوجيا، ويحدد المتغيرات الرئيسية وTrigger Points والاستجابات المناسبة لكل حالة.",
        },
        {
          id: "senior-day-8",
          title: "Review Strategic Portfolio Performance",
          url: "https://balancedscorecard.org/",
          note: "يحلل أداء وحدات الأعمال والمنتجات والمبادرات، ويقارن مساهمتها في الإيرادات والربحية والنمو، ويحدد المجالات التي تستحق زيادة الاستثمار أو إعادة التقييم.",
        },
        {
          id: "senior-day-9",
          title: "Validate Strategic Assumptions",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يراجع الافتراضات الأساسية المستخدمة في التقارير والنماذج، ويتحقق من مصادرها وحداثتها ومدى حساسيتها، ويطلب اختبارات إضافية عندما تؤثر الافتراضات على قرار مهم.",
        },
        {
          id: "senior-day-10",
          title: "Lead Cross-Functional Analysis",
          url: "https://www.pmi.org/learning/library/framework-aligning-strategy-execution-9349",
          note: "ينسق مع المالية والمبيعات والتسويق والعمليات والتكنولوجيا للحصول على البيانات والتفسيرات، ويحلل التناقضات بين الإدارات ويصل إلى صورة موحدة للأداء.",
        },
        {
          id: "senior-day-11",
          title: "Review Strategic KPIs and Performance",
          url: "https://balancedscorecard.org/",
          note: "يراجع مؤشرات الأداء الاستراتيجية ويحدد ما إذا كانت تعكس النتائج الفعلية أو توجد مؤشرات مضللة أو متعارضة، ويقدم توصيات لتحسين إطار القياس.",
        },
        {
          id: "senior-day-12",
          title: "Identify Strategic Risks and Dependencies",
          url: "https://www.iso.org/standard/65694.html",
          note: "يحلل المخاطر التي قد تؤثر على البدائل الاستراتيجية، ويراجع الاعتماديات والموارد والقدرات المطلوبة، ويحدد المخاطر التي تحتاج إلى تصعيد للإدارة.",
        },
        {
          id: "senior-day-13",
          title: "Challenge Strategic Proposals",
          url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
          note: "يراجع المقترحات المقدمة من الإدارات ويختبر منطقها التجاري والمالي والتنافسي، ويطرح الأسئلة الصعبة ويبحث عن الأدلة المخالفة قبل قبول الاستنتاجات.",
        },
        {
          id: "senior-day-14",
          title: "Develop Executive Recommendations",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يحول التحليلات المعقدة إلى توصيات واضحة تشمل المشكلة والبدائل والافتراضات والتكلفة والعائد والمخاطر والقرار المطلوب، ويحدد ما يحتاج إلى موافقة الإدارة.",
        },
        {
          id: "senior-day-15",
          title: "Present Findings to Executive Leadership",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يعرض نتائج التحليل أمام Strategy Director أو CEO أو CFO، ويشرح الأرقام والاتجاهات والقيود والمفاضلات، ويجيب عن الأسئلة دون الخلط بين الحقائق والتوقعات.",
        },
        {
          id: "senior-day-16",
          title: "Supervise Strategic Research Quality",
          url: "https://www.iso.org/standard/62085.html",
          note: "يراجع أعمال المحللين الأصغر خبرة من حيث دقة البيانات والمنهجية والحسابات والمصادر وجودة الرسوم والاستنتاجات، ويقدم ملاحظات لتحسين جودة العمل.",
        },
        {
          id: "senior-day-17",
          title: "Monitor Strategic Developments",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يتابع الأحداث التي قد تغير الافتراضات أو التوصيات السابقة مثل استحواذ منافس أو تغير تشريعي أو اضطراب اقتصادي، ويحدد ما إذا كان الأمر يتطلب تحديث التحليل.",
        },
        {
          id: "senior-day-18",
          title: "Improve Strategic Analysis Frameworks",
          url: "https://www.iso.org/standard/62085.html",
          note: "يطور قوالب التحليل والنماذج المالية وقواعد البيانات ومؤشرات الأداء وآليات توثيق الافتراضات، ويعمل على رفع كفاءة ودقة دورة التحليل داخل فريق الاستراتيجية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Strategic Research",
          description:
            "استخدام AI في البحث الاستراتيجي وجمع البيانات والتحقق من المصادر وبناء قاعدة معلومات تدعم التحليل والقرارات.",
          days: [
            {
              id: "strategy-analyst-research-frameworks",
              title: "Research Strategic Analysis Frameworks",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "استخدم AI للبحث في Porter’s Five Forces وSWOT وPESTLE وValue Chain وCompetitive Positioning. المطلوب اختيار Framework مناسب لسؤال التحليل، وليس تطبيق كل النماذج على كل مشكلة.",
            },
            {
              id: "strategy-analyst-research-industry",
              title: "Research Industry Intelligence",
              url: "https://www.oecd.org/en/data.html",
              note: "اجمع تقارير الصناعة وحجم الطلب ومعدلات النمو والتغيرات التنظيمية والتكنولوجية. اطلب من AI تلخيص الاتجاهات وتحديد تأثير كل اتجاه على الشركة، مع تسجيل المصدر وتاريخ البيانات.",
            },
            {
              id: "strategy-analyst-research-economic",
              title: "Research Macroeconomic Indicators",
              url: "https://data.worldbank.org/",
              note: "استخدم AI لفهم مؤشرات التضخم والنمو والبطالة وأسعار الصرف والتجارة والاستثمار. حدد المؤشرات المرتبطة بنموذج أعمال الشركة، ولا تخلط بين الارتباط والسببية.",
            },
            {
              id: "strategy-analyst-research-competitors",
              title: "Research Competitor Performance",
              url: "https://www.sec.gov/edgar/search/",
              note: "حلل التقارير السنوية والإفصاحات المتاحة للمنافسين، واستخرج الإيرادات والهوامش ومصادر النمو والاستثمارات والمخاطر. قارن الشركات التي تتشابه في النشاط والسوق قبل استخلاص النتائج.",
            },
            {
              id: "strategy-analyst-research-market",
              title: "Research Market Sizing Methodologies",
              url: "https://stripe.com/resources/more/tam-sam-and-som",
              note: "استخدم AI لمراجعة طرق حساب TAM وSAM وSOM، وتحديد مصادر البيانات المطلوبة والافتراضات التي تؤثر على النتائج. قارن Top-down وBottom-up بدل الاعتماد على رقم سوق منشور فقط.",
            },
            {
              id: "strategy-analyst-research-financial",
              title: "Research Financial Modeling Methods",
              url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
              note: "ابحث عن طرق بناء Revenue Models وCost Models وCash Flow Forecasts وSensitivity Analysis. اطلب شرح العلاقات بين المدخلات والنتائج، ثم اختبرها بنفسك داخل النموذج.",
            },
            {
              id: "strategy-analyst-research-investment",
              title: "Research Investment Appraisal Methods",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "استخدم AI لفهم NPV وIRR وPayback Period وDiscount Rate وOpportunity Cost. حدد الحالات التي يكون فيها كل مقياس مفيدًا والقيود التي قد تجعل الاعتماد عليه مضللًا.",
            },
            {
              id: "strategy-analyst-research-benchmark",
              title: "Research Industry Benchmarks",
              url: "https://www.oecd.org/",
              note: "اجمع مؤشرات مقارنة للأداء والنمو والإنتاجية والربحية والتكاليف. تحقق من اختلاف تعريفات المؤشرات والفترات المالية والعملات قبل مقارنة نتائج شركتين.",
            },
            {
              id: "strategy-analyst-research-foresight",
              title: "Research Strategic Foresight Techniques",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "استخدم AI للبحث في Scenario Planning وHorizon Scanning وWeak Signals وCritical Uncertainties. حول الاتجاهات إلى أسئلة يمكن اختبارها ومؤشرات يمكن مراقبتها.",
            },
            {
              id: "strategy-analyst-research-data",
              title: "Validate Research Sources and Data Quality",
              url: "https://www.iso.org/standard/62085.html",
              note: "اطلب من AI مراجعة جودة مصادر البيانات وتاريخها ونطاقها ومنهجية جمعها. أنشئ Source Register يميز بين البيانات الرسمية والتقديرات والافتراضات والمعلومات غير المؤكدة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Strategic Analysis",
          description:
            "استخدام AI لتحليل الأسواق والمنافسين والأداء المالي والسيناريوهات، واختبار الفرضيات قبل تقديم الاستنتاجات.",
          days: [
            {
              id: "strategy-analyst-analysis-data",
              title: "Clean and Validate Strategic Datasets",
              url: "https://support.microsoft.com/en-us/excel",
              note: "استخدم AI لمساعدتك في اكتشاف التكرار والقيم المفقودة واختلاف العملات والوحدات والتواريخ. راجع النتائج إحصائيًا قبل استخدام البيانات في أي نموذج أو تقرير.",
            },
            {
              id: "strategy-analyst-analysis-market",
              title: "Analyze Market Size and Growth",
              url: "https://stripe.com/resources/more/tam-sam-and-som",
              note: "حلل TAM وSAM وSOM ومعدلات نمو السوق والشرائح المستهدفة والطلب المحتمل. اختبر الافتراضات ووضح مدى تأثير تغيير عدد العملاء أو متوسط الإنفاق على حجم الفرصة.",
            },
            {
              id: "strategy-analyst-analysis-competitor",
              title: "Analyze Competitive Benchmarking",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "قارن الشركة بالمنافسين في الأسعار والنمو والمنتجات والهوامش والأسواق والقنوات. استخدم AI لاكتشاف الفجوات، لكن راجع قابلية المقارنة قبل اعتبارها ميزة أو ضعفًا.",
            },
            {
              id: "strategy-analyst-analysis-industry",
              title: "Analyze Industry Structure and Trends",
              url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/industry-structure.aspx",
              note: "حلل محركات الطلب وقوى المنافسة والبدائل والموردين والعملاء ودخول منافسين جدد. حدد العوامل التي تؤثر على جاذبية الصناعة والقدرة على تحقيق أرباح مستدامة.",
            },
            {
              id: "strategy-analyst-analysis-swot",
              title: "Perform Evidence-Based SWOT and PESTLE",
              url: "https://www.cipd.org/en/knowledge/factsheets/swot-analysis-factsheet/",
              note: "استخدم AI لتنظيم النتائج الداخلية والخارجية، ثم اربط كل نقطة بدليل ومصدر وتأثير تجاري. لا تسمح بتحويل الرأي الشخصي إلى Strength أو Opportunity دون إثبات.",
            },
            {
              id: "strategy-analyst-analysis-financial",
              title: "Analyze Financial Performance Drivers",
              url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
              note: "حلل الإيرادات والتكاليف والهوامش والربحية والتدفقات النقدية حسب المنتج أو السوق أو وحدة الأعمال. ابحث عن المحركات التي تفسر التغير، وليس مجرد وصف ارتفاع أو انخفاض الأرقام.",
            },
            {
              id: "strategy-analyst-analysis-forecast",
              title: "Build and Challenge Financial Forecasts",
              url: "https://support.microsoft.com/en-us/excel",
              note: "استخدم AI لمراجعة Revenue Drivers وCost Assumptions وGrowth Rates وCash Flow Forecasts. اختبر العلاقات بين المدخلات، وتأكد أن التوقعات مبنية على محركات تشغيلية قابلة للتفسير.",
            },
            {
              id: "strategy-analyst-analysis-sensitivity",
              title: "Perform Sensitivity and Scenario Analysis",
              url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
              note: "اختبر أثر تغير الأسعار والطلب والتكاليف ومعدلات النمو وسعر الصرف على النتائج. جهز Base وUpside وDownside Scenarios وحدد المتغيرات الأكثر تأثيرًا على القرار.",
            },
            {
              id: "strategy-analyst-analysis-investment",
              title: "Evaluate Investment Business Cases",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "راجع NPV وIRR وPayback Period والتكلفة الرأسمالية والمنافع والمخاطر. اختبر الافتراضات ومعدل الخصم والعمر المتوقع للمشروع، ولا تكتفِ بالمؤشر النهائي.",
            },
            {
              id: "strategy-analyst-analysis-portfolio",
              title: "Analyze Business Unit and Portfolio Performance",
              url: "https://balancedscorecard.org/",
              note: "قارن وحدات الأعمال والمنتجات والمبادرات حسب النمو والربحية والحصة السوقية والموارد المستهلكة. اكتشف المجالات التي تحقق قيمة والمجالات التي تحتاج إلى إعادة تقييم.",
            },
            {
              id: "strategy-analyst-analysis-kpi",
              title: "Diagnose Strategic KPI Variances",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "حلل Actual مقابل Target وVariance وGrowth Rate، وحدد المؤشرات التي تقود الانحراف. اطلب من AI اقتراح أسباب محتملة ثم تحقق منها مع أصحاب البيانات.",
            },
            {
              id: "strategy-analyst-analysis-assumptions",
              title: "Stress-Test Strategic Assumptions",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "حدد الافتراضات التي تعتمد عليها التوصية، واختبر ماذا يحدث إذا كانت غير صحيحة أو تغيرت. رتبها حسب حساسيتها وتأثيرها على القرار.",
            },
            {
              id: "strategy-analyst-analysis-risk",
              title: "Analyze Strategic Risks and Dependencies",
              url: "https://www.iso.org/standard/65694.html",
              note: "حلل مخاطر السوق والتمويل والقدرات والتكنولوجيا والتنظيم والاعتماد على الموردين. اربط كل خطر بالبدائل الاستراتيجية التي قد تتأثر به.",
            },
            {
              id: "strategy-analyst-analysis-critical-review",
              title: "Challenge Analytical Conclusions",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "اطلب من AI لعب دور المراجع المعارض للتوصية: ما الأدلة المخالفة؟ هل توجد تحيزات؟ هل تم تجاهل تكلفة الفرصة البديلة؟ هل يمكن أن تكون النتيجة بسبب عامل آخر؟",
            },
          ],
        },

        production: {
          title: "AI-Assisted Strategic Analysis Deliverables",
          description:
            "إنتاج ملفات التحليل والنماذج والتقارير التي يحتاجها Strategy Manager وStrategy Director والإدارة التنفيذية.",
          days: [
            {
              id: "strategy-analyst-production-research",
              title: "Prepare Strategic Research Report",
              url: "https://support.microsoft.com/en-us/word",
              note: "جهز تقريرًا يوضح سؤال التحليل والمنهجية ومصادر البيانات والنتائج والقيود والاستنتاجات. استخدم AI لتنظيم المسودة، لكن راجع كل رقم ومصدر قبل التسليم.",
            },
            {
              id: "strategy-analyst-production-market",
              title: "Produce Market Intelligence Report",
              url: "https://data.worldbank.org/",
              note: "أنشئ تقريرًا عن حجم السوق ونموه وشرائحه ومحركات الطلب والاتجاهات والمخاطر. أضف Market Data Table وSource Register وKey Findings.",
            },
            {
              id: "strategy-analyst-production-competitor",
              title: "Build Competitive Benchmarking Report",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "جهز جدول مقارنة للشركة والمنافسين يتضمن المنتجات والأسعار والنمو والهوامش والأسواق والقنوات ومصادر التميز، مع شرح الفجوات والنتائج المهمة.",
            },
            {
              id: "strategy-analyst-production-market-sizing",
              title: "Build TAM SAM SOM Analysis Model",
              url: "https://stripe.com/resources/more/tam-sam-and-som",
              note: "أنشئ ملفًا يوضح طريقة الحساب والبيانات المستخدمة والافتراضات ومصادرها. أضف السيناريوهات واختبارات الحساسية حتى يمكن مراجعة الأرقام وتحديثها.",
            },
            {
              id: "strategy-analyst-production-financial",
              title: "Produce Strategic Financial Model",
              url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
              note: "جهز نموذجًا ماليًا منظمًا يحتوي على Assumptions وRevenue Model وCost Model وProfitability وCash Flow وScenario Analysis. افصل المدخلات عن المعادلات والنتائج.",
            },
            {
              id: "strategy-analyst-production-businesscase",
              title: "Prepare Investment Business Case",
              url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
              note: "أنشئ Business Case يوضح المشكلة والفرصة والبدائل والتكلفة والمنافع والجدوى المالية والمخاطر والملاءمة الاستراتيجية. أظهر الافتراضات والقرار المطلوب بوضوح.",
            },
            {
              id: "strategy-analyst-production-scenario",
              title: "Prepare Strategic Scenario Analysis Pack",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "جهز ملفًا يقارن السيناريوهات والافتراضات والنتائج المتوقعة والـ Trigger Points وخيارات الاستجابة. وضح ما الذي قد يجعل التوصية الحالية تتغير.",
            },
            {
              id: "strategy-analyst-production-kpi",
              title: "Develop Strategic KPI Analysis Report",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "جهز تقريرًا يوضح تعريفات المؤشرات والمعادلات والمستهدفات والنتائج الفعلية والانحرافات والأسباب المحتملة والتوصيات المطلوبة.",
            },
            {
              id: "strategy-analyst-production-assumptions",
              title: "Maintain Strategic Assumptions Register",
              url: "https://support.microsoft.com/en-us/excel",
              note: "أنشئ سجلًا لكل افتراض يتضمن وصفه ومصدره وتاريخه ودرجة الثقة والمسؤول عنه وتأثيره على النموذج والقرار. أضف تاريخًا للمراجعة والتحديث.",
            },
            {
              id: "strategy-analyst-production-decision",
              title: "Prepare Strategic Options Assessment",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "جهز Decision Matrix تقارن البدائل حسب القيمة والتكلفة والعائد والمخاطر والوقت والقدرات المطلوبة والملاءمة الاستراتيجية، مع توضيح معايير التقييم.",
            },
            {
              id: "strategy-analyst-production-executive",
              title: "Prepare Executive Analysis Presentation",
              url: "https://support.microsoft.com/en-us/powerpoint",
              note: "حوّل التحليل إلى عرض تنفيذي يبدأ بسؤال القرار ثم الأدلة والنتائج والبدائل والتوصية والمخاطر. استخدم الرسوم المناسبة ولا تملأ الشرائح بجداول لا تدعم الرسالة.",
            },
            {
              id: "strategy-analyst-production-methodology",
              title: "Document Analytical Methodology",
              url: "https://www.iso.org/standard/62085.html",
              note: "وثق مصادر البيانات وتعريفات المؤشرات والمعادلات والمنهجية والقيود والافتراضات وإصدارات النموذج. الهدف أن يستطيع محلل آخر إعادة تنفيذ التحليل ومراجعة نتائجه.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Strategic Analysis Automation",
          description:
            "أتمتة الأعمال المتكررة في دورة التحليل، من استقبال الطلبات وجمع البيانات حتى تحديث النماذج والتقارير.",
          days: [
            {
              id: "strategy-analyst-automation-intake",
              title: "Automate Strategic Analysis Requests",
              url: "https://www.microsoft.com/en-us/microsoft-365/microsoft-forms",
              note: "أنشئ نموذجًا لاستقبال طلبات التحليل يتضمن السؤال والقرار المطلوب دعمه ونطاق الدراسة والموعد النهائي والبيانات المتاحة. استخدم AI لتصنيف الطلب وتحديد المعلومات الناقصة.",
            },
            {
              id: "strategy-analyst-automation-research",
              title: "Automate Research Collection",
              url: "https://n8n.io/",
              note: "ابنِ Workflow يجمع البيانات والتقارير من المصادر المسموح بها، ويصنف النتائج حسب السوق والمنافس والموضوع والتاريخ، ويحفظ رابط المصدر مع كل معلومة.",
            },
            {
              id: "strategy-analyst-automation-competitor",
              title: "Automate Competitor Intelligence Updates",
              url: "https://n8n.io/",
              note: "تابع التحديثات المعلنة للمنافسين من المصادر المتاحة، وسجل التغييرات في المنتجات والأسعار والشراكات والأسواق، وأرسل تنبيهًا عند ظهور تطور مؤثر.",
            },
            {
              id: "strategy-analyst-automation-data",
              title: "Automate Dataset Preparation",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "استخدم Power Query أو Workflow لمعالجة ملفات البيانات المتكررة وتوحيد الأعمدة والعملات والتواريخ وإظهار القيم المفقودة والتكرارات قبل التحليل.",
            },
            {
              id: "strategy-analyst-automation-model",
              title: "Automate Financial Model Data Refresh",
              url: "https://support.microsoft.com/en-us/excel",
              note: "اربط النماذج بمصادر البيانات المعتمدة لتحديث المدخلات الدورية. أضف Data Validation وReconciliation Checks لمنع استخدام بيانات ناقصة أو غير متوافقة.",
            },
            {
              id: "strategy-analyst-automation-kpi",
              title: "Automate Strategic KPI Monitoring",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اضبط تحديث المؤشرات ومقارنة Actual مقابل Target، وأرسل تنبيهًا عند تجاوز حدود الانحراف المعتمدة. اجعل تفسير السبب خطوة تحليلية لا مجرد تنبيه آلي.",
            },
            {
              id: "strategy-analyst-automation-scenario",
              title: "Automate Scenario Model Updates",
              url: "https://n8n.io/",
              note: "أنشئ آلية لتحديث مدخلات السيناريوهات عند ورود بيانات جديدة، وإعادة حساب النتائج وإظهار المتغيرات التي تغيرت وتأثيرها على الاستنتاج.",
            },
            {
              id: "strategy-analyst-automation-source",
              title: "Automate Source and Assumption Tracking",
              url: "https://www.notion.so/product",
              note: "أنشئ سجلًا مركزيًا للمصادر والافتراضات وتواريخ آخر تحديث، واربط كل تقرير أو نموذج بالمراجع التي اعتمد عليها، مع تنبيه عند انتهاء صلاحية بيانات مهمة.",
            },
            {
              id: "strategy-analyst-automation-report",
              title: "Automate Periodic Analysis Reports",
              url: "https://www.make.com/",
              note: "اجمع النتائج المتجددة في تقرير أسبوعي أو شهري، واستخدم AI لإعداد مسودة ملخص تنفيذي يوضح التغيرات والاستثناءات، مع مراجعة المحلل قبل التوزيع.",
            },
            {
              id: "strategy-analyst-automation-review",
              title: "Automate Analytical Review Workflow",
              url: "https://www.atlassian.com/software/jira",
              note: "أنشئ Workflow لمراجعة النماذج والتقارير يتضمن حالة التحليل والمراجع والملاحظات والاعتماديات والموافقة على النسخة النهائية.",
            },
            {
              id: "strategy-analyst-automation-alerts",
              title: "Create Strategic Change Alerts",
              url: "https://n8n.io/",
              note: "حدد أحداثًا تستدعي إعادة التحليل مثل تغير كبير في أسعار المنافسين أو ظهور تشريع جديد أو انحراف مالي جوهري. أرسل التنبيه للمحلل مع المصدر والتأثير المحتمل.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Strategic Analysis Applications",
          description:
            "بناء أدوات داخلية تجعل البحث والتحليل والنمذجة ومراجعة الافتراضات والتقارير أكثر تنظيمًا وقابلية للتكرار.",
          days: [
            {
              id: "strategy-analyst-app-research",
              title: "Build Strategic Research Workspace",
              url: "https://lovable.dev/",
              note: "أنشئ تطبيقًا لاستقبال الأسئلة البحثية وتخزين المصادر والبيانات والنتائج والافتراضات. أضف بحثًا وتصنيفات حسب السوق والصناعة والمنافس والموضوع.",
            },
            {
              id: "strategy-analyst-app-competitor",
              title: "Build Competitive Intelligence Platform",
              url: "https://www.softr.io/",
              note: "أنشئ قاعدة بيانات للمنافسين تشمل المنتجات والأسعار والأسواق والعملاء والقنوات ومؤشرات الأداء، مع مقارنة تاريخية للتغيرات.",
            },
            {
              id: "strategy-analyst-app-market",
              title: "Build Market Sizing Calculator",
              url: "https://lovable.dev/",
              note: "ابنِ أداة لحساب TAM وSAM وSOM باستخدام مدخلات العملاء والأسعار والتبني ومعدلات الوصول. اعرض المعادلات والافتراضات ومصادر البيانات والسيناريوهات.",
            },
            {
              id: "strategy-analyst-app-benchmark",
              title: "Build Benchmarking Analysis Tool",
              url: "https://lovable.dev/",
              note: "أنشئ تطبيقًا لمقارنة الشركة بالمنافسين أو بمعايير الصناعة، مع توحيد تعريفات المؤشرات والوحدات والفترات الزمنية وإظهار البيانات غير القابلة للمقارنة.",
            },
            {
              id: "strategy-analyst-app-financial",
              title: "Build Financial Analysis Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ Dashboard يعرض نمو الإيرادات والهوامش والتكاليف والتدفقات النقدية والربحية حسب وحدة الأعمال أو المنتج أو السوق.",
            },
            {
              id: "strategy-analyst-app-forecast",
              title: "Build Financial Forecast Simulator",
              url: "https://lovable.dev/",
              note: "ابنِ تطبيقًا لتغيير افتراضات النمو والأسعار والتكاليف والطلب ومشاهدة أثرها على الإيرادات والربحية والتدفقات النقدية في أكثر من سيناريو.",
            },
            {
              id: "strategy-analyst-app-investment",
              title: "Build Investment Appraisal Calculator",
              url: "https://lovable.dev/",
              note: "أنشئ أداة لحساب NPV وIRR وPayback Period ومقارنة البدائل الاستثمارية. اعرض التدفقات النقدية ومعدل الخصم والافتراضات بدل إظهار النتيجة النهائية فقط.",
            },
            {
              id: "strategy-analyst-app-sensitivity",
              title: "Build Sensitivity Analysis Tool",
              url: "https://lovable.dev/",
              note: "ابنِ أداة تعرض أثر تغيير أكثر من متغير على نتيجة النموذج، مثل الأسعار والطلب والتكاليف وسعر الصرف، وتوضح المتغيرات الأكثر حساسية.",
            },
            {
              id: "strategy-analyst-app-kpi",
              title: "Build Strategic KPI Analysis Center",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ مساحة لمتابعة المؤشرات والمستهدفات والانحرافات والاتجاهات والتعليقات وأصحاب المؤشرات وإجراءات المتابعة.",
            },
            {
              id: "strategy-analyst-app-assumptions",
              title: "Build Assumptions and Sources Register",
              url: "https://lovable.dev/",
              note: "أنشئ تطبيقًا يوثق الافتراضات والمصادر وتواريخ التحديث ودرجة الثقة والمسؤول عن المعلومة، ويربطها بالتقارير والنماذج التي تعتمد عليها.",
            },
            {
              id: "strategy-analyst-app-reporting",
              title: "Build Strategic Reporting Portal",
              url: "https://www.softr.io/",
              note: "أنشئ بوابة داخلية لتخزين التقارير والنماذج والعروض التنفيذية، مع إصدارات الملفات وحالة المراجعة والجهة المسؤولة عن كل تحليل.",
            },
            {
              id: "strategy-analyst-app-decision",
              title: "Build Strategic Decision Support Workspace",
              url: "https://lovable.dev/",
              note: "أنشئ تطبيقًا يقارن الخيارات الاستراتيجية باستخدام معايير موحدة، ويعرض النتائج المالية والمخاطر والافتراضات والأدلة والقرار النهائي الذي اعتمدته الإدارة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Strategy Analyst AI Copilot",
          description:
            "مساعد تحليلي يعمل مع Strategy Analyst على استقبال الأسئلة الاستراتيجية، البحث، تحليل البيانات، بناء النماذج، اختبار الافتراضات وإعداد التقارير.",
          days: [
            {
              id: "strategy-analyst-agent-intake",
              title: "Strategic Analysis Request Agent",
              url: "https://platform.openai.com/docs/",
              note: "يستقبل طلب التحليل ويحدد السؤال الأساسي والقرار المطلوب دعمه ونطاق الدراسة والموعد النهائي والبيانات المطلوبة. يسأل عن المعلومات الناقصة قبل بدء العمل.",
            },
            {
              id: "strategy-analyst-agent-research",
              title: "Strategic Research Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع المعلومات من مصادر الشركة والمصادر الخارجية المعتمدة، ويجهز Research Brief يتضمن النتائج والروابط والتواريخ والقيود.",
            },
            {
              id: "strategy-analyst-agent-data",
              title: "Data Preparation Agent",
              url: "https://platform.openai.com/docs/",
              note: "يفحص ملفات البيانات ويكتشف التكرارات والقيم المفقودة واختلاف الوحدات والتواريخ، ويجهز Data Quality Report قبل بدء التحليل.",
            },
            {
              id: "strategy-analyst-agent-market",
              title: "Market and Competitor Analysis Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل حجم السوق ومعدلات النمو والشرائح والمنافسين والتموضع، ويحدد الفجوات والمعلومات التي تحتاج إلى بحث إضافي.",
            },
            {
              id: "strategy-analyst-agent-financial",
              title: "Financial Analysis Agent",
              url: "https://platform.openai.com/docs/",
              note: "يساعد في تحليل الإيرادات والتكاليف والهوامش والتدفقات النقدية والتوقعات، ويراجع المعادلات والافتراضات ويكشف النتائج غير المنطقية.",
            },
            {
              id: "strategy-analyst-agent-model",
              title: "Financial Modeling Agent",
              url: "https://platform.openai.com/docs/",
              note: "يساعد في بناء Revenue Models وCost Models وForecasts وScenario Models، ويفصل بين المدخلات والمعادلات والنتائج.",
            },
            {
              id: "strategy-analyst-agent-investment",
              title: "Investment Appraisal Agent",
              url: "https://platform.openai.com/docs/",
              note: "يراجع Business Cases ويحسب أو يتحقق من NPV وIRR وPayback Period، ويختبر حساسية النتائج للتغيرات في المدخلات.",
            },
            {
              id: "strategy-analyst-agent-assumptions",
              title: "Assumptions Validation Agent",
              url: "https://platform.openai.com/docs/",
              note: "يستخرج الافتراضات المستخدمة في التحليل، ويربط كل افتراض بمصدره ودرجة الثقة وتأثيره، ويحدد الافتراضات التي قد تغير التوصية.",
            },
            {
              id: "strategy-analyst-agent-kpi",
              title: "Strategic KPI Analysis Agent",
              url: "https://platform.openai.com/docs/",
              note: "يراجع نتائج المؤشرات ويحلل الانحرافات والاتجاهات ويقترح أسئلة للتحقق من الأسباب مع الإدارات المعنية.",
            },
            {
              id: "strategy-analyst-agent-review",
              title: "Critical Analysis Review Agent",
              url: "https://platform.openai.com/docs/",
              note: "يعمل كمراجع مستقل للتوصية، ويبحث عن الأدلة المخالفة والتحيزات والأخطاء الحسابية والتفسيرات البديلة والمخاطر التي تم تجاهلها.",
            },
            {
              id: "strategy-analyst-agent-report",
              title: "Executive Reporting Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحول النتائج المعتمدة إلى تقرير تنفيذي وعرض تقديمي يوضح السؤال والبيانات والمنهجية والاستنتاجات والبدائل والتوصية والقرار المطلوب.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Strategic Analysis System",
          description:
            "نظام تحليلي مكون من وكلاء متخصصين؛ كل Agent مسؤول عن جزء من الدراسة، ويجمع Orchestrator النتائج ويراجع الاتساق قبل تسليم التحليل إلى Strategy Analyst.",
          agents: {
            researchAgent: {
              title: "Strategic Research Agent",
              description:
                "مسؤول عن جمع الأدلة والمعلومات الخارجية والداخلية وتوثيق المصادر.",
              days: [
                {
                  id: "strategy-analyst-multi-research-1",
                  title: "Collect Strategic Research Data",
                  url: "https://data.worldbank.org/",
                  note: "يجمع بيانات السوق والاقتصاد والصناعة من المصادر المعتمدة، ويسجل تاريخ كل معلومة ونطاقها.",
                },
                {
                  id: "strategy-analyst-multi-research-2",
                  title: "Verify Research Sources",
                  url: "https://www.oecd.org/en/data.html",
                  note: "يتحقق من موثوقية المصادر وحداثتها ومنهجية جمع البيانات، ويميز بين الحقائق والتقديرات والافتراضات.",
                },
                {
                  id: "strategy-analyst-multi-research-3",
                  title: "Prepare Research Brief",
                  url: "https://platform.openai.com/docs/",
                  note: "يسلم ملخصًا بحثيًا يوضح أهم النتائج والمصادر والفجوات والبيانات المطلوب استكمالها.",
                },
              ],
            },

            marketAnalysisAgent: {
              title: "Market Analysis Agent",
              description:
                "مسؤول عن تحليل حجم السوق والطلب والشرائح والنمو والفرص.",
              days: [
                {
                  id: "strategy-analyst-multi-market-1",
                  title: "Calculate Market Size",
                  url: "https://stripe.com/resources/more/tam-sam-and-som",
                  note: "يحسب TAM وSAM وSOM باستخدام البيانات والافتراضات الموثقة، ويعرض أكثر من طريقة للتقدير عند توافر البيانات.",
                },
                {
                  id: "strategy-analyst-multi-market-2",
                  title: "Analyze Market Growth Drivers",
                  url: "https://www.oecd.org/en/data.html",
                  note: "يحدد محركات نمو السوق وتغيرات الطلب والشرائح والاتجاهات المؤثرة.",
                },
                {
                  id: "strategy-analyst-multi-market-3",
                  title: "Produce Market Opportunity Analysis",
                  url: "https://platform.openai.com/docs/",
                  note: "يسلم تحليلًا لحجم الفرصة ومصادر النمو والقيود والمخاطر والافتراضات.",
                },
              ],
            },

            competitorAnalysisAgent: {
              title: "Competitive Intelligence Agent",
              description: "مسؤول عن تحليل المنافسين ومقارنة الأداء والتموضع.",
              days: [
                {
                  id: "strategy-analyst-multi-competitor-1",
                  title: "Collect Competitor Intelligence",
                  url: "https://www.sec.gov/edgar/search/",
                  note: "يجمع الإفصاحات والتقارير والمعلومات المنشورة عن المنافسين، ويصنفها حسب الشركة والسوق والفترة.",
                },
                {
                  id: "strategy-analyst-multi-competitor-2",
                  title: "Perform Competitive Benchmarking",
                  url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
                  note: "يقارن الأسعار والمنتجات والأسواق والنمو والهوامش ومصادر التميز وفق تعريفات موحدة.",
                },
                {
                  id: "strategy-analyst-multi-competitor-3",
                  title: "Identify Competitive Gaps",
                  url: "https://platform.openai.com/docs/",
                  note: "يحدد الفجوات التنافسية والتغيرات التي قد تؤثر على قرارات الشركة، مع توضيح قوة الأدلة.",
                },
              ],
            },

            industryAnalysisAgent: {
              title: "Industry and Macro Analysis Agent",
              description:
                "مسؤول عن تحليل البيئة الاقتصادية والصناعية والعوامل الخارجية.",
              days: [
                {
                  id: "strategy-analyst-multi-industry-1",
                  title: "Analyze Industry Structure",
                  url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/industry-structure.aspx",
                  note: "يحلل قوى المنافسة والموردين والعملاء والبدائل واحتمال دخول منافسين جدد.",
                },
                {
                  id: "strategy-analyst-multi-industry-2",
                  title: "Monitor Macroeconomic Factors",
                  url: "https://data.worldbank.org/",
                  note: "يتابع المؤشرات الاقتصادية التي تؤثر على الطلب والتكاليف والتمويل والأسواق.",
                },
                {
                  id: "strategy-analyst-multi-industry-3",
                  title: "Prepare External Environment Assessment",
                  url: "https://platform.openai.com/docs/",
                  note: "يسلم تحليلًا للعوامل الخارجية والاتجاهات والمخاطر والفرص التي تستحق المتابعة.",
                },
              ],
            },

            financialAnalysisAgent: {
              title: "Financial Analysis Agent",
              description:
                "مسؤول عن تحليل الأداء المالي ومحركات الإيرادات والتكاليف والربحية.",
              days: [
                {
                  id: "strategy-analyst-multi-financial-1",
                  title: "Analyze Revenue and Profitability",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "يحلل الإيرادات والهوامش والربحية حسب المنتج والسوق والعميل ووحدة الأعمال.",
                },
                {
                  id: "strategy-analyst-multi-financial-2",
                  title: "Analyze Cost and Cash Flow Drivers",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "يحدد محركات التكاليف والتدفقات النقدية والاحتياجات التمويلية والتغيرات المؤثرة على الأداء.",
                },
                {
                  id: "strategy-analyst-multi-financial-3",
                  title: "Prepare Financial Performance Analysis",
                  url: "https://platform.openai.com/docs/",
                  note: "يسلم تحليلًا ماليًا يربط التغيرات بالأسباب المحتملة والبيانات التي تحتاج إلى تحقق.",
                },
              ],
            },

            financialModelingAgent: {
              title: "Financial Modeling Agent",
              description:
                "مسؤول عن بناء ومراجعة النماذج المالية والتوقعات والسيناريوهات.",
              days: [
                {
                  id: "strategy-analyst-multi-model-1",
                  title: "Build Revenue and Cost Models",
                  url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
                  note: "يبني نماذج تربط الإيرادات والتكاليف بمحركات تشغيلية واضحة وافتراضات قابلة للتعديل.",
                },
                {
                  id: "strategy-analyst-multi-model-2",
                  title: "Build Financial Forecasts",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "ينشئ توقعات مالية متعددة الفترات ويختبر اتساقها مع الأداء التاريخي والقدرات التشغيلية.",
                },
                {
                  id: "strategy-analyst-multi-model-3",
                  title: "Run Sensitivity and Scenario Models",
                  url: "https://platform.openai.com/docs/",
                  note: "يختبر أثر التغيرات في الافتراضات على النتائج، ويحدد المتغيرات الأكثر تأثيرًا.",
                },
              ],
            },

            investmentAnalysisAgent: {
              title: "Investment Appraisal Agent",
              description:
                "مسؤول عن تحليل جدوى الاستثمارات والمشروعات والبدائل.",
              days: [
                {
                  id: "strategy-analyst-multi-investment-1",
                  title: "Review Investment Assumptions",
                  url: "https://www.gov.uk/government/publications/the-green-book--2",
                  note: "يراجع التكلفة والمنافع والعمر المتوقع ومعدل الخصم والمخاطر والافتراضات.",
                },
                {
                  id: "strategy-analyst-multi-investment-2",
                  title: "Calculate Investment Returns",
                  url: "https://platform.openai.com/docs/",
                  note: "يساعد في حساب NPV وIRR وPayback Period ويتحقق من التدفقات النقدية المستخدمة.",
                },
                {
                  id: "strategy-analyst-multi-investment-3",
                  title: "Compare Investment Alternatives",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن البدائل الاستثمارية حسب العائد والمخاطر والموارد والملاءمة الاستراتيجية.",
                },
              ],
            },

            scenarioPlanningAgent: {
              title: "Scenario Planning Agent",
              description:
                "مسؤول عن بناء السيناريوهات المستقبلية وتحليل عدم اليقين.",
              days: [
                {
                  id: "strategy-analyst-multi-scenario-1",
                  title: "Identify Critical Uncertainties",
                  url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
                  note: "يحدد المتغيرات غير المؤكدة التي يمكن أن تغير النتائج أو التوصية الاستراتيجية.",
                },
                {
                  id: "strategy-analyst-multi-scenario-2",
                  title: "Develop Alternative Scenarios",
                  url: "https://platform.openai.com/docs/",
                  note: "يبني سيناريوهات متماسكة ويحدد افتراضات كل سيناريو ونتائجه المحتملة.",
                },
                {
                  id: "strategy-analyst-multi-scenario-3",
                  title: "Define Scenario Triggers",
                  url: "https://platform.openai.com/docs/",
                  note: "يحدد المؤشرات والأحداث التي تشير إلى تحقق سيناريو معين، وما التحليل الذي يجب تحديثه.",
                },
              ],
            },

            kpiAnalysisAgent: {
              title: "Strategic KPI Analysis Agent",
              description:
                "مسؤول عن تحليل المؤشرات وقياس الأداء واكتشاف الانحرافات.",
              days: [
                {
                  id: "strategy-analyst-multi-kpi-1",
                  title: "Validate KPI Definitions",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يراجع تعريفات المؤشرات والمعادلات ومصادر البيانات ودورية القياس.",
                },
                {
                  id: "strategy-analyst-multi-kpi-2",
                  title: "Analyze KPI Variances",
                  url: "https://platform.openai.com/docs/",
                  note: "يحلل Actual مقابل Target ويحدد الاتجاهات والانحرافات والأسباب المحتملة.",
                },
                {
                  id: "strategy-analyst-multi-kpi-3",
                  title: "Prepare Performance Insights",
                  url: "https://platform.openai.com/docs/",
                  note: "يسلم ملخصًا بالأداء والقضايا التي تحتاج إلى تدخل أو تحليل إضافي.",
                },
              ],
            },

            assumptionsValidationAgent: {
              title: "Assumptions and Quality Validation Agent",
              description:
                "مسؤول عن مراجعة الأدلة والافتراضات والحسابات واتساق الاستنتاجات.",
              days: [
                {
                  id: "strategy-analyst-multi-validation-1",
                  title: "Validate Data and Sources",
                  url: "https://www.iso.org/standard/62085.html",
                  note: "يراجع مصادر البيانات وتواريخها واكتمالها ومدى ملاءمتها للسؤال التحليلي.",
                },
                {
                  id: "strategy-analyst-multi-validation-2",
                  title: "Challenge Analytical Assumptions",
                  url: "https://platform.openai.com/docs/",
                  note: "يختبر الافتراضات ويبحث عن الأدلة المخالفة والسيناريوهات التي قد تغير الاستنتاج.",
                },
                {
                  id: "strategy-analyst-multi-validation-3",
                  title: "Run Analytical Quality Checks",
                  url: "https://platform.openai.com/docs/",
                  note: "يفحص المعادلات والنتائج والاتساق بين الجداول والرسوم والتقرير النهائي.",
                },
              ],
            },

            executiveReportingAgent: {
              title: "Executive Reporting Agent",
              description:
                "مسؤول عن تحويل التحليلات إلى تقارير وملخصات تنفيذية قابلة للاستخدام في الاجتماعات.",
              days: [
                {
                  id: "strategy-analyst-multi-report-1",
                  title: "Consolidate Analytical Findings",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع نتائج أبحاث السوق والمنافسة والتحليل المالي والسيناريوهات في تقرير موحد.",
                },
                {
                  id: "strategy-analyst-multi-report-2",
                  title: "Prepare Executive Decision Brief",
                  url: "https://platform.openai.com/docs/",
                  note: "يجهز ملخصًا يوضح السؤال والنتائج والبدائل والتوصية والمخاطر والقرار المطلوب.",
                },
                {
                  id: "strategy-analyst-multi-report-3",
                  title: "Maintain Analytical Documentation",
                  url: "https://platform.openai.com/docs/",
                  note: "يحفظ المصادر والافتراضات والمنهجية وإصدارات الملفات حتى يمكن مراجعة التحليل وإعادة إنتاجه.",
                },
              ],
            },

            strategyAnalysisOrchestrator: {
              title: "Strategy Analysis Orchestrator",
              description:
                "ينسق عمل الوكلاء المتخصصين ويضمن أن النتائج المختلفة تجيب عن سؤال استراتيجي واحد.",
              days: [
                {
                  id: "strategy-analyst-multi-orchestrator-1",
                  title: "Decompose Strategic Analysis Requests",
                  url: "https://platform.openai.com/docs/",
                  note: "يحول طلب التحليل إلى مهام بحث سوق ومنافسة ومالية ونمذجة ومخاطر ومؤشرات، ويحدد البيانات المطلوبة لكل Agent.",
                },
                {
                  id: "strategy-analyst-multi-orchestrator-2",
                  title: "Coordinate Specialist Agents",
                  url: "https://platform.openai.com/docs/",
                  note: "يوزع المهام ويربط نتائج الوكلاء، ويتابع البيانات الناقصة والتعارضات والاعتماديات بين أجزاء التحليل.",
                },
                {
                  id: "strategy-analyst-multi-orchestrator-3",
                  title: "Validate Integrated Analysis",
                  url: "https://platform.openai.com/docs/",
                  note: "يتحقق من توافق الأرقام والافتراضات والاستنتاجات بين الوكلاء، ويمنع دمج نتائج متعارضة دون توضيح.",
                },
                {
                  id: "strategy-analyst-multi-orchestrator-4",
                  title: "Deliver Integrated Analysis Pack",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع المخرجات في حزمة تحليل واحدة تشمل الأدلة والنماذج والسيناريوهات والقيود والنتائج والبدائل والتوصية المقترحة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Business Analyst
     * ----------------------------------------------------- */

    skills: [
      "Strategic Analysis",
      "Business Strategy Analysis",
      "Corporate Strategy Analysis",
      "Strategic Research",
      "Strategic Planning Support",
      "Strategic Decision Support",
      "Business Analysis",
      "Business Intelligence",
      "Market Research",
      "Market Intelligence",
      "Market Analysis",
      "Industry Analysis",
      "Competitive Analysis",
      "Competitive Intelligence",
      "Competitive Benchmarking",
      "Competitor Profiling",
      "Market Sizing",
      "TAM / SAM / SOM Analysis",
      "Market Segmentation",
      "Market Entry Analysis",
      "Market Attractiveness Assessment",
      "Industry Trend Analysis",
      "Environmental Scanning",
      "PESTLE Analysis",
      "SWOT Analysis",
      "Porter's Five Forces",
      "Value Chain Analysis",
      "VRIO Analysis",
      "Ansoff Matrix",
      "BCG Matrix",
      "Business Model Analysis",
      "Business Model Canvas",
      "Value Proposition Analysis",
      "Strategic Positioning Analysis",
      "Growth Opportunity Assessment",
      "Scenario Planning",
      "Scenario Analysis",
      "Sensitivity Analysis",
      "Strategic Forecasting",
      "Strategic Risk Analysis",
      "Risk Assessment",
      "Opportunity Assessment",
      "Strategic Options Evaluation",
      "Decision Matrix Development",
      "Strategic Initiative Evaluation",
      "Strategic Portfolio Analysis",
      "Strategic Fit Assessment",
      "Financial Analysis",
      "Financial Statement Analysis",
      "Financial Modeling",
      "Financial Forecasting",
      "Revenue Analysis",
      "Revenue Growth Analysis",
      "Cost Analysis",
      "Profitability Analysis",
      "Margin Analysis",
      "Cash Flow Analysis",
      "Unit Economics",
      "Customer Acquisition Cost (CAC)",
      "Customer Lifetime Value (LTV)",
      "Return on Investment (ROI)",
      "Net Present Value (NPV)",
      "Internal Rate of Return (IRR)",
      "Payback Period Analysis",
      "Cost-Benefit Analysis",
      "Valuation Fundamentals",
      "Investment Analysis",
      "Business Case Analysis",
      "Mergers and Acquisitions Analysis",
      "Synergy Assessment",
      "Strategic Partnership Evaluation",
      "Market Expansion Analysis",
      "Business Performance Analysis",
      "KPI Analysis",
      "Strategic KPI Monitoring",
      "Performance Measurement",
      "Variance Analysis",
      "Balanced Scorecard",
      "OKR Understanding",
      "Dashboard Development",
      "Data Analysis",
      "Data Cleaning",
      "Data Validation",
      "Data Interpretation",
      "Quantitative Analysis",
      "Qualitative Analysis",
      "Statistical Analysis",
      "Trend Analysis",
      "Root Cause Analysis",
      "Hypothesis Testing",
      "Evidence-Based Decision Making",
      "Research Methodology",
      "Data Visualization",
      "Executive Reporting",
      "Management Reporting",
      "Strategic Report Writing",
      "Executive Summary Writing",
      "Decision Brief Development",
      "Strategic Presentation Development",
      "Insight Generation",
      "Strategic Recommendation Development",
      "Business Case Presentation",
      "Stakeholder Analysis",
      "Stakeholder Management",
      "Cross-Functional Collaboration",
      "Executive Communication",
      "Management Communication",
      "Analytical Thinking",
      "Critical Thinking",
      "Structured Problem Solving",
      "Systems Thinking",
      "Commercial Awareness",
      "Financial Acumen",
      "Attention to Detail",
      "Research and Information Synthesis",
      "Assumption Validation",
      "Scenario Interpretation",
      "Decision Analysis",
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Microsoft Power BI",
      "Tableau",
      "Looker Studio",
      "SQL",
      "Python",
      "Pandas",
      "NumPy",
      "Jupyter Notebook",
      "PostgreSQL",
      "Google Sheets",
      "Strategyzer",
      "Similarweb",
      "Statista",
      "Crunchbase",
      "Dealroom",
      "Google Trends",
      "AlphaSense",
      "Gartner",
      "Miro",
      "Lucidchart",
      "Anaplan",
      "Pigment",
      "Workday Adaptive Planning",
      "Notion",
      "Airtable",
      "Asana",
      "Jira",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Business Analyst باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "الاستراتيجية والأعمال / التحليل الاستراتيجي",
      level: "المستوى المهني",
      title: "Strategy Analyst",
      arabicTitle: "محلل استراتيجي",
      intro:
        "اكتشف كيف يجمع محلل الاستراتيجية المعلومات ويحلل الأسواق والمنافسين والأداء المالي، ويختبر الفرضيات والسيناريوهات، ويقدم الأدلة والتوصيات التي تدعم القرارات الاستراتيجية للإدارة.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "محلل الاستراتيجية مسؤول عن دراسة البيئة الداخلية والخارجية للشركة وتحويل المعلومات والبيانات إلى رؤى تساعد الإدارة على فهم وضع المؤسسة واتخاذ قرارات استراتيجية أفضل. يجمع بيانات السوق والصناعة والمنافسين، ويحلل الأداء المالي والتجاري، ويستخدم أدوات مثل SWOT وPESTLE وPorter's Five Forces وMarket Sizing وFinancial Modeling وScenario Analysis لتقييم الفرص والمخاطر والبدائل. كما يطور مؤشرات الأداء ولوحات المعلومات، ويجهز التقارير والعروض التنفيذية والتوصيات المدعومة بالأرقام. يعمل بالتعاون مع فرق الاستراتيجية والمالية والمبيعات والتسويق والعمليات والإدارة العليا. وقد يعمل داخل الشركات أو المؤسسات الاستثمارية أو شركات الاستشارات الإدارية.",
      focus: "مجالات التركيز",
      focusItems: [
        "جمع وتحليل بيانات الأسواق والصناعات والمنافسين وبناء Market Intelligence.",
        "تقييم الوضع التنافسي للشركة وتحليل الفرص والتهديدات والاتجاهات المستقبلية.",
        "تحليل الأداء المالي والإيرادات والتكاليف والربحية وUnit Economics.",
        "إعداد Financial Models وForecasts وScenario Analysis لاختبار البدائل.",
        "تقييم فرص الاستثمار والتوسع ودخول الأسواق والمبادرات الاستراتيجية.",
        "تطوير وتحليل KPIs وDashboards وقياس الأداء مقابل الأهداف.",
        "إعداد التقارير التنفيذية وتحويل النتائج إلى Insights وتوصيات واضحة.",
        "اختبار الافتراضات والتحقق من مصادر البيانات ومخاطر القرارات.",
      ],
      organize: "فهم حدود الدور",
      organizeText:
        "Strategy Analyst يركز على البحث والتحليل وبناء الأدلة والنماذج وتقييم البدائل وتقديم التوصيات التي تدعم القرارات الاستراتيجية. Business Strategist يركز بصورة أوسع على تحديد الاتجاه طويل الأجل والاختيارات الاستراتيجية للشركة. Business Analyst يهتم بتحليل احتياجات الأعمال والعمليات والمتطلبات وتحديد الحلول المناسبة. Financial Analyst يركز بصورة أعمق على الأداء المالي والتوقعات والتقييم المالي. Market Research Analyst يركز على فهم السوق والعملاء وسلوكهم والمنافسين. وقد تتداخل هذه الأدوار حسب هيكل المؤسسة وطبيعة الصناعة.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "استكشف القنوات والمجتمعات والمراجع التي تساعدك على تطوير مهارات التحليل الاستراتيجي والبحث السوقي والمالي والتنافسي.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة محلل الاستراتيجية",
      dayIntro:
        "تعرف على المهام اليومية حسب المستوى المهني، من جمع بيانات السوق وتحليل الأداء المالي إلى قيادة التحليلات المعقدة وتجهيز التوصيات للإدارة العليا.",
      junior: "مبتدئ",
      senior: "خبير",
      noDaysJunior: "لا توجد مهام للمستوى المبتدئ حاليًا.",
      noDaysSenior: "لا توجد مهام للمستوى الخبير حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يختلف نطاق عمل Strategy Analyst حسب المؤسسة والقطاع. قد يركز الدور على Corporate Strategy أو Market Intelligence أو Financial and Strategic Analysis أو Strategic Planning Support. لا يشترط أن يكون كل محلل استراتيجي متخصصًا في جميع هذه المجالات، كما يختلف مستوى استخدام SQL وPython وأدوات التحليل المالي حسب طبيعة الوظيفة.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك وبيانات التخصص وفق إعدادات المنصة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Strategy & Business / Strategy Analysis",
      level: "Professional Level",
      title: "Strategy Analyst",
      arabicTitle: "Strategy Analyst",
      intro:
        "Discover how a Strategy Analyst gathers and analyzes market, competitive, and financial information, tests assumptions and scenarios, and delivers evidence-based insights and recommendations to support strategic decisions.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the Role",
      roleSummaryText:
        "A Strategy Analyst examines an organization's internal and external environment and transforms information and data into insights that help leadership understand the business and make better strategic decisions. The role involves collecting market, industry, and competitor intelligence; analyzing financial and commercial performance; and applying frameworks such as SWOT, PESTLE, Porter's Five Forces, Market Sizing, Financial Modeling, and Scenario Analysis to evaluate opportunities, risks, and strategic alternatives. Strategy Analysts also develop performance metrics and dashboards, prepare executive reports and presentations, and deliver evidence-based recommendations. They collaborate with strategy, finance, sales, marketing, operations, and executive teams. They may work in corporations, investment organizations, or management consulting firms.",
      focus: "Key Focus Areas",
      focusItems: [
        "Collecting and analyzing market, industry, and competitor data to build market intelligence.",
        "Evaluating competitive positioning, opportunities, threats, and future industry trends.",
        "Analyzing financial performance, revenue, costs, profitability, and unit economics.",
        "Building financial models, forecasts, and scenarios to evaluate strategic alternatives.",
        "Assessing investment, expansion, market entry, and strategic initiative opportunities.",
        "Developing and analyzing KPIs, dashboards, and performance against targets.",
        "Preparing executive reports and translating findings into actionable insights and recommendations.",
        "Validating assumptions, verifying data sources, and assessing decision-related risks.",
      ],
      organize: "Understanding the Role",
      organizeText:
        "A Strategy Analyst focuses on research, analysis, evidence development, financial and strategic modeling, evaluating alternatives, and providing recommendations that support strategic decisions. A Business Strategist has a broader focus on defining the organization's long-term direction and strategic choices. A Business Analyst focuses on business needs, processes, requirements, and suitable solutions. A Financial Analyst specializes more deeply in financial performance, forecasting, and valuation. A Market Research Analyst focuses on markets, customers, consumer behavior, and competitors. Responsibilities may overlap depending on the organization's structure and industry.",
      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and references covering strategic analysis, market research, financial analysis, and competitive intelligence.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Strategy Analyst",
      dayIntro:
        "Explore daily responsibilities at different professional levels, from market research and financial analysis to leading complex analytical work and preparing executive recommendations.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No junior-level tasks are currently available.",
      noDaysSenior: "No senior-level tasks are currently available.",
      dayNumber: "Task",
      profileNote:
        "The scope of a Strategy Analyst role varies by organization and industry. It may focus on corporate strategy, market intelligence, financial and strategic analysis, or strategic planning support. Not every analyst is expected to specialize in all these areas. The required depth of SQL, Python, and financial modeling also depends on the position.",
      tabList: "Role Sections",
      savingNote:
        "Your progress and role data are saved according to the platform settings.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Strategy Analyst داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Strategy Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "11-strategy-analyst",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Strategy Analyst] Failed to register profile.");
    return;
  }

  console.info("[Strategy Analyst] Profile registered successfully.");
})();
