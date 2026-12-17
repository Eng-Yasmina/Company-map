(() => {
  "use strict";

  /* =========================================================
   * 1. Sales Executive DATA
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
          note: "محتوى عن Sales Strategy وSales Process وإدارة العملاء والصفقات وتطوير مهارات البيع.",
        },
        {
          id: "youtube-2",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "شروحات عن إدارة الحسابات والفرص البيعية وCRM وتحليل أداء فرق المبيعات.",
        },
        {
          id: "youtube-3",
          title: "Victor Antonio",
          url: "https://www.youtube.com/@VictorAntonio",
          note: "تدريب عملي على البيع الاستشاري والتفاوض والتعامل مع الاعتراضات وإغلاق الصفقات.",
        },
        {
          id: "youtube-4",
          title: "Gong",
          url: "https://www.youtube.com/@Gong",
          note: "تحليل مكالمات واجتماعات البيع واكتشاف إشارات الشراء وتحسين المحادثات التجارية.",
        },
        {
          id: "youtube-5",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "محتوى عن عرض القيمة والتسعير والتفاوض وإدارة محادثات البيع مع العملاء.",
        },
        {
          id: "youtube-6",
          title: "Sales Gravy",
          url: "https://www.youtube.com/@SalesGravy",
          note: "تطوير مهارات البيع الاحترافي وإدارة الفرص والتواصل مع صناع القرار وتحقيق الأهداف.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/HubSpot/",
          note: "متابعة محتوى المبيعات والتسويق وإدارة علاقات العملاء وتطوير العمليات التجارية.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "محتوى عن تقنيات CRM وإدارة الحسابات والفرص البيعية واتجاهات المبيعات.",
        },
        {
          id: "facebook-3",
          title: "Sales Gravy",
          url: "https://www.facebook.com/SalesGravy/",
          note: "نصائح ومحتوى تدريبي عن البيع والتفاوض والتواصل مع العملاء.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "محتوى مختصر عن استراتيجيات المبيعات والتواصل وبناء علاقات العملاء.",
        },
        {
          id: "instagram-2",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "مستجدات إدارة المبيعات والتكنولوجيا المستخدمة في فرق العمل التجارية.",
        },
        {
          id: "instagram-3",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "أفكار عن Sales Conversations وتحليل سلوك العملاء وتحسين أداء الصفقات.",
        },
        {
          id: "instagram-4",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "محتوى عن التفاوض والتسعير وتقديم القيمة وبناء الثقة أثناء البيع.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "مقاطع قصيرة عن المبيعات والتواصل مع العملاء وممارسات العمل التجاري.",
        },
        {
          id: "tiktok-2",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "محتوى عن CRM وإدارة العملاء واتجاهات المبيعات الحديثة.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع مهني للعاملين في المبيعات والإيرادات لمناقشة الاستراتيجيات والتحديات ومشاركة الخبرات.",
        },
        {
          id: "community-2",
          title: "Modern Sales Pros",
          url: "https://modernsaleshq.com/",
          note: "مجتمع متخصص في عمليات البيع وإدارة الفرق وتطوير الأداء والاستراتيجيات التجارية.",
        },
        {
          id: "community-3",
          title: "Sales Hacker",
          url: "https://www.saleshacker.com/",
          note: "مقالات ومناقشات عن Sales Methodologies وPipeline Management وSales Enablement.",
        },
        {
          id: "community-4",
          title: "Reddit Sales",
          url: "https://www.reddit.com/r/sales/",
          note: "نقاشات وتجارب عملية عن إدارة الصفقات والتفاوض وتحقيق الأهداف والتعامل مع العملاء.",
        },
        {
          id: "community-5",
          title: "Pavilion",
          url: "https://www.joinpavilion.com/",
          note: "مجتمع مهني لقادة وموظفي فرق الإيرادات والمبيعات لمشاركة المعرفة والخبرات المهنية.",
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
        title: "HubSpot Academy – Inbound Sales",
        url: "https://academy.hubspot.com/courses/inbound-sales",
        note: "تعلم البيع الاستشاري وفهم احتياجات العملاء وتحديد فرص البيع وتقديم حلول تتناسب مع أهدافهم.",
      },
      {
        id: "knowledge-2",
        title: "Salesforce Trailhead",
        url: "https://trailhead.salesforce.com/",
        note: "مسارات تعليمية عن Sales Cloud وإدارة الحسابات والفرص البيعية والتوقعات واستخدام CRM.",
      },
      {
        id: "knowledge-3",
        title: "LinkedIn Learning – Sales",
        url: "https://www.linkedin.com/learning/topics/sales",
        note: "دورات في Strategic Selling وNegotiation وAccount Management وSales Leadership والتواصل مع العملاء.",
      },
      {
        id: "knowledge-4",
        title: "Coursera – Sales Management",
        url: "https://www.coursera.org/courses?query=sales%20management",
        note: "مواد تعليمية عن إدارة المبيعات واستراتيجيات البيع وتحليل الأداء وإدارة علاقات العملاء.",
      },
      {
        id: "knowledge-5",
        title: "RAIN Group – Sales Training",
        url: "https://www.rainsalestraining.com/",
        note: "منهجيات البيع القائم على القيمة وإدارة محادثات البيع المعقدة والتواصل مع أصحاب القرار.",
      },
      {
        id: "knowledge-6",
        title: "Sandler Training",
        url: "https://sandler.com/",
        note: "تدريب على البيع الاستشاري وتأهيل الفرص وإدارة الاعتراضات والتفاوض وإغلاق الصفقات.",
      },
      {
        id: "knowledge-7",
        title: "Gong Resources",
        url: "https://www.gong.io/resources/",
        note: "أبحاث ومحتوى عن تحليل مكالمات البيع واكتشاف إشارات الشراء وتحسين المحادثات والتنبؤ بنتائج الصفقات.",
      },
      {
        id: "knowledge-8",
        title: "Salesforce – State of Sales",
        url: "https://www.salesforce.com/resources/research-reports/state-of-sales/",
        note: "تقارير عن اتجاهات المبيعات وأداء فرق البيع وتحديات استخدام البيانات والتكنولوجيا في عمليات Sales.",
      },
      {
        id: "knowledge-9",
        title: "Pipedrive Sales Blog",
        url: "https://www.pipedrive.com/en/blog",
        note: "مقالات عملية عن إدارة Sales Pipeline وتأهيل العملاء والمتابعة والتفاوض وإغلاق الصفقات.",
      },
      {
        id: "knowledge-10",
        title: "Sales Gravy",
        url: "https://salesgravy.com/",
        note: "مراجع وتدريبات عن تطوير مهارات البيع الاحترافي والتواصل مع العملاء وتحسين نتائج المبيعات.",
      },
      {
        id: "knowledge-11",
        title: "Harvard Business Review – Sales",
        url: "https://hbr.org/topic/sales",
        note: "مقالات إدارية وتحليلية عن استراتيجيات البيع وإدارة علاقات العملاء وسلوك المشترين والقيادة التجارية.",
      },
      {
        id: "knowledge-12",
        title: "McKinsey – Sales and Commercial Excellence",
        url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales",
        note: "رؤى وأبحاث عن تطوير الأداء التجاري واستراتيجيات النمو وتحسين كفاءة فرق المبيعات وتجربة العملاء.",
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
          title: "Ideal Customer Profile (ICP)",
          year: null,
          url: "",
          note: "تحديد مواصفات العميل المثالي من حيث القطاع وحجم الشركة والاحتياج والميزانية والموقع، لتوجيه مجهود البيع نحو العملاء الأكثر احتمالًا للشراء.",
        },
        {
          id: "before-2",
          title: "Lead Generation",
          year: null,
          url: "",
          note: "البحث عن عملاء محتملين من خلال الإحالات والمعارض والاتصالات المباشرة والشبكات المهنية وقواعد بيانات الشركات، وتجميع بياناتهم تمهيدًا للتواصل.",
        },
        {
          id: "before-3",
          title: "Prospecting",
          year: null,
          url: "",
          note: "تحديد الشركات والأشخاص المناسبين للتواصل معهم، ودراسة نشاطهم واحتياجاتهم المحتملة قبل بدء المكالمات أو إرسال الرسائل البيعية.",
        },
        {
          id: "before-4",
          title: "Lead Qualification",
          year: null,
          url: "",
          note: "تقييم مدى جدية العميل وملاءمة احتياجه للخدمة أو المنتج، والتحقق من الميزانية والسلطة الشرائية والاحتياج والتوقيت باستخدام أطر مثل BANT.",
        },
        {
          id: "before-5",
          title: "Cold Calling",
          year: null,
          url: "",
          note: "التواصل الهاتفي مع عملاء لم يسبق لهم التعامل مع الشركة، وتقديم عرض مختصر وفتح حوار لاكتشاف الاحتياج والحصول على فرصة اجتماع.",
        },
        {
          id: "before-6",
          title: "Cold Email & Outreach",
          year: null,
          url: "",
          note: "إرسال رسائل مبيعات مخصصة للعملاء المحتملين، توضح سبب التواصل والقيمة المقترحة والخطوة التالية المطلوبة، مع متابعة الردود بطريقة منظمة.",
        },
        {
          id: "before-7",
          title: "Sales Pitch",
          year: null,
          url: "",
          note: "تقديم عرض بيعي يربط خصائص المنتج أو الخدمة بالمشكلة التي يواجهها العميل، مع توضيح القيمة والفوائد والميزة التنافسية.",
        },
        {
          id: "before-8",
          title: "Discovery Call",
          year: null,
          url: "",
          note: "إجراء مكالمة استكشافية لفهم تحديات العميل وأهدافه وطريقة عمله واحتياجاته وميزانيته، قبل اقتراح المنتج أو الحل المناسب.",
        },
        {
          id: "before-9",
          title: "Product Demonstration",
          year: null,
          url: "",
          note: "تقديم Demo عملي يوضح طريقة استخدام المنتج أو الخدمة، وربط الخصائص المعروضة باحتياجات العميل وأسئلته واعتراضاته.",
        },
        {
          id: "before-10",
          title: "Objection Handling",
          year: null,
          url: "",
          note: "التعامل مع اعتراضات العملاء المتعلقة بالسعر أو التوقيت أو المنافسين أو الثقة أو عدم الحاجة، من خلال فهم السبب الحقيقي وتقديم رد مدعوم بالقيمة.",
        },
        {
          id: "before-11",
          title: "Follow-up Management",
          year: null,
          url: "",
          note: "متابعة العملاء بعد المكالمات والاجتماعات والعروض، وتسجيل آخر تواصل والاتفاقات والخطوة القادمة، دون تكرار رسائل غير مفيدة.",
        },
        {
          id: "before-12",
          title: "Sales Pipeline Management",
          year: null,
          url: "",
          note: "تنظيم الفرص البيعية حسب مراحل البيع، مثل New Lead وQualified وMeeting وProposal وNegotiation وClosed Won أو Closed Lost، ومتابعة تقدم كل فرصة.",
        },
        {
          id: "before-13",
          title: "Proposal & Quotation Preparation",
          year: null,
          url: "",
          note: "تجهيز عروض الأسعار والمقترحات التجارية وفق احتياجات العميل، مع تحديد نطاق الخدمة والكميات والأسعار وشروط الدفع ومدة صلاحية العرض.",
        },
        {
          id: "before-14",
          title: "Sales Negotiation",
          year: null,
          url: "",
          note: "التفاوض مع العميل على السعر والخصومات وشروط الدفع والتسليم ونطاق الخدمة، مع الحفاظ على هامش الربح وسياسات الشركة.",
        },
        {
          id: "before-15",
          title: "Deal Closing",
          year: null,
          url: "",
          note: "تحويل الفرصة المؤهلة إلى صفقة فعلية من خلال معالجة الاعتراضات وتأكيد الاتفاق على الشروط والحصول على موافقة العميل وتوقيع العقد أو إتمام الطلب.",
        },
        {
          id: "before-16",
          title: "CRM Data Management",
          year: null,
          url: "",
          note: "تسجيل بيانات العملاء والاتصالات والاجتماعات والصفقات والاعتراضات والخطوات القادمة بدقة، حتى تكون حالة كل فرصة واضحة وقابلة للمتابعة.",
        },
        {
          id: "before-17",
          title: "Cross-selling & Upselling",
          year: null,
          url: "",
          note: "اكتشاف فرص بيع منتجات أو خدمات إضافية للعملاء الحاليين، أو ترقية الباقة الحالية بما يتناسب مع احتياجات العميل ويزيد قيمة الصفقة.",
        },
        {
          id: "before-18",
          title: "Customer Relationship Management",
          year: null,
          url: "",
          note: "بناء علاقات مهنية مستمرة مع العملاء من خلال التواصل المنتظم وفهم احتياجاتهم ومتابعة رضاهم وتحديد فرص التجديد والشراء المتكرر.",
        },
        {
          id: "before-19",
          title: "Sales Target Management",
          year: null,
          url: "",
          note: "تقسيم الهدف الشهري أو الربع سنوي إلى أهداف أسبوعية ويومية، ومتابعة عدد المكالمات والاجتماعات والعروض والصفقات المطلوبة لتحقيقه.",
        },
        {
          id: "before-20",
          title: "Lead Conversion Rate",
          year: null,
          url: "",
          note: "قياس نسبة العملاء المحتملين الذين تحولوا إلى عملاء فعليين: (عدد العملاء الجدد ÷ عدد العملاء المحتملين) × 100، مع تحديد مرحلة التحويل المستخدمة.",
        },
        {
          id: "before-21",
          title: "Meeting-to-Opportunity Conversion",
          year: null,
          url: "",
          note: "قياس نسبة الاجتماعات البيعية التي تحولت إلى فرص مؤهلة داخل الـPipeline، لتقييم جودة الاجتماعات وفعالية تأهيل العملاء.",
        },
        {
          id: "before-22",
          title: "Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الصفقات الرابحة من إجمالي الصفقات المغلقة: (عدد الصفقات الرابحة ÷ إجمالي الصفقات الرابحة والخاسرة) × 100.",
        },
        {
          id: "before-23",
          title: "Average Deal Size",
          year: null,
          url: "",
          note: "حساب متوسط قيمة الصفقات المغلقة: إجمالي قيمة الصفقات المغلقة ÷ عدد الصفقات المغلقة خلال الفترة.",
        },
        {
          id: "before-24",
          title: "Sales Cycle Length",
          year: null,
          url: "",
          note: "قياس متوسط الوقت من بداية الفرصة البيعية حتى إغلاق الصفقة، لمتابعة سرعة البيع واكتشاف أسباب التأخير.",
        },
        {
          id: "before-25",
          title: "Quota Attainment",
          year: null,
          url: "",
          note: "قياس نسبة تحقيق الهدف البيعي: (قيمة المبيعات المحققة ÷ قيمة الهدف البيعي) × 100.",
        },
        {
          id: "before-26",
          title: "Activity Metrics",
          year: null,
          url: "",
          note: "متابعة مؤشرات النشاط اليومي مثل عدد المكالمات ورسائل التواصل والاجتماعات والعروض والمتابعات، وربطها بجودة الفرص والنتائج الفعلية.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل بيانات المبيعات وإعداد التقارير ومتابعة الأهداف وقيم الصفقات ومعدلات التحويل باستخدام المعادلات وPivot Tables.",
        },
        {
          id: "tool-2",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة الحسابات والعملاء المحتملين والفرص البيعية والأنشطة والتوقعات ومتابعة مراحل الصفقات.",
        },
        {
          id: "tool-3",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال العقود والمستندات التجارية والتوقيع الإلكتروني ومتابعة إجراءات اعتماد الاتفاقيات.",
        },
        {
          id: "tool-4",
          title: "Zoho CRM",
          year: 2005,
          url: "https://www.zoho.com/crm/",
          note: "إدارة بيانات العملاء والحسابات والفرص وأتمتة أنشطة البيع ومتابعة التفاعلات.",
        },
        {
          id: "tool-5",
          title: "Google Workspace",
          year: 2006,
          url: "https://workspace.google.com/",
          note: "إدارة البريد والاجتماعات والمستندات وجداول متابعة العملاء والعروض التقديمية باستخدام Gmail وGoogle Calendar وSheets وSlides. يعود تاريخ المنظومة إلى Google Apps عام 2006.",
        },
        {
          id: "tool-6",
          title: "Pipedrive",
          year: 2010,
          url: "https://www.pipedrive.com/",
          note: "تنظيم Sales Pipeline ومتابعة الصفقات والأنشطة وتحديد الخطوات القادمة مع كل عميل.",
        },
        {
          id: "tool-7",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "إجراء اجتماعات البيع والعروض التقديمية ومناقشة الحلول والتفاوض مع العملاء عن بُعد.",
        },
        {
          id: "tool-8",
          title: "Salesloft",
          year: 2011,
          url: "https://www.salesloft.com/",
          note: "إدارة أنشطة التواصل مع العملاء المحتملين وتنظيم المكالمات والرسائل ومتابعة تقدم الفرص.",
        },
        {
          id: "tool-9",
          title: "Clari",
          year: 2012,
          url: "https://www.clari.com/",
          note: "إدارة الإيرادات والتوقعات البيعية ومتابعة صحة الـPipeline وتحليل مخاطر الصفقات. يستخدمه Sales Executive بحسب نظام العمل وحجم الفريق.",
        },
        {
          id: "tool-10",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنسيق اجتماعات العملاء ومواعيد عروض البيع والمكالمات الاستكشافية، وتقليل تبادل الرسائل لتحديد المواعيد.",
        },
        {
          id: "tool-11",
          title: "HubSpot Sales Hub",
          year: 2014,
          url: "https://www.hubspot.com/products/sales",
          note: "إدارة العملاء والصفقات ومتابعة التواصل وجدولة الاجتماعات وأتمتة المهام البيعية.",
        },
        {
          id: "tool-12",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الحسابات المستهدفة وصناع القرار وتحديد العملاء المحتملين ومتابعة التغيرات المهنية.",
        },
        {
          id: "tool-13",
          title: "Outreach",
          year: 2014,
          url: "https://www.outreach.io/",
          note: "تنظيم تسلسلات التواصل والمتابعة البيعية وإدارة أنشطة فرق المبيعات وتحسين إنتاجية التواصل.",
        },
        {
          id: "tool-14",
          title: "Apollo.io",
          year: 2015,
          url: "https://www.apollo.io/",
          note: "البحث عن الشركات وجهات الاتصال وبناء قوائم العملاء المحتملين وتنظيم أنشطة التواصل الخارجي. بدأ كمنصة Sales Intelligence وSales Engagement، ثم توسع لاحقًا في خصائص الذكاء الاصطناعي.",
        },
        {
          id: "tool-15",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء Dashboards لتحليل الإيرادات وأداء الحسابات والفرص البيعية والتوقعات ومؤشرات المبيعات.",
        },
        {
          id: "tool-16",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة علاقات العملاء والفرص والحسابات والتوقعات وتحليل أنشطة المبيعات، خاصة في المؤسسات التي تعتمد على منظومة Microsoft. سنة 2016 تخص ظهور علامة Dynamics 365، وليس بداية تاريخ Dynamics CRM.",
        },
        {
          id: "tool-17",
          title: "Loom",
          year: 2016,
          url: "https://www.loom.com/",
          note: "تسجيل عروض وشروحات مخصصة للعملاء ومشاركة توضيحات المنتجات والخدمات في فيديوهات قصيرة.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل مكالمات واجتماعات البيع باستخدام الذكاء الاصطناعي لاستخراج احتياجات العملاء والاعتراضات والأسئلة المتكررة، ومراجعة المحادثات واكتشاف فرص تحسين الأداء واحتمالات إغلاق الصفقات.",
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
        title: "Build an Ideal Customer Profile",
        note: "أنشئ Ideal Customer Profile لمنتج أو خدمة B2B، وحدد حجم الشركات والقطاعات والمواقع الجغرافية والاحتياجات والميزانية المحتملة وصناع القرار المناسبين.",
      },
      {
        id: "practice-2",
        title: "Identify Strategic Target Accounts",
        note: "أنشئ قائمة بـ20 شركة مستهدفة، وابحث عن نشاط كل شركة وحجمها واحتياجاتها المحتملة، ثم رتب الحسابات حسب القيمة التجارية وفرصة التحويل.",
      },
      {
        id: "practice-3",
        title: "Conduct Account Research",
        note: "حلل حسابًا تجاريًا قبل التواصل معه، واجمع معلومات عن منتجاته ومنافسيه وتحدياته وأهدافه، وحدد نقاطًا يمكن ربطها بالحل الذي تبيعه.",
      },
      {
        id: "practice-4",
        title: "Map Decision Makers and Stakeholders",
        note: "حدد الأشخاص المشاركين في قرار الشراء داخل شركة مستهدفة، مثل المستخدم النهائي والمدير المالي وصاحب القرار، وارسم خريطة توضح تأثير كل طرف.",
      },
      {
        id: "practice-5",
        title: "Build a Qualified Sales Pipeline",
        note: "أنشئ Sales Pipeline يتضمن مراحل Lead, Qualified, Discovery, Proposal, Negotiation, Closed Won وClosed Lost، وحدد شروط انتقال الفرصة بين المراحل.",
      },
      {
        id: "practice-6",
        title: "Prioritize Sales Opportunities",
        note: "قارن بين مجموعة فرص بيع باستخدام قيمة الصفقة واحتمالية الإغلاق والوقت المتوقع والملاءمة مع المنتج، ثم حدد الفرص التي تستحق الأولوية.",
      },
      {
        id: "practice-7",
        title: "Write a Personalized Outreach Email",
        note: "اكتب رسالة تواصل مخصصة لمدير في شركة مستهدفة، توضح سبب التواصل ومشكلة تجارية محتملة والقيمة التي يمكن تقديمها وتنتهي بخطوة تالية واضحة.",
      },
      {
        id: "practice-8",
        title: "Prepare a Cold Calling Strategy",
        note: "جهز مكالمة أولية تشمل افتتاحية مهنية وسبب الاتصال وأسئلة تأهيل مختصرة وطريقة التعامل مع عدم الاهتمام وطلب موعد لاجتماع اكتشاف.",
      },
      {
        id: "practice-9",
        title: "Qualify a Business Opportunity",
        note: "استخدم BANT أو MEDDIC لتقييم فرصة بيع، وحدد الاحتياج والميزانية وصاحب القرار والإطار الزمني ومعايير اتخاذ القرار والمنافسين.",
      },
      {
        id: "practice-10",
        title: "Conduct a Discovery Meeting",
        note: "نفذ محاكاة لاجتماع مع عميل محتمل، واسأله عن أهدافه وتحدياته والحلول الحالية وتأثير المشكلة والنتائج التي يتوقع تحقيقها.",
      },
      {
        id: "practice-11",
        title: "Apply SPIN Selling",
        note: "اكتب أسئلة Situation, Problem, Implication وNeed-Payoff لعميل محتمل، واستخدمها لاكتشاف الاحتياج بدلًا من البدء بعرض المنتج.",
      },
      {
        id: "practice-12",
        title: "Develop a Customer Value Proposition",
        note: "حوّل خصائص المنتج إلى قيمة تجارية واضحة، واربط كل ميزة بنتيجة تهم العميل مثل تقليل التكلفة أو توفير الوقت أو زيادة الإيرادات.",
      },
      {
        id: "practice-13",
        title: "Prepare an Executive Sales Presentation",
        note: "أنشئ عرضًا مختصرًا لصانع قرار، يبدأ بالتحدي التجاري ثم الحل والقيمة المتوقعة ودليل المصداقية والتكلفة والخطوة التالية.",
      },
      {
        id: "practice-14",
        title: "Deliver a Product Demonstration",
        note: "قدم Demo لعميل محتمل يركز على حالات الاستخدام المرتبطة باحتياجاته، بدلًا من استعراض جميع خصائص المنتج دون ترتيب.",
      },
      {
        id: "practice-15",
        title: "Build a Business Case",
        note: "أنشئ Business Case يوضح الوضع الحالي للعميل والتكلفة أو الخسارة المرتبطة بالمشكلة والحل المقترح والعائد المتوقع ومبررات الاستثمار.",
      },
      {
        id: "practice-16",
        title: "Calculate Customer ROI",
        note: "استخدم بيانات افتراضية لحساب العائد المتوقع للعميل من شراء الحل، وقارن بين تكلفة الاستثمار والتوفير أو الإيرادات الإضافية المتوقعة.",
      },
      {
        id: "practice-17",
        title: "Prepare a Commercial Proposal",
        note: "اكتب Proposal يتضمن نطاق الحل والتسعير والمدة وشروط الدفع والتسليم والافتراضات والاستثناءات والخطوات التالية للموافقة.",
      },
      {
        id: "practice-18",
        title: "Design a Pricing and Packaging Offer",
        note: "قارن بين أكثر من باقة أو نموذج تسعير، وحدد الأنسب لاحتياجات العميل مع توضيح القيمة والفروق التجارية دون تقديم خصومات عشوائية.",
      },
      {
        id: "practice-19",
        title: "Handle Price Objections",
        note: "تدرب على الرد على اعتراض أن السعر مرتفع، من خلال فهم سبب الاعتراض وربط السعر بالقيمة ومقارنة التكلفة بالنتائج المتوقعة.",
      },
      {
        id: "practice-20",
        title: "Manage Competitor Comparisons",
        note: "أنشئ مقارنة بين الحل الذي تبيعه وحل منافس، باستخدام معايير مثل التكلفة والقدرات والدعم وسهولة التطبيق، مع تجنب الادعاءات غير المثبتة.",
      },
      {
        id: "practice-21",
        title: "Negotiate Commercial Terms",
        note: "نفذ محاكاة تفاوض تشمل السعر والخصومات ومدة العقد وشروط الدفع ونطاق الخدمة، وحدد الحد الأدنى المقبول وما يمكن تقديمه مقابل كل تنازل.",
      },
      {
        id: "practice-22",
        title: "Build a Deal Strategy",
        note: "ضع خطة لإغلاق صفقة كبيرة تشمل أصحاب المصلحة والعقبات والمنافسين والجدول الزمني والوثائق المطلوبة والخطوات التي يجب إنجازها.",
      },
      {
        id: "practice-23",
        title: "Create a Mutual Action Plan",
        note: "أنشئ خطة مشتركة مع العميل تحدد مراحل اتخاذ القرار والمسؤول عن كل خطوة والموعد المتوقع والمتطلبات اللازمة للوصول إلى التعاقد.",
      },
      {
        id: "practice-24",
        title: "Manage a Contract Review",
        note: "راجع نموذج عقد تجاري وحدد البنود التي تحتاج إلى تنسيق مع الفرق القانونية والمالية والتشغيلية، مثل الدفع والتجديد والإلغاء ومستوى الخدمة.",
      },
      {
        id: "practice-25",
        title: "Close a Sales Opportunity",
        note: "نفذ محاكاة لمرحلة الإغلاق، وتأكد من توافق الحل والسعر والشروط مع توقعات العميل، وحدد الموافقات المطلوبة واطلب تأكيد قرار الشراء.",
      },
      {
        id: "practice-26",
        title: "Manage a Sales Forecast",
        note: "أنشئ توقعات مبيعات شهرية باستخدام قيمة الصفقات واحتمالية الإغلاق وتاريخ الإغلاق المتوقع، ثم قارن التوقعات بالهدف البيعي.",
      },
      {
        id: "practice-27",
        title: "Analyze Pipeline Health",
        note: "حلل Pipeline افتراضيًا لاكتشاف الفرص المتوقفة والمراحل التي تفقد أكبر عدد من الصفقات ومصادر التأخير، واقترح إجراءات لتحسينه.",
      },
      {
        id: "practice-28",
        title: "Develop an Existing Customer Account",
        note: "أنشئ Account Plan لعميل حالي يشمل وضع الحساب الحالي ورضا العميل والفرص الجديدة والمخاطر وخطة زيادة الإيرادات.",
      },
      {
        id: "practice-29",
        title: "Identify Upselling and Cross-Selling Opportunities",
        note: "حلل استخدام عميل حالي للمنتج، وحدد خدمة إضافية أو باقة أعلى يمكن أن تلبي احتياجًا حقيقيًا لديه، ثم جهز عرضًا مناسبًا.",
      },
      {
        id: "practice-30",
        title: "Recover an At-Risk Account",
        note: "تعامل مع عميل تظهر عليه مؤشرات عدم الرضا أو احتمالية عدم التجديد، وحدد أسباب المشكلة وخطة استعادة الثقة والإجراءات التصحيحية.",
      },
      {
        id: "practice-31",
        title: "Manage CRM and Sales Activities",
        note: "سجل أنشطة البيع والاجتماعات والملاحظات والفرص والمهام التالية داخل CRM، وتأكد من تحديث مراحل الصفقات وقيمتها ومواعيد الإغلاق.",
      },
      {
        id: "practice-32",
        title: "Prepare a Sales Performance Review",
        note: "أنشئ تقريرًا يقارن النتائج بالـQuota ويحلل الإيرادات ومعدل الفوز ومتوسط قيمة الصفقة وطول دورة البيع وأسباب خسارة الفرص، ثم اقترح تحسينات قابلة للقياس.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "High-Value Prospects Are Not Responding",
        note: "راجع مدى ملاءمة الحساب المستهدف والرسالة وتوقيت التواصل والقناة المستخدمة. خصص الرسائل حسب تحديات كل شركة، واستخدم أكثر من نقطة تواصل دون إزعاج العميل.",
      },
      {
        id: "troubleshooting-2",
        title: "Sales Pipeline Contains Unqualified Opportunities",
        note: "أعد تقييم الفرص باستخدام معايير تأهيل واضحة مثل الاحتياج والميزانية وصاحب القرار والجدول الزمني. لا تحتفظ بفرص غير مؤهلة في مراحل متقدمة لمجرد زيادة قيمة Pipeline.",
      },
      {
        id: "troubleshooting-3",
        title: "Decision Makers Are Difficult to Reach",
        note: "ارسم Stakeholder Map وحدد المؤثرين داخل الحساب، وابدأ من الأشخاص المتاحين لفهم عملية الشراء ثم اطلب الوصول لصاحب القرار من خلال قيمة تجارية واضحة.",
      },
      {
        id: "troubleshooting-4",
        title: "Customer Needs Are Not Clearly Defined",
        note: "أوقف تقديم الحلول مؤقتًا، وارجع إلى أسئلة Discovery لفهم المشكلة وتأثيرها والنتيجة المطلوبة ومعايير النجاح. وثّق الاحتياجات وتأكد من موافقة العميل على فهمك لها.",
      },
      {
        id: "troubleshooting-5",
        title: "Customer Is Interested but Has No Budget",
        note: "اكتشف ما إذا كانت المشكلة في غياب الميزانية أو توقيت تخصيصها أو عدم وضوح العائد. قدم Business Case مناسبًا، واستكشف خيارات التنفيذ المرحلي دون وعود أو خصومات غير معتمدة.",
      },
      {
        id: "troubleshooting-6",
        title: "Customer Says the Product Is Too Expensive",
        note: "اسأل عن أساس المقارنة، ثم اربط السعر بالقيمة والنتائج والتكلفة الإجمالية للبدائل. إذا كان الحل خارج الميزانية، ناقش نطاقًا أو باقة مختلفة بدلًا من خفض السعر دون مبرر.",
      },
      {
        id: "troubleshooting-7",
        title: "Competitor Offers a Lower Price",
        note: "حدد ما إذا كانت العروض متكافئة من حيث النطاق والجودة والدعم والشروط. وضح نقاط الاختلاف والقيمة الفعلية، ولا تدخل في حرب أسعار دون الرجوع إلى سياسة التسعير.",
      },
      {
        id: "troubleshooting-8",
        title: "Customer Keeps Comparing Features",
        note: "انقل النقاش من عدد الخصائص إلى نتائج الاستخدام. اربط كل قدرة في المنتج بحالة استخدام أو مشكلة محددة، ووضح أثرها على أهداف العميل.",
      },
      {
        id: "troubleshooting-9",
        title: "Sales Presentation Fails to Engage the Customer",
        note: "راجع مدى ارتباط العرض باحتياجات العميل، وقلل المعلومات العامة والتفاصيل غير الضرورية. استخدم أمثلة عملية وبيانات مناسبة واترك مساحة للأسئلة والنقاش.",
      },
      {
        id: "troubleshooting-10",
        title: "Product Demo Does Not Match Customer Requirements",
        note: "أعد ترتيب Demo وفق حالات الاستخدام التي كشفها Discovery. نسق مع الفريق الفني عند الحاجة، ولا تعرض خصائص غير مرتبطة بالمشكلة أو تعد العميل بإمكانيات غير مؤكدة.",
      },
      {
        id: "troubleshooting-11",
        title: "Customer Requests an Unavailable Feature",
        note: "افهم أهمية الميزة وتأثير غيابها على قرار الشراء، ثم تحقق من خارطة المنتج مع الفريق المسؤول. لا تقدم وعودًا بتاريخ تنفيذ أو تطوير دون موافقة رسمية.",
      },
      {
        id: "troubleshooting-12",
        title: "Multiple Stakeholders Have Conflicting Priorities",
        note: "حدد احتياجات كل طرف وتأثيره على القرار، وابحث عن أهداف مشتركة تربط الحل بأولويات المؤسسة. نظم اجتماعًا مشتركًا عند الحاجة لتوحيد التوقعات.",
      },
      {
        id: "troubleshooting-13",
        title: "Customer Is Not the Actual Decision Maker",
        note: "حدد دوره في عملية الشراء، واسأله عن آلية الموافقة والأطراف المشاركة. ساعده بمواد تجارية وفنية يمكنه مشاركتها مع صاحب القرار، واطلب اجتماعًا مع الأطراف المناسبة.",
      },
      {
        id: "troubleshooting-14",
        title: "Sales Opportunity Is Stuck in Discovery",
        note: "راجع المعلومات التي لم يتم حسمها، مثل حجم المشكلة والميزانية والجدول الزمني وصاحب القرار. اتفق مع العميل على خطوة تالية محددة وموعد واضح بدلًا من تكرار اجتماعات غير منتجة.",
      },
      {
        id: "troubleshooting-15",
        title: "Proposal Is Delayed",
        note: "حدد المعلومات أو الموافقات الناقصة، ونسق مع الفرق المالية والفنية والتشغيلية. اتفق داخليًا على موعد تسليم واقعي وأبلغ العميل بأي تغيير مبكرًا.",
      },
      {
        id: "troubleshooting-16",
        title: "Customer Requests an Excessive Discount",
        note: "افهم سبب طلب الخصم، وراجع هامش الربح وسياسة التسعير وصلاحيات الموافقة. تفاوض على مقابل تجاري مثل زيادة النطاق أو مدة التعاقد أو شروط الدفع بدلًا من تقديم تنازل مجاني.",
      },
      {
        id: "troubleshooting-17",
        title: "Negotiations Have Reached a Deadlock",
        note: "حدد نقطة الخلاف الأساسية وافصل بين الشروط الضرورية والتفضيلات. ابحث عن بدائل تحقق مصلحة الطرفين، وحدد ما يمكن التنازل عنه وما يحتاج إلى تصعيد للإدارة.",
      },
      {
        id: "troubleshooting-18",
        title: "Customer Keeps Delaying the Purchase Decision",
        note: "اكتشف سبب التأخير الحقيقي، مثل غياب الموافقات أو الأولويات أو عدم اقتناع أحد أصحاب المصلحة. أنشئ Mutual Action Plan وحدد خطوات وتواريخ واقعية لاتخاذ القرار.",
      },
      {
        id: "troubleshooting-19",
        title: "Sales Forecast Is Consistently Inaccurate",
        note: "راجع احتمالات الإغلاق وتواريخ الصفقات ومراحل Pipeline، وقارن التوقعات بالنتائج السابقة. استخدم أدلة فعلية مثل موافقة العميل ووجود ميزانية وخطة شراء بدلًا من التفاؤل الشخصي.",
      },
      {
        id: "troubleshooting-20",
        title: "Large Opportunities Are Consuming Too Much Time",
        note: "قيّم القيمة المتوقعة واحتمالية الإغلاق والجهد المطلوب، وحدد ما إذا كانت الفرصة تستحق الاستثمار. وزع الوقت بين الصفقات الاستراتيجية والفرص الأقرب للإغلاق.",
      },
      {
        id: "troubleshooting-21",
        title: "Sales Pipeline Has Too Many Stalled Deals",
        note: "حدد الصفقات التي لم يحدث فيها تقدم فعلي، وتواصل مع العملاء لمعرفة الحالة. حدّث مراحل الفرص أو أغلق غير النشط منها حتى تعكس التقارير الوضع الحقيقي.",
      },
      {
        id: "troubleshooting-22",
        title: "Sales Target Is Falling Behind",
        note: "حلل الفجوة بين الإيرادات الحالية والهدف، وحدد هل السبب قلة الفرص أو ضعف التحويل أو انخفاض قيمة الصفقات. ضع خطة أسبوعية لمعالجة السبب بدلًا من زيادة الاتصالات دون استراتيجية.",
      },
      {
        id: "troubleshooting-23",
        title: "Customer Is Dissatisfied After Signing the Contract",
        note: "استمع إلى المشكلة وحدد ما إذا كانت مرتبطة بالتوقعات أو نطاق العقد أو التنفيذ. نسق مع فريق Customer Success أو Operations، ووثق الالتزامات التي تم الاتفاق عليها.",
      },
      {
        id: "troubleshooting-24",
        title: "Customer Requests Terms Outside Company Policy",
        note: "راجع الطلب مع الفرق القانونية والمالية والإدارة المختصة، وحدد البدائل المسموح بها. لا تعتمد شروطًا أو التزامات تتجاوز صلاحياتك.",
      },
      {
        id: "troubleshooting-25",
        title: "Contract Approval Is Taking Too Long",
        note: "حدد المرحلة التي يتوقف عندها الاعتماد، وتابع مع المسؤول عن المراجعة. جهز المستندات والمعلومات المطلوبة مسبقًا، وحافظ على تواصل واضح مع العميل بشأن الجدول الزمني.",
      },
      {
        id: "troubleshooting-26",
        title: "Customer Stops Responding After Receiving a Proposal",
        note: "راجع ما إذا كان المقترح يعالج احتياج العميل بوضوح، ثم أرسل متابعة تضيف قيمة أو توضح نقطة تحتاج إلى قرار. استخدم قناة بديلة مناسبة، وحدد موعدًا لإغلاق الفرصة أو إعادة تصنيفها.",
      },
      {
        id: "troubleshooting-27",
        title: "Existing Customer Shows Signs of Churn",
        note: "افحص مؤشرات الاستخدام والرضا والشكاوى والتواصل، وحدد السبب وراء احتمالية المغادرة. نسق مع Customer Success لإعداد خطة احتفاظ تتضمن إجراءات قابلة للقياس.",
      },
      {
        id: "troubleshooting-28",
        title: "Upselling Attempts Are Damaging Customer Trust",
        note: "توقف عن تقديم عروض إضافية غير مرتبطة باحتياجات العميل. راجع أهدافه واستخدامه الحالي، واقترح التوسع فقط عندما توجد قيمة واضحة ومبرر تجاري.",
      },
      {
        id: "troubleshooting-29",
        title: "CRM Data Is Incomplete or Inconsistent",
        note: "راجع الحقول الأساسية وسجل الاجتماعات والأنشطة ومراحل الصفقات، وأزل التكرارات وفق إجراءات النظام. اتفق على قواعد موحدة لتسجيل البيانات وتحديثها.",
      },
      {
        id: "troubleshooting-30",
        title: "Sales and Internal Teams Disagree on Deal Commitments",
        note: "ارجع إلى المراسلات والمقترحات والعقد لتحديد ما تم الاتفاق عليه فعليًا. اجمع الفرق المعنية لتوضيح المسؤوليات والقدرات والجدول الزمني، ثم وثق الالتزامات المعتمدة.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Sales Executive
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Sales Targets and Priorities",
          url: "https://www.salesforce.com/resources/articles/sales-goals/",
          note: "يبدأ اليوم بمراجعة الهدف البيعي والصفقات المفتوحة والمهام المستحقة، وتحديد أولويات التواصل والاجتماعات والمتابعات.",
        },
        {
          id: "junior-day-2",
          title: "Research Target Accounts",
          url: "https://www.linkedin.com/sales/",
          note: "يبحث عن شركات وعملاء محتملين، ويجمع معلومات عن أنشطتهم واحتياجاتهم المحتملة وحجم أعمالهم والأشخاص المناسبين للتواصل.",
        },
        {
          id: "junior-day-3",
          title: "Qualify New Sales Opportunities",
          url: "https://www.salesforce.com/resources/articles/sales-qualification/",
          note: "يراجع العملاء المحتملين الجدد، ويتحقق من مدى توافق احتياجاتهم وميزانيتهم وتوقيت الشراء مع الحلول التي تقدمها الشركة.",
        },
        {
          id: "junior-day-4",
          title: "Execute Sales Outreach",
          url: "https://blog.hubspot.com/sales/sales-prospecting",
          note: "ينفذ اتصالات ومراسلات مخصصة للعملاء المستهدفين، ويسجل نتائج التواصل ويحدد مواعيد الاجتماعات والمهام التالية.",
        },
        {
          id: "junior-day-5",
          title: "Conduct Initial Customer Meetings",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يشارك في اجتماعات أولية لفهم احتياجات العملاء وتحدياتهم، ويجمع المعلومات الأساسية التي تساعد على تقييم الفرصة.",
        },
        {
          id: "junior-day-6",
          title: "Prepare Product Presentations",
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "يجهز عروضًا تقديمية توضح الحلول المناسبة، ويراجع المعلومات والأسعار والمواد التسويقية قبل عرضها على العملاء.",
        },
        {
          id: "junior-day-7",
          title: "Deliver Product Demonstrations",
          url: "https://www.salesforce.com/resources/articles/product-demo/",
          note: "ينفذ عروضًا توضيحية للعملاء وفق حالات الاستخدام المطلوبة، ويجمع الأسئلة والاعتراضات التي تحتاج إلى متابعة.",
        },
        {
          id: "junior-day-8",
          title: "Prepare Sales Proposals",
          url: "https://www.pipedrive.com/en/blog/sales-proposal",
          note: "يساعد في إعداد عروض الأسعار والمقترحات التجارية، ويتأكد من دقة نطاق الحل والتكلفة والشروط بالتنسيق مع الفرق الداخلية.",
        },
        {
          id: "junior-day-9",
          title: "Follow Up on Open Opportunities",
          url: "https://blog.hubspot.com/sales/sales-follow-up-email",
          note: "يتابع العملاء الذين استلموا عروضًا أو حضروا اجتماعات، ويطلب تحديثًا حول القرار ويحدد الخطوة التالية لكل فرصة.",
        },
        {
          id: "junior-day-10",
          title: "Support Negotiation Activities",
          url: "https://www.pon.harvard.edu/",
          note: "يساعد في تجهيز بيانات المقارنة والأسعار والبدائل التجارية، ويشارك في متابعة الملاحظات والاعتراضات بالتنسيق مع المسؤول عن الصفقة.",
        },
        {
          id: "junior-day-11",
          title: "Update CRM and Sales Records",
          url: "https://knowledge.hubspot.com/records",
          note: "يسجل الاجتماعات والمكالمات والرسائل والفرص الجديدة، ويحدث مراحل الصفقات وقيمتها والموعد المتوقع للإغلاق.",
        },
        {
          id: "junior-day-12",
          title: "Coordinate with Internal Departments",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتواصل مع فرق التسويق والمنتج والعمليات والمالية للحصول على المعلومات أو الموافقات المطلوبة لخدمة العملاء وتجهيز الصفقات.",
        },
        {
          id: "junior-day-13",
          title: "Review Sales Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يراجع عدد الفرص والاجتماعات والعروض والمتابعات والصفقات المغلقة، ويقارن تقدمه بالهدف المطلوب ويحدد نقاط التحسين.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Daily Sales Report",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "ينهي اليوم بتقرير يوضح الأنشطة والنتائج والفرص الجديدة والصفقات المتوقفة والتحديات والمهام المخطط لها في اليوم التالي.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Strategic Sales Pipeline",
          url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
          note: "يبدأ بمراجعة الصفقات ذات القيمة المرتفعة والحسابات الاستراتيجية، ويتحقق من تقدم كل فرصة والمخاطر واحتمالية الإغلاق.",
        },
        {
          id: "senior-day-2",
          title: "Prioritize High-Value Opportunities",
          url: "https://www.salesforce.com/resources/articles/sales-qualification/",
          note: "يقيم الفرص بناءً على الإيرادات المحتملة والملاءمة الاستراتيجية والجهد المطلوب ودورة البيع، ويحدد أين يركز وقته وجهده.",
        },
        {
          id: "senior-day-3",
          title: "Develop Strategic Account Plans",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يضع خططًا للحسابات المهمة تشمل أصحاب المصلحة وأهداف العميل وفرص التوسع والمنافسين والمخاطر وخطوات تنمية العلاقة.",
        },
        {
          id: "senior-day-4",
          title: "Lead Executive Discovery Meetings",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يدير اجتماعات مع كبار المسؤولين لفهم التحديات التجارية والأهداف المؤسسية ومعايير الشراء وتأثير الحل على نتائج الشركة.",
        },
        {
          id: "senior-day-5",
          title: "Shape Complex Sales Solutions",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يعمل مع فرق المنتج والحلول الفنية والعمليات لتصميم عرض يناسب متطلبات العملاء المعقدة، مع التأكد من قابلية التنفيذ.",
        },
        {
          id: "senior-day-6",
          title: "Present Business Cases to Decision Makers",
          url: "https://www.corporatefinanceinstitute.com/resources/management/business-case/",
          note: "يعرض القيمة التجارية والعائد المتوقع وتكلفة عدم اتخاذ القرار، ويجيب عن أسئلة أصحاب القرار المتعلقة بالاستثمار والمخاطر.",
        },
        {
          id: "senior-day-7",
          title: "Manage Complex Commercial Negotiations",
          url: "https://www.pon.harvard.edu/",
          note: "يقود التفاوض حول الأسعار والخصومات وشروط التعاقد ونطاق الحل، بالتنسيق مع الإدارة والمالية والقانونية ضمن الصلاحيات المعتمدة.",
        },
        {
          id: "senior-day-8",
          title: "Resolve Critical Deal Objections",
          url: "https://blog.hubspot.com/sales/sales-objections",
          note: "يتعامل مع الاعتراضات التي تهدد إغلاق الصفقات، ويحدد أسبابها الحقيقية ويضع استجابات مبنية على القيمة والأدلة والبدائل التجارية.",
        },
        {
          id: "senior-day-9",
          title: "Coordinate Cross-Functional Deal Teams",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "ينسق مع الفرق الفنية والتشغيلية والمالية والقانونية لتوحيد المعلومات والالتزامات وتسريع المراحل المطلوبة لإتمام الصفقة.",
        },
        {
          id: "senior-day-10",
          title: "Manage Sales Forecast and Revenue Commitments",
          url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
          note: "يراجع توقعات الإيرادات وتواريخ الإغلاق واحتمالات الفوز، ويحدث تقديراته بناءً على تقدم موثق في كل صفقة.",
        },
        {
          id: "senior-day-11",
          title: "Review Commercial Proposals and Contracts",
          url: "https://www.pandadoc.com/blog/sales-proposal/",
          note: "يراجع المقترحات والعروض التجارية ذات التأثير الكبير، ويتأكد من توافق الأسعار والنطاق والشروط مع استراتيجية الشركة وسياساتها.",
        },
        {
          id: "senior-day-12",
          title: "Develop Existing Strategic Accounts",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يجتمع مع عملاء حاليين لمراجعة نتائج التعاون واحتياجاتهم الجديدة، ويحدد فرص التوسع وزيادة قيمة الحساب على المدى الطويل.",
        },
        {
          id: "senior-day-13",
          title: "Address At-Risk Deals and Accounts",
          url: "https://www.gainsight.com/essential-guide/customer-health-scores/",
          note: "يتدخل في الصفقات المهددة بالخسارة أو الحسابات المعرضة للمغادرة، ويحلل أسباب المشكلة ويقود خطة استعادة الفرصة أو العلاقة.",
        },
        {
          id: "senior-day-14",
          title: "Analyze Sales Performance and Deal Quality",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يراجع مؤشرات الأداء مثل Win Rate وAverage Deal Size وSales Cycle وRevenue Attainment، ويحدد أسباب الانحرافات والفرص غير الصحية.",
        },
        {
          id: "senior-day-15",
          title: "Coordinate with Sales Leadership",
          url: "https://www.salesforce.com/resources/articles/sales-management/",
          note: "يعرض حالة الصفقات والإيرادات المتوقعة والتحديات التجارية على الإدارة، ويطلب القرارات أو الموارد اللازمة لإتمام الفرص المهمة.",
        },
        {
          id: "senior-day-16",
          title: "Support Junior Sales Executives",
          url: "https://www.salesforce.com/resources/articles/sales-coaching/",
          note: "يشارك الخبرة في تأهيل العملاء والعروض والتفاوض وإدارة الصفقات، ويراجع بعض الاجتماعات أو المقترحات لتطوير جودة التنفيذ.",
        },
        {
          id: "senior-day-17",
          title: "Finalize and Handover Closed Deals",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتأكد من اكتمال الموافقات والعقد والبيانات التجارية، ثم ينسق تسليم العميل إلى Customer Success أو Operations مع توضيح الالتزامات المتفق عليها.",
        },
        {
          id: "senior-day-18",
          title: "Identify Sales Growth Opportunities",
          url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
          note: "يراجع اتجاهات السوق والمنافسين وأداء الحسابات، ويقترح فرصًا جديدة لزيادة الإيرادات وتحسين أساليب البيع وجودة الصفقات.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Sales Research & Prospecting",
          description:
            "استخدام AI لاكتشاف العملاء المحتملين، وفهم الشركات المستهدفة، وتحديد الأشخاص المناسبين للتواصل، وتحضير معلومات تساعد على بدء محادثات بيعية أكثر تخصيصًا.",
          days: [
            {
              id: "sales-executive-research-1",
              title: "Ideal Customer Profile Research",
              url: "https://chatgpt.com/",
              note: "استخدمي AI لتحليل أفضل العملاء الحاليين واستخراج الصفات المشتركة بينهم من حيث القطاع وحجم الشركة والمشكلات والاحتياجات. حوّلي النتائج إلى Ideal Customer Profile (ICP) واضح يساعدك في تحديد الشركات المناسبة للاستهداف.",
            },
            {
              id: "sales-executive-research-2",
              title: "Target Account Research",
              url: "https://www.linkedin.com/sales/",
              note: "استخدمي LinkedIn Sales Navigator لجمع معلومات عن الشركات المستهدفة وصناع القرار. استعيني بـ AI لتنظيم المعلومات في Account Brief يتضمن نشاط الشركة واحتياجاتها المحتملة وأصحاب المصلحة وأسباب التواصل.",
            },
            {
              id: "sales-executive-research-3",
              title: "Buyer Persona & Decision Maker Research",
              url: "https://chatgpt.com/",
              note: "حللي الأدوار المختلفة داخل الشركة المستهدفة مثل CEO وMarketing Manager وIT Manager وProcurement. حددي أهداف كل شخص والمشكلات التي يهتم بها ومعايير اتخاذ القرار، مع اعتبار النتائج فرضيات تحتاج إلى التحقق أثناء التواصل.",
            },
            {
              id: "sales-executive-research-4",
              title: "Competitor & Market Research",
              url: "https://www.perplexity.ai/",
              note: "استخدمي AI لجمع معلومات عن المنافسين والحلول البديلة واتجاهات السوق. أنشئي Competitive Comparison يوضح نقاط الاختلاف والقيمة التي يمكن إبرازها أثناء البيع، مع التحقق من المعلومات من المصادر الرسمية.",
            },
            {
              id: "sales-executive-research-5",
              title: "Buying Signals & Opportunity Identification",
              url: "https://www.linkedin.com/sales/",
              note: "ابحثي عن مؤشرات قد تدل على وجود احتياج شرائي مثل التوسع أو التوظيف أو إطلاق منتجات جديدة أو تغيير الأنظمة. استخدمي AI لتجميع هذه الإشارات واقتراح أسباب مناسبة للتواصل، دون اعتبارها دليلًا مؤكدًا على نية الشراء.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Sales Analysis & Decision Making",
          description:
            "تحليل العملاء والفرص والاعتراضات والصفقات باستخدام AI، لاتخاذ قرارات أفضل بشأن التأهيل والأولويات والتفاوض واحتمالية الإغلاق.",
          days: [
            {
              id: "sales-executive-analysis-1",
              title: "Lead Qualification Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-qualification/",
              note: "استخدمي AI لتحليل بيانات العميل وفق إطار BANT أو MEDDIC حسب نظام الشركة. قيّمي Budget وAuthority وNeed وTimeline، وحددي المعلومات الناقصة والأسئلة التي يجب طرحها قبل تصنيف الفرصة.",
            },
            {
              id: "sales-executive-analysis-2",
              title: "Customer Needs & Pain Point Analysis",
              url: "https://chatgpt.com/",
              note: "حللي ملاحظات المكالمات والاجتماعات لاستخراج Customer Pain Points وBusiness Goals وBuying Motivations. اطلبي من AI الربط بين المشكلة التي يذكرها العميل والقيمة التي يمكن أن يقدمها الحل.",
            },
            {
              id: "sales-executive-analysis-3",
              title: "Sales Opportunity Prioritization",
              url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
              note: "استخدمي AI لمقارنة الفرص المفتوحة حسب قيمة الصفقة ومدى ملاءمة العميل ومرحلة البيع والتفاعل والموعد المتوقع للإغلاق. أنشئي Priority List يومية، مع عدم الاعتماد على درجة AI وحدها.",
            },
            {
              id: "sales-executive-analysis-4",
              title: "Sales Objection Analysis",
              url: "https://blog.hubspot.com/sales/sales-objections",
              note: "حللي اعتراضات العملاء مثل السعر أو التوقيت أو المنافس أو عدم وجود ميزانية. صنفي الاعتراض إلى Price Objection أو Trust Objection أو Product Fit أو Timing، وحددي الأسئلة التي تكشف السبب الحقيقي.",
            },
            {
              id: "sales-executive-analysis-5",
              title: "Deal Risk & Closing Probability Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
              note: "استخدمي AI لمراجعة تاريخ التفاعل والـ Stakeholders والاعتراضات والخطوات المتبقية. حددي Deal Risks والعوامل التي قد تؤخر الإغلاق، وميزي بين البيانات الفعلية والتوقعات.",
            },
            {
              id: "sales-executive-analysis-6",
              title: "Sales Performance & Conversion Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "حللي نتائج أنشطتك البيعية من حيث Leads وMeetings وQualified Opportunities وProposals وWin Rate وRevenue. استخدمي AI لتفسير التغيرات واكتشاف نقاط الضعف في Sales Funnel.",
            },
            {
              id: "sales-executive-analysis-7",
              title: "Negotiation Scenario Analysis",
              url: "https://www.pon.harvard.edu/",
              note: "استخدمي AI لمحاكاة سيناريوهات التفاوض حول السعر والخصومات وشروط الدفع ونطاق الخدمة. قارني بين البدائل التجارية وتأثير كل منها على قيمة الصفقة والربحية، والتزمي بحدود الصلاحيات المعتمدة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Sales Content & Communication",
          description:
            "إنتاج رسائل التواصل والعروض التجارية والمقترحات والمتابعات والمواد التي يحتاجها Sales Executive خلال دورة البيع.",
          days: [
            {
              id: "sales-executive-production-1",
              title: "Personalized Cold Email Writing",
              url: "https://chatgpt.com/",
              note: "استخدمي AI لكتابة رسائل Cold Outreach مخصصة لكل شركة وشخص. اجعلي الرسالة مرتبطة بمشكلة أو فرصة تخص العميل، مع Value Proposition واضح وCall to Action بسيط، وتجنبي الرسائل العامة.",
            },
            {
              id: "sales-executive-production-2",
              title: "LinkedIn Outreach & Connection Messages",
              url: "https://www.linkedin.com/sales/",
              note: "استخدمي AI لإعداد Connection Requests ورسائل LinkedIn تناسب منصب الشخص ونشاط الشركة. جهزي نسخًا مختلفة حسب نوع العميل ومرحلة التواصل، مع الحفاظ على أسلوب شخصي وطبيعي.",
            },
            {
              id: "sales-executive-production-3",
              title: "Sales Call Scripts & Discovery Questions",
              url: "https://chatgpt.com/",
              note: "أنشئي Call Script يتضمن Opening وDiscovery Questions وQualification Questions وValue Proposition وNext Steps. خصصي الأسئلة حسب نوع العميل، ولا تحولي المكالمة إلى قراءة نص محفوظ.",
            },
            {
              id: "sales-executive-production-4",
              title: "Personalized Sales Presentations",
              url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
              note: "استخدمي AI لتحويل معلومات العميل واحتياجاته إلى عرض تقديمي مخصص. رتبي المحتوى حول المشكلة والحل والقيمة التجارية ودليل النجاح والخطوات التالية، بدلًا من عرض جميع خصائص المنتج.",
            },
            {
              id: "sales-executive-production-5",
              title: "Sales Proposal & Quotation Drafting",
              url: "https://www.pipedrive.com/en/blog/sales-proposal",
              note: "استخدمي AI لإعداد مسودة Sales Proposal تشمل Customer Needs وProposed Solution وScope وPricing وDeliverables وTimeline وTerms. راجعي الأسعار والشروط والنطاق مع الأنظمة والموافقات الداخلية قبل الإرسال.",
            },
            {
              id: "sales-executive-production-6",
              title: "Follow-Up Email & Sales Sequences",
              url: "https://blog.hubspot.com/sales/sales-follow-up-email",
              note: "أنشئي رسائل متابعة مختلفة بعد أول تواصل والاجتماع وإرسال العرض والتفاوض. اجعلي كل Follow-up يقدم معلومة أو قيمة جديدة، ويحدد خطوة تالية واضحة بدل تكرار سؤال العميل عن قراره.",
            },
            {
              id: "sales-executive-production-7",
              title: "Objection Handling Response Library",
              url: "https://blog.hubspot.com/sales/sales-objections",
              note: "استخدمي AI لإنشاء مكتبة ردود على الاعتراضات الشائعة، مع تقسيمها حسب Price وTiming وTrust وCompetitor وProduct Fit. جهزي أكثر من طريقة للرد، واختاري ما يناسب سياق المحادثة.",
            },
            {
              id: "sales-executive-production-8",
              title: "Executive Business Case & ROI Summary",
              url: "https://www.corporatefinanceinstitute.com/resources/management/business-case/",
              note: "استخدمي AI لتنظيم بيانات العميل وإعداد Business Case يوضح المشكلة والتكلفة الحالية والقيمة المتوقعة والعائد المحتمل. يجب أن تكون الحسابات مبنية على أرقام وافتراضات واضحة ومراجعة.",
            },
          ],
        },

        automation: {
          title: "AI Workflow Automation for Sales Executives",
          description:
            "أتمتة مهام Prospecting وFollow-up وCRM Reporting وSales Operations لتقليل الأعمال اليدوية وزيادة الوقت المتاح للتواصل مع العملاء وإغلاق الصفقات.",
          days: [
            {
              id: "sales-executive-automation-1",
              title: "Lead Capture & CRM Enrichment",
              url: "https://n8n.io/",
              note: "أنشئي Workflow يستقبل بيانات العملاء من النماذج أو مصادر Leads المصرح بها، وينظمها ويكشف البيانات الناقصة والتكرارات، ثم يجهز سجلًا للـ CRM. يجب مراجعة البيانات قبل اعتمادها.",
            },
            {
              id: "sales-executive-automation-2",
              title: "Automated Lead Qualification Workflow",
              url: "https://n8n.io/",
              note: "اربطي نموذج استقبال العميل بالـ AI لتحليل البيانات وفق معايير التأهيل المعتمدة. صنفي النتائج إلى Qualified وNeeds More Information وNot a Fit، مع توضيح أسباب التصنيف وإحالة الحالات غير الواضحة للمراجعة.",
            },
            {
              id: "sales-executive-automation-3",
              title: "Personalized Outreach Workflow",
              url: "https://n8n.io/",
              note: "أنشئي Workflow يقرأ بيانات العميل وملف الشركة، ثم يجهز مسودة رسالة مخصصة. اتركي خطوة الإرسال بموافقة Sales Executive، وراعي سياسات الخصوصية ومكافحة الرسائل غير المرغوب فيها.",
            },
            {
              id: "sales-executive-automation-4",
              title: "Meeting Notes & CRM Activity Logging",
              url: "https://fireflies.ai/",
              note: "استخدمي أدوات تلخيص الاجتماعات لاستخراج Customer Needs وObjections وCommitments وAction Items. بعد مراجعة الملخص، جهزي تحديث CRM تلقائيًا مع ربط كل مهمة بالمسؤول والموعد.",
            },
            {
              id: "sales-executive-automation-5",
              title: "Automated Follow-Up Reminders",
              url: "https://knowledge.hubspot.com/tasks/use-tasks",
              note: "أنشئي Workflow يتابع مواعيد المتابعة لكل فرصة، ويرسل تذكيرات عند تأخر الرد أو اقتراب موعد اتخاذ القرار. يمكنه اقتراح رسالة متابعة حسب آخر تفاعل، مع مراجعتها قبل الإرسال.",
            },
            {
              id: "sales-executive-automation-6",
              title: "Proposal Generation Workflow",
              url: "https://n8n.io/",
              note: "اربطي بيانات العميل والمنتج والأسعار المعتمدة بقالب Proposal. يجهز Workflow المستند الأولي ويملأ الحقول المناسبة، بينما تظل مراجعة السعر والنطاق والشروط والموافقة النهائية بشرية.",
            },
            {
              id: "sales-executive-automation-7",
              title: "Sales Pipeline & Daily Reporting",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اربطي بيانات CRM بلوحة متابعة تعرض الفرص والصفقات والأنشطة والإيرادات المتوقعة. استخدمي AI لتلخيص التغيرات اليومية والصفقات المتوقفة والمهام التي تحتاج إلى تدخل.",
            },
            {
              id: "sales-executive-automation-8",
              title: "Closed-Won Deal Handover Automation",
              url: "https://n8n.io/",
              note: "عند انتقال الصفقة إلى Closed Won، جهزي Workflow يجمع بيانات العميل والعقد والنطاق والالتزامات التجارية والوعود المقدمة، ثم ينشئ Handover Package لفريق Customer Success أو Operations للمراجعة.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building for Sales Executives",
          description:
            "بناء تطبيقات وأدوات داخلية تساعد Sales Executive على إدارة العملاء والفرص والرسائل والعروض والتفاوض ومتابعة الأداء.",
          days: [
            {
              id: "sales-executive-app-1",
              title: "Sales Prospecting Research App",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا لإدارة Target Accounts، يعرض بيانات الشركة والقطاع والـ Decision Makers ومعلومات البحث وروابط المصادر. أضيفي إمكانية تصنيف الحسابات حسب ICP Fit وأولوية التواصل.",
            },
            {
              id: "sales-executive-app-2",
              title: "Lead Qualification Calculator",
              url: "https://bolt.new/",
              note: "ابني أداة تدخل فيها بيانات العميل وفق BANT أو MEDDIC، وتعرض نتيجة التأهيل والمعلومات الناقصة والأسئلة التالية. اجعلي طريقة التقييم قابلة للتعديل حسب سياسة الشركة.",
            },
            {
              id: "sales-executive-app-3",
              title: "Sales Outreach Generator",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا يستقبل بيانات الشركة والشخص والمنتج والهدف من التواصل، ويولد مسودات Cold Emails وLinkedIn Messages وCall Scripts. أضيفي إمكانية تعديل النبرة ومراجعة الرسالة قبل استخدامها.",
            },
            {
              id: "sales-executive-app-4",
              title: "Sales Pipeline Management Dashboard",
              url: "https://retool.com/",
              note: "ابني Dashboard يعرض كل Opportunity وStage وDeal Value وExpected Close Date وNext Action وProbability. أضيفي فلاتر حسب الأولوية والمرحلة والموعد المتوقع للإغلاق.",
            },
            {
              id: "sales-executive-app-5",
              title: "Sales Proposal Builder",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا لإنشاء Proposal من قوالب معتمدة، بحيث يختار Sales Executive العميل والمنتجات والأسعار والنطاق والخدمات، ويولد مستندًا جاهزًا للمراجعة قبل الإرسال.",
            },
            {
              id: "sales-executive-app-6",
              title: "Deal & Negotiation Assistant",
              url: "https://bolt.new/",
              note: "ابني أداة لتسجيل اعتراضات العميل واحتياجاته وشروط التفاوض والبدائل المتاحة. تعرض سيناريوهات مقترحة وتأثير الخصومات على قيمة الصفقة، مع الالتزام بحدود الأسعار والصلاحيات.",
            },
            {
              id: "sales-executive-app-7",
              title: "Sales Performance Tracker",
              url: "https://retool.com/",
              note: "ابني أداة لمتابعة Monthly Target وRevenue Attainment وWin Rate وAverage Deal Size وSales Cycle وActivity Metrics. اعرضي الفعلي مقابل المستهدف، وحددي المؤشرات التي تحتاج إلى تحسين.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Sales Executive Assistant",
          description:
            "مساعد ذكي يساند Sales Executive طوال دورة البيع، من البحث عن العميل وتأهيله إلى تجهيز العروض والمتابعة وتحليل الصفقات وتحديث السجلات.",
          days: [
            {
              id: "sales-executive-agent-single-1",
              title: "Daily Sales Planning Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يحلل قائمة الفرص المفتوحة والمهام والمواعيد، ويجهز Daily Action Plan يرتب العملاء حسب الأولوية ويحدد الاجتماعات والمتابعات والصفقات التي تحتاج إلى تدخل.",
            },
            {
              id: "sales-executive-agent-single-2",
              title: "Lead Qualification Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يحلل معلومات العميل ويقارنها بمعايير ICP وBANT أو MEDDIC، ويحدد مدى ملاءمة الفرصة والأسئلة الناقصة قبل الانتقال إلى مرحلة البيع التالية.",
            },
            {
              id: "sales-executive-agent-single-3",
              title: "Customer Conversation Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يساعد في التحضير للاجتماعات، ويقترح Discovery Questions، ويلخص ملاحظات المكالمات، ويستخرج الاعتراضات والالتزامات والخطوات التالية.",
            },
            {
              id: "sales-executive-agent-single-4",
              title: "Sales Communication Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يكتب مسودات رسائل التواصل والمتابعة والرد على العملاء حسب سياق الصفقة وسجل المحادثة. يحافظ على نبرة الشركة ويطلب مراجعة المستخدم قبل إرسال الرسائل.",
            },
            {
              id: "sales-executive-agent-single-5",
              title: "Deal Strategy Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يراجع حالة الصفقة والاعتراضات وأصحاب القرار والموعد المتوقع للإغلاق، ويقترح الخطوة التالية والبدائل المناسبة، مع توضيح المخاطر والافتراضات.",
            },
            {
              id: "sales-executive-agent-single-6",
              title: "Sales Performance Coach",
              url: "https://platform.openai.com/docs/",
              note: "يحلل نتائج الأنشطة البيعية ومؤشرات الأداء، ويحدد نقاط التحسين في Prospecting وQualification وMeetings وFollow-ups وClosing، ويقترح تمارين عملية لتطوير مهارات البيع.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Sales Execution System",
          description:
            "فريق من AI Agents متخصصين يتعاونون على تنفيذ ومتابعة الأنشطة البيعية. يبدأ من البحث عن العميل، ثم التأهيل والتواصل والاجتماعات والعروض والتفاوض، وينتهي بتسليم الصفقة ومتابعة الأداء.",
          agents: {
            prospectingAgent: {
              title: "Prospecting & Lead Research Agent",
              description:
                "يبحث عن الشركات والعملاء المحتملين، ويجمع معلومات الحسابات والأشخاص المناسبين للتواصل.",
              days: [
                {
                  id: "sales-executive-agent-prospecting-1",
                  title: "Discover & Research Target Accounts",
                  url: "https://www.linkedin.com/sales/",
                  note: "يجمع بيانات الشركات المستهدفة وقطاعاتها وأحجامها والأدوار المناسبة للتواصل، ويجهز Target Account List مع روابط المصادر ومعلومات البحث.",
                },
              ],
            },

            icpAgent: {
              title: "ICP & Lead Qualification Agent",
              description:
                "يقيم مدى ملاءمة العملاء المحتملين ويحدد أولويات التأهيل بناءً على معايير الشركة.",
              days: [
                {
                  id: "sales-executive-agent-icp-1",
                  title: "Score & Qualify New Leads",
                  url: "https://www.salesforce.com/resources/articles/sales-qualification/",
                  note: "يقارن بيانات العملاء بمعايير ICP ويحلل Budget وAuthority وNeed وTimeline. يوضح سبب التصنيف والمعلومات الناقصة، ويحيل الحالات غير الواضحة للمراجعة.",
                },
              ],
            },

            buyerIntelligenceAgent: {
              title: "Buyer Intelligence Agent",
              description:
                "يحلل الأشخاص المشاركين في قرار الشراء واحتياجاتهم وأهدافهم ومعايير التقييم.",
              days: [
                {
                  id: "sales-executive-agent-buyer-1",
                  title: "Map Buying Committee & Stakeholders",
                  url: "https://www.linkedin.com/sales/",
                  note: "ينظم أصحاب المصلحة داخل الحساب إلى Decision Maker وChampion وInfluencer وEnd User وProcurement، ويحدد المعلومات التي تحتاج إلى تأكيد أثناء التواصل.",
                },
              ],
            },

            outreachAgent: {
              title: "Sales Outreach Agent",
              description:
                "يجهز رسائل التواصل الأولى والمتابعات المخصصة لكل عميل وقناة.",
              days: [
                {
                  id: "sales-executive-agent-outreach-1",
                  title: "Generate Personalized Outreach Sequences",
                  url: "https://platform.openai.com/docs/",
                  note: "يجهز تسلسلًا من رسائل Email وLinkedIn ومقترحات للمكالمات، مع تخصيص كل رسالة حسب الشركة والشخص وسبب التواصل. يترك الإرسال بموافقة Sales Executive.",
                },
              ],
            },

            discoveryAgent: {
              title: "Sales Discovery Agent",
              description:
                "يساعد في فهم احتياجات العملاء وتحليل محادثات البيع واستخراج فرص تقديم القيمة.",
              days: [
                {
                  id: "sales-executive-agent-discovery-1",
                  title: "Analyze Customer Discovery Meetings",
                  url: "https://platform.openai.com/docs/",
                  note: "يحلل ملاحظات الاجتماع ويستخرج Pain Points وBusiness Goals وBuying Criteria وBudget Signals وObjections وNext Steps. يوضح المعلومات المؤكدة والأسئلة التي لم تتم الإجابة عنها.",
                },
              ],
            },

            proposalAgent: {
              title: "Sales Proposal Agent",
              description:
                "يجهز مسودات العروض التجارية والمقترحات المخصصة بناءً على احتياجات العميل والبيانات المعتمدة.",
              days: [
                {
                  id: "sales-executive-agent-proposal-1",
                  title: "Generate Customized Sales Proposals",
                  url: "https://www.pipedrive.com/en/blog/sales-proposal",
                  note: "يجمع بيانات العميل والحل والنطاق والأسعار المعتمدة ويحولها إلى مسودة Proposal منظمة. يتحقق من اكتمال المعلومات ويحدد البنود التي تحتاج إلى موافقة داخلية.",
                },
              ],
            },

            followUpAgent: {
              title: "Sales Follow-Up Agent",
              description:
                "يتابع التفاعلات والمواعيد والخطوات التالية لكل فرصة ويجهز رسائل المتابعة المناسبة.",
              days: [
                {
                  id: "sales-executive-agent-followup-1",
                  title: "Manage Follow-Up Activities",
                  url: "https://blog.hubspot.com/sales/sales-follow-up-email",
                  note: "يراجع آخر تفاعل مع العميل والعرض المرسل والموعد المتفق عليه، ويحدد فرص المتابعة المتأخرة ويجهز رسالة مناسبة للسياق.",
                },
              ],
            },

            objectionAgent: {
              title: "Objection Handling Agent",
              description:
                "يحلل اعتراضات العملاء ويقترح أساليب للرد والتعامل مع العقبات التي تعطل الصفقة.",
              days: [
                {
                  id: "sales-executive-agent-objection-1",
                  title: "Analyze & Resolve Sales Objections",
                  url: "https://blog.hubspot.com/sales/sales-objections",
                  note: "يصنف الاعتراضات ويبحث عن السبب المحتمل وراءها، ثم يقترح أسئلة استكشافية وردودًا مبنية على قيمة الحل وأدلته والبدائل المتاحة.",
                },
              ],
            },

            negotiationAgent: {
              title: "Sales Negotiation Agent",
              description:
                "يساعد في التحضير للتفاوض وتحليل البدائل التجارية وتأثير الخصومات والشروط على الصفقة.",
              days: [
                {
                  id: "sales-executive-agent-negotiation-1",
                  title: "Prepare Negotiation Strategies",
                  url: "https://www.pon.harvard.edu/",
                  note: "يجهز Negotiation Brief يتضمن أهداف التفاوض واحتياجات العميل والبدائل والاعتراضات المتوقعة وحدود التنازل المعتمدة. لا يوافق على خصم أو يغير شرطًا تجاريًا بنفسه.",
                },
              ],
            },

            crmAgent: {
              title: "CRM & Sales Operations Agent",
              description:
                "ينظم بيانات العملاء والأنشطة والفرص ويجهز تحديثات CRM والتقارير البيعية.",
              days: [
                {
                  id: "sales-executive-agent-crm-1",
                  title: "Maintain Accurate CRM Records",
                  url: "https://knowledge.hubspot.com/records",
                  note: "يحول ملخصات الاجتماعات والمكالمات إلى CRM Activity Updates، ويكشف الحقول الناقصة والتكرارات والفرص التي لا تحتوي على Next Step واضح.",
                },
              ],
            },

            forecastingAgent: {
              title: "Deal Forecasting Agent",
              description:
                "يراجع تقدم الصفقات ويحلل مخاطر التأخير واحتمالات الإغلاق بناءً على بيانات CRM.",
              days: [
                {
                  id: "sales-executive-agent-forecast-1",
                  title: "Analyze Deal Progress & Forecast Risks",
                  url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
                  note: "يراجع Deal Stage وStakeholder Engagement وRecent Activities وClose Date وOpen Risks، ويجهز تقييمًا للأسباب التي تدعم أو تضعف توقع الإغلاق.",
                },
              ],
            },

            accountGrowthAgent: {
              title: "Account Growth Agent",
              description:
                "يبحث عن فرص زيادة قيمة العملاء الحاليين من خلال Upselling وCross-selling وتوسيع الحسابات.",
              days: [
                {
                  id: "sales-executive-agent-growth-1",
                  title: "Identify Upsell & Cross-Sell Opportunities",
                  url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
                  note: "يراجع المنتجات والخدمات التي يستخدمها العميل واحتياجاته الجديدة ومؤشرات التوسع، ويقترح فرصًا محتملة لزيادة قيمة الحساب بالتنسيق مع Customer Success.",
                },
              ],
            },

            handoverAgent: {
              title: "Closed-Won Handover Agent",
              description:
                "يجهز المعلومات التجارية والتشغيلية اللازمة لتسليم العميل بعد إغلاق الصفقة.",
              days: [
                {
                  id: "sales-executive-agent-handover-1",
                  title: "Prepare Customer Handover Package",
                  url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
                  note: "يجمع العقد والنطاق والأسعار والوعود والاحتياجات والاتفاقات ومواعيد التسليم، وينشئ Handover Summary لفريق Customer Success أو Operations.",
                },
              ],
            },

            orchestrationAgent: {
              title: "Sales Workflow Orchestrator",
              description:
                "ينسق عمل الوكلاء المتخصصين ويتابع انتقال الفرصة بين مراحل البيع المختلفة.",
              days: [
                {
                  id: "sales-executive-agent-orchestrator-1",
                  title: "Coordinate End-to-End Sales Execution",
                  url: "https://docs.n8n.io/",
                  note: "يتابع مراحل الفرصة من Research إلى Qualification ثم Outreach وDiscovery وProposal وNegotiation وClosing. يجمع مخرجات الوكلاء ويكشف المهام الناقصة ويطلب موافقة Sales Executive قبل إرسال رسائل أو عروض أو إجراء تغييرات مؤثرة في CRM.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Sales Executive
     * ----------------------------------------------------- */

    skills: [
      "Sales Strategy Execution",
      "Strategic Selling",
      "B2B Sales",
      "B2C Sales",
      "Enterprise Sales",
      "Corporate Sales",
      "Inside Sales",
      "Field Sales",
      "Direct Sales",
      "Consultative Selling",
      "Solution Selling",
      "Value-Based Selling",
      "Relationship Selling",
      "Account Management",
      "Key Account Management",
      "Strategic Account Planning",
      "Account Growth",
      "Territory Management",
      "Market Segmentation",
      "Ideal Customer Profile Development",
      "Target Account Identification",
      "Market Research",
      "Competitor Analysis",
      "Lead Generation",
      "Lead Qualification",
      "Prospecting",
      "Sales Outreach",
      "Cold Calling",
      "Cold Emailing",
      "Executive-Level Communication",
      "Stakeholder Mapping",
      "Decision-Maker Engagement",
      "Customer Needs Analysis",
      "Discovery Meetings",
      "SPIN Selling",
      "MEDDIC",
      "BANT Qualification",
      "Sales Presentations",
      "Executive Presentations",
      "Product Demonstrations",
      "Value Proposition Development",
      "Business Case Development",
      "ROI Presentation",
      "Proposal Development",
      "Commercial Quotation Preparation",
      "Pricing Strategy Understanding",
      "Contract Negotiation",
      "Commercial Negotiation",
      "Objection Handling",
      "Competitive Positioning",
      "Persuasion",
      "Influencing Skills",
      "Deal Strategy",
      "Complex Deal Management",
      "Pipeline Management",
      "Sales Funnel Management",
      "Sales Forecasting",
      "Revenue Target Management",
      "Quota Attainment",
      "Sales Performance Analysis",
      "Conversion Rate Analysis",
      "Win Rate Analysis",
      "Average Deal Size Analysis",
      "Sales Cycle Management",
      "Revenue Growth",
      "Upselling",
      "Cross-Selling",
      "Customer Retention",
      "Customer Relationship Management",
      "Customer Satisfaction",
      "Customer Complaint Resolution",
      "Follow-up Management",
      "Sales Reporting",
      "CRM Data Management",
      "Sales Process Optimization",
      "Cross-Functional Collaboration",
      "Sales and Marketing Alignment",
      "Coordination with Operations",
      "Coordination with Finance",
      "Business Communication",
      "Commercial Awareness",
      "Business Acumen",
      "Problem Solving",
      "Critical Thinking",
      "Decision Making",
      "Time Management",
      "Task Prioritization",
      "Resilience",
      "Goal Orientation",
      "Adaptability",
      "Professional Networking",
      "Presentation Skills",
      "Microsoft Excel",
      "Power BI",
      "Salesforce",
      "HubSpot CRM",
      "Microsoft Dynamics 365",
      "Pipedrive",
      "Zoho CRM",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Gong",
      "Clari",
      "Outreach",
      "Salesloft",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Sales Executive باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / المبيعات التنفيذية",
      level: "المستوى المهني",
      title: "Sales Executive",
      arabicTitle: "تنفيذي مبيعات",
      intro:
        "مسؤول عن تنفيذ أنشطة المبيعات وتحويل الفرص التجارية إلى إيرادات فعلية، من خلال استهداف العملاء وإدارة الحسابات وتقديم الحلول والتفاوض وإغلاق الصفقات وتحقيق أهداف الإيرادات والنمو.",
      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "يعمل Sales Executive على إدارة دورة البيع بصورة متكاملة، بداية من البحث عن الحسابات والعملاء المستهدفين وتأهيل الفرص، مرورًا باكتشاف احتياجات العملاء وعرض الحلول وإعداد المقترحات التجارية والتفاوض، وصولًا إلى إغلاق الصفقات وتحقيق أهداف الإيرادات. كما يتابع أداء Sales Pipeline والتوقعات البيعية، ويطوّر علاقاته مع العملاء الحاليين، ويبحث عن فرص Upselling وCross-selling. قد يعمل في B2B أو B2C أو Enterprise Sales حسب طبيعة الشركة، وقد تشمل مسؤولياته إدارة حسابات مهمة أو صفقات ذات قيمة مرتفعة.",
      focus: "محاور العمل الأساسية",
      focusItems: [
        "تنفيذ استراتيجية المبيعات وتحقيق أهداف الإيرادات والـSales Quota.",
        "البحث عن الحسابات المستهدفة وتأهيل الفرص التجارية ذات القيمة.",
        "إدارة دورة البيع من أول تواصل حتى التفاوض وإغلاق الصفقة.",
        "فهم احتياجات العملاء وتقديم حلول تجارية مرتبطة بأهدافهم.",
        "إعداد العروض والمقترحات التجارية وتقديم Business Cases.",
        "التفاوض على الأسعار والشروط التجارية وإدارة الصفقات المعقدة.",
        "إدارة العلاقات مع العملاء وصناع القرار وأصحاب المصلحة.",
        "متابعة Sales Pipeline والتوقعات وتحليل الأداء وتطوير الحسابات.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "يركز Sales Executive على تنفيذ عمليات البيع وتحقيق الإيرادات وإدارة الفرص والحسابات التجارية، وقد يتولى صفقات أكثر تعقيدًا أو حسابات أكبر من بعض أدوار البيع الأساسية. يختلف عن Sales Representative الذي يركز غالبًا على التفاعل البيعي المباشر وتنفيذ مهام البيع اليومية، وعن Sales Manager الذي يتحمل مسؤولية قيادة الفريق وتوزيع الأهداف ومتابعة الأداء العام. أما Account Executive في بعض الشركات، خصوصًا شركات التقنية وSaaS، فقد يكون مسمى قريبًا جدًا من Sales Executive، ويختلف الاستخدام حسب هيكل الشركة والسوق.",
      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "قنوات ومجتمعات لتطوير مهارات البيع الاستراتيجي وإدارة الحسابات والتفاوض وإغلاق الصفقات.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل Sales Executive",
      dayIntro:
        "تتوزع المهام اليومية بين إدارة الفرص والحسابات، والاجتماعات والعروض التجارية، والتفاوض والمتابعة وتحليل الأداء، مع اختلاف الأولويات حسب دورة البيع وقيمة الصفقات.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام يومية مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يعرض الملف المهارات والمصادر والأدوات والتطبيقات العملية المرتبطة بدور تنفيذي المبيعات.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم تنظيم بيانات التخصص داخل مكتبة الأدوار.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Sales Executive",
      level: "Professional Level",
      title: "Sales Executive",
      arabicTitle: "Sales Executive",
      intro:
        "Responsible for executing sales activities and converting business opportunities into revenue through customer targeting, account management, solution presentations, negotiations, deal closing, and revenue growth.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Overview",
      roleSummaryText:
        "A Sales Executive manages the sales cycle from identifying target accounts and qualifying opportunities to discovering customer needs, presenting solutions, preparing commercial proposals, negotiating terms, and closing deals. The role also involves monitoring the sales pipeline and forecasts, developing existing customer relationships, and identifying upselling and cross-selling opportunities. Sales Executives may work in B2B, B2C, or enterprise sales environments, and may handle strategic accounts or high-value opportunities depending on the organization.",
      focus: "Core Areas of Work",
      focusItems: [
        "Executing sales strategies and achieving revenue targets and quotas.",
        "Identifying target accounts and qualifying valuable business opportunities.",
        "Managing the sales cycle from initial outreach through negotiation and closing.",
        "Understanding customer needs and presenting solutions aligned with business goals.",
        "Preparing commercial proposals and presenting business cases.",
        "Negotiating pricing and commercial terms and managing complex deals.",
        "Managing relationships with customers, decision-makers, and stakeholders.",
        "Monitoring sales pipelines, forecasts, performance, and account growth.",
      ],
      organize: "Role Responsibilities",
      organizeText:
        "A Sales Executive focuses on executing sales activities, generating revenue, and managing opportunities and commercial accounts. The role may involve more complex deals or larger accounts than some entry-level sales positions. It differs from a Sales Representative, who typically focuses on direct customer interactions and day-to-day selling activities, and from a Sales Manager, who leads the team, assigns targets, and oversees overall performance. In some organizations, particularly technology and SaaS companies, the title Account Executive is closely related to Sales Executive, with usage varying by company structure and market.",
      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Channels and communities for developing strategic selling, account management, negotiation, and deal-closing skills.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day as a Sales Executive",
      dayIntro:
        "Daily responsibilities combine opportunity and account management, customer meetings, commercial presentations, negotiations, follow-ups, and performance analysis. Priorities vary depending on the sales cycle and deal value.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the Junior level yet.",
      noDaysSenior: "No daily tasks have been added for the Senior level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile covers the skills, sources, tools, and practical activities associated with the Sales Executive role.",
      tabList: "Role Profile Sections",
      savingNote: "Role data is organized within the Role Library.",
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
      "[Sales Executive] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-sales-executive",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Sales Executive] Failed to register profile.");
    return;
  }

  console.info("[Sales Executive] Profile registered successfully.");
})();
