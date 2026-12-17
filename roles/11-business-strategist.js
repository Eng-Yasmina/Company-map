(() => {
  "use strict";

  /* =========================================================
   * 1. BUSINESS STRATEGIST DATA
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
          note: "محتوى عن التفكير الاستراتيجي والقيادة والميزة التنافسية واتخاذ القرارات وتحليل نماذج الأعمال.",
        },
        {
          id: "youtube-2",
          title: "McKinsey & Company",
          url: "https://www.youtube.com/@McKinsey",
          note: "تحليلات استراتيجية عن الأسواق والصناعات والنمو والتحول الرقمي والابتكار والقيادة.",
        },
        {
          id: "youtube-3",
          title: "Boston Consulting Group",
          url: "https://www.youtube.com/@BCG",
          note: "دراسات وحالات عملية عن Corporate Strategy والتحول المؤسسي والنمو والميزة التنافسية.",
        },
        {
          id: "youtube-4",
          title: "Bain & Company",
          url: "https://www.youtube.com/@bainandcompany",
          note: "محتوى عن الاستراتيجية التجارية وتحسين الأداء والنمو وتجربة العملاء والتحول المؤسسي.",
        },
        {
          id: "youtube-5",
          title: "Strategyzer",
          url: "https://www.youtube.com/@Strategyzer",
          note: "شرح Business Model Canvas وValue Proposition Canvas وBusiness Model Innovation واختبار فرص النمو.",
        },
        {
          id: "youtube-6",
          title: "Stanford Graduate School of Business",
          url: "https://www.youtube.com/@stanfordgsb",
          note: "محاضرات ومناقشات عن الاستراتيجية والقيادة وريادة الأعمال والمنافسة واتخاذ القرارات.",
        },
        {
          id: "youtube-7",
          title: "MIT Sloan Management",
          url: "https://www.youtube.com/@mitsloan",
          note: "محتوى عن الإدارة الاستراتيجية والابتكار وتحليل الأسواق والتكنولوجيا والتحول المؤسسي.",
        },
        {
          id: "youtube-8",
          title: "World Economic Forum",
          url: "https://www.youtube.com/@WorldEconomicForum",
          note: "متابعة الاتجاهات الاقتصادية العالمية والتغيرات الجيوسياسية والتكنولوجية وتأثيرها على استراتيجيات الشركات.",
        },
        {
          id: "youtube-9",
          title: "Think School",
          url: "https://www.youtube.com/@ThinkSchool",
          note: "تحليل استراتيجيات الشركات ودراسة Business Case Studies ونماذج النمو والمنافسة والتوسع في الأسواق.",
        },
        {
          id: "youtube-10",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "محتوى عن Business Strategy وPositioning وPricing وValue Proposition وبناء الأعمال والخدمات الاستشارية.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Harvard Business Review",
          url: "https://www.facebook.com/HBR/",
          note: "مقالات وأفكار عن الإدارة والاستراتيجية والقيادة والتنافسية.",
        },
        {
          id: "facebook-2",
          title: "McKinsey & Company",
          url: "https://www.facebook.com/mckinsey/",
          note: "متابعة الأبحاث والتحليلات المتعلقة بالأسواق والقطاعات والتحول والنمو.",
        },
        {
          id: "facebook-3",
          title: "Boston Consulting Group",
          url: "https://www.facebook.com/BostonConsultingGroup/",
          note: "أفكار ودراسات عن الاستراتيجية والابتكار والتحول المؤسسي.",
        },
        {
          id: "facebook-4",
          title: "Strategyzer",
          url: "https://www.facebook.com/Strategyzer/",
          note: "محتوى عن تصميم نماذج الأعمال والابتكار واختبار الفرص التجارية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Harvard Business Review",
          url: "https://www.instagram.com/harvard_business_review/",
          note: "أفكار مختصرة عن الاستراتيجية والقيادة والإدارة واتخاذ القرارات.",
        },
        {
          id: "instagram-2",
          title: "McKinsey & Company",
          url: "https://www.instagram.com/mckinseyco/",
          note: "تحليلات مرئية عن الاقتصاد والأسواق والصناعات والتحولات العالمية.",
        },
        {
          id: "instagram-3",
          title: "Boston Consulting Group",
          url: "https://www.instagram.com/bcg/",
          note: "محتوى عن مستقبل الأعمال والابتكار والتحول والاستراتيجية.",
        },
        {
          id: "instagram-4",
          title: "Strategyzer",
          url: "https://www.instagram.com/strategyzer/",
          note: "أدوات وأفكار مرئية عن Business Models وValue Propositions والابتكار.",
        },
        {
          id: "instagram-5",
          title: "World Economic Forum",
          url: "https://www.instagram.com/worldeconomicforum/",
          note: "متابعة الاتجاهات العالمية والتغيرات الاقتصادية والتكنولوجية والاجتماعية المؤثرة على الأعمال.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Harvard Business Review",
          url: "https://www.tiktok.com/@harvard_business_review",
          note: "محتوى قصير عن الإدارة والقيادة والتفكير الاستراتيجي ومشكلات بيئة الأعمال.",
        },
        {
          id: "tiktok-2",
          title: "The Futur",
          url: "https://www.tiktok.com/@thefuturishere",
          note: "أفكار عن التموضع التجاري والتسعير والقيمة المقدمة واستراتيجية الشركات الخدمية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Strategic Management Society",
          url: "https://www.strategicmanagement.net/",
          note: "مجتمع مهني وأكاديمي متخصص في Strategic Management والبحث والتطبيقات المتعلقة بالاستراتيجية المؤسسية والتنافسية.",
        },
        {
          id: "community-2",
          title: "Strategyzer Community",
          url: "https://www.strategyzer.com/",
          note: "موارد وأدوات ومحتوى متخصص في Business Model Innovation وتصميم الاستراتيجية واختبار فرص النمو.",
        },
        {
          id: "community-3",
          title: "Harvard Business Review",
          url: "https://hbr.org/",
          note: "مقالات ومناقشات ودراسات حالة عن الإدارة والاستراتيجية والقيادة والتنافسية.",
        },
        {
          id: "community-4",
          title: "World Economic Forum",
          url: "https://www.weforum.org/",
          note: "متابعة الحوارات والأبحاث والتقارير العالمية التي تساعد على فهم الاتجاهات الاقتصادية والصناعية طويلة الأجل.",
        },
        {
          id: "community-5",
          title: "MIT Sloan Management Review",
          url: "https://sloanreview.mit.edu/",
          note: "أبحاث ومقالات عن الاستراتيجية والابتكار والتحول الرقمي والقيادة وإدارة التكنولوجيا.",
        },
        {
          id: "community-6",
          title: "Association of Strategic Planning",
          url: "https://www.strategyassociation.org/",
          note: "مجتمع متخصص في Strategic Planning وتطوير ممارسات التخطيط والتنفيذ وقياس الأداء الاستراتيجي.",
        },
        {
          id: "community-7",
          title: "Chartered Management Institute",
          url: "https://www.managers.org.uk/",
          note: "موارد ومجتمع مهني في الإدارة والقيادة والتخطيط وإدارة التغيير وتطوير المؤسسات.",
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
        title: "Harvard Business Review – Strategy",
        url: "https://hbr.org/topic/subject/strategy",
        note: "دراسة المفاهيم الاستراتيجية مثل Competitive Advantage وStrategic Positioning وGrowth Strategy واتخاذ القرارات طويلة الأجل.",
      },
      {
        id: "knowledge-2",
        title: "McKinsey Insights",
        url: "https://www.mckinsey.com/featured-insights",
        note: "أبحاث وتقارير عن اتجاهات الأسواق والقطاعات والنمو والإنتاجية والتحول المؤسسي والاستراتيجية التنافسية.",
      },
      {
        id: "knowledge-3",
        title: "BCG Insights",
        url: "https://www.bcg.com/insights",
        note: "دراسة Corporate Strategy وBusiness Transformation وGrowth وCompetitive Advantage والابتكار وإعادة تصميم الأعمال.",
      },
      {
        id: "knowledge-4",
        title: "Bain Insights",
        url: "https://www.bain.com/insights/",
        note: "محتوى عن الاستراتيجية التجارية وتحسين الأداء والنمو وCustomer Experience وMergers and Acquisitions.",
      },
      {
        id: "knowledge-5",
        title: "Strategyzer Knowledge Library",
        url: "https://www.strategyzer.com/library",
        note: "تعلم تصميم نماذج الأعمال وتحليل Value Propositions وإدارة الابتكار واختبار الفرضيات الاستراتيجية.",
      },
      {
        id: "knowledge-6",
        title: "Porter's Five Forces – Harvard Business School",
        url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx",
        note: "فهم القوى الخمس لبورتر وتحليل شدة المنافسة وجاذبية الصناعة وقوة الموردين والعملاء والبدائل والداخلين الجدد.",
      },
      {
        id: "knowledge-7",
        title:
          "Harvard Business School – Institute for Strategy and Competitiveness",
        url: "https://www.isc.hbs.edu/",
        note: "دراسة Competitive Strategy وIndustry Analysis وClusters وShared Value ومصادر بناء الميزة التنافسية.",
      },
      {
        id: "knowledge-8",
        title: "MIT Sloan Management Review",
        url: "https://sloanreview.mit.edu/",
        note: "أبحاث عن الاستراتيجية في ظل التغير التكنولوجي والتحول الرقمي والابتكار ونماذج الأعمال الجديدة.",
      },
      {
        id: "knowledge-9",
        title: "Stanford Graduate School of Business – Insights",
        url: "https://www.gsb.stanford.edu/insights",
        note: "دراسات ومحتوى عن القيادة والاستراتيجية وريادة الأعمال والأسواق واتخاذ القرارات الإدارية.",
      },
      {
        id: "knowledge-10",
        title: "World Economic Forum – Strategic Intelligence",
        url: "https://intelligence.weforum.org/",
        note: "استكشاف الاتجاهات العالمية والعلاقات بين القطاعات والتكنولوجيا والاقتصاد والمجتمع لتقييم الفرص والمخاطر المستقبلية.",
      },
      {
        id: "knowledge-11",
        title: "OECD – Economic Outlook",
        url: "https://www.oecd.org/en/topics/economic-outlook.html",
        note: "تحليل المؤشرات والتوقعات الاقتصادية والسياسات المالية والنقدية وتأثير البيئة الاقتصادية على قرارات الشركات.",
      },
      {
        id: "knowledge-12",
        title: "World Bank – Data",
        url: "https://data.worldbank.org/",
        note: "استخدام البيانات الاقتصادية والديموغرافية ومؤشرات التنمية لفهم الأسواق وتقييم فرص التوسع الجغرافي.",
      },
      {
        id: "knowledge-13",
        title: "IMF – World Economic Outlook",
        url: "https://www.imf.org/en/Publications/WEO",
        note: "دراسة التوقعات الاقتصادية العالمية ومعدلات النمو والتضخم والتجارة والمخاطر التي قد تؤثر على الخطط الاستراتيجية.",
      },
      {
        id: "knowledge-14",
        title: "U.S. Small Business Administration – Market Research",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "تعلم أبحاث السوق وتحليل المنافسين وتحديد الطلب وحجم السوق والتسعير والعوامل المؤثرة في دخول الأسواق.",
      },
      {
        id: "knowledge-15",
        title: "Corporate Finance Institute – Business Strategy",
        url: "https://corporatefinanceinstitute.com/resources/management/",
        note: "تعلم مفاهيم الإدارة والاستراتيجية والتخطيط والتحليل المالي وتقييم الأداء والمفاضلة بين القرارات التجارية.",
      },
      {
        id: "knowledge-16",
        title: "Coursera – Business Strategy",
        url: "https://www.coursera.org/search?query=business%20strategy",
        note: "دورات في Competitive Strategy وStrategic Management وBusiness Model Innovation وتحليل الأسواق والتخطيط الاستراتيجي.",
      },
      {
        id: "knowledge-17",
        title: "edX – Strategy Courses",
        url: "https://www.edx.org/learn/strategy",
        note: "مسارات تعليمية في الإدارة الاستراتيجية والقيادة والتنافسية واتخاذ القرارات وتطوير الاستراتيجيات المؤسسية.",
      },
      {
        id: "knowledge-18",
        title: "CFA Institute – Research and Insights",
        url: "https://www.cfainstitute.org/insights",
        note: "مصادر لفهم الأسواق المالية والاستثمار والاقتصاد وتقييم الشركات والمخاطر المالية المرتبطة بالقرارات الاستراتيجية.",
      },
      {
        id: "knowledge-19",
        title: "Google Think – Market Insights",
        url: "https://www.thinkwithgoogle.com/",
        note: "دراسة سلوك المستهلكين والاتجاهات الرقمية والفرص التسويقية وبيانات الأسواق التي تدعم قرارات النمو والتموضع.",
      },
      {
        id: "knowledge-20",
        title: "The Strategy Book – Max McKeown",
        url: "https://www.pearson.com/",
        note: "مرجع لفهم التفكير الاستراتيجي وتحديد الاتجاهات والاختيارات التنافسية وتحويل الرؤية إلى قرارات وخطط عملية.",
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
          title: "PESTLE Analysis",
          year: null,
          url: "",
          note: "تحليل العوامل السياسية والاقتصادية والاجتماعية والتكنولوجية والقانونية والبيئية التي تؤثر على الشركة والسوق، واكتشاف التغيرات الخارجية التي قد تصنع فرصًا أو تهديدات.",
        },
        {
          id: "before-2",
          title: "SWOT Analysis",
          year: null,
          url: "",
          note: "تقييم نقاط القوة والضعف الداخلية والفرص والتهديدات الخارجية، وربط النتائج بالقرارات والمبادرات الاستراتيجية بدلًا من الاكتفاء بإعداد قائمة وصفية.",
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
          title: "BCG Growth-Share Matrix",
          year: 1970,
          url: "",
          note: "تحليل محفظة المنتجات أو وحدات الأعمال وفق معدل نمو السوق والحصة السوقية النسبية، لتحديد أولويات الاستثمار والتوسع أو تقليل الإنفاق.",
        },
        {
          id: "before-6",
          title: "Ansoff Matrix",
          year: 1957,
          url: "",
          note: "تحديد مسارات النمو من خلال اختراق السوق وتطوير السوق وتطوير المنتجات والتنويع، وتقييم مستوى المخاطر المرتبط بكل مسار.",
        },
        {
          id: "before-7",
          title: "Business Model Canvas",
          year: 2010,
          url: "https://www.strategyzer.com/library/the-business-model-canvas",
          note: "تحليل وتصميم نموذج العمل من خلال شرائح العملاء والقيمة المقدمة والقنوات والعلاقات والإيرادات والموارد والأنشطة والشراكات والتكاليف.",
        },
        {
          id: "before-8",
          title: "Value Proposition Canvas",
          year: 2014,
          url: "https://www.strategyzer.com/",
          note: "تحليل احتياجات العملاء ومشكلاتهم والمنافع التي يبحثون عنها، ومقارنتها بالمنتجات والخدمات للتأكد من وجود توافق حقيقي بين العرض واحتياج السوق.",
        },
        {
          id: "before-9",
          title: "Porter's Generic Competitive Strategies",
          year: 1980,
          url: "",
          note: "اختيار أسلوب المنافسة من خلال قيادة التكلفة أو التمايز أو التركيز على شريحة محددة، وتحديد كيفية بناء ميزة تنافسية قابلة للاستمرار.",
        },
        {
          id: "before-10",
          title: "Scenario Planning",
          year: null,
          url: "",
          note: "بناء سيناريوهات مستقبلية متعددة، مثل السيناريو المتفائل والأساسي والمتشائم، واختبار تأثير التغيرات الاقتصادية والتنافسية والتكنولوجية على قرارات الشركة.",
        },
        {
          id: "before-11",
          title: "Market Sizing (TAM / SAM / SOM)",
          year: null,
          url: "",
          note: "تقدير حجم السوق الكلي TAM والسوق القابل للخدمة SAM والحصة الممكن الوصول إليها SOM، لتقييم جاذبية الفرصة وتحديد نطاق التوسع الواقعي.",
        },
        {
          id: "before-12",
          title: "Competitive Intelligence",
          year: null,
          url: "",
          note: "جمع وتحليل المعلومات عن المنافسين من حيث المنتجات والأسعار والتموضع والعملاء وقنوات التوزيع والتحركات الاستراتيجية لاكتشاف الفرص والتهديدات.",
        },
        {
          id: "before-13",
          title: "Blue Ocean Strategy",
          year: 2005,
          url: "",
          note: "البحث عن مساحات سوقية جديدة تقل فيها المنافسة المباشرة، وإعادة تصميم القيمة المقدمة من خلال تحديد ما يجب إلغاؤه أو تقليله أو زيادته أو ابتكاره.",
        },
        {
          id: "before-14",
          title: "Balanced Scorecard",
          year: 1992,
          url: "",
          note: "ترجمة الاستراتيجية إلى أهداف ومؤشرات ومبادرات من خلال أربعة أبعاد: المالي والعملاء والعمليات الداخلية والتعلم والنمو.",
        },
        {
          id: "before-15",
          title: "OKRs (Objectives and Key Results)",
          year: 1970,
          url: "",
          note: "تحويل الأهداف الاستراتيجية إلى Objectives واضحة وKey Results قابلة للقياس، وربط الأولويات بين الإدارات ومتابعة التقدم بصورة دورية.",
        },
        {
          id: "before-16",
          title: "Strategic Roadmapping",
          year: null,
          url: "",
          note: "تحويل الرؤية والأهداف إلى مبادرات مرتبة زمنيًا، وتحديد المسؤوليات والموارد والاعتماديات والمراحل الرئيسية ومؤشرات الإنجاز.",
        },
        {
          id: "before-17",
          title: "Growth Strategy & Market Entry",
          year: null,
          url: "",
          note: "تقييم فرص دخول أسواق جديدة أو إطلاق منتجات أو بناء شراكات أو التوسع جغرافيًا، مع مقارنة حجم الفرصة والتكاليف والمخاطر والقدرات المطلوبة.",
        },
        {
          id: "before-18",
          title: "Mergers & Acquisitions (M&A) Analysis",
          year: null,
          url: "",
          note: "تقييم فرص الاندماج والاستحواذ من خلال Strategic Fit وDue Diligence والتقييم المالي والتكامل التشغيلي وتقدير Synergies والمخاطر.",
        },
        {
          id: "before-19",
          title: "Financial Modeling & Valuation",
          year: null,
          url: "",
          note: "بناء نماذج مالية لتوقع الإيرادات والتكاليف والتدفقات النقدية والربحية، وتقييم القرارات الاستراتيجية باستخدام DCF وComparable Analysis عند الحاجة.",
        },
        {
          id: "before-20",
          title: "Scenario & Sensitivity Analysis",
          year: null,
          url: "",
          note: "اختبار تأثير تغيير الافتراضات الأساسية مثل الأسعار والطلب والتكاليف ومعدلات النمو على النتائج المالية، وتحديد المتغيرات الأكثر تأثيرًا على القرار.",
        },
        {
          id: "before-21",
          title: "Strategic Resource Allocation",
          year: null,
          url: "",
          note: "توزيع الميزانيات والموارد البشرية والتقنية بين المبادرات وفق الأولوية والعائد المتوقع والقدرة التنفيذية والارتباط بالأهداف الاستراتيجية.",
        },
        {
          id: "before-22",
          title: "Strategic Risk Assessment",
          year: null,
          url: "",
          note: "تحديد المخاطر التي قد تمنع الشركة من تحقيق أهدافها، وتقييم احتمالاتها وتأثيراتها ووضع استجابات وخطط بديلة.",
        },
        {
          id: "before-23",
          title: "Strategic KPI & Performance Management",
          year: null,
          url: "",
          note: "قياس الأداء الاستراتيجي من خلال Revenue Growth وMarket Share وGross Margin وCustomer Retention وROI وInitiative Completion Rate وForecast Accuracy.",
        },
        {
          id: "before-24",
          title: "Executive Decision Making & Strategic Communication",
          year: null,
          url: "",
          note: "تحويل نتائج الأبحاث والتحليلات إلى خيارات وتوصيات واضحة، وتقديم Strategic Presentations للإدارة العليا ومجلس الإدارة مع توضيح المفاضلات والآثار المتوقعة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Project",
          year: 1984,
          url: "https://www.microsoft.com/en-us/microsoft-365/project/project-management-software",
          note: "تنظيم المبادرات الاستراتيجية والجداول الزمنية والموارد والاعتماديات ومتابعة تنفيذ البرامج والمشروعات.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل البيانات المالية والتجارية، وبناء نماذج التوقعات والميزانيات وتحليل السيناريوهات ومقارنة البدائل الاستراتيجية.",
        },
        {
          id: "tool-3",
          title: "PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد Strategic Presentations وExecutive Reports وعرض تحليلات السوق والخيارات والتوصيات على الإدارة ومجلس الإدارة.",
        },
        {
          id: "tool-4",
          title: "Gartner",
          year: 1979,
          url: "https://www.gartner.com/",
          note: "الاستفادة من أبحاث وتحليلات الأسواق والتكنولوجيا والقطاعات لتقييم الاتجاهات والمخاطر والفرص الاستراتيجية. تأسست Gartner في 1979؛ السنة هنا سنة تأسيس المؤسسة.",
        },
        {
          id: "tool-5",
          title: "Euromonitor International",
          year: 1972,
          url: "https://www.euromonitor.com/",
          note: "أبحاث الأسواق والقطاعات والمنتجات والمستهلكين والتوقعات التجارية لتقييم فرص التوسع والتموضع التنافسي. تأسست الشركة في 1972.",
        },
        {
          id: "tool-6",
          title: "IBISWorld",
          year: 1971,
          url: "https://www.ibisworld.com/",
          note: "تقارير تحليل الصناعات وحجمها واتجاهاتها واللاعبين الرئيسيين والعوامل المؤثرة على المنافسة والربحية. يعود تاريخ تأسيس المؤسسة إلى 1971.",
        },
        {
          id: "tool-7",
          title: "Salesforce CRM",
          year: 1999,
          url: "https://www.salesforce.com/",
          note: "تحليل بيانات العملاء والفرص والمبيعات والحسابات لدعم قرارات النمو والتوسع وتحديد القطاعات ذات الأولوية.",
        },
        {
          id: "tool-8",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل البيانات وتصميم لوحات معلومات تفاعلية تكشف الاتجاهات والفجوات وتساعد الإدارة في تقييم الأداء.",
        },
        {
          id: "tool-9",
          title: "Workday Adaptive Planning",
          year: 2003,
          url: "https://www.workday.com/en-us/products/adaptive-planning/overview.html",
          note: "التخطيط المالي والتشغيلي وإعداد السيناريوهات والتوقعات وربط أهداف الأعمال بالميزانيات والموارد. بدأ المنتج باسم Adaptive Planning قبل استحواذ Workday على الشركة.",
        },
        {
          id: "tool-10",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "متابعة المبادرات التقنية والتحول الرقمي والبرامج الاستراتيجية التي تنفذها فرق المنتجات والتكنولوجيا.",
        },
        {
          id: "tool-11",
          title: "Anaplan",
          year: 2006,
          url: "https://www.anaplan.com/",
          note: "التخطيط المؤسسي المتكامل وربط الاستراتيجية بالتخطيط المالي والموارد والسيناريوهات والتوقعات التشغيلية.",
        },
        {
          id: "tool-12",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد جداول تحليل السوق والمنافسين ومتابعة الأهداف والميزانيات والسيناريوهات والتوقعات بشكل تعاوني.",
        },
        {
          id: "tool-13",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل تغير الاهتمام بالمنتجات والخدمات والموضوعات عبر الزمن والمناطق الجغرافية للمساعدة في اكتشاف اتجاهات السوق.",
        },
        {
          id: "tool-14",
          title: "Crunchbase",
          year: 2007,
          url: "https://www.crunchbase.com/",
          note: "البحث عن الشركات الناشئة والمنافسين والاستثمارات والتمويل والاستحواذات وتحليل المشهد التنافسي.",
        },
        {
          id: "tool-15",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل الحضور الرقمي للمنافسين وتقدير حركة الزيارات ومصادرها والاهتمامات والجمهور والفرص في الأسواق الرقمية.",
        },
        {
          id: "tool-16",
          title: "Statista",
          year: 2007,
          url: "https://www.statista.com/",
          note: "البحث عن إحصاءات السوق والقطاعات وسلوك المستهلكين والمؤشرات الاقتصادية لدعم Market Sizing وMarket Analysis.",
        },
        {
          id: "tool-17",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "تحويل الأهداف الاستراتيجية إلى مبادرات ومهام ومسؤوليات ومواعيد، ومتابعة التنفيذ بين الإدارات.",
        },
        {
          id: "tool-18",
          title: "Strategyzer",
          year: 2010,
          url: "https://www.strategyzer.com/",
          note: "استخدام Business Model Canvas وValue Proposition Canvas وأدوات اختبار الأفكار لتصميم وتقييم نماذج الأعمال والفرص الاستراتيجية.",
        },
        {
          id: "tool-19",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "رسم Strategy Maps وOrganizational Charts وProcess Diagrams وتوضيح العلاقات بين الأهداف والمبادرات والعمليات.",
        },
        {
          id: "tool-20",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "إدارة ورش التخطيط الاستراتيجي ورسم Strategic Maps وتحليل SWOT وPESTLE وتنظيم جلسات التفكير والتخطيط مع القيادات.",
        },
        {
          id: "tool-21",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "دراسة الطلب على الكلمات والموضوعات والبحث عن مؤشرات اهتمام العملاء بالمنتجات والخدمات والأسواق.",
        },
        {
          id: "tool-22",
          title: "Dealroom",
          year: 2013,
          url: "https://dealroom.co/",
          note: "تحليل منظومات الشركات الناشئة والاستثمارات والقطاعات والتقنيات والأسواق الناشئة واكتشاف فرص النمو والشراكات.",
        },
        {
          id: "tool-23",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "فهم أداء التسويق والمبيعات والعملاء وتحليل قنوات الاكتساب والتحويل والاحتفاظ لدعم استراتيجية النمو.",
        },
        {
          id: "tool-24",
          title: "SAP Analytics Cloud",
          year: 2015,
          url: "https://www.sap.com/products/technology-platform/cloud-analytics.html",
          note: "دعم التخطيط المؤسسي والتحليل والتوقعات وإعداد التقارير وربط البيانات التشغيلية والمالية بالقرارات الاستراتيجية.",
        },
        {
          id: "tool-25",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "بناء Strategic Dashboards لمتابعة KPIs والأداء التجاري والإيرادات والربحية والتقدم في تحقيق الأهداف الاستراتيجية.",
        },
        {
          id: "tool-26",
          title: "Google Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير ولوحات معلومات تربط مصادر البيانات التسويقية والتجارية لمتابعة مؤشرات النمو والأداء. أُطلق باسم Google Data Studio في 2016.",
        },
        {
          id: "tool-27",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم الخطط الاستراتيجية والأهداف والمبادرات ومحاضر اجتماعات الإدارة وسجلات القرارات ومتابعة المسؤوليات.",
        },
        {
          id: "tool-28",
          title: "Monday.com",
          year: 2012,
          url: "https://monday.com/",
          note: "إدارة المبادرات والأهداف والمشروعات ومتابعة مؤشرات التنفيذ والتعاون بين الفرق والإدارات.",
        },
        {
          id: "tool-29",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "تنظيم Strategic Initiatives وOpportunity Pipeline ومتابعة المبادرات والموارد والمواعيد ومؤشرات التقدم.",
        },
        {
          id: "tool-30",
          title: "Pigment",
          year: 2019,
          url: "https://www.pigment.com/",
          note: "التخطيط الاستراتيجي والمالي والتشغيلي وبناء النماذج والسيناريوهات ومتابعة الأداء عبر الإدارات.",
        },
        {
          id: "tool-31",
          title: "Figma FigJam",
          year: 2021,
          url: "https://www.figma.com/figjam/",
          note: "تيسير ورش التفكير الاستراتيجي ورسم الأفكار والسيناريوهات وCustomer Journeys وBusiness Model Maps بصورة تعاونية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "AlphaSense",
          year: 2011,
          url: "https://www.alpha-sense.com/",
          note: "منصة استخبارات سوقية مدعومة بالذكاء الاصطناعي، تساعد في البحث داخل تقارير الشركات والمنافسين والأبحاث السوقية والمعلومات المالية، واستخراج الإشارات التي تدعم القرارات الاستراتيجية. تأسست الشركة في 2011.",
        },
        {
          id: "ai-2",
          title: "Quid",
          year: 2010,
          url: "https://www.quid.com/",
          note: "تحليل الاتجاهات والبيانات غير المنظمة والابتكار والمشهد التنافسي باستخدام تقنيات الذكاء الاصطناعي لاكتشاف الفرص والتغيرات في الأسواق. تاريخ المنتج وتطور علاماته التجارية قد يختلف عن تاريخ تأسيس الشركة.",
        },
        {
          id: "ai-3",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل الأسواق والمنافسين، وتلخيص الأبحاث والتقارير، وبناء مسودات SWOT وPESTLE، ومقارنة السيناريوهات وصياغة التوصيات الاستراتيجية. يجب التحقق من البيانات والمصادر قبل اعتماد القرارات.",
        },
        {
          id: "ai-4",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تحليل جداول Excel والتقارير، وتلخيص اجتماعات الإدارة، وإعداد Strategic Presentations وعروض PowerPoint اعتمادًا على البيانات والمستندات المتاحة للمستخدم.",
        },
        {
          id: "ai-5",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل التقارير الاستراتيجية الطويلة ودراسات السوق والمستندات المالية، واستخراج الافتراضات والمخاطر والتناقضات ومقارنة البدائل الاستراتيجية.",
        },
        {
          id: "ai-6",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث وتحليل المعلومات وتلخيص التقارير ودراسة الاتجاهات وإعداد مسودات الخطط والعروض الاستراتيجية، مع التحقق من المصادر والأرقام.",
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
        title: "Company Strategic Assessment",
        note: "اختر شركة حقيقية وحلل وضعها الاستراتيجي الحالي. ادرس نموذج الأعمال والمنتجات والعملاء ومصادر الإيرادات والموارد والقدرات الداخلية، ثم حدد نقاط القوة والضعف والفرص والتحديات التي تؤثر على مستقبلها.",
      },
      {
        id: "practice-2",
        title: "SWOT Analysis",
        note: "نفذ تحليل SWOT لشركة تعمل في التجارة الإلكترونية. حدد Strengths وWeaknesses الداخلية، وOpportunities وThreats الخارجية، ثم حول النتائج إلى Strategic Actions تستفيد من نقاط القوة وتعالج المخاطر.",
      },
      {
        id: "practice-3",
        title: "PESTLE Analysis",
        note: "حلل البيئة الخارجية لشركة تريد دخول سوق جديد باستخدام Political وEconomic وSocial وTechnological وLegal وEnvironmental Factors. حدد كيف يمكن لكل عامل أن يؤثر على قرارات الاستثمار والتوسع.",
      },
      {
        id: "practice-4",
        title: "Porter's Five Forces Analysis",
        note: "اختر صناعة مثل الاتصالات أو توصيل الطعام أو التجارة الإلكترونية. حلل قوة المنافسين الحاليين والداخلين الجدد والبدائل والموردين والعملاء، ثم قيّم جاذبية الصناعة والضغوط التي تؤثر على الربحية.",
      },
      {
        id: "practice-5",
        title: "Competitive Landscape Analysis",
        note: "حدد خمسة منافسين لشركة افتراضية، واجمع معلومات عن منتجاتهم وأسعارهم وشرائح العملاء وقنوات البيع ونقاط التميز. أنشئ Competitive Landscape يوضح موقع الشركة مقارنة بالمنافسين.",
      },
      {
        id: "practice-6",
        title: "Competitive Benchmarking",
        note: "قارن أداء شركتين في الصناعة نفسها باستخدام معايير مثل Market Position وPricing وCustomer Experience وProduct Portfolio وDistribution وDigital Capabilities. استخرج الفجوات وفرص التحسين.",
      },
      {
        id: "practice-7",
        title: "Market Sizing — TAM, SAM, SOM",
        note: "احسب Total Addressable Market وServiceable Available Market وServiceable Obtainable Market لخدمة SaaS جديدة. استخدم افتراضات واضحة وبيانات سوق موثوقة، واشرح الفرق بين حجم السوق النظري والفرصة القابلة للاستحواذ.",
      },
      {
        id: "practice-8",
        title: "Market Entry Strategy",
        note: "ادرس دخول شركة مصرية إلى السوق السعودي. حلل حجم الطلب والمنافسين والمتطلبات التنظيمية وقنوات التوزيع والتسعير والشراكات، ثم قارن بين الدخول المباشر والشراكة والاستحواذ.",
      },
      {
        id: "practice-9",
        title: "Business Model Analysis",
        note: "حلل نموذج أعمال شركة باستخدام Business Model Canvas. حدد شرائح العملاء والقيمة المقدمة والقنوات والعلاقات ومصادر الإيرادات والموارد والأنشطة والشراكات وهيكل التكاليف.",
      },
      {
        id: "practice-10",
        title: "Business Model Innovation",
        note: "اختر شركة تعتمد على بيع المنتجات فقط، وصمم لها نموذجًا بديلًا مثل Subscription أو Marketplace أو Freemium. قيّم أثر التغيير على الإيرادات والتكاليف وتجربة العملاء والمخاطر التشغيلية.",
      },
      {
        id: "practice-11",
        title: "Strategic Positioning",
        note: "حدد كيف يمكن لشركة ناشئة التميز في سوق مزدحم. حلل شرائح العملاء واحتياجاتهم والبدائل المتاحة، ثم صغ Strategic Positioning يوضح لمن تقدم الشركة القيمة وما الذي يجعلها مختلفة.",
      },
      {
        id: "practice-12",
        title: "Value Proposition Analysis",
        note: "حلل Value Proposition لشركة تقدم برنامجًا لإدارة الشركات الصغيرة. اربط Customer Jobs وPains وGains بالمنتجات والخدمات وPain Relievers وGain Creators، ثم حدد مدى قوة التوافق مع احتياجات العملاء.",
      },
      {
        id: "practice-13",
        title: "Corporate Strategy Development",
        note: "ضع استراتيجية عامة لشركة تمتلك عدة وحدات أعمال. حدد المجالات التي يجب الاستثمار فيها أو التوسع أو تقليل الإنفاق عليها، ووضح كيف تساهم كل وحدة في الأهداف المؤسسية.",
      },
      {
        id: "practice-14",
        title: "Growth Strategy Development",
        note: "صمم خطة نمو لشركة تريد مضاعفة إيراداتها خلال ثلاث سنوات. قارن بين اختراق السوق الحالي وتطوير المنتجات ودخول أسواق جديدة وتنويع الأنشطة، وحدد مزيج النمو الأكثر واقعية.",
      },
      {
        id: "practice-15",
        title: "Ansoff Matrix Application",
        note: "طبق Ansoff Matrix على شركة أغذية. اقترح مبادرات Market Penetration وMarket Development وProduct Development وDiversification، ثم قيّم كل مبادرة من حيث المخاطر والعائد والقدرات المطلوبة.",
      },
      {
        id: "practice-16",
        title: "Strategic Objectives Setting",
        note: "حول رؤية شركة تريد أن تصبح رائدة في قطاعها إلى Strategic Objectives واضحة. استخدم SMART Criteria وحدد الأهداف التجارية والتشغيلية والمالية ومؤشرات قياس تقدم كل هدف.",
      },
      {
        id: "practice-17",
        title: "Balanced Scorecard Development",
        note: "أنشئ Balanced Scorecard لشركة خدمات. حدد أهداف ومؤشرات ومبادرات ضمن Financial وCustomer وInternal Processes وLearning and Growth Perspectives، واربطها بالاستراتيجية العامة.",
      },
      {
        id: "practice-18",
        title: "Strategic KPI Framework",
        note: "صمم إطار KPIs لمتابعة تنفيذ استراتيجية نمو. حدد المؤشرات الاستراتيجية والتشغيلية، وتعريف كل مؤشر وطريقة حسابه ومصدر البيانات والمالك ودورية المراجعة والمستهدف.",
      },
      {
        id: "practice-19",
        title: "Financial Performance Analysis",
        note: "حلل الأداء المالي لشركة باستخدام Revenue Growth وGross Margin وOperating Margin وEBITDA وCash Flow وROIC. استخرج نقاط القوة والضعف المالية التي تؤثر على الاختيارات الاستراتيجية.",
      },
      {
        id: "practice-20",
        title: "Scenario Planning",
        note: "أنشئ ثلاثة سيناريوهات لمستقبل شركة في ظل تغير سعر الصرف أو التضخم أو دخول منافس قوي. حدد Base Case وUpside Case وDownside Case، ثم صمم استجابات استراتيجية لكل سيناريو.",
      },
      {
        id: "practice-21",
        title: "Strategic Initiative Prioritization",
        note: "لدى الشركة 15 مبادرة استراتيجية وميزانية محدودة. قيّم كل مبادرة حسب Strategic Impact وFinancial Return وFeasibility وRisk وTime to Value، ثم رتبها وحدد ما يجب تنفيذه أولًا.",
      },
      {
        id: "practice-22",
        title: "Build-versus-Buy Analysis",
        note: "تدرس شركة تطوير نظام داخلي أو شراء منصة جاهزة. قارن بين البديلين من حيث التكلفة الكلية للملكية TCO والوقت والمرونة والتكامل والأمان والاعتماد على المورد، ثم قدم توصية مدعومة بالأرقام.",
      },
      {
        id: "practice-23",
        title: "Strategic Investment Evaluation",
        note: "قيّم استثمارًا مقترحًا في خط إنتاج جديد. أنشئ نموذجًا ماليًا يتضمن Capital Expenditure وOperating Costs وRevenue Forecast وNPV وIRR وPayback Period، ثم اكتب توصية استثمارية.",
      },
      {
        id: "practice-24",
        title: "Mergers and Acquisitions Assessment",
        note: "ادرس استحواذ شركة على منافس أصغر. حلل Strategic Fit وValuation وSynergies والمخاطر التنظيمية والتشغيلية والثقافية، وحدد الشروط التي تجعل الصفقة جذابة أو غير مناسبة.",
      },
      {
        id: "practice-25",
        title: "Strategic Partnership Evaluation",
        note: "قيّم شراكة محتملة بين شركة تقنية ومؤسسة مالية. حدد القيمة المتبادلة والموارد المطلوبة ونموذج الإيرادات والاعتماديات والمخاطر وشروط نجاح الشراكة.",
      },
      {
        id: "practice-26",
        title: "Digital Transformation Strategy",
        note: "ضع استراتيجية تحول رقمي لشركة تعتمد على عمليات يدوية. قيّم Digital Maturity وحدد فرص الأتمتة والأنظمة المطلوبة والمهارات والتكاليف ومراحل التنفيذ ومؤشرات قياس العائد.",
      },
      {
        id: "practice-27",
        title: "Organizational Capability Assessment",
        note: "قيّم مدى امتلاك الشركة للقدرات اللازمة لتنفيذ استراتيجية التوسع. حلل الموارد البشرية والتكنولوجيا والعمليات والتمويل والقيادة، وحدد Capability Gaps وخطة تطويرها.",
      },
      {
        id: "practice-28",
        title: "Strategic Risk Assessment",
        note: "أنشئ Strategic Risk Register لشركة تخطط لدخول سوق جديد. حدد المخاطر السوقية والمالية والتشغيلية والتنظيمية والتنافسية، وقيّم Probability وImpact وخطط الاستجابة.",
      },
      {
        id: "practice-29",
        title: "Strategy Execution Roadmap",
        note: "حول استراتيجية معتمدة إلى Roadmap لمدة 12 شهرًا. حدد المبادرات والمراحل والموارد والمسؤوليات والاعتماديات والنتائج المتوقعة ونقاط مراجعة الأداء.",
      },
      {
        id: "practice-30",
        title: "Strategic Performance Review",
        note: "حلل نتائج تنفيذ استراتيجية ربع سنوية مقارنة بالأهداف. حدد الانحرافات وأسبابها ومدى فاعلية المبادرات، ثم قدم قرارات تصحيحية أو تعديلات على الأولويات.",
      },
      {
        id: "practice-31",
        title: "Executive Strategy Presentation",
        note: "جهز عرضًا تنفيذيًا للإدارة العليا يتضمن الوضع الحالي والسوق والمنافسين والفرص والتهديدات والبدائل الاستراتيجية والتوصية والعائد والمخاطر وخطة التنفيذ.",
      },
      {
        id: "practice-32",
        title: "End-to-End Strategic Consulting Simulation",
        note: "نفذ مشروعًا استراتيجيًا متكاملًا لشركة تواجه تراجعًا في النمو. ابدأ بتحليل السوق والمنافسين والوضع المالي والتشغيلي، وحدد الأسباب الجذرية والفرص، ثم ابنِ استراتيجية جديدة وأهدافًا ومبادرات وميزانية وKPIs وRoadmap، واختتم بعرض توصياتك أمام مجلس الإدارة.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Unclear Strategic Direction",
        note: "المشكلة: الإدارات لا تعرف الأولويات الحقيقية للشركة، وكل إدارة تعمل وفق اتجاه مختلف. التشخيص: راجع الرؤية والأهداف والقرارات الحالية ومدى اتساقها. الحل: حدد Strategic Priorities واضحة، واربط كل أولوية بأهداف ومبادرات ومسؤوليات قابلة للقياس.",
      },
      {
        id: "troubleshooting-2",
        title: "Strategy Is Too Ambitious",
        note: "المشكلة: الخطة تستهدف نموًا كبيرًا دون موارد أو قدرات كافية. التشخيص: قارن الأهداف بالميزانية والقدرات والوقت والطلب المتوقع. الحل: أعد بناء السيناريوهات وحدد مراحل نمو واقعية وشروطًا واضحة للانتقال بين المراحل.",
      },
      {
        id: "troubleshooting-3",
        title: "Weak Market Research",
        note: "المشكلة: القرارات تعتمد على معلومات قديمة أو آراء شخصية بدلًا من بيانات السوق. التشخيص: راجع تاريخ البيانات ومصادرها والعينة والافتراضات. الحل: استخدم مصادر متعددة وحدد مستوى الثقة في كل استنتاج، واطلب بيانات إضافية عند وجود فجوات مؤثرة.",
      },
      {
        id: "troubleshooting-4",
        title: "Incorrect Market Sizing",
        note: "المشكلة: تقدير حجم السوق مبالغ فيه بسبب احتساب كل العملاء المحتملين كعملاء قابلين للاستهداف. التشخيص: راجع تعريف TAM وSAM وSOM والافتراضات ومعدلات الوصول والتحويل. الحل: استخدم Top-Down وBottom-Up Analysis وقارن النتائج ببيانات مستقلة.",
      },
      {
        id: "troubleshooting-5",
        title: "Unexpected Competitive Threat",
        note: "المشكلة: منافس جديد يقدم عرضًا أكثر جاذبية ويبدأ في الاستحواذ على العملاء. التشخيص: حلل سعره وقيمته وقنواته وقدراته ومصدر ميزته التنافسية. الحل: حدد الاستجابة المناسبة عبر التمايز أو تحسين القيمة أو التركيز على شرائح أكثر ربحية، بدلًا من الدخول تلقائيًا في حرب أسعار.",
      },
      {
        id: "troubleshooting-6",
        title: "Loss of Competitive Advantage",
        note: "المشكلة: الميزة التي كانت تميز الشركة أصبحت متاحة لدى المنافسين. التشخيص: افحص مدى صعوبة تقليد المنتج أو الخدمة والقدرات التي تدعمها. الحل: ابحث عن مصادر تميز مستدامة مثل الكفاءة التشغيلية أو البيانات أو الشبكات أو تجربة العملاء أو الابتكار.",
      },
      {
        id: "troubleshooting-7",
        title: "Declining Market Demand",
        note: "المشكلة: الطلب على المنتج يتراجع رغم استمرار جهود التسويق والمبيعات. التشخيص: افصل بين تغير حجم السوق وفقدان الحصة السوقية وتغير سلوك العملاء. الحل: قيّم تطوير المنتج أو إعادة التموضع أو استهداف شرائح جديدة أو تقليص الاستثمار.",
      },
      {
        id: "troubleshooting-8",
        title: "Weak Strategic Positioning",
        note: "المشكلة: العملاء لا يستطيعون فهم الفرق بين الشركة ومنافسيها. التشخيص: راجع القيمة المقدمة ورسائل العلامة التجارية وتجربة العملاء ومقارنة البدائل. الحل: حدد شريحة مستهدفة وقيمة مميزة قابلة للإثبات، ثم وحّد المنتج والتسعير والتسويق حولها.",
      },
      {
        id: "troubleshooting-9",
        title: "Business Model Is Not Profitable",
        note: "المشكلة: الإيرادات تنمو لكن الشركة لا تحقق ربحية مستدامة. التشخيص: حلل Unit Economics وGross Margin وCustomer Acquisition Cost وLifetime Value والتكاليف الثابتة والمتغيرة. الحل: أعد تقييم التسعير والتكاليف وقنوات الاكتساب وشرائح العملاء ونموذج الإيرادات.",
      },
      {
        id: "troubleshooting-10",
        title: "Growth Without Operational Capacity",
        note: "المشكلة: زيادة الطلب تؤدي إلى تأخر التسليم وتراجع جودة الخدمة. التشخيص: قيّم الطاقة التشغيلية والموارد والاعتماديات ومعدلات استخدام القدرات. الحل: اربط خطة النمو بخطة Capacity Planning والاستثمار التشغيلي والتوظيف والأتمتة.",
      },
      {
        id: "troubleshooting-11",
        title: "Market Entry Strategy Failure",
        note: "المشكلة: دخول سوق جديد لا يحقق النتائج المتوقعة. التشخيص: راجع افتراضات الطلب والتسعير والمنافسة والتوزيع والقيود التنظيمية. الحل: أعد تقييم Entry Mode والشريحة المستهدفة والشريك المحلي، وحدد هل المطلوب تعديل الخطة أم تقليل الاستثمار أم الانسحاب.",
      },
      {
        id: "troubleshooting-12",
        title: "Poor Strategic Initiative Prioritization",
        note: "المشكلة: الشركة تنفذ مبادرات كثيرة دون أثر واضح على أهدافها. التشخيص: راجع العلاقة بين المبادرات والأهداف والموارد والعائد المتوقع. الحل: استخدم Strategic Impact وFeasibility وRisk وCost لتحديد المبادرات ذات الأولوية وإيقاف الأنشطة منخفضة القيمة.",
      },
      {
        id: "troubleshooting-13",
        title: "Insufficient Budget for Strategic Plans",
        note: "المشكلة: الميزانية المعتمدة لا تكفي لتنفيذ المبادرات المطلوبة. التشخيص: قارن التكلفة بالموارد المتاحة والعائد المتوقع والالتزامات القائمة. الحل: أعد ترتيب الأولويات وقدم مراحل تنفيذ أو بدائل أقل تكلفة مع توضيح أثر تأجيل المبادرات.",
      },
      {
        id: "troubleshooting-14",
        title: "Unrealistic Financial Forecasts",
        note: "المشكلة: توقعات الإيرادات والأرباح لا تتوافق مع الأداء الفعلي. التشخيص: راجع افتراضات الأسعار والحجم ومعدلات التحويل والتكاليف والموسمية. الحل: ابنِ Forecast Drivers واضحة واستخدم سيناريوهات متعددة واختبارات حساسية.",
      },
      {
        id: "troubleshooting-15",
        title: "Conflicting Strategic KPIs",
        note: "المشكلة: الإدارات تستخدم مؤشرات مختلفة لتقييم النجاح، وبعضها يشجع سلوكًا يتعارض مع أهداف الشركة. التشخيص: افحص تعريف المؤشرات وطريقة حسابها وتأثير الحوافز. الحل: أنشئ KPI Framework موحدًا يربط المؤشرات التشغيلية بالأهداف الاستراتيجية.",
      },
      {
        id: "troubleshooting-16",
        title: "Strategy Execution Gap",
        note: "المشكلة: الاستراتيجية معتمدة لكن المبادرات لا تتحول إلى نتائج. التشخيص: راجع ملكية المبادرات والموارد والجدول والاعتماديات وآلية المتابعة. الحل: أنشئ Execution Roadmap وحدد Initiative Owners وMilestones وReview Cadence.",
      },
      {
        id: "troubleshooting-17",
        title: "Resistance to Strategic Change",
        note: "المشكلة: الموظفون والمديرون يرفضون التحول إلى نموذج عمل جديد. التشخيص: حدد أسباب المقاومة مثل الخوف من فقدان الصلاحيات أو نقص المهارات أو غموض الفوائد. الحل: ضع Change Management Plan يتضمن التواصل والتدريب وإشراك أصحاب المصلحة وقياس التبني.",
      },
      {
        id: "troubleshooting-18",
        title: "Lack of Executive Alignment",
        note: "المشكلة: أعضاء الإدارة العليا يختلفون حول أولويات الشركة. التشخيص: حدد الاختلاف في الأهداف والافتراضات والمخاطر وتوزيع الموارد. الحل: قدم خيارات استراتيجية بمقارنة واضحة للتكلفة والعائد والمخاطر، وسجل القرارات والمسؤوليات.",
      },
      {
        id: "troubleshooting-19",
        title: "Departmental Strategy Conflicts",
        note: "المشكلة: خطة المبيعات تتعارض مع قدرة العمليات أو ميزانية المالية. التشخيص: ارسم الاعتماديات بين المبادرات وأثر كل قرار على الإدارات الأخرى. الحل: أنشئ Cross-Functional Alignment وآلية مشتركة لاعتماد الأهداف والموارد.",
      },
      {
        id: "troubleshooting-20",
        title: "Strategic Assumptions Prove Wrong",
        note: "المشكلة: افتراض أساسي مثل استعداد العملاء للدفع أو سرعة نمو السوق لا يتحقق. التشخيص: حدد الافتراض الذي فشل ومدى تأثيره على Business Case. الحل: اختبر الفرضيات مبكرًا باستخدام Pilot أو Market Experiment، ثم عدل الاستراتيجية وفق الأدلة.",
      },
      {
        id: "troubleshooting-21",
        title: "Technology Disrupts Existing Business",
        note: "المشكلة: تقنية جديدة تغير قواعد المنافسة وتجعل نموذج الشركة الحالي أقل جاذبية. التشخيص: حلل سرعة التبني والتكلفة والقدرات الجديدة وتأثيرها على سلسلة القيمة. الحل: حدد فرص التكيف أو الشراكة أو الابتكار أو بناء نموذج أعمال جديد.",
      },
      {
        id: "troubleshooting-22",
        title: "Digital Transformation Underperformance",
        note: "المشكلة: استثمارات التحول الرقمي لا تحقق العائد المتوقع. التشخيص: راجع اختيار المبادرات ومعدل الاستخدام والتكامل وجودة البيانات والمهارات. الحل: اربط كل مبادرة بمشكلة تجارية واضحة ومؤشر عائد ومالك تنفيذ وخطة تبنٍّ.",
      },
      {
        id: "troubleshooting-23",
        title: "Organizational Capability Gap",
        note: "المشكلة: الشركة تمتلك استراتيجية جيدة لكنها تفتقر إلى المهارات أو الأنظمة اللازمة لتنفيذها. التشخيص: قارن القدرات الحالية بالقدرات المطلوبة. الحل: حدد ما يجب بناؤه داخليًا أو شراؤه أو الحصول عليه عبر شراكات، وضع خطة زمنية لسد الفجوات.",
      },
      {
        id: "troubleshooting-24",
        title: "Strategic Partnership Underperformance",
        note: "المشكلة: شراكة تجارية لا تحقق الإيرادات أو القيمة المتوقعة. التشخيص: راجع أهداف الشراكة ومساهمات الأطراف ومعدلات الإحالة والتنفيذ والمسؤوليات. الحل: أعد التفاوض على نموذج التعاون أو عدل الحوافز أو أوقف الشراكة إذا لم تعد مجدية.",
      },
      {
        id: "troubleshooting-25",
        title: "M&A Synergies Not Realized",
        note: "المشكلة: عملية الاستحواذ لم تحقق وفورات التكلفة أو فرص النمو المتوقعة. التشخيص: قارن Synergy Targets بالنتائج الفعلية وافحص تكامل الأنظمة والفرق والعملاء. الحل: أنشئ Integration Plan بمالكين ومواعيد ومؤشرات واضحة، وأعد تقييم الافتراضات المالية.",
      },
      {
        id: "troubleshooting-26",
        title: "Strategic Risk Materialization",
        note: "المشكلة: خطر كان مسجلًا في الخطة يتحول إلى أزمة فعلية. التشخيص: قيّم حجم الأثر والاحتمالية والاعتماديات والسيناريوهات البديلة. الحل: فعّل Contingency Plan وحدد القرارات العاجلة والمسؤوليات والتواصل مع أصحاب المصلحة.",
      },
      {
        id: "troubleshooting-27",
        title: "Excessive Strategic Initiatives",
        note: "المشكلة: المؤسسة تطلق عددًا كبيرًا من المبادرات بالتوازي، مما يشتت الموارد والقيادات. التشخيص: قارن حجم المبادرات بالطاقة التنفيذية والاعتماديات. الحل: حدد عددًا محدودًا من Strategic Priorities وأوقف أو أرجئ المبادرات الأقل تأثيرًا.",
      },
      {
        id: "troubleshooting-28",
        title: "Strategy Becomes Outdated",
        note: "المشكلة: تغيرات السوق تجعل الخطة الاستراتيجية غير مناسبة للواقع الحالي. التشخيص: راجع مؤشرات السوق والمنافسة والتكنولوجيا والافتراضات الأساسية. الحل: استخدم Strategic Review دورية وTrigger Events تحدد متى يجب تعديل الأولويات أو السيناريوهات.",
      },
      {
        id: "troubleshooting-29",
        title: "Poor Strategic Performance Visibility",
        note: "المشكلة: الإدارة لا تستطيع معرفة ما إذا كانت الشركة تتقدم نحو أهدافها. التشخيص: افحص جودة البيانات وتعريفات KPIs وتكرار تحديث التقارير. الحل: أنشئ Strategy Dashboard يوضح المستهدف والفعلي والانحراف والاتجاه والمالك والإجراء التصحيحي.",
      },
      {
        id: "troubleshooting-30",
        title: "Strategy Recommendations Rejected by Leadership",
        note: "المشكلة: الإدارة ترفض التوصية رغم وجود تحليل جيد. التشخيص: راجع توافق التوصية مع أهداف الشركة وجودة الأدلة والافتراضات والجدوى والمخاطر. الحل: أعد تقديم البدائل في صورة Decision Brief يوضح الخيارات والمفاضلات والعائد والتكلفة وما سيحدث عند عدم اتخاذ القرار.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Business Strategist
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Strategic Objectives",
          url: "https://balancedscorecard.org/strategic-planning-basics/",
          note: "يبدأ يومه بمراجعة الأهداف الاستراتيجية للشركة والمبادرات المسندة إليه، ويفهم كيف ترتبط مهامه بالنتائج التجارية المطلوبة.",
        },
        {
          id: "junior-day-2",
          title: "Collect Market Intelligence",
          url: "https://data.worldbank.org/",
          note: "يجمع بيانات عن حجم الأسواق والاتجاهات الاقتصادية وسلوك العملاء والمنافسين من التقارير والدراسات والمصادر المتاحة، ويتحقق من تاريخ البيانات وموثوقيتها.",
        },
        {
          id: "junior-day-3",
          title: "Conduct Competitor Research",
          url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
          note: "يراجع منتجات المنافسين وأسعارهم وشرائح العملاء وقنوات التوزيع ومزاياهم التنافسية، ويحدث Competitive Intelligence Database.",
        },
        {
          id: "junior-day-4",
          title: "Analyze Industry Trends",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يراقب التغيرات التكنولوجية والتنظيمية والاقتصادية التي تؤثر على الصناعة، ويعد ملخصًا يوضح الاتجاهات والفرص والمخاطر المحتملة.",
        },
        {
          id: "junior-day-5",
          title: "Prepare SWOT and PESTLE Analysis",
          url: "https://balancedscorecard.org/strategic-planning-basics/",
          note: "يساعد في إعداد تحليلات SWOT وPESTLE باستخدام المعلومات الداخلية والخارجية، ويصنف النتائج ويدعم كل استنتاج بمصدر أو دليل.",
        },
        {
          id: "junior-day-6",
          title: "Support Market Sizing",
          url: "https://stripe.com/resources/more/tam-sam-and-som",
          note: "يجمع بيانات السوق والعملاء المحتملين والأسعار ومعدلات التبني، ويساعد في إعداد تقديرات TAM وSAM وSOM مع توثيق الافتراضات.",
        },
        {
          id: "junior-day-7",
          title: "Analyze Business Models",
          url: "https://www.strategyzer.com/library/the-business-model-canvas",
          note: "يدرس نماذج الإيرادات والقيمة المقدمة والتكاليف والقنوات والشراكات لدى الشركة والمنافسين، ويساعد في إعداد Business Model Canvas.",
        },
        {
          id: "junior-day-8",
          title: "Build Financial and Market Analysis",
          url: "https://support.microsoft.com/en-us/excel",
          note: "يستخدم Excel لتحليل الإيرادات والتكاليف وهوامش الربح ومعدلات النمو والسيناريوهات الأولية، ويراجع اتساق الأرقام والافتراضات.",
        },
        {
          id: "junior-day-9",
          title: "Update Strategic KPIs",
          url: "https://balancedscorecard.org/strategic-planning-basics/",
          note: "يجمع نتائج الأداء من الإدارات ويحدث مؤشرات الأداء الاستراتيجية، ويتحقق من القيم الفعلية والمستهدفات والانحرافات.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Strategic Dashboards",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يساعد في تحديث Power BI أو Tableau Dashboards لعرض الأداء المالي والتجاري والتشغيلي، ويضمن وضوح تعريفات المؤشرات ومصادرها.",
        },
        {
          id: "junior-day-11",
          title: "Evaluate Strategic Initiatives",
          url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
          note: "يجمع معلومات عن المبادرات المقترحة مثل التكلفة والموارد والعائد المتوقع والمخاطر والمدة، ويجهز مقارنة أولية لدعم ترتيب الأولويات.",
        },
        {
          id: "junior-day-12",
          title: "Support Strategy Workshops",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يجهز عروض البيانات والمخططات والأسئلة الخاصة بورش التخطيط الاستراتيجي، ويسجل الأفكار والقرارات والافتراضات والمبادرات المقترحة.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Management Reports",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يحول نتائج التحليل إلى تقارير وعروض مختصرة توضح الوضع الحالي والاتجاهات والفجوات والفرص، مع إبراز المصادر والافتراضات.",
        },
        {
          id: "junior-day-14",
          title: "Track Strategic Initiative Progress",
          url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
          note: "يتابع حالة المبادرات مع المسؤولين عنها، ويحدث المواعيد والإنجازات والعوائق والمخاطر، ويرفع أي تأخير أو انحراف إلى المسؤول الأعلى.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Corporate Strategic Performance",
          url: "https://balancedscorecard.org/strategic-planning-basics/",
          note: "يراجع أداء الشركة مقارنة بالأهداف طويلة الأجل، ويحلل الإيرادات والربحية والحصة السوقية والقدرات التشغيلية ومؤشرات التنافسية، ويحدد القضايا التي تحتاج إلى تدخل قيادي.",
        },
        {
          id: "senior-day-2",
          title: "Lead Executive Strategy Discussions",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يقود اجتماعات مع CEO وCFO ورؤساء الإدارات لمناقشة التحديات والفرص والأولويات، ويحول النقاش إلى خيارات وقرارات استراتيجية واضحة.",
        },
        {
          id: "senior-day-3",
          title: "Define Strategic Direction",
          url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
          note: "يشارك في تحديد الاتجاه طويل الأجل للشركة، ويوازن بين النمو والربحية والابتكار والمخاطر والموارد، ويصوغ الاختيارات التي يجب أن تركز عليها المؤسسة.",
        },
        {
          id: "senior-day-4",
          title: "Assess Market and Industry Opportunities",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يقود تقييم الأسواق والقطاعات الجديدة، ويحلل جاذبية الصناعة والمنافسة والطلب والعوامل الاقتصادية والتنظيمية، ويحدد فرص الاستثمار أو التوسع.",
        },
        {
          id: "senior-day-5",
          title: "Review Competitive Positioning",
          url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/strategic-positioning.aspx",
          note: "يحلل موقع الشركة التنافسي ومصادر تميزها ومدى استدامة ميزتها، ويحدد التغييرات المطلوبة في التموضع أو التسعير أو عروض القيمة.",
        },
        {
          id: "senior-day-6",
          title: "Evaluate Strategic Growth Options",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يقارن بين فرص النمو مثل التوسع الجغرافي وتطوير المنتجات والاستحواذ والشراكات ودخول قطاعات جديدة، ويقيم القيمة والعائد والمخاطر والقدرات المطلوبة.",
        },
        {
          id: "senior-day-7",
          title: "Lead Business Model Reviews",
          url: "https://www.strategyzer.com/library/the-business-model-canvas",
          note: "يراجع مدى صلاحية نموذج الأعمال الحالي واستدامة مصادر الإيرادات وهيكل التكاليف والقيمة المقدمة، ويقود دراسة التعديلات أو النماذج البديلة.",
        },
        {
          id: "senior-day-8",
          title: "Build Strategic Scenarios",
          url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
          note: "يقود إعداد سيناريوهات مستقبلية للتغيرات الاقتصادية والتنافسية والتكنولوجية، ويحدد مؤشرات الإنذار المبكر وخطط الاستجابة لكل سيناريو.",
        },
        {
          id: "senior-day-9",
          title: "Evaluate Investment Decisions",
          url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
          note: "يراجع Business Cases للمشروعات والاستثمارات الكبرى، ويتحقق من الافتراضات المالية والعائد والمخاطر والملاءمة الاستراتيجية قبل تقديم التوصية.",
        },
        {
          id: "senior-day-10",
          title: "Prioritize Strategic Portfolio",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يقود ترتيب المبادرات الاستراتيجية حسب القيمة والتأثير والموارد والاعتماديات والمخاطر، ويقدم توصيات بشأن ما يجب تمويله أو تأجيله أو إيقافه.",
        },
        {
          id: "senior-day-11",
          title: "Align Strategy with Financial Planning",
          url: "https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026",
          note: "يتعاون مع CFO وفريق التخطيط المالي لربط الأهداف الاستراتيجية بالميزانية والتوقعات والموارد والإنفاق الرأسمالي والعائد المتوقع.",
        },
        {
          id: "senior-day-12",
          title: "Oversee Strategy Execution",
          url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
          note: "يتابع تنفيذ المبادرات مع قادة الإدارات، ويراجع المعالم الزمنية والنتائج والاعتماديات والعوائق، ويتدخل عند وجود انحرافات تؤثر على الأهداف الرئيسية.",
        },
        {
          id: "senior-day-13",
          title: "Manage Strategic Risks",
          url: "https://www.iso.org/standard/65694.html",
          note: "يراجع المخاطر المؤثرة على مستقبل الشركة، ويقيم الاحتمالية والأثر وخطط الاستجابة، ويناقش المخاطر الجوهرية مع الإدارة العليا.",
        },
        {
          id: "senior-day-14",
          title: "Drive Cross-Functional Alignment",
          url: "https://www.pmi.org/learning/library/framework-aligning-strategy-execution-9349",
          note: "يعمل مع المبيعات والتسويق والعمليات والمالية والموارد البشرية والتكنولوجيا لضمان اتساق خطط الإدارات مع الاستراتيجية العامة وتوزيع المسؤوليات بوضوح.",
        },
        {
          id: "senior-day-15",
          title: "Review Strategic Transformation Programs",
          url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
          note: "يتابع برامج التحول المؤسسي والرقمي وإعادة الهيكلة، ويقيم أثرها على الكفاءة والقدرات والتكاليف وتجربة العملاء، ويقترح تعديلات على مسار التنفيذ.",
        },
        {
          id: "senior-day-16",
          title: "Develop Strategic Capabilities",
          url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-value-chain.aspx",
          note: "يحدد القدرات التي تحتاج الشركة إلى بنائها أو استقطابها أو الحصول عليها عبر الشراكات، ويضع توصيات لتطوير التكنولوجيا والموارد البشرية والعمليات.",
        },
        {
          id: "senior-day-17",
          title: "Present Recommendations to Leadership",
          url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
          note: "يقدم التوصيات الاستراتيجية للإدارة العليا أو مجلس الإدارة، ويوضح البدائل والافتراضات والأرقام والمفاضلات والمخاطر والقرارات المطلوبة.",
        },
        {
          id: "senior-day-18",
          title: "Review and Adapt Long-Term Strategy",
          url: "https://balancedscorecard.org/strategic-planning-basics/",
          note: "يقود المراجعة الدورية للاستراتيجية في ضوء نتائج التنفيذ وتغيرات السوق، ويقرر بالتعاون مع القيادة ما إذا كانت الأولويات أو الاستثمارات أو الأهداف تحتاج إلى تعديل.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Strategic Research",
          description:
            "استخدام AI لجمع المعلومات الاستراتيجية، تحليل الأسواق والصناعات والمنافسين، واكتشاف فرص النمو والتهديدات مع التحقق من المصادر.",
          days: [
            {
              id: "business-strategist-research-iiba",
              title: "Research Strategic Management Frameworks",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "استخدم AI لفهم وتطبيق Porter’s Five Forces وValue Chain وCompetitive Advantage وStrategic Positioning. المطلوب مش تلخيص النظريات، لكن تحديد إمتى تستخدم كل Framework في قرار استراتيجي حقيقي.",
            },
            {
              id: "business-strategist-research-industry",
              title: "Research Industry and Market Intelligence",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "اطلب من AI تجميع الاتجاهات الاقتصادية والتكنولوجية والتنظيمية التي تؤثر على الصناعة، مع توثيق المصدر والتاريخ والجغرافيا ومدى موثوقية كل معلومة.",
            },
            {
              id: "business-strategist-research-worldbank",
              title: "Analyze Macroeconomic and Market Data",
              url: "https://data.worldbank.org/",
              note: "استخدم AI لمساعدتك في تفسير بيانات النمو الاقتصادي والسكان والدخل والتجارة والاستثمار. افصل بين البيانات الفعلية والتوقعات والافتراضات قبل استخدامها في قرار التوسع.",
            },
            {
              id: "business-strategist-research-competitors",
              title: "Build Competitive Intelligence",
              url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/strategic-positioning.aspx",
              note: "اجمع معلومات المنافسين من مواقعهم وتقاريرهم وإعلاناتهم وأسعارهم وقنواتهم. استخدم AI لتصنيف المنافسين واكتشاف أنماط التموضع ونقاط القوة والضعف، مع عدم اعتبار أي استنتاج غير موثق حقيقة.",
            },
            {
              id: "business-strategist-research-trends",
              title: "Identify Emerging Trends and Disruptions",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "حلل الاتجاهات الناشئة والـ Weak Signals التي قد تغير الصناعة خلال السنوات القادمة. اطلب من AI توضيح تأثير كل اتجاه على نموذج الأعمال والعملاء والتكاليف والمنافسة.",
            },
            {
              id: "business-strategist-research-growth",
              title: "Research Growth and Expansion Opportunities",
              url: "https://www.strategyzer.com/library/the-business-model-canvas",
              note: "استخدم AI لدراسة فرص دخول أسواق جديدة، إطلاق منتجات، بناء شراكات، تغيير قنوات التوزيع أو استهداف شرائح مختلفة. جهز لكل فرصة فرضية تجارية تحتاج إلى اختبار.",
            },
            {
              id: "business-strategist-research-tam",
              title: "Validate TAM SAM SOM Assumptions",
              url: "https://stripe.com/resources/more/tam-sam-and-som",
              note: "اطلب من AI مراجعة طريقة حساب حجم السوق وتحديد الافتراضات المفقودة. لا تقبل أرقام TAM ضخمة بدون تحديد السوق الجغرافي والعميل المستهدف والأسعار والقدرة الفعلية على الوصول.",
            },
            {
              id: "business-strategist-research-business-model",
              title: "Research Business Model Innovation",
              url: "https://www.strategyzer.com/library/the-business-model-canvas",
              note: "قارن نماذج الإيرادات والاشتراكات والعمولات والترخيص والبيع المباشر والمنصات. استخدم AI لاكتشاف نماذج بديلة وتوضيح أثر كل نموذج على الربحية والتشغيل.",
            },
            {
              id: "business-strategist-research-investment",
              title: "Research Investment and Strategic Business Cases",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "استخدم AI لمراجعة منهجيات تقييم الاستثمارات والـ Business Cases، وتحديد التكاليف والمنافع والمخاطر والبدائل وتكلفة الفرصة البديلة.",
            },
            {
              id: "business-strategist-research-benchmarks",
              title: "Benchmark Business Performance",
              url: "https://www.oecd.org/",
              note: "اجمع مؤشرات مرجعية للصناعة مثل النمو والهوامش والإنتاجية والتكاليف والاختراق السوقي. تحقق من قابلية المقارنة بين الشركات قبل اعتبار الـ Benchmark هدفًا مناسبًا.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Strategic Analysis",
          description:
            "تحويل بيانات الشركة والسوق إلى تشخيص استراتيجي، بدائل قابلة للمقارنة، وتوصيات مدعومة بالأدلة.",
          days: [
            {
              id: "business-strategist-analysis-swot",
              title: "Generate Evidence-Based SWOT Analysis",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "قدم لـ AI بيانات الشركة والسوق والمنافسين، واطلب تصنيف Strengths وWeaknesses وOpportunities وThreats. راجع كل نقطة وحدد هل هي مدعومة بدليل أم مجرد افتراض.",
            },
            {
              id: "business-strategist-analysis-pestle",
              title: "Analyze External PESTLE Factors",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "استخدم AI لتحليل العوامل السياسية والاقتصادية والاجتماعية والتكنولوجية والقانونية والبيئية، ثم اربط كل عامل بتأثير تجاري محتمل ودرجة أهميته.",
            },
            {
              id: "business-strategist-analysis-five-forces",
              title: "Evaluate Industry Competitive Forces",
              url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/industry-structure.aspx",
              note: "حلل قوة المنافسة والبدائل والعملاء والموردين واحتمال دخول منافسين جدد. استخدم النتائج لتحديد جاذبية الصناعة والضغوط التي تؤثر على هوامش الربح.",
            },
            {
              id: "business-strategist-analysis-market-sizing",
              title: "Analyze Market Size and Market Share",
              url: "https://stripe.com/resources/more/tam-sam-and-som",
              note: "اطلب من AI مراجعة حسابات TAM وSAM وSOM والحصة السوقية ومعدلات الاختراق. اختبر الحسابات من خلال مصادر مستقلة وسيناريوهات متحفظة وأساسية ومتفائلة.",
            },
            {
              id: "business-strategist-analysis-competitors",
              title: "Compare Competitive Positioning",
              url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/strategic-positioning.aspx",
              note: "حلل اختلاف عروض القيمة والأسعار وتجربة العميل وقنوات البيع ومصادر التميز بين الشركة والمنافسين. حدد أين يمكن للشركة أن تنافس بوضوح وأين لا يجب أن تدخل.",
            },
            {
              id: "business-strategist-analysis-value-chain",
              title: "Analyze Value Chain and Cost Drivers",
              url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-value-chain.aspx",
              note: "استخدم AI لمراجعة أنشطة الشركة من اكتساب العميل حتى التسليم وخدمة ما بعد البيع. حدد الأنشطة التي تخلق قيمة والأنشطة التي ترفع التكلفة دون عائد واضح.",
            },
            {
              id: "business-strategist-analysis-business-model",
              title: "Evaluate Business Model Sustainability",
              url: "https://www.strategyzer.com/library/the-business-model-canvas",
              note: "حلل شرائح العملاء والقيمة والقنوات والإيرادات والتكاليف والشركاء والموارد والأنشطة الرئيسية. اختبر اعتماد الشركة على عميل أو قناة أو مصدر دخل واحد.",
            },
            {
              id: "business-strategist-analysis-scenarios",
              title: "Build Strategic Scenario Analysis",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "اطلب من AI بناء سيناريوهات مختلفة لتغير الطلب والأسعار والتكاليف والمنافسة والتشريعات. قارن تأثير كل سيناريو على الإيرادات والربحية والسيولة والقدرات المطلوبة.",
            },
            {
              id: "business-strategist-analysis-financial",
              title: "Evaluate Strategic Financial Performance",
              url: "https://support.microsoft.com/en-us/excel",
              note: "استخدم AI مع Excel لتحليل نمو الإيرادات وهوامش الربح والتكاليف والتدفقات النقدية والعائد على الاستثمار. اربط الأرقام بالقرارات التجارية بدل الاكتفاء بوصف الزيادة أو الانخفاض.",
            },
            {
              id: "business-strategist-analysis-portfolio",
              title: "Analyze Strategic Initiative Portfolio",
              url: "https://www.pmi.org/",
              note: "قارن المبادرات حسب القيمة الاستراتيجية والعائد المتوقع والتكلفة والمخاطر والمدة والاعتماديات. اكتشف التعارض على الموارد والمبادرات التي تستهلك ميزانية دون مساهمة واضحة.",
            },
            {
              id: "business-strategist-analysis-options",
              title: "Compare Strategic Growth Alternatives",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "اطلب من AI مقارنة Build وBuy وPartner، أو التوسع الجغرافي وتطوير المنتجات والاستحواذ. جهز Decision Matrix توضح المنافع والتكاليف والمخاطر والافتراضات لكل بديل.",
            },
            {
              id: "business-strategist-analysis-kpis",
              title: "Diagnose Strategic KPI Performance",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "حلل الفجوة بين المستهدف والفعلي، وحدد المؤشرات التي تقود الانحراف والأسباب المحتملة. ميّز بين المؤشرات المتأخرة Lagging والقيادية Leading Indicators.",
            },
            {
              id: "business-strategist-analysis-risk",
              title: "Assess Strategic Risks and Dependencies",
              url: "https://www.iso.org/standard/65694.html",
              note: "استخدم AI لاكتشاف المخاطر والاعتماديات المرتبطة بكل اختيار استراتيجي، مثل التمويل والتكنولوجيا والموردين والموارد البشرية والتشريعات، ثم راجع احتمالية التأثير وخطط الاستجابة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Strategic Deliverables",
          description:
            "استخدام AI لإنتاج وثائق العمل الفعلية التي يقدمها Business Strategist للإدارة التنفيذية ومجلس الإدارة.",
          days: [
            {
              id: "business-strategist-production-market-report",
              title: "Produce Market Intelligence Report",
              url: "https://data.worldbank.org/",
              note: "جهز تقريرًا عن السوق يتضمن حجمه ونموه والشرائح المستهدفة والاتجاهات والمنافسين والفرص والمخاطر. أرفق مصادر البيانات وتاريخها وافتراضات التحليل.",
            },
            {
              id: "business-strategist-production-competitor",
              title: "Build Competitor Benchmarking Report",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "استخدم AI لتنظيم مقارنة المنافسين في جدول موحد يشمل المنتجات والأسعار والتموضع والقنوات وتجربة العميل ونقاط التميز. أضف Strategic Implications توضح ما الذي يجب أن تتعلمه الشركة.",
            },
            {
              id: "business-strategist-production-swot",
              title: "Prepare Strategic Situation Assessment",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "أنشئ تقريرًا يجمع SWOT وPESTLE وPorter's Five Forces والقدرات الداخلية، مع تحديد أهم القضايا الاستراتيجية التي تحتاج إلى قرارات.",
            },
            {
              id: "business-strategist-production-market-sizing",
              title: "Prepare TAM SAM SOM Model",
              url: "https://stripe.com/resources/more/tam-sam-and-som",
              note: "استخدم AI لمساعدتك في بناء ملف حسابات حجم السوق والشرائح الممكن الوصول إليها والحصة المستهدفة. وثق المعادلات ومصادر البيانات والافتراضات والسيناريوهات.",
            },
            {
              id: "business-strategist-production-business-model",
              title: "Develop Business Model Canvas",
              url: "https://www.strategyzer.com/library/the-business-model-canvas",
              note: "جهز Business Model Canvas يوضح العملاء والقيمة والقنوات والعلاقات والإيرادات والتكاليف والأنشطة والموارد والشركاء. قدم نسخة للنموذج الحالي وأخرى للنموذج المقترح.",
            },
            {
              id: "business-strategist-production-strategy",
              title: "Draft Corporate Strategy Document",
              url: "https://balancedscorecard.org/strategic-planning-basics/",
              note: "استخدم AI لتنظيم وثيقة الاستراتيجية التي تشمل الرؤية والأهداف طويلة الأجل والاختيارات التنافسية ومحاور النمو والمبادرات والموارد والمخاطر ومؤشرات قياس النجاح.",
            },
            {
              id: "business-strategist-production-scenarios",
              title: "Prepare Strategic Scenario Planning Pack",
              url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
              note: "جهز ملف السيناريوهات الذي يعرض الافتراضات ومحركات التغيير والنتائج المحتملة ومؤشرات الإنذار المبكر وخيارات الاستجابة، بدل الاعتماد على توقع واحد للمستقبل.",
            },
            {
              id: "business-strategist-production-business-case",
              title: "Develop Strategic Business Case",
              url: "https://www.gov.uk/government/publications/guidance-on-developing-business-cases/guidance-on-developing-business-cases-for-projects-and-programmes",
              note: "استخدم AI في إعداد مسودة Business Case تشمل المشكلة والفرصة والبدائل والتكلفة والمنافع والعائد والمخاطر والجدوى والمواءمة الاستراتيجية. راجع الأرقام مع Finance قبل التقديم.",
            },
            {
              id: "business-strategist-production-portfolio",
              title: "Create Strategic Initiative Portfolio",
              url: "https://www.pmi.org/",
              note: "أنشئ Portfolio يوضح المبادرات المقترحة وقيمتها وميزانيتها ومالك كل مبادرة والجدول الزمني والاعتماديات ومؤشرات النجاح والتوصية بالتمويل أو التأجيل.",
            },
            {
              id: "business-strategist-production-kpi",
              title: "Design Strategic KPI Scorecard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "استخدم AI لصياغة بطاقة مؤشرات تتضمن اسم المؤشر وتعريفه ومعادلة حسابه ومصدر البيانات والمسؤول عنه والمستهدف ودورية القياس وإجراء التصحيح.",
            },
            {
              id: "business-strategist-production-executive",
              title: "Prepare Executive Strategy Presentation",
              url: "https://www.pmi.org/learning/library/four-ps-strategy-execution-7472",
              note: "حوّل التحليلات إلى عرض تنفيذي يوضح الوضع الحالي والفرصة والخيارات والتوصية والتكلفة والمخاطر والقرار المطلوب من CEO أو مجلس الإدارة. اجعل كل شريحة تدعم رسالة واحدة.",
            },
            {
              id: "business-strategist-production-roadmap",
              title: "Build Strategic Roadmap",
              url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
              note: "جهز خارطة طريق تربط الأهداف بالمبادرات والمراحل والمسؤوليات والموارد والاعتماديات والنتائج المتوقعة، مع تحديد نقاط مراجعة واتخاذ القرار.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Strategic Automation",
          description:
            "أتمتة تجميع المعلومات وتحديث المؤشرات ومتابعة المبادرات وإعداد التقارير الدورية، مع الاحتفاظ بمراجعة الإنسان للقرارات.",
          days: [
            {
              id: "business-strategist-automation-intelligence",
              title: "Automate Market Intelligence Collection",
              url: "https://n8n.io/",
              note: "ابنِ Workflow يجمع تحديثات السوق والمنافسين من مصادر مسموح باستخدامها، ويصنفها حسب الصناعة والموضوع والأهمية، ويرسل ملخصًا دوريًا للمراجعة.",
            },
            {
              id: "business-strategist-automation-competitors",
              title: "Automate Competitor Monitoring",
              url: "https://n8n.io/",
              note: "تابع التغيرات المعلنة في أسعار المنافسين ومنتجاتهم وصفحاتهم وأخبارهم من المصادر المتاحة قانونيًا. خزّن التغيير وتاريخه ومصدره وأرسل تنبيهًا عند وجود تطور مهم.",
            },
            {
              id: "business-strategist-automation-research",
              title: "Automate Strategic Research Briefs",
              url: "https://www.make.com/",
              note: "أنشئ دورة عمل تستقبل موضوعًا بحثيًا، تجمع المصادر، تلخص النتائج باستخدام AI، وتنتج Research Brief يحتوي على الروابط والتاريخ ونقاط تحتاج إلى تحقق.",
            },
            {
              id: "business-strategist-automation-kpi",
              title: "Automate Strategic KPI Updates",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اربط مصادر البيانات المعتمدة لتحديث مؤشرات الأداء بصورة دورية، واستخدم AI لتفسير الانحرافات الأولية وإرسال الاستثناءات إلى أصحاب المؤشرات.",
            },
            {
              id: "business-strategist-automation-dashboard",
              title: "Automate Executive Dashboard Refresh",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اضبط تحديث البيانات والتقارير الدورية، وتحقق من فشل التحديث أو تغير تعريف المؤشرات أو نقص البيانات قبل إرسال Dashboard للإدارة.",
            },
            {
              id: "business-strategist-automation-initiative",
              title: "Automate Strategic Initiative Tracking",
              url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
              note: "اربط سجل المبادرات بأدوات إدارة المشاريع، واجمع نسبة الإنجاز والمعالم المتأخرة والعوائق والاعتماديات، وأرسل تنبيهات للمسؤولين.",
            },
            {
              id: "business-strategist-automation-business-case",
              title: "Automate Business Case Intake",
              url: "https://n8n.io/",
              note: "أنشئ نموذجًا موحدًا لاستقبال المبادرات يتضمن المشكلة والفرصة والتكلفة والعائد والموارد والمخاطر. استخدم AI لاكتشاف البيانات الناقصة قبل دخول المبادرة مرحلة التقييم.",
            },
            {
              id: "business-strategist-automation-workshop",
              title: "Automate Strategy Workshop Documentation",
              url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
              note: "حوّل ملاحظات الاجتماعات المصرح بتسجيلها إلى مسودة محضر وقرارات وافتراضات ومهام ومسؤوليات. يجب مراجعة المشاركين واعتماد القرارات قبل إضافتها للسجل الرسمي.",
            },
            {
              id: "business-strategist-automation-alerts",
              title: "Create Strategic Early Warning Alerts",
              url: "https://n8n.io/",
              note: "حدد إشارات مثل انخفاض الحصة السوقية أو تراجع الهامش أو ارتفاع تكلفة اكتساب العميل أو تأخر مبادرة حرجة. أرسل تنبيهًا عند تجاوز العتبات المعتمدة.",
            },
            {
              id: "business-strategist-automation-reports",
              title: "Automate Monthly Strategy Reporting",
              url: "https://www.make.com/",
              note: "اجمع بيانات الأداء والمبادرات والمخاطر في تقرير شهري موحد، واستخدم AI لإعداد مسودة Executive Commentary مع إظهار مصدر كل رقم وأي بيانات ناقصة.",
            },
            {
              id: "business-strategist-automation-approvals",
              title: "Automate Strategic Approval Workflows",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "صمم مسار اعتماد للمبادرات والتغييرات الاستراتيجية حسب الصلاحيات، مع تسجيل صاحب القرار وتاريخه ومبرراته. الأتمتة تنظم الاعتماد ولا تتخذ القرار بدل الإدارة.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Strategic Business Applications",
          description:
            "بناء تطبيقات داخلية تساعد Business Strategist والإدارة على إدارة البيانات والتحليلات والقرارات والمبادرات الاستراتيجية.",
          days: [
            {
              id: "business-strategist-app-market",
              title: "Build Market Intelligence Platform",
              url: "https://lovable.dev/",
              note: "ابنِ تطبيقًا يجمع بيانات الأسواق والصناعات والمنافسين والاتجاهات في مكان واحد. أضف مصدر المعلومة وتاريخها ودرجة الثقة والفرصة أو التهديد المرتبط بها.",
            },
            {
              id: "business-strategist-app-competitor",
              title: "Build Competitor Intelligence Database",
              url: "https://www.softr.io/",
              note: "أنشئ قاعدة بيانات للمنافسين تشمل المنتجات والأسعار والشرائح والقنوات وعروض القيمة والتحديثات التاريخية، مع فلاتر للمقارنة واستخراج التقارير.",
            },
            {
              id: "business-strategist-app-market-sizing",
              title: "Build TAM SAM SOM Calculator",
              url: "https://lovable.dev/",
              note: "أنشئ أداة لحساب حجم السوق من خلال مدخلات عدد العملاء والأسعار ومعدلات الوصول والتبني. اعرض السيناريوهات والافتراضات ومصادر كل مدخل.",
            },
            {
              id: "business-strategist-app-swot",
              title: "Build Strategic SWOT and PESTLE Workspace",
              url: "https://lovable.dev/",
              note: "أنشئ مساحة عمل لتجميع نقاط SWOT وPESTLE وربط كل نقطة بدليل وتأثير ودرجة أولوية، مع تحويل القضايا المهمة إلى مبادرات قابلة للمتابعة.",
            },
            {
              id: "business-strategist-app-model",
              title: "Build Business Model Simulator",
              url: "https://lovable.dev/",
              note: "ابنِ تطبيقًا لتعديل شرائح العملاء والأسعار ومصادر الإيرادات والتكاليف والعمولات، ومشاهدة أثر التغييرات على الإيرادات والهامش ونقطة التعادل.",
            },
            {
              id: "business-strategist-app-scenario",
              title: "Build Strategic Scenario Simulator",
              url: "https://lovable.dev/",
              note: "أنشئ أداة لتغيير افتراضات النمو والأسعار والتكاليف والطلب والمنافسة، ومقارنة النتائج المالية والتشغيلية في السيناريوهات المختلفة.",
            },
            {
              id: "business-strategist-app-business-case",
              title: "Build Business Case Evaluation Tool",
              url: "https://lovable.dev/",
              note: "أنشئ نموذج تقييم للمبادرات يضم التكلفة والمنافع والعائد والمخاطر والمدة والملاءمة الاستراتيجية، ويصدر مقارنة بين البدائل دون اتخاذ قرار التمويل تلقائيًا.",
            },
            {
              id: "business-strategist-app-portfolio",
              title: "Build Strategic Portfolio Management App",
              url: "https://lovable.dev/",
              note: "أنشئ لوحة تعرض المبادرات حسب الأولوية والقيمة والميزانية والمالك والحالة والاعتماديات، وتساعد القيادة على اكتشاف تعارض الموارد.",
            },
            {
              id: "business-strategist-app-kpi",
              title: "Build Strategy KPI Command Center",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ Dashboard موحدًا للأهداف الاستراتيجية ومؤشرات الأداء والمستهدفات والنتائج الفعلية والانحرافات والمسؤولين وإجراءات التصحيح.",
            },
            {
              id: "business-strategist-app-roadmap",
              title: "Build Strategic Roadmap Tracker",
              url: "https://lovable.dev/",
              note: "ابنِ تطبيقًا لربط الأهداف بالمبادرات والمراحل والمسؤوليات والمعالم والموارد والمخاطر، مع عرض التأخيرات والاعتماديات.",
            },
            {
              id: "business-strategist-app-decision",
              title: "Build Executive Decision Log",
              url: "https://www.softr.io/",
              note: "أنشئ سجلًا للقرارات الاستراتيجية يضم المشكلة والبدائل والبيانات والافتراضات والتوصية وصاحب القرار والنتيجة الفعلية بعد التنفيذ، حتى تتعلم الشركة من قراراتها السابقة.",
            },
            {
              id: "business-strategist-app-knowledge",
              title: "Build Strategy Knowledge Base",
              url: "https://www.notion.so/product",
              note: "أنشئ مكتبة منظمة للاستراتيجيات ودراسات السوق وتحليلات المنافسين وBusiness Cases وقرارات القيادة، مع بحث ذكي يسترجع المعلومة ومصدرها.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Business Strategist AI Copilot",
          description:
            "مساعد استراتيجي يعمل مع Business Strategist على دورة العمل من البحث والتشخيص حتى بناء البدائل وإعداد التوصيات ومتابعة التنفيذ.",
          days: [
            {
              id: "business-strategist-agent-research",
              title: "Strategic Research Agent",
              url: "https://platform.openai.com/docs/",
              note: "يستقبل سؤالًا استراتيجيًا مثل: هل ندخل سوقًا جديدًا؟ ثم يبحث في مصادر الشركة والمصادر الخارجية المصرح بها، ويجهز Market Brief موثقًا بالمعلومات والافتراضات.",
            },
            {
              id: "business-strategist-agent-diagnosis",
              title: "Business Diagnosis Agent",
              url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
              note: "يحلل وضع الشركة باستخدام SWOT وPESTLE وPorter's Five Forces وValue Chain، ويحدد القضايا الاستراتيجية التي تستحق اهتمام القيادة.",
            },
            {
              id: "business-strategist-agent-competitor",
              title: "Competitive Intelligence Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحدث ملفات المنافسين ويقارن التموضع والأسعار والمنتجات والقنوات، ويرصد التغيرات المهمة ويشرح تأثيرها المحتمل على الشركة.",
            },
            {
              id: "business-strategist-agent-finance",
              title: "Strategic Financial Analysis Agent",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يحلل البيانات المالية والافتراضات والسيناريوهات، ويجهز تقديرات أولية للإيرادات والتكاليف والهوامش والتدفقات النقدية، مع الإشارة إلى المدخلات غير المؤكدة.",
            },
            {
              id: "business-strategist-agent-options",
              title: "Strategic Options Agent",
              url: "https://www.gov.uk/government/publications/the-green-book--2",
              note: "يحول المشكلة إلى بدائل استراتيجية قابلة للمقارنة، مثل التوسع أو الشراكة أو الاستحواذ أو تطوير منتج، ويعرض مزايا وعيوب كل بديل.",
            },
            {
              id: "business-strategist-agent-businesscase",
              title: "Business Case Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجهز مسودة Business Case للمبادرات، تشمل المشكلة والفرصة والتكلفة والعائد والموارد والمخاطر والافتراضات والملاءمة الاستراتيجية.",
            },
            {
              id: "business-strategist-agent-kpi",
              title: "Strategic Performance Agent",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يراجع مؤشرات الأداء مقابل المستهدف، ويحدد الانحرافات والاتجاهات والأسئلة التي يجب توجيهها للإدارات المسؤولة.",
            },
            {
              id: "business-strategist-agent-execution",
              title: "Strategy Execution Agent",
              url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
              note: "يتابع تقدم المبادرات والمعالم والمخاطر والاعتماديات، ويعد تقريرًا يوضح ما تم وما تأخر وما يحتاج إلى تصعيد.",
            },
            {
              id: "business-strategist-agent-executive",
              title: "Executive Briefing Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحول نتائج البحث والتحليل إلى Executive Brief أو عرض قيادة يوضح المشكلة والخيارات والتوصية والقرار المطلوب، مع ربط الادعاءات بمصادرها.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Strategic Intelligence System",
          description:
            "فريق من الوكلاء المتخصصين يعمل على قاعدة معرفة استراتيجية مشتركة. كل Agent مسؤول عن جزء من التحليل، ثم يجمع Orchestrator النتائج في صورة واحدة لصانع القرار.",
          agents: {
            marketIntelligenceAgent: {
              title: "Market Intelligence Agent",
              description: "مسؤول عن فهم السوق والصناعة والاتجاهات الخارجية.",
              days: [
                {
                  id: "business-strategist-multi-market-1",
                  title: "Collect Market and Industry Data",
                  url: "https://data.worldbank.org/",
                  note: "يجمع بيانات السوق والنمو والطلب والمؤشرات الاقتصادية ويصنفها حسب المصدر والتاريخ والمنطقة.",
                },
                {
                  id: "business-strategist-multi-market-2",
                  title: "Identify Market Trends",
                  url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
                  note: "يكتشف الاتجاهات والتغيرات التي يمكن أن تؤثر على الصناعة، ويحدد الفرص والتهديدات المحتملة.",
                },
                {
                  id: "business-strategist-multi-market-3",
                  title: "Prepare Market Opportunity Report",
                  url: "https://platform.openai.com/docs/",
                  note: "يقدم تقريرًا موثقًا عن حجم السوق ومعدلات النمو والشرائح والفرص والفجوات في المعلومات.",
                },
              ],
            },

            competitorAgent: {
              title: "Competitive Intelligence Agent",
              description:
                "مسؤول عن مراقبة المنافسين وتحليل موقع الشركة التنافسي.",
              days: [
                {
                  id: "business-strategist-multi-competitor-1",
                  title: "Monitor Competitor Activities",
                  url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/strategic-positioning.aspx",
                  note: "يتابع المنتجات والأسعار والعروض والشراكات والتغيرات المعلنة للمنافسين من المصادر المسموح بها.",
                },
                {
                  id: "business-strategist-multi-competitor-2",
                  title: "Compare Competitive Positioning",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن عروض القيمة والشرائح والأسعار والقنوات ومصادر التميز، ويحدد الفجوات التنافسية.",
                },
                {
                  id: "business-strategist-multi-competitor-3",
                  title: "Generate Competitive Response Brief",
                  url: "https://platform.openai.com/docs/",
                  note: "يقترح خيارات استجابة للمنافسة، مع توضيح تأثيرها وتكلفتها والمخاطر والبيانات التي تحتاج إلى تحقق.",
                },
              ],
            },

            strategicAnalysisAgent: {
              title: "Strategic Analysis Agent",
              description:
                "مسؤول عن تحليل البيئة الداخلية والخارجية وتشخيص القضايا الاستراتيجية.",
              days: [
                {
                  id: "business-strategist-multi-analysis-1",
                  title: "Run SWOT and PESTLE Analysis",
                  url: "https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx",
                  note: "يجمع نتائج التحليل الداخلي والخارجي ويصنفها، ويربط كل نتيجة بدليل وتأثير محتمل.",
                },
                {
                  id: "business-strategist-multi-analysis-2",
                  title: "Evaluate Industry Structure",
                  url: "https://www.isc.hbs.edu/strategy/business-strategy/Pages/industry-structure.aspx",
                  note: "يحلل قوى المنافسة وجاذبية الصناعة والضغوط التي تؤثر على الربحية والميزة التنافسية.",
                },
                {
                  id: "business-strategist-multi-analysis-3",
                  title: "Identify Strategic Issues",
                  url: "https://platform.openai.com/docs/",
                  note: "يحول نتائج التحليلات إلى قائمة بالقضايا الاستراتيجية مرتبة حسب التأثير والإلحاح والأدلة المتاحة.",
                },
              ],
            },

            businessModelAgent: {
              title: "Business Model Innovation Agent",
              description:
                "مسؤول عن تحليل نموذج الأعمال الحالي واختبار النماذج البديلة.",
              days: [
                {
                  id: "business-strategist-multi-model-1",
                  title: "Analyze Current Business Model",
                  url: "https://www.strategyzer.com/library/the-business-model-canvas",
                  note: "يراجع شرائح العملاء والقيمة والقنوات والإيرادات والتكاليف والموارد والأنشطة والشركاء.",
                },
                {
                  id: "business-strategist-multi-model-2",
                  title: "Generate Alternative Business Models",
                  url: "https://platform.openai.com/docs/",
                  note: "يقترح نماذج بديلة ويقارن أثرها على الإيرادات والتكاليف والعمليات وتجربة العميل.",
                },
                {
                  id: "business-strategist-multi-model-3",
                  title: "Evaluate Business Model Viability",
                  url: "https://platform.openai.com/docs/",
                  note: "يختبر الافتراضات الأساسية للنموذج البديل ويحدد التجارب والبيانات المطلوبة للتحقق من جدواه.",
                },
              ],
            },

            financialStrategyAgent: {
              title: "Strategic Financial Agent",
              description:
                "مسؤول عن ربط الخيارات الاستراتيجية بالأثر المالي والقدرة التمويلية.",
              days: [
                {
                  id: "business-strategist-multi-finance-1",
                  title: "Evaluate Financial Performance",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "يحلل الإيرادات والتكاليف والهوامش والتدفقات النقدية والربحية حسب المنتج أو السوق أو وحدة الأعمال.",
                },
                {
                  id: "business-strategist-multi-finance-2",
                  title: "Model Strategic Financial Scenarios",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "يبني سيناريوهات مالية للتوسع والاستثمار وتغير الطلب والأسعار والتكاليف، ويقارن النتائج والافتراضات.",
                },
                {
                  id: "business-strategist-multi-finance-3",
                  title: "Assess Investment Returns",
                  url: "https://www.gov.uk/government/publications/the-green-book--2",
                  note: "يساعد في حساب ومراجعة العائد المتوقع والتكاليف والمنافع والمخاطر وتكلفة الفرصة البديلة.",
                },
              ],
            },

            growthStrategyAgent: {
              title: "Growth Strategy Agent",
              description: "مسؤول عن اكتشاف وتقييم فرص النمو والتوسع.",
              days: [
                {
                  id: "business-strategist-multi-growth-1",
                  title: "Identify Growth Opportunities",
                  url: "https://platform.openai.com/docs/",
                  note: "يحدد فرص النمو من خلال الأسواق الجديدة والمنتجات والعملاء والقنوات والشراكات.",
                },
                {
                  id: "business-strategist-multi-growth-2",
                  title: "Evaluate Market Entry Options",
                  url: "https://www.gov.uk/government/publications/the-green-book--2",
                  note: "يقارن خيارات دخول السوق من حيث حجم الفرصة والقدرات المطلوبة والتكاليف والمخاطر.",
                },
                {
                  id: "business-strategist-multi-growth-3",
                  title: "Prepare Growth Strategy Recommendations",
                  url: "https://platform.openai.com/docs/",
                  note: "يقدم توصيات نمو تتضمن الأولويات والموارد والنتائج المستهدفة ومؤشرات النجاح.",
                },
              ],
            },

            scenarioPlanningAgent: {
              title: "Strategic Scenario Planning Agent",
              description:
                "مسؤول عن بناء سيناريوهات المستقبل واختبار مرونة الاستراتيجية.",
              days: [
                {
                  id: "business-strategist-multi-scenario-1",
                  title: "Identify Critical Uncertainties",
                  url: "https://www.oecd.org/en/about/programmes/strategic-foresight.html",
                  note: "يحدد المتغيرات غير المؤكدة التي يمكن أن تغير مستقبل الصناعة أو الشركة.",
                },
                {
                  id: "business-strategist-multi-scenario-2",
                  title: "Build Alternative Future Scenarios",
                  url: "https://platform.openai.com/docs/",
                  note: "يبني سيناريوهات مستقبلية متماسكة، ويشرح الظروف التي قد تؤدي إلى كل سيناريو.",
                },
                {
                  id: "business-strategist-multi-scenario-3",
                  title: "Define Early Warning Indicators",
                  url: "https://platform.openai.com/docs/",
                  note: "يربط كل سيناريو بإشارات مبكرة ومؤشرات متابعة وخيارات استجابة محتملة.",
                },
              ],
            },

            portfolioAgent: {
              title: "Strategic Portfolio Agent",
              description:
                "مسؤول عن تقييم المبادرات وترتيب أولويات الاستثمار والموارد.",
              days: [
                {
                  id: "business-strategist-multi-portfolio-1",
                  title: "Evaluate Strategic Initiatives",
                  url: "https://www.pmi.org/",
                  note: "يحلل قيمة كل مبادرة وتكلفتها ومدتها ومخاطرها وارتباطها بالأهداف الاستراتيجية.",
                },
                {
                  id: "business-strategist-multi-portfolio-2",
                  title: "Prioritize Strategic Investments",
                  url: "https://www.gov.uk/government/publications/the-green-book--2",
                  note: "يقارن المبادرات باستخدام معايير موحدة، ويكشف تعارض الموارد والاعتماديات بين المبادرات.",
                },
                {
                  id: "business-strategist-multi-portfolio-3",
                  title: "Monitor Portfolio Performance",
                  url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
                  note: "يراقب تقدم المحفظة ونتائج المبادرات ويحدد ما يحتاج إلى إعادة ترتيب أو مراجعة.",
                },
              ],
            },

            riskAgent: {
              title: "Strategic Risk Agent",
              description:
                "مسؤول عن اكتشاف المخاطر والاعتماديات التي قد تهدد تنفيذ الاستراتيجية.",
              days: [
                {
                  id: "business-strategist-multi-risk-1",
                  title: "Identify Strategic Risks",
                  url: "https://www.iso.org/standard/65694.html",
                  note: "يحدد المخاطر السوقية والمالية والتشغيلية والتكنولوجية والتنظيمية المرتبطة بالاختيارات الاستراتيجية.",
                },
                {
                  id: "business-strategist-multi-risk-2",
                  title: "Assess Risk Scenarios",
                  url: "https://platform.openai.com/docs/",
                  note: "يحلل احتمالية وتأثير السيناريوهات السلبية ويختبر مدى قدرة الشركة على الاستجابة.",
                },
                {
                  id: "business-strategist-multi-risk-3",
                  title: "Prepare Strategic Risk Brief",
                  url: "https://platform.openai.com/docs/",
                  note: "يجهز سجلًا بالمخاطر الجوهرية والإنذارات المبكرة وخيارات المعالجة والمسؤولين.",
                },
              ],
            },

            executionAgent: {
              title: "Strategy Execution Agent",
              description:
                "مسؤول عن متابعة تحويل الاستراتيجية إلى مبادرات ونتائج قابلة للقياس.",
              days: [
                {
                  id: "business-strategist-multi-execution-1",
                  title: "Track Initiative Milestones",
                  url: "https://ec.europa.eu/assets/pm2/pm2-tools_and_techniques.html",
                  note: "يتابع المعالم الزمنية ونسب الإنجاز والاعتماديات والعوائق لكل مبادرة.",
                },
                {
                  id: "business-strategist-multi-execution-2",
                  title: "Monitor Strategic KPI Deviations",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يرصد انحراف المؤشرات عن المستهدف ويحدد الإدارات والمبادرات المرتبطة بالانحراف.",
                },
                {
                  id: "business-strategist-multi-execution-3",
                  title: "Prepare Strategy Review Reports",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع تحديثات التنفيذ ويجهز تقرير مراجعة يوضح الإنجاز والمخاطر والقرارات المطلوبة.",
                },
              ],
            },

            executiveReportingAgent: {
              title: "Executive Strategy Reporting Agent",
              description:
                "مسؤول عن تجميع النتائج في تقارير واضحة للإدارة العليا ومجلس الإدارة.",
              days: [
                {
                  id: "business-strategist-multi-report-1",
                  title: "Consolidate Strategic Insights",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع نتائج أبحاث السوق والمنافسة والتحليل المالي والمخاطر والتنفيذ في صورة موحدة.",
                },
                {
                  id: "business-strategist-multi-report-2",
                  title: "Generate Executive Decision Briefs",
                  url: "https://platform.openai.com/docs/",
                  note: "يجهز ملخصات تنفيذية تعرض المشكلة والبدائل والتوصية والمفاضلات والقرار المطلوب.",
                },
                {
                  id: "business-strategist-multi-report-3",
                  title: "Maintain Decision and Assumption Logs",
                  url: "https://platform.openai.com/docs/",
                  note: "يوثق القرارات والافتراضات والمصادر والمسؤولين والنتائج الفعلية لمراجعتها لاحقًا.",
                },
              ],
            },

            strategyOrchestratorAgent: {
              title: "Strategy Orchestrator Agent",
              description:
                "ينسق عمل الوكلاء المتخصصين ويجمع نتائجهم في تحليل استراتيجي واحد متماسك.",
              days: [
                {
                  id: "business-strategist-multi-orchestrator-1",
                  title: "Assign Strategic Research Tasks",
                  url: "https://platform.openai.com/docs/",
                  note: "يستقبل سؤال القيادة ويقسمه إلى مهام بحث وتحليل للسوق والمنافسين والمالية والمخاطر والنمو.",
                },
                {
                  id: "business-strategist-multi-orchestrator-2",
                  title: "Validate Cross-Agent Findings",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن نتائج الوكلاء ويكشف التعارضات والافتراضات غير المتوافقة والمعلومات الناقصة قبل دمجها.",
                },
                {
                  id: "business-strategist-multi-orchestrator-3",
                  title: "Produce Integrated Strategic Recommendation",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع التحليلات في توصية واحدة تعرض الخيارات والأثر المالي والمخاطر والموارد والنتائج المتوقعة ونقاط عدم اليقين.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Business Strategist
     * ----------------------------------------------------- */

    skills: [
      "Business Strategy",
      "Corporate Strategy",
      "Strategic Planning",
      "Strategic Management",
      "Long-Term Business Planning",
      "Business Growth Strategy",
      "Business Transformation",
      "Strategic Decision-Making",
      "Business Model Analysis",
      "Business Model Innovation",
      "Business Model Canvas",
      "Business Model Design",
      "Value Proposition Design",
      "Competitive Strategy",
      "Competitive Intelligence",
      "Competitive Positioning",
      "Competitive Advantage Analysis",
      "Market Research",
      "Market Intelligence",
      "Market Analysis",
      "Market Sizing",
      "TAM / SAM / SOM Analysis",
      "Industry Analysis",
      "Market Segmentation",
      "Market Entry Strategy",
      "Market Expansion Strategy",
      "New Market Assessment",
      "PESTLE Analysis",
      "SWOT Analysis",
      "Porter's Five Forces",
      "Value Chain Analysis",
      "VRIO Framework",
      "Ansoff Matrix",
      "BCG Matrix",
      "Scenario Planning",
      "Strategic Forecasting",
      "Strategic Foresight",
      "Trend Analysis",
      "Strategic Opportunity Assessment",
      "Strategic Risk Management",
      "Risk Assessment",
      "Strategic Portfolio Management",
      "Strategic Initiative Prioritization",
      "Resource Allocation",
      "Capital Allocation",
      "Investment Evaluation",
      "Business Case Development",
      "Financial Analysis",
      "Financial Modeling",
      "Financial Forecasting",
      "Cost-Benefit Analysis",
      "Return on Investment (ROI) Analysis",
      "Net Present Value (NPV)",
      "Internal Rate of Return (IRR)",
      "Total Cost of Ownership (TCO)",
      "Unit Economics",
      "Revenue Model Analysis",
      "Profitability Analysis",
      "Budget Planning",
      "Growth Opportunity Evaluation",
      "Mergers and Acquisitions Analysis",
      "Strategic Partnership Evaluation",
      "Digital Transformation Strategy",
      "Innovation Strategy",
      "Organizational Capability Assessment",
      "Organizational Design Understanding",
      "Change Management",
      "Strategy Execution",
      "Strategy Implementation",
      "Strategic Roadmap Development",
      "Strategic Initiative Management",
      "Balanced Scorecard",
      "Strategy Maps",
      "Strategic KPI Development",
      "Performance Management",
      "OKR Framework",
      "KPI Framework Design",
      "Business Performance Analysis",
      "Executive Reporting",
      "Management Reporting",
      "Data-Driven Decision-Making",
      "Business Intelligence",
      "Data Interpretation",
      "Business Analytics",
      "Dashboard Analysis",
      "Stakeholder Management",
      "Executive Stakeholder Communication",
      "C-Suite Communication",
      "Board-Level Presentation",
      "Strategic Workshop Facilitation",
      "Cross-Functional Collaboration",
      "Leadership Alignment",
      "Problem Framing",
      "Critical Thinking",
      "Systems Thinking",
      "Analytical Thinking",
      "Commercial Acumen",
      "Financial Acumen",
      "Business Judgment",
      "Decision Analysis",
      "Structured Problem Solving",
      "Negotiation",
      "Presentation Skills",
      "Storytelling with Data",
      "Research and Synthesis",
      "Strategic Recommendation Development",
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Power BI",
      "Tableau",
      "Looker Studio",
      "Strategyzer",
      "Miro",
      "Lucidchart",
      "Anaplan",
      "Workday Adaptive Planning",
      "Pigment",
      "Similarweb",
      "Statista",
      "Crunchbase",
      "Dealroom",
      "Google Trends",
      "Gartner Research",
      "AlphaSense",
      "Notion",
      "Airtable",
      "Asana",
      "Jira",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Business Strategist باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "الاستراتيجية والأعمال / الاستراتيجية المؤسسية",
      level: "المستوى المهني",
      title: "Business Strategist",
      arabicTitle: "استراتيجي أعمال",
      intro:
        "اكتشف كيف يحلل استراتيجي الأعمال وضع الشركة والأسواق والمنافسين، ويحدد الاتجاه طويل الأجل وفرص النمو، ويحول التحليل إلى قرارات ومبادرات استراتيجية قابلة للتنفيذ.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "استراتيجي الأعمال مسؤول عن دراسة الوضع الحالي للشركة والبيئة التنافسية والاتجاهات الاقتصادية والتكنولوجية، ثم تحديد الفرص والتحديات والاختيارات التي تؤثر على مستقبل المؤسسة. يعمل على صياغة Corporate Strategy وGrowth Strategy، وتقييم نماذج الأعمال والأسواق والاستثمارات والمبادرات، وتحديد الأولويات وتخصيص الموارد ومؤشرات قياس النجاح. يتعاون مع الإدارة العليا والمالية والمبيعات والتسويق والعمليات والتكنولوجيا لضمان توافق القرارات مع الاتجاه الاستراتيجي وتحويل الخطط إلى نتائج قابلة للقياس. قد يعمل في شركات الاستشارات الإدارية أو داخل المؤسسات أو الشركات الناشئة.",
      focus: "مجالات التركيز",
      focusItems: [
        "تحليل الأسواق والصناعات والمنافسين وتحديد مصادر الميزة التنافسية.",
        "صياغة الاستراتيجيات المؤسسية وخطط النمو والتوسع ودخول الأسواق.",
        "تحليل نماذج الأعمال والفرص الاستثمارية والجدوى المالية والمخاطر.",
        "تحديد الأولويات الاستراتيجية وتخصيص الموارد وبناء السيناريوهات.",
        "تحويل الاستراتيجية إلى مبادرات وخرائط تنفيذ ومؤشرات أداء.",
        "عرض التوصيات والبدائل والقرارات على الإدارة العليا وأصحاب المصلحة.",
      ],
      organize: "فهم حدود الدور",
      organizeText:
        "Business Strategist يركز على الاتجاه الاستراتيجي للشركة والاختيارات طويلة الأجل وفرص النمو والمنافسة. Business Analyst يركز غالبًا على تحليل احتياجات الأعمال والعمليات والمتطلبات وتحديد الحلول المناسبة. Business Development Manager يركز على تطوير الفرص التجارية والشراكات والأسواق الجديدة وتنفيذ مبادرات النمو. Strategy Consultant يقدم خبرة استشارية وتحليلات وتوصيات استراتيجية للعملاء، بينما قد يعمل Business Strategist داخل الشركة نفسها ويتابع تطور استراتيجيتها. وقد تتداخل هذه المسؤوليات حسب حجم المؤسسة وطبيعة القطاع.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومجتمعات ومراجع تساعدك على فهم الاستراتيجية المؤسسية وتحليل الأسواق والمنافسة واتخاذ القرارات.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة استراتيجي الأعمال",
      dayIntro:
        "تعرف على طبيعة المهام اليومية حسب المستوى المهني، من أبحاث السوق وتحليل البيانات إلى قيادة القرارات الاستراتيجية ومتابعة تنفيذها.",
      junior: "مبتدئ",
      senior: "خبير",
      noDaysJunior: "لا توجد مهام للمستوى المبتدئ حاليًا.",
      noDaysSenior: "لا توجد مهام للمستوى الخبير حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "المسمى Business Strategist ليس محصورًا في قطاع واحد؛ فقد يركز الدور على الاستراتيجية المؤسسية أو النمو أو التحول أو الأسواق والاستثمارات. يختلف نطاق المسؤوليات وعمق التحليل المالي والتنفيذي حسب حجم الشركة ومستوى الدور.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك وبيانات التخصص وفق إعدادات المنصة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Strategy & Business / Corporate Strategy",
      level: "Professional Level",
      title: "Business Strategist",
      arabicTitle: "Business Strategist",
      intro:
        "Discover how a Business Strategist analyzes a company's position, markets, and competitors, defines its long-term direction and growth opportunities, and turns insights into actionable strategic decisions.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the Role",
      roleSummaryText:
        "A Business Strategist evaluates a company's current position, competitive environment, and economic and technological trends to identify opportunities, threats, and strategic choices that shape the organization's future. The role involves developing corporate and growth strategies, evaluating business models, markets, investments, and initiatives, prioritizing resources, and defining success metrics. Business Strategists collaborate with executive leadership and finance, sales, marketing, operations, and technology teams to align business decisions with strategic direction and translate plans into measurable outcomes. They may work in management consulting firms, established organizations, or startups.",
      focus: "Key Focus Areas",
      focusItems: [
        "Analyzing markets, industries, and competitors to identify sustainable competitive advantages.",
        "Developing corporate strategies, growth plans, expansion strategies, and market entry plans.",
        "Evaluating business models, investment opportunities, financial feasibility, and strategic risks.",
        "Prioritizing strategic initiatives, allocating resources, and developing business scenarios.",
        "Translating strategy into initiatives, execution roadmaps, and performance indicators.",
        "Presenting strategic recommendations, alternatives, and decisions to executive leadership and stakeholders.",
      ],
      organize: "Understanding the Role",
      organizeText:
        "A Business Strategist focuses on corporate direction, long-term choices, competitive positioning, and growth opportunities. A Business Analyst typically focuses on business needs, processes, requirements, and suitable solutions. A Business Development Manager focuses on commercial opportunities, partnerships, new markets, and growth initiatives. A Strategy Consultant provides strategic analysis and recommendations to clients, while an in-house Business Strategist may also support the ongoing development and execution of the company's strategy. Responsibilities can overlap depending on the organization and industry.",
      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and references covering corporate strategy, market analysis, competitive positioning, and strategic decision-making.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Business Strategist",
      dayIntro:
        "Explore daily responsibilities at different professional levels, from market research and data analysis to leading strategic decisions and monitoring execution.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No junior-level tasks are currently available.",
      noDaysSenior: "No senior-level tasks are currently available.",
      dayNumber: "Task",
      profileNote:
        "The Business Strategist title is not limited to one industry. The role may focus on corporate strategy, growth, transformation, markets, or investments. The scope of responsibility and depth of financial and execution work vary by organization and seniority.",
      tabList: "Role Sections",
      savingNote:
        "Your progress and role data are saved according to the platform settings.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Business Strategist داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Business Strategist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "11-business-strategist",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Business Strategist] Failed to register profile.");
    return;
  }

  console.info("[Business Strategist] Profile registered successfully.");
})();
