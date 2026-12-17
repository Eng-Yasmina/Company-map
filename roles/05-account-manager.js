(() => {
  "use strict";

  /* =========================================================
   * 1. Account Manager DATA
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
          note: "إدارة علاقات العملاء، Account Management، الاحتفاظ بالعملاء، وإدارة الحسابات التجارية.",
        },
        {
          id: "youtube-2",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "إدارة الحسابات، CRM، Customer Relationships، وإدارة دورة حياة العميل.",
        },
        {
          id: "youtube-3",
          title: "Gong",
          url: "https://www.youtube.com/@Gongio",
          note: "تحليل محادثات العملاء، اكتشاف فرص التوسع، إدارة الاجتماعات التجارية، وتحسين التواصل.",
        },
        {
          id: "youtube-4",
          title: "Gainsight",
          url: "https://www.youtube.com/@Gainsight",
          note: "Customer Success، Customer Health، Retention، Renewals، وقياس قيمة العميل.",
        },
        {
          id: "youtube-5",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "إدارة علاقات العملاء، تقديم القيمة، التفاوض، التعامل مع الاعتراضات، وإدارة العملاء في الوكالات.",
        },
        {
          id: "youtube-6",
          title: "RAIN Group",
          url: "https://www.youtube.com/@RAINGroup",
          note: "بناء العلاقات التجارية، Consultative Selling، إدارة الحسابات الاستراتيجية، وتطوير العملاء.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot",
          note: "محتوى عن إدارة العملاء وتجربة العميل والمبيعات.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce",
          note: "ممارسات CRM وإدارة الحسابات وعلاقات العملاء.",
        },
        {
          id: "facebook-3",
          title: "Gainsight",
          url: "https://www.facebook.com/Gainsight",
          note: "الاحتفاظ بالعملاء وCustomer Success وإدارة دورة حياة الحساب.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "نصائح عملية في التواصل مع العملاء وإدارة العلاقات التجارية.",
        },
        {
          id: "instagram-2",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "إدارة العملاء والتقنيات الحديثة في CRM.",
        },
        {
          id: "instagram-3",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "تحليل المحادثات التجارية والتفاوض وفهم احتياجات العملاء.",
        },
        {
          id: "instagram-4",
          title: "Gainsight",
          url: "https://www.instagram.com/gainsight/",
          note: "Customer Success والاحتفاظ بالعملاء وتوسيع الحسابات.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "محتوى مختصر عن التواصل وإدارة العلاقات والمبيعات.",
        },
        {
          id: "tiktok-2",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "مفاهيم CRM وإدارة العملاء والتقنيات التجارية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Strategic Account Management Association (SAMA)",
          url: "https://strategicaccounts.org/",
          note: "مجتمع متخصص في Strategic Account Management وتطوير العلاقات مع الحسابات الاستراتيجية.",
        },
        {
          id: "community-2",
          title: "Customer Success Association",
          url: "https://www.customersuccessassociation.com/",
          note: "مجتمع مهني لمتخصصي إدارة نجاح العملاء والاحتفاظ بهم وتطوير العلاقات طويلة الأمد.",
        },
        {
          id: "community-3",
          title: "AMplify",
          url: "https://amplifyam.com/",
          note: "مجتمع وموارد عملية لمتخصصي Account Management، مع أدوات لتطوير الحسابات وتحسين نتائج العملاء.",
        },
        {
          id: "community-4",
          title: "Pavilion",
          url: "https://www.joinpavilion.com/",
          note: "مجتمع مهني لقادة ومتخصصي الإيرادات والمبيعات وCustomer Success وتطوير الحسابات.",
        },
        {
          id: "community-5",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع لمتخصصي Revenue وSales وCustomer Success لتبادل الخبرات والممارسات.",
        },
        {
          id: "community-6",
          title: "Customer Success Collective",
          url: "https://www.customersuccesscollective.com/",
          note: "مجتمع للتعلم والتواصل وتبادل الخبرات في إدارة علاقات العملاء وCustomer Success.",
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
        title: "HubSpot Academy",
        url: "https://academy.hubspot.com/",
        note: "تعلم إدارة علاقات العملاء، Customer Service، Inbound Sales، وإدارة رحلة العميل.",
      },
      {
        id: "knowledge-2",
        title: "HubSpot Account Manager Learning Path",
        url: "https://academy.hubspot.com/learning-paths/partner-account-manager",
        note: "مسار تعليمي مخصص لمديري الحسابات في وكالات HubSpot، ويغطي إدارة العملاء، وضع الخطط، تقديم القيمة، وتنمية العلاقات طويلة الأمد.",
      },
      {
        id: "knowledge-3",
        title: "Salesforce Trailhead",
        url: "https://trailhead.salesforce.com/",
        note: "تعلم CRM وإدارة بيانات العملاء والحسابات والفرص التجارية واستخدام Salesforce.",
      },
      {
        id: "knowledge-4",
        title: "Gainsight Resources",
        url: "https://www.gainsight.com/resources/",
        note: "مقالات وأدلة ودراسات عن Customer Retention وCustomer Health وRenewals وAccount Growth.",
      },
      {
        id: "knowledge-5",
        title: "Strategic Account Management Association Resources",
        url: "https://strategicaccounts.org/resources/",
        note: "أبحاث ودراسات وحالات عملية حول إدارة الحسابات الاستراتيجية، وتحليل العملاء، وبناء القيمة التجارية.",
      },
      {
        id: "knowledge-6",
        title: "Customer Success Association",
        url: "https://www.customersuccessassociation.com/",
        note: "مكتبة معرفية ومجتمع مهني لفهم Customer Success وإدارة العلاقات والاحتفاظ بالعملاء.",
      },
      {
        id: "knowledge-7",
        title: "Gartner — Account Management and Growth",
        url: "https://www.gartner.com/en/sales/topics/account-management-and-growth",
        note: "مفاهيم واستراتيجيات إدارة الحسابات وتطوير Key Accounts وتحسين فرص النمو والاحتفاظ بالعملاء.",
      },
      {
        id: "knowledge-8",
        title: "Oracle — Account Management and Renewals",
        url: "https://www.oracle.com/a/ocom/docs/essential-strategies-for-account-management-and-renewals.pdf",
        note: "دليل عملي لتقسيم الحسابات، وتقييم حالة العملاء، وبناء Account Plans، وتحديد مؤشرات النجاح وتجديد العقود.",
      },
      {
        id: "knowledge-9",
        title: "GitLab — Customer Success Management Handbook",
        url: "https://handbook.gitlab.com/handbook/customer-experience/csm/csm-development/",
        note: "موارد تعلم وتطوير مهني في إدارة نجاح العملاء، وتقييم التفاعل، وتحقيق القيمة، وإدارة العلاقات.",
      },
      {
        id: "knowledge-10",
        title: "RAIN Group",
        url: "https://www.rainsalestraining.com/",
        note: "تعلم Consultative Selling وبناء الثقة واكتشاف احتياجات العملاء وتطوير العلاقات التجارية.",
      },
      {
        id: "knowledge-11",
        title: "Harvard Business Review",
        url: "https://hbr.org/",
        note: "مقالات وأبحاث عن Customer Relationships وAccount Strategy والتفاوض والقيادة وإدارة أصحاب المصلحة.",
      },
      {
        id: "knowledge-12",
        title: "LinkedIn Learning",
        url: "https://www.linkedin.com/learning/",
        note: "دورات في Account Management وClient Relationship Management وCustomer Success والتفاوض والتواصل.",
      },
      {
        id: "knowledge-13",
        title: "Coursera — Business and Customer Management",
        url: "https://www.coursera.org/",
        note: "دورات في إدارة الأعمال، تجربة العميل، التسويق، التفاوض، وتحليل البيانات التجارية.",
      },
      {
        id: "knowledge-14",
        title: "AMplify Account Management Resources",
        url: "https://amplifyam.com/",
        note: "موارد ونماذج عملية لبناء Account Plans، وتحسين اجتماعات مراجعة الحسابات، وتحديد فرص الاحتفاظ والتوسع.",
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
          title: "Account Management Strategy",
          year: null,
          url: "",
          note: "وضع استراتيجية لإدارة كل حساب من خلال فهم نشاط العميل وأهدافه واحتياجاته وقيمته التجارية، وتحديد طريقة تطوير العلاقة وتحقيق نتائج طويلة المدى.",
        },
        {
          id: "before-2",
          title: "Account Planning",
          year: null,
          url: "",
          note: "إعداد خطة لكل حساب تتضمن أهداف العميل وأهداف الشركة والفرص التجارية والمخاطر وأصحاب المصلحة والخطوات المطلوبة لتنمية الحساب.",
        },
        {
          id: "before-3",
          title: "Stakeholder Mapping",
          year: null,
          url: "",
          note: "تحديد الأشخاص المؤثرين داخل مؤسسة العميل، ومعرفة أدوارهم وصلاحيات اتخاذ القرار واحتياجات كل طرف وطبيعة العلاقة معه.",
        },
        {
          id: "before-4",
          title: "Client Relationship Management",
          year: null,
          url: "",
          note: "بناء علاقات مهنية مستمرة مع العملاء من خلال التواصل المنتظم وفهم توقعاتهم ومتابعة احتياجاتهم والمحافظة على الثقة والرضا.",
        },
        {
          id: "before-5",
          title: "Client Needs Assessment",
          year: null,
          url: "",
          note: "اكتشاف احتياجات العميل ومشكلاته وأهدافه من خلال الاجتماعات والأسئلة وتحليل نشاطه، وتحويل المعلومات إلى فرص لتحسين الخدمة أو تقديم حلول إضافية.",
        },
        {
          id: "before-6",
          title: "Customer Onboarding",
          year: null,
          url: "",
          note: "تنظيم بداية العلاقة مع العميل، وتوضيح نطاق الخدمة والأهداف والمسؤوليات والجدول الزمني وقنوات التواصل، والتأكد من انتقاله بسلاسة إلى مرحلة التشغيل.",
        },
        {
          id: "before-7",
          title: "Meeting Management & Documentation",
          year: null,
          url: "",
          note: "إدارة اجتماعات العملاء وتوثيق المناقشات والقرارات والاعتراضات والمهام والمسؤولين ومواعيد التنفيذ، وإرسال Meeting Minutes بعد الاجتماع.",
        },
        {
          id: "before-8",
          title: "Account Review Meetings",
          year: null,
          url: "",
          note: "تنظيم اجتماعات دورية لمراجعة أداء الحساب والنتائج التي تحققت والتحديات والفرص والأهداف القادمة، بما يشمل Quarterly Business Reviews أو QBRs.",
        },
        {
          id: "before-9",
          title: "Customer Expectation Management",
          year: null,
          url: "",
          note: "إدارة توقعات العميل من خلال الاتفاق بوضوح على نطاق العمل والنتائج الممكنة ومواعيد التسليم وحدود الخدمة، وتجنب تقديم وعود غير قابلة للتنفيذ.",
        },
        {
          id: "before-10",
          title: "Cross-functional Coordination",
          year: null,
          url: "",
          note: "التنسيق بين العميل والفرق الداخلية مثل المبيعات والتسويق والتصميم والتطوير والدعم والمالية، لضمان تنفيذ الالتزامات وحل المشكلات.",
        },
        {
          id: "before-11",
          title: "Client Escalation Management",
          year: null,
          url: "",
          note: "التعامل مع شكاوى العملاء والمشكلات الحرجة، وتحديد درجة التصعيد والجهة المسؤولة وخطة الحل، مع إبقاء العميل على اطلاع حتى إغلاق المشكلة.",
        },
        {
          id: "before-12",
          title: "Upselling & Cross-selling",
          year: null,
          url: "",
          note: "اكتشاف فرص بيع خدمات أو منتجات إضافية للعميل الحالي، سواء من خلال تطوير الخدمة الحالية أو تقديم حلول مكملة لاحتياجاته.",
        },
        {
          id: "before-13",
          title: "Contract & Renewal Management",
          year: null,
          url: "",
          note: "متابعة العقود ونطاق الخدمات والقيمة المالية وتواريخ الانتهاء والتجديد، والبدء مبكرًا في مناقشة شروط التجديد والتغييرات المطلوبة.",
        },
        {
          id: "before-14",
          title: "Customer Retention Management",
          year: null,
          url: "",
          note: "الحفاظ على العملاء من خلال متابعة مستوى رضاهم واكتشاف المشكلات مبكرًا ومعالجة أسباب عدم الرضا وتقديم قيمة مستمرة من العلاقة التجارية.",
        },
        {
          id: "before-15",
          title: "Customer Health Assessment",
          year: null,
          url: "",
          note: "تقييم صحة الحساب باستخدام مؤشرات مثل رضا العميل ومستوى التفاعل واستخدام الخدمة وتحقيق النتائج وحالة التواصل ومخاطر عدم التجديد.",
        },
        {
          id: "before-16",
          title: "Revenue & Account Growth Analysis",
          year: null,
          url: "",
          note: "تحليل الإيرادات الحالية والمتوقعة لكل حساب، ومتابعة نمو قيمة العقود وفرص التوسع والبيع الإضافي ومقارنة النتائج بالأهداف التجارية.",
        },
        {
          id: "before-17",
          title: "Customer Satisfaction Measurement",
          year: null,
          url: "",
          note: "قياس رضا العملاء من خلال الاستبيانات والمقابلات والتعليقات، واستخدام النتائج لتحديد المشكلات وتحسين جودة الخدمة والعلاقة التجارية.",
        },
        {
          id: "before-18",
          title: "Account Performance Reporting",
          year: null,
          url: "",
          note: "إعداد تقارير توضح أداء الحساب والإيرادات والفرص المفتوحة والمهام المنجزة ومواعيد التجديد ورضا العميل والمخاطر والتوصيات.",
        },
        {
          id: "before-19",
          title: "Customer Churn Analysis",
          year: null,
          url: "",
          note: "تحليل أسباب فقدان العملاء أو عدم تجديد العقود، مثل ضعف النتائج أو مشكلات الخدمة أو تغير الميزانية أو انتقال العميل إلى منافس، ووضع إجراءات وقائية.",
        },
        {
          id: "before-20",
          title: "Customer Retention Rate",
          year: null,
          url: "",
          note: "قياس نسبة العملاء الذين استمروا خلال فترة محددة: ((عدد العملاء في نهاية الفترة - العملاء الجدد خلال الفترة) ÷ عدد العملاء في بداية الفترة) × 100.",
        },
        {
          id: "before-21",
          title: "Customer Churn Rate",
          year: null,
          url: "",
          note: "قياس نسبة العملاء الذين فقدتهم الشركة خلال فترة محددة: (عدد العملاء الذين غادروا خلال الفترة ÷ عدد العملاء في بداية الفترة) × 100.",
        },
        {
          id: "before-22",
          title: "Net Revenue Retention (NRR)",
          year: null,
          url: "",
          note: "قياس نمو أو تراجع الإيرادات من العملاء الحاليين خلال فترة محددة: ((الإيرادات المتكررة في البداية + التوسعات - التخفيضات - الإيرادات المفقودة بسبب الانسحاب) ÷ الإيرادات المتكررة في البداية) × 100.",
        },
        {
          id: "before-23",
          title: "Customer Lifetime Value (CLV)",
          year: null,
          url: "",
          note: "تقدير القيمة المالية التي يحققها العميل طوال فترة علاقته بالشركة، باستخدام نموذج الحساب المناسب لطبيعة الإيرادات وتكلفة الخدمة ومدة العلاقة.",
        },
        {
          id: "before-24",
          title: "Account Growth Rate",
          year: null,
          url: "",
          note: "قياس نمو إيرادات الحساب مقارنة بفترة سابقة: ((إيرادات الحساب الحالية - إيراداته السابقة) ÷ إيراداته السابقة) × 100.",
        },
        {
          id: "before-25",
          title: "Renewal Rate",
          year: null,
          url: "",
          note: "قياس نسبة العقود المؤهلة للتجديد التي تم تجديدها خلال فترة محددة: (عدد العقود المجددة ÷ عدد العقود المستحقة للتجديد) × 100.",
        },
        {
          id: "before-26",
          title: "Customer Satisfaction Score (CSAT)",
          year: null,
          url: "",
          note: "قياس رضا العملاء عن تجربة أو خدمة معينة من خلال استبيان، ويمكن حسابه كنسبة الإجابات الإيجابية من إجمالي الإجابات وفق مقياس التقييم المستخدم.",
        },
        {
          id: "before-27",
          title: "Net Promoter Score (NPS)",
          year: null,
          url: "",
          note: "قياس استعداد العميل للتوصية بالشركة أو الخدمة: نسبة المروجين (Promoters) ناقص نسبة المنتقدين (Detractors)، ويكون الناتج بين -100 و100.",
        },
        {
          id: "before-28",
          title: "Average Revenue Per Account (ARPA)",
          year: null,
          url: "",
          note: "قياس متوسط الإيرادات لكل حساب خلال فترة محددة: إجمالي الإيرادات خلال الفترة ÷ متوسط عدد الحسابات النشطة خلال الفترة.",
        },
        {
          id: "before-29",
          title: "Expansion Revenue",
          year: null,
          url: "",
          note: "قياس الإيرادات الإضافية الناتجة عن العملاء الحاليين من خلال Upselling أو Cross-selling أو زيادة نطاق الخدمات، مع فصلها عن إيرادات العملاء الجدد.",
        },
        {
          id: "before-30",
          title: "Customer Response & Resolution Time",
          year: null,
          url: "",
          note: "متابعة متوسط زمن الاستجابة لطلبات العملاء ومتوسط زمن حل المشكلات، بهدف تحسين سرعة التواصل وجودة تقديم الخدمة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل أداء الحسابات والإيرادات والتجديدات والفرص المفتوحة باستخدام الجداول والمعادلات وPivot Tables وإعداد تقارير العملاء.",
        },
        {
          id: "tool-2",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة حسابات العملاء وجهات الاتصال والفرص التجارية والأنشطة والاجتماعات ومتابعة الإيرادات وسجل العلاقة التجارية.",
        },
        {
          id: "tool-3",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال العقود والاتفاقيات ومتابعة التوقيعات الإلكترونية وإدارة إجراءات اعتماد وتجديد التعاقدات.",
        },
        {
          id: "tool-4",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل بيانات الحسابات والعملاء وتحويلها إلى تقارير ولوحات مرئية تساعد في فهم الإيرادات والاحتفاظ بالعملاء واتخاذ القرارات.",
        },
        {
          id: "tool-5",
          title: "Microsoft Dynamics 365 Sales",
          year: 2003,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة الحسابات والعملاء والفرص والتوقعات التجارية، مع ربط أنشطة المبيعات ببيانات العملاء. المنتج الحالي Dynamics 365 Sales تطور من Microsoft CRM.",
        },
        {
          id: "tool-6",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "فهم أداء المواقع والتطبيقات وسلوك المستخدمين عند إدارة حسابات العملاء في شركات التسويق والخدمات الرقمية. GA4 هو الإصدار الحالي من Google Analytics وليس تاريخ بداية Google Analytics الأصلي.",
        },
        {
          id: "tool-7",
          title: "Zoho CRM",
          year: 2005,
          url: "https://www.zoho.com/crm/",
          note: "إدارة الحسابات وجهات الاتصال وسجل التفاعلات والمهام والتقارير التجارية ومتابعة فرص البيع.",
        },
        {
          id: "tool-8",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "تنظيم بيانات العملاء والحسابات وتسجيل المحادثات والمهام ومتابعة مراحل العلاقة التجارية والصفقات.",
        },
        {
          id: "tool-9",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إنشاء Account Tracking Sheets ومتابعة الاجتماعات والمهام ومواعيد التجديد ومؤشرات الأداء ومشاركة البيانات مع الفريق.",
        },
        {
          id: "tool-10",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "تنسيق المهام والمشروعات المرتبطة بالعملاء ومتابعة التزامات الفرق الداخلية ومواعيد التسليم والمسؤوليات.",
        },
        {
          id: "tool-11",
          title: "Gainsight",
          year: 2009,
          url: "https://www.gainsight.com/",
          note: "إدارة Customer Success ومراقبة Customer Health ومتابعة مخاطر فقدان العملاء وفرص التجديد والتوسع.",
        },
        {
          id: "tool-12",
          title: "Pipedrive",
          year: 2010,
          url: "https://www.pipedrive.com/",
          note: "متابعة مراحل التعامل مع العملاء وإدارة الأنشطة والصفقات والتذكيرات والفرص المتاحة للتوسع.",
        },
        {
          id: "tool-13",
          title: "Totango",
          year: 2010,
          url: "https://www.totango.com/",
          note: "إدارة دورة حياة العميل ومتابعة Customer Health وتنظيم أنشطة Customer Success والاحتفاظ بالعملاء.",
        },
        {
          id: "tool-14",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "بناء لوحات بيانات لمراقبة الإيرادات والاحتفاظ بالعملاء ونمو الحسابات ومؤشرات الأداء وربط مصادر البيانات.",
        },
        {
          id: "tool-15",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "إجراء اجتماعات العملاء ومراجعات الحسابات والعروض التقديمية ومناقشات التجديد والتوسع التجاري.",
        },
        {
          id: "tool-16",
          title: "PandaDoc",
          year: 2011,
          url: "https://www.pandadoc.com/",
          note: "إعداد عروض الأسعار والمقترحات التجارية والاتفاقيات ومتابعة مراجعتها واعتمادها إلكترونيًا.",
        },
        {
          id: "tool-17",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنظيم مواعيد الاجتماعات الدورية مع العملاء وتسهيل جدولة مراجعات الحسابات ومكالمات المتابعة.",
        },
        {
          id: "tool-18",
          title: "Clari",
          year: 2013,
          url: "https://www.clari.com/",
          note: "متابعة الإيرادات والفرص التجارية والتوقعات ومخاطر الحسابات وتحليل أداء خط المبيعات والتنبؤ بالإيرادات.",
        },
        {
          id: "tool-19",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن أصحاب القرار داخل حسابات العملاء وفهم هيكل المؤسسات وتطوير العلاقات مع أصحاب المصلحة ومتابعة التغيرات المهنية.",
        },
        {
          id: "tool-20",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم سلوك زوار مواقع العملاء من خلال الخرائط الحرارية وتسجيلات الجلسات والاستبيانات، لدعم مناقشات تحسين تجربة المستخدم والأداء.",
        },
        {
          id: "tool-21",
          title: "Apollo.io",
          year: 2015,
          url: "https://www.apollo.io/",
          note: "البحث عن جهات الاتصال التجارية وتنظيم بيانات العملاء المحتملين ودعم أنشطة التواصل وتطوير العلاقات مع الحسابات.",
        },
        {
          id: "tool-22",
          title: "ChurnZero",
          year: 2015,
          url: "https://churnzero.com/",
          note: "متابعة تفاعل العملاء واستخدام المنتجات ومؤشرات احتمالية الانسحاب وتحسين الاحتفاظ بالعملاء والتجديدات.",
        },
        {
          id: "tool-23",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق Account Plans واجتماعات العملاء والأهداف والقرارات ومتابعة المهام وسجل العلاقة مع كل حساب.",
        },
        {
          id: "tool-24",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "التواصل مع العملاء والفرق الداخلية وإدارة الاجتماعات ومشاركة ملفات الحسابات والتنسيق بين الأقسام.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل مكالمات واجتماعات العملاء باستخدام Conversation Intelligence لاستخراج الاحتياجات والاعتراضات والفرص التجارية ومراجعة جودة المحادثات وتحديد فرص البيع والتوسع.",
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
        title: "Build a Client Account Profile",
        note: "اختر عميلًا افتراضيًا وأنشئ ملفًا متكاملًا له يشمل نشاطه التجاري، وحجم الشركة، والخدمات المستخدمة، وأهدافه، وأصحاب القرار، وتاريخ التعاملات، والتحديات الحالية.",
      },
      {
        id: "practice-2",
        title: "Create an Account Segmentation Model",
        note: "قسّم مجموعة من العملاء حسب الإيرادات، والقيمة الاستراتيجية، وإمكانية النمو، ومخاطر فقدان العميل. حدد مستوى الخدمة والأولوية المناسب لكل فئة.",
      },
      {
        id: "practice-3",
        title: "Develop an Ideal Account Profile",
        note: "حدد مواصفات الحساب الذي يستحق استثمار وقت ومجهود أكبر، مثل حجم الإيرادات المحتملة، ومدى توافق احتياجاته مع خدمات الشركة، وإمكانية التوسع معه.",
      },
      {
        id: "practice-4",
        title: "Map Client Stakeholders",
        note: "أنشئ خريطة للأشخاص المؤثرين داخل حساب العميل، وحدد صاحب القرار، والمستخدم الفعلي، والمسؤول المالي، والمؤثرين، وطبيعة العلاقة مع كل شخص.",
      },
      {
        id: "practice-5",
        title: "Build a Strategic Account Plan",
        note: "ضع خطة لحساب عميل رئيسي تتضمن أهدافه، والإيرادات الحالية، وفرص النمو، والمخاطر، وأصحاب المصلحة، والأنشطة المطلوبة خلال الربع القادم.",
      },
      {
        id: "practice-6",
        title: "Prepare for a Client Meeting",
        note: "جهّز اجتماعًا مع عميل قائم من خلال مراجعة سجل التواصل، والاتفاقيات، والنتائج السابقة، والمشكلات المفتوحة، ثم حدد هدف الاجتماع والأسئلة والقرارات المطلوبة.",
      },
      {
        id: "practice-7",
        title: "Conduct a Client Discovery Meeting",
        note: "نفّذ محاكاة لاجتماع اكتشاف احتياجات عميل، واستخدم أسئلة مفتوحة لفهم أهدافه وتحدياته وتوقعاته وأولوياته والميزانية والجدول الزمني.",
      },
      {
        id: "practice-8",
        title: "Create a Client Communication Plan",
        note: "صمم جدول تواصل لكل حساب يحدد نوع التواصل وتكراره وقناته والمسؤول عنه، مع التمييز بين المتابعة التشغيلية والاجتماعات الاستراتيجية.",
      },
      {
        id: "practice-9",
        title: "Write a Professional Meeting Recap",
        note: "بعد اجتماع افتراضي، اكتب ملخصًا يتضمن ما تمت مناقشته، والقرارات، والالتزامات، والمسؤول عن كل مهمة، والمواعيد النهائية، والخطوة التالية.",
      },
      {
        id: "practice-10",
        title: "Build a Client Health Scorecard",
        note: "صمم نموذجًا لتقييم صحة الحساب بناءً على رضا العميل، ومعدل استخدام الخدمة، وسرعة حل المشكلات، ومستوى التفاعل، والالتزام المالي، واحتمالية التجديد.",
      },
      {
        id: "practice-11",
        title: "Monitor Client Satisfaction",
        note: "أنشئ استبيانًا قصيرًا لقياس رضا العميل عن الخدمة والتواصل وسرعة الاستجابة وجودة التنفيذ، ثم حلل النتائج وحدد الإجراءات التصحيحية.",
      },
      {
        id: "practice-12",
        title: "Analyze Account Revenue",
        note: "حلل إيرادات مجموعة من الحسابات خلال عدة أشهر، واحسب معدل النمو، ومتوسط الإيراد لكل حساب، ونسبة مساهمة كل عميل في إجمالي الإيرادات.",
      },
      {
        id: "practice-13",
        title: "Identify Upselling Opportunities",
        note: "راجع خدمات عميل حالي وحدد خدمة إضافية أو مستوى أعلى يمكن أن يحقق له قيمة فعلية، ثم جهز مبررات تجارية لعرض الفرصة.",
      },
      {
        id: "practice-14",
        title: "Identify Cross-selling Opportunities",
        note: "ادرس احتياجات العميل الحالية وابحث عن خدمات أخرى مكملة لما يستخدمه بالفعل، ثم اربط كل فرصة بمشكلة أو هدف واضح لدى العميل.",
      },
      {
        id: "practice-15",
        title: "Prepare an Account Growth Proposal",
        note: "أنشئ مقترحًا لتوسيع حساب قائم يشمل الوضع الحالي، والفرصة، والحل المقترح، والقيمة المتوقعة، والتكلفة، والعائد، وخطة التنفيذ.",
      },
      {
        id: "practice-16",
        title: "Prepare a Quarterly Business Review (QBR)",
        note: "أنشئ عرض مراجعة ربع سنوية لعميل يتضمن الأهداف المتفق عليها، والنتائج الفعلية، ومؤشرات الأداء، والإنجازات، والتحديات، وخطة الربع القادم.",
      },
      {
        id: "practice-17",
        title: "Manage a Client Renewal",
        note: "أنشئ خطة لتجديد عقد عميل تشمل تاريخ انتهاء الاتفاقية، ومراجعة القيمة المقدمة، ومستوى الرضا، والميزانية، ومخاطر عدم التجديد، وخطوات إتمام التجديد.",
      },
      {
        id: "practice-18",
        title: "Handle a Renewal Negotiation",
        note: "نفّذ محاكاة تفاوض مع عميل يطلب تخفيض السعر عند التجديد. وضح القيمة المقدمة، وادرس البدائل، وحدد حدود التفاوض وصلاحيات الموافقة.",
      },
      {
        id: "practice-19",
        title: "Manage a Client Complaint",
        note: "تعامل مع شكوى افتراضية تتعلق بجودة الخدمة أو تأخر التنفيذ. وثّق المشكلة، وافهم تأثيرها، واتفق مع الفرق المعنية على خطة حل ومواعيد واضحة.",
      },
      {
        id: "practice-20",
        title: "Create a Client Escalation Plan",
        note: "صمم مسار تصعيد للمشكلات حسب درجة الخطورة وتأثيرها على العميل، وحدد متى تتدخل الإدارة ومتى يتم إشراك الفرق الفنية أو المالية أو التشغيلية.",
      },
      {
        id: "practice-21",
        title: "Build a Risk Register for Client Accounts",
        note: "أنشئ سجلًا لمخاطر الحسابات يتضمن احتمالية فقدان العميل، وتأخر الدفع، وضعف الاستخدام، وعدم رضا أصحاب القرار، وتأخر التنفيذ، مع تحديد إجراءات المعالجة.",
      },
      {
        id: "practice-22",
        title: "Prepare a Client Retention Strategy",
        note: "اختر حسابًا معرضًا لفقدان العميل، وحلل أسباب الخطر، ثم ضع خطة للاحتفاظ به تتضمن إجراءات قصيرة وطويلة الأجل ومؤشرات لقياس التحسن.",
      },
      {
        id: "practice-23",
        title: "Manage an At-Risk Account",
        note: "تعامل مع عميل انخفض تفاعله وبدأ في إبداء عدم الرضا. جهز خطة إنقاذ للحساب تشمل اجتماعًا مع صاحب القرار، وتحليل المشكلة، والتزامات قابلة للقياس.",
      },
      {
        id: "practice-24",
        title: "Coordinate Internal Delivery Teams",
        note: "أنشئ خطة تنسيق بين العميل وفرق التنفيذ وخدمة العملاء والمالية والمبيعات، مع تحديد المسؤوليات ومواعيد التسليم ونقاط المتابعة.",
      },
      {
        id: "practice-25",
        title: "Create an Account Performance Dashboard",
        note: "صمم Dashboard تعرض الإيرادات، والنمو، والتجديدات، ورضا العملاء، والمخاطر، وفرص التوسع، وحالة المهام المفتوحة لكل حساب.",
      },
      {
        id: "practice-26",
        title: "Analyze Account Profitability",
        note: "احسب ربحية حساب افتراضي بعد خصم تكلفة تقديم الخدمة والدعم والوقت التشغيلي والخصومات. قارن الإيراد بالهامش الفعلي وحدد الحسابات التي تحتاج إلى إعادة تقييم.",
      },
      {
        id: "practice-27",
        title: "Manage a Client Budget Discussion",
        note: "نفّذ محاكاة اجتماع يناقش فيه العميل تخفيض الميزانية. افهم أولوياته، وحدد الخدمات الأساسية، وقدم بدائل تحافظ على القيمة ضمن الميزانية المتاحة.",
      },
      {
        id: "practice-28",
        title: "Create an Account Handover Document",
        note: "جهّز مستند تسليم حساب من Account Manager إلى زميل آخر يتضمن بيانات العميل، والعقود، وأصحاب القرار، وسجل التواصل، والمشكلات، والفرص، والالتزامات القادمة.",
      },
      {
        id: "practice-29",
        title: "Manage Multiple Client Accounts",
        note: "تدرب على إدارة خمسة حسابات مختلفة في وقت واحد، وحدد أولوياتك حسب الإيرادات والمخاطر والمواعيد النهائية وأهمية كل عميل، ثم أنشئ جدول متابعة أسبوعيًا.",
      },
      {
        id: "practice-30",
        title: "Conduct a Client Business Review",
        note: "نفّذ اجتماعًا استراتيجيًا مع عميل لمراجعة أهدافه التجارية ونتائج التعاون، واكتشف فرصًا جديدة لتحسين الأداء أو توسيع نطاق الخدمات.",
      },
      {
        id: "practice-31",
        title: "Build an Account Expansion Forecast",
        note: "أنشئ توقعات لنمو مجموعة حسابات خلال الربع القادم بناءً على فرص Upselling وCross-selling واحتمالية إغلاق كل فرصة وقيمتها المتوقعة.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Account Management Simulation",
        note: "أدر حساب عميل افتراضي من مرحلة استلامه وحتى التجديد: افهم احتياجاته، وابنِ العلاقة، وتابع التنفيذ، وعالج المشكلات، وقِس الرضا، واكتشف فرص النمو، وقدّم تقريرًا نهائيًا عن أداء الحساب.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Client Stops Responding",
        note: "عندما يتوقف العميل عن الرد، راجع آخر تواصل ودرجة أهمية الموضوع، ثم استخدم قناة مناسبة للمتابعة برسالة واضحة ومحددة. تجنب تكرار الرسائل دون إضافة قيمة، وحاول الوصول إلى صاحب مصلحة بديل عند الحاجة.",
      },
      {
        id: "troubleshooting-2",
        title: "Client Is Dissatisfied with the Service",
        note: "استمع للعميل دون دفاعية، وحدد الفجوة بين توقعاته وما تم تقديمه فعليًا. وثّق نقاط الاعتراض، واتفق مع الفرق المسؤولة على خطة تصحيح ومواعيد واضحة، ثم تابع حتى تأكيد رضا العميل.",
      },
      {
        id: "troubleshooting-3",
        title: "Client Threatens to Leave",
        note: "تعامل مع الموقف باعتباره خطرًا على الحساب. اكتشف السبب الحقيقي، وحدد ما إذا كان متعلقًا بالجودة أو السعر أو التواصل أو النتائج، ثم قدم خطة احتفاظ واقعية مع مسؤوليات ومواعيد قابلة للمتابعة.",
      },
      {
        id: "troubleshooting-4",
        title: "Low Client Engagement",
        note: "إذا انخفض تفاعل العميل مع الاجتماعات أو التقارير، افحص مدى ارتباط الخدمة بأهدافه الحالية. غيّر أسلوب التواصل، وقدم تحديثات ذات قيمة، وتأكد من إشراك الأشخاص المناسبين داخل حساب العميل.",
      },
      {
        id: "troubleshooting-5",
        title: "Unclear Client Expectations",
        note: "عندما تكون توقعات العميل غير واضحة، أعد مراجعة نطاق العمل والنتائج المطلوبة ومعايير القبول. حوّل التوقعات العامة إلى مخرجات ومواعيد ومؤشرات محددة، واحصل على تأكيد مكتوب.",
      },
      {
        id: "troubleshooting-6",
        title: "Scope Creep",
        note: "إذا بدأ العميل في طلب أعمال خارج نطاق الاتفاق، وثّق الطلبات الإضافية وقارنها بالعقد أو Statement of Work. وضح تأثيرها على الوقت والتكلفة، واطلب موافقة رسمية قبل بدء التنفيذ.",
      },
      {
        id: "troubleshooting-7",
        title: "Repeated Delivery Delays",
        note: "راجع أسباب التأخير مع فريق التنفيذ، وحدد المهام المتعثرة والاعتماديات والموارد المطلوبة. أبلغ العميل بتحديث واقعي وخطة تعويض أو إعادة جدولة، ولا تعد بموعد غير مؤكد.",
      },
      {
        id: "troubleshooting-8",
        title: "Internal Team Does Not Respond",
        note: "حدد الطلب المطلوب والجهة المسؤولة والموعد المتفق عليه، ثم صعّد الموضوع وفق مسار العمل الداخلي. وضح أثر التأخير على العميل، واتفق على مسؤول واحد لتنسيق الحل.",
      },
      {
        id: "troubleshooting-9",
        title: "Client Complains About Poor Communication",
        note: "راجع سرعة الرد وتكرار التحديثات ووضوح المسؤوليات. اتفق مع العميل على قناة تواصل ومواعيد تحديث ثابتة، وعيّن نقطة اتصال واضحة، ثم راقب الالتزام بالاتفاق.",
      },
      {
        id: "troubleshooting-10",
        title: "Client Requests an Unapproved Discount",
        note: "افهم سبب طلب الخصم، ثم راجع قيمة الحساب وربحيته وشروط التعاقد. قدم بدائل مثل تعديل نطاق الخدمة أو مدة العقد، ولا تتجاوز صلاحياتك في اعتماد الأسعار.",
      },
      {
        id: "troubleshooting-11",
        title: "Renewal Is at Risk",
        note: "إذا اقترب موعد التجديد دون موافقة العميل، راجع مستوى الرضا والنتائج المحققة والاعتراضات المفتوحة. تواصل مع صاحب القرار مبكرًا، وحدد متطلبات التجديد وخطة معالجة المخاطر.",
      },
      {
        id: "troubleshooting-12",
        title: "Client Delays Payment",
        note: "راجع الفواتير وشروط السداد وسجل المدفوعات، وتواصل مع العميل لفهم سبب التأخير. نسّق مع المالية بشأن المبالغ المستحقة وخيارات المعالجة، ووثق أي اتفاق جديد.",
      },
      {
        id: "troubleshooting-13",
        title: "Client Disputes an Invoice",
        note: "قارن الفاتورة بالعقد وأوامر الشراء والخدمات المقدمة. حدد البنود محل الخلاف، واطلب المستندات اللازمة، ثم نسّق مع المالية لتصحيح الخطأ أو توضيح أساس الفاتورة.",
      },
      {
        id: "troubleshooting-14",
        title: "Multiple Stakeholders Have Conflicting Priorities",
        note: "حدد أهداف كل طرف وتأثيره في القرار، ثم اجمع أصحاب المصلحة لمناقشة الأولويات. اربط الخيارات بأهداف العمل والاتفاقيات، ووثق القرار النهائي والجهة المسؤولة.",
      },
      {
        id: "troubleshooting-15",
        title: "Key Decision Maker Leaves the Client Company",
        note: "أعد بناء خريطة أصحاب المصلحة، وتعرف على المسؤول الجديد، وقدم له ملخصًا واضحًا عن العلاقة والنتائج والاتفاقيات. لا تفترض أن التفاهم السابق سينتقل تلقائيًا إلى الإدارة الجديدة.",
      },
      {
        id: "troubleshooting-16",
        title: "Client Requests an Unsupported Feature",
        note: "افهم الحاجة التجارية وراء الطلب، وميّز بين المشكلة والحل الذي يقترحه العميل. ناقش البدائل المتاحة مع فريق المنتج أو التنفيذ، وقدم إجابة واضحة دون تقديم وعود غير معتمدة.",
      },
      {
        id: "troubleshooting-17",
        title: "Client Does Not See the Value of the Service",
        note: "راجع الأهداف الأصلية والنتائج الفعلية، واجمع أدلة قابلة للقياس توضح القيمة المحققة. إذا كانت النتائج ضعيفة، حدد الفجوة وخطة التحسين بدل الاكتفاء بعرض إنجازات لا تهم العميل.",
      },
      {
        id: "troubleshooting-18",
        title: "Low Product or Service Adoption",
        note: "افحص مدى استخدام العميل للخدمة، وحدد المستخدمين غير النشطين والعوائق التي تمنع الاستفادة. نسّق جلسات تدريب أو إعداد إضافية، وتابع مؤشرات الاستخدام بعد التدخل.",
      },
      {
        id: "troubleshooting-19",
        title: "Upselling Proposal Gets Rejected",
        note: "لا تكرر العرض بنفس الطريقة. اكتشف هل الرفض بسبب التوقيت أو الميزانية أو عدم وجود حاجة واضحة. أعد تقييم الفرصة، واربط أي عرض لاحق بهدف تجاري حقيقي لدى العميل.",
      },
      {
        id: "troubleshooting-20",
        title: "Cross-selling Opportunity Is Not Relevant",
        note: "راجع احتياجات العميل ومدى توافق الخدمة الإضافية مع استخدامه الحالي. لا تدفع منتجًا غير مناسب لمجرد زيادة الإيرادات، وركز على الفرص التي تحسن قيمة العلاقة.",
      },
      {
        id: "troubleshooting-21",
        title: "Account Revenue Is Declining",
        note: "حلل تغير الإيرادات على مستوى الخدمات والمنتجات والفترات الزمنية. ابحث عن انخفاض الاستخدام أو إلغاء خدمات أو خصومات أو تأخر تجديد، ثم حدد أسباب التراجع وخطة استعادة الإيراد.",
      },
      {
        id: "troubleshooting-22",
        title: "Account Is Profitable on Paper but Costly to Serve",
        note: "راجع ساعات العمل والدعم والتعديلات المتكررة والتكاليف التشغيلية والخصومات. احسب الربحية الفعلية، ثم ناقش تحسين العمليات أو تعديل النطاق أو إعادة التسعير.",
      },
      {
        id: "troubleshooting-23",
        title: "Client Requests Urgent Work Outside the Plan",
        note: "قيّم أهمية الطلب وتأثيره على الالتزامات الحالية، ثم راجع قدرة الفريق على التنفيذ. وضح الخيارات والتكلفة والمواعيد، واحصل على موافقة قبل تغيير الأولويات.",
      },
      {
        id: "troubleshooting-24",
        title: "Account Information Is Incomplete in CRM",
        note: "راجع بيانات الحساب وجهات الاتصال والعقود والاجتماعات والفرص والمهام. حدّث السجلات بمعلومات موثوقة، وحدد الحقول الإلزامية وآلية مراجعة دورية لمنع تكرار المشكلة.",
      },
      {
        id: "troubleshooting-25",
        title:
          "Two Employees Contact the Same Client with Conflicting Messages",
        note: "راجع سجل التواصل وحدد مالك الحساب ونقطة الاتصال الأساسية. نسّق مع الزملاء لتوحيد الرسائل، ووضح للعميل من المسؤول عن المتابعة لتجنب الارتباك.",
      },
      {
        id: "troubleshooting-26",
        title: "Client Escalates an Issue to Senior Management",
        note: "اجمع الوقائع والتواريخ والوعود السابقة والإجراءات التي اتخذت. أعد خطة استجابة واضحة، وأشرك المسؤولين المناسبين، وتابع العميل بتحديثات دقيقة حتى إغلاق التصعيد.",
      },
      {
        id: "troubleshooting-27",
        title: "Account Plan Is Not Being Executed",
        note: "قارن الأنشطة المنفذة بالخطة والأهداف والمواعيد، وحدد ما تعطل ومن المسؤول عنه. أعد ترتيب الأولويات، وقسّم الخطة إلى خطوات قصيرة بمسؤوليات واضحة.",
      },
      {
        id: "troubleshooting-28",
        title: "Client Requests a Competitor Comparison",
        note: "اجمع معلومات موثوقة عن البدائل المتاحة وقارن القيمة والنتائج والخدمة والتكلفة والملاءمة. تجنب الادعاءات غير المثبتة أو التقليل من المنافسين، وركز على ما يهم العميل.",
      },
      {
        id: "troubleshooting-29",
        title: "Customer Health Score Shows Conflicting Signals",
        note: "قد يكون العميل راضيًا في الاجتماعات لكنه ضعيف الاستخدام أو متأخرًا في الدفع. لا تعتمد على مؤشر واحد؛ راجع مصادر البيانات وتحدث مع أصحاب المصلحة لتكوين تقييم متوازن.",
      },
      {
        id: "troubleshooting-30",
        title: "Managing Too Many Accounts at the Same Time",
        note: "أعد تقسيم الحسابات حسب القيمة والمخاطر والفرص والالتزامات. استخدم CRM لتنظيم المتابعة، وحدد تكرار التواصل المناسب لكل فئة، واطلب إعادة توزيع الحسابات عند تجاوز القدرة التشغيلية.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Account Manager
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Assigned Client Accounts",
          url: "https://knowledge.hubspot.com/customer-success/use-the-customer-success-workspace",
          note: "يبدأ اليوم بمراجعة قائمة الحسابات المسؤولة عنها، وحالة كل عميل، وآخر تواصل، والمهام المفتوحة، ومواعيد الاجتماعات والتجديدات.",
        },
        {
          id: "junior-day-2",
          title: "Check Client Emails and Messages",
          url: "https://knowledge.hubspot.com/inbox/manage-your-conversations-in-the-conversations-inbox",
          note: "يراجع رسائل العملاء والطلبات الجديدة، ويحدد الأولويات حسب درجة الأهمية والاستعجال، ثم يرد على الاستفسارات التي تقع ضمن صلاحياته.",
        },
        {
          id: "junior-day-3",
          title: "Update CRM Records",
          url: "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_basics/lex_implementation_basics_accounts",
          note: "يسجل المكالمات والاجتماعات والملاحظات والطلبات والقرارات داخل CRM، ويتأكد من تحديث بيانات جهات الاتصال وحالة كل حساب.",
        },
        {
          id: "junior-day-4",
          title: "Follow Up on Open Client Requests",
          url: "https://www.atlassian.com/itsm/service-request-management",
          note: "يتابع الطلبات المفتوحة مع فرق التنفيذ والدعم والمالية، ويتأكد من وجود مسؤول واضح وموعد متوقع للإنجاز، ثم يحدث العميل بالتطورات.",
        },
        {
          id: "junior-day-5",
          title: "Prepare Client Meeting Materials",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يجمع بيانات الحساب وسجل التعاملات والتقارير والمشكلات الحالية، ويجهز جدول أعمال الاجتماع والنقاط التي تحتاج إلى قرار أو توضيح.",
        },
        {
          id: "junior-day-6",
          title: "Attend Client Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/customer-interview",
          note: "يشارك في اجتماعات العملاء، ويستمع إلى احتياجاتهم وملاحظاتهم، ويسجل الالتزامات والأسئلة التي تحتاج إلى متابعة مع الفريق.",
        },
        {
          id: "junior-day-7",
          title: "Send Meeting Recaps",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يرسل ملخص الاجتماع إلى العميل والأطراف الداخلية، موضحًا القرارات والمهام والمسؤوليات والمواعيد والخطوة التالية.",
        },
        {
          id: "junior-day-8",
          title: "Monitor Service Delivery",
          url: "https://www.atlassian.com/itsm/service-request-management",
          note: "يتابع تقدم الخدمات أو المشروعات التي يحصل عليها العميل، ويتأكد من الالتزام بنطاق العمل والمواعيد المتفق عليها، ويرفع أي تأخير للمسؤول.",
        },
        {
          id: "junior-day-9",
          title: "Collect Client Feedback",
          url: "https://www.qualtrics.com/experience-management/customer/customer-feedback/",
          note: "يتواصل مع العملاء لجمع ملاحظاتهم عن جودة الخدمة وسرعة الاستجابة والتجربة العامة، ويسجل الملاحظات التي تتطلب تحسينًا.",
        },
        {
          id: "junior-day-10",
          title: "Support Renewal Preparation",
          url: "https://support.gainsight.com/docs/renewal-center-overview",
          note: "يراجع تواريخ انتهاء العقود والحسابات التي تقترب من التجديد، ويجمع بيانات الاستخدام والنتائج والمستندات اللازمة لبدء إجراءات التجديد.",
        },
        {
          id: "junior-day-11",
          title: "Identify Potential Account Growth",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يراقب احتياجات العملاء الجديدة والطلبات المتكررة، ويحدد فرصًا محتملة لتقديم خدمات إضافية، ثم يناقشها مع المسؤول الأكثر خبرة.",
        },
        {
          id: "junior-day-12",
          title: "Coordinate with Internal Departments",
          url: "https://www.atlassian.com/team-playbook",
          note: "يتواصل مع المبيعات وخدمة العملاء والعمليات والمالية والفرق الفنية لتنسيق متطلبات الحسابات وضمان وصول المعلومات الصحيحة.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Account Status Reports",
          url: "https://knowledge.hubspot.com/customer-success/use-the-customer-success-workspace",
          note: "يحدث تقارير الحسابات التي يديرها، ويعرض حالة الطلبات والرضا والمشكلات والتجديدات والفرص، ويرفع النقاط التي تحتاج إلى تدخل.",
        },
        {
          id: "junior-day-14",
          title: "Plan the Next Working Day",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يراجع المهام غير المكتملة، ويرتب أولويات اليوم التالي، ويؤكد مواعيد الاجتماعات والمتابعات والتزامات العملاء.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Strategic Account Portfolio",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يبدأ بمراجعة أداء محفظة الحسابات، مع التركيز على الإيرادات والربحية والنمو والتجديدات والحسابات المعرضة للفقدان.",
        },
        {
          id: "senior-day-2",
          title: "Prioritize High-Value Accounts",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يحدد الحسابات التي تحتاج إلى تدخل استراتيجي أو اهتمام إداري، بناءً على قيمتها التجارية وحجم الفرص والمخاطر وتأثيرها على الإيرادات.",
        },
        {
          id: "senior-day-3",
          title: "Lead Strategic Client Meetings",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يقود اجتماعات مع أصحاب القرار لدى العملاء الرئيسيين لمراجعة النتائج والأهداف طويلة الأجل ومناقشة فرص التعاون والتوسع.",
        },
        {
          id: "senior-day-4",
          title: "Conduct Quarterly Business Reviews",
          url: "https://www.gainsight.com/blog/5-ways-gainsight-uses-gainsight-to-drive-expansion-sales/",
          note: "يجهز ويقود مراجعات الأعمال الدورية مع الحسابات الاستراتيجية، ويعرض النتائج مقابل الأهداف ويحدد المبادرات المطلوبة للفترة القادمة.",
        },
        {
          id: "senior-day-5",
          title: "Review Account Growth Opportunities",
          url: "https://www.gainsight.com/blog/renewals-expansion-a-primer/",
          note: "يراجع فرص Upselling وCross-selling والتوسع في نطاق الخدمات، ويقيّم قيمتها واحتمالية نجاحها وربحيتها قبل اعتماد الأولويات.",
        },
        {
          id: "senior-day-6",
          title: "Handle Critical Client Escalations",
          url: "https://www.atlassian.com/incident-management",
          note: "يتدخل في المشكلات الحساسة التي تهدد العلاقة أو العقد، ويجمع الأطراف المعنية، ويتخذ قرارات ضمن صلاحياته لضمان معالجة المشكلة.",
        },
        {
          id: "senior-day-7",
          title: "Negotiate Strategic Renewals",
          url: "https://support.gainsight.com/docs/renewal-center-user-guide",
          note: "يقود مفاوضات تجديد العقود المهمة، ويراجع الأسعار والنطاق والشروط التجارية والقيمة المقدمة، ويوازن بين الاحتفاظ بالعميل وربحية الشركة.",
        },
        {
          id: "senior-day-8",
          title: "Review Account Profitability",
          url: "https://www.salesforce.com/resources/articles/customer-profitability/",
          note: "يفحص الإيرادات والتكاليف والخصومات والجهد التشغيلي لكل حساب، ويحدد الحسابات التي تحتاج إلى تحسين التسعير أو نطاق الخدمة.",
        },
        {
          id: "senior-day-9",
          title: "Build Executive Stakeholder Relationships",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يطور علاقات مباشرة مع القيادات وأصحاب القرار لدى العملاء، ويفهم أهدافهم الاستراتيجية ويعزز مكانة الشركة كشريك تجاري.",
        },
        {
          id: "senior-day-10",
          title: "Coach Account Management Team",
          url: "https://www.atlassian.com/team-playbook/plays/health-monitor",
          note: "يراجع أداء أعضاء الفريق، ويساعدهم في إدارة المحادثات الصعبة والتفاوض والتعامل مع الحسابات المعقدة، ويقدم توجيهًا عمليًا لتحسين أدائهم.",
        },
        {
          id: "senior-day-11",
          title: "Review Client Health and Retention Risks",
          url: "https://support.gainsight.com/docs/renewal-center-faqs",
          note: "يراجع مؤشرات صحة الحسابات ومخاطر الانسحاب، ويحدد العملاء الذين يحتاجون إلى خطط احتفاظ خاصة، ويتابع تنفيذ إجراءات الإنقاذ.",
        },
        {
          id: "senior-day-12",
          title: "Coordinate Cross-functional Account Strategies",
          url: "https://www.atlassian.com/team-playbook",
          note: "ينسق مع المبيعات والتسويق والمنتج والعمليات والمالية لتوحيد خطة التعامل مع الحسابات الكبرى وتحقيق أهداف العميل والشركة.",
        },
        {
          id: "senior-day-13",
          title: "Analyze Portfolio Performance",
          url: "https://support.gainsight.com/docs/renewal-center-user-guide",
          note: "يحلل نمو الإيرادات والاحتفاظ بالعملاء والتجديدات والربحية وفرص التوسع، ويحدد الأنماط التي تحتاج إلى قرارات أو تحسينات.",
        },
        {
          id: "senior-day-14",
          title: "Manage Account Allocation and Workload",
          url: "https://www.atlassian.com/agile/project-management",
          note: "يراجع توزيع الحسابات بين أعضاء الفريق حسب حجمها وتعقيدها وقيمتها، ويعيد توزيع المسؤوليات عند وجود ضغط أو عدم توازن.",
        },
        {
          id: "senior-day-15",
          title: "Approve Strategic Account Plans",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يراجع خطط الحسابات الرئيسية ويتأكد من ارتباطها بأهداف العميل والشركة، ومن واقعية الفرص والموارد والمواعيد والمسؤوليات.",
        },
        {
          id: "senior-day-16",
          title: "Review Team KPIs and Performance",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتابع مؤشرات الفريق مثل Retention Rate وRenewal Rate وAccount Growth وCustomer Satisfaction، ويحدد الفجوات وخطط التحسين.",
        },
        {
          id: "senior-day-17",
          title: "Present Account Portfolio Results",
          url: "https://support.gainsight.com/docs/renewal-center-user-guide",
          note: "يعرض للإدارة نتائج محفظة الحسابات، والإيرادات المتوقعة، والتجديدات، والمخاطر، وفرص النمو، والقرارات التي تحتاج إلى دعم إداري.",
        },
        {
          id: "senior-day-18",
          title: "Develop the Account Management Strategy",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يعمل على تطوير أسلوب إدارة الحسابات على مستوى الشركة، بما يشمل تصنيف العملاء، ومعايير الخدمة، وخطط الاحتفاظ، وفرص التوسع، وتحسين العمليات.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Account Research",
          description:
            "استخدام AI لفهم العميل ونشاطه التجاري وأصحاب القرار واحتياجاته وفرص تطوير العلاقة التجارية.",
          days: [
            {
              id: "am-ai-research-1",
              title: "Client Business Research",
              url: "https://www.perplexity.ai/",
              note: "البحث عن نشاط العميل ونموذج عمله ومنتجاته وأسواقه وأخباره وتحديات القطاع، وتجهيز ملخص يساعد Account Manager على فهم سياق العلاقة.",
            },
            {
              id: "am-ai-research-2",
              title: "Client Stakeholder Research",
              url: "https://www.linkedin.com/",
              note: "البحث عن أصحاب القرار والأطراف المؤثرة داخل حساب العميل، وفهم أدوارهم واهتماماتهم وعلاقتهم بالخدمة أو المشروع.",
            },
            {
              id: "am-ai-research-3",
              title: "Account History Research",
              url: "https://www.salesforce.com/",
              note: "تحليل سجل الاجتماعات والمراسلات والطلبات والاتفاقيات السابقة داخل CRM لتكوين صورة متكاملة عن تاريخ الحساب.",
            },
            {
              id: "am-ai-research-4",
              title: "Client Needs & Pain Points Discovery",
              url: "https://chatgpt.com/",
              note: "تحليل ملاحظات الاجتماعات والشكاوى والطلبات المتكررة لاستخراج احتياجات العميل ومشكلاته والنتائج التي يريد تحقيقها.",
            },
            {
              id: "am-ai-research-5",
              title: "Account Expansion Opportunity Research",
              url: "https://www.gainsight.com/",
              note: "البحث عن فرص توسع محتملة بناءً على استخدام العميل للخدمات واحتياجاته الجديدة والمنتجات أو الخدمات التي قد تضيف قيمة له.",
            },
            {
              id: "am-ai-research-6",
              title: "Industry & Market Intelligence",
              url: "https://www.perplexity.ai/",
              note: "متابعة التغيرات في قطاع العميل والمنافسين والاتجاهات التجارية التي قد تؤثر على احتياجاته أو قراراته المستقبلية.",
            },
            {
              id: "am-ai-research-7",
              title: "Account Relationship Mapping",
              url: "https://www.linkedin.com/",
              note: "تجهيز خريطة للعلاقات داخل حساب العميل توضح أصحاب القرار والمستخدمين والمؤثرين والأطراف التي تحتاج إلى بناء علاقة معها.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Account Analysis",
          description:
            "استخدام AI لتحليل أداء الحسابات وصحة العلاقة ومخاطر فقدان العملاء والتجديدات والربحية وفرص النمو.",
          days: [
            {
              id: "am-ai-analysis-1",
              title: "Account Health Analysis",
              url: "https://www.gainsight.com/",
              note: "تحليل مؤشرات صحة الحساب مثل مستوى التفاعل والرضا والطلبات المفتوحة والاستخدام والنتائج المحققة، لتحديد الحسابات التي تحتاج إلى تدخل.",
            },
            {
              id: "am-ai-analysis-2",
              title: "Client Churn Risk Detection",
              url: "https://www.gainsight.com/",
              note: "تحليل إشارات الخطر مثل انخفاض التفاعل وتأخر المدفوعات وكثرة الشكاوى وضعف الاستخدام وتأخر التجديد، وتحديد الحسابات التي تستحق مراجعة عاجلة.",
            },
            {
              id: "am-ai-analysis-3",
              title: "Renewal Forecast Analysis",
              url: "https://www.salesforce.com/",
              note: "تحليل مواعيد انتهاء العقود وقيمة التجديد وحالة العميل والمخاطر والفرص، وتجهيز توقعات التجديد بناءً على بيانات الحساب.",
            },
            {
              id: "am-ai-analysis-4",
              title: "Account Revenue & Growth Analysis",
              url: "https://www.gainsight.com/",
              note: "تحليل الإيرادات الحالية والتاريخية ومعدلات النمو وUpsell وCross-sell والفرص التجارية المفتوحة لكل حساب.",
            },
            {
              id: "am-ai-analysis-5",
              title: "Client Request & SLA Analysis",
              url: "https://www.atlassian.com/software/jira/service-management",
              note: "تحليل الطلبات المفتوحة ووقت الاستجابة ومدة الحل والتأخيرات المتكررة، واكتشاف المشكلات التشغيلية التي تؤثر على تجربة العميل.",
            },
            {
              id: "am-ai-analysis-6",
              title: "Account Profitability Analysis",
              url: "https://www.salesforce.com/resources/articles/customer-profitability/",
              note: "تحليل الإيرادات والتكاليف والخصومات والموارد المستهلكة لكل حساب لتحديد مستوى الربحية وفرص تحسين نطاق الخدمة.",
            },
            {
              id: "am-ai-analysis-7",
              title: "Customer Feedback & Sentiment Analysis",
              url: "https://www.qualtrics.com/",
              note: "تحليل ملاحظات العملاء ورسائلهم وتقييماتهم لاكتشاف مستوى الرضا والاعتراضات والمشكلات التي تؤثر على العلاقة.",
            },
            {
              id: "am-ai-analysis-8",
              title: "Account Portfolio Performance Analysis",
              url: "https://lookerstudio.google.com/",
              note: "مقارنة الحسابات من حيث الإيرادات والاحتفاظ والتجديد والنمو والربحية، واكتشاف الحسابات ذات الأداء المرتفع والمنخفض.",
            },
            {
              id: "am-ai-analysis-9",
              title: "Upsell & Cross-sell Opportunity Analysis",
              url: "https://www.hubspot.com/",
              note: "تحليل احتياجات العملاء والخدمات الحالية والفرص المفتوحة لتحديد المنتجات أو الخدمات الإضافية المناسبة لكل حساب.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Account Management Production",
          description:
            "استخدام AI لإنتاج مستندات ومراسلات وعروض وتقارير تساعد في إدارة الحسابات والتواصل مع العملاء.",
          days: [
            {
              id: "am-ai-production-1",
              title: "Client Meeting Preparation",
              url: "https://chatgpt.com/",
              note: "تحويل سجل الحساب والطلبات المفتوحة والنتائج السابقة إلى Meeting Brief يتضمن أهداف الاجتماع والأسئلة والنقاط المطلوب مناقشتها.",
            },
            {
              id: "am-ai-production-2",
              title: "Client Meeting Minutes & Recap",
              url: "https://www.notion.so/",
              note: "تحويل ملاحظات الاجتماع أو Transcript إلى ملخص يتضمن القرارات والالتزامات والمسؤولين والمواعيد والخطوات التالية.",
            },
            {
              id: "am-ai-production-3",
              title: "Professional Client Email Drafting",
              url: "https://www.microsoft.com/microsoft-365/copilot",
              note: "تجهيز مسودات رسائل متابعة العملاء وتحديثات المشروعات والاعتذارات المهنية وطلبات المعلومات، مع ضبط النبرة حسب الموقف.",
            },
            {
              id: "am-ai-production-4",
              title: "Quarterly Business Review Presentation",
              url: "https://gamma.app/",
              note: "إعداد عرض QBR يوضح الأهداف والنتائج ومؤشرات الأداء والتحديات والفرص وخطة العمل للربع القادم.",
            },
            {
              id: "am-ai-production-5",
              title: "Strategic Account Plan",
              url: "https://www.salesforce.com/",
              note: "تجهيز Account Plan يتضمن أهداف العميل وأصحاب القرار والعلاقة الحالية والفرص التجارية والمخاطر والمبادرات القادمة.",
            },
            {
              id: "am-ai-production-6",
              title: "Renewal Proposal Preparation",
              url: "https://www.hubspot.com/",
              note: "تجهيز مسودة عرض تجديد تشمل نطاق الخدمة والنتائج السابقة والقيمة المقدمة والخيارات التجارية، دون اعتماد الأسعار أو الشروط تلقائيًا.",
            },
            {
              id: "am-ai-production-7",
              title: "Upsell & Cross-sell Proposal",
              url: "https://chatgpt.com/",
              note: "صياغة مقترحات خدمات إضافية تربط احتياج العميل بالقيمة المتوقعة من التوسع، مع توضيح الفوائد والافتراضات.",
            },
            {
              id: "am-ai-production-8",
              title: "Client Escalation Report",
              url: "https://www.atlassian.com/software/jira/service-management",
              note: "إعداد تقرير تصعيد يتضمن المشكلة وتأثيرها على العميل والسبب المعروف والإجراءات التي تمت والحل المقترح والقرار المطلوب.",
            },
            {
              id: "am-ai-production-9",
              title: "Executive Account Portfolio Report",
              url: "https://lookerstudio.google.com/",
              note: "تجهيز تقرير للإدارة عن الإيرادات والتجديدات والمخاطر والفرص وأهم الحسابات والقرارات المطلوبة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Account Management Automation",
          description:
            "ربط CRM والبريد والاجتماعات وإدارة المشروعات والتقارير في Workflows تقلل المتابعة اليدوية وتحسن استمرارية التواصل.",
          days: [
            {
              id: "am-ai-automation-1",
              title: "Client Email & Request Classification",
              url: "https://n8n.io/",
              note: "تصنيف رسائل العملاء حسب الحساب والموضوع والأولوية، واستخراج الطلبات والمواعيد والجهة المسؤولة وتحويلها إلى مهام للمتابعة.",
            },
            {
              id: "am-ai-automation-2",
              title: "CRM Activity Logging Automation",
              url: "https://www.hubspot.com/",
              note: "ربط مصادر التواصل المتاحة بـ CRM لتسجيل الأنشطة والاجتماعات والمتابعات وتحديث بيانات الحسابات وفق قواعد محددة.",
            },
            {
              id: "am-ai-automation-3",
              title: "Client Follow-up Reminders",
              url: "https://www.make.com/",
              note: "إنشاء تذكيرات تلقائية للطلبات والاجتماعات والوعود التي لم يتم تنفيذها، وإرسال تنبيهات إلى Account Manager.",
            },
            {
              id: "am-ai-automation-4",
              title: "Meeting Recap & Task Creation",
              url: "https://n8n.io/",
              note: "استقبال ملاحظات الاجتماع أو ملخصه، واستخراج Action Items والمسؤولين والمواعيد، ثم تجهيز مهام داخل نظام إدارة العمل.",
            },
            {
              id: "am-ai-automation-5",
              title: "Client Renewal Reminder Workflow",
              url: "https://www.hubspot.com/",
              note: "متابعة تواريخ انتهاء العقود وإرسال تنبيهات قبل التجديد بفترات محددة وإنشاء مهام لمراجعة الحساب والاستعداد للتفاوض.",
            },
            {
              id: "am-ai-automation-6",
              title: "Account Health Alert Workflow",
              url: "https://n8n.io/",
              note: "مراقبة مؤشرات محددة مثل تأخر الطلبات وانخفاض التفاعل وتكرار الشكاوى، وإرسال تنبيه عند تحقق شروط الخطر.",
            },
            {
              id: "am-ai-automation-7",
              title: "Client Status Reporting Automation",
              url: "https://lookerstudio.google.com/",
              note: "تجميع حالة الحسابات والمهام والطلبات والتجديدات في تقارير دورية وتحديث لوحات المتابعة.",
            },
            {
              id: "am-ai-automation-8",
              title: "Cross-functional Task Coordination",
              url: "https://www.make.com/",
              note: "ربط طلبات العملاء بأنظمة فرق الدعم والتنفيذ والمالية، وتحديث حالة المهمة وإبلاغ Account Manager بالتغييرات.",
            },
            {
              id: "am-ai-automation-9",
              title: "Client Feedback Collection Workflow",
              url: "https://www.qualtrics.com/",
              note: "إرسال استبيانات رضا العملاء بعد نقاط تواصل أو مراحل تسليم محددة، وتجميع النتائج وإرسال التنبيهات عند ظهور تقييم منخفض.",
            },
            {
              id: "am-ai-automation-10",
              title: "Account Opportunity Pipeline Updates",
              url: "https://www.salesforce.com/",
              note: "تنظيم فرص Upsell وCross-sell والتجديد داخل CRM وتحديث مراحلها وتذكير المسؤول بالخطوات المطلوبة.",
            },
          ],
        },

        appBuilder: {
          title: "AI Account Management App Building",
          description:
            "استخدام AI App Builders لبناء أدوات داخلية تساعد في إدارة العملاء ومتابعة الحسابات والطلبات والتجديدات والفرص التجارية.",
          days: [
            {
              id: "am-ai-app-1",
              title: "Client Account Command Center",
              url: "https://lovable.dev/",
              note: "بناء لوحة تعرض بيانات العميل وسجل التواصل والطلبات المفتوحة والاجتماعات والتجديدات والفرص التجارية في مكان واحد.",
            },
            {
              id: "am-ai-app-2",
              title: "Account Health Scoring Tool",
              url: "https://bolt.new/",
              note: "إنشاء أداة تحسب Account Health Score اعتمادًا على عوامل محددة مثل التفاعل والرضا والطلبات المتأخرة والتجديدات، مع إظهار العوامل المؤثرة في النتيجة.",
            },
            {
              id: "am-ai-app-3",
              title: "Client Meeting Brief Generator",
              url: "https://lovable.dev/",
              note: "تطوير أداة تستقبل بيانات الحساب والهدف من الاجتماع وتجهز Brief يتضمن آخر المستجدات والأسئلة والقرارات المطلوبة.",
            },
            {
              id: "am-ai-app-4",
              title: "Renewal & Retention Tracker",
              url: "https://replit.com/",
              note: "بناء أداة لمتابعة العقود ومواعيد التجديد وقيمتها وحالتها والمخاطر والإجراءات المطلوبة.",
            },
            {
              id: "am-ai-app-5",
              title: "Account Growth Opportunity Tracker",
              url: "https://lovable.dev/",
              note: "إنشاء أداة لتسجيل فرص Upsell وCross-sell وربط كل فرصة باحتياج العميل والقيمة المحتملة والمرحلة والمسؤول.",
            },
            {
              id: "am-ai-app-6",
              title: "Client Request Management Dashboard",
              url: "https://bolt.new/",
              note: "تطوير لوحة لمتابعة طلبات العملاء وحالة التنفيذ والأولوية والموعد المتوقع والفرق المسؤولة.",
            },
            {
              id: "am-ai-app-7",
              title: "Account Profitability Calculator",
              url: "https://replit.com/",
              note: "بناء أداة لحساب ربحية الحساب بناءً على الإيرادات والتكاليف والخصومات وساعات العمل والموارد المستخدمة.",
            },
            {
              id: "am-ai-app-8",
              title: "QBR Report Builder",
              url: "https://lovable.dev/",
              note: "إنشاء أداة تجمع بيانات الحساب ومؤشرات الأداء والنتائج والتحديات وتجهز هيكل تقرير Quarterly Business Review.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Account Manager Agent",
          description:
            "وكيل ذكي يساعد في إدارة الحسابات ومتابعة العملاء والطلبات والتجديدات والفرص التجارية، ويجهز التوصيات والمستندات مع بقاء القرارات والعلاقات التجارية تحت مسؤولية Account Manager.",
          days: [
            {
              id: "am-agent-single-1",
              title: "Client Account Intelligence Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع المعلومات المتاحة عن العميل من CRM والمستندات وسجل التعاملات، ويجهز ملخصًا محدثًا عن حالة الحساب.",
            },
            {
              id: "am-agent-single-2",
              title: "Client Communication Assistant Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل رسائل العملاء ويصنف الطلبات ويجهز مسودات ردود مناسبة وفق سجل الحساب وسياسات الشركة.",
            },
            {
              id: "am-agent-single-3",
              title: "CRM Management Agent",
              url: "https://www.hubspot.com/",
              note: "يجهز تحديثات CRM من الاجتماعات والمراسلات والأنشطة، ويقترح تسجيل المهام والفرص والالتزامات الجديدة.",
            },
            {
              id: "am-agent-single-4",
              title: "Client Follow-up Agent",
              url: "https://n8n.io/",
              note: "يتابع المهام والطلبات المفتوحة ومواعيد التسليم، ويحدد المتابعات المتأخرة ويجهز تنبيهات للمسؤول.",
            },
            {
              id: "am-agent-single-5",
              title: "Meeting Preparation Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجهز ملخصًا قبل الاجتماع يتضمن تاريخ العميل والنتائج والمشكلات والطلبات والأسئلة والقرارات المطلوبة.",
            },
            {
              id: "am-agent-single-6",
              title: "Meeting Intelligence Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل Transcript أو ملاحظات الاجتماع ويستخرج القرارات والالتزامات والمسؤولين والمواعيد والخطوات التالية.",
            },
            {
              id: "am-agent-single-7",
              title: "Account Health & Churn Risk Agent",
              url: "https://www.gainsight.com/",
              note: "يراجع مؤشرات صحة الحساب ويكتشف إشارات الخطر ويشرح العوامل التي قد تشير إلى احتمال فقدان العميل.",
            },
            {
              id: "am-agent-single-8",
              title: "Renewal Management Agent",
              url: "https://www.gainsight.com/",
              note: "يتابع تواريخ التجديد والعقود والفرص المفتوحة ويجهز Renewal Brief يوضح حالة الحساب والمخاطر والاستعداد المطلوب.",
            },
            {
              id: "am-agent-single-9",
              title: "Account Growth Agent",
              url: "https://www.salesforce.com/",
              note: "يحلل استخدام العميل واحتياجاته والخدمات الحالية لاكتشاف فرص Upsell وCross-sell وتجهيز مقترحات أولية.",
            },
            {
              id: "am-agent-single-10",
              title: "Account Profitability Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل بيانات الإيرادات والتكاليف والخصومات والموارد المتاحة لتجهيز تقرير عن ربحية الحساب.",
            },
            {
              id: "am-agent-single-11",
              title: "Client Escalation Support Agent",
              url: "https://www.atlassian.com/software/jira/service-management",
              note: "يجمع تفاصيل المشكلة وسجلها وتأثيرها والفرق المسؤولة والإجراءات السابقة، ويجهز Escalation Brief للمدير.",
            },
            {
              id: "am-agent-single-12",
              title: "Account Reporting Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع مؤشرات الحساب والأنشطة والطلبات والتجديدات والفرص في تقارير يومية وأسبوعية وشهرية.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Account Management Team",
          description:
            "فريق من الوكلاء المتخصصين يتعاون لإدارة دورة حياة الحساب التجاري من البحث والتواصل إلى التنفيذ والاحتفاظ والتوسع. كل وكيل يعمل وفق بيانات وصلاحيات محددة، والـ Account Manager يظل المسؤول عن العلاقة والقرارات التجارية.",
          agents: {
            clientIntelligence: {
              title: "Client Intelligence Agent",
              description:
                "مسؤول عن جمع وتحليل المعلومات التجارية المتعلقة بالعميل وحسابه.",
              days: [
                {
                  id: "am-agent-multi-intelligence-1",
                  title: "Client Business Intelligence",
                  url: "https://www.perplexity.ai/",
                  note: "جمع معلومات عن نشاط العميل والسوق والمنتجات والتحديات والتغيرات التجارية التي قد تؤثر على الحساب.",
                },
                {
                  id: "am-agent-multi-intelligence-2",
                  title: "Account History Summary",
                  url: "https://www.salesforce.com/",
                  note: "تحليل سجل الحساب داخل CRM وتجهيز ملخص للعلاقة والطلبات والقرارات والفرص السابقة.",
                },
              ],
            },

            communication: {
              title: "Client Communication Agent",
              description:
                "مسؤول عن تحليل مراسلات العملاء وتجهيز الردود والمتابعات.",
              days: [
                {
                  id: "am-agent-multi-communication-1",
                  title: "Client Message Classification",
                  url: "https://n8n.io/",
                  note: "تصنيف الرسائل حسب الحساب والموضوع والأولوية، وتحديد الرسائل التي تحتاج إلى رد أو تصعيد.",
                },
                {
                  id: "am-agent-multi-communication-2",
                  title: "Client Email Drafting",
                  url: "https://platform.openai.com/docs/",
                  note: "إعداد مسودات رسائل المتابعة والتحديث والاعتذار وطلب المعلومات وفق سياق العلاقة وسياسات الشركة.",
                },
              ],
            },

            crmOperations: {
              title: "CRM Operations Agent",
              description:
                "مسؤول عن تنظيم بيانات الحسابات وتحديث الأنشطة والمهام والفرص داخل CRM.",
              days: [
                {
                  id: "am-agent-multi-crm-1",
                  title: "CRM Data Quality Review",
                  url: "https://www.salesforce.com/",
                  note: "اكتشاف البيانات الناقصة أو المتكررة أو القديمة في الحسابات وجهات الاتصال وتحديد ما يحتاج إلى تحديث.",
                },
                {
                  id: "am-agent-multi-crm-2",
                  title: "CRM Activity & Task Updates",
                  url: "https://www.hubspot.com/",
                  note: "تجهيز سجلات الاجتماعات والأنشطة والمهام والفرص الجديدة وربطها بالحساب الصحيح.",
                },
              ],
            },

            meetingIntelligence: {
              title: "Meeting Intelligence Agent",
              description:
                "مسؤول عن تجهيز الاجتماعات وتحويل نتائجها إلى قرارات ومهام قابلة للمتابعة.",
              days: [
                {
                  id: "am-agent-multi-meeting-1",
                  title: "Meeting Brief Preparation",
                  url: "https://platform.openai.com/docs/",
                  note: "تجميع حالة الحساب والطلبات والنتائج والمشكلات لتجهيز أجندة اجتماع مناسبة.",
                },
                {
                  id: "am-agent-multi-meeting-2",
                  title: "Meeting Notes & Action Items",
                  url: "https://www.notion.so/",
                  note: "استخراج القرارات والمهام والمسؤولين والمواعيد من ملاحظات الاجتماع أو Transcript.",
                },
              ],
            },

            serviceDelivery: {
              title: "Service Delivery Coordination Agent",
              description:
                "مسؤول عن متابعة تنفيذ الخدمات والطلبات والتنسيق مع الفرق الداخلية.",
              days: [
                {
                  id: "am-agent-multi-delivery-1",
                  title: "Open Request Monitoring",
                  url: "https://www.atlassian.com/software/jira/service-management",
                  note: "متابعة حالة طلبات العملاء وأولوياتها ومواعيدها والفرق المسؤولة عن التنفيذ.",
                },
                {
                  id: "am-agent-multi-delivery-2",
                  title: "Delivery Delay Detection",
                  url: "https://n8n.io/",
                  note: "اكتشاف الطلبات المتأخرة أو التي لم يتم تحديثها وإرسال تنبيهات إلى Account Manager والفرق المعنية.",
                },
              ],
            },

            accountHealth: {
              title: "Account Health & Retention Agent",
              description:
                "مسؤول عن متابعة صحة الحسابات واكتشاف مخاطر فقدان العملاء.",
              days: [
                {
                  id: "am-agent-multi-health-1",
                  title: "Account Health Scoring",
                  url: "https://www.gainsight.com/",
                  note: "تحليل عوامل صحة الحساب مثل التفاعل والرضا والاستخدام والطلبات المتأخرة والتجديدات وفق نموذج تقييم محدد.",
                },
                {
                  id: "am-agent-multi-health-2",
                  title: "Churn Risk Detection",
                  url: "https://platform.openai.com/docs/",
                  note: "اكتشاف إشارات الخطر وتفسيرها وتجهيز قائمة بالحسابات التي تحتاج إلى تدخل أو خطة احتفاظ.",
                },
              ],
            },

            renewalManagement: {
              title: "Renewal Management Agent",
              description:
                "مسؤول عن متابعة التجديدات وتجهيز المعلومات المطلوبة قبل انتهاء العقود.",
              days: [
                {
                  id: "am-agent-multi-renewal-1",
                  title: "Renewal Pipeline Monitoring",
                  url: "https://www.hubspot.com/",
                  note: "متابعة العقود ومواعيد التجديد وقيمتها ومراحل الفرص والإجراءات المطلوبة لكل حساب.",
                },
                {
                  id: "am-agent-multi-renewal-2",
                  title: "Renewal Readiness Report",
                  url: "https://www.gainsight.com/",
                  note: "تجهيز تقرير يوضح نتائج العميل ومخاطره ورضاه والفرص المفتوحة ومدى الاستعداد لبدء التجديد.",
                },
              ],
            },

            accountGrowth: {
              title: "Account Growth Agent",
              description:
                "مسؤول عن اكتشاف فرص النمو التجاري داخل الحسابات الحالية.",
              days: [
                {
                  id: "am-agent-multi-growth-1",
                  title: "Upsell & Cross-sell Discovery",
                  url: "https://www.salesforce.com/",
                  note: "تحليل الخدمات الحالية واحتياجات العميل لاكتشاف فرص التوسع المناسبة.",
                },
                {
                  id: "am-agent-multi-growth-2",
                  title: "Growth Proposal Preparation",
                  url: "https://platform.openai.com/docs/",
                  note: "تجهيز مقترحات أولية للتوسع توضح احتياج العميل والقيمة المتوقعة ونطاق الخدمة المقترح.",
                },
              ],
            },

            profitability: {
              title: "Account Profitability Agent",
              description:
                "مسؤول عن تحليل الإيرادات والتكاليف والربحية على مستوى الحساب.",
              days: [
                {
                  id: "am-agent-multi-profitability-1",
                  title: "Account Revenue Analysis",
                  url: "https://www.salesforce.com/",
                  note: "تحليل الإيرادات الحالية والمتوقعة والتجديدات والفرص التجارية لكل حساب.",
                },
                {
                  id: "am-agent-multi-profitability-2",
                  title: "Account Cost & Margin Analysis",
                  url: "https://platform.openai.com/docs/",
                  note: "مقارنة الإيرادات بالتكاليف والخصومات والموارد المستهلكة لتحديد هامش الربحية ومواطن التحسين.",
                },
              ],
            },

            reporting: {
              title: "Account Reporting Agent",
              description:
                "مسؤول عن إعداد تقارير الحسابات ومحفظة العملاء للإدارة.",
              days: [
                {
                  id: "am-agent-multi-reporting-1",
                  title: "Account Performance Reporting",
                  url: "https://lookerstudio.google.com/",
                  note: "تجميع مؤشرات الإيرادات والاحتفاظ والتجديد والطلبات والرضا والفرص لكل حساب.",
                },
                {
                  id: "am-agent-multi-reporting-2",
                  title: "Executive Portfolio Summary",
                  url: "https://platform.openai.com/docs/",
                  note: "إعداد ملخص تنفيذي يوضح أهم الحسابات والمخاطر والفرص والنتائج والقرارات المطلوبة.",
                },
              ],
            },

            supervisor: {
              title: "Account Management Supervisor Agent",
              description:
                "الوكيل المنسق الذي يجمع مخرجات الوكلاء المتخصصين ويجهز صورة موحدة عن كل حساب ومحفظة العملاء.",
              days: [
                {
                  id: "am-agent-multi-supervisor-1",
                  title: "Agent Task Coordination",
                  url: "https://n8n.io/",
                  note: "توزيع المهام بين وكلاء البحث والتواصل وCRM والتنفيذ والتجديد والتحليل ومتابعة اكتمال المخرجات.",
                },
                {
                  id: "am-agent-multi-supervisor-2",
                  title: "Account Information Consistency Review",
                  url: "https://platform.openai.com/docs/",
                  note: "مقارنة المعلومات المستخرجة من CRM والمراسلات والتقارير، واكتشاف التعارضات والبيانات الناقصة قبل إصدار التوصيات.",
                },
                {
                  id: "am-agent-multi-supervisor-3",
                  title: "Account Priority & Action Planning",
                  url: "https://www.gainsight.com/",
                  note: "تجميع مخاطر الحسابات وفرص النمو والتجديدات والطلبات المتأخرة في قائمة أولويات واضحة للأخصائي.",
                },
                {
                  id: "am-agent-multi-supervisor-4",
                  title: "Account Management Executive Brief",
                  url: "https://gamma.app/",
                  note: "إعداد ملخص موحد عن حالة الحسابات والنتائج التجارية والمخاطر والفرص والتوصيات لعرضه على Account Manager أو الإدارة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Account Manager
     * ----------------------------------------------------- */

    skills: [
      "Account Management",
      "Client Relationship Management",
      "Customer Relationship Building",
      "Strategic Account Management",
      "Key Account Management",
      "Account Planning",
      "Account Segmentation",
      "Account Portfolio Management",
      "Account Growth Strategy",
      "Account Retention",
      "Customer Retention Strategy",
      "Customer Satisfaction Management",
      "Customer Experience Management",
      "Customer Health Monitoring",
      "Customer Lifecycle Management",
      "Client Onboarding",
      "Client Communication",
      "Client Meeting Management",
      "Client Needs Assessment",
      "Client Expectation Management",
      "Stakeholder Mapping",
      "Stakeholder Relationship Management",
      "Executive Relationship Management",
      "Client Discovery",
      "Consultative Selling",
      "Relationship Selling",
      "Value-Based Selling",
      "Upselling",
      "Cross-selling",
      "Revenue Growth",
      "Account Expansion",
      "Renewal Management",
      "Contract Renewal",
      "Commercial Negotiation",
      "Pricing Discussion",
      "Proposal Development",
      "Business Review Meetings",
      "Quarterly Business Reviews (QBR)",
      "Customer Feedback Management",
      "Complaint Handling",
      "Conflict Resolution",
      "Client Escalation Management",
      "Problem Solving",
      "Service Delivery Coordination",
      "Project Coordination",
      "Cross-functional Collaboration",
      "Sales Coordination",
      "Customer Success Coordination",
      "Operations Coordination",
      "Account Risk Management",
      "Churn Prevention",
      "Customer Health Scoring",
      "Account Performance Analysis",
      "Account Revenue Analysis",
      "Account Profitability Analysis",
      "Revenue Forecasting",
      "Account Growth Forecasting",
      "Customer Lifetime Value (CLV)",
      "Customer Retention Rate",
      "Renewal Rate",
      "Net Revenue Retention (NRR)",
      "Customer Satisfaction (CSAT)",
      "Net Promoter Score (NPS)",
      "Customer Effort Score (CES)",
      "Account Management KPIs",
      "Performance Reporting",
      "Data Analysis",
      "Business Analysis",
      "CRM Management",
      "CRM Data Management",
      "Salesforce",
      "HubSpot CRM",
      "Microsoft Dynamics 365",
      "Pipedrive",
      "Zoho CRM",
      "Gainsight",
      "ChurnZero",
      "Totango",
      "Gong",
      "Clari",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Microsoft Excel",
      "Google Sheets",
      "Microsoft Power BI",
      "Tableau",
      "Google Analytics 4",
      "Hotjar",
      "Microsoft Teams",
      "Zoom",
      "Calendly",
      "Notion",
      "Asana",
      "DocuSign",
      "PandaDoc",
      "Business Presentation",
      "Business Writing",
      "Active Listening",
      "Communication Skills",
      "Negotiation Skills",
      "Persuasion",
      "Empathy",
      "Relationship Building",
      "Organization Skills",
      "Time Management",
      "Priority Management",
      "Attention to Detail",
      "Analytical Thinking",
      "Commercial Awareness",
      "Customer-focused Thinking",
      "Adaptability",
      "Accountability",
      "Decision Making",
      "Teamwork",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Account Manager باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / إدارة الحسابات",
      level: "المستوى الوظيفي",
      title: "Account Manager",
      arabicTitle: "مدير حسابات",
      intro:
        "يتولى مدير الحسابات إدارة العلاقة التجارية مع مجموعة من العملاء الحاليين، ويعمل على فهم احتياجاتهم، ومتابعة جودة الخدمات المقدمة لهم، وحل المشكلات، والحفاظ على رضاهم واستمرار تعاملهم مع الشركة. كما يكتشف فرص زيادة قيمة الحساب من خلال تجديد العقود وتوسيع نطاق الخدمات وبناء علاقات طويلة الأمد.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "ملخص الدور",
      roleSummaryText:
        "مسؤول عن إدارة محفظة من حسابات العملاء والحفاظ على العلاقات التجارية معها، ومتابعة احتياجات العملاء ورضاهم، والتنسيق مع الفرق الداخلية لضمان تنفيذ الالتزامات، ومعالجة الشكاوى والمخاطر، ومتابعة التجديدات، واكتشاف فرص Upselling وCross-selling. تختلف طبيعة الدور حسب الشركة؛ فقد يركز على الحسابات التجارية والإيرادات، أو على إدارة العلاقة وتجربة العميل.",

      focus: "مجالات التركيز",
      focusItems: [
        "إدارة العلاقات مع العملاء الحاليين وبناء الثقة والتواصل المستمر معهم.",
        "فهم احتياجات العملاء ومتابعة جودة الخدمة وتحقيق التوقعات المتفق عليها.",
        "تنسيق الأعمال بين العميل والفرق الداخلية ومتابعة الطلبات والمشكلات.",
        "الحفاظ على العملاء وتقليل احتمالات فقدانهم وإدارة تجديد العقود.",
        "اكتشاف فرص زيادة الإيرادات من خلال توسيع الحساب وبيع خدمات إضافية.",
        "تحليل أداء الحسابات ورضا العملاء والإيرادات ومؤشرات الاحتفاظ.",
      ],

      organize: "حدود الدور وعلاقته بالتخصصات الأخرى",
      organizeText:
        "Account Manager يركز على إدارة الحسابات والعلاقات مع العملاء الحاليين، والحفاظ عليهم وتطوير قيمة التعامل معهم. Sales Executive يركز بصورة أكبر على إدارة فرص البيع وإغلاق الصفقات، بينما Business Development Manager يبحث عن فرص نمو وأسواق وشراكات جديدة. أما Customer Success Manager فيركز على ضمان تحقيق العميل للقيمة والنتائج المرجوة من المنتج أو الخدمة، وقد تتداخل مسؤولياته مع Account Manager في بعض الشركات. لا توجد حدود موحدة بين هذه المسميات؛ فهي تختلف حسب طبيعة النشاط وهيكل الشركة.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "استكشف المصادر المتخصصة في إدارة الحسابات وعلاقات العملاء والاحتفاظ بهم وتطوير الإيرادات.",
      emptySource: "لا توجد مصادر مضافة لهذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم في حياة مدير الحسابات",
      dayIntro:
        "يتنوع يوم مدير الحسابات بين التواصل مع العملاء، ومتابعة تنفيذ الخدمات، وحل المشكلات، وإدارة التجديدات، والتنسيق مع الفرق الداخلية، ومراجعة فرص نمو الحسابات.",
      junior: "مستوى مبتدئ",
      senior: "مستوى خبير",
      noDaysJunior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يعرض هذا الملف المهارات والمصادر والمهام المرتبطة بدور مدير الحسابات.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم حفظ تقدمك وفق آلية المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Account Management",
      level: "Career Level",
      title: "Account Manager",
      arabicTitle: "Account Manager",
      intro:
        "An Account Manager manages commercial relationships with existing clients, understands their needs, monitors service delivery, resolves issues, and maintains customer satisfaction and retention. The role also identifies opportunities to increase account value through contract renewals, service expansion, and long-term relationship development.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "Responsible for managing a portfolio of client accounts and maintaining commercial relationships, understanding client needs and satisfaction, coordinating with internal teams to deliver commitments, resolving complaints and account risks, managing renewals, and identifying upselling and cross-selling opportunities. Depending on the organization, the role may focus more on commercial account growth or on relationship and customer experience management.",

      focus: "Key Focus Areas",
      focusItems: [
        "Managing existing client relationships and building trust through consistent communication.",
        "Understanding client needs and monitoring service quality and agreed expectations.",
        "Coordinating between clients and internal teams to manage requests and resolve issues.",
        "Retaining clients, reducing churn risks, and managing contract renewals.",
        "Identifying revenue growth opportunities through account expansion and additional services.",
        "Analyzing account performance, customer satisfaction, revenue, and retention metrics.",
      ],

      organize: "Role Boundaries and Related Positions",
      organizeText:
        "An Account Manager focuses on managing existing client accounts and relationships, retaining customers, and increasing account value. A Sales Executive is generally more focused on managing sales opportunities and closing deals, while a Business Development Manager identifies new growth opportunities, markets, and partnerships. A Customer Success Manager focuses on helping customers achieve their intended outcomes and value from a product or service; responsibilities may overlap with Account Management in some organizations. These role boundaries vary according to the company's business model and structure.",

      sourceTitle: "Learning Resources",
      sourceHelp:
        "Explore specialized resources covering account management, client relationships, customer retention, and revenue growth.",
      emptySource: "No resources have been added to this section yet.",
      channelCount: "1 source",
      channelCountPlural: "sources",
      openLink: "Open Resource",

      dayTitle: "A Day in the Life of an Account Manager",
      dayIntro:
        "An Account Manager's day typically combines client communication, service delivery follow-up, issue resolution, renewal management, internal coordination, and account growth reviews.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No tasks have been added for this level yet.",
      noDaysSenior: "No tasks have been added for this level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile presents the skills, resources, and responsibilities associated with the Account Manager role.",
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
      "[Account Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-account-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Account Manager] Failed to register profile.");
    return;
  }

  console.info("[Account Manager] Profile registered successfully.");
})();
