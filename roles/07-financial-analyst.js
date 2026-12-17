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
          title: "Accounting Stuff",
          url: "https://www.youtube.com/@AccountingStuff",
          note: "شرح المفاهيم المحاسبية والقيود والتقارير المالية بطريقة عملية، مناسب لتطوير أساس قوي ومراجعة المفاهيم مع الفريق.",
        },
        {
          id: "youtube-2",
          title: "Edspira",
          url: "https://www.youtube.com/@Edspira",
          note: "شرح المحاسبة المالية والإدارية والتكاليف والتحليل المالي، مع أمثلة تساعد Accounting Manager في مراجعة المعالجات والنتائج.",
        },
        {
          id: "youtube-3",
          title: "Farhat Lectures",
          url: "https://www.youtube.com/@FarhatLectures",
          note: "محتوى متقدم في المحاسبة المالية والمراجعة والمعايير المحاسبية، مفيد لفهم المسائل المعقدة ومراجعة القوائم المالية.",
        },
        {
          id: "youtube-4",
          title: "ACCA",
          url: "https://www.youtube.com/@ACCAOfficial",
          note: "محتوى مهني عن التقارير المالية والحوكمة والأخلاقيات والإدارة المالية والتطوير المهني للمحاسبين.",
        },
        {
          id: "youtube-5",
          title: "IFRS Foundation",
          url: "https://www.youtube.com/@IFRSFoundation",
          note: "مصدر لفهم المعايير الدولية للتقارير المالية والتحديثات والمناقشات المتعلقة بتطبيق IFRS.",
        },
        {
          id: "youtube-6",
          title: "AICPA & CIMA",
          url: "https://www.youtube.com/@AICPACIMA",
          note: "محتوى عن الإدارة المالية والمحاسبة الإدارية والقيادة واتخاذ القرارات وتحسين أداء وظيفة Finance.",
        },
        {
          id: "youtube-7",
          title: "The Finance Storyteller",
          url: "https://www.youtube.com/@TheFinanceStoryteller",
          note: "شرح التحليل المالي ومؤشرات الأداء والتخطيط والميزانيات وإعداد التقارير التي تساعد الإدارة على اتخاذ القرارات.",
        },
        {
          id: "youtube-8",
          title: "SAP",
          url: "https://www.youtube.com/@SAP",
          note: "محتوى عن أنظمة ERP والعمليات المالية والأتمتة وإدارة البيانات والرقابة داخل المؤسسات.",
        },
        {
          id: "youtube-9",
          title: "Microsoft Mechanics",
          url: "https://www.youtube.com/@MicrosoftMechanics",
          note: "شرح تقنيات Microsoft وبيئة العمل الرقمية والتكاملات التي يمكن الاستفادة منها في تحسين التقارير والعمليات المالية.",
        },
        {
          id: "youtube-10",
          title: "Corporate Finance Institute",
          url: "https://www.youtube.com/@corporatefinanceinstitute",
          note: "محتوى في Financial Analysis وBudgeting وFinancial Modeling وManagement Reporting وتقييم الأداء المالي.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "ACCA",
          url: "https://www.facebook.com/ACCA.Official",
          note: "متابعة الأخبار المهنية والموارد التعليمية والتحديثات المتعلقة بالمحاسبة والمالية.",
        },
        {
          id: "facebook-2",
          title: "IFRS Foundation",
          url: "https://www.facebook.com/IFRSFoundation",
          note: "متابعة أخبار المعايير الدولية والتحديثات والإصدارات المهنية.",
        },
        {
          id: "facebook-3",
          title: "AICPA & CIMA",
          url: "https://www.facebook.com/AICPACIMA",
          note: "محتوى مهني عن المحاسبة والإدارة المالية والحوكمة والقيادة.",
        },
        {
          id: "facebook-4",
          title: "Microsoft Excel",
          url: "https://www.facebook.com/MicrosoftExcel",
          note: "متابعة إمكانات Excel وتحديثاته واستخداماته في التحليل والتقارير المالية.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "ACCA",
          url: "https://www.instagram.com/acca/",
          note: "محتوى مهني عن المحاسبة والمالية والتطوير الوظيفي والشهادات المهنية.",
        },
        {
          id: "instagram-2",
          title: "AICPA & CIMA",
          url: "https://www.instagram.com/aicpacima/",
          note: "أفكار ومحتوى حول المحاسبة الإدارية والقيادة المالية وتطور المهنة.",
        },
        {
          id: "instagram-3",
          title: "IFRS Foundation",
          url: "https://www.instagram.com/ifrsfoundation/",
          note: "متابعة أخبار المعايير الدولية والتطورات المتعلقة بالتقارير المالية.",
        },
        {
          id: "instagram-4",
          title: "Corporate Finance Institute",
          url: "https://www.instagram.com/corporatefinanceinstitute/",
          note: "محتوى مرئي عن التحليل المالي والميزانيات والتخطيط ومؤشرات الأداء.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "ACCA",
          url: "https://www.tiktok.com/@acca",
          note: "محتوى مختصر عن المهنة والتطوير المهني والمحاسبة والمالية.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "أفكار واستخدامات أدوات Microsoft في بيئة العمل والإنتاجية الرقمية.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "AccountingWEB",
          url: "https://www.accountingweb.co.uk/",
          note: "مجتمع مهني لمناقشة الممارسات المحاسبية والضرائب والتقارير والإدارة المالية وتحديات العمل.",
        },
        {
          id: "community-2",
          title: "ACCA Global",
          url: "https://www.accaglobal.com/",
          note: "شبكة مهنية ومصادر تعليمية وتحديثات تساعد المحاسبين على تطوير خبراتهم ومعرفتهم بالمعايير.",
        },
        {
          id: "community-3",
          title: "AICPA & CIMA",
          url: "https://www.aicpa-cima.com/",
          note: "مجتمع ومؤسسة مهنية متخصصة في المحاسبة والمالية والمحاسبة الإدارية والقيادة.",
        },
        {
          id: "community-4",
          title: "IFRS Foundation",
          url: "https://www.ifrs.org/",
          note: "المصدر الرسمي للمعايير الدولية، ويمكن متابعة الإصدارات والمشروعات والمناقشات المهنية.",
        },
        {
          id: "community-5",
          title: "Accounting Stack Exchange",
          url: "https://accounting.stackexchange.com/",
          note: "مجتمع أسئلة وإجابات لمناقشة المسائل المحاسبية والقيود والمعايير والمعالجات الفنية.",
        },
        {
          id: "community-6",
          title: "Reddit r/Accounting",
          url: "https://www.reddit.com/r/Accounting/",
          note: "نقاشات وتجارب مهنية حول بيئة العمل المحاسبي والإقفال والمراجعة والأنظمة والتحديات الإدارية.",
        },
        {
          id: "community-7",
          title: "Institute of Management Accountants",
          url: "https://www.imanet.org/",
          note: "مجتمع مهني يركز على المحاسبة الإدارية والتخطيط والتحليل والرقابة وقياس الأداء.",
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
        title: "Corporate Finance Institute — Financial Analysis",
        url: "https://corporatefinanceinstitute.com/resources/financial-analysis/",
        note: "مرجع أساسي لفهم التحليل المالي وقراءة القوائم واستخدام النسب المالية وقياس الربحية والسيولة والكفاءة وتقييم الأداء.",
      },
      {
        id: "knowledge-2",
        title: "CFI — Financial Modeling",
        url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
        note: "تعلم بناء النماذج المالية وربط القوائم الثلاث وإعداد الافتراضات والتوقعات وتحليل السيناريوهات.",
      },
      {
        id: "knowledge-3",
        title: "CFI — Valuation",
        url: "https://corporatefinanceinstitute.com/resources/valuation/",
        note: "دراسة طرق تقييم الشركات والأصول، بما يشمل Discounted Cash Flow وComparable Company Analysis وPrecedent Transactions.",
      },
      {
        id: "knowledge-4",
        title: "CFA Institute — Financial Statement Analysis",
        url: "https://www.cfainstitute.org/",
        note: "تطوير مهارات تحليل القوائم المالية وجودة الأرباح والسياسات المحاسبية والتدفقات النقدية وتقييم الأداء والمخاطر.",
      },
      {
        id: "knowledge-5",
        title: "CFA Program Curriculum",
        url: "https://www.cfainstitute.org/programs/cfa-program",
        note: "منهج مهني متقدم يشمل Financial Statement Analysis وCorporate Issuers وEquity Investments وFixed Income وPortfolio Management والأخلاقيات.",
      },
      {
        id: "knowledge-6",
        title: "Damodaran Online — Valuation",
        url: "https://pages.stern.nyu.edu/~adamodar/",
        note: "مصدر أكاديمي متقدم لبيانات الأسواق وطرق التقييم والتدفقات النقدية ومعدلات الخصم ومخاطر الشركات والصناعات.",
      },
      {
        id: "knowledge-7",
        title: "Damodaran Online — Data",
        url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/data.html",
        note: "بيانات تاريخية ومحدثة عن الشركات والصناعات ومضاعفات التقييم والهوامش ومعدلات النمو ومكونات تكلفة رأس المال.",
      },
      {
        id: "knowledge-8",
        title: "SEC — Company Filings",
        url: "https://www.sec.gov/edgar/search/",
        note: "الوصول إلى التقارير السنوية والربع سنوية والإفصاحات الرسمية للشركات المدرجة، واستخدامها في تحليل الأداء والمخاطر والبيانات المالية.",
      },
      {
        id: "knowledge-9",
        title: "IFRS Foundation — Accounting Standards",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/",
        note: "فهم المعايير المحاسبية التي تؤثر على الأرقام المستخدمة في التحليل، خصوصًا الاعتراف بالإيرادات والمخزون والأصول والإيجارات والأدوات المالية.",
      },
      {
        id: "knowledge-10",
        title: "IAS 1 — Presentation of Financial Statements",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
        note: "فهم هيكل القوائم المالية وتصنيف البنود والعرض والإفصاح، حتى يتمكن المحلل من قراءة الأرقام ومقارنتها بصورة صحيحة.",
      },
      {
        id: "knowledge-11",
        title: "IFRS 15 — Revenue from Contracts with Customers",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
        note: "فهم توقيت الاعتراف بالإيرادات والالتزامات التعاقدية وتأثيرها على تحليل نمو المبيعات وجودة الأرباح.",
      },
      {
        id: "knowledge-12",
        title: "IAS 7 — Statement of Cash Flows",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
        note: "تحليل التدفقات النقدية التشغيلية والاستثمارية والتمويلية والتمييز بين الربح المحاسبي والسيولة الفعلية.",
      },
      {
        id: "knowledge-13",
        title: "IAS 2 — Inventories",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
        note: "فهم تقييم المخزون وتكلفة المبيعات وصافي القيمة القابلة للتحقق وتأثير المخزون على هامش الربح ورأس المال العامل.",
      },
      {
        id: "knowledge-14",
        title: "IFRS 16 — Leases",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/",
        note: "فهم أثر عقود الإيجار على الأصول والالتزامات والمصروفات والتدفقات النقدية ومؤشرات الأداء.",
      },
      {
        id: "knowledge-15",
        title: "Microsoft Excel Training",
        url: "https://support.microsoft.com/en-us/excel",
        note: "تطوير مهارات Excel في تحليل البيانات المالية باستخدام الدوال المتقدمة والجداول المحورية والرسوم والنماذج.",
      },
      {
        id: "knowledge-16",
        title: "Microsoft Power Query",
        url: "https://learn.microsoft.com/en-us/power-query/",
        note: "تعلم استيراد البيانات وتنظيفها ودمجها وتحويلها من مصادر متعددة لتجهيز قواعد بيانات مالية قابلة للتحليل.",
      },
      {
        id: "knowledge-17",
        title: "Microsoft Power BI Learning",
        url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/",
        note: "تعلم نمذجة البيانات وDAX وبناء التقارير ولوحات المعلومات لمتابعة الإيرادات والمصروفات والربحية والتوقعات.",
      },
      {
        id: "knowledge-18",
        title: "Microsoft Learn — Financial Reporting",
        url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
        note: "فهم التقارير المالية والميزانيات والعمليات المحاسبية داخل أنظمة ERP وكيفية الاستفادة من بياناتها في التحليل.",
      },
      {
        id: "knowledge-19",
        title: "Wall Street Prep — Financial Modeling",
        url: "https://www.wallstreetprep.com/",
        note: "تدريب متخصص في بناء النماذج المالية وتحليل القوائم والتقييم وCorporate Finance، مع تطبيقات قريبة من بيئة العمل.",
      },
      {
        id: "knowledge-20",
        title: "Financial Modeling World Cup",
        url: "https://www.fmworldcup.com/",
        note: "تطوير التفكير التحليلي ومهارات بناء النماذج المالية وحل المشكلات باستخدام Excel من خلال تحديات عملية.",
      },
      {
        id: "knowledge-21",
        title: "Damodaran — Corporate Finance",
        url: "https://pages.stern.nyu.edu/~adamodar/",
        note: "دراسة العلاقة بين قرارات التمويل والاستثمار وتكلفة رأس المال والمخاطر وقيمة الشركة.",
      },
      {
        id: "knowledge-22",
        title: "Harvard Business Review — Finance",
        url: "https://hbr.org/topic/finance",
        note: "تطوير فهم القرارات المالية والإدارة والأداء التجاري والتواصل مع القيادات وتحويل التحليل إلى توصيات عملية.",
      },
      {
        id: "knowledge-23",
        title: "McKinsey — Corporate Finance",
        url: "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance",
        note: "دراسة موضوعات تخصيص رأس المال وخلق القيمة وأداء الشركات والاستراتيجية المالية والتحليل الاقتصادي.",
      },
      {
        id: "knowledge-24",
        title: "Financial Times",
        url: "https://www.ft.com/",
        note: "متابعة الأخبار والتحليلات الاقتصادية والمالية وأسعار الفائدة والتضخم والعملات والقطاعات والشركات العالمية.",
      },
      {
        id: "knowledge-25",
        title: "Bloomberg Markets",
        url: "https://www.bloomberg.com/markets",
        note: "متابعة بيانات الأسواق والأسهم والسندات والعملات والسلع والمؤشرات الاقتصادية التي تدخل في بناء الافتراضات المالية.",
      },
      {
        id: "knowledge-26",
        title: "World Bank Data",
        url: "https://data.worldbank.org/",
        note: "استخدام البيانات الاقتصادية عن الدول والنمو والتضخم والتجارة والسكان والمؤشرات الكلية لدعم التحليل والتوقعات.",
      },
      {
        id: "knowledge-27",
        title: "IMF Data",
        url: "https://www.imf.org/en/Data",
        note: "الوصول إلى مؤشرات الاقتصاد الكلي والمالية العامة وأسعار الصرف والتوقعات الاقتصادية لدعم تحليل الأسواق والمخاطر.",
      },
      {
        id: "knowledge-28",
        title: "FRED Economic Data",
        url: "https://fred.stlouisfed.org/",
        note: "استخراج السلاسل الزمنية الاقتصادية مثل أسعار الفائدة والتضخم والبطالة والناتج المحلي واستخدامها في التحليل والتوقع.",
      },
      {
        id: "knowledge-29",
        title: "OECD Data Explorer",
        url: "https://data-explorer.oecd.org/",
        note: "مقارنة المؤشرات الاقتصادية والمالية بين الدول وتحليل الاتجاهات طويلة الأجل التي قد تؤثر على الشركات والأسواق.",
      },
      {
        id: "knowledge-30",
        title: "Financial Modeling Prep Documentation",
        url: "https://site.financialmodelingprep.com/developer/docs",
        note: "التعرف على واجهات API للبيانات المالية وأسعار الأسهم والقوائم التاريخية والمؤشرات، واستخدامها في مشروعات التحليل الآلي.",
      },
      {
        id: "knowledge-31",
        title: "OpenStax — Principles of Finance",
        url: "https://openstax.org/subjects/business",
        note: "مراجع تعليمية لفهم أساسيات التمويل والقيمة الزمنية للنقود والمخاطر والعائد وقرارات الاستثمار.",
      },
      {
        id: "knowledge-32",
        title: "Corporate Finance Institute — Budgeting and Forecasting",
        url: "https://corporatefinanceinstitute.com/resources/fpa/",
        note: "تطوير مهارات إعداد الموازنات والتوقعات وتحليل الانحرافات والتخطيط المالي وربط النتائج الفعلية بخطط الشركة.",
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
          title: "Financial Statement Analysis",
          year: null,
          url: "",
          note: "تحليل قائمة الدخل والميزانية العمومية وقائمة التدفقات النقدية لفهم الأداء المالي والمركز المالي وقدرة الشركة على تحقيق الأرباح وتوليد النقد.",
        },
        {
          id: "before-2",
          title: "Horizontal & Vertical Analysis",
          year: null,
          url: "",
          note: "تحليل القوائم المالية عبر الفترات الزمنية باستخدام Horizontal Analysis، وتحليل مكونات كل قائمة كنسب من إجمالي الإيرادات أو الأصول باستخدام Vertical Analysis.",
        },
        {
          id: "before-3",
          title: "Financial Ratio Analysis",
          year: null,
          url: "",
          note: "حساب وتحليل نسب السيولة والربحية والمديونية والكفاءة التشغيلية، مثل Current Ratio وROE وROA وGross Margin وDebt-to-Equity.",
        },
        {
          id: "before-4",
          title: "Financial Modeling",
          year: null,
          url: "",
          note: "بناء نماذج مالية تربط الإيرادات والمصروفات والأصول والالتزامات والتدفقات النقدية، لاختبار أداء الشركة وتقدير نتائجها المستقبلية.",
        },
        {
          id: "before-5",
          title: "Three-Statement Financial Model",
          year: null,
          url: "",
          note: "إنشاء نموذج يربط Income Statement وBalance Sheet وCash Flow Statement، بحيث تؤثر الافتراضات والتغييرات في إحدى القوائم على القوائم الأخرى.",
        },
        {
          id: "before-6",
          title: "Financial Forecasting",
          year: null,
          url: "",
          note: "توقع الإيرادات والمصروفات والأرباح والتدفقات النقدية المستقبلية بالاعتماد على الأداء التاريخي والافتراضات التجارية والاقتصادية.",
        },
        {
          id: "before-7",
          title: "Budgeting & Planning",
          year: null,
          url: "",
          note: "إعداد الموازنات التقديرية وتوزيع الموارد المالية على الإدارات والأنشطة، ومتابعة الإنفاق الفعلي مقارنة بالموازنة المعتمدة.",
        },
        {
          id: "before-8",
          title: "Variance Analysis",
          year: null,
          url: "",
          note: "مقارنة النتائج الفعلية بالموازنة والتوقعات والفترات السابقة، وتفسير أسباب الانحرافات وتحديد تأثيرها على الأداء المالي.",
        },
        {
          id: "before-9",
          title: "Scenario & Sensitivity Analysis",
          year: null,
          url: "",
          note: "اختبار تأثير تغيير الافتراضات الرئيسية، مثل الأسعار وحجم المبيعات والتكاليف وأسعار الفائدة وسعر الصرف، على النتائج المالية باستخدام Best Case وBase Case وWorst Case.",
        },
        {
          id: "before-10",
          title: "Discounted Cash Flow (DCF)",
          year: null,
          url: "",
          note: "تقييم قيمة الشركة أو المشروع من خلال تقدير التدفقات النقدية المستقبلية وخصمها إلى قيمتها الحالية باستخدام Discount Rate مناسب.",
        },
        {
          id: "before-11",
          title: "Comparable Company Analysis",
          year: null,
          url: "",
          note: "تقييم الشركات بمقارنتها بشركات مشابهة في القطاع والحجم ونموذج العمل، باستخدام Multiples مثل EV/EBITDA وP/E وEV/Revenue.",
        },
        {
          id: "before-12",
          title: "Precedent Transactions Analysis",
          year: null,
          url: "",
          note: "تحليل صفقات الاستحواذ السابقة على شركات مشابهة لاستخراج مضاعفات التقييم واستخدامها كمرجع عند تقدير قيمة شركة أو صفقة.",
        },
        {
          id: "before-13",
          title: "Capital Budgeting",
          year: null,
          url: "",
          note: "تقييم جدوى الاستثمارات والمشروعات الرأسمالية باستخدام NPV وIRR وPayback Period، ومقارنة العائد المتوقع بالتكلفة والمخاطر.",
        },
        {
          id: "before-14",
          title: "Working Capital Analysis",
          year: null,
          url: "",
          note: "تحليل رأس المال العامل ومكوناته مثل Accounts Receivable وAccounts Payable وInventory، وقياس تأثيرها على السيولة والتدفقات النقدية.",
        },
        {
          id: "before-15",
          title: "Cash Flow Analysis",
          year: null,
          url: "",
          note: "تحليل التدفقات النقدية التشغيلية والاستثمارية والتمويلية، وتقييم قدرة الشركة على تمويل عملياتها وسداد التزاماتها.",
        },
        {
          id: "before-16",
          title: "Cost-Volume-Profit Analysis",
          year: null,
          url: "",
          note: "تحليل العلاقة بين التكاليف وحجم النشاط والأرباح، وتحديد Break-Even Point وهامش المساهمة وتأثير تغير حجم المبيعات على الربحية.",
        },
        {
          id: "before-17",
          title: "Profitability & Margin Analysis",
          year: null,
          url: "",
          note: "تحليل Gross Profit وOperating Profit وNet Profit وEBITDA Margins، وتحديد المنتجات أو الخدمات أو القطاعات الأكثر مساهمة في الأرباح.",
        },
        {
          id: "before-18",
          title: "Working Capital & Liquidity Forecasting",
          year: null,
          url: "",
          note: "تقدير الاحتياجات النقدية المستقبلية ومواعيد التحصيل والسداد، واكتشاف فترات العجز أو الفائض النقدي المحتملة.",
        },
        {
          id: "before-19",
          title: "Risk & Return Analysis",
          year: null,
          url: "",
          note: "تقييم العلاقة بين العائد والمخاطر في الاستثمارات، وتحليل تقلبات الأسعار والمخاطر المالية والتشغيلية والاقتصادية.",
        },
        {
          id: "before-20",
          title: "Portfolio Analysis",
          year: null,
          url: "",
          note: "تحليل أداء المحافظ الاستثمارية وتوزيع الأصول والعوائد والمخاطر والتنويع، ومقارنة النتائج بالمؤشرات المرجعية.",
        },
        {
          id: "before-21",
          title: "Time Series Analysis",
          year: null,
          url: "",
          note: "تحليل البيانات المالية عبر الزمن لاكتشاف الاتجاهات والموسمية والتغيرات الدورية واستخدامها في بناء التوقعات.",
        },
        {
          id: "before-22",
          title: "Regression Analysis",
          year: null,
          url: "",
          note: "دراسة العلاقة بين المتغيرات المالية والاقتصادية، مثل تأثير الإنفاق التسويقي أو أسعار الفائدة أو التضخم على الإيرادات والأرباح.",
        },
        {
          id: "before-23",
          title: "Macroeconomic Analysis",
          year: null,
          url: "",
          note: "متابعة المؤشرات الاقتصادية مثل التضخم وأسعار الفائدة وسعر الصرف والنمو الاقتصادي والبطالة، وتقييم تأثيرها على الشركات والأسواق.",
        },
        {
          id: "before-24",
          title: "Industry & Competitive Analysis",
          year: null,
          url: "",
          note: "دراسة القطاع والمنافسين وحجم السوق ومعدلات النمو وهوامش الربحية ونماذج الأعمال لفهم موقع الشركة وفرصها ومخاطرها.",
        },
        {
          id: "before-25",
          title: "Investment Research",
          year: null,
          url: "",
          note: "جمع وتحليل المعلومات المالية والتشغيلية عن الشركات والقطاعات والأوراق المالية، وتكوين رؤية مبنية على البيانات حول فرص الاستثمار ومخاطره.",
        },
        {
          id: "before-26",
          title: "Financial Data Validation",
          year: null,
          url: "",
          note: "التحقق من مصادر البيانات المالية واتساق الأرقام والفترات والعملات ووحدات القياس، ومطابقة البيانات مع التقارير والإفصاحات الأصلية.",
        },
        {
          id: "before-27",
          title: "Key Performance Indicators (KPIs)",
          year: null,
          url: "",
          note: "اختيار ومتابعة مؤشرات الأداء المالي مثل Revenue Growth وEBITDA Margin وFree Cash Flow وROIC وForecast Accuracy وBudget Variance.",
        },
        {
          id: "before-28",
          title: "Executive Financial Reporting",
          year: null,
          url: "",
          note: "تحويل نتائج التحليل إلى تقارير تنفيذية مختصرة تعرض الأداء والاتجاهات والمخاطر والفرص والتوصيات التي تحتاج إلى قرار إداري.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Bloomberg Terminal",
          year: 1981,
          url: "https://www.bloomberg.com/professional/solution/bloomberg-terminal/",
          note: "متابعة الأسواق والبيانات المالية والأخبار وأسعار الأوراق المالية والتحليلات وأدوات المقارنة والتقييم. من أهم المنصات المستخدمة في المؤسسات المالية والاستثمارية.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "الأداة الأساسية لتحليل القوائم المالية وبناء النماذج والتوقعات وحساب النسب وإجراء السيناريوهات باستخدام الدوال والجداول المحورية وFinancial Modeling.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "تحويل نتائج التحليل والنماذج والتوقعات إلى عروض تنفيذية واضحة تعرض النتائج والمخاطر والتوصيات والقرارات المطلوبة.",
        },
        {
          id: "tool-4",
          title: "Microsoft SQL Server",
          year: 1989,
          url: "https://www.microsoft.com/en-us/sql-server",
          note: "استخراج وتحليل البيانات المالية من قواعد البيانات المؤسسية باستخدام SQL، خصوصًا عند التعامل مع سجلات معاملات كبيرة.",
        },
        {
          id: "tool-5",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "أتمتة تحليل البيانات المالية وتنظيفها ومعالجة السلاسل الزمنية وبناء نماذج التوقع والتحليل الكمي.",
        },
        {
          id: "tool-6",
          title: "SEC EDGAR",
          year: 1993,
          url: "https://www.sec.gov/edgar/search/",
          note: "استخراج التقارير السنوية والربع سنوية والإفصاحات الرسمية للشركات الأمريكية المدرجة والتحقق من الأرقام والمعلومات المنشورة.",
        },
        {
          id: "tool-7",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "التعامل مع قواعد البيانات وتحليل البيانات المالية والتشغيلية وإنشاء استعلامات تساعد في إعداد مجموعات بيانات للتحليل.",
        },
        {
          id: "tool-8",
          title: "Oracle NetSuite",
          year: 1998,
          url: "https://www.netsuite.com/",
          note: "استخدام بيانات ERP المتعلقة بالإيرادات والمصروفات والمخزون والعملاء والموردين والتقارير المالية. تعود بداية الشركة والمنتج إلى 1998.",
        },
        {
          id: "tool-9",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل البيانات المالية والتشغيلية وإنشاء تصورات تفاعلية تساعد الإدارة على اكتشاف الاتجاهات والعلاقات والانحرافات.",
        },
        {
          id: "tool-10",
          title: "Capital IQ Pro",
          year: 2004,
          url: "https://www.spglobal.com/marketintelligence/en/solutions/sp-capital-iq-platform",
          note: "الوصول إلى بيانات الشركات والأسواق والبيانات المالية ومضاعفات التقييم والمعلومات اللازمة لتحليل الشركات والمقارنة بينها.",
        },
        {
          id: "tool-11",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد جداول التحليل والتوقعات ومشاركة النماذج المالية والعمل التعاوني على البيانات والتقارير.",
        },
        {
          id: "tool-12",
          title: "NumPy",
          year: 2006,
          url: "https://numpy.org/",
          note: "إجراء العمليات الحسابية والتحليل العددي وبناء الحسابات المستخدمة في النماذج المالية والسيناريوهات باستخدام Python.",
        },
        {
          id: "tool-13",
          title: "Anaplan",
          year: 2006,
          url: "https://www.anaplan.com/",
          note: "التخطيط المالي والتوقعات والسيناريوهات وربط الخطط المالية بالعمليات والأهداف التجارية.",
        },
        {
          id: "tool-14",
          title: "Pandas",
          year: 2008,
          url: "https://pandas.pydata.org/",
          note: "معالجة البيانات المالية في Python وتنظيفها ودمجها وتجميعها وتحليل الاتجاهات والفترات والمقارنات.",
        },
        {
          id: "tool-15",
          title: "Workiva",
          year: 2008,
          url: "https://www.workiva.com/",
          note: "ربط البيانات المالية والمستندات وتنظيم التقارير والإفصاحات وإدارة عمليات المراجعة والامتثال.",
        },
        {
          id: "tool-16",
          title: "Statsmodels",
          year: 2009,
          url: "https://www.statsmodels.org/",
          note: "تطبيق التحليل الإحصائي والانحدار وتحليل السلاسل الزمنية لدعم التوقعات المالية واختبار العلاقات بين المتغيرات.",
        },
        {
          id: "tool-17",
          title: "Power Query",
          year: 2010,
          url: "https://learn.microsoft.com/en-us/power-query/",
          note: "استيراد وتنظيف ودمج البيانات المالية من ملفات Excel وأنظمة ERP ومصادر متعددة، مع أتمتة خطوات تجهيز البيانات المتكررة.",
        },
        {
          id: "tool-18",
          title: "Power Pivot",
          year: 2010,
          url: "https://support.microsoft.com/en-us/excel",
          note: "إنشاء نماذج بيانات مالية مترابطة وتحليل مجموعات كبيرة من البيانات باستخدام العلاقات ومقاييس DAX.",
        },
        {
          id: "tool-19",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "الاتصال بقواعد البيانات وتشغيل استعلامات SQL وفحص الجداول واستخراج البيانات اللازمة للتحليل المالي.",
        },
        {
          id: "tool-20",
          title: "Oracle Fusion Cloud Financials",
          year: 2011,
          url: "https://www.oracle.com/erp/financials/",
          note: "الوصول إلى البيانات المالية المؤسسية وإعداد التقارير وتحليل الحسابات والميزانيات والمعاملات.",
        },
        {
          id: "tool-21",
          title: "JupyterLab",
          year: 2014,
          url: "https://jupyter.org/",
          note: "بيئة تفاعلية لتطوير وتحليل البيانات باستخدام Python وتوثيق خطوات التحليل والرسوم والنتائج.",
        },
        {
          id: "tool-22",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://powerbi.microsoft.com/",
          note: "بناء Dashboards لمتابعة الإيرادات والمصروفات والربحية والتدفقات النقدية والانحرافات ومؤشرات الأداء المالي.",
        },
        {
          id: "tool-23",
          title: "SAP S/4HANA Finance",
          year: 2015,
          url: "https://www.sap.com/products/financial-management/erp.html",
          note: "الوصول إلى بيانات العمليات المالية والتكاليف والأستاذ العام والتقارير المؤسسية لدعم التحليل ومراقبة الأداء. أُطلق S/4HANA في 2015.",
        },
        {
          id: "tool-24",
          title: "Financial Modeling Prep",
          year: 2016,
          url: "https://site.financialmodelingprep.com/",
          note: "استخدام البيانات المالية وواجهات API للحصول على القوائم التاريخية والأسعار والمؤشرات وبناء تطبيقات ومشروعات تحليلية.",
        },
        {
          id: "tool-25",
          title: "Microsoft Dynamics 365 Finance",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/finance",
          note: "استخراج بيانات الحسابات والميزانيات والتكاليف والتقارير المالية من نظام ERP المستخدم في المؤسسات. سنة 2016 تخص علامة Dynamics 365، بينما تعود جذور Dynamics AX إلى فترة أقدم.",
        },
        {
          id: "tool-26",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير ولوحات متابعة تفاعلية وربط مصادر البيانات المختلفة لمراقبة المؤشرات المالية والتجارية. أُطلق أصل الخدمة باسم Google Data Studio في 2016 ثم أعيدت تسميتها في 2022.",
        },
        {
          id: "tool-27",
          title: "Mosaic",
          year: 2019,
          url: "https://www.mosaic.tech/",
          note: "منصة Strategic Finance تساعد على تجميع البيانات المالية والتشغيلية وتحليل الأداء والتوقعات ومؤشرات الشركات.",
        },
        {
          id: "tool-28",
          title: "Pigment",
          year: 2019,
          url: "https://www.pigment.com/",
          note: "التخطيط والتحليل المالي وبناء النماذج والتوقعات ومقارنة السيناريوهات والتعاون بين فرق المالية والأعمال.",
        },
        {
          id: "tool-29",
          title: "Causal",
          year: 2019,
          url: "https://www.causal.app/",
          note: "بناء نماذج مالية تفاعلية وربط الافتراضات بالنتائج واختبار السيناريوهات والتوقعات بطريقة مرئية.",
        },
        {
          id: "tool-30",
          title: "LSEG Workspace",
          year: 2020,
          url: "https://www.lseg.com/en/data-analytics/products/workspace",
          note: "الوصول إلى بيانات الأسواق والشركات والأخبار والأبحاث المالية وأدوات تحليل الاستثمار والتقييم. يرتبط تاريخ المنصة بإطلاق Refinitiv Workspace قبل اعتماد اسم LSEG Workspace.",
        },
        {
          id: "tool-31",
          title: "FactSet",
          year: null,
          url: "https://www.factset.com/",
          note: "منصة بيانات وتحليلات مالية لدراسة الشركات والقطاعات والأسواق ومقارنة الأداء ودعم النماذج والتقييم. تاريخ تأسيس الشركة لا يساوي بالضرورة تاريخ إطلاق منصة Workstation الحالية.",
        },
        {
          id: "tool-32",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تنظيم ورش العمل المالية ورسم العلاقات بين المؤشرات والعمليات وبناء خرائط توضح أسباب الانحرافات والسيناريوهات.",
        },
        {
          id: "tool-33",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق افتراضات النماذج ومصادر البيانات ومنهجيات التحليل ومتابعة طلبات المعلومات والمشروعات والتوصيات.",
        },
        {
          id: "tool-34",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "إدارة مشروعات التحليل المالي ومتابعة مواعيد التقارير والتوقعات والموازنات وتوزيع المهام مع الإدارات المختلفة.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل القوائم المالية وشرح النسب والمؤشرات وتلخيص التقارير واختبار الافتراضات وصياغة التعليقات التنفيذية على الأداء. يجب التحقق من الحسابات ومصادر الأرقام وعدم إدخال بيانات مالية سرية دون موافقة.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة داخل Excel وPowerPoint وWord في استكشاف البيانات وتلخيص التقارير وإعداد العروض المالية وشرح الاتجاهات، حسب الترخيص والصلاحيات المتاحة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل التقارير السنوية والإفصاحات والمستندات المالية الطويلة، واستخراج البيانات والافتراضات ومقارنة المعلومات وتجهيز مسودات التحليل والتقارير.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات المالية وتلخيص المستندات وتجهيز التقارير والعروض ومقارنة البيانات، خصوصًا عند العمل مع Google Workspace.",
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
        title: "Analyze a Company's Financial Statements",
        note: "اختر شركة لديها قوائم مالية منشورة، وحلل قائمة الدخل والمركز المالي والتدفقات النقدية لثلاث سنوات. استخرج الاتجاهات الرئيسية وحدد التغيرات في الإيرادات والمصروفات والأصول والالتزامات والتدفقات النقدية.",
      },
      {
        id: "practice-2",
        title: "Perform Horizontal Financial Analysis",
        note: "قارن البنود المالية بين الفترات المختلفة، واحسب التغير بالقيمة والنسبة المئوية، وحدد الحسابات التي شهدت نموًا أو انخفاضًا غير معتاد، ثم اشرح الأسباب المحتملة.",
      },
      {
        id: "practice-3",
        title: "Perform Vertical Financial Analysis",
        note: "حلل قائمة الدخل كنسبة من الإيرادات، وقائمة المركز المالي كنسبة من إجمالي الأصول. استخدم النتائج لفهم هيكل التكاليف والأصول والتمويل ومقارنة الشركة بمنافسيها.",
      },
      {
        id: "practice-4",
        title: "Calculate Financial Ratios",
        note: "احسب مؤشرات السيولة والربحية والكفاءة والرفع المالي، مثل Current Ratio وQuick Ratio وGross Margin وOperating Margin وROA وROE وDebt-to-Equity، ثم فسّر دلالة كل مؤشر.",
      },
      {
        id: "practice-5",
        title: "Analyze Revenue Growth",
        note: "حلل نمو الإيرادات حسب المنتج والعميل والمنطقة والقناة والفترة، وافصل أثر تغير الأسعار عن تغير الكميات ومزيج المبيعات، وحدد مصادر النمو ومدى استدامتها.",
      },
      {
        id: "practice-6",
        title: "Analyze Gross Profit Margin",
        note: "احسب هامش الربح الإجمالي وحلّل تغيره بين الفترات، وادرس أثر أسعار البيع وتكلفة المواد والعمالة والهالك ومزيج المنتجات، ثم قدم توصيات لتحسين الهامش.",
      },
      {
        id: "practice-7",
        title: "Analyze Operating Expenses",
        note: "قسّم المصروفات التشغيلية إلى فئات ثابتة ومتغيرة، وقارنها بالإيرادات والموازنة والفترات السابقة، وحدد الإدارات والبنود التي تفسر الزيادة أو الانخفاض.",
      },
      {
        id: "practice-8",
        title: "Build a Three-Statement Financial Model",
        note: "أنشئ نموذجًا ماليًا يربط Income Statement وBalance Sheet وCash Flow Statement، وحدد الافتراضات والمعادلات التي تضمن اتساق القوائم وتكامل نتائجها.",
      },
      {
        id: "practice-9",
        title: "Build a Revenue Forecast Model",
        note: "أنشئ توقعات الإيرادات باستخدام بيانات تاريخية وافتراضات عن الأسعار والكميات والعملاء ومعدلات النمو والموسمية، وقارن النتائج الفعلية بالتوقعات.",
      },
      {
        id: "practice-10",
        title: "Prepare an Annual Operating Budget",
        note: "أنشئ موازنة سنوية للإيرادات وتكلفة المبيعات والمصروفات التشغيلية والرواتب والاستثمارات، مع توزيع الأرقام شهريًا وربطها بأهداف الإدارات.",
      },
      {
        id: "practice-11",
        title: "Perform Budget vs Actual Analysis",
        note: "قارن الأداء الفعلي بالموازنة، واحسب الانحرافات بالقيمة والنسبة، وصنّفها إلى Favorable وUnfavorable، ثم حلل الأسباب التشغيلية والمالية وراء الاختلافات.",
      },
      {
        id: "practice-12",
        title: "Build a Rolling Financial Forecast",
        note: "أنشئ توقعًا ماليًا متجددًا يتم تحديثه دوريًا باستخدام النتائج الفعلية والافتراضات الجديدة، بحيث يمتد دائمًا إلى فترة مستقبلية محددة ويعكس تغير ظروف العمل.",
      },
      {
        id: "practice-13",
        title: "Perform Cash Flow Forecasting",
        note: "توقع المقبوضات والمدفوعات والتدفقات التشغيلية والاستثمارية والتمويلية، مع مراعاة مواعيد التحصيل والسداد والرواتب والضرائب والاستثمارات واحتياجات التمويل.",
      },
      {
        id: "practice-14",
        title: "Analyze Working Capital",
        note: "احسب Days Sales Outstanding وDays Inventory Outstanding وDays Payable Outstanding وCash Conversion Cycle، وحلل أثرها على السيولة والاحتياجات التمويلية.",
      },
      {
        id: "practice-15",
        title: "Evaluate a Capital Expenditure Proposal",
        note: "حلل مشروعًا استثماريًا مقترحًا من خلال التدفقات النقدية المتوقعة وتكلفة الاستثمار وفترة الاسترداد وNPV وIRR، ثم قيّم مدى جدواه المالية.",
      },
      {
        id: "practice-16",
        title: "Calculate Weighted Average Cost of Capital",
        note: "احسب WACC باستخدام تكلفة حقوق الملكية وتكلفة الديون والهيكل التمويلي والضرائب، وافهم كيفية استخدامه كمعدل خصم في تقييم الاستثمارات والشركات.",
      },
      {
        id: "practice-17",
        title: "Perform Discounted Cash Flow Valuation",
        note: "أنشئ نموذج DCF يتضمن توقع التدفقات النقدية الحرة وتحديد معدل الخصم وحساب Terminal Value، ثم استخرج Enterprise Value وEquity Value مع توضيح الافتراضات.",
      },
      {
        id: "practice-18",
        title: "Perform Comparable Company Analysis",
        note: "اختر مجموعة شركات مشابهة في النشاط والحجم ونموذج الأعمال، واحسب مضاعفات مثل EV/EBITDA وP/E وEV/Sales، ثم استخدمها لتكوين نطاق تقييم للشركة محل الدراسة.",
      },
      {
        id: "practice-19",
        title: "Perform Sensitivity Analysis",
        note: "اختبر تأثير تغير الافتراضات الأساسية مثل النمو وهامش الربح وتكلفة التمويل ومعدل الخصم على النتائج والتقييم، وأنشئ جداول توضح حساسية المخرجات.",
      },
      {
        id: "practice-20",
        title: "Develop Financial Scenarios",
        note: "أنشئ Base Case وBest Case وWorst Case باستخدام افتراضات مختلفة للمبيعات والتكاليف والتضخم وأسعار الفائدة، ثم قارن أثر كل سيناريو على الربحية والسيولة.",
      },
      {
        id: "practice-21",
        title: "Analyze Break-Even Point",
        note: "احسب نقطة التعادل باستخدام التكاليف الثابتة والمتغيرة وسعر البيع وهامش المساهمة، وحدد حجم المبيعات المطلوب للوصول إلى الربح المستهدف.",
      },
      {
        id: "practice-22",
        title: "Analyze Customer and Product Profitability",
        note: "حلل الإيرادات والتكاليف المباشرة وغير المباشرة لكل عميل أو منتج أو قطاع، وحدد مصادر الربحية الحقيقية والأنشطة التي تحقق مبيعات مرتفعة دون مساهمة ربحية مناسبة.",
      },
      {
        id: "practice-23",
        title: "Analyze Business Unit Performance",
        note: "قارن الأداء المالي بين الفروع والإدارات ووحدات الأعمال، واستخدم مؤشرات الإيرادات والربحية والتكاليف ورأس المال العامل لتحديد الوحدات الأقوى والأضعف.",
      },
      {
        id: "practice-24",
        title: "Build a Financial KPI Dashboard",
        note: "أنشئ لوحة معلومات باستخدام Power BI أو Excel تعرض الإيرادات وهامش الربح وصافي الربح والسيولة والمديونية والانحرافات والتوقعات، مع توضيح تعريف كل مؤشر ومصدر بياناته.",
      },
      {
        id: "practice-25",
        title: "Perform Industry and Competitor Financial Benchmarking",
        note: "اجمع البيانات المالية المتاحة عن المنافسين، وقارن الهوامش والنمو والديون والسيولة والكفاءة التشغيلية، مع مراعاة اختلاف السياسات المحاسبية وحجم الشركات والفترات المالية.",
      },
      {
        id: "practice-26",
        title: "Analyze Debt and Financing Structure",
        note: "راجع مصادر التمويل وتكلفة الديون ومواعيد الاستحقاق ونسب الرفع المالي وتغطية الفوائد، ثم قيّم مخاطر التمويل وقدرة الشركة على الوفاء بالتزاماتها.",
      },
      {
        id: "practice-27",
        title: "Evaluate a Business Acquisition",
        note: "حلل شركة مستهدفة للاستحواذ من خلال أدائها التاريخي وتوقعاتها وديونها وتدفقاتها النقدية والتزاماتها، ثم قدّر قيمتها وادرس المخاطر وفرص خلق القيمة.",
      },
      {
        id: "practice-28",
        title: "Analyze Foreign Exchange and Interest Rate Exposure",
        note: "حدد تعرض الشركة لتغيرات أسعار العملات والفائدة، واختبر أثر تحركاتها على الإيرادات والتكاليف والديون والتدفقات النقدية، وقدّم سيناريوهات للمخاطر المحتملة.",
      },
      {
        id: "practice-29",
        title: "Automate Financial Data Analysis Using Python",
        note: "استخدم Python وPandas لاستيراد ملفات مالية متعددة وتنظيف البيانات وتجميعها وحساب النسب والانحرافات وإنشاء تقارير دورية قابلة للتكرار.",
      },
      {
        id: "practice-30",
        title: "Build a SQL Financial Reporting Dataset",
        note: "اكتب استعلامات SQL لاستخراج بيانات الإيرادات والمصروفات والعملاء والمعاملات من قاعدة بيانات، ثم أنشئ جداول تحليلية جاهزة للاستخدام في Excel أو Power BI.",
      },
      {
        id: "practice-31",
        title: "Prepare an Executive Financial Analysis Report",
        note: "حوّل نتائج التحليل إلى تقرير للإدارة يتضمن ملخص الأداء وأهم الانحرافات والمخاطر والفرص والتوقعات والتوصيات، مع الفصل بين الحقائق والافتراضات والتقديرات.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Financial Analysis Project",
        note: "اختر شركة حقيقية لديها بيانات مالية منشورة، واجمع القوائم التاريخية، ونفّذ تحليل النسب والاتجاهات، وابنِ نموذجًا ماليًا وتوقعات وسيناريوهات وتقييمًا، ثم قدّم تقريرًا تنفيذيًا مدعومًا بالأرقام.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Financial Statements Contain Inconsistent Figures",
        note: "راجع مصادر البيانات والفترات المحاسبية وتعريفات البنود، وطابق الأرقام مع القوائم الرسمية وميزان المراجعة. افحص الاختلافات الناتجة عن التصنيف أو التوحيد أو التعديلات قبل بدء التحليل.",
      },
      {
        id: "troubleshooting-2",
        title: "Revenue Growth Does Not Match Business Activity",
        note: "افحص حجم المبيعات والأسعار والخصومات والمرتجعات وتوقيت الاعتراف بالإيراد ومزيج المنتجات، وقارن البيانات المحاسبية بالبيانات التشغيلية لتحديد مصدر الاختلاف.",
      },
      {
        id: "troubleshooting-3",
        title: "Profit Is Increasing but Cash Flow Is Declining",
        note: "حلل التغير في الحسابات المدينة والمخزون والمصروفات المستحقة والاستثمارات والديون، وافصل بين الربح المحاسبي والتدفق النقدي التشغيلي لتحديد سبب ضعف التحويل النقدي.",
      },
      {
        id: "troubleshooting-4",
        title: "Gross Profit Margin Is Declining",
        note: "افصل أثر أسعار البيع وتكلفة المواد والأجور والهالك والخصومات ومزيج المنتجات، وقارن تكلفة الوحدة عبر الفترات لتحديد العامل المسؤول عن انخفاض الهامش.",
      },
      {
        id: "troubleshooting-5",
        title: "Operating Expenses Are Growing Faster Than Revenue",
        note: "حلل المصروفات حسب الإدارة والبند وطبيعتها، وحدد المصروفات الثابتة والمتغيرة وغير المتكررة، ثم اختبر ما إذا كانت الزيادة مرتبطة بالتوسع أو ضعف الكفاءة أو ارتفاع الأسعار.",
      },
      {
        id: "troubleshooting-6",
        title: "Budget Variances Are Larger Than Expected",
        note: "راجع الافتراضات الأصلية ومعدلات النمو والأسعار والكميات وتوقيت المصروفات، وافصل بين Price Variance وVolume Variance وTiming Variance، ثم حدّث التوقعات بناءً على الأدلة.",
      },
      {
        id: "troubleshooting-7",
        title: "Financial Forecasts Are Consistently Inaccurate",
        note: "قارن التوقعات السابقة بالنتائج الفعلية، وحدد الافتراضات التي تسببت في الخطأ، مثل الموسمية أو تغير الأسعار أو معدلات التحصيل. حسّن نموذج التوقع وأضف مراجعة دورية للفرضيات.",
      },
      {
        id: "troubleshooting-8",
        title: "Financial Model Does Not Balance",
        note: "افحص الربط بين القوائم الثلاث، وراجع معادلات الأرباح المحتجزة والديون والنقدية والأصول والالتزامات، وتأكد من عدم وجود مراجع خاطئة أو إشارات حسابية غير صحيحة.",
      },
      {
        id: "troubleshooting-9",
        title: "Cash Flow Forecast Shows Unexpected Cash Shortages",
        note: "راجع توقيت التحصيل والسداد والرواتب والضرائب والاستثمارات وخدمة الدين، وحدد الفترات التي يحدث فيها العجز، ثم اختبر بدائل مثل تسريع التحصيل أو إعادة جدولة المدفوعات.",
      },
      {
        id: "troubleshooting-10",
        title: "Working Capital Is Deteriorating",
        note: "حلل أعمار العملاء والمخزون والموردين، واحسب دورة التحويل النقدي، وحدد هل السبب تأخر التحصيل أو تراكم المخزون أو تغير شروط السداد، ثم قدم إجراءات لتحسين السيولة.",
      },
      {
        id: "troubleshooting-11",
        title: "Current Ratio Looks Healthy but Liquidity Is Weak",
        note: "افحص مكونات الأصول المتداولة وجودة الذمم والمخزون ومدى قابليته للتحويل إلى نقد، ولا تعتمد على النسبة وحدها. استخدم Quick Ratio وCash Ratio وتحليل الاستحقاقات.",
      },
      {
        id: "troubleshooting-12",
        title: "Debt-to-Equity Ratio Is Increasing",
        note: "حلل تغير الديون وحقوق الملكية والأرباح المحتجزة والتوزيعات والتمويل الجديد، ثم قيّم أثر الرفع المالي على المخاطر وتغطية الفوائد والقدرة على السداد.",
      },
      {
        id: "troubleshooting-13",
        title: "DCF Valuation Produces an Unrealistic Value",
        note: "راجع توقعات التدفقات النقدية ومعدل النمو النهائي وWACC والديون والنقدية والأسهم المخففة، وتأكد من اتساق الافتراضات مع طبيعة الشركة والقطاع.",
      },
      {
        id: "troubleshooting-14",
        title: "WACC Calculation Is Incorrect",
        note: "تحقق من أوزان حقوق الملكية والديون وتكلفة كل مصدر تمويل والضريبة ومعدل العائد الخالي من المخاطر وBeta وEquity Risk Premium، واستخدم قيمًا متوافقة زمنيًا ومنهجيًا.",
      },
      {
        id: "troubleshooting-15",
        title: "Comparable Company Valuation Produces Wide Differences",
        note: "راجع اختيار الشركات المقارنة واختلاف النشاط والحجم والنمو والربحية والديون والسياسات المحاسبية، واستخدم نطاقات ومقاييس متعددة بدل الاعتماد على مضاعف واحد.",
      },
      {
        id: "troubleshooting-16",
        title: "Sensitivity Analysis Shows Extreme Results",
        note: "افحص نطاق الافتراضات والمعادلات والارتباط بين المتغيرات، وتأكد من عدم استخدام قيم غير منطقية أو تكرار أثر نفس العامل مرتين، ثم اعرض سيناريوهات واقعية ومبررة.",
      },
      {
        id: "troubleshooting-17",
        title: "Break-Even Analysis Is Misleading",
        note: "راجع تصنيف التكاليف الثابتة والمتغيرة وسعر البيع ومزيج المنتجات وهامش المساهمة والطاقة الإنتاجية، وتأكد من أن الافتراضات تعكس ظروف التشغيل الفعلية.",
      },
      {
        id: "troubleshooting-18",
        title: "Financial Data Contains Missing or Duplicate Records",
        note: "استخدم اختبارات التكرار والقيم الفارغة والمفاتيح المرجعية، وطابق إجماليات البيانات مع المصدر الأصلي، واحتفظ بسجل للتنظيف والتعديلات حتى لا تتغير النتائج دون تفسير.",
      },
      {
        id: "troubleshooting-19",
        title: "SQL Query Returns Incorrect Financial Totals",
        note: "راجع JOIN conditions ومفاتيح الربط ومستوى التفاصيل والتجميع والفلاتر، وتأكد من عدم تكرار المعاملات بسبب علاقات one-to-many، ثم قارن النتائج بعينة من المصدر.",
      },
      {
        id: "troubleshooting-20",
        title: "Excel Model Produces Incorrect Calculations",
        note: "افحص مراجع الخلايا والمعادلات ونطاقات البيانات والخلايا المخفية وإعدادات الحساب، واختبر النموذج باستخدام مدخلات معروفة وتحقق من النتائج يدويًا.",
      },
      {
        id: "troubleshooting-21",
        title: "Power BI Dashboard Shows Different Results from Excel",
        note: "راجع مصادر البيانات ووقت التحديث وتعريف المقاييس وعلاقات الجداول وفلاتر التقرير وDAX Measures، ثم وحّد قواعد الحساب والتعريفات بين الأدوات.",
      },
      {
        id: "troubleshooting-22",
        title: "Financial KPIs Have Conflicting Definitions",
        note: "حدد التعريف الرياضي ومصدر البيانات والفترة وطريقة القياس لكل مؤشر، واتفق مع الإدارة على قاموس موحد للمؤشرات قبل المقارنة أو إعداد التقارير.",
      },
      {
        id: "troubleshooting-23",
        title: "Company Performance Differs Significantly from Competitors",
        note: "تحقق من قابلية المقارنة بين الشركات واختلاف القطاعات والسياسات المحاسبية والهيكل التمويلي والفترات المالية، ثم افصل بين الفروق التشغيلية والفروق الناتجة عن طريقة العرض.",
      },
      {
        id: "troubleshooting-24",
        title: "Economic Changes Disrupt Financial Assumptions",
        note: "راجع تأثير التضخم وأسعار الفائدة والعملات وأسعار المواد الخام على الافتراضات، وحدّث السيناريوهات والتوقعات بدل الاستمرار في استخدام بيانات لم تعد تمثل ظروف السوق.",
      },
      {
        id: "troubleshooting-25",
        title: "Foreign Exchange Movements Reduce Profitability",
        note: "حلل الإيرادات والمصروفات والديون والمشتريات بالعملات المختلفة، وحدد صافي التعرض للعملة، واختبر أثر تغير أسعار الصرف على الربحية والتدفقات النقدية.",
      },
      {
        id: "troubleshooting-26",
        title: "Capital Investment Project Has Negative NPV",
        note: "راجع التدفقات النقدية والتكاليف الاستثمارية والتشغيلية ومعدل الخصم والقيمة النهائية، واختبر فرص تحسين المشروع أو إعادة هيكلته أو تأجيله دون تغيير الافتراضات لمجرد الوصول إلى نتيجة إيجابية.",
      },
      {
        id: "troubleshooting-27",
        title: "Acquisition Valuation Is Higher Than Expected",
        note: "راجع توقعات النمو والهوامش والتدفقات النقدية والديون والمخاطر والافتراضات المتعلقة بالتآزر، وقارن قيمة الشركة بنتائج طرق تقييم مستقلة لتحديد مصدر الارتفاع.",
      },
      {
        id: "troubleshooting-28",
        title: "Management Rejects the Financial Analysis",
        note: "راجع مدى ارتباط التحليل بالسؤال الإداري، وتأكد من دقة البيانات ووضوح الافتراضات، ثم أعد عرض النتائج بلغة الأعمال مع توضيح الأثر المالي والبدائل والتوصية.",
      },
      {
        id: "troubleshooting-29",
        title: "Financial Reports Are Too Complex for Executives",
        note: "اختصر التفاصيل غير الضرورية وابدأ بالنتيجة والأثر والمخاطر والقرار المطلوب، واستخدم الرسوم والمؤشرات والتفسيرات المختصرة مع إبقاء الجداول التفصيلية كملاحق.",
      },
      {
        id: "troubleshooting-30",
        title: "Financial Analysis Does Not Lead to Business Action",
        note: "حوّل النتائج إلى توصيات محددة تتضمن الإجراء والمسؤول والموعد والأثر المتوقع ومؤشر قياس النجاح، ثم تابع التنفيذ وقارن النتائج الفعلية بالأثر المتوقع.",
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
          title: "Review Financial Data and Reporting Requests",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يبدأ اليوم بمراجعة طلبات مدير التحليل المالي أو فريق FP&A، وتحديد التقارير والبيانات المطلوبة والفترات الزمنية، ثم يجمع الملفات من ERP وExcel ومصادر الشركة المعتمدة.",
        },
        {
          id: "junior-day-2",
          title: "Collect and Validate Financial Statements",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
          note: "يجمع قوائم الدخل والمركز المالي والتدفقات النقدية، ويتأكد من اكتمال الفترات واتساق الأرقام والتصنيفات، ويقارن الإجماليات بالمصادر الأصلية قبل استخدامها في التحليل.",
        },
        {
          id: "junior-day-3",
          title: "Update Financial Analysis Spreadsheets",
          url: "https://support.microsoft.com/en-us/excel",
          note: "يحدّث ملفات Excel بالنتائج المالية الجديدة، ويراجع المعادلات ومراجع الخلايا والجداول المحورية، ويتأكد من أن التحديث لم يؤثر على الحسابات أو التقارير المرتبطة.",
        },
        {
          id: "junior-day-4",
          title: "Calculate Financial Ratios",
          url: "https://www.wallstreetprep.com/knowledge/financial-ratios/",
          note: "يحسب مؤشرات السيولة والربحية والكفاءة والرفع المالي، ويقارنها بالفترات السابقة والموازنة، ثم يجهز ملاحظات أولية عن التغيرات الملحوظة.",
        },
        {
          id: "junior-day-5",
          title: "Prepare Revenue and Expense Analysis",
          url: "https://www.accountingcoach.com/managerial-accounting/explanation",
          note: "يحلل الإيرادات والمصروفات حسب المنتج أو الإدارة أو الفترة، ويحدد أكبر الزيادات والانخفاضات، ويجمع البيانات الداعمة التي يحتاجها المحلل الأقدم لتفسير النتائج.",
        },
        {
          id: "junior-day-6",
          title: "Support Budget vs Actual Reporting",
          url: "https://www.accountingtools.com/articles/budget-to-actual-variance-analysis",
          note: "يقارن الأرقام الفعلية بالموازنة المعتمدة، ويحسب الانحرافات والنسب، ويرتب البنود حسب حجم التأثير، ثم يرسل الاستفسارات إلى الإدارات المعنية لاستكمال التفسير.",
        },
        {
          id: "junior-day-7",
          title: "Update Financial Forecast Inputs",
          url: "https://www.wallstreetprep.com/knowledge/financial-modeling/",
          note: "يجمع المدخلات الجديدة المتعلقة بالمبيعات والأسعار والتكاليف والرواتب والاستثمارات، ويتأكد من توثيق مصدر كل افتراض، ثم يحدّث ملفات التوقعات تحت إشراف المحلل المسؤول.",
        },
        {
          id: "junior-day-8",
          title: "Monitor Cash Flow and Working Capital",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
          note: "يتابع أرصدة العملاء والموردين والمخزون والمدفوعات والتحصيلات، ويحدّث جداول التدفقات النقدية ورأس المال العامل، ويرفع أي تغير غير معتاد.",
        },
        {
          id: "junior-day-9",
          title: "Collect Competitor and Market Financial Data",
          url: "https://www.sec.gov/edgar/search/",
          note: "يجمع البيانات المنشورة عن المنافسين والقطاع، مثل الإيرادات والهوامش والديون والنمو، ويسجل مصادر البيانات وتواريخها حتى تكون المقارنة قابلة للتحقق.",
        },
        {
          id: "junior-day-10",
          title: "Maintain Financial Dashboards",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يحدّث تقارير Power BI أو Excel بمؤشرات الأداء الجديدة، ويتأكد من تحديث البيانات وصحة الرسوم والفلاتر وتعريف المؤشرات قبل مشاركة التقرير.",
        },
        {
          id: "junior-day-11",
          title: "Support Financial Modeling Activities",
          url: "https://corporatefinanceinstitute.com/resources/financial-modeling/financial-modeling-guide/",
          note: "يساعد في تحديث الافتراضات والجداول التاريخية ونماذج الإيرادات والتكاليف، ويتحقق من صحة المعادلات والروابط بين أوراق العمل، ثم يوثق التغييرات.",
        },
        {
          id: "junior-day-12",
          title: "Investigate Unusual Financial Variances",
          url: "https://www.accountingtools.com/articles/variance-analysis",
          note: "يتتبع البنود التي تظهر انحرافات كبيرة، ويراجع المعاملات والتقارير التشغيلية والمستندات المتاحة، ثم يجهز تحليلًا أوليًا يوضح ما تم اكتشافه وما يحتاج إلى استفسار.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Financial Reports and Presentation Materials",
          url: "https://support.microsoft.com/en-us/powerpoint",
          note: "ينظم الجداول والرسوم والنتائج في تقرير أو عرض تقديمي، ويتأكد من صحة الأرقام والعناوين والفترات والتعليقات قبل إرساله للمحلل الأقدم للمراجعة.",
        },
        {
          id: "junior-day-14",
          title: "Document Findings and Close Daily Tasks",
          url: "https://support.microsoft.com/en-us/excel",
          note: "يوثق مصادر البيانات والافتراضات والنتائج والملاحظات المفتوحة، ويحدّث حالة المهام والتقارير، ويحدد المعلومات الناقصة التي يجب متابعتها في اليوم التالي.",
        },
      ],
      senior: [
        {
          id: "senior-day-1",
          title: "Review Business Performance and Financial Priorities",
          url: "https://www.corporatefinanceinstitute.com/resources/management/financial-analysis/",
          note: "يبدأ اليوم بمراجعة نتائج الشركة ومؤشرات الأداء الرئيسية، ويحدد الموضوعات المالية التي تحتاج إلى تحليل أعمق، مثل انخفاض الهامش أو تراجع السيولة أو تغير توقعات الإيرادات.",
        },
        {
          id: "senior-day-2",
          title: "Lead Monthly Financial Performance Analysis",
          url: "https://www.accountingtools.com/articles/financial-statement-analysis",
          note: "يقود تحليل النتائج الشهرية، ويراجع الإيرادات والتكاليف والربحية والتدفقات النقدية مقارنة بالموازنة والفترات السابقة، ويحدد الأسباب الجوهرية للانحرافات بالتنسيق مع الإدارات.",
        },
        {
          id: "senior-day-3",
          title: "Review Financial Models and Forecast Assumptions",
          url: "https://corporatefinanceinstitute.com/resources/financial-modeling/financial-modeling-guide/",
          note: "يراجع النماذج المالية وتوقعات الإيرادات والتكاليف والهوامش ورأس المال العامل، ويتحدى الافتراضات غير المدعومة، ويتأكد من اتساق النموذج مع واقع السوق وخطة الشركة.",
        },
        {
          id: "senior-day-4",
          title: "Manage Budgeting and Forecasting Discussions",
          url: "https://www.wallstreetprep.com/knowledge/budgeting-and-forecasting/",
          note: "يجتمع مع مسؤولي الإدارات لمراجعة الموازنات والاحتياجات التشغيلية وخطط التوظيف والاستثمارات، ويوازن بين الأهداف والموارد المتاحة، ويحل التعارضات بين التوقعات والقدرة التشغيلية.",
        },
        {
          id: "senior-day-5",
          title: "Analyze Revenue Drivers and Profitability",
          url: "https://www.corporatefinanceinstitute.com/resources/management/profitability-ratios/",
          note: "يدرس مصادر الإيرادات ومزيج المنتجات والعملاء والأسعار والخصومات وتكلفة المبيعات، ويحدد العوامل المؤثرة على الهوامش والربحية، ويقدم توصيات قابلة للتنفيذ.",
        },
        {
          id: "senior-day-6",
          title: "Review Cash Flow and Liquidity Risks",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
          note: "يراجع توقعات السيولة والتمويل ورأس المال العامل والاستحقاقات القادمة، ويحدد فترات العجز المحتملة، ويناقش البدائل مع الخزينة والإدارة المالية.",
        },
        {
          id: "senior-day-7",
          title: "Conduct Financial Scenario and Sensitivity Analysis",
          url: "https://www.wallstreetprep.com/knowledge/sensitivity-analysis/",
          note: "يختبر تأثير التغير في الأسعار والتضخم والفائدة والعملات وحجم المبيعات على النتائج، ويقارن السيناريو الأساسي والمتفائل والمتشائم لتوضيح المخاطر والخيارات.",
        },
        {
          id: "senior-day-8",
          title: "Evaluate Investment and Capital Expenditure Proposals",
          url: "https://www.corporatefinanceinstitute.com/resources/valuation/net-present-value-npv/",
          note: "يدرس طلبات الاستثمار والمشروعات الرأسمالية، ويراجع التدفقات النقدية وNPV وIRR وفترة الاسترداد والمخاطر، ثم يقدم تقييمًا ماليًا يدعم قرار الاستثمار.",
        },
        {
          id: "senior-day-9",
          title: "Perform Company Valuation and Strategic Financial Analysis",
          url: "https://www.wallstreetprep.com/knowledge/dcf-model-training-free-guide/",
          note: "يعمل على تقييم الشركات أو وحدات الأعمال باستخدام DCF والمضاعفات السوقية، ويراجع تكلفة رأس المال والتوقعات والديون والنقدية والافتراضات الجوهرية.",
        },
        {
          id: "senior-day-10",
          title: "Benchmark Financial Performance Against Competitors",
          url: "https://www.sec.gov/edgar/search/",
          note: "يقارن الأداء المالي للشركة بالمنافسين ومؤشرات القطاع، ويفسر الفروق في النمو والهوامش والديون والكفاءة، ويحدد فرص تحسين الأداء والميزة التنافسية.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate with Accounting and Business Teams",
          url: "https://www.accountingtools.com/articles/management-accounting",
          note: "يناقش الفروق بين النتائج المحاسبية والبيانات التشغيلية مع فريق المحاسبة والمبيعات والتشغيل، ويتأكد من توحيد التعريفات ومصادر البيانات قبل إصدار التحليل للإدارة.",
        },
        {
          id: "senior-day-12",
          title: "Review Financial Dashboards and Analytical Outputs",
          url: "https://learn.microsoft.com/en-us/power-bi/guidance/",
          note: "يراجع لوحات المعلومات والنماذج والتقارير التي أعدها الفريق، ويتأكد من دقة المقاييس ومصادر البيانات والرسائل التحليلية، ويطلب تحسينات عندما لا تدعم المخرجات القرار.",
        },
        {
          id: "senior-day-13",
          title: "Present Financial Insights to Management",
          url: "https://www.corporatefinanceinstitute.com/resources/management/management-reporting/",
          note: "يعرض نتائج التحليل على المدير المالي أو الإدارة التنفيذية، ويركز على أسباب التغيرات والمخاطر والتوقعات والقرارات المطلوبة، ويجيب عن الاستفسارات باستخدام الأدلة والأرقام.",
        },
        {
          id: "senior-day-14",
          title: "Review Financing and Capital Structure",
          url: "https://www.corporatefinanceinstitute.com/resources/capital-markets/capital-structure/",
          note: "يحلل هيكل الديون وحقوق الملكية وتكلفة التمويل وتغطية الفوائد ومواعيد الاستحقاق، ويقيّم أثر خيارات التمويل على المخاطر والسيولة وقيمة الشركة.",
        },
        {
          id: "senior-day-15",
          title: "Supervise Financial Analysis Projects",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يوزع مشروعات التحليل على أعضاء الفريق، ويراجع جودة البيانات والمنهجيات والنماذج، ويتابع المواعيد، ويوجه المحللين الأقل خبرة في معالجة المشكلات الفنية.",
        },
        {
          id: "senior-day-16",
          title: "Investigate Material Financial Risks and Performance Issues",
          url: "https://www.corporatefinanceinstitute.com/resources/management/financial-risk/",
          note: "يتولى تحليل الحالات الجوهرية مثل الانخفاض المفاجئ في الربحية أو ارتفاع تكلفة التمويل أو تدهور التحصيل، ويحدد السبب الجذري والسيناريوهات والإجراءات المقترحة.",
        },
        {
          id: "senior-day-17",
          title: "Improve Financial Analysis Processes and Automation",
          url: "https://learn.microsoft.com/en-us/power-query/",
          note: "يراجع طرق جمع البيانات وإعداد التقارير والنماذج، ويحدد فرص استخدام SQL وPython وPower Query وPower BI لتقليل العمل اليدوي وتحسين الدقة وسرعة إصدار النتائج.",
        },
        {
          id: "senior-day-18",
          title: "Align Financial Analysis with Strategic Decisions",
          url: "https://www.corporatefinanceinstitute.com/resources/management/strategic-financial-management/",
          note: "يختتم اليوم بمراجعة أثر النتائج المالية على خطط الشركة، ويناقش مع الإدارة أولويات النمو والاستثمار وخفض التكاليف والتمويل، ويحدد التحليلات المطلوبة لدعم القرارات القادمة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Financial Research",
          description:
            "استخدام AI للبحث المالي، وفهم الأسواق والشركات والقطاعات، والتحقق من المعايير والافتراضات المستخدمة في التحليل.",
          days: [
            {
              id: "financial-analyst-research-1",
              title: "Financial Statements and Industry Research",
              url: "https://www.sec.gov/edgar/search/",
              note: "يستخدم AI لتلخيص القوائم المالية والتقارير السنوية والإفصاحات المنشورة للشركات، واستخراج الإيرادات والهوامش والديون والتدفقات النقدية. لازم يراجع الأرقام في التقرير الأصلي قبل اعتمادها.",
            },
            {
              id: "financial-analyst-research-2",
              title: "Market and Economic Intelligence",
              url: "https://www.imf.org/en/Publications",
              note: "يبحث عن تأثير التضخم وأسعار الفائدة والعملات والنمو الاقتصادي على القطاع والشركة. يطلب من AI تجميع المؤشرات الاقتصادية وربطها بمصادرها وتواريخها، بدل الاعتماد على ملخصات غير موثقة.",
            },
            {
              id: "financial-analyst-research-3",
              title: "Competitor Financial Benchmarking Research",
              url: "https://www.sec.gov/edgar/search/",
              note: "يجمع بيانات المنافسين ويستخدم AI لتنظيمها في مقارنة موحدة تشمل Revenue Growth وGross Margin وEBITDA Margin وDebt Ratios، مع توضيح اختلاف الفترات والتعريفات المحاسبية.",
            },
            {
              id: "financial-analyst-research-4",
              title: "Financial Standards and Accounting Research",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/",
              note: "يستخدم AI لفهم المعايير المحاسبية التي تؤثر على قراءة القوائم المالية، ويطلب منه تحديد المعيار والفقرة والمصدر الرسمي، ثم يرجع للنص الأصلي عند تفسير أي معالجة محاسبية.",
            },
            {
              id: "financial-analyst-research-5",
              title: "Industry Drivers and Business Model Research",
              url: "https://www.corporatefinanceinstitute.com/resources/",
              note: "يبحث عن العوامل التي تحرك إيرادات وتكاليف القطاع، مثل حجم الطلب والأسعار ومعدل الاحتفاظ بالعملاء وتكلفة المواد والطاقة. يستخدم AI لبناء قائمة Drivers يجب اختبارها بالبيانات الفعلية.",
            },
            {
              id: "financial-analyst-research-6",
              title: "Financial Modeling Methodology Research",
              url: "https://www.wallstreetprep.com/knowledge/financial-modeling/",
              note: "يبحث عن منهجيات بناء نماذج الإيرادات والتكاليف والتدفقات النقدية والتقييم، ويستخدم AI لمقارنة طرق الحساب واكتشاف الافتراضات التي تحتاج إلى توثيق.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Financial Analysis",
          description:
            "استخدام AI في تحليل البيانات المالية، اكتشاف الانحرافات، تفسير الأداء، واختبار السيناريوهات. تظل الأرقام والمعادلات قابلة للمراجعة والتحقق.",
          days: [
            {
              id: "financial-analyst-analysis-1",
              title: "Financial Statements Analysis",
              url: "https://www.microsoft.com/en-us/microsoft-365/excel",
              note: "يرفع البيانات المسموح بمشاركتها ويستخدم AI لتنظيم تحليل Income Statement وBalance Sheet وCash Flow Statement، واستخراج التغيرات المهمة بين الفترات، ثم يطابق النتائج مع القوائم الأصلية.",
            },
            {
              id: "financial-analyst-analysis-2",
              title: "Financial Ratio Analysis",
              url: "https://www.wallstreetprep.com/knowledge/financial-ratios/",
              note: "يستخدم AI لمراجعة حسابات Liquidity وProfitability وEfficiency وLeverage Ratios، ومقارنة النتائج تاريخيًا وبالمنافسين. لا يعتمد على النسبة دون التأكد من البسط والمقام وتعريف المؤشر.",
            },
            {
              id: "financial-analyst-analysis-3",
              title: "Budget vs Actual Variance Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحلل الفروق بين Actual وBudget وPrior Period، ويطلب من AI ترتيب الانحرافات حسب القيمة والنسبة والأهمية، واقتراح الأسئلة التي يجب توجيهها للإدارات لمعرفة الأسباب.",
            },
            {
              id: "financial-analyst-analysis-4",
              title: "Revenue and Profitability Driver Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/profitability-ratios/",
              note: "يستخدم AI لتقسيم الإيرادات والربحية حسب المنتج والعميل والمنطقة وقناة البيع، وتحليل أثر السعر والكمية ومزيج المبيعات والخصومات وتكلفة المبيعات على هامش الربح.",
            },
            {
              id: "financial-analyst-analysis-5",
              title: "Cash Flow and Working Capital Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
              note: "يحلل حركة النقدية وAccounts Receivable وAccounts Payable وInventory، ويستخدم AI لتحديد التغيرات في DSO وDPO وDIO وCash Conversion Cycle، واكتشاف مصادر الضغط على السيولة.",
            },
            {
              id: "financial-analyst-analysis-6",
              title: "Financial Forecasting and Predictive Analysis",
              url: "https://www.python.org/",
              note: "يستخدم AI وPython لتحليل البيانات التاريخية وبناء توقعات للإيرادات والتكاليف والتدفقات النقدية، مع اختبار موسمية النشاط والاتجاهات والتغيرات غير الطبيعية. يقارن التوقعات بالنتائج الفعلية.",
            },
            {
              id: "financial-analyst-analysis-7",
              title: "Scenario and Sensitivity Analysis",
              url: "https://www.wallstreetprep.com/knowledge/sensitivity-analysis/",
              note: "يطلب من AI بناء سيناريوهات Base وUpside وDownside، واختبار تأثير تغير المبيعات والأسعار والتكاليف والفائدة والعملات على EBITDA وNet Income وCash Flow.",
            },
            {
              id: "financial-analyst-analysis-8",
              title: "Financial Model Audit and Error Detection",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يستخدم AI لمراجعة منطق النموذج المالي، واكتشاف المعادلات غير المتسقة والخلايا الثابتة غير المبررة ومشكلات الربط بين الأوراق. يختبر النتائج يدويًا ولا يعتبر مراجعة AI بديلًا عن Model Audit.",
            },
            {
              id: "financial-analyst-analysis-9",
              title: "Investment Appraisal and Valuation Analysis",
              url: "https://www.wallstreetprep.com/knowledge/dcf-model-training-free-guide/",
              note: "يساعد AI في مراجعة افتراضات DCF وNPV وIRR وWACC، واختبار تأثير تغير معدلات النمو والخصم والتدفقات النقدية على التقييم. المحلل مسؤول عن اختيار الافتراضات والتحقق منها.",
            },
            {
              id: "financial-analyst-analysis-10",
              title: "Financial Risk and Anomaly Detection",
              url: "https://www.python.org/",
              note: "يستخدم Python وAI لاكتشاف المعاملات أو الاتجاهات المالية غير المعتادة، مثل ارتفاع المصروفات فجأة أو تراجع هامش منتج أو زيادة الديون قصيرة الأجل، ثم يحقق في الأسباب من المصادر التشغيلية.",
            },
            {
              id: "financial-analyst-analysis-11",
              title: "Financial Data Segmentation and Profitability Analysis",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "يستخدم Power Query وAI لتجميع البيانات وتحليل الربحية حسب العملاء والمنتجات والفروع والقنوات، وتحديد القطاعات التي تحقق أعلى مساهمة أو تستهلك موارد دون عائد مناسب.",
            },
            {
              id: "financial-analyst-analysis-12",
              title: "Financial KPI and Performance Trend Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحلل اتجاهات KPIs المالية عبر الفترات، ويطلب من AI تفسير العلاقات بين المؤشرات مثل Revenue Growth وGross Margin وOperating Margin وFree Cash Flow، مع التمييز بين الارتباط والسببية.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Financial Deliverables",
          description:
            "استخدام AI لإعداد مخرجات المحلل المالي الفعلية: التقارير والنماذج والعروض والتوصيات والمذكرات التحليلية.",
          days: [
            {
              id: "financial-analyst-production-1",
              title: "Monthly Financial Performance Report",
              url: "https://support.microsoft.com/en-us/word",
              note: "يستخدم AI لإعداد مسودة التقرير المالي الشهري التي تشمل Executive Summary وRevenue وExpenses وProfitability وCash Flow وKey Variances. يراجع الأرقام ويضيف تفسيرًا مدعومًا بالأدلة قبل التسليم.",
            },
            {
              id: "financial-analyst-production-2",
              title: "Budget vs Actual Analysis Report",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يجهز جدول Budget vs Actual يوضح Budget وActual وVariance وVariance %، ويستخدم AI لصياغة تعليقات لكل انحراف جوهري، مع تحديد السبب المؤكد وما زال يحتاج إلى تحقق.",
            },
            {
              id: "financial-analyst-production-3",
              title: "Financial Forecast Model",
              url: "https://corporatefinanceinstitute.com/resources/financial-modeling/financial-modeling-guide/",
              note: "يستعين بـ AI في بناء وتوثيق هيكل التوقعات المالية، بما يشمل Revenue Forecast وCost Forecast وWorking Capital وCash Flow Forecast، مع فصل المدخلات والافتراضات والمعادلات والنتائج.",
            },
            {
              id: "financial-analyst-production-4",
              title: "Financial Dashboard and Management Reporting",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يستخدم AI للمساعدة في تحديد KPIs وتصميم هيكل لوحة المعلومات وكتابة DAX أو Power Query عند الحاجة، ثم يختبر الفلاتر ومصادر البيانات واتساق المؤشرات قبل النشر.",
            },
            {
              id: "financial-analyst-production-5",
              title: "Financial Modeling Documentation",
              url: "https://www.wallstreetprep.com/knowledge/financial-modeling/",
              note: "يجهز مستند Model Documentation يشرح مصادر البيانات والافتراضات والمعادلات والسيناريوهات وحدود النموذج، حتى يستطيع محلل آخر مراجعة النموذج وتحديثه.",
            },
            {
              id: "financial-analyst-production-6",
              title: "Investment Analysis and Business Case",
              url: "https://www.corporatefinanceinstitute.com/resources/valuation/net-present-value-npv/",
              note: "يستخدم AI في تنظيم Investment Proposal وتحويل التحليل إلى Business Case يشمل التكلفة الأولية والتدفقات النقدية وNPV وIRR وفترة الاسترداد والمخاطر والافتراضات.",
            },
            {
              id: "financial-analyst-production-7",
              title: "Company Valuation Report",
              url: "https://www.wallstreetprep.com/knowledge/dcf-model-training-free-guide/",
              note: "يستخدم AI في تنظيم تقرير التقييم الذي يشمل DCF وComparable Company Analysis وValuation Range وSensitivity Analysis، مع توضيح مصادر البيانات والافتراضات وحدود التقييم.",
            },
            {
              id: "financial-analyst-production-8",
              title: "Financial Insights Executive Presentation",
              url: "https://support.microsoft.com/en-us/powerpoint",
              note: "يحول نتائج التحليل إلى عرض للإدارة يركز على ما حدث، ولماذا حدث، وما المتوقع، وما القرار المطلوب. يستخدم AI لتبسيط الرسائل والرسوم دون إخفاء المخاطر أو تغيير معنى الأرقام.",
            },
            {
              id: "financial-analyst-production-9",
              title: "Competitor Benchmarking Report",
              url: "https://www.sec.gov/edgar/search/",
              note: "يعد تقرير مقارنة يوضح أداء الشركة مقابل المنافسين في النمو والهوامش والربحية والديون والكفاءة، ويستخدم AI لصياغة الاستنتاجات مع مراعاة اختلاف أحجام الشركات والفترات المحاسبية.",
            },
            {
              id: "financial-analyst-production-10",
              title: "Financial Recommendations and Decision Memo",
              url: "https://www.corporatefinanceinstitute.com/resources/management/financial-analysis/",
              note: "يحول التحليل إلى مذكرة قرار تشمل المشكلة والبيانات والأسباب والبدائل والأثر المالي والمخاطر والتوصية. يوضح ما هو مثبت وما هو افتراض وما يحتاج إلى موافقة الإدارة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Financial Workflow Automation",
          description:
            "أتمتة جمع البيانات وتحديث التقارير ومراقبة المؤشرات والتنبيهات، مع الحفاظ على ضوابط الوصول ومراجعة النتائج المالية.",
          days: [
            {
              id: "financial-analyst-automation-1",
              title: "Automated Financial Data Collection",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "يبني Power Query workflows لجمع البيانات من ملفات Excel ومصادر الشركة المعتمدة، وتوحيد الأعمدة والتواريخ والتصنيفات، بدل نسخ البيانات يدويًا كل شهر.",
            },
            {
              id: "financial-analyst-automation-2",
              title: "Automated Financial Reporting Refresh",
              url: "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data",
              note: "يضبط تحديث مصادر بيانات التقارير ولوحات Power BI، ويتابع فشل التحديث أو نقص البيانات، ولا ينشر التقرير قبل مراجعة اكتمال البيانات وصحة النتائج.",
            },
            {
              id: "financial-analyst-automation-3",
              title: "Budget Variance Alert System",
              url: "https://n8n.io/",
              note: "يبني Workflow يراقب الانحرافات عن الموازنة ويرسل تنبيهًا عند تجاوز Threshold مع اسم البند والقيمة والنسبة والفترة والمسؤول عن المتابعة.",
            },
            {
              id: "financial-analyst-automation-4",
              title: "Cash Flow Monitoring and Alerts",
              url: "https://n8n.io/",
              note: "يربط بيانات التدفقات النقدية والتحصيلات والمدفوعات المسموح بها، ويصدر تنبيهات عند انخفاض الرصيد المتوقع أو اقتراب استحقاقات كبيرة، لتبدأ مراجعة فريق الخزينة.",
            },
            {
              id: "financial-analyst-automation-5",
              title: "Automated Financial KPI Monitoring",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "ينشئ متابعة دورية لمؤشرات مثل Gross Margin وOperating Margin وDSO وDebt-to-Equity، ويرسل إشعارات عند خروج المؤشر عن النطاق المحدد.",
            },
            {
              id: "financial-analyst-automation-6",
              title: "Financial Data Quality Validation",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "يطبق قواعد تحقق آلية لاكتشاف القيم المفقودة والتكرارات والتواريخ غير الصحيحة واختلاف إجماليات البيانات، ويحول الأخطاء إلى Exception Report قبل بدء التحليل.",
            },
            {
              id: "financial-analyst-automation-7",
              title: "Automated Scenario Model Updates",
              url: "https://www.python.org/",
              note: "يستخدم Python لتحديث سيناريوهات النمو والتكاليف والأسعار وفق مدخلات معتمدة، ثم ينتج مقارنة موحدة بين Base وUpside وDownside مع حفظ نسخة من كل تشغيل.",
            },
            {
              id: "financial-analyst-automation-8",
              title: "Automated Financial Report Distribution",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يجهز Workflow لتوزيع التقارير المعتمدة على أصحاب الصلاحية، مع تسجيل وقت الإصدار والإصدار المستخدم والمستلمين، ومنع إرسال ملفات مالية حساسة لأشخاص غير مصرح لهم.",
            },
            {
              id: "financial-analyst-automation-9",
              title: "Financial Analysis Task and Deadline Tracking",
              url: "https://n8n.io/",
              note: "يؤتمت متابعة مواعيد إغلاق التقارير والتوقعات والموازنات، ويرسل تذكيرات بالمهام المتأخرة والبيانات الناقصة، ويحدث حالة التنفيذ بناءً على ردود أصحاب المهام.",
            },
            {
              id: "financial-analyst-automation-10",
              title: "Financial Analysis Workflow Integration",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يربط مصادر البيانات وExcel وPower BI وأنظمة المهام في دورة عمل موحدة، مع تسجيل الأخطاء وحفظ سجل التشغيل واشتراط موافقة المسؤول قبل أي إجراء يؤثر على السجلات المالية.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Financial Analysis Applications",
          description:
            "بناء تطبيقات داخلية صغيرة تساعد المحلل المالي في تنفيذ التحليل ومتابعة المؤشرات وتجهيز التقارير دون الحاجة لبناء نظام مالي كامل.",
          days: [
            {
              id: "financial-analyst-app-1",
              title: "Financial Analysis Workspace",
              url: "https://lovable.dev/",
              note: "يبني تطبيقًا يجمع ملفات التحليل والتقارير والافتراضات والنتائج في Workspace واحدة، مع إمكانية تحديد الفترة والشركة ومصدر البيانات وحالة المراجعة.",
            },
            {
              id: "financial-analyst-app-2",
              title: "Budget vs Actual Analysis App",
              url: "https://lovable.dev/",
              note: "ينشئ أداة ترفع Budget وActual وتعرض الانحرافات حسب الإدارة والبند والفترة، مع تصنيف البنود حسب الأهمية وإمكانية إضافة تفسير المسؤول عن كل انحراف.",
            },
            {
              id: "financial-analyst-app-3",
              title: "Financial Ratio Calculator",
              url: "https://bolt.new/",
              note: "يبني تطبيقًا لحساب نسب السيولة والربحية والكفاءة والرفع المالي، مع عرض المعادلة ومصدر كل مدخل وتاريخ البيانات والتنبيه عند نقص أي قيمة.",
            },
            {
              id: "financial-analyst-app-4",
              title: "Financial Forecast and Scenario Simulator",
              url: "https://lovable.dev/",
              note: "ينشئ أداة لتعديل افتراضات الإيرادات والتكاليف والأسعار والنمو ومشاهدة تأثيرها على الأرباح والتدفقات النقدية، مع مقارنة السيناريوهات وحفظ الافتراضات المستخدمة.",
            },
            {
              id: "financial-analyst-app-5",
              title: "Cash Flow and Working Capital Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يبني Dashboard تعرض Cash Position وReceivables وPayables وInventory وWorking Capital، مع اتجاهات زمنية وتنبيهات بالمخاطر التي تحتاج مراجعة.",
            },
            {
              id: "financial-analyst-app-6",
              title: "Financial Model Review Assistant",
              url: "https://bolt.new/",
              note: "ينشئ أداة لمراجعة هيكل النموذج المالي وتوثيق الافتراضات وتحديد الخلايا التي تحتاج مراجعة، وإظهار نتائج اختبارات الاتساق دون تعديل النموذج الأصلي تلقائيًا.",
            },
            {
              id: "financial-analyst-app-7",
              title: "Competitor Benchmarking Platform",
              url: "https://lovable.dev/",
              note: "يبني أداة تدخل فيها بيانات الشركة والمنافسين وتعرض المقارنة في النمو والهوامش والديون والربحية، مع تسجيل المصدر والفترة والتعريف المستخدم لكل مؤشر.",
            },
            {
              id: "financial-analyst-app-8",
              title: "Investment Appraisal Calculator",
              url: "https://bolt.new/",
              note: "ينشئ أداة لحساب NPV وIRR وPayback Period ومقارنة بدائل الاستثمار، مع اختبار الحساسية وإظهار تأثير كل افتراض على النتيجة.",
            },
            {
              id: "financial-analyst-app-9",
              title: "Financial Report Generator",
              url: "https://lovable.dev/",
              note: "يبني تطبيقًا يحول بيانات التحليل المعتمدة إلى تقرير منظم يشمل الجداول والرسوم والتعليقات، مع مراجعة بشرية قبل اعتماد التقرير أو مشاركته.",
            },
            {
              id: "financial-analyst-app-10",
              title: "Financial KPI Command Center",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "ينشئ مركز متابعة للإدارة المالية يجمع المؤشرات والاتجاهات والانحرافات والتنبيهات والتوقعات في شاشة واحدة، مع Drill-down للوصول إلى تفاصيل كل مؤشر.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Financial Analyst AI Copilot",
          description:
            "مساعد ذكي للمحلل المالي يتعامل مع مصادر البيانات والتقارير المصرح بها، ويساعد في التحليل والتفسير وإعداد المخرجات، مع إظهار مصدر كل معلومة وطلب مراجعة المحلل قبل اعتماد أي نتيجة.",
          days: [
            {
              id: "financial-analyst-agent-single-1",
              title: "Daily Financial Data and Performance Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يستقبل سؤال المحلل مثل: ما أهم التغيرات المالية هذا الشهر؟ يبحث في التقارير المتاحة، ويجمع المؤشرات ويعرض مصادر الأرقام والفترات ويحدد البيانات الناقصة.",
            },
            {
              id: "financial-analyst-agent-single-2",
              title: "Financial Variance Investigation Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "عند وجود انحراف كبير، يحدد البند والفترة والقيمة، ويقارن البيانات المتاحة ويقترح أسبابًا محتملة وأسئلة تحقق، لكنه لا يعرض السبب كحقيقة دون دليل.",
            },
            {
              id: "financial-analyst-agent-single-3",
              title: "Financial Forecasting Assistant",
              url: "https://www.python.org/",
              note: "يساعد في تحديث مدخلات التوقعات وتجهيز السيناريوهات ومقارنة النتائج التاريخية بالتوقعات، ويوضح الافتراضات التي تغيرت وأثرها على النتائج.",
            },
            {
              id: "financial-analyst-agent-single-4",
              title: "Financial Report Preparation Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يجهز مسودة التقرير المالي والعرض التنفيذي والتعليقات على الانحرافات، ويربط كل استنتاج بالجدول أو المصدر الذي يدعمه، ثم يرسلها للمحلل للمراجعة.",
            },
            {
              id: "financial-analyst-agent-single-5",
              title: "Financial Research and Decision Support Assistant",
              url: "https://www.perplexity.ai/",
              note: "يبحث في مصادر السوق والقطاع والتقارير المنشورة لدعم تحليل استثماري أو قرار مالي، ويفصل بين الحقائق المنشورة والافتراضات والتوصيات المحتملة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Financial Analysis System",
          description:
            "فريق من الوكلاء المتخصصين يعملون تحت إشراف Orchestrator واحد. كل Agent مسؤول عن جزء من التحليل المالي، ثم يتم تجميع النتائج في مخرجات موحدة قابلة للمراجعة.",
          agents: {
            financialDataAgent: {
              title: "Financial Data Collection Agent",
              description:
                "مسؤول عن تجميع البيانات المالية وتوحيدها والتحقق من اكتمالها ومصادرها.",
              days: [
                {
                  id: "financial-analyst-agent-data-1",
                  title: "Collect and Standardize Financial Data",
                  url: "https://learn.microsoft.com/en-us/power-query/",
                  note: "يجمع البيانات من المصادر المعتمدة، ويوحد أسماء الحسابات والفترات والعملات والتصنيفات، ويجهز Data Quality Report يوضح النواقص والتكرارات والاختلافات.",
                },
              ],
            },

            financialStatementsAgent: {
              title: "Financial Statements Analysis Agent",
              description:
                "متخصص في قراءة القوائم المالية واستخراج المؤشرات والتغيرات الرئيسية.",
              days: [
                {
                  id: "financial-analyst-agent-statements-1",
                  title: "Analyze Financial Statements",
                  url: "https://www.sec.gov/edgar/search/",
                  note: "يحلل Income Statement وBalance Sheet وCash Flow Statement، ويقارن الفترات ويستخرج الاتجاهات والتغيرات الجوهرية، مع ربط كل رقم بمصدره.",
                },
              ],
            },

            financialRatiosAgent: {
              title: "Financial Ratios Agent",
              description:
                "مسؤول عن حساب النسب والمؤشرات المالية ومراجعة تعريفاتها واتجاهاتها.",
              days: [
                {
                  id: "financial-analyst-agent-ratios-1",
                  title: "Calculate and Interpret Financial Ratios",
                  url: "https://www.wallstreetprep.com/knowledge/financial-ratios/",
                  note: "يحسب النسب المالية ويقارنها بالفترات السابقة والمنافسين، ويوضح المعادلات والمدخلات ويكشف عن أي اختلاف في تعريف المؤشر بين الشركات.",
                },
              ],
            },

            varianceAnalysisAgent: {
              title: "Variance Analysis Agent",
              description:
                "متخصص في تحليل الفروق بين الموازنة والنتائج الفعلية وتحديد الانحرافات التي تحتاج إلى تحقيق.",
              days: [
                {
                  id: "financial-analyst-agent-variance-1",
                  title: "Investigate Budget and Actual Variances",
                  url: "https://www.accountingtools.com/articles/variance-analysis",
                  note: "يرتب الانحرافات حسب القيمة والنسبة والأهمية، ويحلل أسبابها المحتملة ويجهز قائمة استفسارات للإدارات المسؤولة، ويفصل بين السبب المثبت والفرضية.",
                },
              ],
            },

            revenueProfitabilityAgent: {
              title: "Revenue and Profitability Agent",
              description:
                "يحلل محركات الإيرادات والهوامش وربحية المنتجات والعملاء والقنوات.",
              days: [
                {
                  id: "financial-analyst-agent-profitability-1",
                  title: "Analyze Revenue Drivers and Margins",
                  url: "https://www.corporatefinanceinstitute.com/resources/management/profitability-ratios/",
                  note: "يحلل أثر السعر والكمية ومزيج المبيعات والخصومات والتكاليف على الإيرادات والهوامش، ويحدد المنتجات والعملاء الأعلى والأقل مساهمة.",
                },
              ],
            },

            cashFlowAgent: {
              title: "Cash Flow and Working Capital Agent",
              description:
                "يراقب التدفقات النقدية والسيولة ورأس المال العامل ومخاطر التحصيل والسداد.",
              days: [
                {
                  id: "financial-analyst-agent-cashflow-1",
                  title: "Monitor Liquidity and Working Capital",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
                  note: "يتابع Cash Flow وReceivables وPayables وInventory، ويحدد مؤشرات الضغط على السيولة والتغير في دورة تحويل النقدية، ويجهز تنبيهات للمحلل.",
                },
              ],
            },

            forecastingAgent: {
              title: "Financial Forecasting Agent",
              description:
                "متخصص في التوقعات المالية وتحليل الاتجاهات والسيناريوهات المستقبلية.",
              days: [
                {
                  id: "financial-analyst-agent-forecast-1",
                  title: "Build Financial Forecasts and Scenarios",
                  url: "https://www.python.org/",
                  note: "يحدث توقعات الإيرادات والتكاليف والتدفقات النقدية بناءً على المدخلات المعتمدة، ويقارن Base وUpside وDownside ويشرح حساسية النتائج لكل افتراض.",
                },
              ],
            },

            financialModelingAgent: {
              title: "Financial Modeling Agent",
              description:
                "يساعد في بناء ومراجعة النماذج المالية والتأكد من ترابط مكوناتها.",
              days: [
                {
                  id: "financial-analyst-agent-modeling-1",
                  title: "Build and Review Financial Models",
                  url: "https://www.wallstreetprep.com/knowledge/financial-modeling/",
                  note: "يساعد في تنظيم النموذج المالي وربط الجداول التاريخية والتوقعات والقوائم الثلاث، ويختبر المعادلات والروابط والافتراضات ويصدر قائمة بالملاحظات.",
                },
              ],
            },

            valuationAgent: {
              title: "Company Valuation Agent",
              description:
                "متخصص في تحليل التقييم المالي باستخدام DCF والمضاعفات السوقية.",
              days: [
                {
                  id: "financial-analyst-agent-valuation-1",
                  title: "Perform Company Valuation Analysis",
                  url: "https://www.wallstreetprep.com/knowledge/dcf-model-training-free-guide/",
                  note: "يساعد في تنظيم DCF وComparable Company Analysis، ويختبر WACC ومعدلات النمو والقيمة النهائية ومضاعفات السوق، ويعرض نطاق التقييم والافتراضات المؤثرة فيه.",
                },
              ],
            },

            investmentAnalysisAgent: {
              title: "Investment Analysis Agent",
              description:
                "يقيم المشروعات والاستثمارات الرأسمالية والبدائل المالية.",
              days: [
                {
                  id: "financial-analyst-agent-investment-1",
                  title: "Evaluate Investment Proposals",
                  url: "https://www.corporatefinanceinstitute.com/resources/valuation/net-present-value-npv/",
                  note: "يحلل التدفقات النقدية للمشروعات ويحسب NPV وIRR وPayback Period، ويقارن البدائل ويعرض المخاطر والافتراضات التي يجب مراجعتها قبل اتخاذ قرار الاستثمار.",
                },
              ],
            },

            competitorAnalysisAgent: {
              title: "Competitor Financial Benchmarking Agent",
              description:
                "يجمع ويقارن الأداء المالي للشركات المنافسة والقطاع.",
              days: [
                {
                  id: "financial-analyst-agent-competitor-1",
                  title: "Benchmark Competitor Financial Performance",
                  url: "https://www.sec.gov/edgar/search/",
                  note: "يجمع المؤشرات المالية المنشورة للمنافسين ويقارن النمو والهوامش والديون والكفاءة، مع توثيق المصادر وتواريخ البيانات واختلافات السياسات المحاسبية.",
                },
              ],
            },

            financialRiskAgent: {
              title: "Financial Risk Analysis Agent",
              description:
                "يراقب المخاطر المالية ويحلل تأثيرها المحتمل على الأداء والسيولة والتمويل.",
              days: [
                {
                  id: "financial-analyst-agent-risk-1",
                  title: "Identify and Analyze Financial Risks",
                  url: "https://www.corporatefinanceinstitute.com/resources/management/financial-risk/",
                  note: "يراقب مخاطر السيولة والائتمان وأسعار الفائدة والعملات والتكاليف، ويجهز Risk Register يوضح مستوى الخطر والمؤشرات المبكرة والأثر المالي المحتمل.",
                },
              ],
            },

            dashboardReportingAgent: {
              title: "Financial Dashboard and Reporting Agent",
              description:
                "مسؤول عن تجميع نتائج الوكلاء وتحويلها إلى تقارير ولوحات معلومات للإدارة.",
              days: [
                {
                  id: "financial-analyst-agent-reporting-1",
                  title: "Generate Financial Management Reports",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع المؤشرات والانحرافات والتوقعات من الوكلاء المتخصصين، وينظمها في Management Report وDashboard، ويتأكد من ظهور الفترة والمصدر وتعريف كل KPI.",
                },
              ],
            },

            financialResearchAgent: {
              title: "Financial Research Agent",
              description:
                "يجري الأبحاث المالية والاقتصادية والقطاعية ويدعم توثيق الافتراضات.",
              days: [
                {
                  id: "financial-analyst-agent-research-1",
                  title: "Research Economic and Industry Developments",
                  url: "https://www.imf.org/en/Publications",
                  note: "يتابع المؤشرات الاقتصادية وأخبار القطاع والتقارير المنشورة، ويحدد الأحداث التي قد تؤثر على توقعات الشركة، مع إرفاق المصدر والتاريخ وعدم اعتبار الأخبار وحدها دليلًا على الأثر المالي.",
                },
              ],
            },

            financialPresentationAgent: {
              title: "Executive Financial Communication Agent",
              description:
                "يحول النتائج المالية المعقدة إلى رسائل واضحة وعروض تنفيذية تدعم القرار.",
              days: [
                {
                  id: "financial-analyst-agent-presentation-1",
                  title: "Prepare Executive Financial Insights",
                  url: "https://support.microsoft.com/en-us/powerpoint",
                  note: "يحول النتائج إلى عرض للإدارة يوضح الأداء والأسباب والمخاطر والسيناريوهات والقرارات المطلوبة، ويتأكد من أن كل استنتاج مرتبط برقم أو مصدر موثق.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Financial Analysis Orchestrator Agent",
              description:
                "ينسق عمل الوكلاء، ويوزع المهام، ويجمع النتائج، ويكشف التعارضات قبل إعداد التقرير النهائي.",
              days: [
                {
                  id: "financial-analyst-agent-orchestrator-1",
                  title: "Coordinate End-to-End Financial Analysis",
                  url: "https://n8n.io/",
                  note: "يستقبل طلب التحليل، ويحدد البيانات المطلوبة، ويوزع المهام على Data وStatements وVariance وForecasting وValuation Agents، ثم يجمع النتائج ويكشف التعارضات ويجهز مسودة موحدة للمحلل المالي.",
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
      "Financial Analysis",
      "Financial Planning and Analysis (FP&A)",
      "Corporate Finance",
      "Financial Statement Analysis",
      "Income Statement Analysis",
      "Balance Sheet Analysis",
      "Cash Flow Statement Analysis",
      "Financial Reporting",
      "Financial Performance Analysis",
      "Financial Data Analysis",
      "Historical Financial Analysis",
      "Horizontal Analysis",
      "Vertical Analysis",
      "Trend Analysis",
      "Variance Analysis",
      "Budget vs Actual Analysis",
      "Financial Ratio Analysis",
      "Liquidity Analysis",
      "Profitability Analysis",
      "Solvency Analysis",
      "Efficiency Analysis",
      "Working Capital Analysis",
      "Revenue Analysis",
      "Cost Analysis",
      "Expense Analysis",
      "Gross Profit Analysis",
      "Operating Profit Analysis",
      "EBITDA Analysis",
      "Net Income Analysis",
      "Cost of Goods Sold Analysis",
      "Operating Expense Analysis",
      "Product Profitability Analysis",
      "Customer Profitability Analysis",
      "Business Unit Performance Analysis",
      "Financial Benchmarking",
      "Competitor Financial Analysis",
      "Industry Financial Analysis",
      "Financial Modeling",
      "Three-Statement Financial Modeling",
      "Integrated Financial Statements",
      "Financial Forecasting",
      "Revenue Forecasting",
      "Expense Forecasting",
      "Cash Flow Forecasting",
      "Rolling Forecasting",
      "Annual Budgeting",
      "Operating Budgeting",
      "Capital Budgeting",
      "Scenario Analysis",
      "Sensitivity Analysis",
      "What-If Analysis",
      "Financial Assumption Development",
      "Financial Model Validation",
      "Financial Model Auditing",
      "Financial Planning",
      "Long-Term Financial Planning",
      "Short-Term Financial Planning",
      "Business Performance Forecasting",
      "Financial Risk Analysis",
      "Credit Risk Analysis",
      "Foreign Exchange Risk Analysis",
      "Interest Rate Risk Analysis",
      "Debt Analysis",
      "Capital Structure Analysis",
      "Cost of Capital Analysis",
      "Weighted Average Cost of Capital (WACC)",
      "Investment Analysis",
      "Capital Expenditure Analysis",
      "Capital Expenditure Evaluation",
      "Investment Appraisal",
      "Net Present Value (NPV)",
      "Internal Rate of Return (IRR)",
      "Payback Period Analysis",
      "Discounted Cash Flow (DCF)",
      "Business Valuation",
      "Company Valuation",
      "Comparable Company Analysis",
      "Precedent Transactions Analysis",
      "Enterprise Value Analysis",
      "Equity Valuation",
      "Terminal Value Calculation",
      "Financial Due Diligence",
      "Mergers and Acquisitions Analysis",
      "Business Case Development",
      "Break-Even Analysis",
      "Contribution Margin Analysis",
      "Unit Economics",
      "Revenue Growth Analysis",
      "Pricing Analysis",
      "Profitability Forecasting",
      "Cash Conversion Cycle Analysis",
      "Days Sales Outstanding (DSO)",
      "Days Inventory Outstanding (DIO)",
      "Days Payable Outstanding (DPO)",
      "Financial KPI Development",
      "Financial Dashboard Development",
      "Management Reporting",
      "Executive Financial Reporting",
      "Financial Insights Communication",
      "Financial Recommendation Development",
      "Financial Data Collection",
      "Financial Data Cleaning",
      "Financial Data Validation",
      "Data Reconciliation",
      "Financial Data Visualization",
      "Quantitative Analysis",
      "Statistical Analysis",
      "Time Series Analysis",
      "Regression Analysis",
      "Economic Analysis",
      "Macroeconomic Analysis",
      "Market Research",
      "Financial Research",
      "Business Intelligence",
      "Financial Systems Analysis",
      "ERP Financial Data Analysis",
      "Microsoft Excel",
      "Advanced Excel",
      "Financial Excel Modeling",
      "Excel Financial Functions",
      "Pivot Tables",
      "Power Pivot",
      "Power Query",
      "Power BI",
      "DAX",
      "Tableau",
      "Looker Studio",
      "Google Sheets",
      "SQL",
      "SQL Server",
      "PostgreSQL",
      "DBeaver",
      "Python",
      "Pandas",
      "NumPy",
      "Jupyter Notebook",
      "Statsmodels",
      "SAP S/4HANA Finance",
      "Oracle NetSuite",
      "Oracle Fusion Cloud Financials",
      "Microsoft Dynamics 365 Finance",
      "Anaplan",
      "Workday Adaptive Planning",
      "Pigment",
      "Mosaic",
      "Causal",
      "Bloomberg Terminal",
      "LSEG Workspace",
      "FactSet",
      "S&P Capital IQ",
      "Financial Modeling Prep",
      "SEC EDGAR",
      "IFRS Awareness",
      "Financial Accounting Principles",
      "Financial Reporting Standards",
      "Financial Statement Interpretation",
      "Accounting Policy Awareness",
      "Data Accuracy",
      "Analytical Thinking",
      "Critical Thinking",
      "Problem Solving",
      "Attention to Detail",
      "Business Acumen",
      "Commercial Awareness",
      "Financial Judgment",
      "Decision Support",
      "Strategic Thinking",
      "Research Skills",
      "Presentation Skills",
      "Report Writing",
      "Stakeholder Management",
      "Cross-Functional Collaboration",
      "Communication Skills",
      "Time Management",
      "Prioritization",
      "Confidentiality",
      "Professional Ethics",
      "Continuous Learning",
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
      crumb: "المحاسبة والمالية / التحليل المالي",
      level: "المستوى المهني",
      title: "Financial Analyst",
      arabicTitle: "محلل مالي",
      intro:
        "محلل مالي يدرس البيانات والقوائم المالية، ويحلل أداء الشركات وربحيتها وتدفقاتها النقدية، ويبني النماذج والتوقعات المالية، ويقيّم الاستثمارات والمخاطر، ويحوّل الأرقام إلى رؤى وتوصيات تساعد الإدارة على اتخاذ قرارات مالية وتجارية أفضل.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الدور",
      roleSummary: "ماذا يفعل المحلل المالي؟",
      roleSummaryText:
        "يحلل المحلل المالي الأداء المالي للشركة من خلال دراسة الإيرادات والمصروفات والربحية والسيولة والديون والتدفقات النقدية. يستخدم القوائم المالية والبيانات التشغيلية لبناء نماذج مالية وإعداد الموازنات والتوقعات وتحليل الانحرافات وتقييم الاستثمارات والشركات. لا يكتفي بعرض الأرقام، بل يبحث عن أسباب التغيرات وتأثيرها على الأعمال ويقدم توصيات مدعومة بالبيانات للإدارة.",
      focus: "المجالات الأساسية",
      focusItems: [
        "تحليل القوائم المالية ومؤشرات الأداء والربحية والسيولة والكفاءة.",
        "إعداد النماذج المالية والتوقعات والموازنات وتحليل الانحرافات.",
        "تحليل التدفقات النقدية ورأس المال العامل وهيكل التمويل والمخاطر.",
        "تقييم الشركات والاستثمارات والمشروعات باستخدام DCF وNPV وIRR ومضاعفات السوق.",
        "إنشاء التقارير ولوحات المعلومات المالية وتحويل النتائج إلى توصيات للإدارة.",
        "استخدام Excel وPower BI وSQL وأدوات التحليل المالي، وقد يستخدم Python حسب طبيعة الوظيفة.",
      ],
      organize: "الفرق بين الأدوار القريبة",
      organizeText:
        "Financial Analyst يركز على تحليل البيانات والأداء المالي وبناء النماذج والتقييم وتقديم التوصيات. FP&A Analyst يركز بصورة أكبر على التخطيط المالي والموازنات والتوقعات ومقارنة النتائج بالخطة. Investment Analyst يركز على تحليل فرص الاستثمار والأوراق المالية والشركات من منظور المستثمر. Financial Accountant يركز على تسجيل المعاملات والتسويات وإعداد القوائم المالية وفق المعايير المحاسبية. أما Finance Manager فيقود الإدارة المالية والتخطيط والتمويل والسيولة والميزانيات على نطاق إداري أوسع. قد تتداخل هذه المسؤوليات والمسميات حسب حجم الشركة وطبيعة نشاطها.",
      sourceTitle: "مصادر التعلم والمتابعة",
      sourceHelp:
        "قنوات ومجتمعات ومراجع تساعدك على فهم التحليل المالي وتطوير مهارات النمذجة والتقييم ومتابعة الأسواق.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل المحلل المالي",
      dayIntro:
        "تختلف المهام اليومية حسب الشركة، فقد يعمل المحلل ضمن فريق FP&A أو الإدارة المالية أو الاستثمار أو التحليل المؤسسي. اختر المستوى لاستكشاف طبيعة المسؤوليات.",
      junior: "محلل مالي مبتدئ",
      senior: "محلل مالي أول",
      noDaysJunior: "لا توجد مهام مضافة للمستوى المبتدئ حاليًا.",
      noDaysSenior: "لا توجد مهام مضافة للمستوى المتقدم حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يتطلب الدور أساسًا قويًا في المحاسبة والتمويل والتحليل الكمي، مع إتقان Excel وبناء النماذج المالية. تختلف المتطلبات التقنية حسب طبيعة الوظيفة؛ فقد تتطلب بعض الوظائف Power BI وSQL وPython، بينما تركز وظائف أخرى على التقييم والاستثمار أو التخطيط المالي. شهادات مثل CFA أو FMVA قد تكون مفيدة لبعض المسارات، لكنها ليست شرطًا موحدًا لكل وظيفة.",
      tabList: "أقسام ملف التخصص",
      savingNote:
        "المهارات والأدوات المذكورة تمثل نطاقًا واسعًا للتخصص، ولا يُشترط إتقانها جميعًا في كل وظيفة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Accounting & Finance / Financial Analysis",
      level: "Professional Level",
      title: "Financial Analyst",
      arabicTitle: "Financial Analyst",
      intro:
        "A Financial Analyst examines financial data and statements, evaluates business performance, profitability and cash flow, builds financial models and forecasts, assesses investments and risks, and turns financial information into insights and recommendations that support better business and financial decisions.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "What Does a Financial Analyst Do?",
      roleSummaryText:
        "A Financial Analyst evaluates an organization's financial performance by examining revenue, expenses, profitability, liquidity, debt and cash flow. The role uses financial statements and operational data to build financial models, prepare budgets and forecasts, analyze variances, and evaluate companies and investments. Beyond reporting numbers, the analyst investigates the reasons behind financial changes, assesses their business impact, and provides evidence-based recommendations to management.",
      focus: "Core Areas",
      focusItems: [
        "Analyzing financial statements, performance metrics, profitability, liquidity and operational efficiency.",
        "Building financial models, forecasts and budgets, and performing variance analysis.",
        "Analyzing cash flow, working capital, capital structure and financial risks.",
        "Valuing companies, investments and projects using DCF, NPV, IRR and market multiples.",
        "Developing financial reports and dashboards and translating findings into management recommendations.",
        "Using Excel, Power BI, SQL and financial analysis tools, with Python depending on the role.",
      ],
      organize: "Related Role Distinctions",
      organizeText:
        "A Financial Analyst focuses on financial data, business performance, financial modeling, valuation and recommendations. An FP&A Analyst places greater emphasis on financial planning, budgeting, forecasting and performance against plan. An Investment Analyst focuses on evaluating investment opportunities, securities and companies from an investor's perspective. A Financial Accountant focuses on recording transactions, reconciliations and preparing financial statements under accounting standards. A Finance Manager leads broader financial management, planning, funding, liquidity and budgeting activities. Responsibilities and job titles may overlap depending on the organization and industry.",
      sourceTitle: "Learning and Reference Sources",
      sourceHelp:
        "Channels, communities and references for developing financial analysis, modeling and valuation skills and following financial markets.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Financial Analyst",
      dayIntro:
        "Daily responsibilities vary by organization. Analysts may work in FP&A, corporate finance, investment teams or financial planning departments. Select a level to explore typical responsibilities.",
      junior: "Junior Financial Analyst",
      senior: "Senior Financial Analyst",
      noDaysJunior: "No junior-level tasks have been added yet.",
      noDaysSenior: "No senior-level tasks have been added yet.",
      dayNumber: "Task",
      profileNote:
        "The role requires a strong foundation in accounting, finance and quantitative analysis, along with proficiency in Excel and financial modeling. Technical requirements vary by position; some roles require Power BI, SQL and Python, while others emphasize valuation, investment analysis or financial planning. Certifications such as CFA or FMVA may support certain career paths, but they are not universal requirements for every Financial Analyst position.",
      tabList: "Role Profile Sections",
      savingNote:
        "The listed skills and tools represent the broader discipline; no single position requires proficiency in all of them.",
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
      "[Financial Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "07-financial-analyst",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Financial Analyst] Failed to register profile.");
    return;
  }

  console.info("[Financial Analyst] Profile registered successfully.");
})();
