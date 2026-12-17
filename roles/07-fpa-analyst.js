(() => {
  "use strict";

  /* =========================================================
   * 1. FINANCIAL ANALYST DATA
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
          title: "Association for Financial Professionals (AFP)",
          url: "https://www.youtube.com/user/AFPonline",
          note: "محتوى متخصص في التخطيط والتحليل المالي، إدارة الخزانة، الموازنات، التوقعات المالية، وإدارة الأداء المالي داخل الشركات.",
        },
        {
          id: "youtube-2",
          title: "Corporate Finance Institute (CFI)",
          url: "https://www.youtube.com/@corporatefinanceinstitute",
          note: "شروحات عملية في FP&A وFinancial Modeling وBudgeting وForecasting وVariance Analysis وExcel for Finance.",
        },
        {
          id: "youtube-3",
          title: "Microsoft Power BI",
          url: "https://www.youtube.com/@MicrosoftPowerBI",
          note: "تعلم بناء التقارير ولوحات المعلومات المالية، وربط البيانات وتحليل مؤشرات الأداء باستخدام Power BI.",
        },
        {
          id: "youtube-4",
          title: "Microsoft Excel",
          url: "https://www.youtube.com/@MicrosoftExcel",
          note: "تطوير مهارات Excel المستخدمة في إعداد الموازنات، النماذج المالية، تحليل البيانات، وPower Query.",
        },
        {
          id: "youtube-5",
          title: "Wall Street Prep",
          url: "https://www.youtube.com/@WallStreetPrep",
          note: "محتوى في Financial Modeling وCorporate Finance وتحليل الأداء المالي وبناء النماذج الاحترافية.",
        },
        {
          id: "youtube-6",
          title: "FP&A Trends",
          url: "https://www.youtube.com/@FPATrends",
          note: "مناقشات واتجاهات مهنية حول مستقبل FP&A والتخطيط المالي والتنبؤ وإدارة الأداء ودور Finance Business Partner.",
        },
        {
          id: "youtube-7",
          title: "Anaplan",
          url: "https://www.youtube.com/@Anaplan",
          note: "عروض تطبيقية عن Connected Planning والتخطيط المالي والتشغيلي والتنبؤ وإدارة السيناريوهات.",
        },
        {
          id: "youtube-8",
          title: "Planful",
          url: "https://www.youtube.com/@Planful",
          note: "محتوى عن التخطيط المالي وإدارة الأداء والموازنات والتوقعات وأتمتة التقارير المالية.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Association for Financial Professionals",
          url: "https://www.facebook.com/AFPonline/",
          note: "متابعة أخبار ومحتوى مجتمع المتخصصين في التخطيط والتحليل المالي والخزانة وإدارة التمويل.",
        },
        {
          id: "facebook-2",
          title: "Corporate Finance Institute",
          url: "https://www.facebook.com/CorporateFinanceInstitute/",
          note: "محتوى تعليمي وفرص تطوير المهارات في التحليل المالي والنمذجة وFP&A.",
        },
        {
          id: "facebook-3",
          title: "Microsoft Power BI",
          url: "https://www.facebook.com/MicrosoftPowerBI/",
          note: "متابعة تحديثات وأمثلة استخدام Power BI في تحليل البيانات والتقارير ولوحات المعلومات.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Corporate Finance Institute",
          url: "https://www.instagram.com/corporatefinanceinstitute/",
          note: "محتوى مبسط عن التمويل المؤسسي والتحليل المالي والنمذجة والتطوير المهني.",
        },
        {
          id: "instagram-2",
          title: "Association for Financial Professionals",
          url: "https://www.instagram.com/afponline/",
          note: "متابعة موضوعات التخطيط المالي وإدارة الخزانة والتطورات المهنية في قطاع Finance.",
        },
        {
          id: "instagram-3",
          title: "FP&A Trends",
          url: "https://www.instagram.com/fpatrends/",
          note: "أفكار واتجاهات مرتبطة بالتخطيط والتحليل المالي والتحول إلى شريك أعمال استراتيجي.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Corporate Finance Institute",
          url: "https://www.tiktok.com/@corporatefinanceinstitute",
          note: "محتوى قصير لمراجعة مفاهيم التمويل والتحليل المالي والمصطلحات المستخدمة في بيئة الأعمال.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "متابعة محتوى وأفكار حول أدوات Microsoft، مع الاستفادة من المصادر المتخصصة لتعلم Excel وPower BI بعمق.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "AFP Community",
          url: "https://www.afponline.org/",
          note: "مجتمع مهني متخصص في FP&A والخزانة والتمويل المؤسسي، مع موارد وفعاليات وتطوير مهني.",
        },
        {
          id: "community-2",
          title: "FP&A Trends",
          url: "https://fpa-trends.com/",
          note: "مجتمع عالمي متخصص في تبادل الخبرات وأفضل الممارسات في Financial Planning & Analysis والتحول الرقمي للوظيفة.",
        },
        {
          id: "community-3",
          title: "Wall Street Oasis",
          url: "https://www.wallstreetoasis.com/",
          note: "مجتمع لمناقشة المسارات المهنية في Finance وCorporate Finance وFinancial Modeling والمقابلات الوظيفية.",
        },
        {
          id: "community-4",
          title: "CFI Community and Resources",
          url: "https://corporatefinanceinstitute.com/",
          note: "موارد تعليمية وتطبيقات مهنية في النمذجة المالية والتخطيط والتحليل المالي.",
        },
        {
          id: "community-5",
          title: "Microsoft Fabric Community",
          url: "https://community.fabric.microsoft.com/",
          note: "مجتمع لمناقشة Power BI وData Modeling وDAX وتحليل البيانات وبناء التقارير.",
        },
        {
          id: "community-6",
          title: "Reddit - FP&A",
          url: "https://www.reddit.com/r/FPandA/",
          note: "نقاشات وتجارب مهنية حول العمل اليومي في FP&A والموازنات والتوقعات والتقارير والأنظمة المستخدمة.",
        },
        {
          id: "community-7",
          title: "Reddit - Financial Analysis",
          url: "https://www.reddit.com/r/FinancialAnalysis/",
          note: "مناقشات حول التحليل المالي والنماذج والتقارير والمهارات المطلوبة في الوظائف المالية.",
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
        title: "AFP - Financial Planning & Analysis",
        url: "https://www.afponline.org/",
        note: "مرجع مهني لفهم وظيفة FP&A ودورها في التخطيط المالي ودعم القرارات وإدارة الأداء والتعاون مع الإدارات المختلفة.",
      },
      {
        id: "knowledge-2",
        title: "AFP - FP&A Essentials",
        url: "https://www.afponline.org/",
        note: "التعرف على المهارات الأساسية للمحلل المالي داخل الشركات، بما يشمل الأنظمة المالية وExcel والتوقعات وتحليل المؤشرات.",
      },
      {
        id: "knowledge-3",
        title: "CFI - FP&A Courses and Resources",
        url: "https://corporatefinanceinstitute.com/topic/financial-planning-analysis-fpa/",
        note: "مسار تعليمي متخصص في Budgeting وForecasting وVariance Analysis وFinancial Modeling وData Visualization وقرارات الأعمال.",
      },
      {
        id: "knowledge-4",
        title: "CFI - FP&A Professional Certification",
        url: "https://corporatefinanceinstitute.com/certifications/financial-planning-analysis-professional-fpap/",
        note: "مرجع تفصيلي لموضوعات FP&A مثل التخطيط والموازنات والنماذج المالية وتحليل الانحرافات والتوقعات والتواصل مع الإدارة.",
      },
      {
        id: "knowledge-5",
        title: "CFI - FP&A Excel Modeling Specialization",
        url: "https://corporatefinanceinstitute.com/specializations/financial-planning-analysis-excel-modeling/",
        note: "تعلم تصميم نماذج FP&A في Excel، وتوقع الإيرادات وتحليل عدد الموظفين والتكاليف الرأسمالية وربط القوائم المالية وإعداد التقارير.",
      },
      {
        id: "knowledge-6",
        title: "Wharton Online & Wall Street Prep - FP&A Certificate",
        url: "https://wallstreetprep.wharton.upenn.edu/financial-planning-and-analysis-certificate/",
        note: "دراسة دورة التخطيط السنوي والموازنات والتوقعات وتحليل الانحرافات وStrategic Cost Accounting والتعاون مع الإدارات.",
      },
      {
        id: "knowledge-7",
        title: "Microsoft Learn - Power BI",
        url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/",
        note: "تعلم استيراد البيانات وتنظيفها ونمذجتها وبناء التقارير ولوحات المعلومات المالية وتحليل مؤشرات الأداء.",
      },
      {
        id: "knowledge-8",
        title: "Microsoft Learn - Power Query",
        url: "https://learn.microsoft.com/en-us/power-query/",
        note: "تعلم استخراج البيانات من مصادر مختلفة وتنظيفها وتحويلها وإعداد عمليات تحديث قابلة للتكرار لتقارير Finance.",
      },
      {
        id: "knowledge-9",
        title: "Microsoft Excel Help & Learning",
        url: "https://support.microsoft.com/en-us/excel",
        note: "مرجع لتطوير مهارات Excel في الدوال المالية والمنطقية والإحصائية وPivotTables وتحليل البيانات والنماذج.",
      },
      {
        id: "knowledge-10",
        title: "Anaplan - Learning Center",
        url: "https://learning.anaplan.com/",
        note: "تعلم التخطيط المتصل وبناء النماذج وإدارة الموازنات والتوقعات والسيناريوهات المالية والتشغيلية.",
      },
      {
        id: "knowledge-11",
        title: "Oracle - Enterprise Performance Management",
        url: "https://www.oracle.com/performance-management/",
        note: "فهم أنظمة Enterprise Planning وFinancial Consolidation وClose وProfitability Analysis وإدارة الأداء المالي.",
      },
      {
        id: "knowledge-12",
        title: "SAP - Financial Planning and Analysis",
        url: "https://www.sap.com/products/financial-management.html",
        note: "التعرف على دور الأنظمة المؤسسية في التخطيط المالي والموازنات والتوقعات وإعداد التقارير وإدارة الأداء.",
      },
      {
        id: "knowledge-13",
        title: "Workday Adaptive Planning",
        url: "https://www.workday.com/en-us/products/adaptive-planning/overview.html",
        note: "دراسة التخطيط المالي والتشغيلي وإعداد الموازنات والتوقعات وتحليل السيناريوهات والتعاون بين الإدارات.",
      },
      {
        id: "knowledge-14",
        title: "McKinsey - Corporate Finance",
        url: "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance",
        note: "قراءة موضوعات متقدمة عن خلق القيمة وإدارة رأس المال والأداء المالي والقرارات الاستراتيجية.",
      },
      {
        id: "knowledge-15",
        title: "Harvard Business Review - Finance",
        url: "https://hbr.org/topic/subject/finance",
        note: "تطوير فهم العلاقة بين القرارات المالية واستراتيجية الأعمال وإدارة الأداء والتواصل مع القيادات التنفيذية.",
      },
      {
        id: "knowledge-16",
        title: "Damodaran Online",
        url: "https://pages.stern.nyu.edu/~adamodar/",
        note: "مرجع متقدم لفهم تكلفة رأس المال والتقييم والافتراضات المالية وتحليل الشركات والأسواق، خصوصًا عند تقاطع FP&A مع Valuation.",
      },
      {
        id: "knowledge-17",
        title: "SEC EDGAR",
        url: "https://www.sec.gov/edgar/search/",
        note: "دراسة التقارير والإفصاحات المالية المنشورة للشركات لفهم الأداء التاريخي والإيرادات والتكاليف والمخاطر والافتراضات.",
      },
      {
        id: "knowledge-18",
        title: "FRED Economic Data",
        url: "https://fred.stlouisfed.org/",
        note: "الوصول إلى مؤشرات اقتصادية مثل التضخم وأسعار الفائدة والبطالة والنشاط الاقتصادي لدعم الافتراضات والتوقعات المالية.",
      },
      {
        id: "knowledge-19",
        title: "World Bank Open Data",
        url: "https://data.worldbank.org/",
        note: "مصدر للبيانات الاقتصادية والديموغرافية ومؤشرات الدول التي يمكن استخدامها في تحليل الأسواق وبناء الافتراضات.",
      },
      {
        id: "knowledge-20",
        title: "IMF Data",
        url: "https://www.imf.org/en/Data",
        note: "بيانات وتقارير اقتصادية كلية تساعد في تقييم التضخم وأسعار الصرف والنمو والظروف الاقتصادية المؤثرة في الخطط المالية.",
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
          title: "Financial Planning & Analysis",
          year: null,
          url: "",
          note: "تحليل الأداء المالي والتشغيلي وربط النتائج الفعلية بالأهداف والخطط، وتقديم توصيات تساعد الإدارة على تحسين الربحية واستخدام الموارد.",
        },
        {
          id: "before-2",
          title: "Budgeting & Annual Planning",
          year: null,
          url: "",
          note: "إعداد الموازنة السنوية بالتنسيق مع الإدارات، وتقدير الإيرادات والمصروفات والموارد والاحتياجات التشغيلية لكل قسم.",
        },
        {
          id: "before-3",
          title: "Financial Forecasting",
          year: null,
          url: "",
          note: "تحديث التوقعات المالية بناءً على النتائج الفعلية والاتجاهات التجارية والافتراضات الجديدة، وإعداد Rolling Forecast لمراجعة الأداء المتوقع باستمرار.",
        },
        {
          id: "before-4",
          title: "Actual vs Budget Analysis",
          year: null,
          url: "",
          note: "مقارنة النتائج الفعلية بالموازنة المعتمدة، وتحليل الفروق في الإيرادات والمصروفات والتكاليف وتفسير أسباب الانحرافات.",
        },
        {
          id: "before-5",
          title: "Actual vs Forecast Analysis",
          year: null,
          url: "",
          note: "مقارنة الأداء الفعلي بالتوقعات المالية الأخيرة لتحديد مدى دقة التنبؤات وتحديث الافتراضات للفترات القادمة.",
        },
        {
          id: "before-6",
          title: "Variance Analysis",
          year: null,
          url: "",
          note: "تحليل الانحرافات المالية إلى Price Variance وVolume Variance وMix Variance وCost Variance، وتحديد العوامل التي أثرت على النتائج.",
        },
        {
          id: "before-7",
          title: "Driver-Based Planning",
          year: null,
          url: "",
          note: "بناء الموازنات والتوقعات اعتمادًا على محركات الأعمال الأساسية، مثل عدد العملاء ومتوسط سعر البيع ومعدل التحويل وعدد الموظفين وحجم الإنتاج.",
        },
        {
          id: "before-8",
          title: "Three-Statement Financial Modeling",
          year: null,
          url: "",
          note: "إنشاء نموذج مالي يربط Income Statement وBalance Sheet وCash Flow Statement، بحيث تنعكس التغييرات في الافتراضات على القوائم المالية الثلاث.",
        },
        {
          id: "before-9",
          title: "Scenario & Sensitivity Analysis",
          year: null,
          url: "",
          note: "اختبار تأثير تغير الافتراضات على النتائج المالية من خلال Best Case وBase Case وWorst Case، وتحليل حساسية الأرباح والتدفقات النقدية للتغيرات.",
        },
        {
          id: "before-10",
          title: "Revenue Planning & Analysis",
          year: null,
          url: "",
          note: "تحليل مصادر الإيرادات والتسعير وحجم المبيعات ومزيج المنتجات والعملاء، وبناء توقعات الإيرادات وفق محركات النمو.",
        },
        {
          id: "before-11",
          title: "Cost & Expense Analysis",
          year: null,
          url: "",
          note: "تحليل التكاليف الثابتة والمتغيرة والمصروفات التشغيلية، وتحديد فرص خفض الإنفاق وتحسين الكفاءة دون التأثير السلبي على العمليات.",
        },
        {
          id: "before-12",
          title: "Headcount & Workforce Planning",
          year: null,
          url: "",
          note: "توقع احتياجات التوظيف وتكاليف الرواتب والمزايا والعمالة، وربط خطط القوى العاملة بالموازنة والأهداف التشغيلية.",
        },
        {
          id: "before-13",
          title: "Departmental Budgeting",
          year: null,
          url: "",
          note: "إعداد ومراجعة موازنات الإدارات مثل Marketing وSales وOperations وTechnology، ومتابعة الإنفاق الفعلي مقارنة بالمخصصات.",
        },
        {
          id: "before-14",
          title: "Cash Flow Forecasting",
          year: null,
          url: "",
          note: "توقع التدفقات النقدية الداخلة والخارجة، وتقدير احتياجات السيولة ومواعيد التحصيل والسداد وتأثير الخطط التشغيلية على النقد.",
        },
        {
          id: "before-15",
          title: "Working Capital Analysis",
          year: null,
          url: "",
          note: "تحليل Accounts Receivable وAccounts Payable وInventory وقياس تأثيرها على السيولة ودورة التحويل النقدي.",
        },
        {
          id: "before-16",
          title: "Profitability & Margin Analysis",
          year: null,
          url: "",
          note: "تحليل Gross Margin وOperating Margin وEBITDA Margin وNet Profit Margin، وتحديد المنتجات والعملاء والقطاعات الأكثر ربحية.",
        },
        {
          id: "before-17",
          title: "Unit Economics",
          year: null,
          url: "",
          note: "تحليل اقتصاديات الوحدة الواحدة من المنتج أو الخدمة، مثل Revenue per Customer وContribution Margin وCAC وLTV، لتقييم استدامة نموذج الأعمال.",
        },
        {
          id: "before-18",
          title: "Break-Even Analysis",
          year: null,
          url: "",
          note: "حساب نقطة التعادل التي تتساوى عندها الإيرادات مع إجمالي التكاليف، وتحديد حجم المبيعات المطلوب لتغطية المصروفات وتحقيق الربح.",
        },
        {
          id: "before-19",
          title: "Capital Expenditure Planning (CAPEX)",
          year: null,
          url: "",
          note: "تقييم خطط الإنفاق الرأسمالي على الأصول والمعدات والتكنولوجيا والمشروعات، وتحليل تكلفتها والعائد المتوقع منها.",
        },
        {
          id: "before-20",
          title: "Operating Expenditure Planning (OPEX)",
          year: null,
          url: "",
          note: "تخطيط المصروفات التشغيلية الدورية ومتابعة الإنفاق على الرواتب والتسويق والإيجارات والخدمات والتشغيل.",
        },
        {
          id: "before-21",
          title: "Financial KPI Management",
          year: null,
          url: "",
          note: "تحديد ومتابعة مؤشرات الأداء مثل Revenue Growth وEBITDA وGross Margin وBurn Rate وCash Runway وForecast Accuracy.",
        },
        {
          id: "before-22",
          title: "Management Reporting",
          year: null,
          url: "",
          note: "إعداد تقارير دورية للإدارة توضح النتائج المالية والتشغيلية والانحرافات والاتجاهات والتوقعات والتوصيات.",
        },
        {
          id: "before-23",
          title: "Business Partnering",
          year: null,
          url: "",
          note: "التعاون مع الإدارات المختلفة لفهم احتياجاتها وتحليل قراراتها من الناحية المالية، وتقديم توصيات مبنية على البيانات.",
        },
        {
          id: "before-24",
          title: "Long-Range Financial Planning",
          year: null,
          url: "",
          note: "إعداد الخطط المالية طويلة المدى وربط الأهداف الاستراتيجية للشركة بتوقعات الإيرادات والتكاليف والاستثمارات والتمويل.",
        },
        {
          id: "before-25",
          title: "Financial Performance Review",
          year: null,
          url: "",
          note: "مراجعة الأداء المالي بشكل دوري مع الإدارة، وشرح أسباب التغيرات وتقييم مدى تحقيق الأهداف وتحديد الإجراءات المطلوبة.",
        },
        {
          id: "before-26",
          title: "FP&A Process & Forecast Accuracy",
          year: null,
          url: "",
          note: "تحسين دورات الموازنة والتوقعات والتقارير، وقياس Forecast Accuracy وBudget Variance وReporting Cycle Time وجودة البيانات.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "الأداة الأساسية لكثير من وظائف FP&A، وتستخدم في إعداد الموازنات والتوقعات والنماذج المالية وتحليل الانحرافات باستخدام الدوال وPivotTables وFinancial Modeling.",
        },
        {
          id: "tool-2",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد Management Reporting وExecutive Presentations لعرض الأداء والانحرافات والتوقعات والتوصيات المالية للإدارة.",
        },
        {
          id: "tool-3",
          title: "SQL Server",
          year: 1989,
          url: "https://www.microsoft.com/en-us/sql-server",
          note: "استخراج وتجميع البيانات المالية والتشغيلية من قواعد البيانات باستخدام SQL لدعم التحليل وإعداد التقارير.",
        },
        {
          id: "tool-4",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "أتمتة بعض مهام التحليل المالي ومعالجة البيانات وإجراء التوقعات والتحليلات المتقدمة عند الحاجة.",
        },
        {
          id: "tool-5",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "التعامل مع قواعد البيانات وتحليل مجموعات البيانات الكبيرة واستخراج بيانات الإيرادات والتكاليف والعملاء والعمليات.",
        },
        {
          id: "tool-6",
          title: "Oracle NetSuite",
          year: 1998,
          url: "https://www.netsuite.com/portal/products/erp/financial-management.shtml",
          note: "استخدام بيانات ERP المتعلقة بالإيرادات والمصروفات والميزانيات والعمليات والتقارير المالية لدعم التخطيط والتحليل.",
        },
        {
          id: "tool-7",
          title: "Anaplan",
          year: 2006,
          url: "https://www.anaplan.com/",
          note: "منصة Connected Planning للتخطيط المالي والتشغيلي وبناء الموازنات والتوقعات وإدارة السيناريوهات على مستوى المؤسسة.",
        },
        {
          id: "tool-8",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد جداول الموازنات والتوقعات ومشاركة البيانات والتعاون مع الإدارات في ملفات مالية مشتركة.",
        },
        {
          id: "tool-9",
          title: "NumPy",
          year: 2006,
          url: "https://numpy.org/",
          note: "إجراء العمليات الحسابية والتحليل الكمي وبناء الحسابات المستخدمة في النماذج المالية والتوقعات باستخدام Python.",
        },
        {
          id: "tool-10",
          title: "Pandas",
          year: 2008,
          url: "https://pandas.pydata.org/",
          note: "تنظيف وتجميع وتحليل البيانات المالية والتشغيلية وتجهيزها للتقارير والنماذج باستخدام Python.",
        },
        {
          id: "tool-11",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "واجهة لإدارة قواعد البيانات وكتابة استعلامات SQL وفحص البيانات والتحقق من نتائج التقارير.",
        },
        {
          id: "tool-12",
          title: "Power Query",
          year: 2010,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-query",
          note: "استخراج البيانات من ملفات وأنظمة متعددة وتنظيفها وتحويلها ودمجها في خطوات قابلة للتحديث بدل تكرار العمل اليدوي.",
        },
        {
          id: "tool-13",
          title: "Power Pivot",
          year: 2010,
          url: "https://support.microsoft.com/en-us/excel",
          note: "إنشاء نماذج بيانات مترابطة وتحليل مجموعات بيانات مالية كبيرة باستخدام العلاقات وDAX داخل Excel.",
        },
        {
          id: "tool-14",
          title: "JupyterLab",
          year: 2014,
          url: "https://jupyter.org/",
          note: "بيئة تفاعلية لتحليل البيانات المالية وتجربة الأكواد وتوثيق خطوات التحليل باستخدام Python.",
        },
        {
          id: "tool-15",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "إنشاء تصورات وتقارير تفاعلية لمتابعة الإيرادات والمصروفات والربحية والأداء المالي والتشغيلي.",
        },
        {
          id: "tool-16",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://powerbi.microsoft.com/",
          note: "بناء لوحات متابعة للأداء المالي ومؤشرات KPI وتحليل Actual vs Budget وActual vs Forecast وعرض النتائج للإدارة.",
        },
        {
          id: "tool-17",
          title: "Workday Adaptive Planning",
          year: 2003,
          url: "https://www.workday.com/en-us/products/adaptive-planning/overview.html",
          note: "إدارة Financial Planning وBudgeting وForecasting وربط الخطط المالية بالخطط التشغيلية والموارد البشرية. بدأ المنتج باسم Adaptive Planning قبل استحواذ Workday عليه.",
        },
        {
          id: "tool-18",
          title: "SAP S/4HANA",
          year: 2015,
          url: "https://www.sap.com/products/erp/s4hana.html",
          note: "نظام ERP يوفر بيانات مالية وتشغيلية يعتمد عليها محلل FP&A في متابعة الأداء والتكاليف والموازنات والتقارير.",
        },
        {
          id: "tool-19",
          title: "Microsoft Dynamics 365 Finance",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/finance",
          note: "الوصول إلى البيانات المالية المؤسسية وإدارة الحسابات والموازنات والتقارير والتكاليف والتدفقات المالية. سنة 2016 تخص علامة Dynamics 365، بينما تعود جذور Dynamics AX إلى فترة أقدم.",
        },
        {
          id: "tool-20",
          title: "Oracle Cloud EPM",
          year: 2016,
          url: "https://www.oracle.com/performance-management/epm/",
          note: "التخطيط المالي والموازنات والتوقعات والتوحيد المالي وإدارة الأداء وتحليل الربحية والسيناريوهات.",
        },
        {
          id: "tool-21",
          title: "SAP Analytics Cloud",
          year: 2015,
          url: "https://www.sap.com/products/technology-platform/cloud-analytics.html",
          note: "التخطيط والتحليل والتصورات المالية وربط البيانات التشغيلية والمالية لدعم اتخاذ القرارات.",
        },
        {
          id: "tool-22",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "رسم خرائط العمليات ومحركات الإيرادات والتكاليف وتوضيح العلاقات بين الخطط المالية والأنشطة التشغيلية.",
        },
        {
          id: "tool-23",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "تنظيم دورات إعداد الموازنة والتوقعات ومواعيد تسليم البيانات ومهام التنسيق مع الإدارات المختلفة.",
        },
        {
          id: "tool-24",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم توثيق الافتراضات المالية وملاحظات اجتماعات الموازنة ومتابعة مهام التقارير ودورات التخطيط.",
        },
        {
          id: "tool-25",
          title: "Pigment",
          year: 2019,
          url: "https://www.pigment.com/",
          note: "منصة تخطيط وتحليل للأعمال تستخدم في الموازنات والتوقعات المالية والتشغيلية ونمذجة السيناريوهات والتعاون بين الفرق.",
        },
        {
          id: "tool-26",
          title: "Mosaic",
          year: 2019,
          url: "https://www.mosaic.tech/",
          note: "منصة Strategic Finance لربط البيانات المالية والتشغيلية وإعداد التقارير والتوقعات ومتابعة مؤشرات أداء الشركات.",
        },
        {
          id: "tool-27",
          title: "Causal",
          year: 2019,
          url: "https://www.causal.app/",
          note: "بناء نماذج مالية تفاعلية وتوقعات وسيناريوهات وتحليل تأثير تغيير الافتراضات على نتائج الأعمال.",
        },
        {
          id: "tool-28",
          title: "Jirav",
          year: 2019,
          url: "https://www.jirav.com/",
          note: "تخطيط مالي وإعداد موازنات وتوقعات وتقارير إدارية، خاصة للشركات الصغيرة والمتوسطة.",
        },
        {
          id: "tool-29",
          title: "Macabacus",
          year: 2008,
          url: "https://www.macabacus.com/",
          note: "إضافات وأدوات لتحسين بناء النماذج المالية وتنسيق ملفات Excel وعروض PowerPoint المستخدمة في Finance.",
        },
        {
          id: "tool-30",
          title: "Statsmodels",
          year: 2009,
          url: "https://www.statsmodels.org/",
          note: "تطبيق الأساليب الإحصائية وتحليل السلاسل الزمنية والانحدار لدعم بعض نماذج التوقع والتحليل.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل النتائج المالية وتفسير الانحرافات وتلخيص تقارير الأداء ومراجعة افتراضات النماذج وصياغة التعليقات التنفيذية. يجب التحقق من الحسابات وعدم مشاركة البيانات السرية دون موافقة.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة داخل Excel وPowerPoint وWord في تحليل الجداول وتلخيص التقارير وتجهيز العروض المالية واستخلاص الاتجاهات، وفق الترخيص والصلاحيات المتاحة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات المالية الطويلة ومراجعة افتراضات الخطط والتوقعات وتلخيص التقارير وتجهيز مسودات التعليقات والتحليلات الإدارية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل البيانات والمستندات المالية وتلخيص تقارير الأداء وتجهيز العروض والتوقعات، خصوصًا عند استخدام Google Workspace.",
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
        title: "Build an Annual Operating Budget",
        note: "إعداد موازنة تشغيلية سنوية لشركة، من خلال جمع تقديرات الإيرادات والمصروفات والرواتب والتكاليف التشغيلية من الإدارات المختلفة، وربطها بأهداف الشركة وافتراضاتها المالية.",
      },
      {
        id: "practice-2",
        title: "Create a Revenue Forecast",
        note: "بناء توقعات الإيرادات باستخدام بيانات المبيعات التاريخية، وعدد العملاء، ومتوسط قيمة الصفقة، ومعدلات التحويل، ومعدلات التجديد، مع توضيح الافتراضات المستخدمة.",
      },
      {
        id: "practice-3",
        title: "Develop a Rolling Forecast",
        note: "إعداد توقع مالي متجدد يتم تحديثه دوريًا، مثل توقع 12 شهرًا قادمًا، باستخدام النتائج الفعلية الجديدة وتعديل الافتراضات بدل الاعتماد على الموازنة السنوية الثابتة فقط.",
      },
      {
        id: "practice-4",
        title: "Perform Budget vs Actual Analysis",
        note: "مقارنة النتائج المالية الفعلية بالموازنة المعتمدة، وحساب الانحرافات بالقيمة والنسبة، وتصنيفها إلى Favorable وUnfavorable، وتحديد البنود التي تحتاج إلى تفسير.",
      },
      {
        id: "practice-5",
        title: "Build a Three-Statement Financial Model",
        note: "إنشاء نموذج مالي يربط Income Statement وBalance Sheet وCash Flow Statement، بحيث تؤثر الافتراضات التشغيلية والمالية على القوائم الثلاث بصورة مترابطة.",
      },
      {
        id: "practice-6",
        title: "Create a Departmental Budget",
        note: "إعداد موازنة مستقلة لإدارة مثل Marketing أو Sales أو Operations، مع تقسيم المصروفات إلى بنود ثابتة ومتغيرة وربطها بخطة العمل وعدد الموظفين والأنشطة المتوقعة.",
      },
      {
        id: "practice-7",
        title: "Perform Headcount Planning",
        note: "بناء خطة للموظفين تشمل عدد الوظائف الحالية والشواغر والتعيينات المتوقعة والرواتب والمزايا وتكاليف التوظيف، وقياس أثر التغييرات على Personnel Budget.",
      },
      {
        id: "practice-8",
        title: "Analyze Revenue by Product and Segment",
        note: "تحليل الإيرادات حسب المنتجات والعملاء والمناطق والقنوات، وتحديد مصادر النمو والانخفاض، وقياس مساهمة كل قطاع في إجمالي الإيرادات.",
      },
      {
        id: "practice-9",
        title: "Build an Operating Expense Forecast",
        note: "توقع المصروفات التشغيلية مثل الإيجار والتسويق والبرمجيات والسفر والخدمات، باستخدام محركات التكلفة الفعلية ومعدلات الزيادة والعقود القائمة.",
      },
      {
        id: "practice-10",
        title: "Analyze Gross Margin",
        note: "حساب وتحليل Gross Profit وGross Margin حسب المنتج أو الخدمة أو وحدة الأعمال، وفهم أثر أسعار البيع وتكلفة تقديم الخدمة ومزيج المبيعات على الربحية.",
      },
      {
        id: "practice-11",
        title: "Perform Variance Analysis",
        note: "تحليل أسباب الاختلاف بين Actual وBudget أو Forecast، والتمييز بين Price Variance وVolume Variance وMix Variance وTiming Variance، مع توثيق الأسباب التشغيلية.",
      },
      {
        id: "practice-12",
        title: "Build a Cash Flow Forecast",
        note: "إعداد توقعات التدفقات النقدية من خلال تقدير المقبوضات والمدفوعات وتوقيت التحصيل والسداد والاستثمارات والتمويل، لتحديد فترات الضغط على السيولة.",
      },
      {
        id: "practice-13",
        title: "Analyze Working Capital",
        note: "تحليل Accounts Receivable وAccounts Payable وInventory، ومتابعة DSO وDPO وDIO وCash Conversion Cycle لفهم تأثير رأس المال العامل على السيولة.",
      },
      {
        id: "practice-14",
        title: "Perform Scenario Analysis",
        note: "إنشاء سيناريوهات Base Case وUpside Case وDownside Case، وتغيير افتراضات مثل نمو المبيعات والتكاليف والتضخم وأسعار الصرف، ثم قياس تأثيرها على النتائج المالية.",
      },
      {
        id: "practice-15",
        title: "Build a Sensitivity Analysis Model",
        note: "اختبار مدى تأثر الربح أو التدفق النقدي أو EBITDA بتغيير متغير واحد أو أكثر، مثل سعر البيع أو حجم المبيعات أو تكلفة المواد أو معدل النمو.",
      },
      {
        id: "practice-16",
        title: "Prepare a Monthly Management Reporting Pack",
        note: "إعداد حزمة تقارير شهرية للإدارة تتضمن النتائج الفعلية والموازنة والتوقعات والانحرافات ومؤشرات الأداء والتفسيرات والتوصيات.",
      },
      {
        id: "practice-17",
        title: "Build an EBITDA Bridge",
        note: "تفسير الانتقال من EBITDA في الفترة السابقة إلى الفترة الحالية، مع فصل تأثير حجم المبيعات والأسعار ومزيج المنتجات والتكاليف والمصروفات.",
      },
      {
        id: "practice-18",
        title: "Analyze Customer Profitability",
        note: "قياس ربحية العملاء من خلال الإيرادات وتكاليف الخدمة والخصومات والدعم والتوزيع، وتحديد العملاء الذين يحققون قيمة مرتفعة أو يستهلكون موارد أكثر من عائدهم.",
      },
      {
        id: "practice-19",
        title: "Analyze Product Profitability",
        note: "تحليل الإيرادات والتكاليف المباشرة وغير المباشرة لكل منتج، ومقارنة هوامش الربح وتحديد المنتجات التي تحتاج إلى تعديل السعر أو التكلفة أو استراتيجية البيع.",
      },
      {
        id: "practice-20",
        title: "Build a Sales Commission Forecast",
        note: "توقع عمولات فريق المبيعات وفقًا للأهداف ونظام الحوافز والصفقات المتوقعة ومواعيد الاعتراف بالإيرادات، وقياس أثر العمولات على مصروفات البيع والربحية.",
      },
      {
        id: "practice-21",
        title: "Prepare a Capital Expenditure Budget",
        note: "تحليل طلبات الإنفاق الرأسمالي مثل المعدات والتكنولوجيا والتوسعات، وتقدير قيمة الاستثمار وتوقيته وتكاليفه التشغيلية وأثره المالي المتوقع.",
      },
      {
        id: "practice-22",
        title: "Evaluate an Investment Proposal",
        note: "إعداد تحليل مالي لمشروع استثماري باستخدام Cash Flow Forecast وNPV وIRR وPayback Period، مع توضيح الافتراضات والمخاطر ومقارنة البدائل.",
      },
      {
        id: "practice-23",
        title: "Perform Break-Even Analysis",
        note: "حساب نقطة التعادل التي تتساوى عندها الإيرادات مع إجمالي التكاليف، وتحديد عدد الوحدات أو حجم المبيعات اللازم لتحقيق مستويات مختلفة من الربحية.",
      },
      {
        id: "practice-24",
        title: "Analyze Cost Center Performance",
        note: "مقارنة مصروفات مراكز التكلفة بالموازنة، وتحديد الإدارات أو الأنشطة التي تتجاوز حدود الإنفاق، وتحليل أسباب الانحرافات بالتعاون مع المسؤولين.",
      },
      {
        id: "practice-25",
        title: "Create an FP&A KPI Dashboard",
        note: "إنشاء لوحة متابعة مالية وتشغيلية تعرض Revenue Growth وGross Margin وEBITDA وOperating Expenses وCash Flow وBudget Variance وForecast Accuracy.",
      },
      {
        id: "practice-26",
        title: "Perform Financial Data Reconciliation",
        note: "مطابقة البيانات المستخدمة في تقارير FP&A مع تقارير General Ledger وERP ومصادر البيانات التشغيلية، والتحقق من الفترات والتصنيفات والتعريفات المالية.",
      },
      {
        id: "practice-27",
        title: "Build a Driver-Based Financial Model",
        note: "إنشاء نموذج مالي يعتمد على محركات الأعمال الفعلية، مثل عدد العملاء ومتوسط سعر البيع ومعدل الاستخدام وعدد الموظفين، بدلًا من توقع الأرقام كنسب عشوائية.",
      },
      {
        id: "practice-28",
        title: "Prepare a Long-Range Financial Plan",
        note: "بناء خطة مالية متعددة السنوات تربط استراتيجية الشركة بتوقعات الإيرادات والمصروفات والموظفين والاستثمارات والسيولة والربحية.",
      },
      {
        id: "practice-29",
        title: "Conduct a Marketing Spend Analysis",
        note: "تحليل الإنفاق التسويقي حسب القناة والحملة والفترة، ومقارنته بالنتائج التجارية مثل Leads وCustomer Acquisition Cost وRevenue وContribution Margin.",
      },
      {
        id: "practice-30",
        title: "Analyze Pricing and Margin Impact",
        note: "دراسة أثر تغيير الأسعار والخصومات على الإيرادات وهوامش الربح وحجم المبيعات، وتحديد مستويات التسعير التي تحقق أهداف الربحية والنمو.",
      },
      {
        id: "practice-31",
        title: "Prepare an Executive Financial Presentation",
        note: "تحويل التحليلات المالية إلى عرض مختصر للقيادات يوضح ما حدث، ولماذا حدث، وما المتوقع، وما القرارات التي تحتاج إلى اعتماد.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End FP&A Business Simulation",
        note: "إدارة دورة FP&A افتراضية لشركة تبدأ من تحليل النتائج التاريخية، ثم بناء الموازنة والتوقعات والسيناريوهات، وتحليل الانحرافات، وإعداد Dashboard وتقديم توصيات للإدارة.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Actual Results Do Not Match the ERP Report",
        note: "تظهر أرقام مختلفة بين ملف التحليل المالي وتقارير ERP. راجع تاريخ استخراج البيانات والفترة المحاسبية والحسابات المستخدمة والقيود المتأخرة وفلاتر التقارير، ثم طابق الإجماليات مع General Ledger.",
      },
      {
        id: "troubleshooting-2",
        title: "Budget Variance Is Higher Than Expected",
        note: "يظهر انحراف كبير بين المصروف الفعلي والموازنة. افصل أثر السعر والكمية والتوقيت ومزيج الإنفاق، ثم ارجع إلى مالك المصروف لتحديد السبب التشغيلي قبل اقتراح أي إجراء.",
      },
      {
        id: "troubleshooting-3",
        title: "Revenue Forecast Is Consistently Inaccurate",
        note: "تتكرر الفجوة بين الإيرادات المتوقعة والفعلية. راجع محركات التوقع مثل حجم المبيعات والأسعار ومعدلات التحويل والتجديد والإلغاء، وقارن أداء كل محرك بالافتراضات السابقة.",
      },
      {
        id: "troubleshooting-4",
        title: "Revenue Is Growing but Profit Is Declining",
        note: "تنمو الإيرادات دون تحسن الربحية. حلل Gross Margin وتكلفة تقديم الخدمة والخصومات ومزيج المنتجات والمصروفات التشغيلية، وحدد أين يتم استهلاك الزيادة في الإيرادات.",
      },
      {
        id: "troubleshooting-5",
        title: "Operating Expenses Exceed the Budget",
        note: "تتجاوز إحدى الإدارات موازنتها التشغيلية. صنف الزيادة حسب Cost Center وExpense Category، وحدد ما إذا كانت ناتجة عن إنفاق إضافي أو ارتفاع أسعار أو توقيت أو اعتماد غير مخطط.",
      },
      {
        id: "troubleshooting-6",
        title: "Department Managers Submit Incomplete Budget Inputs",
        note: "ترسل الإدارات تقديرات ناقصة أو دون افتراضات واضحة. استخدم Budget Templates موحدة، وحدد البيانات الإلزامية ومواعيد التسليم، واطلب تفسيرًا للأرقام غير المدعومة.",
      },
      {
        id: "troubleshooting-7",
        title: "Headcount Forecast Does Not Match Payroll",
        note: "تختلف خطة الموظفين عن تكاليف الرواتب الفعلية. راجع تاريخ التعيين والمغادرة والوظائف الشاغرة والزيادات والمكافآت والمزايا، ونسق مع HR وPayroll لتوحيد الافتراضات.",
      },
      {
        id: "troubleshooting-8",
        title: "Cash Flow Is Negative Despite Reported Profit",
        note: "تظهر الشركة أرباحًا محاسبية مع وجود ضغط نقدي. حلل توقيت التحصيل والسداد والمخزون والإنفاق الرأسمالي والديون، وافصل بين الربح المحاسبي والتدفق النقدي.",
      },
      {
        id: "troubleshooting-9",
        title: "Forecast Changes Significantly Every Month",
        note: "تتغير التوقعات بصورة كبيرة من تحديث إلى آخر. افحص ثبات المنهجية والافتراضات ومصدر البيانات، وميز بين التغير الحقيقي في أداء الأعمال والتغير الناتج عن أخطاء النموذج.",
      },
      {
        id: "troubleshooting-10",
        title: "Financial Model Does Not Balance",
        note: "لا تتطابق القوائم المالية داخل النموذج. افحص روابط القوائم الثلاث والـRetained Earnings والديون والأصول الثابتة ورأس المال العامل والإشارات المحاسبية، ثم اختبر المعادلات خطوة بخطوة.",
      },
      {
        id: "troubleshooting-11",
        title: "Actual vs Budget Uses Different Definitions",
        note: "تستخدم الموازنة تصنيفًا يختلف عن التقارير الفعلية. أنشئ Mapping واضحًا بين الحسابات ومراكز التكلفة والتصنيفات الإدارية، ووثق تعريف كل مؤشر لضمان المقارنة الصحيحة.",
      },
      {
        id: "troubleshooting-12",
        title: "Forecast Accuracy Is Low Across Departments",
        note: "تعاني توقعات الإدارات من أخطاء متكررة. قارن دقة التوقعات لكل إدارة وبند مالي، وحدد مصادر الانحراف، وحسن طريقة جمع المدخلات والافتراضات ومحركات التوقع.",
      },
      {
        id: "troubleshooting-13",
        title: "Gross Margin Suddenly Declines",
        note: "ينخفض هامش الربح الإجمالي بصورة مفاجئة. افحص تكلفة المواد والخدمات والعمالة والخصومات وتغير الأسعار ومزيج المنتجات، وتأكد من عدم وجود أخطاء تصنيف أو توقيت.",
      },
      {
        id: "troubleshooting-14",
        title: "Sales Volume Increases but Revenue Does Not",
        note: "ترتفع الوحدات المباعة دون زيادة متناسبة في الإيرادات. راجع متوسط سعر البيع والخصومات والمرتجعات ومزيج المنتجات وتوقيت الاعتراف بالإيراد.",
      },
      {
        id: "troubleshooting-15",
        title: "Working Capital Deteriorates",
        note: "تزداد الأموال المحتجزة في المخزون أو الذمم المدينة. راجع DSO وDIO وDPO وأعمار الديون ومعدلات دوران المخزون، وحدد فرص تحسين دورة التحويل النقدي.",
      },
      {
        id: "troubleshooting-16",
        title: "Scenario Analysis Produces Unrealistic Results",
        note: "تنتج السيناريوهات أرقامًا غير منطقية. افحص العلاقات بين المتغيرات وافتراضات النمو والتكاليف والقدرة التشغيلية، وتأكد من أن السيناريوهات مترابطة وليست تغييرات منفصلة بلا أساس.",
      },
      {
        id: "troubleshooting-17",
        title: "Sensitivity Analysis Gives Unexpected Outputs",
        note: "لا تتوافق نتائج الحساسية مع التغيرات المفترضة. راجع مراجع الخلايا والمعادلات ووحدات القياس والعلاقات بين المدخلات والمخرجات، واختبر النموذج بقيم بسيطة معروفة.",
      },
      {
        id: "troubleshooting-18",
        title: "Budget Owners Reject Financial Recommendations",
        note: "ترفض الإدارات توصيات خفض المصروفات أو تعديل الخطة. اربط التوصية بالأثر التشغيلي والمالي، واعرض البدائل والمخاطر، وناقشها مع أصحاب القرار بدل فرض افتراضات مالية غير واقعية.",
      },
      {
        id: "troubleshooting-19",
        title: "Department Spending Is Not Properly Classified",
        note: "تُسجل المصروفات في مراكز تكلفة أو بنود غير صحيحة. راجع قواعد التصنيف مع Accounting، وحدد Mapping موحدًا، ثم أعد توزيع البيانات المتأثرة قبل تحليل الأداء.",
      },
      {
        id: "troubleshooting-20",
        title: "Marketing Spend Increases Without Revenue Growth",
        note: "يزداد الإنفاق التسويقي دون تحسن في النتائج التجارية. حلل الإنفاق حسب القناة والحملة، وقارن CAC ومعدلات التحويل وجودة العملاء والإيرادات الناتجة، مع مراعاة تأخر أثر الحملات.",
      },
      {
        id: "troubleshooting-21",
        title: "Headcount Costs Exceed the Forecast",
        note: "تزيد تكاليف الموظفين عن المتوقع بسبب التعيينات المبكرة أو الزيادات أو المكافآت أو العمل الإضافي. افصل أثر كل عامل وحدث خطة الموظفين والتكلفة الشهرية.",
      },
      {
        id: "troubleshooting-22",
        title: "CapEx Projects Exceed Approved Budgets",
        note: "تتجاوز المشاريع الرأسمالية ميزانياتها المعتمدة. قارن Actual Spend وCommitted Spend وRemaining Budget، وافحص أوامر الشراء والتغييرات في النطاق والجدول الزمني والتكاليف الإضافية.",
      },
      {
        id: "troubleshooting-23",
        title: "Excel Model Becomes Slow or Unstable",
        note: "يصبح ملف Excel بطيئًا أو كثير الأخطاء. افحص المعادلات المتكررة والمراجع الكاملة غير الضرورية والروابط الخارجية وحجم البيانات، واستخدم Power Query وData Model عند الحاجة.",
      },
      {
        id: "troubleshooting-24",
        title: "Power BI Dashboard Shows Incorrect Financial Totals",
        note: "تظهر إجماليات غير صحيحة في Dashboard. راجع العلاقات بين الجداول واتجاهات التصفية ومقاييس DAX والتكرار في البيانات وتاريخ التحديث، ثم قارن النتائج بالمصدر المعتمد.",
      },
      {
        id: "troubleshooting-25",
        title: "Management Requests an Immediate Forecast Revision",
        note: "تطلب الإدارة تحديث التوقعات بسرعة بسبب تغير تجاري أو اقتصادي. حدد الافتراضات الأكثر تأثيرًا، واستخدم نموذجًا قابلًا للتحديث، ووثق البيانات المتاحة والقيود والنتائج المؤقتة.",
      },
      {
        id: "troubleshooting-26",
        title: "Different Departments Submit Conflicting Assumptions",
        note: "تقدم المبيعات والعمليات والموارد البشرية افتراضات غير متوافقة. اجمع الأطراف في جلسة تنسيق، وحدد مصدرًا معتمدًا لكل افتراض، ووثق القرارات والمالك المسؤول عن تحديثها.",
      },
      {
        id: "troubleshooting-27",
        title: "Profitability Analysis Ignores Shared Costs",
        note: "تبدو بعض المنتجات أو الإدارات أكثر ربحية بسبب عدم توزيع المصروفات المشتركة. راجع منهجية Cost Allocation واستخدم محركات توزيع مناسبة، مع عرض الربح قبل وبعد التكاليف المخصصة.",
      },
      {
        id: "troubleshooting-28",
        title: "Financial KPIs Send Conflicting Signals",
        note: "يشير نمو الإيرادات إلى تحسن بينما تتراجع السيولة أو الربحية. افحص تعريفات المؤشرات والفترات المستخدمة والعلاقات بينها، ولا تعتمد على KPI منفرد دون سياقه التشغيلي والمالي.",
      },
      {
        id: "troubleshooting-29",
        title: "Management Report Is Too Detailed to Support Decisions",
        note: "يحتوي التقرير على جداول كثيرة دون إبراز أهم النتائج. أعد تنظيمه حول الأداء والانحرافات والأسباب والمخاطر والقرارات المطلوبة، وانقل التفاصيل الداعمة إلى ملحق.",
      },
      {
        id: "troubleshooting-30",
        title: "Financial Analysis Does Not Lead to Business Action",
        note: "يكتشف التحليل مشكلة لكن لا تتحول النتائج إلى قرارات. حدد الإجراء المقترح والأثر المالي المتوقع والمسؤول والموعد ومؤشر المتابعة، ثم راقب تحقق النتائج بعد التنفيذ.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Finance & Accounting Professional
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Financial Performance Reports",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يبدأ اليوم بمراجعة تقارير الإيرادات والمصروفات والربحية للفترة الأخيرة، والتأكد من اكتمال البيانات ومقارنتها بالفترات السابقة والموازنة المعتمدة.",
        },
        {
          id: "junior-day-2",
          title: "Collect Data from Finance and Business Teams",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يتابع استلام البيانات من Accounting وSales وOperations وHR وMarketing، ويتأكد من وصول الملفات والتحديثات المطلوبة لإعداد التقارير والتوقعات.",
        },
        {
          id: "junior-day-3",
          title: "Update Financial Models",
          url: "https://corporatefinanceinstitute.com/resources/financial-modeling/financial-modeling-guide/",
          note: "يحدث ملفات Excel والنماذج المالية بالنتائج الفعلية الجديدة، ويراجع الافتراضات والروابط والمعادلات قبل استخدام النموذج في التقارير.",
        },
        {
          id: "junior-day-4",
          title: "Prepare Budget vs Actual Reports",
          url: "https://www.accountingtools.com/articles/budget-to-actual-variance-analysis",
          note: "يستخرج بيانات Actual وBudget، ويحسب الانحرافات بالقيمة والنسبة، ويرتب النتائج حسب الإدارة ومركز التكلفة وبند المصروف أو الإيراد.",
        },
        {
          id: "junior-day-5",
          title: "Investigate Financial Variances",
          url: "https://www.accountingtools.com/articles/variance-analysis",
          note: "يتابع البنود التي تظهر انحرافات غير معتادة، ويراجع تفاصيل المعاملات ويتواصل مع أصحاب المصروفات لفهم أسباب الاختلاف وتوثيقها.",
        },
        {
          id: "junior-day-6",
          title: "Support Monthly Forecast Updates",
          url: "https://www.wallstreetprep.com/knowledge/financial-forecasting/",
          note: "يساعد في تحديث توقعات الإيرادات والمصروفات والتدفقات النقدية، ويجمع المدخلات الجديدة من الإدارات وفقًا للمنهجية التي يعتمدها الفريق.",
        },
        {
          id: "junior-day-7",
          title: "Maintain Departmental Budget Files",
          url: "https://support.microsoft.com/en-us/excel",
          note: "ينظم ملفات موازنات الإدارات ويتأكد من استخدام القوالب الصحيحة وتوحيد أسماء البنود ومراكز التكلفة ومراجعة الإصدارات والتعديلات.",
        },
        {
          id: "junior-day-8",
          title: "Analyze Revenue and Sales Performance",
          url: "https://www.corporatefinanceinstitute.com/resources/management/revenue/",
          note: "يراجع بيانات المبيعات والإيرادات حسب المنتج أو المنطقة أو العميل، ويجهز ملخصًا يوضح النمو والتراجع وأهم التغيرات التي تحتاج إلى مراجعة.",
        },
        {
          id: "junior-day-9",
          title: "Monitor Operating Expenses",
          url: "https://www.accountingcoach.com/managerial-accounting/explanation",
          note: "يتابع مصروفات التشغيل مثل الرواتب والإيجارات والتسويق والبرمجيات والسفر، ويرصد البنود التي تقترب من تجاوز الموازنة أو تتجاوزها.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Financial KPI Dashboards",
          url: "https://learn.microsoft.com/en-us/power-bi/create-reports/",
          note: "يحدث مؤشرات الأداء المالية والتشغيلية على Excel أو Power BI، ويتأكد من صحة الأرقام والتواريخ والتعريفات المستخدمة في لوحة المتابعة.",
        },
        {
          id: "junior-day-11",
          title: "Support Headcount and Payroll Forecasting",
          url: "https://www.corporatefinanceinstitute.com/resources/management/headcount-planning/",
          note: "يجمع بيانات التعيينات والمغادرات والوظائف الشاغرة والرواتب المتوقعة بالتنسيق مع HR، ويساعد في تحديث تقديرات تكاليف الموظفين.",
        },
        {
          id: "junior-day-12",
          title: "Reconcile FP&A Reporting Data",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/",
          note: "يطابق الأرقام المستخدمة في التقارير مع البيانات المستخرجة من ERP أو General Ledger، ويحقق في الفروقات قبل إصدار النسخة النهائية.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Management Reporting Materials",
          url: "https://support.microsoft.com/en-us/powerpoint",
          note: "يجهز الجداول والرسوم والملخصات المالية التي سيستخدمها الفريق في اجتماعات الأداء الشهرية، ويراجع وضوح الأرقام والملاحظات.",
        },
        {
          id: "junior-day-14",
          title: "Document Assumptions and Follow Up Actions",
          url: "https://www.wallstreetprep.com/knowledge/financial-modeling/",
          note: "يوثق الافتراضات المستخدمة في التوقعات وأسباب الانحرافات وملاحظات الإدارات، ويتابع المهام المفتوحة ومواعيد تسليم البيانات.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Lead the Financial Performance Review",
          url: "https://www.corporatefinanceinstitute.com/resources/management/financial-analysis/",
          note: "يراجع الأداء المالي للشركة أو وحدة الأعمال، ويحدد أهم التغيرات في الإيرادات والهوامش والتكاليف والسيولة مقارنة بالموازنة والتوقعات والفترات السابقة.",
        },
        {
          id: "senior-day-2",
          title: "Challenge Revenue and Cost Assumptions",
          url: "https://www.wallstreetprep.com/knowledge/financial-forecasting/",
          note: "يراجع افتراضات المبيعات والأسعار والتكاليف مع قادة الإدارات، ويتحقق من واقعيتها واتساقها مع ظروف السوق والقدرة التشغيلية وخطة الشركة.",
        },
        {
          id: "senior-day-3",
          title: "Own the Rolling Forecast Process",
          url: "https://www.anaplan.com/blog/rolling-forecast/",
          note: "ينظم دورة التوقعات المالية ويحدد مواعيد التحديث والمسؤوليات والافتراضات الأساسية، ويضمن دمج النتائج الفعلية مع المعلومات التشغيلية الجديدة.",
        },
        {
          id: "senior-day-4",
          title: "Review Budget and Forecast Variances",
          url: "https://www.accountingtools.com/articles/budget-to-actual-variance-analysis",
          note: "يقود مراجعة الانحرافات الجوهرية، ويفصل بين الأسباب التشغيلية والتوقيتية والمحاسبية، ويحدد أثرها على النتائج المتوقعة حتى نهاية السنة.",
        },
        {
          id: "senior-day-5",
          title: "Partner with Department Heads",
          url: "https://www.afponline.org/",
          note: "يعقد اجتماعات مع مسؤولي الإدارات لمناقشة الأداء والمصروفات والاحتياجات المستقبلية، ويقدم رؤية مالية تساعدهم على اتخاذ قرارات تشغيلية أفضل.",
        },
        {
          id: "senior-day-6",
          title: "Review Financial Models and Scenarios",
          url: "https://corporatefinanceinstitute.com/resources/financial-modeling/scenario-analysis/",
          note: "يراجع النماذج المالية المعقدة ويتحقق من سلامة الافتراضات والروابط، ويختبر سيناريوهات النمو والتراجع والتغيرات الاقتصادية وتأثيرها على الربحية والسيولة.",
        },
        {
          id: "senior-day-7",
          title: "Evaluate Profitability and Cost Drivers",
          url: "https://www.corporatefinanceinstitute.com/resources/management/profitability-ratios/",
          note: "يحلل ربحية المنتجات والعملاء والقنوات ووحدات الأعمال، ويحدد محركات التكلفة والفرص المتاحة لتحسين الهوامش دون الإضرار بالنمو أو جودة الخدمة.",
        },
        {
          id: "senior-day-8",
          title: "Review Cash Flow and Working Capital",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
          note: "يتابع توقعات النقدية والتحصيل والسداد والمخزون، ويناقش مع الإدارات فرص تحسين دورة رأس المال العامل وتقليل الضغط على السيولة.",
        },
        {
          id: "senior-day-9",
          title: "Coordinate Annual Budget Planning",
          url: "https://www.wallstreetprep.com/knowledge/budgeting-and-forecasting/",
          note: "ينسق إعداد الموازنة السنوية مع الإدارات، ويحدد الإرشادات والافتراضات والحدود المستهدفة، ويراجع الطلبات ويختبر توافقها مع خطة الشركة.",
        },
        {
          id: "senior-day-10",
          title: "Review Headcount and Compensation Plans",
          url: "https://www.corporatefinanceinstitute.com/resources/management/headcount-planning/",
          note: "يراجع خطط التوظيف والرواتب والمكافآت بالتنسيق مع HR، ويقيس أثرها على المصروفات والربحية والقدرة التشغيلية خلال الفترات القادمة.",
        },
        {
          id: "senior-day-11",
          title: "Prepare Executive Performance Insights",
          url: "https://www.afponline.org/",
          note: "يحول النتائج المالية إلى رؤى وتوصيات للإدارة التنفيذية، ويركز على أهم الانحرافات والمخاطر والفرص والقرارات المطلوبة بدل الاكتفاء بعرض الأرقام.",
        },
        {
          id: "senior-day-12",
          title: "Assess Capital Allocation Requests",
          url: "https://www.corporatefinanceinstitute.com/resources/valuation/net-present-value-npv/",
          note: "يقيم طلبات الإنفاق الرأسمالي والمشروعات الجديدة من حيث التكلفة والعائد والتدفق النقدي والمخاطر والأولويات، ويجهز تحليلًا يساعد الإدارة في ترتيب الاستثمارات.",
        },
        {
          id: "senior-day-13",
          title: "Monitor Business and Financial Risks",
          url: "https://www.corporatefinanceinstitute.com/resources/management/financial-risk/",
          note: "يراقب المخاطر التي قد تؤثر على الخطة المالية مثل انخفاض الطلب وارتفاع التكلفة والتضخم وسعر الصرف وتأخر التحصيل، ويحدث السيناريوهات بناءً عليها.",
        },
        {
          id: "senior-day-14",
          title: "Improve FP&A Reporting and Planning Processes",
          url: "https://learn.microsoft.com/en-us/power-query/",
          note: "يراجع كفاءة دورة التخطيط والتقارير، ويحدد فرص أتمتة جمع البيانات وتحسين النماذج وتوحيد التعريفات وتقليل الوقت المستغرق في الأعمال اليدوية.",
        },
        {
          id: "senior-day-15",
          title: "Validate Financial Data and Reporting Integrity",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يراجع اتساق تقارير FP&A مع Accounting وERP والمصادر التشغيلية، ويحل المشكلات المتعلقة بتعريف المؤشرات والتصنيفات وتوقيت البيانات قبل عرض النتائج.",
        },
        {
          id: "senior-day-16",
          title: "Support Strategic Business Decisions",
          url: "https://www.corporatefinanceinstitute.com/resources/management/strategic-financial-management/",
          note: "يشارك في تقييم فرص التوسع والتسعير وإطلاق المنتجات وتغيير نموذج التشغيل، ويقدم التحليل المالي الذي يوضح العائد المتوقع والتكلفة والمخاطر.",
        },
        {
          id: "senior-day-17",
          title: "Coach Junior FP&A Analysts",
          url: "https://www.afponline.org/",
          note: "يراجع النماذج والتقارير التي يعدها المحللون الأقل خبرة، ويوجههم في تحليل الانحرافات وبناء الافتراضات والتحقق من البيانات وكتابة التفسيرات المالية.",
        },
        {
          id: "senior-day-18",
          title: "Align Financial Planning with Business Strategy",
          url: "https://www.anaplan.com/blog/financial-planning-and-analysis/",
          note: "يتأكد من أن الموازنات والتوقعات ومؤشرات الأداء تعكس أولويات الشركة الاستراتيجية، ويناقش مع Finance Leadership التغيرات المطلوبة في الخطط والموارد.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted FP&A Research",
          description:
            "استخدام AI لفهم أداء السوق والقطاع ومحركات الأعمال، وبناء افتراضات مالية مدعومة بالبيانات.",
          days: [
            {
              id: "fba-analyst-research-1",
              title: "Industry and Business Performance Research",
              url: "https://www.mckinsey.com/industries",
              note: "يستخدم AI للبحث عن اتجاهات القطاع ومعدلات النمو وتغير الطلب والتكاليف والمنافسة، ثم يربط هذه المعلومات بمحركات الإيرادات والمصروفات في الشركة.",
            },
            {
              id: "fba-analyst-research-2",
              title: "Economic Assumptions Research",
              url: "https://www.imf.org/en/Publications",
              note: "يجمع مؤشرات التضخم وأسعار الفائدة والعملات والنمو الاقتصادي، ويستخدم AI لتحديد الافتراضات الاقتصادية التي قد تؤثر على الموازنة والتوقعات المالية.",
            },
            {
              id: "fba-analyst-research-3",
              title: "Business Model and Revenue Driver Research",
              url: "https://www.corporatefinanceinstitute.com/resources/management/revenue/",
              note: "يبحث عن محركات الإيرادات المناسبة لنموذج عمل الشركة، مثل عدد العملاء ومتوسط قيمة الطلب ومعدل التحويل والاحتفاظ بالعملاء والأسعار، ويحدد البيانات المطلوبة لقياس كل محرك.",
            },
            {
              id: "fba-analyst-research-4",
              title: "FP&A Benchmarking and Best Practices",
              url: "https://www.afponline.org/",
              note: "يبحث عن أفضل ممارسات التخطيط المالي وإدارة الموازنات والتوقعات ومؤشرات الأداء، ويستخدم AI لمقارنة أساليب التخطيط وتحديد فرص تحسين دورة FP&A.",
            },
            {
              id: "fba-analyst-research-5",
              title: "Cost Structure and Operational Benchmarking",
              url: "https://www.corporatefinanceinstitute.com/resources/management/cost-structure/",
              note: "يبحث عن طرق تحليل هيكل التكلفة والتمييز بين Fixed Costs وVariable Costs وSemi-variable Costs، ويقارن هيكل مصروفات الشركة بالمؤشرات المتاحة في القطاع.",
            },
            {
              id: "fba-analyst-research-6",
              title: "Planning Assumptions and Scenario Research",
              url: "https://www.wallstreetprep.com/knowledge/financial-forecasting/",
              note: "يستخدم AI لتجميع المعلومات اللازمة لبناء افتراضات الموازنة والتوقعات، مثل نمو المبيعات والتوظيف والأسعار والتكاليف والاستثمارات، مع توثيق مصدر كل افتراض.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted FP&A Analysis",
          description:
            "استخدام AI لتحليل أداء الأعمال، تفسير الانحرافات، اختبار الافتراضات، التنبؤ بالنتائج، وربط المؤشرات المالية بالتشغيلية.",
          days: [
            {
              id: "fba-analyst-analysis-1",
              title: "Financial Performance Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يستخدم AI لتحليل Revenue وGross Profit وEBITDA وOperating Expenses وNet Income، واستخراج أهم التغيرات مقارنة بالموازنة والتوقعات والفترات السابقة.",
            },
            {
              id: "fba-analyst-analysis-2",
              title: "Budget vs Actual Variance Analysis",
              url: "https://www.accountingtools.com/articles/budget-to-actual-variance-analysis",
              note: "يحلل الفروق بين Budget وActual حسب الإدارة ومركز التكلفة والبند، ويرتب الانحرافات حسب القيمة والنسبة والتأثير على النتائج، ويجهز أسئلة التحقيق مع المسؤولين.",
            },
            {
              id: "fba-analyst-analysis-3",
              title: "Rolling Forecast Analysis",
              url: "https://www.anaplan.com/blog/rolling-forecast/",
              note: "يستخدم AI لمقارنة التوقعات الحالية بالنتائج الفعلية والمدخلات الجديدة، ويحدد الافتراضات التي تحتاج تحديثًا وتأثيرها على Forecast نهاية السنة.",
            },
            {
              id: "fba-analyst-analysis-4",
              title: "Revenue Driver and Sales Performance Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/revenue/",
              note: "يربط الإيرادات بمحركاتها مثل Volume وPrice وProduct Mix وCustomer Acquisition وRetention، ويحلل أي محرك تسبب في زيادة أو انخفاض الإيرادات.",
            },
            {
              id: "fba-analyst-analysis-5",
              title: "Departmental Cost and OPEX Analysis",
              url: "https://www.accountingcoach.com/managerial-accounting/explanation",
              note: "يحلل مصروفات الإدارات مثل Marketing وHR وOperations وTechnology، ويحدد المصروفات المتكررة وغير المتكررة والبنود التي تتجاوز الحدود المعتمدة.",
            },
            {
              id: "fba-analyst-analysis-6",
              title: "Profitability and Contribution Margin Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/contribution-margin-overview/",
              note: "يستخدم AI لتحليل Gross Margin وContribution Margin وربحية المنتجات والعملاء والقنوات، ويختبر أثر تغير السعر والكمية والتكلفة على هامش المساهمة.",
            },
            {
              id: "fba-analyst-analysis-7",
              title: "Headcount and Workforce Cost Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/headcount-planning/",
              note: "يربط بيانات HR بالبيانات المالية لتحليل Headcount وPayroll وCost per Employee وVacancies، ويختبر أثر التوظيف والمغادرات والزيادات السنوية على الموازنة.",
            },
            {
              id: "fba-analyst-analysis-8",
              title: "Cash Flow and Working Capital Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
              note: "يحلل التحصيلات والمدفوعات والمخزون ورأس المال العامل، ويحدد أثر التغير في DSO وDPO وDIO على السيولة والتوقعات النقدية.",
            },
            {
              id: "fba-analyst-analysis-9",
              title: "Forecast Accuracy and Bias Analysis",
              url: "https://www.afponline.org/",
              note: "يقارن التوقعات السابقة بالنتائج الفعلية ويحسب Forecast Accuracy وForecast Bias، ويحدد الإدارات أو البنود التي تتكرر فيها أخطاء التقدير وأسبابها المحتملة.",
            },
            {
              id: "fba-analyst-analysis-10",
              title: "Scenario and Sensitivity Analysis",
              url: "https://www.wallstreetprep.com/knowledge/sensitivity-analysis/",
              note: "يختبر تأثير تغير حجم المبيعات والأسعار والتكاليف والتوظيف وسعر الصرف على الأرباح والسيولة، ويقارن Base Case وUpside Case وDownside Case.",
            },
            {
              id: "fba-analyst-analysis-11",
              title: "Business Unit and Departmental Performance Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يقارن أداء الفروع والإدارات والمنتجات ووحدات الأعمال، ويحدد مصادر النمو وتراجع الأداء، ويربط النتائج المالية بمؤشرات التشغيل الخاصة بكل وحدة.",
            },
            {
              id: "fba-analyst-analysis-12",
              title: "Financial Data Anomaly Detection",
              url: "https://www.python.org/",
              note: "يستخدم Python وAI لاكتشاف القيم الشاذة والتغيرات غير الطبيعية في الإيرادات والمصروفات والهوامش، ثم يتحقق من أسبابها بدل اعتبار كل قيمة غير معتادة خطأً تلقائيًا.",
            },
            {
              id: "fba-analyst-analysis-13",
              title: "Operating Leverage and Break-Even Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/break-even-analysis/",
              note: "يحلل العلاقة بين التكاليف الثابتة والمتغيرة وحجم المبيعات، ويحسب Break-even Point وMargin of Safety، ويختبر تأثير تغير النشاط على الربحية.",
            },
            {
              id: "fba-analyst-analysis-14",
              title: "Business Decision Impact Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/financial-analysis/",
              note: "يستخدم AI لتحليل الأثر المالي لقرارات مثل زيادة الأسعار أو إطلاق منتج أو فتح فرع أو توظيف فريق جديد، ويقارن البدائل من حيث الإيرادات والتكاليف والربحية والتدفقات النقدية.",
            },
          ],
        },

        production: {
          title: "AI-Assisted FP&A Deliverables",
          description:
            "إعداد مخرجات FP&A الفعلية التي تستخدمها الإدارة في التخطيط ومراجعة الأداء والتنبؤ واتخاذ القرارات.",
          days: [
            {
              id: "fba-analyst-production-1",
              title: "Monthly Business Performance Pack",
              url: "https://support.microsoft.com/en-us/powerpoint",
              note: "يستخدم AI لتجهيز Monthly Performance Pack الذي يضم Executive Summary وRevenue وGross Margin وEBITDA وOPEX وCash Flow وKPIs، مع إبراز أهم التغيرات والقرارات المطلوبة.",
            },
            {
              id: "fba-analyst-production-2",
              title: "Budget vs Actual Variance Report",
              url: "https://support.microsoft.com/en-us/excel",
              note: "ينشئ تقريرًا يوضح Budget وActual وVariance وVariance % لكل إدارة وبند، ويضيف تعليقات تفسيرية مدعومة بملاحظات الإدارات والمستندات.",
            },
            {
              id: "fba-analyst-production-3",
              title: "Rolling Forecast Model",
              url: "https://www.anaplan.com/",
              note: "يساعد AI في تحديث نموذج Rolling Forecast ودمج النتائج الفعلية مع توقعات الفترات المتبقية، مع فصل Actuals عن Forecasts وتوثيق التغييرات في الافتراضات.",
            },
            {
              id: "fba-analyst-production-4",
              title: "Annual Budget Planning Package",
              url: "https://www.wallstreetprep.com/knowledge/budgeting-and-forecasting/",
              note: "يجهز قوالب الموازنة وتعليمات الإدارات وافتراضات التخطيط وجداول الإيرادات والمصروفات والتوظيف والاستثمارات، مع توحيد التصنيفات ومواعيد التسليم.",
            },
            {
              id: "fba-analyst-production-5",
              title: "Departmental Budget Review Report",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يعد تقريرًا لكل إدارة يوضح الموازنة المطلوبة والموازنة المعتمدة والاستهلاك الفعلي والمتبقي والتوقع حتى نهاية السنة، ويحدد الطلبات التي تحتاج مراجعة أو موافقة.",
            },
            {
              id: "fba-analyst-production-6",
              title: "Financial Forecast Assumptions Register",
              url: "https://www.wallstreetprep.com/knowledge/financial-modeling/",
              note: "ينشئ سجلًا للافتراضات يشمل اسم الافتراض وقيمته ومصدره والفترة والمسؤول وتاريخ آخر تحديث، حتى يمكن تتبع أسباب تغير التوقعات ومراجعتها.",
            },
            {
              id: "fba-analyst-production-7",
              title: "Scenario Planning and Business Impact Report",
              url: "https://www.corporatefinanceinstitute.com/resources/financial-modeling/scenario-analysis/",
              note: "يجهز تقرير السيناريوهات الذي يقارن النتائج المتوقعة في الظروف المختلفة، ويعرض تأثير كل سيناريو على Revenue وEBITDA وCash Flow وHeadcount والاحتياجات التمويلية.",
            },
            {
              id: "fba-analyst-production-8",
              title: "Departmental KPI Scorecards",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "ينشئ Scorecard لكل إدارة يضم المؤشرات المالية والتشغيلية والهدف والنتيجة الفعلية والانحراف والاتجاه والمسؤول عن الإجراء التصحيحي.",
            },
            {
              id: "fba-analyst-production-9",
              title: "Headcount and Payroll Forecast Report",
              url: "https://www.corporatefinanceinstitute.com/resources/management/headcount-planning/",
              note: "يجهز تقريرًا يربط خطة التوظيف وتغير عدد الموظفين والرواتب والمكافآت بالتكلفة المتوقعة لكل إدارة، ويعرض أثر التغيرات على الموازنة.",
            },
            {
              id: "fba-analyst-production-10",
              title: "Business Case and Investment Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/valuation/net-present-value-npv/",
              note: "يجهز Business Case للمشروعات والقرارات الجديدة، ويعرض التكلفة والعائد المتوقع والتدفقات النقدية والسيناريوهات والمخاطر ومدى توافق الاستثمار مع أهداف الشركة.",
            },
            {
              id: "fba-analyst-production-11",
              title: "Executive Decision Memo",
              url: "https://www.afponline.org/",
              note: "يحول نتائج التحليل إلى مذكرة تنفيذية تتضمن القرار المطروح والخيارات المتاحة والأثر المالي والمخاطر والتوصية والأدلة المطلوبة لدعم القرار.",
            },
            {
              id: "fba-analyst-production-12",
              title: "FP&A Process and Performance Documentation",
              url: "https://www.atlassian.com/",
              note: "يوثق دورة الموازنة والتوقعات والتقارير، والمسؤوليات والمواعيد ومصادر البيانات وتعريفات المؤشرات، بحيث يستطيع الفريق تكرار العملية ومراجعة جودتها.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted FP&A Workflow Automation",
          description:
            "أتمتة دورة التخطيط المالي ومتابعة الموازنات والتوقعات والتقارير، وتقليل الأعمال اليدوية المتكررة.",
          days: [
            {
              id: "fba-analyst-automation-1",
              title: "Automated Departmental Data Collection",
              url: "https://n8n.io/",
              note: "يبني Workflow يطلب مدخلات الموازنة والتوقعات من الإدارات، ويتابع الملفات الناقصة والمتأخرة، ويسجل تاريخ الاستلام والمسؤول وحالة المراجعة.",
            },
            {
              id: "fba-analyst-automation-2",
              title: "Automated Financial Data Consolidation",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "يستخدم Power Query لتجميع ملفات الإدارات وتوحيد أسماء البنود ومراكز التكلفة والفترات، ويصدر تقريرًا بالأخطاء والبيانات التي لم يتم تحميلها.",
            },
            {
              id: "fba-analyst-automation-3",
              title: "Budget Threshold and Variance Alerts",
              url: "https://n8n.io/",
              note: "ينشئ تنبيهات عند تجاوز مصروفات الإدارة أو مركز التكلفة حدًا محددًا، مع توضيح Budget وActual وRemaining Budget وقيمة التجاوز.",
            },
            {
              id: "fba-analyst-automation-4",
              title: "Automated Rolling Forecast Updates",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يربط تحديث البيانات الفعلية بعملية إعداد التوقعات، ويبدأ مهام تحديث الافتراضات عند وصول نتائج جديدة، مع الاحتفاظ بنسخ سابقة للمقارنة.",
            },
            {
              id: "fba-analyst-automation-5",
              title: "Automated Monthly Reporting",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحدث تقارير الأداء الشهرية عند اكتمال مصادر البيانات، ويجهز ملخصًا بالانحرافات والمؤشرات، مع اشتراط اعتماد المحلل قبل إرسال التقرير للإدارة.",
            },
            {
              id: "fba-analyst-automation-6",
              title: "Headcount and Payroll Change Alerts",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يربط تحديثات Headcount المعتمدة من HR بتوقعات تكاليف الموظفين، ويرسل تنبيهًا عند وجود تعيين أو مغادرة أو تغيير راتب يؤثر على الموازنة.",
            },
            {
              id: "fba-analyst-automation-7",
              title: "Forecast Accuracy Monitoring",
              url: "https://n8n.io/",
              note: "يقارن Forecast السابق بالنتائج الفعلية بعد إغلاق الفترة، ويحسب أخطاء التوقعات والانحياز المتكرر، ثم ينشئ تقريرًا بالمؤشرات التي تحتاج تحسينًا.",
            },
            {
              id: "fba-analyst-automation-8",
              title: "Automated KPI Monitoring",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يراقب مؤشرات الأداء المالية والتشغيلية ويرسل تنبيهات عند خروجها عن الحدود المستهدفة، مع رابط للتقرير الذي يوضح تفاصيل المؤشر.",
            },
            {
              id: "fba-analyst-automation-9",
              title: "Budget Approval Workflow",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "ينظم دورة مراجعة واعتماد طلبات الموازنة، ويرسل الطلب للمسؤول المناسب حسب الإدارة والقيمة والصلاحية، ويحفظ سجل القرارات والتعديلات.",
            },
            {
              id: "fba-analyst-automation-10",
              title: "FP&A Task and Deadline Management",
              url: "https://n8n.io/",
              note: "يؤتمت متابعة مواعيد الموازنة والتوقعات والإغلاق الشهري واجتماعات الأداء، ويرسل تذكيرات ويصعد المهام المتأخرة حسب قواعد الفريق.",
            },
            {
              id: "fba-analyst-automation-11",
              title: "Automated Management Report Distribution",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يوزع التقارير المعتمدة على المديرين وأصحاب الصلاحية وفق قوائم وصول محددة، مع تسجيل تاريخ الإصدار والمستلمين ورقم نسخة التقرير.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered FP&A Applications",
          description:
            "بناء تطبيقات داخلية تحول عمليات التخطيط والتحليل المالي إلى أدوات عملية قابلة للاستخدام من فريق Finance والإدارات المختلفة.",
          days: [
            {
              id: "fba-analyst-app-1",
              title: "FP&A Command Center",
              url: "https://lovable.dev/",
              note: "يبني تطبيقًا مركزيًا يعرض الأداء المالي والموازنة والتوقعات والانحرافات والمهام المفتوحة، بحيث يستطيع المحلل متابعة دورة FP&A من شاشة واحدة.",
            },
            {
              id: "fba-analyst-app-2",
              title: "Departmental Budget Submission Portal",
              url: "https://lovable.dev/",
              note: "ينشئ بوابة تدخل منها الإدارات طلبات الموازنة والافتراضات والتبريرات والمرفقات، مع صلاحيات مختلفة وحالات Draft وSubmitted وUnder Review وApproved.",
            },
            {
              id: "fba-analyst-app-3",
              title: "Budget vs Actual Analyzer",
              url: "https://bolt.new/",
              note: "يبني أداة ترفع Budget وActual وتعرض الانحرافات حسب الإدارة والبند والفترة، مع إمكانية إضافة تعليق وسبب الانحراف والمسؤول عن الإجراء.",
            },
            {
              id: "fba-analyst-app-4",
              title: "Rolling Forecast Simulator",
              url: "https://lovable.dev/",
              note: "ينشئ أداة لتحديث الافتراضات ومشاهدة تأثيرها على النتائج المتوقعة حتى نهاية السنة، مع حفظ كل Forecast Version ومقارنته بالنسخ السابقة.",
            },
            {
              id: "fba-analyst-app-5",
              title: "Scenario Planning Simulator",
              url: "https://bolt.new/",
              note: "يبني أداة لتجربة سيناريوهات مختلفة لتغير الإيرادات والأسعار والتكاليف والتوظيف، ويعرض تأثير كل سيناريو على EBITDA وNet Income وCash Flow.",
            },
            {
              id: "fba-analyst-app-6",
              title: "Departmental Performance Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "ينشئ لوحة تعرض أداء كل إدارة ومركز تكلفة ومؤشرات الأداء المستهدفة والفعلية، مع إمكانية الانتقال من المؤشر الإجمالي إلى تفاصيله.",
            },
            {
              id: "fba-analyst-app-7",
              title: "Headcount and Workforce Planning App",
              url: "https://lovable.dev/",
              note: "يبني تطبيقًا لمتابعة عدد الموظفين الحالي والمخطط والشواغر والتعيينات والمغادرات، وحساب التكلفة المتوقعة وربطها بالموازنة.",
            },
            {
              id: "fba-analyst-app-8",
              title: "OPEX Budget Tracker",
              url: "https://bolt.new/",
              note: "ينشئ أداة لمتابعة المصروفات التشغيلية لكل إدارة، وتوضيح الموازنة المعتمدة والمصروف الفعلي والمتبقي والتوقع حتى نهاية الفترة.",
            },
            {
              id: "fba-analyst-app-9",
              title: "Forecast Accuracy Tracker",
              url: "https://lovable.dev/",
              note: "يبني أداة تقارن التوقعات بالنتائج الفعلية لكل دورة، وتحسب Forecast Accuracy وForecast Bias، وتحدد الإدارات والبنود التي تحتاج تحسينًا.",
            },
            {
              id: "fba-analyst-app-10",
              title: "Management Reporting Generator",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا يستقبل المؤشرات والجداول المعتمدة ويحولها إلى Management Report وعرض تنفيذي، مع إمكانية مراجعة التعليقات والاعتماد قبل التصدير.",
            },
            {
              id: "fba-analyst-app-11",
              title: "Business Case Evaluation Tool",
              url: "https://lovable.dev/",
              note: "يبني أداة لتقييم طلبات التوظيف والاستثمار والتوسع وإطلاق المنتجات، ومقارنة التكلفة والعائد والسيناريوهات والأثر المالي المتوقع.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "FP&A Analyst AI Copilot",
          description:
            "مساعد ذكي يعمل مع محلل FP&A على متابعة أداء الشركة والموازنات والتوقعات والانحرافات. يجمع المعلومات من المصادر المصرح بها، ويشرح النتائج ويجهز التقارير، لكنه لا يعتمد التوقعات أو الموازنات بنفسه.",
          days: [
            {
              id: "fba-analyst-agent-single-1",
              title: "Daily Business Performance Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يسأل المحلل: ما أهم التغيرات في أداء الشركة؟ فيجمع KPIs من التقارير المتاحة ويعرض Actual مقابل Budget وForecast، ويرتب أهم الموضوعات التي تحتاج متابعة.",
            },
            {
              id: "fba-analyst-agent-single-2",
              title: "Budget Variance Investigation Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "عند ظهور تجاوز في موازنة إدارة، يجمع تفاصيل البند والانحراف والفترة، ويراجع التعليقات السابقة ويجهز أسئلة للمسؤول لتحديد السبب.",
            },
            {
              id: "fba-analyst-agent-single-3",
              title: "Rolling Forecast Assistant",
              url: "https://www.anaplan.com/",
              note: "يتابع التغيرات في النتائج الفعلية والمدخلات التشغيلية، ويحدد الافتراضات التي تحتاج تحديثًا ويجهز مقارنة بين Forecast الحالي والسابق.",
            },
            {
              id: "fba-analyst-agent-single-4",
              title: "Departmental Business Partner Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يساعد المحلل قبل اجتماعات الإدارات من خلال تجهيز ملخص الأداء والموازنة والانحرافات والأسئلة المالية التي يجب مناقشتها مع مدير الإدارة.",
            },
            {
              id: "fba-analyst-agent-single-5",
              title: "Executive Reporting Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يجهز مسودة Executive Summary توضح الأداء المالي والتشغيلي والمخاطر والفرص والقرارات المطلوبة، ويربط كل نتيجة بمصدرها.",
            },
            {
              id: "fba-analyst-agent-single-6",
              title: "Budget Planning and Assumptions Assistant",
              url: "https://www.perplexity.ai/",
              note: "يساعد في البحث عن معلومات السوق والافتراضات الاقتصادية ومحركات التكلفة والإيرادات، ويقترح مدخلات تحتاج إلى اختبار قبل إدخالها في الموازنة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent FP&A System",
          description:
            "فريق من الوكلاء المتخصصين يغطي دورة التخطيط المالي بالكامل، من تجميع البيانات وتحليل الأداء إلى التوقعات والتقارير ودعم القرارات.",
          agents: {
            financialDataAgent: {
              title: "Financial Data Agent",
              description:
                "مسؤول عن جمع البيانات المالية والتشغيلية والتحقق من جودتها وتوحيدها.",
              days: [
                {
                  id: "fba-analyst-agent-data-1",
                  title: "Collect and Validate Financial and Operational Data",
                  url: "https://learn.microsoft.com/en-us/power-query/",
                  note: "يجمع بيانات Accounting وSales وOperations وHR وMarketing، ويوحد الفترات والتصنيفات والعملات ومراكز التكلفة، ويصدر تقريرًا بالنواقص والتكرارات ومشكلات الجودة.",
                },
              ],
            },

            financialPerformanceAgent: {
              title: "Financial Performance Agent",
              description:
                "يحلل الأداء المالي العام ويحدد أهم التغيرات مقارنة بالموازنة والتوقعات والفترات السابقة.",
              days: [
                {
                  id: "fba-analyst-agent-performance-1",
                  title: "Analyze Overall Financial Performance",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يتابع Revenue وGross Profit وEBITDA وOPEX وNet Income وCash Flow، ويحدد أهم التحركات المالية التي تحتاج تفسيرًا أو قرارًا.",
                },
              ],
            },

            budgetingAgent: {
              title: "Budgeting Agent",
              description:
                "متخصص في تنظيم الموازنة السنوية وتجميع ومراجعة طلبات الإدارات.",
              days: [
                {
                  id: "fba-analyst-agent-budget-1",
                  title: "Coordinate Annual Budget Preparation",
                  url: "https://www.wallstreetprep.com/knowledge/budgeting-and-forecasting/",
                  note: "يتابع مدخلات الإدارات ويجمع طلبات الإيرادات والمصروفات والتوظيف والاستثمارات، ويراجع اكتمالها واتساقها مع إرشادات الموازنة.",
                },
              ],
            },

            forecastAgent: {
              title: "Rolling Forecast Agent",
              description:
                "مسؤول عن تحديث التوقعات المالية ودمج النتائج الفعلية مع الافتراضات الجديدة.",
              days: [
                {
                  id: "fba-analyst-agent-forecast-1",
                  title: "Update Rolling Financial Forecasts",
                  url: "https://www.anaplan.com/",
                  note: "يحدث التوقعات وفق البيانات الفعلية والمدخلات التشغيلية الجديدة، ويقارن Forecast Versions ويوضح أثر التغيرات في الافتراضات على النتائج المستقبلية.",
                },
              ],
            },

            varianceAgent: {
              title: "Budget Variance Analysis Agent",
              description:
                "يحلل الانحرافات المالية والتشغيلية ويحدد أسبابها المحتملة وأولويات التحقيق.",
              days: [
                {
                  id: "fba-analyst-agent-variance-1",
                  title: "Investigate Budget and Forecast Variances",
                  url: "https://www.accountingtools.com/articles/variance-analysis",
                  note: "يرتب الانحرافات حسب القيمة والنسبة والتأثير، ويفصل بين Price Variance وVolume Variance وTiming Variance وغيرها حسب طبيعة النشاط، ويجهز أسئلة التحقيق.",
                },
              ],
            },

            revenueAgent: {
              title: "Revenue Planning Agent",
              description:
                "متخصص في تحليل الإيرادات ومحركات النمو والتوقعات البيعية.",
              days: [
                {
                  id: "fba-analyst-agent-revenue-1",
                  title: "Analyze Revenue Drivers and Sales Forecast",
                  url: "https://www.corporatefinanceinstitute.com/resources/management/revenue/",
                  note: "يربط توقعات الإيرادات بحجم المبيعات والأسعار ومزيج المنتجات والعملاء ومعدلات الاحتفاظ، ويحدد الافتراضات التي تحتاج تأكيدًا من فريق Sales.",
                },
              ],
            },

            costAgent: {
              title: "Cost and OPEX Agent",
              description:
                "يحلل هيكل التكلفة والمصروفات التشغيلية ويحدد فرص التحكم في الإنفاق.",
              days: [
                {
                  id: "fba-analyst-agent-cost-1",
                  title: "Analyze Operating Expenses and Cost Drivers",
                  url: "https://www.accountingcoach.com/managerial-accounting/explanation",
                  note: "يحلل المصروفات حسب الإدارة والبند ومركز التكلفة، ويميز بين التكاليف الثابتة والمتغيرة والمتكررة وغير المتكررة، ويحدد فرص تحسين الإنفاق.",
                },
              ],
            },

            profitabilityAgent: {
              title: "Profitability Agent",
              description:
                "مسؤول عن تحليل الربحية والهوامش حسب المنتجات والعملاء والقنوات ووحدات الأعمال.",
              days: [
                {
                  id: "fba-analyst-agent-profitability-1",
                  title:
                    "Analyze Contribution Margin and Business Profitability",
                  url: "https://www.corporatefinanceinstitute.com/resources/management/contribution-margin-overview/",
                  note: "يحسب Contribution Margin وGross Margin ويحلل ربحية كل منتج أو قناة أو وحدة أعمال، ويحدد مصادر تراجع الهامش والفرص المتاحة لتحسينه.",
                },
              ],
            },

            headcountAgent: {
              title: "Headcount and Workforce Planning Agent",
              description:
                "يتابع تخطيط القوى العاملة وتكلفة الرواتب بالتنسيق مع HR.",
              days: [
                {
                  id: "fba-analyst-agent-headcount-1",
                  title: "Analyze Workforce Plan and Payroll Costs",
                  url: "https://www.corporatefinanceinstitute.com/resources/management/headcount-planning/",
                  note: "يراجع Headcount الحالي والمخطط والوظائف الشاغرة والتعيينات والمغادرات والرواتب، ويحسب أثرها على تكاليف الموظفين والموازنة المستقبلية.",
                },
              ],
            },

            cashFlowAgent: {
              title: "Cash Flow and Working Capital Agent",
              description:
                "يراقب السيولة ورأس المال العامل ويحلل احتياجات النقدية المستقبلية.",
              days: [
                {
                  id: "fba-analyst-agent-cashflow-1",
                  title: "Monitor Cash Flow and Working Capital",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
                  note: "يتابع التدفقات النقدية والتحصيلات والمدفوعات والمخزون، ويحدد التغيرات التي قد تؤثر على السيولة واحتياجات التمويل.",
                },
              ],
            },

            scenarioAgent: {
              title: "Scenario Planning Agent",
              description:
                "يختبر السيناريوهات والافتراضات ويقيس تأثيرها على النتائج المالية.",
              days: [
                {
                  id: "fba-analyst-agent-scenario-1",
                  title: "Build Business Scenarios and Sensitivity Analysis",
                  url: "https://www.wallstreetprep.com/knowledge/sensitivity-analysis/",
                  note: "يبني سيناريوهات مختلفة لتغير الطلب والأسعار والتكاليف والتوظيف والعملات، ويقارن أثرها على الإيرادات والربحية والسيولة والنتائج المتوقعة.",
                },
              ],
            },

            businessPartnerAgent: {
              title: "Finance Business Partner Agent",
              description:
                "يساعد في ربط التحليل المالي بالقرارات التشغيلية لكل إدارة.",
              days: [
                {
                  id: "fba-analyst-agent-business-partner-1",
                  title: "Prepare Departmental Business Reviews",
                  url: "https://www.afponline.org/",
                  note: "يجهز لكل مدير إدارة ملخص الأداء والموازنة والانحرافات والتوقعات والأسئلة المالية، ويقترح الموضوعات التي يجب مناقشتها في Business Review Meeting.",
                },
              ],
            },

            investmentAgent: {
              title: "Capital Allocation and Investment Agent",
              description:
                "يحلل طلبات الاستثمار والإنفاق الرأسمالي والأثر المالي للقرارات الجديدة.",
              days: [
                {
                  id: "fba-analyst-agent-investment-1",
                  title: "Evaluate Capital Expenditure and Investment Requests",
                  url: "https://www.corporatefinanceinstitute.com/resources/valuation/net-present-value-npv/",
                  note: "يحلل Capital Expenditure وNPV وIRR وفترة الاسترداد والسيناريوهات والمخاطر، ويجهز مقارنة تساعد الإدارة في ترتيب أولويات الاستثمارات.",
                },
              ],
            },

            kpiAgent: {
              title: "Financial and Operational KPI Agent",
              description:
                "يراقب مؤشرات الأداء المالية والتشغيلية ويكشف التغيرات التي تحتاج تدخلًا.",
              days: [
                {
                  id: "fba-analyst-agent-kpi-1",
                  title: "Monitor Financial and Operational KPIs",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يتابع KPIs لكل إدارة، ويقارن Actual وTarget وPrior Period، ويحدد المؤشرات المتراجعة والعلاقات المحتملة بينها وبين النتائج المالية.",
                },
              ],
            },

            reportingAgent: {
              title: "Management Reporting Agent",
              description:
                "يجمع مخرجات التحليل ويجهز تقارير الإدارة والعروض التنفيذية.",
              days: [
                {
                  id: "fba-analyst-agent-reporting-1",
                  title: "Generate Monthly Management Reporting Pack",
                  url: "https://support.microsoft.com/en-us/powerpoint",
                  note: "يجمع نتائج Performance وBudget وForecast وVariance وKPI Agents، ويحولها إلى تقرير موحد يتضمن Executive Summary وKey Insights وRisks وActions.",
                },
              ],
            },

            orchestratorAgent: {
              title: "FP&A Orchestrator Agent",
              description:
                "ينظم عمل الوكلاء ويتابع تسلسل المهام ويجمع النتائج ويكشف التعارضات قبل تسليم التقرير النهائي.",
              days: [
                {
                  id: "fba-analyst-agent-orchestrator-1",
                  title: "Coordinate End-to-End FP&A Cycle",
                  url: "https://n8n.io/",
                  note: "يستقبل طلب التحليل أو دورة التخطيط، ويحدد البيانات المطلوبة ويوزع المهام على الوكلاء، ثم يجمع النتائج ويتحقق من اكتمالها وتوافقها ويجهز مسودة موحدة للمحلل المسؤول.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Financial Analyst
     * ----------------------------------------------------- */

    skills: [
      "Financial Planning & Analysis (FP&A)",
      "Financial Planning",
      "Financial Analysis",
      "Corporate Finance",
      "Financial Performance Analysis",
      "Financial Reporting",
      "Management Reporting",
      "Financial Modeling",
      "Three-Statement Financial Modeling",
      "Driver-Based Financial Modeling",
      "Integrated Financial Modeling",
      "Financial Forecasting",
      "Rolling Forecasting",
      "Annual Budgeting",
      "Operating Budgeting",
      "Zero-Based Budgeting",
      "Budget Development",
      "Budget Management",
      "Budget Consolidation",
      "Budget vs Actual Analysis",
      "Variance Analysis",
      "Favorable and Unfavorable Variance Analysis",
      "Price-Volume-Mix Analysis",
      "Revenue Forecasting",
      "Revenue Modeling",
      "Revenue Growth Analysis",
      "Sales Forecasting",
      "Operating Expense Forecasting",
      "Cost Forecasting",
      "Headcount Planning",
      "Workforce Cost Forecasting",
      "Payroll Forecasting",
      "Departmental Budgeting",
      "Cost Center Analysis",
      "Cost Management",
      "Cost Allocation",
      "Cost Behavior Analysis",
      "Fixed and Variable Cost Analysis",
      "Cost Driver Analysis",
      "Profitability Analysis",
      "Product Profitability Analysis",
      "Customer Profitability Analysis",
      "Business Unit Profitability",
      "Gross Margin Analysis",
      "Contribution Margin Analysis",
      "EBITDA Analysis",
      "Operating Income Analysis",
      "Financial Statement Analysis",
      "Income Statement Analysis",
      "Balance Sheet Analysis",
      "Cash Flow Statement Analysis",
      "Cash Flow Forecasting",
      "Working Capital Analysis",
      "Cash Management",
      "Liquidity Analysis",
      "Accounts Receivable Analysis",
      "Accounts Payable Analysis",
      "Inventory Analysis",
      "Capital Expenditure Planning",
      "CapEx Budgeting",
      "Investment Appraisal",
      "Capital Allocation Analysis",
      "NPV Analysis",
      "IRR Analysis",
      "Payback Period Analysis",
      "Break-Even Analysis",
      "Scenario Analysis",
      "Sensitivity Analysis",
      "What-If Analysis",
      "Financial Risk Analysis",
      "Business Performance Analysis",
      "Operational Performance Analysis",
      "Business Driver Analysis",
      "Financial KPI Development",
      "KPI Monitoring",
      "Financial Dashboard Development",
      "Forecast Accuracy Analysis",
      "Long-Range Financial Planning",
      "Strategic Financial Planning",
      "Business Planning",
      "Financial Business Partnering",
      "Finance Business Partnering",
      "Cross-Functional Collaboration",
      "Stakeholder Management",
      "Departmental Performance Reviews",
      "Executive Reporting",
      "Executive Presentation Skills",
      "Financial Storytelling",
      "Business Recommendations",
      "Decision Support Analysis",
      "Financial Data Analysis",
      "Financial Data Validation",
      "Financial Data Reconciliation",
      "Data Cleaning",
      "Data Consolidation",
      "Financial Reporting Automation",
      "Management Accounting",
      "Accounting Fundamentals",
      "Financial Statement Interpretation",
      "IFRS Awareness",
      "Excel Financial Modeling",
      "Advanced Microsoft Excel",
      "Excel Formulas and Functions",
      "PivotTables",
      "Power Query",
      "Power Pivot",
      "DAX",
      "Microsoft Power BI",
      "Tableau",
      "Looker Studio",
      "Google Sheets",
      "SQL",
      "SQL Server",
      "PostgreSQL",
      "Python",
      "Pandas",
      "NumPy",
      "JupyterLab",
      "Statistical Analysis",
      "Time Series Analysis",
      "ERP Systems",
      "SAP S/4HANA Finance",
      "Oracle NetSuite",
      "Oracle Cloud EPM",
      "Microsoft Dynamics 365 Finance",
      "Anaplan",
      "Workday Adaptive Planning",
      "Pigment",
      "Mosaic",
      "Causal",
      "Jirav",
      "Financial Planning Systems",
      "Enterprise Performance Management (EPM)",
      "Data Visualization",
      "Financial Model Auditing",
      "Financial Assumption Documentation",
      "Analytical Thinking",
      "Critical Thinking",
      "Commercial Acumen",
      "Business Acumen",
      "Attention to Detail",
      "Problem Solving",
      "Communication Skills",
      "Presentation Skills",
      "Time Management",
      "Prioritization",
      "Professional Judgment",
      "Accuracy and Data Integrity",
      "Confidentiality",
      "Adaptability",
      "Continuous Improvement",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Financial Analyst باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المحاسبة والمالية / التخطيط والتحليل المالي",
      level: "التخصص المهني",
      title: "FP&A Analyst",
      arabicTitle: "محلل التخطيط والتحليل المالي",
      intro:
        "يحلل الأداء المالي للشركة، ويشارك في إعداد الموازنات والتوقعات والنماذج المالية، ويحول البيانات إلى رؤى تساعد الإدارة على التخطيط واتخاذ القرارات.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "عن التخصص",
      roleSummaryText:
        "محلل FP&A مسؤول عن ربط الأداء المالي بالخطط التشغيلية وأهداف الشركة. يتابع الإيرادات والمصروفات والربحية والتدفقات النقدية، ويشارك في إعداد الموازنة السنوية والتوقعات المتجددة، ويحلل الفروقات بين النتائج الفعلية والمخططة. لا يكتفي بعرض الأرقام، بل يبحث عن أسباب التغيرات ويشرح تأثيرها المتوقع ويقدم تحليلات تساعد الإدارات على اتخاذ قرارات أفضل.",

      focus: "مجالات التركيز",
      focusItems: [
        "إعداد الموازنات السنوية والتوقعات المالية المتجددة.",
        "تحليل الانحرافات بين النتائج الفعلية والموازنة والتوقعات.",
        "بناء النماذج المالية وتحليل السيناريوهات والحساسية.",
        "تحليل الإيرادات والتكاليف والهوامش والربحية.",
        "متابعة التدفقات النقدية ورأس المال العامل.",
        "إعداد التقارير المالية ولوحات مؤشرات الأداء.",
        "التعاون مع الإدارات لتحويل الخطط التشغيلية إلى أرقام مالية.",
        "تقديم رؤى وتوصيات مالية تدعم القرارات الإدارية.",
      ],

      organize: "الفرق بين التخصصات القريبة",
      organizeText:
        "FP&A Analyst يركز على التخطيط المالي المستقبلي، والموازنات، والتوقعات، وتحليل الأداء والانحرافات لدعم قرارات الأعمال. Financial Analyst مسمى أوسع قد يشمل تحليل الشركات والاستثمارات والبيانات المالية. Financial Accountant يركز على تسجيل المعاملات والتسويات والقوائم المالية وفق المعايير المحاسبية. Financial Controller يهتم بالرقابة المالية ودقة التقارير والضوابط والإقفال والامتثال. Finance Manager يقود نطاقًا أوسع من الوظائف المالية والميزانيات والتمويل وإدارة الفريق. وقد تتداخل المسؤوليات حسب حجم الشركة وهيكلها.",

      sourceTitle: "مصادر التعلم والتطوير",
      sourceHelp:
        "قنوات ومجتمعات ومراجع تساعدك على فهم التخطيط والتحليل المالي وتطبيقاته في الشركات.",
      emptySource: "لا توجد مصادر متاحة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة FP&A Analyst",
      dayIntro:
        "تختلف طبيعة اليوم حسب دورة الموازنة والتقارير واحتياجات الإدارة. يتراوح العمل بين تحليل النتائج وتحديث التوقعات ومناقشة الافتراضات مع الإدارات.",

      junior: "Junior FP&A Analyst",
      senior: "Senior FP&A Analyst",
      noDaysJunior: "لا توجد مهام يومية متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام يومية متاحة لهذا المستوى حاليًا.",
      dayNumber: "المهمة",

      profileNote:
        "يتطلب التخصص فهمًا جيدًا للمحاسبة والتمويل، وإتقانًا عمليًا لـ Excel والنمذجة المالية وتحليل البيانات. تزداد أهمية Power BI وSQL وأنظمة التخطيط المالي المؤسسية مع تعقيد الشركة وحجم بياناتها. لا يشترط استخدام جميع الأدوات المذكورة في كل وظيفة؛ فالمتطلبات تختلف حسب القطاع وحجم المؤسسة.",

      tabList: "أقسام ملف التخصص",
      savingNote: "يتم عرض بيانات التخصص ومهاراته ومصادره المهنية.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Accounting & Finance / Financial Planning & Analysis",
      level: "Professional Role",
      title: "FP&A Analyst",
      arabicTitle: "Financial Planning & Analysis Analyst",
      intro:
        "Analyzes financial performance, supports budgeting and forecasting, builds financial models, and translates business data into insights that help management plan and make informed decisions.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "An FP&A Analyst connects financial performance with business plans and organizational objectives. The role monitors revenue, expenses, profitability, and cash flow; supports annual budgeting and rolling forecasts; and analyzes differences between actual results and financial plans. Beyond reporting numbers, the analyst investigates performance drivers, explains financial implications, and provides insights that help business teams make better decisions.",

      focus: "Core Focus Areas",
      focusItems: [
        "Annual budgeting and rolling financial forecasts.",
        "Actual vs Budget and Actual vs Forecast variance analysis.",
        "Financial modeling, scenario planning, and sensitivity analysis.",
        "Revenue, cost, margin, and profitability analysis.",
        "Cash flow and working capital monitoring.",
        "Financial reporting and KPI dashboard development.",
        "Partnering with departments to translate operating plans into financial projections.",
        "Providing financial insights and recommendations for management decisions.",
      ],

      organize: "Related Role Distinctions",
      organizeText:
        "An FP&A Analyst focuses on forward-looking financial planning, budgeting, forecasting, and performance analysis to support business decisions. Financial Analyst is a broader title that may cover company analysis, investments, and financial data. Financial Accountant focuses on recording transactions, reconciliations, and preparing financial statements under accounting standards. Financial Controller focuses on financial control, reporting accuracy, internal controls, closing, and compliance. Finance Manager oversees a broader range of finance activities, budgets, funding, and team management. Responsibilities may overlap depending on company size and structure.",

      sourceTitle: "Learning and Development Sources",
      sourceHelp:
        "Channels, communities, and references for understanding financial planning and analysis and applying it in business environments.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Life of an FP&A Analyst",
      dayIntro:
        "Daily responsibilities vary depending on budgeting cycles, reporting deadlines, and management needs. Work typically combines performance analysis, forecast updates, and discussions with business departments.",

      junior: "Junior FP&A Analyst",
      senior: "Senior FP&A Analyst",
      noDaysJunior: "No daily tasks are currently available for this level.",
      noDaysSenior: "No daily tasks are currently available for this level.",
      dayNumber: "Task",

      profileNote:
        "The role requires a solid understanding of accounting and finance, along with practical Excel, financial modeling, and data analysis skills. Power BI, SQL, and enterprise planning systems become increasingly valuable as business complexity and data volumes grow. Not every position requires all listed tools; requirements vary by industry and organization size.",

      tabList: "Role Profile Sections",
      savingNote:
        "Displaying the role's professional profile, skills, and learning resources.",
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
      "[FP&A Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "07-fpa-analyst",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[FP&A Analyst] Failed to register profile.");
    return;
  }

  console.info("[FP&A Analyst] Profile registered successfully.");
})();
