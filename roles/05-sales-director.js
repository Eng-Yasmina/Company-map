(() => {
  "use strict";

  /* =========================================================
   * 1. Sales Director DATA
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
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "محتوى عن Sales Leadership والاستراتيجية التجارية وإدارة عمليات البيع والتحول الرقمي وCRM.",
        },
        {
          id: "youtube-2",
          title: "Gong",
          url: "https://www.youtube.com/@Gong",
          note: "تحليل أداء المؤسسات البيعية وإدارة الإيرادات والـForecasting واتخاذ القرارات المبنية على بيانات المحادثات والصفقات.",
        },
        {
          id: "youtube-3",
          title: "HubSpot",
          url: "https://www.youtube.com/@HubSpot",
          note: "محتوى عن استراتيجيات النمو وإدارة الإيرادات والـGo-to-Market ومواءمة المبيعات والتسويق.",
        },
        {
          id: "youtube-4",
          title: "McKinsey & Company",
          url: "https://www.youtube.com/@McKinsey",
          note: "رؤى استراتيجية عن نمو الأعمال والتحول التجاري وإدارة المؤسسات والأسواق والمنافسة.",
        },
        {
          id: "youtube-5",
          title: "Harvard Business Review",
          url: "https://www.youtube.com/@HarvardBusinessReview",
          note: "محتوى عن القيادة التنفيذية والاستراتيجية وإدارة التغيير واتخاذ القرارات وبناء المؤسسات.",
        },
        {
          id: "youtube-6",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "مفيد لفهم الاستراتيجية التجارية والبيع القائم على القيمة والتسعير والتفاوض وبناء العلاقات مع العملاء.",
        },
        {
          id: "youtube-7",
          title: "RAIN Group",
          url: "https://www.youtube.com/@RAINGroup",
          note: "محتوى عن تطوير استراتيجيات البيع المؤسسي والبيع الاستشاري وقيادة فرق المبيعات وتحسين الأداء التجاري.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "تحديثات ومحتوى عن إدارة المؤسسات التجارية وCRM والتحول الرقمي واستراتيجيات المبيعات.",
        },
        {
          id: "facebook-2",
          title: "McKinsey & Company",
          url: "https://www.facebook.com/McKinsey/",
          note: "أبحاث وأفكار عن الاستراتيجية والنمو والأسواق والتحول المؤسسي.",
        },
        {
          id: "facebook-3",
          title: "Harvard Business Review",
          url: "https://www.facebook.com/HBR/",
          note: "مقالات وأفكار عن القيادة التنفيذية والإدارة والاستراتيجية واتخاذ القرارات.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "McKinsey & Company",
          url: "https://www.instagram.com/mckinseyco/",
          note: "رؤى مختصرة عن نمو الأعمال والاستراتيجية والتحولات الاقتصادية والتجارية.",
        },
        {
          id: "instagram-2",
          title: "Harvard Business Review",
          url: "https://www.instagram.com/harvard_business_review/",
          note: "محتوى عن القيادة والإدارة والاستراتيجية وبناء فرق ومؤسسات عالية الأداء.",
        },
        {
          id: "instagram-3",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "محتوى عن إدارة علاقات العملاء والابتكار التجاري واستراتيجيات النمو.",
        },
        {
          id: "instagram-4",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "محتوى عن Revenue Intelligence وقياس الأداء وتحسين فعالية المؤسسات البيعية.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "مقاطع عن مستقبل المبيعات والتكنولوجيا وإدارة علاقات العملاء.",
        },
        {
          id: "tiktok-2",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "محتوى مختصر عن نمو الشركات واستراتيجيات التسويق والمبيعات.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Pavilion",
          url: "https://www.joinpavilion.com/",
          note: "مجتمع مهني لقادة Revenue وSales وGo-to-Market، مناسب لتبادل الخبرات الاستراتيجية والقيادية.",
        },
        {
          id: "community-2",
          title: "Modern Sales Pros",
          url: "https://modernsaleshq.com/",
          note: "مجتمع متخصص في قيادة المبيعات وSales Operations وإدارة المؤسسات التجارية.",
        },
        {
          id: "community-3",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع يجمع المتخصصين في Revenue وSales وMarketing وRevOps لمشاركة الخبرات والممارسات.",
        },
        {
          id: "community-4",
          title: "Sales Management Association",
          url: "https://salesmanagement.org/",
          note: "مجتمع ومصدر مهني لأبحاث وممارسات Sales Leadership والتخطيط وإدارة أداء المؤسسات البيعية.",
        },
        {
          id: "community-5",
          title: "Institute of Sales Professionals",
          url: "https://www.the-isp.org/",
          note: "مؤسسة مهنية متخصصة في تطوير معايير وممارسات المبيعات والقيادة التجارية.",
        },
        {
          id: "community-6",
          title: "Chief",
          url: "https://chief.com/",
          note: "مجتمع قيادي للمديرات التنفيذيات والقيادات النسائية، ويمكن الاستفادة منه في تطوير القيادة والتأثير التنفيذي.",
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
        title: "Institute of Sales Professionals – Sales Director",
        url: "https://www.the-isp.org/the-sales-director-from-managing-performance-to-defining-direction/",
        note: "مقال متخصص يوضح الانتقال من إدارة أداء فريق المبيعات إلى تحديد الاتجاه الاستراتيجي للمؤسسة، واختيار الأسواق والعملاء وتوزيع الموارد ومواءمة المبيعات مع أهداف الشركة.",
      },
      {
        id: "knowledge-2",
        title: "Gartner – Sales Strategy Toolkit",
        url: "https://www.gartner.com/en/sales/topics/sales-strategy",
        note: "مصدر استراتيجي لتقييم نضج مؤسسة المبيعات وتحديد فجوات القدرات وتطوير خطط النمو ومواءمة استراتيجية المبيعات مع الإدارة التنفيذية ومجلس الإدارة.",
      },
      {
        id: "knowledge-3",
        title: "McKinsey – Growth, Marketing & Sales",
        url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
        note: "أبحاث عن استراتيجيات نمو الإيرادات والتحول التجاري وتطوير قنوات البيع وإدارة العملاء وتحسين أداء المؤسسات.",
      },
      {
        id: "knowledge-4",
        title: "Harvard Business Review – Sales",
        url: "https://hbr.org/topic/sales",
        note: "مقالات وأبحاث عن القيادة التجارية وإدارة المؤسسات البيعية واستراتيجيات العملاء والتفاوض وتحقيق النمو المستدام.",
      },
      {
        id: "knowledge-5",
        title: "Salesforce – Sales Management",
        url: "https://www.salesforce.com/sales/sales-management/",
        note: "شرح أدوار القيادة والإدارة داخل مؤسسة المبيعات، والفرق بين Sales Manager وSales Director وVP of Sales وCRO.",
      },
      {
        id: "knowledge-6",
        title: "Salesforce – Sales Strategy",
        url: "https://www.salesforce.com/sales/",
        note: "موارد عن تطوير استراتيجية المبيعات وإدارة الحسابات والـCRM والتوقعات وتحسين عمليات البيع على مستوى المؤسسة.",
      },
      {
        id: "knowledge-7",
        title: "Sales Management Association",
        url: "https://salesmanagement.org/",
        note: "أبحاث وأدلة مهنية عن تصميم المؤسسات البيعية والقيادة والتخطيط وإدارة الموارد وقياس الأداء والتعويضات.",
      },
      {
        id: "knowledge-8",
        title: "The Harvard Business Review Sales Management Handbook",
        url: "https://www.zs.com/content/dam/global/documents/pdf/sales-mgmt-handbook-preorder.pdf",
        note: "مرجع عن تصميم مؤسسة المبيعات وإدارة المواهب والتفاعل مع العملاء والأنظمة والعمليات التي تدعم تحقيق النتائج التجارية.",
      },
      {
        id: "knowledge-9",
        title: "ZS – Sales & Commercial Excellence",
        url: "https://www.zs.com/",
        note: "موارد واستشارات متخصصة في تصميم المؤسسات التجارية وتحسين فعالية المبيعات والتخطيط وإدارة الحسابات والتعويضات البيعية.",
      },
      {
        id: "knowledge-10",
        title: "RAIN Group – Sales Research & Resources",
        url: "https://www.rainsalestraining.com/resources",
        note: "أبحاث عن سلوك المشترين والبيع المؤسسي والبيع الاستشاري وتطوير قدرات فرق المبيعات وتحسين النتائج.",
      },
      {
        id: "knowledge-11",
        title: "Bain & Company – Commercial Excellence",
        url: "https://www.bain.com/consulting-services/customer-strategy-and-marketing/commercial-excellence/",
        note: "مفاهيم واستراتيجيات لتحسين الأداء التجاري وإدارة قنوات البيع وتجربة العملاء ورفع كفاءة المؤسسة.",
      },
      {
        id: "knowledge-12",
        title: "LinkedIn Learning – Sales Leadership",
        url: "https://www.linkedin.com/learning/topics/sales-leadership",
        note: "دورات لتطوير القيادة التجارية والتخطيط الاستراتيجي وإدارة فرق المبيعات والتواصل التنفيذي واتخاذ القرارات.",
      },
      {
        id: "knowledge-13",
        title: "Coursera – Strategic Leadership",
        url: "https://www.coursera.org/search?query=strategic%20leadership",
        note: "دورات أكاديمية ومهنية في القيادة الاستراتيجية وإدارة التغيير والتخطيط المؤسسي واتخاذ القرارات.",
      },
      {
        id: "knowledge-14",
        title: "Salesforce – Sales Operations",
        url: "https://www.salesforce.com/sales/team-productivity/what-is-sales-operations/",
        note: "شرح دور Sales Operations في تصميم العمليات والأنظمة وتحليل البيانات ورفع الإنتاجية، والتعاون مع القيادة التجارية.",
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
          title: "Sales Strategy Development",
          year: null,
          url: "",
          note: "وضع استراتيجية المبيعات وربطها بأهداف الشركة، وتحديد الأسواق والقطاعات المستهدفة وقنوات البيع وأولويات النمو وخطط تحقيق الإيرادات.",
        },
        {
          id: "before-2",
          title: "Revenue Growth Planning",
          year: null,
          url: "",
          note: "تحديد مصادر نمو الإيرادات من خلال اكتساب عملاء جدد والتوسع داخل الحسابات الحالية وفتح أسواق وقنوات بيع جديدة، وتحويل الأهداف إلى خطط قابلة للتنفيذ.",
        },
        {
          id: "before-3",
          title: "Market Segmentation & Territory Planning",
          year: null,
          url: "",
          note: "تقسيم الأسواق والعملاء حسب القطاع والحجم والموقع والإمكانات التجارية، وتوزيع المناطق والحسابات على فرق المبيعات لتحقيق تغطية متوازنة.",
        },
        {
          id: "before-4",
          title: "Go-to-Market Strategy",
          year: null,
          url: "",
          note: "تحديد طريقة تقديم المنتجات والخدمات إلى الأسواق، بما يشمل العملاء المستهدفين والتسعير وقنوات التوزيع والشركاء ورسائل البيع وخطة الإطلاق.",
        },
        {
          id: "before-5",
          title: "Sales Organization Design",
          year: null,
          url: "",
          note: "تصميم هيكل مؤسسة المبيعات وتحديد الأدوار والمسؤوليات وخطوط التقارير، مثل Regional Sales Managers وAccount Executives وSales Development Representatives.",
        },
        {
          id: "before-6",
          title: "Sales Quota & Target Setting",
          year: null,
          url: "",
          note: "تحديد أهداف الإيرادات والصفقات لكل منطقة وفريق ومدير ومندوب، مع مراعاة حجم السوق والقدرة البيعية والنتائج السابقة والموارد المتاحة.",
        },
        {
          id: "before-7",
          title: "Territory & Resource Allocation",
          year: null,
          url: "",
          note: "توزيع الحسابات والمناطق والموارد والميزانيات بين فرق المبيعات بناءً على حجم الفرص والإمكانات والقدرة على تحقيق الأهداف.",
        },
        {
          id: "before-8",
          title: "Sales Pipeline Management",
          year: null,
          url: "",
          note: "الإشراف على الـPipeline بالكامل ومراجعة قيمة الفرص ومراحلها واحتمالات إغلاقها وأسباب تعطلها، والتأكد من وجود فرص كافية لتحقيق أهداف الإيرادات.",
        },
        {
          id: "before-9",
          title: "Revenue Forecasting",
          year: null,
          url: "",
          note: "إعداد توقعات الإيرادات الشهرية والربع سنوية والسنوية اعتمادًا على الفرص المفتوحة ومراحلها واحتمالات الإغلاق والنتائج التاريخية والاتجاهات السوقية.",
        },
        {
          id: "before-10",
          title: "Sales Performance Management",
          year: null,
          url: "",
          note: "متابعة أداء المناطق والمديرين والفرق ومقارنتها بالأهداف، وتحليل أسباب الانحرافات ووضع خطط تصحيحية لتحسين النتائج.",
        },
        {
          id: "before-11",
          title: "Sales Leadership & Team Development",
          year: null,
          url: "",
          note: "قيادة مديري المبيعات وتطوير قدراتهم في إدارة الفرق والتفاوض والتوقعات ومراجعة الصفقات، وبناء ثقافة تعتمد على الأداء والمساءلة.",
        },
        {
          id: "before-12",
          title: "Sales Compensation & Incentive Planning",
          year: null,
          url: "",
          note: "تصميم خطط العمولات والحوافز والمكافآت المرتبطة بتحقيق الأهداف ونوعية الإيرادات والربحية، بما يوازن بين تحفيز الفريق ومصلحة الشركة.",
        },
        {
          id: "before-13",
          title: "Sales Process Optimization",
          year: null,
          url: "",
          note: "توحيد وتحسين مراحل البيع وإجراءات التأهيل والعروض والتفاوض والإغلاق، وتقليل التأخير والتكرار والأنشطة التي لا تضيف قيمة للعملية التجارية.",
        },
        {
          id: "before-14",
          title: "Strategic Account Management",
          year: null,
          url: "",
          note: "الإشراف على إدارة الحسابات الرئيسية ووضع خطط نمو لكل حساب ومتابعة العلاقات مع صناع القرار واكتشاف فرص التوسع وتجديد العقود.",
        },
        {
          id: "before-15",
          title: "Pricing & Discount Governance",
          year: null,
          url: "",
          note: "تحديد سياسات التسعير والخصومات وحدود صلاحيات الموافقة، ومراجعة تأثير العروض التجارية على هوامش الربح والقدرة التنافسية.",
        },
        {
          id: "before-16",
          title: "Revenue & Profitability Analysis",
          year: null,
          url: "",
          note: "تحليل الإيرادات وهوامش الربح حسب المنتج والعميل والمنطقة وقناة البيع، وتحديد الأنشطة والحسابات الأكثر مساهمة في ربحية الشركة.",
        },
        {
          id: "before-17",
          title: "Sales Budget Management",
          year: null,
          url: "",
          note: "إعداد وإدارة ميزانية مؤسسة المبيعات، بما يشمل الرواتب والعمولات والتوظيف والسفر والفعاليات والأنظمة والتكاليف التشغيلية.",
        },
        {
          id: "before-18",
          title: "Strategic Negotiation & Deal Governance",
          year: null,
          url: "",
          note: "الإشراف على الصفقات الكبرى والمفاوضات المعقدة ومراجعة شروط التعاقد والخصومات والمخاطر، وتحديد الصفقات التي تحتاج إلى موافقة الإدارة.",
        },
        {
          id: "before-19",
          title: "Sales & Marketing Alignment",
          year: null,
          url: "",
          note: "توحيد الأهداف بين المبيعات والتسويق، والاتفاق على مواصفات العملاء المؤهلين ومصادر الـLeads وآلية تسليم الفرص وقياس مساهمة الحملات في الإيرادات.",
        },
        {
          id: "before-20",
          title: "Cross-functional Executive Alignment",
          year: null,
          url: "",
          note: "التنسيق مع الإدارة التنفيذية والمالية والتسويق والمنتج والتشغيل لضمان توافق خطط المبيعات مع استراتيجية الشركة وقدرتها على التسليم وتحقيق الأرباح.",
        },
        {
          id: "before-21",
          title: "Sales Risk Management",
          year: null,
          url: "",
          note: "تحديد مخاطر الإيرادات مثل الاعتماد على عدد محدود من العملاء أو تأخر الصفقات أو ضعف الـPipeline أو تغيرات السوق، ووضع خطط للتعامل معها.",
        },
        {
          id: "before-22",
          title: "Strategic Business Reviews",
          year: null,
          url: "",
          note: "إدارة مراجعات الأداء الشهرية والربع سنوية مع المديرين والإدارة التنفيذية، لمناقشة الإيرادات والتوقعات والفرص والمخاطر وخطط التحسين.",
        },
        {
          id: "before-23",
          title: "Pipeline Coverage Ratio",
          year: null,
          url: "",
          note: "قياس مدى كفاية قيمة الفرص المؤهلة مقارنة بهدف الإيرادات: قيمة الـPipeline المؤهل ÷ هدف الإيرادات للفترة. يجب تفسير النسبة حسب معدلات الفوز ودورة البيع.",
        },
        {
          id: "before-24",
          title: "Forecast Accuracy",
          year: null,
          url: "",
          note: "قياس دقة توقعات الإيرادات مقارنة بالنتائج الفعلية، من خلال تحليل الفرق بين الإيرادات المتوقعة والإيرادات المحققة.",
        },
        {
          id: "before-25",
          title: "Quota Attainment",
          year: null,
          url: "",
          note: "قياس نسبة تحقيق أهداف المبيعات: (الإيرادات المحققة ÷ هدف الإيرادات) × 100، ويمكن حسابها لكل مندوب أو فريق أو منطقة.",
        },
        {
          id: "before-26",
          title: "Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الصفقات الرابحة من إجمالي الصفقات المغلقة: (عدد الصفقات الرابحة ÷ إجمالي الصفقات الرابحة والخاسرة) × 100.",
        },
        {
          id: "before-27",
          title: "Average Deal Size",
          year: null,
          url: "",
          note: "حساب متوسط قيمة الصفقات المغلقة: إجمالي قيمة الصفقات المغلقة ÷ عدد الصفقات المغلقة خلال الفترة.",
        },
        {
          id: "before-28",
          title: "Sales Cycle Length",
          year: null,
          url: "",
          note: "قياس متوسط الوقت اللازم لتحويل الفرصة التجارية إلى صفقة مغلقة، لمراقبة سرعة دورة البيع واكتشاف مراحل التأخير.",
        },
        {
          id: "before-29",
          title: "Revenue Growth Rate",
          year: null,
          url: "",
          note: "قياس نمو الإيرادات مقارنة بفترة سابقة: ((إيرادات الفترة الحالية - إيرادات الفترة السابقة) ÷ إيرادات الفترة السابقة) × 100.",
        },
        {
          id: "before-30",
          title: "Gross Profit Margin",
          year: null,
          url: "",
          note: "قياس نسبة الربح الإجمالي من الإيرادات: ((الإيرادات - تكلفة البضاعة أو الخدمات المباعة) ÷ الإيرادات) × 100.",
        },
        {
          id: "before-31",
          title: "Customer Acquisition Cost (CAC)",
          year: null,
          url: "",
          note: "قياس متوسط تكلفة اكتساب عميل جديد: إجمالي تكاليف المبيعات والتسويق المرتبطة بالاكتساب ÷ عدد العملاء الجدد خلال الفترة.",
        },
        {
          id: "before-32",
          title: "Sales Productivity",
          year: null,
          url: "",
          note: "قياس إنتاجية فريق المبيعات من خلال مقارنة الإيرادات أو الصفقات المحققة بعدد أعضاء الفريق أو الموارد أو الوقت المستخدم.",
        },
        {
          id: "before-33",
          title: "Customer Concentration",
          year: null,
          url: "",
          note: "قياس مدى اعتماد الإيرادات على عدد محدود من العملاء، مثل حساب نسبة إيرادات أكبر خمسة عملاء إلى إجمالي الإيرادات لتقييم مخاطر التركّز.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل الإيرادات والميزانيات والتوقعات والنماذج التجارية ومقارنة السيناريوهات والنتائج باستخدام المعادلات وPivot Tables وPower Query.",
        },
        {
          id: "tool-2",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد عروض استراتيجية المبيعات والتقارير التنفيذية ومراجعات الأداء وخطط النمو المقدمة للإدارة العليا ومجلس الإدارة.",
        },
        {
          id: "tool-3",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "منصة لإدارة مؤسسة المبيعات والحسابات والفرص والـPipeline والتوقعات والتقارير، ومتابعة الأداء التجاري على مستوى الفرق والمناطق.",
        },
        {
          id: "tool-4",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إدارة التوقيعات والموافقات الإلكترونية للعقود والاتفاقيات التجارية المهمة.",
        },
        {
          id: "tool-5",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل البيانات التجارية وبناء لوحات معلومات تنفيذية لدعم قرارات التوسع وتوزيع الموارد وتحسين الأداء.",
        },
        {
          id: "tool-6",
          title: "Anaplan",
          year: 2006,
          url: "https://www.anaplan.com/",
          note: "التخطيط المؤسسي والمالي والتجاري، وبناء سيناريوهات الإيرادات والميزانيات وتوزيع الموارد وربط الخطط بالأهداف.",
        },
        {
          id: "tool-7",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "مشاركة خطط المبيعات ومتابعة مؤشرات الأداء والميزانيات والتوقعات بين الإدارات والفرق.",
        },
        {
          id: "tool-8",
          title: "ZoomInfo",
          year: 2007,
          url: "https://www.zoominfo.com/",
          note: "بيانات الشركات وصناع القرار ومعلومات السوق لدعم Market Intelligence وتحديد الحسابات وفرص النمو.",
        },
        {
          id: "tool-9",
          title: "Salesloft",
          year: 2011,
          url: "https://www.salesloft.com/",
          note: "إدارة أنشطة التواصل والـSales Engagement وقياس كفاءة العمليات البيعية وتحسين إنتاجية فرق البيع.",
        },
        {
          id: "tool-10",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تخطيط الاستراتيجيات التجارية وورش العمل مع الإدارات المختلفة ورسم العمليات والـGo-to-Market Plans.",
        },
        {
          id: "tool-11",
          title: "Clari",
          year: 2012,
          url: "https://www.clari.com/",
          note: "منصة Revenue Operations وForecasting لتحليل الإيرادات والـPipeline ومخاطر الصفقات ودعم قرارات القيادة التجارية.",
        },
        {
          id: "tool-12",
          title: "Looker",
          year: 2012,
          url: "https://cloud.google.com/looker",
          note: "تحليل البيانات المؤسسية وإنشاء تقارير موحدة لمتابعة الإيرادات والأداء التجاري ومؤشرات النمو.",
        },
        {
          id: "tool-13",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "تحليل الأسواق والحسابات المستهدفة واكتشاف صناع القرار ومتابعة فرص التوسع والعلاقات التجارية.",
        },
        {
          id: "tool-14",
          title: "Outreach",
          year: 2014,
          url: "https://www.outreach.io/",
          note: "تنظيم عمليات التواصل البيعي وإدارة أنشطة الفرق وتحليل الأداء وتحسين كفاءة دورة البيع.",
        },
        {
          id: "tool-15",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل بيانات الإيرادات والمبيعات وبناء Executive Dashboards لمتابعة النمو والربحية والأداء حسب الأسواق والقطاعات.",
        },
        {
          id: "tool-16",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة العملاء والفرص والحسابات والعمليات البيعية، وربط بيانات المبيعات بأنظمة المؤسسة لدعم القرارات التجارية. اسم Dynamics 365 ظهر في 2016، بينما تعود جذور Dynamics CRM إلى فترة أقدم.",
        },
        {
          id: "tool-17",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق الاستراتيجيات وخطط المبيعات ومبادرات النمو والاجتماعات التنفيذية وقرارات الإدارة.",
        },
        {
          id: "tool-18",
          title: "HubSpot Sales Hub",
          year: 2018,
          url: "https://www.hubspot.com/products/sales",
          note: "إدارة عمليات البيع والـCRM والصفقات والتقارير وأتمتة الأنشطة ومتابعة أداء المؤسسة التجارية.",
        },
        {
          id: "tool-19",
          title: "Pigment",
          year: 2019,
          url: "https://www.pigment.com/",
          note: "منصة للتخطيط والتحليل المؤسسي تساعد في نمذجة الإيرادات والتوقعات والسيناريوهات التجارية والتخطيط للموارد.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "منصة Revenue Intelligence تستخدم الذكاء الاصطناعي لتحليل مكالمات واجتماعات العملاء ورسائل التواصل، واكتشاف أنماط الصفقات ومخاطر الإيرادات واتجاهات السوق، ودعم مراجعة أداء فرق المبيعات وتحسين التوقعات.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل تقارير المبيعات والأسواق، وتلخيص مراجعات الأداء، ودراسة سيناريوهات النمو، وصياغة خطط المبيعات والعروض التنفيذية. يجب التحقق من الأرقام والافتراضات بالرجوع إلى بيانات الشركة الأصلية.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات وتقارير المبيعات الطويلة، ومقارنة أداء المناطق والفرق، واستخراج الأنماط والمخاطر والفرص من المعلومات النصية، وتجهيز مسودات التقارير التنفيذية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات التجارية وتلخيص التقارير وتجهيز عروض الإدارة ومراجعة سيناريوهات النمو، خصوصًا عند العمل ضمن منظومة Google Workspace.",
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
        title: "Develop an Annual Sales Strategy",
        note: "ضع استراتيجية مبيعات سنوية مرتبطة بأهداف الشركة، وحدد الأسواق المستهدفة والقطاعات والعملاء ذوي الأولوية ومصادر الإيرادات المتوقعة.",
      },
      {
        id: "practice-2",
        title: "Build a Revenue Growth Plan",
        note: "أنشئ خطة لزيادة الإيرادات خلال العام، وحدد مساهمة اكتساب العملاء الجدد والاحتفاظ بالعملاء الحاليين والتوسع داخل الحسابات.",
      },
      {
        id: "practice-3",
        title: "Conduct Market Opportunity Analysis",
        note: "حلل الأسواق والقطاعات الجديدة باستخدام حجم السوق ومعدل النمو والطلب والمنافسة والقدرة على تحقيق أرباح قبل اتخاذ قرار التوسع.",
      },
      {
        id: "practice-4",
        title: "Define Ideal Customer Segments",
        note: "قسّم السوق إلى شرائح حسب حجم العملاء واحتياجاتهم وقيمتهم المحتملة وتكلفة اكتسابهم، وحدد الشرائح الأكثر توافقًا مع استراتيجية الشركة.",
      },
      {
        id: "practice-5",
        title: "Design the Sales Organization Structure",
        note: "صمم هيكل مؤسسة المبيعات، وحدد المناطق والقطاعات والحسابات والفرق الإدارية ومستويات المسؤولية وخطوط التقارير.",
      },
      {
        id: "practice-6",
        title: "Set Revenue Targets and Quotas",
        note: "وزّع أهداف الإيرادات على المناطق والقطاعات والفرق بناءً على إمكانات السوق والموارد والنتائج السابقة، وليس بمجرد تقسيم الرقم الإجمالي بالتساوي.",
      },
      {
        id: "practice-7",
        title: "Build a Territory and Account Coverage Model",
        note: "صمم نموذج توزيع المناطق والحسابات بين الفرق، ووازن بين حجم الفرص والقدرة الاستيعابية وتكلفة التغطية وأهمية الحسابات الاستراتيجية.",
      },
      {
        id: "practice-8",
        title: "Create a Sales Capacity Plan",
        note: "احسب عدد مندوبي ومديري المبيعات المطلوبين لتحقيق الأهداف، مع مراعاة الإنتاجية المتوقعة وفترة التوظيف والتدريب ومعدل دوران الموظفين.",
      },
      {
        id: "practice-9",
        title: "Build a Revenue Forecasting Model",
        note: "أنشئ نموذج توقعات للإيرادات يعتمد على قيمة الصفقات ومراحلها واحتمالات الإغلاق ودورات البيع والبيانات التاريخية، مع تحديد السيناريوهات المتفائلة والأساسية والمتشائمة.",
      },
      {
        id: "practice-10",
        title: "Evaluate Pipeline Coverage",
        note: "حلل حجم الـPipeline مقارنة بالهدف المطلوب، وحدد ما إذا كانت الفرص الحالية كافية لتغطية فجوة الإيرادات وفقًا لمعدلات التحويل الفعلية.",
      },
      {
        id: "practice-11",
        title: "Design an Executive Sales Dashboard",
        note: "أنشئ لوحة تنفيذية تعرض الإيرادات الفعلية والمتوقعة ونسبة تحقيق الهدف والـPipeline والربحية ومعدلات الاحتفاظ بالعملاء وأداء المناطق.",
      },
      {
        id: "practice-12",
        title: "Develop a Sales Performance Framework",
        note: "حدد مؤشرات أداء المؤسسة التجارية، وافصل بين مؤشرات النتائج مثل Revenue وWin Rate ومؤشرات النشاط والقدرات مثل Pipeline Generation وSales Cycle.",
      },
      {
        id: "practice-13",
        title: "Create a Strategic Account Management Plan",
        note: "ضع خطة لإدارة الحسابات الاستراتيجية تتضمن قيمة كل حساب وإمكانات نموه وأصحاب القرار والمخاطر وفرص التوسع وخطة العلاقة طويلة المدى.",
      },
      {
        id: "practice-14",
        title: "Build a Go-to-Market Sales Plan",
        note: "حوّل استراتيجية دخول سوق أو إطلاق منتج جديد إلى خطة تجارية تشمل الجمهور المستهدف والقنوات والتسعير والرسائل البيعية والموارد والأهداف.",
      },
      {
        id: "practice-15",
        title: "Evaluate Sales Channel Performance",
        note: "قارن أداء قنوات البيع المباشر والشركاء والموزعين والبيع الرقمي من حيث الإيرادات والربحية وتكلفة الاكتساب والتغطية السوقية.",
      },
      {
        id: "practice-16",
        title: "Design a Sales Compensation Strategy",
        note: "ضع إطارًا لعمولات وحوافز فرق المبيعات يوازن بين تحقيق الإيرادات والربحية والاحتفاظ بالعملاء وجودة الصفقات والسلوك التجاري الصحيح.",
      },
      {
        id: "practice-17",
        title: "Review Pricing and Discount Strategy",
        note: "حلل سياسة التسعير والخصومات وتأثيرها على هامش الربح ومعدلات الفوز، وحدد صلاحيات الموافقة وحدود التفاوض والاستثناءات التجارية.",
      },
      {
        id: "practice-18",
        title: "Conduct a Win-Loss Analysis",
        note: "حلل الصفقات الرابحة والخاسرة لاكتشاف أسباب الفوز والفشل المرتبطة بالسعر والمنتج والمنافسة وسرعة الاستجابة وتجربة الشراء.",
      },
      {
        id: "practice-19",
        title: "Develop a Competitive Sales Strategy",
        note: "حلل المنافسين من حيث عروض القيمة والتسعير والتغطية والقنوات ونقاط القوة والضعف، ثم حدد طريقة تمييز الشركة دون الدخول في منافسة سعرية غير مستدامة.",
      },
      {
        id: "practice-20",
        title: "Lead a Sales Managers Review",
        note: "أدر اجتماعًا دوريًا مع Sales Managers لمراجعة النتائج والتوقعات والفجوات والمخاطر وخطط المعالجة، مع التركيز على القرارات المطلوبة بدلًا من استعراض الأرقام فقط.",
      },
      {
        id: "practice-21",
        title: "Build a Sales Leadership Development Plan",
        note: "قيّم قدرات مديري المبيعات وحدد احتياجاتهم القيادية والتجارية، وأنشئ خطط تطوير تشمل Coaching وStrategic Thinking وإدارة الأداء.",
      },
      {
        id: "practice-22",
        title: "Design a Sales Talent Acquisition Plan",
        note: "حدد الأدوار والمهارات القيادية والتجارية المطلوبة للتوسع، وضع معايير اختيار وتوظيف وتقييم المرشحين للمناصب البيعية الرئيسية.",
      },
      {
        id: "practice-23",
        title: "Create a Sales Enablement Strategy",
        note: "صمم منظومة تمكّن الفرق من البيع بفعالية، تشمل التدريب والمواد البيعية ودراسات الحالة وأدلة المنافسة وتحديث معرفة المنتجات.",
      },
      {
        id: "practice-24",
        title: "Align Sales with Marketing",
        note: "ضع آلية عمل مشتركة مع Marketing لتحديد العملاء المستهدفين ومعايير جودة Leads والرسائل التجارية ومؤشرات التحويل ومسؤوليات كل إدارة.",
      },
      {
        id: "practice-25",
        title: "Align Sales with Finance and Operations",
        note: "نسّق مع Finance وOperations لضمان توافق توقعات المبيعات مع الميزانيات والمخزون والتسليم والتدفقات النقدية والقدرة التشغيلية.",
      },
      {
        id: "practice-26",
        title: "Build a Customer Retention and Expansion Strategy",
        note: "ضع استراتيجية لتقليل فقد العملاء وزيادة قيمة الحسابات الحالية عبر Customer Retention وRenewals وUpselling وCross-selling.",
      },
      {
        id: "practice-27",
        title: "Manage a Strategic Enterprise Deal",
        note: "قد إدارة صفقة مؤسسية كبيرة تتطلب تنسيقًا بين Sales وLegal وFinance وProduct وExecutive Stakeholders، وحدد المخاطر وشروط التفاوض وخطة الإغلاق.",
      },
      {
        id: "practice-28",
        title: "Prepare an Executive Business Review",
        note: "جهز مراجعة تنفيذية تعرض أداء المبيعات مقارنة بالخطة، وأسباب الانحرافات والتوقعات والمخاطر والفرص والقرارات المطلوبة من الإدارة العليا.",
      },
      {
        id: "practice-29",
        title: "Build a Sales Budget and Investment Plan",
        note: "ضع ميزانية سنوية تشمل الرواتب والعمولات والتوظيف والتدريب والتكنولوجيا والسفر والقنوات، واربط كل استثمار بعائد تجاري متوقع.",
      },
      {
        id: "practice-30",
        title: "Evaluate Sales Technology and CRM Adoption",
        note: "قيّم أدوات المبيعات والـCRM من حيث جودة البيانات وتبني الفرق والتكاملات والتكلفة والعائد، وحدد خطة لتحسين الاستخدام والحوكمة.",
      },
      {
        id: "practice-31",
        title: "Develop a Revenue Recovery Plan",
        note: "أنشئ خطة لمعالجة فجوة الإيرادات تتضمن تحديد أسباب التراجع وترتيب الفرص حسب الأولوية وتحسين التحويل وإعادة تنشيط الحسابات وتحديد المسؤوليات.",
      },
      {
        id: "practice-32",
        title: "Present a Three-Year Commercial Growth Strategy",
        note: "أعد استراتيجية تجارية لثلاث سنوات تشمل توقعات الإيرادات والأسواق الجديدة ومزيج القنوات والقدرات المطلوبة والموارد والمخاطر ومراحل التنفيذ ومؤشرات النجاح.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Revenue Targets Are Consistently Missed",
        note: "حلل الفجوة حسب السوق والمنطقة والمنتج والقطاع ومصدر الإيراد، وحدد هل السبب ضعف الطلب أو التغطية أو التحويل أو التسعير أو القدرة البيعية، ثم أعد توزيع الموارد والأهداف.",
      },
      {
        id: "troubleshooting-2",
        title: "Sales Forecasts Are Frequently Inaccurate",
        note: "راجع جودة بيانات الـCRM ومعايير مراحل الصفقات واحتمالات الإغلاق وتاريخ التأجيلات، ووحّد منهجية التوقعات مع مديري المبيعات وقارن التوقعات بالنتائج الفعلية.",
      },
      {
        id: "troubleshooting-3",
        title: "Pipeline Is Too Small to Support Growth",
        note: "حدد فجوة التغطية، وافحص معدل توليد الفرص والتحويل بين المراحل، ثم عدّل استراتيجية اكتساب العملاء وخصص موارد إضافية للقطاعات والقنوات ذات الإمكانات الأعلى.",
      },
      {
        id: "troubleshooting-4",
        title: "Pipeline Looks Large but Revenue Remains Low",
        note: "افحص جودة الفرص وقيمتها الحقيقية وعمرها ومراحلها واحتمالات إغلاقها، واستبعد الفرص غير المؤهلة أو الراكدة بدل الاعتماد على حجم Pipeline شكلي.",
      },
      {
        id: "troubleshooting-5",
        title: "Win Rate Is Declining Across Multiple Teams",
        note: "حلل أسباب خسارة الصفقات حسب المنافس والسعر والقطاع والمنتج ومهارات البيع، وقارن أداء الفرق ثم حدد مبادرات لتحسين التأهيل والـValue Proposition والتفاوض.",
      },
      {
        id: "troubleshooting-6",
        title: "Sales Growth Is Increasing but Profitability Is Falling",
        note: "راجع الخصومات والعمولات وتكلفة اكتساب العملاء ومزيج المنتجات والقنوات، وحدد مصادر الإيرادات غير المربحة، ثم أعد توجيه النمو نحو القطاعات والصفقات ذات الهامش الأفضل.",
      },
      {
        id: "troubleshooting-7",
        title: "Sales Teams Are Overly Dependent on Discounts",
        note: "حلل أسباب الاعتماد على الخصومات، وراجع وضوح القيمة المقدمة ومهارات التفاوض وسياسات التسعير، ثم ضع حدودًا للصلاحيات ومؤشرات لمراقبة تأثير الخصومات على الربحية.",
      },
      {
        id: "troubleshooting-8",
        title: "A Major Market Is Losing Revenue",
        note: "افصل بين تأثير المنافسة وتغير الطلب وفقد الحسابات وضعف التغطية ومشكلات التوزيع، ثم ضع خطة خاصة بالسوق مع مسؤوليات واضحة وموعد لمراجعة النتائج.",
      },
      {
        id: "troubleshooting-9",
        title: "Expansion into a New Market Is Underperforming",
        note: "راجع افتراضات حجم السوق واحتياجات العملاء والتسعير والقنوات والقدرة التشغيلية، وحدد هل المشكلة في اختيار السوق أم نموذج الدخول أم التنفيذ، قبل زيادة الاستثمار.",
      },
      {
        id: "troubleshooting-10",
        title: "Key Enterprise Accounts Are at Risk",
        note: "حدد أسباب عدم الرضا ومخاطر التجديد والعلاقات مع أصحاب القرار، وعيّن Executive Sponsor للحسابات الحرجة، وضع خطة استعادة مشتركة مع Customer Success والفرق المعنية.",
      },
      {
        id: "troubleshooting-11",
        title: "Customer Churn Is Increasing",
        note: "حلل معدلات فقد العملاء حسب القطاع والقناة ومدة العلاقة وقيمة الحساب، وابحث عن أسباب المغادرة المرتبطة بالمنتج أو الخدمة أو السعر أو المنافسة، ثم أنشئ برنامج Retention.",
      },
      {
        id: "troubleshooting-12",
        title: "Sales and Marketing Disagree on Lead Quality",
        note: "وحّد تعريفات MQL وSQL وICP ومعايير التأهيل، واتفق على SLA لتسليم ومتابعة العملاء المحتملين، واستخدم بيانات التحويل والإيرادات لتقييم جودة المصادر.",
      },
      {
        id: "troubleshooting-13",
        title: "Sales and Operations Cannot Meet Customer Commitments",
        note: "راجع الفجوة بين الوعود التجارية والقدرة التشغيلية والمخزون ومواعيد التسليم، ثم أنشئ آلية تحقق وموافقة قبل الالتزام بشروط أو مواعيد استثنائية.",
      },
      {
        id: "troubleshooting-14",
        title: "Sales Managers Deliver Inconsistent Results",
        note: "قارن النتائج والعمليات والمهارات والظروف السوقية بين الفرق، وحدد أسباب التفاوت، ثم ضع إطارًا موحدًا للقيادة والمراجعات والتدريب مع الحفاظ على المرونة حسب السوق.",
      },
      {
        id: "troubleshooting-15",
        title: "A High-Performing Sales Manager Resigns",
        note: "قيّم مخاطر فقدان المعرفة والعلاقات والحسابات، وضع خطة انتقال وتسليم، وحدد بديلًا مؤقتًا، ثم راجع أسباب الاستقالة وتأثيرها على الاحتفاظ بالقيادات الأخرى.",
      },
      {
        id: "troubleshooting-16",
        title: "Sales Leadership Has Weak Succession Coverage",
        note: "حدد المناصب القيادية المعرضة للمخاطر، وقيّم المرشحين الداخليين والفجوات في مهاراتهم، وأنشئ خطط تطوير وتكليفات عملية وتجهيز بدائل لكل منصب حرج.",
      },
      {
        id: "troubleshooting-17",
        title: "Sales Compensation Is Driving the Wrong Behavior",
        note: "راجع الحوافز مقابل النتائج الفعلية، واكتشف إن كانت تشجع الخصومات أو الصفقات غير المربحة أو التركيز على الإيراد قصير الأجل، ثم أعد تصميمها بما يتوافق مع أهداف الشركة.",
      },
      {
        id: "troubleshooting-18",
        title: "Territory Allocation Creates Unequal Opportunities",
        note: "حلل حجم السوق وعدد الحسابات وإمكانات الإيرادات والعبء البيعي في كل منطقة، ثم أعد توزيع المناطق والحسابات وفق معايير موضوعية وشفافة.",
      },
      {
        id: "troubleshooting-19",
        title: "Strategic Accounts Are Receiving Inconsistent Coverage",
        note: "راجع ملكية الحسابات وخطط التواصل وتداخل المسؤوليات بين الفرق، وأنشئ Account Ownership Model موحدًا مع خطة واضحة لكل حساب استراتيجي.",
      },
      {
        id: "troubleshooting-20",
        title: "Sales Cycle Is Becoming Longer",
        note: "حلل زمن الانتقال بين مراحل البيع وعدد أصحاب القرار والتأخيرات في العروض والموافقات، ثم أزل الاختناقات بالتنسيق مع Legal وFinance وProduct والفرق التنفيذية.",
      },
      {
        id: "troubleshooting-21",
        title: "Large Deals Are Stuck in Negotiation",
        note: "راجع استراتيجية التفاوض وصلاحيات الموافقة والقيمة التجارية للصفقة وأولويات العميل، وحدد خيارات تجارية بديلة دون التضحية بهامش الربح أو شروط التعاقد الأساسية.",
      },
      {
        id: "troubleshooting-22",
        title: "Competitors Are Winning on Price",
        note: "تحقق من أسباب خسارة الصفقات، وقارن القيمة الكلية والعائد الذي يحصل عليه العميل وليس السعر فقط، ثم حسّن التمييز التجاري والباقات وشروط العرض.",
      },
      {
        id: "troubleshooting-23",
        title: "Product Limitations Are Blocking Sales",
        note: "اجمع الأدلة من الصفقات والعملاء، وحدد حجم التأثير التجاري والقطاعات المتضررة، ثم اعمل مع Product وEngineering على أولويات الحلول أو البدائل التجارية.",
      },
      {
        id: "troubleshooting-24",
        title: "CRM Data Is Incomplete or Unreliable",
        note: "حدد الحقول والمراحل التي تعاني من ضعف البيانات، وضع قواعد إدخال وملكية ومراجعة دورية، واربط جودة البيانات بمراجعات الإدارة دون تحويل النظام إلى عبء إداري.",
      },
      {
        id: "troubleshooting-25",
        title: "Sales Technology Adoption Is Low",
        note: "افحص سهولة الاستخدام والتدريب والتكاملات والفائدة الفعلية للفرق، ثم بسّط الإجراءات وحدد مسؤوليات الاستخدام وقِس أثر التبني على الإنتاجية وجودة البيانات.",
      },
      {
        id: "troubleshooting-26",
        title:
          "A Strategic Acquisition or Partnership Is Not Delivering Revenue",
        note: "راجع التوقعات التجارية ونموذج الإيرادات وتكامل الفرق وقنوات التوزيع والتزامات الشركاء، وحدد هل تحتاج المبادرة إلى إعادة هيكلة أم تغيير الشروط أم إيقاف الاستثمار.",
      },
      {
        id: "troubleshooting-27",
        title: "Revenue Concentration Creates Business Risk",
        note: "حلل نسبة الإيرادات المعتمدة على أكبر العملاء أو القطاعات أو الأسواق، وضع خطة لتنويع مصادر الدخل وتقليل الاعتماد على الحسابات شديدة التأثير.",
      },
      {
        id: "troubleshooting-28",
        title: "Executive Management Requests an Aggressive Growth Target",
        note: "اختبر الهدف مقابل حجم السوق والـPipeline والقدرة البيعية والميزانية ومعدلات التحويل، وقدم سيناريوهات واضحة توضح الموارد والمخاطر والافتراضات اللازمة لتحقيقه.",
      },
      {
        id: "troubleshooting-29",
        title: "Sales Performance Dashboard Shows Conflicting Numbers",
        note: "راجع تعريفات مؤشرات الأداء ومصادر البيانات وتوقيت تحديثها وطرق احتساب الإيرادات، واتفق مع Finance وRevOps على مصدر موحد للأرقام والتقارير التنفيذية.",
      },
      {
        id: "troubleshooting-30",
        title: "Commercial Strategy Is Not Translating into Execution",
        note: "حدد أين تنقطع العلاقة بين الأهداف والمبادرات والمسؤوليات، وحوّل الاستراتيجية إلى خطط ربع سنوية بملاك واضحين وموارد ومؤشرات ونتائج قابلة للقياس.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Sales Director
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Company Revenue Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يبدأ اليوم بمراجعة الإيرادات الفعلية مقارنة بالأهداف والخطة السنوية، وتحليل الفجوات حسب المناطق والقطاعات والمنتجات.",
        },
        {
          id: "junior-day-2",
          title: "Review Sales Forecasts with Sales Managers",
          url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
          note: "يتابع توقعات الإيرادات مع مديري المبيعات، ويراجع الصفقات الكبيرة والتغييرات في احتمالات الإغلاق ومخاطر التأجيل.",
        },
        {
          id: "junior-day-3",
          title: "Evaluate Pipeline Health",
          url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
          note: "يراجع حجم الفرص وجودتها ومراحلها وعمرها ومعدلات التحويل، ويتأكد من وجود فرص كافية لدعم أهداف الفترات القادمة.",
        },
        {
          id: "junior-day-4",
          title: "Monitor Regional and Segment Performance",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يقارن أداء الأسواق والمناطق والقطاعات، ويحدد الوحدات التي تحقق نموًا أو تواجه تراجعًا يحتاج إلى تدخل إداري.",
        },
        {
          id: "junior-day-5",
          title: "Attend Sales Leadership Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يقود أو يشارك في اجتماعات مديري المبيعات لمراجعة النتائج والمخاطر والصفقات الاستراتيجية وخطط تحسين الأداء.",
        },
        {
          id: "junior-day-6",
          title: "Review Strategic Account Risks",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتابع الحسابات الكبرى المعرضة لفقد الإيرادات أو عدم التجديد، ويتأكد من وجود خطط معالجة ومسؤولين واضحين.",
        },
        {
          id: "junior-day-7",
          title: "Coordinate with Marketing on Revenue Opportunities",
          url: "https://www.salesforce.com/resources/articles/sales-and-marketing-alignment/",
          note: "يتواصل مع قيادة التسويق لمراجعة جودة الفرص ومصادر العملاء والحملات والقطاعات التي تحتاج إلى دعم تجاري.",
        },
        {
          id: "junior-day-8",
          title: "Coordinate with Finance on Commercial Performance",
          url: "https://www.corporatefinanceinstitute.com/resources/financial-modeling/financial-analysis/",
          note: "يراجع الإيرادات والخصومات والهوامش والعمولات والتوقعات المالية بالتنسيق مع Finance لضمان دقة الصورة التجارية.",
        },
        {
          id: "junior-day-9",
          title: "Review Pricing and Deal Approvals",
          url: "https://www.salesforce.com/resources/articles/sales-pricing-strategy/",
          note: "يراجع الصفقات التي تحتاج إلى موافقات استثنائية على الأسعار أو الخصومات أو شروط الدفع، ويتأكد من توافقها مع السياسات التجارية.",
        },
        {
          id: "junior-day-10",
          title: "Monitor Sales Capacity and Recruitment Needs",
          url: "https://www.salesforce.com/resources/articles/sales-capacity-planning/",
          note: "يتابع احتياجات الفرق من الموظفين والقدرة الاستيعابية والتوظيف والتدريب بالتنسيق مع Sales Managers وHR.",
        },
        {
          id: "junior-day-11",
          title: "Evaluate Sales Managers' Performance",
          url: "https://www.salesforce.com/resources/articles/sales-management/",
          note: "يراجع نتائج مديري المبيعات ومؤشرات فرقهم، ويحدد الفجوات التي تحتاج إلى Coaching أو دعم أو تغيير في توزيع الموارد.",
        },
        {
          id: "junior-day-12",
          title: "Review Market and Competitor Developments",
          url: "https://www.similarweb.com/",
          note: "يتابع تحركات المنافسين وتغيرات السوق والأسعار والمنتجات والفرص الجديدة، ويقيّم تأثيرها المحتمل على الأداء التجاري.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Executive Performance Reports",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يجمع مؤشرات الإيرادات والتوقعات والـPipeline والربحية والمخاطر في تقرير تنفيذي واضح يبرز النتائج والقرارات المطلوبة.",
        },
        {
          id: "junior-day-14",
          title: "Set Priorities for the Next Business Cycle",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يحدد الأولويات التجارية للفترة القادمة مع مديري المبيعات، ويوزع مسؤوليات المتابعة ويحدد مؤشرات قياس التقدم.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Define Enterprise Commercial Priorities",
          url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
          note: "يحدد أولويات المؤسسة التجارية وفق أهداف الشركة وظروف السوق، ويقرر أين يجب تركيز الجهد والاستثمار وأي الفرص لا تستحق الموارد.",
        },
        {
          id: "senior-day-2",
          title: "Lead Executive Revenue and Forecast Reviews",
          url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
          note: "يقود مراجعات الإيرادات والتوقعات مع CEO وCFO والقيادات المعنية، ويعرض السيناريوهات والمخاطر والقرارات المطلوبة لتحقيق الأهداف.",
        },
        {
          id: "senior-day-3",
          title: "Approve Strategic Market Expansion Decisions",
          url: "https://www.strategyzer.com/library/market-opportunity-navigator",
          note: "يقيّم فرص دخول أسواق جديدة أو التوسع في قطاعات قائمة، ويقدم توصيات الاستثمار والتوقيت ونموذج الدخول بناءً على الجدوى التجارية.",
        },
        {
          id: "senior-day-4",
          title: "Oversee the Sales Organization Structure",
          url: "https://www.salesforce.com/resources/articles/sales-management/",
          note: "يراجع الهيكل التنظيمي للمبيعات وتوزيع المناطق والحسابات ومستويات الإدارة، ويقرر التعديلات اللازمة لدعم النمو والكفاءة.",
        },
        {
          id: "senior-day-5",
          title: "Manage Executive Relationships with Key Accounts",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتواصل مع القيادات التنفيذية لدى العملاء الاستراتيجيين لدعم العلاقات طويلة الأجل وحل المشكلات التجارية الكبرى وفتح فرص الشراكة والتوسع.",
        },
        {
          id: "senior-day-6",
          title: "Lead High-Value Commercial Negotiations",
          url: "https://www.pon.harvard.edu/",
          note: "يشرف على المفاوضات الاستراتيجية والصفقات المؤسسية الكبرى، ويتدخل عند الحاجة لحسم الشروط التجارية والتعاقدية بالتنسيق مع الإدارات المختصة.",
        },
        {
          id: "senior-day-7",
          title: "Review Enterprise Pricing and Profitability",
          url: "https://www.corporatefinanceinstitute.com/resources/management/contribution-margin-overview/",
          note: "يتخذ قرارات بشأن سياسات التسعير والخصومات والاستثناءات التجارية، مع موازنة القدرة التنافسية وهامش الربح والقيمة طويلة الأجل للعميل.",
        },
        {
          id: "senior-day-8",
          title: "Align Commercial Strategy with Product Direction",
          url: "https://www.atlassian.com/agile/product-management/product-roadmap",
          note: "يجتمع مع Product وEngineering لمناقشة احتياجات السوق والفجوات التي تؤثر على الإيرادات وأولويات تطوير المنتجات والحلول.",
        },
        {
          id: "senior-day-9",
          title: "Resolve Cross-Functional Business Constraints",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتدخل لحل التعارضات بين Sales وMarketing وFinance وOperations وCustomer Success عندما تؤثر على النمو أو تجربة العملاء أو الالتزامات التجارية.",
        },
        {
          id: "senior-day-10",
          title: "Review Sales Leadership and Succession",
          url: "https://www.shrm.org/topics-tools/topics/talent-acquisition",
          note: "يقيّم أداء Sales Managers والقيادات الرئيسية، ويراجع خطط تطويرهم وخلافة المناصب الحرجة واستقرار الهيكل القيادي.",
        },
        {
          id: "senior-day-11",
          title: "Approve Strategic Sales Investments",
          url: "https://www.corporatefinanceinstitute.com/resources/valuation/capital-budgeting/",
          note: "يقيّم الاستثمارات في التوظيف والتكنولوجيا والقنوات والتدريب والتوسع الجغرافي، ويقارن العائد المتوقع بالمخاطر والتكلفة.",
        },
        {
          id: "senior-day-12",
          title: "Lead Strategic Partnerships and Channel Decisions",
          url: "https://www.salesforce.com/resources/articles/channel-sales/",
          note: "يدرس الشراكات والموزعين وقنوات البيع الجديدة، ويتفاوض على الأطر التجارية ويحدد شروط التعاون ومؤشرات نجاحه.",
        },
        {
          id: "senior-day-13",
          title: "Review Competitive Position and Market Risks",
          url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
          note: "يحلل التغيرات الاستراتيجية لدى المنافسين والعملاء والسوق، ويحدد الإجراءات اللازمة لحماية الحصة السوقية واستغلال الفرص الجديدة.",
        },
        {
          id: "senior-day-14",
          title: "Oversee Revenue Recovery and Business Transformation",
          url: "https://www.mckinsey.com/capabilities/transformation/our-insights",
          note: "يقود مبادرات معالجة تراجع الإيرادات أو تغيير نموذج البيع، ويحدد القرارات والموارد والجدول الزمني ومؤشرات نجاح التحول.",
        },
        {
          id: "senior-day-15",
          title: "Present Commercial Performance to the Board",
          url: "https://www.diligent.com/resources/blog/board-reporting",
          note: "يعرض نتائج المؤسسة التجارية على مجلس الإدارة أو القيادة العليا، بما يشمل الإيرادات والربحية والتوقعات والمخاطر وخطط النمو.",
        },
        {
          id: "senior-day-16",
          title: "Lead Annual Sales Planning and Budget Approval",
          url: "https://www.corporatefinanceinstitute.com/resources/fp&a/budgeting/",
          note: "يقود إعداد الخطة السنوية والميزانية التجارية بالتنسيق مع Finance والقيادات، ويعتمد الأهداف والموارد والأولويات الرئيسية.",
        },
        {
          id: "senior-day-17",
          title: "Manage Major Customer and Revenue Escalations",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتعامل مع الأزمات التي تهدد حسابات استراتيجية أو إيرادات كبيرة، ويحدد مسار التصعيد والقرارات التنفيذية والتواصل مع الأطراف المعنية.",
        },
        {
          id: "senior-day-18",
          title: "Shape the Long-Term Revenue Growth Strategy",
          url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
          note: "يعمل مع CEO وCFO وقيادات الشركة على تطوير الرؤية التجارية طويلة المدى، وتحديد مصادر النمو المستقبلية والأسواق والقدرات والاستثمارات المطلوبة.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Strategic Research",
          description:
            "استخدام AI لفهم السوق والمنافسة والعملاء والفرص الاستراتيجية، ودعم قرارات قيادة المبيعات.",
          days: [
            {
              id: "sales-director-ai-research-1",
              title: "Market and Industry Intelligence",
              url: "https://www.perplexity.ai/",
              note: "حلل الأسواق والصناعات التي تعمل بها الشركة، واجمع معلومات عن حجم السوق واتجاهات الطلب والتغيرات الاقتصادية والتنظيمية. اطلب مصادر وتواريخ للبيانات قبل استخدامها في قرارات استراتيجية.",
            },
            {
              id: "sales-director-ai-research-2",
              title: "Competitor Strategy Intelligence",
              url: "https://www.similarweb.com/",
              note: "اجمع معلومات عن المنافسين، وأسواقهم المستهدفة، وقنوات البيع، والمنتجات والتسعير والتحركات التجارية. استخرج التهديدات والفرص التي قد تؤثر على الحصة السوقية.",
            },
            {
              id: "sales-director-ai-research-3",
              title: "Customer and Enterprise Account Intelligence",
              url: "https://www.perplexity.ai/",
              note: "ابحث عن الحسابات الاستراتيجية والعملاء المحتملين، وحلل حجم أعمالهم وأولوياتهم وتحدياتهم ومبادراتهم. جهز Executive Account Brief يساعد في توجيه جهود الفرق التجارية.",
            },
            {
              id: "sales-director-ai-research-4",
              title: "Emerging Market Opportunity Research",
              url: "https://www.strategyzer.com/library/market-opportunity-navigator",
              note: "استكشف الأسواق والقطاعات الجديدة، وحدد فرص التوسع الجغرافي أو القطاعي، والشرائح التي يمكن للشركة خدمتها بمنتجاتها الحالية أو عروض جديدة.",
            },
            {
              id: "sales-director-ai-research-5",
              title: "Pricing and Commercial Benchmark Research",
              url: "https://www.perplexity.ai/",
              note: "اجمع مؤشرات التسعير ونماذج الإيرادات والخصومات والعروض التجارية المتاحة في السوق. قارنها بنموذج الشركة مع توضيح اختلافات المنتجات والشرائح وشروط التعاقد.",
            },
            {
              id: "sales-director-ai-research-6",
              title: "Channel and Partnership Intelligence",
              url: "https://www.salesforce.com/resources/articles/channel-sales/",
              note: "ابحث عن قنوات التوزيع والشركاء والموزعين المحتملين، وقيّم مدى ملاءمتهم للاستراتيجية التجارية وقدرتهم على الوصول إلى شرائح أو أسواق جديدة.",
            },
            {
              id: "sales-director-ai-research-7",
              title: "Customer Retention and Expansion Intelligence",
              url: "https://www.gainsight.com/",
              note: "حلل المعلومات المتاحة عن العملاء الحاليين، وحدد الحسابات المعرضة لفقد الإيرادات وفرص Upsell وCross-sell والتوسع داخل الحسابات الكبرى.",
            },
            {
              id: "sales-director-ai-research-8",
              title: "Strategic Sales Model Research",
              url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
              note: "ابحث عن نماذج تنظيم المبيعات وGo-to-Market واستراتيجيات Enterprise Sales وChannel Sales، وقارنها باحتياجات الشركة وحجمها ومرحلة نموها.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Strategic Analysis",
          description:
            "استخدام AI وتحليل البيانات لتقييم الأداء التجاري والتوقعات والربحية والاستثمارات والقرارات الاستراتيجية.",
          days: [
            {
              id: "sales-director-ai-analysis-1",
              title: "Revenue Performance Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "حلل الإيرادات الفعلية مقارنة بالأهداف والميزانية والفترات السابقة، مع تقسيم النتائج حسب المنتج والمنطقة والقطاع والقناة ومدير المبيعات. حدد مصادر النمو والتراجع.",
            },
            {
              id: "sales-director-ai-analysis-2",
              title: "Revenue Forecast and Scenario Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
              note: "حلل بيانات الـ Pipeline والصفقات ومعدلات التحويل ودورات البيع لبناء سيناريوهات الإيرادات المتوقعة. قارن Best Case وBase Case وWorst Case، وحدد الافتراضات والمخاطر.",
            },
            {
              id: "sales-director-ai-analysis-3",
              title: "Sales Pipeline Coverage and Health",
              url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
              note: "قيّم كفاية الـ Pipeline لدعم الأهداف القادمة، مع تحليل جودة الفرص وأعمارها ومراحلها واحتمالات إغلاقها وتركيز الإيرادات في عدد محدود من الصفقات.",
            },
            {
              id: "sales-director-ai-analysis-4",
              title: "Sales Team and Regional Performance",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "قارن أداء المناطق والفرق ومديري المبيعات، واكتشف الفجوات في تحقيق الأهداف والإنتاجية ومعدلات الفوز. افصل بين مشكلة السوق ومشكلة التنفيذ ومشكلة الموارد.",
            },
            {
              id: "sales-director-ai-analysis-5",
              title: "Customer Lifetime Value and Revenue Concentration",
              url: "https://www.gainsight.com/",
              note: "حلل قيمة العملاء على المدى الطويل وتركيز الإيرادات ومخاطر الاعتماد على عدد قليل من الحسابات الكبرى. حدد فرص تنويع مصادر الإيرادات وتحسين الاحتفاظ بالعملاء.",
            },
            {
              id: "sales-director-ai-analysis-6",
              title: "Sales Profitability and Margin Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/contribution-margin-overview/",
              note: "حلل الإيرادات مقابل تكلفة اكتساب العميل والخصومات والعمولات وتكاليف البيع وهوامش المساهمة. حدد المنتجات والشرائح والقنوات التي تحقق قيمة ربحية فعلية.",
            },
            {
              id: "sales-director-ai-analysis-7",
              title: "Pricing and Discount Impact Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/pricing-strategy/",
              note: "حلل أثر تغير الأسعار والخصومات على حجم المبيعات والإيرادات والربحية ومعدلات الفوز. اختبر سيناريوهات تسعير مختلفة مع مراعاة مرونة الطلب وسلوك العملاء.",
            },
            {
              id: "sales-director-ai-analysis-8",
              title: "Sales Capacity and Resource Planning",
              url: "https://www.salesforce.com/resources/articles/sales-capacity-planning/",
              note: "حلل القدرة الاستيعابية للفريق وعدد الموظفين والإنتاجية ودورة البيع والـ Quota Attainment. قدّر احتياجات التوظيف والتدريب وتوزيع الحسابات والمناطق.",
            },
            {
              id: "sales-director-ai-analysis-9",
              title: "Market Expansion Feasibility",
              url: "https://www.strategyzer.com/library/market-opportunity-navigator",
              note: "قيّم جدوى دخول سوق أو قطاع جديد من حيث حجم الفرصة والمنافسة وتكلفة الدخول والقنوات والقدرات المطلوبة والمخاطر. جهز مقارنة بين بدائل التوسع.",
            },
            {
              id: "sales-director-ai-analysis-10",
              title: "Sales Investment and Budget Allocation",
              url: "https://www.corporatefinanceinstitute.com/resources/fp&a/budgeting/",
              note: "حلل توزيع الميزانية على التوظيف والتكنولوجيا والتدريب والتسويق والقنوات والمناطق. قارن العائد المتوقع والتكلفة والمخاطر وحدد أولويات الاستثمار.",
            },
            {
              id: "sales-director-ai-analysis-11",
              title: "Win-Loss and Competitive Performance Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-management/",
              note: "حلل أسباب الفوز والخسارة حسب المنافس والمنتج والقطاع والسعر ومصدر الفرصة ومدير الحساب. استخرج الأسباب المتكررة التي تتطلب تغييرًا في الاستراتيجية أو التنفيذ.",
            },
            {
              id: "sales-director-ai-analysis-12",
              title: "Strategic Risk and Revenue Sensitivity Analysis",
              url: "https://www.corporatefinanceinstitute.com/",
              note: "اختبر تأثير تأخر الصفقات الكبرى أو خسارة حساب استراتيجي أو تغير الأسعار أو انخفاض الطلب على الإيرادات والميزانية. حدد مؤشرات الإنذار المبكر وخطط الاستجابة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Executive Production",
          description:
            "إنتاج الخطط التجارية والتقارير التنفيذية والعروض والقرارات التي يحتاجها Sales Director لإدارة المؤسسة.",
          days: [
            {
              id: "sales-director-ai-production-1",
              title: "Annual Sales Strategy",
              url: "https://chatgpt.com/",
              note: "جهز مسودة استراتيجية المبيعات السنوية، تشمل الأهداف والإيرادات والأسواق والقطاعات والمنتجات والقنوات والموارد ومبادرات النمو ومؤشرات قياس النجاح.",
            },
            {
              id: "sales-director-ai-production-2",
              title: "Go-to-Market Strategy",
              url: "https://www.strategyzer.com/",
              note: "أنشئ خطة Go-to-Market توضح الشرائح المستهدفة والقيمة المقدمة وقنوات الوصول والتسعير والرسائل التجارية ومسؤوليات الفرق وخطة الإطلاق.",
            },
            {
              id: "sales-director-ai-production-3",
              title: "Revenue Growth Business Case",
              url: "https://chatgpt.com/",
              note: "جهز Business Case لمبادرة نمو جديدة، يتضمن المشكلة والفرصة والافتراضات والتكاليف والعوائد المتوقعة والمخاطر والموارد المطلوبة ومؤشرات قياس النجاح.",
            },
            {
              id: "sales-director-ai-production-4",
              title: "Executive Revenue Performance Report",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ تقريرًا تنفيذيًا يوضح الإيرادات والهدف والـ Forecast والـ Pipeline والربحية وأسباب الانحراف والقرارات المطلوبة من الإدارة.",
            },
            {
              id: "sales-director-ai-production-5",
              title: "Board Sales Performance Presentation",
              url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
              note: "جهز عرضًا لمجلس الإدارة يوضح النتائج التجارية والتوقعات والفرص والمخاطر والاستثمارات وخطة النمو. ركز على القرارات والتأثير المالي بدلًا من سرد الأنشطة.",
            },
            {
              id: "sales-director-ai-production-6",
              title: "Sales Organization Design",
              url: "https://chatgpt.com/",
              note: "أنشئ تصورًا للهيكل التنظيمي للمبيعات يوضح المناطق والقطاعات والفرق والأدوار وخطوط الإشراف والـ Quotas ومسؤوليات كل مستوى إداري.",
            },
            {
              id: "sales-director-ai-production-7",
              title: "Sales Compensation and Incentive Plan",
              url: "https://www.salesforce.com/resources/articles/sales-compensation/",
              note: "جهز مسودة نظام الحوافز والعمولات وفق الأهداف والربحية ونوع الصفقة ودور الموظف. اعرض سيناريوهات التكلفة والتأثير المتوقع، ثم راجعها مع HR وFinance.",
            },
            {
              id: "sales-director-ai-production-8",
              title: "Strategic Pricing and Discount Policy",
              url: "https://chatgpt.com/",
              note: "اكتب مسودة سياسة التسعير والخصومات وحدود الصلاحيات والاستثناءات وموافقات الصفقات الكبرى، مع مراعاة هوامش الربح والقيمة المقدمة للعميل.",
            },
            {
              id: "sales-director-ai-production-9",
              title: "Market Expansion Proposal",
              url: "https://chatgpt.com/",
              note: "جهز مقترحًا لدخول سوق جديد، يشمل حجم الفرصة والمنافسين والعملاء المستهدفين ونموذج الدخول والقنوات والتكاليف والموارد والمخاطر والتوقعات.",
            },
            {
              id: "sales-director-ai-production-10",
              title: "Strategic Account Growth Plan",
              url: "https://www.gainsight.com/",
              note: "أنشئ خطة نمو للحسابات الاستراتيجية تشمل الإيرادات الحالية والمحتملة وأصحاب القرار وفرص التوسع ومخاطر فقد العميل وخطة العلاقة التنفيذية.",
            },
            {
              id: "sales-director-ai-production-11",
              title: "Quarterly Business Review",
              url: "https://chatgpt.com/",
              note: "جهز عرض QBR لمراجعة النتائج مقارنة بالخطة، وتحليل الأداء حسب الفرق والأسواق، وتقييم المبادرات، وتحديد الأولويات والقرارات المطلوبة للربع القادم.",
            },
            {
              id: "sales-director-ai-production-12",
              title: "Sales Leadership Performance Review",
              url: "https://chatgpt.com/",
              note: "جهز تقارير مراجعة أداء Sales Managers، تشمل تحقيق الأهداف وجودة الـ Forecast وصحة الـ Pipeline وإنتاجية الفرق والتطوير القيادي وخطط التحسين.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Sales Operations Automation",
          description:
            "أتمتة تدفق المعلومات والتقارير والتنبيهات والعمليات الإدارية التي تدعم قرارات قيادة المبيعات.",
          days: [
            {
              id: "sales-director-ai-automation-1",
              title: "Executive Revenue Dashboard Refresh",
              url: "https://n8n.io/",
              note: "اربط CRM ومصادر الإيرادات وPower BI لتحديث مؤشرات الأداء دوريًا، وإرسال ملخص تنفيذي يوضح النتائج والانحرافات والتغيرات المهمة.",
            },
            {
              id: "sales-director-ai-automation-2",
              title: "Forecast Change Alerts",
              url: "https://n8n.io/",
              note: "أنشئ تنبيهات عند تغير قيمة صفقة كبيرة أو احتمالية إغلاقها أو تاريخها المتوقع، وأرسل التغييرات إلى المسؤولين مع توضيح أثرها المحتمل على Forecast.",
            },
            {
              id: "sales-director-ai-automation-3",
              title: "Pipeline Risk Monitoring",
              url: "https://www.salesforce.com/products/platform/overview/",
              note: "راقب الفرص المتوقفة أو القديمة أو التي لا تحتوي على خطوات تالية واضحة، ونبه مدير المبيعات عند ظهور مؤشرات تهدد تحقيق الهدف.",
            },
            {
              id: "sales-director-ai-automation-4",
              title: "Sales Target Attainment Alerts",
              url: "https://n8n.io/",
              note: "تابع تقدم المناطق والفرق والمديرين مقابل الأهداف، وأرسل تنبيهات عند وجود فجوات تتجاوز حدودًا متفقًا عليها.",
            },
            {
              id: "sales-director-ai-automation-5",
              title: "Strategic Account Risk Alerts",
              url: "https://www.gainsight.com/",
              note: "راقب مؤشرات تراجع نشاط العملاء أو انخفاض الإيرادات أو مخاطر عدم التجديد، وصعّد الحسابات الاستراتيجية التي تحتاج تدخلًا تنفيذيًا.",
            },
            {
              id: "sales-director-ai-automation-6",
              title: "Pricing Approval Workflow",
              url: "https://n8n.io/",
              note: "أتمتة طلبات الخصومات والاستثناءات التجارية، وتوجيهها حسب حدود الصلاحيات والقيمة والهامش والجهة المعتمدة، مع تسجيل القرار.",
            },
            {
              id: "sales-director-ai-automation-7",
              title: "Sales Budget Monitoring",
              url: "https://n8n.io/",
              note: "اجمع بيانات المصروفات والميزانية التجارية، وأرسل تنبيهات عند تجاوز الإنفاق الحدود المحددة أو ظهور انحراف يحتاج إلى مراجعة Finance.",
            },
            {
              id: "sales-director-ai-automation-8",
              title: "Sales Leadership Meeting Brief",
              url: "https://n8n.io/",
              note: "قبل اجتماع القيادة، اجمع تحديثات الإيرادات والصفقات والمخاطر والقرارات المفتوحة، وأنشئ Meeting Brief يوضح النقاط التي تحتاج إلى نقاش.",
            },
            {
              id: "sales-director-ai-automation-9",
              title: "Sales Manager Performance Reporting",
              url: "https://n8n.io/",
              note: "اجمع مؤشرات أداء مديري المبيعات بصورة دورية، وأنشئ تقارير مقارنة تعرض النتائج والاتجاهات والفجوات وخطط التحسين.",
            },
            {
              id: "sales-director-ai-automation-10",
              title: "Executive Decision and Action Tracking",
              url: "https://www.atlassian.com/software/jira",
              note: "حوّل القرارات الصادرة من اجتماعات القيادة إلى مهام لها مسؤول وموعد وحالة، وتابع التأخير وأرسل تقارير بالقرارات غير المنفذة.",
            },
            {
              id: "sales-director-ai-automation-11",
              title: "Cross-Functional Revenue Alerts",
              url: "https://n8n.io/",
              note: "اربط إشارات الأداء من Sales وMarketing وFinance وCustomer Success، ونبه القيادات عند وجود مشكلة مشتركة تؤثر على الإيرادات أو الاحتفاظ بالعملاء.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building for Sales Leadership",
          description:
            "بناء أدوات داخلية تساعد Sales Director على رؤية أداء المؤسسة واختبار السيناريوهات ومتابعة القرارات.",
          days: [
            {
              id: "sales-director-ai-app-1",
              title: "Executive Revenue Intelligence Dashboard",
              url: "https://lovable.dev/",
              note: "ابنِ لوحة تنفيذية تعرض Revenue وTarget Attainment وForecast وPipeline Coverage وGross Margin، مع فلاتر حسب السوق والمنتج والمنطقة والفترة.",
            },
            {
              id: "sales-director-ai-app-2",
              title: "Revenue Forecast Simulator",
              url: "https://lovable.dev/",
              note: "أنشئ أداة لاختبار تأثير تغير معدلات الفوز ومتوسط قيمة الصفقة ودورة البيع وتأجيل الصفقات على الإيرادات المتوقعة، ومقارنة السيناريوهات المختلفة.",
            },
            {
              id: "sales-director-ai-app-3",
              title: "Sales Performance Management App",
              url: "https://lovable.dev/",
              note: "ابنِ تطبيقًا لمتابعة أهداف المناطق والفرق والمديرين، وتحقيق الـ Quotas والإنتاجية والفجوات وخطط التحسين.",
            },
            {
              id: "sales-director-ai-app-4",
              title: "Sales Capacity Planning Tool",
              url: "https://lovable.dev/",
              note: "أنشئ أداة لحساب الاحتياج من موظفي المبيعات حسب الأهداف ومعدلات الإنتاجية ومتوسط دورة البيع والقدرة الاستيعابية.",
            },
            {
              id: "sales-director-ai-app-5",
              title: "Pricing and Discount Simulator",
              url: "https://lovable.dev/",
              note: "ابنِ أداة لاختبار أثر الأسعار والخصومات على الإيرادات وهامش المساهمة والربحية، مع حدود واضحة للصلاحيات التجارية.",
            },
            {
              id: "sales-director-ai-app-6",
              title: "Market Expansion Calculator",
              url: "https://lovable.dev/",
              note: "أنشئ نموذجًا لمقارنة الأسواق الجديدة من حيث حجم الفرصة وتكلفة الدخول والمنافسة والموارد والإيرادات المتوقعة والمخاطر.",
            },
            {
              id: "sales-director-ai-app-7",
              title: "Sales Investment ROI Calculator",
              url: "https://lovable.dev/",
              note: "ابنِ أداة لمقارنة الاستثمارات التجارية مثل التوظيف والتدريب والقنوات والتكنولوجيا، وحساب العائد المتوقع وفترة الاسترداد والافتراضات.",
            },
            {
              id: "sales-director-ai-app-8",
              title: "Strategic Account Portfolio Dashboard",
              url: "https://lovable.dev/",
              note: "أنشئ لوحة تعرض الحسابات الاستراتيجية والإيرادات الحالية والمحتملة ومخاطر فقد العملاء وفرص التوسع وأصحاب العلاقات التنفيذية.",
            },
            {
              id: "sales-director-ai-app-9",
              title: "Sales Leadership Decision Center",
              url: "https://lovable.dev/",
              note: "ابنِ مساحة تجمع القرارات الاستراتيجية والمبادرات والمسؤولين والمواعيد ومؤشرات النجاح، وتعرض ما يحتاج إلى تدخل من Sales Director.",
            },
            {
              id: "sales-director-ai-app-10",
              title: "Board Reporting Generator",
              url: "https://lovable.dev/",
              note: "أنشئ أداة تحول مؤشرات الأداء المعتمدة إلى ملخص تنفيذي ورسوم بيانية ومقارنات مع الخطة، مع إمكانية مراجعة الأرقام قبل تصدير التقرير.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent — Sales Director",
          description:
            "مساعد تنفيذي ذكي يتابع أداء المبيعات ويحلل المعلومات ويجهز التقارير والتوصيات، مع إبقاء القرارات الاستراتيجية والمالية تحت سلطة Sales Director.",
          days: [
            {
              id: "sales-director-single-agent-1",
              title: "Executive Sales Intelligence Agent",
              url: "https://chatgpt.com/",
              note: "يجمع بيانات المبيعات والسوق والمنافسين من المصادر المتصلة، ويجهز ملخصًا تنفيذيًا يوضح أهم التغيرات والفرص والمخاطر.",
            },
            {
              id: "sales-director-single-agent-2",
              title: "Revenue Forecast Agent",
              url: "https://n8n.io/",
              note: "يحلل بيانات الصفقات والـ Pipeline وتاريخ الإغلاق، ويجهز توقعات الإيرادات والسيناريوهات والانحرافات عن الخطة.",
            },
            {
              id: "sales-director-single-agent-3",
              title: "Pipeline Risk Agent",
              url: "https://n8n.io/",
              note: "يراقب جودة الفرص وحركتها ومواعيدها، ويكشف الصفقات المتعثرة أو المعرضة للتأجيل ويحدد أثرها المحتمل على الأهداف.",
            },
            {
              id: "sales-director-single-agent-4",
              title: "Sales Performance Agent",
              url: "https://chatgpt.com/",
              note: "يحلل نتائج المناطق ومديري المبيعات والفرق، ويحدد فجوات الأداء والاتجاهات التي تستحق تدخل القيادة.",
            },
            {
              id: "sales-director-single-agent-5",
              title: "Pricing and Profitability Agent",
              url: "https://chatgpt.com/",
              note: "يحلل أثر التسعير والخصومات وتكاليف البيع على الربحية، ويجهز سيناريوهات للمراجعة قبل اعتماد القرارات التجارية.",
            },
            {
              id: "sales-director-single-agent-6",
              title: "Market Expansion Agent",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن فرص التوسع في الأسواق والقطاعات الجديدة، ويقارن الفرص حسب حجم السوق والمنافسة وتكلفة الدخول والقدرات المطلوبة.",
            },
            {
              id: "sales-director-single-agent-7",
              title: "Strategic Account Agent",
              url: "https://www.gainsight.com/",
              note: "يتابع الحسابات الاستراتيجية ويحدد فرص النمو ومخاطر فقد الإيرادات والتجديد، ويجهز ملخصات لاجتماعات الإدارة مع العملاء.",
            },
            {
              id: "sales-director-single-agent-8",
              title: "Sales Budget and Investment Agent",
              url: "https://chatgpt.com/",
              note: "يحلل الإنفاق التجاري والميزانية والاستثمارات المقترحة، ويجهز مقارنات للتكلفة والعائد والمخاطر بالتنسيق مع Finance.",
            },
            {
              id: "sales-director-single-agent-9",
              title: "Sales Leadership Meeting Agent",
              url: "https://n8n.io/",
              note: "يجهز أجندة اجتماعات القيادة وملخصات الأداء والقرارات السابقة والمهام المتأخرة، ثم يتابع تنفيذ ما تم اعتماده.",
            },
            {
              id: "sales-director-single-agent-10",
              title: "Executive Reporting Agent",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحول البيانات المعتمدة إلى تقارير تنفيذية دورية، ويوضح الفرق بين النتائج الفعلية والتوقعات والأهداف، ويشير إلى القرارات المطلوبة.",
            },
            {
              id: "sales-director-single-agent-11",
              title: "Revenue Growth Strategy Agent",
              url: "https://chatgpt.com/",
              note: "يجمع تحليلات الأسواق والعملاء والأداء والربحية، ويقترح مبادرات نمو ويقارن أولوياتها وتأثيرها المتوقع على الإيرادات.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Sales Leadership System",
          description:
            "منظومة وكلاء متخصصة تعمل معًا لدعم إدارة الإيرادات والاستراتيجية التجارية. يتولى كل وكيل تحليل نطاق محدد، بينما يجمع Orchestrator النتائج في صورة تنفيذية موحدة.",
          agents: {
            marketIntelligenceAgent: {
              title: "Market Intelligence Agent",
              description:
                "مسؤول عن تحليل الأسواق والصناعات والمنافسين والفرص التجارية.",
              days: [
                {
                  id: "sales-director-agent-market-1",
                  title: "Market and Industry Monitoring",
                  url: "https://www.perplexity.ai/",
                  note: "يراقب تغيرات السوق والطلب والاتجاهات الصناعية، ويجهز ملخصًا دوريًا بالفرص والتهديدات المحتملة.",
                },
                {
                  id: "sales-director-agent-market-2",
                  title: "Competitor Strategy Analysis",
                  url: "https://www.similarweb.com/",
                  note: "يحلل تحركات المنافسين وقنواتهم وأسعارهم وعروضهم، ويحدد التأثير المحتمل على استراتيجية الشركة.",
                },
              ],
            },

            revenueForecastAgent: {
              title: "Revenue Forecast Agent",
              description:
                "مسؤول عن التوقعات التجارية وتحليل الانحرافات والسيناريوهات.",
              days: [
                {
                  id: "sales-director-agent-forecast-1",
                  title: "Revenue Forecast Consolidation",
                  url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
                  note: "يجمع توقعات المناطق والفرق والمنتجات، ويقارنها بالأهداف والنتائج الفعلية.",
                },
                {
                  id: "sales-director-agent-forecast-2",
                  title: "Forecast Scenario Modeling",
                  url: "https://chatgpt.com/",
                  note: "يبني سيناريوهات الإيرادات حسب تغير احتمالات الإغلاق وتأجيل الصفقات ومعدلات الفوز ومتوسط قيمة الصفقة.",
                },
              ],
            },

            pipelineIntelligenceAgent: {
              title: "Pipeline Intelligence Agent",
              description:
                "مسؤول عن مراقبة صحة الفرص وتغطية الـ Pipeline ومخاطر الصفقات.",
              days: [
                {
                  id: "sales-director-agent-pipeline-1",
                  title: "Pipeline Coverage Analysis",
                  url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
                  note: "يحلل حجم الفرص مقارنة بالأهداف القادمة، ويحدد الفجوات في التغطية حسب السوق والمنطقة والفريق.",
                },
                {
                  id: "sales-director-agent-pipeline-2",
                  title: "Strategic Deal Risk Detection",
                  url: "https://n8n.io/",
                  note: "يراقب الصفقات الكبيرة ومراحلها ومواعيدها والأنشطة المرتبطة بها، ويرسل تنبيهات عند ظهور مخاطر تؤثر على الإيرادات.",
                },
              ],
            },

            salesPerformanceAgent: {
              title: "Sales Performance Agent",
              description:
                "مسؤول عن تحليل أداء المناطق والفرق ومديري المبيعات.",
              days: [
                {
                  id: "sales-director-agent-performance-1",
                  title: "Regional Performance Comparison",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يقارن نتائج المناطق والقطاعات والمنتجات، ويحدد مصادر التفوق والتراجع والفجوات التي تحتاج تدخلًا.",
                },
                {
                  id: "sales-director-agent-performance-2",
                  title: "Sales Leadership Effectiveness",
                  url: "https://chatgpt.com/",
                  note: "يحلل مؤشرات أداء Sales Managers وجودة التوقعات والإنتاجية وتحقيق الأهداف، ويجهز نقاطًا للمراجعة والتطوير.",
                },
              ],
            },

            pricingProfitabilityAgent: {
              title: "Pricing and Profitability Agent",
              description:
                "مسؤول عن تحليل التسعير والخصومات والهوامش والربحية التجارية.",
              days: [
                {
                  id: "sales-director-agent-pricing-1",
                  title: "Pricing Performance Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحلل تغير الأسعار والخصومات وأثرها على الإيرادات ومعدلات الفوز والربحية حسب المنتج والقطاع.",
                },
                {
                  id: "sales-director-agent-pricing-2",
                  title: "Deal Margin Analysis",
                  url: "https://www.corporatefinanceinstitute.com/",
                  note: "يراجع هامش الصفقات وتكلفة تقديم الخدمة والعمولات، ويكشف الصفقات التي تحقق إيرادات مرتفعة لكن ربحيتها ضعيفة.",
                },
              ],
            },

            strategicAccountAgent: {
              title: "Strategic Account Agent",
              description:
                "مسؤول عن متابعة الحسابات الكبرى وفرص النمو والاحتفاظ بالإيرادات.",
              days: [
                {
                  id: "sales-director-agent-account-1",
                  title: "Enterprise Account Health Monitoring",
                  url: "https://www.gainsight.com/",
                  note: "يراقب صحة الحسابات الاستراتيجية ومخاطر فقد العملاء وتراجع الإيرادات ومؤشرات عدم التجديد.",
                },
                {
                  id: "sales-director-agent-account-2",
                  title: "Account Expansion Opportunity Detection",
                  url: "https://www.gainsight.com/",
                  note: "يحدد فرص Upsell وCross-sell والتوسع داخل الحسابات الحالية، ويجهز ملخصًا بالفرص المحتملة.",
                },
              ],
            },

            marketExpansionAgent: {
              title: "Market Expansion Agent",
              description: "مسؤول عن دراسة الأسواق والقطاعات والقنوات الجديدة.",
              days: [
                {
                  id: "sales-director-agent-expansion-1",
                  title: "New Market Opportunity Assessment",
                  url: "https://www.strategyzer.com/library/market-opportunity-navigator",
                  note: "يقارن الأسواق الجديدة حسب حجم الفرصة والمنافسة والطلب وتكلفة الدخول والقدرات المطلوبة.",
                },
                {
                  id: "sales-director-agent-expansion-2",
                  title: "Market Entry Business Case",
                  url: "https://chatgpt.com/",
                  note: "يجهز Business Case يتضمن نموذج الدخول والاستثمار والموارد والقنوات والإيرادات المتوقعة والمخاطر.",
                },
              ],
            },

            salesCapacityAgent: {
              title: "Sales Capacity and Workforce Agent",
              description:
                "مسؤول عن تحليل القدرة الاستيعابية والموارد والتوظيف وإنتاجية فرق المبيعات.",
              days: [
                {
                  id: "sales-director-agent-capacity-1",
                  title: "Sales Capacity Forecasting",
                  url: "https://www.salesforce.com/resources/articles/sales-capacity-planning/",
                  note: "يحلل عدد الموظفين والإنتاجية ودورة البيع والـ Quotas لتقدير قدرة الفرق على تحقيق الأهداف.",
                },
                {
                  id: "sales-director-agent-capacity-2",
                  title: "Hiring and Resource Gap Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحدد الفجوات في الموارد والمهارات والقيادة، ويجهز سيناريوهات التوظيف والتدريب وإعادة توزيع الحسابات.",
                },
              ],
            },

            budgetInvestmentAgent: {
              title: "Budget and Investment Agent",
              description:
                "مسؤول عن تحليل الميزانية التجارية والاستثمارات والعائد المتوقع.",
              days: [
                {
                  id: "sales-director-agent-budget-1",
                  title: "Sales Budget Variance Monitoring",
                  url: "https://n8n.io/",
                  note: "يقارن المصروفات الفعلية بالميزانية، ويحدد الانحرافات ومجالات الإنفاق التي تحتاج إلى مراجعة.",
                },
                {
                  id: "sales-director-agent-budget-2",
                  title: "Investment ROI Evaluation",
                  url: "https://chatgpt.com/",
                  note: "يقارن عوائد الاستثمارات المقترحة في التوظيف والتكنولوجيا والتدريب والقنوات، ويجهز تحليلات للمراجعة مع Finance.",
                },
              ],
            },

            executiveReportingAgent: {
              title: "Executive Reporting Agent",
              description:
                "مسؤول عن تحويل نتائج التحليل إلى تقارير وملخصات مناسبة للقيادات التنفيذية.",
              days: [
                {
                  id: "sales-director-agent-reporting-1",
                  title: "Executive Revenue Reporting",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع الإيرادات والـ Forecast والـ Pipeline والربحية ويجهز تقريرًا تنفيذيًا يبرز أهم الانحرافات.",
                },
                {
                  id: "sales-director-agent-reporting-2",
                  title: "Board Presentation Preparation",
                  url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
                  note: "يجهز مسودة عرض مجلس الإدارة مع النتائج والسيناريوهات والمخاطر والقرارات المطلوبة، مع ربط كل رقم بمصدر بياناته.",
                },
              ],
            },

            decisionTrackingAgent: {
              title: "Executive Decision Tracking Agent",
              description:
                "مسؤول عن متابعة القرارات والمبادرات الصادرة من اجتماعات القيادة.",
              days: [
                {
                  id: "sales-director-agent-decisions-1",
                  title: "Executive Action Item Tracking",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يسجل القرارات والمسؤولين والمواعيد ومؤشرات الإنجاز، ويراقب المهام المتأخرة.",
                },
                {
                  id: "sales-director-agent-decisions-2",
                  title: "Strategic Initiative Progress Review",
                  url: "https://n8n.io/",
                  note: "يجمع تحديثات المبادرات التجارية، ويقارن التقدم بالخطة، ويصعّد المبادرات المتعثرة إلى Sales Director.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Sales Director Orchestrator Agent",
              description:
                "الوكيل المركزي الذي ينسق عمل الوكلاء ويجمع التحليلات في صورة تساعد Sales Director على اتخاذ القرار.",
              days: [
                {
                  id: "sales-director-agent-orchestrator-1",
                  title: "Enterprise Sales Intelligence Coordination",
                  url: "https://n8n.io/",
                  note: "يستقبل طلب التحليل، ويوزعه على وكلاء السوق والإيرادات والـ Pipeline والربحية والأداء، ثم يجمع النتائج في تقرير موحد.",
                },
                {
                  id: "sales-director-agent-orchestrator-2",
                  title: "Strategic Decision Brief Generation",
                  url: "https://chatgpt.com/",
                  note: "يحول مخرجات الوكلاء إلى Decision Brief يتضمن المشكلة والبيانات والبدائل والتأثير المتوقع والمخاطر والتوصية والقرار المطلوب.",
                },
                {
                  id: "sales-director-agent-orchestrator-3",
                  title: "Data Validation and Conflict Detection",
                  url: "https://n8n.io/",
                  note: "يتحقق من مصادر البيانات وتواريخها، ويكشف التعارض بين التقارير والأرقام، ويوقف إصدار التوصيات عند نقص البيانات أو عدم موثوقيتها.",
                },
                {
                  id: "sales-director-agent-orchestrator-4",
                  title: "Human Approval and Executive Escalation",
                  url: "https://n8n.io/",
                  note: "يعرض القرارات التي تتطلب اعتماد Sales Director أو CEO أو CFO، ولا يعتمد ميزانية أو يغير أسعارًا أو يرسل التزامات تجارية دون صلاحية وموافقة صريحة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Sales Director
     * ----------------------------------------------------- */

    skills: [
      "Sales Leadership",
      "Commercial Strategy",
      "Sales Strategy Development",
      "Revenue Growth Strategy",
      "Business Development Strategy",
      "Go-to-Market Strategy",
      "Market Expansion",
      "Market Opportunity Assessment",
      "Market Segmentation",
      "Ideal Customer Profile (ICP)",
      "Customer Portfolio Strategy",
      "Enterprise Sales Leadership",
      "B2B Sales",
      "B2C Sales",
      "Strategic Account Management",
      "Key Account Strategy",
      "Enterprise Deal Management",
      "Executive Relationship Management",
      "Strategic Partnerships",
      "Channel Sales Strategy",
      "Distributor and Reseller Management",
      "Sales Organization Design",
      "Sales Team Structure",
      "Territory Planning",
      "Account Coverage Planning",
      "Sales Capacity Planning",
      "Sales Resource Allocation",
      "Sales Workforce Planning",
      "Revenue Target Setting",
      "Sales Quota Design",
      "Annual Sales Planning",
      "Long-Term Commercial Planning",
      "Sales Budgeting",
      "Revenue Forecasting",
      "Pipeline Management",
      "Pipeline Coverage Analysis",
      "Sales Performance Management",
      "Sales KPIs and Metrics",
      "Win Rate Analysis",
      "Sales Conversion Analysis",
      "Sales Cycle Optimization",
      "Revenue Performance Analysis",
      "Profitability Analysis",
      "Commercial Excellence",
      "Pricing Strategy",
      "Discount Governance",
      "Commercial Negotiation",
      "Contract Strategy",
      "Sales Compensation Strategy",
      "Commission and Incentive Design",
      "Customer Acquisition Strategy",
      "Customer Retention Strategy",
      "Revenue Expansion",
      "Upselling and Cross-Selling Strategy",
      "Customer Churn Analysis",
      "Competitive Intelligence",
      "Market Intelligence",
      "Win-Loss Analysis",
      "Sales Enablement Strategy",
      "Sales Training Strategy",
      "Leadership Development",
      "Sales Manager Coaching",
      "Performance Evaluation",
      "Executive Decision-Making",
      "Strategic Problem-Solving",
      "Change Management",
      "Organizational Leadership",
      "Talent Acquisition Planning",
      "Succession Planning",
      "Stakeholder Management",
      "Executive Communication",
      "Board-Level Reporting",
      "Cross-Functional Leadership",
      "Sales and Marketing Alignment",
      "Sales and Finance Alignment",
      "Sales and Operations Alignment",
      "Product and Sales Alignment",
      "Revenue Operations (RevOps)",
      "CRM Strategy and Governance",
      "Sales Process Optimization",
      "Sales Technology Evaluation",
      "Data-Driven Decision-Making",
      "Business Intelligence",
      "Financial Acumen",
      "Business Model Understanding",
      "Risk Management",
      "Strategic Planning",
      "Scenario Planning",
      "Resource Management",
      "Power BI",
      "Tableau",
      "Microsoft Excel",
      "Salesforce Sales Cloud",
      "Microsoft Dynamics 365 Sales",
      "HubSpot Sales Hub",
      "Clari",
      "Gong",
      "Anaplan",
      "Pigment",
      "LinkedIn Sales Navigator",
      "Outreach",
      "Salesloft",
      "Presentation and Public Speaking",
      "Conflict Resolution",
      "Decision-Making Under Pressure",
      "Negotiation and Influence",
      "Business Communication",
      "Time and Priority Management",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Sales Director باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / القيادة التجارية",
      level: "المستوى المهني",
      title: "Sales Director",
      arabicTitle: "مدير المبيعات التنفيذي",
      intro:
        "يقود مدير المبيعات التنفيذي التوجه التجاري للمؤسسة ويحدد استراتيجيات نمو الإيرادات والتوسع في الأسواق وإدارة الحسابات الاستراتيجية. يشرف على مديري المبيعات والفرق القيادية، ويعمل مع الإدارة العليا لضمان توافق أهداف المبيعات مع استراتيجية الشركة وربحيتها ونموها طويل المدى.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ملخص الدور",
      roleSummaryText:
        "Sales Director مسؤول عن قيادة مؤسسة المبيعات على المستوى الاستراتيجي، وتحويل أهداف الشركة إلى خطط تجارية قابلة للتنفيذ، وتحديد الأسواق والقطاعات ذات الأولوية، وإدارة الإيرادات والتوقعات والميزانيات والموارد. يتعاون مع CEO وCFO وقيادات Marketing وProduct وOperations، ويشرف عادةً على Sales Managers لضمان تحقيق النمو والربحية واستدامة العلاقات مع العملاء الاستراتيجيين.",

      focus: "مجالات التركيز",
      focusItems: [
        "تطوير استراتيجية المبيعات ونمو الإيرادات على مستوى المؤسسة.",
        "تحديد الأسواق والقطاعات والعملاء ذوي الأولوية وفرص التوسع.",
        "الإشراف على مديري المبيعات وتصميم الهيكل التجاري وتوزيع الموارد.",
        "إدارة التوقعات والميزانيات والربحية ومؤشرات الأداء التنفيذية.",
        "قيادة الحسابات الاستراتيجية والمفاوضات والصفقات الكبرى.",
        "مواءمة المبيعات مع التسويق والمالية والمنتج والعمليات.",
        "تطوير القيادات البيعية وبناء مؤسسة مبيعات قابلة للنمو.",
      ],

      organize: "تنظيم المسؤوليات",
      organizeText:
        "يختلف Sales Director عن Sales Manager؛ فمدير المبيعات التنفيذي يقود الاتجاه التجاري العام ويشرف على عدة فرق أو مناطق أو وحدات بيعية، بينما يركز Sales Manager على إدارة فريقه وتنفيذ الأهداف اليومية أو الدورية. وقد يختلف نطاق المسؤولية حسب حجم الشركة وهيكلها، كما أن Sales Director ليس بالضرورة مرادفًا لـ VP of Sales أو Chief Revenue Officer (CRO).",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "استكشف القنوات والمجتمعات والمراجع المهنية المرتبطة بالقيادة التجارية واستراتيجيات المبيعات.",
      emptySource: "لا توجد مصادر متاحة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في دور Sales Director",
      dayIntro:
        "تختلف المسؤوليات اليومية حسب حجم المؤسسة والسوق، لكن الدور يجمع بين القرارات الاستراتيجية ومراجعة الأداء وقيادة مديري المبيعات والتنسيق مع الإدارة العليا.",
      junior: "المستوى الأساسي",
      senior: "المستوى المتقدم",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "اليوم",

      profileNote:
        "هذا الملف يوضح المهارات والمسؤوليات الشائعة للدور، وقد تختلف التفاصيل حسب القطاع وحجم الشركة والهيكل التنظيمي.",
      tabList: "أقسام ملف التخصص",
      savingNote:
        "يمكنك استخدام هذا الملف كمرجع لفهم الدور وتطوير مهاراتك المهنية.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Commercial Leadership",
      level: "Professional Level",
      title: "Sales Director",
      arabicTitle: "Sales Director",
      intro:
        "A Sales Director leads the organization's commercial direction and defines strategies for revenue growth, market expansion, and strategic account management. The role oversees sales managers and leadership teams while working with executive leadership to align sales objectives with the company's strategy, profitability, and long-term growth.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "A Sales Director leads the sales organization at a strategic level, translating company objectives into actionable commercial plans. The role defines priority markets and segments, oversees revenue performance, forecasting, budgets, and resource allocation, and works closely with the CEO, CFO, and Marketing, Product, and Operations leaders. Sales Directors typically oversee Sales Managers to drive sustainable growth, profitability, and strategic customer relationships.",

      focus: "Core Focus Areas",
      focusItems: [
        "Developing enterprise-wide sales strategy and revenue growth plans.",
        "Identifying priority markets, segments, customers, and expansion opportunities.",
        "Leading Sales Managers and designing the commercial organization.",
        "Managing forecasts, budgets, profitability, and executive performance metrics.",
        "Overseeing strategic accounts, major negotiations, and enterprise deals.",
        "Aligning Sales with Marketing, Finance, Product, and Operations.",
        "Developing sales leaders and building a scalable sales organization.",
      ],

      organize: "Role Structure",
      organizeText:
        "A Sales Director differs from a Sales Manager. The Director leads the overall commercial direction and typically oversees multiple teams, regions, or sales units, while a Sales Manager focuses on leading a specific team and executing operational sales targets. The exact scope depends on the company's size and organizational structure. A Sales Director is not automatically equivalent to a VP of Sales or Chief Revenue Officer (CRO).",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and professional resources related to commercial leadership and sales strategy.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day as a Sales Director",
      dayIntro:
        "Daily responsibilities vary by organization and market, but the role combines strategic decision-making, performance reviews, sales leadership, and executive coordination.",
      junior: "Developing Level",
      senior: "Advanced Level",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Day",

      profileNote:
        "This profile describes common responsibilities and skills for the role. Actual expectations vary by industry, company size, and organizational structure.",
      tabList: "Role Profile Sections",
      savingNote:
        "Use this profile as a reference for understanding the role and developing your professional skills.",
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
      "[Sales Director] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-sales-director",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Sales Director] Failed to register profile.");
    return;
  }

  console.info("[Sales Director] Profile registered successfully.");
})();
