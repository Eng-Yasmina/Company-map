(() => {
  "use strict";

  /* =========================================================
   * 1. Business Developer DATA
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
          note: "محتوى عن Business Development وLead Generation وبناء العلاقات التجارية واستراتيجيات النمو وإدارة العملاء.",
        },
        {
          id: "youtube-2",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "شرح إدارة علاقات العملاء وتطوير الأعمال والـCRM واستراتيجيات التوسع وإدارة الفرص التجارية.",
        },
        {
          id: "youtube-3",
          title: "Y Combinator",
          url: "https://www.youtube.com/@ycombinator",
          note: "محتوى عن بناء الشركات وتطوير نماذج الأعمال واكتشاف الأسواق واختبار فرص النمو وبناء الشراكات.",
        },
        {
          id: "youtube-4",
          title: "SaaStr",
          url: "https://www.youtube.com/@SaaStr",
          note: "خبرات عملية في نمو شركات SaaS وتطوير الأعمال والشراكات والتوسع في الأسواق وعمليات Go-to-Market.",
        },
        {
          id: "youtube-5",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "محتوى عن تطوير العلاقات التجارية والبيع الاستشاري والتفاوض والتسعير وبناء عروض القيمة.",
        },
        {
          id: "youtube-6",
          title: "Alex Hormozi",
          url: "https://www.youtube.com/@AlexHormozi",
          note: "أفكار عملية عن اكتساب العملاء وبناء العروض التجارية وتحسين نماذج الإيرادات وتوسيع الأعمال.",
        },
        {
          id: "youtube-7",
          title: "Business Development Association",
          url: "https://bda-global.org/",
          note: "مرجع مهني لفهم Business Development كوظيفة مستقلة، ومتابعة المعايير والكفاءات والممارسات المهنية.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/HubSpot/",
          note: "محتوى عن التسويق والمبيعات وتوليد الفرص وتحويل العملاء المحتملين إلى فرص تجارية.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "تحديثات وأفكار عن إدارة العلاقات التجارية والتوسع واستخدام التكنولوجيا في تطوير الأعمال.",
        },
        {
          id: "facebook-3",
          title: "Y Combinator",
          url: "https://www.facebook.com/ycombinator/",
          note: "محتوى عن تأسيس الشركات ونماذج الأعمال واكتشاف الفرص وبناء الشراكات.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "محتوى مختصر عن نمو الأعمال والتسويق والمبيعات وبناء العلاقات مع العملاء.",
        },
        {
          id: "instagram-2",
          title: "Y Combinator",
          url: "https://www.instagram.com/ycombinator/",
          note: "نصائح ومناقشات عن تطوير الشركات الناشئة والنمو واختبار الأسواق والفرص التجارية.",
        },
        {
          id: "instagram-3",
          title: "SaaStr",
          url: "https://www.instagram.com/saastr/",
          note: "خبرات عن تطوير شركات التكنولوجيا ونمو الإيرادات والشراكات وتوسيع الأسواق.",
        },
        {
          id: "instagram-4",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "محتوى عن بناء العلاقات التجارية والتفاوض وتقديم القيمة وتطوير الخدمات والأعمال.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "مقاطع مختصرة عن اكتساب العملاء والتسويق والمبيعات ونمو الشركات.",
        },
        {
          id: "tiktok-2",
          title: "Alex Hormozi",
          url: "https://www.tiktok.com/@alexhormozi",
          note: "أفكار عن العروض التجارية واكتساب العملاء وتحسين الإيرادات وتوسيع الأعمال.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Business Development Association (BDA)",
          url: "https://bda-global.org/",
          note: "جمعية مهنية متخصصة في Business Development، تقدم معايير وكفاءات ومراجع مهنية وشبكة علاقات للمتخصصين.",
        },
        {
          id: "community-2",
          title: "BDPros",
          url: "https://bdpros.org/",
          note: "مجتمع متخصص في Business Development يشارك الخبرات والمقالات والفيديوهات والموارد المهنية.",
        },
        {
          id: "community-3",
          title: "Pavilion",
          url: "https://www.joinpavilion.com/",
          note: "مجتمع للمتخصصين والقادة في Revenue وGo-to-Market وSales وPartnerships وتطوير الأعمال.",
        },
        {
          id: "community-4",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع يجمع متخصصي المبيعات والتسويق والنمو وRevOps لتبادل الخبرات وفرص التعاون.",
        },
        {
          id: "community-5",
          title: "Startup Grind",
          url: "https://www.startupgrind.com/",
          note: "شبكة عالمية لرواد الأعمال والمتخصصين في الشركات الناشئة، مفيدة لبناء العلاقات واكتشاف فرص الشراكة والنمو.",
        },
        {
          id: "community-6",
          title: "SaaStr Community",
          url: "https://www.saastr.com/",
          note: "مجتمع ومصدر متخصص في نمو شركات SaaS وتطوير الشراكات والمبيعات والتوسع التجاري.",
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
        title: "Business Development Association – BDA Standards",
        url: "https://bda-global.org/standards/",
        note: "مرجع مهني منظم يشرح كفاءات Business Development ومعايير الممارسة المهنية وأطر العمل ومبادئ السلوك المهني.",
      },
      {
        id: "knowledge-2",
        title: "BDA – What Is Business Development?",
        url: "https://bda-global.org/about-bda/what-is-a-business-developer/",
        note: "شرح لطبيعة وظيفة Business Developer ونطاقها، والفرق بين تطوير الأعمال والمبيعات والتسويق والاستراتيجية المؤسسية.",
      },
      {
        id: "knowledge-3",
        title: "BDA – New to Business Development",
        url: "https://bda-global.org/standards/new-to-business-development/",
        note: "مسار للتعرف على المجال ومهاراته الأساسية وإطار BDA Body of Competency and Knowledge والشهادات المهنية.",
      },
      {
        id: "knowledge-4",
        title: "HubSpot Academy",
        url: "https://academy.hubspot.com/",
        note: "دورات مجانية في Inbound Sales وBusiness Growth وLead Generation وCRM وإدارة العملاء والفرص التجارية.",
      },
      {
        id: "knowledge-5",
        title: "HubSpot – Business Development",
        url: "https://blog.hubspot.com/sales/business-development",
        note: "مقالات عملية عن تطوير الأعمال واكتشاف الفرص وبناء العلاقات التجارية وتوسيع قاعدة العملاء.",
      },
      {
        id: "knowledge-6",
        title: "Salesforce – Business Development",
        url: "https://www.salesforce.com/",
        note: "موارد عن إدارة العلاقات التجارية واستخدام CRM وتنظيم الفرص والعملاء وتحسين عمليات النمو.",
      },
      {
        id: "knowledge-7",
        title: "Harvard Business Review – Business Strategy",
        url: "https://hbr.org/topic/strategy",
        note: "مقالات وأبحاث عن الاستراتيجية التنافسية ونماذج الأعمال ودخول الأسواق واتخاذ القرارات التجارية.",
      },
      {
        id: "knowledge-8",
        title: "McKinsey – Growth, Marketing & Sales",
        url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
        note: "أبحاث عن استراتيجيات النمو وتطوير الأسواق واكتشاف فرص الإيرادات وتحسين تجربة العملاء والأداء التجاري.",
      },
      {
        id: "knowledge-9",
        title: "Strategyzer – Business Model Canvas",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "تعلم تحليل وتصميم نماذج الأعمال وتحديد شرائح العملاء وعروض القيمة والشركاء والموارد ومصادر الإيرادات.",
      },
      {
        id: "knowledge-10",
        title: "Y Combinator – Startup Library",
        url: "https://www.ycombinator.com/library",
        note: "مكتبة تعليمية عن بناء الشركات وتحديد العملاء والأسواق واختبار الطلب وتطوير نماذج الأعمال والنمو.",
      },
      {
        id: "knowledge-11",
        title: "SaaStr – Resources",
        url: "https://www.saastr.com/",
        note: "محتوى متخصص في Business Development لشركات SaaS، والشراكات التجارية ونمو الإيرادات والتوسع في الأسواق.",
      },
      {
        id: "knowledge-12",
        title: "MindTools – Strategic Analysis",
        url: "https://www.mindtools.com/",
        note: "أدوات ومفاهيم لتحليل البيئة التنافسية والتخطيط الاستراتيجي وتقييم الفرص واتخاذ القرارات.",
      },
      {
        id: "knowledge-13",
        title: "Coursera – Business Strategy",
        url: "https://www.coursera.org/search?query=business%20strategy",
        note: "دورات أكاديمية ومهنية في تحليل الأسواق والاستراتيجية التنافسية ونماذج الأعمال وتطوير الشركات.",
      },
      {
        id: "knowledge-14",
        title: "LinkedIn Learning – Business Development",
        url: "https://www.linkedin.com/learning/topics/business-development",
        note: "دورات عن تطوير العلاقات التجارية والتفاوض وتحديد الفرص وإدارة الشراكات والتخطيط للنمو.",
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
          note: "وضع استراتيجية نمو للشركة من خلال تحديد الأسواق المستهدفة والعملاء والشركاء المحتملين، وتحديد فرص التوسع ومصادر الإيرادات الجديدة.",
        },
        {
          id: "before-2",
          title: "Market Research",
          year: null,
          url: "",
          note: "دراسة الأسواق وحجم الطلب والاتجاهات والاحتياجات غير المخدومة والعوامل الاقتصادية والتنظيمية التي تؤثر على فرص دخول السوق.",
        },
        {
          id: "before-3",
          title: "Market Segmentation",
          year: null,
          url: "",
          note: "تقسيم السوق إلى شرائح حسب المجال وحجم الشركة والموقع الجغرافي والاحتياجات والقدرة الشرائية، لتحديد الشرائح الأكثر ملاءمة للنشاط التجاري.",
        },
        {
          id: "before-4",
          title: "Competitor Analysis",
          year: null,
          url: "",
          note: "تحليل المنافسين من حيث المنتجات والخدمات والأسعار والعملاء المستهدفين ونقاط القوة والضعف والميزة التنافسية والفرص التي لم يتم استغلالها.",
        },
        {
          id: "before-5",
          title: "Ideal Customer Profile (ICP)",
          year: null,
          url: "",
          note: "تحديد مواصفات الشركة المثالية التي يمكن أن تستفيد من المنتج أو الخدمة، مثل الصناعة وحجم الشركة والموقع والميزانية والتحديات واحتياجات الشراء.",
        },
        {
          id: "before-6",
          title: "Lead Qualification",
          year: null,
          url: "",
          note: "تقييم العملاء المحتملين بناءً على مدى ملاءمتهم للخدمة واحتياجهم والميزانية والسلطة الشرائية والتوقيت المتوقع لاتخاذ القرار.",
        },
        {
          id: "before-7",
          title: "Prospecting & Lead Generation",
          year: null,
          url: "",
          note: "البحث عن شركات وعملاء وشركاء محتملين من خلال الأسواق والمعارض والإحالات والعلاقات المهنية وقنوات التواصل المختلفة، وبناء قوائم فرص مستهدفة.",
        },
        {
          id: "before-8",
          title: "Stakeholder Mapping",
          year: null,
          url: "",
          note: "تحديد صناع القرار والأشخاص المؤثرين داخل الشركات المستهدفة، وفهم أدوارهم وصلاحياتهم وعلاقاتهم بعملية الشراء أو الشراكة.",
        },
        {
          id: "before-9",
          title: "Value Proposition Development",
          year: null,
          url: "",
          note: "صياغة القيمة التي تقدمها الشركة للعميل أو الشريك، وتوضيح المشكلة التي تحلها والمزايا التجارية والنتائج المتوقعة مقارنة بالبدائل.",
        },
        {
          id: "before-10",
          title: "Business Model Analysis",
          year: null,
          url: "",
          note: "تحليل طريقة تحقيق الشركة للإيرادات، والعملاء والقيمة المقدمة والتكاليف والشركاء والقنوات، وتقييم فرص تطوير نموذج العمل.",
        },
        {
          id: "before-11",
          title: "Business Opportunity Assessment",
          year: null,
          url: "",
          note: "تقييم الفرص التجارية بناءً على حجم السوق والطلب المتوقع والربحية والموارد المطلوبة والمخاطر ومدى توافق الفرصة مع استراتيجية الشركة.",
        },
        {
          id: "before-12",
          title: "Partnership Development",
          year: null,
          url: "",
          note: "اكتشاف وبناء علاقات مع شركات ومؤسسات يمكن التعاون معها لتحقيق أهداف مشتركة، مثل التوزيع والتسويق والتكامل التقني وتبادل العملاء.",
        },
        {
          id: "before-13",
          title: "Strategic Alliances",
          year: null,
          url: "",
          note: "تطوير شراكات استراتيجية طويلة الأجل تحقق قيمة للطرفين، وتحديد الأهداف المشتركة والمساهمات والمسؤوليات وآلية قياس نتائج الشراكة.",
        },
        {
          id: "before-14",
          title: "Networking & Relationship Building",
          year: null,
          url: "",
          note: "بناء شبكة علاقات مهنية مع أصحاب الشركات والمستثمرين والعملاء وصناع القرار، وتحويل العلاقات إلى فرص تعاون ونمو تجاري.",
        },
        {
          id: "before-15",
          title: "Business Outreach",
          year: null,
          url: "",
          note: "التواصل مع الشركات والعملاء والشركاء المحتملين من خلال البريد الإلكتروني والمكالمات وLinkedIn، مع تخصيص الرسالة حسب احتياجات كل جهة.",
        },
        {
          id: "before-16",
          title: "Discovery Meetings",
          year: null,
          url: "",
          note: "إدارة اجتماعات اكتشاف الفرص لفهم نشاط الطرف الآخر واحتياجاته ومشكلاته وأهدافه، وتحديد مدى وجود فرصة تعاون أو صفقة تجارية.",
        },
        {
          id: "before-17",
          title: "Negotiation & Deal Structuring",
          year: null,
          url: "",
          note: "التفاوض على الأسعار والشروط التجارية ونطاق التعاون والالتزامات والمقابل المالي، وتصميم اتفاق يحقق قيمة ومصلحة للطرفين.",
        },
        {
          id: "before-18",
          title: "Proposal & Pitch Development",
          year: null,
          url: "",
          note: "إعداد العروض والمقترحات التجارية التي توضح المشكلة والحل والقيمة والتكلفة ونموذج التعاون والخطوات التالية، وتقديمها بطريقة مقنعة.",
        },
        {
          id: "before-19",
          title: "Sales Pipeline Management",
          year: null,
          url: "",
          note: "إدارة الفرص التجارية من مرحلة اكتشاف العميل وحتى التفاوض والإغلاق، وتحديد المرحلة الحالية لكل فرصة والإجراء التالي واحتمالية إتمام الصفقة.",
        },
        {
          id: "before-20",
          title: "Go-to-Market Strategy",
          year: null,
          url: "",
          note: "تخطيط دخول سوق أو إطلاق منتج من خلال تحديد العملاء والقنوات والتسعير والرسائل التسويقية والشركاء والموارد المطلوبة.",
        },
        {
          id: "before-21",
          title: "Business Case Development",
          year: null,
          url: "",
          note: "إعداد دراسة تبرر تنفيذ فرصة أو مشروع تجاري من خلال تحليل التكاليف والإيرادات المتوقعة والعائد والمخاطر والموارد المطلوبة.",
        },
        {
          id: "before-22",
          title: "Financial Feasibility Analysis",
          year: null,
          url: "",
          note: "تقييم الجدوى المالية للفرصة التجارية من خلال تقدير التكاليف والإيرادات وهامش الربح والتدفقات النقدية ونقطة التعادل والعائد المتوقع.",
        },
        {
          id: "before-23",
          title: "Partnership Agreement Management",
          year: null,
          url: "",
          note: "متابعة الاتفاقيات التجارية ومذكرات التفاهم وتحديد نطاق الشراكة والالتزامات والحقوق وآلية توزيع الإيرادات وشروط الإنهاء والتجديد بالتنسيق مع الفريق القانوني.",
        },
        {
          id: "before-24",
          title: "Market Entry Strategy",
          year: null,
          url: "",
          note: "تقييم خيارات دخول سوق جديد، مثل التوزيع أو الشراكة المحلية أو التوسع المباشر، مع دراسة المنافسة والتشريعات والتكاليف والمخاطر.",
        },
        {
          id: "before-25",
          title: "Pipeline Value",
          year: null,
          url: "",
          note: "قياس القيمة المالية الإجمالية للفرص التجارية المفتوحة في مراحل الـ Pipeline، مع التمييز بين القيمة غير المرجحة والقيمة المرجحة باحتمالية الإغلاق.",
        },
        {
          id: "before-26",
          title: "Lead-to-Opportunity Conversion Rate",
          year: null,
          url: "",
          note: "قياس نسبة العملاء المحتملين الذين تحولوا إلى فرص تجارية مؤهلة: (عدد الفرص المؤهلة ÷ إجمالي العملاء المحتملين) × 100.",
        },
        {
          id: "before-27",
          title: "Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الفرص التي تحولت إلى صفقات ناجحة: (عدد الصفقات المغلقة بنجاح ÷ إجمالي الصفقات المغلقة الناجحة والخاسرة) × 100.",
        },
        {
          id: "before-28",
          title: "Average Deal Size",
          year: null,
          url: "",
          note: "حساب متوسط قيمة الصفقات التي تم إغلاقها خلال فترة محددة: إجمالي قيمة الصفقات المغلقة ÷ عدد الصفقات المغلقة.",
        },
        {
          id: "before-29",
          title: "Sales Cycle Length",
          year: null,
          url: "",
          note: "قياس متوسط الوقت اللازم لتحويل الفرصة التجارية إلى صفقة مغلقة، من تاريخ دخولها المرحلة المحددة حتى تاريخ الإغلاق.",
        },
        {
          id: "before-30",
          title: "Revenue Growth Rate",
          year: null,
          url: "",
          note: "قياس نمو الإيرادات مقارنة بفترة سابقة: ((إيرادات الفترة الحالية - إيرادات الفترة السابقة) ÷ إيرادات الفترة السابقة) × 100.",
        },
        {
          id: "before-31",
          title: "Partnership Contribution",
          year: null,
          url: "",
          note: "قياس مساهمة الشراكات في نمو الأعمال من خلال تتبع الإيرادات أو العملاء أو الفرص أو القنوات الجديدة التي نتجت عن كل شراكة.",
        },
        {
          id: "before-32",
          title: "Customer Acquisition Cost (CAC)",
          year: null,
          url: "",
          note: "قياس متوسط تكلفة اكتساب عميل جديد: إجمالي تكاليف المبيعات والتسويق المرتبطة بالاكتساب ÷ عدد العملاء الجدد خلال الفترة، مع توحيد نطاق التكاليف والفترة.",
        },
        {
          id: "before-33",
          title: "Return on Investment (ROI)",
          year: null,
          url: "",
          note: "قياس العائد مقارنة بتكلفة الاستثمار: ((العائد المالي - تكلفة الاستثمار) ÷ تكلفة الاستثمار) × 100.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل الفرص التجارية وإعداد دراسات الجدوى ومقارنة العروض والتكاليف والإيرادات وتوقعات النمو باستخدام المعادلات والجداول وPivot Tables.",
        },
        {
          id: "tool-2",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة الحسابات والفرص والـ Pipeline والتوقعات التجارية والتعاون بين فرق المبيعات وتطوير الأعمال.",
        },
        {
          id: "tool-3",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال وإدارة توقيع الاتفاقيات والعقود ومذكرات التفاهم والمستندات التجارية إلكترونيًا.",
        },
        {
          id: "tool-4",
          title: "Crunchbase",
          year: 2007,
          url: "https://www.crunchbase.com/",
          note: "البحث عن الشركات والأسواق والاستثمارات والمنافسين ومتابعة أخبار التمويل والتوسع واكتشاف فرص الشراكات.",
        },
        {
          id: "tool-5",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل الأسواق الرقمية وحركة المواقع ومصادر الزيارات والمنافسين لتقييم الفرص والقنوات الرقمية.",
        },
        {
          id: "tool-6",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل اتجاهات البحث والاهتمام بالمنتجات والخدمات ومقارنة الطلب بين الأسواق والمناطق.",
        },
        {
          id: "tool-7",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد قوائم العملاء والشركاء ومتابعة فرص التعاون ومشاركة خطط تطوير الأعمال والتقارير مع الفريق.",
        },
        {
          id: "tool-8",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "إدارة مبادرات تطوير الأعمال ومشروعات دخول الأسواق والشراكات ومتابعة المسؤوليات والمواعيد والنتائج.",
        },
        {
          id: "tool-9",
          title: "Pipedrive",
          year: 2010,
          url: "https://www.pipedrive.com/",
          note: "تنظيم فرص الأعمال ومراحل التفاوض ومتابعة الاجتماعات والاتصالات والصفقات المحتملة والتذكيرات.",
        },
        {
          id: "tool-10",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "رسم خرائط الأسواق وأصحاب المصلحة ورحلات العملاء وتخطيط الشراكات ونماذج الأعمال وورش العمل.",
        },
        {
          id: "tool-11",
          title: "PandaDoc",
          year: 2011,
          url: "https://www.pandadoc.com/",
          note: "إعداد ومشاركة عروض الأعمال والمقترحات التجارية والاتفاقيات ومتابعة مراحل مراجعتها واعتمادها.",
        },
        {
          id: "tool-12",
          title: "Dealroom",
          year: 2013,
          url: "https://dealroom.co/",
          note: "تحليل منظومات الشركات الناشئة والأسواق والاستثمارات واكتشاف الشركات سريعة النمو وفرص التعاون والاستثمار.",
        },
        {
          id: "tool-13",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنظيم اجتماعات اكتشاف الفرص والاجتماعات التعريفية ومواعيد التفاوض مع العملاء والشركاء.",
        },
        {
          id: "tool-14",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "إدارة جهات الاتصال والشركات والفرص التجارية ومتابعة العلاقات والأنشطة ومراحل تحويل الفرص إلى عملاء.",
        },
        {
          id: "tool-15",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الشركات وصناع القرار والعملاء المحتملين واكتشاف العلاقات والفرص التجارية الجديدة.",
        },
        {
          id: "tool-16",
          title: "Hunter.io",
          year: 2015,
          url: "https://hunter.io/",
          note: "العثور على عناوين البريد الإلكتروني المهنية والتحقق منها لدعم التواصل مع الشركات والشركاء المحتملين.",
        },
        {
          id: "tool-17",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل بيانات الأسواق والعملاء والإيرادات وبناء لوحات متابعة لمؤشرات النمو وأداء فرص تطوير الأعمال.",
        },
        {
          id: "tool-18",
          title: "Apollo.io",
          year: 2015,
          url: "https://www.apollo.io/",
          note: "اكتشاف الشركات وجهات الاتصال المناسبة وبناء قوائم العملاء المحتملين وتنظيم أنشطة التواصل التجاري.",
        },
        {
          id: "tool-19",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم خطط تطوير الأعمال وقواعد بيانات الشركاء وملاحظات الاجتماعات والفرص التجارية ومتابعة المبادرات.",
        },
        {
          id: "tool-20",
          title: "Clay",
          year: 2017,
          url: "https://www.clay.com/",
          note: "جمع وإثراء بيانات الشركات وجهات الاتصال وربط مصادر البيانات لبناء قوائم فرص تجارية أكثر دقة، مع إمكانات أتمتة وإثراء مدعومة بالذكاء الاصطناعي.",
        },
        {
          id: "tool-21",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل أداء القنوات الرقمية وسلوك العملاء ومصادر التحويل لتحديد فرص تحسين اكتساب العملاء ونمو الأعمال.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "دعم أبحاث السوق وتحليل المنافسين وتلخيص تقارير الشركات، وإعداد مسودات رسائل التواصل التجاري والمقترحات والعروض، والمساعدة في تقييم فرص الشراكات وصياغة أسئلة اجتماعات اكتشاف الاحتياجات. يجب التحقق من البيانات التجارية والأرقام من مصادرها الأصلية.",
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
        title: "Identify New Business Opportunities",
        note: "ابحث عن فرص تجارية جديدة من خلال تحليل السوق واحتياجات العملاء والتغيرات في الصناعة، ثم حدد الفرص التي تتوافق مع منتجات الشركة وقدراتها وأهداف النمو.",
      },
      {
        id: "practice-2",
        title: "Conduct Market Research",
        note: "اجمع بيانات عن حجم السوق ومعدلات النمو والطلب وسلوك العملاء والاتجاهات التجارية، واستخدم النتائج لتحديد الأسواق الأكثر جاذبية.",
      },
      {
        id: "practice-3",
        title: "Build an Ideal Customer Profile",
        note: "حدد مواصفات الشركات أو العملاء الأكثر احتمالًا للاستفادة من عروض الشركة، بناءً على القطاع والحجم والاحتياجات والميزانية والقدرة على اتخاذ القرار.",
      },
      {
        id: "practice-4",
        title: "Analyze Competitors and Market Positioning",
        note: "ادرس المنافسين وعروضهم وأسعارهم ونقاط قوتهم وضعفهم، وحدد الفرص التي يمكن للشركة استغلالها للتميز في السوق.",
      },
      {
        id: "practice-5",
        title: "Build a Target Account List",
        note: "أنشئ قائمة بالشركات المستهدفة وصنّفها حسب حجم الفرصة والأولوية والملاءمة التجارية وإمكانية الوصول إلى أصحاب القرار.",
      },
      {
        id: "practice-6",
        title: "Research Business Decision Makers",
        note: "حدد الأشخاص المؤثرين وصناع القرار داخل الشركات المستهدفة، وافهم أدوارهم واحتياجاتهم والعلاقات التنظيمية بينهم قبل التواصل.",
      },
      {
        id: "practice-7",
        title: "Develop a Business Outreach Strategy",
        note: "صمم خطة تواصل مع العملاء والشركاء المحتملين باستخدام البريد الإلكتروني وLinkedIn والمكالمات والاجتماعات، مع تخصيص الرسائل حسب كل فئة.",
      },
      {
        id: "practice-8",
        title: "Write a Business Introduction Email",
        note: "اكتب رسالة تعريفية قصيرة توضح سبب التواصل والقيمة المحتملة للتعاون، وتربط عرض الشركة باحتياج حقيقي لدى الطرف الآخر.",
      },
      {
        id: "practice-9",
        title: "Conduct a Business Discovery Meeting",
        note: "نفّذ اجتماعًا استكشافيًا لفهم نشاط العميل وأهدافه وتحدياته واحتياجاته والميزانية وآلية اتخاذ القرار، قبل تقديم أي عرض تجاري.",
      },
      {
        id: "practice-10",
        title: "Qualify a Business Opportunity",
        note: "قيّم الفرصة من حيث الاحتياج الحقيقي والملاءمة الاستراتيجية والميزانية والتوقيت وصاحب القرار وإمكانية التنفيذ والقيمة التجارية المتوقعة.",
      },
      {
        id: "practice-11",
        title: "Develop a Value Proposition",
        note: "صغ عرض قيمة يوضح كيف تساعد الشركة العميل على حل مشكلة أو تحقيق نتيجة تجارية، مع توضيح الاختلاف عن البدائل والمنافسين.",
      },
      {
        id: "practice-12",
        title: "Prepare a Business Proposal",
        note: "أنشئ مقترحًا تجاريًا يتضمن فهم الاحتياج والحل المقترح ونطاق التعاون والمخرجات والجدول الزمني والتكلفة والقيمة المتوقعة.",
      },
      {
        id: "practice-13",
        title: "Create a Partnership Proposal",
        note: "جهز مقترح شراكة يوضح أهداف التعاون والقيمة المتبادلة ومسؤوليات كل طرف وآلية تحقيق الإيرادات أو تبادل المنافع ومؤشرات النجاح.",
      },
      {
        id: "practice-14",
        title: "Identify Strategic Partnership Opportunities",
        note: "ابحث عن شركات ومؤسسات يمكن أن يؤدي التعاون معها إلى الوصول إلى عملاء جدد أو أسواق جديدة أو قدرات أو قنوات توزيع إضافية.",
      },
      {
        id: "practice-15",
        title: "Evaluate a Potential Business Partner",
        note: "قيّم الشريك المحتمل من حيث السمعة والملاءمة الاستراتيجية والقدرات التشغيلية والوضع المالي وقاعدة العملاء والمخاطر المحتملة.",
      },
      {
        id: "practice-16",
        title: "Prepare for a Partnership Negotiation",
        note: "حدد أهداف التفاوض والمكاسب المتبادلة والحدود المقبولة والالتزامات المتوقعة ونقاط الخلاف المحتملة قبل الاجتماع مع الشريك.",
      },
      {
        id: "practice-17",
        title: "Negotiate Commercial Terms",
        note: "تدرب على التفاوض حول الأسعار ونسب الإيرادات والعمولات وشروط الدفع والمدة والالتزامات ومستويات الخدمة مع الحفاظ على مصلحة الشركة.",
      },
      {
        id: "practice-18",
        title: "Develop a Market Entry Plan",
        note: "اختر سوقًا جديدًا وادرس الطلب والمنافسة والمتطلبات التنظيمية والقنوات والشركاء والتكاليف، ثم صمم خطة عملية لدخول السوق.",
      },
      {
        id: "practice-19",
        title: "Build a Business Model Canvas",
        note: "حلل نموذج عمل فرصة تجارية باستخدام شرائح العملاء وعروض القيمة والقنوات والشراكات والموارد والأنشطة والتكاليف ومصادر الإيرادات.",
      },
      {
        id: "practice-20",
        title: "Conduct a Business Feasibility Assessment",
        note: "قيّم جدوى فرصة أو مشروع جديد من حيث حجم الطلب والتكاليف والإيرادات المتوقعة والموارد والمخاطر والعائد المحتمل قبل التوصية بالتنفيذ.",
      },
      {
        id: "practice-21",
        title: "Create a Go-to-Market Plan",
        note: "حوّل فرصة تجارية أو منتجًا جديدًا إلى خطة دخول للسوق تشمل الجمهور المستهدف والرسائل والقنوات والتسعير والشركاء والأهداف ومراحل التنفيذ.",
      },
      {
        id: "practice-22",
        title: "Develop a Channel Partnership Strategy",
        note: "حدد قنوات البيع أو التوزيع المناسبة، وابحث عن موزعين ووكلاء وشركاء محتملين، ثم صمم نموذج تعاون يحقق تغطية ونموًا تجاريًا.",
      },
      {
        id: "practice-23",
        title: "Explore Strategic Alliances",
        note: "ابحث عن فرص تعاون بين الشركة ومؤسسات أخرى في مجالات التكنولوجيا أو التوزيع أو التسويق أو تقديم الخدمات، وحدد القيمة التي سيحققها كل طرف.",
      },
      {
        id: "practice-24",
        title: "Manage a Business Development Pipeline",
        note: "نظّم الفرص التجارية حسب مراحلها من الاكتشاف والتأهيل إلى التواصل والاجتماعات والمقترحات والتفاوض والاتفاق، وحدد الخطوة التالية لكل فرصة.",
      },
      {
        id: "practice-25",
        title: "Manage Long-Term Business Relationships",
        note: "أنشئ خطة لمتابعة العملاء والشركاء بعد الاتفاق، تشمل الاجتماعات الدورية وقياس النتائج ومعالجة التحديات واكتشاف فرص تعاون جديدة.",
      },
      {
        id: "practice-26",
        title: "Identify Upselling and Cross-Selling Opportunities",
        note: "حلل احتياجات العملاء الحاليين واكتشف خدمات أو منتجات إضافية يمكن أن تزيد قيمة العلاقة والإيرادات دون تقديم عروض غير مناسبة.",
      },
      {
        id: "practice-27",
        title: "Prepare a Partnership Agreement Handover",
        note: "نسّق مع Legal وFinance وOperations لتوثيق بنود الاتفاق ومسؤوليات الأطراف ومؤشرات الأداء وخطة التنفيذ بعد إتمام التفاوض.",
      },
      {
        id: "practice-28",
        title: "Build a Business Development Dashboard",
        note: "أنشئ لوحة متابعة تعرض الفرص الجديدة والاجتماعات والشراكات المقترحة والصفقات المحتملة وقيمة الـPipeline ومعدلات التحويل ومصادر الفرص.",
      },
      {
        id: "practice-29",
        title: "Measure Business Development Performance",
        note: "حدد مؤشرات مثل عدد الفرص المؤهلة وقيمة الشراكات الجديدة والإيرادات الناتجة عن التعاون ومعدل تحويل الفرص ومدة دورة تطوير الأعمال.",
      },
      {
        id: "practice-30",
        title: "Coordinate with Sales and Marketing Teams",
        note: "ضع آلية تعاون مع Sales وMarketing لتبادل معلومات السوق والعملاء وتحديد الفرص وتوزيع المسؤوليات وتحويل الفرص المؤهلة إلى مسار البيع المناسب.",
      },
      {
        id: "practice-31",
        title: "Present a Business Growth Opportunity",
        note: "جهز عرضًا للإدارة يشرح فرصة نمو محددة، وحجم السوق والاحتياج والحل والشركاء المحتملين والتكاليف والعائد المتوقع والمخاطر والتوصية.",
      },
      {
        id: "practice-32",
        title: "Develop a 90-Day Business Development Plan",
        note: "أنشئ خطة لأول 90 يومًا تشمل دراسة الشركة والسوق، وتحديد العملاء والشركاء المستهدفين، وبناء Pipeline، وإجراء الاجتماعات، واختبار الفرص، وتقديم نتائج قابلة للقياس.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Not Enough Qualified Business Opportunities",
        note: "راجع مصادر اكتشاف الفرص ومعايير اختيار الشركات المستهدفة، وحلل مدى توافق العملاء المحتملين مع ICP، ثم وسّع البحث إلى قطاعات وقنوات مناسبة بدل زيادة عدد الأسماء غير المؤهلة.",
      },
      {
        id: "troubleshooting-2",
        title: "Prospective Clients Do Not Respond",
        note: "راجع دقة بيانات التواصل وملاءمة الشخص المستهدف والرسالة المقدمة، واجعل التواصل مرتبطًا بمشكلة أو فرصة واضحة، واختبر قنوات وتوقيتات مختلفة دون إرسال رسائل متكررة بشكل مزعج.",
      },
      {
        id: "troubleshooting-3",
        title: "Meetings Are Not Converting into Opportunities",
        note: "افحص طريقة إدارة الاجتماعات ومدى وضوح أسئلة الاكتشاف وتأهيل الاحتياج والميزانية وصاحب القرار، وحدد خطوة متابعة واضحة بدل إنهاء الاجتماع دون التزام متبادل.",
      },
      {
        id: "troubleshooting-4",
        title: "Wrong Decision Maker Is Being Contacted",
        note: "ارسم خريطة أصحاب المصلحة داخل الشركة، وحدد المستخدم والمؤثر وصاحب الميزانية وصاحب الموافقة النهائية، ثم عدّل خطة التواصل للوصول إلى الأطراف الصحيحة.",
      },
      {
        id: "troubleshooting-5",
        title: "Business Opportunities Are Poorly Qualified",
        note: "أعد تقييم الفرص وفق الاحتياج والملاءمة والميزانية والتوقيت والسلطة الشرائية والقدرة على التنفيذ، واستبعد الفرص التي لا تمتلك أساسًا تجاريًا واضحًا.",
      },
      {
        id: "troubleshooting-6",
        title: "Potential Partners Do Not See Mutual Value",
        note: "راجع أهداف الطرف الآخر وحوافزه وتحدياته، وأعد صياغة المقترح ليعرض مكاسب متبادلة قابلة للقياس بدل التركيز على فوائد الشركة وحدها.",
      },
      {
        id: "troubleshooting-7",
        title: "Partnership Discussions Are Stalling",
        note: "حدد سبب التعطيل: غياب صاحب القرار أو عدم وضوح النموذج التجاري أو اختلاف التوقعات أو تأخر الموافقات، ثم اتفق مع الطرف الآخر على نقاط محددة وجدول زمني لاستكمال التفاوض.",
      },
      {
        id: "troubleshooting-8",
        title: "Partnership Proposal Is Rejected",
        note: "اطلب فهم أسباب الرفض، وحلل مدى توافق أهداف الطرفين والتوقيت والموارد والعائد المتوقع، ثم عدّل نطاق التعاون أو نموذج الشراكة إذا كانت هناك فرصة حقيقية.",
      },
      {
        id: "troubleshooting-9",
        title: "Partner Expectations Are Unrealistic",
        note: "راجع التوقعات المتعلقة بالإيرادات والعملاء والموارد والنتائج الزمنية، واستخدم بيانات وافتراضات واضحة لإعادة التفاوض على أهداف قابلة للتحقيق.",
      },
      {
        id: "troubleshooting-10",
        title: "Negotiations Are Stuck on Pricing",
        note: "انتقل من مناقشة السعر وحده إلى القيمة والعائد ونطاق العمل وشروط الدفع، وحدد بدائل تجارية تحافظ على هامش الربح ولا تتجاوز صلاحيات الموافقة.",
      },
      {
        id: "troubleshooting-11",
        title: "Competitors Offer More Attractive Deals",
        note: "قارن القيمة الكاملة للعروض والخدمات والنتائج والمخاطر، وحدد عناصر التميز الممكنة مثل الجودة أو السرعة أو الدعم أو التكامل بدل الدخول في خصومات غير مدروسة.",
      },
      {
        id: "troubleshooting-12",
        title: "Market Research Produces Conflicting Results",
        note: "تحقق من مصادر البيانات وتاريخها وتعريفات السوق وحجم العينة، وافصل بين الحقائق والافتراضات، واستخدم أكثر من مصدر قبل اتخاذ قرار تجاري.",
      },
      {
        id: "troubleshooting-13",
        title: "New Market Has Weak Demand",
        note: "راجع افتراضات الطلب واحتياجات العملاء والقوة الشرائية والمنافسة، وأجرِ مقابلات أو اختبارات محدودة للتحقق من السوق قبل زيادة الاستثمار.",
      },
      {
        id: "troubleshooting-14",
        title: "Market Entry Costs Are Higher Than Expected",
        note: "أعد حساب تكاليف التأسيس والتشغيل والتوزيع والتسويق والامتثال، وقارن بدائل الدخول التدريجي أو الشراكة المحلية أو تغيير نموذج التوسع.",
      },
      {
        id: "troubleshooting-15",
        title: "Business Model Is Not Financially Viable",
        note: "راجع مصادر الإيرادات والتكاليف والهوامش وحجم الطلب والافتراضات المالية، وحدد ما إذا كان يمكن تحسين النموذج أو يحتاج إلى تغيير جوهري قبل التنفيذ.",
      },
      {
        id: "troubleshooting-16",
        title: "Potential Partner Has Weak Market Reputation",
        note: "تحقق من سجل الشريك ومراجعات العملاء ومراجع الأعمال السابقة والقدرات التشغيلية والملاءة والمخاطر القانونية، ولا تعتمد على الوعود أو الانطباعات وحدها.",
      },
      {
        id: "troubleshooting-17",
        title: "Partnership Responsibilities Are Unclear",
        note: "وثّق ملكية كل نشاط ومسؤوليات الطرفين ومواعيد التنفيذ ومؤشرات الأداء وآلية التصعيد في اتفاق واضح، ونسّق مع Legal قبل اعتماد الالتزامات.",
      },
      {
        id: "troubleshooting-18",
        title: "Partnership Generates Leads but No Revenue",
        note: "حلل جودة العملاء المحالين وسرعة المتابعة ومعدلات التأهيل والتحويل، وتحقق من توافق الجمهور مع العرض التجاري، ثم عدّل آلية الإحالة أو أوقف القناة غير الفعالة.",
      },
      {
        id: "troubleshooting-19",
        title: "Business Development Pipeline Is Stagnant",
        note: "راجع عمر الفرص والمرحلة الحالية وغياب الخطوات التالية، وحدد ما يحتاج إلى متابعة أو تصعيد أو إغلاق، ثم أعد ترتيب الأولويات حسب القيمة واحتمال النجاح.",
      },
      {
        id: "troubleshooting-20",
        title: "Too Many Opportunities Are Managed at Once",
        note: "استخدم معايير موحدة لترتيب الفرص حسب العائد المحتمل والملاءمة الاستراتيجية واحتمال التنفيذ والموارد المطلوبة، وقلل الوقت المخصص للفرص منخفضة القيمة.",
      },
      {
        id: "troubleshooting-21",
        title: "Sales Team Does Not Follow Up on Qualified Leads",
        note: "اتفق مع Sales على معايير تسليم الفرص وSLA للمتابعة وملكية كل Lead، وأنشئ آلية لمراقبة حالة الفرص وإعادة توجيهها عند عدم اتخاذ إجراء.",
      },
      {
        id: "troubleshooting-22",
        title: "Marketing Leads Do Not Match Business Priorities",
        note: "شارك Marketing في تحديث ICP والقطاعات المستهدفة وعروض القيمة، واتفق على معايير جودة Leads وقِس النتائج من خلال الفرص المؤهلة والإيرادات وليس عدد العملاء المحتملين فقط.",
      },
      {
        id: "troubleshooting-23",
        title: "Internal Teams Cannot Deliver the Proposed Partnership",
        note: "راجع القدرة التشغيلية والتقنية والمالية قبل الالتزام، وحدد الفجوات مع Operations وProduct وFinance، ثم أعد التفاوض على نطاق التنفيذ أو الجدول الزمني.",
      },
      {
        id: "troubleshooting-24",
        title: "Legal Approval Delays a Business Agreement",
        note: "حدد البنود محل الاعتراض والمخاطر القانونية والتجارية، ونسّق مع Legal لتجهيز المستندات والبدائل، مع تجنب تقديم التزامات غير معتمدة للطرف الآخر.",
      },
      {
        id: "troubleshooting-25",
        title: "Business Development Activities Are Not Measurable",
        note: "حدد مؤشرات واضحة لكل مرحلة مثل الفرص المكتشفة والمؤهلة والاجتماعات والمقترحات والشراكات الموقعة والإيرادات الناتجة، وسجّل البيانات في CRM.",
      },
      {
        id: "troubleshooting-26",
        title: "CRM Records Are Incomplete or Outdated",
        note: "راجع بيانات الشركات وجهات الاتصال ومراحل الفرص وآخر تواصل والخطوة التالية، ووحّد قواعد تحديث السجلات لتجنب ضياع العلاقات والفرص.",
      },
      {
        id: "troubleshooting-27",
        title: "Existing Business Relationships Are Becoming Inactive",
        note: "راجع آخر تواصل والنتائج السابقة وأولويات الطرف الآخر، ثم أعد فتح الحوار من خلال تحديث ذي قيمة أو فرصة تعاون جديدة بدل المتابعة العامة المتكررة.",
      },
      {
        id: "troubleshooting-28",
        title: "Business Development and Sales Have Conflicting Priorities",
        note: "وضح الفرق بين اكتشاف وتطوير الفرص وبين إدارة عملية البيع وإغلاقها، واتفق على قواعد تسليم وملكية ومتابعة مشتركة ومؤشرات نجاح متكاملة.",
      },
      {
        id: "troubleshooting-29",
        title: "Business Proposal Does Not Communicate Clear Value",
        note: "أعد صياغة المقترح حول مشكلة العميل والنتيجة المتوقعة والأدلة ونطاق الحل والتكلفة والعائد، واحذف التفاصيل العامة التي لا تساعد في اتخاذ القرار.",
      },
      {
        id: "troubleshooting-30",
        title: "Signed Partnership Does Not Become Operational",
        note: "راجع خطة التنفيذ والموارد والمسؤوليات والاعتمادات والأنظمة المطلوبة، وحدد مسؤول اتصال من كل طرف واجتماعات متابعة ومؤشرات تقيس بدء التعاون وتحقيق النتائج.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Business Developer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Business Development Targets",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يبدأ اليوم بمراجعة أهداف تطوير الأعمال والفرص المفتوحة والاجتماعات المطلوبة، وتحديد أولويات التواصل والمتابعة.",
        },
        {
          id: "junior-day-2",
          title: "Research Target Companies",
          url: "https://www.linkedin.com/",
          note: "يبحث عن شركات مناسبة للعملاء أو الشركاء المحتملين، ويجمع معلومات عن نشاطها وحجمها وأسواقها واحتياجاتها.",
        },
        {
          id: "junior-day-3",
          title: "Identify Business Decision Makers",
          url: "https://www.linkedin.com/sales/",
          note: "يحدد أصحاب القرار والأشخاص المؤثرين في الشركات المستهدفة باستخدام LinkedIn ومواقع الشركات وقواعد بيانات الأعمال.",
        },
        {
          id: "junior-day-4",
          title: "Build and Update Prospect Lists",
          url: "https://knowledge.hubspot.com/contacts",
          note: "ينشئ قوائم الشركات وجهات الاتصال، ويتحقق من دقة البيانات ويصنف الفرص حسب القطاع والأولوية والملاءمة.",
        },
        {
          id: "junior-day-5",
          title: "Conduct Initial Business Outreach",
          url: "https://www.salesforce.com/resources/articles/sales-prospecting/",
          note: "يرسل رسائل تعريفية ويجري اتصالات أولية مع الشركات المستهدفة، بهدف تقديم الشركة وفتح حوار حول فرص التعاون.",
        },
        {
          id: "junior-day-6",
          title: "Prepare for Discovery Meetings",
          url: "https://www.salesforce.com/resources/articles/sales-discovery/",
          note: "يجمع معلومات عن الشركة والطرف المقابل ويجهز أسئلة لفهم الاحتياجات والتحديات والأهداف قبل الاجتماع.",
        },
        {
          id: "junior-day-7",
          title: "Attend Client and Partner Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/customer-interview",
          note: "يشارك في الاجتماعات التجارية، ويدون احتياجات الطرف الآخر والفرص المحتملة والاعتراضات والخطوات المتفق عليها.",
        },
        {
          id: "junior-day-8",
          title: "Follow Up on Business Conversations",
          url: "https://www.salesforce.com/resources/articles/sales-follow-up/",
          note: "يرسل ملخصات الاجتماعات والمعلومات المطلوبة، ويتابع الردود والمواعيد والالتزامات التي تم الاتفاق عليها.",
        },
        {
          id: "junior-day-9",
          title: "Research Competitors and Market Trends",
          url: "https://www.similarweb.com/",
          note: "يتابع المنافسين والأسعار والعروض والمنتجات واتجاهات السوق، ويشارك المعلومات المهمة مع فريق تطوير الأعمال.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Business Proposals",
          url: "https://www.pandadoc.com/blog/business-proposal/",
          note: "يساعد في إعداد العروض والمقترحات التجارية، ويجمع المعلومات عن الخدمات والأسعار ونطاق العمل والاحتياجات الخاصة بالعميل.",
        },
        {
          id: "junior-day-11",
          title: "Identify Potential Partnership Opportunities",
          url: "https://www.strategyzer.com/library",
          note: "يبحث عن شركات يمكن التعاون معها، ويجمع معلومات أولية عن طبيعة الشراكة والقيمة المتبادلة وإمكانية تنفيذها.",
        },
        {
          id: "junior-day-12",
          title: "Update the Business Development CRM",
          url: "https://knowledge.hubspot.com/records",
          note: "يسجل الاجتماعات والاتصالات والفرص والملاحظات والمراحل الحالية والخطوات التالية في نظام إدارة العلاقات.",
        },
        {
          id: "junior-day-13",
          title: "Coordinate with Internal Teams",
          url: "https://www.atlassian.com/team-playbook",
          note: "يتواصل مع Sales وMarketing وOperations وProduct للحصول على المعلومات المطلوبة وتجهيز العروض ومتابعة الفرص.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Daily Business Development Reports",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يلخص الأنشطة والفرص الجديدة والاجتماعات والمتابعات والعقبات والنتائج، ويحدد أولويات اليوم التالي.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Business Growth Opportunities",
          url: "https://www.strategyzer.com/library",
          note: "يبدأ بمراجعة الفرص ذات القيمة الاستراتيجية، ويحدد أي الأسواق والعملاء والشراكات تستحق التركيز والموارد.",
        },
        {
          id: "senior-day-2",
          title: "Evaluate New Market Opportunities",
          url: "https://www.strategyzer.com/library/market-opportunity-navigator",
          note: "يحلل فرص التوسع في أسواق أو قطاعات جديدة، ويراجع حجم الطلب والمنافسة والجدوى التجارية ومخاطر الدخول.",
        },
        {
          id: "senior-day-3",
          title: "Lead Strategic Partnership Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يقود الاجتماعات مع الشركاء المحتملين والقيادات التجارية، ويناقش نماذج التعاون والقيمة المتبادلة وأهداف الشراكة.",
        },
        {
          id: "senior-day-4",
          title: "Manage High-Value Business Relationships",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتابع العلاقات مع العملاء والشركاء الاستراتيجيين، ويتعامل مع أصحاب القرار ويبحث عن فرص توسع وتعاون طويلة الأجل.",
        },
        {
          id: "senior-day-5",
          title: "Lead Complex Commercial Negotiations",
          url: "https://www.pon.harvard.edu/",
          note: "يقود المفاوضات المعقدة المتعلقة بالأسعار ونسب الإيرادات والالتزامات ونطاق التعاون، بالتنسيق مع Legal وFinance.",
        },
        {
          id: "senior-day-6",
          title: "Evaluate Partnership Proposals",
          url: "https://www.strategyzer.com/library",
          note: "يراجع المقترحات التجارية والشراكات الجديدة من حيث العائد والموارد والمخاطر والملاءمة الاستراتيجية قبل التوصية بالموافقة.",
        },
        {
          id: "senior-day-7",
          title: "Review Business Development Pipeline",
          url: "https://knowledge.hubspot.com/reports/create-reports",
          note: "يراجع حالة الفرص ومراحلها وقيمتها واحتمالات تنفيذها، ويحدد الفرص التي تحتاج إلى تدخل أو قرار أو إعادة ترتيب للأولوية.",
        },
        {
          id: "senior-day-8",
          title: "Develop Go-to-Market Initiatives",
          url: "https://www.productplan.com/glossary/go-to-market-strategy/",
          note: "يعمل على تحويل فرص النمو إلى خطط دخول سوق تشمل الجمهور والقنوات والشركاء والتسعير والموارد ومؤشرات النجاح.",
        },
        {
          id: "senior-day-9",
          title: "Coordinate with Sales Leadership",
          url: "https://www.salesforce.com/resources/articles/sales-pipeline-management/",
          note: "ينسق مع Sales Manager أو Sales Director بشأن الفرص المؤهلة وتسليم الحسابات وخطط الإغلاق وتوزيع المسؤوليات التجارية.",
        },
        {
          id: "senior-day-10",
          title: "Align Business Development with Marketing",
          url: "https://www.atlassian.com/team-playbook",
          note: "يجتمع مع Marketing لمراجعة الأسواق والقطاعات المستهدفة والرسائل التجارية والحملات التي يمكن أن تدعم فرص النمو والشراكات.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate with Product and Operations",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يناقش مع Product وOperations مدى قدرة الشركة على تنفيذ فرص التعاون الجديدة، ويحدد المتطلبات والفجوات التشغيلية والتقنية.",
        },
        {
          id: "senior-day-12",
          title: "Review Business Feasibility and Financial Returns",
          url: "https://www.coursera.org/learn/wharton-finance",
          note: "يراجع دراسات الجدوى والتكاليف والإيرادات المتوقعة والهوامش والمخاطر، ويقدم توصيات بشأن الفرص التي تستحق الاستثمار.",
        },
        {
          id: "senior-day-13",
          title: "Monitor Partnership Performance",
          url: "https://www.atlassian.com/team-playbook/plays/health-monitor",
          note: "يتابع الشراكات القائمة ويقارن النتائج بالأهداف المتفق عليها، ويعالج ضعف الأداء ويحدد فرص تطوير العلاقة.",
        },
        {
          id: "senior-day-14",
          title: "Resolve Strategic Business Development Issues",
          url: "https://www.atlassian.com/incident-management",
          note: "يتعامل مع العقبات التي تؤثر على الشراكات أو الفرص الكبرى، ويقود التنسيق بين الأطراف للوصول إلى قرارات وحلول عملية.",
        },
        {
          id: "senior-day-15",
          title: "Present Business Growth Recommendations",
          url: "https://www.strategyzer.com/library",
          note: "يعرض على الإدارة الفرص الجديدة وتحليلات الأسواق والشراكات المقترحة والعوائد والمخاطر والموارد المطلوبة لاتخاذ القرار.",
        },
        {
          id: "senior-day-16",
          title: "Build a Strategic Partnership Network",
          url: "https://www.linkedin.com/",
          note: "يطور شبكة علاقات مع الشركات والمؤسسات والموزعين ومقدمي الخدمات والجهات المؤثرة التي يمكن أن تفتح فرصًا تجارية مستقبلية.",
        },
        {
          id: "senior-day-17",
          title: "Review Business Development Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يقيس نتائج أنشطة تطوير الأعمال من حيث الفرص المؤهلة والشراكات والإيرادات الجديدة ومعدلات التحويل، ويحدد فرص تحسين الأداء.",
        },
        {
          id: "senior-day-18",
          title: "Plan Long-Term Business Expansion",
          url: "https://www.strategyzer.com/library",
          note: "يضع خططًا طويلة الأجل لتطوير الأسواق والشراكات ونماذج الإيرادات والقنوات التجارية، ويحدد المبادرات والموارد ومراحل التنفيذ.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Business Research",
          description:
            "استخدام AI لاكتشاف الأسواق والعملاء والشركاء والفرص التجارية المحتملة.",
          days: [
            {
              id: "business-dev-ai-research-1",
              title: "AI Market Opportunity Research",
              url: "https://www.perplexity.ai/",
              note: "يستخدم AI لجمع معلومات عن الأسواق الجديدة، حجم الطلب، اتجاهات النمو، التغيرات في سلوك العملاء، والفرص التي يمكن للشركة استغلالها. لازم يتحقق من المصادر والبيانات قبل اعتماد النتائج.",
            },
            {
              id: "business-dev-ai-research-2",
              title: "AI Target Company Intelligence",
              url: "https://www.linkedin.com/sales/",
              note: "يحلل الشركات المستهدفة من حيث النشاط والحجم والأسواق والعملاء والخدمات، ويجهز Company Profiles تساعد في تحديد مدى ملاءمتها للتعاون.",
            },
            {
              id: "business-dev-ai-research-3",
              title: "AI Decision Maker Discovery",
              url: "https://www.linkedin.com/sales/",
              note: "يساعد في تحديد أصحاب القرار والمؤثرين داخل الشركات، وفهم أدوارهم وعلاقاتهم بالقرار التجاري، وتجهيز Stakeholder Maps.",
            },
            {
              id: "business-dev-ai-research-4",
              title: "AI Competitor and Partnership Intelligence",
              url: "https://www.similarweb.com/",
              note: "يجمع معلومات عن المنافسين وشبكات شركائهم وقنوات توزيعهم وعروضهم التجارية، بهدف اكتشاف فرص التعاون أو التميز.",
            },
            {
              id: "business-dev-ai-research-5",
              title: "AI Partnership Opportunity Discovery",
              url: "https://chatgpt.com/",
              note: "يحلل نموذج عمل الشركة ويقترح أنواع الشركاء المحتملين، مثل الموزعين ومقدمي الخدمات والمنصات والشركات المكملة، مع توضيح القيمة المتبادلة المتوقعة.",
            },
            {
              id: "business-dev-ai-research-6",
              title: "AI Industry and Market Trend Monitoring",
              url: "https://www.google.com/alerts",
              note: "يتابع أخبار القطاعات والشركات والاستثمارات والتوسعات والتغيرات التنظيمية التي قد تخلق فرصًا تجارية جديدة.",
            },
            {
              id: "business-dev-ai-research-7",
              title: "AI Customer and Partner Pain Point Research",
              url: "https://www.g2.com/",
              note: "يحلل مراجعات العملاء ومناقشات السوق ومشكلات الشركات لاكتشاف الاحتياجات غير المخدومة والفرص التي يمكن تحويلها إلى عروض أو شراكات.",
            },
            {
              id: "business-dev-ai-research-8",
              title: "AI Business Model Research",
              url: "https://www.strategyzer.com/",
              note: "يدرس نماذج الإيرادات والتوزيع والتسعير والشراكات لدى الشركات، ويقارنها بنموذج عمل الشركة لاكتشاف فرص تطوير الإيرادات.",
            },
          ],
        },

        analysis: {
          title: "AI Business Opportunity Analysis",
          description:
            "تحليل الفرص التجارية والشراكات والجدوى والعائد المتوقع قبل استثمار الوقت والموارد.",
          days: [
            {
              id: "business-dev-ai-analysis-1",
              title: "AI Lead and Prospect Qualification",
              url: "https://www.hubspot.com/products/sales",
              note: "يساعد في تقييم الشركات والعملاء المحتملين وفق معايير مثل ملاءمة القطاع وحجم الشركة والاحتياج والقدرة الشرائية وإمكانية الوصول لصاحب القرار.",
            },
            {
              id: "business-dev-ai-analysis-2",
              title: "AI Market Attractiveness Analysis",
              url: "https://www.strategyzer.com/",
              note: "يقارن الأسواق المستهدفة من حيث الطلب والمنافسة وإمكانية الدخول والموارد المطلوبة والمخاطر، لدعم اختيار السوق ذي الأولوية.",
            },
            {
              id: "business-dev-ai-analysis-3",
              title: "AI Partnership Fit Assessment",
              url: "https://chatgpt.com/",
              note: "يقيم مدى توافق الشريك المحتمل مع أهداف الشركة، ومدى تكامل المنتجات والخدمات والجمهور وقنوات التوزيع بين الطرفين.",
            },
            {
              id: "business-dev-ai-analysis-4",
              title: "AI Partnership ROI Analysis",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يساعد في تحليل الإيرادات والتكاليف والعمولات والموارد المطلوبة والعائد المتوقع من الشراكة، مع اختبار سيناريوهات مختلفة بدل الاعتماد على توقع واحد.",
            },
            {
              id: "business-dev-ai-analysis-5",
              title: "AI Business Development Pipeline Analysis",
              url: "https://knowledge.hubspot.com/reports/create-reports",
              note: "يحلل الفرص المفتوحة ومراحلها وقيمتها ومدة بقائها في كل مرحلة ومعدلات التحويل، ويحدد الفرص المتوقفة أو التي تحتاج تدخلًا.",
            },
            {
              id: "business-dev-ai-analysis-6",
              title: "AI Revenue Opportunity Forecasting",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يساعد في بناء توقعات الإيرادات الجديدة من العملاء والشراكات والأسواق، باستخدام بيانات تاريخية وافتراضات واضحة وسيناريوهات متعددة.",
            },
            {
              id: "business-dev-ai-analysis-7",
              title: "AI Commercial Proposal Comparison",
              url: "https://chatgpt.com/",
              note: "يقارن عروض الشراكات والموزعين ومقدمي الخدمات من حيث الأسعار والعمولات والالتزامات والمخاطر والقيمة التجارية.",
            },
            {
              id: "business-dev-ai-analysis-8",
              title: "AI Partnership Performance Analysis",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يحلل أداء الشراكات القائمة من حيث الإيرادات والإحالات والتحويلات والتكاليف والالتزام بالأهداف المتفق عليها.",
            },
            {
              id: "business-dev-ai-analysis-9",
              title: "AI Business Risk Assessment",
              url: "https://chatgpt.com/",
              note: "يساعد في تحديد المخاطر التجارية والتشغيلية والمالية ومخاطر الاعتماد على شريك واحد، ويجهز قائمة بالأسئلة التي تحتاج مراجعة من Legal وFinance والإدارة.",
            },
          ],
        },

        production: {
          title: "AI Business Development Production",
          description:
            "استخدام AI لإنتاج المستندات والمقترحات والعروض التجارية ومخرجات الاجتماعات.",
          days: [
            {
              id: "business-dev-ai-production-1",
              title: "AI Business Opportunity Brief",
              url: "https://chatgpt.com/",
              note: "ينشئ ملخصًا منظمًا لكل فرصة تجارية يتضمن الشركة المستهدفة والاحتياج والقيمة المحتملة والجهات المعنية والخطوات التالية.",
            },
            {
              id: "business-dev-ai-production-2",
              title: "AI Company and Partner Profiles",
              url: "https://www.notion.com/",
              note: "يجهز ملفات تعريف للشركات والشركاء المحتملين تشمل النشاط والأسواق والخدمات ونقاط القوة والملاءمة التجارية.",
            },
            {
              id: "business-dev-ai-production-3",
              title: "AI Business Proposal Drafting",
              url: "https://www.pandadoc.com/",
              note: "يساعد في إعداد مسودات المقترحات التجارية التي توضح المشكلة والحل والقيمة المتبادلة ونطاق التعاون والتكاليف والخطوات المقترحة.",
            },
            {
              id: "business-dev-ai-production-4",
              title: "AI Partnership Pitch Deck",
              url: "https://gamma.app/",
              note: "ينشئ عرضًا تقديميًا للشراكة يوضح فرصة التعاون وحجم السوق والجمهور المستهدف ونموذج الإيرادات والمنافع المتوقعة لكل طرف.",
            },
            {
              id: "business-dev-ai-production-5",
              title: "AI Meeting Preparation Brief",
              url: "https://chatgpt.com/",
              note: "يجهز Brief قبل الاجتماع يتضمن معلومات الشركة والطرف المقابل وأهداف الاجتماع والأسئلة التجارية والاعتراضات المحتملة.",
            },
            {
              id: "business-dev-ai-production-6",
              title: "AI Meeting Minutes and Action Items",
              url: "https://otter.ai/",
              note: "يساعد في تحويل ملاحظات الاجتماعات أو التسجيلات المصرح بها إلى ملخص وقرارات ومهام ومسؤوليات ومواعيد متابعة.",
            },
            {
              id: "business-dev-ai-production-7",
              title: "AI Commercial Negotiation Preparation",
              url: "https://chatgpt.com/",
              note: "يجهز سيناريوهات التفاوض، والأهداف والحدود المقبولة والبدائل والأسئلة المحتملة، بناءً على الصلاحيات والسياسات المعتمدة من الشركة.",
            },
            {
              id: "business-dev-ai-production-8",
              title: "AI Go-to-Market Proposal",
              url: "https://gamma.app/",
              note: "يساعد في تحويل فرصة السوق إلى عرض Go-to-Market يتضمن الجمهور والقنوات والشركاء والتسعير والموارد ومؤشرات قياس النجاح.",
            },
            {
              id: "business-dev-ai-production-9",
              title: "AI Executive Business Development Report",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "ينشئ تقريرًا للإدارة يلخص الفرص التجارية والشراكات والإيرادات المتوقعة والمخاطر والقرارات المطلوبة.",
            },
          ],
        },

        automation: {
          title: "AI Business Development Automation",
          description:
            "أتمتة عمليات البحث والتواصل والمتابعة وإدارة الفرص باستخدام AI وWorkflow Automation.",
          days: [
            {
              id: "business-dev-ai-automation-1",
              title: "Automated Company Research Workflow",
              url: "https://n8n.io/",
              note: "يبني Workflow يجمع بيانات الشركات من مصادر مسموح بها، ويصنفها حسب القطاع والحجم والسوق المستهدف، ثم يحفظ النتائج للمراجعة.",
            },
            {
              id: "business-dev-ai-automation-2",
              title: "Automated Prospect Enrichment",
              url: "https://www.apollo.io/",
              note: "يستخدم أدوات بيانات الأعمال لإثراء سجلات الشركات وجهات الاتصال، مع التحقق من دقة البيانات والالتزام بشروط الاستخدام والخصوصية.",
            },
            {
              id: "business-dev-ai-automation-3",
              title: "AI Outreach Personalization Workflow",
              url: "https://n8n.io/",
              note: "ينشئ مسودات رسائل مخصصة لكل شركة وفق نشاطها واحتياجاتها المحتملة، ويترك اعتماد الرسائل وإرسالها للشخص المسؤول.",
            },
            {
              id: "business-dev-ai-automation-4",
              title: "Automated CRM Activity Logging",
              url: "https://knowledge.hubspot.com/records",
              note: "يربط البريد والاجتماعات ونماذج التواصل بنظام CRM لتحديث سجل الشركة والفرصة والأنشطة، مع مراجعة البيانات قبل اعتمادها.",
            },
            {
              id: "business-dev-ai-automation-5",
              title: "Automated Follow-up Reminders",
              url: "https://n8n.io/",
              note: "ينشئ تذكيرات تلقائية للمتابعات والاجتماعات والوعود التجارية، ويحدد الفرص التي تأخر التواصل بشأنها.",
            },
            {
              id: "business-dev-ai-automation-6",
              title: "AI Meeting Summary Workflow",
              url: "https://www.make.com/",
              note: "يحول ملخص الاجتماع إلى مهام ومواعيد متابعة وتحديثات مقترحة للـ CRM، مع إرسالها للمسؤولين بعد المراجعة.",
            },
            {
              id: "business-dev-ai-automation-7",
              title: "Business Opportunity Alerts",
              url: "https://n8n.io/",
              note: "يراقب مصادر الأخبار والإعلانات والتوسعات والتغييرات المهمة في الشركات المستهدفة، ويرسل تنبيهًا عند ظهور فرصة تستحق الدراسة.",
            },
            {
              id: "business-dev-ai-automation-8",
              title: "Automated Pipeline Reporting",
              url: "https://www.make.com/",
              note: "يجمع بيانات الفرص والأنشطة من CRM ويجهز تقارير دورية عن الفرص الجديدة والمراحل والقيم والمتابعات المتأخرة.",
            },
            {
              id: "business-dev-ai-automation-9",
              title: "Partnership Performance Alerts",
              url: "https://n8n.io/",
              note: "يراقب مؤشرات الشراكات مثل الإحالات والإيرادات والتحويلات، ويرسل تنبيهات عند الانحراف عن الأهداف المتفق عليها.",
            },
          ],
        },

        appBuilder: {
          title: "AI Business Development App Builder",
          description:
            "بناء تطبيقات داخلية تساعد فريق تطوير الأعمال في إدارة الفرص والعلاقات واتخاذ القرارات.",
          days: [
            {
              id: "business-dev-ai-app-1",
              title: "Business Development Command Center",
              url: "https://lovable.dev/",
              note: "يبني لوحة مركزية تعرض الأسواق المستهدفة والشركات والفرص والاجتماعات والشراكات والمهام القادمة.",
            },
            {
              id: "business-dev-ai-app-2",
              title: "Prospect Qualification App",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا لتقييم الشركات المحتملة وفق معايير محددة، مع تسجيل أسباب التقييم والقرار النهائي.",
            },
            {
              id: "business-dev-ai-app-3",
              title: "Partnership Opportunity Scoring Tool",
              url: "https://lovable.dev/",
              note: "يبني أداة لتقييم فرص الشراكات من حيث الملاءمة الاستراتيجية والعائد المتوقع والموارد والمخاطر والقيمة المتبادلة.",
            },
            {
              id: "business-dev-ai-app-4",
              title: "Business Development Pipeline Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "ينشئ Dashboard لمتابعة الفرص حسب المرحلة والقيمة والقطاع ومصدر الفرصة واحتمالية الإغلاق والمدة الزمنية.",
            },
            {
              id: "business-dev-ai-app-5",
              title: "Partnership ROI Calculator",
              url: "https://lovable.dev/",
              note: "يبني حاسبة تقارن تكاليف الشراكة وإيراداتها والعمولات والموارد المطلوبة وسيناريوهات العائد المتوقع.",
            },
            {
              id: "business-dev-ai-app-6",
              title: "Market Entry Assessment Tool",
              url: "https://bolt.new/",
              note: "يبني أداة لمقارنة الأسواق الجديدة وفق حجم الطلب والمنافسة والتكاليف والمخاطر ومتطلبات الدخول.",
            },
            {
              id: "business-dev-ai-app-7",
              title: "Partnership Relationship Tracker",
              url: "https://lovable.dev/",
              note: "ينشئ تطبيقًا لمتابعة الشركاء وجهات الاتصال والاجتماعات والالتزامات والاتفاقيات ومؤشرات الأداء.",
            },
            {
              id: "business-dev-ai-app-8",
              title: "Business Proposal Generator",
              url: "https://replit.com/",
              note: "يبني تطبيقًا يحول بيانات الفرصة والعميل ونموذج التعاون إلى مسودة مقترح تجاري قابلة للمراجعة والتعديل.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Business Development Agent",
          description:
            "وكيل AI متخصص يساعد Business Developer في تنفيذ مهام متعددة المراحل، مع بقاء القرارات التجارية والاعتمادات النهائية تحت سيطرة الإنسان.",
          days: [
            {
              id: "business-dev-agent-single-1",
              title: "Market Research Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يبحث في الأسواق والقطاعات والاتجاهات ومصادر المعلومات المتاحة، ويقدم تقريرًا بالفرص المحتملة مع روابط الأدلة.",
            },
            {
              id: "business-dev-agent-single-2",
              title: "Target Company Intelligence Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجمع معلومات الشركات المستهدفة وينظمها في Company Profile، ويحدد مدى توافقها مع معايير الشركة.",
            },
            {
              id: "business-dev-agent-single-3",
              title: "Prospect Qualification Agent",
              url: "https://www.hubspot.com/products/sales",
              note: "يفحص بيانات العملاء والشركات المحتملين ويطبق معايير التأهيل المحددة، ويقترح ترتيب الأولويات مع توضيح أسباب كل تقييم.",
            },
            {
              id: "business-dev-agent-single-4",
              title: "Partnership Discovery Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يكتشف أنواع الشركاء المحتملين ويقارن نماذج التعاون ويقترح فرصًا تحقق قيمة متبادلة.",
            },
            {
              id: "business-dev-agent-single-5",
              title: "Business Opportunity Analyst Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يحلل الفرص من حيث السوق والطلب والإيرادات المحتملة والتكاليف والمخاطر والموارد المطلوبة.",
            },
            {
              id: "business-dev-agent-single-6",
              title: "CRM Operations Agent",
              url: "https://www.hubspot.com/products/sales",
              note: "يسترجع سجلات الفرص ويجهز تحديثات مقترحة للـ CRM، وينظم المهام والمتابعات وفق الصلاحيات الممنوحة.",
            },
            {
              id: "business-dev-agent-single-7",
              title: "Outreach Preparation Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجهز رسائل تواصل مخصصة لكل شركة وصاحب قرار بناءً على معلومات موثوقة وسياق العلاقة، دون إرسالها تلقائيًا إلا بتفويض واضح.",
            },
            {
              id: "business-dev-agent-single-8",
              title: "Meeting Intelligence Agent",
              url: "https://otter.ai/",
              note: "يجهز ملفات الاجتماعات ويلخص الملاحظات ويستخرج القرارات والاعتراضات والالتزامات والخطوات التالية.",
            },
            {
              id: "business-dev-agent-single-9",
              title: "Negotiation Preparation Agent",
              url: "https://platform.openai.com/docs/guides/tools",
              note: "يجهز سيناريوهات التفاوض والبدائل والأسئلة والحدود المقترحة بناءً على السياسات والصلاحيات المعتمدة.",
            },
            {
              id: "business-dev-agent-single-10",
              title: "Business Development Reporting Agent",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يجمع بيانات الأداء والفرص والشراكات ويجهز تقارير دورية توضح التقدم والمخاطر والقرارات المطلوبة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Business Development System",
          description:
            "نظام من عدة وكلاء متخصصين يتعاونون في اكتشاف الفرص وتحليلها وتجهيزها ومتابعة تنفيذها، تحت إشراف Business Development Lead.",
          agents: {
            marketResearchAgent: {
              title: "Market Research Agent",
              description:
                "مسؤول عن دراسة السوق والقطاعات والاتجاهات واكتشاف فرص النمو.",
              days: [
                {
                  id: "business-dev-multi-market-1",
                  title: "Industry and Market Research",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات عن الأسواق والقطاعات والطلب والمنافسة والتغيرات المؤثرة.",
                },
                {
                  id: "business-dev-multi-market-2",
                  title: "Market Opportunity Identification",
                  url: "https://www.strategyzer.com/",
                  note: "يحدد فرص دخول أسواق جديدة أو تقديم خدمات ومنتجات لقطاعات لم يتم استهدافها.",
                },
                {
                  id: "business-dev-multi-market-3",
                  title: "Market Intelligence Reporting",
                  url: "https://chatgpt.com/",
                  note: "يقدم تقارير سوق مدعومة بالمصادر والبيانات والافتراضات التي تحتاج تحققًا.",
                },
              ],
            },

            companyIntelligenceAgent: {
              title: "Company Intelligence Agent",
              description:
                "مسؤول عن دراسة الشركات المستهدفة والأطراف المؤثرة داخلها.",
              days: [
                {
                  id: "business-dev-multi-company-1",
                  title: "Target Company Research",
                  url: "https://www.linkedin.com/",
                  note: "يجمع معلومات الشركات المستهدفة ونشاطها وأسواقها وخدماتها.",
                },
                {
                  id: "business-dev-multi-company-2",
                  title: "Decision Maker Mapping",
                  url: "https://www.linkedin.com/sales/",
                  note: "ينظم خريطة أصحاب القرار والمؤثرين والأقسام ذات الصلة بالتعاون.",
                },
                {
                  id: "business-dev-multi-company-3",
                  title: "Company Fit Assessment",
                  url: "https://chatgpt.com/",
                  note: "يقارن الشركات بمعايير العميل أو الشريك المثالي ويقدم توصية مفسرة.",
                },
              ],
            },

            partnershipDiscoveryAgent: {
              title: "Partnership Discovery Agent",
              description: "مسؤول عن اكتشاف الشركاء المحتملين وفرص التعاون.",
              days: [
                {
                  id: "business-dev-multi-partner-1",
                  title: "Partner Discovery",
                  url: "https://www.linkedin.com/",
                  note: "يبحث عن موزعين وموردين ومنصات وشركات مكملة يمكن التعاون معها.",
                },
                {
                  id: "business-dev-multi-partner-2",
                  title: "Partnership Fit Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحلل توافق أهداف الشركة والشريك والقيمة التي يقدمها كل طرف.",
                },
                {
                  id: "business-dev-multi-partner-3",
                  title: "Partnership Model Recommendations",
                  url: "https://www.strategyzer.com/",
                  note: "يقترح نماذج تعاون محتملة مثل التوزيع والإحالة والتكامل وتبادل الخدمات.",
                },
              ],
            },

            prospectQualificationAgent: {
              title: "Prospect Qualification Agent",
              description: "مسؤول عن تأهيل الفرص وترتيب أولوياتها.",
              days: [
                {
                  id: "business-dev-multi-qualification-1",
                  title: "Prospect Data Validation",
                  url: "https://www.apollo.io/",
                  note: "يفحص بيانات الشركات وجهات الاتصال ويحدد المعلومات الناقصة أو غير الموثوقة.",
                },
                {
                  id: "business-dev-multi-qualification-2",
                  title: "Opportunity Scoring",
                  url: "https://chatgpt.com/",
                  note: "يطبق نموذج تقييم محددًا للفرص وفق الملاءمة والاحتياج والقيمة وإمكانية الوصول.",
                },
                {
                  id: "business-dev-multi-qualification-3",
                  title: "Priority Recommendations",
                  url: "https://www.hubspot.com/products/sales",
                  note: "يرتب الفرص حسب الأولوية ويشرح سبب الترتيب والخطوة التالية المقترحة.",
                },
              ],
            },

            commercialAnalysisAgent: {
              title: "Commercial Analysis Agent",
              description:
                "مسؤول عن تحليل القيمة التجارية والجدوى والعائد والمخاطر.",
              days: [
                {
                  id: "business-dev-multi-commercial-1",
                  title: "Revenue Model Analysis",
                  url: "https://www.strategyzer.com/",
                  note: "يدرس نماذج الإيرادات والتسعير والعمولات وتوزيع الإيرادات بين الأطراف.",
                },
                {
                  id: "business-dev-multi-commercial-2",
                  title: "Partnership ROI Modeling",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يحلل التكاليف والعوائد والموارد المطلوبة ويقارن السيناريوهات المالية.",
                },
                {
                  id: "business-dev-multi-commercial-3",
                  title: "Commercial Risk Assessment",
                  url: "https://chatgpt.com/",
                  note: "يرصد المخاطر والافتراضات والالتزامات التي تتطلب مراجعة بشرية ومالية وقانونية.",
                },
              ],
            },

            outreachAgent: {
              title: "Business Outreach Agent",
              description: "مسؤول عن تجهيز التواصل التجاري ومتابعة المحادثات.",
              days: [
                {
                  id: "business-dev-multi-outreach-1",
                  title: "Personalized Outreach Drafting",
                  url: "https://platform.openai.com/docs/guides/tools",
                  note: "يجهز مسودات رسائل مخصصة حسب الشركة والطرف المقابل وفرصة التعاون.",
                },
                {
                  id: "business-dev-multi-outreach-2",
                  title: "Follow-up Recommendations",
                  url: "https://n8n.io/",
                  note: "يتابع حالة المحادثات ويقترح توقيت ومحتوى المتابعة التالية.",
                },
                {
                  id: "business-dev-multi-outreach-3",
                  title: "Communication History Summary",
                  url: "https://www.hubspot.com/products/sales",
                  note: "يلخص تاريخ التواصل والوعود والاعتراضات والمعلومات المطلوبة لكل فرصة.",
                },
              ],
            },

            proposalAgent: {
              title: "Business Proposal Agent",
              description: "مسؤول عن تجهيز مسودات العروض والمقترحات التجارية.",
              days: [
                {
                  id: "business-dev-multi-proposal-1",
                  title: "Proposal Requirements Collection",
                  url: "https://chatgpt.com/",
                  note: "يجمع متطلبات العميل ونطاق التعاون والأهداف والمخرجات المتوقعة.",
                },
                {
                  id: "business-dev-multi-proposal-2",
                  title: "Commercial Proposal Drafting",
                  url: "https://www.pandadoc.com/",
                  note: "يجهز مسودة المقترح التجاري وفق نموذج الشركة والأسعار والشروط المعتمدة.",
                },
                {
                  id: "business-dev-multi-proposal-3",
                  title: "Proposal Consistency Review",
                  url: "https://chatgpt.com/",
                  note: "يراجع اتساق المقترح مع متطلبات الفرصة ويكشف المعلومات الناقصة والتعارضات المحتملة.",
                },
              ],
            },

            crmOperationsAgent: {
              title: "CRM Operations Agent",
              description:
                "مسؤول عن تنظيم بيانات الشركات وجهات الاتصال والفرص والأنشطة.",
              days: [
                {
                  id: "business-dev-multi-crm-1",
                  title: "CRM Record Management",
                  url: "https://knowledge.hubspot.com/records",
                  note: "ينظم سجلات الشركات وجهات الاتصال والفرص والأنشطة التجارية.",
                },
                {
                  id: "business-dev-multi-crm-2",
                  title: "Pipeline Data Quality",
                  url: "https://knowledge.hubspot.com/",
                  note: "يكشف السجلات المكررة والبيانات الناقصة والفرص التي لم يتم تحديثها.",
                },
                {
                  id: "business-dev-multi-crm-3",
                  title: "Next Action Tracking",
                  url: "https://n8n.io/",
                  note: "يتابع المهام والمواعيد والخطوات التالية ويجهز تنبيهات للمسؤولين.",
                },
              ],
            },

            partnershipPerformanceAgent: {
              title: "Partnership Performance Agent",
              description: "مسؤول عن مراقبة أداء الشراكات القائمة.",
              days: [
                {
                  id: "business-dev-multi-performance-1",
                  title: "Partnership KPI Monitoring",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يراقب مؤشرات أداء الشراكات مثل الإيرادات والإحالات والتحويلات والتكاليف.",
                },
                {
                  id: "business-dev-multi-performance-2",
                  title: "Partnership Health Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحلل التزام الأطراف والأداء والتحديات وفرص تطوير العلاقة.",
                },
                {
                  id: "business-dev-multi-performance-3",
                  title: "Partnership Growth Recommendations",
                  url: "https://www.strategyzer.com/",
                  note: "يقترح مبادرات لتوسيع التعاون وتحسين النتائج التجارية.",
                },
              ],
            },

            reportingAgent: {
              title: "Business Development Reporting Agent",
              description:
                "مسؤول عن تجميع نتائج الوكلاء وتحويلها إلى تقارير إدارية.",
              days: [
                {
                  id: "business-dev-multi-report-1",
                  title: "Pipeline Performance Reporting",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يجمع بيانات الفرص ومراحلها وقيمتها ومعدلات التحويل.",
                },
                {
                  id: "business-dev-multi-report-2",
                  title: "Market and Partnership Insights",
                  url: "https://chatgpt.com/",
                  note: "يلخص نتائج أبحاث السوق وتحليلات الشراكات والفرص التجارية.",
                },
                {
                  id: "business-dev-multi-report-3",
                  title: "Executive Decision Briefing",
                  url: "https://gamma.app/",
                  note: "يجهز ملخصًا للإدارة يوضح الفرص والتوصيات والمخاطر والقرارات المطلوبة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Business Development Supervisor Agent",
              description:
                "ينسق بين الوكلاء ويتحقق من اكتمال التحليلات وجودة المخرجات قبل تقديم التوصيات.",
              days: [
                {
                  id: "business-dev-multi-supervisor-1",
                  title: "Coordinate Agent Tasks",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يوزع مهام البحث والتأهيل والتحليل وإعداد المقترحات على الوكلاء المتخصصين.",
                },
                {
                  id: "business-dev-multi-supervisor-2",
                  title: "Cross-Agent Findings Validation",
                  url: "https://platform.openai.com/docs/guides/evals",
                  note: "يقارن النتائج ويتحقق من تناسق البيانات والمصادر والافتراضات بين الوكلاء.",
                },
                {
                  id: "business-dev-multi-supervisor-3",
                  title: "Business Opportunity Recommendation",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يجمع نتائج الوكلاء في توصية واحدة تشمل الفرصة والقيمة المتوقعة والمخاطر والموارد والخطوة التالية.",
                },
                {
                  id: "business-dev-multi-supervisor-4",
                  title: "Human Approval and Execution Control",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يعرض القرارات التي تحتاج موافقة Business Development Manager أو الإدارة، ولا يعتمد اتفاقيات أو يرسل عروضًا ملزمة أو يغير شروطًا تجارية دون تفويض.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Business Developer
     * ----------------------------------------------------- */

    skills: [
      "Business Development",
      "Business Growth Strategy",
      "Business Opportunity Identification",
      "Market Research",
      "Market Analysis",
      "Market Intelligence",
      "Market Segmentation",
      "Market Entry Strategy",
      "Market Expansion",
      "Competitive Analysis",
      "Industry Research",
      "Business Model Analysis",
      "Business Model Canvas",
      "Business Feasibility Assessment",
      "Strategic Planning",
      "Commercial Strategy",
      "Go-to-Market Strategy",
      "Business Planning",
      "Revenue Opportunity Identification",
      "New Market Development",
      "Customer Acquisition Strategy",
      "Ideal Customer Profile (ICP)",
      "Target Account Research",
      "Lead Generation",
      "Prospecting",
      "Lead Qualification",
      "Business Opportunity Qualification",
      "B2B Business Development",
      "B2C Business Development",
      "Enterprise Business Development",
      "Client Relationship Management",
      "Stakeholder Mapping",
      "Decision Maker Identification",
      "Business Networking",
      "Strategic Relationship Building",
      "Partnership Development",
      "Strategic Partnerships",
      "Channel Partnerships",
      "Channel Development",
      "Distributor and Reseller Relations",
      "Alliance Management",
      "Partner Evaluation",
      "Partnership Negotiation",
      "Commercial Negotiation",
      "Contract Coordination",
      "Value Proposition Development",
      "Solution Selling",
      "Consultative Selling",
      "Business Proposal Writing",
      "Business Presentation",
      "Discovery Meetings",
      "Client Needs Analysis",
      "Sales Pipeline Management",
      "Business Development Pipeline",
      "CRM Management",
      "Opportunity Tracking",
      "Account Management",
      "Strategic Account Development",
      "Customer Retention",
      "Upselling and Cross-Selling",
      "Revenue Growth",
      "Business Expansion",
      "Sales and Marketing Alignment",
      "Sales Handover",
      "Cross-Functional Collaboration",
      "Financial Analysis",
      "Revenue and Cost Analysis",
      "ROI Analysis",
      "Pricing and Commercial Terms",
      "Risk Assessment",
      "Performance Measurement",
      "Business Development KPIs",
      "Pipeline Conversion Analysis",
      "Partnership Performance Analysis",
      "Market Opportunity Assessment",
      "Strategic Problem-Solving",
      "Business Communication",
      "Professional Networking",
      "Presentation and Public Speaking",
      "Persuasion and Influence",
      "Active Listening",
      "Relationship Management",
      "Time Management",
      "Prioritization",
      "Research and Analytical Thinking",
      "Adaptability",
      "Decision-Making",
      "Problem-Solving",
      "Microsoft Excel",
      "Google Sheets",
      "Power BI",
      "HubSpot CRM",
      "Salesforce Sales Cloud",
      "Pipedrive",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Crunchbase",
      "Dealroom",
      "Similarweb",
      "Google Trends",
      "Clay",
      "Hunter.io",
      "Miro",
      "Notion",
      "DocuSign",
      "PandaDoc",
      "Calendly",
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
      crumb: "المبيعات والأعمال / تطوير الأعمال",
      level: "المستوى المهني",
      title: "Business Developer",
      arabicTitle: "أخصائي تطوير الأعمال",
      intro:
        "يعمل أخصائي تطوير الأعمال على اكتشاف فرص النمو وبناء العلاقات التجارية وتطوير الشراكات وفتح أسواق جديدة. يبحث عن العملاء والشركات المناسبة، ويدرس احتياجاتهم والفرص المتاحة، ويطور مقترحات التعاون ونماذج الأعمال التي تساعد الشركة على زيادة إيراداتها وتوسيع حضورها في السوق.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ملخص الدور",
      roleSummaryText:
        "Business Developer مسؤول عن اكتشاف وتطوير فرص الأعمال الجديدة، سواء من خلال الوصول إلى عملاء جدد أو بناء شراكات استراتيجية أو التوسع في أسواق وقطاعات مختلفة. يشمل عمله دراسة السوق والمنافسين، وتحديد الشركات المستهدفة وصناع القرار، وتأهيل الفرص، وإعداد المقترحات التجارية والتفاوض على فرص التعاون. كما يتعاون مع Sales وMarketing وProduct وOperations لتحويل الفرص المناسبة إلى علاقات تجارية ومشروعات قابلة للتنفيذ.",

      focus: "مجالات التركيز",
      focusItems: [
        "اكتشاف فرص الأعمال والأسواق والعملاء المحتملين.",
        "دراسة السوق والمنافسين وتحديد فرص النمو.",
        "بناء العلاقات التجارية وتطوير الشراكات الاستراتيجية.",
        "التواصل مع الشركات وصناع القرار وتأهيل الفرص.",
        "إعداد المقترحات التجارية والتفاوض على شروط التعاون.",
        "تطوير نماذج الأعمال وخطط دخول الأسواق الجديدة.",
        "إدارة Pipeline الفرص ومتابعة نتائج تطوير الأعمال.",
        "التنسيق مع فرق المبيعات والتسويق والإدارات الداخلية.",
      ],

      organize: "تنظيم المسؤوليات",
      organizeText:
        "Business Developer يركز على اكتشاف فرص النمو وتطوير العلاقات والشراكات وفتح أسواق جديدة. أما Sales Representative فيركز عادةً على التواصل البيعي وتحويل العملاء المحتملين إلى صفقات، بينما Sales Manager يدير فريق المبيعات وأهدافه، وSales Director يقود التوجه التجاري على مستوى المؤسسة. قد تتداخل المسؤوليات حسب طبيعة الشركة، وقد يجمع Business Developer بين تطوير الفرص وإتمام بعض الصفقات.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "استكشف القنوات والمجتمعات والمراجع المهنية المرتبطة بتطوير الأعمال والشراكات والنمو التجاري.",
      emptySource: "لا توجد مصادر متاحة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في دور Business Developer",
      dayIntro:
        "يتنوع اليوم بين البحث عن فرص جديدة والتواصل مع العملاء والشركاء المحتملين والاجتماعات التجارية وتحليل الأسواق ومتابعة الفرص والتنسيق مع الفرق الداخلية.",
      junior: "المستوى الأساسي",
      senior: "المستوى المتقدم",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "اليوم",

      profileNote:
        "هذا الملف يوضح المهارات والمسؤوليات الشائعة للدور، وقد تختلف التفاصيل حسب القطاع وحجم الشركة ونموذج العمل.",
      tabList: "أقسام ملف التخصص",
      savingNote:
        "يمكنك استخدام هذا الملف كمرجع لفهم الدور وتطوير مهاراتك المهنية.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Business Development",
      level: "Professional Level",
      title: "Business Developer",
      arabicTitle: "Business Developer",
      intro:
        "A Business Developer identifies growth opportunities, builds commercial relationships, develops partnerships, and explores new markets. The role involves researching potential clients and companies, understanding their needs, evaluating business opportunities, and developing collaboration proposals and business models that help the organization grow revenue and expand its market presence.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "A Business Developer identifies and develops new business opportunities through acquiring new clients, building strategic partnerships, and expanding into new markets and segments. Responsibilities include researching markets and competitors, identifying target companies and decision-makers, qualifying opportunities, preparing commercial proposals, and negotiating potential collaborations. The role also works with Sales, Marketing, Product, and Operations teams to turn promising opportunities into viable commercial relationships and projects.",

      focus: "Core Focus Areas",
      focusItems: [
        "Identifying new business opportunities, markets, and potential clients.",
        "Researching markets and competitors to discover growth opportunities.",
        "Building commercial relationships and developing strategic partnerships.",
        "Connecting with companies and decision-makers and qualifying opportunities.",
        "Preparing business proposals and negotiating collaboration terms.",
        "Developing business models and market entry plans.",
        "Managing the business development pipeline and tracking results.",
        "Coordinating with Sales, Marketing, and internal business teams.",
      ],

      organize: "Role Structure",
      organizeText:
        "A Business Developer focuses on discovering growth opportunities, developing relationships and partnerships, and opening new markets. A Sales Representative typically focuses on direct selling and converting prospects into deals, while a Sales Manager leads a sales team and its targets, and a Sales Director leads the organization's overall commercial direction. Responsibilities may overlap depending on the company, and some Business Developers also manage parts of the sales cycle.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and professional resources related to business development, partnerships, and commercial growth.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day as a Business Developer",
      dayIntro:
        "Daily work combines opportunity research, outreach to potential clients and partners, business meetings, market analysis, opportunity follow-ups, and coordination with internal teams.",
      junior: "Developing Level",
      senior: "Advanced Level",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Day",

      profileNote:
        "This profile describes common responsibilities and skills for the role. Actual expectations vary by industry, company size, and business model.",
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
      "[Business Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-business-developer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Business Developer] Failed to register profile.");
    return;
  }

  console.info("[Business Developer] Profile registered successfully.");
})();
