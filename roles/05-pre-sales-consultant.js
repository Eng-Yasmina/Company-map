(() => {
  "use strict";

  /* =========================================================
   * 1. Pre-Sales Consultant DATA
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
          note: "شرح Solution Engineering وProduct Demonstrations وطرق ربط الحلول التقنية باحتياجات العملاء وأهدافهم التجارية.",
        },
        {
          id: "youtube-2",
          title: "HubSpot",
          url: "https://www.youtube.com/@HubSpot",
          note: "مهارات Sales Discovery وConsultative Selling وإدارة اجتماعات العملاء وعرض القيمة التجارية.",
        },
        {
          id: "youtube-3",
          title: "Microsoft Mechanics",
          url: "https://www.youtube.com/@MicrosoftMechanics",
          note: "عروض تقنية توضح كيفية عمل منتجات Microsoft وحلول Cloud وSecurity وEnterprise Architecture.",
        },
        {
          id: "youtube-4",
          title: "AWS Events",
          url: "https://www.youtube.com/@AWSEventsChannel",
          note: "عروض تقنية وورش عمل عن Cloud Architecture وAWS Services وSolution Design.",
        },
        {
          id: "youtube-5",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@googlecloudtech",
          note: "شرح حلول Google Cloud وAI وData وInfrastructure وكيفية تقديمها في سياقات الأعمال.",
        },
        {
          id: "youtube-6",
          title: "Gong",
          url: "https://www.youtube.com/@Gongio",
          note: "تحليل مكالمات البيع، واكتشاف احتياجات العملاء، والتعامل مع الاعتراضات، وتحسين العروض والاجتماعات.",
        },
        {
          id: "youtube-7",
          title: "Demo2Win",
          url: "https://www.youtube.com/results?search_query=Demo2Win+presales+demo+training",
          note: "محتوى متخصص في تقديم Product Demos وربط خصائص المنتج بالمشكلات الفعلية لدى العميل.",
        },
        {
          id: "youtube-8",
          title: "Postman",
          url: "https://www.youtube.com/@postman",
          note: "شرح APIs واختبار التكاملات وبناء العروض التقنية التي تتضمن REST APIs وWebhooks.",
        },
        {
          id: "youtube-9",
          title: "F5 DevCentral",
          url: "https://www.youtube.com/@F5DevCentral",
          note: "محتوى تقني عن Application Delivery وNetworking وSecurity وشرح الحلول التقنية للعملاء.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce",
          note: "محتوى عن الحلول المؤسسية وCRM وSales Enablement وطرق تقديم المنتجات.",
        },
        {
          id: "facebook-2",
          title: "Microsoft Azure",
          url: "https://www.facebook.com/MicrosoftAzure",
          note: "تحديثات وشروحات عن Cloud Solutions وInfrastructure وAI.",
        },
        {
          id: "facebook-3",
          title: "AWS",
          url: "https://www.facebook.com/amazonwebservices",
          note: "موارد وفعاليات عن الخدمات السحابية وحالات الاستخدام والحلول التقنية.",
        },
        {
          id: "facebook-4",
          title: "Postman",
          url: "https://www.facebook.com/getpostman",
          note: "محتوى عن APIs والتكاملات واختبار الحلول التقنية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "محتوى عن الحلول التجارية والتقنية وتجربة العملاء.",
        },
        {
          id: "instagram-2",
          title: "Microsoft Azure",
          url: "https://www.instagram.com/microsoftazure/",
          note: "مفاهيم Cloud وAI والبنية التحتية والحلول المؤسسية.",
        },
        {
          id: "instagram-3",
          title: "AWS",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "تطبيقات عملية للخدمات السحابية وقصص استخدام الحلول التقنية.",
        },
        {
          id: "instagram-4",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "نصائح عن الاجتماعات التجارية والتواصل مع العملاء وتحسين عملية البيع.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "محتوى مختصر عن CRM وSales Technology والحلول الرقمية.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "استعراض منتجات وتقنيات Microsoft وتطبيقاتها في بيئات العمل.",
        },
        {
          id: "tiktok-3",
          title: "AWS",
          url: "https://www.tiktok.com/@awscloud",
          note: "محتوى مختصر عن Cloud Computing وAI والتقنيات السحابية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "PreSales Collective",
          url: "https://www.presalescollective.com/",
          note: "مجتمع متخصص في Pre-Sales وSolution Consulting وSales Engineering، لتبادل الخبرات وأساليب العمل.",
        },
        {
          id: "community-2",
          title: "PreSales Academy",
          url: "https://www.presalesacademy.com/",
          note: "موارد تدريبية لتطوير مهارات Solution Consultants وSales Engineers في الاكتشاف والعروض التقنية.",
        },
        {
          id: "community-3",
          title: "Salesforce Trailblazer Community",
          url: "https://trailhead.salesforce.com/trailblazer-community",
          note: "مجتمع للتعلم ومناقشة تطبيقات Salesforce والحلول والتكاملات وتجارب العملاء.",
        },
        {
          id: "community-4",
          title: "AWS Community",
          url: "https://aws.amazon.com/developer/community/",
          note: "مجتمع تقني للتعلم وتبادل الخبرات في تصميم حلول AWS وCloud Architecture.",
        },
        {
          id: "community-5",
          title: "Microsoft Tech Community",
          url: "https://techcommunity.microsoft.com/",
          note: "مجتمع تقني لمناقشة منتجات Microsoft والحلول المؤسسية والتطبيقات والتكاملات.",
        },
        {
          id: "community-6",
          title: "Postman Community",
          url: "https://community.postman.com/",
          note: "مجتمع لمناقشة APIs وعمليات التكامل واختبار الخدمات وبناء نماذج تقنية.",
        },
        {
          id: "community-7",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع لمتخصصي الإيرادات والمبيعات وSales Enablement وتطوير مهارات التعامل مع العملاء.",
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
        title: "Salesforce Solution Engineering",
        url: "https://www.salesforce.com/company/careers/",
        note: "التعرف على مسؤوليات Solution Engineer في مرحلة ما قبل البيع، بما يشمل Technical Discovery وProduct Demonstrations وProof of Concepts والتوصيات المعمارية.",
      },
      {
        id: "knowledge-2",
        title: "Salesforce Trailhead",
        url: "https://trailhead.salesforce.com/",
        note: "تعلم منتجات Salesforce وإعداد البيئات التجريبية وفهم إمكانيات المنصة وتقديم الحلول المناسبة لاحتياجات العملاء.",
      },
      {
        id: "knowledge-3",
        title: "Salesforce Partner Sales Central",
        url: "https://partners.salesforce.com/s/education/general/Sales_Central?language=en",
        note: "موارد تدريبية لمهارات Pre-Sales وSales Training وDemo Best Practices وPartner Sales Enablement.",
      },
      {
        id: "knowledge-4",
        title: "Microsoft Learn",
        url: "https://learn.microsoft.com/",
        note: "تعلم تقنيات Microsoft وAzure وCloud Architecture وSecurity وData وAI، لبناء المعرفة التقنية اللازمة لتصميم الحلول.",
      },
      {
        id: "knowledge-5",
        title: "AWS Skill Builder",
        url: "https://skillbuilder.aws/",
        note: "مسارات تعليمية عن Cloud Computing وAWS Services وSolution Architecture وWell-Architected Framework.",
      },
      {
        id: "knowledge-6",
        title: "Google Cloud Skills Boost",
        url: "https://www.cloudskillsboost.google/",
        note: "تدريب عملي على Google Cloud وData Engineering وAI وInfrastructure من خلال Labs ومسارات تعليمية.",
      },
      {
        id: "knowledge-7",
        title: "PreSales Collective",
        url: "https://www.presalescollective.com/",
        note: "مصدر متخصص في منهجيات Pre-Sales وSolution Consulting وإدارة دورة البيع التقنية والتعامل مع العملاء.",
      },
      {
        id: "knowledge-8",
        title: "PreSales Academy",
        url: "https://www.presalesacademy.com/",
        note: "تطوير مهارات Technical Discovery وDemo Delivery وSolution Consulting والتواصل مع أصحاب القرار.",
      },
      {
        id: "knowledge-9",
        title: "HubSpot Academy",
        url: "https://academy.hubspot.com/",
        note: "تعلم Inbound Sales وSales Enablement واكتشاف احتياجات العميل وطرح الأسئلة وبناء Value Proposition.",
      },
      {
        id: "knowledge-10",
        title: "Gong Resources",
        url: "https://www.gong.io/resources/",
        note: "مقالات وأبحاث عن تحليل مكالمات العملاء واكتشاف احتياجاتهم وإدارة الاعتراضات وتحسين المحادثات التجارية.",
      },
      {
        id: "knowledge-11",
        title: "RAIN Group",
        url: "https://www.rainsalestraining.com/",
        note: "تعلم Consultative Selling وValue-Based Selling واكتشاف المشكلات وربط الحلول بالقيمة التجارية.",
      },
      {
        id: "knowledge-12",
        title: "AWS Well-Architected Framework",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "فهم كيفية تقييم وتصميم الحلول السحابية من حيث الأمان والاعتمادية والأداء والتكلفة والاستدامة.",
      },
      {
        id: "knowledge-13",
        title: "Microsoft Cloud Adoption Framework",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "فهم تخطيط وتقييم وتبني الحلول السحابية وربط متطلبات الأعمال بالتصميم والتنفيذ.",
      },
      {
        id: "knowledge-14",
        title: "Postman Learning Center",
        url: "https://learning.postman.com/",
        note: "تعلم أساسيات APIs واختبار REST APIs وتنظيم Collections وفهم التكاملات التي قد تدخل ضمن الحلول المقترحة.",
      },
      {
        id: "knowledge-15",
        title: "Swagger Documentation",
        url: "https://swagger.io/docs/",
        note: "فهم توثيق APIs باستخدام OpenAPI وكيفية قراءة Endpoints وRequests وResponses لتقييم متطلبات التكامل.",
      },
      {
        id: "knowledge-16",
        title: "The Business Model Canvas — Strategyzer",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "فهم نموذج عمل العميل وكيف يرتبط الحل المقترح بالقيمة المقدمة والموارد والتكاليف والإيرادات.",
      },
      {
        id: "knowledge-17",
        title: "Harvard Business Review",
        url: "https://hbr.org/",
        note: "مقالات عن الاستشارات التجارية والتفاوض وإدارة أصحاب المصلحة واتخاذ القرارات وتقديم القيمة.",
      },
      {
        id: "knowledge-18",
        title: "Proposify Resources",
        url: "https://www.proposify.com/resources",
        note: "تعلم إعداد المقترحات التجارية وتنظيم عروض الأسعار وتقديم الحلول بطريقة واضحة ومقنعة.",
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
          title: "Customer Discovery",
          year: null,
          url: "",
          note: "إدارة جلسات اكتشاف مع العميل لفهم نشاطه وأهدافه ومشكلاته الحالية والأنظمة التي يستخدمها والنتائج التي يتوقع تحقيقها من الحل.",
        },
        {
          id: "before-2",
          title: "Requirements Gathering",
          year: null,
          url: "",
          note: "جمع وتوثيق المتطلبات الوظيفية والتقنية والتشغيلية من أصحاب المصلحة، وتحويل احتياجات العميل إلى متطلبات واضحة قابلة للتقييم والتنفيذ.",
        },
        {
          id: "before-3",
          title: "Stakeholder Analysis",
          year: null,
          url: "",
          note: "تحديد الأطراف المشاركة في قرار الشراء والتنفيذ، مثل المستخدمين والإدارة وتقنية المعلومات والأمن والمشتريات، وفهم احتياجات كل طرف ومعايير تقييمه للحل.",
        },
        {
          id: "before-4",
          title: "Technical Discovery",
          year: null,
          url: "",
          note: "فحص البيئة التقنية الحالية للعميل، بما يشمل الأنظمة وقواعد البيانات والبنية التحتية والتكاملات والأمان والقيود التقنية.",
        },
        {
          id: "before-5",
          title: "Requirements Analysis",
          year: null,
          url: "",
          note: "تحليل المتطلبات لتحديد الأولويات والاعتماديات والتعارضات والمتطلبات الضرورية مقابل الخصائص الإضافية، وتوضيح ما يحتاج إلى تطوير أو تكامل.",
        },
        {
          id: "before-6",
          title: "Functional & Non-functional Requirements",
          year: null,
          url: "",
          note: "تمييز متطلبات الوظائف التي يجب أن يؤديها النظام عن المتطلبات غير الوظيفية، مثل الأداء والأمان والتوافر وقابلية التوسع وسهولة الاستخدام.",
        },
        {
          id: "before-7",
          title: "Gap Analysis",
          year: null,
          url: "",
          note: "مقارنة قدرات الحل المقترح بمتطلبات العميل لتحديد ما يمكن تنفيذه مباشرة وما يحتاج إلى إعداد أو تكامل أو تطوير مخصص.",
        },
        {
          id: "before-8",
          title: "Solution Design",
          year: null,
          url: "",
          note: "تصميم تصور للحل يوضح المكونات والخدمات والتقنيات وتدفق البيانات وطريقة تفاعل الأنظمة مع بعضها لتلبية احتياجات العميل.",
        },
        {
          id: "before-9",
          title: "Solution Architecture",
          year: null,
          url: "",
          note: "تحديد البنية التقنية للحل والعلاقات بين مكوناته والأنظمة الخارجية وقواعد البيانات وواجهات التكامل، مع مراعاة الأمان والأداء وقابلية التوسع.",
        },
        {
          id: "before-10",
          title: "System Integration Planning",
          year: null,
          url: "",
          note: "تحديد الأنظمة التي تحتاج إلى التكامل، وطريقة تبادل البيانات بينها، والواجهات والبروتوكولات وآليات المصادقة والقيود المحتملة.",
        },
        {
          id: "before-11",
          title: "Technical Feasibility Assessment",
          year: null,
          url: "",
          note: "تقييم إمكانية تنفيذ الحل باستخدام التقنيات والموارد المتاحة، وتحديد التحديات التقنية والاعتماديات والمخاطر قبل تقديم التزام للعميل.",
        },
        {
          id: "before-12",
          title: "Solution Demonstration",
          year: null,
          url: "",
          note: "تقديم Demo موجه حسب احتياجات العميل، يوضح السيناريوهات الفعلية وطريقة عمل الحل وكيفية معالجة المشكلات التي تم تحديدها في جلسات Discovery.",
        },
        {
          id: "before-13",
          title: "Proof of Concept (PoC)",
          year: null,
          url: "",
          note: "بناء تجربة محدودة لإثبات إمكانية تنفيذ جزء أساسي من الحل أو التكامل أو السيناريو التقني، باستخدام معايير نجاح متفق عليها مع العميل.",
        },
        {
          id: "before-14",
          title: "Prototype Development",
          year: null,
          url: "",
          note: "إنشاء نموذج أولي يوضح شكل الواجهة أو تجربة الاستخدام أو تدفق العمليات، لمساعدة العميل على تصور الحل قبل بدء التطوير الكامل.",
        },
        {
          id: "before-15",
          title: "API & Integration Validation",
          year: null,
          url: "",
          note: "التحقق من إمكانية التواصل بين الأنظمة عبر APIs، وفحص الطلبات والاستجابات والمصادقة وتنسيقات البيانات وحالات الخطأ.",
        },
        {
          id: "before-16",
          title: "Technical Presentation",
          year: null,
          url: "",
          note: "شرح الحل المقترح أمام العميل والفرق الفنية والإدارة، وتوضيح التصميم والتقنيات والتكاملات والقيود وخطة التنفيذ بلغة تناسب كل جمهور.",
        },
        {
          id: "before-17",
          title: "RFP & RFI Response Management",
          year: null,
          url: "",
          note: "تحليل طلبات المعلومات والعروض المقدمة من العملاء، ومطابقة الأسئلة مع قدرات الحل وتجهيز إجابات دقيقة بالتعاون مع الفرق الفنية والتجارية.",
        },
        {
          id: "before-18",
          title: "Security & Compliance Assessment",
          year: null,
          url: "",
          note: "مراجعة متطلبات أمن المعلومات والخصوصية والامتثال، وتجهيز الإجابات والمستندات الخاصة بالاستبيانات الأمنية بالتنسيق مع فرق الأمن والقانونية.",
        },
        {
          id: "before-19",
          title: "Scope Definition",
          year: null,
          url: "",
          note: "تحديد نطاق الحل والخدمات والتكاملات والتسليمات والاستثناءات والمسؤوليات، لتجنب اختلاف التوقعات بين العميل وفريق التنفيذ.",
        },
        {
          id: "before-20",
          title: "Technical Documentation",
          year: null,
          url: "",
          note: "إعداد وتوثيق المتطلبات ومخططات الأنظمة والتكاملات والافتراضات والقيود والقرارات التقنية التي تم الاتفاق عليها خلال مرحلة ما قبل البيع.",
        },
        {
          id: "before-21",
          title: "Total Cost of Ownership (TCO)",
          year: null,
          url: "",
          note: "تقدير التكلفة الإجمالية لامتلاك الحل خلال فترة استخدام محددة، بما يشمل التراخيص والبنية التحتية والتطوير والتكامل والصيانة والتشغيل.",
        },
        {
          id: "before-22",
          title: "Return on Investment (ROI)",
          year: null,
          url: "",
          note: "تقدير العائد المتوقع من الحل مقارنة بتكلفته: ((العائد المالي - تكلفة الاستثمار) ÷ تكلفة الاستثمار) × 100، مع توضيح الافتراضات المستخدمة.",
        },
        {
          id: "before-23",
          title: "Technical Risk Assessment",
          year: null,
          url: "",
          note: "تحديد المخاطر المتعلقة بالأداء والأمان والتكامل والبيانات والاعتماد على أنظمة خارجية، وتقييم احتمالية حدوثها وتأثيرها وخطط التعامل معها.",
        },
        {
          id: "before-24",
          title: "Implementation Planning",
          year: null,
          url: "",
          note: "وضع تصور مبدئي لمراحل تنفيذ الحل والموارد والمسؤوليات والاعتماديات والجدول الزمني ومتطلبات الانتقال إلى التشغيل.",
        },
        {
          id: "before-25",
          title: "Sales-to-Delivery Handover",
          year: null,
          url: "",
          note: "تسليم المعلومات من فريق ما قبل البيع إلى فريق التنفيذ، بما يشمل احتياجات العميل والحل المتفق عليه ونطاق العمل والافتراضات والوعود التجارية والقيود التقنية.",
        },
        {
          id: "before-26",
          title: "Technical Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الفرص التي نجح فيها الحل في اجتياز التقييم الفني أو تحقيق معايير النجاح المتفق عليها، من إجمالي الفرص التي خضعت للتقييم الفني.",
        },
        {
          id: "before-27",
          title: "PoC Success Rate",
          year: null,
          url: "",
          note: "قياس نسبة تجارب إثبات المفهوم التي حققت معايير النجاح المحددة: عدد تجارب PoC الناجحة ÷ إجمالي تجارب PoC المكتملة × 100.",
        },
        {
          id: "before-28",
          title: "Proposal Turnaround Time",
          year: null,
          url: "",
          note: "قياس متوسط الوقت المستغرق لإعداد وتسليم المقترح الفني أو التجاري منذ استلام المتطلبات والمعلومات اللازمة.",
        },
        {
          id: "before-29",
          title: "Demo-to-Opportunity Conversion Rate",
          year: null,
          url: "",
          note: "قياس نسبة العروض التوضيحية التي انتقلت إلى مرحلة تجارية متقدمة: عدد الفرص التي تقدمت بعد Demo ÷ إجمالي العروض التوضيحية المكتملة × 100.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل التكاليف والمقارنة بين الحلول وإعداد جداول المتطلبات وحساب ROI وTCO والتقديرات التجارية باستخدام المعادلات والجداول المحورية.",
        },
        {
          id: "tool-2",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد العروض التقديمية التقنية والتجارية وSolution Presentations وExecutive Presentations لشرح الحلول المقترحة.",
        },
        {
          id: "tool-3",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "رسم مخططات الأنظمة والشبكات وBusiness Processes وSolution Architecture لتوضيح تصميم الحل.",
        },
        {
          id: "tool-4",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "متابعة فرص البيع والعملاء المحتملين وتسجيل اجتماعات الاكتشاف والتنسيق مع Account Executives وإدارة مراحل الصفقات.",
        },
        {
          id: "tool-5",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق متطلبات العميل والاجتماعات والقرارات والتصميمات التقنية والمعلومات الخاصة بالحل المقترح.",
        },
        {
          id: "tool-6",
          title: "AWS Management Console",
          year: 2006,
          url: "https://console.aws.amazon.com/",
          note: "استعراض خدمات AWS وإنشاء بيئات تجريبية واختبار مكونات الحلول السحابية ضمن صلاحيات الوصول المتاحة.",
        },
        {
          id: "tool-7",
          title: "Google Slides",
          year: 2007,
          url: "https://workspace.google.com/products/slides/",
          note: "إنشاء عروض تقديمية تعاونية لشرح الحلول المقترحة ونتائج التحليل وخطط التنفيذ.",
        },
        {
          id: "tool-8",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "إدارة نماذج الأكواد وملفات PoC والتعاون مع فرق التطوير ومشاركة أمثلة تقنية قابلة للمراجعة.",
        },
        {
          id: "tool-9",
          title: "Google Cloud Console",
          year: 2012,
          url: "https://console.cloud.google.com/",
          note: "استعراض خدمات Google Cloud وإعداد موارد تجريبية واختبار سيناريوهات تقنية للحلول المقترحة.",
        },
        {
          id: "tool-10",
          title: "Microsoft Azure Portal",
          year: 2010,
          url: "https://portal.azure.com/",
          note: "استعراض وإعداد موارد Azure وتجربة الخدمات السحابية وبناء نماذج أولية للحلول.",
        },
        {
          id: "tool-11",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "تنفيذ اجتماعات Discovery والعروض التقنية وورش العمل ومراجعات Proof of Concept مع العملاء.",
        },
        {
          id: "tool-12",
          title: "Draw.io (diagrams.net)",
          year: 2011,
          url: "https://www.drawio.com/",
          note: "إنشاء مخططات تقنية وتدفقات البيانات والتكاملات والبنية المعمارية للحلول.",
        },
        {
          id: "tool-13",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "رسم Customer Journey وProcess Flows وSolution Architecture Workshops والتعاون مع العميل في تحديد المتطلبات.",
        },
        {
          id: "tool-14",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار APIs وإرسال Requests وفحص Responses وإثبات إمكانية التكامل بين الأنظمة أثناء Technical Discovery وPoC.",
        },
        {
          id: "tool-15",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "تصميم Architecture Diagrams وSystem Flows وIntegration Diagrams لتوضيح مكونات الحل وعلاقاتها.",
        },
        {
          id: "tool-16",
          title: "PandaDoc",
          year: 2011,
          url: "https://www.pandadoc.com/",
          note: "إعداد المقترحات التجارية وعروض الأسعار والمستندات ومتابعة مراجعتها واعتمادها.",
        },
        {
          id: "tool-17",
          title: "Swagger Editor",
          year: 2015,
          url: "https://editor.swagger.io/",
          note: "قراءة وإنشاء OpenAPI Specifications وتوضيح واجهات التكامل والعمليات المتاحة داخل الحل.",
        },
        {
          id: "tool-18",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "كتابة وتعديل الأكواد والسكربتات البسيطة وتجهيز Technical Prototypes واختبار التكاملات.",
        },
        {
          id: "tool-19",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "إنشاء بيئات تشغيل معزولة وقابلة للتكرار لتجهيز واختبار النماذج الأولية وإثبات المفاهيم.",
        },
        {
          id: "tool-20",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء تقارير ولوحات بيانات لعرض مؤشرات الأداء وتحليل البيانات التي تدعم الحلول المقترحة.",
        },
        {
          id: "tool-21",
          title: "Loopio",
          year: 2014,
          url: "https://loopio.com/",
          note: "إدارة الردود على RFP وRFI والاستبيانات الأمنية والتقنية، وإعادة استخدام الإجابات المعتمدة وتنظيم مراجعتها.",
        },
        {
          id: "tool-22",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة العملاء والفرص التجارية وربط المعلومات بين فرق المبيعات والاستشارات والحلول. ظهر اسم Dynamics 365 في 2016، بينما تعود جذور Dynamics CRM إلى فترة أقدم.",
        },
        {
          id: "tool-23",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "إنشاء واجهات ونماذج تفاعلية لتوضيح تجربة الحل المقترح، خصوصًا في عروض SaaS والأنظمة الرقمية.",
        },
        {
          id: "tool-24",
          title: "Loom",
          year: 2016,
          url: "https://www.loom.com/",
          note: "تسجيل شروحات فيديو للعروض التقنية والنماذج الأولية وإرسالها للعملاء وأصحاب المصلحة.",
        },
        {
          id: "tool-25",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم ملاحظات Discovery وقوائم المتطلبات ومحتوى العروض وخطط العمل ومراجع الحلول.",
        },
        {
          id: "tool-26",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "التواصل والتعاون مع فرق المبيعات والهندسة والمنتج والعملاء أثناء دورة ما قبل البيع.",
        },
        {
          id: "tool-27",
          title: "Responsive",
          year: 2015,
          url: "https://www.responsive.io/",
          note: "تنظيم عمليات الرد على RFP وRFI وSecurity Questionnaires والتعاون بين الفرق الفنية والتجارية.",
        },
        {
          id: "tool-28",
          title: "Supademo",
          year: 2022,
          url: "https://supademo.com/",
          note: "إنشاء عروض تفاعلية للمنتجات والبرمجيات لشرح خطوات الاستخدام وسيناريوهات الحل دون الحاجة إلى تنفيذ عرض حي في كل مرة.",
        },
        {
          id: "tool-29",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "تنظيم بيانات العملاء والفرص ومتابعة المحادثات والاجتماعات وتوثيق احتياجات العميل خلال مرحلة ما قبل البيع.",
        },
        {
          id: "tool-30",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إدارة التوقيعات الإلكترونية للاتفاقيات والعروض والمستندات المرتبطة بإتمام الصفقات.",
        },
        {
          id: "tool-31",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الشركات وأصحاب القرار والخبراء التقنيين وفهم هيكل المؤسسة قبل اجتماعات Discovery.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل اجتماعات ومكالمات العملاء باستخدام الذكاء الاصطناعي لاستخراج الاحتياجات والاعتراضات والأسئلة المتكررة، ومساعدة فريق ما قبل البيع على تحسين طريقة تقديم الحلول.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل مستندات RFP وRFI، وتلخيص متطلبات العملاء، وإعداد أسئلة Discovery، وصياغة مسودات العروض الفنية، وشرح المفاهيم التقنية وتجهيز سيناريوهات PoC. يجب مراجعة الإجابات التقنية والتحقق من توافقها مع المنتج الفعلي.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات المتطلبات الطويلة والمواصفات التقنية، ومقارنة متطلبات العميل بقدرات الحل، واستخراج نقاط النقص والتعارض وتجهيز مسودات التوثيق والعروض الفنية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في البحث والتحليل وتلخيص المعلومات التقنية وتجهيز محتوى العروض ومراجعة المستندات ودعم إعداد تصورات أولية للحلول.",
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
        title: "Analyze a Customer Business Scenario",
        note: "استلم وصفًا لشركة محتملة وحدد طبيعة نشاطها، وحجمها، وطريقة عملها، والتحديات التي تواجهها. استخرج المشكلات التي يمكن للحل الذي تقدمه شركتك معالجتها، وافصل بين احتياجات العميل الفعلية والطلبات التي قد لا تضيف قيمة.",
      },
      {
        id: "practice-2",
        title: "Build an Ideal Customer Profile",
        note: "أنشئ ملفًا للعميل المثالي يتضمن الصناعة، حجم الشركة، عدد المستخدمين، البنية التقنية، الميزانية التقريبية، ومؤشرات الاحتياج للحل. استخدم الملف لتقييم مدى ملاءمة الفرصة قبل استثمار وقت الفريق.",
      },
      {
        id: "practice-3",
        title: "Prepare a Discovery Questionnaire",
        note: "اكتب مجموعة أسئلة منظمة لاجتماع اكتشاف احتياجات العميل. قسّمها إلى أسئلة عن الوضع الحالي، المشكلات، الأنظمة المستخدمة، أصحاب القرار، القيود التقنية، النتائج المطلوبة، والجدول الزمني.",
      },
      {
        id: "practice-4",
        title: "Conduct a Discovery Call Simulation",
        note: "نفّذ محاكاة اجتماع مع عميل افتراضي. ابدأ بفهم سياق العمل، ثم اسأل أسئلة متابعة، واكتشف المشكلات والأولويات، وأعد صياغة ما فهمته للتأكد من توافقك مع العميل قبل اقتراح أي حل.",
      },
      {
        id: "practice-5",
        title: "Create a Requirements Document",
        note: "حوّل ملاحظات الاجتماع إلى وثيقة متطلبات منظمة تشمل Business Requirements وFunctional Requirements وNon-Functional Requirements والقيود والافتراضات والنقاط التي تحتاج إلى توضيح.",
      },
      {
        id: "practice-6",
        title: "Map Business Needs to Product Features",
        note: "أنشئ جدولًا يربط كل مشكلة لدى العميل بالميزة المناسبة في المنتج، مع توضيح طريقة عمل الميزة والقيمة المتوقعة منها. لا تعرض ميزة لمجرد وجودها؛ وضّح علاقتها باحتياج محدد.",
      },
      {
        id: "practice-7",
        title: "Evaluate Technical Fit",
        note: "قيّم مدى توافق الحل مع بيئة العميل الحالية من حيث أنظمة التشغيل، قواعد البيانات، التكاملات، واجهات API، الصلاحيات، الأمان، والاستضافة. حدّد ما يمكن دعمه وما يحتاج إلى تحقق من الفريق التقني.",
      },
      {
        id: "practice-8",
        title: "Create a Solution Architecture Diagram",
        note: "صمّم مخططًا مبسطًا يوضح مكونات الحل، الأنظمة المتصلة، تدفق البيانات، المستخدمين، ونقاط التكامل. استخدم أدوات مثل Draw.io أو Lucidchart أو Visio، واجعل المخطط مفهومًا للعميل وغير المتخصص تقنيًا.",
      },
      {
        id: "practice-9",
        title: "Prepare a Solution Proposal",
        note: "اكتب مقترحًا للحل يبدأ بتلخيص تحديات العميل، ثم الحل المقترح، والمكونات والميزات، ونطاق العمل، والمتطلبات والاعتماديات، والمخرجات، والمخاطر، والخطوات التالية. افصل بوضوح بين ما هو مؤكد وما يحتاج إلى اعتماد.",
      },
      {
        id: "practice-10",
        title: "Build a Product Demonstration Script",
        note: "جهّز سيناريو Demo يربط خطوات العرض بمشكلات العميل. حدّد ما ستعرضه، ولماذا، والنتيجة التي يجب أن يلاحظها العميل في كل خطوة. تجنب استعراض جميع خصائص المنتج دون هدف.",
      },
      {
        id: "practice-11",
        title: "Deliver a Live Product Demo",
        note: "نفّذ عرضًا تجريبيًا أمام مجموعة افتراضية من أصحاب المصلحة. ابدأ بتأكيد أهداف الاجتماع، ثم اعرض رحلة استخدام مرتبطة بالاحتياج، وأجب عن الأسئلة، وسجّل المتطلبات التي لم تتم الإجابة عنها.",
      },
      {
        id: "practice-12",
        title: "Adapt a Demo for Different Stakeholders",
        note: "أنشئ ثلاث نسخ من العرض نفسه: نسخة للمدير التنفيذي تركز على النتائج والعائد، ونسخة للفريق التقني تركز على المعمارية والتكامل والأمان، ونسخة للمستخدم النهائي تركز على سهولة الاستخدام وسير العمل.",
      },
      {
        id: "practice-13",
        title: "Prepare a Proof of Concept Scope",
        note: "حدّد نطاق PoC صغيرًا يختبر أهم فرضية لدى العميل. اكتب الهدف، وحالات الاستخدام، والبيانات المطلوبة، والمدة، ومعايير النجاح، والمسؤوليات، وما لن يشمله الاختبار حتى لا يتحول إلى تنفيذ كامل دون اتفاق.",
      },
      {
        id: "practice-14",
        title: "Build a Proof of Concept",
        note: "نفّذ نموذجًا محدودًا للحل باستخدام البيئة التجريبية المتاحة. اختبر حالة استخدام حقيقية، ووثّق النتائج والقيود، وقارن الأداء بمعايير النجاح المتفق عليها. استعِن بالمهندسين عندما يتطلب التنفيذ صلاحيات أو معرفة متخصصة.",
      },
      {
        id: "practice-15",
        title: "Prepare an RFI Response",
        note: "تدرّب على الإجابة عن Request for Information. استخرج الأسئلة والمتطلبات، وصنّفها حسب المنتج والتقنية والأمان والتشغيل، ثم اكتب إجابات دقيقة مدعومة بمعلومات موثوقة بدلًا من الوعود العامة.",
      },
      {
        id: "practice-16",
        title: "Prepare an RFP Response",
        note: "حلّل وثيقة Request for Proposal وأنشئ مصفوفة امتثال تربط كل بند بقدرة الحل، وحالة التغطية، والدليل، والمسؤول عن تأكيد الإجابة. وضّح المتطلبات غير المدعومة أو التي تحتاج إلى تطوير أو تكامل.",
      },
      {
        id: "practice-17",
        title: "Build a Technical Compliance Matrix",
        note: "أنشئ جدولًا للمتطلبات الفنية يحتوي على Requirement وSolution Capability وCompliance Status وEvidence وComments. استخدم حالات واضحة مثل Fully Compliant وPartially Compliant وNot Compliant وRequires Validation.",
      },
      {
        id: "practice-18",
        title: "Explain API Integration to a Customer",
        note: "اختر نظامين يحتاج العميل إلى ربطهما، واشرح كيف يمكن تبادل البيانات بينهما باستخدام API. وضّح Authentication وEndpoints وRequest/Response وError Handling والاعتماديات، دون الادعاء بأن التكامل جاهز قبل التحقق منه.",
      },
      {
        id: "practice-19",
        title: "Evaluate a Cloud Deployment Scenario",
        note: "قارن بين خيارات نشر حل سحابي لعميل افتراضي، مثل Public Cloud وPrivate Cloud وHybrid Cloud. قيّم المتطلبات المتعلقة بالأمان، والامتثال، والتكلفة، والتوسع، وإدارة البيانات، وحدد الأسئلة التي يجب حسمها قبل التوصية.",
      },
      {
        id: "practice-20",
        title: "Prepare a Security and Compliance Discussion",
        note: "جهّز إجابات أولية لأسئلة العميل عن التحكم في الوصول، والتشفير، والنسخ الاحتياطي، وسجلات التدقيق، ومكان تخزين البيانات، والامتثال. ميّز بين المعلومات المنشورة رسميًا والضوابط التي تحتاج إلى تأكيد من فريق الأمن.",
      },
      {
        id: "practice-21",
        title: "Calculate Solution ROI",
        note: "أنشئ نموذجًا مبسطًا لحساب العائد المتوقع من الحل. اجمع تكاليف التطبيق والتشغيل، ثم قدّر الوفورات أو الإيرادات الإضافية بناءً على افتراضات معلنة. احسب فترة استرداد الاستثمار ووضّح حدود التقدير.",
      },
      {
        id: "practice-22",
        title: "Compare Alternative Solutions",
        note: "قارن بين الحل المقترح وبدائل أخرى باستخدام معايير مثل الوظائف، والتكامل، والأمان، وسهولة الاستخدام، والتكلفة الكلية، وقابلية التوسع. تجنب المقارنات المتحيزة، واستخدم معايير مرتبطة بأولويات العميل.",
      },
      {
        id: "practice-23",
        title: "Handle a Technical Objection",
        note: "تدرّب على التعامل مع اعتراض مثل عدم توافق النظام مع البنية الحالية أو القلق من أمان البيانات. استوضح سبب الاعتراض، وقدّم معلومات مثبتة، وحدد ما يحتاج إلى اختبار أو تصعيد للفريق المختص.",
      },
      {
        id: "practice-24",
        title: "Handle a Product Gap",
        note: "افترض أن العميل طلب ميزة غير موجودة في المنتج. افهم الغرض التجاري منها، وابحث عن بديل مدعوم، وقيّم إمكانية التكامل أو التطوير، ثم وضّح القيود والوقت المتوقع بعد الرجوع إلى الفريق المسؤول.",
      },
      {
        id: "practice-25",
        title: "Prepare a Technical Presentation",
        note: "أنشئ عرضًا فنيًا يشرح المشكلة، والحل، والمعمارية، وتدفق البيانات، والتكاملات، والأمان، وخطة التطبيق. رتّب التفاصيل تدريجيًا بحيث يفهم أصحاب القرار الصورة العامة بينما يجد المختصون المعلومات الفنية اللازمة.",
      },
      {
        id: "practice-26",
        title: "Run a Technical Workshop",
        note: "خطّط لورشة عمل مع العميل وفريقه التقني. حدّد الأهداف والمشاركين والأجندة والأسئلة المطلوبة، ثم وثّق القرارات والمخاطر والمسؤوليات والنقاط المفتوحة في نهاية الجلسة.",
      },
      {
        id: "practice-27",
        title: "Estimate Implementation Dependencies",
        note: "حلّل ما يلزم قبل تشغيل الحل، مثل تجهيز البيانات، وإنشاء الحسابات، وإعداد الشبكة، وربط الأنظمة، وتحديد الصلاحيات، وتدريب المستخدمين. لا تضع جدولًا زمنيًا نهائيًا دون مراجعة فريق التنفيذ.",
      },
      {
        id: "practice-28",
        title: "Prepare a Commercial and Technical Handover",
        note: "أنشئ وثيقة تسليم لفريق المبيعات والتنفيذ بعد انتهاء مرحلة ما قبل البيع. اجمع احتياجات العميل، والحل المتفق عليه، والنطاق، والوعود المعتمدة، والتكاملات، والقيود، والافتراضات، والمخاطر، والقرارات المفتوحة.",
      },
      {
        id: "practice-29",
        title: "Maintain a Solution Knowledge Base",
        note: "أنشئ مكتبة داخلية تضم الأسئلة الفنية المتكررة، وإجاباتها المعتمدة، ورسومات المعمارية، وسيناريوهات العروض، ونتائج PoC، والقيود المعروفة. أضف تاريخ التحديث ومصدر المعلومة لتجنب تداول إجابات قديمة.",
      },
      {
        id: "practice-30",
        title: "Review a Failed Sales Opportunity",
        note: "حلّل فرصة لم تتحول إلى صفقة. راجع جودة اكتشاف الاحتياجات، وملاءمة الحل، والعرض التجريبي، والاستجابة للاعتراضات، والتسعير، والمنافسة. افصل بين أسباب الفشل التي يمكن لفريق Pre-Sales التحكم فيها والعوامل الخارجية.",
      },
      {
        id: "practice-31",
        title: "Create a Reusable Demo Environment",
        note: "جهّز بيئة Demo تحتوي على بيانات تجريبية واقعية وغير حساسة، وحسابات مستخدمين بأدوار مختلفة، وسيناريوهات جاهزة، وحالات استخدام قابلة للتكرار. اختبر البيئة قبل الاجتماعات وتأكد من عدم ظهور بيانات عملاء حقيقيين.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Pre-Sales Simulation",
        note: "نفّذ دورة ما قبل البيع كاملة لعميل افتراضي: بحث أولي، واجتماع Discovery، وتحليل المتطلبات، وتقييم الملاءمة، وتصميم الحل، وإعداد العرض، وتنفيذ Demo، ومعالجة الاعتراضات، وإعداد PoC عند الحاجة، ثم تسليم الفرصة لفريق التنفيذ.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Customer Requirements Are Unclear",
        note: "المشكلة: العميل يصف الحل الذي يريده دون توضيح المشكلة الفعلية. التشخيص: اسأله عن الوضع الحالي، والخطوات التي لا تعمل، والأثر التجاري، والنتيجة المطلوبة. المعالجة: أعد صياغة الاحتياج في صورة متطلبات قابلة للفهم والتحقق، ولا تبدأ تصميم الحل قبل تأكيدها.",
      },
      {
        id: "troubleshooting-2",
        title: "Conflicting Requirements from Stakeholders",
        note: "المشكلة: الإدارة تريد تقارير استراتيجية بينما الفريق التشغيلي يريد أتمتة خطوات يومية مختلفة. التشخيص: حدّد أصحاب المصلحة وأولويات كل طرف. المعالجة: أنشئ مصفوفة متطلبات، وصنّفها حسب الأهمية، وحدد التعارضات التي تحتاج إلى قرار مشترك.",
      },
      {
        id: "troubleshooting-3",
        title: "Solution Does Not Fit the Existing Infrastructure",
        note: "المشكلة: الحل المقترح لا يتوافق مع بعض الأنظمة أو البنية الحالية. التشخيص: راجع الإصدارات، والبيئة، والبروتوكولات، والاعتماديات، والقيود التقنية. المعالجة: اقترح تكاملًا أو بنية بديلة مدعومة، أو وضّح عدم الملاءمة بدلًا من تقديم وعد غير مؤكد.",
      },
      {
        id: "troubleshooting-4",
        title: "Product Feature Is Not Available",
        note: "المشكلة: العميل يطلب وظيفة غير موجودة في المنتج. التشخيص: حدّد الهدف الذي يريد تحقيقه من الوظيفة. المعالجة: ابحث عن بديل موجود أو تكامل ممكن، وناقش التطوير مع فريق المنتج، ووضّح للعميل ما هو متاح حاليًا وما يزال اقتراحًا.",
      },
      {
        id: "troubleshooting-5",
        title: "Integration Requirements Are More Complex Than Expected",
        note: "المشكلة: التكامل المطلوب يحتاج إلى أنظمة أو بيانات أو صلاحيات لم تظهر في البداية. التشخيص: ارسم تدفق البيانات، وحدد مصادرها ووجهاتها وآليات المصادقة والقيود. المعالجة: اطلب مراجعة مهندس التكامل، وحدّث نطاق الحل والاعتماديات والتقدير.",
      },
      {
        id: "troubleshooting-6",
        title: "API Authentication Fails During a Demo",
        note: "المشكلة: طلبات API تفشل بسبب بيانات اعتماد أو صلاحيات غير صحيحة. التشخيص: راجع نوع المصادقة، والـToken، والصلاحيات، وانتهاء الصلاحية، والبيئة المستخدمة. المعالجة: استخدم بيانات اختبار صحيحة، ولا تعرض مفاتيح أو أسرارًا حقيقية، وجهّز سيناريو بديلًا للعرض.",
      },
      {
        id: "troubleshooting-7",
        title: "Live Demo Environment Stops Working",
        note: "المشكلة: بيئة العرض لا تستجيب أثناء اجتماع العميل. التشخيص: تحقق من الاتصال، وحالة الخدمة، والحسابات، والبيانات، وسجلات الأخطاء. المعالجة: انتقل إلى بيئة احتياطية أو تسجيل Demo معتمد، وسجّل العطل للمعالجة بعد الاجتماع.",
      },
      {
        id: "troubleshooting-8",
        title: "Demo Does Not Address the Customer's Real Needs",
        note: "المشكلة: العرض يعرض خصائص كثيرة لكن العميل لا يرى علاقتها بعمله. التشخيص: قارن سيناريو العرض بملاحظات Discovery. المعالجة: أعد ترتيب العرض حول حالات الاستخدام والأثر المطلوب، واحذف الخطوات التي لا تخدم قرار العميل.",
      },
      {
        id: "troubleshooting-9",
        title: "Technical Presentation Is Too Complex",
        note: "المشكلة: أصحاب القرار لا يستطيعون متابعة العرض بسبب كثافة المصطلحات والمخططات. التشخيص: حدّد الجمهور ومستوى معرفته. المعالجة: ابدأ بالصورة العامة والقيمة التجارية، ثم انتقل إلى التفاصيل التقنية عند الحاجة، واستخدم مخططات مبسطة.",
      },
      {
        id: "troubleshooting-10",
        title: "Technical Audience Wants Deeper Details",
        note: "المشكلة: فريق العميل التقني يرفض العرض لأنه لا يتضمن تفاصيل كافية عن المعمارية والأمان والتكامل. التشخيص: راجع الأسئلة الفنية التي لم تتم الإجابة عنها. المعالجة: جهّز Architecture Diagram وAPI Documentation ومتطلبات الأمان والتشغيل، واستعن بمهندس مختص عند الحاجة.",
      },
      {
        id: "troubleshooting-11",
        title: "Customer Raises a Security Concern",
        note: "المشكلة: العميل يشكك في حماية البيانات أو آلية التحكم في الوصول. التشخيص: حدد الضابط الأمني المطلوب واسأل عن سياسة العميل. المعالجة: استخدم الوثائق الرسمية المعتمدة، وأحِل الأسئلة المتخصصة إلى فريق الأمن، ولا تدّعِ وجود شهادة أو اعتماد غير مثبت.",
      },
      {
        id: "troubleshooting-12",
        title: "Data Residency or Compliance Requirement Is Uncertain",
        note: "المشكلة: العميل يشترط تخزين البيانات في منطقة جغرافية أو الالتزام بإطار تنظيمي معين. التشخيص: حدّد نوع البيانات والمنطقة والمتطلبات التنظيمية. المعالجة: راجع وثائق الاستضافة والامتثال مع الفريق المختص، ولا تؤكد التوافق قبل التحقق الرسمي.",
      },
      {
        id: "troubleshooting-13",
        title: "Proof of Concept Has No Clear Success Criteria",
        note: "المشكلة: يبدأ الفريق PoC دون اتفاق على ما يعني نجاح الاختبار. التشخيص: راجع الهدف وحالات الاستخدام والنتائج المنتظرة. المعالجة: ضع مؤشرات قابلة للقياس وحدد طريقة الاختبار والمدة والمسؤوليات قبل بدء التنفيذ.",
      },
      {
        id: "troubleshooting-14",
        title: "Proof of Concept Exceeds Its Scope",
        note: "المشكلة: العميل يضيف متطلبات جديدة أثناء الاختبار حتى يتحول PoC إلى مشروع تنفيذ كامل. التشخيص: قارن الطلبات بالنطاق المتفق عليه. المعالجة: سجّل التغييرات، وقيّم أثرها على الوقت والموارد، واطلب موافقة الأطراف قبل توسيع النطاق.",
      },
      {
        id: "troubleshooting-15",
        title: "Proof of Concept Results Are Inconclusive",
        note: "المشكلة: الاختبار لا يثبت نجاح الحل أو فشله بوضوح. التشخيص: راجع جودة البيانات، وإعداد البيئة، وطريقة القياس، وحالات الاستخدام. المعالجة: حدد أسباب عدم الحسم، وأعد اختبار الفرضيات الأساسية أو ارفع القيود بوضوح في التقرير النهائي.",
      },
      {
        id: "troubleshooting-16",
        title: "RFP Contains Requirements the Product Cannot Meet",
        note: "المشكلة: وثيقة المنافسة تتضمن متطلبات غير مدعومة. التشخيص: أنشئ مصفوفة امتثال وحدد البنود غير المتوافقة. المعالجة: وضّح الفجوات لفريق المبيعات والإدارة، وابحث عن بدائل معتمدة، ولا تسجل المتطلب على أنه متوافق دون دليل.",
      },
      {
        id: "troubleshooting-17",
        title: "RFP Response Contains Contradictory Answers",
        note: "المشكلة: إجابات الأقسام المختلفة تتعارض في وصف القدرات أو الأمان أو التنفيذ. التشخيص: راجع مصادر الإجابات وإصدارات المستندات. المعالجة: استخدم مصدرًا موحدًا للمعلومات، وحدد مالكًا لكل قسم، ونفّذ مراجعة فنية نهائية قبل التسليم.",
      },
      {
        id: "troubleshooting-18",
        title: "Sales Team Promises an Unsupported Feature",
        note: "المشكلة: مندوب المبيعات يعد العميل بميزة لم يعتمدها فريق المنتج أو الهندسة. التشخيص: راجع ما قيل للعميل وما هو مثبت في وثائق المنتج. المعالجة: وضّح الحقيقة داخليًا فورًا، ونسّق رسالة دقيقة للعميل، وسجّل أي التزام جديد بعد اعتماده رسميًا.",
      },
      {
        id: "troubleshooting-19",
        title: "Sales and Pre-Sales Disagree on Solution Scope",
        note: "المشكلة: فريق المبيعات يركز على إتمام الصفقة بينما فريق Pre-Sales يرى أن النطاق غير واقعي. التشخيص: حدد الاختلاف في المتطلبات أو الافتراضات أو التزامات التسليم. المعالجة: اعقد مراجعة مشتركة، ووثّق النطاق والمخاطر والقيود، واتفقوا على ما يمكن تقديمه فعليًا.",
      },
      {
        id: "troubleshooting-20",
        title: "Customer Expects Immediate Implementation",
        note: "المشكلة: العميل يفترض أن شراء المنتج يعني تشغيله فورًا. التشخيص: حدد المتطلبات السابقة للتطبيق مثل البيانات والتكاملات والصلاحيات والتدريب. المعالجة: وضّح مراحل التنفيذ والاعتماديات، ونسّق مع فريق Delivery لتقديم جدول واقعي.",
      },
      {
        id: "troubleshooting-21",
        title: "Solution Cost Exceeds Customer Budget",
        note: "المشكلة: التكلفة المتوقعة أعلى من الميزانية المتاحة. التشخيص: افصل بين التكاليف الأساسية والاختيارية وتكاليف التشغيل والتكامل. المعالجة: اقترح مراحل تنفيذ أو نطاقًا أوليًا أقل، مع توضيح أثر كل تقليل على الوظائف والنتائج.",
      },
      {
        id: "troubleshooting-22",
        title: "ROI Assumptions Are Challenged",
        note: "المشكلة: العميل لا يثق في تقديرات الوفورات أو العائد. التشخيص: راجع مصادر الأرقام والافتراضات وطريقة الحساب. المعالجة: اعرض معادلات واضحة وسيناريوهات متحفظة ومتوسطة، وافصل بين البيانات الفعلية والتوقعات.",
      },
      {
        id: "troubleshooting-23",
        title: "Competitor Offers a More Attractive Technical Solution",
        note: "المشكلة: المنافس يقدم ميزة أو تكاملًا يبدو أفضل. التشخيص: قارن الحلول وفق احتياجات العميل ومعايير موحدة. المعالجة: وضّح نقاط القوة والقيود بموضوعية، وركّز على القيمة الكلية وملاءمة الحل بدلًا من مهاجمة المنافس.",
      },
      {
        id: "troubleshooting-24",
        title: "Customer Keeps Changing Requirements",
        note: "المشكلة: تتغير المتطلبات بعد كل اجتماع أو Demo. التشخيص: تحقق مما إذا كان التغيير ناتجًا عن نقص في Discovery أو ظهور أصحاب مصلحة جدد. المعالجة: حافظ على سجل المتطلبات والإصدارات والقرارات، وأعد تقييم أثر التغييرات على الحل والجدول.",
      },
      {
        id: "troubleshooting-25",
        title: "Decision Maker Is Not Involved",
        note: "المشكلة: الفريق الذي يحضر الاجتماعات لا يملك سلطة اعتماد الحل أو الميزانية. التشخيص: ارسم خريطة أصحاب القرار والمؤثرين والمستخدمين. المعالجة: اطلب إشراك صاحب القرار في اجتماع مناسب، وجهّز محتوى يناسب أهدافه ومعايير تقييمه.",
      },
      {
        id: "troubleshooting-26",
        title: "Technical Questions Cannot Be Answered Immediately",
        note: "المشكلة: يطرح العميل سؤالًا تخصصيًا لا تتوفر إجابته المؤكدة أثناء الاجتماع. التشخيص: حدد المعلومة المطلوبة والجهة التي تملكها. المعالجة: لا تخمّن؛ سجّل السؤال، وعيّن مسؤولًا للتحقق، وحدد موعدًا واضحًا لإرسال إجابة موثقة.",
      },
      {
        id: "troubleshooting-27",
        title: "Product Performance Does Not Meet Expectations",
        note: "المشكلة: النتائج التجريبية أبطأ من توقعات العميل. التشخيص: افحص حجم البيانات، والموارد، والشبكة، والإعدادات، وطريقة الاختبار. المعالجة: وثّق ظروف الاختبار، واطلب مراجعة الفريق التقني، ولا تعمم نتيجة بيئة تجريبية على بيئة الإنتاج.",
      },
      {
        id: "troubleshooting-28",
        title: "Customer Data Is Not Ready for Testing",
        note: "المشكلة: تأخر العميل في توفير البيانات أو أن البيانات غير صالحة للاختبار. التشخيص: راجع الصيغ والجودة والحقول والصلاحيات. المعالجة: قدم قالبًا للبيانات المطلوبة، واستخدم بيانات تجريبية عند السماح، وحدّث خطة PoC بناءً على الاعتماديات.",
      },
      {
        id: "troubleshooting-29",
        title: "Implementation Team Receives Incomplete Handover",
        note: "المشكلة: فريق التنفيذ يكتشف متطلبات أو وعودًا لم يتم توثيقها في مرحلة ما قبل البيع. التشخيص: قارن وثائق العرض وDiscovery والاتفاق التجاري مع مستند التسليم. المعالجة: اعقد اجتماع Handover، وأكمل المتطلبات والقيود والقرارات، واحصل على تأكيد الفريق المستلم.",
      },
      {
        id: "troubleshooting-30",
        title: "Too Many Opportunities Require Technical Support",
        note: "المشكلة: تتراكم طلبات العروض والاجتماعات والـPoC على فريق Pre-Sales. التشخيص: قارن حجم الطلبات بقيمة الفرص واحتمالية نجاحها وتعقيدها. المعالجة: طبّق آلية لتحديد الأولويات، واستخدم قوالب وعروضًا قابلة لإعادة الاستخدام، ووزّع الجهد وفق أهمية الفرص والموارد المتاحة.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Pre-Sales Consultant
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Assigned Sales Opportunities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يبدأ اليوم بمراجعة الفرص الجديدة في CRM، وقراءة ملخصات العملاء وملاحظات فريق المبيعات، وفهم المنتج أو الخدمة محل الاهتمام. يحدد المعلومات الناقصة والأسئلة التي يحتاج إلى توضيحها قبل المشاركة في الاجتماعات.",
        },
        {
          id: "junior-day-2",
          title: "Research the Customer's Business",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يجمع معلومات عن نشاط العميل وصناعته وحجم عملياته وأنظمته المعروفة. يراجع الموقع الرسمي والتقارير المتاحة، ويعد ملخصًا يساعد الفريق على فهم سياق العميل بدلًا من الدخول إلى الاجتماع دون تحضير.",
        },
        {
          id: "junior-day-3",
          title: "Prepare Discovery Meeting Materials",
          url: "https://www.atlassian.com/team-playbook/plays/meeting-prep",
          note: "يجهز أجندة الاجتماع والأسئلة الفنية والتشغيلية، ويراجع المعلومات التي جمعها فريق المبيعات. يتأكد من وجود الأسئلة اللازمة لفهم الأنظمة الحالية والمشكلات والنتائج المتوقعة.",
        },
        {
          id: "junior-day-4",
          title: "Attend Customer Discovery Calls",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يشارك في اجتماعات اكتشاف الاحتياجات، ويستمع إلى العميل، ويسجل المتطلبات والقيود والأسئلة المفتوحة. يساعد الاستشاري الأقدم في توضيح الجوانب التقنية دون تحويل الاجتماع إلى عرض مبيعات مبكر.",
        },
        {
          id: "junior-day-5",
          title: "Document Customer Requirements",
          url: "https://www.atlassian.com/software/confluence/resources/guides/best-practices/requirements-management",
          note: "يحوّل ملاحظات الاجتماعات إلى وثيقة منظمة، ويفصل بين المتطلبات المؤكدة والافتراضات والأسئلة التي لم تتم الإجابة عنها. يراجع الوثيقة مع المسؤول الأقدم قبل استخدامها في تصميم الحل.",
        },
        {
          id: "junior-day-6",
          title: "Explore Product Capabilities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يراجع خصائص المنتج ووثائقه الرسمية وبيئة الاختبار، ويبحث عن الوظائف التي ترتبط باحتياجات العميل. يسجل القيود المعروفة ويحدد الأسئلة التي تحتاج إلى تأكيد من Product أو Engineering.",
        },
        {
          id: "junior-day-7",
          title: "Prepare a Product Demo Environment",
          url: "https://www.cisco.com/c/en/us/partners.html",
          note: "يجهز حسابات العرض والبيانات التجريبية والسيناريوهات المطلوبة. يختبر خطوات العرض قبل الاجتماع، ويتأكد من عدم استخدام بيانات حساسة أو حسابات إنتاجية غير مخصصة للعرض.",
        },
        {
          id: "junior-day-8",
          title: "Support a Live Product Demonstration",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يساعد في تشغيل العرض التجريبي، والتنقل بين الخصائص، وتسجيل أسئلة العميل وملاحظاته. قد يتولى شرح أجزاء محددة من المنتج تحت إشراف الاستشاري المسؤول.",
        },
        {
          id: "junior-day-9",
          title: "Prepare Technical Documentation",
          url: "https://learn.microsoft.com/en-us/",
          note: "يجمع الوثائق الرسمية المتعلقة بالمنتج والتكاملات ومتطلبات التشغيل، ويرتبها لتكون جاهزة للمشاركة مع العميل. يتأكد من أن كل مستند حديث ومناسب للسؤال الذي يجيب عنه.",
        },
        {
          id: "junior-day-10",
          title: "Assist in Solution Design",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يساعد في إعداد مخطط أولي للحل يوضح الأنظمة والمكونات وتدفق البيانات. يراجع المخطط مع Solution Architect أو الاستشاري الأقدم، ويتعلم كيفية تحويل المتطلبات إلى تصميم قابل للتطبيق.",
        },
        {
          id: "junior-day-11",
          title: "Support RFP and RFI Responses",
          url: "https://www.presales-handbook.com/playbook",
          note: "يستخرج البنود الفنية من وثائق العميل، ويبحث عن الإجابات المعتمدة، ويحدّث مصفوفة الامتثال. يصعّد البنود غير الواضحة إلى المسؤول المختص بدلًا من تقديم إجابات غير مؤكدة.",
        },
        {
          id: "junior-day-12",
          title: "Track Technical Questions and Follow-ups",
          url: "https://www.atlassian.com/software/jira/guides/issues/overview",
          note: "يراجع قائمة الأسئلة التي ظهرت في الاجتماعات والعروض، ويتابع مع فرق المنتج والهندسة والأمن للحصول على الإجابات. يسجل المسؤول والموعد والحالة لكل سؤال.",
        },
        {
          id: "junior-day-13",
          title: "Coordinate with Sales and Delivery Teams",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يتواصل مع فريق المبيعات لتأكيد احتياجات العميل، ومع فريق التنفيذ لفهم الاعتماديات والقيود. يساعد في توثيق النطاق والقرارات التي تؤثر على الحل المقترح.",
        },
        {
          id: "junior-day-14",
          title: "Update CRM and Prepare Daily Status",
          url: "https://knowledge.hubspot.com/records",
          note: "يحدّث أنشطة الفرص والمستندات والأسئلة الفنية في CRM، ثم يرسل ملخصًا بالاجتماعات التي حضرها والمخرجات التي أنجزها والمشكلات التي تحتاج إلى متابعة في اليوم التالي.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Prioritize Strategic Sales Opportunities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يبدأ بمراجعة الفرص ذات القيمة أو التعقيد المرتفع، ويقيّم احتمالية نجاحها ومدى ملاءمة المنتج والجهد الفني المطلوب. يحدد أين يجب أن يشارك بنفسه وأين يمكن تفويض المهام إلى أعضاء الفريق.",
        },
        {
          id: "senior-day-2",
          title: "Lead Complex Discovery Workshops",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يقود اجتماعات مع أصحاب القرار والفرق التقنية والتشغيلية لدى العميل. يكشف التعارضات بين المتطلبات، ويحدد الأولويات والقيود، ويحوّل النقاش إلى قرارات واضحة يمكن بناء الحل عليها.",
        },
        {
          id: "senior-day-3",
          title: "Validate Solution Feasibility",
          url: "https://www.tdsynnex.com/na/us/services/presales-design-enablement/",
          note: "يراجع التصور المقترح مع Solution Architects وEngineering وProduct، ويتأكد من توافقه مع إمكانيات المنتج والبنية الحالية ومتطلبات الأمان والتشغيل. يحدد الفجوات والمخاطر قبل تقديم التزام للعميل.",
        },
        {
          id: "senior-day-4",
          title: "Own the Solution Architecture Proposal",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يشرف على تصميم الحل من منظور ما قبل البيع، ويعتمد المخططات وتدفق البيانات والتكاملات والاعتماديات. يتأكد من أن التصميم يوازن بين احتياجات العميل وقابلية التنفيذ والتكلفة والتوسع.",
        },
        {
          id: "senior-day-5",
          title: "Lead Executive and Technical Presentations",
          url: "https://www.presales-handbook.com/playbook",
          note: "يقدم الحل أمام الإدارة التنفيذية والفرق الفنية، ويغير مستوى التفاصيل حسب الجمهور. يربط القيمة التجارية بالتصميم التقني، ويجيب عن الأسئلة المعقدة أو ينسق حضور الخبراء المناسبين.",
        },
        {
          id: "senior-day-6",
          title: "Manage High-Value Product Demonstrations",
          url: "https://www.cisco.com/c/en/us/partners.html",
          note: "يحدد استراتيجية العرض للفرص الكبرى، ويختار السيناريوهات التي تثبت قدرة الحل على معالجة أهم تحديات العميل. ينسق مع الفريق لضمان جاهزية البيئة، ويقود جلسة العرض ويقيّم ردود فعل أصحاب المصلحة.",
        },
        {
          id: "senior-day-7",
          title: "Define and Govern Proof of Concept",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يعتمد نطاق PoC ومعايير نجاحه والبيئة والموارد والجدول الزمني. يراجع نتائج الاختبارات مع الفرق الفنية، ويمنع توسع النطاق دون موافقة، ويقدم توصية واضحة بشأن مدى تحقق الهدف.",
        },
        {
          id: "senior-day-8",
          title: "Review Critical RFP and RFI Submissions",
          url: "https://www.presales-handbook.com/playbook",
          note: "يراجع الإجابات الفنية للمنافسات المهمة، ويتأكد من صحة ادعاءات التوافق والأمان والتكامل والأداء. يحدد البنود التي تحتاج إلى موافقة Engineering أو Legal أو Security قبل التسليم.",
        },
        {
          id: "senior-day-9",
          title: "Resolve Complex Technical Objections",
          url: "https://www.presales-handbook.com/playbook",
          note: "يتعامل مع الاعتراضات المتعلقة بالمعمارية أو الأداء أو الأمان أو قابلية التوسع. يحدد أصل الاعتراض، ويجمع الأدلة من الفرق المختصة، ويعرض بدائل واقعية دون مبالغة في قدرات المنتج.",
        },
        {
          id: "senior-day-10",
          title: "Align Sales Commitments with Delivery Capabilities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يراجع مع فريق المبيعات ما تم تقديمه للعميل من نطاق ومواعيد وتكاملات ووعود. يتواصل مع Delivery لتأكيد قابلية التنفيذ، ويعالج أي فجوة قبل أن تتحول إلى التزام تجاري غير واقعي.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate with Product and Engineering",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "ينقل احتياجات السوق والفجوات المتكررة إلى Product Management وEngineering، ويميز بين طلب خاص بعميل واحد وفرصة تطوير ذات قيمة لعدة عملاء. يتابع الردود والقرارات المتعلقة بالميزات المطلوبة.",
        },
        {
          id: "senior-day-12",
          title: "Review Solution Cost and Business Value",
          url: "https://www.presales-handbook.com/playbook",
          note: "يتعاون مع المبيعات والمالية لتقييم تكلفة الحل والجهد المطلوب والعائد المتوقع. يراجع افتراضات ROI وتكاليف التكامل والتشغيل، ويتأكد من أن العرض الفني يدعم الجدوى التجارية للصفقة.",
        },
        {
          id: "senior-day-13",
          title: "Coach Junior Pre-Sales Consultants",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يراجع وثائق المتطلبات والعروض الفنية وسيناريوهات Demo التي أعدها أعضاء الفريق. يقدم ملاحظات عملية حول Discovery وSolution Mapping وجودة التوثيق، ويدربهم على التعامل مع الأسئلة والاعتراضات.",
        },
        {
          id: "senior-day-14",
          title: "Manage Pre-Sales Resource Allocation",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يراجع حجم الطلبات والاجتماعات والـPoC والـRFP، ثم يوزع الموارد وفق قيمة الفرص وتعقيدها والمهارات المطلوبة. يصعّد حالات الضغط أو نقص التخصصات إلى مدير الفريق.",
        },
        {
          id: "senior-day-15",
          title: "Analyze Win-Loss Technical Feedback",
          url: "https://www.presales-handbook.com/playbook",
          note: "يدرس الصفقات التي فاز بها الفريق أو خسرها من منظور الحل الفني. يبحث عن أثر ملاءمة المنتج وجودة العرض وسرعة الاستجابة والفجوات التقنية، ثم يوصي بتحسينات قابلة للتنفيذ.",
        },
        {
          id: "senior-day-16",
          title: "Lead Strategic Customer Technical Discussions",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يمثل الشركة في المناقشات الفنية مع العملاء الاستراتيجيين، وينسق حضور Solution Architects وخبراء الأمن والتكامل عند الحاجة. يضمن وضوح القرارات الفنية وتوثيق الالتزامات والقيود.",
        },
        {
          id: "senior-day-17",
          title: "Review Opportunity Handover Quality",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يتأكد من تسليم الفرص الفائزة إلى فرق التنفيذ بصورة مكتملة. يراجع نطاق الحل والمتطلبات والقرارات والتكاملات والمخاطر والوعود المعتمدة، ويتدخل لمعالجة أي نقص قد يسبب اختلافًا بين البيع والتنفيذ.",
        },
        {
          id: "senior-day-18",
          title: "Improve Pre-Sales Processes and Knowledge",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يخصص وقتًا لتطوير قوالب Discovery وRFP وSolution Proposal وDemo، وتحديث مكتبة المعرفة الفنية، وتحسين مؤشرات الأداء مثل زمن الاستجابة وجودة التسليم ومساهمة الفريق في نجاح الفرص.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Research",
          description:
            "استخدام AI لفهم نشاط العميل، وتحليل متطلباته، والبحث عن الحلول والتقنيات المناسبة قبل اجتماعات ما قبل البيع.",
          days: [
            {
              id: "presales-ai-research-1",
              title: "Customer Business Intelligence",
              url: "https://chatgpt.com/",
              note: "استخدم AI لتحليل موقع العميل ونشاطه وصناعته ونموذج عمله. استخرج ملخصًا عن الشركة، وخدماتها، وعملائها، والتحديات المحتملة. اعتبر النتائج فرضيات أولية تحتاج إلى التحقق، وليست حقائق مؤكدة.",
            },
            {
              id: "presales-ai-research-2",
              title: "Industry and Market Research",
              url: "https://www.perplexity.ai/",
              note: "ابحث عن اتجاهات الصناعة والتغيرات التقنية والتنظيمية التي قد تؤثر على احتياجات العميل. اطلب مصادر وتواريخ للمعلومات، وميّز بين البيانات المؤكدة والاستنتاجات.",
            },
            {
              id: "presales-ai-research-3",
              title: "Customer Technology Stack Research",
              url: "https://www.perplexity.ai/",
              note: "اجمع المعلومات المتاحة عن الأنظمة والتقنيات التي يستخدمها العميل، مثل CRM وERP وCloud وDatabases. حدد التكاملات المحتملة والأسئلة التي يجب تأكيدها أثناء Discovery.",
            },
            {
              id: "presales-ai-research-4",
              title: "Competitor Solution Research",
              url: "https://chatgpt.com/",
              note: "قارن بين الحل المقترح وحلول المنافسين من حيث الخصائص والتكاملات والقيود والتكلفة والقيمة. لا تعتمد على مقارنة AI وحدها؛ راجع الوثائق الرسمية لكل منتج.",
            },
            {
              id: "presales-ai-research-5",
              title: "Technical Documentation Research",
              url: "https://www.perplexity.ai/",
              note: "ابحث عن إجابات للأسئلة الفنية من الوثائق الرسمية وAPI References وSecurity Documentation. اطلب روابط المصادر والنصوص الداعمة لكل إجابة.",
            },
            {
              id: "presales-ai-research-6",
              title: "Integration Feasibility Research",
              url: "https://learn.microsoft.com/en-us/",
              note: "استخدم AI لفهم متطلبات التكامل بين الأنظمة، مثل Authentication وAPI وWebhooks وData Mapping. جهّز قائمة بالاعتماديات والمعلومات الناقصة التي تحتاج مراجعة Engineering.",
            },
            {
              id: "presales-ai-research-7",
              title: "RFP Requirement Discovery",
              url: "https://chatgpt.com/",
              note: "حلل وثائق RFP وRFI واستخراج المتطلبات الفنية والتشغيلية والأمنية. صنّف البنود حسب المجال والأولوية، وحدد البنود الغامضة أو المتعارضة.",
            },
            {
              id: "presales-ai-research-8",
              title: "Technical Risk Identification",
              url: "https://chatgpt.com/",
              note: "اطلب من AI مراجعة المتطلبات والتصور الأولي للحل لاكتشاف المخاطر المحتملة، مثل نقص البيانات أو قيود التكامل أو متطلبات الأداء أو الاعتماد على خدمات خارجية.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Analysis",
          description:
            "استخدام AI لتحويل المعلومات الفنية والتجارية إلى تحليلات تساعد على تقييم الفرصة واختيار الحل المناسب.",
          days: [
            {
              id: "presales-ai-analysis-1",
              title: "Customer Requirements Analysis",
              url: "https://chatgpt.com/",
              note: "حوّل ملاحظات Discovery إلى Requirements Matrix. صنّف كل متطلب إلى Functional أو Non-Functional أو Technical أو Security أو Integration، وحدد الأولوية ومصدر المتطلب وطريقة التحقق منه.",
            },
            {
              id: "presales-ai-analysis-2",
              title: "Requirement-to-Solution Mapping",
              url: "https://chatgpt.com/",
              note: "اربط كل متطلب بميزة أو مكوّن في الحل المقترح. حدد المتطلبات المدعومة مباشرة، والتي تحتاج Configuration أو Custom Development، والتي لا يدعمها المنتج.",
            },
            {
              id: "presales-ai-analysis-3",
              title: "Technical Gap Analysis",
              url: "https://chatgpt.com/",
              note: "قارن بين الوضع الحالي للعميل والحل المستهدف، واستخرج الفجوات التقنية والتشغيلية. وضّح أثر كل Gap والبدائل الممكنة والجهة المسؤولة عن اعتماد الحل.",
            },
            {
              id: "presales-ai-analysis-4",
              title: "Solution Fit Assessment",
              url: "https://chatgpt.com/",
              note: "قيّم مدى ملاءمة المنتج لاحتياجات العميل من حيث الوظائف والتكاملات والأمان والأداء والتوسع. اعرض نقاط القوة والقيود والافتراضات التي قد تغير التوصية.",
            },
            {
              id: "presales-ai-analysis-5",
              title: "Integration and Dependency Analysis",
              url: "https://learn.microsoft.com/en-us/",
              note: "حلل الأنظمة التي ستتصل بالحل المقترح، وحدد اتجاه تدفق البيانات ونقاط التكامل والاعتماديات ومخاطر فشل الاتصال. راجع التصميم مع المختصين.",
            },
            {
              id: "presales-ai-analysis-6",
              title: "RFP Compliance Matrix Analysis",
              url: "https://chatgpt.com/",
              note: "أنشئ مصفوفة توضح حالة كل بند: Compliant أو Partially Compliant أو Non-Compliant أو Requires Clarification. لا تصنف أي بند على أنه متوافق دون دليل موثق.",
            },
            {
              id: "presales-ai-analysis-7",
              title: "Proof of Concept Success Analysis",
              url: "https://chatgpt.com/",
              note: "حلل نتائج اختبارات PoC مقابل معايير النجاح المتفق عليها. وضّح ما تم إثباته وما لم يتم إثباته، وأسباب الفشل أو الانحراف، والتوصية بالخطوة التالية.",
            },
            {
              id: "presales-ai-analysis-8",
              title: "Solution Cost and ROI Analysis",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "ساعد في تنظيم تكاليف التراخيص والتطوير والتكامل والتشغيل، ومقارنة التكلفة بالقيمة المتوقعة. راجع الافتراضات والحسابات مع Sales وFinance قبل تقديم أي ROI للعميل.",
            },
            {
              id: "presales-ai-analysis-9",
              title: "Technical Win-Loss Analysis",
              url: "https://chatgpt.com/",
              note: "حلل أسباب الفوز أو الخسارة من منظور فني: ملاءمة الحل، جودة Demo، الاستجابة للاعتراضات، فجوات المنتج، والتكاملات. استخرج الأنماط المتكررة وفرص التحسين.",
            },
            {
              id: "presales-ai-analysis-10",
              title: "Technical Risk and Feasibility Assessment",
              url: "https://chatgpt.com/",
              note: "قيّم المخاطر الفنية حسب الاحتمالية والتأثير، وحدد الإجراءات الوقائية والجهات المسؤولة. لا تعتبر تقييم AI بديلًا عن مراجعة Security وEngineering.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Production",
          description:
            "استخدام AI لإنتاج مستندات وعروض ومخرجات Pre-Sales احترافية قابلة للمراجعة والتسليم.",
          days: [
            {
              id: "presales-ai-production-1",
              title: "Discovery Questionnaire",
              url: "https://chatgpt.com/",
              note: "أنشئ أسئلة Discovery مخصصة لنشاط العميل، تشمل العمليات الحالية والمشكلات والأهداف والأنظمة والتكاملات والأمان والقيود والنتائج المطلوبة.",
            },
            {
              id: "presales-ai-production-2",
              title: "Customer Requirements Document",
              url: "https://www.atlassian.com/software/confluence",
              note: "حوّل ملاحظات الاجتماعات إلى وثيقة متطلبات منظمة تشمل Business Context وFunctional Requirements وTechnical Requirements وAssumptions وOpen Questions.",
            },
            {
              id: "presales-ai-production-3",
              title: "Solution Proposal",
              url: "https://chatgpt.com/",
              note: "جهّز مسودة Solution Proposal توضح فهم المشكلة والحل المقترح والمعمارية والمكونات والتكاملات والنطاق والقيود والافتراضات. راجعها مع Solution Architect قبل مشاركتها.",
            },
            {
              id: "presales-ai-production-4",
              title: "Solution Architecture Diagram",
              url: "https://www.diagrams.net/",
              note: "حوّل وصف الحل إلى مخطط يوضح المكونات والأنظمة والتكاملات وتدفق البيانات. استخدم AI لتجهيز التصور الأولي، ثم راجع صحة المعمارية بنفسك.",
            },
            {
              id: "presales-ai-production-5",
              title: "Technical Presentation",
              url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
              note: "أنشئ عرضًا فنيًا يربط تحديات العميل بالحل المقترح، ويشرح القيمة والخصائص والتكاملات والمعمارية والقيود. خصص مستوى التفاصيل حسب الجمهور.",
            },
            {
              id: "presales-ai-production-6",
              title: "Product Demo Script",
              url: "https://chatgpt.com/",
              note: "اكتب سيناريو Demo مبنيًا على Use Cases حقيقية للعميل. حدد ترتيب الخطوات والبيانات التجريبية والميزة التي يجب إثباتها والرسالة التي ينبغي أن يفهمها العميل.",
            },
            {
              id: "presales-ai-production-7",
              title: "RFP and RFI Response Draft",
              url: "https://chatgpt.com/",
              note: "جهّز مسودات الإجابات على بنود RFP وRFI اعتمادًا على مصادر المنتج المعتمدة. أرفق مرجعًا لكل إجابة، وعلّم أي معلومة غير مؤكدة للمراجعة.",
            },
            {
              id: "presales-ai-production-8",
              title: "Proof of Concept Plan",
              url: "https://chatgpt.com/",
              note: "أنشئ خطة PoC تشمل الأهداف والنطاق والسيناريوهات والبيئة والبيانات ومعايير النجاح والموارد والجدول الزمني والمسؤوليات.",
            },
            {
              id: "presales-ai-production-9",
              title: "Technical Objection Handling Guide",
              url: "https://chatgpt.com/",
              note: "أنشئ دليلًا للاعتراضات الفنية المتوقعة، مع توضيح سبب الاعتراض والأدلة المطلوبة والردود الممكنة والبدائل. تجنب تقديم وعود لا تدعمها قدرات المنتج.",
            },
            {
              id: "presales-ai-production-10",
              title: "Sales-to-Delivery Handover Document",
              url: "https://www.atlassian.com/software/confluence",
              note: "جهّز مستند تسليم يحتوي على نطاق الحل والمتطلبات والقرارات والتكاملات والافتراضات والمخاطر والالتزامات التي تم الاتفاق عليها مع العميل.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Automation",
          description:
            "أتمتة المهام المتكررة في دورة Pre-Sales، من استقبال الفرصة إلى تجهيز المستندات والمتابعة والتسليم.",
          days: [
            {
              id: "presales-ai-automation-1",
              title: "CRM Opportunity Enrichment",
              url: "https://www.hubspot.com/products/crm",
              note: "أتمتة تجميع المعلومات المتاحة عن العميل وإضافتها إلى سجل الفرصة في CRM، مع روابط المصادر وحقول توضح المعلومات الناقصة. يحتاج ذلك إلى تكامل وصلاحيات مناسبة.",
            },
            {
              id: "presales-ai-automation-2",
              title: "Meeting Transcription and Summaries",
              url: "https://www.notion.com/product/ai",
              note: "حوّل تسجيلات الاجتماعات المصرح بها إلى ملخصات تشمل احتياجات العميل والأسئلة والقرارات والاعتراضات والـ Action Items. راجع دقة الأسماء والأرقام والالتزامات.",
            },
            {
              id: "presales-ai-automation-3",
              title: "Discovery-to-Requirements Workflow",
              url: "https://n8n.io/",
              note: "أنشئ Workflow يستقبل ملاحظات Discovery، ويصنف المتطلبات، وينشئ مسودة Requirements Document، ثم يرسلها للمراجعة قبل اعتمادها.",
            },
            {
              id: "presales-ai-automation-4",
              title: "Technical Question Routing",
              url: "https://www.atlassian.com/software/jira",
              note: "صنّف أسئلة العميل حسب المجال، مثل Product أو Engineering أو Security أو Integration، وأنشئ تذاكر متابعة مع تحديد المسؤول والموعد والحالة.",
            },
            {
              id: "presales-ai-automation-5",
              title: "RFP Response Workflow",
              url: "https://n8n.io/",
              note: "أتمتة استخراج بنود RFP، والبحث عن إجابات سابقة معتمدة في Knowledge Base، وتجهيز مسودات الإجابة، ثم تحويل البنود غير المؤكدة إلى أصحاب الاختصاص.",
            },
            {
              id: "presales-ai-automation-6",
              title: "Demo Preparation Checklist",
              url: "https://www.notion.com/",
              note: "أنشئ Checklist تلقائية قبل Demo تشمل البيئة والحسابات والبيانات والسيناريوهات والأدوار والروابط والاختبارات، مع تنبيه الفريق عند وجود متطلبات غير مكتملة.",
            },
            {
              id: "presales-ai-automation-7",
              title: "PoC Milestone Tracking",
              url: "https://www.atlassian.com/software/jira",
              note: "تابع مراحل PoC ومعايير النجاح والمهام والمواعيد والمخاطر. أرسل تنبيهات عند تأخر اختبار أو ظهور اعتماد خارجي قد يؤثر على موعد التسليم.",
            },
            {
              id: "presales-ai-automation-8",
              title: "Proposal Review and Approval",
              url: "https://n8n.io/",
              note: "أنشئ مسار مراجعة للمقترحات الفنية، بحيث تمر البنود المتعلقة بالأمان والتكامل والأداء والتكلفة على المختصين قبل إرسال النسخة النهائية للعميل.",
            },
            {
              id: "presales-ai-automation-9",
              title: "Opportunity Follow-up Automation",
              url: "https://www.hubspot.com/products/crm",
              note: "تابع الأسئلة المفتوحة والمستندات المطلوبة ومواعيد الاجتماعات والقرارات المنتظرة لكل فرصة. أنشئ تنبيهات عند غياب تحديث أو اقتراب موعد مهم.",
            },
            {
              id: "presales-ai-automation-10",
              title: "Sales-to-Delivery Handover Automation",
              url: "https://n8n.io/",
              note: "بعد اعتماد الصفقة، اجمع مستندات المتطلبات والحل والقرارات والمخاطر، وأنشئ حزمة تسليم أولية لفريق التنفيذ مع قائمة بالمعلومات الناقصة.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building",
          description:
            "بناء تطبيقات داخلية صغيرة تساعد Pre-Sales Consultant على إدارة وتحليل دورة العمل دون الحاجة إلى تطوير نظام كامل.",
          days: [
            {
              id: "presales-ai-app-1",
              title: "Customer Discovery Workspace",
              url: "https://lovable.dev/",
              note: "ابنِ تطبيقًا لتسجيل معلومات العميل وأسئلة Discovery والإجابات والمشكلات والأهداف والأنظمة الحالية، مع إمكانية تصدير تقرير منظم لكل فرصة.",
            },
            {
              id: "presales-ai-app-2",
              title: "Requirements Traceability App",
              url: "https://lovable.dev/",
              note: "أنشئ تطبيقًا يربط كل Requirement بمصدره وحالته والحل الذي يغطيه وطريقة اختباره والمسؤول عنه. الهدف هو منع سقوط المتطلبات بين Discovery والتصميم والتنفيذ.",
            },
            {
              id: "presales-ai-app-3",
              title: "Solution Fit Assessment Tool",
              url: "https://lovable.dev/",
              note: "ابنِ أداة تقارن احتياجات العميل بقدرات المنتج، وتعرض Supported وPartially Supported وUnsupported وNeeds Validation، مع أدلة وملاحظات لكل بند.",
            },
            {
              id: "presales-ai-app-4",
              title: "RFP Compliance Management App",
              url: "https://lovable.dev/",
              note: "أنشئ مساحة لإدارة بنود RFP، وتوزيعها على الفرق، وتسجيل الإجابات والمراجع وحالات المراجعة والاعتماد، وإظهار نسبة اكتمال الاستجابة.",
            },
            {
              id: "presales-ai-app-5",
              title: "Solution Architecture Builder",
              url: "https://www.diagrams.net/",
              note: "جهّز واجهة تساعد على تنظيم مكونات الحل والأنظمة والتكاملات وتدفق البيانات، مع إخراج مخطط أولي قابل لمراجعة Solution Architect.",
            },
            {
              id: "presales-ai-app-6",
              title: "Demo Scenario Planner",
              url: "https://lovable.dev/",
              note: "ابنِ أداة لتجهيز سيناريوهات Demo حسب Use Case، تشمل خطوات العرض والميزة المطلوب إثباتها والبيانات التجريبية والمسؤول وحالة الجاهزية.",
            },
            {
              id: "presales-ai-app-7",
              title: "PoC Management Dashboard",
              url: "https://lovable.dev/",
              note: "أنشئ Dashboard تعرض أهداف PoC والاختبارات والنتائج ومعايير النجاح والمهام المتأخرة والمخاطر، وتوضح هل تم إثبات الحل أم لا.",
            },
            {
              id: "presales-ai-app-8",
              title: "Technical Knowledge Assistant",
              url: "https://www.notion.com/product/ai",
              note: "ابنِ مساعدًا يبحث داخل وثائق المنتج وFAQs والإجابات الفنية المعتمدة، ويعرض المصدر الذي استند إليه ويصعّد الأسئلة التي لا تجد إجابة موثوقة.",
            },
            {
              id: "presales-ai-app-9",
              title: "Pre-Sales Opportunity Dashboard",
              url: "https://lovable.dev/",
              note: "أنشئ لوحة تعرض الفرص النشطة والمرحلة الحالية والاحتياجات الفنية والمهام المفتوحة وحالة Demo وPoC وRFP، مع فلاتر حسب العميل والفريق والأولوية.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Agent — Pre-Sales Consultant",
          description:
            "مساعد ذكي ينفذ مهام متعددة الخطوات في Pre-Sales باستخدام المعرفة والأنظمة المتصلة به، مع إبقاء القرارات الفنية والالتزامات النهائية تحت مراجعة الاستشاري.",
          days: [
            {
              id: "presales-agent-single-1",
              title: "Customer Research Agent",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن العميل وصناعته ونشاطه وتقنياته، ويجهز Customer Brief يحتوي على المصادر والفرص المحتملة والأسئلة التي ينبغي طرحها في Discovery.",
            },
            {
              id: "presales-agent-single-2",
              title: "Discovery Preparation Agent",
              url: "https://chatgpt.com/",
              note: "يقرأ معلومات الفرصة والمحادثات السابقة، ويقترح أجندة الاجتماع وأسئلة مخصصة حسب طبيعة العميل والأنظمة والمشكلات المتوقعة.",
            },
            {
              id: "presales-agent-single-3",
              title: "Requirements Analyst Agent",
              url: "https://chatgpt.com/",
              note: "يستقبل ملاحظات الاجتماع، ويستخرج المتطلبات والافتراضات والقيود والأسئلة المفتوحة، ثم ينشئ مسودة Requirements Matrix للمراجعة.",
            },
            {
              id: "presales-agent-single-4",
              title: "Solution Mapping Agent",
              url: "https://chatgpt.com/",
              note: "يربط المتطلبات بخصائص المنتج والوثائق الفنية، ويحدد ما هو مدعوم وما يحتاج إلى تطوير أو تحقق من الفريق الفني.",
            },
            {
              id: "presales-agent-single-5",
              title: "Technical Documentation Agent",
              url: "https://learn.microsoft.com/en-us/",
              note: "يبحث في الوثائق الفنية المعتمدة ويجهز إجابات للأسئلة المتعلقة بالمنتج وواجهات API والتكامل والأمان، مع إرفاق المراجع.",
            },
            {
              id: "presales-agent-single-6",
              title: "Demo Preparation Agent",
              url: "https://chatgpt.com/",
              note: "يجهز سيناريو العرض بناءً على احتياجات العميل، ويقترح ترتيب الخصائص والـ Use Cases والرسائل الأساسية، وينشئ Checklist للتحضير.",
            },
            {
              id: "presales-agent-single-7",
              title: "RFP Response Agent",
              url: "https://chatgpt.com/",
              note: "يحلل وثائق RFP، ويبحث عن إجابات معتمدة في قاعدة المعرفة، ويجهز مصفوفة الامتثال، ويحدد البنود التي تحتاج إلى مراجعة بشرية.",
            },
            {
              id: "presales-agent-single-8",
              title: "PoC Monitoring Agent",
              url: "https://n8n.io/",
              note: "يتابع مهام PoC ونتائج الاختبارات والمواعيد ومعايير النجاح، ويرسل تنبيهات عند ظهور تأخير أو متطلب غير متحقق.",
            },
            {
              id: "presales-agent-single-9",
              title: "Technical Objection Assistant",
              url: "https://chatgpt.com/",
              note: "يحلل اعتراض العميل، ويبحث عن الأدلة الفنية ذات الصلة، ويقترح ردودًا وبدائل واقعية دون اختراع خصائص أو وعود غير موجودة.",
            },
            {
              id: "presales-agent-single-10",
              title: "Opportunity Handover Agent",
              url: "https://n8n.io/",
              note: "يجمع مخرجات الفرصة الفائزة من CRM والمستندات المعتمدة، وينشئ مسودة Handover Package لفريق التنفيذ تشمل المتطلبات والقرارات والقيود والمخاطر.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Pre-Sales System",
          description:
            "منظومة وكلاء متخصصين يتعاونون في دورة Pre-Sales. كل وكيل مسؤول عن نطاق واضح، والـ Orchestrator ينسق العمل ويجمع النتائج. يلزم ربط الوكلاء بمصادر معرفة وCRM وأدوات العمل ومنحهم الصلاحيات المناسبة.",
          agents: {
            customerResearchAgent: {
              title: "Customer Research Agent",
              description:
                "مسؤول عن فهم العميل وسياقه التجاري والتقني قبل بدء Discovery.",
              days: [
                {
                  id: "presales-agent-research-1",
                  title: "Company and Industry Research",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات موثقة عن الشركة والصناعة والسوق والعملاء والمنافسين، وينشئ Company Research Brief.",
                },
                {
                  id: "presales-agent-research-2",
                  title: "Technology Landscape Research",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن الأنظمة والتقنيات المعروفة لدى العميل، ويحدد التكاملات المحتملة والمعلومات التي تحتاج إلى تأكيد.",
                },
              ],
            },

            discoveryAgent: {
              title: "Discovery Agent",
              description:
                "مسؤول عن إعداد اجتماعات اكتشاف الاحتياجات وتنظيم مخرجاتها.",
              days: [
                {
                  id: "presales-agent-discovery-1",
                  title: "Discovery Question Generation",
                  url: "https://chatgpt.com/",
                  note: "يجهز أسئلة مخصصة لفهم العمليات الحالية والمشكلات والأهداف والأنظمة والقيود الفنية والنتائج المطلوبة.",
                },
                {
                  id: "presales-agent-discovery-2",
                  title: "Meeting Notes Structuring",
                  url: "https://www.notion.com/product/ai",
                  note: "ينظم ملاحظات الاجتماع إلى احتياجات وقرارات وأسئلة مفتوحة وAction Items، مع تحديد المعلومات التي لم يؤكدها العميل.",
                },
              ],
            },

            requirementsAgent: {
              title: "Requirements Analysis Agent",
              description:
                "مسؤول عن تحويل كلام العميل إلى متطلبات قابلة للتوثيق والتحقق.",
              days: [
                {
                  id: "presales-agent-requirements-1",
                  title: "Requirements Extraction",
                  url: "https://chatgpt.com/",
                  note: "يستخرج Functional وNon-Functional Requirements من المحادثات والوثائق، ويحدد الأولوية والمصدر والحالة.",
                },
                {
                  id: "presales-agent-requirements-2",
                  title: "Requirements Traceability",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يربط المتطلبات بالحل المقترح وطريقة التحقق منها والفرق المسؤولة، وينبه إلى المتطلبات التي لا يوجد لها حل واضح.",
                },
              ],
            },

            solutionArchitectureAgent: {
              title: "Solution Architecture Agent",
              description:
                "يساعد في إعداد التصور الفني للحل وتحليل مكوناته واعتمادياته.",
              days: [
                {
                  id: "presales-agent-architecture-1",
                  title: "Architecture Draft Preparation",
                  url: "https://www.diagrams.net/",
                  note: "يحوّل المتطلبات إلى تصور أولي يوضح المكونات والأنظمة والتكاملات وتدفق البيانات، ويجهزه لمراجعة Solution Architect.",
                },
                {
                  id: "presales-agent-architecture-2",
                  title: "Technical Feasibility Review",
                  url: "https://learn.microsoft.com/en-us/",
                  note: "يراجع الوثائق الفنية لتحديد متطلبات التشغيل والأمان والتكامل والأداء، ويسجل الافتراضات والفجوات التي تحتاج إلى قرار هندسي.",
                },
              ],
            },

            productKnowledgeAgent: {
              title: "Product Knowledge Agent",
              description:
                "مسؤول عن الإجابة عن الأسئلة المتعلقة بقدرات المنتج والخصائص والقيود والتكاملات.",
              days: [
                {
                  id: "presales-agent-product-1",
                  title: "Product Capability Lookup",
                  url: "https://chatgpt.com/",
                  note: "يبحث في Product Documentation وRelease Notes وFAQs لتحديد ما يدعمه المنتج فعليًا، ويقدم مرجعًا لكل إجابة.",
                },
                {
                  id: "presales-agent-product-2",
                  title: "Product Gap Identification",
                  url: "https://chatgpt.com/",
                  note: "يقارن طلبات العميل بقدرات المنتج، ويصنف الفجوات إلى Configuration أو Customization أو Integration أو Unsupported.",
                },
              ],
            },

            demoAgent: {
              title: "Demo Strategy Agent",
              description:
                "مسؤول عن تصميم تجربة العرض التجريبي بما يتناسب مع احتياجات العميل.",
              days: [
                {
                  id: "presales-agent-demo-1",
                  title: "Demo Scenario Design",
                  url: "https://chatgpt.com/",
                  note: "يختار Use Cases مرتبطة بمشكلات العميل، ويحدد ترتيب العرض والخصائص التي ينبغي إثباتها والنتيجة التي يجب توضيحها.",
                },
                {
                  id: "presales-agent-demo-2",
                  title: "Demo Readiness Review",
                  url: "https://n8n.io/",
                  note: "يراجع قائمة تجهيز العرض، مثل الحسابات والبيانات والبيئة والسيناريوهات والروابط، ويرسل تنبيهات عند وجود نواقص.",
                },
              ],
            },

            rfpAgent: {
              title: "RFP and RFI Agent",
              description:
                "مسؤول عن تحليل وثائق المنافسات وتجهيز مسودات الاستجابة الفنية.",
              days: [
                {
                  id: "presales-agent-rfp-1",
                  title: "RFP Requirement Extraction",
                  url: "https://chatgpt.com/",
                  note: "يستخرج بنود RFP ويصنفها حسب المجال، ويحدد البنود المتكررة والمتعارضة والغموض الذي يحتاج إلى استفسار.",
                },
                {
                  id: "presales-agent-rfp-2",
                  title: "Compliance Response Drafting",
                  url: "https://chatgpt.com/",
                  note: "يبحث عن إجابات معتمدة ويجهز مسودة Compliance Matrix، ويترك البنود غير المدعومة للمراجعة بدلًا من اختراع إجابة.",
                },
              ],
            },

            pocAgent: {
              title: "Proof of Concept Agent",
              description:
                "مسؤول عن تنظيم ومتابعة اختبارات إثبات المفهوم وقياس تحقق معايير النجاح.",
              days: [
                {
                  id: "presales-agent-poc-1",
                  title: "PoC Scope and Success Criteria",
                  url: "https://chatgpt.com/",
                  note: "يحول أهداف العميل إلى نطاق اختبار واضح ومعايير نجاح قابلة للقياس، ويحدد البيانات والموارد والاعتماديات.",
                },
                {
                  id: "presales-agent-poc-2",
                  title: "PoC Results Evaluation",
                  url: "https://n8n.io/",
                  note: "يجمع نتائج الاختبارات ويقارنها بمعايير النجاح، ويحدد الاختبارات غير المكتملة والانحرافات والمخاطر.",
                },
              ],
            },

            commercialValueAgent: {
              title: "Commercial Value Agent",
              description:
                "يساعد في ربط الحل الفني بالقيمة التجارية والتكلفة المتوقعة.",
              days: [
                {
                  id: "presales-agent-commercial-1",
                  title: "Business Value Assessment",
                  url: "https://chatgpt.com/",
                  note: "ينظم المنافع المتوقعة من الحل مثل تقليل الوقت والتكلفة وتحسين العمليات، ويفصل بين المنافع المقاسة والافتراضات.",
                },
                {
                  id: "presales-agent-commercial-2",
                  title: "ROI and Cost Scenario Preparation",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يجهز سيناريوهات التكلفة والعائد اعتمادًا على المدخلات المتاحة، ويوضح الافتراضات والحسابات التي تحتاج إلى مراجعة Finance.",
                },
              ],
            },

            knowledgeAgent: {
              title: "Pre-Sales Knowledge Agent",
              description:
                "مسؤول عن تنظيم المعرفة الفنية والإجابات السابقة حتى يستفيد منها الفريق في الفرص الجديدة.",
              days: [
                {
                  id: "presales-agent-knowledge-1",
                  title: "Reusable Solution Knowledge",
                  url: "https://www.notion.com/",
                  note: "ينظم الحلول السابقة وUse Cases وDemo Scripts والأسئلة المتكررة والمراجع الفنية في Knowledge Base قابلة للبحث.",
                },
                {
                  id: "presales-agent-knowledge-2",
                  title: "Technical Answer Retrieval",
                  url: "https://chatgpt.com/",
                  note: "يسترجع الإجابات الفنية المعتمدة من قاعدة المعرفة، ويعرض مصدرها وتاريخها، وينبه إلى الإجابات القديمة أو التي تحتاج تحديثًا.",
                },
              ],
            },

            handoverAgent: {
              title: "Sales-to-Delivery Handover Agent",
              description:
                "مسؤول عن تجهيز انتقال الفرصة الفائزة إلى فريق التنفيذ دون فقدان المتطلبات أو القرارات.",
              days: [
                {
                  id: "presales-agent-handover-1",
                  title: "Handover Package Generation",
                  url: "https://n8n.io/",
                  note: "يجمع المستندات والقرارات والمتطلبات والرسومات والقيود والافتراضات المعتمدة، وينشئ مسودة حزمة التسليم.",
                },
                {
                  id: "presales-agent-handover-2",
                  title: "Handover Completeness Check",
                  url: "https://chatgpt.com/",
                  note: "يتحقق من وجود نطاق الحل والمتطلبات والتكاملات والاعتماديات والمخاطر والالتزامات، ويحدد النواقص قبل اجتماع التسليم.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Pre-Sales Orchestrator Agent",
              description:
                "الوكيل المنسق الذي يستقبل طلب العمل، ويوزعه على الوكلاء المتخصصين، ويجمع النتائج في مخرجات موحدة.",
              days: [
                {
                  id: "presales-agent-orchestrator-1",
                  title: "Pre-Sales Workflow Coordination",
                  url: "https://n8n.io/",
                  note: "يستقبل فرصة جديدة، ويحدد الوكلاء المطلوبين حسب المرحلة، مثل Research وDiscovery وRequirements وArchitecture وDemo، ثم يجمع مخرجاتهم.",
                },
                {
                  id: "presales-agent-orchestrator-2",
                  title: "Output Validation and Human Approval",
                  url: "https://n8n.io/",
                  note: "يراجع اكتمال المخرجات ووجود المصادر وتعارض الإجابات، ثم يوقف سير العمل عند القرارات التي تتطلب اعتماد الاستشاري أو Engineering أو Security أو Sales.",
                },
                {
                  id: "presales-agent-orchestrator-3",
                  title: "Opportunity Progress Monitoring",
                  url: "https://n8n.io/",
                  note: "يتابع حالة كل مرحلة والمستندات والمهام المفتوحة والاعتماديات، ويصدر ملخصًا يوضح ما تم وما ينتظر قرارًا وما قد يؤخر الفرصة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Pre-Sales Consultant
     * ----------------------------------------------------- */

    skills: [
      "Pre-Sales Consulting",
      "Sales Engineering",
      "Solution Consulting",
      "Technical Sales Support",
      "Business Requirements Analysis",
      "Customer Needs Discovery",
      "Discovery Call Facilitation",
      "Consultative Selling",
      "Customer Stakeholder Management",
      "Stakeholder Mapping",
      "Business Process Analysis",
      "Functional Requirements Analysis",
      "Technical Requirements Analysis",
      "Non-Functional Requirements Analysis",
      "Requirements Documentation",
      "Requirements Prioritization",
      "Solution Fit Assessment",
      "Technical Feasibility Assessment",
      "Solution Design",
      "Solution Architecture Fundamentals",
      "Technical Solution Mapping",
      "Solution Proposal Development",
      "Technical Proposal Writing",
      "Product Demonstration",
      "Live Demo Presentation",
      "Demo Scenario Design",
      "Proof of Concept (PoC) Planning",
      "Proof of Concept (PoC) Execution",
      "PoC Success Criteria Definition",
      "RFP Response Management",
      "RFI Response Management",
      "Technical Compliance Matrix",
      "Technical Documentation",
      "API Fundamentals",
      "REST API Concepts",
      "API Integration Assessment",
      "JSON and HTTP Fundamentals",
      "Authentication and Authorization Concepts",
      "Database Fundamentals",
      "SQL Fundamentals",
      "Cloud Computing Fundamentals",
      "AWS Fundamentals",
      "Microsoft Azure Fundamentals",
      "Google Cloud Fundamentals",
      "Networking Fundamentals",
      "Software Architecture Fundamentals",
      "System Integration Concepts",
      "Data Flow Analysis",
      "Cybersecurity Fundamentals",
      "Identity and Access Management Concepts",
      "Data Privacy and Compliance Awareness",
      "Scalability and Performance Assessment",
      "Deployment Model Assessment",
      "Technical Risk Identification",
      "Technical Dependency Assessment",
      "Implementation Scope Definition",
      "Implementation Handover",
      "Business Case Development",
      "ROI Analysis",
      "TCO Analysis",
      "Value Proposition Development",
      "Competitive Solution Analysis",
      "Technical Objection Handling",
      "Product Gap Analysis",
      "Technical Presentation",
      "Executive Presentation",
      "Technical Workshop Facilitation",
      "Customer Communication",
      "Active Listening",
      "Questioning and Interviewing",
      "Complex Problem Solving",
      "Critical Thinking",
      "Analytical Thinking",
      "Technical Storytelling",
      "Cross-Functional Collaboration",
      "Sales and Engineering Alignment",
      "Product and Engineering Collaboration",
      "Delivery Team Coordination",
      "CRM Management",
      "Salesforce Sales Cloud",
      "HubSpot CRM",
      "Microsoft Dynamics 365 Sales",
      "LinkedIn Sales Navigator",
      "PowerPoint",
      "Google Slides",
      "Microsoft Visio",
      "Lucidchart",
      "Draw.io",
      "Miro",
      "Figma",
      "Postman",
      "Swagger Editor",
      "GitHub",
      "Visual Studio Code",
      "AWS Management Console",
      "Microsoft Azure Portal",
      "Google Cloud Console",
      "Docker Fundamentals",
      "Loom",
      "Zoom",
      "Microsoft Teams",
      "Confluence",
      "Notion",
      "Loopio",
      "Responsive RFP Software",
      "PandaDoc",
      "DocuSign",
      "Gong",
      "Microsoft Excel",
      "Power BI",
      "Technical Documentation Management",
      "Demo Environment Management",
      "Time Management",
      "Presentation Skills",
      "Negotiation Support",
      "Attention to Detail",
      "Adaptability",
      "Commercial Awareness",
      "Customer-Centric Thinking",
      "Ethical and Accurate Technical Communication",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Pre-Sales Consultant باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / استشارات ما قبل البيع",
      level: "المستوى المهني",
      title: "Pre-Sales Consultant",
      arabicTitle: "استشاري ما قبل البيع",
      intro:
        "استشاري ما قبل البيع هو حلقة الوصل بين احتياجات العميل والحلول التقنية التي تقدمها الشركة. يفهم التحديات، ويحلل المتطلبات، ويقيّم ملاءمة المنتج، ويصمم الحل المقترح، ويقود العروض الفنية والتجارب العملية قبل إتمام الصفقة.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الدور",
      roleSummary: "ماذا يفعل استشاري ما قبل البيع؟",
      roleSummaryText:
        "يعمل مع فريق المبيعات والعملاء لفهم المشكلات والاحتياجات، وتحويلها إلى حلول قابلة للتطبيق. يشارك في Discovery Meetings، وتحليل المتطلبات، وتصميم الحلول، وإعداد Technical Proposals، وتقديم Product Demos، وتنفيذ Proof of Concept عند الحاجة، والإجابة عن RFP وRFI، ثم تسليم المتطلبات والقرارات الفنية إلى فرق التنفيذ.",
      focus: "مجالات التركيز الأساسية",
      focusItems: [
        "اكتشاف احتياجات العميل وتحليل متطلباته التجارية والتقنية.",
        "تقييم مدى توافق المنتج أو الحل مع بيئة العميل الحالية.",
        "تصميم الحلول وتوضيح المعمارية والتكاملات والاعتماديات.",
        "إعداد العروض الفنية والتجارب العملية والرد على RFP وRFI.",
        "التعامل مع الاعتراضات التقنية وتوضيح قدرات المنتج وحدوده.",
        "التنسيق مع المبيعات والهندسة والمنتج والتنفيذ لضمان واقعية الحل.",
      ],
      organize: "فهم حدود المسؤولية",
      organizeText:
        "استشاري ما قبل البيع يركز على فهم احتياجات العميل وتصميم الحل وإثبات ملاءمته قبل إتمام الصفقة. Sales Executive يقود الجانب التجاري ودورة البيع وإغلاق الصفقة. Solution Architect قد يتولى تصميمًا تقنيًا أعمق وأوسع، سواء قبل البيع أو أثناء التنفيذ. أما Implementation Consultant فيركز على إعداد الحل وتطبيقه بعد البيع. قد تتداخل هذه المسؤوليات حسب حجم الشركة وطبيعة المنتج، كما أن الدور لا يتطلب البرمجة دائمًا؛ فالعمق التقني يتحدد وفق المجال مثل SaaS أو Cloud أو ERP أو Cybersecurity أو Networking.",
      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "قنوات ومجتمعات تساعدك على فهم استشارات ما قبل البيع، وتصميم الحلول، والعروض الفنية، والتعامل مع العملاء.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل استشاري ما قبل البيع",
      dayIntro:
        "تعرّف على المهام اليومية حسب المستوى المهني، من دعم الاجتماعات والعروض الفنية إلى قيادة الحلول الاستراتيجية والفرص المعقدة.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام يومية مضافة لمستوى Junior.",
      noDaysSenior: "لا توجد مهام يومية مضافة لمستوى Senior.",
      dayNumber: "اليوم",
      profileNote:
        "هذا التخصص يجمع بين الفهم التجاري والمعرفة التقنية ومهارات التواصل. يختلف مستوى العمق الفني حسب الصناعة والمنتج، ولا يُشترط أن يكون كل استشاري ما قبل البيع مطور برمجيات.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك وبيانات التخصص من خلال المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Pre-Sales Consulting",
      level: "Professional Level",
      title: "Pre-Sales Consultant",
      arabicTitle: "Pre-Sales Consultant",
      intro:
        "A Pre-Sales Consultant bridges customer needs and the technical solutions offered by a company. The role involves understanding business challenges, analyzing requirements, assessing product fit, designing proposed solutions, and leading technical presentations and evaluations before a deal is closed.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "What Does a Pre-Sales Consultant Do?",
      roleSummaryText:
        "Works with sales teams and customers to understand business problems and technical needs, then translates them into viable solutions. Responsibilities include discovery meetings, requirements analysis, solution design, technical proposals, product demonstrations, Proof of Concept activities when needed, RFP and RFI responses, and handing over technical requirements and decisions to implementation teams.",
      focus: "Core Areas of Focus",
      focusItems: [
        "Discovering customer needs and analyzing business and technical requirements.",
        "Assessing product and solution fit within the customer's existing environment.",
        "Designing solutions and explaining architecture, integrations, and dependencies.",
        "Preparing technical proposals, demonstrations, PoCs, and RFP/RFI responses.",
        "Handling technical objections and communicating product capabilities and limitations.",
        "Coordinating with sales, engineering, product, and delivery teams to ensure solution feasibility.",
      ],
      organize: "Understanding Role Boundaries",
      organizeText:
        "A Pre-Sales Consultant focuses on understanding customer needs, designing solutions, and validating solution fit before a deal is closed. A Sales Executive leads the commercial sales process and deal closure. A Solution Architect may own deeper and broader technical architecture before or during implementation. An Implementation Consultant focuses on configuring and delivering the solution after the sale. Responsibilities may overlap depending on company size and product type. The role does not always require coding; technical depth depends on the industry, such as SaaS, Cloud, ERP, Cybersecurity, or Networking.",
      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Explore channels and communities covering pre-sales consulting, solution design, technical demonstrations, and customer engagement.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Role",
      dayIntro:
        "Explore daily responsibilities at different professional levels, from supporting customer meetings and technical demos to leading strategic solutions and complex opportunities.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the Junior level.",
      noDaysSenior: "No daily tasks have been added for the Senior level.",
      dayNumber: "Day",
      profileNote:
        "This role combines commercial awareness, technical knowledge, and communication skills. Technical depth varies by industry and product, and not every Pre-Sales Consultant is expected to be a software developer.",
      tabList: "Role Sections",
      savingNote:
        "Your progress and role data are managed through the central engine.",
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
      "[Pre-Sales Consultant] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-pre-sales-consultant",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Pre-Sales Consultant] Failed to register profile.");
    return;
  }

  console.info("[Pre-Sales Consultant] Profile registered successfully.");
})();
