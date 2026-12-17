(() => {
  "use strict";

  /* =========================================================
   * 1. Business Development DATA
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
          note: "محتوى عملي عن Business Development وLead Generation وProspecting وإدارة علاقات العملاء.",
        },
        {
          id: "youtube-2",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "شرح CRM وإدارة الفرص التجارية والمبيعات وبناء علاقات العملاء.",
        },
        {
          id: "youtube-3",
          title: "Gong",
          url: "https://www.youtube.com/@Gong",
          note: "تحليل مكالمات البيع والاجتماعات التجارية والتعامل مع الاعتراضات وتحسين المحادثات مع العملاء.",
        },
        {
          id: "youtube-4",
          title: "Alex Hormozi",
          url: "https://www.youtube.com/@AlexHormozi",
          note: "أفكار عن اكتساب العملاء والعروض التجارية وتطوير الإيرادات ونمو الشركات.",
        },
        {
          id: "youtube-5",
          title: "Y Combinator",
          url: "https://www.youtube.com/@ycombinator",
          note: "محتوى عن اكتشاف الأسواق والعملاء وتطوير الشراكات ونمو الشركات الناشئة.",
        },
        {
          id: "youtube-6",
          title: "SaaStr",
          url: "https://www.youtube.com/@SaaStr",
          note: "خبرات عملية في تطوير الأعمال والشراكات والمبيعات ونمو شركات SaaS.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/HubSpot/",
          note: "محتوى عن جذب العملاء وإدارة العلاقات والتسويق والمبيعات.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "مستجدات وأفكار حول CRM والمبيعات وإدارة الحسابات التجارية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "نصائح مرئية عن نمو الأعمال والتواصل التجاري وجذب العملاء.",
        },
        {
          id: "instagram-2",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "محتوى عن المبيعات وعلاقات العملاء والتحول الرقمي.",
        },
        {
          id: "instagram-3",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "أفكار عن الاجتماعات التجارية والتفاوض وتحسين أداء الفرق التجارية.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "محتوى قصير عن التسويق والمبيعات وتطوير الأعمال.",
        },
        {
          id: "tiktok-2",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "مفاهيم سريعة عن CRM وإدارة العملاء والعمليات التجارية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع مهني للعاملين في Revenue وSales وBusiness Development وتبادل الخبرات.",
        },
        {
          id: "community-2",
          title: "Pavilion",
          url: "https://www.joinpavilion.com/",
          note: "مجتمع مهني لقادة وممارسي المبيعات والنمو وتطوير الأعمال.",
        },
        {
          id: "community-3",
          title: "Modern Sales Pros",
          url: "https://www.modernsaleshq.com/",
          note: "مجتمع لمناقشة عمليات المبيعات وتطوير الأداء التجاري وبناء الفرق.",
        },
        {
          id: "community-4",
          title: "Reddit - r/sales",
          url: "https://www.reddit.com/r/sales/",
          note: "نقاشات وتجارب عملية عن Prospecting والتواصل مع العملاء والتفاوض وإدارة الفرص.",
        },
        {
          id: "community-5",
          title: "Startup Grind",
          url: "https://www.startupgrind.com/",
          note: "مجتمع عالمي للتواصل مع رواد الأعمال واستكشاف فرص التعاون والشراكات.",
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
        title: "HubSpot Academy - Inbound Sales",
        url: "https://academy.hubspot.com/courses/inbound-sales",
        note: "تعلم تحديد العملاء المحتملين والتواصل معهم وفهم احتياجاتهم وتقديم الحلول المناسبة خلال عملية البيع.",
      },
      {
        id: "knowledge-2",
        title: "HubSpot Academy - Sales Hub Software",
        url: "https://academy.hubspot.com/courses/hubspot-sales-hub-software",
        note: "تعلم استخدام أدوات المبيعات وإدارة جهات الاتصال والمهام والصفقات والتقارير داخل CRM.",
      },
      {
        id: "knowledge-3",
        title: "Salesforce Trailhead - Prospecting to Improve Sales",
        url: "https://trailhead.salesforce.com/content/learn/modules/prospecting-to-improve-sales",
        note: "تعلم البحث عن العملاء المحتملين وبناء قائمة فرص تجارية وتحديد الحسابات المناسبة للتواصل.",
      },
      {
        id: "knowledge-4",
        title: "Salesforce Trailhead - Prospecting Contact Strategy",
        url: "https://trailhead.salesforce.com/content/learn/modules/prospecting-contact-strategy",
        note: "تعلم إعداد استراتيجية التواصل مع العملاء وصياغة رسائل البريد الصوتي والإلكتروني والتعامل مع ردود العملاء.",
      },
      {
        id: "knowledge-5",
        title: "LinkedIn Sales Navigator Learning Center",
        url: "https://training.sales.linkedin.com/",
        note: "تعلم البحث عن العملاء والشركات وصناع القرار وبناء قوائم Leads وAccounts وتنظيم أنشطة المتابعة.",
      },
      {
        id: "knowledge-6",
        title: "LinkedIn Sales Prospecting Toolkit",
        url: "https://business.linkedin.com/sales-solutions/b2b-sales-prospecting/the-sales-prospecting-toolkit",
        note: "مراجع عملية لتحديد الأشخاص المؤثرين داخل الشركات المستهدفة وبناء علاقات مهنية والوصول إلى الحسابات المناسبة.",
      },
      {
        id: "knowledge-7",
        title: "RAIN Group - Sales Training",
        url: "https://www.raingroup.com/",
        note: "تعلم البيع الاستشاري والتواصل مع العملاء وفهم احتياجاتهم وتطوير العلاقات التجارية والتفاوض.",
      },
      {
        id: "knowledge-8",
        title: "Sandler Training",
        url: "https://www.sandler.com/",
        note: "منهجيات تأهيل العملاء وإدارة اجتماعات الاكتشاف والتعامل مع الاعتراضات وبناء عملية بيع منظمة.",
      },
      {
        id: "knowledge-9",
        title: "Gong - Sales Resources",
        url: "https://www.gong.io/resources/",
        note: "محتوى عن تحليل محادثات العملاء وتحسين الاجتماعات التجارية ومتابعة الفرص وزيادة فعالية التواصل.",
      },
      {
        id: "knowledge-10",
        title: "Pipedrive - Sales Blog",
        url: "https://www.pipedrive.com/en/blog",
        note: "مقالات عن Prospecting وإدارة Pipeline ومتابعة العملاء وإعداد العروض التجارية وتنظيم عملية البيع.",
      },
      {
        id: "knowledge-11",
        title: "Strategyzer - Business Model Canvas",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "فهم نموذج العمل والقيمة المقدمة للعملاء والشركاء ومصادر الإيرادات والتكاليف.",
      },
      {
        id: "knowledge-12",
        title: "Y Combinator - Startup Library",
        url: "https://www.ycombinator.com/library",
        note: "مراجع عن اكتساب العملاء وتطوير الشراكات واختبار الأسواق وبناء العلاقات التجارية للشركات الناشئة.",
      },
      {
        id: "knowledge-13",
        title: "Harvard Business Review",
        url: "https://hbr.org/",
        note: "مقالات ودراسات عن التفاوض وإدارة العلاقات التجارية والاستراتيجية والنمو وتطوير الأعمال.",
      },
      {
        id: "knowledge-14",
        title: "McKinsey - Marketing & Sales",
        url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales",
        note: "دراسات عن نمو الإيرادات واستراتيجيات اكتساب العملاء والأسواق والمبيعات وتحسين الأداء التجاري.",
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
          title: "Prospecting",
          year: null,
          url: "",
          note: "البحث المنظم عن شركات وعملاء محتملين من خلال الأدلة التجارية والمعارض والإحالات والعلاقات المهنية، وتجهيز قوائم الجهات المناسبة للتواصل.",
        },
        {
          id: "before-2",
          title: "Ideal Customer Profile (ICP)",
          year: null,
          url: "",
          note: "تحديد مواصفات الشركة المثالية المستهدفة حسب المجال وحجم النشاط والموقع والميزانية والاحتياجات ومدى ملاءمة الخدمة لها.",
        },
        {
          id: "before-3",
          title: "Lead Qualification",
          year: null,
          url: "",
          note: "تقييم العملاء المحتملين حسب احتياجهم وميزانيتهم وصلاحية اتخاذ القرار والتوقيت المتوقع للشراء ومدى توافقهم مع العرض التجاري.",
        },
        {
          id: "before-4",
          title: "Lead Generation",
          year: null,
          url: "",
          note: "توليد فرص عملاء جدد من خلال البحث المباشر والتوصيات والفعاليات والشبكات المهنية وقنوات التسويق والتواصل التجاري.",
        },
        {
          id: "before-5",
          title: "Cold Calling",
          year: null,
          url: "",
          note: "الاتصال بشركات أو أشخاص لم يسبق لهم طلب الخدمة، بهدف التعريف بالعرض التجاري وفهم احتياجاتهم وتحديد إمكانية عقد اجتماع.",
        },
        {
          id: "before-6",
          title: "Cold Email Outreach",
          year: null,
          url: "",
          note: "كتابة وإرسال رسائل بريد إلكتروني مخصصة للعملاء والشركات المستهدفة، مع توضيح سبب التواصل والقيمة المقترحة وخطوة المتابعة.",
        },
        {
          id: "before-7",
          title: "LinkedIn Outreach",
          year: null,
          url: "",
          note: "التواصل المهني مع صناع القرار ومديري الشركات عبر LinkedIn، وبناء علاقات أولية وتحويل المحادثات إلى اجتماعات وفرص تجارية.",
        },
        {
          id: "before-8",
          title: "Sales Qualification Frameworks",
          year: null,
          url: "",
          note: "استخدام أطر مثل BANT لتقييم الميزانية والسلطة الشرائية والاحتياج والتوقيت، وتحديد أولوية متابعة كل Lead.",
        },
        {
          id: "before-9",
          title: "Discovery Calls",
          year: null,
          url: "",
          note: "إجراء مكالمات اكتشاف لفهم نشاط العميل ومشكلاته وأهدافه الحالية وطريقة اتخاذ القرار، وتحديد مدى ملاءمة الحل المقدم.",
        },
        {
          id: "before-10",
          title: "Sales Pitch",
          year: null,
          url: "",
          note: "تقديم عرض تجاري مختصر ومقنع يربط بين احتياج العميل والحل المقترح والقيمة والنتائج المتوقعة.",
        },
        {
          id: "before-11",
          title: "Objection Handling",
          year: null,
          url: "",
          note: "التعامل مع اعتراضات العملاء المتعلقة بالسعر والتوقيت والثقة والمنافسين وأولوية الاحتياج، من خلال فهم سبب الاعتراض وتقديم رد مناسب.",
        },
        {
          id: "before-12",
          title: "Follow-up Management",
          year: null,
          url: "",
          note: "تنظيم المتابعات بعد المكالمات والاجتماعات وإرسال المعلومات المطلوبة وتسجيل الخطوة التالية دون إزعاج العميل أو ترك الفرصة دون متابعة.",
        },
        {
          id: "before-13",
          title: "Pipeline Management",
          year: null,
          url: "",
          note: "تحديث مراحل الفرص التجارية من أول تواصل حتى الإغلاق، وتسجيل قيمة الصفقة واحتمالية نجاحها والإجراء التالي وتاريخ المتابعة.",
        },
        {
          id: "before-14",
          title: "Proposal Preparation",
          year: null,
          url: "",
          note: "تجهيز المقترحات التجارية وعروض الأسعار حسب احتياجات العميل، مع توضيح نطاق الخدمة والتكلفة والجدول الزمني وشروط التنفيذ.",
        },
        {
          id: "before-15",
          title: "Negotiation",
          year: null,
          url: "",
          note: "مناقشة الأسعار والشروط التجارية ونطاق الخدمة والخصومات ومواعيد التسليم للوصول إلى اتفاق مناسب للطرفين ضمن صلاحيات الشركة.",
        },
        {
          id: "before-16",
          title: "Deal Closing",
          year: null,
          url: "",
          note: "إدارة الخطوات النهائية لتحويل الفرصة إلى صفقة، والتأكد من موافقة العميل على العرض والشروط واستكمال المستندات والتوقيعات.",
        },
        {
          id: "before-17",
          title: "CRM Data Management",
          year: null,
          url: "",
          note: "تسجيل بيانات العملاء والشركات وسجل الاتصالات والاجتماعات والصفقات والمهام القادمة، مع الحفاظ على دقة واكتمال البيانات.",
        },
        {
          id: "before-18",
          title: "Sales Performance Tracking",
          year: null,
          url: "",
          note: "متابعة عدد العملاء المحتملين والتواصلات والاجتماعات والفرص المؤهلة والصفقات المغلقة مقارنة بالأهداف اليومية والأسبوعية والشهرية.",
        },
        {
          id: "before-19",
          title: "Lead Response Time",
          year: null,
          url: "",
          note: "قياس متوسط الوقت بين وصول استفسار العميل وأول رد من فريق تطوير الأعمال، لمتابعة سرعة الاستجابة للعملاء المحتملين.",
        },
        {
          id: "before-20",
          title: "Lead-to-Meeting Conversion Rate",
          year: null,
          url: "",
          note: "قياس نسبة العملاء المحتملين الذين وافقوا على عقد اجتماع: (عدد الاجتماعات المحجوزة ÷ عدد العملاء المحتملين الذين تم التواصل معهم) × 100.",
        },
        {
          id: "before-21",
          title: "Meeting-to-Opportunity Conversion Rate",
          year: null,
          url: "",
          note: "قياس نسبة الاجتماعات التي تحولت إلى فرص تجارية مؤهلة: (عدد الفرص المؤهلة ÷ عدد الاجتماعات المنعقدة) × 100.",
        },
        {
          id: "before-22",
          title: "Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الصفقات الناجحة من إجمالي الصفقات المغلقة: (عدد الصفقات الرابحة ÷ إجمالي الصفقات الرابحة والخاسرة) × 100.",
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
          note: "قياس متوسط المدة من دخول الفرصة التجارية إلى الـPipeline حتى إغلاقها بنجاح أو خسارتها، حسب طريقة إعداد التقرير.",
        },
        {
          id: "before-25",
          title: "Quota Attainment",
          year: null,
          url: "",
          note: "قياس نسبة تحقيق الهدف البيعي المحدد: (قيمة المبيعات المحققة ÷ هدف المبيعات) × 100.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تنظيم قوائم العملاء وتحليل بيانات الفرص وإعداد تقارير الأداء ومتابعة مؤشرات تطوير الأعمال باستخدام المعادلات والجداول وPivot Tables.",
        },
        {
          id: "tool-2",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة الحسابات والفرص التجارية والأنشطة البيعية ومراحل الصفقات وتقارير الأداء داخل CRM متكامل.",
        },
        {
          id: "tool-3",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "إجراء اجتماعات اكتشاف الاحتياجات والعروض التقديمية ومناقشات الشراكات عن بُعد.",
        },
        {
          id: "tool-4",
          title: "Pipedrive",
          year: 2010,
          url: "https://www.pipedrive.com/",
          note: "تنظيم فرص الأعمال ومراحل البيع وتسجيل الاجتماعات والاتصالات ومتابعة الصفقات والمهام القادمة.",
        },
        {
          id: "tool-5",
          title: "Zoho CRM",
          year: 2005,
          url: "https://www.zoho.com/crm/",
          note: "إدارة بيانات العملاء والـ Leads والصفقات والتذكيرات وسير العمل التجاري.",
        },
        {
          id: "tool-6",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد ومشاركة قوائم Prospecting وجداول متابعة العملاء والفرص والتقارير مع الفريق.",
        },
        {
          id: "tool-7",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل اتجاهات البحث والاهتمام بالمنتجات والخدمات ومقارنة الطلب بين الأسواق.",
        },
        {
          id: "tool-8",
          title: "Crunchbase",
          year: 2007,
          url: "https://www.crunchbase.com/",
          note: "البحث عن الشركات الناشئة والمستثمرين ومعلومات التمويل والنمو لاكتشاف فرص الأعمال.",
        },
        {
          id: "tool-9",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل المواقع والمنافسين والزيارات الرقمية ومصادر الجمهور لفهم الفرص السوقية.",
        },
        {
          id: "tool-10",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "تنظيم مهام المتابعة ومبادرات تطوير الأعمال وتوزيع المسؤوليات ومواعيد تنفيذ الأنشطة التجارية.",
        },
        {
          id: "tool-11",
          title: "Hunter.io",
          year: 2015,
          url: "https://hunter.io/",
          note: "البحث عن عناوين البريد الإلكتروني المهنية والتحقق منها لدعم التواصل مع الشركات المستهدفة.",
        },
        {
          id: "tool-12",
          title: "PandaDoc",
          year: 2011,
          url: "https://www.pandadoc.com/",
          note: "إنشاء عروض الأسعار والمقترحات التجارية وإرسالها للعملاء ومتابعة تفاعلهم معها.",
        },
        {
          id: "tool-13",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنظيم مواعيد الاجتماعات التجارية ومشاركة روابط الحجز وتقليل المراسلات الخاصة بتحديد المواعيد.",
        },
        {
          id: "tool-14",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "إدارة العملاء المحتملين وجهات الاتصال والصفقات ومهام التواصل والمتابعة داخل Pipeline منظم.",
        },
        {
          id: "tool-15",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الشركات والعملاء المحتملين وصناع القرار وبناء قوائم الحسابات المستهدفة.",
        },
        {
          id: "tool-16",
          title: "Apollo.io",
          year: 2015,
          url: "https://www.apollo.io/",
          note: "البحث عن الشركات وجهات الاتصال التجارية وتجهيز قوائم Prospecting وتنظيم أنشطة التواصل.",
        },
        {
          id: "tool-17",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء لوحات متابعة لمؤشرات الأداء ومعدلات تحويل الفرص ومصادر العملاء والإيرادات.",
        },
        {
          id: "tool-18",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم أبحاث الشركات المستهدفة وملاحظات الاجتماعات وخطط المتابعة وقواعد بيانات الشراكات.",
        },
        {
          id: "tool-19",
          title: "Dealroom",
          year: 2013,
          url: "https://dealroom.co/",
          note: "اكتشاف الشركات والأسواق والقطاعات الناشئة وتحليل منظومات الأعمال وفرص التعاون.",
        },
        {
          id: "tool-20",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تخطيط رحلات تطوير الأعمال ورسم خرائط الشراكات والعمليات التجارية وتنظيم جلسات العصف الذهني.",
        },
        {
          id: "tool-21",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال المستندات والاتفاقيات التجارية للتوقيع الإلكتروني ومتابعة حالة التوقيع.",
        },
        {
          id: "tool-22",
          title: "Loom",
          year: 2016,
          url: "https://www.loom.com/",
          note: "تسجيل عروض وشروحات قصيرة وإرسال تحديثات مرئية للعملاء والشركاء وأعضاء الفريق.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في البحث الأولي عن الشركات والأسواق، وتجهيز رسائل Cold Email مخصصة، وصياغة أسئلة Discovery Calls، وتلخيص ملاحظات الاجتماعات وإعداد مسودات العروض التجارية. يجب التحقق من بيانات الشركات ومعلومات الاتصال من مصادر موثوقة.",
        },
        {
          id: "ai-2",
          title: "Clay",
          year: 2017,
          url: "https://www.clay.com/",
          note: "إثراء بيانات الشركات وجهات الاتصال وربط مصادر متعددة لبناء قوائم Prospecting، مع استخدام إمكانات الذكاء الاصطناعي لتخصيص رسائل التواصل وأتمتة أبحاث العملاء المحتملين.",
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
        title: "Build a Target Company List",
        note: "أنشئ قائمة بالشركات المستهدفة في قطاع محدد، وحدد حجمها وموقعها ونشاطها ومدى توافقها مع خدمات أو منتجات الشركة.",
      },
      {
        id: "practice-2",
        title: "Define an Ideal Customer Profile",
        note: "حدد مواصفات الشركات الأنسب للتعامل معها من حيث القطاع والحجم والاحتياجات والميزانية والقدرة على اتخاذ القرار.",
      },
      {
        id: "practice-3",
        title: "Research Target Accounts",
        note: "حلل الشركات المستهدفة قبل التواصل معها، واجمع معلومات عن منتجاتها وتوسعها وتحدياتها وأخبارها التجارية.",
      },
      {
        id: "practice-4",
        title: "Identify Key Decision Makers",
        note: "حدد الأشخاص المسؤولين عن قرارات الشراء أو الشراكات داخل الشركة، مثل Business Development Manager وHead of Operations وCEO حسب طبيعة الصفقة.",
      },
      {
        id: "practice-5",
        title: "Build a Prospect Database",
        note: "أنشئ قاعدة بيانات للعملاء والشركاء المحتملين تتضمن بيانات التواصل والقطاع ومصدر الفرصة وحالة المتابعة.",
      },
      {
        id: "practice-6",
        title: "Create a Prospecting Strategy",
        note: "ضع خطة للوصول إلى العملاء المحتملين باستخدام LinkedIn والبريد الإلكتروني والمكالمات والإحالات والشبكات المهنية.",
      },
      {
        id: "practice-7",
        title: "Write a Business Outreach Email",
        note: "اكتب رسالة تواصل تجارية قصيرة توضح سبب التواصل والقيمة المحتملة وتقترح خطوة تالية واضحة دون استخدام رسائل عامة.",
      },
      {
        id: "practice-8",
        title: "Prepare a LinkedIn Outreach Sequence",
        note: "جهز سلسلة تواصل مهنية تبدأ بطلب اتصال مناسب، ثم رسالة تعريفية، ثم متابعة تقدم سببًا واضحًا لاستكمال الحوار.",
      },
      {
        id: "practice-9",
        title: "Conduct a Business Discovery Call",
        note: "نفذ مكالمة استكشافية لفهم احتياجات الشركة وأهدافها والتحديات الحالية وطريقة اتخاذ القرار قبل تقديم أي عرض.",
      },
      {
        id: "practice-10",
        title: "Qualify a Business Opportunity",
        note: "قيّم الفرصة من حيث الاحتياج الحقيقي والميزانية والتوقيت وصاحب القرار ومدى توافقها مع إمكانيات الشركة.",
      },
      {
        id: "practice-11",
        title: "Prepare a Business Meeting Brief",
        note: "جهز ملخصًا قبل الاجتماع يتضمن معلومات العميل وأهداف المقابلة والأسئلة المهمة والنتيجة المطلوبة.",
      },
      {
        id: "practice-12",
        title: "Present a Value Proposition",
        note: "قدم قيمة الشركة بطريقة مرتبطة بمشكلة العميل ونتائج التعاون المتوقعة بدلًا من الاكتفاء بسرد الخدمات والمميزات.",
      },
      {
        id: "practice-13",
        title: "Develop a Business Proposal",
        note: "أعد مقترحًا تجاريًا يوضح نطاق التعاون والأهداف والقيمة المقدمة والمسؤوليات والجدول الزمني والشروط الأساسية.",
      },
      {
        id: "practice-14",
        title: "Prepare a Partnership Proposal",
        note: "صمم مقترح شراكة يوضح ما يقدمه كل طرف والمنافع المشتركة وطريقة التعاون وتوزيع المسؤوليات.",
      },
      {
        id: "practice-15",
        title: "Evaluate a Potential Business Partner",
        note: "قيّم الشريك المحتمل من حيث السمعة والملاءمة الاستراتيجية والقدرات التشغيلية والوصول إلى العملاء والمخاطر.",
      },
      {
        id: "practice-16",
        title: "Map a Partnership Opportunity",
        note: "حدد فرص التعاون بين شركتين، مثل تبادل العملاء أو التوزيع أو التكامل بين الخدمات أو الحملات المشتركة.",
      },
      {
        id: "practice-17",
        title: "Prepare a Commercial Presentation",
        note: "أنشئ عرضًا تجاريًا موجهًا لصانع القرار يوضح المشكلة والفرصة والحل المقترح والعائد المتوقع والخطوات التالية.",
      },
      {
        id: "practice-18",
        title: "Handle Commercial Objections",
        note: "تدرب على التعامل مع اعتراضات مثل السعر المرتفع أو عدم وضوح العائد أو وجود مورد حالي أو عدم مناسبة التوقيت.",
      },
      {
        id: "practice-19",
        title: "Negotiate Business Terms",
        note: "تدرب على التفاوض حول الأسعار ونطاق العمل والمدة وشروط الدفع والالتزامات مع الحفاظ على قيمة الصفقة.",
      },
      {
        id: "practice-20",
        title: "Build a Follow-up Plan",
        note: "أنشئ جدول متابعة لكل فرصة يحدد آخر تواصل والموضوع المفتوح والمسؤول عن الخطوة القادمة وتاريخ المتابعة.",
      },
      {
        id: "practice-21",
        title: "Manage a Business Development Pipeline",
        note: "نظم الفرص في مراحل واضحة مثل New Prospect وContacted وQualified وMeeting وProposal وNegotiation وWon أو Lost.",
      },
      {
        id: "practice-22",
        title: "Update CRM Records",
        note: "سجل بيانات العملاء والاجتماعات والملاحظات والأنشطة والفرص التجارية في CRM مع تحديث المرحلة والقيمة المتوقعة.",
      },
      {
        id: "practice-23",
        title: "Prepare a Deal Progress Report",
        note: "أنشئ تقريرًا يوضح الصفقات المفتوحة وقيمتها ومرحلتها والعقبات والخطوة القادمة واحتمالية إتمام كل فرصة.",
      },
      {
        id: "practice-24",
        title: "Analyze Business Development KPIs",
        note: "حلل عدد الفرص الجديدة والاجتماعات ومعدل التأهيل والتحول إلى عروض والصفقات المكتسبة ومتوسط مدة إتمام الصفقة.",
      },
      {
        id: "practice-25",
        title: "Research a New Market Segment",
        note: "ادرس قطاعًا جديدًا وحدد حجم الفرصة والعملاء المحتملين والمنافسين ومتطلبات الدخول والعوائق التجارية.",
      },
      {
        id: "practice-26",
        title: "Identify Cross-selling Opportunities",
        note: "راجع احتياجات العملاء الحاليين وحدد خدمات أو منتجات إضافية يمكن تقديمها بما يتوافق مع احتياجاتهم الفعلية.",
      },
      {
        id: "practice-27",
        title: "Coordinate a Sales Handover",
        note: "جهز تسليمًا منظمًا للفرصة إلى فريق المبيعات أو الحسابات أو التنفيذ، يشمل احتياجات العميل والوعود التجارية والنطاق المتفق عليه.",
      },
      {
        id: "practice-28",
        title: "Coordinate with Marketing",
        note: "اعمل مع فريق التسويق على تحديد القطاعات المستهدفة وتحسين جودة العملاء المحتملين ومشاركة ملاحظات السوق.",
      },
      {
        id: "practice-29",
        title: "Prepare a Partnership Performance Review",
        note: "قيّم نتائج شراكة قائمة من حيث العملاء المحالون والإيرادات والأنشطة المشتركة والالتزامات والفرص المستقبلية.",
      },
      {
        id: "practice-30",
        title: "Conduct a Win-Loss Analysis",
        note: "راجع الصفقات المكتسبة والمفقودة لتحديد أسباب النجاح أو الخسارة المتعلقة بالسعر أو التوقيت أو المنافسة أو جودة العرض.",
      },
      {
        id: "practice-31",
        title: "Create a 30-60-90 Day BD Plan",
        note: "ضع خطة لأول 90 يومًا تشمل فهم المنتج والسوق، وبناء قاعدة العملاء، وبدء التواصل، وتطوير الفرص وتحقيق مؤشرات أداء قابلة للقياس.",
      },
      {
        id: "practice-32",
        title: "Run an End-to-End Business Development Simulation",
        note: "نفذ محاكاة كاملة تبدأ باختيار قطاع مستهدف والبحث عن الشركات والتواصل معها، ثم عقد اجتماع وتأهيل الفرصة وإعداد عرض والتفاوض وتحديث CRM وتسليم الصفقة.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Low Prospect Response Rate",
        note: "عند عدم استجابة الشركات لرسائل التواصل، راجع مدى ملاءمة قائمة العملاء والرسالة والقناة والتوقيت. حسّن التخصيص ووضّح سبب التواصل والقيمة المتوقعة.",
      },
      {
        id: "troubleshooting-2",
        title: "Unqualified Business Leads",
        note: "إذا كانت معظم الفرص لا تمتلك احتياجًا أو ميزانية أو صلاحية لاتخاذ القرار، أضف معايير تأهيل واضحة قبل إدخال الفرصة إلى Pipeline.",
      },
      {
        id: "troubleshooting-3",
        title: "Difficulty Reaching Decision Makers",
        note: "إذا كان التواصل مقتصرًا على موظفين لا يملكون صلاحية القرار، استخدم Stakeholder Mapping وابحث عن أصحاب القرار والمؤثرين داخل الحساب.",
      },
      {
        id: "troubleshooting-4",
        title: "Prospects Do Not Understand the Offer",
        note: "عندما لا يفهم العميل طبيعة العرض، قلل المصطلحات المعقدة واربط الحل بمشكلة تجارية محددة مع مثال واضح على طريقة الاستفادة.",
      },
      {
        id: "troubleshooting-5",
        title: "Discovery Meetings Do Not Reveal Real Needs",
        note: "إذا انتهت الاجتماعات دون فهم كافٍ لاحتياجات العميل، استخدم أسئلة مفتوحة حول الوضع الحالي والتحديات والتأثير والنتائج المطلوبة.",
      },
      {
        id: "troubleshooting-6",
        title: "Meetings Are Not Converting into Opportunities",
        note: "راجع جودة التحضير والاجتماعات ومعايير التأهيل. لا تعتبر كل اجتماع فرصة تجارية قبل التأكد من وجود احتياج مناسب وخطوة تالية متفق عليها.",
      },
      {
        id: "troubleshooting-7",
        title: "Weak Value Proposition",
        note: "إذا لم يظهر العميل اهتمامًا بالعرض، أعد صياغة القيمة بناءً على أولوياته ونتائج الأعمال التي يريد تحقيقها، وليس بناءً على مميزات المنتج فقط.",
      },
      {
        id: "troubleshooting-8",
        title: "Business Proposal Rejection",
        note: "عند رفض المقترح، اطلب معرفة السبب بدقة، وراجع توافق الحل مع احتياجات العميل والتكلفة والنطاق والنتائج المتوقعة.",
      },
      {
        id: "troubleshooting-9",
        title: "Price Objections",
        note: "عندما يرى العميل أن السعر مرتفع، وضح القيمة والعائد ونطاق الخدمة، وافهم ميزانيته. لا تقدم خصمًا قبل تحديد سبب الاعتراض.",
      },
      {
        id: "troubleshooting-10",
        title: "Competitor Offers a Lower Price",
        note: "قارن نطاق العرض والخدمة والدعم والمخاطر والنتائج، وحدد نقاط التميز الحقيقية بدلًا من الدخول في تخفيضات سعرية غير مدروسة.",
      },
      {
        id: "troubleshooting-11",
        title: "Negotiations Have Stalled",
        note: "إذا توقف التفاوض، حدد النقاط العالقة واسأل الطرف الآخر عن العائق الأساسي، ثم اقترح بدائل في النطاق أو الجدول الزمني أو شروط الدفع.",
      },
      {
        id: "troubleshooting-12",
        title: "Prospect Keeps Delaying the Decision",
        note: "حدد سبب التأجيل، والأطراف التي يجب إشراكها، والموعد المتوقع للقرار. اتفق على خطوة محددة بدلًا من تكرار المتابعة دون تقدم.",
      },
      {
        id: "troubleshooting-13",
        title: "No Response After Sending a Proposal",
        note: "نفذ متابعة مهنية تشير إلى المقترح والنقطة التي تحتاج قرارًا، ثم استخدم قناة تواصل مناسبة. إذا استمر غياب التفاعل، أعد تقييم أولوية الفرصة.",
      },
      {
        id: "troubleshooting-14",
        title: "Business Partner Is Not a Good Fit",
        note: "إذا ظهرت فجوة بين أهداف الشركتين أو قدراتهما، أعد تقييم الملاءمة الاستراتيجية والتشغيلية والمالية قبل استثمار موارد إضافية.",
      },
      {
        id: "troubleshooting-15",
        title: "Partnership Responsibilities Are Unclear",
        note: "عندما تختلف الأطراف حول مسؤوليات التنفيذ، وثّق الأدوار والمخرجات والموارد ومؤشرات النجاح ونقاط الاتصال قبل بدء التعاون.",
      },
      {
        id: "troubleshooting-16",
        title: "Partnership Generates Leads but No Revenue",
        note: "راجع جودة الإحالات ومعدل التحويل وسرعة متابعة العملاء وآلية توزيع الفرص. اتفق مع الشريك على مؤشرات أداء تجارية واضحة.",
      },
      {
        id: "troubleshooting-17",
        title: "Business Development Pipeline Is Too Small",
        note: "إذا لم توجد فرص كافية، وسّع البحث إلى شرائح مناسبة جديدة، وزد أنشطة التواصل والإحالات، وراجع قنوات اكتساب الفرص.",
      },
      {
        id: "troubleshooting-18",
        title: "Pipeline Is Full but Deals Are Not Progressing",
        note: "راجع أعمار الفرص ومراحلها وأسباب توقفها. أزل الفرص غير المؤهلة، وحدد لكل فرصة خطوة تالية ومسؤولًا وموعدًا.",
      },
      {
        id: "troubleshooting-19",
        title: "CRM Data Is Incomplete or Inaccurate",
        note: "ضع حقولًا إلزامية للبيانات الأساسية، ووحّد مراحل الفرص، وراجع التكرار والتحديثات بانتظام حتى تعكس التقارير الواقع.",
      },
      {
        id: "troubleshooting-20",
        title: "Inaccurate Deal Forecast",
        note: "لا تعتمد على التوقعات الشخصية وحدها. استخدم أدلة مثل تأكيد الاحتياج والميزانية ومشاركة صانع القرار ووضوح الخطوة القادمة.",
      },
      {
        id: "troubleshooting-21",
        title: "Poor Follow-up Management",
        note: "إذا ضاعت فرص بسبب نسيان المتابعة، استخدم CRM والمهام والتذكيرات، وحدد موعدًا لكل متابعة بناءً على مرحلة العميل وسياق الحوار.",
      },
      {
        id: "troubleshooting-22",
        title: "Marketing Leads Do Not Match Target Accounts",
        note: "عندما تكون Leads التسويق غير مناسبة، شارك فريق Marketing معايير ICP وأسباب رفض الفرص ونتائج التحويل لتحسين الاستهداف.",
      },
      {
        id: "troubleshooting-23",
        title: "Sales and Business Development Responsibilities Overlap",
        note: "إذا حدث تضارب بين الفريقين حول ملكية الفرص، اتفق على حدود المسؤوليات وآلية تسليم العملاء ومَن يتولى التفاوض والإغلاق.",
      },
      {
        id: "troubleshooting-24",
        title: "Internal Teams Cannot Deliver the Proposed Solution",
        note: "إذا اكتشفت أن العرض يتجاوز قدرات التنفيذ، نسّق مع Product وOperations وFinance قبل الالتزام، وعدّل نطاق المقترح بما يمكن تقديمه فعليًا.",
      },
      {
        id: "troubleshooting-25",
        title: "Legal Review Delays the Deal",
        note: "عند تأخر مراجعة الاتفاقية، حدد البنود محل المراجعة واجمع المستندات المطلوبة ونسّق مع Legal دون تقديم وعود أو تعديلات خارج صلاحياتك.",
      },
      {
        id: "troubleshooting-26",
        title: "Unclear Commercial Terms",
        note: "إذا ظهرت خلافات حول الدفع أو التسليم أو مدة الاتفاق، وثّق الشروط التجارية بوضوح واطلب مراجعة الجهات المختصة قبل اعتمادها.",
      },
      {
        id: "troubleshooting-27",
        title: "Business Opportunity Has Low Profitability",
        note: "احسب الإيرادات والتكاليف والموارد المطلوبة ومخاطر التنفيذ. لا تقيّم الفرصة بناءً على حجم الصفقة وحده.",
      },
      {
        id: "troubleshooting-28",
        title: "Existing Partner Relationship Is Becoming Inactive",
        note: "راجع آخر الأنشطة والنتائج مع الشريك، وحدد فرصًا مشتركة جديدة، واتفق على خطة تواصل واجتماعات ومؤشرات أداء.",
      },
      {
        id: "troubleshooting-29",
        title: "Client Expectations Exceed the Agreed Scope",
        note: "ارجع إلى المقترح والاتفاق المعتمد، وحدد ما يدخل ضمن النطاق وما يحتاج إلى تعديل أو اتفاق إضافي بالتنسيق مع الفرق المعنية.",
      },
      {
        id: "troubleshooting-30",
        title: "Business Development Targets Are Not Being Met",
        note: "حلل الأداء حسب مراحل النشاط: عدد الشركات المستهدفة والاستجابات والاجتماعات والفرص المؤهلة والعروض والصفقات المكتسبة. حدد نقطة الضعف وضع خطة تحسين قابلة للقياس.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Business Development Executive
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Daily Targets and Priorities",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يبدأ اليوم بمراجعة أهداف التواصل والاجتماعات والمتابعات والفرص المفتوحة، ثم ترتيب المهام حسب الأولوية والمواعيد.",
        },
        {
          id: "junior-day-2",
          title: "Research Target Companies",
          url: "https://www.linkedin.com/",
          note: "يبحث عن شركات مناسبة في القطاعات المستهدفة، ويجمع معلومات عن أنشطتها وحجمها واحتياجاتها المحتملة.",
        },
        {
          id: "junior-day-3",
          title: "Identify Potential Contacts",
          url: "https://www.linkedin.com/sales/",
          note: "يبحث عن مسؤولي تطوير الأعمال والمبيعات والتشغيل وصناع القرار، ويجمع بيانات التواصل المهنية المتاحة.",
        },
        {
          id: "junior-day-4",
          title: "Build and Update Prospect Lists",
          url: "https://knowledge.hubspot.com/contacts",
          note: "ينظم الشركات والعملاء المحتملين في قوائم مصنفة حسب القطاع والأولوية ومصدر الفرصة ومدى توافقها مع ICP.",
        },
        {
          id: "junior-day-5",
          title: "Execute Outreach Activities",
          url: "https://www.salesforce.com/resources/articles/sales-prospecting/",
          note: "يرسل رسائل تعريفية مخصصة ويتواصل مع العملاء المحتملين عبر القنوات المعتمدة، ويسجل نتائج التواصل.",
        },
        {
          id: "junior-day-6",
          title: "Follow Up with Prospects",
          url: "https://www.salesforce.com/resources/articles/sales-follow-up/",
          note: "يتابع الرسائل والاجتماعات السابقة، ويرد على الاستفسارات الأولية، ويحدد الخطوات التالية بالتنسيق مع المسؤول عن الفرصة.",
        },
        {
          id: "junior-day-7",
          title: "Prepare for Business Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يجمع معلومات عن الشركات التي سيجتمع بها، ويراجع المراسلات السابقة ويجهز الأسئلة والملفات المطلوبة.",
        },
        {
          id: "junior-day-8",
          title: "Attend Discovery Meetings",
          url: "https://www.salesforce.com/resources/articles/sales-discovery/",
          note: "يشارك في الاجتماعات لفهم احتياجات العملاء والتحديات والأهداف، ويدون الملاحظات والنقاط التي تحتاج إلى متابعة.",
        },
        {
          id: "junior-day-9",
          title: "Prepare Meeting Summaries",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يوثق نتائج الاجتماعات والاحتياجات التي ظهرت والاعتراضات والفرص المحتملة والخطوات المتفق عليها.",
        },
        {
          id: "junior-day-10",
          title: "Support Business Proposals",
          url: "https://www.pandadoc.com/blog/business-proposal/",
          note: "يساعد في جمع المعلومات وإعداد العروض التجارية والمقترحات الأولية بالتعاون مع المسؤولين عن التسعير والحلول.",
        },
        {
          id: "junior-day-11",
          title: "Research Potential Partners",
          url: "https://www.strategyzer.com/library",
          note: "يبحث عن شركات يمكن التعاون معها، ويجمع معلومات أولية عن خدماتها وعملائها وانتشارها ومدى توافقها مع أهداف الشركة.",
        },
        {
          id: "junior-day-12",
          title: "Update CRM and Pipeline",
          url: "https://knowledge.hubspot.com/records",
          note: "يسجل المكالمات والاجتماعات والرسائل ويحدّث مراحل الفرص وقيمتها ومواعيد المتابعة والبيانات الناقصة.",
        },
        {
          id: "junior-day-13",
          title: "Coordinate with Internal Teams",
          url: "https://www.atlassian.com/team-playbook",
          note: "يتواصل مع Sales وMarketing وOperations للحصول على معلومات عن الخدمات والأسعار وقدرات التنفيذ واحتياجات العملاء.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Daily Activity Report",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يلخص عدد الشركات التي تم التواصل معها والاجتماعات والمتابعات والفرص الجديدة والعقبات والمهام المطلوبة لليوم التالي.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Business Development Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يراجع نتائج الفريق أو المحفظة المسؤولة عنها من حيث الفرص الجديدة والاجتماعات والتحويلات وقيمة Pipeline والتقدم نحو الأهداف.",
        },
        {
          id: "senior-day-2",
          title: "Prioritize High-Value Opportunities",
          url: "https://www.gartner.com/en/sales/insights/sales-strategy",
          note: "يحدد الفرص ذات القيمة الاستراتيجية والتجارية الأعلى، ويراجع احتمالية نجاحها والموارد المطلوبة والقرارات اللازمة لدفعها.",
        },
        {
          id: "senior-day-3",
          title: "Manage Strategic Client Relationships",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتواصل مع الحسابات المهمة وصناع القرار لمتابعة العلاقات الحالية واكتشاف احتياجات جديدة وتوسيع فرص التعاون.",
        },
        {
          id: "senior-day-4",
          title: "Lead Complex Discovery Meetings",
          url: "https://www.salesforce.com/resources/articles/sales-discovery/",
          note: "يقود الاجتماعات مع العملاء الاستراتيجيين لفهم التحديات التجارية ومتطلبات التنفيذ والميزانيات وآلية اتخاذ القرار.",
        },
        {
          id: "senior-day-5",
          title: "Develop Commercial Proposals",
          url: "https://www.pandadoc.com/blog/business-proposal/",
          note: "يراجع ويطور المقترحات التجارية المعقدة، ويتأكد من توافق القيمة المقدمة والتسعير والنطاق مع احتياجات العميل وربحية الشركة.",
        },
        {
          id: "senior-day-6",
          title: "Negotiate Business Agreements",
          url: "https://www.pon.harvard.edu/",
          note: "يدير المفاوضات التجارية المهمة ويناقش الأسعار وشروط التعاون والالتزامات مع الأطراف المعنية، بالتنسيق مع الإدارة وLegal عند الحاجة.",
        },
        {
          id: "senior-day-7",
          title: "Develop Strategic Partnerships",
          url: "https://www.strategyzer.com/library",
          note: "يبحث عن فرص شراكة ذات قيمة طويلة المدى، ويقود النقاشات مع الشركاء المحتملين حول الأهداف والنموذج التجاري وآلية التنفيذ.",
        },
        {
          id: "senior-day-8",
          title: "Evaluate Partnership Performance",
          url: "https://www.atlassian.com/team-playbook/plays/health-monitor",
          note: "يراجع نتائج الشراكات القائمة ومعدلات الإحالة والتحويل والإيرادات والالتزامات، ويحدد فرص التحسين أو إعادة التفاوض.",
        },
        {
          id: "senior-day-9",
          title: "Analyze Market and Competitor Activity",
          url: "https://www.similarweb.com/",
          note: "يتابع تحركات المنافسين وتغيرات السوق واحتياجات العملاء لتحديد فرص جديدة وتعديل أساليب الوصول إلى الحسابات المستهدفة.",
        },
        {
          id: "senior-day-10",
          title: "Review Pipeline Health and Forecast",
          url: "https://knowledge.hubspot.com/reports/create-reports",
          note: "يراجع تقدم الفرص وقيمتها وأعمارها واحتمالات إغلاقها، ويتحقق من دقة البيانات والتوقعات وأسباب التعطل.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate with Sales and Marketing Leadership",
          url: "https://www.atlassian.com/team-playbook",
          note: "يناقش جودة الفرص وتوزيع المسؤوليات ونتائج الحملات وآلية التسليم بين Business Development وSales لضمان استمرارية دورة العمل.",
        },
        {
          id: "senior-day-12",
          title: "Align Opportunities with Operations and Product",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتأكد من قدرة الفرق الداخلية على تنفيذ الالتزامات المقترحة، ويناقش متطلبات الحلول والتكاليف والموارد قبل اعتماد الاتفاق.",
        },
        {
          id: "senior-day-13",
          title: "Resolve Critical Deal Obstacles",
          url: "https://www.pon.harvard.edu/",
          note: "يتدخل في الفرص المتوقفة أو المفاوضات المعقدة، ويحدد أسباب التعطل ويقود التنسيق للوصول إلى حل تجاري مناسب.",
        },
        {
          id: "senior-day-14",
          title: "Coach and Support Junior Executives",
          url: "https://www.atlassian.com/team-playbook/plays/health-monitor",
          note: "يراجع جودة التواصل والمقترحات والاجتماعات مع أعضاء الفريق، ويقدم توجيهًا عمليًا لتحسين التأهيل والتفاوض وإدارة الفرص.",
        },
        {
          id: "senior-day-15",
          title: "Review Business Development KPIs",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يحلل معدلات الاستجابة والتأهيل والتحويل ومتوسط دورة الصفقة وقيمة الفرص والإيرادات الناتجة لتحديد نقاط التحسين.",
        },
        {
          id: "senior-day-16",
          title: "Present Business Growth Opportunities",
          url: "https://www.strategyzer.com/library",
          note: "يعرض على الإدارة فرص التوسع والشراكات والقطاعات الجديدة مدعومة ببيانات السوق والتكاليف والعائد المتوقع والمخاطر.",
        },
        {
          id: "senior-day-17",
          title: "Oversee Deal Handover and Execution Readiness",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتأكد من تسليم الصفقات المكتسبة إلى Sales أو Account Management أو Operations بمعلومات دقيقة عن الاتفاق والاحتياجات والالتزامات.",
        },
        {
          id: "senior-day-18",
          title: "Plan the Next Business Development Cycle",
          url: "https://www.strategyzer.com/library",
          note: "يحدد أولويات الفترة القادمة والقطاعات المستهدفة والشراكات المحتملة والأهداف ومؤشرات الأداء وخطة تطوير العلاقات التجارية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Prospect and Market Research",
          description:
            "استخدام AI للبحث عن الشركات والعملاء المحتملين وصناع القرار وتجهيز معلومات التواصل التجاري.",
          days: [
            {
              id: "bde-ai-research-1",
              title: "AI Ideal Customer Profile Research",
              url: "https://chatgpt.com/",
              note: "يحلل بيانات أفضل العملاء الحاليين لاستخراج خصائص Ideal Customer Profile مثل القطاع وحجم الشركة والاحتياج والميزانية والسوق الجغرافي.",
            },
            {
              id: "bde-ai-research-2",
              title: "AI Target Company Discovery",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن شركات مطابقة لمعايير الاستهداف ويجمع معلومات عن نشاطها وخدماتها وأسواقها وفرص التعاون المحتملة.",
            },
            {
              id: "bde-ai-research-3",
              title: "AI Decision Maker Identification",
              url: "https://www.linkedin.com/sales/",
              note: "يساعد في تحديد الأشخاص والأدوار المؤثرة في قرار الشراء أو التعاون، مثل CEO وHead of Sales وProcurement Manager وBusiness Development Manager.",
            },
            {
              id: "bde-ai-research-4",
              title: "AI Prospect Pain Point Research",
              url: "https://www.g2.com/",
              note: "يحلل مراجعات المنتجات ومناقشات العملاء والمعلومات المتاحة لاكتشاف المشكلات التي يمكن أن تقدم الشركة حلولًا لها.",
            },
            {
              id: "bde-ai-research-5",
              title: "AI Competitor Research",
              url: "https://www.similarweb.com/",
              note: "يدرس المنافسين وعروضهم وأسواقهم وقنوات وصولهم للعملاء، ويساعد في اكتشاف نقاط التميز والفرص التجارية.",
            },
            {
              id: "bde-ai-research-6",
              title: "AI Contact and Prospect Enrichment",
              url: "https://www.apollo.io/",
              note: "يساعد في إثراء بيانات الشركات وجهات الاتصال بالمعلومات المهنية المتاحة، والتحقق من البيانات الناقصة قبل استخدامها.",
            },
            {
              id: "bde-ai-research-7",
              title: "AI Prospect Personalization Research",
              url: "https://chatgpt.com/",
              note: "يحلل المعلومات المتاحة عن كل شركة ليقترح مدخلًا مناسبًا للتواصل ورسالة مرتبطة باحتياج حقيقي بدل الرسائل العامة.",
            },
            {
              id: "bde-ai-research-8",
              title: "AI Business Opportunity Signals",
              url: "https://www.google.com/alerts",
              note: "يتابع إشارات مثل توسع الشركات أو إطلاق منتجات جديدة أو دخول أسواق جديدة أو تعيين قيادات، لاكتشاف توقيت مناسب للتواصل.",
            },
          ],
        },

        analysis: {
          title: "AI Prospect and Deal Analysis",
          description:
            "تحليل جودة العملاء المحتملين ومراحل الفرص وأداء التواصل والصفقات.",
          days: [
            {
              id: "bde-ai-analysis-1",
              title: "AI Lead Qualification",
              url: "https://www.hubspot.com/products/sales",
              note: "يقيم العملاء المحتملين وفق معايير مثل الاحتياج والميزانية والسلطة الشرائية والتوقيت ومدى توافقهم مع ICP.",
            },
            {
              id: "bde-ai-analysis-2",
              title: "AI Lead Scoring",
              url: "https://knowledge.hubspot.com/scoring",
              note: "يساعد في بناء نموذج نقاط لتحديد أولوية العملاء اعتمادًا على خصائصهم وتفاعلهم وسلوكهم، مع اختبار النموذج على نتائج فعلية.",
            },
            {
              id: "bde-ai-analysis-3",
              title: "AI Outreach Response Analysis",
              url: "https://chatgpt.com/",
              note: "يحلل ردود العملاء على الرسائل ويصنفها إلى اهتمام أو اعتراض أو طلب معلومات أو عدم ملاءمة أو عدم استجابة.",
            },
            {
              id: "bde-ai-analysis-4",
              title: "AI Discovery Meeting Analysis",
              url: "https://otter.ai/",
              note: "يحلل ملاحظات الاجتماعات لاستخراج الاحتياجات والميزانية والاعتراضات وصناع القرار ومعايير الشراء والخطوة التالية.",
            },
            {
              id: "bde-ai-analysis-5",
              title: "AI Sales Pipeline Analysis",
              url: "https://knowledge.hubspot.com/reports/create-reports",
              note: "يحلل الفرص حسب المرحلة والقيمة ومدة البقاء ومعدل التحويل، ويكشف الصفقات التي تحتاج متابعة أو تدخلًا.",
            },
            {
              id: "bde-ai-analysis-6",
              title: "AI Deal Probability Analysis",
              url: "https://www.salesforce.com/products/einstein/overview/",
              note: "يساعد في تقدير احتمالية تقدم الصفقة أو إغلاقها اعتمادًا على البيانات التاريخية وسلوك الفرصة، وليس مجرد تخمين غير مدعوم.",
            },
            {
              id: "bde-ai-analysis-7",
              title: "AI Objection Analysis",
              url: "https://chatgpt.com/",
              note: "يصنف اعتراضات العملاء مثل السعر والتوقيت والثقة والمنافسة وعدم وضوح القيمة، ويقترح طرقًا مناسبة لمعالجتها.",
            },
            {
              id: "bde-ai-analysis-8",
              title: "AI Proposal Performance Analysis",
              url: "https://www.pandadoc.com/",
              note: "يساعد في تحليل حالة العروض التجارية ومراحل مراجعتها وأسباب تأخر الموافقة، ومقارنة نتائج العروض السابقة.",
            },
            {
              id: "bde-ai-analysis-9",
              title: "AI Business Development KPI Analysis",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يحلل أنشطة التواصل ومعدلات الرد والاجتماعات المؤهلة والتحويل ومتوسط دورة الصفقة وقيمة الفرص.",
            },
          ],
        },

        production: {
          title: "AI Business Development Content and Documents",
          description:
            "إنتاج مخرجات التواصل التجاري والاجتماعات والمقترحات وتقارير الصفقات.",
          days: [
            {
              id: "bde-ai-production-1",
              title: "AI Personalized Outreach Emails",
              url: "https://chatgpt.com/",
              note: "يجهز رسائل تعريفية مخصصة لكل شركة وفق نشاطها واحتياجها المحتمل والقيمة التي يمكن تقديمها لها.",
            },
            {
              id: "bde-ai-production-2",
              title: "AI LinkedIn Outreach Messages",
              url: "https://www.linkedin.com/",
              note: "يكتب مسودات رسائل LinkedIn وConnection Requests مناسبة للدور المهني والطرف المستهدف وسياق التواصل.",
            },
            {
              id: "bde-ai-production-3",
              title: "AI Follow-up Sequence Writing",
              url: "https://chatgpt.com/",
              note: "يجهز تسلسلات متابعة مختلفة حسب مرحلة التواصل، مع مراعاة عدم تكرار الرسالة أو إرسال متابعات مزعجة.",
            },
            {
              id: "bde-ai-production-4",
              title: "AI Discovery Question Preparation",
              url: "https://www.salesforce.com/resources/articles/sales-discovery/",
              note: "يجهز أسئلة لاكتشاف احتياجات العميل وأهدافه وميزانيته والتحديات ومعايير اتخاذ القرار.",
            },
            {
              id: "bde-ai-production-5",
              title: "AI Meeting Brief and Minutes",
              url: "https://otter.ai/",
              note: "يجهز ملخصًا قبل الاجتماع ويحول الملاحظات بعده إلى قرارات واحتياجات واعتراضات ومهام ومسؤوليات.",
            },
            {
              id: "bde-ai-production-6",
              title: "AI Business Proposal Drafting",
              url: "https://www.pandadoc.com/",
              note: "ينشئ مسودة عرض تجاري تشمل المشكلة والحل والقيمة المقدمة ونطاق العمل والتسعير والمخرجات والشروط المعتمدة.",
            },
            {
              id: "bde-ai-production-7",
              title: "AI Commercial Presentation",
              url: "https://gamma.app/",
              note: "ينشئ عرضًا تقديميًا يساعد في شرح خدمات الشركة والحل المقترح والقيمة التجارية والخطوات التالية للعميل.",
            },
            {
              id: "bde-ai-production-8",
              title: "AI Negotiation Preparation",
              url: "https://chatgpt.com/",
              note: "يجهز نقاط التفاوض والاعتراضات المحتملة والبدائل والأسئلة، مع الالتزام بحدود الأسعار والصلاحيات المعتمدة.",
            },
            {
              id: "bde-ai-production-9",
              title: "AI Deal Handover Document",
              url: "https://www.notion.com/",
              note: "يجهز مستند تسليم الصفقة إلى Sales أو Account Management أو Operations يتضمن الاتفاق والاحتياجات والوعود والالتزامات والمخاطر.",
            },
            {
              id: "bde-ai-production-10",
              title: "AI Daily and Weekly Activity Reports",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يحول بيانات CRM والأنشطة اليومية إلى تقارير منظمة عن التواصل والاجتماعات والفرص والتحويلات والمتابعات المتأخرة.",
            },
          ],
        },

        automation: {
          title: "AI Business Development Workflow Automation",
          description:
            "أتمتة عمليات البحث والتواصل والمتابعة وتحديث CRM والتقارير.",
          days: [
            {
              id: "bde-ai-automation-1",
              title: "Automated Prospect Collection",
              url: "https://n8n.io/",
              note: "يبني Workflow لجمع بيانات الشركات من مصادر مسموح بها وتخزينها في قائمة Prospecting منظمة.",
            },
            {
              id: "bde-ai-automation-2",
              title: "AI Prospect Classification",
              url: "https://n8n.io/",
              note: "يصنف الشركات حسب القطاع والحجم والملاءمة والأولوية باستخدام معايير واضحة.",
            },
            {
              id: "bde-ai-automation-3",
              title: "Automated Lead Enrichment",
              url: "https://www.apollo.io/",
              note: "يربط بيانات العملاء والشركات بمصادر إثراء البيانات لتقليل السجلات الناقصة والمكررة.",
            },
            {
              id: "bde-ai-automation-4",
              title: "AI Outreach Draft Generation",
              url: "https://n8n.io/",
              note: "ينشئ مسودة رسالة مخصصة عند إضافة شركة جديدة إلى قائمة التواصل، ثم يرسلها إلى المسؤول للمراجعة.",
            },
            {
              id: "bde-ai-automation-5",
              title: "Automated Follow-up Scheduling",
              url: "https://n8n.io/",
              note: "ينشئ مهام متابعة وتذكيرات حسب تاريخ آخر تواصل وحالة الفرصة وقواعد المتابعة المعتمدة.",
            },
            {
              id: "bde-ai-automation-6",
              title: "Automated Email Classification",
              url: "https://www.make.com/",
              note: "يصنف رسائل العملاء الواردة إلى اهتمام أو استفسار أو اعتراض أو طلب اجتماع أو عدم ملاءمة، ويقترح الإجراء التالي.",
            },
            {
              id: "bde-ai-automation-7",
              title: "Automated CRM Updates",
              url: "https://knowledge.hubspot.com/records",
              note: "يحدث بيانات الأنشطة وملاحظات التواصل والمهام في CRM بعد مراجعتها والتأكد من صحة المعلومات.",
            },
            {
              id: "bde-ai-automation-8",
              title: "Meeting-to-CRM Workflow",
              url: "https://n8n.io/",
              note: "يحول مخرجات الاجتماعات إلى ملخص ومهام ومواعيد متابعة وتحديثات مقترحة لسجل العميل.",
            },
            {
              id: "bde-ai-automation-9",
              title: "Pipeline Alerts and Reporting",
              url: "https://n8n.io/",
              note: "يرسل تنبيهات عند تأخر المتابعة أو توقف صفقة أو وجود بيانات ناقصة، ويجهز ملخصًا دوريًا للأداء.",
            },
          ],
        },

        appBuilder: {
          title: "AI Business Development App Builder",
          description:
            "بناء تطبيقات صغيرة لتنظيم عمليات البحث والتأهيل والتواصل وإدارة الفرص.",
          days: [
            {
              id: "bde-ai-app-1",
              title: "Prospect Management App",
              url: "https://lovable.dev/",
              note: "يبني تطبيقًا لإدارة الشركات المستهدفة وبيانات الاتصال ومصدر الفرصة وحالة البحث والتواصل.",
            },
            {
              id: "bde-ai-app-2",
              title: "Lead Qualification Dashboard",
              url: "https://bolt.new/",
              note: "ينشئ لوحة لتقييم العملاء المحتملين وترتيبهم حسب معايير ICP والاحتياج والميزانية والتوقيت.",
            },
            {
              id: "bde-ai-app-3",
              title: "Outreach Sequence Generator",
              url: "https://lovable.dev/",
              note: "يبني أداة لإنشاء مسودات رسائل البريد وLinkedIn والمتابعات حسب نوع الشركة ومرحلة التواصل.",
            },
            {
              id: "bde-ai-app-4",
              title: "Discovery Meeting Assistant",
              url: "https://replit.com/",
              note: "ينشئ أداة لتجهيز أسئلة الاجتماعات وتسجيل الإجابات واستخراج الاحتياجات والخطوات التالية.",
            },
            {
              id: "bde-ai-app-5",
              title: "Business Development Pipeline Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يعرض الفرص حسب المرحلة والقيمة والقطاع ومصدر الفرصة وتاريخ آخر نشاط والموعد المتوقع.",
            },
            {
              id: "bde-ai-app-6",
              title: "Proposal Generator",
              url: "https://lovable.dev/",
              note: "ينشئ مسودة مقترح تجاري من بيانات العميل والحل والتسعير ونطاق العمل المعتمد.",
            },
            {
              id: "bde-ai-app-7",
              title: "Deal Follow-up Tracker",
              url: "https://bolt.new/",
              note: "ينظم المتابعات والمواعيد والمهام والاعتراضات والخطوات المطلوبة لكل صفقة.",
            },
            {
              id: "bde-ai-app-8",
              title: "Business Development KPI Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يعرض مؤشرات الأداء اليومية والأسبوعية مثل عدد الاتصالات ومعدل الرد والاجتماعات المؤهلة ومعدل التحويل.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Business Development Executive Agent",
          description:
            "وكيل يساعد مسؤول تطوير الأعمال في تنفيذ دورة العمل اليومية من البحث عن Prospect إلى تجهيز الصفقة ومتابعتها.",
          days: [
            {
              id: "bde-agent-single-1",
              title: "Prospecting Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يبحث عن الشركات المطابقة لمعايير الاستهداف ويجهز قوائم Prospect مع بيانات المصدر ومدى الملاءمة.",
            },
            {
              id: "bde-agent-single-2",
              title: "Company Research Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "ينشئ Company Profile يتضمن نشاط الشركة وخدماتها وأسواقها واحتياجاتها المحتملة.",
            },
            {
              id: "bde-agent-single-3",
              title: "Lead Qualification Agent",
              url: "https://www.hubspot.com/products/sales",
              note: "يطبق معايير التأهيل على بيانات العملاء المحتملين ويحدد الأولوية وأسباب التقييم.",
            },
            {
              id: "bde-agent-single-4",
              title: "Decision Maker Research Agent",
              url: "https://www.linkedin.com/sales/",
              note: "يساعد في تحديد أصحاب القرار والأدوار المؤثرة ويجهز خريطة جهات الاتصال.",
            },
            {
              id: "bde-agent-single-5",
              title: "Outreach Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجهز رسائل تواصل مخصصة ومسارات متابعة مختلفة حسب سياق العميل ومرحلة الفرصة.",
            },
            {
              id: "bde-agent-single-6",
              title: "Email and Response Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يصنف ردود العملاء ويستخرج الاهتمام والاعتراضات والطلبات ويقترح الرد أو الإجراء التالي.",
            },
            {
              id: "bde-agent-single-7",
              title: "Meeting Preparation Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجمع تاريخ الشركة والمراسلات والفرصة ويجهز أجندة الاجتماع والأسئلة التجارية.",
            },
            {
              id: "bde-agent-single-8",
              title: "Meeting Intelligence Agent",
              url: "https://otter.ai/",
              note: "يحول ملاحظات الاجتماعات إلى ملخص منظم واحتياجات واعتراضات وقرارات ومهام متابعة.",
            },
            {
              id: "bde-agent-single-9",
              title: "Proposal Preparation Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجهز مسودة العرض التجاري بناءً على متطلبات العميل ونطاق الخدمات والأسعار المعتمدة.",
            },
            {
              id: "bde-agent-single-10",
              title: "Deal Follow-up Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يراقب المهام والمواعيد والردود والصفقات المتوقفة، ويقترح المتابعة المناسبة لكل فرصة.",
            },
            {
              id: "bde-agent-single-11",
              title: "CRM Operations Agent",
              url: "https://www.hubspot.com/products/sales",
              note: "يجهز تحديثات سجلات الشركات والاتصالات والفرص والأنشطة في CRM وفق الصلاحيات.",
            },
            {
              id: "bde-agent-single-12",
              title: "Deal Handover Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجهز ملف تسليم الصفقة للفريق المسؤول عن التنفيذ أو إدارة الحساب، مع تسجيل النطاق والاتفاق والالتزامات.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Business Development Executive System",
          description:
            "مجموعة وكلاء متخصصة تتعاون في تنفيذ دورة تطوير الأعمال اليومية، من اكتشاف الشركات حتى تسليم الصفقة.",
          agents: {
            prospectingAgent: {
              title: "Prospecting Agent",
              description:
                "يبحث عن الشركات والعملاء المحتملين ويبني قوائم الاستهداف.",
              days: [
                {
                  id: "bde-multi-prospect-1",
                  title: "Target Company Discovery",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن شركات جديدة مطابقة للقطاع والسوق ومعايير الاستهداف.",
                },
                {
                  id: "bde-multi-prospect-2",
                  title: "Prospect List Building",
                  url: "https://www.apollo.io/",
                  note: "يجمع وينظم بيانات الشركات والعملاء المحتملين من مصادر متاحة ومصرح بها.",
                },
                {
                  id: "bde-multi-prospect-3",
                  title: "Prospect Prioritization",
                  url: "https://chatgpt.com/",
                  note: "يرتب الشركات حسب درجة الملاءمة والأولوية التجارية وأسباب الاختيار.",
                },
              ],
            },

            companyResearchAgent: {
              title: "Company Research Agent",
              description:
                "يجمع معلومات الشركات ويجهز ملفات بحث تساعد في التواصل والاجتماعات.",
              days: [
                {
                  id: "bde-multi-company-1",
                  title: "Company Profile Research",
                  url: "https://www.linkedin.com/",
                  note: "يجمع معلومات عن نشاط الشركة وخدماتها وحجمها وأسواقها.",
                },
                {
                  id: "bde-multi-company-2",
                  title: "Business Needs Identification",
                  url: "https://chatgpt.com/",
                  note: "يستخرج الاحتياجات والتحديات المحتملة من المعلومات المتاحة مع تمييز الحقائق عن الافتراضات.",
                },
                {
                  id: "bde-multi-company-3",
                  title: "Company Research Brief",
                  url: "https://www.notion.com/",
                  note: "يجهز ملخصًا منظمًا عن الشركة لاستخدامه قبل التواصل والاجتماعات.",
                },
              ],
            },

            leadQualificationAgent: {
              title: "Lead Qualification Agent",
              description:
                "يقيّم العملاء المحتملين ويحدد مدى ملاءمتهم وأولوياتهم.",
              days: [
                {
                  id: "bde-multi-qualify-1",
                  title: "ICP Matching",
                  url: "https://chatgpt.com/",
                  note: "يقارن بيانات العميل بمعايير العميل المثالي المعتمدة.",
                },
                {
                  id: "bde-multi-qualify-2",
                  title: "Lead Scoring",
                  url: "https://knowledge.hubspot.com/scoring",
                  note: "يطبق نموذج تقييم العملاء المحتملين ويحدد النقاط وأسبابها.",
                },
                {
                  id: "bde-multi-qualify-3",
                  title: "Qualification Recommendation",
                  url: "https://www.hubspot.com/products/sales",
                  note: "يقترح متابعة العميل أو طلب معلومات إضافية أو استبعاده وفق قواعد التأهيل.",
                },
              ],
            },

            decisionMakerAgent: {
              title: "Decision Maker Research Agent",
              description:
                "يحدد أصحاب القرار والأطراف المؤثرة في الشركات المستهدفة.",
              days: [
                {
                  id: "bde-multi-decision-1",
                  title: "Stakeholder Discovery",
                  url: "https://www.linkedin.com/sales/",
                  note: "يحدد الوظائف والأقسام المرتبطة بقرار الشراء أو التعاون.",
                },
                {
                  id: "bde-multi-decision-2",
                  title: "Stakeholder Mapping",
                  url: "https://chatgpt.com/",
                  note: "ينظم خريطة أصحاب القرار والمستخدمين والمؤثرين والجهات المعنية.",
                },
                {
                  id: "bde-multi-decision-3",
                  title: "Contact Research Brief",
                  url: "https://www.notion.com/",
                  note: "يجهز ملخصًا عن جهات الاتصال المهنية وعلاقتها بالفرصة.",
                },
              ],
            },

            outreachAgent: {
              title: "Outreach Agent",
              description: "يجهز رسائل التواصل والمتابعات التجارية المخصصة.",
              days: [
                {
                  id: "bde-multi-outreach-1",
                  title: "Personalized Email Drafting",
                  url: "https://chatgpt.com/",
                  note: "ينشئ مسودات رسائل بريد مخصصة بناءً على بيانات الشركة والاحتياج المحتمل.",
                },
                {
                  id: "bde-multi-outreach-2",
                  title: "LinkedIn Message Drafting",
                  url: "https://www.linkedin.com/",
                  note: "يجهز رسائل تواصل مهنية مناسبة للدور الوظيفي وسياق العلاقة.",
                },
                {
                  id: "bde-multi-outreach-3",
                  title: "Follow-up Sequence Planning",
                  url: "https://n8n.io/",
                  note: "يقترح خطوات المتابعة ومواعيدها حسب مرحلة التواصل والردود السابقة.",
                },
              ],
            },

            responseManagementAgent: {
              title: "Prospect Response Management Agent",
              description:
                "يحلل ردود العملاء ويجهز الإجراءات والردود المناسبة.",
              days: [
                {
                  id: "bde-multi-response-1",
                  title: "Response Classification",
                  url: "https://platform.openai.com/docs/guides/tools",
                  note: "يصنف الردود إلى اهتمام أو اعتراض أو استفسار أو طلب اجتماع أو عدم ملاءمة.",
                },
                {
                  id: "bde-multi-response-2",
                  title: "Objection Identification",
                  url: "https://chatgpt.com/",
                  note: "يستخرج أسباب الرفض أو التردد ويحدد المعلومات التي تحتاج إلى توضيح.",
                },
                {
                  id: "bde-multi-response-3",
                  title: "Next Response Recommendation",
                  url: "https://chatgpt.com/",
                  note: "يقترح ردًا مناسبًا وخطوة تالية بناءً على سياق المحادثة.",
                },
              ],
            },

            meetingIntelligenceAgent: {
              title: "Meeting Intelligence Agent",
              description: "يجهز الاجتماعات ويلخص مخرجاتها ويوثق الالتزامات.",
              days: [
                {
                  id: "bde-multi-meeting-1",
                  title: "Meeting Preparation",
                  url: "https://chatgpt.com/",
                  note: "يجمع معلومات العميل وسياق الفرصة ويجهز أجندة وأسئلة الاجتماع.",
                },
                {
                  id: "bde-multi-meeting-2",
                  title: "Meeting Notes Analysis",
                  url: "https://otter.ai/",
                  note: "يستخرج الاحتياجات والميزانية والاعتراضات ومعايير اتخاذ القرار من الملاحظات.",
                },
                {
                  id: "bde-multi-meeting-3",
                  title: "Meeting Action Items",
                  url: "https://n8n.io/",
                  note: "يحول نتائج الاجتماع إلى مهام ومسؤوليات ومواعيد متابعة.",
                },
              ],
            },

            proposalAgent: {
              title: "Proposal Preparation Agent",
              description: "يجهز ويراجع مسودات المقترحات والعروض التجارية.",
              days: [
                {
                  id: "bde-multi-proposal-1",
                  title: "Proposal Requirements Analysis",
                  url: "https://chatgpt.com/",
                  note: "يجمع متطلبات العميل ونطاق العمل والأهداف والمخرجات المطلوبة.",
                },
                {
                  id: "bde-multi-proposal-2",
                  title: "Commercial Proposal Drafting",
                  url: "https://www.pandadoc.com/",
                  note: "ينشئ مسودة المقترح التجاري باستخدام المعلومات والأسعار المعتمدة.",
                },
                {
                  id: "bde-multi-proposal-3",
                  title: "Proposal Quality Review",
                  url: "https://chatgpt.com/",
                  note: "يراجع وضوح العرض واكتمال المتطلبات واتساق التفاصيل ويحدد المعلومات الناقصة.",
                },
              ],
            },

            negotiationSupportAgent: {
              title: "Negotiation Support Agent",
              description:
                "يساعد في التحضير للتفاوض ومعالجة الاعتراضات التجارية.",
              days: [
                {
                  id: "bde-multi-negotiation-1",
                  title: "Negotiation Preparation",
                  url: "https://www.pon.harvard.edu/",
                  note: "يجهز الأهداف والبدائل والأسئلة والحدود التجارية المعتمدة.",
                },
                {
                  id: "bde-multi-negotiation-2",
                  title: "Commercial Objection Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحلل اعتراضات السعر والنطاق والتوقيت وشروط التعاون ويقترح طرق التعامل معها.",
                },
                {
                  id: "bde-multi-negotiation-3",
                  title: "Negotiation Summary",
                  url: "https://www.notion.com/",
                  note: "يوثق النقاط المتفق عليها والمعلقة والتنازلات المقترحة والقرارات المطلوبة.",
                },
              ],
            },

            crmOperationsAgent: {
              title: "CRM Operations Agent",
              description:
                "يحافظ على دقة بيانات العملاء والفرص والأنشطة في نظام CRM.",
              days: [
                {
                  id: "bde-multi-crm-1",
                  title: "CRM Record Updates",
                  url: "https://knowledge.hubspot.com/records",
                  note: "يجهز تحديثات سجلات العملاء والاتصالات والأنشطة والفرص.",
                },
                {
                  id: "bde-multi-crm-2",
                  title: "Pipeline Data Validation",
                  url: "https://knowledge.hubspot.com/",
                  note: "يكتشف البيانات الناقصة والمكررة والفرص التي لم يتم تحديثها.",
                },
                {
                  id: "bde-multi-crm-3",
                  title: "Task and Follow-up Tracking",
                  url: "https://n8n.io/",
                  note: "يراقب المهام ومواعيد المتابعة ويجهز التنبيهات اللازمة.",
                },
              ],
            },

            dealHandoverAgent: {
              title: "Deal Handover Agent",
              description:
                "يجهز تسليم الصفقات المكتسبة إلى الفرق المسؤولة عن التنفيذ أو إدارة الحساب.",
              days: [
                {
                  id: "bde-multi-handover-1",
                  title: "Deal Information Consolidation",
                  url: "https://chatgpt.com/",
                  note: "يجمع بيانات العميل والاحتياجات ونطاق الاتفاق والتسعير والمراسلات والقرارات.",
                },
                {
                  id: "bde-multi-handover-2",
                  title: "Commitment and Requirement Checklist",
                  url: "https://www.notion.com/",
                  note: "يجهز قائمة بالالتزامات والوعود والمواعيد والمتطلبات التي يجب أن يعرفها فريق التنفيذ.",
                },
                {
                  id: "bde-multi-handover-3",
                  title: "Handover Documentation",
                  url: "https://www.atlassian.com/team-playbook",
                  note: "ينشئ مستند تسليم منظمًا ويحدد المسؤوليات والمعلومات الناقصة ونقاط المخاطر.",
                },
              ],
            },

            supervisorAgent: {
              title: "Business Development Executive Supervisor Agent",
              description:
                "ينسق بين الوكلاء ويتأكد من اكتمال دورة العمل وجودة البيانات والمخرجات.",
              days: [
                {
                  id: "bde-multi-supervisor-1",
                  title: "Coordinate Prospecting and Research",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يوزع مهام البحث عن الشركات وجمع البيانات وتأهيل العملاء على الوكلاء المتخصصين.",
                },
                {
                  id: "bde-multi-supervisor-2",
                  title: "Validate Lead Qualification Results",
                  url: "https://platform.openai.com/docs/guides/evals",
                  note: "يراجع نتائج التأهيل ويكشف التقييمات غير المدعومة أو البيانات غير المكتملة.",
                },
                {
                  id: "bde-multi-supervisor-3",
                  title: "Coordinate Outreach and Meeting Workflow",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يربط بين نتائج البحث والتواصل والاجتماعات ويضمن تحديث حالة الفرصة.",
                },
                {
                  id: "bde-multi-supervisor-4",
                  title: "Review Proposal and Deal Readiness",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يتحقق من اكتمال بيانات العميل والمقترح التجاري والاعتمادات المطلوبة قبل الانتقال للمرحلة التالية.",
                },
                {
                  id: "bde-multi-supervisor-5",
                  title: "Control Human Approval and Handover",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يحدد القرارات التي تحتاج موافقة المسؤول، ويتأكد من عدم إرسال عروض ملزمة أو اعتماد أسعار أو شروط أو اتفاقيات دون تفويض.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Business Development Executive
     * ----------------------------------------------------- */

    skills: [
      "Business Development",
      "Business Development Strategy",
      "Business Growth",
      "Revenue Generation",
      "New Business Acquisition",
      "Business Opportunity Identification",
      "Market Research",
      "Market Analysis",
      "Market Intelligence",
      "Market Segmentation",
      "Market Expansion",
      "Market Entry Strategy",
      "Competitive Analysis",
      "Industry Research",
      "Business Model Analysis",
      "Business Model Canvas",
      "Commercial Strategy",
      "Go-to-Market Strategy",
      "Strategic Planning",
      "Business Feasibility Analysis",
      "Opportunity Assessment",
      "Ideal Customer Profile (ICP)",
      "Target Account Identification",
      "Account Research",
      "B2B Business Development",
      "B2C Business Development",
      "Enterprise Business Development",
      "Lead Generation",
      "Prospecting",
      "Lead Qualification",
      "Opportunity Qualification",
      "Outbound Outreach",
      "Inbound Opportunity Management",
      "Cold Emailing",
      "Cold Calling",
      "LinkedIn Outreach",
      "Business Networking",
      "Stakeholder Mapping",
      "Decision Maker Identification",
      "Discovery Meetings",
      "Client Needs Analysis",
      "Relationship Building",
      "Client Relationship Management",
      "Strategic Account Development",
      "Partnership Development",
      "Strategic Partnerships",
      "Channel Partnerships",
      "Channel Development",
      "Alliance Management",
      "Partner Identification",
      "Partner Evaluation",
      "Partnership Negotiation",
      "Commercial Negotiation",
      "Contract Coordination",
      "Value Proposition Development",
      "Solution Selling",
      "Consultative Selling",
      "Business Proposal Development",
      "Commercial Presentations",
      "Proposal Writing",
      "Business Communication",
      "Persuasion and Influence",
      "Objection Handling",
      "Negotiation Skills",
      "Sales Pipeline Management",
      "Business Development Pipeline",
      "CRM Management",
      "Opportunity Tracking",
      "Deal Management",
      "Account Management",
      "Upselling and Cross-Selling",
      "Customer Retention",
      "Sales Handover",
      "Revenue Forecasting",
      "Business Development KPIs",
      "Pipeline Conversion Analysis",
      "Partnership Performance Analysis",
      "Market Opportunity Analysis",
      "ROI Analysis",
      "Financial Analysis",
      "Commercial Pricing",
      "Risk Assessment",
      "Performance Reporting",
      "Sales and Marketing Alignment",
      "Cross-Functional Collaboration",
      "Stakeholder Management",
      "Problem-Solving",
      "Analytical Thinking",
      "Decision-Making",
      "Time Management",
      "Prioritization",
      "Adaptability",
      "Microsoft Excel",
      "Google Sheets",
      "Power BI",
      "HubSpot CRM",
      "Salesforce Sales Cloud",
      "Pipedrive",
      "Zoho CRM",
      "Microsoft Dynamics 365",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Crunchbase",
      "Dealroom",
      "Similarweb",
      "Google Trends",
      "Clay",
      "Hunter.io",
      "Gong",
      "Clari",
      "Outreach",
      "Salesloft",
      "Calendly",
      "Zoom",
      "Miro",
      "Notion",
      "DocuSign",
      "PandaDoc",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Business Development Executive باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / تطوير الأعمال",
      level: "المستوى المهني",
      title: "Business Development Executive",
      arabicTitle: "تنفيذي تطوير الأعمال",
      intro:
        "يتولى تنفيذي تطوير الأعمال تنفيذ أنشطة تطوير الفرص التجارية وتحويلها إلى علاقات وصفقات قابلة للنمو. يعمل على البحث عن الشركات والعملاء المحتملين، والتواصل مع صناع القرار، وتأهيل الفرص، وتنظيم الاجتماعات، وإعداد المقترحات التجارية، ومتابعة المفاوضات والشراكات بالتنسيق مع الفرق الداخلية.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ملخص الدور",
      roleSummaryText:
        "Business Development Executive مسؤول عن تنفيذ أنشطة تطوير الأعمال اليومية، بدءًا من البحث عن العملاء والشركات المستهدفة والتواصل معها، وصولًا إلى تأهيل الفرص وتنظيم الاجتماعات وتطوير المقترحات التجارية ومتابعة المفاوضات. يعمل على بناء علاقات مهنية مع العملاء والشركاء المحتملين، وتحديث نظام CRM ومتابعة Pipeline الفرص، والتنسيق مع فرق Sales وMarketing وOperations لضمان انتقال الفرص التجارية إلى خطوات عملية. يركز الدور على تحويل خطط تطوير الأعمال إلى أنشطة ونتائج قابلة للقياس.",

      focus: "مجالات التركيز",
      focusItems: [
        "البحث عن الشركات والعملاء المحتملين وتحديد الحسابات المستهدفة.",
        "تنفيذ أنشطة التواصل التجاري عبر البريد الإلكتروني وLinkedIn والمكالمات.",
        "تحديد صناع القرار وبناء علاقات مهنية معهم.",
        "تأهيل الفرص التجارية وفهم احتياجات العملاء.",
        "تنظيم اجتماعات الاكتشاف والعروض التجارية ومتابعة نتائجها.",
        "إعداد المقترحات التجارية ودعم المفاوضات والاتفاقيات.",
        "تطوير فرص الشراكات ومتابعة العلاقات التجارية.",
        "إدارة Pipeline وتحديث CRM وتحليل مؤشرات الأداء.",
        "التنسيق مع فرق المبيعات والتسويق والتشغيل لتنفيذ الفرص.",
      ],

      organize: "تنظيم المسؤوليات",
      organizeText:
        "Business Development Executive ينفذ أنشطة تطوير الأعمال ويتابع الفرص التجارية والعلاقات والمقترحات والمفاوضات بشكل عملي. أما Business Developer فقد يكون مسمى عامًا لشخص يعمل على اكتشاف فرص النمو وتطوير الأسواق والشراكات، وقد تتداخل المسؤوليات بين المسمّيين حسب الشركة. Sales Executive يركز غالبًا على إدارة عملية البيع وإغلاق الصفقات، بينما Business Development Manager يتولى عادةً تخطيط أنشطة تطوير الأعمال وقيادة الفريق أو إدارة المبادرات والشراكات على نطاق أوسع. لا تعني كلمة Executive بالضرورة مستوى إداريًا أعلى؛ فالمسؤوليات الفعلية تتحدد وفق هيكل الشركة.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "استكشف القنوات والمجتمعات والمراجع المهنية المرتبطة بتطوير الأعمال والتواصل التجاري وإدارة الفرص والشراكات.",
      emptySource: "لا توجد مصادر متاحة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في دور Business Development Executive",
      dayIntro:
        "يتوزع يوم العمل بين البحث عن فرص جديدة والتواصل مع الشركات والعملاء المحتملين، وتجهيز الاجتماعات والمقترحات، ومتابعة المفاوضات وتحديث بيانات الفرص والتنسيق مع الفرق الداخلية.",
      junior: "المستوى الأساسي",
      senior: "المستوى المتقدم",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "اليوم",

      profileNote:
        "يعرض هذا الملف المهارات والمسؤوليات الشائعة لتنفيذي تطوير الأعمال، وقد تختلف طبيعة الدور وحدود صلاحياته حسب القطاع وحجم الشركة وهيكل فريق تطوير الأعمال.",
      tabList: "أقسام ملف التخصص",
      savingNote:
        "يمكنك استخدام هذا الملف لفهم مسؤوليات الدور وتحديد المهارات التي تحتاج إلى تطويرها.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Business Development",
      level: "Professional Level",
      title: "Business Development Executive",
      arabicTitle: "Business Development Executive",
      intro:
        "A Business Development Executive carries out business development activities and turns commercial opportunities into potential relationships and deals. The role involves researching target companies and prospects, reaching decision-makers, qualifying opportunities, arranging meetings, preparing business proposals, and following up on negotiations and partnerships in coordination with internal teams.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "A Business Development Executive is responsible for executing day-to-day business development activities, from researching and contacting target companies to qualifying opportunities, arranging meetings, developing commercial proposals, and following up on negotiations. The role builds professional relationships with potential clients and partners, maintains CRM records and the opportunity pipeline, and coordinates with Sales, Marketing, and Operations teams to move opportunities forward. Its main focus is turning business development plans into measurable activities and outcomes.",

      focus: "Core Focus Areas",
      focusItems: [
        "Researching target companies and identifying potential clients.",
        "Executing commercial outreach through email, LinkedIn, and calls.",
        "Identifying decision-makers and building professional relationships.",
        "Qualifying business opportunities and understanding client needs.",
        "Arranging discovery meetings and commercial presentations.",
        "Preparing business proposals and supporting negotiations and agreements.",
        "Developing partnership opportunities and maintaining business relationships.",
        "Managing the opportunity pipeline, updating CRM, and tracking KPIs.",
        "Coordinating with Sales, Marketing, and Operations to move opportunities forward.",
      ],

      organize: "Role Structure",
      organizeText:
        "A Business Development Executive executes day-to-day business development activities and follows up on opportunities, relationships, proposals, and negotiations. Business Developer is often a broader title for someone identifying growth opportunities and developing markets or partnerships; responsibilities may overlap between the two titles. A Sales Executive typically focuses more directly on managing the sales process and closing deals, while a Business Development Manager usually plans business development activities and leads a team or broader initiatives and partnerships. The word Executive does not automatically indicate a senior management level; actual responsibilities depend on the company's structure.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and professional resources related to business development, commercial outreach, opportunity management, and partnerships.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day as a Business Development Executive",
      dayIntro:
        "Daily work combines researching new opportunities, contacting target companies and prospects, preparing meetings and proposals, following up on negotiations, updating opportunity records, and coordinating with internal teams.",
      junior: "Developing Level",
      senior: "Advanced Level",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Day",

      profileNote:
        "This profile describes common Business Development Executive responsibilities and skills. Actual duties and authority vary by industry, company size, and business development team structure.",
      tabList: "Role Profile Sections",
      savingNote:
        "Use this profile to understand the role's responsibilities and identify the skills you need to develop.",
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
      "[Business Development Executive] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-business-development-executive",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error(
      "[Business Development Executive] Failed to register profile.",
    );
    return;
  }

  console.info(
    "[Business Development Executive] Profile registered successfully.",
  );
})();
