(() => {
  "use strict";

  /* =========================================================
   * 1. Business Development Manager DATA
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
          title: "HubSpot",
          url: "https://www.youtube.com/@HubSpot",
          note: "محتوى عن إدارة تطوير الأعمال واستراتيجيات النمو وتوليد الفرص وبناء العلاقات التجارية وإدارة فرق المبيعات.",
        },
        {
          id: "youtube-2",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "شرح إدارة علاقات العملاء واستراتيجيات الحسابات والشراكات والتحول الرقمي للعمليات التجارية.",
        },
        {
          id: "youtube-3",
          title: "Y Combinator",
          url: "https://www.youtube.com/@ycombinator",
          note: "محتوى عن استراتيجيات نمو الشركات الناشئة واكتشاف الأسواق وتطوير نماذج الأعمال وبناء الشراكات.",
        },
        {
          id: "youtube-4",
          title: "SaaStr",
          url: "https://www.youtube.com/@SaaStr",
          note: "خبرات عملية في نمو شركات SaaS وتطوير قنوات البيع والشراكات وإدارة الإيرادات والتوسع التجاري.",
        },
        {
          id: "youtube-5",
          title: "McKinsey & Company",
          url: "https://www.youtube.com/@McKinsey",
          note: "تحليلات واستراتيجيات عن نمو الأعمال ودخول الأسواق والتحول التجاري والقرارات الإدارية.",
        },
        {
          id: "youtube-6",
          title: "Harvard Business Review",
          url: "https://www.youtube.com/@HarvardBusinessReview",
          note: "مناقشات حول القيادة والإدارة والاستراتيجية والتفاوض وبناء العلاقات واتخاذ القرارات.",
        },
        {
          id: "youtube-7",
          title: "Gong",
          url: "https://www.youtube.com/@Gong_io",
          note: "تحليل المحادثات التجارية وإدارة الفرص وتحسين أداء الفرق والتفاوض مع العملاء.",
        },
        {
          id: "youtube-8",
          title: "RAIN Group",
          url: "https://www.youtube.com/@RAINGROUP",
          note: "محتوى متخصص في البيع الاستشاري وإدارة الحسابات وتطوير العلاقات التجارية وقيادة الأداء.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/HubSpot/",
          note: "محتوى عن النمو التجاري وإدارة العملاء والتسويق والمبيعات وتطوير الأعمال.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "مستجدات وأفكار حول CRM وإدارة العملاء والعمليات التجارية والتحول المؤسسي.",
        },
        {
          id: "facebook-3",
          title: "Harvard Business Review",
          url: "https://www.facebook.com/HBR/",
          note: "مقالات وأفكار إدارية حول الاستراتيجية والقيادة والتفاوض وإدارة المؤسسات.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "أفكار مختصرة حول تطوير الأعمال والمبيعات والتسويق والنمو.",
        },
        {
          id: "instagram-2",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "محتوى عن علاقات العملاء والتكنولوجيا التجارية وإدارة المؤسسات.",
        },
        {
          id: "instagram-3",
          title: "SaaStr",
          url: "https://www.instagram.com/saastr/",
          note: "خبرات ونصائح حول نمو الشركات وتطوير الإيرادات والشراكات في قطاع SaaS.",
        },
        {
          id: "instagram-4",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "أفكار عن أداء فرق الإيرادات وإدارة المحادثات التجارية وتحسين نتائج الصفقات.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "محتوى سريع عن المبيعات والتسويق وإدارة العملاء ونمو الأعمال.",
        },
        {
          id: "tiktok-2",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "مفاهيم مبسطة عن CRM والعمليات التجارية وتجربة العملاء.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Pavilion",
          url: "https://www.joinpavilion.com/",
          note: "مجتمع مهني لقادة ومديري فرق الإيرادات والنمو والمبيعات وتطوير الأعمال، مع فرص للتعلم وتبادل الخبرات.",
        },
        {
          id: "community-2",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع متخصص في Revenue Operations والمبيعات والتسويق والنمو وتبادل الخبرات المهنية.",
        },
        {
          id: "community-3",
          title: "Modern Sales Pros",
          url: "https://www.modernsaleshq.com/",
          note: "مجتمع لمتخصصي وقيادات المبيعات والإيرادات لمناقشة إدارة الفرق والعمليات والاستراتيجيات التجارية.",
        },
        {
          id: "community-4",
          title: "Business Development Association",
          url: "https://www.businessdevelopmentassociation.org/",
          note: "مصدر مهني للتواصل والتعلم في مجال تطوير الأعمال وممارساته ومعاييره المهنية.",
        },
        {
          id: "community-5",
          title: "SaaStr Community",
          url: "https://www.saastr.com/",
          note: "مجتمع ومحتوى متخصص في بناء شركات البرمجيات ونمو الإيرادات والشراكات والتوسع.",
        },
        {
          id: "community-6",
          title: "Startup Grind",
          url: "https://www.startupgrind.com/",
          note: "شبكة عالمية لرواد الأعمال ومؤسسي الشركات والمتخصصين في تطوير الأعمال والاستثمار والنمو.",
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
        title: "Business Development Association",
        url: "https://www.businessdevelopmentassociation.org/",
        note: "مرجع مهني لفهم وظيفة تطوير الأعمال وممارساتها ومعاييرها، وتطوير المهارات المرتبطة بإدارة الفرص والعلاقات التجارية.",
      },
      {
        id: "knowledge-2",
        title: "HubSpot Academy",
        url: "https://academy.hubspot.com/",
        note: "دورات في المبيعات وإدارة العملاء والتسويق وإدارة العلاقات التجارية، مع محتوى يساعد المدير على تحسين أداء أنشطة تطوير الأعمال.",
      },
      {
        id: "knowledge-3",
        title: "Salesforce Trailhead",
        url: "https://trailhead.salesforce.com/",
        note: "تعلم إدارة CRM والفرص والحسابات والتقارير والعمليات التجارية، مع مسارات مرتبطة بإدارة المبيعات والعملاء.",
      },
      {
        id: "knowledge-4",
        title: "Harvard Business Review",
        url: "https://hbr.org/",
        note: "مقالات وأبحاث عن استراتيجية الأعمال والقيادة والتفاوض وإدارة الشراكات واتخاذ القرارات وتطوير المؤسسات.",
      },
      {
        id: "knowledge-5",
        title: "McKinsey Insights",
        url: "https://www.mckinsey.com/insights",
        note: "دراسات وتحليلات عن استراتيجيات النمو والتوسع في الأسواق وتحسين الأداء التجاري وتطوير نماذج الأعمال.",
      },
      {
        id: "knowledge-6",
        title: "Strategyzer",
        url: "https://www.strategyzer.com/",
        note: "أدوات ومراجع لفهم Business Model Canvas وValue Proposition Design واختبار فرص الأعمال وتطوير نماذج تجارية قابلة للنمو.",
      },
      {
        id: "knowledge-7",
        title: "Y Combinator Startup Library",
        url: "https://www.ycombinator.com/library",
        note: "مراجع عملية عن اكتشاف العملاء وتطوير المنتجات ونماذج الأعمال واستراتيجيات النمو وبناء الشركات.",
      },
      {
        id: "knowledge-8",
        title: "SaaStr Resources",
        url: "https://www.saastr.com/",
        note: "محتوى متخصص في نمو شركات SaaS وإدارة الإيرادات وتطوير قنوات البيع والشراكات والتوسع في الأسواق.",
      },
      {
        id: "knowledge-9",
        title: "RAIN Group",
        url: "https://www.rainsalestraining.com/",
        note: "تدريب ومراجع في البيع الاستشاري وإدارة الحسابات الاستراتيجية والتفاوض وبناء العلاقات التجارية طويلة المدى.",
      },
      {
        id: "knowledge-10",
        title: "Sales Management Association",
        url: "https://salesmanagement.org/",
        note: "موارد وأبحاث مهنية عن إدارة فرق المبيعات وتخطيط الأداء والقياس والقيادة والعمليات التجارية.",
      },
      {
        id: "knowledge-11",
        title: "LinkedIn Learning",
        url: "https://www.linkedin.com/learning/",
        note: "دورات في Business Development وStrategic Partnerships وBusiness Strategy وNegotiation وSales Management.",
      },
      {
        id: "knowledge-12",
        title: "Coursera - Business Strategy",
        url: "https://www.coursera.org/browse/business/leadership-and-management",
        note: "مسارات تعليمية في استراتيجية الأعمال والقيادة والإدارة والتحليل التجاري والتخطيط للنمو.",
      },
      {
        id: "knowledge-13",
        title: "Gong Resources",
        url: "https://www.gong.io/resources/",
        note: "أبحاث ومحتوى عن إدارة الفرص التجارية وتحليل المحادثات وتحسين أداء فرق الإيرادات ودقة التوقعات.",
      },
      {
        id: "knowledge-14",
        title: "Pipedrive Sales Resources",
        url: "https://www.pipedrive.com/en/blog",
        note: "مقالات تطبيقية عن إدارة Pipeline والمبيعات وتطوير العلاقات وتنظيم الأنشطة التجارية ومتابعة العملاء.",
      },
      {
        id: "knowledge-15",
        title: "Bain & Company Insights",
        url: "https://www.bain.com/insights/",
        note: "دراسات عن النمو التجاري والاستراتيجية وتحسين الأداء والتميز التجاري وإدارة العلاقات مع العملاء.",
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
          title: "Business Development Strategy",
          year: null,
          url: "",
          note: "وضع استراتيجية تطوير الأعمال وربطها بأهداف الشركة، وتحديد مصادر النمو الجديدة والأسواق والقطاعات والعملاء والشركاء المستهدفين.",
        },
        {
          id: "before-2",
          title: "Market Research & Market Sizing",
          year: null,
          url: "",
          note: "دراسة الأسواق والطلب والمنافسة وحجم الفرص باستخدام TAM وSAM وSOM لتحديد الأسواق الأكثر جاذبية وإمكانية تحقيق نمو فيها.",
        },
        {
          id: "before-3",
          title: "Competitive Intelligence",
          year: null,
          url: "",
          note: "جمع وتحليل معلومات المنافسين والأسعار والعروض والحصة السوقية والتحركات الاستراتيجية لاكتشاف فرص التميز والتهديدات التجارية.",
        },
        {
          id: "before-4",
          title: "Growth Opportunity Assessment",
          year: null,
          url: "",
          note: "تقييم فرص النمو حسب حجم الإيرادات المحتملة والربحية والموارد المطلوبة والمخاطر والوقت اللازم لتحقيق النتائج.",
        },
        {
          id: "before-5",
          title: "Go-to-Market Strategy",
          year: null,
          url: "",
          note: "تصميم خطة دخول الأسواق وإطلاق المنتجات والخدمات، وتحديد الشرائح المستهدفة والقنوات والتسعير والشركاء والموارد المطلوبة.",
        },
        {
          id: "before-6",
          title: "Market Entry Strategy",
          year: null,
          url: "",
          note: "اختيار طريقة التوسع في سوق جديد، مثل التوزيع أو الشراكة المحلية أو التوسع المباشر، مع تقييم المتطلبات التنظيمية والتشغيلية والتجارية.",
        },
        {
          id: "before-7",
          title: "Strategic Partnership Development",
          year: null,
          url: "",
          note: "تحديد الشركاء الاستراتيجيين والتفاوض معهم وبناء اتفاقيات تعاون تحقق قيمة متبادلة وتفتح قنوات جديدة للعملاء والإيرادات.",
        },
        {
          id: "before-8",
          title: "Strategic Account Planning",
          year: null,
          url: "",
          note: "إعداد خطط تطوير الحسابات الرئيسية من خلال تحليل أهداف الشركات المستهدفة وصناع القرار والفرص الحالية وإمكانيات التوسع داخل كل حساب.",
        },
        {
          id: "before-9",
          title: "Business Model Analysis",
          year: null,
          url: "",
          note: "تحليل نموذج الإيرادات والقيمة المقدمة والتكاليف والقنوات والشركاء، وتحديد فرص تحسين النمو والربحية أو تطوير مصادر دخل جديدة.",
        },
        {
          id: "before-10",
          title: "Financial Modeling & Business Case",
          year: null,
          url: "",
          note: "إعداد نماذج مالية ودراسات جدوى للفرص والمشروعات التجارية، تشمل التكاليف والإيرادات المتوقعة وهوامش الربح والتدفقات النقدية والسيناريوهات المختلفة.",
        },
        {
          id: "before-11",
          title: "Pricing & Commercial Strategy",
          year: null,
          url: "",
          note: "تطوير استراتيجيات التسعير والعروض التجارية والخصومات وشروط التعاقد بما يحقق التنافسية ويحافظ على هوامش الربح.",
        },
        {
          id: "before-12",
          title: "Pipeline Management",
          year: null,
          url: "",
          note: "إدارة الـPipeline على مستوى الفريق، ومراجعة مراحل الفرص وقيمتها واحتمالية إغلاقها وأسباب تعطلها، وتحديد الإجراءات اللازمة لتحسين تدفق الصفقات.",
        },
        {
          id: "before-13",
          title: "Revenue Forecasting",
          year: null,
          url: "",
          note: "إعداد توقعات الإيرادات اعتمادًا على قيمة الفرص ومراحلها واحتمالات الإغلاق وتاريخ الصفقات السابقة، ومقارنة التوقعات بالنتائج الفعلية.",
        },
        {
          id: "before-14",
          title: "Sales & Business Development Team Leadership",
          year: null,
          url: "",
          note: "تحديد أهداف أعضاء الفريق وتوزيع الحسابات والفرص ومراجعة الأداء وتطوير مهارات التفاوض والتواصل وإدارة الصفقات.",
        },
        {
          id: "before-15",
          title: "KPI & Performance Management",
          year: null,
          url: "",
          note: "تحديد مؤشرات أداء قابلة للقياس للفريق، ومراجعة النتائج بصورة دورية وربط الأنشطة التجارية بأهداف الإيرادات والنمو.",
        },
        {
          id: "before-16",
          title: "Cross-functional Collaboration",
          year: null,
          url: "",
          note: "التنسيق مع فرق التسويق والمبيعات والمنتج والمالية والقانونية والتشغيل لضمان توافق الفرص التجارية مع قدرة الشركة على التنفيذ.",
        },
        {
          id: "before-17",
          title: "Contract & Commercial Risk Management",
          year: null,
          url: "",
          note: "مراجعة المخاطر التجارية في العقود والاتفاقيات، مثل شروط الدفع والالتزامات ومستويات الخدمة والغرامات والتجديد، بالتعاون مع الفريق القانوني.",
        },
        {
          id: "before-18",
          title: "Negotiation & Deal Strategy",
          year: null,
          url: "",
          note: "قيادة المفاوضات التجارية المعقدة وتحديد حدود التفاوض والأولويات والبدائل وشروط الاتفاق، مع حماية ربحية الشركة والعلاقة طويلة الأجل.",
        },
        {
          id: "before-19",
          title: "Business Development Budget Management",
          year: null,
          url: "",
          note: "تخطيط ومتابعة ميزانية تطوير الأعمال، بما يشمل تكاليف البحث والفعاليات والسفر والتواصل والأنشطة التجارية، ومقارنة الإنفاق بالعائد.",
        },
        {
          id: "before-20",
          title: "Customer & Partner Relationship Management",
          year: null,
          url: "",
          note: "إدارة العلاقات الاستراتيجية مع العملاء والشركاء الرئيسيين ومتابعة الالتزامات ورضا الأطراف وتحديد فرص التعاون والتوسع المستقبلي.",
        },
        {
          id: "before-21",
          title: "Strategic Planning & Business Reviews",
          year: null,
          url: "",
          note: "إجراء مراجعات دورية لأداء تطوير الأعمال، وتحليل النتائج مقابل الخطة، وتحديد الانحرافات والفرص والقرارات المطلوبة من الإدارة.",
        },
        {
          id: "before-22",
          title: "Pipeline Coverage",
          year: null,
          url: "",
          note: "قياس مدى كفاية قيمة الفرص المفتوحة لتحقيق هدف الإيرادات: قيمة الـPipeline المؤهل ÷ هدف الإيرادات للفترة، مع مراعاة احتمالات الإغلاق.",
        },
        {
          id: "before-23",
          title: "Forecast Accuracy",
          year: null,
          url: "",
          note: "قياس دقة توقعات الإيرادات مقارنة بالنتائج الفعلية، باستخدام الفرق بين الإيرادات المتوقعة والفعلية كنسبة من الإيرادات الفعلية.",
        },
        {
          id: "before-24",
          title: "Revenue Growth Rate",
          year: null,
          url: "",
          note: "قياس نمو الإيرادات مقارنة بالفترة السابقة: ((إيرادات الفترة الحالية - إيرادات الفترة السابقة) ÷ إيرادات الفترة السابقة) × 100.",
        },
        {
          id: "before-25",
          title: "Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الصفقات الرابحة من إجمالي الصفقات المغلقة: (عدد الصفقات الرابحة ÷ إجمالي الصفقات الرابحة والخاسرة) × 100.",
        },
        {
          id: "before-26",
          title: "Average Deal Size",
          year: null,
          url: "",
          note: "قياس متوسط قيمة الصفقات المغلقة: إجمالي قيمة الصفقات المغلقة ÷ عدد الصفقات المغلقة خلال الفترة.",
        },
        {
          id: "before-27",
          title: "Sales Cycle Length",
          year: null,
          url: "",
          note: "قياس متوسط الوقت اللازم لإغلاق الفرص التجارية، لمساعدة الإدارة على اكتشاف التأخيرات وتحسين سرعة تحويل الفرص إلى إيرادات.",
        },
        {
          id: "before-28",
          title: "Customer Acquisition Cost (CAC)",
          year: null,
          url: "",
          note: "قياس متوسط تكلفة اكتساب عميل جديد: إجمالي تكاليف المبيعات والتسويق المرتبطة بالاكتساب ÷ عدد العملاء الجدد خلال الفترة.",
        },
        {
          id: "before-29",
          title: "Return on Investment (ROI)",
          year: null,
          url: "",
          note: "تقييم العائد من مبادرات تطوير الأعمال والاستثمارات التجارية: ((العائد المالي - تكلفة الاستثمار) ÷ تكلفة الاستثمار) × 100.",
        },
        {
          id: "before-30",
          title: "Partnership Revenue Contribution",
          year: null,
          url: "",
          note: "قياس الإيرادات الناتجة عن الشراكات مقارنة بإجمالي الإيرادات، لتحديد مساهمة قنوات التعاون في نمو الشركة.",
        },
        {
          id: "before-31",
          title: "Market Share",
          year: null,
          url: "",
          note: "تقدير حصة الشركة من السوق المستهدف: إيرادات الشركة داخل السوق ÷ إجمالي إيرادات السوق × 100، مع توحيد تعريف السوق والفترة.",
        },
        {
          id: "before-32",
          title: "Team Quota Attainment",
          year: null,
          url: "",
          note: "قياس مدى تحقيق الفريق لأهداف الإيرادات أو الصفقات: إجمالي النتائج المحققة ÷ إجمالي الهدف المحدد × 100.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل بيانات العملاء والفرص والإيرادات وإعداد النماذج المالية والتوقعات والجداول ومتابعة مؤشرات الأداء.",
        },
        {
          id: "tool-2",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة العملاء والحسابات والفرص التجارية ومراحل الصفقات والتوقعات وتقارير أداء فريق تطوير الأعمال.",
        },
        {
          id: "tool-3",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال المستندات والاتفاقيات التجارية للتوقيع الإلكتروني ومتابعة حالة اعتمادها.",
        },
        {
          id: "tool-4",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل بيانات الأسواق والعملاء والفرص التجارية وتحويلها إلى تقارير ولوحات معلومات للإدارة.",
        },
        {
          id: "tool-5",
          title: "Zoho CRM",
          year: 2005,
          url: "https://www.zoho.com/crm/",
          note: "إدارة علاقات العملاء والفرص والمهام والأتمتة والتقارير ومتابعة أداء عمليات تطوير الأعمال.",
        },
        {
          id: "tool-6",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إدارة قوائم الشركات المستهدفة ومتابعة الأنشطة التجارية والتعاون على تقارير الفرص مع الفريق.",
        },
        {
          id: "tool-7",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل اتجاهات البحث والاهتمام بالمنتجات والقطاعات والمقارنة بين الأسواق لدعم اكتشاف فرص النمو.",
        },
        {
          id: "tool-8",
          title: "Crunchbase",
          year: 2007,
          url: "https://www.crunchbase.com/",
          note: "البحث عن الشركات الناشئة والمؤسسات والاستثمارات والتمويل والأخبار لفهم الفرص التجارية المحتملة.",
        },
        {
          id: "tool-9",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل أداء المواقع الرقمية وحركة المنافسين والقطاعات والجمهور لدعم قرارات استهداف الأسواق.",
        },
        {
          id: "tool-10",
          title: "Pipedrive",
          year: 2010,
          url: "https://www.pipedrive.com/",
          note: "متابعة مراحل الفرص التجارية والصفقات والأنشطة اليومية وتحديد الاختناقات في Pipeline.",
        },
        {
          id: "tool-11",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تخطيط استراتيجيات النمو ورسم خرائط الشراكات ورحلات العملاء وتحليل نماذج الأعمال في اجتماعات الفريق.",
        },
        {
          id: "tool-12",
          title: "PandaDoc",
          year: 2011,
          url: "https://www.pandadoc.com/",
          note: "إنشاء المقترحات والعروض التجارية وإدارة المستندات ومتابعة تفاعل العملاء معها والتوقيع الإلكتروني.",
        },
        {
          id: "tool-13",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنظيم اجتماعات العملاء والشركاء وتنسيق المواعيد وتقليل الوقت المستغرق في جدولة الاجتماعات.",
        },
        {
          id: "tool-14",
          title: "Dealroom",
          year: 2013,
          url: "https://dealroom.co/",
          note: "تحليل الشركات الناشئة والقطاعات والأسواق والاستثمارات واكتشاف فرص الشراكات والتوسع.",
        },
        {
          id: "tool-15",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "تنظيم بيانات الشركات والعملاء وإدارة التواصل والفرص والأنشطة التجارية ومتابعة أداء Pipeline.",
        },
        {
          id: "tool-16",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الشركات والحسابات المستهدفة وصناع القرار ومتابعة التغيرات المهنية وبناء قوائم العملاء المحتملين.",
        },
        {
          id: "tool-17",
          title: "Apollo.io",
          year: 2015,
          url: "https://www.apollo.io/",
          note: "البحث عن الشركات وجهات الاتصال وإدارة أنشطة Prospecting والتواصل التجاري ومتابعة الحملات.",
        },
        {
          id: "tool-18",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء لوحات مؤشرات لقياس نمو الفرص والإيرادات ومعدلات التحويل وأداء الفرق والشراكات.",
        },
        {
          id: "tool-19",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة الحسابات والعملاء المحتملين والفرص والتوقعات والعمليات البيعية داخل المؤسسات. اسم Dynamics 365 ظهر في 2016، بينما تعود جذور Dynamics CRM إلى فترة أقدم.",
        },
        {
          id: "tool-20",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق استراتيجيات تطوير الأعمال وخطط الحسابات ومحاضر الاجتماعات ومتابعة المبادرات والمشروعات.",
        },
        {
          id: "tool-21",
          title: "Outreach",
          year: 2016,
          url: "https://www.outreach.io/",
          note: "تنظيم وأتمتة أنشطة التواصل مع العملاء المحتملين وإدارة تسلسلات المتابعة وتحليل نتائج التواصل.",
        },
        {
          id: "tool-22",
          title: "Clari",
          year: 2013,
          url: "https://www.clari.com/",
          note: "إدارة الإيرادات والتوقعات التجارية وتحليل Pipeline ومتابعة مخاطر الصفقات وأداء فرق الإيرادات.",
        },
        {
          id: "tool-23",
          title: "Salesloft",
          year: 2011,
          url: "https://www.salesloft.com/",
          note: "إدارة أنشطة التواصل التجاري وتسلسلات المتابعة ومراقبة تفاعل العملاء وتحسين إنتاجية فرق الإيرادات.",
        },
        {
          id: "tool-24",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "إجراء اجتماعات اكتشاف الفرص والعروض التجارية ومفاوضات العملاء والشركاء عن بُعد.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل تسجيلات المكالمات والاجتماعات التجارية باستخدام الذكاء الاصطناعي، واستخراج أنماط المحادثات واعتراضات العملاء وأسباب تقدم الصفقات أو تعطلها لدعم تدريب الفريق وتحسين التوقعات.",
        },
        {
          id: "ai-2",
          title: "Clay",
          year: 2017,
          url: "https://www.clay.com/",
          note: "إثراء بيانات الشركات وجهات الاتصال وربط مصادر البيانات لبناء قوائم مستهدفة، واستخدام وكلاء وإمكانات AI لأبحاث الحسابات وتخصيص رسائل التواصل وأتمتة عمليات Prospecting.",
        },
        {
          id: "ai-3",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "دعم أبحاث السوق وتحليل المنافسين وتلخيص تقارير الأداء وإعداد مسودات استراتيجيات النمو وخطط الحسابات والمقترحات التجارية. يجب مراجعة الافتراضات والأرقام والبيانات قبل استخدامها في قرارات الإدارة.",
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
        title: "Develop an Annual Business Development Strategy",
        note: "ضع استراتيجية سنوية لتطوير الأعمال تحدد أهداف النمو والإيرادات والأسواق المستهدفة والقطاعات ذات الأولوية والشراكات المطلوبة ومؤشرات قياس النجاح.",
      },
      {
        id: "practice-2",
        title: "Create a Business Development Action Plan",
        note: "حوّل الاستراتيجية إلى خطة تنفيذ ربع سنوية وشهرية تتضمن المبادرات والمسؤوليات والموارد والميزانية والنتائج المتوقعة.",
      },
      {
        id: "practice-3",
        title: "Conduct a Market Opportunity Assessment",
        note: "حلل حجم السوق والطلب والمنافسين واتجاهات الصناعة لتحديد الأسواق والقطاعات التي تقدم فرص نمو حقيقية للشركة.",
      },
      {
        id: "practice-4",
        title: "Develop an Ideal Customer Profile",
        note: "حدد خصائص العملاء والشركات الأكثر قيمة من حيث القطاع والحجم والاحتياج والميزانية والقدرة على اتخاذ القرار والربحية المحتملة.",
      },
      {
        id: "practice-5",
        title: "Build a Market Expansion Plan",
        note: "صمم خطة لدخول سوق أو منطقة جغرافية جديدة، تشمل دراسة الطلب والمنافسة والتكاليف والقنوات والشركاء ومتطلبات التشغيل.",
      },
      {
        id: "practice-6",
        title: "Design a Business Growth Model",
        note: "حدد مصادر النمو المحتملة مثل اكتساب عملاء جدد وتوسيع الحسابات الحالية والشراكات وقنوات التوزيع وتطوير عروض جديدة.",
      },
      {
        id: "practice-7",
        title: "Develop a Go-to-Market Strategy",
        note: "ضع خطة لإطلاق منتج أو خدمة في سوق مستهدف، تشمل الجمهور والقيمة المقدمة والتسعير وقنوات الوصول والأنشطة التجارية.",
      },
      {
        id: "practice-8",
        title: "Create a Strategic Partnership Strategy",
        note: "حدد أنواع الشركاء المطلوبين وأهداف التعاون ومعايير الاختيار والقيمة المتبادلة وخطة بناء وإدارة الشراكات.",
      },
      {
        id: "practice-9",
        title: "Build a Strategic Account Development Plan",
        note: "اختر الحسابات ذات القيمة العالية، وحلل أصحاب المصلحة والاحتياجات وفرص التوسع والإيرادات المحتملة، ثم ضع خطة نمو لكل حساب.",
      },
      {
        id: "practice-10",
        title: "Design a Business Development Pipeline",
        note: "حدد مراحل Pipeline من اكتشاف الفرصة إلى التأهيل والاجتماع والمقترح والتفاوض والإغلاق، مع معايير انتقال واضحة بين المراحل.",
      },
      {
        id: "practice-11",
        title: "Establish Business Development KPIs",
        note: "حدد مؤشرات أداء قابلة للقياس مثل الفرص المؤهلة وقيمة Pipeline ومعدل التحويل والإيرادات الجديدة وقيمة الشراكات ومدة دورة الصفقة.",
      },
      {
        id: "practice-12",
        title: "Build a Business Development Dashboard",
        note: "أنشئ لوحة متابعة تعرض أداء الفريق والفرص والإيرادات ومعدلات التحويل والأنشطة والنتائج مقارنة بالأهداف.",
      },
      {
        id: "practice-13",
        title: "Create a Revenue Forecast",
        note: "أعد توقعات الإيرادات اعتمادًا على قيمة الفرص ومراحلها واحتمالات الإغلاق وتاريخ الأداء والموسمية والمخاطر التجارية.",
      },
      {
        id: "practice-14",
        title: "Design a Business Development Team Structure",
        note: "حدد الأدوار والمسؤوليات وتوزيع الأسواق والحسابات ومناطق العمل بين أعضاء الفريق بما يتناسب مع أهداف النمو.",
      },
      {
        id: "practice-15",
        title: "Build a Business Development Playbook",
        note: "وثّق خطوات البحث والتواصل وتأهيل الفرص وإدارة الاجتماعات والمقترحات والمتابعة والتفاوض والتسليم لتوحيد أسلوب العمل.",
      },
      {
        id: "practice-16",
        title: "Create a Prospecting and Outreach Framework",
        note: "صمم نظامًا لتحديد العملاء المستهدفين واختيار قنوات التواصل وكتابة الرسائل وتنظيم المتابعة وقياس معدلات الاستجابة.",
      },
      {
        id: "practice-17",
        title: "Lead a Strategic Business Meeting",
        note: "قد اجتماعًا مع عميل أو شريك استراتيجي لتحديد فرص التعاون وفهم المصالح المشتركة والاتفاق على الخطوات التجارية القادمة.",
      },
      {
        id: "practice-18",
        title: "Review High-Value Business Opportunities",
        note: "قيّم الفرص الكبيرة من حيث القيمة الاستراتيجية والربحية والموارد المطلوبة واحتمالية النجاح ومدى توافقها مع أهداف الشركة.",
      },
      {
        id: "practice-19",
        title: "Negotiate a Strategic Partnership",
        note: "أدر مفاوضات شراكة تشمل الأهداف والمنافع المتبادلة والمسؤوليات والموارد وشروط التعاون ومؤشرات قياس النتائج.",
      },
      {
        id: "practice-20",
        title: "Develop a Channel Partnership Program",
        note: "صمم برنامجًا للشركاء والموزعين يتضمن معايير الانضمام والحوافز والتدريب والدعم التجاري ومتابعة الأداء.",
      },
      {
        id: "practice-21",
        title: "Evaluate Partnership Profitability",
        note: "حلل العائد التجاري للشراكة من خلال الإيرادات والتكاليف والموارد ومعدلات التحويل والمخاطر والفرص المستقبلية.",
      },
      {
        id: "practice-22",
        title: "Develop a Commercial Proposal Framework",
        note: "أنشئ نموذجًا موحدًا للمقترحات التجارية يوضح احتياج العميل والحل والقيمة والتسعير والنطاق والالتزامات وشروط التنفيذ.",
      },
      {
        id: "practice-23",
        title: "Establish Pricing and Negotiation Guidelines",
        note: "ضع إرشادات للتسعير والخصومات وشروط التفاوض وحدود الصلاحيات وآلية اعتماد الاستثناءات بالتنسيق مع Finance والإدارة.",
      },
      {
        id: "practice-24",
        title: "Build a Sales and Business Development Alignment Plan",
        note: "حدد آلية التعاون بين Business Development وSales لتوزيع الفرص وتأهيلها وتسليمها وتحديد مسؤولية كل فريق عن مراحل الصفقة.",
      },
      {
        id: "practice-25",
        title: "Create a Business Development Budget",
        note: "حدد الميزانية اللازمة لأبحاث السوق والسفر والفعاليات والشراكات وأدوات العمل والموارد البشرية، واربط الإنفاق بالعائد المتوقع.",
      },
      {
        id: "practice-26",
        title: "Conduct a Win-Loss Analysis",
        note: "حلل الصفقات المكتسبة والمفقودة لتحديد تأثير السعر والمنافسة وجودة الفرص والتوقيت والمقترحات وأداء الفريق على النتائج.",
      },
      {
        id: "practice-27",
        title: "Design a Business Development Team Training Plan",
        note: "حدد فجوات المهارات لدى الفريق وصمم خطة تدريب في البحث والتواصل والاجتماعات والتفاوض وإدارة الحسابات واستخدام CRM.",
      },
      {
        id: "practice-28",
        title: "Conduct a Business Development Performance Review",
        note: "راجع أداء أعضاء الفريق مقابل الأهداف والأنشطة والفرص والنتائج، وحدد نقاط القوة والفجوات وخطط التحسين الفردية.",
      },
      {
        id: "practice-29",
        title: "Build a Cross-Functional Growth Initiative",
        note: "قد مبادرة مشتركة بين Business Development وSales وMarketing وProduct وOperations لتحويل فرصة سوقية إلى مشروع نمو قابل للتنفيذ.",
      },
      {
        id: "practice-30",
        title: "Develop a Business Risk Assessment",
        note: "حدد المخاطر التجارية المرتبطة بالأسواق والشركاء والعملاء والصفقات والاعتماد على مصادر إيرادات محدودة، وضع خططًا للتعامل معها.",
      },
      {
        id: "practice-31",
        title: "Prepare an Executive Business Growth Report",
        note: "أنشئ تقريرًا للإدارة يوضح أداء تطوير الأعمال والفرص الاستراتيجية والتوقعات والعقبات والقرارات المطلوبة والتوصيات.",
      },
      {
        id: "practice-32",
        title: "Create a 12-Month Business Growth Roadmap",
        note: "ضع خارطة طريق سنوية تتضمن الأسواق والمبادرات والشراكات والأهداف والموارد ومراحل التنفيذ ومؤشرات قياس النجاح.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Business Development Targets Are Consistently Missed",
        note: "حلل الأداء حسب السوق والفريق ومراحل Pipeline ومعدلات التحويل، وحدد ما إذا كانت المشكلة في الاستراتيجية أو جودة الفرص أو التنفيذ أو الموارد، ثم أعد ضبط الخطة والأهداف.",
      },
      {
        id: "troubleshooting-2",
        title: "Insufficient Qualified Business Opportunities",
        note: "راجع ICP وقنوات اكتساب الفرص ومعايير التأهيل، ووسّع البحث إلى قطاعات مناسبة مع تحسين التعاون مع Marketing وSales لزيادة جودة الفرص.",
      },
      {
        id: "troubleshooting-3",
        title: "Pipeline Value Is High but Revenue Is Low",
        note: "تحقق من دقة قيم الفرص واحتمالات الإغلاق ومراحلها وأعمارها، واستبعد الفرص غير المؤهلة، وركز على الفرص التي تمتلك احتياجًا وميزانية وقرارًا واضحًا.",
      },
      {
        id: "troubleshooting-4",
        title: "Inaccurate Revenue Forecasting",
        note: "راجع منهجية التوقعات ومصادر البيانات ومعايير احتمالية الإغلاق، وقارن التوقعات بالنتائج السابقة، واطلب تحديثات موثقة من المسؤولين عن الفرص.",
      },
      {
        id: "troubleshooting-5",
        title: "Low Opportunity Conversion Rate",
        note: "حلل التحويل بين مراحل التواصل والاجتماع والتأهيل والمقترح والتفاوض، وحدد المرحلة التي تفقد فيها الفرص، ثم حسّن الرسائل أو التأهيل أو العرض أو المتابعة.",
      },
      {
        id: "troubleshooting-6",
        title: "Long Business Development Sales Cycle",
        note: "حدد أسباب طول الدورة مثل تعدد أصحاب القرار أو تأخر الموافقات أو ضعف التأهيل، وضع خطة لكل فرصة تشمل المسؤولين والخطوات والمواعيد المتفق عليها.",
      },
      {
        id: "troubleshooting-7",
        title: "Expansion into a New Market Is Underperforming",
        note: "أعد تقييم حجم الطلب والمنافسة والتسعير وقنوات التوزيع والملاءمة المحلية وتكاليف الدخول، وحدد ما إذا كان يلزم تعديل الاستراتيجية أو تأجيل التوسع.",
      },
      {
        id: "troubleshooting-8",
        title: "High Market Entry Costs",
        note: "حلل التكاليف الثابتة والمتغيرة والموارد المطلوبة، وادرس بدائل مثل الشراكات المحلية أو الموزعين أو الإطلاق التجريبي قبل الالتزام باستثمار كبير.",
      },
      {
        id: "troubleshooting-9",
        title: "Strategic Partnership Is Not Delivering Results",
        note: "راجع الأهداف المتفق عليها والأنشطة والإحالات والإيرادات والمسؤوليات، وحدد أسباب ضعف الأداء، ثم اتفق مع الشريك على خطة تصحيح ومؤشرات واضحة.",
      },
      {
        id: "troubleshooting-10",
        title: "Partner Responsibilities Are Conflicting",
        note: "أعد توثيق نطاق عمل كل طرف وصلاحياته وموارده ومخرجاته وآلية التصعيد، ونسّق مع Legal عند الحاجة لتحديث الاتفاق.",
      },
      {
        id: "troubleshooting-11",
        title: "Overdependence on One Strategic Partner",
        note: "قيّم مخاطر تركّز الإيرادات أو العملاء لدى شريك واحد، وابدأ في تنويع قنوات الشراكة والعملاء مع الحفاظ على العلاقة الحالية.",
      },
      {
        id: "troubleshooting-12",
        title: "Key Account Is at Risk of Churn",
        note: "حدد أسباب عدم الرضا أو تراجع الاستخدام أو تغير أصحاب القرار، وضع خطة احتفاظ بالتنسيق مع Account Management وCustomer Success والفرق المعنية.",
      },
      {
        id: "troubleshooting-13",
        title: "Major Deal Is Stuck in Negotiation",
        note: "حدد البنود العالقة وصاحب القرار الحقيقي والمخاوف التجارية، وادرس بدائل في النطاق أو التسعير أو مراحل التنفيذ دون الإضرار بربحية الصفقة.",
      },
      {
        id: "troubleshooting-14",
        title: "Excessive Discounting Is Reducing Profitability",
        note: "حلل أسباب الاعتماد على الخصومات، وراجع قيمة العرض والتسعير وحدود الصلاحيات، وضع آلية موافقات تربط الخصم بمقابل تجاري واضح.",
      },
      {
        id: "troubleshooting-15",
        title: "Competitors Are Winning Strategic Accounts",
        note: "حلل أسباب خسارة الحسابات من حيث السعر والقيمة والخدمة والعلاقات والقدرات، وحدد الفجوات التي تحتاج إلى معالجة في العرض التجاري.",
      },
      {
        id: "troubleshooting-16",
        title: "Business Development Team Has Inconsistent Performance",
        note: "قارن النتائج والأنشطة ومعدلات التحويل بين أعضاء الفريق، وراجع توزيع الحسابات والتدريب والعبء والمهارات، ثم ضع خطط تطوير فردية.",
      },
      {
        id: "troubleshooting-17",
        title: "Business Development Team Lacks a Clear Process",
        note: "وثّق مراحل العمل ومعايير التأهيل ومسؤوليات الفريق وقواعد CRM وآلية المتابعة والتسليم، ثم درّب الفريق على تطبيق Playbook موحد.",
      },
      {
        id: "troubleshooting-18",
        title: "New Team Members Take Too Long to Become Productive",
        note: "راجع برنامج Onboarding ومدى وضوح الأهداف وجودة التدريب وتوفر قوائم العملاء والمواد التجارية، وضع مراحل تأهيل ومؤشرات تقدم لكل موظف جديد.",
      },
      {
        id: "troubleshooting-19",
        title: "Business Development Team Has High Turnover",
        note: "حلل أسباب المغادرة من خلال مقابلات الموظفين ومراجعة الأهداف والعبء والحوافز والإدارة وفرص التطور، ثم عالج الأسباب التنظيمية.",
      },
      {
        id: "troubleshooting-20",
        title: "Marketing and Business Development Are Misaligned",
        note: "اتفق مع Marketing على تعريف العميل المستهدف ومعايير جودة Lead ومراحل التسليم ومؤشرات النجاح، وراجع النتائج بانتظام.",
      },
      {
        id: "troubleshooting-21",
        title: "Sales and Business Development Have Ownership Conflicts",
        note: "حدد بوضوح مسؤولية كل فريق في اكتشاف الفرصة وتأهيلها وإدارة الحساب والتفاوض والإغلاق، واعتمد قواعد مشتركة لتوزيع الفرص.",
      },
      {
        id: "troubleshooting-22",
        title: "Operations Cannot Support New Business Commitments",
        note: "راجع قدرة التنفيذ والموارد والجدول الزمني مع Operations قبل اعتماد الالتزامات، وعدّل نطاق الصفقة أو موعدها بما يتوافق مع القدرة الفعلية.",
      },
      {
        id: "troubleshooting-23",
        title: "Product Limitations Block Business Opportunities",
        note: "اجمع متطلبات العملاء المتكررة وحجم الفرص المتأثرة، وشاركها مع Product لتقييم الأولويات والحلول البديلة دون تقديم وعود غير معتمدة.",
      },
      {
        id: "troubleshooting-24",
        title: "CRM Adoption Is Low Across the Team",
        note: "حدد أسباب عدم الاستخدام مثل تعقيد النظام أو غياب التدريب أو ضعف المتابعة، وبسّط الإجراءات وحدد الحد الأدنى للبيانات المطلوبة وراجع الالتزام.",
      },
      {
        id: "troubleshooting-25",
        title: "Business Development KPIs Do Not Reflect Real Performance",
        note: "راجع المؤشرات الحالية وتأكد من ارتباطها بالنتائج التجارية، ووازن بين مؤشرات النشاط وجودة الفرص والتحويل والإيرادات والربحية.",
      },
      {
        id: "troubleshooting-26",
        title: "Revenue Growth Is Not Translating into Profit",
        note: "حلل هوامش الربح وتكاليف اكتساب العملاء وتكاليف الشراكات والخدمة والخصومات، وحدد مصادر النمو غير المستدامة.",
      },
      {
        id: "troubleshooting-27",
        title: "Business Development Budget Is Exceeded",
        note: "قارن الإنفاق الفعلي بالميزانية والعائد من كل قناة ومبادرة، وحدد المصروفات غير الفعالة وأعد توزيع الموارد وفق الأولويات.",
      },
      {
        id: "troubleshooting-28",
        title: "Strategic Account Coverage Is Inadequate",
        note: "راجع الحسابات ذات القيمة العالية وأصحاب المصلحة والعلاقات الحالية، وحدد الحسابات التي تفتقر إلى خطة تطوير ومسؤول واضح.",
      },
      {
        id: "troubleshooting-29",
        title: "Business Development Strategy Is Not Executed",
        note: "حوّل المبادرات الاستراتيجية إلى أهداف تشغيلية ومسؤوليات ومواعيد ومؤشرات، وراجع التقدم دوريًا وصعّد العوائق التي تحتاج قرارات إدارية.",
      },
      {
        id: "troubleshooting-30",
        title: "Business Growth Depends on Unverified Opportunities",
        note: "لا تعتمد على توقعات السوق أو وعود الشركاء وحدها. اختبر الطلب بمقابلات العملاء والبيانات والتجارب المحدودة، وتحقق من الجدوى قبل تخصيص الموارد.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Business Development Manager
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Business Development Targets",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يبدأ اليوم بمراجعة أهداف الفريق والفرص المفتوحة والأنشطة المطلوبة، وتحديد الأولويات التي تحتاج إلى متابعة أو تدخل.",
        },
        {
          id: "junior-day-2",
          title: "Review Pipeline and Opportunity Updates",
          url: "https://knowledge.hubspot.com/reports/create-reports",
          note: "يراجع مراحل الفرص وقيمتها ومواعيدها والملاحظات المسجلة في CRM، ويتحقق من وجود خطوات تالية واضحة لكل فرصة.",
        },
        {
          id: "junior-day-3",
          title: "Prioritize Target Accounts",
          url: "https://www.salesforce.com/resources/articles/account-based-marketing/",
          note: "يحدد الشركات والحسابات ذات الأولوية بناءً على قيمتها المحتملة ومدى توافقها مع استراتيجية الشركة وفرص النمو.",
        },
        {
          id: "junior-day-4",
          title: "Review Team Outreach Activities",
          url: "https://www.salesforce.com/resources/articles/sales-prospecting/",
          note: "يتابع أنشطة التواصل مع العملاء المحتملين، ويراجع جودة الرسائل ومعدلات الاستجابة والفرص الناتجة عن الحملات.",
        },
        {
          id: "junior-day-5",
          title: "Attend Strategic Client Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يشارك في اجتماعات العملاء المهمين لمناقشة الاحتياجات وفرص التعاون والتحديات التجارية والخطوات القادمة.",
        },
        {
          id: "junior-day-6",
          title: "Support High-Value Negotiations",
          url: "https://www.pon.harvard.edu/",
          note: "يساعد في تجهيز المعلومات والعروض والبدائل التجارية المطلوبة للمفاوضات المهمة، وينسق مع الجهات صاحبة الصلاحية.",
        },
        {
          id: "junior-day-7",
          title: "Review Business Proposals",
          url: "https://www.pandadoc.com/blog/business-proposal/",
          note: "يراجع المقترحات التجارية قبل إرسالها للتأكد من وضوح نطاق التعاون والقيمة والتسعير والالتزامات وموافقتها على متطلبات العميل.",
        },
        {
          id: "junior-day-8",
          title: "Coordinate with Strategic Partners",
          url: "https://www.strategyzer.com/library",
          note: "يتابع التواصل مع الشركاء الحاليين والمحتملين، ويراجع الالتزامات والأنشطة المشتركة والفرص التي تحتاج إلى تحريك.",
        },
        {
          id: "junior-day-9",
          title: "Analyze Market and Competitor Updates",
          url: "https://www.similarweb.com/",
          note: "يراجع أخبار السوق وتحركات المنافسين والتغيرات في القطاعات المستهدفة، ويشارك المعلومات المؤثرة على الفرص التجارية.",
        },
        {
          id: "junior-day-10",
          title: "Coordinate with Sales and Marketing",
          url: "https://www.atlassian.com/team-playbook",
          note: "يتابع جودة الفرص وتوزيعها وتسليمها بين الفرق، ويناقش الحملات والقطاعات المستهدفة وأي مشكلات في تدفق العملاء المحتملين.",
        },
        {
          id: "junior-day-11",
          title: "Monitor Team Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يراجع مؤشرات الأداء اليومية والأسبوعية، مثل الاجتماعات والفرص المؤهلة ومعدل التحويل والصفقات التي تقدمت إلى مراحل جديدة.",
        },
        {
          id: "junior-day-12",
          title: "Resolve Operational Opportunity Blockers",
          url: "https://www.atlassian.com/itsm",
          note: "ينسق مع Operations وProduct وFinance لمعالجة العقبات التي تؤثر على تنفيذ العروض أو تقدم الفرص التجارية.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Business Development Reports",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يجمع بيانات الفرص والإيرادات والأنشطة والنتائج ويعد تقارير دورية توضح الأداء والفجوات والفرص التي تحتاج إلى قرار.",
        },
        {
          id: "junior-day-14",
          title: "Plan Next-Day Priorities",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يحدد الاجتماعات والمتابعات والقرارات المطلوبة والفرص ذات الأولوية لليوم التالي، ويتأكد من وضوح المسؤوليات والمواعيد.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Overall Business Growth Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يراجع أداء تطوير الأعمال مقابل أهداف الإيرادات والنمو والشراكات والتوسع، ويحدد الفجوات التي تتطلب قرارات استراتيجية.",
        },
        {
          id: "senior-day-2",
          title: "Set Strategic Business Development Priorities",
          url: "https://www.strategyzer.com/library",
          note: "يحدد أولويات الأسواق والقطاعات والحسابات والمبادرات التجارية بناءً على العائد المتوقع والموارد والمخاطر.",
        },
        {
          id: "senior-day-3",
          title: "Lead Executive-Level Business Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يقود اجتماعات مع قيادات العملاء والشركاء لمناقشة فرص التعاون الاستراتيجي والاتفاقيات طويلة المدى وتوسيع العلاقات التجارية.",
        },
        {
          id: "senior-day-4",
          title: "Evaluate Market Expansion Opportunities",
          url: "https://www.strategyzer.com/library/market-opportunity-navigator",
          note: "يراجع دراسات الأسواق الجديدة وحجم الطلب والمنافسة والتكاليف والمتطلبات التنظيمية، ويقدم توصيات بشأن الدخول أو التأجيل.",
        },
        {
          id: "senior-day-5",
          title: "Oversee Strategic Partnership Development",
          url: "https://www.strategyzer.com/library",
          note: "يتابع الشراكات ذات التأثير الكبير ويقود المفاوضات المهمة ويعتمد أهداف التعاون وآليات الحوكمة ومؤشرات الأداء.",
        },
        {
          id: "senior-day-6",
          title: "Review Major Commercial Deals",
          url: "https://www.pon.harvard.edu/",
          note: "يراجع الصفقات الكبيرة من حيث القيمة والربحية والمخاطر والالتزامات، ويتدخل في القرارات التجارية التي تتجاوز صلاحيات الفريق.",
        },
        {
          id: "senior-day-7",
          title: "Monitor Revenue Forecast and Pipeline Health",
          url: "https://knowledge.hubspot.com/reports/create-reports",
          note: "يراجع توقعات الإيرادات وتغطية Pipeline واحتمالات الإغلاق وتركيز الإيرادات، ويتأكد من واقعية التوقعات وخطط معالجة الفجوات.",
        },
        {
          id: "senior-day-8",
          title: "Manage Strategic Account Relationships",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتابع الحسابات الرئيسية ويقود خطط تطويرها ويعالج المخاطر التجارية ويبحث عن فرص زيادة الإيرادات والتعاون طويل المدى.",
        },
        {
          id: "senior-day-9",
          title: "Review Business Development Team Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يراجع أداء أعضاء الفريق والمسؤولين عن الأسواق والحسابات، ويحدد احتياجات الدعم والتطوير وإعادة توزيع المسؤوليات.",
        },
        {
          id: "senior-day-10",
          title: "Coach and Develop Team Members",
          url: "https://www.atlassian.com/team-playbook/plays/health-monitor",
          note: "يعقد جلسات توجيه ومراجعة للفرص والاجتماعات والمفاوضات، ويعمل على رفع مهارات الفريق في التأهيل وإدارة العلاقات والتفاوض.",
        },
        {
          id: "senior-day-11",
          title: "Align Business Development with Executive Leadership",
          url: "https://www.atlassian.com/team-playbook",
          note: "يعرض مستجدات النمو والفرص الاستراتيجية والموارد المطلوبة والمخاطر على الإدارة العليا، ويطلب القرارات اللازمة لتنفيذ المبادرات.",
        },
        {
          id: "senior-day-12",
          title: "Coordinate Cross-Functional Growth Initiatives",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يقود التنسيق بين Sales وMarketing وProduct وOperations وFinance لضمان توافق المبادرات التجارية مع قدرات الشركة وأهدافها.",
        },
        {
          id: "senior-day-13",
          title: "Review Commercial Strategy and Pricing",
          url: "https://www.strategyzer.com/library",
          note: "يراجع العروض والتسعير والخصومات وشروط الشراكات مع Finance والجهات المعنية لضمان التنافسية والربحية.",
        },
        {
          id: "senior-day-14",
          title: "Evaluate Partnership and Channel Performance",
          url: "https://www.salesforce.com/resources/articles/channel-sales/",
          note: "يقيس مساهمة الشركاء وقنوات التوزيع في الإيرادات واكتساب العملاء، ويقرر فرص التوسع أو إعادة الهيكلة أو إنهاء التعاون.",
        },
        {
          id: "senior-day-15",
          title: "Review Business Development Budget and Resources",
          url: "https://www.coursera.org/learn/wharton-finance",
          note: "يتابع الميزانية والإنفاق والموارد البشرية والتقنية، ويعيد توزيعها وفق العائد المتوقع وأولويات النمو.",
        },
        {
          id: "senior-day-16",
          title: "Resolve Strategic Business Risks",
          url: "https://www.iso.org/iso-31000-risk-management.html",
          note: "يتعامل مع المخاطر المتعلقة بالأسواق والصفقات والشراكات والاعتماد على عملاء رئيسيين، ويضع خططًا للحد من تأثيرها.",
        },
        {
          id: "senior-day-17",
          title: "Present Business Growth Recommendations",
          url: "https://www.strategyzer.com/library",
          note: "يقدم للإدارة توصيات مدعومة بالبيانات حول فرص التوسع والشراكات والاستثمارات التجارية وتحسين أداء تطوير الأعمال.",
        },
        {
          id: "senior-day-18",
          title: "Update Long-Term Business Development Roadmap",
          url: "https://www.atlassian.com/agile/product-management/product-roadmap",
          note: "يراجع خارطة طريق النمو ويحدث الأهداف والمبادرات والأسواق المستهدفة والموارد ومؤشرات الأداء وفق النتائج والتغيرات السوقية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI Strategic Business Research",
          description:
            "استخدام AI لدراسة الأسواق والفرص الاستراتيجية والمنافسين والشركاء واتجاهات النمو.",
          days: [
            {
              id: "bdm-ai-research-1",
              title: "AI Market Expansion Research",
              url: "https://www.perplexity.ai/",
              note: "يدرس الأسواق والقطاعات الجديدة، وحجم الطلب والمنافسة والفرص والعوائق، ويجهز Market Opportunity Brief للإدارة.",
            },
            {
              id: "bdm-ai-research-2",
              title: "AI Competitive Intelligence",
              url: "https://www.similarweb.com/",
              note: "يراقب المنافسين ونماذج أعمالهم وقنوات التوزيع والتسعير والتوسعات والشراكات، ويحدد التغيرات التي قد تؤثر على تنافسية الشركة.",
            },
            {
              id: "bdm-ai-research-3",
              title: "AI Strategic Partnership Discovery",
              url: "https://chatgpt.com/",
              note: "يكتشف أنواع الشركاء الاستراتيجيين المحتملين، مثل الموزعين والمنصات ومقدمي الخدمات وشركات التكنولوجيا، ويقارن القيمة المتبادلة.",
            },
            {
              id: "bdm-ai-research-4",
              title: "AI Industry and Business Model Intelligence",
              url: "https://www.strategyzer.com/",
              note: "يحلل نماذج الأعمال والإيرادات والتوزيع والتسعير في القطاع، ويكتشف فرص تطوير نموذج عمل الشركة.",
            },
            {
              id: "bdm-ai-research-5",
              title: "AI Strategic Account Intelligence",
              url: "https://www.linkedin.com/sales/",
              note: "يحلل الحسابات الاستراتيجية والعملاء الرئيسيين وأصحاب القرار والتغيرات داخل الشركات، لاكتشاف فرص النمو والمخاطر.",
            },
            {
              id: "bdm-ai-research-6",
              title: "AI Market Entry Research",
              url: "https://www.strategyzer.com/library/market-opportunity-navigator",
              note: "يدرس بدائل دخول الأسواق الجديدة، مثل التوسع المباشر أو الشراكات أو الموزعين أو التحالفات التجارية.",
            },
            {
              id: "bdm-ai-research-7",
              title: "AI Growth Opportunity Identification",
              url: "https://chatgpt.com/",
              note: "يربط بين بيانات السوق والعملاء والمنتجات وقنوات التوزيع لاكتشاف فرص نمو جديدة، ويصنفها حسب القيمة والجدوى.",
            },
            {
              id: "bdm-ai-research-8",
              title: "AI Business Risk and Market Signals",
              url: "https://www.google.com/alerts",
              note: "يتابع الأخبار والتغيرات التنظيمية والاقتصادية وتحركات المنافسين وإشارات المخاطر التي قد تؤثر على خطط النمو.",
            },
          ],
        },

        analysis: {
          title: "AI Business Performance and Strategic Analysis",
          description:
            "تحليل الأداء التجاري والربحية والتوقعات والفرص والمخاطر لدعم القرارات الإدارية.",
          days: [
            {
              id: "bdm-ai-analysis-1",
              title: "AI Business Development KPI Analysis",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يحلل مؤشرات الأداء مثل New Revenue، Qualified Opportunities، Win Rate، Pipeline Coverage، Partnership Revenue، وMarket Expansion.",
            },
            {
              id: "bdm-ai-analysis-2",
              title: "AI Pipeline Health and Forecast Analysis",
              url: "https://www.salesforce.com/products/analytics/overview/",
              note: "يحلل قيمة Pipeline ومراحل الفرص وأعمار الصفقات واحتمالات الإغلاق والانحراف عن التوقعات، ويحدد فجوات الإيرادات.",
            },
            {
              id: "bdm-ai-analysis-3",
              title: "AI Revenue Forecasting and Scenario Planning",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يبني سيناريوهات الإيرادات المتوقعة وفق البيانات التاريخية والفرص الحالية ومعدلات التحويل والافتراضات التجارية.",
            },
            {
              id: "bdm-ai-analysis-4",
              title: "AI Market Opportunity Prioritization",
              url: "https://chatgpt.com/",
              note: "يقارن الأسواق والمبادرات وفق حجم الفرصة والعائد المتوقع والموارد المطلوبة والوقت والمخاطر والملاءمة الاستراتيجية.",
            },
            {
              id: "bdm-ai-analysis-5",
              title: "AI Partnership ROI and Profitability Analysis",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يقيس العائد الفعلي والمتوقع للشراكات بعد احتساب التكاليف والعمولات والموارد والهوامش ومساهمة كل شريك.",
            },
            {
              id: "bdm-ai-analysis-6",
              title: "AI Sales and Business Development Funnel Analysis",
              url: "https://www.hubspot.com/products/sales",
              note: "يحلل مراحل اكتساب الفرص وتحويلها إلى اجتماعات وعروض وصفقات، ويحدد نقاط التسرب وأسباب ضعف التحويل.",
            },
            {
              id: "bdm-ai-analysis-7",
              title: "AI Team Performance Analysis",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يقارن أداء أعضاء الفريق والأسواق والحسابات من حيث جودة الفرص والتحويل والإيرادات ودورة الصفقة، مع مراعاة اختلاف أحجام الفرص.",
            },
            {
              id: "bdm-ai-analysis-8",
              title: "AI Budget Allocation Analysis",
              url: "https://chatgpt.com/",
              note: "يقارن العائد المتوقع من توجيه الميزانية إلى الأسواق والقطاعات والشراكات المختلفة، ويجهز سيناريوهات لتوزيع الموارد.",
            },
            {
              id: "bdm-ai-analysis-9",
              title: "AI Strategic Risk Analysis",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "يحلل مخاطر تركّز الإيرادات والاعتماد على شريك أو عميل واحد ومخاطر التوسع والالتزامات التجارية.",
            },
            {
              id: "bdm-ai-analysis-10",
              title: "AI Executive Business Insights",
              url: "https://chatgpt.com/",
              note: "يحول تقارير الأداء إلى استنتاجات إدارية واضحة توضح ما الذي تغير ولماذا وما تأثيره وما القرار الذي يحتاج إلى تدخل.",
            },
          ],
        },

        production: {
          title: "AI Strategic Business Development Production",
          description:
            "إنتاج الخطط الاستراتيجية والتقارير التنفيذية والموازنات والمقترحات التجارية.",
          days: [
            {
              id: "bdm-ai-production-1",
              title: "AI Business Development Strategy",
              url: "https://chatgpt.com/",
              note: "يساعد في إعداد مسودة استراتيجية تطوير الأعمال التي تشمل الأسواق المستهدفة وأهداف النمو والقطاعات والحسابات والشراكات.",
            },
            {
              id: "bdm-ai-production-2",
              title: "AI Annual Business Development Plan",
              url: "https://www.notion.com/",
              note: "يجهز خطة سنوية تتضمن الأهداف التجارية والمبادرات والمواعيد والمسؤوليات والميزانية ومؤشرات الأداء.",
            },
            {
              id: "bdm-ai-production-3",
              title: "AI Market Expansion Business Case",
              url: "https://gamma.app/",
              note: "ينشئ Business Case للتوسع في سوق جديد يشمل حجم الفرصة والتكاليف والموارد والسيناريوهات والعائد والمخاطر.",
            },
            {
              id: "bdm-ai-production-4",
              title: "AI Strategic Partnership Proposal",
              url: "https://www.pandadoc.com/",
              note: "يجهز مسودة مقترح شراكة استراتيجي يوضح أهداف التعاون والقيمة المتبادلة ونموذج الإيرادات والمسؤوليات ومؤشرات النجاح.",
            },
            {
              id: "bdm-ai-production-5",
              title: "AI Revenue Forecast and Budget Plan",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يساعد في إعداد توقعات الإيرادات وخطة الميزانية وتوزيع الموارد وفق السيناريوهات التجارية المعتمدة.",
            },
            {
              id: "bdm-ai-production-6",
              title: "AI Executive Performance Report",
              url: "https://gamma.app/",
              note: "يجهز عرضًا تنفيذيًا للإدارة يوضح النتائج مقابل الأهداف والفجوات والمخاطر والفرص والقرارات المطلوبة.",
            },
            {
              id: "bdm-ai-production-7",
              title: "AI Business Development Roadmap",
              url: "https://www.atlassian.com/agile/product-management/product-roadmap",
              note: "يحول الأهداف الاستراتيجية إلى خارطة طريق تشمل المبادرات والمراحل والفرق المسؤولة والموارد ومواعيد التنفيذ.",
            },
            {
              id: "bdm-ai-production-8",
              title: "AI Team Performance Review",
              url: "https://chatgpt.com/",
              note: "يساعد في إعداد مراجعات أداء الفريق، وتحديد فجوات المهارات والتدريب وتوزيع المسؤوليات وأهداف التطوير.",
            },
            {
              id: "bdm-ai-production-9",
              title: "AI Commercial Strategy and Pricing Review",
              url: "https://www.strategyzer.com/",
              note: "يجهز تحليلات ومقارنات لنماذج التسعير والخصومات والعمولات وشروط الشراكات لدعم مراجعة الاستراتيجية التجارية.",
            },
            {
              id: "bdm-ai-production-10",
              title: "AI Strategic Decision Brief",
              url: "https://chatgpt.com/",
              note: "ينشئ مستندًا مختصرًا للقرار يتضمن المشكلة والخيارات والبيانات والافتراضات والتكلفة والعائد والمخاطر والتوصية.",
            },
          ],
        },

        automation: {
          title: "AI Business Development Management Automation",
          description:
            "أتمتة التقارير ومراقبة الأداء والفرص والتوقعات والتنسيق بين الفرق.",
          days: [
            {
              id: "bdm-ai-automation-1",
              title: "Automated Executive KPI Reporting",
              url: "https://n8n.io/",
              note: "يجمع بيانات الأداء من CRM ومصادر التقارير ويجهز Executive KPI Report بصورة دورية.",
            },
            {
              id: "bdm-ai-automation-2",
              title: "AI Pipeline Risk Alerts",
              url: "https://n8n.io/",
              note: "يراقب الفرص المتوقفة وتأخر التحديثات وانخفاض احتمالات الإغلاق، ويرسل تنبيهات للمسؤولين.",
            },
            {
              id: "bdm-ai-automation-3",
              title: "Automated Revenue Forecast Updates",
              url: "https://www.make.com/",
              note: "يجمع التغييرات في الفرص ومراحلها وقيمتها لتحديث مدخلات توقعات الإيرادات وفق قواعد واضحة.",
            },
            {
              id: "bdm-ai-automation-4",
              title: "Strategic Account Health Monitoring",
              url: "https://n8n.io/",
              note: "يراقب مؤشرات الحسابات الرئيسية مثل الإيرادات والتفاعل والفرص المفتوحة ومشكلات التنفيذ، ويرسل إشارات عند ظهور مخاطر.",
            },
            {
              id: "bdm-ai-automation-5",
              title: "Partnership Performance Monitoring",
              url: "https://n8n.io/",
              note: "يجمع نتائج الشراكات من مصادر البيانات المتاحة ويقارن الأداء بالأهداف والالتزامات المتفق عليها.",
            },
            {
              id: "bdm-ai-automation-6",
              title: "Market Intelligence Alert Workflow",
              url: "https://www.make.com/",
              note: "يراقب الأخبار والتغيرات في الأسواق والشركات المستهدفة، ويصنف التنبيهات حسب تأثيرها المحتمل على النمو.",
            },
            {
              id: "bdm-ai-automation-7",
              title: "Cross-Functional Task Coordination",
              url: "https://n8n.io/",
              note: "ينشئ مهام متابعة بين Business Development وSales وMarketing وProduct وOperations وفق المسؤوليات المتفق عليها.",
            },
            {
              id: "bdm-ai-automation-8",
              title: "Automated Team Performance Tracking",
              url: "https://www.make.com/",
              note: "يجمع بيانات مؤشرات الفريق ويجهز ملخصات دورية عن الأهداف والنتائج والفجوات.",
            },
            {
              id: "bdm-ai-automation-9",
              title: "Strategic Initiative Progress Monitoring",
              url: "https://n8n.io/",
              note: "يتابع تقدم مبادرات النمو والشراكات ودخول الأسواق الجديدة، وينبه عند التأخر أو وجود عوائق.",
            },
            {
              id: "bdm-ai-automation-10",
              title: "Executive Decision Follow-up",
              url: "https://n8n.io/",
              note: "يتابع القرارات الصادرة عن اجتماعات الإدارة ويربط كل قرار بالمسؤول والموعد والحالة والنتيجة.",
            },
          ],
        },

        appBuilder: {
          title: "AI Business Development Management App Builder",
          description:
            "بناء أنظمة ولوحات إدارية تساعد مدير تطوير الأعمال في إدارة النمو والأداء والموارد والقرارات.",
          days: [
            {
              id: "bdm-ai-app-1",
              title: "Business Development Executive Command Center",
              url: "https://lovable.dev/",
              note: "يبني لوحة مركزية تعرض الإيرادات والفرص والأسواق والشراكات وأداء الفريق والمبادرات والقرارات المطلوبة.",
            },
            {
              id: "bdm-ai-app-2",
              title: "Growth Strategy Planning App",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا لتوثيق أهداف النمو والمبادرات والأسواق المستهدفة والموارد والمسؤوليات ومواعيد التنفيذ.",
            },
            {
              id: "bdm-ai-app-3",
              title: "Market Expansion Decision Tool",
              url: "https://lovable.dev/",
              note: "يبني أداة لمقارنة الأسواق الجديدة وفق حجم الفرصة والتكاليف والقدرات والمنافسة والمخاطر والعائد المتوقع.",
            },
            {
              id: "bdm-ai-app-4",
              title: "Revenue Forecasting Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يعرض توقعات الإيرادات والسيناريوهات التجارية والفجوة بين المستهدف والنتائج الفعلية.",
            },
            {
              id: "bdm-ai-app-5",
              title: "Strategic Partnership Performance Dashboard",
              url: "https://lovable.dev/",
              note: "يتابع الشركاء والإيرادات والإحالات والتحويلات والتكاليف والالتزامات ومؤشرات أداء كل شراكة.",
            },
            {
              id: "bdm-ai-app-6",
              title: "Business Development Team Scorecard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يعرض مؤشرات الفريق والأفراد والأسواق والحسابات مع مقارنة الأداء بالأهداف وجودة الفرص.",
            },
            {
              id: "bdm-ai-app-7",
              title: "Business Development Budget Allocation Tool",
              url: "https://bolt.new/",
              note: "ينشئ أداة لمقارنة سيناريوهات توزيع الميزانية والموارد بين الأسواق والمبادرات والشراكات.",
            },
            {
              id: "bdm-ai-app-8",
              title: "Strategic Account Growth Planner",
              url: "https://lovable.dev/",
              note: "يبني نظامًا لإدارة الحسابات الاستراتيجية وخطط نموها والفرص المفتوحة والمخاطر والعلاقات مع صناع القرار.",
            },
            {
              id: "bdm-ai-app-9",
              title: "Business Development Risk Register",
              url: "https://replit.com/",
              note: "ينشئ سجلًا للمخاطر التجارية والاستراتيجية مع احتمالية الحدوث والتأثير والمسؤول وخطة المعالجة.",
            },
            {
              id: "bdm-ai-app-10",
              title: "Executive Decision Dashboard",
              url: "https://lovable.dev/",
              note: "يعرض القرارات المفتوحة والبدائل والتوصيات والتكلفة والعائد والمخاطر والجهة المسؤولة عن الاعتماد.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Business Development Manager Agent",
          description:
            "وكيل إداري يساعد مدير تطوير الأعمال في مراقبة الأداء وتحليل النمو وتجهيز التوصيات ومتابعة تنفيذ المبادرات.",
          days: [
            {
              id: "bdm-agent-single-1",
              title: "Strategic Market Intelligence Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يراقب الأسواق والمنافسين والقطاعات الجديدة ويجهز تقارير بالفرص والتهديدات والتغيرات المؤثرة.",
            },
            {
              id: "bdm-agent-single-2",
              title: "Growth Opportunity Analysis Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يحلل فرص النمو ويقارن الأسواق والمبادرات حسب القيمة والجدوى والموارد والمخاطر.",
            },
            {
              id: "bdm-agent-single-3",
              title: "Revenue Forecasting Agent",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يحلل بيانات Pipeline والإيرادات التاريخية ومعدلات التحويل ويجهز توقعات وسيناريوهات الإيرادات.",
            },
            {
              id: "bdm-agent-single-4",
              title: "Pipeline Intelligence Agent",
              url: "https://www.salesforce.com/products/analytics/overview/",
              note: "يراقب صحة Pipeline ويحدد الصفقات المتوقفة والفجوات ومخاطر عدم تحقيق الأهداف.",
            },
            {
              id: "bdm-agent-single-5",
              title: "Strategic Partnership Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يتابع الشراكات الاستراتيجية ويحلل نتائجها والتزاماتها وفرص التوسع وتحسين القيمة المتبادلة.",
            },
            {
              id: "bdm-agent-single-6",
              title: "Business Development Team Performance Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يحلل مؤشرات أداء الفريق ويحدد فجوات النتائج والمهارات والاحتياجات التدريبية.",
            },
            {
              id: "bdm-agent-single-7",
              title: "Strategic Account Growth Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يراقب الحسابات الرئيسية ويحدد فرص زيادة الإيرادات والتعاون ومخاطر فقدان الحسابات.",
            },
            {
              id: "bdm-agent-single-8",
              title: "Commercial Profitability Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يحلل هوامش الربح والتكاليف والعمولات والتسعير والعائد المتوقع من الصفقات والشراكات.",
            },
            {
              id: "bdm-agent-single-9",
              title: "Budget Allocation Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يقارن سيناريوهات توزيع الموارد والميزانيات ويعرض التأثير المتوقع لكل بديل.",
            },
            {
              id: "bdm-agent-single-10",
              title: "Business Development Risk Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يراقب المخاطر التجارية ومخاطر السوق والشراكات وتركيز الإيرادات، ويقترح إجراءات تخفيف المخاطر.",
            },
            {
              id: "bdm-agent-single-11",
              title: "Executive Reporting Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجمع نتائج التحليلات ويجهز تقارير الإدارة والعروض التنفيذية وملخصات القرارات المطلوبة.",
            },
            {
              id: "bdm-agent-single-12",
              title: "Strategic Initiative Monitoring Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يتابع تنفيذ مبادرات النمو والشراكات والتوسع ويكشف التأخير والعقبات والمسؤوليات غير المحسومة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Business Development Management System",
          description:
            "نظام إداري متعدد الوكلاء يتعاون في تحليل الأسواق والفرص والإيرادات والفريق والشراكات، ويقدم توصيات متكاملة لمدير تطوير الأعمال.",
          agents: {
            marketIntelligenceAgent: {
              title: "Market Intelligence Agent",
              description:
                "مسؤول عن متابعة الأسواق والمنافسين والقطاعات والفرص الخارجية.",
              days: [
                {
                  id: "bdm-multi-market-1",
                  title: "Market Trend Monitoring",
                  url: "https://www.perplexity.ai/",
                  note: "يتابع تغيرات الأسواق والقطاعات والطلب واتجاهات النمو.",
                },
                {
                  id: "bdm-multi-market-2",
                  title: "Competitor Intelligence",
                  url: "https://www.similarweb.com/",
                  note: "يحلل تحركات المنافسين ونماذج الأعمال والتسعير وقنوات التوزيع.",
                },
                {
                  id: "bdm-multi-market-3",
                  title: "Market Expansion Opportunities",
                  url: "https://www.strategyzer.com/",
                  note: "يحدد فرص التوسع ويجهز مقارنة أولية بين الأسواق المستهدفة.",
                },
              ],
            },

            growthStrategyAgent: {
              title: "Growth Strategy Agent",
              description:
                "مسؤول عن تحليل فرص النمو وتحويلها إلى مبادرات قابلة للتقييم.",
              days: [
                {
                  id: "bdm-multi-growth-1",
                  title: "Growth Opportunity Discovery",
                  url: "https://chatgpt.com/",
                  note: "يكتشف فرص نمو من العملاء والمنتجات والأسواق والشراكات.",
                },
                {
                  id: "bdm-multi-growth-2",
                  title: "Strategic Initiative Prioritization",
                  url: "https://chatgpt.com/",
                  note: "يرتب المبادرات حسب العائد المتوقع والموارد والمخاطر والملاءمة الاستراتيجية.",
                },
                {
                  id: "bdm-multi-growth-3",
                  title: "Growth Roadmap Preparation",
                  url: "https://www.atlassian.com/agile/product-management/product-roadmap",
                  note: "يحول المبادرات ذات الأولوية إلى خارطة طريق بمراحل ومسؤوليات ومؤشرات قياس.",
                },
              ],
            },

            revenueForecastingAgent: {
              title: "Revenue Forecasting Agent",
              description:
                "مسؤول عن تحليل الإيرادات المتوقعة وتغطية Pipeline وسيناريوهات النمو.",
              days: [
                {
                  id: "bdm-multi-revenue-1",
                  title: "Revenue Data Consolidation",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يجمع البيانات التاريخية والفرص الحالية والإيرادات المتحققة.",
                },
                {
                  id: "bdm-multi-revenue-2",
                  title: "Revenue Forecast Modeling",
                  url: "https://chatgpt.com/",
                  note: "يجهز سيناريوهات توقع الإيرادات مع توضيح الافتراضات ومصادر البيانات.",
                },
                {
                  id: "bdm-multi-revenue-3",
                  title: "Forecast Variance Analysis",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يقارن التوقعات بالنتائج الفعلية ويحلل أسباب الانحراف.",
                },
              ],
            },

            pipelineIntelligenceAgent: {
              title: "Pipeline Intelligence Agent",
              description: "مسؤول عن مراقبة جودة الفرص التجارية وصحة Pipeline.",
              days: [
                {
                  id: "bdm-multi-pipeline-1",
                  title: "Pipeline Health Monitoring",
                  url: "https://www.hubspot.com/products/sales",
                  note: "يراقب قيمة الفرص ومراحلها وتغطية الأهداف.",
                },
                {
                  id: "bdm-multi-pipeline-2",
                  title: "Deal Risk Identification",
                  url: "https://chatgpt.com/",
                  note: "يحدد الصفقات المتوقفة والفرص المعرضة للخسارة وأسباب التعطل.",
                },
                {
                  id: "bdm-multi-pipeline-3",
                  title: "Pipeline Improvement Recommendations",
                  url: "https://chatgpt.com/",
                  note: "يقترح إجراءات لتحسين التأهيل والتحويل وسرعة تقدم الفرص.",
                },
              ],
            },

            partnershipStrategyAgent: {
              title: "Strategic Partnership Agent",
              description:
                "مسؤول عن تحليل الشراكات الاستراتيجية وأدائها وفرص تطويرها.",
              days: [
                {
                  id: "bdm-multi-partnership-1",
                  title: "Strategic Partner Discovery",
                  url: "https://www.linkedin.com/",
                  note: "يبحث عن شركاء محتملين يحققون قيمة استراتيجية أو تجارية للشركة.",
                },
                {
                  id: "bdm-multi-partnership-2",
                  title: "Partnership Business Case",
                  url: "https://www.strategyzer.com/",
                  note: "يحلل القيمة المتبادلة ونموذج الإيرادات والموارد والالتزامات والمخاطر.",
                },
                {
                  id: "bdm-multi-partnership-3",
                  title: "Partnership Performance Monitoring",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يقيس الإيرادات والإحالات والتحويلات والتكاليف ومدى تحقيق أهداف الشراكة.",
                },
              ],
            },

            strategicAccountAgent: {
              title: "Strategic Account Growth Agent",
              description:
                "مسؤول عن تحليل الحسابات الرئيسية واكتشاف فرص زيادة الإيرادات وتقوية العلاقات.",
              days: [
                {
                  id: "bdm-multi-account-1",
                  title: "Strategic Account Research",
                  url: "https://www.linkedin.com/sales/",
                  note: "يجمع معلومات الحسابات الرئيسية وصناع القرار والتغيرات في احتياجاتهم.",
                },
                {
                  id: "bdm-multi-account-2",
                  title: "Account Growth Opportunity Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحدد فرص التوسع في الخدمات والمنتجات والتعاون داخل الحسابات الحالية.",
                },
                {
                  id: "bdm-multi-account-3",
                  title: "Strategic Account Risk Monitoring",
                  url: "https://chatgpt.com/",
                  note: "يراقب مخاطر فقدان الحسابات أو تراجع الإيرادات أو ضعف العلاقات.",
                },
              ],
            },

            commercialFinanceAgent: {
              title: "Commercial Finance and Profitability Agent",
              description:
                "مسؤول عن تحليل الجدوى التجارية والربحية والميزانيات.",
              days: [
                {
                  id: "bdm-multi-finance-1",
                  title: "Deal Profitability Analysis",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يحلل إيرادات الصفقات وتكاليفها وهوامش الربح والعمولات.",
                },
                {
                  id: "bdm-multi-finance-2",
                  title: "Budget Allocation Scenarios",
                  url: "https://chatgpt.com/",
                  note: "يقارن بدائل توزيع الميزانية والموارد على المبادرات والأسواق.",
                },
                {
                  id: "bdm-multi-finance-3",
                  title: "Commercial Pricing Analysis",
                  url: "https://www.strategyzer.com/",
                  note: "يحلل نماذج التسعير والخصومات وتأثيرها المتوقع على الربحية والتنافسية.",
                },
              ],
            },

            teamPerformanceAgent: {
              title: "Team Performance and Development Agent",
              description:
                "مسؤول عن تحليل أداء الفريق وتحديد احتياجات التطوير والتدريب.",
              days: [
                {
                  id: "bdm-multi-team-1",
                  title: "Team KPI Monitoring",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يتابع مؤشرات الأداء الفردية والجماعية مقارنة بالأهداف.",
                },
                {
                  id: "bdm-multi-team-2",
                  title: "Performance Gap Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحدد فجوات النتائج والمهارات والتحديات التي تؤثر على الأداء.",
                },
                {
                  id: "bdm-multi-team-3",
                  title: "Team Development Recommendations",
                  url: "https://www.atlassian.com/team-playbook",
                  note: "يقترح احتياجات التدريب والتوجيه وإعادة توزيع المسؤوليات.",
                },
              ],
            },

            riskManagementAgent: {
              title: "Business Development Risk Agent",
              description:
                "مسؤول عن اكتشاف وتحليل المخاطر التجارية والاستراتيجية.",
              days: [
                {
                  id: "bdm-multi-risk-1",
                  title: "Market and Expansion Risk Assessment",
                  url: "https://www.iso.org/iso-31000-risk-management.html",
                  note: "يحلل مخاطر دخول الأسواق الجديدة والاعتماد على افتراضات غير مؤكدة.",
                },
                {
                  id: "bdm-multi-risk-2",
                  title: "Revenue Concentration Risk",
                  url: "https://chatgpt.com/",
                  note: "يحلل اعتماد الإيرادات على عدد محدود من العملاء أو الشركاء أو الأسواق.",
                },
                {
                  id: "bdm-multi-risk-3",
                  title: "Strategic Risk Mitigation Planning",
                  url: "https://chatgpt.com/",
                  note: "يجهز خيارات للتعامل مع المخاطر ويحدد المسؤوليات وإجراءات المتابعة.",
                },
              ],
            },

            executiveReportingAgent: {
              title: "Executive Reporting Agent",
              description:
                "مسؤول عن تجميع التحليلات وتحويلها إلى تقارير وتوصيات للإدارة.",
              days: [
                {
                  id: "bdm-multi-report-1",
                  title: "Executive KPI Reporting",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يجمع نتائج الأداء التجاري والشراكات والفرص والإيرادات.",
                },
                {
                  id: "bdm-multi-report-2",
                  title: "Strategic Insights Consolidation",
                  url: "https://chatgpt.com/",
                  note: "يربط نتائج أبحاث السوق والتحليلات المالية ومؤشرات الفريق لاستخراج الاستنتاجات المهمة.",
                },
                {
                  id: "bdm-multi-report-3",
                  title: "Executive Presentation Preparation",
                  url: "https://gamma.app/",
                  note: "يجهز عرضًا تنفيذيًا يوضح الأداء والفرص والمخاطر والقرارات المطلوبة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Business Development Management Supervisor Agent",
              description:
                "ينسق بين الوكلاء ويجمع نتائجهم ويراجع التوصيات قبل عرضها على مدير تطوير الأعمال.",
              days: [
                {
                  id: "bdm-multi-supervisor-1",
                  title: "Coordinate Strategic Analysis Tasks",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يوزع مهام البحث والتحليل والتوقعات ومراقبة الأداء على الوكلاء المتخصصين.",
                },
                {
                  id: "bdm-multi-supervisor-2",
                  title: "Cross-Functional Data Validation",
                  url: "https://platform.openai.com/docs/guides/evals",
                  note: "يراجع اتساق بيانات السوق والإيرادات والفرص والشراكات، ويكشف التعارضات والافتراضات غير المدعومة.",
                },
                {
                  id: "bdm-multi-supervisor-3",
                  title: "Strategic Opportunity Prioritization",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يقارن توصيات الوكلاء ويجهز ترتيبًا للأولويات بناءً على القيمة والمخاطر والموارد.",
                },
                {
                  id: "bdm-multi-supervisor-4",
                  title: "Business Performance Diagnosis",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يربط مؤشرات الأداء بالنتائج التجارية ويحدد أسباب الفجوات والمشكلات التي تحتاج تدخل الإدارة.",
                },
                {
                  id: "bdm-multi-supervisor-5",
                  title: "Executive Decision Briefing",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يجهز ملخصًا للقرارات يتضمن المشكلة والخيارات والتكاليف والعوائد والمخاطر والتوصية.",
                },
                {
                  id: "bdm-multi-supervisor-6",
                  title: "Human Approval and Governance",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يرفع القرارات الحساسة إلى مدير تطوير الأعمال أو الإدارة العليا، ولا يعتمد ميزانيات أو أسعارًا أو اتفاقيات أو التزامات نيابة عن أصحاب الصلاحية.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Business Development Manager
     * ----------------------------------------------------- */

    skills: [
      "Business Development Strategy",
      "Business Growth Planning",
      "Strategic Planning",
      "Business Opportunity Identification",
      "New Market Development",
      "Market Expansion Strategy",
      "Market Research",
      "Market Segmentation",
      "Competitive Analysis",
      "Industry Analysis",
      "Customer and Market Insights",
      "Ideal Customer Profile (ICP) Development",
      "Value Proposition Development",
      "Business Model Analysis",
      "Go-to-Market (GTM) Strategy",
      "Revenue Growth Strategy",
      "Business Performance Management",
      "Strategic Partnership Development",
      "Partnership Management",
      "Channel Development",
      "Channel Partnership Strategy",
      "Strategic Account Development",
      "Key Account Management",
      "B2B Business Development",
      "B2C Business Development",
      "Enterprise Business Development",
      "Lead Generation Strategy",
      "Prospecting Strategy",
      "Opportunity Qualification",
      "Pipeline Management",
      "Business Development Funnel Management",
      "Commercial Negotiation",
      "Contract Negotiation",
      "Proposal Development",
      "Business Case Development",
      "Pricing Strategy",
      "Revenue Forecasting",
      "Sales Forecasting",
      "Financial Analysis",
      "ROI Analysis",
      "Profitability Analysis",
      "Budget Planning",
      "Business Development KPIs",
      "Performance Dashboards",
      "Conversion Rate Analysis",
      "Win-Loss Analysis",
      "Customer Acquisition Strategy",
      "Customer Retention Strategy",
      "Upselling and Cross-selling Strategy",
      "Strategic Relationship Management",
      "Stakeholder Management",
      "Executive Communication",
      "Business Presentation",
      "Decision-Making",
      "Risk Assessment",
      "Commercial Due Diligence",
      "Business Opportunity Evaluation",
      "Growth Initiative Management",
      "Business Development Team Management",
      "Team Leadership",
      "Team Coaching",
      "Performance Management",
      "Recruitment and Onboarding",
      "Business Development Training",
      "Process Design and Optimization",
      "Business Development Playbook Development",
      "Cross-functional Collaboration",
      "Sales and Marketing Alignment",
      "Sales and Business Development Coordination",
      "Operations Coordination",
      "Product and Market Alignment",
      "Strategic Problem Solving",
      "Project and Initiative Management",
      "Change Management",
      "CRM Strategy and Governance",
      "CRM Data Management",
      "Salesforce",
      "HubSpot CRM",
      "Microsoft Dynamics 365",
      "Pipedrive",
      "Zoho CRM",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Crunchbase",
      "Dealroom",
      "Similarweb",
      "Clay",
      "Google Trends",
      "Gong",
      "Clari",
      "Outreach",
      "Salesloft",
      "Microsoft Excel",
      "Google Sheets",
      "Power BI",
      "Tableau",
      "Google Analytics 4",
      "Miro",
      "Notion",
      "DocuSign",
      "PandaDoc",
      "Calendly",
      "Zoom",
      "Business Writing",
      "Analytical Thinking",
      "Strategic Thinking",
      "Communication Skills",
      "Relationship Building",
      "Influencing and Persuasion",
      "Conflict Resolution",
      "Time and Priority Management",
      "Adaptability",
      "Accountability",
      "Leadership and Delegation",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Business Development Manager باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / إدارة تطوير الأعمال",
      level: "المستوى الوظيفي",
      title: "Business Development Manager",
      arabicTitle: "مدير تطوير الأعمال",
      intro:
        "يقود مدير تطوير الأعمال أنشطة النمو التجاري من خلال تحديد فرص جديدة، وتطوير الأسواق والشراكات الاستراتيجية، وبناء العلاقات التجارية، وتحويل الفرص إلى نتائج قابلة للقياس. يجمع الدور بين التخطيط الاستراتيجي، وإدارة الفرص، والتفاوض، وقيادة المبادرات والفِرق.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ملخص الدور",
      roleSummaryText:
        "مسؤول عن قيادة وتطوير استراتيجية نمو الأعمال، وتحديد الأسواق والفرص ذات الأولوية، وبناء الشراكات والقنوات التجارية، وإدارة خط فرص النمو، ومتابعة مؤشرات الأداء والإيرادات. وقد يشرف على فريق تطوير الأعمال أو يقود مبادرات مشتركة مع المبيعات والتسويق والمنتج والعمليات، حسب هيكل الشركة.",

      focus: "مجالات التركيز",
      focusItems: [
        "تحديد فرص النمو والتوسع في الأسواق والعملاء والقطاعات الجديدة.",
        "بناء الشراكات الاستراتيجية وتطوير العلاقات التجارية طويلة الأمد.",
        "إدارة خط الفرص التجارية والتفاوض على الاتفاقيات والمقترحات.",
        "وضع خطط تطوير الأعمال ومؤشرات الأداء والتوقعات التجارية.",
        "قيادة الفريق وتحسين عمليات تطوير الأعمال والتنسيق مع الإدارات الأخرى.",
      ],

      organize: "حدود الدور وعلاقته بالتخصصات الأخرى",
      organizeText:
        "يختلف Business Development Manager عن Business Development Executive الذي يركز غالبًا على تنفيذ أنشطة البحث والتواصل والمتابعة اليومية للفرص. أما Business Developer فقد يكون مسمى عامًا لمتخصص تطوير الأعمال، وقد تتداخل مسؤولياته مع أدوار أخرى. ويعمل Business Development Director عادة على نطاق قيادي أوسع، مثل توجيه استراتيجية النمو على مستوى المؤسسة والإشراف على عدة فرق أو أسواق. تختلف هذه الحدود حسب حجم الشركة وهيكلها.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "تابع المصادر المتخصصة لفهم استراتيجيات النمو والشراكات والتوسع التجاري وإدارة فرق تطوير الأعمال.",
      emptySource: "لا توجد مصادر مضافة لهذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة مدير تطوير الأعمال",
      dayIntro:
        "تختلف المهام حسب طبيعة الشركة والقطاع وحجم الفريق، لكن العمل يجمع عادة بين متابعة الأداء التجاري، وإدارة الفرص المهمة، والتخطيط للنمو، والتنسيق مع الإدارات المختلفة.",
      junior: "مستوى مبتدئ",
      senior: "مستوى خبير",
      noDaysJunior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يعرض هذا الملف المهارات والموارد والمهام المرتبطة بدور مدير تطوير الأعمال.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم حفظ تقدمك وفق آلية المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Business Development Management",
      level: "Career Level",
      title: "Business Development Manager",
      arabicTitle: "Business Development Manager",
      intro:
        "A Business Development Manager leads commercial growth activities by identifying new opportunities, developing markets and strategic partnerships, building business relationships, and turning opportunities into measurable results. The role combines strategic planning, opportunity management, negotiation, and the leadership of business development initiatives and teams.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "Responsible for leading and developing business growth strategies, identifying priority markets and opportunities, building strategic partnerships and commercial channels, managing the business development pipeline, and monitoring performance and revenue indicators. Depending on the organization, the role may include managing a business development team or leading cross-functional initiatives with sales, marketing, product, and operations.",

      focus: "Key Focus Areas",
      focusItems: [
        "Identifying growth opportunities across new markets, customers, and industries.",
        "Building strategic partnerships and developing long-term business relationships.",
        "Managing commercial pipelines and negotiating proposals and agreements.",
        "Establishing business development plans, KPIs, and commercial forecasts.",
        "Leading the team and improving business development processes while coordinating with other departments.",
      ],

      organize: "Role Boundaries and Related Positions",
      organizeText:
        "A Business Development Manager differs from a Business Development Executive, who usually focuses on executing daily research, outreach, and opportunity follow-up activities. Business Developer can be a general title for a business development professional, and responsibilities may overlap with other roles. A Business Development Director typically operates at a broader leadership level, guiding organization-wide growth strategy and overseeing multiple teams or markets. These boundaries vary depending on company size and structure.",

      sourceTitle: "Learning Resources",
      sourceHelp:
        "Explore specialized resources covering growth strategy, partnerships, market expansion, and business development team management.",
      emptySource: "No resources have been added to this section yet.",
      channelCount: "1 source",
      channelCountPlural: "sources",
      openLink: "Open Resource",

      dayTitle: "A Day in the Life of a Business Development Manager",
      dayIntro:
        "Daily responsibilities vary by industry, company structure, and team size. The role typically combines commercial performance reviews, strategic opportunity management, growth planning, and cross-functional coordination.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No tasks have been added for this level yet.",
      noDaysSenior: "No tasks have been added for this level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile presents the skills, resources, and responsibilities associated with the Business Development Manager role.",
      tabList: "Role Profile Sections",
      savingNote: "Your progress is saved through the central engine.",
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
      "[Business Development Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-business-development-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Business Development Manager] Failed to register profile.");
    return;
  }

  console.info(
    "[Business Development Manager] Profile registered successfully.",
  );
})();
