(() => {
  "use strict";

  /* =========================================================
   * 1. Financial Risk Manager DATA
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
          title: "GARP",
          url: "https://www.youtube.com/@GARP_Risk",
          note: "مصدر متخصص في إدارة المخاطر المالية، ومفاهيم FRM، ومخاطر الائتمان والسوق والسيولة والنماذج الكمية.",
        },
        {
          id: "youtube-2",
          title: "CFA Institute",
          url: "https://www.youtube.com/@CFAInstitute",
          note: "شرح الأسواق المالية، المحافظ الاستثمارية، أدوات الدخل الثابت، المشتقات، والتقييم المالي.",
        },
        {
          id: "youtube-3",
          title: "Bloomberg Television",
          url: "https://www.youtube.com/@markets",
          note: "متابعة تحركات الأسواق وأسعار الفائدة والعملات والسندات والسلع، وفهم أثر الأحداث الاقتصادية على المخاطر.",
        },
        {
          id: "youtube-4",
          title: "Federal Reserve",
          url: "https://www.youtube.com/@federalreserve",
          note: "فهم السياسة النقدية، أسعار الفائدة، الاستقرار المالي، والرقابة المصرفية من منظور المؤسسات التنظيمية.",
        },
        {
          id: "youtube-5",
          title: "IMF",
          url: "https://www.youtube.com/@imf",
          note: "تحليل المخاطر الاقتصادية والمالية العالمية، والاستقرار المالي، وأزمات الأسواق والديون.",
        },
        {
          id: "youtube-6",
          title: "BIS",
          url: "https://www.youtube.com/@bis_org",
          note: "مصدر لفهم المخاطر المصرفية، معايير بازل، السيولة، رأس المال، والاستقرار المالي.",
        },
      ],
      facebook: [],
      instagram: [
        {
          id: "instagram-1",
          title: "CFA Institute",
          url: "https://www.instagram.com/cfainstitute/",
          note: "محتوى عن الأسواق والاستثمار والتحليل المالي والتطور المهني.",
        },
        {
          id: "instagram-2",
          title: "IMF",
          url: "https://www.instagram.com/the_imf/",
          note: "متابعة التقارير والاتجاهات الاقتصادية والمالية العالمية.",
        },
      ],
      tiktok: [],
      communities: [
        {
          id: "community-1",
          title: "GARP",
          url: "https://www.garp.org/",
          note: "مجتمع مهني متخصص في إدارة المخاطر المالية، وشهادة FRM، وتطورات المخاطر المصرفية والأسواق.",
        },
        {
          id: "community-2",
          title: "CFA Institute",
          url: "https://www.cfainstitute.org/",
          note: "مجتمع مهني في الاستثمار والتحليل المالي وإدارة المحافظ والأخلاقيات المهنية.",
        },
        {
          id: "community-3",
          title: "Risk.net",
          url: "https://www.risk.net/",
          note: "متابعة ممارسات إدارة المخاطر المالية، ومخاطر السوق والائتمان والسيولة والنماذج.",
        },
        {
          id: "community-4",
          title: "PRMIA",
          url: "https://prmia.org/",
          note: "شبكة مهنية لمتخصصي إدارة المخاطر، تتناول المخاطر الكمية والمالية والمصرفية.",
        },
        {
          id: "community-5",
          title: "Basel Committee on Banking Supervision",
          url: "https://www.bis.org/bcbs/",
          note: "متابعة المعايير الرقابية المصرفية ومتطلبات رأس المال والسيولة وإدارة المخاطر.",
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
        title: "Financial Risk Management Framework",
        url: "https://www.garp.org/",
        note: "فهم إطار إدارة المخاطر المالية، وتحديد شهية المخاطر، ووضع السياسات والحدود، وتحديد المسؤوليات وآليات القياس والرقابة والتصعيد.",
      },
      {
        id: "knowledge-2",
        title: "FRM Curriculum and Professional Standards",
        url: "https://www.garp.org/frm",
        note: "دراسة المنهج المهني لإدارة المخاطر المالية، بما يشمل الأسواق والمنتجات المالية والتحليل الكمي ومخاطر الائتمان والسوق والتشغيل.",
      },
      {
        id: "knowledge-3",
        title: "Market Risk Management",
        url: "https://www.bis.org/bcbs/",
        note: "قياس مخاطر تغير أسعار الأسهم والسندات والعملات والسلع وأسعار الفائدة، وتحليل التعرضات والحدود والسيناريوهات.",
      },
      {
        id: "knowledge-4",
        title: "Credit Risk Management",
        url: "https://www.bis.org/bcbs/",
        note: "تحليل مخاطر تعثر المقترضين والأطراف المقابلة، والتصنيف الائتماني، وجودة المحافظ، والضمانات، والخسائر الائتمانية المتوقعة.",
      },
      {
        id: "knowledge-5",
        title: "Liquidity Risk Management",
        url: "https://www.bis.org/bcbs/",
        note: "تحليل قدرة المؤسسة على الوفاء بالتزاماتها، ومخاطر التمويل، وتدفقات النقد، وتركيز مصادر التمويل، واختبارات ضغط السيولة.",
      },
      {
        id: "knowledge-6",
        title: "Interest Rate Risk",
        url: "https://www.bis.org/bcbs/",
        note: "فهم أثر تغير أسعار الفائدة على قيمة الأصول والالتزامات وصافي دخل الفائدة، وتحليل فجوات إعادة التسعير والحساسية.",
      },
      {
        id: "knowledge-7",
        title: "Foreign Exchange Risk",
        url: "https://www.bis.org/",
        note: "قياس التعرض لتقلبات العملات، ومخاطر التحويل والمعاملات، ومراكز العملات، وأثر تغير أسعار الصرف على الأرباح والتدفقات.",
      },
      {
        id: "knowledge-8",
        title: "Derivatives and Hedging",
        url: "https://www.cfainstitute.org/",
        note: "فهم العقود الآجلة والمستقبلية والخيارات والمبادلات، واستخدام التحوط لتقليل التعرض للمخاطر مع إدراك مخاطر الطرف المقابل والسيولة.",
      },
      {
        id: "knowledge-9",
        title: "Value at Risk (VaR)",
        url: "https://www.garp.org/",
        note: "فهم مفهوم VaR وطرق حسابه التاريخية والمعلمية ومحاكاة مونت كارلو، وافتراضاته وحدوده وعدم اعتباره مقياسًا كافيًا وحده للمخاطر.",
      },
      {
        id: "knowledge-10",
        title: "Expected Shortfall (ES)",
        url: "https://www.bis.org/bcbs/",
        note: "قياس متوسط الخسائر في الحالات التي تتجاوز مستوى VaR، وفهم دوره في قياس المخاطر في الظروف السوقية المتطرفة.",
      },
      {
        id: "knowledge-11",
        title: "Stress Testing and Scenario Analysis",
        url: "https://www.imf.org/en/Topics/financial-sector",
        note: "تصميم سيناريوهات صدمات السوق والركود وارتفاع الفائدة وانخفاض العملة، وتحليل أثرها على رأس المال والسيولة والأرباح.",
      },
      {
        id: "knowledge-12",
        title: "Counterparty Credit Risk",
        url: "https://www.bis.org/bcbs/",
        note: "تقييم مخاطر عدم وفاء الطرف المقابل بالتزاماته، والتعرضات الحالية والمستقبلية، والضمانات، وحدود التعامل.",
      },
      {
        id: "knowledge-13",
        title: "Model Risk Management",
        url: "https://www.federalreserve.gov/supervisionreg/srletters/SR1107.htm",
        note: "فهم مخاطر النماذج الكمية، والتحقق المستقل من صحة الافتراضات والمنهجيات والبيانات، ومراقبة أداء النموذج وتوثيق حدوده.",
      },
      {
        id: "knowledge-14",
        title: "Basel III Capital Framework",
        url: "https://www.bis.org/bcbs/basel3.htm",
        note: "دراسة متطلبات رأس المال الرقابي، وجودة رأس المال، والأصول المرجحة بالمخاطر، والهوامش الرأسمالية.",
      },
      {
        id: "knowledge-15",
        title: "Basel Liquidity Standards",
        url: "https://www.bis.org/bcbs/basel3.htm",
        note: "فهم نسب تغطية السيولة LCR وصافي التمويل المستقر NSFR، وكيفية استخدامها في تقييم قدرة البنوك على تحمل ضغوط السيولة.",
      },
      {
        id: "knowledge-16",
        title: "Asset and Liability Management (ALM)",
        url: "https://www.garp.org/",
        note: "إدارة العلاقة بين الأصول والالتزامات من حيث آجال الاستحقاق والسيولة وأسعار الفائدة والعملات، وتحليل فجوات التمويل.",
      },
      {
        id: "knowledge-17",
        title: "Portfolio Risk and Diversification",
        url: "https://www.cfainstitute.org/",
        note: "تحليل مخاطر المحافظ الاستثمارية، والارتباط والتباين، والتركيز، والتنويع، ومساهمة كل أصل في المخاطر الكلية.",
      },
      {
        id: "knowledge-18",
        title: "Fixed Income Risk",
        url: "https://www.cfainstitute.org/",
        note: "تحليل مخاطر السندات وأدوات الدخل الثابت، والمدة Duration، والتحدب Convexity، ومخاطر منحنى العائد والائتمان.",
      },
      {
        id: "knowledge-19",
        title: "Financial Risk Quantitative Methods",
        url: "https://www.garp.org/",
        note: "الاحتمالات والإحصاء والتوزيعات والارتباط والانحدار وتحليل السلاسل الزمنية والمحاكاة والنمذجة الكمية للمخاطر.",
      },
      {
        id: "knowledge-20",
        title: "Expected Credit Loss (ECL) and IFRS 9",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
        note: "فهم نموذج الخسائر الائتمانية المتوقعة، ومراحل الائتمان، واحتمالية التعثر PD، والخسارة عند التعثر LGD، والتعرض عند التعثر EAD.",
      },
      {
        id: "knowledge-21",
        title: "Financial Risk Governance",
        url: "https://www.fsb.org/",
        note: "فهم الحوكمة وتحديد المسؤوليات بين مجلس الإدارة والإدارة التنفيذية ووظيفة المخاطر والتدقيق الداخلي، وآليات الرقابة والتصعيد.",
      },
      {
        id: "knowledge-22",
        title: "Risk Appetite and Risk Limits",
        url: "https://www.fsb.org/",
        note: "تحديد مستوى المخاطر المقبول، وترجمته إلى حدود كمية ونوعية، ومراقبة التجاوزات وربطها بالقرارات الإدارية.",
      },
      {
        id: "knowledge-23",
        title: "Financial Market and Macroeconomic Analysis",
        url: "https://www.imf.org/en/Publications/GFSR",
        note: "تحليل التضخم وأسعار الفائدة والنمو والدين والسيولة العالمية، وربط المؤشرات الاقتصادية بالتعرضات المالية للمؤسسة.",
      },
      {
        id: "knowledge-24",
        title: "Financial Stability and Systemic Risk",
        url: "https://www.fsb.org/",
        note: "دراسة المخاطر النظامية وانتقال الصدمات بين المؤسسات والأسواق، والترابط المالي، والتركيز، ومصادر عدم الاستقرار.",
      },
      {
        id: "knowledge-25",
        title: "Financial Risk Reporting",
        url: "https://www.risk.net/",
        note: "إعداد تقارير التعرضات والحدود وVaR وStress Testing ومخاطر الائتمان والسيولة، وتحويل النتائج الكمية إلى قرارات واضحة للإدارة.",
      },
      {
        id: "knowledge-26",
        title: "Central Bank of Egypt Regulations",
        url: "https://www.cbe.org.eg/",
        note: "متابعة التعليمات الرقابية المصرية ذات الصلة بالمخاطر المصرفية ورأس المال والسيولة والائتمان والحوكمة، مع الرجوع إلى النصوص السارية حسب نوع المؤسسة.",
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
          title: "Financial Risk Management",
          year: null,
          url: "",
          note: "تحديد وقياس ومراقبة المخاطر المالية التي تواجه المؤسسة، وربط قرارات المخاطر بالأهداف المالية والاستثمارية وحدود التعرض.",
        },
        {
          id: "before-2",
          title: "Market Risk Management",
          year: null,
          url: "",
          note: "تحليل مخاطر تغير أسعار الأسهم والسندات والعملات والسلع وأسعار الفائدة، وقياس تأثير تحركات الأسواق على قيمة المحافظ والمراكز المالية.",
        },
        {
          id: "before-3",
          title: "Credit Risk Management",
          year: null,
          url: "",
          note: "تقييم احتمالية تعثر المقترضين والأطراف المقابلة، وتحليل الجدارة الائتمانية والتعرض عند التعثر والخسارة المتوقعة.",
        },
        {
          id: "before-4",
          title: "Liquidity Risk Management",
          year: null,
          url: "",
          note: "تقييم قدرة المؤسسة على الوفاء بالتزاماتها المالية عند استحقاقها، وتحليل فجوات السيولة ومصادر التمويل والاعتماد على الأسواق.",
        },
        {
          id: "before-5",
          title: "Value at Risk (VaR)",
          year: null,
          url: "",
          note: "تقدير الخسارة المحتملة للمحفظة خلال فترة زمنية ومستوى ثقة محددين، باستخدام Historical Simulation أو Variance-Covariance أو Monte Carlo.",
        },
        {
          id: "before-6",
          title: "Expected Shortfall (ES)",
          year: null,
          url: "",
          note: "قياس متوسط الخسائر المتوقعة في الحالات التي تتجاوز حد VaR، لفهم حجم الخسائر في أسوأ الظروف السوقية.",
        },
        {
          id: "before-7",
          title: "Sensitivity & Scenario Analysis",
          year: null,
          url: "",
          note: "قياس أثر تغير العوامل المالية مثل أسعار الفائدة والعملات والأسهم والتقلبات على قيمة الأصول والالتزامات والمحافظ.",
        },
        {
          id: "before-8",
          title: "Monte Carlo Simulation",
          year: null,
          url: "",
          note: "محاكاة عدد كبير من المسارات المحتملة للعوامل السوقية لتقدير توزيع النتائج المالية والخسائر المحتملة.",
        },
        {
          id: "before-9",
          title: "Stress Testing",
          year: null,
          url: "",
          note: "اختبار قدرة المؤسسة أو المحفظة على تحمل ظروف استثنائية مثل انهيار الأسواق أو ارتفاع أسعار الفائدة أو تراجع السيولة أو تعثر أطراف مقابلة.",
        },
        {
          id: "before-10",
          title: "Backtesting",
          year: null,
          url: "",
          note: "مقارنة توقعات نماذج المخاطر بالخسائر الفعلية والنتائج التاريخية، للتحقق من دقة النماذج واكتشاف قصورها.",
        },
        {
          id: "before-11",
          title: "Portfolio Risk Analysis",
          year: null,
          url: "",
          note: "تحليل مخاطر المحافظ الاستثمارية من حيث التركيز والتنويع والارتباط بين الأصول والتعرض للعوامل السوقية.",
        },
        {
          id: "before-12",
          title: "Interest Rate Risk Management",
          year: null,
          url: "",
          note: "تحليل أثر تغير منحنيات العائد وأسعار الفائدة على قيمة السندات والتدفقات النقدية والأصول والالتزامات.",
        },
        {
          id: "before-13",
          title: "Counterparty Risk Management",
          year: null,
          url: "",
          note: "تقييم مخاطر عدم وفاء الأطراف المقابلة بالتزاماتها في المعاملات المالية والمشتقات والتمويل والاستثمارات.",
        },
        {
          id: "before-14",
          title: "Value Drivers & Risk Attribution",
          year: null,
          url: "",
          note: "تحديد مصادر المخاطر التي تساهم في إجمالي التعرض، وتحليل مساهمة كل عامل أو أصل أو مركز في تقلبات المحفظة وخسائرها.",
        },
        {
          id: "before-15",
          title: "Basel II Framework",
          year: 2004,
          url: "https://www.bis.org/",
          note: "إطار رقابي مصرفي وضع متطلبات لقياس وإدارة مخاطر الائتمان والسوق والمخاطر التشغيلية وكفاية رأس المال.",
        },
        {
          id: "before-16",
          title: "IFRS 9 Expected Credit Loss",
          year: 2014,
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
          note: "تطبيق نموذج الخسائر الائتمانية المتوقعة ECL على الأدوات المالية، مع تصنيف الأصول الائتمانية إلى مراحل واحتساب المخصصات وفق المتطلبات المحاسبية.",
        },
        {
          id: "before-17",
          title: "Basel III Framework",
          year: 2010,
          url: "https://www.bis.org/bcbs/basel3.htm",
          note: "معايير دولية لتعزيز متانة القطاع المصرفي من خلال متطلبات رأس المال والسيولة والرافعة المالية وإدارة مخاطر المؤسسات المصرفية.",
        },
        {
          id: "before-18",
          title: "Model Risk Management",
          year: 2011,
          url: "https://www.federalreserve.gov/",
          note: "تقييم مخاطر استخدام النماذج الكمية والافتراضات والبيانات، والتحقق المستقل من صحتها ودقتها وملاءمتها للاستخدام.",
        },
        {
          id: "before-19",
          title: "Liquidity Coverage Ratio (LCR)",
          year: 2013,
          url: "https://www.bis.org/",
          note: "قياس قدرة البنك على مواجهة صافي التدفقات النقدية الخارجة خلال فترة ضغط مدتها 30 يومًا باستخدام الأصول السائلة عالية الجودة.",
        },
        {
          id: "before-20",
          title: "Net Stable Funding Ratio (NSFR)",
          year: 2014,
          url: "https://www.bis.org/",
          note: "قياس مدى توافر مصادر تمويل مستقرة تتناسب مع طبيعة الأصول والالتزامات على أفق زمني أطول.",
        },
        {
          id: "before-21",
          title: "FRTB – Fundamental Review of the Trading Book",
          year: 2016,
          url: "https://www.bis.org/bcbs/",
          note: "إطار رقابي لتطوير قياس مخاطر السوق في دفاتر التداول، ويتضمن متطلبات Expected Shortfall واختبارات صلاحية النماذج.",
        },
        {
          id: "before-22",
          title: "Financial Risk KPIs",
          year: null,
          url: "",
          note: "متابعة مؤشرات مثل VaR، Expected Shortfall، Credit Exposure، Probability of Default، Loss Given Default، Liquidity Coverage Ratio، Stress Losses، Limit Utilization وModel Backtesting Exceptions.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "MATLAB",
          year: 1984,
          url: "https://www.mathworks.com/products/matlab.html",
          note: "النمذجة الرياضية والمحاكاة وتحليل البيانات المالية وتطوير الخوارزميات الكمية للمخاطر.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "الأداة الأساسية لتحليل التعرضات المالية وحساب VaR والحساسية وإعداد سيناريوهات الضغط ومتابعة الحدود وبناء نماذج المخاطر.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "عرض نتائج تحليل المخاطر والسيناريوهات والتوصيات وحدود التعرض أمام لجان المخاطر والإدارة التنفيذية.",
        },
        {
          id: "tool-4",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "بناء نماذج كمية لحساب VaR وExpected Shortfall ومحاكاة مونت كارلو وتحليل المحافظ والبيانات المالية.",
        },
        {
          id: "tool-5",
          title: "R",
          year: 1993,
          url: "https://www.r-project.org/",
          note: "التحليل الإحصائي وبناء نماذج المخاطر والاختبارات الكمية وتحليل البيانات المالية.",
        },
        {
          id: "tool-6",
          title: "Bloomberg Terminal",
          year: 1981,
          url: "https://www.bloomberg.com/professional/solution/bloomberg-terminal/",
          note: "الوصول إلى بيانات الأسواق والأوراق المالية وأسعار الفائدة والعملات والأخبار والتحليلات لدعم تقييم المخاطر.",
        },
        {
          id: "tool-7",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "إدارة واستعلام قواعد بيانات المعاملات والأسعار والمحافظ والتعرضات المالية باستخدام SQL.",
        },
        {
          id: "tool-8",
          title: "SAS",
          year: 1976,
          url: "https://www.sas.com/",
          note: "استخدام التحليل الإحصائي والنمذجة الكمية وتحليل البيانات في تقييم المخاطر المالية والائتمانية.",
        },
        {
          id: "tool-9",
          title: "FRED Economic Data",
          year: 1991,
          url: "https://fred.stlouisfed.org/",
          note: "الحصول على بيانات اقتصادية وسلاسل زمنية مثل أسعار الفائدة والتضخم والبطالة لدعم تحليل السيناريوهات والمخاطر.",
        },
        {
          id: "tool-10",
          title: "QuantLib",
          year: 2000,
          url: "https://www.quantlib.org/",
          note: "مكتبة مفتوحة المصدر لتسعير الأدوات المالية وحساب الحساسية وتحليل السندات والمشتقات ومخاطر أسعار الفائدة.",
        },
        {
          id: "tool-11",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "تطوير واختبار نماذج المخاطر الكمية وتوثيق خطوات التحليل وعرض النتائج والرسوم البيانية.",
        },
        {
          id: "tool-12",
          title: "NumPy",
          year: 2006,
          url: "https://numpy.org/",
          note: "تنفيذ الحسابات العددية والمصفوفات والمحاكاة والعمليات الرياضية المستخدمة في النمذجة المالية.",
        },
        {
          id: "tool-13",
          title: "SciPy",
          year: 2001,
          url: "https://scipy.org/",
          note: "تطبيق الأساليب الإحصائية والتحسين العددي وتقدير التوزيعات وتحليل الاحتمالات في نماذج المخاطر.",
        },
        {
          id: "tool-14",
          title: "Pandas",
          year: 2008,
          url: "https://pandas.pydata.org/",
          note: "تنظيف البيانات المالية وتحليل الأسعار والعوائد والتعرضات وتجهيز البيانات المستخدمة في نماذج المخاطر.",
        },
        {
          id: "tool-15",
          title: "Statsmodels",
          year: 2009,
          url: "https://www.statsmodels.org/",
          note: "تحليل السلاسل الزمنية والانحدار والاختبارات الإحصائية لدراسة تقلبات الأسواق والعلاقات بين المتغيرات.",
        },
        {
          id: "tool-16",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل وعرض مؤشرات مخاطر السوق والائتمان والسيولة، ومقارنة التعرضات والاتجاهات بين المحافظ.",
        },
        {
          id: "tool-17",
          title: "LSEG Workspace",
          year: 2019,
          url: "https://www.lseg.com/en/data-analytics/products/workspace",
          note: "تحليل بيانات الأسواق والأصول المالية والأدوات الاستثمارية ومتابعة الأسعار والمؤشرات ومعلومات الشركات.",
        },
        {
          id: "tool-18",
          title: "Moody's Analytics",
          year: null,
          url: "https://www.moodys.com/web/en/us/capabilities/analytics.html",
          note: "دعم تحليل مخاطر الائتمان والتصنيف الائتماني والخسائر المتوقعة والسيناريوهات الاقتصادية.",
        },
        {
          id: "tool-19",
          title: "S&P Global Market Intelligence",
          year: null,
          url: "https://www.spglobal.com/marketintelligence/",
          note: "تحليل بيانات الشركات والائتمان والأسواق، ودعم تقييم الجدارة الائتمانية ومخاطر الأطراف المقابلة.",
        },
        {
          id: "tool-20",
          title: "MSCI Risk Management",
          year: null,
          url: "https://www.msci.com/our-solutions/analytics",
          note: "تحليل مخاطر المحافظ الاستثمارية وقياس التعرضات والعوامل السوقية واختبارات السيناريوهات.",
        },
        {
          id: "tool-21",
          title: "SAS Risk Management",
          year: null,
          url: "https://www.sas.com/en_us/solutions/risk-management.html",
          note: "حلول تحليل المخاطر المالية والائتمانية والنمذجة واختبارات الضغط ومراقبة المخاطر على مستوى المؤسسة.",
        },
        {
          id: "tool-22",
          title: "IBM OpenPages",
          year: 1996,
          url: "https://www.ibm.com/products/openpages",
          note: "إدارة المخاطر المؤسسية والحوكمة والضوابط وتوثيق التقييمات والإجراءات ومتابعة التعرضات.",
        },
        {
          id: "tool-23",
          title: "RiskMetrics / Risk Management Platforms",
          year: null,
          url: "https://www.msci.com/",
          note: "دراسة أدوات قياس مخاطر السوق والمحافظ والسيناريوهات، مع التحقق من المنتج والإصدار المتاحين لدى المؤسسة.",
        },
        {
          id: "tool-24",
          title: "OpenGamma Strata",
          year: 2016,
          url: "https://strata.opengamma.io/",
          note: "محرك مفتوح المصدر لتحليل وتسعير الأدوات المالية وحساب التعرضات والحساسية ومخاطر المحافظ.",
        },
        {
          id: "tool-25",
          title: "Great Expectations",
          year: 2018,
          url: "https://greatexpectations.io/",
          note: "التحقق من جودة البيانات المالية المستخدمة في النماذج والتقارير واكتشاف القيم المفقودة والتناقضات والانحرافات.",
        },
        {
          id: "tool-26",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء لوحات متابعة مخاطر السوق والائتمان والسيولة وتحليل الاتجاهات والتجاوزات وعرض مؤشرات المخاطر للإدارة.",
        },
        {
          id: "tool-27",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات أكواد نماذج المخاطر والتحليلات الكمية وتوثيق التغييرات وتحسين قابلية مراجعة النماذج.",
        },
        {
          id: "tool-28",
          title: "World Bank Data",
          year: 2010,
          url: "https://data.worldbank.org/",
          note: "استخراج مؤشرات الاقتصاد الكلي والدين والنمو وأسعار الصرف لمقارنة الاقتصادات وتقييم المخاطر السيادية.",
        },
        {
          id: "tool-29",
          title: "IMF Data",
          year: 2010,
          url: "https://www.imf.org/en/Data",
          note: "استخدام قواعد البيانات والتقارير الاقتصادية والمالية لتحليل الاستقرار المالي والمخاطر الاقتصادية الكلية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في شرح مفاهيم المخاطر المالية وكتابة Python للتحليل الكمي وتلخيص تقارير الأسواق وتوثيق النماذج. يجب اختبار الحسابات والتحقق من البيانات والنتائج قبل استخدامها في قرارات المخاطر.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تلخيص تقارير المخاطر وتحليل جداول Excel وإعداد عروض PowerPoint وملخصات تنفيذية، وفق صلاحيات الوصول وسياسات حماية البيانات.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات المخاطر الطويلة ومراجعة منهجيات النماذج وتلخيص تقارير الائتمان والسيولة وتنظيم نتائج التحليلات الكمية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث والتحليل الأولي للبيانات الاقتصادية وتقارير الأسواق وتلخيص السيناريوهات والمخاطر، مع التحقق من المصادر والنتائج.",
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
        title: "Build a Financial Risk Register",
        note: "أنشئ سجلًا لمخاطر مؤسسة مالية يتضمن مخاطر السوق والائتمان والسيولة والعملات وأسعار الفائدة والطرف المقابل. حدد لكل خطر مصدره واحتمالية حدوثه وتأثيره والتعرض المالي والضوابط الحالية ومالك الخطر وخطة المعالجة.",
      },
      {
        id: "practice-2",
        title: "Calculate Value at Risk (VaR)",
        note: "استخدم بيانات تاريخية لعوائد محفظة استثمارية لحساب VaR عند مستوى ثقة 95% و99% باستخدام Historical Simulation. قارن النتائج بالطريقة Parametric VaR، واشرح الافتراضات والاختلافات وحدود كل طريقة.",
      },
      {
        id: "practice-3",
        title: "Expected Shortfall Analysis",
        note: "احسب Expected Shortfall للمحفظة عند مستوى ثقة محدد، من خلال تحليل متوسط الخسائر التي تتجاوز VaR. قارن المقياسين وحدد لماذا قد لا يعكس VaR وحده حجم الخسائر في الظروف المتطرفة.",
      },
      {
        id: "practice-4",
        title: "Market Risk Exposure Assessment",
        note: "حلل محفظة افتراضية تحتوي على أسهم وسندات وعملات وسلع. حدد عوامل المخاطر المؤثرة في كل مركز، وقِس حساسية المحفظة لتحركات الأسعار، ثم أعد تقريرًا بالتعرضات الأعلى.",
      },
      {
        id: "practice-5",
        title: "Interest Rate Sensitivity Analysis",
        note: "حلل محفظة سندات وأصول والتزامات مصرفية، واحسب Duration وConvexity وDV01. اختبر أثر ارتفاع وانخفاض منحنى العائد، وحدد تأثير ذلك على القيمة الاقتصادية وصافي دخل الفائدة.",
      },
      {
        id: "practice-6",
        title: "Foreign Exchange Risk Assessment",
        note: "افترض أن شركة لديها التزامات بالدولار وإيرادات بالجنيه المصري. احسب صافي التعرض للعملات، واختبر أثر تغير سعر الصرف بنسبة 5% و10%، واقترح حدودًا للمراكز المفتوحة وخيارات التحوط.",
      },
      {
        id: "practice-7",
        title: "Credit Portfolio Risk Analysis",
        note: "حلل محفظة قروض تضم شركات وأفرادًا، وصنف العملاء حسب درجات المخاطر والقطاع والضمانات والتأخر في السداد. حدد التركّزات الائتمانية ومصادر الخسائر المحتملة.",
      },
      {
        id: "practice-8",
        title: "Expected Credit Loss Modeling",
        note: "ابنِ نموذجًا مبسطًا لحساب ECL باستخدام PD وLGD وEAD، مع سيناريوهات اقتصادية مختلفة وأوزان احتمالية. وضّح الفرق بين مراحل IFRS 9 ومتطلبات نقل التعرض بين المراحل وفق الأدلة المتاحة.",
      },
      {
        id: "practice-9",
        title: "Liquidity Gap Analysis",
        note: "أنشئ جدولًا لتوزيع التدفقات النقدية الداخلة والخارجة حسب آجال الاستحقاق. احسب فجوة السيولة لكل فترة، وحدد الفترات التي تظهر فيها احتياجات تمويل مرتفعة.",
      },
      {
        id: "practice-10",
        title: "Liquidity Stress Testing",
        note: "اختبر سيناريو سحب نسبة كبيرة من الودائع، وتعذر تجديد التمويل، وانخفاض قيمة الأصول السائلة. احسب مدة قدرة المؤسسة على الاستمرار، وحدد إجراءات التمويل والطوارئ.",
      },
      {
        id: "practice-11",
        title: "Counterparty Risk Assessment",
        note: "قيّم مخاطر التعامل مع بنك أو مؤسسة مالية مقابلة في معاملات مشتقات. احسب التعرض الحالي والمحتمل، وراجع الضمانات وحدود الطرف المقابل وشروط المقاصة.",
      },
      {
        id: "practice-12",
        title: "Portfolio Concentration Risk",
        note: "حلل توزيع محفظة ائتمانية أو استثمارية حسب العميل والقطاع والدولة والأداة المالية. حدد التركّزات التي قد تؤدي إلى خسائر متزامنة عند حدوث صدمة مشتركة.",
      },
      {
        id: "practice-13",
        title: "Monte Carlo Simulation",
        note: "استخدم Python لمحاكاة آلاف المسارات المحتملة لعوائد محفظة مالية اعتمادًا على افتراضات إحصائية واضحة. استخرج توزيع الخسائر واحسب VaR وExpected Shortfall، ثم اختبر حساسية النتائج للافتراضات.",
      },
      {
        id: "practice-14",
        title: "Market Stress Scenario Design",
        note: "صمم سيناريو يجمع بين ارتفاع أسعار الفائدة وانخفاض العملة وهبوط الأسهم واتساع فروق الائتمان. قِس الأثر المشترك على المحفظة ورأس المال والسيولة بدلًا من اختبار كل عامل منفردًا فقط.",
      },
      {
        id: "practice-15",
        title: "Risk Limit Framework",
        note: "صمم إطار حدود للمخاطر يتضمن حدود VaR ومراكز العملات وتركيز الائتمان ومخاطر الطرف المقابل والسيولة. حدد مستويات التنبيه والتجاوز، ومسؤوليات الموافقة والتصعيد.",
      },
      {
        id: "practice-16",
        title: "Risk Appetite Statement",
        note: "اكتب بيان شهية مخاطر لمؤسسة مالية، وحوّل التوجهات العامة مثل تحمل مخاطر ائتمانية منخفضة إلى حدود كمية ومؤشرات قابلة للقياس، مع تحديد آلية مراجعتها.",
      },
      {
        id: "practice-17",
        title: "Hedging Strategy Evaluation",
        note: "قيّم استخدام العقود المستقبلية أو الخيارات أو المبادلات للتحوط من مخاطر العملة أو الفائدة. قارن تكلفة التحوط وفعاليته ومخاطر السيولة والطرف المقابل، وحدد المخاطر المتبقية.",
      },
      {
        id: "practice-18",
        title: "Model Validation Exercise",
        note: "راجع نموذج VaR أو Credit Scoring، واختبر جودة البيانات والافتراضات والمعايرة والأداء التاريخي. نفذ Backtesting وحدد نقاط الضعف ومتى يجب إعادة معايرة النموذج.",
      },
      {
        id: "practice-19",
        title: "Financial Risk Dashboard",
        note: "أنشئ لوحة Power BI تعرض VaR وExpected Shortfall والتعرض الائتماني وفجوات السيولة ومراكز العملات واستخدام حدود المخاطر. أضف تنبيهات واضحة للتجاوزات واتجاهات المخاطر.",
      },
      {
        id: "practice-20",
        title: "Risk Committee Report",
        note: "جهز تقريرًا للجنة المخاطر يلخص أهم التعرضات والتغيرات منذ التقرير السابق، والتجاوزات والخسائر والسيناريوهات وفعالية إجراءات المعالجة. قدم توصيات مرتبطة بقرارات مطلوبة من اللجنة.",
      },
      {
        id: "practice-21",
        title: "Basel Capital Adequacy Analysis",
        note: "حلل بصورة تدريبية مكونات رأس المال الرقابي والأصول المرجحة بالمخاطر، واحسب نسبة كفاية رأس المال باستخدام بيانات افتراضية. وضح أثر زيادة التعرضات أو الخسائر على النسبة.",
      },
      {
        id: "practice-22",
        title: "Stress Testing Reverse Analysis",
        note: "ابدأ من نتيجة سلبية محددة مثل انخفاض رأس المال إلى مستوى حرج، ثم اعمل عكسيًا لتحديد مجموعة الصدمات التي قد تؤدي إليها. حدد نقاط الضعف والإجراءات الوقائية.",
      },
      {
        id: "practice-23",
        title: "Risk-Adjusted Performance Analysis",
        note: "قارن أداء محافظ استثمارية باستخدام مقاييس العائد المعدل بالمخاطر مثل Sharpe Ratio وSortino Ratio، مع دراسة الخسائر القصوى والتقلب والتركيز.",
      },
      {
        id: "practice-24",
        title: "Financial Risk Data Quality Review",
        note: "راجع بيانات الأسعار والمعاملات والتصنيفات الائتمانية والتعرضات. اكتشف القيم المفقودة والأسعار الشاذة والتكرارات واختلاف التواريخ، وحدد أثر كل مشكلة على حسابات المخاطر.",
      },
      {
        id: "practice-25",
        title: "Early Warning Indicators",
        note: "صمم مؤشرات إنذار مبكر لمخاطر تدهور جودة الائتمان والسيولة وتقلب السوق. حدد حدودًا ومصادر بيانات وتواتر متابعة ومسؤولية التصعيد، واختبر قدرتها على اكتشاف التدهور قبل وقوع الخسارة.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "VaR Increased Suddenly",
        note: "ارتفعت قيمة VaR بصورة كبيرة رغم عدم تغير حجم المحفظة. افحص تقلبات السوق وفترة البيانات التاريخية والارتباط بين الأصول ومصادر الأسعار وأي تغييرات في النموذج. حدد هل الزيادة ناتجة عن تغير حقيقي في المخاطر أم خلل في البيانات أو المنهجية.",
      },
      {
        id: "troubleshooting-2",
        title: "Backtesting Exceptions Exceed Expectations",
        note: "ظهرت خسائر فعلية تتجاوز VaR بمعدل أعلى من المتوقع. راجع افتراضات التوزيع وفترة الملاحظة وجودة البيانات والتغيرات الهيكلية في السوق. تحقق من أسباب الاستثناءات ووثقها، ثم قيّم الحاجة إلى تعديل النموذج وفق إجراءات الحوكمة.",
      },
      {
        id: "troubleshooting-3",
        title: "Credit Portfolio Delinquency Is Rising",
        note: "ارتفعت معدلات التأخر في السداد داخل محفظة القروض. حلل التغير حسب القطاع والعميل وتاريخ منح الائتمان ودرجات التصنيف والضمانات. افصل بين تدهور عام في السوق ومشكلة تركّز أو ضعف في معايير منح الائتمان.",
      },
      {
        id: "troubleshooting-4",
        title: "Unexpected Increase in Expected Credit Loss",
        note: "ارتفعت مخصصات ECL بصورة مفاجئة. راجع انتقال الحسابات بين مراحل IFRS 9 وتغير PD وLGD وEAD والسيناريوهات الاقتصادية والأوزان الاحتمالية. تحقق من سلامة البيانات ومنطق التغيير قبل اعتماد تفسير الزيادة.",
      },
      {
        id: "troubleshooting-5",
        title: "Liquidity Coverage Ratio Is Deteriorating",
        note: "انخفضت نسبة LCR واقتربت من الحد الرقابي أو الداخلي. افحص التدفقات الخارجة المتوقعة وجودة الأصول السائلة المؤهلة وتركيز الودائع ومصادر التمويل. حدد أثر السيناريوهات المحتملة وصعّد وفق سياسة السيولة المعتمدة.",
      },
      {
        id: "troubleshooting-6",
        title: "Unexpected Foreign Exchange Loss",
        note: "سجلت المؤسسة خسائر عملات أكبر من المتوقع. راجع صافي المراكز المفتوحة وتوقيت التسويات وأسعار الصرف المستخدمة والتحوطات القائمة. افحص وجود تعرضات غير مباشرة أو اختلاف بين بيانات الخزينة والمحاسبة.",
      },
      {
        id: "troubleshooting-7",
        title: "Interest Rate Risk Exceeds Internal Limits",
        note: "تجاوزت حساسية المحفظة لتحركات أسعار الفائدة الحدود الداخلية. حلل فجوات إعادة التسعير وDuration وDV01 ومراكز السندات والودائع. حدد مصدر التجاوز وتأثيره على القيمة الاقتصادية والدخل، ثم اقترح خيارات معالجة معتمدة.",
      },
      {
        id: "troubleshooting-8",
        title: "Counterparty Exposure Breaches Its Limit",
        note: "تجاوز التعرض لطرف مقابل الحد المعتمد. تحقق من الصفقات المفتوحة والضمانات والمقاصة والتغيرات السوقية والالتزامات غير المسواة. أوقف أو قيّد الزيادة الجديدة وفق الصلاحيات، وصعّد التجاوز إلى الجهات المختصة.",
      },
      {
        id: "troubleshooting-9",
        title: "Stress Test Results Are Inconsistent",
        note: "تظهر نتائج اختبارات الضغط اختلافًا غير منطقي بين الفترات أو المحافظ. راجع السيناريوهات ومدخلات النماذج والافتراضات وقواعد تجميع البيانات. تأكد من تطبيق الصدمات نفسها على التعرضات المقارنة، وفسر أي اختلاف جوهري.",
      },
      {
        id: "troubleshooting-10",
        title: "Market Data Is Missing or Delayed",
        note: "لم تصل أسعار بعض الأدوات المالية أو وصلت متأخرة. حدد مصدر البيانات والأدوات المتأثرة ووقت آخر تحديث. قيّم أثر استخدام أسعار قديمة أو بديلة، وطبق سياسة التقييم والتصعيد المعتمدة بدلًا من إدخال تقديرات غير موثقة.",
      },
      {
        id: "troubleshooting-11",
        title: "Correlation Breakdown During Market Stress",
        note: "فشلت الارتباطات التاريخية بين الأصول في تفسير الخسائر أثناء اضطراب السوق. افحص تغير العلاقات بين الأصول وارتفاع الارتباطات في الأزمات. اختبر سيناريوهات أكثر تحفظًا وراجع مخاطر الاعتماد على التنويع التاريخي.",
      },
      {
        id: "troubleshooting-12",
        title: "Unexpected Concentration in Credit Exposure",
        note: "اكتشف الفريق أن نسبة كبيرة من المحفظة مرتبطة بقطاع أو مجموعة عملاء واحدة. تحقق من بيانات المستفيد الحقيقي والارتباطات بين الشركات والتصنيفات القطاعية. أعد قياس التركّز واقترح حدودًا وخطة تنويع.",
      },
      {
        id: "troubleshooting-13",
        title: "Hedge Is Not Reducing Risk as Expected",
        note: "لم يحقق التحوط النتيجة المتوقعة رغم تحرك الأداة الأساسية. افحص اختلاف الأداة أو العملة أو تاريخ الاستحقاق أو حجم التحوط، ومخاطر Basis Risk، وتغير الارتباط. قِس فعالية التحوط والتكلفة والمخاطر المتبقية.",
      },
      {
        id: "troubleshooting-14",
        title: "Model Produces Unstable Results",
        note: "تتغير نتائج نموذج المخاطر بشدة عند تغيير بسيط في المدخلات. افحص حساسية النموذج والافتراضات الإحصائية وحجم العينة والقيم المتطرفة ومشكلات المعايرة. وثق القيود واطلب مراجعة مستقلة عند الحاجة.",
      },
      {
        id: "troubleshooting-15",
        title: "Financial Risk Reports Do Not Match Finance Reports",
        note: "توجد فروق بين أرقام التعرضات في تقارير المخاطر والتقارير المالية. راجع توقيت إقفال البيانات ومصادر الأنظمة وتعريفات الأرصدة والعملات وأسعار التقييم والتسويات. أنشئ عملية Reconciliation موثقة قبل إصدار التقرير.",
      },
      {
        id: "troubleshooting-16",
        title: "Risk Limit Breaches Are Not Escalated",
        note: "تكرر تجاوز الحدود دون إخطار لجنة المخاطر أو أصحاب الصلاحية. افحص قواعد التنبيه ومسؤوليات المتابعة ومسارات الموافقة. حدد التجاوزات السابقة وأثرها، ثم أصلح آلية التصعيد مع توثيق الاستثناءات والموافقات.",
      },
      {
        id: "troubleshooting-17",
        title: "Unexpected Loss from Bond Portfolio",
        note: "انخفضت قيمة محفظة السندات رغم محدودية التغير في أسعار الفائدة المرجعية. افحص اتساع Credit Spreads والمدة والتحدب والسيولة والتصنيف الائتماني. افصل بين خسائر أسعار الفائدة وخسائر فروق الائتمان.",
      },
      {
        id: "troubleshooting-18",
        title: "Stress Testing Ignores Interconnected Risks",
        note: "يركز اختبار الضغط على عامل واحد ويتجاهل العلاقة بين السوق والائتمان والسيولة. أعد تصميم السيناريو بحيث يعكس انتقال الصدمات، مثل انخفاض قيمة الضمانات وزيادة التعثر وسحب التمويل في الوقت نفسه.",
      },
      {
        id: "troubleshooting-19",
        title: "PD Model Underestimates Defaults",
        note: "أظهر نموذج احتمالية التعثر PD معدلات أقل من حالات التعثر الفعلية. افحص عينة التدريب والتغيرات الاقتصادية وخصائص العملاء ومعايرة النموذج وتعريف التعثر. نفذ تحليلًا للأداء حسب الشرائح والفترات قبل اقتراح إعادة المعايرة.",
      },
      {
        id: "troubleshooting-20",
        title: "Risk Dashboard Shows Conflicting Indicators",
        note: "تعرض لوحة المخاطر مؤشرات متناقضة بين الأقسام أو الفترات. راجع تعريفات المؤشرات ومصادر البيانات وفلاتر التقرير وتاريخ التحديث ووحدات القياس. أنشئ قاموس بيانات موحدًا وآلية اعتماد للمؤشرات.",
      },
      {
        id: "troubleshooting-21",
        title: "Capital Adequacy Is Under Pressure",
        note: "اقتربت نسبة كفاية رأس المال من الحد الداخلي أو الرقابي. حلل نمو الأصول المرجحة بالمخاطر والخسائر والتوزيعات والتغيرات في رأس المال. اعرض السيناريوهات وخيارات المعالجة على الإدارة المختصة وفق المتطلبات الرقابية.",
      },
      {
        id: "troubleshooting-22",
        title: "Unexpected Funding Cost Increase",
        note: "ارتفعت تكلفة التمويل رغم استقرار حجم الالتزامات. افحص تغير أسعار السوق والتصنيف الائتماني وتركيز مصادر التمويل وآجال الاستحقاق. حلل أثر إعادة التمويل على هامش الربح والسيولة.",
      },
      {
        id: "troubleshooting-23",
        title: "Poor Data Quality in Risk Models",
        note: "تحتوي البيانات المستخدمة في النماذج على قيم مفقودة أو مكررة أو تواريخ غير متسقة. حدد مصدر الخلل وقواعد التحقق المتأثرة، وقِس أثره على النتائج. لا تعتمد مخرجات النموذج قبل معالجة المشكلات أو توثيق الاستثناءات وفق السياسة.",
      },
      {
        id: "troubleshooting-24",
        title: "Management Challenges Risk Assessment",
        note: "اعترضت الإدارة التنفيذية على تقييم المخاطر لأنه قد يؤثر على قرار تجاري. اعرض الأدلة والافتراضات والسيناريوهات وحدود النموذج بوضوح، وافصل بين الوقائع والحكم المهني. وثق الاعتراض والقرار وقنوات التصعيد دون تعديل التقييم لإرضاء أصحاب المصلحة.",
      },
      {
        id: "troubleshooting-25",
        title: "Risk Model Changes Without Proper Approval",
        note: "اكتشف الفريق تعديلًا في كود أو افتراضات نموذج المخاطر دون مراجعة أو اعتماد. حدد التغيير وتاريخه وتأثيره على التقارير السابقة والحالية، وفعّل ضوابط إدارة التغيير والتحقق المستقل وسجل الإصدارات.",
      },
      {
        id: "troubleshooting-26",
        title: "Sudden Deterioration in Sovereign Risk",
        note: "تراجعت مؤشرات الجدارة الائتمانية لدولة ترتبط بها المؤسسة باستثمارات أو تمويلات. حلل الدين العام والاحتياطيات والعملة والتصنيف الائتماني ومخاطر التحويل والسيولة، ثم أعد تقدير التعرضات والسيناريوهات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Corporate Lawyer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Daily Market Data Collection",
          url: "https://fred.stlouisfed.org/",
          note: "يبدأ اليوم بجمع أسعار الأسهم والسندات والعملات والسلع وأسعار الفائدة من المصادر المعتمدة. يتحقق من اكتمال البيانات وتوقيت التحديث والعملات ووحدات القياس قبل استخدامها في حسابات المخاطر.",
        },
        {
          id: "junior-day-2",
          title: "Portfolio Exposure Update",
          url: "https://www.bis.org/basel_framework/",
          note: "يحدّث بيانات المحافظ المالية والمراكز المفتوحة، ويراجع القيم السوقية والتعرضات حسب الأداة والقطاع والعملة والطرف المقابل. يبلغ عن أي اختلاف بين بيانات التداول ومصادر المخاطر.",
        },
        {
          id: "junior-day-3",
          title: "Daily VaR Monitoring",
          url: "https://www.bis.org/bcbs/publ/d457.htm",
          note: "يشغّل تقارير VaR اليومية، ويقارن النتائج بالحدود المعتمدة واليوم السابق. يبحث عن التحركات غير المعتادة ويرفع الحالات التي تتطلب تحليلًا أعمق إلى المسؤول الأعلى.",
        },
        {
          id: "junior-day-4",
          title: "Credit Portfolio Monitoring",
          url: "https://www.bis.org/basel_framework/chapter/CRE/10.htm",
          note: "يتابع تغير التصنيفات الائتمانية والتأخر في السداد والتعرضات الجديدة والضمانات. يحدّث تقارير المحفظة ويحدد الحسابات أو القطاعات التي تحتاج إلى مراجعة.",
        },
        {
          id: "junior-day-5",
          title: "Liquidity Position Review",
          url: "https://www.bis.org/committees/bcbs/basel_consolidated_guidelines/module/lqy/10",
          note: "يجمع بيانات التدفقات النقدية والاستحقاقات ومصادر التمويل، ويحدّث جداول فجوات السيولة. يراجع التغيرات اليومية ويرفع أي مؤشرات تشير إلى ضغط تمويلي محتمل.",
        },
        {
          id: "junior-day-6",
          title: "Risk Limit Utilization Tracking",
          url: "https://www.bis.org/basel_framework/",
          note: "يراجع استهلاك حدود المخاطر لكل محفظة أو مكتب تداول أو طرف مقابل. يسجل التجاوزات والتنبيهات، ويتأكد من توثيق الموافقات والاستثناءات.",
        },
        {
          id: "junior-day-7",
          title: "Foreign Exchange Position Monitoring",
          url: "https://www.bis.org/bcbs/publ/d457.htm",
          note: "يتابع المراكز المفتوحة بالعملات الأجنبية، ويقارنها بالحدود المعتمدة. يراجع التغيرات في أسعار الصرف والتسويات المتوقعة ويجهز ملخصًا للتعرضات.",
        },
        {
          id: "junior-day-8",
          title: "Credit Risk Data Preparation",
          url: "https://www.bis.org/basel_framework/chapter/CRE/30.htm",
          note: "يجهز بيانات PD وLGD وEAD والتصنيفات الائتمانية المستخدمة في تقارير مخاطر الائتمان. يتحقق من اكتمال البيانات ومطابقتها لمصادر الائتمان المعتمدة.",
        },
        {
          id: "junior-day-9",
          title: "Stress Testing Data Support",
          url: "https://www.bis.org/bcbs/publ/d450.htm",
          note: "يجمع بيانات المحافظ والمدخلات اللازمة لتشغيل سيناريوهات الضغط، ويتأكد من تطبيق الصدمات على الأصول والالتزامات الصحيحة. يوثق أي بيانات ناقصة أو افتراضات تحتاج إلى اعتماد.",
        },
        {
          id: "junior-day-10",
          title: "Risk Dashboard Maintenance",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يحدّث لوحة Power BI أو Excel الخاصة بمؤشرات السوق والائتمان والسيولة، ويراجع مصادر البيانات والفلاتر وتواريخ التحديث. يتأكد من أن الأرقام المعروضة متطابقة مع التقارير المعتمدة.",
        },
        {
          id: "junior-day-11",
          title: "Market News and Economic Indicators Review",
          url: "https://www.imf.org/en/Publications/WEO",
          note: "يتابع الأخبار الاقتصادية وقرارات البنوك المركزية والتضخم وأسعار الفائدة والعملات. يسجل الأحداث التي قد تؤثر على المحافظ ويجهز ملخصًا أوليًا لفريق المخاطر.",
        },
        {
          id: "junior-day-12",
          title: "Model Output Validation Support",
          url: "https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm",
          note: "يراجع مدخلات ومخرجات النماذج وفق قوائم التحقق المعتمدة. يقارن النتائج بالفترات السابقة ويبلغ عن القيم الشاذة أو تغيرات الأداء غير المفسرة.",
        },
        {
          id: "junior-day-13",
          title: "Risk Report Preparation",
          url: "https://www.bis.org/basel_framework/",
          note: "يجهز الجداول والرسوم الخاصة بتقرير المخاطر الدوري، بما يشمل التعرضات واستخدام الحدود والخسائر والمؤشرات الرئيسية. يضيف ملاحظات تفسيرية مدعومة بالأرقام تحت إشراف مدير المخاطر.",
        },
        {
          id: "junior-day-14",
          title: "Reconciliation and Documentation",
          url: "https://www.bis.org/basel_framework/",
          note: "يطابق بيانات المخاطر مع مصادر الخزينة والمالية والائتمان، ويوثق الفروق وأسبابها وحالات المعالجة. يحفظ ملفات الحسابات والافتراضات والإصدارات وفق ضوابط التوثيق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Financial Risk Position Review",
          url: "https://www.bis.org/basel_framework/",
          note: "يبدأ بمراجعة الصورة الإجمالية لمخاطر المؤسسة: السوق والائتمان والسيولة والعملات وأسعار الفائدة والطرف المقابل. يحدد التحركات الجوهرية والتعرضات التي تحتاج إلى تدخل إداري.",
        },
        {
          id: "senior-day-2",
          title: "Risk Limit and Breach Decisions",
          url: "https://www.bis.org/bcbs/publ/d457.htm",
          note: "يراجع تقارير تجاوز الحدود، ويحدد طبيعة كل تجاوز وأثره ومدة استمراره. يقرر مسار التصعيد أو المعالجة ضمن صلاحياته، ويرفع الحالات الجوهرية إلى لجنة المخاطر أو الإدارة المختصة.",
        },
        {
          id: "senior-day-3",
          title: "Market Risk Strategy Review",
          url: "https://www.bis.org/bcbs/publ/d457.htm",
          note: "يناقش تغيرات السوق وتأثيرها على المحافظ ومراكز التداول والاستثمار. يراجع VaR وExpected Shortfall والحساسية والتركيز، ويحدد ما إذا كانت حدود المخاطر الحالية ما زالت مناسبة.",
        },
        {
          id: "senior-day-4",
          title: "Credit Portfolio Quality Meeting",
          url: "https://www.bis.org/basel_framework/chapter/CRE/10.htm",
          note: "يعقد اجتماعًا مع فرق الائتمان لمراجعة جودة المحافظ والتعثرات والتركيزات والتصنيفات. يناقش التدهور في قطاعات محددة، ويقترح مراجعة الحدود أو شروط التعرض وفق السياسات.",
        },
        {
          id: "senior-day-5",
          title: "Liquidity and Funding Risk Oversight",
          url: "https://www.bis.org/committees/bcbs/basel_consolidated_guidelines/module/lqy/10",
          note: "يراجع وضع السيولة ومصادر التمويل والاستحقاقات واختبارات الضغط. يناقش خطط التمويل البديلة مع الخزينة، ويتأكد من جاهزية خطط الطوارئ ومسارات التصعيد.",
        },
        {
          id: "senior-day-6",
          title: "Stress Testing Governance",
          url: "https://www.bis.org/bcbs/publ/d450.htm",
          note: "يعتمد نطاق سيناريوهات الضغط وافتراضاتها بالتنسيق مع الإدارات المختصة، ويتحدى السيناريوهات المتفائلة أو غير الواقعية. يراجع أثر النتائج على رأس المال والسيولة والربحية.",
        },
        {
          id: "senior-day-7",
          title: "Risk Appetite and Limit Calibration",
          url: "https://www.bis.org/basel_framework/",
          note: "يراجع مدى توافق حدود المخاطر مع شهية المخاطر والخطة الاستراتيجية ورأس المال المتاح. يقترح تعديلات مدعومة بالبيانات ويعرضها على أصحاب الصلاحية للاعتماد.",
        },
        {
          id: "senior-day-8",
          title: "Hedging and Treasury Risk Discussion",
          url: "https://www.bis.org/bcbs/publ/d457.htm",
          note: "يناقش مع الخزينة استراتيجيات التحوط من مخاطر العملات والفائدة والسلع. يقارن فعالية التحوط وتكلفته ومخاطره المتبقية، ويتأكد من الالتزام بسياسات التفويض والحدود.",
        },
        {
          id: "senior-day-9",
          title: "Model Risk and Validation Oversight",
          url: "https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm",
          note: "يراجع نتائج التحقق من نماذج المخاطر وملاحظات الأداء والمعايرة والافتراضات. يتأكد من وجود مراجعة مستقلة وخطة معالجة واضحة قبل الاعتماد على نموذج جديد أو معدل.",
        },
        {
          id: "senior-day-10",
          title: "Capital Adequacy Assessment",
          url: "https://www.bis.org/basel_framework/chapter/CAP/10.htm",
          note: "يراجع أثر التعرضات والخسائر والتغيرات في الأصول المرجحة بالمخاطر على رأس المال. يناقش مع المالية والتخطيط الرأسمالي السيناريوهات والاحتياجات المستقبلية وفق الإطار الرقابي.",
        },
        {
          id: "senior-day-11",
          title: "Counterparty Risk Review",
          url: "https://www.bis.org/bcbs/publ/d424.htm",
          note: "يراجع حدود البنوك والمؤسسات المقابلة والتعرضات الحالية والمحتملة والضمانات. يناقش أي تركّز أو تدهور ائتماني ويحدد الإجراءات المطلوبة بالتنسيق مع الخزينة والائتمان.",
        },
        {
          id: "senior-day-12",
          title: "Executive Risk Reporting",
          url: "https://www.bis.org/basel_framework/",
          note: "يعد تقريرًا للإدارة التنفيذية يوضح أهم المخاطر واتجاهاتها والتجاوزات والخسائر ونتائج اختبارات الضغط. يحول النتائج الكمية إلى قرارات واضحة، ويحدد المسائل التي تتطلب موافقة أو تدخلًا.",
        },
        {
          id: "senior-day-13",
          title: "Risk Committee Meeting",
          url: "https://www.bis.org/basel_framework/",
          note: "يعرض صورة المخاطر على لجنة المخاطر، ويشرح أسباب التغيرات الجوهرية والسيناريوهات والحدود والإجراءات التصحيحية. يوثق القرارات والمسؤوليات والمواعيد ويتابع تنفيذها.",
        },
        {
          id: "senior-day-14",
          title: "Regulatory Compliance Coordination",
          url: "https://www.bis.org/basel_framework/",
          note: "يتابع التغيرات في المتطلبات الرقابية المرتبطة بالمخاطر المالية ورأس المال والسيولة. ينسق مع الامتثال والشؤون القانونية والمالية لتقييم أثر المتطلبات وتحديد مسؤوليات التنفيذ.",
        },
        {
          id: "senior-day-15",
          title: "Financial Risk Framework Improvement",
          url: "https://www.bis.org/basel_framework/",
          note: "يراجع فاعلية إطار إدارة المخاطر ومنهجيات القياس والتقارير والحدود. يحدد الفجوات في البيانات والأنظمة والحوكمة، ويضع أولويات تطوير مرتبطة بالمخاطر الفعلية.",
        },
        {
          id: "senior-day-16",
          title: "Cross-Functional Risk Challenge",
          url: "https://www.bis.org/basel_framework/",
          note: "يناقش قرارات مالية أو استثمارية ذات تعرض مرتفع مع الخزينة والائتمان والاستثمار والمالية. يتحدى الافتراضات ويعرض السيناريوهات البديلة دون أن يحل محل الإدارات المالكة للقرار.",
        },
        {
          id: "senior-day-17",
          title: "Financial Crisis Scenario Readiness",
          url: "https://www.bis.org/committees/bcbs/basel_consolidated_guidelines/module/lqy/10",
          note: "يراجع جاهزية المؤسسة لسيناريوهات اضطراب السوق أو أزمة السيولة أو تدهور ائتماني واسع. يتأكد من وضوح الأدوار وقنوات الاتصال وآليات التصعيد وخيارات الاستجابة.",
        },
        {
          id: "senior-day-18",
          title: "Team Leadership and Capability Development",
          url: "https://www.garp.org/",
          note: "يوزع مسؤوليات التحليل والرقابة بين أعضاء الفريق، ويراجع جودة المخرجات والنماذج والتقارير. يوجه الفريق في تفسير النتائج والتواصل مع أصحاب المصلحة، ويحدد احتياجات التطوير المهني.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Financial Risk Research",
          description:
            "استخدام AI للبحث في الأطر الرقابية ومنهجيات قياس المخاطر المالية وتحليل الأسواق والتغيرات الاقتصادية.",
          days: [
            {
              id: "financial-risk-manager-research-basel",
              title: "Basel Regulatory Framework Research",
              url: "https://www.bis.org/basel_framework/",
              note: "استخدم AI لفهم متطلبات Basel المتعلقة برأس المال ومخاطر الائتمان والسوق والسيولة. اطلب منه استخراج المتطلبات المرتبطة بنشاط المؤسسة في Regulatory Requirements Matrix، مع الرجوع للنص الرقابي الأصلي والتحقق من نطاق التطبيق.",
            },
            {
              id: "financial-risk-manager-research-market",
              title: "Market Risk Methodology Research",
              url: "https://www.bis.org/bcbs/publ/d457.htm",
              note: "ابحث في منهجيات Market Risk وVaR وExpected Shortfall وSensitivity Analysis وBacktesting. استخدم AI لمقارنة طرق القياس وافتراضاتها وحدود كل منهجية، ثم أعد Methodology Comparison Report.",
            },
            {
              id: "financial-risk-manager-research-credit",
              title: "Credit Risk Measurement Research",
              url: "https://www.bis.org/basel_framework/chapter/CRE/30.htm",
              note: "استخدم AI لدراسة PD وLGD وEAD وExpected Credit Loss وCredit Risk Migration. أنشئ مرجعًا يوضح تعريف كل متغير ومصدر بياناته وطريقة استخدامه والافتراضات المرتبطة به.",
            },
            {
              id: "financial-risk-manager-research-liquidity",
              title: "Liquidity Risk and Funding Research",
              url: "https://www.bis.org/basel_framework/chapter/LQY/10.htm",
              note: "ابحث في LCR وNSFR وCash Flow Mismatch وFunding Concentration وLiquidity Stress Testing. استخدم AI لإعداد Liquidity Risk Reference يوضح المتطلبات والمؤشرات وأسباب التدهور المحتملة.",
            },
            {
              id: "financial-risk-manager-research-market-data",
              title: "Macroeconomic and Market Intelligence",
              url: "https://fred.stlouisfed.org/",
              note: "اجمع بيانات التضخم والفائدة والنمو والعملات والعوائد من مصادر موثوقة. استخدم AI لتلخيص التغيرات وربطها بالتعرضات المالية للمؤسسة، مع توثيق المصدر والتاريخ والوحدة المستخدمة.",
            },
            {
              id: "financial-risk-manager-research-fx",
              title: "Foreign Exchange and Interest Rate Risk Research",
              url: "https://www.bis.org/statistics/",
              note: "استخدم AI لدراسة مخاطر العملات وأسعار الفائدة، بما فيها Duration وDV01 وBasis Risk وFX Sensitivity. جهز Measurement Reference يوضح كيفية قياس تعرض كل أداة مالية.",
            },
            {
              id: "financial-risk-manager-research-counterparty",
              title: "Counterparty Credit Risk Research",
              url: "https://www.bis.org/bcbs/publ/d424.htm",
              note: "ابحث في Current Exposure وPotential Future Exposure وCollateral وWrong-Way Risk وCounterparty Limits. سلّم Counterparty Risk Methodology Note يوضح كيفية قياس ومراقبة التعرض للطرف المقابل.",
            },
            {
              id: "financial-risk-manager-research-stress",
              title: "Stress Testing and Scenario Design Research",
              url: "https://www.bis.org/bcbs/publ/d450.htm",
              note: "استخدم AI للبحث عن منهجيات تصميم Historical وHypothetical وReverse Stress Scenarios. قارن السيناريوهات من حيث الواقعية والشدّة والافتراضات، وأعد Scenario Design Library.",
            },
            {
              id: "financial-risk-manager-research-model-risk",
              title: "Financial Model Risk Management Research",
              url: "https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm",
              note: "استخدم AI لفهم Model Governance وIndependent Validation وBacktesting وSensitivity Testing وModel Limitations. أنشئ Model Risk Checklist يستخدمه الفريق عند تطوير أو مراجعة نموذج مالي.",
            },
            {
              id: "financial-risk-manager-research-capital",
              title: "Capital Adequacy and Regulatory Capital Research",
              url: "https://www.bis.org/basel_framework/chapter/CAP/10.htm",
              note: "ابحث في Capital Requirements وRisk-Weighted Assets وCapital Buffers وStress Capital Impact. استخدم AI لإعداد Capital Risk Reference يوضح العلاقة بين التعرضات والخسائر ورأس المال.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Financial Risk Analysis",
          description:
            "استخدام AI والتحليل الكمي لاكتشاف التعرضات المالية والانحرافات والأنماط والسيناريوهات التي تؤثر على مستوى المخاطر.",
          days: [
            {
              id: "financial-risk-manager-analysis-market-risk",
              title: "Market Risk Exposure Analysis",
              url: "https://www.bis.org/bcbs/publ/d457.htm",
              note: "حلل المراكز المالية حسب الأداة والعملة والقطاع وفترة الاستحقاق. استخدم AI وPython لاكتشاف التركّزات والتحركات غير المعتادة وربط تغير القيمة السوقية بعوامل السوق. الناتج Market Risk Exposure Report.",
            },
            {
              id: "financial-risk-manager-analysis-var",
              title: "Value at Risk and Expected Shortfall Analysis",
              url: "https://www.bis.org/bcbs/publ/d457.htm",
              note: "حلل نتائج VaR وExpected Shortfall باستخدام البيانات التاريخية والمنهجيات المعتمدة. قارن النتائج بالحدود والخسائر الفعلية وراجع Backtesting Exceptions. سلّم VaR Monitoring and Backtesting Report.",
            },
            {
              id: "financial-risk-manager-analysis-credit",
              title: "Credit Risk Portfolio Analysis",
              url: "https://www.bis.org/basel_framework/chapter/CRE/30.htm",
              note: "حلل PD وLGD وEAD والتصنيفات والتعثرات حسب العميل والقطاع والمحفظة. استخدم AI لاكتشاف التدهور الائتماني والتركيزات وتغير جودة المحفظة، وسلّم Credit Portfolio Risk Report.",
            },
            {
              id: "financial-risk-manager-analysis-expected-loss",
              title: "Expected Credit Loss Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
              note: "حلل مدخلات Expected Credit Loss ومراحل الائتمان والافتراضات الاقتصادية والسيناريوهات المستقبلية وفق IFRS 9 عند انطباقه. استخدم AI لفحص اتساق البيانات والافتراضات، مع عدم اعتبار مخرجاته بديلًا عن نموذج ECL المعتمد.",
            },
            {
              id: "financial-risk-manager-analysis-liquidity",
              title: "Liquidity Gap and Funding Risk Analysis",
              url: "https://www.bis.org/basel_framework/chapter/LQY/10.htm",
              note: "حلل التدفقات النقدية الداخلة والخارجة حسب آجال الاستحقاق والعملات ومصادر التمويل. استخدم AI لاكتشاف فجوات السيولة وتركيز مصادر التمويل ومخاطر إعادة التمويل، وسلّم Liquidity Gap Analysis.",
            },
            {
              id: "financial-risk-manager-analysis-fx",
              title: "Foreign Exchange Exposure Analysis",
              url: "https://www.bis.org/statistics/",
              note: "حلل صافي المراكز المفتوحة لكل عملة، واربطها بالتدفقات والالتزامات والتسويات المتوقعة. استخدم Python لقياس FX Sensitivity تحت تحركات مختلفة في أسعار الصرف، وسلّم FX Exposure Report.",
            },
            {
              id: "financial-risk-manager-analysis-interest",
              title: "Interest Rate Risk and Duration Analysis",
              url: "https://www.bis.org/basel_framework/",
              note: "حلل حساسية الأصول والالتزامات لتحركات أسعار الفائدة باستخدام Duration وDV01 وRepricing Gaps. استخدم AI لتفسير التغيرات وتحديد المراكز الأكثر حساسية، وسلّم Interest Rate Risk Report.",
            },
            {
              id: "financial-risk-manager-analysis-counterparty",
              title: "Counterparty Exposure Analysis",
              url: "https://www.bis.org/bcbs/publ/d424.htm",
              note: "حلل Current Exposure وPotential Future Exposure والضمانات والتعرضات حسب الطرف المقابل. استخدم AI لاكتشاف التركّزات وتدهور التصنيف ومخاطر Wrong-Way Risk، وأعد Counterparty Exposure Dashboard.",
            },
            {
              id: "financial-risk-manager-analysis-limit",
              title: "Risk Limit Utilization and Breach Analysis",
              url: "https://www.bis.org/basel_framework/",
              note: "حلل استهلاك الحدود حسب المكتب والمحفظة والأداة والعملة والطرف المقابل. استخدم AI لتحديد التجاوزات المتكررة والاقتراب من الحدود وأسبابها المحتملة، وسلّم Limit Utilization and Breach Report.",
            },
            {
              id: "financial-risk-manager-analysis-stress",
              title: "Financial Stress Testing Analysis",
              url: "https://www.bis.org/bcbs/publ/d450.htm",
              note: "شغّل سيناريوهات صدمات السوق والسيولة والائتمان، وحلل أثرها على الخسائر ورأس المال والتدفقات النقدية. استخدم AI لمقارنة السيناريوهات وشرح النتائج، وسلّم Stress Testing Results Workbook.",
            },
            {
              id: "financial-risk-manager-analysis-correlation",
              title: "Correlation and Risk Concentration Analysis",
              url: "https://www.bis.org/statistics/",
              note: "حلل الارتباط بين الأصول والعملات وأسعار الفائدة والقطاعات والأطراف المقابلة. اختبر تغير الارتباطات وقت الضغط، وحدد مخاطر التركّز التي قد لا تظهر عند تحليل كل مركز منفردًا.",
            },
            {
              id: "financial-risk-manager-analysis-model",
              title: "Risk Model Performance and Validation Analysis",
              url: "https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm",
              note: "حلل أداء نماذج VaR وCredit Risk وLiquidity Stress Testing، وراجع دقة التنبؤ والانحرافات والافتراضات والحالات الاستثنائية. أعد Model Performance Review يحدد حدود النموذج والإجراءات المطلوبة.",
            },
            {
              id: "financial-risk-manager-analysis-capital",
              title: "Capital Adequacy and RWA Analysis",
              url: "https://www.bis.org/basel_framework/chapter/CAP/10.htm",
              note: "حلل تغير Risk-Weighted Assets ومتطلبات رأس المال وتأثير نمو المحافظ والخسائر والسيناريوهات. استخدم AI لتفسير محركات التغير، وسلّم Capital Adequacy Analysis يوضح الفجوات والمخاطر.",
            },
            {
              id: "financial-risk-manager-analysis-pnl",
              title: "Risk-Based Profit and Loss Attribution",
              url: "https://www.bis.org/bcbs/publ/d457.htm",
              note: "اربط تغير الأرباح والخسائر اليومية بحركة السوق والمراكز وعوامل المخاطر. استخدم AI لتحديد التحركات غير المفسرة ومقارنة Actual P&L مع Risk-Theoretical P&L عند توافر المنهجية والبيانات، وسلّم P&L Attribution Report.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Financial Risk Deliverables",
          description:
            "إنتاج النماذج والتقارير ولوحات المتابعة والوثائق الرقابية التي يستخدمها فريق المخاطر والإدارة التنفيذية.",
          days: [
            {
              id: "financial-risk-manager-production-risk-dashboard",
              title: "Financial Risk Management Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ Dashboard موحدًا يعرض Market وCredit وLiquidity وFX وCounterparty Risk. أظهر التعرضات والحدود والتجاوزات والاتجاهات وتاريخ تحديث البيانات، مع Drill-Down لكل محفظة أو نوع خطر.",
            },
            {
              id: "financial-risk-manager-production-var-report",
              title: "VaR and Expected Shortfall Report",
              url: "https://www.bis.org/bcbs/publ/d457.htm",
              note: "استخدم AI لإعداد مسودة تقرير VaR وExpected Shortfall تشمل النتائج التاريخية والتغيرات والحدود وBacktesting Exceptions. أرفق المنهجية والافتراضات ومصدر البيانات وتفسير الاستثناءات.",
            },
            {
              id: "financial-risk-manager-production-credit",
              title: "Credit Risk Portfolio Report",
              url: "https://www.bis.org/basel_framework/chapter/CRE/30.htm",
              note: "أعد تقريرًا يوضح جودة المحفظة والتصنيفات والتعثرات وPD وLGD وEAD والتركيزات والخسائر المتوقعة. استخدم AI لصياغة Executive Commentary تربط الأرقام بالقرارات المطلوبة.",
            },
            {
              id: "financial-risk-manager-production-liquidity",
              title: "Liquidity Risk Monitoring Pack",
              url: "https://www.bis.org/basel_framework/chapter/LQY/10.htm",
              note: "جهز تقرير السيولة الذي يتضمن Cash Flow Maturity Ladder وFunding Concentration وLCR وNSFR عند انطباقهما ونتائج اختبارات الضغط. وضح مصادر التمويل الحرجة والفجوات وخيارات المعالجة.",
            },
            {
              id: "financial-risk-manager-production-fx",
              title: "FX and Interest Rate Sensitivity Report",
              url: "https://www.bis.org/statistics/",
              note: "أنتج تقريرًا لحساسية المراكز لتغيرات العملات وأسعار الفائدة، مع توضيح السيناريوهات وDV01 وDuration وFX Exposure. أضف ملخصًا للمراكز الأكثر حساسية وحدود المخاطر.",
            },
            {
              id: "financial-risk-manager-production-stress",
              title: "Stress Testing and Scenario Report",
              url: "https://www.bis.org/bcbs/publ/d450.htm",
              note: "استخدم AI لتنظيم السيناريوهات والافتراضات والنتائج والآثار على رأس المال والسيولة والربحية. سلّم تقريرًا يوضح السيناريوهات الأشد تأثيرًا ونقاط الضعف وخيارات الاستجابة.",
            },
            {
              id: "financial-risk-manager-production-limits",
              title: "Risk Limits and Breach Report",
              url: "https://www.bis.org/basel_framework/",
              note: "أعد تقريرًا لاستهلاك الحدود والتجاوزات والاستثناءات ومددها وموافقاتها والإجراءات التصحيحية. ميز بين التجاوز الفعلي والتنبيه المبكر، واربط كل حالة بمالكها ومسار التصعيد.",
            },
            {
              id: "financial-risk-manager-production-counterparty",
              title: "Counterparty Risk Report",
              url: "https://www.bis.org/bcbs/publ/d424.htm",
              note: "جهز تقريرًا للتعرضات الحالية والمستقبلية والضمانات والتصنيفات والحدود والتركيز حسب الطرف المقابل. أضف الحالات التي تحتاج إلى تخفيض تعرض أو مراجعة حد أو طلب ضمان إضافي.",
            },
            {
              id: "financial-risk-manager-production-model",
              title: "Model Risk Validation Report",
              url: "https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm",
              note: "أعد تقريرًا عن صلاحية النماذج وأداء التنبؤ والافتراضات والقيود ونتائج الاختبارات المستقلة. وثق الملاحظات وخطط المعالجة وحالة الاعتماد، ولا تعتبر AI جهة تحقق مستقلة.",
            },
            {
              id: "financial-risk-manager-production-capital",
              title: "Capital Adequacy and Risk Capital Report",
              url: "https://www.bis.org/basel_framework/chapter/CAP/10.htm",
              note: "أعد تقريرًا يربط التعرضات والخسائر وRWA ومتطلبات رأس المال والسيناريوهات المستقبلية. وضح تأثير التغيرات الجوهرية والاحتياجات المحتملة لرأس المال.",
            },
            {
              id: "financial-risk-manager-production-committee",
              title: "Financial Risk Committee Pack",
              url: "https://www.bis.org/basel_framework/",
              note: "استخدم AI لإعداد أوراق لجنة المخاطر، وتشمل Top Exposures وLimit Breaches وStress Results وLiquidity Position وCredit Quality وDecisions Required. اجعل كل قسم مرتبطًا بمصدر واضح وتوصية قابلة للمناقشة.",
            },
            {
              id: "financial-risk-manager-production-framework",
              title: "Financial Risk Framework Documentation",
              url: "https://www.bis.org/basel_framework/",
              note: "جهز مسودات سياسات قياس المخاطر والحدود والتصعيد والتحقق من النماذج والاختبارات الدورية. راجع توافقها مع المتطلبات الرقابية وسياسات المؤسسة وسجل الإصدارات والاعتمادات.",
            },
            {
              id: "financial-risk-manager-production-risk-appetite",
              title: "Financial Risk Appetite and Limits Framework",
              url: "https://www.bis.org/basel_framework/",
              note: "استخدم AI لتنظيم مسودة إطار يربط Risk Appetite بحدود VaR والائتمان والسيولة والعملات والطرف المقابل ورأس المال. أضف مؤشرات الإنذار ومستويات التصعيد وآلية مراجعة الحدود.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Financial Risk Automation",
          description:
            "أتمتة تدفق بيانات السوق والمحافظ والتقارير والتنبيهات والتحقق من جودة البيانات لتسريع الرقابة اليومية.",
          days: [
            {
              id: "financial-risk-manager-automation-market-data",
              title: "Market Data Ingestion Automation",
              url: "https://fred.stlouisfed.org/docs/api/fred/",
              note: "أنشئ Workflow لجمع بيانات أسعار الفائدة والمؤشرات الاقتصادية من APIs المصرح بها، وتخزينها بتاريخ المصدر والعملة والوحدة. أضف فحوصات لاكتشاف البيانات الناقصة أو القديمة أو القيم غير المنطقية.",
            },
            {
              id: "financial-risk-manager-automation-portfolio",
              title: "Portfolio Exposure Data Pipeline",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "اربط بيانات المحافظ والمراكز المفتوحة بمصادر المخاطر المعتمدة، وأنشئ عملية تحديث دورية للتعرضات حسب الأداة والعملة والطرف المقابل. أرسل Exceptions عند اختلاف بيانات التداول والمخاطر.",
            },
            {
              id: "financial-risk-manager-automation-var",
              title: "Automated VaR Monitoring Alerts",
              url: "https://www.n8n.io/",
              note: "اربط نتائج VaR وExpected Shortfall بالحدود المعتمدة، وأنشئ تنبيهات عند تجاوز الحدود أو ظهور Backtesting Exceptions. يجب أن يحتوي التنبيه على القيمة والحد والمحفظة وتاريخ الحساب.",
            },
            {
              id: "financial-risk-manager-automation-credit",
              title: "Credit Risk Monitoring Workflow",
              url: "https://n8n.io/",
              note: "أنشئ Workflow لتحديث التصنيفات والتعثرات والتعرضات الائتمانية والضمانات من المصادر المصرح بها. أرسل إشعارات عند تغير التصنيف أو تجاوز حد الائتمان أو ارتفاع مؤشرات التدهور.",
            },
            {
              id: "financial-risk-manager-automation-liquidity",
              title: "Liquidity Monitoring Automation",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "أتمت جمع التدفقات والاستحقاقات ومصادر التمويل وتحديث Liquidity Gap Reports. أنشئ تنبيهات عند اقتراب مؤشرات السيولة من حدودها أو ظهور فجوات تمويل غير معتادة.",
            },
            {
              id: "financial-risk-manager-automation-fx",
              title: "FX Exposure Monitoring Automation",
              url: "https://n8n.io/",
              note: "اربط المراكز المفتوحة وأسعار الصرف والحدود المعتمدة لتحديث صافي التعرض لكل عملة. أنشئ تنبيهات عند تجاوز حدود المركز أو تغير سعر الصرف بما يؤثر بصورة جوهرية على التعرض.",
            },
            {
              id: "financial-risk-manager-automation-limit",
              title: "Risk Limit Breach Escalation Workflow",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "أنشئ مسار تصعيد تلقائي للتجاوزات يحدد الجهة المسؤولة ومستوى الخطورة والموعد وقناة الإخطار. سجل كل إشعار وموافقة واستثناء، ولا تسمح للنظام بتعديل الحدود أو منح استثناءات بنفسه.",
            },
            {
              id: "financial-risk-manager-automation-stress",
              title: "Stress Testing Data Preparation",
              url: "https://n8n.io/",
              note: "أتمت تجهيز بيانات المحافظ ومدخلات السيناريوهات والتحقق من اكتمالها قبل تشغيل اختبارات الضغط. احتفظ بنسخة من البيانات والافتراضات وإصدار النموذج المستخدم في كل تشغيل.",
            },
            {
              id: "financial-risk-manager-automation-model",
              title: "Model Performance Monitoring",
              url: "https://www.python.org/",
              note: "أنشئ فحوصات دورية لمخرجات النماذج والانحرافات والأخطاء وBacktesting Exceptions. أرسل تنبيهات عند تدهور الأداء، مع تحويل الحالات إلى فريق Model Risk للتحقق.",
            },
            {
              id: "financial-risk-manager-automation-reconciliation",
              title: "Financial Risk Data Reconciliation",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "أتمت المطابقة بين بيانات التداول والخزينة والمالية وأنظمة المخاطر. صنف الفروق حسب النوع والقيمة والعمر والمالك، وأنشئ Exception Queue للحالات غير المحسومة.",
            },
            {
              id: "financial-risk-manager-automation-reporting",
              title: "Daily Risk Reporting Automation",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ Pipeline لتحديث مؤشرات السوق والائتمان والسيولة والحدود في لوحة موحدة. جهز مسودة Daily Risk Report بعد التحقق من اكتمال البيانات، مع اعتماد المسؤول قبل التوزيع.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Assisted Financial Risk Application Building",
          description:
            "بناء أدوات داخلية متخصصة لإدارة التعرضات والحدود والاختبارات والنماذج والتقارير المالية.",
          days: [
            {
              id: "financial-risk-manager-app-risk-command-center",
              title: "Financial Risk Command Center",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابنِ تطبيقًا مركزيًا يجمع Market وCredit وLiquidity وFX وCounterparty Risk. اعرض أهم التعرضات والتجاوزات والاتجاهات والتنبيهات والقرارات المفتوحة حسب صلاحيات كل مستخدم.",
            },
            {
              id: "financial-risk-manager-app-var",
              title: "VaR Monitoring and Analysis App",
              url: "https://www.python.org/",
              note: "أنشئ أداة تعرض VaR وExpected Shortfall وBacktesting Results حسب المحفظة والفترة والمنهجية. أضف مقارنة بالحدود والتغيرات التاريخية، مع الاحتفاظ ببيانات كل تشغيل.",
            },
            {
              id: "financial-risk-manager-app-credit",
              title: "Credit Portfolio Risk Analyzer",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ابنِ تطبيقًا لتحليل PD وLGD وEAD والتصنيفات والتعثرات والتركيز حسب العميل والقطاع. أضف مؤشرات تدهور المحفظة وإمكانية الانتقال من ملخص المحفظة إلى تفاصيل التعرض.",
            },
            {
              id: "financial-risk-manager-app-liquidity",
              title: "Liquidity Risk and Cash Flow Monitor",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ Dashboard لعرض التدفقات والاستحقاقات وفجوات السيولة وتركيز مصادر التمويل ومؤشرات LCR وNSFR عند انطباقها. أضف سيناريوهات تغير التدفقات والتمويل.",
            },
            {
              id: "financial-risk-manager-app-fx",
              title: "FX and Interest Rate Exposure Calculator",
              url: "https://www.python.org/",
              note: "ابنِ أداة لحساب التعرض للعملات وأسعار الفائدة باستخدام بيانات المراكز والمدخلات المعتمدة. اعرض Sensitivity وDV01 وDuration والسيناريوهات، مع توثيق المعادلات والافتراضات.",
            },
            {
              id: "financial-risk-manager-app-limits",
              title: "Risk Limits and Breach Management App",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "أنشئ تطبيقًا لمتابعة الحدود والاستهلاك والتجاوزات والاستثناءات والموافقات. أضف Workflow للتصعيد وسجل تدقيق يوضح من اتخذ الإجراء ومتى.",
            },
            {
              id: "financial-risk-manager-app-counterparty",
              title: "Counterparty Exposure Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "ابنِ لوحة لمتابعة التعرضات الحالية والمستقبلية والضمانات والحدود والتصنيفات حسب الطرف المقابل. أظهر التركّزات والحالات التي تحتاج إلى مراجعة.",
            },
            {
              id: "financial-risk-manager-app-stress",
              title: "Stress Testing Scenario Simulator",
              url: "https://www.python.org/",
              note: "أنشئ تطبيقًا لإدخال صدمات أسعار الفائدة والعملات والأسهم والائتمان والسيولة، ثم حساب أثر السيناريو على المحافظ والخسائر ورأس المال. اجعل الافتراضات قابلة للمراجعة ولا تعرض المخرجات كتوقعات مؤكدة.",
            },
            {
              id: "financial-risk-manager-app-model",
              title: "Risk Model Validation Tracker",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابنِ تطبيقًا لحصر النماذج المالية وإصداراتها وملاكها وتواريخ التحقق وملاحظات الأداء وخطط المعالجة. أظهر النماذج التي انتهت صلاحية مراجعتها أو لديها ملاحظات مفتوحة.",
            },
            {
              id: "financial-risk-manager-app-capital",
              title: "Capital Adequacy and RWA Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ لوحة تربط RWA ومتطلبات رأس المال والتعرضات والسيناريوهات. أظهر اتجاهات رأس المال والفجوات المتوقعة والحساسية لتغير المخاطر.",
            },
            {
              id: "financial-risk-manager-app-reporting",
              title: "Financial Risk Reporting Portal",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابنِ بوابة لإدارة تقارير المخاطر اليومية والشهرية وتقارير اللجان، مع تحديد مصادر البيانات والإصدارات والمراجعين وحالة الاعتماد والتوزيع.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Financial Risk Manager AI Copilot",
          description:
            "مساعد ذكي لمدير المخاطر المالية، يقرأ البيانات المصرح بها ويحلل التعرضات ويجهز التقارير والتنبيهات، دون أن يحل محل مسؤول المخاطر أو أصحاب صلاحيات التداول والائتمان والخزينة.",
          days: [
            {
              id: "financial-risk-manager-agent-copilot",
              title: "Financial Risk Intelligence Copilot",
              url: "https://www.microsoft.com/en-us/microsoft-copilot",
              note: "يجيب عن أسئلة مثل: ما أكبر تغير في التعرض المالي اليوم؟ وما المحافظ القريبة من حدودها؟ وما أسباب تغير VaR؟ يجمع الإجابة من مصادر المخاطر المعتمدة ويعرض الأرقام وتواريخها ومصادرها.",
            },
            {
              id: "financial-risk-manager-agent-market",
              title: "Market Risk Monitoring Assistant",
              url: "https://www.bis.org/bcbs/publ/d457.htm",
              note: "يراجع تحركات السوق والمراكز وVaR وExpected Shortfall والحساسية، ويحدد التحركات التي تحتاج إلى تفسير. يجهز Market Risk Exception Brief للفريق.",
            },
            {
              id: "financial-risk-manager-agent-credit",
              title: "Credit Risk Analysis Assistant",
              url: "https://www.bis.org/basel_framework/chapter/CRE/30.htm",
              note: "يحلل تغير التصنيفات والتعرضات والتعثرات وPD وLGD وEAD، ويحدد العملاء والقطاعات التي تظهر عليها إشارات تدهور. يجهز Credit Risk Watchlist للمراجعة.",
            },
            {
              id: "financial-risk-manager-agent-liquidity",
              title: "Liquidity Risk Monitoring Assistant",
              url: "https://www.bis.org/basel_framework/chapter/LQY/10.htm",
              note: "يراقب فجوات التدفقات ومصادر التمويل والاستحقاقات ومؤشرات السيولة، ويجهز تنبيهًا عند ظهور ضغط محتمل. يقترح أسئلة المراجعة دون اتخاذ قرارات تمويل أو سحب سيولة.",
            },
            {
              id: "financial-risk-manager-agent-fx",
              title: "FX and Interest Rate Risk Assistant",
              url: "https://www.bis.org/statistics/",
              note: "يلخص التعرضات للعملات وأسعار الفائدة ويقارن الحساسية بالحدود والسيناريوهات. يوضح أثر التحركات المختلفة ويجهز تقريرًا للمراكز الأكثر تأثرًا.",
            },
            {
              id: "financial-risk-manager-agent-counterparty",
              title: "Counterparty Risk Assistant",
              url: "https://www.bis.org/bcbs/publ/d424.htm",
              note: "يراقب حدود الأطراف المقابلة والتعرضات والضمانات والتصنيفات. يكتشف التركّزات والتغيرات المهمة ويجهز قائمة مراجعة للأطراف التي تحتاج إلى اهتمام.",
            },
            {
              id: "financial-risk-manager-agent-stress",
              title: "Stress Testing Assistant",
              url: "https://www.bis.org/bcbs/publ/d450.htm",
              note: "يساعد في إعداد السيناريوهات ومراجعة الافتراضات ومقارنة نتائج اختبارات الضغط. يشرح الأثر على الخسائر والسيولة ورأس المال ويعرض حدود النموذج.",
            },
            {
              id: "financial-risk-manager-agent-model",
              title: "Model Risk Assistant",
              url: "https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm",
              note: "يراجع سجل النماذج ونتائج الاختبارات وملاحظات التحقق والتغييرات في الأداء. يحدد الحالات التي تحتاج إلى مراجعة مستقلة أو إعادة معايرة، ولا يمنح اعتمادًا للنموذج.",
            },
            {
              id: "financial-risk-manager-agent-reporting",
              title: "Executive Risk Reporting Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يحوّل تقارير المخاطر إلى ملخص تنفيذي يشرح أهم التعرضات والتجاوزات والتغيرات والقرارات المطلوبة. يميز بين البيانات المؤكدة والتقديرات والسيناريوهات.",
            },
          ],
        },

        multiAgent: {
          title: "Financial Risk Management Multi-Agent System",
          description:
            "مجموعة Agents متخصصة في كل نوع من المخاطر المالية، تعمل معًا لإنتاج صورة موحدة للتعرض المالي، مع وجود Agent مركزي لتنسيق النتائج والتحقق من البيانات وتصعيد القرارات.",
          agents: {
            marketRiskAgent: {
              title: "Market Risk Agent",
              description:
                "يتابع التعرضات السوقية وحركة أسعار الأصول وVaR وExpected Shortfall والحساسية والتركيزات.",
            },
            varAnalysisAgent: {
              title: "VaR and Expected Shortfall Agent",
              description:
                "يراجع نتائج VaR وES وBacktesting Exceptions ويقارنها بالحدود والتغيرات التاريخية.",
            },
            creditRiskAgent: {
              title: "Credit Risk Agent",
              description:
                "يحلل جودة المحافظ والتصنيفات والتعثرات والتعرضات الائتمانية وPD وLGD وEAD.",
            },
            expectedCreditLossAgent: {
              title: "Expected Credit Loss Agent",
              description:
                "يساعد في مراجعة مدخلات ECL والافتراضات والسيناريوهات الاقتصادية ومراحل الائتمان وفق IFRS 9 عند انطباقه.",
            },
            liquidityRiskAgent: {
              title: "Liquidity Risk Agent",
              description:
                "يراقب التدفقات والاستحقاقات وفجوات السيولة ومصادر التمويل ومؤشرات LCR وNSFR عند انطباقهما.",
            },
            fxRiskAgent: {
              title: "Foreign Exchange Risk Agent",
              description:
                "يتابع صافي المراكز بالعملات الأجنبية وحساسيتها لتغيرات أسعار الصرف وحدود التعرض.",
            },
            interestRateRiskAgent: {
              title: "Interest Rate Risk Agent",
              description:
                "يحلل Duration وDV01 وRepricing Gaps وحساسية الأصول والالتزامات لتحركات أسعار الفائدة.",
            },
            counterpartyRiskAgent: {
              title: "Counterparty Risk Agent",
              description:
                "يتابع Current Exposure وPotential Future Exposure والضمانات والحدود والتركيزات ومخاطر الأطراف المقابلة.",
            },
            limitMonitoringAgent: {
              title: "Risk Limit Monitoring Agent",
              description:
                "يراقب استهلاك الحدود والتجاوزات والتنبيهات والاستثناءات ومسارات التصعيد.",
            },
            stressTestingAgent: {
              title: "Stress Testing Agent",
              description:
                "ينظم سيناريوهات الضغط ويحلل نتائجها على المحافظ والخسائر والسيولة ورأس المال.",
            },
            capitalAdequacyAgent: {
              title: "Capital Adequacy Agent",
              description:
                "يربط التعرضات وRWA ومتطلبات رأس المال والسيناريوهات ومؤشرات كفاية رأس المال.",
            },
            modelRiskAgent: {
              title: "Model Risk and Validation Agent",
              description:
                "يتابع أداء النماذج وافتراضاتها ونتائج التحقق المستقل والملاحظات وخطط المعالجة.",
            },
            pnlAttributionAgent: {
              title: "P&L Attribution Agent",
              description:
                "يساعد في تفسير الأرباح والخسائر وربطها بتحركات السوق والمراكز وعوامل المخاطر.",
            },
            marketIntelligenceAgent: {
              title: "Macroeconomic Intelligence Agent",
              description:
                "يراقب المؤشرات الاقتصادية والأحداث النقدية والتضخم والفائدة والعملات ويربطها بالتعرضات المالية.",
            },
            dataQualityAgent: {
              title: "Financial Risk Data Quality Agent",
              description:
                "يتحقق من اكتمال بيانات المحافظ والأسعار والتعرضات والتواريخ والعملات والمطابقات بين الأنظمة.",
            },
            riskReportingAgent: {
              title: "Financial Risk Reporting Agent",
              description:
                "يجمع نتائج الوكلاء ويعد التقارير اليومية والشهرية وتقارير الإدارة ولجنة المخاطر.",
            },
            financialRiskOrchestratorAgent: {
              title: "Financial Risk Orchestrator Agent",
              description:
                "يوزع المهام على الوكلاء ويجمع النتائج ويكشف التعارضات ويطلب استكمال البيانات ويحدد الحالات التي تتطلب قرارًا بشريًا.",
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Corporate Lawyer
     * ----------------------------------------------------- */

    skills: [
      "Financial Risk Management Framework",
      "Enterprise Risk Management (ERM)",
      "Financial Risk Governance",
      "Risk Appetite and Risk Tolerance Frameworks",
      "Market Risk Management",
      "Credit Risk Management",
      "Liquidity Risk Management",
      "Interest Rate Risk Management",
      "Foreign Exchange Risk Management",
      "Counterparty Credit Risk",
      "Derivatives and Hedging Strategies",
      "Value at Risk (VaR)",
      "Expected Shortfall (ES)",
      "Stress Testing and Scenario Analysis",
      "Monte Carlo Simulation",
      "Credit Risk Modeling",
      "Probability of Default (PD)",
      "Loss Given Default (LGD)",
      "Exposure at Default (EAD)",
      "Expected Credit Loss (ECL)",
      "IFRS 9 Financial Instruments",
      "Basel III Capital and Liquidity Requirements",
      "Asset and Liability Management (ALM)",
      "Portfolio Risk and Concentration Analysis",
      "Duration, Convexity, and DV01 Analysis",
      "Risk Limits Monitoring and Breach Escalation",
      "Model Risk Management and Validation",
      "Backtesting and Sensitivity Analysis",
      "Financial Data Analysis and Quality Control",
      "Quantitative Methods and Statistical Modeling",
      "Macroeconomic and Financial Market Analysis",
      "Risk-Adjusted Performance Measurement",
      "Risk Reporting and Executive Presentations",
      "Advanced Microsoft Excel",
      "Power BI and Financial Dashboards",
      "Python for Quantitative Risk Analysis",
      "SQL and Database Analysis",
      "Bloomberg Terminal and LSEG Workspace",
      "SAS and Financial Risk Analytics",
      "Risk Committee Communication",
      "Strategic Decision Support",
      "Cross-Functional Stakeholder Management",
      "Team Leadership and Risk Culture Development",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Corporate Lawyer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "إدارة المخاطر / المخاطر المالية",
      level: "مستوى إداري وقيادي",
      title: "Financial Risk Manager",
      arabicTitle: "مدير المخاطر المالية",
      intro:
        "يقود مدير المخاطر المالية عملية تحديد وقياس ومراقبة المخاطر التي قد تؤثر على المركز المالي للمؤسسة، بما يشمل مخاطر السوق والائتمان والسيولة وأسعار الفائدة والعملات والأطراف المقابلة. يطور منهجيات القياس والنماذج والحدود، ويشرف على اختبارات الضغط والتحليل الكمي، ويقدم للإدارة العليا ولجان المخاطر صورة دقيقة عن التعرضات المالية وتأثيرها المحتمل على رأس المال والربحية والاستقرار المالي.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "ملخص الدور",
      roleSummaryText:
        "مسؤول عن الإشراف على إطار إدارة المخاطر المالية، وتطوير أساليب قياس التعرضات ومراقبة الحدود وتحليل السيناريوهات، والتأكد من أن القرارات المالية والاستثمارية تتم في ضوء مستوى المخاطر المقبول. يعمل مع الخزينة والائتمان والاستثمار والمالية والامتثال، مع الحفاظ على استقلالية وظيفة المخاطر في التقييم والرقابة والتصعيد.",
      focus: "محاور التركيز",
      focusItems: [
        "الإشراف على مخاطر السوق والائتمان والسيولة وأسعار الفائدة والعملات.",
        "تطوير نماذج قياس المخاطر مثل VaR وExpected Shortfall واختبارات الضغط.",
        "مراقبة التعرضات المالية والحدود ومؤشرات الإنذار المبكر والتجاوزات.",
        "تحليل مخاطر المحافظ الاستثمارية والقروض والأطراف المقابلة والتركيزات.",
        "مراجعة مخاطر النماذج والافتراضات والبيانات والتحقق من دقة المخرجات.",
        "متابعة متطلبات رأس المال والسيولة والأطر الرقابية ذات الصلة.",
        "تقديم تقارير وتوصيات واضحة للإدارة التنفيذية ولجان المخاطر.",
        "قيادة فريق المخاطر المالية وتطوير قدراته ومنهجيات العمل.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "يجمع الدور بين التحليل الكمي والفهم العميق للأسواق والمنتجات المالية والحوكمة واتخاذ القرار. لا يقتصر على حساب مؤشرات المخاطر؛ بل يفسر النتائج، ويتحدى الافتراضات، ويحدد أثر المخاطر على المؤسسة، ويضمن وجود حدود وضوابط واستجابات مناسبة.",
      sourceTitle: "مصادر التعلم والتطبيق",
      sourceHelp:
        "مصادر متخصصة لفهم المخاطر المالية والأسواق والنماذج الكمية والأطر الرقابية.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم العمل حسب المستوى",
      dayIntro:
        "تختلف المسؤوليات حسب القطاع وحجم المؤسسة ونضج وظيفة المخاطر. ينتقل الدور من إعداد البيانات والتحليلات إلى قيادة الإطار والقرارات والتصعيد والتواصل مع الإدارة العليا.",
      junior: "مستوى تنفيذي / أقل خبرة",
      senior: "مستوى قيادي / أكثر خبرة",
      noDaysJunior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "المهارات والمصادر والتمارين تمثل إطارًا عامًا، ويختلف التطبيق حسب نوع المؤسسة والقطاع واللوائح الرقابية.",
      tabList: "قائمة أقسام التخصص",
      savingNote: "يتم حفظ تقدمك وفق إعدادات المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Risk Management / Financial Risk",
      level: "Management and Leadership",
      title: "Financial Risk Manager",
      arabicTitle: "مدير المخاطر المالية",
      intro:
        "The Financial Risk Manager leads the identification, measurement, monitoring, and reporting of risks that may affect an organization's financial position. These include market, credit, liquidity, interest rate, foreign exchange, and counterparty risks. The role oversees risk methodologies, quantitative models, exposure limits, and stress testing, providing senior management and risk committees with a clear assessment of potential impacts on capital, profitability, and financial stability.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Summary",
      roleSummaryText:
        "Responsible for overseeing the financial risk management framework, developing exposure measurement methodologies, monitoring risk limits, and analyzing scenarios. The role ensures that financial and investment decisions consider the organization's approved risk appetite. It works closely with treasury, credit, investments, finance, and compliance while maintaining the independence of the risk function in assessment, oversight, and escalation.",
      focus: "Key Focus Areas",
      focusItems: [
        "Oversee market, credit, liquidity, interest rate, and foreign exchange risks.",
        "Develop risk measurement models such as VaR, Expected Shortfall, and stress testing.",
        "Monitor financial exposures, risk limits, early warning indicators, and breaches.",
        "Analyze investment portfolios, credit exposures, counterparties, and concentrations.",
        "Review model risk, assumptions, data quality, and model output reliability.",
        "Monitor relevant capital, liquidity, and regulatory requirements.",
        "Deliver clear risk reports and recommendations to senior management and risk committees.",
        "Lead the financial risk team and develop its capabilities and methodologies.",
      ],
      organize: "Nature of the Responsibility",
      organizeText:
        "The role combines quantitative analysis, deep knowledge of financial markets and products, governance, and decision support. It goes beyond calculating risk metrics: the manager interprets results, challenges assumptions, evaluates institutional impact, and ensures appropriate limits, controls, and responses are in place.",
      sourceTitle: "Learning and Practice Sources",
      sourceHelp:
        "Specialized resources covering financial risks, markets, quantitative models, and regulatory frameworks.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Working Day by Level",
      dayIntro:
        "Responsibilities vary by sector, organizational size, and risk function maturity. The role progresses from preparing data and analysis to leading the framework, decisions, escalations, and senior management communication.",
      junior: "Execution / Less Experienced Level",
      senior: "Leadership / More Experienced Level",
      noDaysJunior: "No tasks have been added for this level yet.",
      noDaysSenior: "No tasks have been added for this level yet.",
      dayNumber: "Day",
      profileNote:
        "Skills, resources, and exercises provide a general framework. Actual practices vary by institution type, sector, and regulatory requirements.",
      tabList: "Role sections",
      savingNote:
        "Your progress is saved according to the central engine settings.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص مدير المخاطر المالية داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Financial Risk Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "09-financial-risk-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Financial Risk Manager] Failed to register profile.");
    return;
  }

  console.info("[Financial Risk Manager] Profile registered successfully.");
})();
