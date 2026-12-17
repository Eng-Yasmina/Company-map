(() => {
  "use strict";

  /* =========================================================
   * 1. Product Analyst DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "source-yt-1",
          title: "Product School",
          url: "https://www.youtube.com/@ProductSchool",
          note: "محتوى عن Product Management وProduct Analytics وفهم احتياجات المستخدمين وقياس نجاح المنتجات.",
        },
        {
          id: "source-yt-2",
          title: "Amplitude",
          url: "https://www.youtube.com/@Amplitude",
          note: "تعلم Product Analytics وتحليل سلوك المستخدمين وFunnels وRetention وCohort Analysis.",
        },
        {
          id: "source-yt-3",
          title: "Mixpanel",
          url: "https://www.youtube.com/@Mixpanel",
          note: "شروحات عملية لتحليل تفاعل المستخدمين مع المنتجات الرقمية وقياس Product Metrics.",
        },
        {
          id: "source-yt-4",
          title: "PostHog",
          url: "https://www.youtube.com/@PostHog",
          note: "محتوى عن Product Analytics وSession Replay وFeature Flags وExperimentation.",
        },
        {
          id: "source-yt-5",
          title: "Google Analytics",
          url: "https://www.youtube.com/@GoogleAnalytics",
          note: "تعلم قياس أداء المنتجات الرقمية وتحليل مصادر الزيارات وسلوك المستخدمين باستخدام GA4.",
        },
        {
          id: "source-yt-6",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@googlecloudtech",
          note: "محتوى عن BigQuery وData Analytics وData Warehousing وتحليل البيانات على نطاق واسع.",
        },
        {
          id: "source-yt-7",
          title: "MeasureSchool",
          url: "https://www.youtube.com/@MeasureSchool",
          note: "شروحات عملية عن Google Analytics 4 وGoogle Tag Manager وEvent Tracking وData Measurement.",
        },
        {
          id: "source-yt-8",
          title: "DataCamp",
          url: "https://www.youtube.com/@DataCamp",
          note: "تعلم SQL وPython وStatistics وData Analysis وتطبيقاتها في تحليل المنتجات.",
        },
        {
          id: "source-yt-9",
          title: "StatQuest with Josh Starmer",
          url: "https://www.youtube.com/@statquest",
          note: "تبسيط الإحصاء والاحتمالات والاختبارات الإحصائية وA/B Testing ومفاهيم تحليل البيانات.",
        },
        {
          id: "source-yt-10",
          title: "Lenny's Podcast",
          url: "https://www.youtube.com/@LennysPodcast",
          note: "مناقشات مع خبراء المنتجات والنمو حول Product Strategy وProduct Analytics وGrowth Experiments.",
        },
        {
          id: "source-yt-11",
          title: " dbt Labs",
          url: "https://www.youtube.com/@dbtlabs",
          note: "تعلم Analytics Engineering وData Modeling وTransformations باستخدام dbt.",
        },
        {
          id: "source-yt-12",
          title: "Tableau",
          url: "https://www.youtube.com/@Tableau",
          note: "شروحات Data Visualization وDashboards وتحويل البيانات إلى تقارير تدعم القرارات.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Product School",
          url: "https://www.facebook.com/ProductSchool/",
          note: "متابعة محتوى Product Management وتحليل المنتجات والفعاليات المهنية.",
        },
        {
          id: "source-fb-2",
          title: "Amplitude",
          url: "https://www.facebook.com/Amplitude/",
          note: "متابعة أخبار Product Analytics وتحليل سلوك المستخدمين وممارسات Product Intelligence.",
        },
        {
          id: "source-fb-3",
          title: "Mixpanel",
          url: "https://www.facebook.com/mixpanel/",
          note: "محتوى وأخبار عن Product Analytics وقياس تفاعل المستخدمين.",
        },
        {
          id: "source-fb-4",
          title: "PostHog",
          url: "https://www.facebook.com/PostHog/",
          note: "متابعة تطورات أدوات Product Analytics وFeature Management.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Product School",
          url: "https://www.instagram.com/productschool/",
          note: "محتوى مرئي عن Product Management وProduct Discovery وقياس أداء المنتجات.",
        },
        {
          id: "source-ig-2",
          title: "Amplitude",
          url: "https://www.instagram.com/amplitude/",
          note: "محتوى عن Product Analytics وCustomer Behavior وProduct Growth.",
        },
        {
          id: "source-ig-3",
          title: "Mixpanel",
          url: "https://www.instagram.com/mixpanel/",
          note: "نصائح وأمثلة حول تحليل المنتجات الرقمية ومؤشرات الأداء.",
        },
        {
          id: "source-ig-4",
          title: "Lenny's Newsletter",
          url: "https://www.instagram.com/lennysan/",
          note: "أفكار ومناقشات حول بناء المنتجات والنمو واتخاذ القرارات المبنية على البيانات.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Product School Community",
          url: "https://productschool.com/",
          note: "مجتمع ومصادر تعليمية لمتخصصي المنتجات لمناقشة Product Strategy وProduct Analytics والمسارات المهنية.",
        },
        {
          id: "source-community-2",
          title: "Product Analytics Association",
          url: "https://www.productanalyticsassociation.org/",
          note: "مرجع ومجتمع متخصص في Product Analytics وممارسات قياس وتحليل المنتجات الرقمية.",
        },
        {
          id: "source-community-3",
          title: "Product Coalition",
          url: "https://productcoalition.com/",
          note: "مقالات ومناقشات مهنية حول Product Management وProduct Discovery وProduct Metrics.",
        },
        {
          id: "source-community-4",
          title: "Mind the Product",
          url: "https://www.mindtheproduct.com/",
          note: "مجتمع عالمي لمتخصصي المنتجات لمشاركة الخبرات ودراسة تحديات بناء المنتجات وقياس نجاحها.",
        },
        {
          id: "source-community-5",
          title: "Lenny's Newsletter Community",
          url: "https://www.lennysnewsletter.com/",
          note: "مجتمع لمناقشة Product Management وGrowth وProduct Strategy وتجارب بناء المنتجات.",
        },
        {
          id: "source-community-6",
          title: "Reddit Product Management",
          url: "https://www.reddit.com/r/ProductManagement/",
          note: "مناقشات وتجارب عملية حول العمل داخل فرق المنتجات والتعاون بين Product وData وEngineering.",
        },
        {
          id: "source-community-7",
          title: "Reddit Data Analytics",
          url: "https://www.reddit.com/r/dataanalytics/",
          note: "مناقشات حول SQL وData Analysis وDashboards ومشكلات تحليل البيانات في الشركات.",
        },
        {
          id: "source-community-8",
          title: "Reddit Product Management",
          url: "https://www.reddit.com/r/ProductManagers/",
          note: "تبادل الخبرات حول إدارة المنتجات واتخاذ القرارات وتحديد أولويات التطوير.",
        },
        {
          id: "source-community-9",
          title: "Amplitude Community",
          url: "https://community.amplitude.com/",
          note: "مجتمع لمناقشة Product Analytics واستخدام Amplitude وتحليل سلوك المستخدمين.",
        },
        {
          id: "source-community-10",
          title: "PostHog Community",
          url: "https://posthog.com/questions",
          note: "مناقشة تطبيقات Product Analytics وEvent Tracking وFeature Flags وتجارب المستخدمين.",
        },
        {
          id: "source-community-11",
          title: "Stack Overflow",
          url: "https://stackoverflow.com/questions/tagged/sql",
          note: "حل المشكلات التقنية المتعلقة بـ SQL والاستعلامات وتحليل البيانات.",
        },
        {
          id: "source-community-12",
          title: "dbt Community",
          url: "https://www.getdbt.com/community",
          note: "مجتمع متخصص في Data Modeling وAnalytics Engineering وData Transformations.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمفاهيم والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Product Analytics Fundamentals",
        url: "https://amplitude.com/product-analytics",
        note: "فهم كيفية استخدام البيانات الكمية لتحليل سلوك المستخدمين وقياس أداء المنتجات الرقمية ودعم قرارات تطوير المنتج.",
      },
      {
        id: "knowledge-2",
        title: "Product Analyst Role & Responsibilities",
        url: "https://productschool.com/",
        note: "فهم مسؤوليات Product Analyst والتعاون مع Product Managers وDesigners وEngineers وBusiness Stakeholders.",
      },
      {
        id: "knowledge-3",
        title: "Product Lifecycle",
        url: "https://www.atlassian.com/agile/product-management",
        note: "فهم مراحل دورة حياة المنتج من Discovery وDevelopment إلى Launch وGrowth وMaturity.",
      },
      {
        id: "knowledge-4",
        title: "Product Discovery",
        url: "https://www.producttalk.org/",
        note: "فهم كيفية اكتشاف مشكلات المستخدمين والتحقق من الفرص وتحليل الأدلة قبل الاستثمار في تطوير الحلول.",
      },
      {
        id: "knowledge-5",
        title: "Product Strategy",
        url: "https://www.mindtheproduct.com/",
        note: "فهم العلاقة بين رؤية المنتج وأهداف الشركة واحتياجات السوق وأولويات التطوير.",
      },
      {
        id: "knowledge-6",
        title: "User Behavior Analysis",
        url: "https://amplitude.com/product-analytics",
        note: "تحليل تصرفات المستخدمين داخل المنتج وفهم أنماط الاستخدام والتفاعل ونقاط الانقطاع.",
      },
      {
        id: "knowledge-7",
        title: "Product Metrics",
        url: "https://amplitude.com/blog/product-metrics",
        note: "اختيار وقياس المؤشرات التي تعكس استخدام المنتج وقيمته ونجاحه التجاري.",
      },
      {
        id: "knowledge-8",
        title: "North Star Metric (NSM)",
        url: "https://amplitude.com/blog/north-star-metric",
        note: "تحديد المقياس الرئيسي الذي يعبر عن القيمة التي يقدمها المنتج للمستخدمين ويربطها بالنمو طويل الأجل.",
      },
      {
        id: "knowledge-9",
        title: "Key Performance Indicators (KPIs)",
        url: "https://www.atlassian.com/agile/product-management",
        note: "تحديد مؤشرات الأداء وربطها بالأهداف الاستراتيجية والتشغيلية للمنتج.",
      },
      {
        id: "knowledge-10",
        title: "AARRR Pirate Metrics",
        url: "https://www.productplan.com/glossary/pirate-metrics/",
        note: "فهم إطار Acquisition وActivation وRetention وReferral وRevenue لتحليل رحلة نمو المنتج.",
      },
      {
        id: "knowledge-11",
        title: "Acquisition Analysis",
        url: "https://support.google.com/analytics/answer/12923437",
        note: "تحليل مصادر اكتساب المستخدمين والقنوات التسويقية وجودة الزيارات والتحويلات.",
      },
      {
        id: "knowledge-12",
        title: "Activation Rate",
        url: "https://amplitude.com/",
        note: "قياس نسبة المستخدمين الذين يصلون إلى لحظة تحقيق أول قيمة حقيقية من المنتج Activation Event.",
      },
      {
        id: "knowledge-13",
        title: "Conversion Rate (CVR)",
        url: "https://www.optimizely.com/optimization-glossary/conversion-rate/",
        note: "حساب نسبة المستخدمين الذين ينفذون الإجراء المستهدف مثل التسجيل أو الشراء أو الاشتراك.",
      },
      {
        id: "knowledge-14",
        title: "Funnel Analysis",
        url: "https://amplitude.com/docs/analytics/charts/funnel-analysis",
        note: "تحليل خطوات رحلة المستخدم وتحديد مراحل التسرب Drop-off ونسب التحويل بين كل مرحلة.",
      },
      {
        id: "knowledge-15",
        title: "Cohort Analysis",
        url: "https://amplitude.com/docs/analytics/charts/retention-analysis",
        note: "تقسيم المستخدمين إلى مجموعات حسب تاريخ التسجيل أو السلوك أو الخصائص ومقارنة أدائهم بمرور الوقت.",
      },
      {
        id: "knowledge-16",
        title: "Retention Analysis",
        url: "https://amplitude.com/docs/analytics/charts/retention-analysis",
        note: "قياس قدرة المنتج على الاحتفاظ بالمستخدمين وتحليل عودتهم لاستخدامه خلال فترات زمنية محددة.",
      },
      {
        id: "knowledge-17",
        title: "Churn Rate",
        url: "https://www.profitwell.com/",
        note: "قياس معدل فقدان المستخدمين أو العملاء وتحليل أسباب التوقف عن استخدام المنتج أو إلغاء الاشتراك.",
      },
      {
        id: "knowledge-18",
        title: "Engagement Metrics",
        url: "https://amplitude.com/",
        note: "تحليل مستوى تفاعل المستخدمين من خلال Frequency وSession Duration وFeature Usage وغيرها من المؤشرات.",
      },
      {
        id: "knowledge-19",
        title: "Daily, Weekly & Monthly Active Users",
        url: "https://amplitude.com/blog/active-users",
        note: "فهم DAU وWAU وMAU واستخدامها لقياس نشاط المستخدمين وتكرار استخدام المنتج.",
      },
      {
        id: "knowledge-20",
        title: "DAU/MAU Ratio (Stickiness)",
        url: "https://amplitude.com/",
        note: "قياس مدى اعتياد المستخدمين على العودة للمنتج من خلال مقارنة النشاط اليومي بالنشاط الشهري.",
      },
      {
        id: "knowledge-21",
        title: "Customer Lifetime Value (CLV / LTV)",
        url: "https://www.shopify.com/blog/customer-lifetime-value",
        note: "تقدير القيمة الاقتصادية التي يحققها العميل خلال علاقته بالمنتج أو الشركة.",
      },
      {
        id: "knowledge-22",
        title: "Customer Acquisition Cost (CAC)",
        url: "https://www.shopify.com/blog/customer-acquisition-cost",
        note: "حساب تكلفة اكتساب عميل جديد ومقارنة كفاءة قنوات التسويق والنمو.",
      },
      {
        id: "knowledge-23",
        title: "LTV to CAC Ratio",
        url: "https://www.shopify.com/blog/customer-lifetime-value",
        note: "تحليل العلاقة بين قيمة العميل وتكلفة اكتسابه لفهم استدامة نموذج النمو التجاري.",
      },
      {
        id: "knowledge-24",
        title: "Average Revenue Per User (ARPU)",
        url: "https://www.adjust.com/glossary/arpu/",
        note: "حساب متوسط الإيرادات الناتجة عن كل مستخدم خلال فترة زمنية محددة.",
      },
      {
        id: "knowledge-25",
        title: "Average Revenue Per Paying User (ARPPU)",
        url: "https://www.adjust.com/glossary/",
        note: "قياس متوسط الإيرادات لكل مستخدم يدفع فعليًا مع استبعاد المستخدمين غير المدفوعين.",
      },
      {
        id: "knowledge-26",
        title: "Monthly Recurring Revenue (MRR)",
        url: "https://www.paddle.com/resources/monthly-recurring-revenue",
        note: "حساب الإيرادات الشهرية المتكررة في نماذج الاشتراكات SaaS ومتابعة نمو الإيرادات.",
      },
      {
        id: "knowledge-27",
        title: "Annual Recurring Revenue (ARR)",
        url: "https://www.paddle.com/resources/annual-recurring-revenue",
        note: "قياس الإيرادات السنوية المتكررة والتنبؤ بأداء شركات الاشتراكات.",
      },
      {
        id: "knowledge-28",
        title: "Feature Adoption",
        url: "https://amplitude.com/",
        note: "قياس مدى اكتشاف المستخدمين للميزات الجديدة واستخدامها وتحديد الميزات ذات القيمة الأعلى.",
      },
      {
        id: "knowledge-29",
        title: "Feature Usage Analysis",
        url: "https://posthog.com/product-analytics",
        note: "تحليل معدل استخدام كل Feature وتكراره والشرائح الأكثر استفادة منه.",
      },
      {
        id: "knowledge-30",
        title: "Event Tracking & Instrumentation",
        url: "https://segment.com/academy/",
        note: "تصميم وتتبع User Events داخل المنتج وتحديد البيانات والخصائص التي يجب تسجيلها لتحليل السلوك.",
      },
      {
        id: "knowledge-31",
        title: "Event Taxonomy",
        url: "https://segment.com/academy/",
        note: "إنشاء نظام موحد لتسمية الأحداث وتصنيفها وتحديد Event Properties بما يضمن اتساق البيانات.",
      },
      {
        id: "knowledge-32",
        title: "Tracking Plan",
        url: "https://segment.com/academy/",
        note: "توثيق الأحداث المطلوب تتبعها وخصائصها ومصادرها وأهداف استخدامها التحليلية.",
      },
      {
        id: "knowledge-33",
        title: "Data Quality & Validation",
        url: "https://www.getdbt.com/",
        note: "التحقق من اكتمال البيانات ودقتها واتساقها واكتشاف أخطاء Event Tracking وData Collection.",
      },
      {
        id: "knowledge-34",
        title: "SQL Fundamentals",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
        note: "استخدام SELECT وWHERE وJOIN وGROUP BY وHAVING وSubqueries لاستخراج وتحليل بيانات المنتج.",
      },
      {
        id: "knowledge-35",
        title: "Advanced SQL & Window Functions",
        url: "https://mode.com/sql-tutorial/",
        note: "استخدام CTEs وWindow Functions وCASE WHEN وRanking Functions لتنفيذ تحليلات متقدمة.",
      },
      {
        id: "knowledge-36",
        title: "Database Fundamentals",
        url: "https://www.postgresql.org/docs/",
        note: "فهم الجداول والعلاقات والمفاتيح الأساسية والخارجية ومصادر البيانات المستخدمة في التحليل.",
      },
      {
        id: "knowledge-37",
        title: "Data Warehousing",
        url: "https://cloud.google.com/learn/what-is-a-data-warehouse",
        note: "فهم مستودعات البيانات وكيفية تجميع بيانات المنتج والعملاء والمعاملات في بيئة تحليلية موحدة.",
      },
      {
        id: "knowledge-38",
        title: "Data Modeling",
        url: "https://www.getdbt.com/",
        note: "تنظيم البيانات في Models قابلة لإعادة الاستخدام لتسهيل التحليل وإعداد التقارير.",
      },
      {
        id: "knowledge-39",
        title: "Statistics for Product Analytics",
        url: "https://www.khanacademy.org/math/statistics-probability",
        note: "فهم Descriptive Statistics وDistributions وVariance وStandard Deviation وProbability لدعم التحليل.",
      },
      {
        id: "knowledge-40",
        title: "Hypothesis Testing",
        url: "https://www.khanacademy.org/math/statistics-probability",
        note: "صياغة واختبار الفرضيات باستخدام Null Hypothesis وAlternative Hypothesis وP-value.",
      },
      {
        id: "knowledge-41",
        title: "A/B Testing",
        url: "https://www.optimizely.com/optimization-glossary/ab-testing/",
        note: "مقارنة نسختين من تجربة أو ميزة لمعرفة تأثير التغييرات على سلوك المستخدمين ومؤشرات النجاح.",
      },
      {
        id: "knowledge-42",
        title: "Experiment Design",
        url: "https://www.evanmiller.org/ab-testing/",
        note: "تصميم التجارب وتحديد Control Group وTreatment Group وPrimary Metric وExperiment Duration.",
      },
      {
        id: "knowledge-43",
        title: "Statistical Significance",
        url: "https://www.evanmiller.org/ab-testing/",
        note: "فهم الدلالة الإحصائية والتمييز بين النتائج الحقيقية والتغيرات الناتجة عن الصدفة.",
      },
      {
        id: "knowledge-44",
        title: "Sample Size & Statistical Power",
        url: "https://www.evanmiller.org/ab-testing/sample-size.html",
        note: "تحديد حجم العينة المناسب وقوة الاختبار لتقليل احتمالية الوصول إلى استنتاجات غير موثوقة.",
      },
      {
        id: "knowledge-45",
        title: "Confidence Intervals",
        url: "https://www.khanacademy.org/math/statistics-probability",
        note: "فهم نطاقات الثقة وتفسير مدى عدم اليقين المصاحب للتقديرات والنتائج الإحصائية.",
      },
      {
        id: "knowledge-46",
        title: "Correlation vs Causation",
        url: "https://www.khanacademy.org/math/statistics-probability",
        note: "التمييز بين الارتباط والسببية وتجنب تفسير العلاقات الإحصائية على أنها تأثير سببي مؤكد.",
      },
      {
        id: "knowledge-47",
        title: "Segmentation Analysis",
        url: "https://amplitude.com/",
        note: "تقسيم المستخدمين حسب السلوك أو المصدر أو الجهاز أو الاشتراك أو الخصائص الديموغرافية المتاحة.",
      },
      {
        id: "knowledge-48",
        title: "User Journey Analysis",
        url: "https://www.hotjar.com/user-journey/",
        note: "فهم رحلة المستخدم عبر نقاط الاتصال المختلفة واكتشاف العقبات ومراحل فقدان الاهتمام.",
      },
      {
        id: "knowledge-49",
        title: "Customer Feedback Analysis",
        url: "https://www.hotjar.com/",
        note: "تحليل استبيانات المستخدمين والملاحظات والتعليقات وربطها بالبيانات السلوكية.",
      },
      {
        id: "knowledge-50",
        title: "Qualitative & Quantitative Research",
        url: "https://www.nngroup.com/articles/which-ux-research-methods/",
        note: "التمييز بين البحث الكمي والكيفي والجمع بين User Interviews وSurveys وBehavioral Data لفهم المستخدم.",
      },
      {
        id: "knowledge-51",
        title: "Usability Metrics",
        url: "https://www.nngroup.com/articles/usability-metrics/",
        note: "قياس نجاح المستخدم في إتمام المهام والوقت المستغرق ومعدل الأخطاء ومستوى سهولة الاستخدام.",
      },
      {
        id: "knowledge-52",
        title: "Dashboard Design & Data Visualization",
        url: "https://www.tableau.com/learn/articles/data-visualization",
        note: "تصميم Dashboards تعرض مؤشرات المنتج بوضوح وتساعد أصحاب القرار على اكتشاف الاتجاهات والمشكلات.",
      },
      {
        id: "knowledge-53",
        title: "Product Analytics Reporting",
        url: "https://amplitude.com/",
        note: "إعداد تقارير دورية عن نمو المستخدمين والاحتفاظ والتحويلات واستخدام الميزات وأداء المنتج.",
      },
      {
        id: "knowledge-54",
        title: "Business Intelligence (BI)",
        url: "https://www.ibm.com/think/topics/business-intelligence",
        note: "فهم كيفية تحويل البيانات التشغيلية والتجارية إلى معلومات وتقارير تدعم القرارات الاستراتيجية.",
      },
      {
        id: "knowledge-55",
        title: "Product Growth Analysis",
        url: "https://www.reforge.com/",
        note: "تحليل محركات النمو واكتشاف فرص تحسين Acquisition وActivation وRetention وMonetization.",
      },
      {
        id: "knowledge-56",
        title: "Data Storytelling",
        url: "https://www.storytellingwithdata.com/",
        note: "تحويل نتائج التحليل إلى قصة واضحة تربط المشكلة بالأدلة والاستنتاجات والتوصيات القابلة للتنفيذ.",
      },
      {
        id: "knowledge-57",
        title: "Product Analytics vs Business Analytics",
        url: "https://amplitude.com/",
        note: "فهم الفرق بين تحليل سلوك المنتج واستخدامه وبين تحليل الأداء التجاري والتشغيلي للشركة.",
      },
      {
        id: "knowledge-58",
        title: "Product Analyst vs Data Analyst",
        url: "https://www.datacamp.com/",
        note: "فهم الاختلاف في نطاق العمل بين التحليل الموجه للمنتج والتحليل العام للبيانات.",
      },
      {
        id: "knowledge-59",
        title: "Agile & Scrum for Product Teams",
        url: "https://www.atlassian.com/agile",
        note: "فهم Sprint Planning وBacklog وUser Stories وكيفية تقديم التحليلات لدعم قرارات فريق المنتج.",
      },
      {
        id: "knowledge-60",
        title: "Privacy & Data Governance",
        url: "https://gdpr.eu/",
        note: "فهم مبادئ حماية البيانات والخصوصية والموافقة على التتبع وتقليل جمع البيانات وإدارة صلاحيات الوصول.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Paper Customer Feedback Forms",
          year: "قديمًا",
          url: "",
          note: "استبيانات ورقية لجمع آراء العملاء وقياس رضاهم عن المنتجات والخدمات، ثم تصنيف الإجابات يدويًا واستخراج المشكلات المتكررة.",
        },
        {
          id: "before-2",
          title: "Manual Usage Logs",
          year: "قديمًا",
          url: "",
          note: "سجلات يدوية لتوثيق استخدام المنتج والعمليات التي ينفذها العملاء، ومتابعة عدد مرات الاستخدام والأخطاء والشكاوى.",
        },
        {
          id: "before-3",
          title: "Focus Groups",
          year: "قديمًا",
          url: "",
          note: "جلسات نقاش مباشرة مع مجموعات من المستخدمين لفهم احتياجاتهم وتوقعاتهم وردود أفعالهم تجاه المنتج أو الخصائص الجديدة.",
        },
        {
          id: "before-4",
          title: "Manual Customer Interviews",
          year: "قديمًا",
          url: "",
          note: "مقابلات فردية مع العملاء لفهم دوافع الاستخدام ومشكلات تجربة المنتج والأسباب التي تجعلهم يستمرون أو يتوقفون عن استخدامه.",
        },
        {
          id: "before-5",
          title: "Paper Cohort Tracking",
          year: "قديمًا",
          url: "",
          note: "تقسيم العملاء إلى مجموعات حسب تاريخ التسجيل أو الشراء، ومتابعة استمرارهم في استخدام المنتج من خلال جداول وسجلات يدوية.",
        },
        {
          id: "before-6",
          title: "Manual A/B Testing",
          year: "قديمًا",
          url: "",
          note: "مقارنة نسختين من صفحة أو إعلان أو تجربة منتج باستخدام مجموعات مستخدمين منفصلة، ثم تسجيل النتائج ومقارنتها يدويًا.",
        },
        {
          id: "before-7",
          title: "Server Access Logs",
          year: "قبل انتشار منصات التحليل الحديثة",
          url: "",
          note: "تحليل سجلات خوادم الويب لفهم طلبات المستخدمين والصفحات التي يزورونها وأخطاء الوصول، قبل انتشار أدوات Product Analytics المتخصصة.",
        },
      ],

      beforeAI: [
        {
          id: "software-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل البيانات باستخدام Pivot Tables وFormulas وCharts وتنظيف البيانات وإعداد التقارير ومتابعة مؤشرات المنتج.",
        },
        {
          id: "software-2",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "استخدام البرمجة لتحليل البيانات وأتمتة المهام وتنفيذ التحليلات الإحصائية وبناء نماذج تحليلية.",
        },
        {
          id: "software-3",
          title: "MySQL",
          year: 1995,
          url: "https://www.mysql.com/",
          note: "التعامل مع قواعد البيانات العلائقية واستخراج بيانات المنتجات والعملاء والطلبات باستخدام SQL.",
        },
        {
          id: "software-4",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "نظام قواعد بيانات علائقية لتنفيذ الاستعلامات واستخراج وتحليل بيانات المستخدمين والمعاملات.",
        },
        {
          id: "software-5",
          title: "Microsoft SQL Server",
          year: 1989,
          url: "https://www.microsoft.com/en-us/sql-server",
          note: "إدارة قواعد البيانات وتنفيذ SQL Queries وتحليل البيانات التشغيلية والتجارية.",
        },
        {
          id: "software-6",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات ملفات التحليل والاستعلامات البرمجية وتتبع التعديلات.",
        },
        {
          id: "software-7",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل زيارات المواقع ومصادر اكتساب المستخدمين وسلوكهم وقياس التحويلات. تطور المنتج لاحقًا إلى Google Analytics 4.",
        },
        {
          id: "software-8",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تحليل البيانات ومشاركة التقارير وتنظيم جداول المؤشرات وإجراء الحسابات التعاونية.",
        },
        {
          id: "software-9",
          title: "NumPy",
          year: 2006,
          url: "https://numpy.org/",
          note: "تنفيذ العمليات العددية والإحصائية والتعامل مع المصفوفات والبيانات الرقمية باستخدام Python.",
        },
        {
          id: "software-10",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "إدارة SQL Scripts وPython Notebooks وAnalytics Projects والتعاون على ملفات التحليل.",
        },
        {
          id: "software-11",
          title: "Pandas",
          year: 2008,
          url: "https://pandas.pydata.org/",
          note: "تنظيف البيانات وتحويلها وتحليلها باستخدام DataFrames وعمليات التجميع والفلترة.",
        },
        {
          id: "software-12",
          title: "Mixpanel",
          year: 2009,
          url: "https://mixpanel.com/",
          note: "تحليل تفاعل المستخدمين وتتبع الأحداث وبناء Funnels وRetention Reports ومقارنة الشرائح.",
        },
        {
          id: "software-13",
          title: "Optimizely",
          year: 2009,
          url: "https://www.optimizely.com/",
          note: "إدارة تجارب A/B Testing وExperimentation وتحسين تجارب المستخدمين ومعدلات التحويل.",
        },
        {
          id: "software-14",
          title: "VWO",
          year: 2009,
          url: "https://vwo.com/",
          note: "تنفيذ A/B Testing وConversion Rate Optimization وتحليل سلوك المستخدمين.",
        },
        {
          id: "software-15",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "واجهة لإدارة قواعد البيانات وتنفيذ SQL Queries وفحص الجداول والعلاقات.",
        },
        {
          id: "software-16",
          title: "Segment",
          year: 2011,
          url: "https://segment.com/",
          note: "جمع بيانات المستخدمين والأحداث وتوحيدها وتوزيعها على أدوات التحليل والتسويق.",
        },
        {
          id: "software-17",
          title: "Google BigQuery",
          year: 2011,
          url: "https://cloud.google.com/bigquery",
          note: "مستودع بيانات سحابي لتحليل كميات كبيرة من بيانات المنتج باستخدام SQL وربط بيانات التحليل بمصادر أخرى.",
        },
        {
          id: "software-18",
          title: "SciPy",
          year: 2001,
          url: "https://scipy.org/",
          note: "تنفيذ التحليلات الإحصائية والاختبارات الرياضية المستخدمة في تحليل التجارب والبيانات.",
        },
        {
          id: "software-19",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "إنشاء Dashboards وتقارير تفاعلية وعرض مؤشرات أداء المنتج والاتجاهات والأنماط في البيانات.",
        },
        {
          id: "software-20",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "تنفيذ تحليلات البيانات والتجارب الإحصائية باستخدام Python وعرض النتائج بصورة تفاعلية.",
        },
        {
          id: "software-21",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة وتنفيذ Event Tracking وTracking Tags وربط تفاعلات المستخدمين بمنصات التحليل.",
        },
        {
          id: "software-22",
          title: "Amplitude",
          year: 2012,
          url: "https://amplitude.com/",
          note: "منصة Product Analytics لتحليل سلوك المستخدمين وFunnels وRetention وCohorts وUser Journeys.",
        },
        {
          id: "software-23",
          title: "Looker",
          year: 2012,
          url: "https://cloud.google.com/looker",
          note: "منصة BI لاستكشاف البيانات وبناء التقارير واستخدام نماذج بيانات موحدة داخل الشركات.",
        },
        {
          id: "software-24",
          title: "Mode Analytics",
          year: 2012,
          url: "https://mode.com/",
          note: "بيئة تحليل بيانات تجمع SQL وPython وData Visualization لإنتاج تقارير تحليلية.",
        },
        {
          id: "software-25",
          title: "Figma",
          year: 2012,
          url: "https://www.figma.com/",
          note: "مراجعة تصميمات المنتج وUser Flows وWireframes وربط أحداث التحليل بمراحل تجربة المستخدم.",
        },
        {
          id: "software-26",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "تنظيم مهام التحليل ومتابعة Product Backlog وتوثيق المتطلبات والتعاون مع فرق المنتج والتطوير.",
        },
        {
          id: "software-27",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق Tracking Plans وAnalysis Reports وExperiment Results وProduct Requirements.",
        },
        {
          id: "software-28",
          title: "Pendo",
          year: 2013,
          url: "https://www.pendo.io/",
          note: "تحليل استخدام المنتج وتتبع Feature Adoption وقياس تجربة المستخدم وإدارة Product Feedback.",
        },
        {
          id: "software-29",
          title: "Heap",
          year: 2013,
          url: "https://www.heap.io/",
          note: "تحليل سلوك المستخدمين واكتشاف التفاعلات داخل المنتج وبناء Behavioral Reports.",
        },
        {
          id: "software-30",
          title: "Apache Superset",
          year: 2015,
          url: "https://superset.apache.org/",
          note: "منصة مفتوحة المصدر لاستكشاف البيانات وبناء Dashboards وData Visualizations.",
        },
        {
          id: "software-31",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل البيانات وبناء Business Intelligence Dashboards ومتابعة KPIs ومؤشرات الأداء.",
        },
        {
          id: "software-32",
          title: "Metabase",
          year: 2014,
          url: "https://www.metabase.com/",
          note: "تحليل البيانات وإنشاء Dashboards واستعلامات SQL ومشاركة التقارير مع فرق العمل.",
        },
        {
          id: "software-33",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم تجربة المستخدم باستخدام Heatmaps وSession Recordings وSurveys وFeedback.",
        },
        {
          id: "software-34",
          title: "Fullstory",
          year: 2014,
          url: "https://www.fullstory.com/",
          note: "تحليل Digital Experience من خلال Session Replay وBehavioral Data واكتشاف نقاط الاحتكاك.",
        },
        {
          id: "software-35",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير مرئية تفاعلية وربط مصادر البيانات مثل GA4 وBigQuery وGoogle Sheets. كان اسمه سابقًا Google Data Studio.",
        },
        {
          id: "software-36",
          title: "Smartlook",
          year: 2016,
          url: "https://www.smartlook.com/",
          note: "تسجيل جلسات المستخدمين وتحليل Heatmaps وEvents داخل تطبيقات الويب والموبايل.",
        },
        {
          id: "software-37",
          title: "dbt",
          year: 2016,
          url: "https://www.getdbt.com/",
          note: "تحويل وتنظيم البيانات داخل Data Warehouse وإنشاء Data Models قابلة للاختبار وإعادة الاستخدام.",
        },
        {
          id: "software-38",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم وثائق التحليل وملاحظات الاجتماعات ومؤشرات المنتج وخطط التجارب ومشاركة المعرفة.",
        },
        {
          id: "software-39",
          title: "RudderStack",
          year: 2019,
          url: "https://www.rudderstack.com/",
          note: "جمع بيانات الأحداث وتوجيهها إلى مستودعات البيانات ومنصات Product Analytics.",
        },
        {
          id: "software-40",
          title: "Hex",
          year: 2019,
          url: "https://hex.tech/",
          note: "منصة تحليل بيانات تعاونية تجمع SQL وPython وNotebooks وInteractive Data Apps.",
        },
        {
          id: "software-41",
          title: "PostHog",
          year: 2020,
          url: "https://posthog.com/",
          note: "منصة تجمع Product Analytics وSession Replay وFeature Flags وA/B Testing.",
        },
        {
          id: "software-42",
          title: "GrowthBook",
          year: 2020,
          url: "https://www.growthbook.io/",
          note: "منصة Feature Flags وExperimentation لتشغيل التجارب وتحليل نتائجها إحصائيًا.",
        },
        {
          id: "software-43",
          title: "LaunchDarkly",
          year: 2014,
          url: "https://launchdarkly.com/",
          note: "إدارة Feature Flags والتحكم في إطلاق الميزات تدريجيًا واختبار التغييرات على شرائح المستخدمين.",
        },
        {
          id: "software-44",
          title: "Statsig",
          year: 2021,
          url: "https://www.statsig.com/",
          note: "تصميم وتشغيل A/B Tests وFeature Experiments وقياس تأثير التغييرات على المنتج.",
        },
        {
          id: "software-45",
          title: "Evan Miller A/B Testing Tools",
          year: "متاح حاليًا",
          url: "https://www.evanmiller.org/ab-testing/",
          note: "أدوات مساعدة لحساب Sample Size وتحليل الدلالة الإحصائية لنتائج التجارب.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل متطلبات المنتج وتفسير مؤشرات الأداء وكتابة SQL Queries وتلخيص نتائج التجارب وتحويل البيانات إلى Insights قابلة للنقاش.",
        },
        {
          id: "ai-2",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي لاقتراح وشرح SQL وPython وكتابة الأكواد المستخدمة في تحليل البيانات وأتمتة المهام.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل ملفات البيانات والتقارير والمستندات، والمساعدة في تفسير النتائج وصياغة الفرضيات وكتابة الاستعلامات البرمجية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات وتلخيص تقارير المنتج وكتابة SQL وPython وتفسير سلوك المستخدمين وصياغة توصيات مبنية على البيانات المتاحة.",
        },
        {
          id: "ai-5",
          title: "Hex Magic",
          year: 2023,
          url: "https://hex.tech/",
          note: "مساعد AI داخل بيئة تحليل البيانات يساعد على كتابة SQL وPython واستكشاف البيانات وشرح النتائج وتحويل التحليلات إلى تقارير تفاعلية.",
        },
        {
          id: "ai-6",
          title: "Amplitude AI",
          year: 2024,
          url: "https://amplitude.com/",
          note: "مساعدة فرق المنتج في استكشاف بيانات الاستخدام وطرح الأسئلة على بيانات التحليل واستخراج Insights وفهم أداء المنتج.",
        },
        {
          id: "ai-7",
          title: "Mixpanel Spark",
          year: 2024,
          url: "https://mixpanel.com/",
          note: "مساعد تحليلي يعتمد على اللغة الطبيعية لاستكشاف بيانات المنتج وطرح أسئلة عن سلوك المستخدمين وتحويلها إلى تحليلات وتقارير.",
        },
        {
          id: "ai-8",
          title: "Microsoft Copilot",
          year: 2023,
          url: "https://copilot.microsoft.com/",
          note: "المساعدة في تلخيص التقارير وتحليل المعلومات وصياغة الأفكار والتوصيات، مع الاستفادة من تكاملات Microsoft 365 المتاحة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Product Analytics Fundamentals",
        url: "https://amplitude.com/product-analytics",
        note: "اختيار منتج رقمي تجريبي وتحليل طريقة استخدامه وتحديد الأسئلة التي يحتاج Product Analyst للإجابة عنها باستخدام البيانات.",
      },
      {
        id: "practice-2",
        title: "Product Metrics Definition",
        url: "https://amplitude.com/blog/product-metrics",
        note: "تحديد مجموعة Product Metrics لمنتج رقمي مثل DAU وMAU وActivation Rate وRetention Rate وConversion Rate وChurn Rate.",
      },
      {
        id: "practice-3",
        title: "North Star Metric Framework",
        url: "https://amplitude.com/blog/north-star-metric",
        note: "اختيار North Star Metric لمنتج تجريبي وتحديد علاقتها بالقيمة التي يحصل عليها المستخدم والأهداف التجارية للشركة.",
      },
      {
        id: "practice-4",
        title: "Product Event Tracking Plan",
        url: "https://segment.com/academy/",
        note: "إنشاء Tracking Plan يحدد User Events وEvent Properties وUser Properties وأسماء الأحداث المطلوبة لتحليل رحلة المستخدم.",
      },
      {
        id: "practice-5",
        title: "Event Instrumentation",
        url: "https://posthog.com/docs/product-analytics",
        note: "تنفيذ Event Tracking داخل تطبيق تجريبي وتتبع أحداث مثل Sign Up وLogin وView Product وAdd to Cart وPurchase.",
      },
      {
        id: "practice-6",
        title: "SQL for Product Analytics",
        url: "https://mode.com/sql-tutorial/",
        note: "كتابة SQL Queries لتحليل المستخدمين والطلبات والأحداث واستخدام SELECT وJOIN وGROUP BY وCASE WHEN وCTEs.",
      },
      {
        id: "practice-7",
        title: "Advanced SQL Analysis",
        url: "https://www.postgresql.org/docs/current/tutorial-window.html",
        note: "استخدام Window Functions وRanking وLAG وLEAD وRunning Totals لتحليل سلوك المستخدمين والتغيرات عبر الزمن.",
      },
      {
        id: "practice-8",
        title: "Funnel Analysis",
        url: "https://amplitude.com/docs/analytics/charts/funnel-analysis",
        note: "تحليل Funnel لرحلة التسجيل أو الشراء وتحديد Conversion Rate وDrop-off Rate لكل خطوة واكتشاف أكبر نقاط فقدان المستخدمين.",
      },
      {
        id: "practice-9",
        title: "Cohort Analysis",
        url: "https://amplitude.com/docs/analytics/charts/retention-analysis",
        note: "تقسيم المستخدمين إلى Cohorts حسب تاريخ التسجيل أو مصدر الاكتساب أو سلوك الاستخدام ومقارنة أدائهم بمرور الوقت.",
      },
      {
        id: "practice-10",
        title: "Retention Analysis",
        url: "https://amplitude.com/docs/analytics/charts/retention-analysis",
        note: "حساب Day 1 وDay 7 وDay 30 Retention وتحليل أسباب عودة المستخدمين أو توقفهم عن استخدام المنتج.",
      },
      {
        id: "practice-11",
        title: "Churn Analysis",
        url: "https://posthog.com/product-analytics",
        note: "تحليل المستخدمين الذين توقفوا عن استخدام المنتج وتحديد أنماط الاستخدام السابقة وعوامل الارتباط بمغادرتهم.",
      },
      {
        id: "practice-12",
        title: "Activation Analysis",
        url: "https://amplitude.com/",
        note: "تحديد Activation Event وقياس الوقت اللازم للوصول إلى First Value وتحليل العوامل التي تساعد المستخدم على إكمال التفعيل.",
      },
      {
        id: "practice-13",
        title: "Feature Adoption Analysis",
        url: "https://amplitude.com/",
        note: "تحليل معدل اكتشاف واستخدام كل Feature ومقارنة الاستخدام بين شرائح المستخدمين وتحديد الميزات التي لا تحقق Adoption كافيًا.",
      },
      {
        id: "practice-14",
        title: "User Segmentation",
        url: "https://amplitude.com/docs/analytics",
        note: "تقسيم المستخدمين حسب Acquisition Channel وDevice وSubscription Plan وBehavior وتحليل الاختلافات بين الشرائح.",
      },
      {
        id: "practice-15",
        title: "User Journey Analysis",
        url: "https://posthog.com/docs/product-analytics",
        note: "رسم وتحليل المسارات التي يسلكها المستخدم داخل المنتج واكتشاف الخطوات التي تسبق التحويل أو الانسحاب.",
      },
      {
        id: "practice-16",
        title: "A/B Testing",
        url: "https://www.optimizely.com/optimization-glossary/ab-testing/",
        note: "تصميم تجربة تقارن بين نسختين من صفحة أو Feature وتحديد Control Group وVariant وPrimary Metric وSuccess Criteria.",
      },
      {
        id: "practice-17",
        title: "Experiment Analysis",
        url: "https://www.evanmiller.org/ab-testing/",
        note: "تحليل نتائج A/B Tests ومقارنة Conversion Rates وحساب Lift ومراجعة Statistical Significance قبل إصدار التوصية.",
      },
      {
        id: "practice-18",
        title: "Statistical Hypothesis Testing",
        url: "https://www.khanacademy.org/math/statistics-probability",
        note: "صياغة Null Hypothesis وAlternative Hypothesis واستخدام P-value وConfidence Intervals لتقييم نتائج التجارب.",
      },
      {
        id: "practice-19",
        title: "Product Revenue Analysis",
        url: "https://cloud.google.com/bigquery",
        note: "تحليل الإيرادات والاشتراكات والمدفوعات وحساب ARPU وARPPU وMRR وRevenue per Cohort.",
      },
      {
        id: "practice-20",
        title: "Customer Acquisition Analysis",
        url: "https://support.google.com/analytics/answer/12923437",
        note: "مقارنة Acquisition Channels وتحليل عدد المستخدمين والتحويلات وجودة المستخدمين المكتسبين من كل قناة.",
      },
      {
        id: "practice-21",
        title: "LTV & CAC Analysis",
        url: "https://www.shopify.com/blog/customer-lifetime-value",
        note: "حساب Customer Acquisition Cost وCustomer Lifetime Value ومقارنة كفاءة اكتساب العملاء بالقيمة التي يحققونها.",
      },
      {
        id: "practice-22",
        title: "Product Dashboard Development",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboard تعرض أهم Product KPIs مثل Active Users وRetention وConversion وRevenue وFeature Adoption.",
      },
      {
        id: "practice-23",
        title: "Product Analytics with Python",
        url: "https://www.kaggle.com/learn/pandas",
        note: "استخدام Python وPandas لتنظيف بيانات المستخدمين وتحليل الأحداث وإجراء Segmentation وCohort Analysis.",
      },
      {
        id: "practice-24",
        title: "Product Analytics with BigQuery",
        url: "https://cloud.google.com/bigquery/docs",
        note: "تحليل بيانات الأحداث واسعة النطاق باستخدام BigQuery وSQL واستخراج مؤشرات الاستخدام والتحويل والاحتفاظ.",
      },
      {
        id: "practice-25",
        title: "Product Data Quality Audit",
        url: "https://www.getdbt.com/",
        note: "مراجعة جودة بيانات المنتج واكتشاف Missing Events وDuplicate Events وInvalid Properties وInconsistent Tracking.",
      },
      {
        id: "practice-26",
        title: "Product Feedback Analysis",
        url: "https://www.hotjar.com/",
        note: "تحليل استبيانات المستخدمين والتعليقات وSession Recordings وربط الملاحظات النوعية بالبيانات السلوكية.",
      },
      {
        id: "practice-27",
        title: "Product Opportunity Analysis",
        url: "https://www.producttalk.org/",
        note: "تحديد فرص تحسين المنتج من خلال الجمع بين User Behavior وCustomer Feedback وBusiness Impact.",
      },
      {
        id: "practice-28",
        title: "Product Performance Benchmarking",
        url: "https://www.reforge.com/",
        note: "مقارنة أداء المنتج عبر الفترات الزمنية والشرائح المختلفة وتحليل التغيرات في Activation وRetention وEngagement.",
      },
      {
        id: "practice-29",
        title: "Product Analytics Case Study",
        url: "https://www.kaggle.com/datasets",
        note: "اختيار Dataset لمنتج رقمي وتحليل رحلة المستخدم وتحديد مؤشرات الأداء واكتشاف مشكلات النمو وتقديم توصيات مدعومة بالبيانات.",
      },
      {
        id: "practice-30",
        title: "End-to-End Product Analytics Project",
        url: "https://github.com/",
        note: "تنفيذ مشروع متكامل يبدأ بتصميم Tracking Plan وجمع بيانات المستخدمين وتحليلها باستخدام SQL وإنشاء Dashboard وتقديم Product Insights وتوصيات تنفيذية موثقة على GitHub.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Missing Tracking Events",
        url: "https://segment.com/academy/",
        note: "التحقق من Event Tracking Implementation ومراجعة Tracking Plan وEvent Logs ومقارنة الأحداث المتوقعة بالأحداث المسجلة لتحديد سبب فقدان البيانات.",
      },
      {
        id: "troubleshooting-2",
        title: "Duplicate Events",
        url: "https://posthog.com/docs/product-analytics",
        note: "اكتشاف تسجيل نفس الحدث أكثر من مرة بسبب تكرار Event Listeners أو إعادة إرسال Requests أو أخطاء Instrumentation ومراجعة آليات Deduplication.",
      },
      {
        id: "troubleshooting-3",
        title: "Incorrect Event Properties",
        url: "https://segment.com/academy/",
        note: "مراجعة Event Properties وData Types وNaming Conventions والتأكد من إرسال القيم الصحيحة مع كل حدث.",
      },
      {
        id: "troubleshooting-4",
        title: "Inconsistent Event Naming",
        url: "https://segment.com/academy/",
        note: "اكتشاف اختلاف أسماء الأحداث بين أجزاء المنتج مثل Sign Up وSignup وUser Registered وتوحيد Event Taxonomy.",
      },
      {
        id: "troubleshooting-5",
        title: "User Identity Mismatch",
        url: "https://posthog.com/docs/product-analytics/identify",
        note: "التحقق من User ID وAnonymous ID وآلية Identify وربط جلسات المستخدم قبل تسجيل الدخول وبعده لمنع تقسيم المستخدم الواحد إلى هويات متعددة.",
      },
      {
        id: "troubleshooting-6",
        title: "Incorrect DAU / MAU Numbers",
        url: "https://amplitude.com/",
        note: "مراجعة تعريف Active User والفترة الزمنية والمنطقة الزمنية وطرق إزالة المستخدمين المكررين والتأكد من اتساق شروط الحساب.",
      },
      {
        id: "troubleshooting-7",
        title: "Sudden Drop in Conversion Rate",
        url: "https://amplitude.com/docs/analytics/charts/funnel-analysis",
        note: "تحليل Funnel خطوة بخطوة ومقارنة النتائج بالفترات السابقة وتقسيم المستخدمين حسب Device وAcquisition Channel لتحديد مصدر الانخفاض.",
      },
      {
        id: "troubleshooting-8",
        title: "Unexpected Increase in Conversion Rate",
        url: "https://amplitude.com/",
        note: "التحقق من صحة Tracking Events وDenominator وFiltering Rules والتأكد من أن الارتفاع ليس نتيجة Duplicate Events أو تغيير في تعريف التحويل.",
      },
      {
        id: "troubleshooting-9",
        title: "High Funnel Drop-off",
        url: "https://amplitude.com/docs/analytics/charts/funnel-analysis",
        note: "تحديد الخطوة التي يفقد عندها المستخدمون ومقارنة Drop-off حسب الشريحة والجهاز ومراجعة تجربة المستخدم والأحداث المرتبطة بالمرحلة.",
      },
      {
        id: "troubleshooting-10",
        title: "Unexpected Retention Decline",
        url: "https://amplitude.com/docs/analytics/charts/retention-analysis",
        note: "مراجعة Cohort Definitions وRetention Criteria ومقارنة مجموعات التسجيل المختلفة والتحقق من تغييرات المنتج أو مصادر الاكتساب.",
      },
      {
        id: "troubleshooting-11",
        title: "Incorrect Cohort Analysis",
        url: "https://amplitude.com/docs/analytics/charts/retention-analysis",
        note: "مراجعة Cohort Entry Conditions وTime Windows وUser Identification والتأكد من عدم خلط المستخدمين بين المجموعات.",
      },
      {
        id: "troubleshooting-12",
        title: "Unexpected Churn Increase",
        url: "https://posthog.com/product-analytics",
        note: "تحليل Churned Users ومقارنة سلوكهم السابق بالمستخدمين المستمرين ومراجعة تغييرات الأسعار والمنتج وتجربة الاستخدام.",
      },
      {
        id: "troubleshooting-13",
        title: "Low Activation Rate",
        url: "https://amplitude.com/",
        note: "مراجعة تعريف Activation Event وتحليل خطوات Onboarding والوقت اللازم للوصول إلى First Value واكتشاف العوائق أمام المستخدم الجديد.",
      },
      {
        id: "troubleshooting-14",
        title: "Low Feature Adoption",
        url: "https://amplitude.com/",
        note: "التحقق من وصول المستخدمين إلى Feature ومدى وضوحها وتحليل Usage Frequency وAdoption Rate حسب الشرائح المختلفة.",
      },
      {
        id: "troubleshooting-15",
        title: "Sudden Traffic or User Spike",
        url: "https://support.google.com/analytics/answer/12923437",
        note: "مراجعة Acquisition Sources وCampaigns وTracking Changes وBot Traffic للتأكد من أن الزيادة تمثل مستخدمين حقيقيين.",
      },
      {
        id: "troubleshooting-16",
        title: "GA4 and Product Analytics Data Mismatch",
        url: "https://support.google.com/analytics/",
        note: "مقارنة Event Definitions وAttribution Settings وConsent Rules وTime Zones وCounting Methods بين منصات التحليل المختلفة.",
      },
      {
        id: "troubleshooting-17",
        title: "BigQuery and Analytics Data Mismatch",
        url: "https://cloud.google.com/bigquery/docs",
        note: "مراجعة Data Export Completeness وEvent Schemas وSQL Filters وData Processing Delays ومقارنة النتائج على نفس نطاق البيانات.",
      },
      {
        id: "troubleshooting-18",
        title: "SQL Query Returns Duplicate Rows",
        url: "https://mode.com/sql-tutorial/",
        note: "مراجعة JOIN Conditions وTable Relationships وPrimary Keys وتحديد ما إذا كان التكرار ناتجًا عن One-to-Many Relationships أو بيانات مكررة.",
      },
      {
        id: "troubleshooting-19",
        title: "SQL Query Returns Missing Data",
        url: "https://mode.com/sql-tutorial/",
        note: "مراجعة WHERE Conditions وNULL Values وJOIN Types وDate Filters والتأكد من عدم استبعاد سجلات مطلوبة.",
      },
      {
        id: "troubleshooting-20",
        title: "Incorrect SQL Aggregations",
        url: "https://www.postgresql.org/docs/current/tutorial-agg.html",
        note: "التحقق من مستوى التجميع Grain واستخدام COUNT وCOUNT DISTINCT وSUM وGROUP BY بطريقة لا تؤدي إلى Double Counting.",
      },
      {
        id: "troubleshooting-21",
        title: "Timezone and Date Boundary Errors",
        url: "https://cloud.google.com/bigquery/docs/reference/standard-sql/date_functions",
        note: "مراجعة UTC وLocal Time وDate Boundaries والتأكد من توحيد المنطقة الزمنية عند حساب Daily وWeekly وMonthly Metrics.",
      },
      {
        id: "troubleshooting-22",
        title: "Null and Missing Values",
        url: "https://pandas.pydata.org/docs/user_guide/missing_data.html",
        note: "تحليل القيم المفقودة وتحديد ما إذا كانت ناتجة عن Tracking Issues أو اختيارات المستخدم أو مشكلات Data Pipeline قبل معالجتها.",
      },
      {
        id: "troubleshooting-23",
        title: "A/B Test Inconclusive Results",
        url: "https://www.evanmiller.org/ab-testing/",
        note: "مراجعة Sample Size وStatistical Power وExperiment Duration وBaseline Conversion Rate لتحديد سبب عدم كفاية الأدلة.",
      },
      {
        id: "troubleshooting-24",
        title: "A/B Test Sample Ratio Mismatch (SRM)",
        url: "https://www.statsig.com/",
        note: "التحقق من توزيع المستخدمين بين Control وTreatment ومراجعة Randomization وAssignment Logic قبل تفسير نتائج التجربة.",
      },
      {
        id: "troubleshooting-25",
        title: "A/B Test False Positive",
        url: "https://www.evanmiller.org/ab-testing/",
        note: "مراجعة Multiple Comparisons وRepeated Peeking وP-hacking والتأكد من الالتزام بمنهجية التجربة ومعايير الحكم المحددة مسبقًا.",
      },
      {
        id: "troubleshooting-26",
        title: "Conflicting Product Metrics",
        url: "https://amplitude.com/blog/product-metrics",
        note: "مراجعة اختلاف Metric Definitions وFilters وCalculation Logic ومصادر البيانات وتوحيد تعريف المؤشرات بين الفرق.",
      },
      {
        id: "troubleshooting-27",
        title: "Dashboard Shows Outdated Data",
        url: "https://cloud.google.com/bigquery/docs",
        note: "مراجعة Data Refresh Schedule وETL Jobs وCaching وData Pipeline Status لتحديد سبب تأخر تحديث التقارير.",
      },
      {
        id: "troubleshooting-28",
        title: "Incorrect Revenue Metrics",
        url: "https://www.paddle.com/resources/monthly-recurring-revenue",
        note: "مراجعة Refunds وDiscounts وFailed Payments وSubscription Status وRevenue Recognition Rules قبل اعتماد مؤشرات الإيرادات.",
      },
      {
        id: "troubleshooting-29",
        title: "Attribution Discrepancies",
        url: "https://support.google.com/analytics/answer/10596866",
        note: "مراجعة Attribution Models وConversion Windows وUTM Parameters وCross-Device Tracking لفهم اختلاف نسب التحويل بين القنوات.",
      },
      {
        id: "troubleshooting-30",
        title: "Low Data Quality",
        url: "https://www.getdbt.com/",
        note: "تنفيذ Data Quality Checks واكتشاف Missing Records وDuplicate Records وInvalid Values ووضع اختبارات تمنع تكرار المشكلة.",
      },
      {
        id: "troubleshooting-31",
        title: "Correlation Mistaken for Causation",
        url: "https://www.khanacademy.org/math/statistics-probability",
        note: "مراجعة العوامل الخارجية والمتغيرات المتداخلة وعدم اعتبار الارتباط بين متغيرين دليلًا كافيًا على وجود علاقة سببية.",
      },
      {
        id: "troubleshooting-32",
        title: "Conflicting Data Sources",
        url: "https://www.getdbt.com/",
        note: "تحديد Source of Truth لكل Metric ومراجعة Data Ownership وTransformation Logic وطرق توحيد البيانات بين الأنظمة.",
      },
      {
        id: "troubleshooting-33",
        title: "Misleading Product Insights",
        url: "https://www.storytellingwithdata.com/",
        note: "مراجعة حجم العينة والشرائح والفترة الزمنية والسياق التجاري قبل تحويل الملاحظات الرقمية إلى استنتاجات أو توصيات.",
      },
      {
        id: "troubleshooting-34",
        title: "Dashboard Performance Issues",
        url: "https://cloud.google.com/bigquery/docs/best-practices-performance-overview",
        note: "تحليل بطء الاستعلامات وحجم البيانات وطرق التجميع واستخدام Pre-aggregation وQuery Optimization لتحسين أداء التقارير.",
      },
      {
        id: "troubleshooting-35",
        title: "Privacy and Consent Tracking Issues",
        url: "https://support.google.com/analytics/answer/10000067",
        note: "مراجعة Consent Management وTracking Permissions وData Collection Policies لتحديد تأثير إعدادات الخصوصية على اكتمال البيانات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة Product KPIs",
          url: "https://amplitude.com/blog/product-metrics",
          note: "بدء اليوم بمراجعة مؤشرات المنتج مثل DAU وMAU وActivation Rate وRetention وConversion Rate ومقارنتها بالفترات السابقة.",
        },
        {
          id: "junior-day-2",
          title: "Daily Product Team Standup",
          url: "https://www.atlassian.com/agile/scrum/standups",
          note: "حضور الاجتماع اليومي مع Product Manager وData Analyst وDevelopers لمناقشة المهام الحالية ونتائج التحليلات والمشكلات التي تحتاج إلى بيانات.",
        },
        {
          id: "junior-day-3",
          title: "مراجعة Event Tracking",
          url: "https://segment.com/academy/",
          note: "التأكد من تسجيل الأحداث المطلوبة داخل المنتج مثل Sign Up وLogin وAdd to Cart وPurchase ومراجعة Event Properties.",
        },
        {
          id: "junior-day-4",
          title: "استخراج بيانات المستخدمين باستخدام SQL",
          url: "https://mode.com/sql-tutorial/",
          note: "كتابة SQL Queries لاستخراج بيانات المستخدمين والجلسات والطلبات والأحداث المطلوبة للإجابة عن أسئلة فريق المنتج.",
        },
        {
          id: "junior-day-5",
          title: "تحليل User Behavior",
          url: "https://amplitude.com/product-analytics",
          note: "مراجعة كيفية تفاعل المستخدمين مع المنتج وتحديد الصفحات والوظائف الأكثر استخدامًا والسلوكيات غير المعتادة.",
        },
        {
          id: "junior-day-6",
          title: "تحليل Conversion Funnel",
          url: "https://amplitude.com/docs/analytics/charts/funnel-analysis",
          note: "تحليل رحلة المستخدم من التسجيل إلى إتمام الإجراء المستهدف وتحديد خطوات Drop-off ومعدلات التحويل بين المراحل.",
        },
        {
          id: "junior-day-7",
          title: "تحليل Retention & Cohorts",
          url: "https://amplitude.com/docs/analytics/charts/retention-analysis",
          note: "مقارنة المستخدمين الجدد والقدامى وتحليل Day 1 وDay 7 وDay 30 Retention وتحديد اختلاف سلوك مجموعات المستخدمين.",
        },
        {
          id: "junior-day-8",
          title: "تحليل Feature Adoption",
          url: "https://posthog.com/docs/product-analytics",
          note: "مراجعة استخدام الميزات المختلفة وتحديد عدد المستخدمين الذين جربوا كل Feature ومعدل تكرار الاستخدام.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة Customer Feedback",
          url: "https://www.hotjar.com/",
          note: "قراءة User Feedback وSurvey Responses ومراجعة Session Recordings لفهم المشكلات التي يواجهها المستخدمون وربطها بالبيانات.",
        },
        {
          id: "junior-day-10",
          title: "إعداد Product Dashboard",
          url: "https://lookerstudio.google.com/",
          note: "تحديث Dashboard الخاصة بالمنتج وإضافة المؤشرات المطلوبة وتنظيم الرسوم البيانية ومراجعة صحة الأرقام.",
        },
        {
          id: "junior-day-11",
          title: "مناقشة نتائج التحليل مع Product Manager",
          url: "https://www.atlassian.com/agile/product-management",
          note: "عرض النتائج الأولية ومناقشة أسباب تغير المؤشرات وتوضيح الأسئلة التي تحتاج إلى تحليل إضافي قبل اتخاذ القرار.",
        },
        {
          id: "junior-day-12",
          title: "إعداد Product Analytics Report",
          url: "https://www.tableau.com/learn/articles/data-visualization",
          note: "إعداد تقرير يتضمن المؤشرات الرئيسية والاتجاهات الملحوظة والمشكلات المكتشفة والأدلة الرقمية والتوصيات الأولية.",
        },
        {
          id: "junior-day-13",
          title: "مراجعة Data Quality",
          url: "https://www.getdbt.com/",
          note: "التحقق من اكتمال البيانات واكتشاف Duplicate Events وMissing Values وأخطاء التسجيل وإبلاغ الفريق بالمشكلات.",
        },
        {
          id: "junior-day-14",
          title: "توثيق التحليلات والنتائج",
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق SQL Queries وMetric Definitions وAnalysis Findings وDashboard Updates لتسهيل مراجعتها وإعادة استخدامها.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "مراجعة Product Performance",
          url: "https://amplitude.com/",
          note: "مراجعة الأداء العام للمنتج ومقارنة North Star Metric وActivation وRetention وEngagement وRevenue بالأهداف الاستراتيجية.",
        },
        {
          id: "senior-day-2",
          title: "Product Leadership Standup",
          url: "https://www.atlassian.com/agile/scrum/standups",
          note: "المشاركة في اجتماعات Product وData وEngineering ومناقشة التغيرات المهمة في المؤشرات والمشكلات التي تؤثر على قرارات المنتج.",
        },
        {
          id: "senior-day-3",
          title: "تحليل Product Growth Drivers",
          url: "https://www.reforge.com/",
          note: "تحديد العوامل التي تقود نمو المنتج وتحليل مساهمة Acquisition وActivation وRetention وMonetization في الأداء التجاري.",
        },
        {
          id: "senior-day-4",
          title: "Investigating Metric Anomalies",
          url: "https://amplitude.com/",
          note: "التحقيق في التغيرات غير المعتادة في Product Metrics مثل انخفاض Conversion أو ارتفاع Churn وتحديد الأسباب المحتملة باستخدام Segmentation وCohort Analysis.",
        },
        {
          id: "senior-day-5",
          title: "Advanced Product Analytics",
          url: "https://cloud.google.com/bigquery",
          note: "تنفيذ تحليلات متقدمة باستخدام SQL وBigQuery وPython للإجابة عن أسئلة معقدة تتعلق بسلوك المستخدمين والنمو والإيرادات.",
        },
        {
          id: "senior-day-6",
          title: "Product Experimentation Review",
          url: "https://www.statsig.com/",
          note: "مراجعة التجارب الحالية وتقييم Hypotheses وExperiment Design وSample Size وStatistical Power ومدى موثوقية النتائج.",
        },
        {
          id: "senior-day-7",
          title: "A/B Test Results & Decision Making",
          url: "https://www.optimizely.com/optimization-glossary/ab-testing/",
          note: "تحليل نتائج التجارب ومقارنة Control وTreatment وتقييم Statistical Significance وBusiness Impact وتقديم قرار بشأن إطلاق التغيير أو تعديله أو إيقافه.",
        },
        {
          id: "senior-day-8",
          title: "Product Opportunity Assessment",
          url: "https://www.producttalk.org/",
          note: "تحليل فرص تطوير المنتج بالجمع بين Quantitative Data وCustomer Feedback وMarket Insights وتقدير حجم الفرصة والقيمة المتوقعة.",
        },
        {
          id: "senior-day-9",
          title: "Stakeholder Decision Meeting",
          url: "https://www.mindtheproduct.com/",
          note: "عرض التحليلات على Product Managers وHead of Product وBusiness Stakeholders وتحويل النتائج إلى قرارات واضحة بشأن الأولويات والاستثمارات.",
        },
        {
          id: "senior-day-10",
          title: "Product Roadmap Analytics",
          url: "https://www.atlassian.com/agile/product-management/roadmaps",
          note: "دعم Product Roadmap بالبيانات وتقييم المبادرات والميزات المقترحة حسب User Impact وBusiness Value وExpected Outcomes.",
        },
        {
          id: "senior-day-11",
          title: "Product Monetization Analysis",
          url: "https://www.paddle.com/resources",
          note: "تحليل Subscription Conversion وMRR وARR وARPU وLTV وPricing Performance وتحديد فرص تحسين الإيرادات ونموذج تحقيق الدخل.",
        },
        {
          id: "senior-day-12",
          title: "Customer Segmentation Strategy",
          url: "https://amplitude.com/",
          note: "تحديد الشرائح الأكثر قيمة للمنتج وتحليل اختلاف الاحتياجات والسلوك ومعدلات الاحتفاظ والإيرادات بين Customer Segments.",
        },
        {
          id: "senior-day-13",
          title: "Data Tracking Governance",
          url: "https://segment.com/academy/",
          note: "مراجعة Tracking Architecture وEvent Taxonomy وMetric Definitions والتأكد من وجود معايير موحدة لجمع بيانات المنتج واستخدامها.",
        },
        {
          id: "senior-day-14",
          title: "Data Quality & Analytics Infrastructure",
          url: "https://www.getdbt.com/",
          note: "مراجعة Data Pipelines وData Models وData Quality Tests والتنسيق مع Data Engineers لمعالجة المشكلات التي تؤثر على موثوقية التحليلات.",
        },
        {
          id: "senior-day-15",
          title: "Executive Product Performance Report",
          url: "https://www.tableau.com/",
          note: "إعداد تقرير للإدارة التنفيذية يوضح Product Performance وGrowth Trends وBusiness Impact والمخاطر والفرص والتوصيات الاستراتيجية.",
        },
        {
          id: "senior-day-16",
          title: "Product Analytics Roadmap",
          url: "https://amplitude.com/",
          note: "وضع خطة تطوير منظومة Product Analytics وتحديد أولويات Instrumentation وDashboards وExperimentation وData Infrastructure والقدرات التحليلية المطلوبة.",
        },
        {
          id: "senior-day-17",
          title: "Mentoring Product Analysts",
          url: "https://www.productschool.com/",
          note: "مراجعة تحليلات أعضاء الفريق وSQL Queries وDashboards ومساعدتهم على تحسين منهجية التفكير وصياغة Hypotheses وتقديم Insights دقيقة.",
        },
        {
          id: "senior-day-18",
          title: "Cross-Functional Product Strategy Review",
          url: "https://www.mindtheproduct.com/",
          note: "التعاون مع Product وMarketing وSales وFinance وEngineering لربط بيانات المنتج بالأهداف التجارية وتحديد القرارات التي تحقق أكبر قيمة للشركة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Product Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي لجمع وفهم المعلومات المتعلقة بالمنتج والسوق والمستخدمين، وصياغة أسئلة تحليلية تساعد Product Analyst على اكتشاف فرص النمو والمشكلات.",
          days: [
            {
              id: "ai-research-1",
              title: "AI-Assisted Product Metrics Research",
              url: "https://chatgpt.com/",
              note: "استخدام ChatGPT أو Claude لفهم Product Metrics مثل Activation وRetention وChurn وLTV وConversion، ومراجعة طرق حسابها وتحديد المؤشرات الأنسب لطبيعة المنتج. يجب التأكد من Metric Definitions ومصادر البيانات قبل اعتماد أي حساب.",
            },
            {
              id: "ai-research-2",
              title: "Researching Product Analytics Benchmarks",
              url: "https://www.perplexity.ai/",
              note: "استخدام Perplexity للبحث عن تقارير ودراسات ومؤشرات مقارنة تخص نوع المنتج أو الصناعة، مثل معدلات الاحتفاظ والتحويل، مع مراجعة المصادر الأصلية وتاريخ البيانات قبل استخدام أي Benchmark.",
            },
            {
              id: "ai-research-3",
              title: "AI-Assisted Customer Feedback Research",
              url: "https://www.anthropic.com/claude",
              note: "تحليل مجموعات من تعليقات العملاء وSurvey Responses وSupport Tickets باستخدام Claude لاستخراج الموضوعات المتكررة والشكاوى والاحتياجات غير الملباة، مع الحفاظ على خصوصية بيانات المستخدمين.",
            },
            {
              id: "ai-research-4",
              title: "Competitor Product Experience Research",
              url: "https://chatgpt.com/",
              note: "استخدام AI لتنظيم المعلومات المتاحة عن منتجات المنافسين ومقارنة Features وPricing وOnboarding وUser Experience، وتحويل الملاحظات إلى أسئلة يمكن اختبارها ببيانات المنتج الفعلية.",
            },
            {
              id: "ai-research-5",
              title: "Generating Product Analytics Hypotheses",
              url: "https://www.anthropic.com/claude",
              note: "تقديم مشكلة أو تغير في Product Metrics إلى AI لمساعدته في اقتراح Hypotheses متعددة، مثل أسباب انخفاض Activation أو ارتفاع Churn، ثم تحديد البيانات المطلوبة لاختبار كل فرضية بدل اعتبار اقتراحات AI حقائق.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Product Data Analysis",
          description:
            "مساعدة Product Analyst في كتابة الاستعلامات وتحليل سلوك المستخدمين واكتشاف الأنماط وتفسير نتائج التجارب، مع مراجعة صحة الحسابات والاستنتاجات.",
          days: [
            {
              id: "ai-analysis-1",
              title: "AI-Assisted SQL Query Generation",
              url: "https://www.chatgpt.com/",
              note: "استخدام ChatGPT أو Claude لتحويل سؤال تحليلي إلى SQL Query، مثل حساب Conversion Rate أو استخراج Cohorts أو تحليل المستخدمين الذين توقفوا عند خطوة معينة. يراجع المحلل Joins وFilters وDate Ranges وAggregation قبل تنفيذ الاستعلام.",
            },
            {
              id: "ai-analysis-2",
              title: "AI-Assisted Funnel Analysis",
              url: "https://amplitude.com/docs/analytics/charts/funnel-analysis",
              note: "استخدام AI للمساعدة في تفسير بيانات Funnel Analysis وتحديد المراحل التي يحدث عندها أكبر Drop-off واقتراح Segments تستحق الفحص، ثم التحقق من النتائج داخل Amplitude أو أداة التحليل المستخدمة.",
            },
            {
              id: "ai-analysis-3",
              title: "AI-Assisted Cohort & Retention Analysis",
              url: "https://posthog.com/docs/product-analytics",
              note: "تحليل Cohort Data بمساعدة AI لمقارنة سلوك المستخدمين حسب تاريخ التسجيل أو Acquisition Channel أو Feature Usage، واكتشاف الاختلافات في Retention وEngagement بين المجموعات.",
            },
            {
              id: "ai-analysis-4",
              title: "Product Metrics Anomaly Investigation",
              url: "https://cloud.google.com/bigquery/docs",
              note: "استخدام AI للمساعدة في كتابة استعلامات BigQuery وفحص التغيرات غير المعتادة في المؤشرات، وتقسيم النتائج حسب Platform وCountry وDevice وAcquisition Channel للوصول إلى احتمالات تفسيرية قابلة للاختبار.",
            },
            {
              id: "ai-analysis-5",
              title: "AI-Assisted A/B Test Interpretation",
              url: "https://www.statsig.com/",
              note: "استخدام AI لتنظيم نتائج A/B Tests وشرح الفرق بين Control وTreatment وتلخيص Confidence Intervals وStatistical Significance وSample Size. لا يعتمد المحلل على تفسير AI وحده؛ بل يتحقق من المنهج الإحصائي ومخاطر Multiple Testing ومدة التجربة.",
            },
            {
              id: "ai-analysis-6",
              title: "Customer Segmentation Analysis",
              url: "https://www.amplitude.com/",
              note: "استخدام AI للمساعدة في تحديد شرائح المستخدمين ذات السلوك المختلف، مثل Power Users وNew Users وAt-Risk Users، واقتراح طرق مقارنة Engagement وRetention وRevenue بين الشرائح.",
            },
            {
              id: "ai-analysis-7",
              title: "AI-Assisted Product Insight Generation",
              url: "https://www.anthropic.com/claude",
              note: "تقديم نتائج التحليل والجداول إلى Claude لصياغة Insights تربط بين التغيرات الرقمية وسلوك المستخدمين، مع الفصل بين ما تثبته البيانات وما يمثل تفسيرًا أو فرضية تحتاج إلى تحقيق إضافي.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Product Analytics Production",
          description:
            "استخدام AI لإنتاج المخرجات اليومية للمحلل، مثل SQL Queries وAnalysis Reports وDashboards وExperiment Documents والعروض التنفيذية.",
          days: [
            {
              id: "ai-production-1",
              title: "Generating SQL Analysis Scripts",
              url: "https://www.cursor.com/",
              note: "استخدام Cursor أو GitHub Copilot للمساعدة في كتابة وتحسين SQL Scripts المستخدمة في التحليلات المتكررة، وتنظيم الاستعلامات وإضافة Comments وشرح منطق الحسابات، مع اختبار النتائج على البيانات الفعلية.",
            },
            {
              id: "ai-production-2",
              title: "AI-Assisted Product Dashboard Creation",
              url: "https://www.looker.com/",
              note: "استخدام Gemini في بيئة Looker أو AI Coding Assistants للمساعدة في تصميم Dashboard Structure وMetric Descriptions وVisualization Logic، ثم بناء الرسوم والمؤشرات داخل أداة BI ومراجعة تطابقها مع مصادر البيانات.",
            },
            {
              id: "ai-production-3",
              title: "Automated Product Analytics Reporting",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "استخدام Copilot في Power BI للمساعدة في إنشاء وتفسير التقارير والمرئيات وصياغة ملخصات لأداء المنتج، مع التأكد من صحة DAX Measures وFilters وسياق كل مؤشر قبل مشاركة التقرير.",
            },
            {
              id: "ai-production-4",
              title: "AI-Assisted Experiment Documentation",
              url: "https://www.statsig.com/",
              note: "استخدام AI لإعداد Experiment Brief يتضمن Hypothesis وControl وTreatment وPrimary Metric وGuardrail Metrics وSuccess Criteria، وتنظيم النتائج بعد انتهاء التجربة لتسهيل مراجعتها واتخاذ القرار.",
            },
            {
              id: "ai-production-5",
              title: "Preparing Executive Product Insights",
              url: "https://www.gamma.app/",
              note: "استخدام Gamma أو ChatGPT لتحويل نتائج التحليل إلى عرض تقديمي للإدارة يتضمن Product Performance وGrowth Trends وKey Findings وBusiness Impact والتوصيات، مع مراجعة الأرقام والرسائل قبل العرض.",
            },
            {
              id: "ai-production-6",
              title: "Product Analytics Documentation",
              url: "https://www.atlassian.com/software/confluence",
              note: "استخدام Atlassian Intelligence أو AI Assistants للمساعدة في توثيق Metric Definitions وSQL Logic وEvent Tracking Requirements وAnalysis Findings، مع مراجعة التوثيق واعتماده من الفريق المسؤول.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Product Analytics Automation",
          description:
            "أتمتة المهام المتكررة في جمع البيانات ومراقبة المؤشرات وإعداد التقارير وإرسال التنبيهات، بحيث يركز Product Analyst على التحقيق والتحليل واتخاذ القرارات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Product KPI Reports",
              url: "https://n8n.io/",
              note: "إنشاء Workflow باستخدام n8n لجمع مؤشرات المنتج من APIs أو Data Warehouse في مواعيد محددة، ثم تجهيز ملخص يومي أو أسبوعي وإرساله إلى Slack أو البريد الإلكتروني بعد التحقق من اكتمال البيانات.",
            },
            {
              id: "ai-automation-2",
              title: "Product Metrics Anomaly Alerts",
              url: "https://grafana.com/",
              note: "إعداد Alerts لمراقبة مؤشرات مثل Conversion وError Rate وActive Users، وربط التنبيهات بـ Slack أو أدوات التواصل. يمكن إضافة AI لتلخيص التنبيه واقتراح نقاط التحقيق، دون اعتباره بديلًا عن التحقق من السبب.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Customer Feedback Classification",
              url: "https://platform.openai.com/docs",
              note: "إنشاء Workflow يستخدم OpenAI API لتصنيف Feedback وSupport Tickets إلى Categories مثل Bug وFeature Request وUsability Issue وBilling Problem، ثم حفظ النتائج في جدول تحليلي مع الاحتفاظ بالنص الأصلي ومراجعة العينات.",
            },
            {
              id: "ai-automation-4",
              title: "Automating Data Quality Checks",
              url: "https://www.getdbt.com/product/what-is-dbt",
              note: "استخدام dbt Tests وData Quality Checks لاكتشاف Missing Values وDuplicate Records وUnexpected Nulls وتغيرات البيانات، ثم استخدام AI لتلخيص الأخطاء وتوجيهها إلى الفريق المسؤول عن Data Pipeline.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Product Experiment Notifications",
              url: "https://n8n.io/",
              note: "ربط Experiment Platform بأداة Automation لإرسال إشعارات عند بدء تجربة أو انتهائها أو حدوث تغير مهم في نتائجها، وتجهيز ملخص يتضمن اسم التجربة والمؤشرات وحالة البيانات دون إصدار قرار تلقائي بإطلاق Feature.",
            },
            {
              id: "ai-automation-6",
              title: "Scheduled Product Analytics Monitoring",
              url: "https://cloud.google.com/bigquery/docs/scheduling-queries",
              note: "جدولة SQL Queries في BigQuery لحساب المؤشرات والشرائح بشكل دوري، وربط النتائج بلوحات المتابعة والتنبيهات، مع مراقبة تكلفة الاستعلامات ووقت التحديث.",
            },
          ],
        },

        appBuilder: {
          title: "AI Product Analytics App Builders",
          description:
            "استخدام منصات AI لبناء تطبيقات وأدوات داخلية تساعد Product Analyst في استكشاف البيانات ومراقبة مؤشرات المنتج وتحليل Feedback ومتابعة التجارب دون الحاجة إلى تطوير كل واجهة من الصفر.",
          days: [
            {
              id: "ai-app-1",
              title: "Building an AI Product Analytics Dashboard",
              url: "https://lovable.dev/",
              note: "استخدام Lovable لبناء واجهة Dashboard تسمح بعرض Product KPIs وConversion Funnels وRetention Trends وFeature Adoption، وربطها بمصدر بيانات حقيقي عبر Backend أو API آمن بدل الاعتماد على أرقام تجريبية.",
            },
            {
              id: "ai-app-2",
              title: "Building a Natural Language SQL Analytics Tool",
              url: "https://replit.com/ai",
              note: "استخدام Replit Agent لبناء تطبيق داخلي يسمح للمحلل بكتابة سؤال بلغة طبيعية وتحويله إلى SQL Query على قاعدة بيانات تجريبية أو Read-only، مع عرض الاستعلام قبل تنفيذه والتحقق من صلاحيات الوصول.",
            },
            {
              id: "ai-app-3",
              title: "Building a Customer Feedback Intelligence App",
              url: "https://bolt.new/",
              note: "استخدام Bolt لبناء تطبيق يجمع Customer Feedback ويصنفه حسب الموضوع والمشكلة وFeature Request، ويعرض أكثر الشكاوى تكرارًا واتجاهاتها الزمنية باستخدام AI API.",
            },
            {
              id: "ai-app-4",
              title: "Building a Product Experiment Tracker",
              url: "https://v0.app/",
              note: "استخدام v0 لبناء واجهة داخلية لمتابعة A/B Tests تشمل Experiment Name وHypothesis وVariants وMetrics وStatus وResults، مع ربط الواجهة بقاعدة بيانات أو API لإدارة التجارب فعليًا.",
            },
            {
              id: "ai-app-5",
              title: "Building a Product Analytics Data App",
              url: "https://streamlit.io/",
              note: "استخدام Streamlit مع AI Coding Assistant لبناء تطبيق تحليلي باستخدام Python يعرض Cohort Analysis وFunnel Analysis وSegmentation وTrend Charts، ويتصل بمصدر البيانات بعد ضبط صلاحيات الوصول.",
            },
            {
              id: "ai-app-6",
              title: "Building an AI Product Insights Assistant",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "بناء تطبيق داخلي يستخدم OpenAI API وTools لاستقبال أسئلة فريق المنتج واسترجاع بيانات موثوقة من Analytics APIs أو Data Warehouse، ثم تقديم إجابة مرتبطة بالاستعلامات ومصادر البيانات المستخدمة بدل توليد أرقام من دون دليل.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Product Analyst Agent",
          description:
            "وكيل ذكاء اصطناعي يعمل بصلاحيات وأدوات محددة لمساعدة Product Analyst في تنفيذ دورة تحليل متكاملة؛ من استكشاف البيانات وكتابة SQL إلى تحليل المؤشرات وإعداد التقارير. يحتاج إلى اتصال فعلي بمصادر البيانات والأدوات، مع صلاحيات قراءة محددة ومراجعة بشرية للنتائج والقرارات.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Autonomous Product Data Exploration",
              url: "https://www.anthropic.com/claude-code",
              note: "يستقبل الوكيل سؤالًا مثل: لماذا انخفض Activation Rate؟ ثم يفحص Data Schema وMetric Definitions المتاحة، ويحدد الجداول والأحداث المناسبة، ويجهز خطة تحليل قبل تنفيذ الاستعلامات المسموح بها.",
            },
            {
              id: "ai-agent-single-2",
              title: "Autonomous SQL Analysis & Validation",
              url: "https://www.cursor.com/",
              note: "يستخدم الوكيل SQL Tools أو Database Connector لكتابة الاستعلامات وتنفيذها على بيانات Read-only، ثم يفحص النتائج ويقارن إجمالي السجلات والتواريخ والشرائح ويتحقق من عدم وجود أخطاء في الحسابات.",
            },
            {
              id: "ai-agent-single-3",
              title: "Investigating Product Performance Changes",
              url: "https://cloud.google.com/bigquery",
              note: "ينفذ الوكيل خطوات تحقيق متعددة لفهم تغير Product Metrics، مثل تقسيم البيانات حسب Platform وCountry وAcquisition Channel وUser Cohort، ثم يجمع النتائج في تفسير مدعوم بالأدلة مع توضيح الاحتمالات غير المحسومة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Product Feedback Analysis Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يقرأ الوكيل Feedback المسموح له بالوصول إليه، ويصنف الرسائل حسب الموضوع والمشكلة والميزة المطلوبة، ويربطها بالمنتجات أو Features المعنية، ثم ينشئ تقريرًا بأكثر المشكلات تكرارًا مع أمثلة موثقة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Product Experiment Analysis Agent",
              url: "https://www.statsig.com/",
              note: "يسترجع الوكيل نتائج التجارب من Experimentation Platform، ويجمع بيانات Control وTreatment والمؤشرات المحددة مسبقًا، ويفحص Sample Size وConfidence Intervals وGuardrail Metrics قبل إعداد تقرير النتائج.",
            },
            {
              id: "ai-agent-single-6",
              title: "Autonomous Product Analytics Reporting",
              url: "https://n8n.io/",
              note: "ينفذ الوكيل Workflow لإعداد تقرير دوري يجمع KPIs وRetention وConversion وFeature Adoption وأهم التغيرات، ثم يكتب ملخصًا يوضح الأرقام ومصادرها والاستنتاجات والتوصيات الأولية لإرساله بعد المراجعة.",
            },
            {
              id: "ai-agent-single-7",
              title: "Product Analytics Decision Support",
              url: "https://www.langchain.com/langgraph",
              note: "يربط الوكيل نتائج التحليلات بسياق المنتج وأهدافه، ويقارن بين فرص التحسين حسب Expected Impact وEffort وConfidence، ويجهز خيارات القرار لفريق المنتج دون أن يتخذ وحده قرارات Roadmap أو إطلاق Features.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Product Analytics System",
          description:
            "منظومة متعددة الوكلاء يتخصص كل Agent فيها في جزء من دورة Product Analytics. يتبادل الوكلاء النتائج والأدلة عبر Workflow منظم، ويشرف Supervisor Agent على جودة المخرجات وتكاملها قبل عرضها على Product Analyst.",
          agents: {
            researchAgent: {
              title: "Product Research Agent",
              description:
                "مسؤول عن جمع السياق والمعلومات التي يحتاجها تحليل المنتج، وتحديد الأسئلة والفرضيات ومصادر البيانات المناسبة.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Product Context & Metrics Research",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات عن المنتج وأهدافه ومؤشراته وتعريفات Metrics، ويراجع الوثائق الداخلية والمصادر المعتمدة، ثم يقدم ملخصًا يوضح السياق والأسئلة التي تحتاج إلى تحليل.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Customer & Market Research",
                  url: "https://www.anthropic.com/claude",
                  note: "يفحص مصادر Customer Feedback وتقارير السوق المتاحة، ويستخرج احتياجات المستخدمين والموضوعات المتكررة وملاحظات المنافسين، مع توثيق مصدر كل معلومة وفصل الحقائق عن الاستنتاجات.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Product Analytics Hypothesis Research",
                  url: "https://chatgpt.com/",
                  note: "يقترح Hypotheses لتفسير تغيرات المؤشرات أو مشكلات تجربة المستخدم، ويحدد لكل فرضية البيانات المطلوبة وطريقة اختبارها، ثم يرسلها إلى Analysis Agent للتحقق.",
                },
              ],
            },

            analysisAgent: {
              title: "Product Data Analysis Agent",
              description:
                "مسؤول عن استخراج البيانات وتحليل Product Metrics وسلوك المستخدمين والتجارب، والتحقق من صحة النتائج الإحصائية.",
              days: [
                {
                  id: "ai-agent-analysis-1",
                  title: "Product Data Extraction & SQL Analysis",
                  url: "https://cloud.google.com/bigquery",
                  note: "يستخدم BigQuery أو Data Warehouse Tools لاستخراج بيانات المستخدمين والأحداث والطلبات، وينفذ SQL Queries المرتبطة بالأسئلة التحليلية مع توثيق مصادر البيانات وشروط الاستعلام.",
                },
                {
                  id: "ai-agent-analysis-2",
                  title: "Funnel, Cohort & Retention Analysis",
                  url: "https://amplitude.com/",
                  note: "يحلل Conversion Funnels وCohorts وRetention Patterns، ويقارن النتائج حسب User Segments وAcquisition Channels، ثم يرسل الجداول والنتائج الرقمية إلى Execution Agent.",
                },
                {
                  id: "ai-agent-analysis-3",
                  title: "Experiment & Statistical Analysis",
                  url: "https://www.statsig.com/",
                  note: "يفحص A/B Test Results ويحسب الفروق بين Variants ويتحقق من Sample Size وStatistical Power وConfidence Intervals وGuardrail Metrics، مع توضيح حدود الاستنتاج الإحصائي.",
                },
                {
                  id: "ai-agent-analysis-4",
                  title: "Product Data Quality Verification",
                  url: "https://www.getdbt.com/",
                  note: "يفحص Data Models وEvent Tracking وData Quality Tests لاكتشاف Missing Events وDuplicate Records وتغير تعريف المؤشرات، ويبلغ Supervisor بأي مشكلة قد تؤثر على موثوقية التحليل.",
                },
              ],
            },

            executionAgent: {
              title: "Product Analytics Execution Agent",
              description:
                "مسؤول عن تحويل نتائج البحث والتحليل إلى مخرجات عملية مثل التقارير ولوحات المتابعة والتنبيهات والتوثيق، باستخدام الأدوات المتصلة به.",
              days: [
                {
                  id: "ai-agent-execution-1",
                  title: "Product Dashboard Execution",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يستخدم Power BI أو Looker APIs لتحديث مخرجات المتابعة والمرئيات المرتبطة بمؤشرات المنتج، ويتحقق من أن الأرقام المعروضة تطابق نتائج التحليل المعتمدة.",
                },
                {
                  id: "ai-agent-execution-2",
                  title: "Automated Product Reporting",
                  url: "https://n8n.io/",
                  note: "ينشئ تقريرًا دوريًا من نتائج Analysis Agent، ويرتب KPIs وTrends وAnomalies وKey Findings في صيغة واضحة، ثم يجهزه للإرسال إلى Product Team بعد اجتياز المراجعة.",
                },
                {
                  id: "ai-agent-execution-3",
                  title: "Customer Feedback Classification",
                  url: "https://platform.openai.com/docs",
                  note: "يعالج Feedback المسموح باستخدامه ويصنفه إلى Bugs وFeature Requests وUsability Issues وPricing Concerns، ثم ينشئ ملخصات قابلة للربط بالـ Product Backlog.",
                },
                {
                  id: "ai-agent-execution-4",
                  title: "Product Analytics Documentation",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يوثق SQL Queries وMetric Definitions وExperiment Results وDashboard Changes وAnalysis Findings في مستندات منظمة يمكن للفريق مراجعتها وإعادة استخدامها.",
                },
              ],
            },

            supervisorAgent: {
              title: "Product Analytics Supervisor Agent",
              description:
                "يدير التعاون بين الوكلاء، ويوزع مهام التحليل، ويراجع الأدلة وجودة النتائج، ويتأكد من أن التقارير والتوصيات متسقة مع أهداف المنتج ومصادر البيانات.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Product Analytics Task Orchestration",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستقبل السؤال من Product Analyst ويقسمه إلى مهام Research وAnalysis وExecution، ثم يوزعها على الوكلاء المتخصصين ويتابع اعتماد كل خطوة على نتائج الخطوات السابقة.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Cross-Agent Findings Verification",
                  url: "https://www.anthropic.com/claude",
                  note: "يقارن النتائج التي قدمها Research Agent وAnalysis Agent، ويتحقق من أن الاستنتاجات مدعومة بالبيانات وأن Metric Definitions والفترات الزمنية والشرائح المستخدمة متوافقة.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Analytics Quality & Consistency Review",
                  url: "https://www.getdbt.com/",
                  note: "يراجع Data Quality Results وSQL Logic وStatistical Assumptions ويوقف إعداد التقرير النهائي عند وجود تناقض أو نقص مؤثر في البيانات، ثم يطلب إعادة التحليل عند الحاجة.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Executive Insights & Decision Brief",
                  url: "https://www.gamma.app/",
                  note: "يجمع المخرجات النهائية في Decision Brief يوضح المشكلة والمؤشرات والأدلة والتفسيرات والفرص والمخاطر والتوصيات، ويعرضه على Product Analyst لاعتماده قبل مشاركته مع الإدارة.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Product Analytics Workflow Monitoring",
                  url: "https://www.langchain.com/langgraph",
                  note: "يراقب تنفيذ المهام بين الوكلاء ويتعامل مع فشل الأدوات أو نقص البيانات أو تضارب النتائج، ويسجل ما تم تنفيذه وما يحتاج إلى تدخل بشري، مع منع أي تعديل على بيانات الإنتاج أو قرارات المنتج دون موافقة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Product Analyst
     * ----------------------------------------------------- */

    skills: [
      "Product Analytics",
      "Product Management Fundamentals",
      "Data Analysis",
      "Business Analysis",
      "Product Metrics",
      "Key Performance Indicators (KPIs)",
      "North Star Metric",
      "Product Strategy Fundamentals",
      "User Behavior Analysis",
      "User Journey Analysis",
      "Customer Segmentation",
      "Funnel Analysis",
      "Conversion Rate Optimization",
      "Retention Analysis",
      "Cohort Analysis",
      "Churn Analysis",
      "Feature Adoption Analysis",
      "Engagement Analysis",
      "Product Growth Analysis",
      "A/B Testing",
      "Experimentation",
      "Hypothesis Development",
      "Statistical Analysis",
      "Descriptive Statistics",
      "Inferential Statistics",
      "Data Visualization",
      "Dashboard Development",
      "Product Reporting",
      "SQL",
      "Advanced SQL",
      "Relational Databases",
      "Python for Data Analysis",
      "Pandas",
      "NumPy",
      "Jupyter Notebook",
      "Microsoft Excel",
      "Google Sheets",
      "Power BI",
      "Tableau",
      "Looker Studio",
      "Google Analytics 4",
      "Mixpanel",
      "Amplitude",
      "PostHog",
      "Heap Analytics",
      "Segment",
      "Event Tracking",
      "Tracking Plans",
      "Data Quality Assurance",
      "Data Validation",
      "Product Instrumentation",
      "Customer Feedback Analysis",
      "User Research Fundamentals",
      "Voice of Customer (VoC)",
      "Customer Satisfaction (CSAT)",
      "Net Promoter Score (NPS)",
      "Customer Lifetime Value (CLV)",
      "Customer Acquisition Cost (CAC)",
      "Unit Economics",
      "Revenue Analysis",
      "Monetization Analysis",
      "Business Intelligence (BI)",
      "Data Storytelling",
      "Analytical Thinking",
      "Critical Thinking",
      "Problem Solving",
      "Decision Making",
      "Stakeholder Management",
      "Cross-Functional Collaboration",
      "Communication Skills",
      "Presentation Skills",
      "Agile & Scrum",
      "Jira",
      "Product Requirements Analysis",
      "Product Roadmap Analytics",
      "Documentation",
      "Strategic Thinking",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Product Analyst
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "المنتج والتصميم / تحليل المنتجات",

      level: "الدور الوظيفي",

      title: "Product Analyst",

      arabicTitle: "محلل المنتجات",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع المعرفية والأدوات الاحترافية والمشروعات التطبيقية والمشكلات التحليلية وأمثلة المهام اليومية لفهم سلوك المستخدمين وقياس أداء المنتجات الرقمية وتحويل البيانات إلى قرارات تساعد على تطوير المنتج ونموه.",

      /* Tabs */

      overview: "نظرة عامة",

      visual: "المصادر المرئية",

      knowledge: "المعرفة",

      tools: "الأدوات",

      practice: "التطبيق العملي",

      dayTab: "يوم في حياته",

      /* Overview */

      roleSummary: "ماذا يفعل؟",

      roleSummaryText:
        "يعمل محلل المنتجات على فهم كيفية تفاعل المستخدمين مع المنتج الرقمي وقياس مدى نجاح خصائصه وتحقيقه لأهداف العمل. يجمع البيانات من مصادر مختلفة ويحلل مؤشرات الأداء وسلوك المستخدمين ومسارات التحويل والاحتفاظ بالعملاء، ثم يقدم رؤى وتوصيات مبنية على الأدلة لمساعدة فرق إدارة المنتجات والتصميم والتطوير والأعمال على اتخاذ قرارات أفضل. لا يقتصر دوره على إعداد التقارير، بل يمتد إلى اكتشاف فرص التحسين وتحديد المشكلات وفهم أسبابها وقياس أثر التغييرات على أداء المنتج.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تحليل أداء المنتج الرقمي وقياس مدى تحقيق أهدافه",

        "تحديد Product KPIs ومؤشرات النجاح الرئيسية",

        "تحليل سلوك المستخدمين داخل التطبيق أو الموقع",

        "دراسة User Journey وتحديد نقاط الاحتكاك في تجربة المستخدم",

        "تحليل Conversion Funnels واكتشاف أسباب فقدان المستخدمين",

        "قياس Retention وChurn ومعدلات عودة المستخدمين",

        "إجراء Cohort Analysis لفهم سلوك مجموعات المستخدمين عبر الزمن",

        "تحليل Feature Adoption وقياس مدى استخدام الخصائص الجديدة",

        "تقسيم المستخدمين إلى شرائح باستخدام Customer Segmentation",

        "تحليل نتائج A/B Testing والتجارب المختلفة",

        "استخدام SQL لاستخراج البيانات وتحليلها من قواعد البيانات",

        "استخدام Python لمعالجة البيانات والتحليل المتقدم عند الحاجة",

        "إنشاء Dashboards وتقارير باستخدام Power BI وTableau وأدوات التحليل",

        "متابعة Event Tracking والتأكد من دقة جمع بيانات الاستخدام",

        "تحليل Customer Feedback وبيانات رضا العملاء",

        "قياس مؤشرات النمو والإيرادات وMonetization Performance",

        "تحليل Customer Lifetime Value وCustomer Acquisition Cost",

        "اكتشاف الأنماط غير الطبيعية والانخفاضات المفاجئة في مؤشرات الأداء",

        "تحويل نتائج التحليل إلى Insights وتوصيات قابلة للتنفيذ",

        "التعاون مع Product Managers وUX Designers وDevelopers وBusiness Teams",

        "دعم قرارات تطوير المنتج وتحديد أولويات التحسين باستخدام البيانات",

        "عرض النتائج وتفسيرها لأصحاب المصلحة بطريقة واضحة ومفهومة",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات تحليل احترافية ومشروعات تطبيقية وأدلة لحل المشكلات وأمثلة للمهام اليومية حسب المستوى الوظيفي. تغطي المكتبة تحليل البيانات وسلوك المستخدمين ومؤشرات أداء المنتج والتجارب وتحسين النمو. جميع البيانات منظمة داخل ملف JavaScript مستقل ويمكن تطويرها وإضافة مصادر وأدوات ومشروعات جديدة إليها.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر التعليمية الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Product Analytics وData Analysis وProduct Management وUser Behavior Analytics.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Product Analyst",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمحلل المنتجات حسب مستوى الخبرة، بداية من استخراج البيانات وتحليل مؤشرات الأداء وسلوك المستخدمين، وصولًا إلى قيادة التحليلات الاستراتيجية ودعم قرارات نمو المنتج وتحسين أدائه.",

      junior: "Junior Product Analyst",

      senior: "Senior Product Analyst",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التحليلية وأدوات البيانات ومؤشرات أداء المنتجات والمشروعات التطبيقية ومشكلات التحليل وحلولها وأمثلة يوم العمل في مكان واحد.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    /* -------------------------------------------------------
     * ENGLISH
     * ----------------------------------------------------- */

    en: {
      library: "Role library",

      close: "Close profile",

      crumb: "Product & Design / Product Analytics",

      level: "ROLE PROFILE",

      title: "Product Analyst",

      arabicTitle: "Product Analyst",

      intro:
        "A professional resource library covering learning materials, knowledge references, analytics tools, practical projects, troubleshooting guides, and daily responsibilities for understanding user behavior, measuring digital product performance, and turning data into actionable product decisions.",

      /* Tabs */

      overview: "Overview",

      visual: "Visual sources",

      knowledge: "Knowledge",

      tools: "Tools",

      practice: "Practice",

      dayTab: "A day in the role",

      /* Overview */

      roleSummary: "What does this role do?",

      roleSummaryText:
        "A Product Analyst studies how users interact with digital products and evaluates how effectively product features achieve business goals. The role involves collecting and analyzing data, monitoring product KPIs, examining user behavior, conversion funnels, retention, and feature adoption, then translating findings into actionable insights. Product Analysts collaborate with product managers, designers, developers, and business stakeholders to identify opportunities, investigate problems, measure the impact of product changes, and support evidence-based decisions.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Digital Product Performance Analysis",

        "Product KPIs and Success Metrics",

        "User Behavior Analysis",

        "User Journey Analysis and Experience Friction Identification",

        "Conversion Funnel Analysis",

        "Retention and Churn Analysis",

        "Cohort Analysis",

        "Feature Adoption Analysis",

        "Customer Segmentation",

        "A/B Testing and Experimentation",

        "Data Extraction and Analysis using SQL",

        "Data Processing and Advanced Analysis using Python",

        "Dashboard Development using Power BI, Tableau, and Analytics Tools",

        "Event Tracking and Data Collection Validation",

        "Customer Feedback and Satisfaction Analysis",

        "Product Growth and Revenue Analysis",

        "Customer Lifetime Value and Customer Acquisition Cost Analysis",

        "Product Metrics Monitoring and Anomaly Detection",

        "Actionable Insights and Data-Driven Recommendations",

        "Cross-Functional Collaboration with Product, Design, Engineering, and Business Teams",

        "Data-Driven Product Improvement and Prioritization",

        "Stakeholder Reporting and Data Storytelling",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional analytics tools, practical projects, troubleshooting guides, and daily work examples by career level. It covers product analytics, user behavior, product performance metrics, experimentation, and growth analysis. All content is managed through a standalone JavaScript file that can be extended with additional resources, tools, and projects.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official learning resources, expert channels, and professional communities covering Product Analytics, Data Analysis, Product Management, and User Behavior Analytics.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Product Analyst",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from extracting data and analyzing product metrics to leading strategic analytics and supporting product growth and performance decisions.",

      junior: "Junior Product Analyst",

      senior: "Senior Product Analyst",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines analytical knowledge, data tools, product performance metrics, practical projects, troubleshooting guides, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Product Analyst داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Product Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "02-product-analyst",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Product Analyst] Failed to register profile.");

    return;
  }

  console.info("[Product Analyst] Profile registered successfully.");
})();
