(() => {
  "use strict";

  /* =========================================================
   * 1. Risk Analyst DATA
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
          title: "GARP – Global Association of Risk Professionals",
          url: "https://www.youtube.com/@GARP",
          note: "محتوى متخصص في Financial Risk Management، Credit Risk، Market Risk، Operational Risk، Stress Testing، وإدارة المخاطر في المؤسسات المالية.",
        },
        {
          id: "youtube-2",
          title: "CFA Institute",
          url: "https://www.youtube.com/@CFAInstitute",
          note: "شرح مفاهيم المخاطر المالية والاستثمارية، تحليل الأسواق، Portfolio Risk، Valuation، وقياس التعرض للمخاطر.",
        },
        {
          id: "youtube-3",
          title: "Microsoft Power BI",
          url: "https://www.youtube.com/@MicrosoftPowerBI",
          note: "تعلم بناء Dashboards لمتابعة مؤشرات المخاطر، تحليل الاتجاهات، ومراقبة KRIs باستخدام Power BI.",
        },
        {
          id: "youtube-4",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "محتوى يساعد على فهم Operational Risk، Cyber Risk، Data Governance، Business Continuity، والمخاطر التقنية.",
        },
        {
          id: "youtube-5",
          title: "The Institute of Risk Management",
          url: "https://www.youtube.com/@IRMofficial",
          note: "محتوى مهني حول Enterprise Risk Management، Risk Culture، Risk Appetite، Risk Governance، وإدارة المخاطر المؤسسية.",
        },
      ],
      facebook: [],
      instagram: [],
      tiktok: [],
      communities: [
        {
          id: "community-1",
          title: "GARP Community",
          url: "https://www.garp.org/",
          note: "مجتمع مهني ومصادر للمتخصصين في إدارة المخاطر المالية، مع موضوعات FRM وأبحاث وفعاليات مهنية.",
        },
        {
          id: "community-2",
          title: "Institute of Risk Management",
          url: "https://www.theirm.org/",
          note: "شبكة مهنية للتعلم والتواصل في Enterprise Risk Management وإدارة المخاطر التشغيلية والاستراتيجية.",
        },
        {
          id: "community-3",
          title: "Risk Management Association",
          url: "https://www.rmahq.org/",
          note: "مصادر ومجتمع متخصص في مخاطر الائتمان والمخاطر المصرفية وإدارة المخاطر المالية.",
        },
        {
          id: "community-4",
          title: "CFA Institute Community",
          url: "https://www.cfainstitute.org/",
          note: "مصادر مهنية ونقاشات مرتبطة بالتحليل المالي والاستثمار ومخاطر المحافظ والأسواق.",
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
        title: "Introduction to Risk Management",
        url: "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/introduction-risk-management",
        note: "فهم مفهوم المخاطر، Risk Exposure، Risk Tolerance، Risk Governance، وطرق تحديد وقياس ومراقبة المخاطر.",
      },
      {
        id: "knowledge-2",
        title: "Enterprise Risk Management – COSO",
        url: "https://www.coso.org/guidance-erm",
        note: "إطار متكامل لإدارة المخاطر المؤسسية وربط المخاطر بالاستراتيجية والأهداف والأداء والحوكمة.",
      },
      {
        id: "knowledge-3",
        title: "GARP Risk Insights",
        url: "https://www.garp.org/risk-insights-resources",
        note: "أبحاث ومقالات وندوات حول Financial Risk، Credit Risk، Market Risk، Model Risk، Operational Risk، وScenario Analysis.",
      },
      {
        id: "knowledge-4",
        title: "ISO 31000 – Risk Management",
        url: "https://www.iso.org/iso-31000-risk-management.html",
        note: "مبادئ وإرشادات إنشاء إطار لإدارة المخاطر وتحديدها وتحليلها وتقييمها ومعالجتها ومتابعتها.",
      },
      {
        id: "knowledge-5",
        title: "Basel Framework",
        url: "https://www.bis.org/basel_framework/",
        note: "فهم المتطلبات الرقابية والمبادئ المتعلقة برأس المال والسيولة ومخاطر الائتمان والسوق والتشغيل في القطاع المصرفي.",
      },
      {
        id: "knowledge-6",
        title: "Basel Committee – Principles for the Management of Credit Risk",
        url: "https://www.bis.org/publ/bcbs75.htm",
        note: "دراسة كيفية تقييم مخاطر الائتمان، وضع سياسات منح القروض، مراقبة التعرضات، وإدارة جودة المحفظة الائتمانية.",
      },
      {
        id: "knowledge-7",
        title: "NIST Risk Management Framework",
        url: "https://csrc.nist.gov/projects/risk-management",
        note: "منهجية لتحديد وتقييم ومعالجة ومراقبة المخاطر، مع تطبيقات مهمة في أمن المعلومات والأنظمة التقنية.",
      },
      {
        id: "knowledge-8",
        title: "NIST Cybersecurity Framework",
        url: "https://www.nist.gov/cyberframework",
        note: "فهم مخاطر الأمن السيبراني وتصنيفها وربطها بالحوكمة والحماية والكشف والاستجابة والتعافي.",
      },
      {
        id: "knowledge-9",
        title: "The Institute of Risk Management – Resources",
        url: "https://www.theirm.org/",
        note: "مراجع مهنية في Risk Identification، Risk Assessment، Risk Treatment، Risk Appetite، Risk Culture، وBusiness Resilience.",
      },
      {
        id: "knowledge-10",
        title: "Financial Risk Management – GARP FRM",
        url: "https://www.garp.org/frm",
        note: "الموضوعات الأساسية لإدارة المخاطر المالية، ومنها Quantitative Analysis، Financial Markets، Valuation، Market Risk، Credit Risk، وOperational Risk.",
      },
      {
        id: "knowledge-11",
        title: "Probability and Statistics",
        url: "https://www.khanacademy.org/math/statistics-probability",
        note: "الاحتمالات والتوزيعات الإحصائية والارتباط والانحدار وفترات الثقة، وهي أساس تحليل احتمالية وقوع المخاطر.",
      },
      {
        id: "knowledge-12",
        title: "Financial Statements Analysis",
        url: "https://www.cfainstitute.org/",
        note: "قراءة القوائم المالية وتحليل السيولة والربحية والمديونية والتدفقات النقدية لتقييم المخاطر المالية للشركات.",
      },
      {
        id: "knowledge-13",
        title: "Credit Risk Analysis",
        url: "https://www.garp.org/",
        note: "تحليل الجدارة الائتمانية، Probability of Default (PD)، Loss Given Default (LGD)، Exposure at Default (EAD)، والتعثر.",
      },
      {
        id: "knowledge-14",
        title: "Market Risk Management",
        url: "https://www.garp.org/risk-insights-resources",
        note: "قياس مخاطر أسعار الفائدة والعملات والأسهم والسلع، وفهم Value at Risk (VaR)، Sensitivity Analysis، وStress Testing.",
      },
      {
        id: "knowledge-15",
        title: "Operational Risk Management",
        url: "https://www.theirm.org/",
        note: "تحليل المخاطر الناتجة عن فشل العمليات الداخلية والأخطاء البشرية والأنظمة والأحداث الخارجية والاحتيال.",
      },
      {
        id: "knowledge-16",
        title: "Business Continuity Management",
        url: "https://www.iso.org/",
        note: "فهم استمرارية الأعمال وتحليل تأثير توقف العمليات (BIA)، وخطط التعافي والاختبارات الدورية.",
      },
      {
        id: "knowledge-17",
        title: "Risk Assessment and Risk Matrix",
        url: "https://www.coso.org/guidance-erm",
        note: "تحديد المخاطر وتقدير Likelihood وImpact، وترتيب الأولويات باستخدام Risk Matrix وتحديد مستوى الخطر المتبقي.",
      },
      {
        id: "knowledge-18",
        title: "Key Risk Indicators (KRIs)",
        url: "https://www.garp.org/risk-insights-resources",
        note: "تصميم مؤشرات إنذار مبكر تساعد على اكتشاف ارتفاع التعرض للمخاطر قبل تحولها إلى خسائر أو أزمات.",
      },
      {
        id: "knowledge-19",
        title: "Scenario Analysis and Stress Testing",
        url: "https://www.garp.org/risk-insights-resources",
        note: "اختبار قدرة المؤسسة على تحمل سيناريوهات مثل انخفاض الإيرادات أو ارتفاع الفائدة أو تعثر العملاء أو اضطراب سلاسل الإمداد.",
      },
      {
        id: "knowledge-20",
        title: "Risk Appetite and Risk Tolerance",
        url: "https://www.coso.org/guidance-erm",
        note: "فهم مستوى المخاطر الذي تقبل المؤسسة تحمله لتحقيق أهدافها، ووضع حدود واضحة للتعرض والتصعيد.",
      },
      {
        id: "knowledge-21",
        title: "Model Risk Management",
        url: "https://www.garp.org/risk-insights-resources",
        note: "فهم مخاطر النماذج التحليلية والتنبؤية، والتحقق من الافتراضات ودقة البيانات وصلاحية النتائج.",
      },
      {
        id: "knowledge-22",
        title: "Third-Party and Supply Chain Risk",
        url: "https://www.theirm.org/",
        note: "تقييم مخاطر الموردين والمتعاقدين ومقدمي الخدمات، والاعتماد على الأطراف الخارجية واستمرارية التوريد.",
      },
      {
        id: "knowledge-23",
        title: "Fraud Risk Management",
        url: "https://www.acfe.com/",
        note: "التعرف على مؤشرات الاحتيال المالي والتشغيلي، وتقييم نقاط الضعف في الرقابة الداخلية وآليات الإبلاغ والتحقيق.",
      },
      {
        id: "knowledge-24",
        title: "Risk Reporting and Governance",
        url: "https://www.theiia.org/en/content/enterprise-risk-management/guide/competency-framework/",
        note: "إعداد تقارير المخاطر للإدارة ولجان المخاطر ومجلس الإدارة، وتوضيح التعرضات والاتجاهات وخطط المعالجة والمسؤوليات.",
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
          title: "Monte Carlo Simulation",
          year: 1940,
          url: "",
          note: "استخدام المحاكاة العشوائية لتقدير نطاق النتائج المحتملة تحت عدم اليقين، وقياس احتمالات الخسائر والتعرضات المالية باستخدام عدد كبير من السيناريوهات.",
        },
        {
          id: "before-2",
          title: "Sensitivity Analysis",
          year: null,
          url: "",
          note: "قياس مدى تأثر نتائج النموذج بتغيير أحد الافتراضات أو المتغيرات، وتحديد العوامل الأكثر تأثيرًا على الخسائر أو قيمة التعرض للمخاطر.",
        },
        {
          id: "before-3",
          title: "Probability Distributions",
          year: null,
          url: "",
          note: "اختيار التوزيعات الاحتمالية المناسبة لتمثيل عدم اليقين في البيانات، مثل Normal وLognormal وPoisson وBinomial، واختبار مدى ملاءمتها للبيانات الفعلية.",
        },
        {
          id: "before-4",
          title: "Statistical Regression Analysis",
          year: null,
          url: "",
          note: "تحليل العلاقات بين المتغيرات باستخدام الانحدار الخطي واللوجستي وأساليب إحصائية أخرى، لتحديد العوامل المرتبطة بتغير مستوى المخاطر.",
        },
        {
          id: "before-5",
          title: "Value at Risk (VaR)",
          year: 1994,
          url: "",
          note: "تقدير الحد المحتمل للخسارة خلال فترة زمنية محددة وعند مستوى ثقة معين، باستخدام Historical Simulation أو Variance-Covariance أو Monte Carlo.",
        },
        {
          id: "before-6",
          title: "Expected Shortfall (ES)",
          year: null,
          url: "",
          note: "قياس متوسط الخسائر المتوقعة في الحالات التي تتجاوز حد VaR، لفهم مخاطر الخسائر الشديدة في ذيل التوزيع الاحتمالي.",
        },
        {
          id: "before-7",
          title: "Stress Testing & Scenario Analysis",
          year: null,
          url: "",
          note: "اختبار تأثير الأحداث الاقتصادية أو المالية الشديدة على المحافظ والمؤسسات، مثل ارتفاع أسعار الفائدة أو انخفاض قيمة العملة أو تراجع السيولة.",
        },
        {
          id: "before-8",
          title: "Backtesting",
          year: null,
          url: "",
          note: "مقارنة توقعات نماذج المخاطر بالنتائج الفعلية السابقة، وقياس دقة النموذج واكتشاف الأخطاء أو الافتراضات غير المناسبة.",
        },
        {
          id: "before-9",
          title: "Credit Risk Analysis",
          year: null,
          url: "",
          note: "تقييم احتمالية تعثر المقترضين أو الأطراف المقابلة، وتحليل الجدارة الائتمانية والتعرض عند التعثر والخسارة المتوقعة.",
        },
        {
          id: "before-10",
          title: "Market Risk Analysis",
          year: null,
          url: "",
          note: "تحليل المخاطر الناتجة عن تغير أسعار الأسهم والسندات والعملات والسلع وأسعار الفائدة، وقياس أثر تقلبات السوق على المحافظ والتعرضات.",
        },
        {
          id: "before-11",
          title: "Liquidity Risk Analysis",
          year: null,
          url: "",
          note: "تقييم قدرة المؤسسة على الوفاء بالتزاماتها المالية في مواعيدها، وتحليل فجوات السيولة وتدفقات النقد والاعتماد على مصادر التمويل.",
        },
        {
          id: "before-12",
          title: "Risk and Return Analysis",
          year: null,
          url: "",
          note: "تحليل العلاقة بين العائد المتوقع ومستوى المخاطر، باستخدام مقاييس مثل Standard Deviation وBeta وSharpe Ratio عند ملاءمتها لطبيعة التحليل.",
        },
        {
          id: "before-13",
          title: "Portfolio Risk Analysis",
          year: null,
          url: "",
          note: "تحليل مخاطر المحافظ المالية من خلال التنويع والارتباطات والتعرضات القطاعية والجغرافية وتركيز الأصول ومساهمات كل أصل في المخاطر الكلية.",
        },
        {
          id: "before-14",
          title: "Country & Sovereign Risk Analysis",
          year: null,
          url: "",
          note: "تقييم المخاطر الاقتصادية والسياسية والمالية للدول، بما يشمل التضخم والدين العام وأسعار الصرف والاستقرار السياسي والقدرة على سداد الالتزامات.",
        },
        {
          id: "before-15",
          title: "Counterparty Risk Analysis",
          year: null,
          url: "",
          note: "تقييم مخاطر عدم وفاء الطرف المقابل بالتزاماته التعاقدية أو المالية، وتحليل حدود التعرض والضمانات والتركيز الائتماني.",
        },
        {
          id: "before-16",
          title: "Basel II Capital Framework",
          year: 2004,
          url: "https://www.bis.org/",
          note: "الإطار الرقابي المصرفي الذي وضع متطلبات لرأس المال المرتبط بمخاطر الائتمان والسوق والتشغيل، ويستخدم لفهم قياس المخاطر وكفاية رأس المال.",
        },
        {
          id: "before-17",
          title: "ISO 31000 Risk Management",
          year: 2009,
          url: "https://www.iso.org/iso-31000-risk-management.html",
          note: "معيار دولي يقدم مبادئ وإرشادات تحديد المخاطر وتحليلها وتقييمها ومعالجتها ومراقبتها، ويمكن تطبيقه على أنواع متعددة من المخاطر.",
        },
        {
          id: "before-18",
          title: "Basel III",
          year: 2010,
          url: "https://www.bis.org/bcbs/basel3.htm",
          note: "الإطار الرقابي المصرفي الذي عزز متطلبات رأس المال والسيولة والرافعة المالية، ويستخدم في تحليل قدرة البنوك على تحمل الصدمات المالية.",
        },
        {
          id: "before-19",
          title: "IFRS 9 Expected Credit Loss",
          year: 2014,
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
          note: "معيار الأدوات المالية الذي يتضمن نموذج الخسائر الائتمانية المتوقعة، ويعتمد على معلومات تاريخية وحالية وتوقعات مستقبلية لتقدير مخاطر الائتمان.",
        },
        {
          id: "before-20",
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "إطار لتقييم مخاطر الأمن السيبراني وربطها بالحوكمة والحماية والكشف والاستجابة والتعافي، عند تحليل المخاطر التقنية.",
        },
        {
          id: "before-21",
          title: "FRTB – Fundamental Review of the Trading Book",
          year: 2016,
          url: "https://www.bis.org/bcbs/publ/d352.htm",
          note: "إطار رقابي لتطوير قياس مخاطر السوق في دفاتر التداول، ويتضمن متطلبات للنماذج الداخلية ومقاييس Expected Shortfall واختبارات النماذج.",
        },
        {
          id: "before-22",
          title: "Risk Analyst KPIs",
          year: null,
          url: "",
          note: "قياس دقة توقعات المخاطر، ومعدل تجاوز حدود VaR، ونسبة الخسائر الفعلية إلى المتوقعة، ودقة نماذج الائتمان، وتغير التعرضات، ونسبة المخاطر التي تتجاوز حدود التحمل.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "SAS",
          year: 1976,
          url: "https://www.sas.com/",
          note: "تحليل البيانات والنمذجة الإحصائية وتطبيقات إدارة المخاطر والائتمان في المؤسسات المالية، ويستخدم في التحليلات المتقدمة وبناء النماذج.",
        },
        {
          id: "tool-2",
          title: "Bloomberg Terminal",
          year: 1981,
          url: "https://www.bloomberg.com/professional/solution/bloomberg-terminal/",
          note: "الوصول إلى بيانات الأسواق والأصول وأسعار الفائدة والعملات والأخبار المالية لدعم تحليل Market Risk ومتابعة التعرضات.",
        },
        {
          id: "tool-3",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en/microsoft-365/excel",
          note: "الأداة الأساسية لتحليل بيانات المخاطر، وبناء Risk Registers، وحساب الاحتمالات والتأثيرات، وإعداد السيناريوهات ومتابعة مؤشرات المخاطر.",
        },
        {
          id: "tool-4",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد عروض وتقارير المخاطر للإدارة، وتوضيح نتائج النماذج والتحليلات والسيناريوهات والتوصيات.",
        },
        {
          id: "tool-5",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "تحليل البيانات وبناء نماذج احتمالية ومحاكاة Monte Carlo واختبار السيناريوهات وأتمتة التقارير.",
        },
        {
          id: "tool-6",
          title: "FRED Economic Data",
          year: 1991,
          url: "https://fred.stlouisfed.org/",
          note: "قاعدة بيانات اقتصادية تستخدم لمتابعة أسعار الفائدة والتضخم والبطالة والمؤشرات الاقتصادية وتحليل السيناريوهات.",
        },
        {
          id: "tool-7",
          title: "R",
          year: 1993,
          url: "https://www.r-project.org/",
          note: "التحليل الإحصائي والنمذجة الاحتمالية وتحليل التوزيعات والارتباطات والبيانات المالية.",
        },
        {
          id: "tool-8",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "استخراج بيانات المعاملات والعملاء والقروض والخسائر من قواعد البيانات وتحضيرها للتحليل باستخدام SQL.",
        },
        {
          id: "tool-9",
          title: "IBM OpenPages",
          year: 2000,
          url: "https://www.ibm.com/products/openpages",
          note: "منصة لإدارة المخاطر والحوكمة والامتثال، وتوثيق التقييمات والضوابط وخطط المعالجة. بدأت OpenPages كشركة ومنتج مستقل قبل استحواذ IBM عليها في 2010.",
        },
        {
          id: "tool-10",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "رسم خرائط العمليات وتحديد نقاط الفشل ومناطق التعرض للمخاطر وتوثيق مسارات الرقابة.",
        },
        {
          id: "tool-11",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحويل بيانات المخاطر إلى لوحات تفاعلية تساعد الإدارة على فهم الاتجاهات ومستويات التعرض.",
        },
        {
          id: "tool-12",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "متابعة إجراءات معالجة المخاطر والمهام التصحيحية والمسؤوليات ومواعيد التنفيذ.",
        },
        {
          id: "tool-13",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق سياسات المخاطر وإجراءات التقييم ونتائج الاجتماعات وتقارير المراجعة.",
        },
        {
          id: "tool-14",
          title: "World Bank Data",
          year: null,
          url: "https://data.worldbank.org/",
          note: "بيانات اقتصادية وتنموية عن الدول لدعم Country Risk Analysis ومقارنة المؤشرات الاقتصادية. لم أحدد سنة إطلاق موحدة للبوابة الحالية.",
        },
        {
          id: "tool-15",
          title: "IMF Data",
          year: null,
          url: "https://www.imf.org/en/Data",
          note: "بيانات وتقارير اقتصادية ومالية تساعد على تحليل المخاطر السيادية والاقتصادية والمالية. لم أحدد سنة إطلاق موحدة للبوابة الحالية.",
        },
        {
          id: "tool-16",
          title: "Moody's Analytics",
          year: 2007,
          url: "https://www.moodys.com/web/en/us/solutions/analytics.html",
          note: "حلول تحليل مخاطر الائتمان والتعثر والبيانات الاقتصادية والسيناريوهات المالية. تأسست Moody's Analytics ككيان مستقل في 2007.",
        },
        {
          id: "tool-17",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "تجربة النماذج التحليلية وتوثيق خطوات التحليل والافتراضات والنتائج باستخدام Python.",
        },
        {
          id: "tool-18",
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "مرجع لتقييم مخاطر الأمن السيبراني وربطها بالحوكمة والحماية والكشف والاستجابة والتعافي. نُشرت النسخة الأولى من الإطار في 2014.",
        },
        {
          id: "tool-19",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء Risk Dashboards لمتابعة KRIs والتعرضات والخسائر والمخاطر المفتوحة ومستوى تنفيذ خطط المعالجة.",
        },
        {
          id: "tool-20",
          title: "LSEG Workspace",
          year: 2019,
          url: "https://www.lseg.com/en/data-analytics/products/workspace",
          note: "بيانات مالية وسوقية وأدوات تحليل تساعد في تقييم مخاطر الأسواق والاستثمارات والشركات. أُطلق المنتج في 2019 باسم Refinitiv Workspace قبل انتقاله إلى علامة LSEG.",
        },
        {
          id: "tool-21",
          title: "Archer Integrated Risk Management",
          year: null,
          url: "https://www.archerirm.com/",
          note: "إدارة المخاطر المؤسسية والتشغيلية والامتثال والضوابط والمخاطر المرتبطة بالأطراف الخارجية. لم أحدد سنة إطلاق موحدة للمنتج الحالي.",
        },
        {
          id: "tool-22",
          title: "MetricStream",
          year: 2008,
          url: "https://www.metricstream.com/",
          note: "منصة GRC لمتابعة المخاطر المؤسسية والالتزام والرقابة الداخلية والتدقيق وخطط المعالجة.",
        },
        {
          id: "tool-23",
          title: "LogicGate Risk Cloud",
          year: 2015,
          url: "https://www.logicgate.com/",
          note: "إنشاء وإدارة عمليات تقييم المخاطر وسجلات المخاطر وسير الموافقات والتقارير. تأسست الشركة في 2015، ولا يمثل ذلك بالضرورة تاريخ الإطلاق التجاري للمنصة.",
        },
        {
          id: "tool-24",
          title: "Riskonnect",
          year: null,
          url: "https://riskonnect.com/",
          note: "إدارة المخاطر المؤسسية والتشغيلية ومطالبات التأمين والحوادث ومؤشرات الأداء والمخاطر. تاريخ تأسيس الشركة لا يعني بالضرورة تاريخ إطلاق المنصة.",
        },
        {
          id: "tool-25",
          title: "Oracle Risk Management",
          year: null,
          url: "https://www.oracle.com/performance-management/enterprise-risk-management/",
          note: "حلول لإدارة المخاطر والضوابط المالية والامتثال ومراقبة العمليات المؤسسية. يختلف تاريخ إطلاق منتجات Oracle للمخاطر حسب المنتج والإصدار.",
        },
        {
          id: "tool-26",
          title: "SAP Risk Management",
          year: null,
          url: "https://www.sap.com/products/financial-management/grc.html",
          note: "متابعة المخاطر والضوابط والامتثال وربطها بعمليات المؤسسة وأنظمة ERP. لم أحدد سنة واحدة بسبب اختلاف تاريخ المنتجات والإصدارات.",
        },
        {
          id: "tool-27",
          title: "S&P Global Market Intelligence",
          year: null,
          url: "https://www.spglobal.com/market-intelligence/en/",
          note: "بيانات وتحليلات الشركات والأسواق والائتمان لدعم تقييم المخاطر المالية ومخاطر الأطراف المقابلة. تاريخ الخدمة الحالية يرتبط بتطور ودمج عدة منتجات وكيانات.",
        },
        {
          id: "tool-28",
          title: "@RISK – Palisade",
          year: null,
          url: "https://www.palisade.com/risk/",
          note: "إضافة متخصصة لـ Excel لمحاكاة Monte Carlo وتحليل عدم اليقين والاحتمالات وتأثيرها على النتائج. لم أضع سنة إطلاق محددة للمنتج دون مصدر موثوق.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تفسير نتائج تحليلات المخاطر، وتلخيص التقارير، وشرح النماذج الإحصائية، وتجهيز مسودات Risk Assessments وتحليل السيناريوهات. يجب التحقق من الحسابات والافتراضات والنتائج باستخدام الأدوات والبيانات المعتمدة.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تحليل جداول Excel وتلخيص تقارير المخاطر وإعداد عروض PowerPoint وملخصات الإدارة، وفق صلاحيات الوصول وسياسات حماية البيانات.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "المساعدة في مراجعة المستندات الطويلة وتقارير المخاطر والسياسات، واستخراج الافتراضات والمخاطر والنتائج وإعداد ملخصات تحليلية أولية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تنظيم الأبحاث الاقتصادية وتلخيص التقارير وتحليل المستندات وإعداد مسودات التقارير، مع التحقق من المصادر والبيانات.",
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
        title: "Trademark Dispute Between Two Egyptian Companies",
        note: "تدريب على نزاع بين شركتين مصريتين تستخدمان علامتين تجاريتين متشابهتين في نفس النشاط. اجمع مستندات تسجيل العلامة، وتواريخ الاستخدام، وفئات المنتجات والخدمات، وأدلة التسويق، والعقود ذات الصلة. افحص احتمالات الخلط لدى الجمهور، وحدد ما إذا كان النزاع يتعلق بعلامة مسجلة أو اسم تجاري أو مجرد استخدام تجاري. جهّز مذكرة تعرض الخيارات القانونية والتجارية، مثل التفاوض، أو تعديل الهوية، أو الترخيص، أو اتخاذ إجراءات قانونية. لا تفترض أن التشابه وحده يحسم النزاع؛ يجب فحص التسجيل والنطاق والأدلة وفق القانون المصري.",
      },
      {
        id: "practice-2",
        title: "Acquisition as an Alternative to Trademark Litigation",
        note: "تخيّل أن شركتين في نزاع مستمر حول علامة تجارية وقاعدة عملاء ومنتجات متقاربة. طُلب منك تقييم اقتراح شراء إحدى الشركتين للأخرى بدل استمرار التقاضي. جهّز Legal Due Diligence Checklist تشمل الملكية، والسجل التجاري، والتراخيص، والعلامات التجارية، والعقود، والديون، والضرائب، والدعاوى، والعمالة، والالتزامات غير الظاهرة. قارن بين شراء الأسهم وشراء الأصول من حيث انتقال الالتزامات والموافقات والإجراءات. أعد قائمة بالمخاطر التي يجب أن تظهر في اتفاقية الاستحواذ وشروط إتمام الصفقة.",
      },
      {
        id: "practice-3",
        title: "Corporate Rescue and Appointment of a New Managing Director",
        note: "شركة مصرية لتصنيع اليخوت تعاني من خسائر، وتأخر في التسليم، ونزاعات مع الموردين. المساهمون يدرسون تغيير الإدارة وتعيين مدير جديد. راجع عقد الشركة ونظامها الأساسي ومحاضر الجمعيات ومجلس الإدارة وسلطات التوقيع والتفويض. حدد الجهة المختصة بالتعيين وفق الشكل القانوني للشركة ومستنداتها، وما إذا كانت هناك موافقات أو إجراءات تسجيل وإخطار مطلوبة. جهّز مذكرة تفصل بين صلاحيات الإدارة اليومية وقرارات المساهمين، وتقترح خطوات قانونية لحماية أصول الشركة واستمرارية التشغيل.",
      },
      {
        id: "practice-4",
        title: "Corporate Governance and Conflict of Interest",
        note: "اكتشف أن أحد أعضاء الإدارة يوصي بالتعاقد مع شركة يملكها أحد أقاربه دون الإفصاح عن العلاقة. اجمع سياسة تعارض المصالح، ومحاضر الاجتماعات، وعروض الأسعار، ومستندات الملكية، والمراسلات. حدّد ما إذا كان هناك تعارض مصالح فعلي أو محتمل، وما هي واجبات الإفصاح والموافقات الواجب اتباعها وفق شكل الشركة والقواعد المنطبقة. اكتب تقريرًا يوضح الوقائع المثبتة، والفجوات في الإجراءات، وخيارات المعالجة، دون توجيه اتهام قبل اكتمال التحقيق.",
      },
      {
        id: "practice-5",
        title: "Employee Qualification Fraud and Hiring Due Diligence",
        note: "اكتشفت الشركة أن موظفًا في منصب حساس قدم شهادة جامعية يُشتبه في عدم صحتها. صمم خطة تحقق تحافظ على سرية البيانات وحقوق الموظف. راجع ملف التعيين، ووصف الوظيفة، وإقرارات الموظف، والمستندات المقدمة، وسياسات التحقق. اطلب التحقق من الجهة التعليمية عبر القنوات الرسمية، ووثق سلسلة استلام الأدلة. حلّل أثر الواقعة على علاقة العمل والإجراءات التأديبية أو إنهاء الخدمة المحتمل، مع مراعاة قانون العمل المصري رقم 14 لسنة 2025 واللوائح والسياسات المنطبقة، وعدم اتخاذ قرار قبل التحقق وسماع أقوال الموظف.",
      },
      {
        id: "practice-6",
        title: "Contractor Fraud in a Corporate Construction Project",
        note: "شركة تعاقدت مع مقاول لتنفيذ مشروع تجاري، ثم ظهرت مؤشرات على تقديم فواتير غير صحيحة واستخدام خامات أقل من المواصفات. راجع عقد المقاولة، وجداول الكميات، والمواصفات الفنية، ومحاضر الاستلام، والمستخلصات، والمراسلات، وتقارير المهندس الاستشاري. افصل بين الإخلال التعاقدي والاشتباه في الغش أو التزوير، وحدد الأدلة المطلوبة لكل مسار. جهّز إخطارًا تحفظيًا بالملاحظات والحقوق، واقترح آلية فحص فني مستقل قبل اعتماد المستحقات أو اتخاذ إجراء قانوني.",
      },
      {
        id: "practice-7",
        title: "Missing Technical Report in a Corporate Investigation",
        note: "أثناء تحقيق داخلي في عيوب منتج لشركة سيارات، اكتشف الفريق اختفاء تقرير فني كان يفترض أن يحدد سبب العيب. أنشئ Evidence Register يوضح المستندات المفقودة والمتاحة ومصادرها وتواريخها والأشخاص الذين تعاملوا معها. اطلب حفظ البريد الإلكتروني وسجلات الأنظمة والنسخ الاحتياطية ومحاضر الفحص، مع الالتزام بسياسات حماية البيانات. افحص ما إذا كان التقرير قد أُعد بالفعل أو لم يصدر أصلًا، وحدد أثر غيابه على موقف الشركة التعاقدي والتنظيمي والقضائي. لا تصف الواقعة بأنها إتلاف متعمد دون دليل.",
      },
      {
        id: "practice-8",
        title: "Workplace Gender Discrimination Complaint",
        note: "تلقت الشركة شكوى من موظفة تفيد باستبعادها من الترقية وتوزيع فرص التدريب بسبب جنسها. اجمع معايير الترقية، وتقييمات الأداء، وإعلانات الوظائف، وسجلات التدريب، ومحاضر المقابلات، وأقوال الأطراف. قارن المعاملة بين الحالات المتشابهة، وافحص ما إذا كانت هناك أسباب مهنية موثقة للقرار. جهّز خطة تحقيق محايدة وتوصيات لتصحيح المخالفات المحتملة، مع مراعاة أحكام المساواة وعدم التمييز في قانون العمل المصري رقم 14 لسنة 2025 والتشريعات ذات الصلة.",
      },
      {
        id: "practice-9",
        title: "Commercial Lease and Business Premises Risk Review",
        note: "شركة تستأجر محلًا تجاريًا وتريد التوسع، لكن عقد الإيجار يتضمن غموضًا في مدة العقد، والنشاط المسموح، والتجديد، وزيادة القيمة الإيجارية، والتنازل للغير. راجع العقد وتاريخ إبرامه وصفة المؤجر والمستأجر ومستندات الملكية أو التفويض والترخيص. ميّز بين العلاقة الإيجارية الجديدة والخاضعة لقواعدها، وأي علاقة قد تدخل ضمن نطاق قوانين الإيجار القديم، ولا تطبق القانون رقم 164 لسنة 2025 تلقائيًا على كل محل أو عقد. جهّز جدولًا بالمخاطر والبنود المطلوب تعديلها.",
      },
      {
        id: "practice-10",
        title: "Commercial Assets Transfer and Business Sale",
        note: "مالك نشاط تجاري يريد بيع المحل بما يشمل المعدات والبضاعة والاسم التجاري وقاعدة العملاء. أنشئ Asset Transfer Checklist تميّز بين العقار أو حق الانتفاع بالمكان، والمعدات، والمخزون، والحقوق الفكرية، والاسم التجاري، والعقود، والعمالة، والتراخيص. تحقق من ملكية كل أصل والرهون والحقوق العينية والقيود التعاقدية، وحدد ما يحتاج موافقة أو إخطارًا أو إجراء نقل مستقلًا. جهّز مسودة هيكل اتفاق بيع أصول يحدد المقابل، والجرد، والتسليم، والضمانات، والمسؤوليات السابقة واللاحقة.",
      },
      {
        id: "practice-11",
        title: "Tax Exposure Before a Corporate Acquisition",
        note: "قبل الاستحواذ على شركة، ظهرت اختلافات بين الإقرارات الضريبية والفواتير الإلكترونية والدفاتر المحاسبية. نسّق مع المحاسب والمستشار الضريبي لمراجعة إقرارات ضريبة الدخل والقيمة المضافة، والموقف من الفحص والربط والمنازعات، والفواتير والإيصالات الإلكترونية، والضرائب العقارية عند انطباقها. جهّز Tax Due Diligence Report يسجل الالتزامات المؤكدة والمحتملة والفترات محل الفحص. لا تحسب الضريبة أو تعتمد الإقرار بدل المختص، بل حوّل النتائج إلى مخاطر تعاقدية وشروط وضمانات وتعويضات.",
      },
      {
        id: "practice-12",
        title: "Corporate Shareholder Dispute and Exit Strategy",
        note: "نشأ خلاف بين شريكين في شركة ذات مسؤولية محدودة حول توزيع الأرباح وسلطة الإدارة وبيع الحصص. راجع عقد التأسيس والنظام الأساسي واتفاق الشركاء إن وجد، ومحاضر الاجتماعات، وحركة الحسابات، والتفويضات، وأي قيود على نقل الحصص. حدّد القرارات التي تحتاج موافقات خاصة، والآليات المتاحة لتسوية النزاع أو خروج أحد الشركاء وفق القانون ومستندات الشركة. أعد مقارنة بين التفاوض، وشراء الحصة، والتعديل الإداري، والمسار القضائي، مع توضيح آثار كل خيار على استمرار النشاط.",
      },
      {
        id: "practice-13",
        title: "Corporate Contract Negotiation and Risk Allocation",
        note: "عميل مؤسسي يريد توقيع عقد توريد طويل الأجل، لكن الطرف الآخر يرفض تحمل مسؤولية التأخير أو عيوب المنتجات. أنشئ Contract Risk Matrix تشمل نطاق العمل، والمواصفات، ومواعيد التسليم، والفحص والقبول، والضمان، والتعويض، وحدود المسؤولية، والقوة القاهرة، والإنهاء، وتسوية النزاعات. جهّز Redline للمسودة يوضح النص الحالي والتعديل المقترح وسبب التعديل والأثر التجاري. لا تجعل الصياغة القانونية تعطل الصفقة دون داعٍ؛ قدّم بدائل تفاوضية متدرجة.",
      },
      {
        id: "practice-14",
        title: "Corporate Compliance Investigation and Evidence Handling",
        note: "وردت شكوى عن قيام موظف بتسريب عروض أسعار ومعلومات موردين إلى منافس. ضع خطة تحقيق تحدد نطاق التفويض والأشخاص المعنيين ومصادر الأدلة وضوابط السرية. راجع اتفاقيات السرية وسياسات استخدام البريد والأجهزة وصلاحيات الوصول وسجلات الأنظمة. نسّق مع تقنية المعلومات والموارد البشرية، واحرص على عدم تجاوز حدود الوصول المشروع أو انتهاك خصوصية الموظفين. أعد تقريرًا يميز بين الوقائع المؤكدة والاستنتاجات والادعاءات، ويقترح إجراءات احترازية متناسبة.",
      },
      {
        id: "practice-15",
        title: "Board Decision and Related-Party Transaction Review",
        note: "مجلس إدارة شركة يدرس شراء خدمة من شركة مرتبطة بأحد أصحاب المصالح. راجع الإفصاحات، وعروض الأسعار البديلة، وتقييم السعر، ومحاضر المجلس، والسلطات المقررة في النظام الأساسي. حدّد متطلبات الموافقة والإفصاح بحسب نوع الشركة واللوائح المنطبقة، وتحقق من قواعد الأطراف المرتبطة إذا كانت الشركة خاضعة لرقابة خاصة أو مدرجة. جهّز مذكرة قرار تعرض المنفعة التجارية والمخاطر والبدائل والضوابط المقترحة.",
      },
      {
        id: "practice-16",
        title: "Corporate Due Diligence on a Potential Business Partner",
        note: "تستعد الشركة للدخول في شراكة استراتيجية مع مورد أو موزع جديد. جهّز قائمة تحقق تشمل السجل التجاري، والملكية والإدارة، والتراخيص، والملاءة المالية، والدعاوى، والجزاءات، والالتزامات الضريبية، والعقود الجوهرية، والسمعة التجارية. صنّف المخاطر إلى قانونية ومالية وتشغيلية وامتثالية، وحدد المستندات الناقصة والأسئلة التي يجب توجيهها للطرف الآخر. قدّم توصية مشروطة بالمعلومات المتاحة، ولا تعتبر غياب المستند دليلًا قاطعًا على عدم وجود الالتزام.",
      },
      {
        id: "practice-17",
        title: "M&A Deal Structure and Closing Conditions",
        note: "تفاوض شركتان على صفقة استحواذ، لكن توجد موافقات تنظيمية وعقود لا تسمح بنقل السيطرة دون موافقة الطرف الآخر. قارن بين شراء الأسهم وشراء الأصول والاندماج من حيث الإجراءات والالتزامات والموافقات والآثار الضريبية التي يراجعها المختص. جهّز Conditions Precedent Checklist تشمل موافقات الشركاء والجهات المختصة والممولين والأطراف المتعاقدة، وتحديث السجلات، وتسليم المستندات، وتسوية الالتزامات المتفق عليها. أنشئ Closing Agenda تحدد المسؤول والموعد والدليل المطلوب لكل شرط.",
      },
      {
        id: "practice-18",
        title: "Commercial Dispute Strategy and Settlement Proposal",
        note: "شركة تواجه مطالبة مالية من مورد بسبب توريد متأخر، بينما تتمسك الشركة بوجود عيوب في البضاعة. راجع العقد وأوامر الشراء ومحاضر الاستلام والفواتير والإخطارات وتقارير الفحص. احسب قيمة المطالبات بالتنسيق مع المالية، وحدد نقاط القوة والضعف والمستندات الناقصة. جهّز خيارات تسوية مثل الاستبدال أو الخصم أو التعويض أو جدول السداد، وقارنها بتكلفة ومدة ومخاطر التقاضي دون ضمان نتيجة مسبقة.",
      },
      {
        id: "practice-19",
        title: "Commercial Property Ownership and Licensing Review",
        note: "شركة تريد شراء شقة لاستخدامها مقرًا إداريًا أو نشاطًا تجاريًا. افحص سند الملكية وتسلسل التصرفات والقيود والحقوق للغير، ووصف الوحدة في المستندات، واستخدام العقار المسموح به، والتراخيص والموافقات المطلوبة. ميّز بين ملكية الوحدة وحق ممارسة النشاط داخلها؛ فشراء العقار لا يعني تلقائيًا جواز كل استخدام تجاري. جهّز Property Legal Review يوضح المستندات التي تم فحصها والموافقات التي لا تزال مطلوبة والمخاطر قبل التوقيع.",
      },
      {
        id: "practice-20",
        title: "Executive Legal Briefing Before a Critical Business Decision",
        note: "الإدارة التنفيذية ستقرر خلال اجتماع واحد هل تستحوذ على منافس أم تستمر في نزاع قضائي حول العلامة التجارية. أعد Executive Legal Brief من صفحتين يوضح الوقائع، والمراكز القانونية الأولية، والالتزامات والمخاطر، والخيارات المتاحة، والتكلفة والمدة التقديريتين بالتنسيق مع الإدارات المختصة، والقرارات المطلوبة من الإدارة. استخدم لغة أعمال واضحة، وافصل بين الحقائق المؤكدة والافتراضات، وحدد ما يتطلب رأيًا نهائيًا من المحامي أو المستشار الضريبي.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Two Companies Claim the Same Trademark",
        note: "المشكلة: شركتان تستخدمان علامات متشابهة وتطالب كل منهما بالأولوية. التشخيص: افحص شهادات التسجيل والفئات وتواريخ الإيداع والأسبقية والاستخدام الفعلي وطبيعة السلع والخدمات. الحل: أنشئ جدول مقارنة للعلامتين وحدد أوجه التشابه والاختلاف ونطاق الحماية والأدلة. اعرض خيارات التفاوض أو الترخيص أو تعديل العلامة أو الإجراءات القانونية، مع مراجعة قواعد الملكية الفكرية المصرية وعدم افتراض أن كل تشابه يشكل تعديًا.",
      },
      {
        id: "troubleshooting-2",
        title: "Acquisition Target Has Hidden Legal Liabilities",
        note: "المشكلة: ظهرت دعاوى أو ديون أو مخالفات بعد الاتفاق المبدئي على الاستحواذ. التشخيص: قارن الإفصاحات بقوائم الدعاوى والعقود والضرائب والعمالة والتراخيص والرهون. الحل: حدّث Due Diligence Report، وصنّف الالتزامات إلى معلومة ومحتملة وغير محسومة، واطلب ضمانات وإفصاحات وتعويضات أو تعديل السعر أو شروط إتمام إضافية. لا تعتبر التعهدات التعاقدية بديلًا عن فحص المستندات.",
      },
      {
        id: "troubleshooting-3",
        title: "Wrong Authority Appoints the Managing Director",
        note: "المشكلة: صدر قرار تعيين مدير شركة دون اتباع جهة الاختصاص أو إجراءاتها. التشخيص: راجع الشكل القانوني وعقد التأسيس والنظام الأساسي وقرارات الشركاء أو مجلس الإدارة وسلطات التفويض. الحل: حدّد القرار الصحيح والجهة المختصة والإجراءات التصحيحية والتسجيل أو الإخطار اللازم، ولا تفترض أن قواعد تعيين المدير واحدة في جميع أنواع الشركات.",
      },
      {
        id: "troubleshooting-4",
        title: "Board Member Failed to Disclose a Conflict of Interest",
        note: "المشكلة: عضو مجلس إدارة شارك في قرار تعاقد مع جهة له مصلحة فيها. التشخيص: افحص العلاقة والمصلحة والإفصاح والمشاركة في التصويت والقواعد القانونية والحوكمية المنطبقة. الحل: وثّق الوقائع، واطلب مراجعة مستقلة للصفقة، وحدد ما إذا كان يلزم إعادة عرضها على الجهة المختصة أو اتخاذ إجراء تصحيحي. لا تصف التصرف بأنه جريمة أو بطلان تلقائي قبل تقييم الوقائع والقواعد.",
      },
      {
        id: "troubleshooting-5",
        title: "Employee Presented a Forged Academic Certificate",
        note: "المشكلة: الشركة تشك في صحة شهادة مؤهل موظف. التشخيص: تحقق من المصدر الأصلي وتاريخ الإصدار والجهة التعليمية وسجل التوظيف ومتطلبات الوظيفة. الحل: اطلب التحقق الرسمي، واحفظ المستندات، وامنح الموظف فرصة للرد، ونسّق مع HR والمحامي لتحديد الإجراء المتناسب وفق قانون العمل رقم 14 لسنة 2025 واللوائح السارية. تجنب الفصل أو الاتهام قبل اكتمال التحقيق.",
      },
      {
        id: "troubleshooting-6",
        title: "Contractor Submitted Suspicious Invoices",
        note: "المشكلة: فواتير المقاول لا تتفق مع الأعمال المنفذة أو المستخلصات. التشخيص: طابق الفواتير مع أوامر الشراء وجداول الكميات ومحاضر الاستلام والتقارير الفنية وسجلات الدفع. الحل: أوقف اعتماد الجزء محل النزاع وفق العقد والإجراءات المسموح بها، واطلب فحصًا مستقلًا، ووثق الفروق وأرسل إخطارًا رسميًا يحفظ حقوق الشركة. افصل بين خطأ الفوترة والإخلال والغش المحتمل.",
      },
      {
        id: "troubleshooting-7",
        title: "Technical Report Has Disappeared During Litigation Preparation",
        note: "المشكلة: تقرير فني جوهري غير موجود في ملف القضية أو التحقيق. التشخيص: راجع سجل المستندات والبريد الإلكتروني والنسخ الاحتياطية ومحاضر الاستلام ومراسلات الاستشاري. الحل: وثّق آخر نسخة معروفة، واطلب نسخة أصلية أو بديلة من مصدرها، واحفظ الأدلة الرقمية، وحدد أثر غياب التقرير على الإثبات. لا تنشئ تقريرًا بديلًا يبدو كأنه النسخة الأصلية ولا تعدّل تاريخ المستند.",
      },
      {
        id: "troubleshooting-8",
        title: "Employee Reports Gender-Based Promotion Discrimination",
        note: "المشكلة: موظفة تدعي استبعادها من الترقية بسبب جنسها. التشخيص: قارن المعايير المعلنة بالتقييمات والقرارات وحالات الترقية المشابهة، وافحص المراسلات وأسباب القرار. الحل: افتح تحقيقًا محايدًا، واحمِ المبلغة من الانتقام، وراجع القرار وسياسات الترقية، واقترح التصحيح والتدريب عند ثبوت الخلل. راعِ قانون العمل المصري رقم 14 لسنة 2025 والتشريعات ذات الصلة.",
      },
      {
        id: "troubleshooting-9",
        title: "Commercial Lease Contains Conflicting Terms",
        note: "المشكلة: عقد محل تجاري يحدد مدة في بند ويشير إلى مدة مختلفة في ملحق أو محضر تسليم. التشخيص: اجمع النسخ الموقعة والملاحق والإيصالات والمراسلات وتاريخ بدء العلاقة وصفات الأطراف. الحل: أعد Contract Interpretation Matrix يوضح كل نص ومصدره وأثر التعارض، واطلب مستندات التعديل أو التجديد، ولا تفترض انطباق أحكام الإيجار القديم أو الجديد قبل تحديد تاريخ العقد وطبيعته ونطاق القانون.",
      },
      {
        id: "troubleshooting-10",
        title: "Commercial Assets Are Not Properly Identified in a Sale",
        note: "المشكلة: عقد البيع يذكر بيع النشاط التجاري دون تحديد المعدات أو المخزون أو الحقوق أو الالتزامات. التشخيص: طابق العقد مع الجرد والفواتير وسندات الملكية والتراخيص وعقود الموردين والعملاء. الحل: أنشئ Asset Schedule تفصيليًا يحدد الأصل وحالته وملكيته وموقعه وما إذا كان خاضعًا لقيد أو حق للغير، وأضف محضر تسليم واضحًا. لا تخلط بين بيع الأصول ونقل ملكية العقار أو التنازل عن الترخيص.",
      },
      {
        id: "troubleshooting-11",
        title: "Tax Records Do Not Match the Financial Statements",
        note: "المشكلة: اختلاف بين الدفاتر والإقرارات الضريبية والفواتير الإلكترونية. التشخيص: حدد الفترة الضريبية ونوع الضريبة وطبيعة الفرق، واطلب تسوية تفصيلية من المحاسب ومراجعة المستندات من المستشار الضريبي. الحل: أنشئ Tax Reconciliation Log يوضح سبب كل فرق والمستند المؤيد والمسؤول عن المعالجة والموعد. لا تقدم إقرارًا معدلًا أو تقر بمبلغ مستحق قبل اعتماد المختص.",
      },
      {
        id: "troubleshooting-12",
        title: "Shareholder Blocks a Critical Corporate Decision",
        note: "المشكلة: شريك يعطل قرارًا ضروريًا بسبب خلاف حول الإدارة أو توزيع الأرباح. التشخيص: راجع نسب الملكية وحقوق التصويت والنصاب وآلية فض التعادل والقرارات المحجوزة في مستندات الشركة. الحل: اعرض مسار تفاوض أو تعديل اتفاق الشركاء أو شراء الحصة أو المسار القضائي عند الضرورة، مع تحديد أثر كل مسار على استمرارية الشركة وعدم اختراع صلاحية تصويت غير موجودة.",
      },
      {
        id: "troubleshooting-13",
        title: "Contract Does Not Define Acceptance of Delivered Goods",
        note: "المشكلة: المورد يعتبر البضاعة مقبولة بمجرد التسليم بينما الشركة ترى أنها غير مطابقة. التشخيص: راجع شروط الفحص والقبول والرفض والضمان والمواصفات والمواعيد والإخطارات. الحل: حدد ما إذا كان التسليم المادي يساوي القبول التعاقدي وفق النص، ووثّق العيوب في محضر فحص، وأرسل إخطارًا ضمن المدد والإجراءات المقررة. اقترح تعديل العقود القادمة لتحديد فترات الفحص وآلية الاعتراض.",
      },
      {
        id: "troubleshooting-14",
        title: "Employee Leaked Confidential Commercial Information",
        note: "المشكلة: تسربت عروض أسعار أو بيانات عملاء إلى منافس. التشخيص: راجع صلاحيات الوصول واتفاقيات السرية وسجلات الأنظمة والمراسلات وسياسات الأجهزة، بالتنسيق مع تقنية المعلومات. الحل: احفظ الأدلة الرقمية وفق إجراءات سليمة، وقلل الوصول عند وجود مبرر مشروع، وافتح تحقيقًا موثقًا، وقيّم الأضرار والالتزامات التعاقدية وحماية البيانات. لا تدخل إلى حسابات أو أجهزة خارج الصلاحيات القانونية.",
      },
      {
        id: "troubleshooting-15",
        title: "Related-Party Transaction Was Approved Without Proper Review",
        note: "المشكلة: أُبرم عقد مع طرف مرتبط دون الإفصاح أو الموافقات المطلوبة. التشخيص: تحقق من طبيعة العلاقة ونوع الشركة والقواعد المنظمة للصفقة ومحاضر القرار. الحل: اعرض الواقعة على المستشار المختص والجهة الحاكمة للشركة، وحدد ما إذا كان يلزم الإفصاح أو إعادة التقييم أو التصحيح أو التحقيق. لا تفترض أن جميع الشركات المصرية تخضع لقواعد واحدة للأطراف المرتبطة.",
      },
      {
        id: "troubleshooting-16",
        title: "Business Partner Has an Unverified Corporate Status",
        note: "المشكلة: المورد أو الشريك يقدم مستندات قديمة أو متعارضة عن وجوده القانوني وسلطة ممثله. التشخيص: تحقق من السجل التجاري ومستندات التأسيس والتعديلات والتفويضات والتراخيص عبر الجهات الرسمية. الحل: اطلب مستندات حديثة، وتحقق من صلاحية التوقيع، واجعل التحقق شرطًا سابقًا للتعاقد أو الدفع عندما يكون ذلك مناسبًا. لا تعتمد على بطاقة عمل أو بريد إلكتروني لإثبات سلطة التمثيل.",
      },
      {
        id: "troubleshooting-17",
        title: "M&A Closing Is Delayed by Missing Approvals",
        note: "المشكلة: الصفقة جاهزة تجاريًا لكن موافقة أو إخطارًا أو تنازلًا تعاقديًا ما زال معلقًا. التشخيص: راجع شروط إتمام الصفقة والعقود الجوهرية والتمويل واللوائح التنظيمية. الحل: أنشئ Closing Tracker يوضح كل موافقة والجهة المسؤولة والموعد والمستند المطلوب وأثر عدم الحصول عليها. لا تعتبر توقيع اتفاق الاستحواذ دليلًا على اكتمال نقل الملكية أو السيطرة.",
      },
      {
        id: "troubleshooting-18",
        title: "Settlement Proposal Conflicts with the Company's Evidence",
        note: "المشكلة: الإدارة تريد عرض تسوية سريعًا بينما الأدلة تشير إلى وجود مطالبات متبادلة. التشخيص: أنشئ Claim Matrix يربط كل مطالبة بالعقد والمستند والقيمة والدفوع المحتملة. الحل: اعرض سيناريوهات تسوية مختلفة، مع توضيح التنازلات والمخاطر وشروط السداد والإبراء، واطلب مراجعة المحامي قبل إرسال عرض ملزم. ميّز بين عرض تفاوضي غير نهائي واتفاق تسوية مكتمل.",
      },
      {
        id: "troubleshooting-19",
        title: "Commercial Property Use Does Not Match the Intended Activity",
        note: "المشكلة: الشركة اشترت وحدة على أنها تصلح لنشاط تجاري ثم ظهر أن الاستخدام أو الترخيص لا يسمح بالنشاط المطلوب. التشخيص: افحص سند الملكية ووصف الوحدة واشتراطات البناء والتخصيص والتراخيص وموافقات الجهات المختصة. الحل: أوقف الاعتماد على الوصف التسويقي، واطلب إفادات رسمية بشأن الاستخدام، وقيّم إمكانية تغيير النشاط أو الترخيص قبل استكمال الصفقة. افصل بين ملكية العقار وجواز تشغيل النشاط داخله.",
      },
      {
        id: "troubleshooting-20",
        title: "Legal Team Gives Management a Long Memo Without a Decision",
        note: "المشكلة: الإدارة تلقت مذكرة قانونية طويلة لكنها لا تعرف القرار المطلوب. التشخيص: افحص ما إذا كانت المذكرة تفصل بين الوقائع والقانون والمخاطر والبدائل. الحل: أعد صياغتها في Executive Summary يوضح السؤال والنتيجة الأولية والخيارات والتكلفة والمخاطر والقرار المطلوب والجهة صاحبة الصلاحية. لا تختزل درجة عدم اليقين أو تعرض الرأي الأولي باعتباره ضمانًا للنتيجة.",
      },
      {
        id: "troubleshooting-21",
        title: "Company's Legal Documents Have Different Versions",
        note: "المشكلة: توجد نسخ متعارضة من عقد التأسيس أو اتفاق الشركاء أو عقد رئيسي. التشخيص: راجع التوقيعات والتواريخ والملاحق وسجل التعديلات وبيانات الإيداع أو التسجيل عند اللزوم. الحل: أنشئ Document Version Register يحدد النسخة المعتمدة ومصدرها وتاريخها والتعديلات اللاحقة، وحدد النسخ غير المعتمدة بوضوح. لا تعتمد على اسم الملف أو تاريخ آخر تعديل وحده.",
      },
      {
        id: "troubleshooting-22",
        title: "Corporate Deadline Was Missed",
        note: "المشكلة: الشركة لم تقدم إخطارًا أو مستندًا أو ردًا في الموعد المحدد. التشخيص: تحقق من مصدر الموعد وتاريخ بدء احتسابه والعطلات والإخطارات والاستثناءات القانونية. الحل: أبلغ المسؤول والمحامي فورًا، وحدد ما إذا كان هناك طريق لتدارك الإجراء أو طلب امتداد أو تقديم تظلم وفق القواعد المطبقة. لا تفترض أن كل المواعيد قابلة للمد أو أن التأخير له أثر واحد.",
      },
      {
        id: "troubleshooting-23",
        title: "Legal and Finance Teams Disagree on the Amount of a Claim",
        note: "المشكلة: القانونيون يقدرون المطالبة بمبلغ مختلف عن المالية. التشخيص: افصل أصل الدين عن الفوائد والتعويضات والضرائب والخصومات والمبالغ المتنازع عليها. الحل: أنشئ Claim Calculation Sheet مشتركًا يحدد مصدر كل رقم وافتراضه وتاريخه، واطلب اعتماد المحاسب للمكونات المالية ورأي المحامي في الأساس القانوني. لا تدمج التقدير المالي مع الحكم القانوني في رقم واحد دون شرح.",
      },
      {
        id: "troubleshooting-24",
        title:
          "Potential Conflict Between Commercial Negotiation and Litigation Strategy",
        note: "المشكلة: فريق المبيعات وعد العميل بتنازل قد يضر بموقف الشركة في نزاع قائم. التشخيص: راجع المراسلات والعروض والتفويضات والاتفاقات السابقة، وحدد ما إذا كان هناك التزام صدر بالفعل أو مجرد تفاوض. الحل: وحّد الرسائل من خلال مسؤول مخول، ونسّق مع المحامي وفريق الأعمال، وحدد حدود التسوية والتنازلات الممكنة قبل استكمال التفاوض. لا تنكر التزامًا قد يكون نشأ بالفعل دون فحص.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Risk Analyst
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Reviewing Corporate Records and Legal Documents",
          url: "https://www.gafi.gov.eg/English/StartaBusiness/Laws-and-Regulations/Documents/CorporateLaw.pdf",
          note: "يبدأ اليوم بمراجعة ملفات الشركات التي يتعامل معها المكتب أو الإدارة القانونية. يراجع السجل التجاري وعقد التأسيس والنظام الأساسي والتعديلات ومحاضر الجمعيات وقرارات مجلس الإدارة والتفويضات. ينشئ Corporate Document Register يوضح اسم المستند ورقمه وتاريخه وحالته والنسخة المعتمدة ومكان حفظه، ويرفع أي نقص إلى المسؤول القانوني.",
        },
        {
          id: "junior-day-2",
          title: "Preparing a Trademark Dispute File",
          url: "https://www.wipo.int/wipolex/en/legislation/details/22066",
          note: "يجمع مستندات نزاع بين شركتين حول علامة تجارية، ويصنف شهادات التسجيل والمنتجات والإعلانات والفواتير والمراسلات. يعد جدولًا يقارن العلامتين والفئات وتواريخ التسجيل والاستخدام، ويحدد الأدلة الناقصة. لا يصدر حكمًا قانونيًا نهائيًا بشأن التعدي، بل يجهز الملف للمراجعة من Legal Specialist أو المحامي المسؤول.",
        },
        {
          id: "junior-day-3",
          title: "Supporting an Acquisition Due Diligence",
          url: "https://www.oecd.org/en/publications/oecd-guidelines-for-multinational-enterprises-on-responsible-business-conduct_81f92357-en.html",
          note: "يشارك في تجهيز غرفة بيانات لصفقة استحواذ. يطلب المستندات المحددة في قائمة الفحص، ويتابع العقود والتراخيص والضرائب والعمالة والدعاوى والملكية الفكرية. يحدّث Due Diligence Tracker بحالة كل مستند، ويسجل التناقضات والأسئلة المفتوحة، دون اعتبار عدم وجود المستند دليلًا على عدم وجود الالتزام.",
        },
        {
          id: "junior-day-4",
          title: "Reviewing a Commercial Contract",
          url: "https://uncitral.un.org/en/texts",
          note: "يراجع مسودة عقد توريد أو خدمات وفق Checklist معتمدة. يتأكد من اكتمال بيانات الأطراف والصفة والتوقيع والنطاق والمقابل والمدة والتسليم والضمان والإنهاء وتسوية النزاعات. يضع تعليقات على البنود الغامضة ويقارن النسخة الجديدة بالقديمة، ثم يرفع التعديلات الجوهرية للمراجع المسؤول.",
        },
        {
          id: "junior-day-5",
          title: "Investigating Employment Documentation",
          url: "https://mof.gov.eg/ar/legislation/legislation-685d7737f83cdb000833356e",
          note: "يساعد في مراجعة ملف موظف توجد شكوك حول مؤهله أو بيانات تعيينه. يجمع المستندات وسجلات التحقق والمراسلات، ويعد Timeline للوقائع، ويحافظ على السرية. ينسق مع HR بشأن طلب التحقق من الجهة التعليمية، ولا يتواصل مع الموظف أو يوصي بإجراء تأديبي من تلقاء نفسه إلا بتفويض.",
        },
        {
          id: "junior-day-6",
          title: "Contractor Dispute Evidence Collection",
          url: "https://uncitral.un.org/en/texts",
          note: "يجمع عقد المقاولة والمستخلصات والفواتير ومحاضر الاستلام وتقارير المهندس الاستشاري في ملف واحد. يطابق كل مطالبة بالمستند المؤيد لها، ويعد جدولًا بالفروق بين الأعمال المنفذة والمبالغ المطلوبة، ويرفع النواقص الفنية إلى المسؤول المختص.",
        },
        {
          id: "junior-day-7",
          title: "Maintaining a Corporate Litigation Calendar",
          url: "https://www.cc.gov.eg/",
          note: "يحدّث جدول القضايا والمنازعات بناءً على الإخطارات والمستندات الواردة من المحامين والجهات القضائية. يسجل رقم الملف والجهة والموضوع والمسؤول والمواعيد والمستندات المطلوبة. يتحقق من المواعيد مع المحامي المسؤول ولا يعتمد على تقدير شخصي في احتساب ميعاد إجرائي.",
        },
        {
          id: "junior-day-8",
          title: "Preparing Board Meeting Documentation",
          url: "https://www.gafi.gov.eg/English/StartaBusiness/Laws-and-Regulations/Documents/CorporateLaw.pdf",
          note: "يجهز مسودة جدول أعمال اجتماع مجلس إدارة أو اجتماع شركاء، ويجمع المستندات الداعمة لكل قرار. يتأكد من وجود النسخة الصحيحة من التقارير والعقود، ويراجع أسماء الحاضرين وصفاتهم والتفويضات. يترك صياغة القرارات واعتمادها النهائية للمسؤول صاحب الصلاحية.",
        },
        {
          id: "junior-day-9",
          title: "Commercial Lease File Review",
          url: "https://alamiria.com/Sec/TashTxt?id=WAxK4jFHfTk%3D",
          note: "يراجع عقد إيجار مقر أو محل تجاري وملاحقه وإيصالات السداد ومحاضر التسليم. يسجل تاريخ العقد والمدة والنشاط والقيمة الإيجارية والتأمين وشروط التجديد والتنازل والإنهاء. يرفع أي غموض في تصنيف العلاقة أو نطاق تطبيق تشريعات الإيجار للمختص قبل إبداء أي استنتاج.",
        },
        {
          id: "junior-day-10",
          title: "Commercial Assets Inventory Verification",
          url: "https://www.gafi.gov.eg/English/StartaBusiness/Laws-and-Regulations/Documents/CorporateLaw.pdf",
          note: "يساعد في مراجعة جرد معدات ومخزون وحقوق مرتبطة ببيع نشاط تجاري. يطابق الأصول مع الفواتير وسندات الملكية وقوائم الجرد، ويسجل الحالة والموقع والقيود والملاحظات. يميز بين الأصل المملوك للشركة والأصل المؤجر أو المرهون أو المملوك للغير.",
        },
        {
          id: "junior-day-11",
          title: "Tax and Compliance Document Coordination",
          url: "https://eta.gov.eg/",
          note: "ينسق مع المالية والمستشار الضريبي لتجميع الإقرارات والفواتير الإلكترونية والإخطارات الضريبية والمراسلات. يضع المستندات في مجلدات حسب الفترة ونوع الضريبة، ويعد قائمة بالنواقص والتعارضات دون احتساب الالتزام الضريبي أو اعتماد موقف الشركة بنفسه.",
        },
        {
          id: "junior-day-12",
          title: "Preparing an Internal Investigation Timeline",
          url: "https://www.acfe.com/",
          note: "يساعد في إعداد خط زمني لشكوى تتعلق بتسريب معلومات أو تعارض مصالح. يجمع الوقائع المثبتة وتواريخها ومصادرها، ويفصل بين المستند الأصلي والملخص والرواية الشفهية. يلتزم بحدود التفويض وسياسات حفظ الأدلة، ويعرض النتائج الأولية على المسؤول.",
        },
        {
          id: "junior-day-13",
          title: "Researching Applicable Egyptian Legislation",
          url: "https://elpai.idsc.gov.eg/",
          note: "يتلقى سؤالًا عن بند في عقد أو إجراء متعلق بالشركات أو العمل أو الإيجار. يبحث في النص التشريعي الرسمي وتعديلاته واللائحة التنفيذية والقرارات ذات الصلة، ويسجل رقم القانون والمادة وتاريخ النفاذ ونطاق التطبيق. لا يعتمد على منشور على وسائل التواصل أو مقتطف غير موثق باعتباره مصدرًا نهائيًا.",
        },
        {
          id: "junior-day-14",
          title: "End-of-Day Legal Status Report",
          url: "https://www.acc.com/",
          note: "ينهي اليوم بتحديث سجل الملفات: ما تم إنجازه، وما ينتظر مستندًا، وما يحتاج قرارًا، وما له موعد قريب. يرسل تقريرًا مختصرًا للمسؤول يوضح حالة كل ملف والخطوة التالية والجهة المسؤولة، مع عدم إرسال مستندات سرية إلى أشخاص غير مخولين.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Leading a High-Stakes Trademark Dispute",
          url: "https://www.wipo.int/wipolex/en/legislation/details/22066",
          note: "يبدأ اليوم باجتماع مع الإدارة التنفيذية حول نزاع علامة تجارية بين شركتين. يراجع التسجيلات والأدلة والسوق والفئات المتنازع عليها، ويحدد نطاق الحقوق والمخاطر التجارية والقانونية. يضع مسارات تفاوض وتقاضٍ وترخيص أو تعديل العلامة، ويشرح للإدارة تكلفة كل مسار وأثره على العلامة والعملاء.",
        },
        {
          id: "senior-day-2",
          title: "Evaluating an Acquisition Instead of Prolonged Litigation",
          url: "https://www.oecd.org/en/publications/oecd-guidelines-for-multinational-enterprises-on-responsible-business-conduct_81f92357-en.html",
          note: "يدرس اقتراح الاستحواذ على الشركة المنافسة لإنهاء نزاع تجاري. يقارن شراء الأسهم بشراء الأصول، ويقود مراجعة Due Diligence تشمل الدعاوى والضرائب والعمالة والعقود والملكية الفكرية والتراخيص. يحدد شروط إتمام الصفقة والضمانات والتعويضات ومخاطر انتقال الالتزامات، ويعرض على الإدارة توصية مشروطة بنتائج الفحص.",
        },
        {
          id: "senior-day-3",
          title: "Corporate Rescue and Management Restructuring",
          url: "https://uncitral.un.org/en/texts/insolvency",
          note: "يجتمع مع المساهمين ومجلس الإدارة في شركة متعثرة لتقييم تغيير الإدارة وإعادة هيكلة العمليات. يراجع سلطات الجهات المختصة وقرارات الشركة والتزاماتها تجاه الموردين والممولين والعمال. يحدد الإجراءات القانونية لتغيير المديرين والتفويضات والتوقيعات والتسجيلات، ويضع خطة تحفظ استمرارية التشغيل وأصول الشركة.",
        },
        {
          id: "senior-day-4",
          title: "Resolving a Corporate Governance Failure",
          url: "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0413",
          note: "يتعامل مع واقعة تعاقد مع طرف مرتبط دون إفصاح كافٍ. يحدد قواعد الحوكمة والقانون المطبقة على الشركة بحسب شكلها ونشاطها، ويقود مراجعة مستقلة للصفقة، ويقيّم أثر القرار على الشركة والمساهمين. يوصي بإجراءات تصحيحية ويحدد ما إذا كانت هناك حاجة لتحقيق أو إفصاح أو مراجعة قرار سابق.",
        },
        {
          id: "senior-day-5",
          title: "Managing a Sensitive Employee Fraud Investigation",
          url: "https://mof.gov.eg/ar/legislation/legislation-685d7737f83cdb000833356e",
          note: "يشرف على تحقيق داخلي بشأن مؤهل وظيفي مزور أو بيانات تعيين غير صحيحة. يحدد نطاق التحقيق ومسؤوليات HR وLegal وتقنية المعلومات، ويتأكد من سلامة جمع الأدلة وحق الموظف في الرد. يقيّم أثر الواقعة على الثقة والعلاقة التعاقدية والإجراءات الممكنة في ضوء قانون العمل المصري رقم 14 لسنة 2025، ويعرض التوصيات على صاحب الصلاحية.",
        },
        {
          id: "senior-day-6",
          title: "Handling Contractor Fraud and Project Liability",
          url: "https://uncitral.un.org/en/texts",
          note: "يقود تقييم نزاع مع مقاول بسبب فواتير مشكوك فيها أو أعمال غير مطابقة. يربط التحليل القانوني بالتقرير الفني والمستخلصات والمدفوعات، ويحدد حقوق الشركة في الفحص والرفض والخصم والتعويض والإنهاء بحسب العقد. ينسق مع الاستشاري والمالية والمحامي لتحديد استراتيجية تحفظ الأدلة وتقلل الخسائر.",
        },
        {
          id: "senior-day-7",
          title: "Reconstructing Missing Evidence in a Corporate Case",
          url: "https://www.acfe.com/",
          note: "يشرف على معالجة اختفاء تقرير فني أو مستند جوهري في نزاع قائم. يحدد آخر نسخة موثوقة ومصدرها وسجل تداولها، ويكلف الفرق المختصة بفحص البريد والنسخ الاحتياطية وسجلات الأنظمة. يقيّم أثر غياب المستند على الإثبات ويمنع إعادة إنشاء مستند بصورة توحي بأنه الأصل، ثم يضع خطة بدائل إثبات مشروعة.",
        },
        {
          id: "senior-day-8",
          title: "Investigating Workplace Discrimination Claims",
          url: "https://eta.gov.eg/sites/default/files/2026-03/law.no_.14.of_.2025.pdf",
          note: "يقود تحقيقًا في شكوى تمييز وظيفي مرتبطة بالترقية أو الأجر أو فرص التدريب. يضع معايير مقارنة موضوعية، ويحمي سرية الأطراف، ويضمن عدم الانتقام من مقدم الشكوى. يراجع النتائج في ضوء قانون العمل المصري رقم 14 لسنة 2025 والسياسات الداخلية، ويقدم توصيات علاجية ورقابية للإدارة.",
        },
        {
          id: "senior-day-9",
          title: "Negotiating a Complex Commercial Transaction",
          url: "https://uncitral.un.org/en/texts",
          note: "يجتمع مع الإدارة والمبيعات والمالية لمراجعة عقد استراتيجي أو صفقة توريد كبيرة. يحدد البنود التي تمثل مخاطر غير مقبولة، مثل المسؤولية والضمان والإنهاء والتعويض والسرية والملكية الفكرية. يضع بدائل تفاوضية تحفظ المصلحة التجارية، ويوضح للفريق ما يمكن التنازل عنه وما يحتاج موافقة الإدارة.",
        },
        {
          id: "senior-day-10",
          title: "Resolving a Shareholder Deadlock",
          url: "https://www.gafi.gov.eg/English/StartaBusiness/Laws-and-Regulations/Documents/CorporateLaw.pdf",
          note: "يعالج خلافًا بين شركاء يعطل القرارات التشغيلية والاستراتيجية. يراجع عقد الشركة واتفاق الشركاء وحقوق التصويت والنصاب وآليات الخروج وفض التعادل. يحدد الخيارات القانونية والتجارية، ويقود جلسة تفاوض أو يجهز مسار شراء حصة أو إعادة هيكلة أو تقاضٍ، مع تقييم أثر كل خيار على قيمة الشركة واستمرارها.",
        },
        {
          id: "senior-day-11",
          title: "Commercial Property and Lease Portfolio Risk Review",
          url: "https://alamiria.com/Sec/TashTxt?id=WAxK4jFHfTk%3D",
          note: "يراجع محفظة عقارات ومقار ومحلات الشركة. يصنف العقود بحسب تاريخها وطبيعتها ونشاط المكان والجهة المالكة والتراخيص، ويفحص الالتزامات الإيجارية وشروط التجديد والتنازل. يحدد العقود التي تتطلب مراجعة متخصصة في ضوء قوانين الإيجار القديمة والجديدة والقانون رقم 164 لسنة 2025 في نطاقه المحدد، دون تعميم أحكامه.",
        },
        {
          id: "senior-day-12",
          title: "Structuring a Business Assets Sale",
          url: "https://www.gafi.gov.eg/English/StartaBusiness/Laws-and-Regulations/Documents/CorporateLaw.pdf",
          note: "يشرف على بيع نشاط أو مجموعة أصول تجارية. يحدد بدقة الأصول المنقولة وغير المنقولة والحقوق الفكرية والعقود والعمالة والمخزون والالتزامات، ويتأكد من ملكية البائع وقدرته على التصرف. ينسق مع المالية والضرائب والمحاسب لتحديد الآثار المالية، ويقود صياغة اتفاق نقل الأصول ومحاضر التسليم والضمانات.",
        },
        {
          id: "senior-day-13",
          title: "Tax Exposure and Regulatory Risk Before Closing",
          url: "https://eta.gov.eg/",
          note: "يعقد اجتماعًا مع المالية والمستشار الضريبي قبل إتمام صفقة استحواذ. يراجع نتائج الفحص الضريبي والفواتير والإقرارات والمنازعات والتراخيص والموافقات التنظيمية. يحدد المخاطر التي تستلزم تعديل السعر أو ضمانًا أو تعويضًا أو شرطًا سابقًا للإتمام، ويتأكد من أن الرأي الضريبي يصدر من المختص.",
        },
        {
          id: "senior-day-14",
          title: "Building a Corporate Litigation and Settlement Strategy",
          url: "https://uncitral.un.org/en/texts/arbitration",
          note: "يراجع مجموعة نزاعات تجارية قائمة ويحدد الأولويات وفق قيمة المطالبات وقوة الأدلة وأثرها على التشغيل والسمعة. يقارن التسوية بالتقاضي، ويضع حدود التفويض التفاوضي، ويحدد المستندات والخبرات الفنية المطلوبة. ينسق مع المحامي صاحب التمثيل القضائي ويعرض على الإدارة خيارات واضحة بدل الاكتفاء بسرد الموقف القانوني.",
        },
        {
          id: "senior-day-15",
          title: "Legal Risk Committee and Executive Decision Support",
          url: "https://www.acc.com/",
          note: "يعرض على الإدارة التنفيذية أو لجنة المخاطر أهم الملفات القانونية المفتوحة. يقدم Legal Risk Dashboard يتضمن مستوى المخاطر واحتمالها وأثرها والمالك الداخلي والإجراء التصحيحي والموعد. يوضح القرارات التي تحتاج مجلس الإدارة أو الشركاء أو جهة تنظيمية، ويحوّل المعلومات القانونية إلى أولويات تشغيلية وتجارية قابلة للمتابعة.",
        },
        {
          id: "senior-day-16",
          title: "Managing External Counsel and Specialist Advisors",
          url: "https://www.acc.com/",
          note: "يدير العلاقة مع مكتب المحاماة والمستشار الضريبي والخبير الفني. يكتب نطاق التكليف والأسئلة المطلوبة والمستندات المتاحة والمواعيد، ويراجع جودة المخرجات واتساقها مع أهداف الشركة. يضمن عدم تضارب التعليمات، ويتابع التكلفة والجدول الزمني، مع ترك الأعمال التي تتطلب ترخيصًا أو تمثيلًا مهنيًا للمتخصص المخول.",
        },
        {
          id: "senior-day-17",
          title: "Updating Corporate Legal Policies and Controls",
          url: "https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0413",
          note: "يراجع سياسات التعاقد وتعارض المصالح والسرية وحفظ المستندات والتحقيقات الداخلية. يقارنها بالقوانين واللوائح السارية وبالمخاطر التي ظهرت في الملفات السابقة. يحدد الثغرات، ويقترح إجراءات اعتماد وتوثيق وتدريب ومسارات تصعيد، ثم يضع مؤشرات لقياس الالتزام بدل الاكتفاء بإصدار سياسة مكتوبة.",
        },
        {
          id: "senior-day-18",
          title: "Preparing the Final Executive Recommendation",
          url: "https://www.acc.com/",
          note: "يختتم اليوم بإعداد مذكرة قرار للإدارة في ملف عالي الأثر، مثل الاستحواذ على منافس أو تسوية نزاع علامة تجارية أو تغيير إدارة شركة متعثرة. يعرض الوقائع المؤكدة والافتراضات والنصوص المنطبقة والخيارات والمخاطر والتكلفة والقرار المطلوب والجهة صاحبة الاختصاص. يوضح ما يحتاج رأيًا نهائيًا من المحامي أو اعتمادًا من المستشار الضريبي، ويحدد خطة تنفيذ القرار ومتابعة نتائجه.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Risk Research",
          description:
            "استخدام AI لجمع المعلومات وفهم مصادر المخاطر والمعايير واللوائح، مع التحقق من المصادر قبل اعتماد أي استنتاج.",
          days: [
            {
              id: "risk-analyst-research-01",
              title: "Risk Management Framework Research",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يستخدم AI لفهم مبادئ ISO 31000 ومراحل Risk Management Framework، ويطلب منه مقارنة طرق تحديد المخاطر وتقييمها ومعالجتها. الناتج Risk Framework Summary يوضح المنهجية التي ستستخدمها الشركة، مع مراجعة النصوص الأصلية للمعيار وعدم الاعتماد على ملخص AI وحده.",
            },
            {
              id: "risk-analyst-research-02",
              title: "COSO ERM Framework Research",
              url: "https://www.coso.org/",
              note: "يبحث عن كيفية ربط المخاطر بالاستراتيجية والأداء والحوكمة باستخدام COSO ERM. يستخدم AI لاستخراج العلاقة بين Business Objectives وRisk Appetite وRisk Response وPerformance، ثم يجهز ملخصًا يوضح كيف يمكن تطبيق الإطار داخل الشركة.",
            },
            {
              id: "risk-analyst-research-03",
              title: "Industry and Market Risk Intelligence",
              url: "https://www.weforum.org/publications/",
              note: "يطلب من AI تجميع المخاطر الاقتصادية والتكنولوجية والتنظيمية والتنافسية التي تؤثر على قطاع الشركة. يقارن الأخبار والتقارير واتجاهات السوق، ويفصل بين المخاطر المؤكدة والسيناريوهات المحتملة، ثم ينشئ Emerging Risk Watchlist بمصادر وتواريخ.",
            },
            {
              id: "risk-analyst-research-04",
              title: "Regulatory and Compliance Risk Research",
              url: "https://www.gafi.gov.eg/",
              note: "يستخدم AI لتحديد التشريعات والقرارات والالتزامات التنظيمية التي قد تؤثر على نشاط الشركة في مصر. يطلب منه إعداد Regulatory Obligations Map تشمل الجهة المنظمة والالتزام والجهة الداخلية المسؤولة ودورية المتابعة، ثم يتحقق من النصوص الرسمية وتاريخ النفاذ ونطاق التطبيق.",
            },
            {
              id: "risk-analyst-research-05",
              title: "Third-Party and Vendor Risk Research",
              url: "https://www.iso.org/standard/65694.html",
              note: "يبحث في مخاطر الموردين ومقدمي الخدمات والأطراف الخارجية، خصوصًا الاعتماد على مورد واحد، وضعف حماية البيانات، والتوقف التشغيلي، والمخاطر المالية والتعاقدية. يستخدم AI لبناء Third-Party Risk Assessment Checklist تناسب طبيعة المورد والخدمة.",
            },
            {
              id: "risk-analyst-research-06",
              title: "Business Continuity and Operational Resilience Research",
              url: "https://www.iso.org/standard/75106.html",
              note: "يدرس باستخدام AI مفاهيم Business Continuity وBusiness Impact Analysis وRecovery Time Objective وRecovery Point Objective. يجهز ملخصًا يوضح كيف تقيس الشركة أثر توقف العمليات وما الأنظمة والفرق والموردون الذين يجب إعادتهم للعمل أولًا.",
            },
            {
              id: "risk-analyst-research-07",
              title: "Cybersecurity and Technology Risk Research",
              url: "https://www.nist.gov/cyberframework",
              note: "يستخدم AI لفهم مخاطر اختراق الأنظمة وفقدان البيانات وتعطل الخدمات والصلاحيات غير المناسبة والاعتماد على الأنظمة الخارجية. يربط المخاطر بإطار NIST Cybersecurity Framework ويجهز قائمة أسئلة لفريق IT وSecurity بدل افتراض أن محلل المخاطر يستطيع إثبات الحالة التقنية بنفسه.",
            },
            {
              id: "risk-analyst-research-08",
              title: "Fraud and Internal Control Risk Research",
              url: "https://www.acfe.com/",
              note: "يبحث في أنماط الاحتيال وتعارض المصالح وضعف الفصل بين المهام وتجاوز صلاحيات الاعتماد. يستخدم AI لإعداد Fraud Risk Indicators وControl Checklist تساعده في تحديد المناطق التي تحتاج فحصًا إضافيًا، دون اتهام موظف أو اعتبار مؤشر غير طبيعي دليلًا على الاحتيال.",
            },
            {
              id: "risk-analyst-research-09",
              title: "Risk Appetite and KRI Benchmarking",
              url: "https://www.coso.org/",
              note: "يستخدم AI لدراسة طرق تحديد Risk Appetite وRisk Tolerance وKey Risk Indicators. يجهز مقترحات لمؤشرات قابلة للقياس وحدود تنبيه وتصعيد، ويربط كل مؤشر بهدف العمل ومصدر البيانات والمالك المسؤول، ثم يعرض الحدود المقترحة على الإدارة للاعتماد.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Risk Analysis",
          description:
            "استخدام AI لتحليل بيانات المخاطر والعمليات والأحداث والضوابط، واكتشاف الأنماط والانحرافات التي تحتاج إلى مراجعة بشرية.",
          days: [
            {
              id: "risk-analyst-analysis-01",
              title: "Risk Register Analysis",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يرفع Risk Register إلى أداة AI مصرح لها باستخدام البيانات، ويطلب تحليل المخاطر المكررة والحقول الناقصة والمخاطر غير المرتبطة بأهداف واضحة. يراجع Risk Description وCause وImpact وOwner وTreatment وDue Date، ثم ينتج Data Quality Review وRisk Register Improvement List.",
            },
            {
              id: "risk-analyst-analysis-02",
              title: "Inherent and Residual Risk Assessment",
              url: "https://www.coso.org/",
              note: "يستخدم AI لمراجعة تقييمات Likelihood وImpact قبل الضوابط وبعدها. يقارن Inherent Risk وResidual Risk ويكشف الحالات التي لا تتناسب فيها درجة المخاطر المتبقية مع قوة الضوابط المسجلة. لا يسمح للأداة بتغيير درجات المخاطر المعتمدة دون مراجعة Risk Owner.",
            },
            {
              id: "risk-analyst-analysis-03",
              title: "Risk Correlation and Concentration Analysis",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يحلل العلاقة بين المخاطر بدل التعامل مع كل Risk منفردًا. مثلًا: تعطل مورد أساسي قد يؤدي إلى تأخر التسليم وانخفاض الإيرادات وفقدان العملاء. يستخدم AI لاكتشاف Risk Dependencies وConcentration Points ويجهز Risk Correlation Map توضح المخاطر التي قد تتفاقم معًا.",
            },
            {
              id: "risk-analyst-analysis-04",
              title: "Incident and Loss Event Analysis",
              url: "https://www.acfe.com/",
              note: "يدخل بيانات الحوادث والخسائر التشغيلية بعد إزالة البيانات الحساسة أو استخدام بيئة معتمدة. يطلب تحليل تكرار الحوادث وقيم الخسائر والأقسام المتأثرة والوقت اللازم للحل. الناتج Incident Trend Analysis يوضح الأنماط المتكررة ومناطق التعرض الأعلى.",
            },
            {
              id: "risk-analyst-analysis-05",
              title: "Root Cause Analysis",
              url: "https://www.isixsigma.com/",
              note: "يستخدم AI لتنظيم الوقائع وتطبيق 5 Whys وFishbone Analysis على حادثة مثل تأخر الطلبات أو أخطاء الفواتير أو توقف النظام. يطلب فصل السبب الجذري عن الأعراض والعوامل المساهمة، ثم يراجع الفرضيات مع أصحاب العملية قبل اعتماد Root Cause.",
            },
            {
              id: "risk-analyst-analysis-06",
              title: "Control Effectiveness Analysis",
              url: "https://www.theiia.org/",
              note: "يحلل الضوابط المسجلة لكل خطر، ويقارن Control Design وControl Operation وEvidence of Execution. يستخدم AI لتحديد الضوابط التي تبدو موجودة على الورق لكنها لا تمنع الخطر فعليًا، وينشئ Control Gap Report يوضح الدليل المطلوب والاختبار المقترح.",
            },
            {
              id: "risk-analyst-analysis-07",
              title: "Key Risk Indicator Trend Analysis",
              url: "https://www.nist.gov/cyberframework",
              note: "يحلل بيانات KRIs عبر الفترات ويكتشف الاتجاهات والتغيرات غير المعتادة واقتراب المؤشرات من حدود التصعيد. مثلًا ارتفاع شكاوى العملاء أو نسبة المعاملات الفاشلة أو عدد الحوادث الأمنية. يجهز KRI Trend Report مع تفسير محتمل يحتاج تأكيدًا من مالك البيانات.",
            },
            {
              id: "risk-analyst-analysis-08",
              title: "Risk Scenario and Stress Testing",
              url: "https://www.bis.org/",
              note: "يستخدم AI لبناء سيناريوهات مثل توقف مورد استراتيجي أو تعطل نظام أساسي أو تغير تنظيمي مفاجئ أو فقدان عميل رئيسي. يحلل الأثر على الإيرادات والتكاليف والتشغيل والسمعة، ويقارن Base وDownside وSevere Scenarios مع توضيح الافتراضات وعدم تقديم التوقعات باعتبارها حقائق.",
            },
            {
              id: "risk-analyst-analysis-09",
              title: "Third-Party Risk Analysis",
              url: "https://www.iso.org/standard/65694.html",
              note: "يحلل ملفات الموردين والعقود وتقارير الأداء والحوادث السابقة. يبحث عن الاعتماد المفرط على مورد واحد، ومخاطر الاستمرارية والبيانات والامتثال والملاءة المالية. يجهز Vendor Risk Comparison يوضح مستوى التعرض والفجوات والمعلومات التي ما زالت مطلوبة.",
            },
            {
              id: "risk-analyst-analysis-10",
              title: "Business Continuity Impact Analysis",
              url: "https://www.iso.org/standard/75106.html",
              note: "يستخدم AI لتحليل العمليات الحرجة والأنظمة والأشخاص والموردين الذين تعتمد عليهم. يراجع أثر توقف كل عملية ومدى توافق Recovery Time Objective مع احتياجات التشغيل، ويحدد نقاط الاعتماد المتبادل التي قد تعطل خطة الاستعادة.",
            },
            {
              id: "risk-analyst-analysis-11",
              title: "Risk Treatment Effectiveness Review",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يقارن المخاطر بخطط المعالجة المسجلة والنتائج الفعلية. يحدد الإجراءات المتأخرة أو غير القابلة للقياس أو التي لا تعالج السبب الجذري. يجهز Treatment Effectiveness Review يتضمن الإجراء والمالك والموعد والدليل المطلوب والمخاطر المتبقية.",
            },
            {
              id: "risk-analyst-analysis-12",
              title: "Risk Exposure and Business Performance Analysis",
              url: "https://www.coso.org/",
              note: "يربط بيانات المخاطر بمؤشرات الأداء مثل الإيرادات والتكاليف وجودة الخدمة والاحتفاظ بالعملاء. يستخدم AI لتحليل كيف يمكن أن تؤثر المخاطر على تحقيق أهداف الإدارات، ويجهز Business Risk Impact Analysis يساعد الإدارة في ترتيب الأولويات.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Risk Deliverables",
          description:
            "استخدام AI لإعداد مستندات وتقارير المخاطر التي يقدمها Risk Analyst للإدارة وRisk Owners ولجان المخاطر.",
          days: [
            {
              id: "risk-analyst-production-01",
              title: "Enterprise Risk Register",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يستخدم AI لتحويل ملاحظات الاجتماعات وتقارير الإدارات إلى مسودات منظمة داخل Enterprise Risk Register. يحتوي السجل على Risk ID وCategory وDescription وCause وImpact وLikelihood وInherent Rating وControls وResidual Rating وOwner وTreatment وDue Date وStatus. يراجع المحلل كل خطر مع صاحبه قبل اعتماده.",
            },
            {
              id: "risk-analyst-production-02",
              title: "Risk Assessment Report",
              url: "https://www.coso.org/",
              note: "يجهز تقرير Risk Assessment لإدارة أو مشروع أو عملية محددة. يستخدم AI لتنظيم نطاق التقييم والمنهجية والمخاطر الرئيسية والضوابط والفجوات والتوصيات. يضيف المحلل الأدلة والمصادر والافتراضات ويحدد من المسؤول عن اعتماد التقييم.",
            },
            {
              id: "risk-analyst-production-03",
              title: "Risk Heat Map",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يستخدم AI لمراجعة بيانات المخاطر وتصنيفها وفق Likelihood وImpact، ثم يجهز البيانات اللازمة لعرض Risk Heat Map. يوضح التقرير المخاطر الحرجة والعالية والمتوسطة والمنخفضة، مع التأكد من أن طريقة التصنيف وحدود الألوان معتمدة من الشركة.",
            },
            {
              id: "risk-analyst-production-04",
              title: "Key Risk Indicator Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يستخدم AI للمساعدة في تصميم Dashboard تعرض KRI وCurrent Value وThreshold وTrend وStatus وRisk Owner. يضيف مؤشرات الأداء التاريخية والتنبيهات والملاحظات التفسيرية، بحيث تستطيع الإدارة رؤية المخاطر التي تقترب من حدود التصعيد.",
            },
            {
              id: "risk-analyst-production-05",
              title: "Risk Appetite and Tolerance Report",
              url: "https://www.coso.org/",
              note: "يجهز مسودة Risk Appetite Statement توضح أنواع المخاطر التي تقبل الشركة تحملها ومستوى التعرض المقبول وحدود التصعيد. يستخدم AI لاقتراح صياغة قابلة للقياس، ثم يربطها بالأهداف والاستراتيجية ويعرضها على الإدارة والجهة صاحبة الصلاحية للاعتماد.",
            },
            {
              id: "risk-analyst-production-06",
              title: "Risk Treatment and Mitigation Plan",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يستخدم AI لتحويل نتائج التقييم إلى Action Plan. يحتوي المستند على الخطر والسبب الجذري والإجراء التصحيحي والمالك والموعد والموارد المطلوبة والدليل المتوقع وقياس نجاح المعالجة. يتأكد المحلل من أن كل إجراء يعالج سببًا واضحًا وليس مجرد توصية عامة.",
            },
            {
              id: "risk-analyst-production-07",
              title: "Incident Investigation Report",
              url: "https://www.acfe.com/",
              note: "يستخدم AI لتنظيم تفاصيل الحادثة والوقائع المثبتة والخسائر والتأثير والأطراف والضوابط المرتبطة بها. يجهز مسودة Incident Investigation Report تتضمن Timeline وRoot Cause Hypotheses وControl Gaps وCorrective Actions، مع فصل الأدلة عن الاستنتاجات.",
            },
            {
              id: "risk-analyst-production-08",
              title: "Third-Party Risk Assessment Report",
              url: "https://www.iso.org/standard/65694.html",
              note: "ينشئ تقريرًا عن مخاطر مورد أو شريك أو مقدم خدمة. يشمل Business Criticality وFinancial Risk وOperational Risk وCyber Risk وCompliance Risk وBusiness Continuity. يستخدم AI في تلخيص الأدلة ومقارنة الموردين، مع توضيح البيانات غير المتاحة التي تمنع إصدار تقييم مكتمل.",
            },
            {
              id: "risk-analyst-production-09",
              title: "Scenario Analysis and Stress Testing Report",
              url: "https://www.bis.org/",
              note: "يجهز تقريرًا يشرح سيناريوهات المخاطر والافتراضات والنتائج المحتملة وتأثير كل سيناريو على العمل. يعرض Base Case وAdverse Case وSevere Case، ويحدد مؤشرات الإنذار المبكر وخيارات الاستجابة والقرارات التي تحتاج الإدارة إلى اتخاذها.",
            },
            {
              id: "risk-analyst-production-10",
              title: "Risk Committee Presentation",
              url: "https://www.coso.org/",
              note: "يستخدم AI لتحويل نتائج التحليل إلى عرض تنفيذي مختصر للجنة المخاطر. يركز العرض على Top Risks وRisk Movement وKRI Breaches وOverdue Actions وEmerging Risks وDecisions Required. لا يملأ الشرائح بمعلومات وصفية؛ كل شريحة يجب أن تدعم قرارًا أو توضح تعرضًا مهمًا.",
            },
            {
              id: "risk-analyst-production-11",
              title: "Risk Policy and Procedure Documentation",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يستخدم AI لإعداد مسودة Risk Management Policy أو Risk Assessment Procedure أو Incident Reporting Procedure. يحدد نطاق السياسة والأدوار والصلاحيات ودورية المراجعة وآلية التصعيد وحفظ الأدلة، ثم يراجعها أصحاب الاختصاص قبل اعتمادها رسميًا.",
            },
            {
              id: "risk-analyst-production-12",
              title: "Executive Risk Intelligence Brief",
              url: "https://www.weforum.org/publications/",
              note: "يجهز ملخصًا دوريًا للإدارة التنفيذية عن أهم المخاطر التي قد تؤثر على الشركة خلال الفترة القادمة. يجمع التغيرات التنظيمية والاقتصادية والتشغيلية والتكنولوجية، ويعرض مستوى التأثير وسرعة تطور الخطر ومؤشرات الإنذار والقرارات المطلوبة.",
            },
          ],
        },

        automation: {
          title: "AI Risk Workflow Automation",
          description:
            "أتمتة جمع بيانات المخاطر ومتابعة المؤشرات والإجراءات والتقارير، مع الاحتفاظ بالمراجعة والاعتماد البشري.",
          days: [
            {
              id: "risk-analyst-automation-01",
              title: "Automated Risk Data Collection",
              url: "https://n8n.io/",
              note: "يبني Workflow يجمع تحديثات المخاطر من نماذج الإدارات أو ملفات Excel أو أنظمة الشركة المصرح بها. ينظف البيانات ويتحقق من الحقول الأساسية ويرسل السجلات الناقصة إلى أصحابها. لا ينقل بيانات سرية إلى خدمات AI خارجية دون موافقة وضوابط واضحة.",
            },
            {
              id: "risk-analyst-automation-02",
              title: "KRI Threshold Monitoring and Alerts",
              url: "https://n8n.io/",
              note: "يربط مصادر بيانات KRIs بجدول متابعة أو Dashboard. عند تجاوز مؤشر للحد المعتمد، ينشئ تنبيهًا يتضمن اسم المؤشر والقيمة والحد والاتجاه والمالك والإجراء المطلوب. لا يغيّر Threshold تلقائيًا ولا يغلق التنبيه قبل تأكيد المسؤول.",
            },
            {
              id: "risk-analyst-automation-03",
              title: "Risk Treatment Action Reminders",
              url: "https://www.microsoft.com/en-us/microsoft-365/business",
              note: "ينشئ تذكيرات تلقائية للإجراءات التصحيحية قبل موعدها وعند التأخير. يصنف الإجراءات حسب الأولوية والخطورة والمالك، ويرسل Escalation عند تجاوز المدة المتفق عليها، مع تسجيل تاريخ التنبيه ورد المسؤول.",
            },
            {
              id: "risk-analyst-automation-04",
              title: "Incident Intake and Classification",
              url: "https://n8n.io/",
              note: "يبني نموذجًا للإبلاغ عن الحوادث التشغيلية. يستقبل وصف الحادثة وتاريخها والقسم والأثر الأولي والمرفقات، ثم يستخدم AI لاقتراح Incident Category وPriority وFollow-up Questions. يراجع مسؤول المخاطر التصنيف قبل اعتماده أو بدء التحقيق.",
            },
            {
              id: "risk-analyst-automation-05",
              title: "Automated Risk Register Quality Checks",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "ينشئ فحوصات دورية لاكتشاف المخاطر التي لا تحتوي على مالك أو موعد معالجة أو ضوابط أو تقييم حديث. ينتج Data Quality Exceptions Report ويرسل المهام إلى أصحاب السجلات لاستكمال المعلومات.",
            },
            {
              id: "risk-analyst-automation-06",
              title: "Third-Party Review and Renewal Alerts",
              url: "https://n8n.io/",
              note: "يراقب تواريخ انتهاء العقود ومواعيد مراجعة الموردين والشهادات والتراخيص والتقييمات الدورية. ينشئ Vendor Review Tasks قبل المواعيد المهمة، ويجمع المستندات المطلوبة في ملف مراجعة واحد.",
            },
            {
              id: "risk-analyst-automation-07",
              title: "Audit Finding and Remediation Tracking",
              url: "https://www.theiia.org/",
              note: "يربط ملاحظات التدقيق الداخلي وخطط المعالجة بسجل المخاطر. يتابع المسؤول والموعد والدليل وحالة التنفيذ، ويرسل تنبيهات عند التأخير أو تكرار الملاحظة، دون اعتبار رفع مستند وحده دليلًا على فعالية المعالجة.",
            },
            {
              id: "risk-analyst-automation-08",
              title: "Automated Risk Reporting Refresh",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يربط مصادر البيانات المعتمدة بلوحات المخاطر والتقارير الدورية. يحدث أرقام KRIs وحالة الإجراءات وعدد الحوادث والمخاطر الحرجة، ثم ينشئ مسودة ملخص تنفيذي مع توضيح تاريخ آخر تحديث وأي مصادر لم يتم تحديثها.",
            },
            {
              id: "risk-analyst-automation-09",
              title: "Regulatory Change Monitoring",
              url: "https://www.gafi.gov.eg/",
              note: "ينشئ عملية متابعة للمصادر الرسمية والجهات التنظيمية ذات الصلة بنشاط الشركة. يستخدم AI لتلخيص التغييرات المحتملة وتصنيف الإدارات المتأثرة، ثم يرسل Regulatory Change Review Task للمختص للتحقق من النص وتاريخ النفاذ وتحديد الالتزام الفعلي.",
            },
            {
              id: "risk-analyst-automation-10",
              title: "Risk Committee Pack Automation",
              url: "https://n8n.io/",
              note: "يجمع بيانات Risk Register وKRIs والحوادث والإجراءات المتأخرة قبل اجتماع لجنة المخاطر. ينشئ مسودة Committee Pack تشمل التغيرات والقرارات المطلوبة، ويحتفظ بمراجعة واعتماد مسؤول المخاطر قبل توزيع التقرير.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Risk Management Apps",
          description:
            "بناء تطبيقات داخلية صغيرة تحول عمليات إدارة المخاطر إلى أدوات عملية قابلة للاستخدام والمتابعة.",
          days: [
            {
              id: "risk-analyst-app-01",
              title: "Risk Management Command Center",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يبني تطبيقًا مركزيًا يعرض المخاطر الرئيسية وحالتها وتوزيعها حسب الإدارة والدرجة والمالك. يضيف Top Risks وOverdue Actions وKRI Alerts وRecent Incidents وRisk Trends، بحيث تبدأ الإدارة يومها بصورة واضحة عن أهم نقاط التعرض.",
            },
            {
              id: "risk-analyst-app-02",
              title: "Dynamic Risk Register Application",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني تطبيقًا لإدارة دورة حياة المخاطر من التسجيل حتى المعالجة والإغلاق. يحتوي على Risk ID وCategory وDescription وCause وImpact وRating وControls وOwner وTreatment وStatus وEvidence. يضيف صلاحيات حسب الدور وسجل تغييرات Audit Trail.",
            },
            {
              id: "risk-analyst-app-03",
              title: "Risk Assessment and Scoring Tool",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني أداة تدخل فيها الإدارة Likelihood وImpact وControl Effectiveness لتحصل على تقييم وفق المنهجية المعتمدة. تعرض الأداة Inherent وResidual Risk وتفسير الدرجة، وتمنع تغيير قواعد التصنيف دون صلاحية.",
            },
            {
              id: "risk-analyst-app-04",
              title: "Risk Heat Map and Portfolio Explorer",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يبني واجهة تفاعلية تعرض المخاطر على Heat Map، مع إمكانية الفلترة حسب القسم والفئة والمالك والحالة. عند اختيار أي Risk تظهر أسبابه وآثاره والضوابط وخطة المعالجة والمخاطر المرتبطة به.",
            },
            {
              id: "risk-analyst-app-05",
              title: "KRI Monitoring and Alert Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يبني تطبيقًا لمتابعة المؤشرات الرئيسية للمخاطر، يعرض Actual Value وThreshold وTrend وBreach History وResponsible Owner. يتيح تسجيل تفسير الانحراف وخطة الاستجابة ومتابعة التنبيه حتى مراجعته.",
            },
            {
              id: "risk-analyst-app-06",
              title: "Incident and Loss Event Management App",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني بوابة لتسجيل الحوادث والخسائر التشغيلية ومتابعة التحقيقات. تشمل Incident Intake وClassification وTimeline وRoot Cause وImpact وEvidence وCorrective Actions. يضيف صلاحيات وصول مناسبة لأن بعض الحوادث قد تتضمن بيانات موظفين أو تحقيقات سرية.",
            },
            {
              id: "risk-analyst-app-07",
              title: "Risk Treatment and Action Tracker",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني تطبيقًا يتابع إجراءات معالجة المخاطر من لحظة اعتمادها. يعرض Action Owner وDue Date وProgress وEvidence وEffectiveness Review، ويصعد الإجراءات المتأخرة للمسؤول المناسب.",
            },
            {
              id: "risk-analyst-app-08",
              title: "Third-Party Risk Assessment Portal",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني بوابة لتقييم الموردين والشركاء ومقدمي الخدمات. تجمع معلومات المورد والاعتماد التشغيلي والبيانات والامتثال والأمن والاستمرارية والمستندات المؤيدة، وتنتج Vendor Risk Profile للمراجعة والاعتماد.",
            },
            {
              id: "risk-analyst-app-09",
              title: "Business Continuity and Dependency Map",
              url: "https://www.iso.org/standard/75106.html",
              note: "يبني تطبيقًا يربط العمليات الحرجة بالأنظمة والموظفين والموردين والمواقع والموارد اللازمة لاستمرارها. يعرض Dependencies وRTO وRPO وRecovery Priorities، ويساعد على اكتشاف نقاط الفشل المشتركة.",
            },
            {
              id: "risk-analyst-app-10",
              title: "Risk Scenario Simulator",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني أداة لإدخال سيناريوهات مختلفة وتغيير الافتراضات ومقارنة الأثر المتوقع على العمليات والتكاليف والإيرادات والخدمة. يعرض Base وAdverse وSevere Scenarios مع توثيق الافتراضات، ولا يقدم النتائج باعتبارها تنبؤات مؤكدة.",
            },
            {
              id: "risk-analyst-app-11",
              title: "Risk Committee Reporting Portal",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يبني بوابة تعرض تقارير لجنة المخاطر حسب الفترة والاجتماع، مع القرارات المطلوبة والإجراءات المفتوحة والمخاطر المتغيرة. تحفظ نسخ التقارير المعتمدة وتفصل بينها وبين المسودات والتحديثات غير المعتمدة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Risk Analyst AI Copilot",
          description:
            "مساعد ذكي يعمل بجانب Risk Analyst، يفهم بيانات المخاطر المصرح له بالوصول إليها، ويساعده في البحث والتحليل وإعداد التقارير والمتابعة. لا يحل محل مسؤول المخاطر أو Risk Owner.",
          days: [
            {
              id: "risk-analyst-agent-single-01",
              title: "Risk Intelligence Assistant",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يستقبل سؤالًا مثل: ما أهم المخاطر التي تواجه عملية التوريد؟ يبحث في السياسات وسجلات المخاطر والتقارير المعتمدة، ثم يعرض المخاطر المرتبطة ومصادر المعلومات والفجوات التي تحتاج إلى بيانات إضافية.",
            },
            {
              id: "risk-analyst-agent-single-02",
              title: "Risk Register Review Assistant",
              url: "https://www.coso.org/",
              note: "يراجع Risk Register ويكشف المخاطر المتكررة والوصف غير الواضح وغياب المالك أو خطة المعالجة. يقترح صياغات أفضل وأسئلة يجب طرحها على الإدارة، لكنه لا يعدل التقييمات المعتمدة دون موافقة.",
            },
            {
              id: "risk-analyst-agent-single-03",
              title: "Risk Assessment Assistant",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يساعد المحلل في إعداد Risk Assessment من خلال طرح أسئلة منظمة عن السبب والحدث والأثر والضوابط والاحتمالية. يوضح المعلومات الناقصة ويقترح تقييمًا أوليًا مسببًا، ثم يترك اعتماد الدرجة للـ Risk Analyst وRisk Owner.",
            },
            {
              id: "risk-analyst-agent-single-04",
              title: "Incident Investigation Assistant",
              url: "https://www.acfe.com/",
              note: "يستقبل بيانات حادثة ومرفقاتها، وينشئ Timeline ويلخص الوقائع ويقترح أسئلة للتحقيق وفرضيات للأسباب الجذرية. يميز بين Fact وAssumption وUnverified Information، ولا يتهم أي شخص أو يصدر نتيجة تحقيق نهائية.",
            },
            {
              id: "risk-analyst-agent-single-05",
              title: "KRI Monitoring Assistant",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يتابع قيم KRIs المتاحة له، ويشرح المؤشرات التي تجاوزت الحدود أو تقترب منها. يربط التنبيه بالمخاطر والمالك والإجراءات المفتوحة، ويقترح أسئلة لتحديد سبب التغير.",
            },
            {
              id: "risk-analyst-agent-single-06",
              title: "Risk Treatment Advisor",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يقرأ المخاطر وخطط المعالجة ويقترح بدائل مثل Avoid وReduce وTransfer وAccept. يقارن تكلفة كل خيار وأثره المتوقع والمتطلبات التنفيذية، ويجهز مسودة Action Plan تحتاج اعتماد صاحب الصلاحية.",
            },
            {
              id: "risk-analyst-agent-single-07",
              title: "Risk Reporting Assistant",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يحول بيانات المخاطر إلى تقارير يومية وشهرية وعروض للإدارة. يوضح أهم التغيرات والمخاطر الحرجة والإجراءات المتأخرة وقرارات التصعيد، ويربط كل معلومة بمصدرها وتاريخ تحديثها.",
            },
            {
              id: "risk-analyst-agent-single-08",
              title: "Risk Knowledge Base Assistant",
              url: "https://www.nist.gov/cyberframework",
              note: "يجيب عن أسئلة الموظفين المتعلقة بسياسات المخاطر وإجراءات الإبلاغ والتصعيد باستخدام مستندات الشركة المعتمدة. يعرض اسم السياسة وإصدارها ومصدر الإجابة، ويصرح عندما لا يجد إجابة موثوقة بدل اختراع قاعدة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Risk Intelligence System",
          description:
            "منظومة من وكلاء متخصصين، لكل واحد مسؤولية محددة في دورة إدارة المخاطر. يعملون تحت إشراف Orchestrator يجمع نتائجهم في ملف موحد ويرفع نقاط القرار إلى Risk Analyst.",
          agents: {
            riskResearchAgent: {
              title: "Risk Research Agent",
              description:
                "متخصص في البحث عن المعايير واللوائح والتغيرات الاقتصادية والتكنولوجية والقطاعية التي قد تنشئ مخاطر جديدة.",
              days: [
                {
                  id: "risk-analyst-multi-research-01",
                  title: "Research Risk Standards and Regulations",
                  url: "https://www.iso.org/iso-31000-risk-management.html",
                  note: "يبحث في المصادر المعتمدة عن المعايير واللوائح ذات الصلة بنشاط الشركة، ويجمع النصوص والتواريخ والجهات المنظمة ويجهز Regulatory and Standards Research Brief.",
                },
              ],
            },

            riskRegisterAgent: {
              title: "Risk Register Agent",
              description:
                "مسؤول عن فحص سجل المخاطر واكتشاف النواقص والتكرار والتغيرات التي تحتاج مراجعة.",
              days: [
                {
                  id: "risk-analyst-multi-register-01",
                  title: "Maintain and Validate Risk Register",
                  url: "https://www.iso.org/iso-31000-risk-management.html",
                  note: "يراجع السجل ويكشف المخاطر غير المكتملة والحقول المتعارضة والإجراءات المتأخرة، ويجهز قائمة بالتحديثات المقترحة دون اعتماد أي تغيير جوهري بنفسه.",
                },
              ],
            },

            riskAssessmentAgent: {
              title: "Risk Assessment Agent",
              description:
                "متخصص في تنظيم بيانات تقييم المخاطر وتحليل Likelihood وImpact والضوابط والمخاطر المتبقية.",
              days: [
                {
                  id: "risk-analyst-multi-assessment-01",
                  title: "Prepare Risk Assessment",
                  url: "https://www.coso.org/",
                  note: "يجمع معلومات العملية ويطرح أسئلة التقييم ويجهز Inherent and Residual Risk Assessment مع توضيح الأدلة والافتراضات والنقاط التي تحتاج قرار Risk Owner.",
                },
              ],
            },

            controlTestingAgent: {
              title: "Internal Control Testing Agent",
              description:
                "متخصص في تحليل الضوابط وفحص أدلة تنفيذها وتحديد الفجوات.",
              days: [
                {
                  id: "risk-analyst-multi-controls-01",
                  title: "Review Control Design and Evidence",
                  url: "https://www.theiia.org/",
                  note: "يراجع وصف الضوابط وتكرار تنفيذها والأدلة المتاحة، ويقارنها بالمخاطر التي يفترض أن تعالجها. يجهز Control Testing Exceptions Report للمراجع المختص.",
                },
              ],
            },

            incidentAgent: {
              title: "Incident and Loss Event Agent",
              description:
                "مسؤول عن تنظيم بلاغات الحوادث والخسائر وتحليل الاتجاهات والتكرار.",
              days: [
                {
                  id: "risk-analyst-multi-incident-01",
                  title: "Classify and Analyze Risk Incidents",
                  url: "https://www.acfe.com/",
                  note: "يصنف الحوادث ويستخرج بياناتها الأساسية ويربطها بالمخاطر والعمليات المتأثرة. يجهز Incident Summary وLoss Event Analysis مع الحفاظ على سرية بيانات التحقيق.",
                },
              ],
            },

            rootCauseAgent: {
              title: "Root Cause Analysis Agent",
              description:
                "متخصص في تحليل أسباب الحوادث وتحديد العوامل التي ساهمت في حدوثها.",
              days: [
                {
                  id: "risk-analyst-multi-rootcause-01",
                  title: "Identify Root Cause Hypotheses",
                  url: "https://www.isixsigma.com/",
                  note: "يطبق 5 Whys وFishbone Analysis على الوقائع المتاحة، ويقترح أسبابًا محتملة وأسئلة تحقق وأدلة مطلوبة. لا يعتمد السبب النهائي قبل مراجعة المحقق وأصحاب العملية.",
                },
              ],
            },

            kriMonitoringAgent: {
              title: "KRI Monitoring Agent",
              description:
                "يراقب مؤشرات المخاطر ويكتشف الانحرافات والتغيرات التي تستدعي التصعيد.",
              days: [
                {
                  id: "risk-analyst-multi-kri-01",
                  title: "Monitor Key Risk Indicators",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يتابع Actual Values وThresholds والاتجاهات التاريخية، ويرسل تنبيهًا عند الاقتراب من الحدود أو تجاوزها، مع ربط كل تنبيه بالمالك والإجراء المطلوب.",
                },
              ],
            },

            thirdPartyRiskAgent: {
              title: "Third-Party Risk Agent",
              description:
                "متخصص في تقييم الموردين والشركاء ومقدمي الخدمات والاعتماد على الأطراف الخارجية.",
              days: [
                {
                  id: "risk-analyst-multi-vendor-01",
                  title: "Assess Vendor and Third-Party Exposure",
                  url: "https://www.iso.org/standard/65694.html",
                  note: "يراجع بيانات الموردين والعقود والتقييمات والمستندات، ويحدد مؤشرات المخاطر المالية والتشغيلية والتقنية والتنظيمية ومخاطر الاستمرارية.",
                },
              ],
            },

            cyberRiskAgent: {
              title: "Cyber and Technology Risk Agent",
              description:
                "متخصص في تنظيم وتحليل مخاطر الأمن السيبراني والتكنولوجيا بالتعاون مع فرق IT وSecurity.",
              days: [
                {
                  id: "risk-analyst-multi-cyber-01",
                  title: "Analyze Cybersecurity and Technology Risks",
                  url: "https://www.nist.gov/cyberframework",
                  note: "يربط المخاطر التقنية بإطار NIST ويحلل تقارير الحوادث والثغرات والاعتماد على الأنظمة ومقدمي الخدمات. يرفع الأسئلة الفنية لفريق الأمن ولا يدعي التحقق من ثغرة أو حادث دون أدلة تقنية.",
                },
              ],
            },

            continuityAgent: {
              title: "Business Continuity Agent",
              description:
                "متخصص في تحليل العمليات الحرجة والاعتماديات وخطط استمرارية الأعمال والتعافي.",
              days: [
                {
                  id: "risk-analyst-multi-continuity-01",
                  title: "Review Business Continuity Readiness",
                  url: "https://www.iso.org/standard/75106.html",
                  note: "يراجع Business Impact Analysis وRTO وRPO وخطط الاستعادة ونتائج الاختبارات، ويكشف العمليات التي لا تملك خطة مناسبة أو تعتمد على مورد أو نظام واحد.",
                },
              ],
            },

            scenarioAnalysisAgent: {
              title: "Risk Scenario Analysis Agent",
              description:
                "متخصص في بناء السيناريوهات وتحليل الآثار المحتملة واختبار قدرة الشركة على الاستجابة.",
              days: [
                {
                  id: "risk-analyst-multi-scenario-01",
                  title: "Build Risk Scenarios and Stress Tests",
                  url: "https://www.bis.org/",
                  note: "ينشئ سيناريوهات Base وAdverse وSevere، ويحدد الافتراضات والعمليات المتأثرة والآثار المحتملة ومؤشرات الإنذار، ويجهز Scenario Analysis Pack.",
                },
              ],
            },

            regulatoryRiskAgent: {
              title: "Regulatory Risk Agent",
              description:
                "متخصص في متابعة التغيرات التنظيمية وتحويلها إلى التزامات محتملة ومهام مراجعة داخل الشركة.",
              days: [
                {
                  id: "risk-analyst-multi-regulatory-01",
                  title: "Monitor Regulatory Changes",
                  url: "https://www.gafi.gov.eg/",
                  note: "يراقب المصادر الرسمية ويقارن التحديثات بالتزامات الشركة المسجلة، ويحدد الإدارات التي قد تتأثر والتقييمات التي تحتاج مراجعة. لا يقرر وحده أن الشركة ملتزمة أو مخالفة.",
                },
              ],
            },

            treatmentTrackingAgent: {
              title: "Risk Treatment Tracking Agent",
              description:
                "مسؤول عن متابعة خطط معالجة المخاطر وقياس التقدم واكتشاف التأخير.",
              days: [
                {
                  id: "risk-analyst-multi-treatment-01",
                  title: "Track Risk Mitigation Actions",
                  url: "https://n8n.io/",
                  note: "يتابع المسؤولين والمواعيد والأدلة ونسب الإنجاز، ويكتشف الإجراءات المتأخرة أو غير الفعالة، ويجهز Escalation Report للمسؤول.",
                },
              ],
            },

            reportingAgent: {
              title: "Risk Reporting Agent",
              description:
                "متخصص في جمع مخرجات الوكلاء وتحويلها إلى تقارير ولوحات معلومات للإدارة.",
              days: [
                {
                  id: "risk-analyst-multi-reporting-01",
                  title: "Generate Executive Risk Reports",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يجمع نتائج التقييمات والحوادث وKRIs وخطط المعالجة، وينشئ مسودة Executive Risk Report وCommittee Pack مع إبراز التغيرات والقرارات المطلوبة ومصادر الأرقام.",
                },
              ],
            },

            dataQualityAgent: {
              title: "Risk Data Quality Agent",
              description:
                "يتأكد من جودة واكتمال واتساق البيانات التي تعتمد عليها تحليلات وتقارير المخاطر.",
              days: [
                {
                  id: "risk-analyst-multi-dataquality-01",
                  title: "Validate Risk Data and Evidence",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يفحص القيم المفقودة والتكرار والتواريخ غير المنطقية وتعارض السجلات واختلاف مصادر البيانات. يجهز Data Quality Exceptions List قبل استخدام البيانات في التقارير التنفيذية.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Risk Intelligence Orchestrator",
              description:
                "الوكيل المنسق الذي يستقبل طلب Risk Analyst، ويحدد الوكلاء المطلوبين، ويوحد النتائج في مخرج واحد قابل للمراجعة.",
              days: [
                {
                  id: "risk-analyst-multi-orchestrator-01",
                  title: "Coordinate Multi-Agent Risk Assessment",
                  url: "https://n8n.io/",
                  note: "عند طلب تقييم مخاطر مورد استراتيجي مثلًا، يوزع المهمة على Third-Party Risk Agent وRegulatory Risk Agent وCyber Risk Agent وContinuity Agent وRisk Assessment Agent. يجمع النتائج في Consolidated Risk Assessment، ويكشف التعارضات والمعلومات الناقصة ويرفع القرارات التي تحتاج اعتماد الإنسان.",
                },
                {
                  id: "risk-analyst-multi-orchestrator-02",
                  title: "Prepare Risk Committee Decision Pack",
                  url: "https://www.coso.org/",
                  note: "يجمع مخرجات Risk Register وKRI Monitoring وIncident Analysis وTreatment Tracking وScenario Analysis، ثم يرتبها حسب الأهمية وتأثيرها على أهداف الشركة. يجهز Committee Decision Pack يوضح الوقائع والافتراضات والمخاطر والخيارات والقرارات المطلوبة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Risk Analyst
     * ----------------------------------------------------- */

    skills: [
      "Risk Identification",
      "Risk Assessment and Evaluation",
      "Enterprise Risk Management (ERM)",
      "Financial Risk Analysis",
      "Credit Risk Analysis",
      "Market Risk Analysis",
      "Operational Risk Analysis",
      "Liquidity Risk Analysis",
      "Interest Rate Risk Analysis",
      "Foreign Exchange Risk Analysis",
      "Country and Sovereign Risk Analysis",
      "Counterparty Risk Assessment",
      "Model Risk Awareness",
      "Cybersecurity Risk Assessment",
      "Third-Party and Vendor Risk Management",
      "Supply Chain Risk Analysis",
      "Fraud Risk Assessment",
      "Regulatory and Compliance Risk",
      "Risk Register Development",
      "Risk Matrix Development",
      "Likelihood and Impact Assessment",
      "Inherent and Residual Risk Evaluation",
      "Risk Appetite and Risk Tolerance",
      "Risk Mitigation and Treatment Planning",
      "Key Risk Indicators (KRIs)",
      "Key Performance Indicators (KPIs)",
      "Early Warning Indicators",
      "Root Cause Analysis",
      "Scenario Analysis",
      "Stress Testing",
      "Sensitivity Analysis",
      "Value at Risk (VaR)",
      "Monte Carlo Simulation",
      "Probability and Statistical Analysis",
      "Statistical Forecasting",
      "Data Cleaning and Validation",
      "Quantitative and Qualitative Analysis",
      "Financial Statement Analysis",
      "Credit Scoring and Rating",
      "Probability of Default (PD)",
      "Loss Given Default (LGD)",
      "Exposure at Default (EAD)",
      "Portfolio Risk Monitoring",
      "Business Impact Analysis (BIA)",
      "Business Continuity Risk Assessment",
      "Internal Controls Evaluation",
      "Risk Governance and Reporting",
      "Risk Policy and Procedure Development",
      "Regulatory Framework Awareness",
      "Audit and Compliance Coordination",
      "Incident and Loss Event Analysis",
      "Risk Dashboard Development",
      "Microsoft Excel",
      "Power BI",
      "SQL",
      "Python",
      "R Programming",
      "Statistical Modeling",
      "Data Visualization",
      "Risk Management Information Systems",
      "GRC Platforms",
      "Executive Risk Reporting",
      "Stakeholder Communication",
      "Cross-Functional Collaboration",
      "Critical Thinking and Problem Solving",
      "Decision Support",
      "Professional Ethics and Confidentiality",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Risk Analyst باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المالية وإدارة المخاطر / تحليل المخاطر",
      level: "التخصص المهني",
      title: "Risk Analyst",
      arabicTitle: "محلل مخاطر",
      intro:
        "محلل المخاطر مسؤول عن تحديد وتحليل وتقييم المخاطر التي قد تؤثر على أهداف المؤسسة أو أدائها المالي والتشغيلي. يجمع البيانات، ويقيس احتمالية وقوع المخاطر وحجم تأثيرها، ويراقب مؤشرات الإنذار المبكر، ويقترح إجراءات للحد من التعرض للمخاطر، ويقدم تقارير تساعد الإدارة على اتخاذ قرارات أكثر وعيًا.",
      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الدور",
      roleSummary: "ملخص الدور",
      roleSummaryText:
        "يعمل محلل المخاطر على تحويل البيانات والمعلومات التشغيلية والمالية إلى صورة واضحة عن المخاطر التي تواجه المؤسسة. يبدأ بتحديد مصادر الخطر، ثم تقييم الاحتمالية والتأثير، وتحديد مستوى التعرض، ومتابعة الضوابط والإجراءات التصحيحية. كما يراقب مؤشرات المخاطر الرئيسية (KRIs)، ويعد تقارير دورية وسيناريوهات تحليلية تساعد الإدارة على فهم المخاطر قبل أن تتحول إلى خسائر أو أزمات.",
      focus: "مجالات التركيز",
      focusItems: [
        "تحديد المخاطر وتصنيفها حسب طبيعتها وتأثيرها على المؤسسة.",
        "تحليل المخاطر المالية مثل مخاطر الائتمان والسوق والسيولة وأسعار الصرف والفائدة.",
        "تقييم المخاطر التشغيلية المرتبطة بالعمليات والموظفين والأنظمة والأطراف الخارجية.",
        "إعداد Risk Register وRisk Matrix وتقييم المخاطر المتأصلة والمتبقية.",
        "بناء ومتابعة مؤشرات المخاطر الرئيسية (KRIs) ومؤشرات الإنذار المبكر.",
        "إجراء Scenario Analysis وStress Testing وSensitivity Analysis.",
        "تقييم فعالية الضوابط الداخلية وخطط معالجة المخاطر.",
        "إعداد تقارير ولوحات متابعة المخاطر للإدارة وأصحاب القرار.",
      ],
      organize: "كيف تنظم التخصص؟",
      organizeText:
        "ابدأ بأساسيات الاحتمالات والإحصاء والتحليل المالي، ثم تعلم منهجيات تحديد وتقييم المخاطر وفق أطر مثل ISO 31000 وCOSO ERM. بعد ذلك تخصص في المجال الذي تعمل فيه المؤسسة: مخاطر الائتمان أو السوق أو التشغيل أو المخاطر المؤسسية. تدرب على بناء Risk Register، وتحليل بيانات فعلية، وتصميم KRIs، واختبار السيناريوهات، وتحويل النتائج إلى توصيات قابلة للتنفيذ. لا تكتفِ بتصنيف الخطر؛ يجب أن تفهم سببه، واحتمالية حدوثه، وتأثيره، والضوابط الموجودة، والخطر المتبقي.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومراجع وأدوات تساعدك على بناء مهارات تحليل المخاطر وتطبيقها في بيئة العمل.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة محلل المخاطر",
      dayIntro:
        "تعرّف على المهام اليومية حسب مستوى الخبرة، من جمع البيانات وتحديث سجلات المخاطر إلى تحليل السيناريوهات ومناقشة التعرضات مع الإدارة.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام مضافة لمستوى Senior حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "تحليل المخاطر يعتمد على طبيعة المؤسسة والقطاع والبيانات المتاحة. الأطر والنماذج المستخدمة أدوات لدعم القرار وليست ضمانًا للتنبؤ بكل المخاطر أو منعها. يجب توثيق الافتراضات والقيود ومراجعة النتائج مع أصحاب الاختصاص.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك في هذا التخصص وفق إعدادات المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Finance & Risk Management / Risk Analysis",
      level: "Professional Role",
      title: "Risk Analyst",
      arabicTitle: "Risk Analyst",
      intro:
        "A Risk Analyst identifies, analyzes, and evaluates risks that may affect an organization's objectives, financial position, or operational performance. The role involves gathering data, estimating the likelihood and impact of potential events, monitoring early warning indicators, recommending risk responses, and preparing reports that support informed management decisions.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Summary",
      roleSummaryText:
        "A Risk Analyst turns financial, operational, and business information into a clear view of the risks facing an organization. The analyst identifies risk sources, assesses likelihood and impact, evaluates exposure, and monitors controls and corrective actions. The role also involves tracking Key Risk Indicators (KRIs), preparing periodic reports, and developing analytical scenarios that help management understand risks before they become losses or major disruptions.",
      focus: "Key Focus Areas",
      focusItems: [
        "Identifying and classifying risks according to their nature and potential business impact.",
        "Analyzing financial risks, including credit, market, liquidity, foreign exchange, and interest rate risks.",
        "Assessing operational risks related to processes, people, systems, and external parties.",
        "Developing Risk Registers and Risk Matrices and evaluating inherent and residual risks.",
        "Building and monitoring Key Risk Indicators (KRIs) and early warning indicators.",
        "Conducting Scenario Analysis, Stress Testing, and Sensitivity Analysis.",
        "Evaluating internal controls and risk mitigation plans.",
        "Preparing risk reports and dashboards for management and decision-makers.",
      ],
      organize: "How to Structure Your Learning",
      organizeText:
        "Start with probability, statistics, and financial analysis. Then learn risk identification and assessment methodologies using frameworks such as ISO 31000 and COSO ERM. Next, specialize according to the organization's sector: credit, market, operational, or enterprise risk. Practice building Risk Registers, analyzing real datasets, designing KRIs, testing scenarios, and translating findings into actionable recommendations. Do not stop at classifying a risk; understand its root cause, likelihood, impact, existing controls, and residual exposure.",
      sourceTitle: "Learning Resources",
      sourceHelp:
        "Channels, references, and tools to help you develop and apply risk analysis skills in the workplace.",
      emptySource: "No resources have been added to this section yet.",
      channelCount: "1 source",
      channelCountPlural: "sources",
      openLink: "Open Resource",
      dayTitle: "A Day in the Life of a Risk Analyst",
      dayIntro:
        "Explore daily responsibilities at different experience levels, from collecting data and updating risk registers to analyzing scenarios and discussing exposures with management.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No Junior-level tasks have been added yet.",
      noDaysSenior: "No Senior-level tasks have been added yet.",
      dayNumber: "Day",
      profileNote:
        "Risk analysis depends on the organization's sector, operating environment, and available data. Frameworks and models support decision-making but cannot guarantee that every risk will be predicted or prevented. Assumptions and limitations should be documented, and findings should be reviewed with relevant specialists.",
      tabList: "Role Sections",
      savingNote:
        "Your progress in this role is saved according to the central engine settings.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص محلل المخاطر داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Risk Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "09-risk-analyst",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Risk Analyst] Failed to register profile.");
    return;
  }

  console.info("[Risk Analyst] Profile registered successfully.");
})();
