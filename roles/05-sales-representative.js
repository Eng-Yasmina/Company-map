(() => {
  "use strict";

  /* =========================================================
   * 1. Sales Representative DATA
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
          title: "Sales Insights Lab",
          url: "https://www.youtube.com/@SalesInsightsLab",
          note: "محتوى عن مهارات البيع، اكتشاف احتياجات العملاء، التعامل مع الاعتراضات، وتحسين أداء فرق المبيعات.",
        },
        {
          id: "youtube-2",
          title: "HubSpot",
          url: "https://www.youtube.com/@HubSpot",
          note: "شروحات عن Sales Process وLead Management وCustomer Relationship Management وأساليب التواصل مع العملاء.",
        },
        {
          id: "youtube-3",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "محتوى عن إدارة علاقات العملاء، تنظيم فرص البيع، وتحسين عمليات المبيعات.",
        },
        {
          id: "youtube-4",
          title: "Victor Antonio",
          url: "https://www.youtube.com/@VictorAntonio",
          note: "تدريب عملي على تقنيات البيع، التفاوض، التعامل مع الاعتراضات، وإغلاق الصفقات.",
        },
        {
          id: "youtube-5",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "محتوى مفيد عن محادثات البيع الاستشارية، عرض القيمة، التسعير، والتفاوض مع العملاء.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/HubSpot/",
          note: "محتوى عن المبيعات والتسويق وتجربة العملاء وإدارة العلاقات.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "متابعة مستجدات أدوات المبيعات وإدارة العملاء واتجاهات فرق Sales.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "نصائح مختصرة عن التواصل مع العملاء والمبيعات وبناء العلاقات.",
        },
        {
          id: "instagram-2",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "أفكار ومحتوى عن CRM وتجربة العميل وإدارة عمليات البيع.",
        },
        {
          id: "instagram-3",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "محتوى عن مهارات المحادثة التجارية وتقديم القيمة والتفاوض.",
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
          note: "محتوى سريع عن إدارة العملاء واتجاهات المبيعات والتقنيات المستخدمة فيها.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "Sales Hacker",
          url: "https://www.saleshacker.com/",
          note: "مجتمع ومحتوى متخصص في استراتيجيات البيع وتطوير مهارات Sales Professionals.",
        },
        {
          id: "community-2",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع مهني للعاملين في المبيعات والإيرادات لمشاركة الخبرات ومناقشة التحديات.",
        },
        {
          id: "community-3",
          title: "Modern Sales Pros",
          url: "https://modernsaleshq.com/",
          note: "مجتمع مهني لمناقشة عمليات البيع وإدارة فرق المبيعات وتطوير الأداء.",
        },
        {
          id: "community-4",
          title: "Reddit Sales",
          url: "https://www.reddit.com/r/sales/",
          note: "نقاشات وتجارب عملية حول البيع المباشر والاعتراضات والأهداف ومواقف العملاء.",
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
        note: "تعلم منهجية البيع الاستشاري، فهم احتياجات العميل، تحديد فرص البيع، وتقديم حلول مناسبة بدلًا من التركيز على عرض المنتج فقط.",
      },
      {
        id: "knowledge-2",
        title: "Salesforce Trailhead – Sales",
        url: "https://trailhead.salesforce.com/",
        note: "مسارات تعليمية عن أساسيات المبيعات وإدارة العملاء والفرص البيعية واستخدام CRM في تنظيم دورة البيع.",
      },
      {
        id: "knowledge-3",
        title: "LinkedIn Learning – Sales Training",
        url: "https://www.linkedin.com/learning/topics/sales",
        note: "دورات عن مهارات البيع، التواصل المهني، التفاوض، بناء العلاقات، وإدارة حسابات العملاء.",
      },
      {
        id: "knowledge-4",
        title: "Coursera – Sales Courses",
        url: "https://www.coursera.org/courses?query=sales",
        note: "دورات أكاديمية ومهنية في Sales Strategy وSales Management وNegotiation وCustomer Relationship Management.",
      },
      {
        id: "knowledge-5",
        title: "Sandler Training",
        url: "https://sandler.com/",
        note: "منهجيات تدريب على البيع الاستشاري، تأهيل العملاء، اكتشاف الاحتياجات، وإدارة محادثات البيع.",
      },
      {
        id: "knowledge-6",
        title: "RAIN Group – Sales Training",
        url: "https://www.rainsalestraining.com/",
        note: "مراجع وتدريبات عن البيع القائم على القيمة، التواصل مع أصحاب القرار، وإدارة المحادثات التجارية.",
      },
      {
        id: "knowledge-7",
        title: "Salesforce – State of Sales",
        url: "https://www.salesforce.com/resources/research-reports/state-of-sales/",
        note: "تقارير وأبحاث عن اتجاهات المبيعات وأداء فرق البيع وتحديات استخدام التكنولوجيا والبيانات في Sales.",
      },
      {
        id: "knowledge-8",
        title: "Gong – Sales Research and Resources",
        url: "https://www.gong.io/resources/",
        note: "محتوى عن تحليل محادثات البيع، اكتشاف إشارات الشراء، تحسين المكالمات، والتعامل مع اعتراضات العملاء.",
      },
      {
        id: "knowledge-9",
        title: "Pipedrive – Sales Resources",
        url: "https://www.pipedrive.com/en/blog",
        note: "مقالات عملية عن Sales Pipeline وLead Qualification وFollow-ups وإدارة الفرص وإغلاق الصفقات.",
      },
      {
        id: "knowledge-10",
        title: "The Sales Evangelist",
        url: "https://thesalesevangelist.com/",
        note: "محتوى تدريبي عن تطوير مهارات مندوب المبيعات، بناء الثقة، التواصل مع العملاء، وتحقيق الأهداف البيعية.",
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
          title: "Lead Generation",
          year: null,
          url: "",
          note: "البحث عن عملاء محتملين من خلال الإحالات والمعارض والاتصالات المباشرة والشبكات المهنية، وتجميع بياناتهم تمهيدًا للتواصل معهم.",
        },
        {
          id: "before-2",
          title: "Prospecting",
          year: null,
          url: "",
          note: "تحديد العملاء والشركات المناسبة للمنتج أو الخدمة، ودراسة احتياجاتهم المحتملة قبل بدء التواصل البيعي.",
        },
        {
          id: "before-3",
          title: "Lead Qualification",
          year: null,
          url: "",
          note: "تقييم مدى جدية العميل واحتياجه وميزانيته وتوقيت الشراء وصلاحيته كفرصة بيع، باستخدام أسئلة تأهيل مثل BANT.",
        },
        {
          id: "before-4",
          title: "Cold Calling",
          year: null,
          url: "",
          note: "الاتصال بعملاء لم يسبق لهم التعامل مع الشركة، وتقديم المنتج أو الخدمة بشكل مختصر ومحاولة الحصول على فرصة اجتماع أو مناقشة.",
        },
        {
          id: "before-5",
          title: "Cold Email & Direct Outreach",
          year: null,
          url: "",
          note: "إرسال رسائل مخصصة للعملاء المحتملين توضح سبب التواصل والقيمة التي تقدمها الشركة والخطوة التالية المطلوبة.",
        },
        {
          id: "before-6",
          title: "Sales Pitch",
          year: null,
          url: "",
          note: "تقديم المنتج أو الخدمة بطريقة تربط المميزات باحتياجات العميل والمشكلة التي يريد حلها، مع توضيح القيمة والفوائد.",
        },
        {
          id: "before-7",
          title: "Discovery Questions",
          year: null,
          url: "",
          note: "طرح أسئلة لفهم احتياجات العميل وأهدافه والتحديات التي يواجهها والميزانية والجهات المشاركة في قرار الشراء.",
        },
        {
          id: "before-8",
          title: "Product Demonstration",
          year: null,
          url: "",
          note: "شرح المنتج أو الخدمة عمليًا للعميل، وعرض الخصائص المرتبطة باحتياجاته والإجابة عن أسئلته.",
        },
        {
          id: "before-9",
          title: "Objection Handling",
          year: null,
          url: "",
          note: "التعامل مع اعتراضات العملاء المتعلقة بالسعر أو المنافسين أو التوقيت أو الثقة، من خلال فهم الاعتراض وتقديم رد مناسب.",
        },
        {
          id: "before-10",
          title: "Follow-up Management",
          year: null,
          url: "",
          note: "متابعة العملاء بعد المكالمات والاجتماعات والعروض، وتسجيل آخر تواصل والاتفاقات والخطوة القادمة وتوقيت المتابعة.",
        },
        {
          id: "before-11",
          title: "Sales Pipeline Management",
          year: null,
          url: "",
          note: "تنظيم العملاء والفرص حسب مراحل البيع مثل New Lead وQualified وMeeting وProposal وNegotiation وClosed Won أو Closed Lost.",
        },
        {
          id: "before-12",
          title: "Quotation & Proposal Preparation",
          year: null,
          url: "",
          note: "إعداد عروض الأسعار والمقترحات التجارية التي توضح المنتج أو الخدمة والكميات والأسعار وشروط الدفع والتسليم.",
        },
        {
          id: "before-13",
          title: "Sales Negotiation",
          year: null,
          url: "",
          note: "مناقشة السعر والخصومات وشروط الدفع والتسليم مع العميل، مع الالتزام بسياسات الشركة وحدود الصلاحيات.",
        },
        {
          id: "before-14",
          title: "Deal Closing",
          year: null,
          url: "",
          note: "تأكيد موافقة العميل على العرض والشروط، والحصول على أمر الشراء أو توقيع العقد أو إتمام الطلب وفق إجراءات الشركة.",
        },
        {
          id: "before-15",
          title: "CRM Data Management",
          year: null,
          url: "",
          note: "تحديث بيانات العملاء والصفقات والمكالمات والاجتماعات والاعتراضات والمهام القادمة، لضمان دقة سجلات المبيعات.",
        },
        {
          id: "before-16",
          title: "Customer Relationship Management",
          year: null,
          url: "",
          note: "بناء علاقة مهنية مع العملاء من خلال التواصل المنتظم وفهم احتياجاتهم ومتابعة رضاهم والاهتمام بفرص الشراء المتكرر.",
        },
        {
          id: "before-17",
          title: "Cross-selling & Upselling",
          year: null,
          url: "",
          note: "اقتراح منتجات أو خدمات إضافية أو باقات أعلى للعملاء الحاليين عندما تتناسب مع احتياجاتهم وتضيف قيمة حقيقية.",
        },
        {
          id: "before-18",
          title: "Sales Target Management",
          year: null,
          url: "",
          note: "متابعة الهدف الشهري أو الأسبوعي وتقسيمه إلى عدد مكالمات واجتماعات وعروض وصفقات مطلوب تحقيقها.",
        },
        {
          id: "before-19",
          title: "Lead Conversion Rate",
          year: null,
          url: "",
          note: "قياس نسبة العملاء المحتملين الذين تحولوا إلى عملاء فعليين: (عدد العملاء الجدد ÷ عدد العملاء المحتملين) × 100.",
        },
        {
          id: "before-20",
          title: "Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الصفقات الرابحة من إجمالي الصفقات المغلقة: (عدد الصفقات الرابحة ÷ إجمالي الصفقات الرابحة والخاسرة) × 100.",
        },
        {
          id: "before-21",
          title: "Average Deal Size",
          year: null,
          url: "",
          note: "حساب متوسط قيمة الصفقات: إجمالي قيمة الصفقات المغلقة ÷ عدد الصفقات المغلقة خلال الفترة.",
        },
        {
          id: "before-22",
          title: "Quota Attainment",
          year: null,
          url: "",
          note: "قياس نسبة تحقيق الهدف البيعي: (قيمة المبيعات المحققة ÷ قيمة الهدف البيعي) × 100.",
        },
        {
          id: "before-23",
          title: "Sales Activity Metrics",
          year: null,
          url: "",
          note: "متابعة عدد المكالمات والرسائل والاجتماعات والعروض والمتابعات اليومية، وربط حجم النشاط بالفرص والنتائج الفعلية.",
        },
        {
          id: "before-24",
          title: "Sales Cycle Length",
          year: null,
          url: "",
          note: "قياس متوسط الوقت من بداية الفرصة البيعية حتى إغلاق الصفقة، لتحديد أسباب التأخير وتحسين سرعة البيع.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "إعداد قوائم العملاء وتقارير المبيعات وتتبع الأهداف ومعدلات التحويل وتحليل النتائج باستخدام المعادلات وPivot Tables.",
        },
        {
          id: "tool-2",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة الحسابات والعملاء المحتملين والفرص البيعية والأنشطة والتوقعات ومتابعة أداء المبيعات.",
        },
        {
          id: "tool-3",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال المستندات والعقود التجارية وتسهيل التوقيع الإلكتروني ومتابعة حالة المستندات.",
        },
        {
          id: "tool-4",
          title: "Zoho CRM",
          year: 2005,
          url: "https://www.zoho.com/crm/",
          note: "إدارة بيانات العملاء والاتصالات والمهام والصفقات وأتمتة بعض خطوات المتابعة البيعية.",
        },
        {
          id: "tool-5",
          title: "Google Workspace",
          year: 2006,
          url: "https://workspace.google.com/",
          note: "استخدام Gmail للتواصل، وGoogle Sheets لتتبع العملاء والأهداف، وDocs وSlides لإعداد عروض البيع. بدأت المنظومة باسم Google Apps عام 2006.",
        },
        {
          id: "tool-6",
          title: "Pipedrive",
          year: 2010,
          url: "https://www.pipedrive.com/",
          note: "إدارة Sales Pipeline بصريًا، متابعة الصفقات، تنظيم المهام، وتحديد الخطوة التالية مع كل عميل.",
        },
        {
          id: "tool-7",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "إجراء اجتماعات ومكالمات البيع عن بُعد، تقديم عروض المنتجات، ومناقشة احتياجات العملاء.",
        },
        {
          id: "tool-8",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنسيق مواعيد الاجتماعات والمكالمات مع العملاء وتقليل الرسائل المتبادلة لتحديد الوقت المناسب.",
        },
        {
          id: "tool-9",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن العملاء المحتملين وصناع القرار، تحديد الحسابات المستهدفة، ومتابعة التغييرات والإشارات المهنية.",
        },
        {
          id: "tool-10",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "تسجيل بيانات العملاء، متابعة Leads، تنظيم مراحل البيع، جدولة المتابعات، وتوثيق تفاعلات العملاء.",
        },
        {
          id: "tool-11",
          title: "Apollo.io",
          year: 2015,
          url: "https://www.apollo.io/",
          note: "البحث عن شركات وجهات اتصال محتملة، بناء قوائم العملاء، وتنظيم أنشطة التواصل البيعي الخارجي.",
        },
        {
          id: "tool-12",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل نتائج المبيعات وبناء Dashboards لمتابعة الإيرادات والأهداف ومعدلات التحويل وأداء المنتجات.",
        },
        {
          id: "tool-13",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة علاقات العملاء والفرص البيعية والحسابات والتوقعات، مع ربط أنشطة البيع ببيانات الأعمال. سنة 2016 تخص ظهور علامة Dynamics 365، وليس بداية Dynamics CRM.",
        },
        {
          id: "tool-14",
          title: "Loom",
          year: 2016,
          url: "https://www.loom.com/",
          note: "تسجيل عروض قصيرة وشروحات مخصصة للعملاء وإرسالها لمتابعة الفرص البيعية بطريقة غير متزامنة.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل مكالمات واجتماعات البيع باستخدام الذكاء الاصطناعي لاستخراج مؤشرات عن المحادثات والاعتراضات وفرص تحسين الأداء، ومساعدة المندوب على فهم نقاط القوة والجوانب التي تحتاج إلى تطوير.",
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
        note: "أنشئ وصفًا للعميل المثالي يتضمن القطاع أو الفئة المستهدفة واحتياجاتها وميزانيتها ومشكلاتها ومعايير اتخاذ قرار الشراء.",
      },
      {
        id: "practice-2",
        title: "Create a Prospect List",
        note: "كوّن قائمة تضم 30 عميلًا محتملًا، واجمع بيانات التواصل والشركة والمسمى الوظيفي وسبب اعتبار كل شخص فرصة مناسبة.",
      },
      {
        id: "practice-3",
        title: "Lead Qualification",
        note: "قيّم مجموعة من العملاء المحتملين باستخدام معايير مثل الاحتياج والميزانية والسلطة الشرائية والتوقيت، وحدد العملاء الأكثر جاهزية للتواصل البيعي.",
      },
      {
        id: "practice-4",
        title: "Research a Target Account",
        note: "ادرس شركة مستهدفة قبل التواصل معها، وحدد نشاطها وتحدياتها المحتملة وأصحاب القرار والمنتج أو الخدمة التي قد تناسبها.",
      },
      {
        id: "practice-5",
        title: "Write a Sales Outreach Email",
        note: "اكتب رسالة مبيعات قصيرة مخصصة لعميل محتمل، تبدأ بسبب واضح للتواصل وتعرض قيمة مناسبة وتنتهي بطلب خطوة تالية محددة.",
      },
      {
        id: "practice-6",
        title: "Prepare a Cold Calling Script",
        note: "اكتب سيناريو مكالمة باردة يتضمن التعريف بالنفس وسبب الاتصال وسؤالًا لاكتشاف الاحتياج وتقديم قيمة مختصرة وطلب موعد مناسب.",
      },
      {
        id: "practice-7",
        title: "Practice the Sales Opening",
        note: "تدرّب على بداية محادثة مبيعات طبيعية ومهنية، وابدأ ببناء علاقة مع العميل دون استخدام أسلوب ضاغط أو تقديم عرض طويل مبكرًا.",
      },
      {
        id: "practice-8",
        title: "Conduct a Discovery Call",
        note: "نفّذ محاكاة لمكالمة اكتشاف احتياجات العميل، واستخدم أسئلة مفتوحة لفهم المشكلة والأهداف والقيود ومعايير اختيار الحل.",
      },
      {
        id: "practice-9",
        title: "Apply SPIN Selling Questions",
        note: "استخدم أسئلة Situation وProblem وImplication وNeed-Payoff لفهم الوضع الحالي للعميل وربط المشكلة بالقيمة التي يمكن تقديمها.",
      },
      {
        id: "practice-10",
        title: "Deliver a Product Pitch",
        note: "قدّم عرضًا مختصرًا لمنتج أو خدمة، واربط كل ميزة بفائدة عملية تهم العميل بدلًا من سرد الخصائص التقنية فقط.",
      },
      {
        id: "practice-11",
        title: "Create a Value Proposition",
        note: "اكتب Value Proposition توضح المشكلة التي يحلها المنتج والنتيجة التي يحصل عليها العميل وما الذي يميّز الحل عن البدائل.",
      },
      {
        id: "practice-12",
        title: "Run a Product Demonstration",
        note: "جهّز Demo لمنتج أو خدمة، واختر السيناريوهات التي تعكس احتياجات العميل الفعلية، ثم وضّح كيف تساعده الوظائف الأساسية على تحقيق هدفه.",
      },
      {
        id: "practice-13",
        title: "Handle Price Objections",
        note: "تدرّب على التعامل مع اعتراضات مثل السعر مرتفع، ووضّح القيمة والعائد المتوقع والاختلاف بين السعر والتكلفة الإجمالية دون تقديم خصم فوري.",
      },
      {
        id: "practice-14",
        title: "Handle Competitor Objections",
        note: "نفّذ محاكاة لعميل يفضّل منافسًا، واسأله عن معايير المقارنة ثم وضّح نقاط التميز الحقيقية للحل الذي تبيعه.",
      },
      {
        id: "practice-15",
        title: "Handle a Not Interested Response",
        note: "تدرّب على الرد باحترام عندما يقول العميل إنه غير مهتم، وحاول فهم السبب دون إلحاح، وحدد إن كان هناك توقيت أو احتياج آخر مناسب للمتابعة.",
      },
      {
        id: "practice-16",
        title: "Respond to Product Questions",
        note: "جهّز إجابات دقيقة للأسئلة الشائعة حول الاستخدام والسعر والضمان والتوافر والتكاملات وشروط الخدمة، وتدرّب على الاعتراف بما لا تعرفه والتحقق منه.",
      },
      {
        id: "practice-17",
        title: "Prepare a Sales Proposal",
        note: "أنشئ عرضًا تجاريًا يتضمن فهم احتياج العميل والحل المقترح والنطاق والسعر والجدول الزمني والشروط والخطوة التالية.",
      },
      {
        id: "practice-18",
        title: "Present Pricing Options",
        note: "صمّم عرضًا يتضمن أكثر من باقة أو خيار تسعير، واشرح الفروق في القيمة والمزايا بما يساعد العميل على اختيار الأنسب لاحتياجاته.",
      },
      {
        id: "practice-19",
        title: "Negotiate a Sales Deal",
        note: "نفّذ محاكاة تفاوض على السعر أو شروط التعاقد، وحدد حدود الصلاحيات والبدائل الممكنة وما يمكن تقديمه مقابل كل تنازل.",
      },
      {
        id: "practice-20",
        title: "Practice Closing Techniques",
        note: "تدرّب على اكتشاف إشارات الشراء واستخدام أسئلة إغلاق مناسبة، مثل تأكيد الباقة أو تحديد موعد بدء الخدمة أو استكمال إجراءات الطلب.",
      },
      {
        id: "practice-21",
        title: "Build a Follow-up Sequence",
        note: "أنشئ تسلسل متابعة لعميل لم يتخذ قرارًا بعد، يتضمن توقيت الرسائل وهدف كل متابعة ومحتوى يضيف قيمة بدلًا من تكرار سؤال هل قررت؟",
      },
      {
        id: "practice-22",
        title: "Manage a Sales Pipeline",
        note: "أدخل مجموعة من الفرص البيعية في CRM، وحدد مرحلة كل فرصة وقيمتها واحتمالية إغلاقها والموعد المتوقع والخطوة التالية.",
      },
      {
        id: "practice-23",
        title: "Update CRM Records",
        note: "سجّل بيانات العميل والمكالمات والاجتماعات والاعتراضات والاتفاقات في CRM بعد كل تفاعل، مع الحفاظ على دقة المعلومات وسهولة الرجوع إليها.",
      },
      {
        id: "practice-24",
        title: "Prioritize Daily Sales Activities",
        note: "رتّب قائمة العملاء والمهام حسب قيمة الفرصة ودرجة جاهزية العميل وموعد المتابعة واحتمالية إتمام البيع.",
      },
      {
        id: "practice-25",
        title: "Manage a Retail Sales Interaction",
        note: "نفّذ محاكاة لبيع مباشر داخل متجر، بدءًا من الترحيب بالعميل وفهم احتياجه ومقارنة الخيارات وحتى إتمام الشراء.",
      },
      {
        id: "practice-26",
        title: "Recommend Complementary Products",
        note: "تدرّب على Cross-selling وUpselling من خلال اقتراح منتجات أو خدمات مكملة أو باقة أعلى عندما تضيف قيمة حقيقية لاحتياج العميل.",
      },
      {
        id: "practice-27",
        title: "Recover an At-Risk Deal",
        note: "تعامل مع صفقة توقفت بسبب تأخر الرد أو تغير الأولويات، وحدد سبب التعطّل وتواصل مع العميل بخطة عملية لإعادة تحريك الفرصة.",
      },
      {
        id: "practice-28",
        title: "Reactivate Dormant Customers",
        note: "أنشئ حملة تواصل مع عملاء سابقين أو غير نشطين، وحدد سبب انقطاع التعامل وقدّم سببًا مناسبًا لإعادة فتح المحادثة.",
      },
      {
        id: "practice-29",
        title: "Prepare a Daily Sales Report",
        note: "أنشئ تقريرًا يوميًا يتضمن المكالمات والرسائل والاجتماعات والعملاء المؤهلين والعروض المرسلة والصفقات المغلقة والفرص المتعثرة.",
      },
      {
        id: "practice-30",
        title: "Analyze Sales Conversion Rates",
        note: "احسب معدلات التحويل بين مراحل البيع، وحدد المرحلة التي تفقد أكبر عدد من العملاء، واقترح تجربة عملية لتحسينها.",
      },
      {
        id: "practice-31",
        title: "Meet a Monthly Sales Target",
        note: "قسّم هدف المبيعات الشهري إلى أهداف أسبوعية ويومية، وقدّر عدد العملاء والمكالمات والاجتماعات والصفقات المطلوبة لتحقيقه.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Sales Simulation",
        note: "نفّذ دورة بيع كاملة تبدأ بالبحث عن العميل وتأهيله والتواصل معه واكتشاف احتياجه وتقديم الحل والتعامل مع الاعتراضات والتفاوض والإغلاق وتحديث CRM.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Low Response Rate from Prospects",
        note: "إذا لم يستجب العملاء للرسائل أو المكالمات، راجع جودة قائمة العملاء ومدى ملاءمتهم للعرض، وقيّم توقيت التواصل وصياغة الرسالة ووضوح القيمة المقترحة. اختبر أكثر من أسلوب تواصل بدلًا من تكرار الرسالة نفسها.",
      },
      {
        id: "troubleshooting-2",
        title: "High Number of Unqualified Leads",
        note: "عندما يمتلئ Pipeline بعملاء غير مناسبين، راجع معايير Lead Qualification ومصدر العملاء، وأضف أسئلة مبكرة عن الاحتياج والميزانية والسلطة الشرائية والتوقيت قبل استثمار وقت طويل في البيع.",
      },
      {
        id: "troubleshooting-3",
        title: "Prospects Do Not Understand the Product",
        note: "إذا لم يفهم العميل المنتج، ابتعد عن المصطلحات التقنية والشرح المطوّل، وابدأ بالمشكلة التي يحلها ثم اعرض مثالًا عمليًا مرتبطًا بسياق العميل وتحقق من استيعابه.",
      },
      {
        id: "troubleshooting-4",
        title: "Customers Say the Price Is Too High",
        note: "افهم أولًا هل الاعتراض بسبب الميزانية أم ضعف القيمة المدركة أم مقارنة بمنافس. وضّح النتائج والمزايا والتكلفة الإجمالية، وقدّم بدائل مناسبة ضمن سياسة التسعير دون وعود أو خصومات غير معتمدة.",
      },
      {
        id: "troubleshooting-5",
        title: "Prospect Keeps Comparing Competitors",
        note: "اطلب من العميل تحديد معايير المقارنة، ثم اعرض الفروق الموثوقة في الجودة أو الخدمة أو الدعم أو النتائج. تجنب التقليل من المنافس أو تقديم ادعاءات لا يمكن إثباتها.",
      },
      {
        id: "troubleshooting-6",
        title: "Customer Is Not the Decision Maker",
        note: "إذا كان الشخص الذي تتواصل معه لا يملك قرار الشراء، افهم دوره في عملية التقييم، واسأله عن أصحاب القرار وطريقة الموافقة، واطلب إشراك الأطراف المناسبة في الاجتماع التالي.",
      },
      {
        id: "troubleshooting-7",
        title: "Repeatedly Postponed Sales Meetings",
        note: "راجع مدى اهتمام العميل وأهمية المشكلة لديه، وأرسل أجندة واضحة للاجتماع وسببًا محددًا لقيمته. إذا استمر التأجيل، اتفق على موعد واقعي أو أعد تقييم أولوية الفرصة.",
      },
      {
        id: "troubleshooting-8",
        title: "Customer Stops Responding After a Demo",
        note: "أرسل متابعة مرتبطة بما شاهده العميل في العرض، واسأله عن النقاط التي تحتاج توضيحًا أو الاعتراضات التي ظهرت بعد التقييم. تجنب إرسال رسائل عامة لا تضيف معلومات جديدة.",
      },
      {
        id: "troubleshooting-9",
        title: "Sales Pitch Feels Too Generic",
        note: "إذا بدا العرض غير مرتبط بالعميل، راجع ملاحظات Discovery Call وأعد صياغة العرض وفق احتياجاته وأهدافه. استخدم حالات استخدام وأمثلة قريبة من طبيعة نشاطه.",
      },
      {
        id: "troubleshooting-10",
        title: "Customer Has Unrealistic Expectations",
        note: "وضّح بدقة ما يستطيع المنتج أو الخدمة تقديمه وما يقع خارج نطاقه، واتفق على نتائج قابلة للقياس وجدول زمني واقعي قبل إتمام البيع.",
      },
      {
        id: "troubleshooting-11",
        title: "Frequent Requests for Discounts",
        note: "اكتشف سبب طلب الخصم، وراجع القيمة المقدمة وشروط المنافسة. لا تتجاوز صلاحياتك؛ استخدم بدائل مثل تغيير نطاق العرض أو الباقة إذا كانت السياسة تسمح بذلك.",
      },
      {
        id: "troubleshooting-12",
        title: "Sales Negotiation Reaches a Deadlock",
        note: "حدد نقطة الخلاف الأساسية وافصل بين السعر والشروط والنطاق والتوقيت، ثم ابحث عن تبادل تنازلات متوازن. صعّد التفاوض إلى المدير عند تجاوز حدود الصلاحيات.",
      },
      {
        id: "troubleshooting-13",
        title: "Customer Requests an Unavailable Feature",
        note: "لا تعد العميل بميزة غير موجودة. وضّح الوضع الحالي، وتحقق من إمكانية تنفيذ طلبه مع الفريق المختص، ثم قدّم بديلًا متاحًا أو موعدًا مؤكدًا للرد.",
      },
      {
        id: "troubleshooting-14",
        title: "Product Availability or Stock Issues",
        note: "تحقق من المخزون أو القدرة على تقديم الخدمة قبل تأكيد الطلب، ونسّق مع العمليات أو المخازن لمعرفة البدائل وموعد التوفر، ثم أبلغ العميل بمعلومات دقيقة.",
      },
      {
        id: "troubleshooting-15",
        title: "Incorrect Product Information Shared with a Customer",
        note: "صحّح المعلومة فور اكتشاف الخطأ، ووضّح للعميل التأثير الفعلي دون إخفاء التفاصيل. راجع المصدر الداخلي للمعلومات وحدّث المواد البيعية لتجنب تكرار المشكلة.",
      },
      {
        id: "troubleshooting-16",
        title: "CRM Records Are Incomplete or Outdated",
        note: "راجع الحقول الأساسية وسجل آخر تواصل ومرحلة الصفقة والخطوة التالية، وحدّث البيانات من مصدر موثوق. أنشئ عادة لتوثيق التفاعلات مباشرة بعد كل مكالمة أو اجتماع.",
      },
      {
        id: "troubleshooting-17",
        title: "Duplicate Leads in the CRM",
        note: "تحقق من تكرار بيانات البريد الإلكتروني أو الهاتف أو الشركة، وادمج السجلات وفق صلاحيات النظام مع الاحتفاظ بتاريخ التواصل والملاحظات حتى لا تتكرر الاتصالات المزعجة.",
      },
      {
        id: "troubleshooting-18",
        title: "Sales Pipeline Is Full but Revenue Is Low",
        note: "افحص قيمة الصفقات واحتمالية إغلاقها ومدة بقائها في كل مرحلة. قد تكون المشكلة في تأهيل العملاء أو تضخيم توقعات الإغلاق أو ضعف الانتقال من العرض إلى التفاوض.",
      },
      {
        id: "troubleshooting-19",
        title: "Low Conversion from Proposal to Closing",
        note: "راجع ما إذا كان العرض يعالج الاحتياج الحقيقي، وهل تم إشراك أصحاب القرار وتوضيح القيمة والشروط والخطوة التالية. تواصل مع العملاء الذين لم يوافقوا لفهم أسباب الرفض الفعلية.",
      },
      {
        id: "troubleshooting-20",
        title: "Sales Target Is Falling Behind",
        note: "قارن الأداء الفعلي بالهدف الأسبوعي، وحدد الفجوة في عدد العملاء المؤهلين أو الاجتماعات أو العروض أو معدل الإغلاق. ضع خطة تعويض واقعية بالتنسيق مع المدير بدلًا من زيادة النشاط دون تحديد المشكلة.",
      },
      {
        id: "troubleshooting-21",
        title: "Too Many Leads to Follow Up",
        note: "صنّف العملاء حسب الأولوية واحتمالية الشراء وقيمة الفرصة وموعد المتابعة. استخدم CRM والتذكيرات لتنظيم العمل، وركّز على الفرص التي تستحق تواصلًا شخصيًا.",
      },
      {
        id: "troubleshooting-22",
        title: "Customer Complains About Previous Sales Promises",
        note: "راجع ما تم الاتفاق عليه وما تم توثيقه، واستمع للشكوى دون دفاعية. نسّق مع الفريق المسؤول لتحديد الحل، ولا تُلقِ اللوم على زميل أو تقدم تعويضًا خارج صلاحياتك.",
      },
      {
        id: "troubleshooting-23",
        title: "Customer Is Interested but Has No Urgency",
        note: "استكشف أثر المشكلة على أعمال العميل وتكلفة تأجيل حلها، ثم اربط العرض بأولوية حقيقية أو موعد مناسب. لا تصنع استعجالًا زائفًا أو تستخدم ضغطًا مضللًا.",
      },
      {
        id: "troubleshooting-24",
        title: "Poor Handover After Closing the Deal",
        note: "تأكد من توثيق نطاق الاتفاق والوعود والمواعيد وبيانات العميل والاحتياجات الخاصة، ثم سلّم المعلومات للفريق المسؤول عن التنفيذ أو خدمة العملاء وتحقق من استلامها.",
      },
      {
        id: "troubleshooting-25",
        title: "Customer Cancels or Returns a Purchase",
        note: "حدد سبب الإلغاء أو الإرجاع، وراجع مدى توافق المنتج مع توقعات العميل وما إذا كانت هناك مشكلة في الشرح أو التوقعات أو التنفيذ. اتبع سياسة الشركة ووثّق السبب للاستفادة منه.",
      },
      {
        id: "troubleshooting-26",
        title: "Upselling Feels Pushy or Irrelevant",
        note: "لا تقترح ترقية أو منتجًا إضافيًا لمجرد زيادة قيمة الصفقة. اربط الاقتراح باحتياج واضح وفائدة إضافية، واحترم رفض العميل إذا لم يكن الخيار مناسبًا.",
      },
      {
        id: "troubleshooting-27",
        title: "Sales and Marketing Disagree on Lead Quality",
        note: "راجع تعريف العميل المؤهل ومصادر Leads ومعدلات التحويل حسب المصدر، وشارك أمثلة موثقة مع فريق التسويق لتعديل الاستهداف أو معايير تسليم العملاء.",
      },
      {
        id: "troubleshooting-28",
        title: "Customer Is Upset During a Sales Interaction",
        note: "حافظ على هدوئك واستمع دون مقاطعة، واعترف بالمشكلة التي يشرحها العميل. وضّح ما يمكنك فعله، وصعّد الموقف عند الحاجة بدلًا من الدخول في جدال أو تقديم وعود غير مؤكدة.",
      },
      {
        id: "troubleshooting-29",
        title: "Sales Forecast Is Inaccurate",
        note: "راجع مراحل الصفقات وتواريخ الإغلاق واحتمالات الفوز وأسباب التأخير، واستخدم بيانات فعلية بدلًا من التفاؤل الشخصي. حدّث التوقعات عند تغير موقف العميل.",
      },
      {
        id: "troubleshooting-30",
        title: "Sales Performance Declines Over Time",
        note: "حلّل مؤشرات النشاط والتحويل ومتوسط قيمة الصفقة ومدة دورة البيع، وراجع تسجيل المكالمات أو ملاحظات المدير إن توفرت. حدد مهارة واحدة تحتاج تحسينًا، واختبر خطة تدريب ومتابعة نتائجها.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Sales Representative
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Daily Sales Targets",
          url: "https://www.salesforce.com/resources/articles/sales-goals/",
          note: "يبدأ اليوم بمراجعة الهدف اليومي والأسبوعي ومؤشرات الأداء، مثل عدد المكالمات والاجتماعات والعملاء المؤهلين والصفقات المطلوب متابعتها.",
        },
        {
          id: "junior-day-2",
          title: "Review Assigned Leads",
          url: "https://knowledge.hubspot.com/records",
          note: "يراجع العملاء المحتملين المسندين إليه، ويتحقق من بياناتهم ومصادرهم ودرجة اهتمامهم وأي ملاحظات سابقة قبل بدء التواصل.",
        },
        {
          id: "junior-day-3",
          title: "Research Prospective Customers",
          url: "https://www.linkedin.com/sales/",
          note: "يجمع معلومات أساسية عن العملاء والشركات المستهدفة، ويفهم نشاطهم واحتياجاتهم المحتملة حتى يكون التواصل مخصصًا وليس عشوائيًا.",
        },
        {
          id: "junior-day-4",
          title: "Make Outbound Sales Calls",
          url: "https://blog.hubspot.com/sales/cold-calling",
          note: "يتواصل مع العملاء المحتملين عبر المكالمات، ويعرّفهم بالمنتج أو الخدمة، ويحاول تحديد مدى اهتمامهم والانتقال إلى الخطوة التالية.",
        },
        {
          id: "junior-day-5",
          title: "Respond to Inbound Inquiries",
          url: "https://knowledge.hubspot.com/inbox",
          note: "يرد على الاستفسارات الواردة من الهاتف أو البريد أو الموقع أو وسائل التواصل، ويجمع المعلومات اللازمة لفهم احتياج العميل وتحديد المنتج المناسب.",
        },
        {
          id: "junior-day-6",
          title: "Conduct Initial Customer Conversations",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يجري محادثات أولية مع العملاء لفهم المشكلة والاحتياج والميزانية والتوقيت، ويسجل المعلومات المهمة التي تساعد في تأهيل الفرصة.",
        },
        {
          id: "junior-day-7",
          title: "Present Products and Services",
          url: "https://blog.hubspot.com/sales/sales-presentation",
          note: "يشرح المنتجات أو الخدمات المتاحة ويعرض المزايا والفوائد المرتبطة باحتياجات العميل، ويستخدم مواد البيع المعتمدة للإجابة عن الأسئلة.",
        },
        {
          id: "junior-day-8",
          title: "Follow Up with Interested Prospects",
          url: "https://blog.hubspot.com/sales/sales-follow-up-email",
          note: "يتواصل مع العملاء الذين أبدوا اهتمامًا سابقًا، ويراجع ما تمت مناقشته معهم ويقدم المعلومات المطلوبة ويتفق على موعد للمتابعة.",
        },
        {
          id: "junior-day-9",
          title: "Handle Common Customer Objections",
          url: "https://blog.hubspot.com/sales/sales-objections",
          note: "يتعامل مع الاعتراضات المتكررة حول السعر أو المنتج أو المنافسين، ويستخدم الإرشادات المعتمدة ويطلب دعم المدير في الحالات التي تتجاوز خبرته.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Basic Sales Quotations",
          url: "https://www.pipedrive.com/en/blog/sales-quote",
          note: "يجمع بيانات الطلب ويجهز عرض السعر باستخدام القوالب المعتمدة، ويتحقق من الأسعار والكميات والشروط قبل إرساله للعميل.",
        },
        {
          id: "junior-day-11",
          title: "Update CRM Activities",
          url: "https://knowledge.hubspot.com/records",
          note: "يسجل المكالمات والاجتماعات والرسائل والاعتراضات ومراحل الفرص في CRM، ويحدد المهام ومواعيد المتابعة القادمة.",
        },
        {
          id: "junior-day-12",
          title: "Coordinate with Internal Teams",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتواصل مع المخازن أو العمليات أو الدعم الفني أو خدمة العملاء للحصول على معلومات دقيقة حول التوافر أو المواصفات أو إجراءات تنفيذ الطلب.",
        },
        {
          id: "junior-day-13",
          title: "Support Sales Closing and Order Processing",
          url: "https://www.salesforce.com/resources/articles/sales-process/",
          note: "يساعد العميل في استكمال إجراءات الشراء أو الطلب، ويتحقق من صحة بياناته والمنتج والسعر وشروط الدفع، ثم يتبع إجراءات الشركة المعتمدة.",
        },
        {
          id: "junior-day-14",
          title: "Submit Daily Sales Activity Report",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "ينهي اليوم بتحديث الفرص المفتوحة وإعداد ملخص للنشاط والنتائج والعملاء الذين يحتاجون متابعة، مع توضيح أي عقبات أثرت على تحقيق الهدف.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Sales Performance and Forecast",
          url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
          note: "يراجع الإيرادات والصفقات المفتوحة ومعدلات التحويل والتوقعات البيعية، ويحدد الفجوات والمخاطر مقارنة بالأهداف المطلوبة.",
        },
        {
          id: "senior-day-2",
          title: "Prioritize High-Value Opportunities",
          url: "https://www.salesforce.com/resources/articles/sales-qualification/",
          note: "يراجع الفرص ذات القيمة العالية أو التأثير الاستراتيجي، ويحدد أفضل ترتيب للعملاء حسب احتمالية الإغلاق وحجم الصفقة وأهميتها.",
        },
        {
          id: "senior-day-3",
          title: "Manage Strategic Customer Accounts",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتولى التواصل مع الحسابات المهمة، ويفهم احتياجاتها الحالية والمستقبلية، ويبني علاقات مع أكثر من صاحب قرار داخل المؤسسة.",
        },
        {
          id: "senior-day-4",
          title: "Lead Complex Discovery Meetings",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يقود اجتماعات اكتشاف متقدمة مع العملاء، ويستكشف التحديات التجارية والتقنية والمالية، ويحدد معايير نجاح الحل والأطراف المشاركة في القرار.",
        },
        {
          id: "senior-day-5",
          title: "Develop Customized Sales Solutions",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "ينسق مع الفرق الداخلية لتطوير عرض مناسب لحالة العميل، ويربط الحل المقترح بأهدافه واحتياجاته وقيود الميزانية والتنفيذ.",
        },
        {
          id: "senior-day-6",
          title: "Deliver Executive-Level Presentations",
          url: "https://www.corporatefinanceinstitute.com/resources/management/business-case/",
          note: "يقدم عروضًا تجارية لأصحاب القرار والإدارة العليا، ويركز على القيمة والعائد المتوقع والمخاطر والنتائج بدلًا من التفاصيل التشغيلية فقط.",
        },
        {
          id: "senior-day-7",
          title: "Manage Complex Negotiations",
          url: "https://www.pon.harvard.edu/",
          note: "يقود التفاوض على الصفقات الكبيرة أو المعقدة، ويتعامل مع السعر والنطاق وشروط الدفع والتعاقد، مع الالتزام بحدود الصلاحيات والسياسات التجارية.",
        },
        {
          id: "senior-day-8",
          title: "Resolve Critical Sales Objections",
          url: "https://blog.hubspot.com/sales/sales-objections",
          note: "يتدخل في الفرص المتعثرة أو الاعتراضات الحساسة، ويحدد السبب الجذري للمشكلة ويضع خطة لاستعادة ثقة العميل وتحريك الصفقة.",
        },
        {
          id: "senior-day-9",
          title: "Coordinate Cross-Functional Sales Activities",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "ينسق مع التسويق والعمليات والمنتج والمالية والدعم الفني لضمان توافق العرض مع قدرات الشركة وتوقيتات التنفيذ والتزاماتها.",
        },
        {
          id: "senior-day-10",
          title: "Review and Improve Sales Pipeline",
          url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
          note: "يفحص جودة الفرص ومراحلها وتواريخ الإغلاق وأسباب توقفها، ويصحح التوقعات ويحدد الصفقات التي تحتاج تدخلًا أو إعادة تأهيل.",
        },
        {
          id: "senior-day-11",
          title: "Support Junior Sales Representatives",
          url: "https://www.salesforce.com/resources/articles/sales-coaching/",
          note: "يساعد أعضاء الفريق الأقل خبرة في التحضير للمكالمات والعروض والتفاوض، ويقدم ملاحظات عملية على أدائهم وطريقة تعاملهم مع العملاء.",
        },
        {
          id: "senior-day-12",
          title: "Conduct Sales Call Reviews",
          url: "https://www.gong.io/blog/sales-call-review/",
          note: "يراجع مكالمات البيع والاجتماعات المهمة لتقييم جودة الأسئلة والاستماع وتقديم القيمة والتعامل مع الاعتراضات، ويحدد فرص التحسين.",
        },
        {
          id: "senior-day-13",
          title: "Identify Upselling and Cross-Selling Opportunities",
          url: "https://blog.hubspot.com/sales/upselling",
          note: "يراجع حسابات العملاء الحاليين ويحدد فرص زيادة قيمة التعامل من خلال حلول إضافية أو باقات مناسبة لاحتياجاتهم الفعلية.",
        },
        {
          id: "senior-day-14",
          title: "Manage At-Risk and Delayed Deals",
          url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
          note: "يتابع الصفقات التي تأخرت أو انخفضت احتمالية إغلاقها، ويتواصل مع أصحاب القرار لتحديد العوائق ووضع خطوات عملية لاستعادة التقدم.",
        },
        {
          id: "senior-day-15",
          title: "Review Commercial Proposals and Contracts",
          url: "https://www.pandadoc.com/blog/sales-proposal/",
          note: "يراجع العروض التجارية وشروط الاتفاقيات قبل إرسالها أو اعتمادها، ويتأكد من دقة النطاق والأسعار والالتزامات والتوافق مع السياسات الداخلية.",
        },
        {
          id: "senior-day-16",
          title: "Analyze Market and Competitor Activity",
          url: "https://www.similarweb.com/",
          note: "يراقب عروض المنافسين وتغيرات السوق واحتياجات العملاء، ويشارك الملاحظات المهمة مع الإدارة والفرق المعنية لتحسين أسلوب البيع.",
        },
        {
          id: "senior-day-17",
          title: "Lead Key Deal Closing and Handover",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يقود المراحل النهائية للصفقات المهمة، ويتأكد من وضوح الاتفاق وتوثيق الالتزامات وتسليم الحساب للفريق المسؤول عن التنفيذ أو إدارة العميل.",
        },
        {
          id: "senior-day-18",
          title: "Report Sales Insights and Improvement Plans",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يقدم للإدارة تقريرًا عن الأداء والفرص والمخاطر وأسباب الفوز والخسارة، ويقترح تحسينات في الاستهداف والتواصل والتفاوض وإدارة Pipeline.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Sales Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي لجمع معلومات العملاء والسوق والمنافسين قبل التواصل والبيع.",
          days: [
            {
              id: "sales-representative-research-1",
              title: "Prospect and Company Research",
              url: "https://www.linkedin.com/sales/",
              note: "يستخدم AI لتلخيص نشاط الشركة المستهدفة، منتجاتها، حجمها، ومعلومات التواصل المتاحة. الناتج Customer Research Brief يساعده يبدأ المكالمة بمعلومات حقيقية بدل الأسئلة العشوائية.",
            },
            {
              id: "sales-representative-research-2",
              title: "Lead Qualification Research",
              url: "https://www.hubspot.com/products/sales",
              note: "يدخل بيانات العميل واحتياجه ومصدر الـ Lead، ويطلب من AI تحليل مدى ملاءمته للمنتج وتحديد المعلومات الناقصة. الناتج Lead Qualification Summary، مع ضرورة التحقق من البيانات قبل اعتماد التقييم.",
            },
            {
              id: "sales-representative-research-3",
              title: "Customer Needs and Pain Point Research",
              url: "https://blog.hubspot.com/sales/sales-discovery",
              note: "يحلل وصف العميل لمشكلته ويستخرج الاحتياجات الأساسية والاعتراضات المحتملة والأسئلة التي يجب طرحها في المكالمة التالية. الناتج Customer Needs Brief.",
            },
            {
              id: "sales-representative-research-4",
              title: "Competitor and Alternative Research",
              url: "https://www.similarweb.com/",
              note: "يستخدم AI لتنظيم المعلومات المتاحة عن المنافسين والبدائل التي قد يقارن العميل بينها، وتجهيز نقاط مقارنة دقيقة دون اختلاق مزايا أو أسعار.",
            },
            {
              id: "sales-representative-research-5",
              title: "Customer Segment and Buying Behavior Research",
              url: "https://www.salesforce.com/resources/articles/customer-segmentation/",
              note: "يصنف العملاء حسب القطاع والاحتياج والسلوك الشرائي، ويحدد الرسالة البيعية المناسبة لكل شريحة بدل استخدام نفس أسلوب البيع مع الجميع.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Sales Analysis",
          description:
            "تحليل أداء المبيعات والعملاء والفرص لتحديد الأولويات وتحسين معدلات التحويل.",
          days: [
            {
              id: "sales-representative-analysis-1",
              title: "Daily Sales KPI Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يرفع بيانات المكالمات والرسائل والاجتماعات والطلبات والمبيعات، ويطلب من AI تحليل النتائج مقارنة بالتارجت. الناتج Daily Sales Performance Summary يوضح الفجوة وأسبابها المحتملة.",
            },
            {
              id: "sales-representative-analysis-2",
              title: "Lead Conversion Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-conversion-rate/",
              note: "يحلل انتقال العملاء بين مراحل التواصل والتأهيل والعرض والشراء، ويحدد المرحلة التي يفقد فيها أكبر عدد من العملاء. الناتج Conversion Funnel Analysis.",
            },
            {
              id: "sales-representative-analysis-3",
              title: "Follow-up Priority Analysis",
              url: "https://knowledge.hubspot.com/tasks",
              note: "يحلل آخر تواصل مع كل عميل ودرجة اهتمامه وموعد الشراء المتوقع والخطوة المتفق عليها، ثم يقترح ترتيب العملاء الذين يجب متابعتهم أولًا.",
            },
            {
              id: "sales-representative-analysis-4",
              title: "Sales Objection Analysis",
              url: "https://blog.hubspot.com/sales/sales-objections",
              note: "يجمع الاعتراضات المتكررة ويصنفها إلى سعر أو توقيت أو ثقة أو منافس أو عدم احتياج، ثم يحدد الاعتراضات الأكثر تأثيرًا على خسارة الصفقات.",
            },
            {
              id: "sales-representative-analysis-5",
              title: "Sales Call and Conversation Analysis",
              url: "https://www.gong.io/",
              note: "يحلل تفريغ المكالمات أو ملاحظات الاجتماعات لتقييم جودة الأسئلة والاستماع وشرح القيمة والتعامل مع الاعتراضات، ويقترح نقاطًا محددة لتحسين المكالمة القادمة.",
            },
            {
              id: "sales-representative-analysis-6",
              title: "Lost Sales Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
              note: "يراجع العملاء الذين لم يشتروا ويصنف أسباب الخسارة، مثل السعر أو المنتج غير المناسب أو المنافس أو تأخر المتابعة. الناتج Lost Sales Analysis يساعد في تحسين طريقة البيع.",
            },
            {
              id: "sales-representative-analysis-7",
              title: "Upselling and Cross-selling Opportunity Analysis",
              url: "https://blog.hubspot.com/sales/upselling",
              note: "يحلل مشتريات العميل واحتياجاته الحالية لاكتشاف منتجات أو خدمات مكملة مناسبة، مع تجنب اقتراح إضافات لا تحقق قيمة حقيقية للعميل.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Sales Production",
          description:
            "استخدام AI لإنتاج مستندات ورسائل ومحتوى البيع الذي يحتاجه Sales Representative في عمله اليومي.",
          days: [
            {
              id: "sales-representative-production-1",
              title: "Personalized Sales Outreach Messages",
              url: "https://www.hubspot.com/sales/email-templates",
              note: "يجهز رسائل بريد أو WhatsApp مخصصة حسب نوع العميل واحتياجه ومرحلة التواصل، مع مراجعة المعلومات والنبرة قبل الإرسال.",
            },
            {
              id: "sales-representative-production-2",
              title: "Cold Calling Scripts",
              url: "https://blog.hubspot.com/sales/cold-calling",
              note: "ينشئ سيناريو مكالمة يتضمن المقدمة، سبب التواصل، أسئلة اكتشاف الاحتياج، عرض القيمة، التعامل مع الاعتراضات، والاتفاق على الخطوة التالية.",
            },
            {
              id: "sales-representative-production-3",
              title: "Product Presentation and Sales Pitch",
              url: "https://blog.hubspot.com/sales/sales-presentation",
              note: "يحول مواصفات المنتج المعتمدة إلى عرض بيع يركز على فوائد المنتج بالنسبة لمشكلة العميل، ويجهز نسخة مختصرة ونسخة تفصيلية حسب الجمهور.",
            },
            {
              id: "sales-representative-production-4",
              title: "Customer Follow-up Emails",
              url: "https://blog.hubspot.com/sales/sales-follow-up-email",
              note: "ينشئ رسائل متابعة بعد المكالمات والاجتماعات، تتضمن ملخص ما تمت مناقشته والمعلومات المطلوبة والخطوة القادمة وتاريخ المتابعة.",
            },
            {
              id: "sales-representative-production-5",
              title: "Sales Quotations and Proposals",
              url: "https://www.pipedrive.com/en/blog/sales-quote",
              note: "يساعد في تجهيز مسودة عرض السعر أو المقترح التجاري من بيانات المنتج والكمية والسعر والشروط المعتمدة. يجب مراجعة الأرقام والخصومات والصلاحيات قبل الإرسال.",
            },
            {
              id: "sales-representative-production-6",
              title: "Objection Handling Playbook",
              url: "https://blog.hubspot.com/sales/sales-objections",
              note: "ينشئ دليلًا للاعتراضات المتكررة، يحتوي على معنى الاعتراض وأسئلة التوضيح والرد المناسب ومتى يحتاج ممثل المبيعات إلى تصعيد الحالة للمدير.",
            },
            {
              id: "sales-representative-production-7",
              title: "Daily Sales Activity Report",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحول بيانات النشاط اليومي إلى تقرير منظم يشمل المكالمات والاجتماعات والعملاء الجدد والطلبات والمبيعات والفرص المفتوحة والعقبات.",
            },
            {
              id: "sales-representative-production-8",
              title: "Customer Handover Summary",
              url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
              note: "يجهز ملخص تسليم العميل إلى العمليات أو خدمة العملاء، ويشمل بيانات الطلب والاتفاقات والاحتياجات الخاصة والوعود التي تم تقديمها للعميل.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Sales Automation",
          description:
            "أتمتة المهام المتكررة في التواصل والمتابعة وتحديث بيانات العملاء مع إبقاء القرارات التجارية تحت إشراف الموظف.",
          days: [
            {
              id: "sales-representative-automation-1",
              title: "Automated Lead Assignment and Notifications",
              url: "https://knowledge.hubspot.com/records/assign-records",
              note: "يستخدم CRM Workflow لتوزيع العملاء المحتملين حسب المنطقة أو المنتج أو مصدر العميل، وإرسال إشعار لممثل المبيعات عند وصول Lead جديد.",
            },
            {
              id: "sales-representative-automation-2",
              title: "Follow-up Reminder Automation",
              url: "https://knowledge.hubspot.com/tasks",
              note: "ينشئ مهام متابعة تلقائية بعد المكالمة أو إرسال العرض، ويرسل تنبيهًا عند اقتراب موعد التواصل أو تأخر المهمة.",
            },
            {
              id: "sales-representative-automation-3",
              title: "CRM Activity Logging",
              url: "https://knowledge.hubspot.com/records/log-activities",
              note: "يربط البريد والمكالمات والاجتماعات بالـ CRM لتقليل الإدخال اليدوي، ويمكن استخدام AI لتلخيص المحادثات واقتراح ملاحظات منظمة يراجعها الموظف.",
            },
            {
              id: "sales-representative-automation-4",
              title: "Inbound Lead Response Workflow",
              url: "https://knowledge.hubspot.com/workflows",
              note: "ينشئ Workflow يستقبل استفسارات الموقع أو النماذج، ويسجل بيانات العميل ويرسل إشعارًا للفريق المسؤول ويبدأ مسار المتابعة المعتمد.",
            },
            {
              id: "sales-representative-automation-5",
              title: "Quote Preparation Workflow",
              url: "https://www.pipedrive.com/en/blog/sales-quote",
              note: "يربط بيانات العميل والمنتج والكمية بقالب عرض السعر لتجهيز مسودة تلقائية، مع إبقاء اعتماد السعر والخصم والشروط النهائية للموظف المخول.",
            },
            {
              id: "sales-representative-automation-6",
              title: "Sales Pipeline Alerts",
              url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
              note: "ينشئ تنبيهات للفرص التي لم يتم تحديثها أو العملاء الذين لم تتم متابعتهم أو الصفقات التي اقترب موعد إغلاقها دون تقدم واضح.",
            },
            {
              id: "sales-representative-automation-7",
              title: "Daily Sales Summary Automation",
              url: "https://n8n.io/",
              note: "يجمع أنشطة المبيعات من CRM في نهاية اليوم، ويرسل ملخصًا يتضمن النتائج والمهام المتأخرة والعملاء الذين يحتاجون إلى تدخل.",
            },
            {
              id: "sales-representative-automation-8",
              title: "Post-Sale Customer Handover Automation",
              url: "https://zapier.com/",
              note: "بعد تأكيد الطلب، ينشئ مهمة للفريق المسؤول عن التنفيذ أو خدمة العملاء، وينقل بيانات الطلب والاتفاقات والملاحظات المطلوبة دون فقدان تفاصيل العميل.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building for Sales",
          description:
            "بناء تطبيقات وأدوات داخلية صغيرة تساعد Sales Representative على تنظيم البيع وتحليل العملاء ومتابعة التارجت.",
          days: [
            {
              id: "sales-representative-app-1",
              title: "Sales Representative Daily Dashboard",
              url: "https://lovable.dev/",
              note: "يبني لوحة يومية تعرض التارجت والمبيعات المحققة والمكالمات والاجتماعات والعملاء المطلوب متابعتهم، مع فلاتر حسب التاريخ والمرحلة.",
            },
            {
              id: "sales-representative-app-2",
              title: "Lead Qualification Assistant",
              url: "https://bolt.new/",
              note: "يبني أداة يدخل فيها بيانات العميل واحتياجه وميزانيته وتوقيت الشراء، فتنتج أسئلة ناقصة وملخص تأهيل وتوصية بالخطوة التالية.",
            },
            {
              id: "sales-representative-app-3",
              title: "Sales Follow-up Tracker",
              url: "https://lovable.dev/",
              note: "ينشئ تطبيقًا بسيطًا لتسجيل العملاء وتاريخ آخر تواصل والخطوة القادمة وموعد المتابعة، مع تنبيهات للعملاء المتأخرين.",
            },
            {
              id: "sales-representative-app-4",
              title: "Sales Quotation Calculator",
              url: "https://bolt.new/",
              note: "يبني حاسبة لعروض الأسعار تعتمد على قائمة أسعار معتمدة، وتحسب الإجمالي والضرائب والخصومات المسموح بها، وتوضح الحالات التي تحتاج موافقة مدير.",
            },
            {
              id: "sales-representative-app-5",
              title: "Objection Handling Knowledge Assistant",
              url: "https://www.dify.ai/",
              note: "يبني مساعدًا يبحث داخل قاعدة معرفة الشركة وملفات المنتجات وسياسات البيع، ويقترح ردودًا مستندة إلى المحتوى المعتمد بدل اختراع إجابات.",
            },
            {
              id: "sales-representative-app-6",
              title: "Sales Performance Analyzer",
              url: "https://www.retool.com/",
              note: "ينشئ أداة تستورد بيانات المبيعات وتحسب معدلات التحويل وتحقيق التارجت ومتوسط قيمة الطلب، وتعرض الاتجاهات والفجوات.",
            },
            {
              id: "sales-representative-app-7",
              title: "Product Recommendation Assistant",
              url: "https://www.glideapps.com/",
              note: "يبني أداة تقترح المنتجات المناسبة حسب احتياج العميل وميزانيته ومواصفات المنتج الفعلية، مع توضيح سبب التوصية.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Sales Representative Assistant",
          description:
            "مساعد ذكي يعمل بجانب ممثل المبيعات، يساعده في التحضير للعملاء وتنظيم التواصل وتحليل الفرص وتجهيز المستندات ومتابعة المهام.",
          days: [
            {
              id: "sales-representative-agent-single-1",
              title: "Daily Sales Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يبدأ اليوم بمراجعة التارجت والمهام والعملاء المطلوب متابعتهم، ويجهز Daily Brief يوضح أولويات اليوم والفرص التي تحتاج تدخلًا.",
            },
            {
              id: "sales-representative-agent-single-2",
              title: "Prospect Research Assistant",
              url: "https://www.perplexity.ai/",
              note: "يبحث في المصادر المتاحة عن العميل والشركة، ويلخص المعلومات المهمة ويجهز أسئلة مناسبة للمكالمة الأولى مع إظهار مصادر المعلومات.",
            },
            {
              id: "sales-representative-agent-single-3",
              title: "Sales Conversation Assistant",
              url: "https://www.gong.io/",
              note: "يساعد في تحليل المحادثات وتلخيص احتياجات العميل واعتراضاته والوعود التي تم الاتفاق عليها، ويقترح الخطوة التالية.",
            },
            {
              id: "sales-representative-agent-single-4",
              title: "Personalized Outreach Assistant",
              url: "https://www.hubspot.com/products/sales",
              note: "يجهز رسالة مناسبة لكل عميل حسب بياناته ومرحلة التواصل وسياق المحادثة السابقة، ويترك الإرسال النهائي لموافقة الموظف.",
            },
            {
              id: "sales-representative-agent-single-5",
              title: "Sales Follow-up Assistant",
              url: "https://zapier.com/",
              note: "يراجع مواعيد المتابعة والمهام المفتوحة ويقترح ترتيب العملاء حسب الأولوية، ثم يجهز مسودات الرسائل والتذكيرات.",
            },
            {
              id: "sales-representative-agent-single-6",
              title: "Product and Pricing Knowledge Assistant",
              url: "https://www.dify.ai/",
              note: "يجيب عن أسئلة الموظف حول المنتجات والمواصفات والأسعار وسياسات البيع من مستندات الشركة المعتمدة، ويشير إلى مصدر الإجابة.",
            },
            {
              id: "sales-representative-agent-single-7",
              title: "Sales Performance Coach",
              url: "https://www.gong.io/",
              note: "يراجع مؤشرات الأداء ونتائج المكالمات ويقترح مهارة واحدة أو أكثر لتحسينها، مثل الأسئلة الاستكشافية أو شرح القيمة أو التعامل مع الاعتراضات.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Sales Representative System",
          description:
            "فريق من الوكلاء المتخصصين يتعاون لإنجاز دورة عمل ممثل المبيعات من البحث عن العميل وحتى إتمام البيع وتسليمه للفريق التالي.",
          agents: {
            prospectResearchAgent: {
              title: "Prospect Research Agent",
              description:
                "مسؤول عن جمع وتحليل معلومات العملاء والشركات المستهدفة.",
              days: [
                {
                  id: "sales-representative-agent-prospect-1",
                  title: "Research Target Customers",
                  url: "https://www.linkedin.com/sales/",
                  note: "يجمع معلومات موثوقة عن الشركات والعملاء المحتملين، وينتج Customer Research Brief مع روابط المصادر.",
                },
                {
                  id: "sales-representative-agent-prospect-2",
                  title: "Prepare Customer Contact Brief",
                  url: "https://www.perplexity.ai/",
                  note: "يلخص خلفية العميل واحتياجاته المحتملة والأسئلة المقترحة قبل المكالمة، مع فصل المعلومات المؤكدة عن الافتراضات.",
                },
              ],
            },

            leadQualificationAgent: {
              title: "Lead Qualification Agent",
              description:
                "مسؤول عن تحليل بيانات العميل وتحديد مدى ملاءمته للمنتج وأولوية متابعته.",
              days: [
                {
                  id: "sales-representative-agent-qualification-1",
                  title: "Evaluate Lead Fit",
                  url: "https://www.hubspot.com/products/sales",
                  note: "يقارن احتياج العميل والميزانية والتوقيت والملاءمة مع معايير التأهيل المعتمدة، ويخرج Lead Qualification Summary.",
                },
                {
                  id: "sales-representative-agent-qualification-2",
                  title: "Identify Missing Qualification Data",
                  url: "https://blog.hubspot.com/sales/sales-qualification",
                  note: "يحدد المعلومات الناقصة ويجهز أسئلة استكمالية قبل نقل العميل إلى المرحلة التالية.",
                },
              ],
            },

            outreachAgent: {
              title: "Sales Outreach Agent",
              description:
                "مسؤول عن تجهيز رسائل التواصل والمكالمات المخصصة للعملاء.",
              days: [
                {
                  id: "sales-representative-agent-outreach-1",
                  title: "Generate Personalized Outreach",
                  url: "https://www.hubspot.com/sales/email-templates",
                  note: "يكتب مسودات رسائل البريد وWhatsApp حسب بيانات العميل والمنتج وسبب التواصل، دون إرسالها تلقائيًا دون موافقة.",
                },
                {
                  id: "sales-representative-agent-outreach-2",
                  title: "Prepare Cold Calling Script",
                  url: "https://blog.hubspot.com/sales/cold-calling",
                  note: "يجهز سيناريو مكالمة مخصصًا يتضمن افتتاحية مناسبة وأسئلة اكتشاف الاحتياج والاعتراضات المتوقعة والـ Call to Action.",
                },
              ],
            },

            discoveryAgent: {
              title: "Customer Discovery Agent",
              description:
                "مسؤول عن تنظيم نتائج محادثات اكتشاف احتياجات العميل.",
              days: [
                {
                  id: "sales-representative-agent-discovery-1",
                  title: "Analyze Customer Conversation",
                  url: "https://www.gong.io/",
                  note: "يحلل تفريغ المحادثة لاستخراج المشكلة والاحتياج والميزانية والتوقيت وأصحاب القرار، ويجهز Discovery Summary.",
                },
                {
                  id: "sales-representative-agent-discovery-2",
                  title: "Recommend Next Discovery Questions",
                  url: "https://blog.hubspot.com/sales/sales-discovery",
                  note: "يقترح الأسئلة التي لم تتم الإجابة عنها بعد، حتى لا يقدم الموظف عرضًا قبل فهم احتياج العميل.",
                },
              ],
            },

            productRecommendationAgent: {
              title: "Product Recommendation Agent",
              description:
                "مسؤول عن مطابقة احتياجات العميل مع المنتجات والخدمات المتاحة.",
              days: [
                {
                  id: "sales-representative-agent-product-1",
                  title: "Match Customer Needs with Products",
                  url: "https://www.dify.ai/",
                  note: "يقارن احتياجات العميل بمواصفات المنتجات المعتمدة، ويعرض المنتجات المناسبة مع توضيح نقاط التطابق والقيود.",
                },
                {
                  id: "sales-representative-agent-product-2",
                  title: "Prepare Product Comparison",
                  url: "https://www.salesforce.com/resources/articles/sales-process/",
                  note: "يجهز مقارنة بين الخيارات المناسبة من حيث المواصفات والسعر والاستخدام، دون إضافة بيانات غير موجودة في كتالوج الشركة.",
                },
              ],
            },

            objectionHandlingAgent: {
              title: "Sales Objection Handling Agent",
              description:
                "مسؤول عن تحليل اعتراضات العملاء واقتراح الردود المناسبة.",
              days: [
                {
                  id: "sales-representative-agent-objection-1",
                  title: "Classify Customer Objections",
                  url: "https://blog.hubspot.com/sales/sales-objections",
                  note: "يصنف الاعتراضات إلى سعر أو ثقة أو توقيت أو منافس أو عدم احتياج، ويحدد المعلومات التي يجب فهمها قبل الرد.",
                },
                {
                  id: "sales-representative-agent-objection-2",
                  title: "Generate Approved Objection Responses",
                  url: "https://www.dify.ai/",
                  note: "يسترجع الردود المعتمدة من قاعدة معرفة الشركة ويقترح صياغة مناسبة لسياق المحادثة، مع تصعيد الحالات غير المغطاة.",
                },
              ],
            },

            quotationAgent: {
              title: "Sales Quotation Agent",
              description:
                "مسؤول عن تجهيز مسودات عروض الأسعار ومراجعة اكتمال بياناتها.",
              days: [
                {
                  id: "sales-representative-agent-quotation-1",
                  title: "Prepare Sales Quotation Draft",
                  url: "https://www.pipedrive.com/en/blog/sales-quote",
                  note: "يجمع المنتج والكمية والسعر وبيانات العميل ويجهز مسودة عرض السعر من القوالب المعتمدة.",
                },
                {
                  id: "sales-representative-agent-quotation-2",
                  title: "Validate Quotation Completeness",
                  url: "https://www.pandadoc.com/",
                  note: "يفحص وجود بيانات العميل والمنتج والكميات والشروط وتاريخ صلاحية العرض، ويشير إلى أي نقص قبل المراجعة والاعتماد.",
                },
              ],
            },

            followUpAgent: {
              title: "Sales Follow-up Agent",
              description: "مسؤول عن متابعة العملاء وتنظيم الخطوات القادمة.",
              days: [
                {
                  id: "sales-representative-agent-followup-1",
                  title: "Monitor Follow-up Due Dates",
                  url: "https://knowledge.hubspot.com/tasks",
                  note: "يراجع المهام ومواعيد المتابعة ويحدد العملاء الذين تأخر التواصل معهم أو اقترب موعد متابعتهم.",
                },
                {
                  id: "sales-representative-agent-followup-2",
                  title: "Prepare Contextual Follow-up Messages",
                  url: "https://blog.hubspot.com/sales/sales-follow-up-email",
                  note: "يجهز رسالة متابعة مرتبطة بآخر محادثة أو عرض سعر أو سؤال من العميل، بدل إرسال رسالة عامة متكررة.",
                },
              ],
            },

            crmAgent: {
              title: "CRM Data Management Agent",
              description:
                "مسؤول عن تنظيم وتحديث بيانات العملاء والأنشطة البيعية داخل CRM.",
              days: [
                {
                  id: "sales-representative-agent-crm-1",
                  title: "Generate CRM Activity Notes",
                  url: "https://knowledge.hubspot.com/records/log-activities",
                  note: "يحول ملاحظات المكالمات والاجتماعات إلى سجل منظم يتضمن الاحتياج والاعتراضات والاتفاقات والخطوة القادمة.",
                },
                {
                  id: "sales-representative-agent-crm-2",
                  title: "Detect Missing CRM Information",
                  url: "https://knowledge.hubspot.com/records",
                  note: "يكتشف الحقول الناقصة أو التواريخ غير المنطقية أو الفرص التي لم يتم تحديثها، ويجهز قائمة تصحيحات للمراجعة.",
                },
              ],
            },

            salesCoachingAgent: {
              title: "Sales Coaching Agent",
              description:
                "مسؤول عن مساعدة ممثل المبيعات على تطوير مهارات التواصل والبيع.",
              days: [
                {
                  id: "sales-representative-agent-coaching-1",
                  title: "Review Sales Conversation Skills",
                  url: "https://www.gong.io/",
                  note: "يحلل المكالمات وفق معايير مثل الاستماع وطرح الأسئلة وشرح القيمة والتعامل مع الاعتراضات، ويحدد فرص التحسين.",
                },
                {
                  id: "sales-representative-agent-coaching-2",
                  title: "Create Personal Improvement Plan",
                  url: "https://www.salesforce.com/resources/articles/sales-coaching/",
                  note: "يحول نتائج التحليل إلى خطة تدريب قصيرة تتضمن مهارة مستهدفة وتمرينًا عمليًا ومؤشرًا لقياس التحسن.",
                },
              ],
            },

            handoverAgent: {
              title: "Sales Handover Agent",
              description:
                "مسؤول عن تجهيز وتسليم معلومات العميل والطلب للفريق المسؤول عن التنفيذ أو خدمة العملاء.",
              days: [
                {
                  id: "sales-representative-agent-handover-1",
                  title: "Prepare Customer Handover Document",
                  url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
                  note: "يجمع تفاصيل الاتفاق والمنتج والكمية والسعر والاحتياجات الخاصة والوعود المقدمة للعميل في مستند تسليم واضح.",
                },
                {
                  id: "sales-representative-agent-handover-2",
                  title: "Verify Handover Completeness",
                  url: "https://www.atlassian.com/work-management/project-management",
                  note: "يتأكد من اكتمال بيانات العميل والطلب والمستندات والموافقات قبل تحويل المسؤولية للفريق التالي.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Sales Workflow Orchestrator",
              description:
                "ينسق بين الوكلاء المتخصصين ويدير تسلسل العمل من استقبال العميل حتى إتمام البيع والتسليم.",
              days: [
                {
                  id: "sales-representative-agent-orchestrator-1",
                  title: "Coordinate Lead-to-Sale Workflow",
                  url: "https://n8n.io/",
                  note: "يبدأ عند وصول Lead جديد، ويطلب البحث والتأهيل ثم تجهيز التواصل واكتشاف الاحتياج وعرض المنتج والمتابعة، مع تسجيل نتيجة كل مرحلة.",
                },
                {
                  id: "sales-representative-agent-orchestrator-2",
                  title: "Escalate Exceptions and Approval Requests",
                  url: "https://zapier.com/",
                  note: "يوقف المسار عند وجود خصم غير معتاد أو طلب خارج السياسة أو نقص في بيانات السعر أو المنتج، ويرسل الحالة للشخص المخول بالموافقة.",
                },
                {
                  id: "sales-representative-agent-orchestrator-3",
                  title: "Generate End-of-Day Sales Brief",
                  url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
                  note: "يجمع نتائج الوكلاء في ملخص يومي يشمل العملاء الجدد والصفقات المتقدمة والطلبات والعقبات ومهام اليوم التالي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Sales Representative
     * ----------------------------------------------------- */

    skills: [
      "Sales Fundamentals",
      "Sales Process Management",
      "B2B Sales",
      "B2C Sales",
      "Retail Sales",
      "Inside Sales",
      "Field Sales",
      "Direct Sales",
      "Inbound Sales",
      "Outbound Sales",
      "Consultative Selling",
      "Solution Selling",
      "Relationship Selling",
      "Customer Relationship Management",
      "Lead Generation",
      "Lead Qualification",
      "Prospecting",
      "Ideal Customer Profile Development",
      "Target Account Research",
      "Customer Needs Analysis",
      "Discovery Calls",
      "SPIN Selling",
      "Sales Outreach",
      "Cold Calling",
      "Cold Emailing",
      "Sales Messaging",
      "Sales Presentations",
      "Product Demonstrations",
      "Product Knowledge",
      "Value Proposition Development",
      "Sales Pitching",
      "Active Listening",
      "Questioning Techniques",
      "Customer Communication",
      "Rapport Building",
      "Trust Building",
      "Objection Handling",
      "Price Objection Handling",
      "Competitor Objection Handling",
      "Negotiation",
      "Persuasion",
      "Influencing Skills",
      "Closing Techniques",
      "Deal Management",
      "Upselling",
      "Cross-selling",
      "Follow-up Management",
      "Customer Retention",
      "Account Management Fundamentals",
      "Sales Pipeline Management",
      "Sales Funnel Management",
      "CRM Data Management",
      "Sales Forecasting Fundamentals",
      "Sales Target Management",
      "Sales Performance Tracking",
      "Conversion Rate Analysis",
      "Revenue Tracking",
      "Sales Reporting",
      "Market and Competitor Research",
      "Proposal Preparation",
      "Quotation Preparation",
      "Order Processing",
      "Contract Coordination",
      "Customer Complaint Handling",
      "After-Sales Coordination",
      "Customer Handover",
      "Sales Ethics",
      "Data Accuracy",
      "Time Management",
      "Task Prioritization",
      "Resilience",
      "Goal Orientation",
      "Adaptability",
      "Problem Solving",
      "Team Collaboration",
      "Cross-Functional Communication",
      "Microsoft Excel",
      "Google Sheets",
      "HubSpot CRM",
      "Salesforce",
      "Pipedrive",
      "Zoho CRM",
      "Microsoft Dynamics 365",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Email Communication",
      "Presentation Skills",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Motion Graphic Designer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / المبيعات",
      level: "المستوى المهني",
      title: "Sales Representative",
      arabicTitle: "مندوب مبيعات",
      intro:
        "مسؤول عن التواصل المباشر مع العملاء الحاليين والمحتملين، وفهم احتياجاتهم، وتقديم المنتجات أو الخدمات المناسبة، ومتابعة فرص البيع حتى إتمام الصفقات وتحقيق الأهداف البيعية.",
      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "يعمل Sales Representative على تنفيذ أنشطة البيع اليومية، بداية من البحث عن العملاء المحتملين والتواصل معهم، مرورًا بتأهيل العملاء وفهم احتياجاتهم وشرح المنتجات والخدمات وتقديم العروض، وصولًا إلى التعامل مع الاعتراضات والتفاوض وإغلاق الصفقات. كما يتابع العملاء بعد البيع، ويوثق التفاعلات والفرص داخل CRM، ويراقب أداءه مقابل الأهداف البيعية. قد يعمل في المبيعات الداخلية أو الميدانية أو البيع المباشر، وفي بيئات B2B أو B2C أو Retail حسب طبيعة الشركة والمنتج.",
      focus: "محاور العمل الأساسية",
      focusItems: [
        "البحث عن العملاء المحتملين وبناء قوائم فرص البيع.",
        "التواصل مع العملاء عبر المكالمات والبريد والاجتماعات والزيارات.",
        "تأهيل العملاء وفهم احتياجاتهم وميزانياتهم وتوقيت الشراء.",
        "شرح المنتجات والخدمات وربط مزاياها بالقيمة التي يحتاجها العميل.",
        "إعداد عروض الأسعار والمقترحات التجارية وتقديم عروض المنتجات.",
        "التعامل مع اعتراضات العملاء والتفاوض على شروط البيع.",
        "متابعة العملاء وإدارة الفرص داخل Sales Pipeline وCRM.",
        "إغلاق الصفقات وتحقيق الأهداف البيعية وتقديم تقارير الأداء.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "يركز Sales Representative على تنفيذ عملية البيع والتواصل مع العملاء وتحويل الفرص إلى صفقات فعلية. يختلف عن Sales Manager الذي يقود فريق المبيعات ويضع الأهداف ويتابع الأداء، وعن Business Development Representative الذي يركز غالبًا على توليد وتأهيل الفرص الأولية وفتح محادثات تجارية جديدة. وقد تتداخل المسؤوليات حسب حجم الشركة ونموذج المبيعات.",
      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "قنوات ومجتمعات لمتابعة تقنيات البيع وتطوير مهارات التواصل والتفاوض وإدارة العملاء.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل مندوب المبيعات",
      dayIntro:
        "تختلف المهام اليومية حسب مجال البيع وطبيعة العملاء، لكنها تشمل عادة البحث عن العملاء والتواصل والمتابعة وتقديم العروض وإدارة الفرص وتحقيق الأهداف البيعية.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام يومية مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يعرض الملف المهارات والمصادر والأدوات والتطبيقات العملية المرتبطة بدور مندوب المبيعات.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم تنظيم بيانات التخصص داخل مكتبة الأدوار.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Sales",
      level: "Professional Level",
      title: "Sales Representative",
      arabicTitle: "Sales Representative",
      intro:
        "Responsible for engaging with prospective and existing customers, understanding their needs, presenting suitable products or services, managing sales opportunities, and closing deals to achieve sales targets.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Overview",
      roleSummaryText:
        "A Sales Representative handles day-to-day selling activities, from prospecting and customer outreach to lead qualification, needs discovery, product presentations, proposals, objection handling, negotiation, and deal closing. The role also involves following up with customers, documenting interactions and opportunities in a CRM, and tracking performance against sales targets. Sales Representatives may work in inside sales, field sales, or direct sales environments, serving B2B or B2C customers depending on the company and its business model.",
      focus: "Core Areas of Work",
      focusItems: [
        "Researching prospective customers and building sales opportunity lists.",
        "Engaging customers through calls, emails, meetings, and in-person visits.",
        "Qualifying leads and understanding customer needs, budgets, and buying timelines.",
        "Presenting products and services by connecting features to customer value.",
        "Preparing quotations and proposals and delivering product demonstrations.",
        "Handling customer objections and negotiating sales terms.",
        "Managing follow-ups and sales opportunities through a CRM and sales pipeline.",
        "Closing deals, achieving sales targets, and reporting performance.",
      ],
      organize: "Role Responsibilities",
      organizeText:
        "A Sales Representative focuses on executing the sales process, engaging customers, and converting opportunities into actual deals. This differs from a Sales Manager, who leads the sales team, sets targets, and monitors performance, and from a Business Development Representative, who typically focuses on generating and qualifying early-stage opportunities and initiating new business conversations. Responsibilities may overlap depending on the company's size and sales model.",
      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Channels and communities for learning sales techniques and improving communication, negotiation, and customer management skills.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day as a Sales Representative",
      dayIntro:
        "Daily activities vary by sales industry and customer type, but commonly include prospecting, outreach, follow-ups, presentations, opportunity management, and achieving sales targets.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the Junior level yet.",
      noDaysSenior: "No daily tasks have been added for the Senior level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile covers the skills, sources, tools, and practical activities associated with the Sales Representative role.",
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
      "[Sales Representative] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-sales-representative",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Sales Representative] Failed to register profile.");
    return;
  }

  console.info("[Sales Representative] Profile registered successfully.");
})();
