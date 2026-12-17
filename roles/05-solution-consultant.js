(() => {
  "use strict";

  /* =========================================================
   * 1. Solution Consultant DATA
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
          title: "PreSales Collective",
          url: "https://www.youtube.com/@PreSalesCollective",
          note: "محتوى متخصص في Solution Consulting وPre-Sales، يشمل اكتشاف احتياجات العملاء، تصميم الحلول، إدارة الاجتماعات، وتقديم العروض.",
        },
        {
          id: "youtube-2",
          title: "Great Demo!",
          url: "https://www.youtube.com/@GreatDemo",
          note: "تعلّم بناء عروض توضيحية تركز على مشكلة العميل والقيمة التي سيحصل عليها بدلًا من استعراض خصائص المنتج فقط.",
        },
        {
          id: "youtube-3",
          title: "HubSpot",
          url: "https://www.youtube.com/@HubSpot",
          note: "شرح Consultative Selling وCustomer Discovery وCRM وإدارة رحلة العميل.",
        },
        {
          id: "youtube-4",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "التعرف على Solution Consulting في بيئات Enterprise، وربط احتياجات الأعمال بحلول CRM والتقنيات المؤسسية.",
        },
        {
          id: "youtube-5",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "تطوير مهارات الاستشارات التجارية، فهم احتياجات العملاء، تقديم القيمة، وإدارة المحادثات مع أصحاب القرار.",
        },
        {
          id: "youtube-6",
          title: "Microsoft Mechanics",
          url: "https://www.youtube.com/@MicrosoftMechanics",
          note: "فهم المنتجات والحلول التقنية وطرق شرحها وعرض سيناريوهات استخدامها للعملاء.",
        },
        {
          id: "youtube-7",
          title: "AWS Events",
          url: "https://www.youtube.com/@AWSEventsChannel",
          note: "مشاهدة عروض الحلول السحابية ودراسات الحالة وورش العمل التقنية لفهم طريقة تقديم الحلول المعقدة.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot",
          note: "متابعة محتوى المبيعات الاستشارية وإدارة علاقات العملاء واستراتيجيات النمو.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce",
          note: "متابعة تطبيقات الحلول المؤسسية وتجارب العملاء واستخدامات أنظمة CRM.",
        },
        {
          id: "facebook-3",
          title: "PreSales Collective",
          url: "https://www.facebook.com/PreSalesCollective",
          note: "متابعة محتوى مجتمع متخصصي Pre-Sales وSolution Consulting.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "محتوى عن التواصل مع العملاء والمبيعات وإدارة الأعمال.",
        },
        {
          id: "instagram-2",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "متابعة حلول الأعمال والتقنيات المؤسسية وقصص العملاء.",
        },
        {
          id: "instagram-3",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "تطوير مهارات عرض القيمة والتواصل الاستشاري والتفاوض.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "محتوى قصير عن المبيعات والتواصل وفهم احتياجات العملاء.",
        },
        {
          id: "tiktok-2",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "مفاهيم مبسطة عن حلول الأعمال والتقنيات وإدارة العملاء.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "PreSales Collective",
          url: "https://www.presalescollective.com/",
          note: "مجتمع متخصص يضم Solution Consultants وSales Engineers وSolution Architects، ويوفر فعاليات وموارد تعليمية وفرصًا للتواصل المهني.",
        },
        {
          id: "community-2",
          title: "PreSales Academy",
          url: "https://www.presalesacademy.com/",
          note: "مسارات لتطوير مهارات العمل في Pre-Sales، مثل Discovery وStorytelling وSolution Demonstrations.",
        },
        {
          id: "community-3",
          title: "PreSales Collective Slack",
          url: "https://www.presalescollective.com/slack",
          note: "التواصل مع متخصصين ومناقشة تحديات العملاء والعروض التوضيحية وتصميم الحلول.",
        },
        {
          id: "community-4",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع مهني لمتخصصي الإيرادات والمبيعات والتسويق وتطوير الأعمال.",
        },
        {
          id: "community-5",
          title: "Salesforce Trailblazer Community",
          url: "https://trailhead.salesforce.com/community",
          note: "مجتمع للتعلم وتبادل الخبرات حول Salesforce وتصميم حلول CRM وتطبيقاتها.",
        },
        {
          id: "community-6",
          title: "AWS Community",
          url: "https://aws.amazon.com/developer/community/",
          note: "مجتمع تقني للتعلم ومناقشة الحلول السحابية والهندسة المعمارية وتطبيقات AWS.",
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
        title: "ITSA – Solution Consultant Certification",
        url: "https://www.itsa-global.org/solution-consultant-certification",
        note: "مسار متخصص لتطوير مهارات Solution Consultant، ويغطي Customer Discovery وSolution Positioning وValue Communication وStakeholder Engagement وEnterprise Selling.",
      },
      {
        id: "knowledge-2",
        title: "PreSales Collective Academy",
        url: "https://www.presalescollective.com/academy",
        note: "تعلم مهارات Pre-Sales وSolution Consulting من خلال موضوعات مثل اكتشاف احتياجات العميل وبناء العلاقات وتقديم الحلول.",
      },
      {
        id: "knowledge-3",
        title: "Great Demo!",
        url: "https://greatdemo.com/",
        note: "منهجية لتصميم عروض توضيحية تركز على احتياجات العميل والنتائج التي يريد تحقيقها، بدلًا من تقديم جولة عشوائية في خصائص المنتج.",
      },
      {
        id: "knowledge-4",
        title: "HubSpot Academy",
        url: "https://academy.hubspot.com/",
        note: "تعلم Inbound Sales وConsultative Selling وإدارة علاقات العملاء وتأهيل الفرص وفهم رحلة الشراء.",
      },
      {
        id: "knowledge-5",
        title: "Salesforce Trailhead",
        url: "https://trailhead.salesforce.com/",
        note: "مسارات عملية لفهم CRM وSales Cloud وBusiness Processes وكيفية ربط احتياجات المؤسسات بالحلول التقنية.",
      },
      {
        id: "knowledge-6",
        title: "Microsoft Learn",
        url: "https://learn.microsoft.com/",
        note: "مصدر رسمي لفهم حلول Microsoft وAzure وDynamics 365 وPower Platform، والاستعداد لمناقشة الخيارات التقنية مع العملاء.",
      },
      {
        id: "knowledge-7",
        title: "AWS Skill Builder",
        url: "https://skillbuilder.aws/",
        note: "تعلم أساسيات الحوسبة السحابية وخدمات AWS وتصميم الحلول وتقييم متطلبات العملاء التقنية.",
      },
      {
        id: "knowledge-8",
        title: "Google Cloud Skills Boost",
        url: "https://www.cloudskillsboost.google/",
        note: "تدريب عملي على خدمات Google Cloud والبنية السحابية وحالات الاستخدام وتقييم الحلول.",
      },
      {
        id: "knowledge-9",
        title: "Wilson Learning – From Solution Selling to Business Consulting",
        url: "https://global.wilsonlearning.com/resources/solution-to-consulting/",
        note: "فهم الانتقال من بيع الحلول إلى الاستشارات التجارية، وتحليل عمليات العميل وربط الحلول بمؤشرات الأداء والعائد.",
      },
      {
        id: "knowledge-10",
        title: "Harvard Business Review",
        url: "https://hbr.org/",
        note: "تطوير التفكير الاستراتيجي وفهم نماذج الأعمال واتخاذ القرار وإدارة أصحاب المصلحة والتواصل مع القيادات.",
      },
      {
        id: "knowledge-11",
        title: "Strategyzer",
        url: "https://www.strategyzer.com/",
        note: "تعلم Business Model Canvas وValue Proposition Design وتحليل نموذج العمل وربط الحلول بالقيمة التجارية.",
      },
      {
        id: "knowledge-12",
        title: "RAIN Group",
        url: "https://www.rainsalestraining.com/",
        note: "تعلم Consultative Selling وValue-Based Selling وإدارة المحادثات البيعية وفهم دوافع الشراء.",
      },
      {
        id: "knowledge-13",
        title: "Gong Resources",
        url: "https://www.gong.io/resources/",
        note: "تحليل محادثات البيع والاجتماعات واكتشاف احتياجات العملاء وتحسين جودة الأسئلة والعروض والمتابعة.",
      },
      {
        id: "knowledge-14",
        title: "PreSales Collective – Solution Consultant Role",
        url: "https://www.presalescollective.com/content/a-clear-identity-for-solution-consultants",
        note: "فهم مسؤوليات Solution Consultant داخل المؤسسة وكيفية التعاون مع فرق المبيعات والمنتج والتكنولوجيا وقياس أثر الدور.",
      },
      {
        id: "knowledge-15",
        title: "AWS Well-Architected Framework",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
        note: "فهم مبادئ تصميم الحلول السحابية وتقييم الأمان والاعتمادية والأداء والتكلفة والاستدامة.",
      },
      {
        id: "knowledge-16",
        title: "Microsoft Cloud Adoption Framework",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "فهم كيفية تقييم جاهزية المؤسسة لتبني الحلول السحابية والتخطيط والتنفيذ والحوكمة وإدارة المخاطر.",
      },
      {
        id: "knowledge-17",
        title: "Postman Learning Center",
        url: "https://learning.postman.com/",
        note: "تعلم أساسيات APIs واختبار التكاملات وفهم كيفية تواصل الأنظمة مع بعضها عند تقديم حلول تقنية للعملاء.",
      },
      {
        id: "knowledge-18",
        title: "Swagger Documentation",
        url: "https://swagger.io/docs/",
        note: "فهم توثيق واجهات API وقراءة المواصفات الفنية وشرح متطلبات التكامل بين الأنظمة.",
      },
      {
        id: "knowledge-19",
        title: "PreSales Resources – Solutions Engineering Field Guide",
        url: "https://nazeersaeed.com/se-resources.html",
        note: "دليل يجمع مجتمعات ودورات وكتبًا وبودكاست وأدوات مرتبطة بالاستشارات البيعية والهندسة قبل البيع.",
      },
      {
        id: "knowledge-20",
        title: "The Challenger Sale",
        url: "https://challengerinc.com/",
        note: "التعرف على منهجية تقديم رؤى جديدة للعميل وإعادة صياغة المشكلة وربط الحل بالتحديات التجارية.",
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
          title: "Business Requirements Analysis",
          year: null,
          url: "",
          note: "جمع وتحليل احتياجات العميل وأهدافه التجارية والتشغيلية، وتحويل الطلبات العامة إلى متطلبات واضحة يمكن تقييمها وتصميم حل مناسب لها.",
        },
        {
          id: "before-2",
          title: "Stakeholder Analysis",
          year: null,
          url: "",
          note: "تحديد أصحاب المصلحة المشاركين في قرار الشراء والاستخدام، وفهم مسؤولياتهم واهتماماتهم ومعايير النجاح الخاصة بكل طرف.",
        },
        {
          id: "before-3",
          title: "Discovery Workshops",
          year: null,
          url: "",
          note: "إدارة جلسات اكتشاف مع العميل لطرح الأسئلة وفهم المشكلات الحالية والأهداف والقيود وتوقعات الحل، وتوثيق النتائج والقرارات.",
        },
        {
          id: "before-4",
          title: "Business Process Analysis",
          year: null,
          url: "",
          note: "تحليل طريقة تنفيذ العمليات داخل الشركة، وتحديد خطوات العمل الحالية ونقاط التعطيل والتكرار والفرص التي يمكن تحسينها باستخدام الحل المقترح.",
        },
        {
          id: "before-5",
          title: "As-Is / To-Be Process Mapping",
          year: null,
          url: "",
          note: "توثيق الوضع الحالي للعمليات (As-Is)، ثم تصميم الوضع المستهدف بعد تطبيق الحل (To-Be)، وتوضيح التغييرات المطلوبة والفوائد المتوقعة.",
        },
        {
          id: "before-6",
          title: "Customer Journey Mapping",
          year: null,
          url: "",
          note: "رسم رحلة العميل عبر نقاط التواصل والخطوات المختلفة، وتحديد احتياجاته والمشكلات التي يواجهها والفرص المتاحة لتحسين التجربة.",
        },
        {
          id: "before-7",
          title: "Gap Analysis",
          year: null,
          url: "",
          note: "مقارنة الوضع الحالي بمتطلبات العميل والنتائج المستهدفة، وتحديد الفجوات الوظيفية والتقنية والتشغيلية التي يجب معالجتها.",
        },
        {
          id: "before-8",
          title: "Solution Design",
          year: null,
          url: "",
          note: "تصميم الحل المقترح وربط احتياجات العميل بالخصائص والخدمات والتكاملات المطلوبة، مع توضيح نطاق الحل والافتراضات والقيود.",
        },
        {
          id: "before-9",
          title: "Solution Mapping",
          year: null,
          url: "",
          note: "ربط كل متطلب أو مشكلة لدى العميل بجزء محدد من الحل، وتوضيح كيف تعالج كل خاصية أو خدمة الاحتياج المطلوب.",
        },
        {
          id: "before-10",
          title: "Functional Requirements Documentation",
          year: null,
          url: "",
          note: "توثيق الوظائف التي يجب أن يوفرها الحل، مثل المستخدمين والصلاحيات وسير العمل والتقارير والتكاملات وسيناريوهات الاستخدام.",
        },
        {
          id: "before-11",
          title: "Non-Functional Requirements Analysis",
          year: null,
          url: "",
          note: "تحديد متطلبات الأداء والأمان والتوافر وقابلية التوسع والامتثال وسهولة الاستخدام، إلى جانب المتطلبات الوظيفية.",
        },
        {
          id: "before-12",
          title: "Technical & Business Feasibility",
          year: null,
          url: "",
          note: "تقييم إمكانية تنفيذ الحل من الناحية التقنية والتشغيلية والتجارية، ومراجعة الموارد والأنظمة الحالية والقيود والاعتماديات.",
        },
        {
          id: "before-13",
          title: "Integration & Data Flow Analysis",
          year: null,
          url: "",
          note: "تحليل الأنظمة التي يجب أن يتكامل معها الحل، وتحديد مصادر البيانات والجهات المستقبلة وآليات تبادل المعلومات والاعتماديات.",
        },
        {
          id: "before-14",
          title: "Solution Architecture Mapping",
          year: null,
          url: "",
          note: "توضيح مكونات الحل والعلاقة بين الأنظمة والخدمات وقواعد البيانات وواجهات التكامل، بما يتناسب مع مستوى التعقيد واحتياجات العميل.",
        },
        {
          id: "before-15",
          title: "Product Fit & Gap Assessment",
          year: null,
          url: "",
          note: "تقييم مدى توافق المنتج أو المنصة مع متطلبات العميل، وتحديد ما يمكن تغطيته بالإعدادات القياسية وما يحتاج إلى تخصيص أو تطوير إضافي.",
        },
        {
          id: "before-16",
          title: "Proof of Concept (PoC)",
          year: null,
          url: "",
          note: "إعداد تجربة محدودة لإثبات إمكانية تنفيذ جزء أساسي من الحل والتحقق من المتطلبات التقنية والوظيفية قبل الالتزام بالتنفيذ الكامل.",
        },
        {
          id: "before-17",
          title: "Solution Demonstration",
          year: null,
          url: "",
          note: "تقديم عرض عملي مخصص لاحتياجات العميل، باستخدام سيناريوهات واقعية توضح كيف يعالج الحل مشكلاته بدل الاكتفاء بشرح الخصائص العامة.",
        },
        {
          id: "before-18",
          title: "Value Proposition Development",
          year: null,
          url: "",
          note: "صياغة القيمة التي سيحصل عليها العميل من الحل، وربط الإمكانيات التقنية بنتائج تجارية أو تشغيلية واضحة مثل تقليل التكلفة أو الوقت أو الأخطاء.",
        },
        {
          id: "before-19",
          title: "ROI Analysis",
          year: null,
          url: "",
          note: "تقدير العائد على الاستثمار من تطبيق الحل بمقارنة المنافع المالية المتوقعة بالتكاليف المرتبطة به خلال فترة زمنية محددة.",
        },
        {
          id: "before-20",
          title: "Total Cost of Ownership (TCO)",
          year: null,
          url: "",
          note: "تقدير التكلفة الكلية لامتلاك الحل، بما يشمل التراخيص والتنفيذ والتكامل والتدريب والصيانة والتشغيل والتحديثات.",
        },
        {
          id: "before-21",
          title: "RFP / RFI Response Management",
          year: null,
          url: "",
          note: "تحليل طلبات المعلومات والعروض من العملاء، وتنسيق الإجابات الفنية والتجارية مع فرق المنتج والهندسة والأمن والقانونية.",
        },
        {
          id: "before-22",
          title: "Technical & Commercial Proposal Writing",
          year: null,
          url: "",
          note: "إعداد مقترحات توضح فهم المشكلة والحل المقترح ونطاق العمل والمخرجات والجدول الزمني والتكاليف والافتراضات والاستثناءات.",
        },
        {
          id: "before-23",
          title: "Change Impact Assessment",
          year: null,
          url: "",
          note: "تقييم تأثير التغييرات المطلوبة على نطاق الحل والتكلفة والجدول الزمني والتكاملات والموارد، وتوضيح ما إذا كانت تحتاج إلى موافقة إضافية.",
        },
        {
          id: "before-24",
          title: "Implementation Roadmap",
          year: null,
          url: "",
          note: "وضع تصور لمراحل تطبيق الحل، بدءًا من التحضير والتحليل والتكوين والتكامل والاختبار وحتى الإطلاق والتسليم.",
        },
        {
          id: "before-25",
          title: "Risk & Dependency Assessment",
          year: null,
          url: "",
          note: "تحديد المخاطر والاعتماديات التي قد تؤثر على نجاح الحل، مثل جودة البيانات والأنظمة القديمة ومتطلبات الأمان وتعاون الأطراف المعنية.",
        },
        {
          id: "before-26",
          title: "Customer Success Criteria",
          year: null,
          url: "",
          note: "تحديد معايير نجاح قابلة للقياس يتفق عليها العميل والفريق، مثل تقليل زمن العملية أو تحسين الدقة أو زيادة الإنتاجية أو رفع معدل الاستخدام.",
        },
        {
          id: "before-27",
          title: "Sales-to-Delivery Handover",
          year: null,
          url: "",
          note: "تسليم متطلبات العميل والاتفاقات ونطاق الحل والافتراضات والمخاطر إلى فريق التنفيذ، لضمان عدم فقدان المعلومات بعد إغلاق الصفقة.",
        },
        {
          id: "before-28",
          title: "Requirements Traceability",
          year: null,
          url: "",
          note: "ربط كل متطلب من متطلبات العميل بالحل المقترح وطريقة اختباره أو التحقق منه، لضمان عدم إغفال أي احتياج أساسي.",
        },
        {
          id: "before-29",
          title: "Solution Adoption & Value Realization",
          year: null,
          url: "",
          note: "متابعة مدى استخدام العميل للحل بعد التطبيق، والتحقق من تحقق النتائج التجارية والتشغيلية المتفق عليها بالتعاون مع فرق التنفيذ وCustomer Success.",
        },
        {
          id: "before-30",
          title: "Customer Satisfaction",
          year: null,
          url: "",
          note: "قياس رضا العميل عن جودة الحل وملاءمته وتجربة التعامل، والاستفادة من الملاحظات لتحديد فرص التحسين.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل المتطلبات والتكاليف والمقارنات وتقديرات ROI وTCO وتنظيم بيانات العملاء باستخدام المعادلات والجداول المحورية.",
        },
        {
          id: "tool-2",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد العروض الاستشارية والتقنية والتجارية وشرح الحلول وخطط التنفيذ والقيمة المتوقعة.",
        },
        {
          id: "tool-3",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "إعداد مخططات البنية التقنية والعمليات وتدفقات العمل والاتصالات بين الأنظمة.",
        },
        {
          id: "tool-4",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة بيانات العملاء والفرص البيعية ومتابعة مراحل التقييم والاجتماعات والتعاون مع فريق المبيعات.",
        },
        {
          id: "tool-5",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إدارة التوقيعات الإلكترونية والمستندات والاتفاقيات خلال دورة البيع.",
        },
        {
          id: "tool-6",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق متطلبات العميل وقرارات التصميم والملاحظات الفنية وخطط الحل وقاعدة المعرفة الخاصة بالفريق.",
        },
        {
          id: "tool-7",
          title: "AWS Management Console",
          year: 2006,
          url: "https://console.aws.amazon.com/",
          note: "استكشاف خدمات AWS وشرح مكونات الحلول السحابية والتحقق من سيناريوهات الاستخدام.",
        },
        {
          id: "tool-8",
          title: "Google Slides",
          year: 2007,
          url: "https://workspace.google.com/products/slides/",
          note: "إنشاء العروض التقديمية ومشاركتها والتعاون مع فريق المبيعات والهندسة.",
        },
        {
          id: "tool-9",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "مراجعة المستودعات والأمثلة التقنية ومشاركة ملفات التوثيق والأدلة مع فرق الهندسة.",
        },
        {
          id: "tool-10",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "رسم مخططات العمليات وتدفقات البيانات والأنظمة وتصور الحلول والتكاملات.",
        },
        {
          id: "tool-11",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "إدارة ورش العمل ورسم Customer Journey وBusiness Processes وSolution Mapping بصورة تعاونية.",
        },
        {
          id: "tool-12",
          title: "Draw.io",
          year: 2011,
          url: "https://www.drawio.com/",
          note: "إنشاء Architecture Diagrams وProcess Flows وIntegration Diagrams دون الحاجة إلى أدوات معقدة.",
        },
        {
          id: "tool-13",
          title: "PandaDoc",
          year: 2011,
          url: "https://www.pandadoc.com/",
          note: "إعداد ومشاركة المقترحات والعروض التجارية والمستندات ومتابعة الموافقات.",
        },
        {
          id: "tool-14",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "إدارة اجتماعات اكتشاف المتطلبات والعروض التوضيحية وورش العمل مع العملاء.",
        },
        {
          id: "tool-15",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار APIs والتحقق من الاستجابات وشرح سيناريوهات التكامل بين الأنظمة.",
        },
        {
          id: "tool-16",
          title: "Google Cloud Console",
          year: 2012,
          url: "https://console.cloud.google.com/",
          note: "استكشاف خدمات Google Cloud ومكونات الحلول والبنية السحابية.",
        },
        {
          id: "tool-17",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "فهم وتشغيل بيئات تطبيقية معزولة عند اختبار الحلول أو تجهيز عروض تقنية عملية.",
        },
        {
          id: "tool-18",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنسيق مواعيد Discovery Calls والعروض التوضيحية وورش العمل مع العملاء.",
        },
        {
          id: "tool-19",
          title: "HubSpot CRM",
          year: 2014,
          url: "https://www.hubspot.com/products/crm",
          note: "تنظيم بيانات العملاء والأنشطة والاجتماعات والفرص ومتابعة التواصل خلال رحلة البيع.",
        },
        {
          id: "tool-20",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الشركات والعملاء وأصحاب القرار وفهم الحسابات المستهدفة قبل اجتماعات الاكتشاف.",
        },
        {
          id: "tool-21",
          title: "Loopio",
          year: 2014,
          url: "https://loopio.com/",
          note: "إدارة الردود على RFP وRFI والاستبيانات الفنية ومكتبة الإجابات المعتمدة.",
        },
        {
          id: "tool-22",
          title: "Responsive",
          year: 2015,
          url: "https://www.responsive.io/",
          note: "إدارة عمليات الرد على طلبات العروض والمعلومات والاستبيانات الأمنية والتجارية.",
        },
        {
          id: "tool-23",
          title: "Swagger Editor",
          year: 2015,
          url: "https://editor.swagger.io/",
          note: "قراءة وتحرير مواصفات OpenAPI وفهم نقاط الاتصال والطلبات والاستجابات الخاصة بالواجهات البرمجية.",
        },
        {
          id: "tool-24",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "استكشاف ملفات الإعدادات وأمثلة التكامل والسكريبتات عند الحاجة إلى فهم تقني أعمق.",
        },
        {
          id: "tool-25",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "تحليل البيانات وإنشاء لوحات معلومات تساعد على عرض الأداء والقيمة التجارية ومؤشرات الحل.",
        },
        {
          id: "tool-26",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم نماذج أولية وواجهات توضيحية وCustomer Journey وشرح تصور الحل للعميل.",
        },
        {
          id: "tool-27",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة الحسابات والفرص والأنشطة التجارية داخل بيئات المؤسسات. سنة 2016 تخص ظهور علامة Dynamics 365، بينما تعود جذور Dynamics CRM إلى فترة أقدم.",
        },
        {
          id: "tool-28",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم ملاحظات الاجتماعات وقواعد المعرفة وقوالب Discovery وSolution Documentation.",
        },
        {
          id: "tool-29",
          title: "Loom",
          year: 2016,
          url: "https://www.loom.com/",
          note: "تسجيل شروحات مرئية للعروض التوضيحية والرد على الاستفسارات ومشاركة خطوات استخدام الحل.",
        },
        {
          id: "tool-30",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "التواصل مع العملاء والفرق الداخلية وإدارة الاجتماعات ومشاركة المستندات.",
        },
        {
          id: "tool-31",
          title: "Supademo",
          year: 2022,
          url: "https://supademo.com/",
          note: "إنشاء عروض تفاعلية مسجلة توضح خطوات استخدام المنتج وسيناريوهات الحل للعملاء.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل مكالمات واجتماعات العملاء باستخدام الذكاء الاصطناعي لاستخراج الأسئلة والاعتراضات والاحتياجات، وتحديد النقاط التي تحتاج إلى توضيح أو متابعة في الحل المقترح.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل ملاحظات Discovery والاجتماعات، وتنظيم متطلبات العميل، وإعداد مسودات Solution Proposals وRFP Responses ومقارنات الحلول. يجب مراجعة المخرجات الفنية والتجارية قبل مشاركتها.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات المتطلبات وملفات RFP الطويلة، واستخراج المتطلبات والقيود والاعتماديات، ومراجعة المقترحات وتلخيص المعلومات الفنية والتجارية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات وتلخيص المستندات وتجهيز عروض الحلول ومقارنة الخيارات، خصوصًا عند العمل مع مستندات Google Workspace.",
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
        title: "Analyze a Customer Business Problem",
        note: "اختر شركة افتراضية تواجه مشكلة في عملياتها، واجمع معلومات عن طبيعة العمل والتحديات الحالية والنتائج التي تريد تحقيقها. اكتب Problem Statement يوضح المشكلة وتأثيرها التجاري قبل التفكير في الحل.",
      },
      {
        id: "practice-2",
        title: "Build an Ideal Customer Profile",
        note: "حدد نوع الشركات التي يناسبها الحل الذي تقدمه، من حيث القطاع والحجم والتقنيات المستخدمة والتحديات التشغيلية والميزانية والقدرة على اتخاذ القرار.",
      },
      {
        id: "practice-3",
        title: "Prepare a Customer Discovery Questionnaire",
        note: "أنشئ قائمة أسئلة لاجتماع Discovery تشمل العمليات الحالية، والمشكلات، والأهداف، والأنظمة المستخدمة، والقيود التقنية، والميزانية، وأصحاب القرار، ومعايير نجاح المشروع.",
      },
      {
        id: "practice-4",
        title: "Conduct a Mock Discovery Meeting",
        note: "نفّذ اجتماعًا تجريبيًا مع شخص يؤدي دور العميل. تدرب على طرح الأسئلة المفتوحة، والاستماع، واكتشاف الاحتياجات الحقيقية، وعدم القفز إلى تقديم الحل قبل فهم المشكلة.",
      },
      {
        id: "practice-5",
        title: "Map Customer Stakeholders",
        note: "حلل حساب عميل افتراضي وحدد المستخدم النهائي، والمدير التشغيلي، والمسؤول التقني، وصاحب الميزانية، وصاحب القرار. وضح احتياجات كل طرف وتأثيره في قرار الشراء.",
      },
      {
        id: "practice-6",
        title: "Document Business Requirements",
        note: "حوّل نتائج اجتماع العميل إلى Business Requirements Document يتضمن الأهداف والعمليات الحالية والمشكلات والمتطلبات الوظيفية وغير الوظيفية ومعايير القبول.",
      },
      {
        id: "practice-7",
        title: "Create an As-Is Process Map",
        note: "ارسم العملية الحالية لدى العميل خطوة بخطوة، وحدد نقاط التأخير والتكرار والأخطاء والتدخل اليدوي، ثم وضح أين يمكن للحل المقترح تحسين العملية.",
      },
      {
        id: "practice-8",
        title: "Create a To-Be Solution Workflow",
        note: "صمم سير العمل المستقبلي بعد تطبيق الحل، وحدد كيف ستتغير خطوات التشغيل ومسؤوليات المستخدمين والأنظمة المتصلة والنتائج المتوقعة.",
      },
      {
        id: "practice-9",
        title: "Translate Business Needs into Solution Requirements",
        note: "خذ احتياجًا مثل تقليل وقت معالجة الطلبات، وحوله إلى متطلبات واضحة يمكن تقييمها وتنفيذها واختبارها، مع تحديد الأولوية ومعيار نجاح كل متطلب.",
      },
      {
        id: "practice-10",
        title: "Evaluate Product-Solution Fit",
        note: "قارن متطلبات العميل بقدرات منتج افتراضي. صنّف كل متطلب إلى Supported أو Configurable أو Requires Integration أو Custom Development أو Not Supported، ولا تعد العميل بقدرة غير مؤكدة.",
      },
      {
        id: "practice-11",
        title: "Prepare a Solution Options Matrix",
        note: "اقترح ثلاثة بدائل لحل مشكلة العميل، وقارن بينها من حيث التغطية الوظيفية والتكلفة والتعقيد ووقت التنفيذ والمخاطر وقابلية التوسع.",
      },
      {
        id: "practice-12",
        title: "Design a High-Level Solution Architecture",
        note: "ارسم مخططًا يوضح مكونات الحل، والتطبيقات، وقواعد البيانات، والمستخدمين، والخدمات الخارجية، وطرق الاتصال بينها، مع توضيح الافتراضات والحدود التقنية.",
      },
      {
        id: "practice-13",
        title: "Prepare a Solution Presentation",
        note: "أنشئ عرضًا يبدأ بتحديات العميل وأهدافه، ثم يعرض الحل المقترح وطريقة عمله والقيمة المتوقعة وخطة التنفيذ والمخاطر والخطوات التالية.",
      },
      {
        id: "practice-14",
        title: "Build a Customer-Specific Product Demo",
        note: "جهز بيئة Demo تحتوي على بيانات وسيناريوهات قريبة من واقع العميل. اعرض رحلة استخدام مرتبطة بمشكلته بدلًا من استعراض جميع خصائص المنتج.",
      },
      {
        id: "practice-15",
        title: "Run a Solution Demonstration",
        note: "قدم عرضًا تجريبيًا لشخص يؤدي دور العميل. وضح المشكلة والسيناريو والحل والنتيجة، وتوقف عند النقاط المهمة للتحقق من فهم العميل واهتمامه.",
      },
      {
        id: "practice-16",
        title: "Create a Proof of Concept Plan",
        note: "حدد هدف الـPoC ونطاقه والبيئة المطلوبة والبيانات والموارد والمسؤوليات والمدة والقيود ومعايير النجاح والفشل قبل بدء الاختبار.",
      },
      {
        id: "practice-17",
        title: "Execute a Proof of Concept",
        note: "نفذ تجربة محدودة لحالة استخدام واحدة على الأقل، واجمع نتائج الاختبار وقارنها بمعايير النجاح المتفق عليها، وسجل القيود والملاحظات الفنية.",
      },
      {
        id: "practice-18",
        title: "Prepare an API Integration Scenario",
        note: "استخدم Postman لاختبار API تجريبي. افحص Authentication وRequest وResponse وStatus Codes، ثم اشرح كيف يمكن للتكامل دعم احتياج العميل.",
      },
      {
        id: "practice-19",
        title: "Map a Third-Party Integration",
        note: "صمم مخطط تكامل بين نظام العميل والحل المقترح، وحدد اتجاه البيانات وطرق المصادقة والحقول المشتركة والأخطاء المحتملة ومسؤولية كل نظام.",
      },
      {
        id: "practice-20",
        title: "Assess Technical Feasibility",
        note: "قيّم إمكانية تنفيذ حل مقترح بناءً على البنية الحالية للعميل والتقنيات المتاحة والموارد والوقت والتكلفة والاعتماديات والمخاطر.",
      },
      {
        id: "practice-21",
        title: "Prepare a Cloud Solution Comparison",
        note: "قارن بين بدائل استضافة سحابية لحالة استخدام افتراضية من حيث الأداء والأمان والاعتمادية والتكلفة والتوسع ومتطلبات التشغيل.",
      },
      {
        id: "practice-22",
        title: "Create a Security Requirements Checklist",
        note: "جهز قائمة تحقق تشمل Authentication وAuthorization وEncryption وAccess Control وAudit Logs وData Residency والنسخ الاحتياطي ومتطلبات الامتثال ذات الصلة.",
      },
      {
        id: "practice-23",
        title: "Build a Technical Compliance Matrix",
        note: "استخرج متطلبات عميل من وثيقة RFP، وضع مقابل كل متطلب حالة التوافق والأدلة المطلوبة والجهة المسؤولة والملاحظات والقيود.",
      },
      {
        id: "practice-24",
        title: "Respond to an RFI",
        note: "اكتب ردًا على طلب معلومات افتراضي يشرح قدرات الحل وحالات الاستخدام ومتطلبات التكامل والأمان والدعم، مع التمييز بين القدرات المتاحة والقدرات المشروطة.",
      },
      {
        id: "practice-25",
        title: "Prepare a Technical RFP Response",
        note: "حلل وثيقة RFP، واستخرج المتطلبات الفنية، ووزع الأسئلة على الفرق المختصة، ثم اكتب إجابات دقيقة مدعومة بالمراجع دون افتراض قدرات غير مؤكدة.",
      },
      {
        id: "practice-26",
        title: "Calculate Total Cost of Ownership",
        note: "أنشئ نموذج TCO يشمل الترخيص والتنفيذ والتكامل والتدريب والدعم والبنية التحتية والصيانة والتكاليف التشغيلية خلال فترة زمنية محددة.",
      },
      {
        id: "practice-27",
        title: "Build a Business Value and ROI Case",
        note: "اربط الحل بمؤشرات مثل تقليل ساعات العمل أو خفض الأخطاء أو تسريع المعالجة أو زيادة الإنتاجية. احسب العائد بناءً على افتراضات معلنة وبيانات قابلة للتحقق.",
      },
      {
        id: "practice-28",
        title: "Handle a Technical Customer Objection",
        note: "تدرب على التعامل مع اعتراضات مثل ضعف التكامل أو مخاوف الأمان أو صعوبة الانتقال أو الأداء. افهم سبب الاعتراض ثم قدم إجابة مدعومة بالأدلة أو اطلب تحققًا إضافيًا.",
      },
      {
        id: "practice-29",
        title: "Present a Solution to Executive Stakeholders",
        note: "اختصر الحل في عرض تنفيذي يركز على المشكلة التجارية والتكلفة والمخاطر والعائد والقرار المطلوب، دون إغراق الإدارة في التفاصيل التقنية.",
      },
      {
        id: "practice-30",
        title: "Lead a Solution Design Workshop",
        note: "خطط لورشة عمل مع ممثلي الأعمال والتكنولوجيا لدى العميل، وحدد الأهداف والأسئلة والمخرجات، ثم وثق القرارات والمتطلبات المفتوحة والخطوات التالية.",
      },
      {
        id: "practice-31",
        title: "Create a Solution Handover Document",
        note: "جهز مستند تسليم لفريق التنفيذ يضم نطاق الحل والمتطلبات والقرارات المعمارية والتكاملات والافتراضات والمخاطر ومعايير القبول والوعود المقدمة للعميل.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Solution Consulting Simulation",
        note: "نفذ سيناريو كامل يبدأ من استلام فرصة العميل، ثم Discovery وتحليل المتطلبات وتصميم الحل والعرض التوضيحي وPoC والتكلفة والاعتراضات، وينتهي بالتوصية والتسليم لفريق التنفيذ.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Customer Cannot Clearly Explain the Problem",
        note: "قد يطلب العميل منتجًا أو خاصية دون تحديد المشكلة الحقيقية. لا تبدأ بعرض المنتج؛ استخدم أسئلة عن العملية الحالية والنتائج غير المرضية والتأثير التجاري، ثم اكتب Problem Statement وتأكد من موافقة العميل عليه.",
      },
      {
        id: "troubleshooting-2",
        title: "Conflicting Requirements from Different Stakeholders",
        note: "قد يطلب فريق التشغيل السرعة بينما يركز فريق الأمن على القيود والامتثال. اجمع الأطراف وحدد المتطلبات المشتركة والمتعارضة، وميز بين Must-Have وNice-to-Have، ثم وثق القرار وصاحب اعتماده.",
      },
      {
        id: "troubleshooting-3",
        title: "Requirements Keep Changing",
        note: "تغير المتطلبات بعد بدء تصميم الحل قد يؤثر على التكلفة والمدة. استخدم Requirements Baseline وسجل التغييرات، وقيّم أثر كل تغيير على النطاق والموارد والتكاملات قبل الموافقة عليه.",
      },
      {
        id: "troubleshooting-4",
        title: "Proposed Solution Does Not Match Customer Needs",
        note: "إذا كان الحل لا يغطي الاحتياجات الأساسية، أعد مقارنة المتطلبات بقدرات المنتج. حدد الفجوات بوضوح، وقدم بدائل مدعومة أو ارفع الأمر للفريق التقني بدلًا من إخفاء القيود.",
      },
      {
        id: "troubleshooting-5",
        title: "Customer Requests an Unsupported Feature",
        note: "تحقق من خارطة المنتج والوثائق الفنية مع فريق Product أو Engineering. وضح إن كانت الخاصية غير متاحة أو تحتاج تطويرًا أو تكاملًا، ولا تحول احتمالية تطويرها إلى وعد مؤكد.",
      },
      {
        id: "troubleshooting-6",
        title: "Solution Scope Is Too Broad",
        note: "قد يحاول العميل إدخال عدد كبير من حالات الاستخدام في مشروع واحد. قسّم المتطلبات إلى مراحل، وحدد الأولويات والاعتماديات والموارد ومعايير نجاح المرحلة الأولى.",
      },
      {
        id: "troubleshooting-7",
        title: "Technical Discovery Meeting Produces Little Information",
        note: "إذا انتهى الاجتماع دون معلومات كافية، راجع جودة الأسئلة والحضور والوقت المخصص. حدد المعلومات الناقصة، واطلب جلسة متابعة مع أصحاب المعرفة الفنية والتشغيلية.",
      },
      {
        id: "troubleshooting-8",
        title: "Customer Rejects the Proposed Architecture",
        note: "افهم سبب الرفض: قد يكون متعلقًا بالتكلفة أو الأمان أو الأنظمة الحالية أو صعوبة التشغيل. راجع الافتراضات والقيود مع العميل والمهندسين، ثم قدم بدائل مع توضيح المفاضلات.",
      },
      {
        id: "troubleshooting-9",
        title: "Integration with Existing Systems Fails",
        note: "ابدأ بفحص API Availability وAuthentication وPermissions وNetwork Connectivity وRequest/Response Logs. قارن البيانات المتبادلة بالمواصفات، ثم اعزل نقطة الفشل وحدد الفريق المسؤول عن إصلاحها.",
      },
      {
        id: "troubleshooting-10",
        title: "API Authentication Errors",
        note: "تحقق من نوع المصادقة وصلاحية Credentials وToken Expiration وScopes وHeaders وإعدادات OAuth. اختبر الطلب خارج التطبيق باستخدام Postman، ولا تشارك بيانات اعتماد حقيقية في تقارير أو عروض غير آمنة.",
      },
      {
        id: "troubleshooting-11",
        title: "API Rate Limits Block the Integration",
        note: "راجع حدود الاستخدام ورسائل الاستجابة وسياسات مزود الخدمة. ناقش Pagination وCaching وRetry with Backoff أو طلب رفع الحدود، ثم تحقق من أن الحل يناسب حجم الاستخدام المتوقع.",
      },
      {
        id: "troubleshooting-12",
        title: "Data Mapping Between Systems Is Incorrect",
        note: "قارن أسماء الحقول وأنواع البيانات والقيم المقبولة بين النظامين. أنشئ Mapping Table، واختبر حالات القيم الفارغة والتنسيقات المختلفة والتكرار قبل اعتماد التكامل.",
      },
      {
        id: "troubleshooting-13",
        title: "Customer Environment Has Network Restrictions",
        note: "تحقق من Firewall Rules وIP Allowlisting وDNS وProxy وPorts ومتطلبات الاتصال. اطلب مشاركة مسؤول الشبكات، وحدد الاتصالات المطلوبة بدقة دون اقتراح تعطيل ضوابط الحماية.",
      },
      {
        id: "troubleshooting-14",
        title: "Cloud Solution Is Not Configured Correctly",
        note: "راجع إعدادات الحساب والصلاحيات والشبكات والموارد والبيئة والمنطقة الجغرافية. قارنها بالتصميم المعتمد والوثائق الرسمية، ثم حدد إن كانت المشكلة في الإعداد أو البنية أو الصلاحيات.",
      },
      {
        id: "troubleshooting-15",
        title: "Solution Performance Is Below Expectations",
        note: "حدد نقطة البطء من خلال القياسات وسجلات النظام واختبارات الحمل. افحص زمن الاستجابة وحجم البيانات والاعتماديات والشبكة وقاعدة البيانات، ثم اقترح تحسينات قابلة للقياس.",
      },
      {
        id: "troubleshooting-16",
        title: "Database Requirements Are Underestimated",
        note: "راجع حجم البيانات ومعدل النمو والاستعلامات والتزامن والنسخ الاحتياطي والاحتفاظ بالبيانات. أعد تقييم سعة قاعدة البيانات وخطة التوسع بالتعاون مع الفريق التقني.",
      },
      {
        id: "troubleshooting-17",
        title: "Security Team Rejects the Proposed Solution",
        note: "اطلب أسباب الرفض ومتطلبات الأمن المعتمدة، ثم جهز أدلة عن التشفير والصلاحيات والتسجيل ومكان تخزين البيانات وإدارة الثغرات. لا تدّعِ وجود شهادة أو توافق لم يتم التحقق منه.",
      },
      {
        id: "troubleshooting-18",
        title: "Data Residency Requirements Are Not Met",
        note: "حدد موقع تخزين البيانات ومعالجتها والنسخ الاحتياطية والخدمات التابعة. راجع المناطق المتاحة والعقود والوثائق الرسمية مع الفرق القانونية والأمنية قبل تقديم تأكيد للعميل.",
      },
      {
        id: "troubleshooting-19",
        title: "Proof of Concept Does Not Meet Success Criteria",
        note: "قارن النتائج بمعايير النجاح المتفق عليها، وحدد هل السبب في إعداد البيئة أو البيانات أو التكامل أو طريقة الاختبار أو حدود المنتج. وثق النتائج بموضوعية، ولا تغير المعايير بعد الاختبار لإظهار نجاح غير حقيقي.",
      },
      {
        id: "troubleshooting-20",
        title: "Proof of Concept Scope Keeps Expanding",
        note: "عندما يضيف العميل طلبات جديدة أثناء التجربة، ارجع إلى PoC Charter. صنف الطلبات حسب ارتباطها بهدف الاختبار، واطلب اعتماد أي تغيير يؤثر على الوقت أو الموارد.",
      },
      {
        id: "troubleshooting-21",
        title: "Demo Environment Is Unavailable",
        note: "افحص حالة البيئة والحسابات والصلاحيات والاتصالات والخدمات المطلوبة. جهز بيئة احتياطية أو تسجيلًا توضيحيًا عند السماح بذلك، وأبلغ العميل بوضوح إذا تعذر تنفيذ العرض المباشر.",
      },
      {
        id: "troubleshooting-22",
        title: "Demo Data Does Not Reflect the Customer Scenario",
        note: "راجع البيانات المستخدمة في العرض وتأكد من أنها تمثل حالة استخدام العميل. استخدم بيانات تجريبية آمنة وواقعية، وتجنب بيانات العملاء الحقيقية أو الحساسة دون تصريح.",
      },
      {
        id: "troubleshooting-23",
        title: "Customer Does Not Understand the Product Demonstration",
        note: "قد يكون العرض مليئًا بالمصطلحات أو بعيدًا عن مشكلة العميل. توقف عن استعراض الخصائص، وارجع إلى السيناريو التجاري، واشرح كل خطوة بلغة العميل مع توضيح النتيجة.",
      },
      {
        id: "troubleshooting-24",
        title: "RFP Contains Ambiguous or Contradictory Requirements",
        note: "حدد البنود الغامضة والمتعارضة، وسجل الأسئلة التوضيحية وأثرها على الحل والتكلفة. لا تضع إجابة قطعية قبل الحصول على تفسير معتمد من الجهة صاحبة الطلب.",
      },
      {
        id: "troubleshooting-25",
        title: "Technical Compliance Is Difficult to Prove",
        note: "حدد الأدلة المطلوبة لكل بند مثل الوثائق أو نتائج الاختبارات أو شهادات الامتثال أو تأكيدات المنتج. اربط كل إجابة بمصدر موثوق، وصنف البنود غير المؤكدة للمراجعة.",
      },
      {
        id: "troubleshooting-26",
        title: "Solution Cost Exceeds Customer Budget",
        note: "حلل مكونات التكلفة مثل التراخيص والتنفيذ والتكامل والدعم والتشغيل. قدم بدائل في النطاق أو مراحل التنفيذ أو نموذج الاستخدام، مع توضيح تأثير كل اختيار على القيمة والمخاطر.",
      },
      {
        id: "troubleshooting-27",
        title: "Customer Challenges the Expected ROI",
        note: "راجع الافتراضات ومصادر البيانات وطريقة الحساب. افصل بين الوفورات المؤكدة والتقديرات المتوقعة، واطلب بيانات من العميل لتحسين النموذج بدلًا من تضخيم العائد.",
      },
      {
        id: "troubleshooting-28",
        title: "Sales Team Promises an Unverified Capability",
        note: "راجع الوعد مع الفريق التقني والمنتج، وحدد ما هو متاح بالفعل وما يحتاج إعدادًا أو تطويرًا أو موافقة. صحح التوقعات مبكرًا ووثق الالتزامات المعتمدة قبل انتقال الصفقة إلى التنفيذ.",
      },
      {
        id: "troubleshooting-29",
        title: "Solution Consultant and Engineering Team Disagree",
        note: "حوّل النقاش إلى متطلبات وافتراضات وقيود قابلة للتحقق. اطلب مراجعة فنية مشتركة، وحدد صاحب القرار في التصميم، ووثق البدائل والمخاطر والقرار النهائي.",
      },
      {
        id: "troubleshooting-30",
        title: "Implementation Team Receives an Incomplete Handover",
        note: "راجع مستند التسليم مع فريق التنفيذ، وتأكد من وجود المتطلبات والقرارات الفنية والتكاملات والافتراضات والمخاطر ومعايير القبول والوعود التجارية. اعقد جلسة Handover قبل بدء التنفيذ.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Solution Consultant
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Assigned Customer Opportunities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يبدأ اليوم بمراجعة الفرص المسندة إليه داخل CRM، وقراءة بيانات الحساب وملاحظات فريق المبيعات ومعرفة المرحلة الحالية من رحلة العميل وما يحتاجه الفريق الفني.",
        },
        {
          id: "junior-day-2",
          title: "Research the Customer's Business",
          url: "https://www.linkedin.com/sales/",
          note: "يجمع معلومات عن نشاط العميل والقطاع الذي يعمل فيه وحجم الشركة وخدماتها وأبرز تحدياتها، حتى يفهم سياق المشكلة قبل المشاركة في الاجتماعات.",
        },
        {
          id: "junior-day-3",
          title: "Prepare for Discovery Meetings",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يراجع هدف الاجتماع ويجهز أسئلة عن العمليات الحالية والأنظمة المستخدمة والمشكلات والمتطلبات وأصحاب القرار. يتأكد من معرفة ما يحتاج الفريق إلى اكتشافه.",
        },
        {
          id: "junior-day-4",
          title: "Attend Customer Discovery Calls",
          url: "https://www.salesforce.com/resources/articles/sales-discovery-call/",
          note: "يشارك مع Solution Consultant أكثر خبرة في اجتماعات العميل، ويستمع إلى النقاش ويسجل الاحتياجات والأسئلة الفنية والقيود والمعلومات التي تحتاج إلى تحقق.",
        },
        {
          id: "junior-day-5",
          title: "Document Customer Requirements",
          url: "https://www.nsw.gov.au/nsw-government/digital-nsw/test-buy-innovation/outcome-focused-requirements/statement-of-requirements",
          note: "ينظم ملاحظات الاجتماعات داخل مستند المتطلبات، ويفصل بين Business Requirements وTechnical Requirements، ويسجل النقاط المفتوحة والمسؤول عن توفير كل معلومة.",
        },
        {
          id: "junior-day-6",
          title: "Learn Product Capabilities and Limitations",
          url: "https://learn.microsoft.com/en-us/",
          note: "يراجع وثائق المنتج وقاعدة المعرفة والتدريبات الداخلية، ويتعلم الخصائص المتاحة والتكاملات والقيود وحالات الاستخدام التي يستطيع الحل دعمها.",
        },
        {
          id: "junior-day-7",
          title: "Map Customer Processes",
          url: "https://camunda.com/bpmn/",
          note: "يساعد في رسم العملية الحالية لدى العميل وتحديد نقاط الألم والخطوات اليدوية والأنظمة المستخدمة، ثم يجهز مخططًا أوليًا للعملية المستهدفة.",
        },
        {
          id: "junior-day-8",
          title: "Support Solution Design Activities",
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "يساعد في جمع المعلومات اللازمة لتصميم الحل، وتجهيز مخططات أولية للمكونات والتكاملات وتدفقات البيانات، ثم يراجعها مع المسؤول التقني.",
        },
        {
          id: "junior-day-9",
          title: "Prepare Product Demonstration Materials",
          url: "https://www.salesforce.com/resources/articles/product-demo/",
          note: "يجهز بيانات تجريبية وسيناريو العرض والملفات التوضيحية، ويتأكد من جاهزية البيئة والحسابات والصلاحيات قبل موعد الاجتماع.",
        },
        {
          id: "junior-day-10",
          title: "Support Customer Demonstrations",
          url: "https://www.salesforce.com/resources/articles/product-demo/",
          note: "يساعد في تنفيذ العرض التوضيحي، ويشرح بعض السيناريوهات المحددة، ويسجل أسئلة العميل وردود الفعل والنقاط التي تحتاج إلى متابعة.",
        },
        {
          id: "junior-day-11",
          title: "Assist with Technical Research and Testing",
          url: "https://learning.postman.com/docs/",
          note: "ينفذ اختبارات بسيطة على APIs أو التكاملات أو إعدادات المنتج حسب صلاحياته، ويجمع النتائج ويرفع المشكلات الفنية إلى الفريق المختص.",
        },
        {
          id: "junior-day-12",
          title: "Support RFP and RFI Responses",
          url: "https://www.gov.uk/guidance/the-procurement-act-2023-guidance-documents",
          note: "يستخرج الأسئلة الفنية من وثائق طلبات العروض والمعلومات، ويبحث عن الإجابات في الوثائق المعتمدة، ويحدد البنود التي تحتاج مراجعة من Engineering أو Security أو Product.",
        },
        {
          id: "junior-day-13",
          title: "Coordinate with Internal Teams",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتابع الاستفسارات المفتوحة مع فرق المبيعات والمنتج والهندسة والتنفيذ، ويتأكد من تحديث حالة كل نقطة وعدم ترك وعود أو أسئلة العميل دون مالك واضح.",
        },
        {
          id: "junior-day-14",
          title: "Update CRM and Prepare Daily Summary",
          url: "https://knowledge.hubspot.com/records",
          note: "يوثق الاجتماعات والاحتياجات والنتائج والمهام التالية في CRM، ثم يرسل ملخصًا للفريق يوضح ما تم إنجازه والعوائق والمعلومات المطلوبة في اليوم التالي.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Prioritize Strategic Customer Opportunities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/rules-of-engagement/",
          note: "يراجع الفرص ذات القيمة أو التعقيد المرتفع، ويحدد أين يحتاج إلى التدخل الاستشاري المباشر، ويوزع الجهد الفني وفق احتمالية النجاح والأهمية الاستراتيجية.",
        },
        {
          id: "senior-day-2",
          title: "Lead Complex Discovery Sessions",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يقود اجتماعات اكتشاف مع أصحاب القرار والفرق الفنية والتشغيلية، ويكشف الاحتياجات غير المعلنة والتعارضات بين الأطراف، ويحدد معايير نجاح الحل.",
        },
        {
          id: "senior-day-3",
          title: "Validate Solution Architecture",
          url: "https://learn.microsoft.com/en-us/azure/architecture/framework/",
          note: "يراجع التصميم المقترح ومكوناته والتكاملات والاعتماديات والأمان والأداء وقابلية التوسع، ويتأكد من أن الحل قابل للتنفيذ ويتناسب مع بيئة العميل.",
        },
        {
          id: "senior-day-4",
          title: "Design Enterprise Solution Options",
          url: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
          note: "يقارن بدائل التصميم للعملاء الكبار، ويحلل المفاضلات بين التكلفة والتعقيد والمرونة والأداء والوقت والمخاطر، ثم يقدم توصية واضحة مدعومة بالأسباب.",
        },
        {
          id: "senior-day-5",
          title: "Lead Executive Solution Presentations",
          url: "https://www.corporatefinanceinstitute.com/resources/management/business-case/",
          note: "يقدم الحل للإدارة وأصحاب القرار، ويربط القدرات التقنية بالنتائج التجارية ومؤشرات الأداء والعائد المتوقع، ويجيب عن الأسئلة الاستراتيجية.",
        },
        {
          id: "senior-day-6",
          title: "Oversee High-Value Product Demonstrations",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يحدد قصة العرض وسيناريوهاته مع الفريق، ويتأكد من أن كل جزء يثبت قيمة مهمة للعميل، ويتدخل في الأسئلة الفنية المعقدة أو الحالات غير المتوقعة.",
        },
        {
          id: "senior-day-7",
          title: "Govern Proof of Concept Activities",
          url: "https://www.nsw.gov.au/nsw-government/digital-nsw/test-buy-innovation/outcome-focused-requirements/statement-of-requirements",
          note: "يعتمد نطاق الـPoC ومعايير النجاح والموارد والجدول الزمني، ويتابع المخاطر والنتائج، ويمنع توسع التجربة إلى مشروع تنفيذ غير متفق عليه.",
        },
        {
          id: "senior-day-8",
          title: "Resolve Critical Integration Challenges",
          url: "https://learn.microsoft.com/en-us/azure/architecture/integration/",
          note: "يقود تحليل مشكلات التكامل المعقدة مع فرق الهندسة، ويراجع تدفقات البيانات والمصادقة والشبكات والأنظمة الخارجية، ويحدد البدائل الممكنة.",
        },
        {
          id: "senior-day-9",
          title: "Review RFP and RFI Technical Responses",
          url: "https://assets.publishing.service.gov.uk/media/5f2be853e90e0732d865d768/Appendices_and_Glossary.pdf#page=23",
          note: "يراجع الإجابات الفنية والالتزامات المقترحة في وثائق المناقصات، ويتأكد من دقتها واتساقها مع قدرات المنتج والقيود والتعهدات المعتمدة.",
        },
        {
          id: "senior-day-10",
          title: "Handle Strategic Technical Objections",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يتعامل مع اعتراضات القيادات ومسؤولي التقنية والأمن، ويقدم أدلة واختبارات ووثائق مناسبة، ويحدد متى يجب تصعيد السؤال إلى خبير متخصص.",
        },
        {
          id: "senior-day-11",
          title: "Align Sales and Solution Strategy",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/rules-of-engagement/",
          note: "يجتمع مع Account Executive أو Sales Manager لمراجعة استراتيجية الصفقة، وفهم معايير الشراء والمنافسين ومخاطر القرار، وتحديد الرسالة الفنية المناسبة.",
        },
        {
          id: "senior-day-12",
          title: "Provide Product and Engineering Feedback",
          url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
          note: "ينقل للفريق الداخلي الأنماط المتكررة في احتياجات العملاء والفجوات الفنية والخصائص المطلوبة، ويقدم أدلة من السوق لدعم قرارات تطوير المنتج.",
        },
        {
          id: "senior-day-13",
          title: "Evaluate TCO and Business Value",
          url: "https://www.finops.org/framework/",
          note: "يراجع نماذج التكلفة والعائد مع الفرق التجارية والمالية، ويتأكد من واقعية الافتراضات وربط الحل بمؤشرات قابلة للقياس لدى العميل.",
        },
        {
          id: "senior-day-14",
          title: "Lead Customer Solution Workshops",
          url: "https://www.atlassian.com/team-playbook/plays/workshop",
          note: "يقود ورش عمل متعددة التخصصات لتحديد التصميم والمتطلبات والاعتماديات، ويضمن خروج المشاركين بقرارات واضحة ومسؤوليات وخطوات تنفيذية.",
        },
        {
          id: "senior-day-15",
          title: "Mentor Junior Solution Consultants",
          url: "https://www.salesforce.com/resources/articles/sales-coaching/",
          note: "يراجع تحضيرات العروض ومستندات المتطلبات والتصميمات التي أعدها أعضاء الفريق الأقل خبرة، ويقدم ملاحظات عملية تساعدهم على تطوير التفكير الاستشاري.",
        },
        {
          id: "senior-day-16",
          title: "Manage Solution Consulting Workload",
          url: "https://www.atlassian.com/agile/project-management/resource-planning",
          note: "ينسق توزيع المهام بين أعضاء الفريق، ويراعي تعقيد الفرص ومواعيد العروض والاختبارات والموارد المتاحة، ويصعّد التعارضات التي تهدد جودة العمل.",
        },
        {
          id: "senior-day-17",
          title: "Review Win-Loss and Customer Feedback",
          url: "https://www.salesforce.com/resources/articles/win-loss-analysis/",
          note: "يحلل نتائج الصفقات التي فازت أو خسرتها الشركة من الناحية الفنية والاستشارية، ويحدد أسباب النجاح أو الفشل والفجوات المتكررة في العروض والحلول.",
        },
        {
          id: "senior-day-18",
          title: "Approve Solution Handover and Improve Processes",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يراجع جاهزية تسليم الحل إلى فريق التنفيذ، ويتأكد من توثيق النطاق والقرارات والمخاطر والالتزامات، ثم يعمل على تحسين قوالب Discovery والعروض والـPoC وتوثيق المعرفة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Solution Research",
          description:
            "استخدام AI لفهم العميل والسوق والمنتج والتقنيات المطلوبة قبل اتخاذ قرارات تصميم الحل.",
          days: [
            {
              id: "solution-consultant-research-1",
              title: "Customer Business and Industry Research",
              url: "https://www.perplexity.ai/",
              note: "يبحث في نشاط العميل والقطاع الذي يعمل به ونموذج الإيرادات والعمليات الأساسية والتحديات المعتادة في مجاله. الناتج Customer Business Research Brief مع المصادر والمعلومات التي تحتاج إلى تحقق.",
            },
            {
              id: "solution-consultant-research-2",
              title: "Customer Technology Stack Research",
              url: "https://www.linkedin.com/sales/",
              note: "يجمع المعلومات المتاحة عن الأنظمة والتقنيات التي يستخدمها العميل، مثل CRM وERP وCloud وDatabases وAPIs، ويجهز Technology Stack Overview مع تمييز المعلومات المؤكدة عن الافتراضات.",
            },
            {
              id: "solution-consultant-research-3",
              title: "Product Capability and Documentation Research",
              url: "https://learn.microsoft.com/en-us/",
              note: "يستخدم AI للبحث داخل وثائق المنتج والـ API Documentation والـ Release Notes، ويستخرج الخصائص المدعومة والقيود والمتطلبات الفنية ذات الصلة بحالة العميل.",
            },
            {
              id: "solution-consultant-research-4",
              title: "Integration Ecosystem Research",
              url: "https://www.postman.com/",
              note: "يبحث عن أنظمة العميل والتكاملات المتاحة وطرق الاتصال مثل REST APIs وWebhooks وAuthentication، ويجهز Integration Research Matrix للمراجعة مع الفريق التقني.",
            },
            {
              id: "solution-consultant-research-5",
              title: "Industry Solution Benchmarking",
              url: "https://www.gartner.com/",
              note: "يجمع معلومات عن الحلول المستخدمة في القطاع والمعايير الشائعة وحالات الاستخدام، ويقارن البدائل من حيث القدرات والتعقيد والتكلفة والمخاطر.",
            },
            {
              id: "solution-consultant-research-6",
              title: "Technical Standards and Architecture Research",
              url: "https://www.cncf.io/",
              note: "يبحث عن المعايير والممارسات المعمارية المناسبة لطبيعة المشروع، مثل Cloud Native وAPI Security وScalability وInteroperability، ويجهز قائمة بالمراجع الفنية.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Solution Analysis",
          description:
            "تحليل متطلبات العميل والجدوى الفنية والتكاملات والمخاطر والبدائل قبل اعتماد الحل المقترح.",
          days: [
            {
              id: "solution-consultant-analysis-1",
              title: "Business Requirements Analysis",
              url: "https://www.nsw.gov.au/nsw-government/digital-nsw/test-buy-innovation/outcome-focused-requirements/statement-of-requirements",
              note: "يحلل ملاحظات الاجتماعات والمستندات لاستخراج Business Requirements وتصنيفها إلى احتياجات وظيفية وتشغيلية وتجارية، مع تحديد الأولويات والنقاط غير الواضحة.",
            },
            {
              id: "solution-consultant-analysis-2",
              title: "Functional and Technical Requirements Mapping",
              url: "https://www.atlassian.com/agile/product-management/requirements",
              note: "يربط كل Business Requirement بالمتطلب الوظيفي والتقني الذي يحققها، ويجهز Requirements Traceability Matrix لتتبع كل متطلب حتى التصميم والاختبار.",
            },
            {
              id: "solution-consultant-analysis-3",
              title: "Solution Fit-Gap Analysis",
              url: "https://www.atlassian.com/agile/product-management",
              note: "يقارن متطلبات العميل بالقدرات الفعلية للمنتج، ويصنف كل متطلب إلى Supported أو Configurable أو Requires Integration أو Custom Development أو Not Supported.",
            },
            {
              id: "solution-consultant-analysis-4",
              title: "Technical Feasibility Assessment",
              url: "https://learn.microsoft.com/en-us/azure/architecture/framework/",
              note: "يحلل مدى إمكانية تنفيذ الحل في بيئة العميل من ناحية البنية التحتية والأنظمة والبيانات والموارد والاعتماديات، ويجهز Feasibility Assessment يراجعه المختصون.",
            },
            {
              id: "solution-consultant-analysis-5",
              title: "API and Integration Complexity Analysis",
              url: "https://learning.postman.com/docs/",
              note: "يحلل متطلبات التكامل من حيث APIs وData Mapping وAuthentication وRate Limits وError Handling، ويحدد الأسئلة والاختبارات المطلوبة قبل تأكيد إمكانية التكامل.",
            },
            {
              id: "solution-consultant-analysis-6",
              title: "Architecture Risk Assessment",
              url: "https://learn.microsoft.com/en-us/azure/well-architected/",
              note: "يستخدم AI لتنظيم المخاطر المتعلقة بالأمان والأداء والتوافر وقابلية التوسع والاعتماديات، ويجهز Risk Register يتضمن التأثير والاحتمالية وخطة المعالجة.",
            },
            {
              id: "solution-consultant-analysis-7",
              title: "Solution Options and Trade-off Analysis",
              url: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
              note: "يقارن بدائل تصميم الحل ويحلل المفاضلات بين التكلفة والتعقيد والأداء والمرونة وسرعة التنفيذ، ويجهز Architecture Decision Matrix لدعم التوصية.",
            },
            {
              id: "solution-consultant-analysis-8",
              title: "PoC Results Analysis",
              url: "https://www.nsw.gov.au/nsw-government/digital-nsw/test-buy-innovation/outcome-focused-requirements/statement-of-requirements",
              note: "يحلل نتائج اختبارات Proof of Concept مقارنة بمعايير النجاح المحددة مسبقًا، ويصنف النتائج إلى Passed وFailed وPartially Passed وNot Tested مع الأدلة.",
            },
            {
              id: "solution-consultant-analysis-9",
              title: "Total Cost of Ownership Analysis",
              url: "https://www.finops.org/framework/",
              note: "يساعد في تنظيم تكاليف التراخيص والبنية التحتية والتكامل والتشغيل والصيانة والدعم، ويجهز TCO Model بناءً على افتراضات واضحة ومصادر أسعار موثوقة.",
            },
            {
              id: "solution-consultant-analysis-10",
              title: "Security and Compliance Gap Analysis",
              url: "https://owasp.org/www-project-application-security-verification-standard/",
              note: "يحلل متطلبات الأمان والخصوصية والامتثال مقارنة بالوثائق والأدلة المتاحة، ويحدد الفجوات والأسئلة التي يجب مراجعتها مع Security وLegal وCompliance.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Solution Production",
          description:
            "إنتاج المستندات والمخططات والعروض الفنية التي يحتاجها Solution Consultant لتقديم حل واضح وقابل للمراجعة والتنفيذ.",
          days: [
            {
              id: "solution-consultant-production-1",
              title: "Business and Technical Requirements Document",
              url: "https://www.atlassian.com/agile/product-management/requirements",
              note: "يحول ملاحظات الاجتماعات والمعلومات المؤكدة إلى BRD وTechnical Requirements Document، مع توضيح النطاق والأولويات والافتراضات والنقاط المفتوحة.",
            },
            {
              id: "solution-consultant-production-2",
              title: "Current-State and Future-State Process Maps",
              url: "https://camunda.com/bpmn/",
              note: "ينشئ وصفًا منظمًا للعملية الحالية As-Is والعملية المقترحة To-Be، ويجهز مخططات BPMN توضح الأدوار والأنظمة ونقاط القرار وتدفق العمل.",
            },
            {
              id: "solution-consultant-production-3",
              title: "Solution Architecture Diagrams",
              url: "https://www.diagrams.net/",
              note: "يحول التصميم المعماري إلى مخططات توضح مكونات الحل والأنظمة الخارجية والـ APIs وقواعد البيانات وتدفقات البيانات وحدود المسؤولية.",
            },
            {
              id: "solution-consultant-production-4",
              title: "Technical Solution Proposal",
              url: "https://www.pandadoc.com/",
              note: "يجهز مسودة Technical Solution Proposal تتضمن فهم المشكلة والحل المقترح والمكونات والتكاملات والنطاق والقيود والافتراضات والمخرجات.",
            },
            {
              id: "solution-consultant-production-5",
              title: "RFP and RFI Response Documents",
              url: "https://www.gov.uk/guidance/the-procurement-act-2023-guidance-documents",
              note: "يستخرج الأسئلة من وثائق RFP وRFI، وينظمها في Response Matrix، ويقترح إجابات بالاستناد إلى وثائق المنتج المعتمدة مع تحديد البنود التي تحتاج موافقة المختصين.",
            },
            {
              id: "solution-consultant-production-6",
              title: "Product Demo Scripts and Scenarios",
              url: "https://www.salesforce.com/resources/articles/product-demo/",
              note: "يجهز Demo Script مرتبًا حسب رحلة العميل، بحيث يرتبط كل جزء من العرض بمشكلة فعلية ومتطلب محدد ونتيجة متوقعة.",
            },
            {
              id: "solution-consultant-production-7",
              title: "Proof of Concept Plan",
              url: "https://www.atlassian.com/agile/project-management/project-plan",
              note: "ينشئ خطة PoC تشمل الهدف والنطاق والبيئة والبيانات والسيناريوهات ومعايير النجاح والجدول الزمني والمسؤوليات والمخاطر.",
            },
            {
              id: "solution-consultant-production-8",
              title: "Integration Specification",
              url: "https://learning.postman.com/docs/",
              note: "يجهز مستند Integration Specification يوضح الأنظمة المتصلة والـ Endpoints والبيانات المتبادلة وطرق المصادقة ومعالجة الأخطاء والاعتماديات.",
            },
            {
              id: "solution-consultant-production-9",
              title: "Technical Security Questionnaire",
              url: "https://owasp.org/",
              note: "يساعد في تجهيز مسودة الإجابات عن أسئلة الأمان والخصوصية، ويربط كل إجابة بالوثيقة أو الدليل الذي يدعمها، ويضع علامة على أي معلومة تحتاج اعتماد Security.",
            },
            {
              id: "solution-consultant-production-10",
              title: "Business Value and TCO Presentation",
              url: "https://www.finops.org/framework/",
              note: "ينظم التكاليف والفوائد والافتراضات ومؤشرات النجاح في عرض يربط الحل بالنتائج التجارية، ويفصل بين الأرقام الفعلية والتقديرات.",
            },
            {
              id: "solution-consultant-production-11",
              title: "Technical Decision and Assumption Log",
              url: "https://www.atlassian.com/software/confluence",
              note: "يوثق قرارات التصميم والبدائل التي تمت دراستها والافتراضات والقيود والمخاطر، بحيث يستطيع فريق التنفيذ فهم سبب اختيار الحل.",
            },
            {
              id: "solution-consultant-production-12",
              title: "Implementation Handover Document",
              url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
              note: "يجهز مستند تسليم لفريق التنفيذ يشمل نطاق الحل والتصميم والمتطلبات والتكاملات والاعتماديات والقرارات والمخاطر والالتزامات التي تم الاتفاق عليها.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Solution Consulting Automation",
          description:
            "أتمتة الأعمال المتكررة في تحليل المستندات وإدارة المتطلبات وتجهيز العروض ومتابعة الاختبارات والتسليم.",
          days: [
            {
              id: "solution-consultant-automation-1",
              title: "RFP Document Extraction and Classification",
              url: "https://n8n.io/",
              note: "ينشئ Workflow يستقبل وثيقة RFP، ويستخرج الأسئلة والمتطلبات والمواعيد، ويصنف البنود حسب Business وTechnical وSecurity وCommercial، ثم يجهز Response Tracker.",
            },
            {
              id: "solution-consultant-automation-2",
              title: "Requirements Traceability Automation",
              url: "https://www.atlassian.com/software/jira",
              note: "يربط المتطلبات بالمهام والاختبارات والمخرجات داخل Jira أو أداة إدارة العمل، وينبه عند وجود متطلب بلا تصميم أو اختبار أو مسؤول.",
            },
            {
              id: "solution-consultant-automation-3",
              title: "Customer Meeting Notes Processing",
              url: "https://www.microsoft.com/en-us/microsoft-teams",
              note: "بعد الاجتماع، يحول التفريغ أو الملاحظات إلى Meeting Summary وRequirements وOpen Questions وAction Items، ثم يرسلها للمراجعة قبل تسجيلها رسميًا.",
            },
            {
              id: "solution-consultant-automation-4",
              title: "Solution Documentation Generation",
              url: "https://www.atlassian.com/software/confluence",
              note: "ينشئ مسودات مستندات الحل من قوالب موحدة وبيانات الفرصة والمتطلبات والقرارات، مع الاحتفاظ بمصدر كل معلومة وإصدار المستند.",
            },
            {
              id: "solution-consultant-automation-5",
              title: "Technical Question Routing",
              url: "https://n8n.io/",
              note: "يصنف الأسئلة الواردة من العميل ويوجه أسئلة المنتج إلى Product، والتكاملات إلى Engineering، والأمان إلى Security، مع تحديد المسؤول والموعد المتوقع للرد.",
            },
            {
              id: "solution-consultant-automation-6",
              title: "PoC Progress and Test Tracking",
              url: "https://www.atlassian.com/software/jira",
              note: "يتابع سيناريوهات الاختبار وحالة كل معيار نجاح والأدلة والمشكلات المفتوحة، ويرسل تنبيهات عند التأخير أو فشل اختبار مهم.",
            },
            {
              id: "solution-consultant-automation-7",
              title: "Architecture Review Checklist Automation",
              url: "https://learn.microsoft.com/en-us/azure/well-architected/",
              note: "ينشئ Checklist لمراجعة الأداء والأمان والتوافر والتكلفة والتوسع، ويجمع إجابات المراجعين ويحدد البنود التي تحتاج قرارًا أو دليلًا.",
            },
            {
              id: "solution-consultant-automation-8",
              title: "CRM Opportunity Technical Updates",
              url: "https://knowledge.hubspot.com/records",
              note: "يجهز تحديثات CRM من مخرجات الاجتماعات والـ Demo والـ PoC، مثل Technical Fit وOpen Risks وNext Steps، ويترك اعتماد التحديث النهائي للموظف.",
            },
            {
              id: "solution-consultant-automation-9",
              title: "Solution Handover Workflow",
              url: "https://zapier.com/",
              note: "عند انتقال الفرصة إلى مرحلة التنفيذ، ينشئ حزمة تسليم ومهام للفريق المسؤول ويتأكد من وجود المستندات والقرارات والموافقات المطلوبة.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building for Solution Consulting",
          description:
            "بناء أدوات وتطبيقات داخلية لتسريع تحليل المتطلبات وتصميم الحلول وإدارة العروض والتجارب الفنية.",
          days: [
            {
              id: "solution-consultant-app-1",
              title: "Solution Consulting Command Center",
              url: "https://lovable.dev/",
              note: "يبني Dashboard يعرض الفرص المفتوحة والاجتماعات والـ RFPs والـ Demos والـ PoCs والمخاطر والمهام المتأخرة، مع فلاتر حسب العميل والمرحلة.",
            },
            {
              id: "solution-consultant-app-2",
              title: "Requirements Analysis and Traceability App",
              url: "https://bolt.new/",
              note: "يبني أداة تستقبل المتطلبات وتصنفها وتربط كل Requirement بالتصميم والاختبار والمسؤول والحالة، وتكشف البنود غير المغطاة.",
            },
            {
              id: "solution-consultant-app-3",
              title: "Solution Fit-Gap Analyzer",
              url: "https://lovable.dev/",
              note: "ينشئ تطبيقًا يقارن متطلبات العميل بكتالوج قدرات المنتج، ويصنف كل بند حسب درجة التوافق والقيود والتكاملات المطلوبة، مع رابط إلى الدليل المرجعي.",
            },
            {
              id: "solution-consultant-app-4",
              title: "Solution Architecture Visualizer",
              url: "https://www.diagrams.net/",
              note: "يبني واجهة تساعد على تنظيم مكونات الحل والأنظمة الخارجية والـ APIs وتدفقات البيانات، ثم تصدر Architecture Diagram قابلًا للمراجعة.",
            },
            {
              id: "solution-consultant-app-5",
              title: "RFP Response Workspace",
              url: "https://www.dify.ai/",
              note: "ينشئ مساحة عمل ترفع إليها وثائق RFP ومكتبة الإجابات المعتمدة، وتستخرج الأسئلة وتقترح الإجابات مع إظهار المصدر وحالة المراجعة.",
            },
            {
              id: "solution-consultant-app-6",
              title: "PoC Management and Evaluation App",
              url: "https://retool.com/",
              note: "يبني تطبيقًا لإدارة نطاق التجربة والسيناريوهات ومعايير النجاح والنتائج والأدلة والمشكلات، ويحسب نسبة الإنجاز دون اعتبارها إثباتًا تلقائيًا للنجاح.",
            },
            {
              id: "solution-consultant-app-7",
              title: "Integration Feasibility Assessment Tool",
              url: "https://bolt.new/",
              note: "يبني أداة تسجل الأنظمة المتصلة والـ APIs وطرق المصادقة والبيانات والاعتماديات، وتنتج قائمة بالأسئلة والمخاطر والاختبارات المطلوبة.",
            },
            {
              id: "solution-consultant-app-8",
              title: "TCO and Solution Comparison Calculator",
              url: "https://lovable.dev/",
              note: "ينشئ حاسبة تقارن بدائل الحل حسب التراخيص والبنية التحتية والتكامل والتشغيل والصيانة، مع توضيح الافتراضات ومصادر الأرقام.",
            },
            {
              id: "solution-consultant-app-9",
              title: "Technical Knowledge Assistant",
              url: "https://www.dify.ai/",
              note: "يبني مساعدًا يبحث داخل وثائق المنتج والتصميمات السابقة والـ API Documentation، ويجيب بمراجع محددة بدل الاعتماد على معلومات عامة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Solution Consultant Copilot",
          description:
            "مساعد استشاري ذكي يرافق Solution Consultant في دورة الفرصة، من التحضير للاكتشاف وحتى تصميم الحل والـ PoC والتسليم.",
          days: [
            {
              id: "solution-consultant-agent-single-1",
              title: "Opportunity Preparation Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يراجع بيانات الفرصة والقطاع وملاحظات المبيعات والمستندات المتاحة، ويجهز Opportunity Brief يوضح سياق العميل والأسئلة والمخاطر الأولية.",
            },
            {
              id: "solution-consultant-agent-single-2",
              title: "Discovery Meeting Assistant",
              url: "https://www.gong.io/",
              note: "يجهز أسئلة Discovery حسب حالة العميل، ثم يحلل ملاحظات الاجتماع ويستخرج المتطلبات والقرارات والأسئلة المفتوحة والخطوات القادمة.",
            },
            {
              id: "solution-consultant-agent-single-3",
              title: "Requirements Engineering Assistant",
              url: "https://www.atlassian.com/agile/product-management/requirements",
              note: "يحول الملاحظات إلى Requirements منظمة، ويكشف التكرار والتعارض والغموض والبيانات الناقصة، ويجهز Requirements Traceability Matrix.",
            },
            {
              id: "solution-consultant-agent-single-4",
              title: "Product Fit and Gap Assistant",
              url: "https://www.dify.ai/",
              note: "يقارن المتطلبات بوثائق المنتج المعتمدة، ويحدد التوافق والفجوات والتخصيصات والتكاملات المطلوبة، مع إظهار المراجع لكل استنتاج.",
            },
            {
              id: "solution-consultant-agent-single-5",
              title: "Solution Architecture Assistant",
              url: "https://learn.microsoft.com/en-us/azure/architecture/",
              note: "يساعد في اقتراح بدائل معمارية ومكونات وتدفقات بيانات وتكاملات، ويجهز Architecture Draft يراجعه مهندس الحلول أو المسؤول التقني.",
            },
            {
              id: "solution-consultant-agent-single-6",
              title: "RFP and Technical Response Assistant",
              url: "https://www.dify.ai/",
              note: "يقرأ مستندات RFP ويقسمها إلى متطلبات وأسئلة، ويجهز مسودات إجابات مستندة إلى Knowledge Base مع تحديد البنود التي لا يوجد لها دليل.",
            },
            {
              id: "solution-consultant-agent-single-7",
              title: "Demo and PoC Preparation Assistant",
              url: "https://www.salesforce.com/resources/articles/product-demo/",
              note: "يجهز سيناريو العرض وخطة التجربة وبيانات الاختبار ومعايير النجاح، ويربط كل سيناريو بمتطلب محدد لدى العميل.",
            },
            {
              id: "solution-consultant-agent-single-8",
              title: "Technical Risk and Feasibility Assistant",
              url: "https://learn.microsoft.com/en-us/azure/well-architected/",
              note: "ينظم المخاطر والاعتماديات والأسئلة المتعلقة بالأمان والأداء والتكامل والتوسع، ويحدد ما يحتاج إلى اختبار أو مراجعة خبير.",
            },
            {
              id: "solution-consultant-agent-single-9",
              title: "Solution Handover Assistant",
              url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
              note: "يجمع المتطلبات والتصميم والقرارات والافتراضات والقيود ونتائج الـ PoC في Handover Package لفريق التنفيذ.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Solution Consulting System",
          description:
            "مجموعة وكلاء متخصصين يتعاونون لتنفيذ أعمال الاستشارات والحلول، بحيث يتولى كل Agent جزءًا واضحًا من دورة العمل ويرسل نتائجه إلى الوكلاء الآخرين.",
          agents: {
            customerResearchAgent: {
              title: "Customer Research Agent",
              description:
                "مسؤول عن فهم نشاط العميل والقطاع والبيئة التقنية والتحديات التجارية.",
              days: [
                {
                  id: "solution-consultant-agent-customer-research-1",
                  title: "Build Customer Business Profile",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات العميل ونموذج عمله والقطاع والخدمات والعمليات الأساسية، ويجهز Business Profile مع روابط المصادر.",
                },
                {
                  id: "solution-consultant-agent-customer-research-2",
                  title: "Map Customer Technology Environment",
                  url: "https://www.linkedin.com/sales/",
                  note: "ينظم المعلومات المتاحة عن الأنظمة والتقنيات والتكاملات لدى العميل، ويحدد المعلومات التي تحتاج تأكيدًا منه أو من فريقه التقني.",
                },
              ],
            },

            discoveryAgent: {
              title: "Discovery and Requirements Agent",
              description:
                "مسؤول عن تحليل اجتماعات العميل واستخراج المتطلبات والفجوات والمعلومات الناقصة.",
              days: [
                {
                  id: "solution-consultant-agent-discovery-1",
                  title: "Prepare Discovery Questions",
                  url: "https://www.salesforce.com/resources/articles/sales-discovery-call/",
                  note: "يجهز أسئلة اكتشاف مرتبطة بالعمليات والمشكلات والأهداف والأنظمة الحالية والقيود ومعايير النجاح.",
                },
                {
                  id: "solution-consultant-agent-discovery-2",
                  title: "Extract and Structure Requirements",
                  url: "https://www.atlassian.com/agile/product-management/requirements",
                  note: "يحول ملاحظات الاجتماع إلى متطلبات Business وFunctional وTechnical، ويحدد الأولوية والمالك ومصدر كل معلومة.",
                },
                {
                  id: "solution-consultant-agent-discovery-3",
                  title: "Detect Requirement Gaps and Conflicts",
                  url: "https://www.nsw.gov.au/nsw-government/digital-nsw/test-buy-innovation/outcome-focused-requirements/statement-of-requirements",
                  note: "يكتشف المتطلبات المتعارضة أو الغامضة والبيانات الناقصة، ويجهز قائمة أسئلة تحتاج إلى إجابة من العميل.",
                },
              ],
            },

            processMappingAgent: {
              title: "Business Process Mapping Agent",
              description:
                "مسؤول عن تحويل وصف العمليات الحالية والمستهدفة إلى خرائط عمل واضحة.",
              days: [
                {
                  id: "solution-consultant-agent-process-1",
                  title: "Map As-Is Business Processes",
                  url: "https://camunda.com/bpmn/",
                  note: "يحول وصف العميل للعملية الحالية إلى خطوات وأدوار وأنظمة ونقاط قرار، ويكشف الاختناقات والعمل اليدوي.",
                },
                {
                  id: "solution-consultant-agent-process-2",
                  title: "Design To-Be Process Draft",
                  url: "https://camunda.com/bpmn/",
                  note: "يقترح تصورًا للعملية المستقبلية بعد تطبيق الحل، ويوضح نقاط الأتمتة والتكامل والتغييرات المطلوبة، للمراجعة مع العميل.",
                },
              ],
            },

            productFitGapAgent: {
              title: "Product Fit-Gap Agent",
              description:
                "مسؤول عن مطابقة متطلبات العميل مع إمكانيات المنتج وتحديد الفجوات.",
              days: [
                {
                  id: "solution-consultant-agent-fitgap-1",
                  title: "Match Requirements to Product Capabilities",
                  url: "https://www.dify.ai/",
                  note: "يقارن كل متطلب بوثائق المنتج ويحدد ما إذا كان مدعومًا مباشرة أو يحتاج إعدادًا أو تكاملًا أو تطويرًا إضافيًا.",
                },
                {
                  id: "solution-consultant-agent-fitgap-2",
                  title: "Generate Fit-Gap Matrix",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "ينشئ مصفوفة Fit-Gap توضح حالة كل متطلب والأدلة والقيود والتأثير والمسؤول عن التحقق.",
                },
              ],
            },

            solutionArchitectureAgent: {
              title: "Solution Architecture Agent",
              description:
                "مسؤول عن اقتراح تصميم الحل ومقارنة البدائل المعمارية.",
              days: [
                {
                  id: "solution-consultant-agent-architecture-1",
                  title: "Generate Architecture Options",
                  url: "https://learn.microsoft.com/en-us/azure/architecture/",
                  note: "يقترح بدائل لتصميم الحل وفق المتطلبات والقيود، ويوضح المكونات والتكاملات والاعتماديات لكل بديل.",
                },
                {
                  id: "solution-consultant-agent-architecture-2",
                  title: "Analyze Architecture Trade-offs",
                  url: "https://learn.microsoft.com/en-us/azure/architecture/framework/",
                  note: "يقارن البدائل حسب الأداء والأمان والتكلفة والمرونة والتوسع والتعقيد التشغيلي، ويجهز Architecture Decision Matrix.",
                },
                {
                  id: "solution-consultant-agent-architecture-3",
                  title: "Prepare Solution Architecture Diagram",
                  url: "https://www.diagrams.net/",
                  note: "ينظم عناصر التصميم في مخطط يوضح الأنظمة والمكونات والواجهات وتدفق البيانات وحدود المسؤولية.",
                },
              ],
            },

            integrationAgent: {
              title: "Integration Feasibility Agent",
              description:
                "مسؤول عن تحليل التكاملات والواجهات والاعتماديات بين أنظمة العميل والحل.",
              days: [
                {
                  id: "solution-consultant-agent-integration-1",
                  title: "Review API Documentation",
                  url: "https://learning.postman.com/docs/",
                  note: "يقرأ وثائق APIs ويستخرج الـ Endpoints والـ Methods والـ Authentication والـ Request/Response Schemas والقيود.",
                },
                {
                  id: "solution-consultant-agent-integration-2",
                  title: "Prepare Integration Mapping",
                  url: "https://www.postman.com/",
                  note: "يربط البيانات والحقول بين الأنظمة، ويحدد التحويلات والاعتماديات ومعالجة الأخطاء المطلوبة.",
                },
                {
                  id: "solution-consultant-agent-integration-3",
                  title: "Identify Integration Risks",
                  url: "https://learn.microsoft.com/en-us/azure/architecture/integration/",
                  note: "يحدد مخاطر المصادقة والشبكات ومعدلات الطلبات وتزامن البيانات وتوافر الأنظمة الخارجية، ويقترح اختبارات تحقق.",
                },
              ],
            },

            rfpResponseAgent: {
              title: "RFP and RFI Response Agent",
              description:
                "مسؤول عن تحليل وثائق طلبات العروض وتجهيز مسودات الردود الفنية.",
              days: [
                {
                  id: "solution-consultant-agent-rfp-1",
                  title: "Extract RFP Requirements",
                  url: "https://www.dify.ai/",
                  note: "يستخرج الأسئلة والمتطلبات والمواعيد والشروط من ملفات RFP، ويصنفها حسب المجال والمسؤول.",
                },
                {
                  id: "solution-consultant-agent-rfp-2",
                  title: "Draft Evidence-Based Technical Answers",
                  url: "https://www.dify.ai/",
                  note: "يقترح إجابات اعتمادًا على وثائق المنتج والسياسات المعتمدة، ويضيف مرجع كل إجابة ويضع علامة على أي بند غير موثق.",
                },
                {
                  id: "solution-consultant-agent-rfp-3",
                  title: "Track RFP Response Completion",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يتابع حالة كل سؤال والمسؤول عنه والمراجعة والموافقة والموعد النهائي، ويكشف البنود التي لم يتم استكمالها.",
                },
              ],
            },

            securityComplianceAgent: {
              title: "Security and Compliance Agent",
              description:
                "مسؤول عن تنظيم متطلبات الأمان والخصوصية والامتثال ومراجعة الأدلة المتاحة.",
              days: [
                {
                  id: "solution-consultant-agent-security-1",
                  title: "Analyze Security Requirements",
                  url: "https://owasp.org/",
                  note: "يصنف متطلبات الأمان إلى Authentication وAuthorization وEncryption وLogging وData Privacy وIncident Response.",
                },
                {
                  id: "solution-consultant-agent-security-2",
                  title: "Map Security Evidence",
                  url: "https://owasp.org/www-project-application-security-verification-standard/",
                  note: "يربط كل سؤال أمني بالوثيقة أو الدليل المتاح، ويحدد البنود التي تحتاج تأكيدًا رسميًا من فريق Security.",
                },
                {
                  id: "solution-consultant-agent-security-3",
                  title: "Identify Compliance Gaps",
                  url: "https://www.iso.org/standards.html",
                  note: "ينظم المتطلبات والفجوات والمستندات الناقصة، دون إصدار شهادة امتثال أو تأكيد قانوني من تلقاء نفسه.",
                },
              ],
            },

            demoPreparationAgent: {
              title: "Solution Demo Preparation Agent",
              description:
                "مسؤول عن تصميم العرض التوضيحي وربط سيناريوهاته باحتياجات العميل.",
              days: [
                {
                  id: "solution-consultant-agent-demo-1",
                  title: "Build Customer-Specific Demo Storyline",
                  url: "https://www.salesforce.com/resources/articles/product-demo/",
                  note: "يربط مشكلات العميل بالخصائص التي سيتم عرضها، ويجهز ترتيبًا منطقيًا للسيناريوهات والنتائج المتوقعة.",
                },
                {
                  id: "solution-consultant-agent-demo-2",
                  title: "Prepare Demo Data and Scenarios",
                  url: "https://www.postman.com/",
                  note: "يجهز بيانات تجريبية وسيناريوهات اختبار وحالات استخدام تمثل احتياجات العميل، مع تجنب استخدام بيانات شخصية حقيقية دون تصريح.",
                },
                {
                  id: "solution-consultant-agent-demo-3",
                  title: "Analyze Demo Feedback",
                  url: "https://www.gong.io/",
                  note: "يحلل أسئلة العميل وملاحظاته بعد العرض، ويستخرج نقاط الاهتمام والاعتراضات والخصائص التي تحتاج إلى توضيح.",
                },
              ],
            },

            pocAgent: {
              title: "Proof of Concept Agent",
              description:
                "مسؤول عن تنظيم خطة الـ PoC ومتابعة التنفيذ وتحليل النتائج.",
              days: [
                {
                  id: "solution-consultant-agent-poc-1",
                  title: "Define PoC Scope and Success Criteria",
                  url: "https://www.atlassian.com/agile/project-management/project-plan",
                  note: "يجهز نطاق التجربة والسيناريوهات ومعايير النجاح والموارد والمدة والمسؤوليات، ويربط كل معيار بمتطلب محدد.",
                },
                {
                  id: "solution-consultant-agent-poc-2",
                  title: "Monitor PoC Test Execution",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يتابع الاختبارات والأدلة والنتائج والمشكلات، ويبلغ عن التأخيرات أو السيناريوهات التي لم يتم اختبارها.",
                },
                {
                  id: "solution-consultant-agent-poc-3",
                  title: "Generate PoC Evaluation Report",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "ينظم نتائج التجربة مقابل معايير النجاح ويحدد Passed وFailed وPartially Passed وNot Tested، مع إرفاق الأدلة.",
                },
              ],
            },

            tcoAgent: {
              title: "TCO and Business Value Agent",
              description:
                "مسؤول عن تنظيم تكاليف الحل وتحليل القيمة التجارية والافتراضات.",
              days: [
                {
                  id: "solution-consultant-agent-tco-1",
                  title: "Build Total Cost of Ownership Model",
                  url: "https://www.finops.org/framework/",
                  note: "يجمع تكاليف التراخيص والبنية التحتية والتكامل والتشغيل والدعم والصيانة في نموذج TCO واضح.",
                },
                {
                  id: "solution-consultant-agent-tco-2",
                  title: "Compare Solution Alternatives",
                  url: "https://www.finops.org/",
                  note: "يقارن تكلفة البدائل على مدى زمني محدد، ويظهر الافتراضات ومصادر الأسعار والتكاليف التي لم يتم تأكيدها.",
                },
                {
                  id: "solution-consultant-agent-tco-3",
                  title: "Prepare Business Value Summary",
                  url: "https://www.corporatefinanceinstitute.com/resources/management/business-case/",
                  note: "يربط الحل بالمنافع التجارية ومؤشرات النجاح، ويفصل بين القيمة المقاسة والتقديرات التي تحتاج إلى اعتماد العميل.",
                },
              ],
            },

            handoverAgent: {
              title: "Solution Handover Agent",
              description:
                "مسؤول عن تجهيز حزمة التسليم من مرحلة البيع والاستشارات إلى مرحلة التنفيذ.",
              days: [
                {
                  id: "solution-consultant-agent-handover-1",
                  title: "Consolidate Solution Documentation",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يجمع المتطلبات والمخططات والقرارات والافتراضات والقيود ونتائج الاختبارات في حزمة موحدة.",
                },
                {
                  id: "solution-consultant-agent-handover-2",
                  title: "Validate Handover Readiness",
                  url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
                  note: "يتحقق من وجود النطاق والتصميم والتكاملات والمسؤوليات والمخاطر والالتزامات، ويكشف أي نقص قبل التسليم.",
                },
                {
                  id: "solution-consultant-agent-handover-3",
                  title: "Generate Implementation Kickoff Brief",
                  url: "https://www.atlassian.com/team-playbook/plays/project-kickoff",
                  note: "يجهز ملخص اجتماع بدء التنفيذ، بما يشمل الأهداف والنتائج المتفق عليها والأطراف المعنية والاعتماديات والخطوات التالية.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Solution Consulting Workflow Orchestrator",
              description:
                "ينسق بين الوكلاء المتخصصين وينظم دورة العمل من دراسة الفرصة إلى تسليم الحل.",
              days: [
                {
                  id: "solution-consultant-agent-orchestrator-1",
                  title: "Coordinate Discovery-to-Solution Workflow",
                  url: "https://n8n.io/",
                  note: "يبدأ ببحث العميل وتحضير Discovery، ثم يوزع المتطلبات على وكلاء Fit-Gap وArchitecture وIntegration، ويجمع نتائجهم في Solution Assessment.",
                },
                {
                  id: "solution-consultant-agent-orchestrator-2",
                  title: "Manage Technical Review and Approval Gates",
                  url: "https://n8n.io/",
                  note: "يتأكد من مراجعة المخططات والإجابات الفنية والتكاملات والأمان من المسؤولين المختصين قبل اعتماد أي مخرج أو مشاركته مع العميل.",
                },
                {
                  id: "solution-consultant-agent-orchestrator-3",
                  title: "Coordinate Demo and PoC Lifecycle",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يربط سيناريوهات العرض والتجربة بالمتطلبات ومعايير النجاح، ويتابع المهام والنتائج والمشكلات حتى إغلاق المرحلة.",
                },
                {
                  id: "solution-consultant-agent-orchestrator-4",
                  title: "Generate Opportunity Solution Summary",
                  url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
                  note: "يجمع نتائج البحث والاكتشاف والتحليل والتصميم والاختبارات والمخاطر في تقرير واحد يوضح جاهزية الحل والقرارات المطلوبة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Solution Consultant
     * ----------------------------------------------------- */

    skills: [
      "Solution Consulting",
      "Solution Engineering",
      "Pre-Sales Consulting",
      "Consultative Selling",
      "Business Consulting",
      "Business Needs Analysis",
      "Customer Discovery",
      "Discovery Call Management",
      "Requirements Gathering",
      "Requirements Analysis",
      "Business Requirements Documentation",
      "Functional Requirements Analysis",
      "Non-Functional Requirements Analysis",
      "Problem Identification",
      "Problem Framing",
      "Root Cause Analysis",
      "Customer Journey Mapping",
      "Business Process Analysis",
      "As-Is and To-Be Process Mapping",
      "Stakeholder Analysis",
      "Stakeholder Mapping",
      "Stakeholder Management",
      "Decision-Making Unit Analysis",
      "Customer Needs Assessment",
      "Solution Fit Assessment",
      "Product Capability Assessment",
      "Solution Design",
      "Solution Architecture Fundamentals",
      "Solution Blueprinting",
      "Solution Mapping",
      "Business Process Modeling",
      "Workflow Design",
      "Functional Solution Design",
      "Technical Solution Evaluation",
      "Solution Options Analysis",
      "Technical Feasibility Assessment",
      "Business Feasibility Assessment",
      "Gap Analysis",
      "Risk Assessment",
      "Dependency Analysis",
      "Integration Requirements Analysis",
      "API Fundamentals",
      "REST API Fundamentals",
      "Webhooks",
      "Third-Party Integrations",
      "Database Fundamentals",
      "SQL Fundamentals",
      "Data Mapping",
      "Data Flow Analysis",
      "Cloud Computing Fundamentals",
      "AWS Fundamentals",
      "Microsoft Azure Fundamentals",
      "Google Cloud Fundamentals",
      "Networking Fundamentals",
      "Cybersecurity Fundamentals",
      "Authentication and Authorization",
      "Identity and Access Management",
      "Data Privacy Awareness",
      "Compliance Requirements Awareness",
      "Scalability Assessment",
      "Performance Evaluation",
      "Product Demonstration",
      "Solution Demonstration",
      "Customer-Specific Demo Design",
      "Demo Storytelling",
      "Technical Presentation",
      "Executive Presentation",
      "Solution Value Communication",
      "Technical Storytelling",
      "Business Value Communication",
      "Value Proposition Development",
      "Proof of Concept (PoC)",
      "Proof of Value (PoV)",
      "PoC Planning",
      "PoC Execution",
      "PoC Success Criteria Definition",
      "Solution Validation",
      "RFP Analysis",
      "RFI Analysis",
      "RFP Response Management",
      "RFI Response Management",
      "Technical Compliance Matrix",
      "Technical Documentation",
      "Solution Documentation",
      "Architecture Diagrams",
      "Process Flow Diagrams",
      "Technical Whiteboarding",
      "Solution Workshops",
      "Workshop Facilitation",
      "Customer Training",
      "Customer Objection Handling",
      "Consultative Communication",
      "Active Listening",
      "Questioning Techniques",
      "Business Case Development",
      "ROI Analysis",
      "Total Cost of Ownership (TCO)",
      "Cost-Benefit Analysis",
      "Commercial Awareness",
      "Competitive Solution Analysis",
      "Market Research",
      "Industry Research",
      "Account Research",
      "Customer Relationship Management",
      "CRM Management",
      "Sales Pipeline Awareness",
      "Opportunity Qualification",
      "Sales Process Understanding",
      "Sales and Engineering Collaboration",
      "Product Team Collaboration",
      "Implementation Team Coordination",
      "Cross-Functional Collaboration",
      "Technical Handover",
      "Customer Expectation Management",
      "Scope Management",
      "Change Management Awareness",
      "Project Coordination",
      "Presentation Skills",
      "Analytical Thinking",
      "Critical Thinking",
      "Structured Problem Solving",
      "Strategic Thinking",
      "Business Acumen",
      "Technical Curiosity",
      "Decision Support",
      "Negotiation Support",
      "Conflict Resolution",
      "Time Management",
      "Prioritization",
      "Adaptability",
      "Attention to Detail",
      "Written Communication",
      "Verbal Communication",
      "Microsoft PowerPoint",
      "Google Slides",
      "Figma",
      "Miro",
      "Lucidchart",
      "Microsoft Visio",
      "Draw.io",
      "Salesforce",
      "HubSpot",
      "Microsoft Dynamics 365",
      "LinkedIn Sales Navigator",
      "Postman",
      "Swagger / OpenAPI",
      "Microsoft Excel",
      "Power BI",
      "Gong",
      "Loopio",
      "Responsive",
      "PandaDoc",
      "DocuSign",
      "Confluence",
      "Notion",
      "Zoom",
      "Microsoft Teams",
      "Loom",
      "Continuous Learning",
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
      crumb: "المبيعات والأعمال / استشارات الحلول",
      level: "المستوى المهني",
      title: "Solution Consultant",
      arabicTitle: "استشاري الحلول",
      intro:
        "استشاري الحلول هو متخصص يفهم التحديات والاحتياجات التجارية والتشغيلية للعميل، ثم يحولها إلى تصور لحل مناسب يربط بين أهداف الأعمال وقدرات المنتجات والتقنيات المتاحة. لا يقتصر دوره على عرض المنتج؛ بل يشارك في اكتشاف المشكلة وتحليل المتطلبات وتصميم الحل وتقديم العروض التوضيحية وتقييم الجدوى وإثبات المفهوم، بالتعاون مع فرق المبيعات والمنتج والهندسة والتنفيذ.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "ماذا يفعل استشاري الحلول؟",
      roleSummaryText:
        "يعمل استشاري الحلول على فهم طريقة عمل العميل والتحديات التي تواجهه والأهداف التي يريد تحقيقها. يجمع المتطلبات من أصحاب المصلحة، ويحلل العمليات الحالية، ويحدد الفجوات، ثم يقترح حلولًا مناسبة ويقارن بين البدائل من حيث القيمة والتكلفة والجدوى والمخاطر. وقد يشارك في تصميم الحلول التقنية أو التشغيلية، وإعداد العروض التوضيحية وورش العمل وتجارب إثبات المفهوم (PoC)، والرد على متطلبات RFP وRFI، وتنسيق الانتقال إلى فرق التنفيذ. يختلف العمق التقني للدور حسب القطاع ونوع الحل الذي تقدمه الشركة.",
      focus: "المحاور الأساسية للدور",
      focusItems: [
        "فهم أهداف العميل والتحديات التجارية والتشغيلية.",
        "إدارة جلسات اكتشاف الاحتياجات وجمع المتطلبات.",
        "تحليل العمليات الحالية وتحديد الفجوات وفرص التحسين.",
        "تحويل احتياجات الأعمال إلى متطلبات وحلول قابلة للتقييم.",
        "تصميم الحلول ومقارنة البدائل وتقييم الجدوى والمخاطر.",
        "إعداد العروض التوضيحية وورش العمل وتجارب إثبات المفهوم.",
        "توضيح القيمة التجارية والتكلفة والعائد المتوقع للحل.",
        "التنسيق بين العميل وفرق المبيعات والمنتج والهندسة والتنفيذ.",
      ],
      organize: "الفرق بين الأدوار القريبة",
      organizeText:
        "Solution Consultant يركز على فهم احتياجات العميل وربطها بحل مناسب، وقد يجمع بين التحليل التجاري والتصميم الوظيفي والمعرفة التقنية. Pre-Sales Consultant يعمل أيضًا قبل إتمام البيع، لكنه قد يركز بصورة أكبر على دعم دورة البيع والعروض والتقييم الفني. Sales Engineer يميل إلى عمق تقني أكبر في المنتج والتكاملات والاختبارات. Solution Architect يركز بدرجة أكبر على التصميم المعماري والتفاصيل التقنية للحل، بينما Implementation Consultant يتولى إعداد الحل وتنفيذه بعد البيع. تختلف الحدود والمسؤوليات بين الشركات والقطاعات.",
      sourceTitle: "مصادر التعلم والمتابعة",
      sourceHelp:
        "قنوات ومجتمعات ومصادر تساعدك على تطوير مهارات الاستشارات وتحليل احتياجات العملاء وتصميم الحلول.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل استشاري الحلول",
      dayIntro:
        "يجمع اليوم العملي بين البحث عن العميل، واكتشاف احتياجاته، وتحليل العمليات، وتصميم الحلول، والاجتماعات والعروض، والتنسيق مع الفرق الداخلية. تختلف الأولويات حسب حجم العميل ومرحلة الفرصة وطبيعة الحل.",
      junior: "مستوى مبتدئ",
      senior: "مستوى خبير",
      noDaysJunior: "لا توجد مهام يومية مضافة للمستوى المبتدئ حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى الخبير حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "هذا الدور مناسب لمن يجمع بين التفكير التحليلي وفهم الأعمال والقدرة على التواصل مع العملاء وتصميم الحلول. ليس من الضروري أن يكون كل Solution Consultant مبرمجًا؛ فمستوى المعرفة التقنية يتحدد وفق طبيعة المنتج والصناعة ومدى تعقيد الحل.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم حفظ تقدمك في هذا التخصص من خلال المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Solution Consulting",
      level: "Professional Level",
      title: "Solution Consultant",
      arabicTitle: "Solution Consultant",
      intro:
        "A Solution Consultant understands a customer's business and operational challenges, then translates them into a suitable solution that connects business objectives with available products and technologies. The role goes beyond product demonstrations: it includes problem discovery, requirements analysis, solution design, feasibility assessment, workshops, and proof-of-concept activities in collaboration with Sales, Product, Engineering, and Implementation teams.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge & Learning",
      tools: "Tools",
      practice: "Practical Training",
      dayTab: "A Day in the Role",
      roleSummary: "What Does a Solution Consultant Do?",
      roleSummaryText:
        "A Solution Consultant studies how a customer operates, the challenges they face, and the outcomes they want to achieve. The role involves gathering stakeholder requirements, analyzing current processes, identifying gaps, and recommending suitable solutions. Consultants compare alternatives based on business value, cost, feasibility, and risk. They may also contribute to solution design, product demonstrations, workshops, Proof of Concept (PoC) activities, RFP and RFI responses, and coordination with implementation teams. The required technical depth varies by industry and solution type.",
      focus: "Core Areas of Responsibility",
      focusItems: [
        "Understand customer objectives and business or operational challenges.",
        "Lead discovery sessions and gather stakeholder requirements.",
        "Analyze current processes and identify gaps and improvement opportunities.",
        "Translate business needs into assessable requirements and solutions.",
        "Design solutions, compare alternatives, and evaluate feasibility and risks.",
        "Prepare demonstrations, workshops, and Proof of Concept activities.",
        "Communicate business value, costs, and expected outcomes.",
        "Coordinate between customers and Sales, Product, Engineering, and Implementation teams.",
      ],
      organize: "How This Role Differs from Related Roles",
      organizeText:
        "A Solution Consultant focuses on understanding customer needs and connecting them to suitable solutions, combining business analysis, functional design, and technical knowledge. A Pre-Sales Consultant also works before the sale but may focus more directly on supporting the sales cycle, demonstrations, and technical evaluation. A Sales Engineer often has deeper technical involvement with products, integrations, and testing. A Solution Architect focuses more heavily on technical architecture and solution design, while an Implementation Consultant configures and delivers the solution after the sale. Responsibilities vary across companies and industries.",
      sourceTitle: "Learning & Reference Sources",
      sourceHelp:
        "Channels, communities, and resources for developing consulting, customer discovery, and solution design skills.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Solution Consultant",
      dayIntro:
        "The workday combines customer research, discovery, business process analysis, solution design, meetings, demonstrations, and coordination with internal teams. Priorities vary according to customer size, opportunity stage, and solution complexity.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the junior level yet.",
      noDaysSenior: "No daily tasks have been added for the senior level yet.",
      dayNumber: "Day",
      profileNote:
        "This role suits people who combine analytical thinking, business understanding, customer communication, and solution design. Not every Solution Consultant needs to be a programmer; the required technical depth depends on the product, industry, and complexity of the solution.",
      tabList: "Role Profile Sections",
      savingNote:
        "Your progress in this role is saved through the central engine.",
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
      "[Solution Consultant] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-solution-consultant",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Solution Consultant] Failed to register profile.");
    return;
  }

  console.info("[Solution Consultant] Profile registered successfully.");
})();
