(() => {
  "use strict";

  /* =========================================================
   * 1. Sales Engineer DATA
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
          title: "We The Sales Engineers",
          url: "https://www.youtube.com/@WeTheSalesEngineers",
          note: "قناة متخصصة في مهنة Sales Engineering، تعرض طبيعة الدور، والاجتماعات الفنية مع العملاء، ومهارات Discovery وProduct Demo، والتعامل مع الاعتراضات، والاستعداد للمقابلات المهنية.",
        },
        {
          id: "youtube-2",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "محتوى عن CRM وSales Cloud وSolution Selling وعروض المنتجات الرقمية، يساعدك على فهم كيفية ربط احتياجات العميل بالحلول التقنية.",
        },
        {
          id: "youtube-3",
          title: "Microsoft Mechanics",
          url: "https://www.youtube.com/@MicrosoftMechanics",
          note: "شروحات تقنية لمنتجات Microsoft وAzure وMicrosoft 365 والأمان والتكاملات، مفيدة لتطوير القدرة على شرح المنتجات والبنية التقنية للعملاء.",
        },
        {
          id: "youtube-4",
          title: "AWS Events",
          url: "https://www.youtube.com/@AWSEventsChannel",
          note: "عروض تقنية ودراسات حالات وشرح لحلول AWS، تساعد Sales Engineer العامل في Cloud وInfrastructure على فهم المعمارية وتقديم الحلول للعملاء.",
        },
        {
          id: "youtube-5",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@googlecloudtech",
          note: "محتوى عن Cloud Architecture وData وAI وSecurity وDevOps، مناسب لفهم التقنيات التي قد تحتاج إلى شرحها أو ربطها بمتطلبات العملاء.",
        },
        {
          id: "youtube-6",
          title: "Cisco",
          url: "https://www.youtube.com/@Cisco",
          note: "شروحات وعروض عن Networking وCybersecurity وInfrastructure وEnterprise Solutions، مفيدة لمن يعمل في مبيعات الحلول والشبكات.",
        },
        {
          id: "youtube-7",
          title: "Gong",
          url: "https://www.youtube.com/@Gongio",
          note: "محتوى عن محادثات البيع وتحليل اجتماعات العملاء وDiscovery وObjection Handling، يساعدك على تحسين التواصل والتأثير أثناء الاجتماعات الفنية.",
        },
        {
          id: "youtube-8",
          title: "Demo2Win",
          url: "https://www.youtube.com/results?search_query=Demo2Win+Sales+Engineering",
          note: "مواد عن تقديم Product Demos بطريقة منظمة، وربط خصائص المنتج بمشكلات العميل، وتحويل العرض التقني إلى تجربة مقنعة.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "متابعة أخبار حلول CRM وSalesforce والمنتجات والتحديثات والفعاليات التقنية.",
        },
        {
          id: "facebook-2",
          title: "AWS",
          url: "https://www.facebook.com/amazonwebservices/",
          note: "محتوى عن الخدمات السحابية وحالات الاستخدام والتقنيات التي يمكن تقديمها للعملاء.",
        },
        {
          id: "facebook-3",
          title: "Microsoft Azure",
          url: "https://www.facebook.com/MicrosoftAzure/",
          note: "متابعة حلول Azure والبنية السحابية والتكامل والأمان وتطبيقات المؤسسات.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "متابعة محتوى المنتجات وتجارب العملاء والتقنيات التجارية.",
        },
        {
          id: "instagram-2",
          title: "AWS",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "محتوى مرئي عن Cloud وAI وInfrastructure واستخدامات الخدمات السحابية.",
        },
        {
          id: "instagram-3",
          title: "Microsoft",
          url: "https://www.instagram.com/microsoft/",
          note: "متابعة المنتجات والحلول التقنية والتحديثات التي قد تحتاج إلى معرفتها عند التعامل مع عملاء المؤسسات.",
        },
        {
          id: "instagram-4",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "محتوى عن التواصل مع العملاء وتحسين اجتماعات البيع وإدارة المحادثات التجارية.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "محتوى قصير عن حلول Salesforce والتقنيات التجارية واستخدامات CRM.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "محتوى سريع عن المنتجات والتقنيات والابتكارات الرقمية.",
        },
        {
          id: "tiktok-3",
          title: "AWS",
          url: "https://www.tiktok.com/@amazonwebservices",
          note: "محتوى عن الخدمات السحابية وحالات الاستخدام والتقنيات الحديثة.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "North American Association of Sales Engineers (NAASE)",
          url: "https://sales-engineering.org/",
          note: "جمعية مهنية متخصصة في Sales Engineering، توفر مجتمعًا مهنيًا وموارد تعليمية ودورات وفرصًا للتواصل والتطوير المهني.",
        },
        {
          id: "community-2",
          title: "PreSales Collective",
          url: "https://www.presalescollective.com/",
          note: "مجتمع متخصص في Pre-Sales وSolutions Engineering، يناقش Discovery وDemo وPoC وإدارة الفرص والتطور المهني.",
        },
        {
          id: "community-3",
          title: "PATH Foundation",
          url: "https://www.buildwithpath.org/",
          note: "مبادرة غير ربحية لدعم الراغبين في دخول مجال Sales Engineering، من خلال الإرشاد والتدريب والموارد والمجتمع المهني.",
        },
        {
          id: "community-4",
          title: "Reddit — Sales Engineers",
          url: "https://www.reddit.com/r/salesengineers/",
          note: "مجتمع للنقاش حول طبيعة العمل والمقابلات والمهارات التقنية والرواتب والتحديات اليومية في المهنة.",
        },
        {
          id: "community-5",
          title: "Salesforce Trailblazer Community",
          url: "https://trailhead.salesforce.com/community",
          note: "مجتمع لمستخدمي Salesforce والمتخصصين في حلولها، لتبادل الخبرات والأسئلة التقنية والتطبيقات العملية.",
        },
        {
          id: "community-6",
          title: "AWS Community",
          url: "https://aws.amazon.com/developer/community/",
          note: "مجتمع تقني للتعلم وتبادل الخبرات حول AWS وCloud Architecture والتطبيقات والتكاملات.",
        },
        {
          id: "community-7",
          title: "Microsoft Tech Community",
          url: "https://techcommunity.microsoft.com/",
          note: "مجتمع للنقاش الفني حول منتجات Microsoft وAzure وSecurity وInfrastructure وحلول المؤسسات.",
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
        title: "NAASE — Sales Engineering Resources",
        url: "https://sales-engineering.org/",
        note: "مرجع مهني متخصص في Sales Engineering، يضم مواد تعليمية ودورات ومقالات وموارد تساعدك على فهم المهنة وتطوير مهاراتك.",
      },
      {
        id: "knowledge-2",
        title: "NAASE — Sales Engineer Courses",
        url: "https://sales-engineering.org/sales-engineer-courses/",
        note: "دليل دورات متخصصة في مهارات Sales Engineer مثل تقديم العروض الفنية، وDiscovery، والتواصل مع العملاء، وشرح الحلول التقنية.",
      },
      {
        id: "knowledge-3",
        title: "We The Sales Engineers",
        url: "https://wethesalesengineers.com/",
        note: "محتوى تعليمي ومقابلات مع Sales Engineers حول طبيعة الدور، وبناء الخبرة التقنية، وإدارة اجتماعات العملاء، وتقديم الحلول.",
      },
      {
        id: "knowledge-4",
        title: "PreSales Collective",
        url: "https://www.presalescollective.com/",
        note: "موارد ومقالات وفعاليات متخصصة في Solution Engineering وPre-Sales، مع تركيز على اكتشاف الاحتياجات والعروض الفنية وإدارة الفرص.",
      },
      {
        id: "knowledge-5",
        title: "Build With PATH — Sales Engineering Resources",
        url: "https://www.buildwithpath.org/",
        note: "موارد إرشادية وبرامج تطوير وإرشاد مهني للراغبين في دخول Sales Engineering، مع تطبيقات تساعد على الاستعداد للمقابلات والعمل الفعلي.",
      },
      {
        id: "knowledge-6",
        title: "Mastering Technical Sales",
        url: "https://www.artechhouse.com/",
        note: "كتاب John Care وAron Bohlig بعنوان Mastering Technical Sales: The Sales Engineer's Handbook. يغطي Technical Discovery وRFP وBusiness Value وProduct Demo وWhiteboarding وPoC وإدارة الفرص الفنية.",
      },
      {
        id: "knowledge-7",
        title: "Great Demo!",
        url: "https://www.greatdemo.com/",
        note: "مرجع لتعلم تصميم وتقديم عروض المنتجات بطريقة تركز على احتياجات العميل والنتائج التي يريد تحقيقها، بدلًا من استعراض الخصائص بصورة عشوائية.",
      },
      {
        id: "knowledge-8",
        title: "Salesforce Trailhead",
        url: "https://trailhead.salesforce.com/",
        note: "منصة تعليمية لتعلم CRM وSales Cloud وإدارة العملاء والبيانات وسير العمل، مع وحدات تطبيقية وشارات تعليمية.",
      },
      {
        id: "knowledge-9",
        title: "Microsoft Learn",
        url: "https://learn.microsoft.com/",
        note: "مصدر رسمي لتعلم Azure وMicrosoft 365 وSecurity وNetworking وCloud Architecture، مع مسارات تعليمية ووثائق تقنية.",
      },
      {
        id: "knowledge-10",
        title: "AWS Skill Builder",
        url: "https://skillbuilder.aws/",
        note: "منصة تعليمية رسمية لتعلم خدمات AWS وCloud Fundamentals وArchitecture وSecurity والتطبيقات العملية.",
      },
      {
        id: "knowledge-11",
        title: "Google Cloud Skills Boost",
        url: "https://www.cloudskillsboost.google/",
        note: "مسارات تعليمية ومختبرات عملية لتعلم Google Cloud وInfrastructure وData وAI وCloud Security.",
      },
      {
        id: "knowledge-12",
        title: "Cisco Learning Network",
        url: "https://learningnetwork.cisco.com/",
        note: "مرجع لتعلم Networking وRouting وSwitching وSecurity وتقنيات الشبكات، خصوصًا لمن يعمل في بيع الحلول والبنية التحتية.",
      },
      {
        id: "knowledge-13",
        title: "AWS Well-Architected Framework",
        url: "https://aws.amazon.com/architecture/well-architected/",
        note: "إطار لتقييم جودة تصميم الحلول السحابية من حيث الأمان والموثوقية والأداء والتكلفة والاستدامة والتميز التشغيلي.",
      },
      {
        id: "knowledge-14",
        title: "Microsoft Cloud Adoption Framework",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
        note: "دليل لفهم تخطيط تبني الخدمات السحابية وتنظيم الانتقال والتشغيل والحوكمة، ويساعد على مناقشة احتياجات المؤسسات.",
      },
      {
        id: "knowledge-15",
        title: "Postman Learning Center",
        url: "https://learning.postman.com/",
        note: "تعلم أساسيات APIs واختبار الطلبات والاستجابات والمصادقة والتوثيق، وهي معرفة مهمة عند مناقشة تكامل الأنظمة مع العملاء.",
      },
      {
        id: "knowledge-16",
        title: "Swagger Documentation",
        url: "https://swagger.io/docs/",
        note: "مرجع لفهم OpenAPI وتوثيق واجهات API وقراءة Endpoints وParameters وResponses، مما يساعد في تقييم متطلبات التكامل.",
      },
      {
        id: "knowledge-17",
        title: "HubSpot Academy",
        url: "https://academy.hubspot.com/",
        note: "دورات في Inbound Sales وCRM وDiscovery وCustomer Engagement، لتطوير الجانب التجاري والتواصلي المكمل للخبرة التقنية.",
      },
      {
        id: "knowledge-18",
        title: "Gong Resources",
        url: "https://www.gong.io/resources/",
        note: "مقالات ومواد عن تحليل محادثات البيع، وتحسين Discovery Calls، وفهم اعتراضات العملاء، وتطوير التعاون بين فرق المبيعات.",
      },
      {
        id: "knowledge-19",
        title: "Harvard Business Review",
        url: "https://hbr.org/",
        note: "مقالات ودراسات عن B2B Sales وDecision Making وNegotiation وBusiness Strategy وCustomer Relationships، لتطوير فهم الجانب التجاري للصفقات.",
      },
      {
        id: "knowledge-20",
        title: "Awesome Sales Engineer",
        url: "https://github.com/vladar107/awesome-sales-engineer",
        note: "قائمة مجمعة لمراجع وكتب وأدوات ومصادر عن Sales Engineering، تشمل Discovery وDemo Delivery وObjection Handling وPoC والتواصل المهني.",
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
          title: "Technical Sales Discovery",
          year: null,
          url: "",
          note: "إدارة جلسات Discovery مع العميل لفهم المشكلة التجارية والاحتياجات التقنية والأنظمة الحالية والقيود والنتائج التي يتوقع تحقيقها من الحل.",
        },
        {
          id: "before-2",
          title: "Requirements Gathering",
          year: null,
          url: "",
          note: "جمع وتحليل المتطلبات الوظيفية وغير الوظيفية، وتحديد احتياجات الأداء والأمان والتكامل وقابلية التوسع وتجربة المستخدم.",
        },
        {
          id: "before-3",
          title: "Technical Qualification",
          year: null,
          url: "",
          note: "تقييم مدى ملاءمة الحل تقنيًا لبيئة العميل، والتحقق من البنية الحالية والأنظمة المستخدمة والميزانية والقيود الفنية والموارد المطلوبة.",
        },
        {
          id: "before-4",
          title: "Solution Architecture Design",
          year: null,
          url: "",
          note: "تصميم التصور التقني للحل وتحديد مكوناته والخدمات وقواعد البيانات والأنظمة المتصلة وطريقة انتقال البيانات بينها.",
        },
        {
          id: "before-5",
          title: "System Integration Planning",
          year: null,
          url: "",
          note: "تحديد كيفية ربط الحل بأنظمة العميل الحالية، مثل CRM وERP وPayment Gateways وIdentity Providers، وتوثيق واجهات التكامل ومتطلبات المصادقة وتبادل البيانات.",
        },
        {
          id: "before-6",
          title: "API & Integration Assessment",
          year: null,
          url: "",
          note: "فحص واجهات API المتاحة وتقييم طرق Authentication وEndpoints وRequest/Response Formats وRate Limits لتحديد إمكانية التكامل مع أنظمة العميل.",
        },
        {
          id: "before-7",
          title: "Cloud & Infrastructure Assessment",
          year: null,
          url: "",
          note: "تقييم متطلبات الاستضافة والبنية السحابية والشبكات والتخزين والموارد الحاسوبية، واختيار البيئة المناسبة لطبيعة الحل.",
        },
        {
          id: "before-8",
          title: "Security & Compliance Assessment",
          year: null,
          url: "",
          note: "مراجعة متطلبات أمن المعلومات والخصوصية والصلاحيات والتشفير والنسخ الاحتياطي والامتثال للمعايير التي يشترطها العميل.",
        },
        {
          id: "before-9",
          title: "Solution Demonstration",
          year: null,
          url: "",
          note: "تجهيز وتنفيذ Demo يوضح كيف يعالج الحل مشكلات العميل باستخدام سيناريوهات واقعية مرتبطة بعملياته، بدلًا من استعراض الخصائص بشكل منفصل.",
        },
        {
          id: "before-10",
          title: "Proof of Concept (PoC)",
          year: null,
          url: "",
          note: "تنفيذ تجربة تقنية محدودة للتحقق من إمكانية عمل الحل في ظروف قريبة من بيئة العميل، واختبار التكاملات والأداء والمتطلبات الأساسية قبل اتخاذ قرار الشراء.",
        },
        {
          id: "before-11",
          title: "Technical Proposal Development",
          year: null,
          url: "",
          note: "إعداد العرض الفني الذي يشرح المشكلة والحل المقترح والـArchitecture والمكونات والتكاملات والمتطلبات والقيود وخطة التنفيذ.",
        },
        {
          id: "before-12",
          title: "RFP & RFI Response",
          year: null,
          url: "",
          note: "تحليل طلبات العروض والمعلومات، وتنسيق الإجابات الفنية مع فرق Engineering وProduct وSecurity وLegal، والتأكد من دقة الوعود والالتزامات المقدمة للعميل.",
        },
        {
          id: "before-13",
          title: "Technical Compliance Matrix",
          year: null,
          url: "",
          note: "إنشاء جدول يقارن متطلبات العميل بالقدرات الفعلية للحل، وتصنيف كل متطلب إلى Supported أو Partially Supported أو Not Supported مع توضيح الأدلة والقيود.",
        },
        {
          id: "before-14",
          title: "Competitive Technical Analysis",
          year: null,
          url: "",
          note: "مقارنة الحلول المنافسة من حيث Architecture والتكاملات والأمان والأداء وقابلية التوسع والتكلفة، وتوضيح نقاط القوة والاختلاف دون ادعاءات غير مثبتة.",
        },
        {
          id: "before-15",
          title: "Technical Objection Handling",
          year: null,
          url: "",
          note: "التعامل مع اعتراضات العميل التقنية المتعلقة بالأمان والأداء والتكامل والتكلفة والتوافق، من خلال إجابات موثقة أو اختبارات عملية.",
        },
        {
          id: "before-16",
          title: "Total Cost of Ownership (TCO)",
          year: null,
          url: "",
          note: "تقدير التكلفة الكلية لامتلاك الحل، بما يشمل التراخيص والاستضافة والتنفيذ والتكامل والصيانة والتدريب والتشغيل.",
        },
        {
          id: "before-17",
          title: "Return on Investment (ROI)",
          year: null,
          url: "",
          note: "توضيح العائد المتوقع من تطبيق الحل مقارنة بتكاليفه، من خلال تقدير التوفير في الوقت والتشغيل والتكاليف أو الزيادة المحتملة في الإيرادات.",
        },
        {
          id: "before-18",
          title: "Technical Risk Assessment",
          year: null,
          url: "",
          note: "تحديد المخاطر المحتملة أثناء التكامل والتنفيذ والتشغيل، مثل قيود الأنظمة القديمة ومشكلات نقل البيانات والأمان والأداء والاعتماد على خدمات خارجية.",
        },
        {
          id: "before-19",
          title: "Implementation & Handover Planning",
          year: null,
          url: "",
          note: "تحديد نطاق التنفيذ والاعتماديات والمراحل والمسؤوليات، وتسليم المعلومات الفنية المتفق عليها إلى فرق Project Management وEngineering وImplementation بعد إغلاق الصفقة.",
        },
        {
          id: "before-20",
          title: "Technical Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الفرص التي نجحت في اجتياز التقييم الفني أو مرحلة PoC من إجمالي الفرص التي خضعت للتقييم الفني.",
        },
        {
          id: "before-21",
          title: "PoC Success Rate",
          year: null,
          url: "",
          note: "قياس نسبة تجارب إثبات المفهوم التي حققت معايير النجاح المتفق عليها مع العميل من إجمالي تجارب PoC المنفذة.",
        },
        {
          id: "before-22",
          title: "Demo-to-Opportunity Conversion",
          year: null,
          url: "",
          note: "قياس نسبة العروض التوضيحية التي تحولت إلى فرص تجارية مؤهلة، لتقييم مدى ارتباط الـDemo باحتياجات العملاء الفعلية.",
        },
        {
          id: "before-23",
          title: "RFP Response Time",
          year: null,
          url: "",
          note: "قياس الوقت المستغرق لإعداد ومراجعة وتسليم الردود الفنية على طلبات العروض والاستبيانات، مع الحفاظ على دقة الإجابات.",
        },
        {
          id: "before-24",
          title: "Solution Adoption & Fit",
          year: null,
          url: "",
          note: "تقييم مدى توافق الحل مع بيئة العميل واحتياجاته، ومتابعة الملاحظات الفنية بعد التجربة لتحديد فجوات المنتج ومخاطر التنفيذ.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد العروض الفنية والتجارية وSolution Presentations وArchitecture Slides وExecutive Presentations.",
        },
        {
          id: "tool-2",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "رسم Solution Architecture وNetwork Diagrams وProcess Flows وSystem Integration Diagrams لتوضيح تصميم الحل.",
        },
        {
          id: "tool-3",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة حسابات العملاء والفرص ومراحل البيع والأنشطة، ومتابعة المعلومات التي يحتاجها Sales Engineer للتحضير للاجتماعات والتنسيق مع فريق المبيعات.",
        },
        {
          id: "tool-4",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إدارة توقيع المستندات والاتفاقيات والعروض المعتمدة إلكترونيًا بالتنسيق مع المبيعات والفرق القانونية.",
        },
        {
          id: "tool-5",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق المتطلبات الفنية وSolution Designs وMeeting Notes وقرارات الاجتماعات وقاعدة المعرفة الخاصة بالفريق.",
        },
        {
          id: "tool-6",
          title: "AWS Management Console",
          year: 2006,
          url: "https://console.aws.amazon.com/",
          note: "استكشاف الخدمات السحابية وإعداد بيئات تجريبية ومراجعة الموارد، عند العمل مع حلول AWS وCloud Infrastructure.",
        },
        {
          id: "tool-7",
          title: "Google Slides",
          year: 2007,
          url: "https://workspace.google.com/products/slides/",
          note: "إنشاء العروض التقديمية ومشاركتها والتعاون مع فريق المبيعات والهندسة في تجهيز محتوى الاجتماعات.",
        },
        {
          id: "tool-8",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "مراجعة مستودعات الأكواد والأمثلة التقنية وملفات التكامل، ومشاركة نماذج PoC والتعاون مع فرق الهندسة.",
        },
        {
          id: "tool-9",
          title: "Microsoft Azure Portal",
          year: 2010,
          url: "https://portal.azure.com/",
          note: "إدارة واستعراض موارد Azure والخدمات السحابية والهوية والتكاملات، واستخدام بيئات تجريبية لشرح الحلول للعملاء.",
        },
        {
          id: "tool-10",
          title: "Lucidchart",
          year: 2010,
          url: "https://www.lucidchart.com/",
          note: "إنشاء مخططات الأنظمة وتدفق البيانات والبنية التقنية وخرائط العمليات، ومشاركتها مع العملاء والفرق الداخلية.",
        },
        {
          id: "tool-11",
          title: "Zoom",
          year: 2011,
          url: "https://zoom.us/",
          note: "إدارة اجتماعات العملاء والعروض الفنية عن بُعد ومشاركة الشاشة وتسجيل الجلسات وفق سياسات الشركة.",
        },
        {
          id: "tool-12",
          title: "Draw.io (diagrams.net)",
          year: 2011,
          url: "https://www.drawio.com/",
          note: "أداة لرسم Architecture Diagrams وNetwork Diagrams وFlowcharts، مناسبة لتوضيح الحلول والتكاملات بصريًا.",
        },
        {
          id: "tool-13",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "تنظيم جلسات Discovery وTechnical Workshops ورسم Customer Workflows وSolution Mapping والتعاون مع أصحاب المصلحة.",
        },
        {
          id: "tool-14",
          title: "PandaDoc",
          year: 2011,
          url: "https://www.pandadoc.com/",
          note: "إعداد ومشاركة المقترحات التجارية والفنية والمستندات المرتبطة بالصفقات، ومتابعة اعتمادها.",
        },
        {
          id: "tool-15",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وفحص Requests وResponses وAuthentication، والتحقق من إمكانيات التكامل أثناء التقييم الفني أو PoC.",
        },
        {
          id: "tool-16",
          title: "Google Cloud Console",
          year: 2012,
          url: "https://console.cloud.google.com/",
          note: "استكشاف خدمات Google Cloud وإعداد المشاريع والموارد التجريبية وفهم إمكانيات البنية السحابية.",
        },
        {
          id: "tool-17",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "تشغيل تطبيقات وخدمات داخل Containers لتجهيز بيئات اختبار وPoC قابلة للتكرار عند الحاجة.",
        },
        {
          id: "tool-18",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الشركات وصناع القرار والأدوار التقنية، وفهم هيكل العميل وتحديد الأشخاص المناسبين للاجتماعات الفنية.",
        },
        {
          id: "tool-19",
          title: "Loopio",
          year: 2014,
          url: "https://loopio.com/",
          note: "إدارة الردود على RFP وRFI وQuestionnaires، وإعادة استخدام الإجابات المعتمدة وتنظيم التعاون بين الفرق المسؤولة.",
        },
        {
          id: "tool-20",
          title: "HubSpot Sales Hub",
          year: 2014,
          url: "https://www.hubspot.com/products/sales",
          note: "إدارة جهات الاتصال والصفقات والاجتماعات وسجل تواصل العملاء، ومتابعة مراحل الفرص بالتعاون مع Sales Representatives.",
        },
        {
          id: "tool-21",
          title: "Apollo.io",
          year: 2015,
          url: "https://www.apollo.io/",
          note: "البحث عن الشركات وجهات الاتصال وتنظيم بيانات العملاء المحتملين، لدعم أبحاث الحسابات وتحضير الفرص بالتعاون مع المبيعات.",
        },
        {
          id: "tool-22",
          title: "Swagger Editor",
          year: 2015,
          url: "https://editor.swagger.io/",
          note: "قراءة وإنشاء وتعديل مواصفات OpenAPI، وفهم واجهات التكامل ونقاط النهاية والبيانات المطلوبة.",
        },
        {
          id: "tool-23",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "فحص ملفات الإعدادات وJSON وAPI Examples وتشغيل نماذج تقنية بسيطة، وفق مستوى البرمجة المطلوب في المجال.",
        },
        {
          id: "tool-24",
          title: "Responsive",
          year: 2015,
          url: "https://www.responsive.io/",
          note: "منصة لإدارة RFP وRFI وSecurity Questionnaires، وتنسيق الإجابات والمراجعات والموافقات قبل إرسال العروض.",
        },
        {
          id: "tool-25",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة علاقات العملاء والفرص التجارية ومعلومات الحسابات، خاصة في بيئات المؤسسات التي تعتمد على منظومة Microsoft. اسم Dynamics 365 ظهر في 2016، بينما تعود جذور Dynamics CRM إلى فترة أقدم.",
        },
        {
          id: "tool-26",
          title: "Loom",
          year: 2016,
          url: "https://www.loom.com/",
          note: "تسجيل شروحات مرئية قصيرة للمنتج أو الحل أو خطوات استخدام معينة، ومشاركتها مع العملاء والفرق.",
        },
        {
          id: "tool-27",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم ملاحظات العملاء وسيناريوهات العروض الفنية وقوائم الأسئلة والمهام ومراجع الحلول في مساحة عمل مشتركة.",
        },
        {
          id: "tool-28",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "التواصل مع العملاء والفرق الداخلية وتنظيم الاجتماعات الفنية ومشاركة المستندات ومتابعة المهام.",
        },
        {
          id: "tool-29",
          title: "Supademo",
          year: 2022,
          url: "https://supademo.com/",
          note: "إنشاء عروض تفاعلية توضح خطوات استخدام المنتج، ومشاركة تجربة Demo ذاتية يمكن للعميل استكشافها دون اجتماع مباشر.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل تسجيلات ومحادثات اجتماعات البيع باستخدام AI لاستخراج احتياجات العملاء والاعتراضات والأسئلة المتكررة، ومساعدة Sales Engineer على تحسين العروض والاجتماعات الفنية.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل متطلبات العملاء وشرح التقنيات واقتراح أسئلة Discovery وإعداد مسودات العروض الفنية ومراجعة API Examples وتلخيص مستندات RFP. يجب التحقق من المخرجات التقنية قبل تقديمها للعميل.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات الفنية الطويلة وملفات Architecture وRFP وSecurity Questionnaires، واستخراج المتطلبات والتناقضات وتجهيز مسودات الإجابات والمقترحات الفنية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المتطلبات الفنية وتلخيص المعلومات وإعداد محتوى العروض والاجتماعات، والاستفادة من التكامل مع أدوات Google Workspace عند توفره.",
        },
        {
          id: "ai-5",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة في تلخيص اجتماعات Teams وتجهيز عروض PowerPoint وتحليل بيانات Excel وصياغة مستندات Word، بالاعتماد على سياق العمل والملفات المتاحة وفق صلاحيات المؤسسة.",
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
        title: "Analyze a Target Customer Account",
        note: "اختر شركة محتملة كعميل، واجمع معلومات عن نشاطها وحجمها وصناعتها وأنظمتها التقنية الحالية. حدد التحديات التي قد تواجهها، والمنتجات أو الحلول التي يمكن أن تناسبها، والأشخاص الذين يجب إشراكهم في النقاش الفني.",
      },
      {
        id: "practice-2",
        title: "Build a Technical Customer Profile",
        note: "أنشئ ملفًا تقنيًا للعميل يتضمن البنية التحتية، والأنظمة المستخدمة، وقواعد البيانات، والبيئة السحابية أو المحلية، والتكاملات، ومتطلبات الأمان، وحجم المستخدمين. ميّز بين المعلومات المؤكدة والافتراضات التي تحتاج إلى تحقق.",
      },
      {
        id: "practice-3",
        title: "Prepare a Technical Discovery Questionnaire",
        note: "اكتب أسئلة لاجتماع Discovery تغطي الوضع التقني الحالي، والمشكلات، وحجم البيانات، والأداء، والتكاملات، والأمان، وقابلية التوسع، والميزانية، والجدول الزمني. اجعل الأسئلة تساعد على اكتشاف السبب الحقيقي للمشكلة.",
      },
      {
        id: "practice-4",
        title: "Conduct a Technical Discovery Meeting",
        note: "نفّذ محاكاة اجتماع مع عميل وفريقه التقني. استكشف الأنظمة الحالية، وطريقة تدفق البيانات، والتحديات، والقيود، ثم لخّص ما فهمته واطلب تأكيد العميل قبل اقتراح أي تصميم.",
      },
      {
        id: "practice-5",
        title: "Translate Business Needs into Technical Requirements",
        note: "خذ طلبًا تجاريًا مثل تقليل وقت معالجة الطلبات، وحوّله إلى متطلبات تقنية قابلة للتقييم. حدد الوظائف المطلوبة، والأداء، والتكاملات، والصلاحيات، والأمان، ومعايير قبول الحل.",
      },
      {
        id: "practice-6",
        title: "Assess Technical Product Fit",
        note: "قارن متطلبات العميل بإمكانيات المنتج الفعلية. أنشئ جدولًا يوضح المتطلبات المدعومة، والمدعومة جزئيًا، وغير المدعومة، والتي تحتاج إلى اختبار أو تكامل إضافي. لا تعتبر كل طلب قابلًا للتنفيذ تلقائيًا.",
      },
      {
        id: "practice-7",
        title: "Design a Solution Architecture",
        note: "صمّم مخططًا تقنيًا يوضح مكونات الحل، والخدمات، وقواعد البيانات، والمستخدمين، وتدفق البيانات، والتكاملات. استخدم Draw.io أو Visio أو Lucidchart، وراجع التصميم مع الفريق الهندسي قبل تقديمه باعتباره تصميمًا قابلًا للتنفيذ.",
      },
      {
        id: "practice-8",
        title: "Build a Network Architecture Diagram",
        note: "أنشئ مخطط شبكة لعميل افتراضي يوضح Routers وSwitches وFirewalls وServers وCloud Services وNetwork Segments. وضّح مسارات الاتصال والاعتماديات ونقاط الأمان الأساسية.",
      },
      {
        id: "practice-9",
        title: "Evaluate a Cloud Infrastructure Scenario",
        note: "حلّل احتياجات شركة تريد نقل تطبيقاتها إلى Cloud. قارن بين Public Cloud وPrivate Cloud وHybrid Cloud، وقيّم التكلفة والأمان والأداء والتوسع وإدارة البيانات والاعتماديات التشغيلية.",
      },
      {
        id: "practice-10",
        title: "Test a REST API with Postman",
        note: "اختر API تجريبية، ونفّذ GET وPOST وPUT وDELETE، واختبر Headers وParameters وAuthentication وRequest Body. راجع Status Codes وResponse Body ووقت الاستجابة، ووثّق النتائج والمشكلات.",
      },
      {
        id: "practice-11",
        title: "Explain an API Integration Architecture",
        note: "صمّم سيناريو يربط نظام CRM بمنصة أخرى عبر REST API. وضّح Endpoints وآلية المصادقة وتبادل JSON ومعالجة الأخطاء والـRate Limits، وحدد ما يحتاج إلى تطوير أو إعداد من جانب كل نظام.",
      },
      {
        id: "practice-12",
        title: "Evaluate Database Requirements",
        note: "ادرس متطلبات عميل يحتاج إلى تخزين بيانات تشغيلية وتقارير. قارن بين أنواع قواعد البيانات المناسبة، وراجع حجم البيانات والقراءة والكتابة والفهرسة والنسخ الاحتياطي والصلاحيات، ثم وضّح سبب اختيارك.",
      },
      {
        id: "practice-13",
        title: "Prepare a Technical Product Demo",
        note: "أنشئ سيناريو Demo يوضح مشكلة العميل ثم يعرض كيف يحل المنتج هذه المشكلة. جهّز بيانات تجريبية وخطوات واضحة، واختبر الحسابات والاتصال والخصائص قبل تقديم العرض.",
      },
      {
        id: "practice-14",
        title: "Deliver a Live Technical Demonstration",
        note: "قدّم عرضًا مباشرًا أمام عميل افتراضي. اشرح المعمارية والوظائف والتكاملات، واعرض حالة استخدام واقعية، وأجب عن الأسئلة الفنية. سجّل أي سؤال لا تملك له إجابة مؤكدة بدلًا من التخمين.",
      },
      {
        id: "practice-15",
        title: "Build a Reusable Demo Environment",
        note: "جهّز بيئة Demo مستقلة عن بيئة الإنتاج، تحتوي على بيانات تجريبية وحسابات بأدوار مختلفة وسيناريوهات استخدام. وثّق طريقة إعادة ضبط البيئة وتجهيزها قبل كل اجتماع.",
      },
      {
        id: "practice-16",
        title: "Create a Proof of Concept Plan",
        note: "ضع خطة PoC لاختبار قدرة الحل على تلبية احتياج محدد. اكتب الهدف والنطاق والبيانات والبيئة والمدة والمسؤوليات ومعايير النجاح، وحدد بوضوح ما هو خارج نطاق التجربة.",
      },
      {
        id: "practice-17",
        title: "Execute a Technical Proof of Concept",
        note: "نفّذ نموذجًا تجريبيًا محدودًا باستخدام بيئة اختبار معتمدة. اختبر حالة الاستخدام الأساسية، وقِس النتائج، ووثّق الأداء والقيود والأخطاء، ثم قدم تقريرًا يوضح مدى تحقق معايير النجاح.",
      },
      {
        id: "practice-18",
        title: "Prepare an RFP Technical Response",
        note: "حلّل وثيقة RFP واستخرج المتطلبات التقنية، ثم أنشئ Compliance Matrix تربط كل متطلب بقدرة المنتج والدليل وحالة التوافق والمسؤول عن التحقق. راجع الإجابات مع Engineering وSecurity قبل اعتمادها.",
      },
      {
        id: "practice-19",
        title: "Prepare an RFI Response",
        note: "تدرّب على الرد على RFI يتضمن أسئلة عن المنتج والمعمارية والأمان والتكامل والدعم الفني. قدم إجابات مباشرة وموثقة، وافصل بين القدرات المتاحة حاليًا والقدرات التي تحتاج إلى تأكيد.",
      },
      {
        id: "practice-20",
        title: "Create a Technical Compliance Matrix",
        note: "أنشئ جدولًا يحتوي على Requirement وTechnical Capability وCompliance Status وEvidence وComments. استخدم حالات مثل Fully Compliant وPartially Compliant وNot Compliant وRequires Validation لتوضيح الموقف بدقة.",
      },
      {
        id: "practice-21",
        title: "Calculate Total Cost of Ownership",
        note: "أنشئ نموذجًا لحساب TCO يتضمن تراخيص المنتج، والبنية التحتية، والتكاملات، والتطبيق، والتدريب، والصيانة، والدعم، والتشغيل. قارن بين بديلين على فترة زمنية واحدة مع توضيح الافتراضات.",
      },
      {
        id: "practice-22",
        title: "Build a Technical ROI Model",
        note: "اربط تكلفة الحل بنتائج قابلة للقياس مثل تقليل ساعات العمل أو خفض الأعطال أو زيادة الإنتاجية. احسب العائد وفترة الاسترداد باستخدام بيانات العميل أو افتراضات موضحة، ولا تقدم التوقعات كأنها نتائج مضمونة.",
      },
      {
        id: "practice-23",
        title: "Compare Competing Technical Solutions",
        note: "قارن بين منتجك وحل منافس وفق الأداء والأمان والتكامل وقابلية التوسع وسهولة الإدارة والتكلفة الكلية. استخدم متطلبات العميل كمعايير للمقارنة، وتجنب الادعاءات غير المثبتة عن المنافس.",
      },
      {
        id: "practice-24",
        title: "Handle a Technical Objection",
        note: "تدرّب على الرد على اعتراض مثل أن المنتج لا يدعم بروتوكولًا معينًا أو أن العميل يخشى ضعف الأداء. افهم سبب الاعتراض، واطلب التفاصيل، ثم قدم دليلًا أو اختبارًا أو بديلًا تقنيًا معتمدًا.",
      },
      {
        id: "practice-25",
        title: "Troubleshoot an API Integration Failure",
        note: "أنشئ سيناريو يفشل فيه التكامل بين نظامين. افحص Authentication وEndpoint وHeaders وPayload وResponse Codes وLogs، وحدد هل السبب من الشبكة أو الصلاحيات أو البيانات أو الخدمة المستقبلة.",
      },
      {
        id: "practice-26",
        title: "Prepare a Security Architecture Discussion",
        note: "جهّز شرحًا تقنيًا عن Authentication وAuthorization وEncryption وNetwork Security وAudit Logs وBackup. اربط كل عنصر بمتطلبات العميل، واستعن بفريق الأمن لتأكيد الضوابط والشهادات والامتثال.",
      },
      {
        id: "practice-27",
        title: "Estimate Technical Implementation Dependencies",
        note: "حدّد متطلبات بدء تنفيذ الحل مثل تجهيز الخوادم، وإعداد الشبكة، وتوفير البيانات، وإنشاء الحسابات، وفتح الاتصالات، وتحديد الصلاحيات، وربط الأنظمة. نسّق مع فريق التنفيذ قبل تحديد موعد نهائي.",
      },
      {
        id: "practice-28",
        title: "Prepare a Technical Solution Proposal",
        note: "اكتب مقترحًا فنيًا يتضمن فهم المشكلة، والتصميم المقترح، والمكونات، والتكاملات، ومتطلبات البنية التحتية، والأمان، والاعتماديات، والقيود، وخطة التنفيذ الأولية. اجعل كل ادعاء تقني قابلًا للتحقق.",
      },
      {
        id: "practice-29",
        title: "Conduct a Technical Whiteboarding Session",
        note: "تدرّب على رسم الحل أمام العميل بصورة مباشرة، بداية من الأنظمة الحالية وحتى التصميم المقترح. اشرح القرارات التقنية والبدائل ونقاط التكامل، واطلب من العميل تأكيد الافتراضات أثناء بناء المخطط.",
      },
      {
        id: "practice-30",
        title: "Create a Technical Handover Document",
        note: "جهّز وثيقة تسليم إلى فريق Implementation أو Delivery تتضمن متطلبات العميل، والتصميم المعتمد، والتكاملات، والبيانات، والقيود، والقرارات، والوعود المعتمدة، والمخاطر، والأسئلة المفتوحة.",
      },
      {
        id: "practice-31",
        title: "Analyze a Lost Technical Opportunity",
        note: "راجع صفقة خسرها الفريق بسبب اعتراض تقني أو ضعف ملاءمة الحل. حلّل Discovery وDemo وPoC والردود الفنية والمنافسة، وحدد ما كان يمكن تحسينه وما يتطلب تغييرًا في المنتج أو طريقة البيع.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Sales Engineering Simulation",
        note: "نفّذ سيناريو كاملًا يبدأ بأبحاث العميل والاجتماع الفني، ثم تحليل المتطلبات وتقييم الملاءمة وتصميم الحل، وإعداد Demo وPoC، والرد على RFP والاعتراضات، وحساب TCO وROI، ثم تسليم الحل لفريق التنفيذ.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Customer Technical Requirements Are Unclear",
        note: "المشكلة: العميل يطلب حلًا دون تحديد احتياجاته التقنية بدقة. التشخيص: اسأل عن الأنظمة الحالية والمشكلة والنتيجة المطلوبة والقيود. المعالجة: وثّق المتطلبات الوظيفية وغير الوظيفية، واطلب اعتماد العميل قبل تصميم الحل.",
      },
      {
        id: "troubleshooting-2",
        title: "Proposed Solution Is Technically Incompatible",
        note: "المشكلة: الحل المقترح لا يتوافق مع بيئة العميل. التشخيص: راجع أنظمة التشغيل والإصدارات والبروتوكولات والموارد والاعتماديات. المعالجة: حدّد سبب عدم التوافق، وادرس بديلًا أو تكاملًا مدعومًا، ولا تعد العميل بإمكانية غير مثبتة.",
      },
      {
        id: "troubleshooting-3",
        title: "API Authentication Failure",
        note: "المشكلة: طلبات API ترجع Unauthorized أو Forbidden. التشخيص: افحص نوع المصادقة والـToken والصلاحيات وانتهاء الصلاحية والـScopes. المعالجة: صحح إعدادات المصادقة باستخدام بيانات اختبار آمنة، وتأكد من عدم مشاركة مفاتيح الوصول الحقيقية.",
      },
      {
        id: "troubleshooting-4",
        title: "API Returns Unexpected Error Codes",
        note: "المشكلة: التكامل يرجع Status Codes غير متوقعة مثل 400 أو 404 أو 500. التشخيص: افحص Endpoint وRequest Body وHeaders وسجلات الخدمة. المعالجة: حدد مصدر الخطأ، واختبر الطلب بصورة منفصلة، ووثّق النتيجة للفريق المسؤول.",
      },
      {
        id: "troubleshooting-5",
        title: "API Rate Limit Is Exceeded",
        note: "المشكلة: الطلبات تتوقف بسبب تجاوز الحد المسموح. التشخيص: راجع Rate Limits وResponse Headers ومعدل إرسال الطلبات. المعالجة: استخدم Throttling وRetry with Backoff وCaching عند ملاءمتها، وناقش زيادة الحدود مع مزود الخدمة.",
      },
      {
        id: "troubleshooting-6",
        title: "Data Mapping Between Systems Is Incorrect",
        note: "المشكلة: البيانات تصل إلى النظام الآخر لكن في حقول خاطئة أو بصيغ غير متوافقة. التشخيص: قارن Source Schema وTarget Schema وأنواع البيانات والتحويلات. المعالجة: صحح Mapping Rules واختبر حالات البيانات المختلفة قبل اعتماد التكامل.",
      },
      {
        id: "troubleshooting-7",
        title: "Network Connectivity Blocks the Solution",
        note: "المشكلة: النظام لا يستطيع الوصول إلى خدمة أو خادم مطلوب. التشخيص: افحص DNS وRouting وFirewall Rules وPorts وVPN وProxy. المعالجة: حدد نقطة الانقطاع بالتعاون مع Network Team، ولا تطلب فتح منافذ دون مراجعة سياسة الأمان.",
      },
      {
        id: "troubleshooting-8",
        title: "Firewall or Security Policy Blocks Integration",
        note: "المشكلة: سياسة الحماية تمنع الاتصال بين الأنظمة. التشخيص: راجع قواعد Firewall وAllowlisting وTLS Inspection وNetwork Segmentation. المعالجة: حدد الاتصالات الضرورية فقط، ونسّق مع فريق الأمن والشبكات لاعتماد إعداد آمن.",
      },
      {
        id: "troubleshooting-9",
        title: "Cloud Resource Configuration Is Incorrect",
        note: "المشكلة: خدمة سحابية لا تعمل بسبب إعدادات غير صحيحة. التشخيص: راجع Region وIAM Roles وNetwork Settings وResource Limits وService Status. المعالجة: صحح الإعدادات وفق الوثائق الرسمية، واختبر التغيير في بيئة غير إنتاجية.",
      },
      {
        id: "troubleshooting-10",
        title: "Solution Performance Is Below Expectations",
        note: "المشكلة: النظام أبطأ من المتوقع أثناء الاختبار. التشخيص: افحص حجم البيانات والموارد واستهلاك CPU وMemory وزمن الشبكة والاستعلامات. المعالجة: نفّذ اختبارًا مضبوطًا، وحدد عنق الزجاجة، ثم نسّق مع Engineering لتحسين الأداء.",
      },
      {
        id: "troubleshooting-11",
        title: "Database Queries Are Too Slow",
        note: "المشكلة: عمليات البحث أو التقارير تستغرق وقتًا طويلًا. التشخيص: افحص Execution Plan والفهارس وحجم الجداول وعدد الاتصالات. المعالجة: اقترح تحسين الاستعلامات والفهارس أو موارد قاعدة البيانات، بعد مراجعة Database Specialist.",
      },
      {
        id: "troubleshooting-12",
        title: "Demo Environment Becomes Unavailable",
        note: "المشكلة: بيئة العرض تتوقف أثناء اجتماع العميل. التشخيص: تحقق من حالة الخدمات والاتصال والحسابات والموارد. المعالجة: استخدم بيئة احتياطية أو Demo Recording معتمدًا، ثم وثّق العطل وأصلحه قبل العرض التالي.",
      },
      {
        id: "troubleshooting-13",
        title: "Demo Data Contains Inconsistent Results",
        note: "المشكلة: البيانات التجريبية لا تدعم السيناريو الذي تعرضه أو تظهر نتائج متناقضة. التشخيص: راجع مصدر البيانات وإعدادات البيئة وتسلسل العمليات. المعالجة: أعد تجهيز بيانات تجريبية متسقة، واختبر سيناريو العرض كاملًا قبل الاجتماع.",
      },
      {
        id: "troubleshooting-14",
        title: "Product Demo Does Not Prove Technical Value",
        note: "المشكلة: العميل يشاهد خصائص المنتج لكنه لا يرى كيف ستعمل داخل بيئته. التشخيص: قارن خطوات العرض بمتطلبات العميل. المعالجة: أعد تصميم السيناريو ليعرض حالة استخدام حقيقية وتدفقًا واضحًا للبيانات والنتيجة المطلوبة.",
      },
      {
        id: "troubleshooting-15",
        title: "Customer Requests an Unsupported Feature",
        note: "المشكلة: العميل يطلب قدرة غير متاحة في المنتج. التشخيص: افهم الهدف من الطلب وتحقق من الوثائق وخريطة المنتج. المعالجة: اقترح بديلًا معتمدًا أو تكاملًا ممكنًا، وصعّد فجوة المنتج إلى Product Team دون تقديم وعد غير معتمد.",
      },
      {
        id: "troubleshooting-16",
        title: "Proof of Concept Has No Measurable Success Criteria",
        note: "المشكلة: يبدأ PoC دون اتفاق على كيفية تقييم النتيجة. التشخيص: راجع الهدف وحالات الاستخدام ومؤشرات الأداء. المعالجة: حدد معايير قابلة للقياس مثل Response Time أو Data Accuracy أو Successful Integration قبل بدء التجربة.",
      },
      {
        id: "troubleshooting-17",
        title: "Proof of Concept Fails in Customer Environment",
        note: "المشكلة: النموذج يعمل في بيئة الشركة لكنه يفشل لدى العميل. التشخيص: قارن الإعدادات والشبكة والصلاحيات والإصدارات والبيانات. المعالجة: حدد اختلاف البيئة، واطلب دعم الفريق الهندسي، ووثّق التغييرات المطلوبة لإعادة الاختبار.",
      },
      {
        id: "troubleshooting-18",
        title: "Proof of Concept Scope Keeps Expanding",
        note: "المشكلة: العميل يضيف حالات استخدام جديدة أثناء PoC. التشخيص: قارن الطلبات بنطاق الاختبار المعتمد. المعالجة: سجل التغييرات، وقيّم أثرها على الوقت والموارد، واطلب موافقة الأطراف قبل تعديل النطاق.",
      },
      {
        id: "troubleshooting-19",
        title: "RFP Includes Unsupported Technical Requirements",
        note: "المشكلة: وثيقة المنافسة تتضمن متطلبات لا يدعمها المنتج. التشخيص: أنشئ Compliance Matrix وراجع كل بند مع مالك المعلومة. المعالجة: وضّح مستوى التوافق الحقيقي، واقترح بدائل موثقة، وصعّد البنود المؤثرة قبل تقديم العرض.",
      },
      {
        id: "troubleshooting-20",
        title: "Technical Proposal Contains Inaccurate Information",
        note: "المشكلة: المقترح يحتوي على معلومات قديمة أو وعود غير مؤكدة. التشخيص: راجع مصادر المعلومات وإصدارات المنتج وموافقات الفرق. المعالجة: اعتمد مصدرًا موحدًا للمعلومات، واطلب مراجعة فنية، وحدّث المستند قبل إرساله.",
      },
      {
        id: "troubleshooting-21",
        title: "Customer Challenges the Security of the Solution",
        note: "المشكلة: العميل يرفض الحل بسبب مخاوف تتعلق بالبيانات أو الاختراق. التشخيص: حدد الضوابط المطلوبة مثل Encryption وIAM وAudit Logs وBackup. المعالجة: قدم وثائق أمنية معتمدة، وأشرك Security Team، ولا تدّعِ شهادات أو ضمانات غير مثبتة.",
      },
      {
        id: "troubleshooting-22",
        title: "Data Residency Requirement Is Not Satisfied",
        note: "المشكلة: العميل يشترط تخزين البيانات في منطقة جغرافية محددة. التشخيص: راجع خيارات الاستضافة ومواقع مراكز البيانات وسياسات معالجة البيانات. المعالجة: تحقق من الإمكانيات الرسمية مع Cloud وCompliance Teams قبل تأكيد التوافق.",
      },
      {
        id: "troubleshooting-23",
        title: "Customer Questions Product Scalability",
        note: "المشكلة: العميل يشكك في قدرة الحل على التعامل مع زيادة المستخدمين أو البيانات. التشخيص: راجع حجم الاستخدام المتوقع ومؤشرات الأداء وحدود المنتج. المعالجة: قدم بيانات اختبار موثقة أو نتائج Benchmark مع توضيح ظروف الاختبار والحدود.",
      },
      {
        id: "troubleshooting-24",
        title: "Technical Architecture Is Overcomplicated",
        note: "المشكلة: التصميم المقترح يحتوي على مكونات كثيرة تزيد التكلفة والتعقيد. التشخيص: راجع كل مكون واسأل عن وظيفته وضرورة وجوده. المعالجة: بسّط المعمارية مع الحفاظ على المتطلبات الأساسية والأمان وقابلية التوسع.",
      },
      {
        id: "troubleshooting-25",
        title: "Sales Team Promises an Unverified Technical Capability",
        note: "المشكلة: فريق المبيعات يعد العميل بتكامل أو ميزة لم يتم التحقق منها. التشخيص: قارن الوعد بوثائق المنتج ومراجعات Engineering. المعالجة: وضّح الموقف داخليًا، ونسّق ردًا دقيقًا للعميل، ووثّق أي التزام بعد اعتماده.",
      },
      {
        id: "troubleshooting-26",
        title: "Sales and Engineering Disagree on Solution Feasibility",
        note: "المشكلة: المبيعات تريد تقديم الحل بينما الهندسة ترى أن التنفيذ غير واقعي. التشخيص: حدد الاختلاف في النطاق والموارد والمخاطر والاعتماديات. المعالجة: اعقد مراجعة فنية وتجارية مشتركة، وحدد بدائل قابلة للتنفيذ قبل اتخاذ القرار.",
      },
      {
        id: "troubleshooting-27",
        title: "Implementation Team Receives Incomplete Technical Handover",
        note: "المشكلة: فريق التنفيذ لا يمتلك تفاصيل كافية عن الحل الذي تم بيعه. التشخيص: راجع المتطلبات والمخططات والتكاملات والقيود والوعود. المعالجة: جهّز Handover Document وعقد اجتماعًا مع الفريق المستلم حتى يتم تأكيد فهم النطاق.",
      },
      {
        id: "troubleshooting-28",
        title: "Customer's Technical Team Rejects the Proposed Architecture",
        note: "المشكلة: فريق العميل يرفض التصميم بسبب سياسات داخلية أو معايير تقنية. التشخيص: اطلب توضيح أسباب الرفض والمعايير المطلوبة. المعالجة: راجع التصميم معهم، وقدم بدائل تلتزم بالمعايير، ووثّق أثر أي تغيير على التكلفة والأداء.",
      },
      {
        id: "troubleshooting-29",
        title: "Technical Evaluation Takes Longer Than Expected",
        note: "المشكلة: تتأخر الموافقات الفنية أو الاختبارات لدى العميل. التشخيص: حدد أصحاب القرار والاعتماديات والاختبارات المتبقية. المعالجة: أنشئ Action Plan بمسؤول وموعد لكل خطوة، وتابع العوائق مع العميل وفريق المبيعات.",
      },
      {
        id: "troubleshooting-30",
        title: "Too Many Technical Opportunities Compete for Attention",
        note: "المشكلة: تتراكم طلبات الاجتماعات والعروض وPoC وRFP على Sales Engineer. التشخيص: قيّم قيمة كل فرصة واحتمالية نجاحها وتعقيدها والوقت المطلوب. المعالجة: رتّب الأولويات مع مدير المبيعات، واستخدم قوالب وعروضًا قابلة لإعادة الاستخدام، واطلب دعمًا متخصصًا عند الحاجة.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Sales Engineer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Assigned Sales Opportunities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يبدأ اليوم بمراجعة الفرص المسجلة في CRM، وقراءة ملاحظات فريق المبيعات، وفهم المنتج الذي يهتم به كل عميل. يحدد الاجتماعات القادمة والأسئلة الفنية التي تحتاج إلى بحث أو تحضير.",
        },
        {
          id: "junior-day-2",
          title: "Research Customer Technical Environments",
          url: "https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-networking.html",
          note: "يجمع معلومات عن الأنظمة والبنية التحتية والمنتجات التي يستخدمها العميل. يراجع موقع الشركة ووثائقها المتاحة، ويعد ملخصًا عن البيئة التقنية والأسئلة التي يجب طرحها في الاجتماع.",
        },
        {
          id: "junior-day-3",
          title: "Prepare Technical Discovery Questions",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يجهز قائمة أسئلة عن الشبكات والخوادم والأنظمة وقواعد البيانات والتكاملات والأمان والأداء. يراجعها مع Sales Engineer أقدم لضمان تغطية المتطلبات الأساسية.",
        },
        {
          id: "junior-day-4",
          title: "Attend Customer Technical Discovery Meetings",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يحضر اجتماعات مع العميل وفريقه التقني، ويسجل تفاصيل البيئة الحالية والتحديات والقيود. يساعد في توضيح الأسئلة الفنية، ويتعلم كيفية التمييز بين المشكلة الفعلية والحل الذي يقترحه العميل.",
        },
        {
          id: "junior-day-5",
          title: "Document Technical Requirements",
          url: "https://www.atlassian.com/software/confluence/resources/guides/best-practices/requirements-management",
          note: "ينظم المعلومات التي جُمعت في وثيقة تشمل Functional Requirements وNon-Functional Requirements وInfrastructure وIntegrations وSecurity Requirements. يراجع النقاط الغامضة مع المسؤول الأقدم.",
        },
        {
          id: "junior-day-6",
          title: "Explore Product Technical Capabilities",
          url: "https://learn.microsoft.com/en-us/",
          note: "يدرس الوثائق الرسمية للمنتج وخصائصه وحدوده ومتطلبات تشغيله. يختبر بعض الوظائف في بيئة داخلية، ويجهز إجابات موثقة للأسئلة الفنية المتكررة.",
        },
        {
          id: "junior-day-7",
          title: "Prepare a Demo Environment",
          url: "https://learn.microsoft.com/en-us/dynamics365/sales/",
          note: "يجهز الحسابات والبيانات التجريبية والاتصالات اللازمة لعرض المنتج. يختبر صلاحيات المستخدمين وسيناريوهات العرض، ويتأكد من أن البيئة منفصلة عن بيانات العملاء الحقيقية.",
        },
        {
          id: "junior-day-8",
          title: "Support a Live Product Demonstration",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يساعد الاستشاري الأقدم في تقديم Demo للعميل، ويشرح بعض الوظائف أو الإعدادات التي يتقنها. يسجل الأسئلة الفنية والاعتراضات التي تحتاج إلى متابعة بعد الاجتماع.",
        },
        {
          id: "junior-day-9",
          title: "Test APIs and Integrations",
          url: "https://learning.postman.com/docs/introduction/overview/",
          note: "ينفذ اختبارات بسيطة باستخدام Postman أو Swagger، ويراجع Requests وResponses وAuthentication وStatus Codes. يوثق أي مشكلة ويشارك نتائج الاختبار مع مهندس التكامل المسؤول.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Technical Diagrams",
          url: "https://www.drawio.com/",
          note: "يساعد في رسم مخططات Network أوSystem Architecture أوData Flow باستخدام Draw.io أو Visio. يوضح المكونات ونقاط الاتصال والأنظمة المرتبطة، ثم يراجع الرسم مع الفريق المختص.",
        },
        {
          id: "junior-day-11",
          title: "Assist with RFP and RFI Responses",
          url: "https://www.presales-handbook.com/playbook",
          note: "يراجع البنود الفنية في وثائق العميل، ويبحث عن الإجابات من الوثائق المعتمدة، ويحدث Compliance Matrix. يحيل الأسئلة التي تحتاج إلى تأكيد إلى Engineering أوSecurity.",
        },
        {
          id: "junior-day-12",
          title: "Support Proof of Concept Activities",
          url: "https://www.atlassian.com/agile/product-management/proof-of-concept",
          note: "يساعد في تجهيز بيئة PoC وتشغيل حالات الاختبار وجمع النتائج. يتابع تنفيذ الخطوات المتفق عليها، ويسجل الأخطاء والقيود ويشاركها مع المسؤول عن التجربة.",
        },
        {
          id: "junior-day-13",
          title: "Coordinate with Sales and Engineering",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يتابع الأسئلة الفنية مع فريق المبيعات والهندسة والمنتج، ويتأكد من وصول المعلومات الصحيحة إلى الأطراف المعنية. يساعد في توثيق القرارات والتغييرات التي تؤثر على الحل.",
        },
        {
          id: "junior-day-14",
          title: "Update CRM and Technical Activity Reports",
          url: "https://knowledge.hubspot.com/records",
          note: "يحدّث سجل الفرص بالاجتماعات والوثائق والاختبارات والأسئلة المفتوحة، ثم يرسل ملخصًا يوميًا يوضح ما تم إنجازه والعوائق والمهام التي تحتاج إلى متابعة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Prioritize Strategic Technical Opportunities",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يراجع الفرص ذات القيمة العالية أو التعقيد الفني الكبير، ويقيّم احتمالية نجاحها ومدى ملاءمة المنتج والموارد المطلوبة. يحدد الفرص التي تستدعي مشاركته المباشرة ويعيد توزيع المهام على الفريق.",
        },
        {
          id: "senior-day-2",
          title: "Lead Complex Technical Discovery Sessions",
          url: "https://www.presales-handbook.com/journey/stages/functional-technical-discovery",
          note: "يقود اجتماعات مع مديري التقنية والمهندسين وأصحاب القرار لدى العميل. يستكشف الأنظمة والقيود والتكاملات، ويكشف التعارضات بين المتطلبات، ثم يحدد الأولويات والأسئلة التي تحتاج إلى حسم.",
        },
        {
          id: "senior-day-3",
          title: "Validate Complex Solution Architecture",
          url: "https://learn.microsoft.com/en-us/azure/architecture/",
          note: "يراجع تصميم الحل مع Solution Architects وEngineering وSecurity. يتحقق من قابلية التنفيذ والأداء والأمان والتوسع والاعتماديات، ويحدد المخاطر قبل تقديم التزام فني للعميل.",
        },
        {
          id: "senior-day-4",
          title: "Lead Enterprise Solution Presentations",
          url: "https://www.presales-handbook.com/playbook",
          note: "يقدم الحل أمام الفرق التقنية والإدارة التنفيذية لدى العملاء الكبار. يشرح المعمارية والتكاملات والضوابط الأمنية، ويربط القرارات التقنية بالقيمة التشغيلية والتجارية.",
        },
        {
          id: "senior-day-5",
          title: "Own High-Stakes Product Demonstrations",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يحدد استراتيجية Demo للفرص الاستراتيجية، ويختار السيناريوهات التي تثبت أهم قدرات المنتج. ينسق مع الفريق لتجهيز البيئة والبيانات، ويقود العرض ويتعامل مع الأسئلة التقنية المعقدة.",
        },
        {
          id: "senior-day-6",
          title: "Design and Govern Proof of Concept",
          url: "https://www.atlassian.com/agile/product-management/proof-of-concept",
          note: "يعتمد نطاق PoC ومعايير النجاح والبيئة والموارد والمدة. يتابع الاختبارات مع Engineering، ويقيّم النتائج، ويقرر ما إذا كان الحل قد أثبت ملاءمته أو يحتاج إلى اختبار إضافي.",
        },
        {
          id: "senior-day-7",
          title: "Resolve Critical Integration Challenges",
          url: "https://learning.postman.com/docs/introduction/overview/",
          note: "يتابع المشكلات المعقدة المتعلقة بواجهات API أو الشبكات أو قواعد البيانات أو أنظمة العميل. ينسق جلسات فنية مع المختصين، ويحدد خيارات المعالجة وتأثير كل خيار على النطاق والجدول.",
        },
        {
          id: "senior-day-8",
          title: "Review Enterprise RFP and RFI Responses",
          url: "https://www.presales-handbook.com/playbook",
          note: "يراجع الردود الفنية على المنافسات الكبرى، ويتأكد من صحة معلومات الأداء والأمان والتكامل والتوافق. يطلب أدلة وموافقات رسمية للبنود الحساسة قبل اعتماد المستند النهائي.",
        },
        {
          id: "senior-day-9",
          title: "Lead Technical Objection Handling",
          url: "https://www.presales-handbook.com/playbook",
          note: "يتعامل مع الاعتراضات المتعلقة بالمعمارية والأداء والأمان والتكلفة وقابلية التوسع. يجمع الأدلة الفنية ويعرض البدائل بوضوح، ويحدد ما يمكن تأكيده وما يحتاج إلى اختبار أو موافقة.",
        },
        {
          id: "senior-day-10",
          title: "Align Technical Commitments with Sales Strategy",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يجتمع مع Sales Manager وSales Executive لمراجعة الوعود الفنية التي ستدخل في العرض التجاري. يتأكد من توافقها مع قدرات المنتج وخطة التنفيذ، ويمنع الالتزامات التي لا تملك موافقة فنية.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate Product and Engineering Feedback",
          url: "https://www.atlassian.com/agile/product-management/product-roadmap",
          note: "ينقل الفجوات والطلبات المتكررة من العملاء إلى Product Management وEngineering. يوضح أثرها التجاري والتقني، ويميز بين احتياج خاص بعميل وفرصة لتحسين المنتج على نطاق أوسع.",
        },
        {
          id: "senior-day-12",
          title: "Review Technical Cost and Solution Value",
          url: "https://www.finops.org/introduction/what-is-finops/",
          note: "يتعاون مع المبيعات والمالية لتقييم تكلفة البنية والتراخيص والتكاملات والتشغيل. يراجع TCO وROI والافتراضات المستخدمة في العرض، ويتأكد من أن التصميم المقترح مناسب لميزانية العميل.",
        },
        {
          id: "senior-day-13",
          title: "Manage Strategic Customer Technical Workshops",
          url: "https://www.atlassian.com/team-playbook/plays/workshop",
          note: "ينظم ورش عمل مع فرق البنية التحتية والأمن والتطبيقات لدى العميل. يقود النقاشات الفنية، ويعتمد القرارات التي تقع ضمن صلاحياته، ويوثق الاعتماديات والمسائل التي تحتاج إلى موافقة.",
        },
        {
          id: "senior-day-14",
          title: "Coach Junior Sales Engineers",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يراجع طريقة تحضير Discovery وDemo والوثائق الفنية التي ينفذها أعضاء الفريق. يقدم ملاحظات حول جودة التحليل وعمق المعرفة ودقة الإجابات، ويشاركهم خبراته في الاجتماعات والاختبارات.",
        },
        {
          id: "senior-day-15",
          title: "Manage Technical Opportunity Workload",
          url: "https://www.atlassian.com/agile/project-management/resource-planning",
          note: "يراجع طلبات الدعم الفني والعروض والـPoC والـRFP، ثم يوزع المهام حسب قيمة الفرصة وتعقيدها وخبرة أعضاء الفريق. يتدخل عند وجود تضارب في الأولويات أو نقص في التخصصات.",
        },
        {
          id: "senior-day-16",
          title: "Analyze Technical Win-Loss Reasons",
          url: "https://www.salesforce.com/resources/articles/win-loss-analysis/",
          note: "يراجع الفرص التي فاز بها الفريق أو خسرها بسبب عوامل فنية. يحلل ملاءمة المنتج وجودة العرض ونتائج PoC والاعتراضات والمنافسة، ويقترح تحسينات في المعرفة أو المنتج أو عملية البيع.",
        },
        {
          id: "senior-day-17",
          title: "Approve Technical Handover to Delivery",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/processes/",
          note: "يراجع وثائق التسليم قبل انتقال الصفقة إلى التنفيذ. يتأكد من اكتمال التصميم والمتطلبات والتكاملات والقيود والقرارات والوعود المعتمدة، ويعالج أي اختلاف بين ما بيع وما يمكن تنفيذه.",
        },
        {
          id: "senior-day-18",
          title: "Improve Sales Engineering Processes",
          url: "https://handbook.gitlab.com/handbook/solutions-architects/",
          note: "يطور قوالب Discovery وDemo وPoC وRFP وTechnical Proposals، ويحدث قاعدة المعرفة الفنية، ويراجع مؤشرات الأداء مثل سرعة الاستجابة وجودة العروض ونتائج التقييم الفني ومساهمة الفريق في الفوز بالصفقات.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Technical & Customer Research",
          description:
            "استخدام AI لتسريع البحث عن العميل وقطاعه والبيئة التقنية التي يعمل بها، وفهم المنافسين والمنتج قبل الاجتماعات الفنية.",
          days: [
            {
              id: "sales-engineer-research-1",
              title: "Customer & Account Technical Research",
              url: "https://www.perplexity.ai/",
              note: "استخدمي Perplexity لجمع معلومات عن الشركة والقطاع والمنتجات التي تستخدمها والتحديات التقنية المحتملة. اطلبي من AI إعداد Account Research Brief، لكن تحققي من المعلومات من مصادر الشركة الرسمية قبل استخدامها.",
            },
            {
              id: "sales-engineer-research-2",
              title: "Technology Stack & Infrastructure Research",
              url: "https://www.google.com/",
              note: "ابحثي عن التقنيات والأنظمة والبنية التحتية التي يستخدمها العميل. استخدمي AI لتنظيم المعلومات إلى Cloud، Databases، APIs، Security، Integrations، مع تمييز المعلومات المؤكدة عن الافتراضات.",
            },
            {
              id: "sales-engineer-research-3",
              title: "Competitor & Solution Comparison",
              url: "https://chatgpt.com/",
              note: "استخدمي AI لمقارنة الحل الذي تقدمينه بالحلول المنافسة من حيث Features، Integrations، Scalability، Security، Limitations، وTotal Cost. لا تعتمدي على أي ميزة أو مقارنة إلا بعد مراجعة الوثائق الرسمية.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Technical Analysis & Solution Design",
          description:
            "تحويل احتياجات العميل إلى متطلبات فنية واضحة، وتحليل الفجوات والمخاطر، والمساعدة في تصميم الحلول والتحقق من ملاءمتها.",
          days: [
            {
              id: "sales-engineer-analysis-1",
              title: "Technical Discovery & Requirements Analysis",
              url: "https://chatgpt.com/",
              note: "أدخلي ملاحظات اجتماع Discovery بعد إزالة بيانات العميل الحساسة، واطلبي من AI تنظيمها إلى Business Requirements وFunctional Requirements وNon-Functional Requirements وTechnical Constraints وOpen Questions. راجعي كل نقطة مع الفريق الفني.",
            },
            {
              id: "sales-engineer-analysis-2",
              title: "Solution Fit & Gap Analysis",
              url: "https://learn.microsoft.com/en-us/azure/architecture/",
              note: "استخدمي AI لمقارنة متطلبات العميل بالقدرات الفعلية للمنتج. أنشئي جدولًا يوضح Supported، Partially Supported، Not Supported، Requires Customization. لا تسمحي للـ AI بافتراض أن المنتج يدعم خاصية غير موثقة.",
            },
            {
              id: "sales-engineer-analysis-3",
              title: "Architecture & Integration Analysis",
              url: "https://chatgpt.com/",
              note: "استخدمي AI لمراجعة تصور System Architecture وData Flow وAPI Integrations. اطلبي منه تحديد الاعتماديات ونقاط الاتصال والمخاطر والأسئلة المفتوحة، ثم اعرضي التصميم على Solution Architect أو Engineering لاعتماده.",
            },
            {
              id: "sales-engineer-analysis-4",
              title: "Technical Risk & Feasibility Assessment",
              url: "https://learn.microsoft.com/en-us/azure/well-architected/",
              note: "استخدمي AI لإعداد قائمة بالمخاطر المحتملة المتعلقة بالأمان والأداء والتوسع والتكامل والاعتماديات. صنفي كل Risk حسب Impact وLikelihood وMitigation، ولا تعتمدي التقييم النهائي دون مراجعة المختصين.",
            },
            {
              id: "sales-engineer-analysis-5",
              title: "PoC Results Analysis",
              url: "https://www.atlassian.com/agile/product-management/proof-of-concept",
              note: "أدخلي نتائج الاختبارات الفعلية في PoC، واطلبي من AI مقارنتها بمعايير النجاح المحددة مسبقًا. استخرجي Passed Tests وFailed Tests وPerformance Issues وUnresolved Risks، ثم حددي ما إذا كانت الأدلة كافية لاتخاذ قرار.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Technical Content & Deliverables",
          description:
            "إنتاج المسودات والوثائق والعروض الفنية التي يحتاجها Sales Engineer، مع مراجعة الدقة الفنية قبل إرسال أي مستند للعميل.",
          days: [
            {
              id: "sales-engineer-production-1",
              title: "Technical Discovery Questionnaire",
              url: "https://chatgpt.com/",
              note: "استخدمي AI لإنشاء أسئلة Discovery مخصصة حسب القطاع والمنتج والبيئة التقنية للعميل. قسمي الأسئلة إلى Infrastructure، Applications، Integrations، Security، Performance، Scalability، Budget، وBusiness Goals.",
            },
            {
              id: "sales-engineer-production-2",
              title: "Technical Proposal & Solution Document",
              url: "https://www.microsoft.com/microsoft-365",
              note: "استخدمي AI لإعداد المسودة الأولى للـ Technical Proposal، وتشمل Executive Summary، Customer Requirements، Proposed Solution، Architecture، Integrations، Assumptions، Limitations، Implementation Considerations، وRisks.",
            },
            {
              id: "sales-engineer-production-3",
              title: "RFP / RFI Response & Compliance Matrix",
              url: "https://www.presales-handbook.com/playbook",
              note: "استخدمي AI لاستخراج الأسئلة والمتطلبات من مستند RFP، وتنظيمها في Compliance Matrix تحتوي Requirement، Response، Evidence، Compliance Status، Owner. الإجابات الحساسة تحتاج إلى مرجع رسمي وموافقة الفريق المسؤول.",
            },
            {
              id: "sales-engineer-production-4",
              title: "Product Demo Script & Presentation",
              url: "https://www.microsoft.com/microsoft-365",
              note: "استخدمي AI لتحويل احتياجات العميل إلى Demo Storyline. رتبي العرض حول المشكلة، السيناريو، خطوات استخدام المنتج، النتيجة المتوقعة، والقيمة التشغيلية. تجنبي عرض Features لا ترتبط باحتياجات العميل.",
            },
            {
              id: "sales-engineer-production-5",
              title: "Technical Architecture Diagrams",
              url: "https://www.drawio.com/",
              note: "استخدمي AI للمساعدة في تحديد مكونات الرسم والعلاقات بينها، ثم أنشئي Architecture Diagram أو Integration Flow باستخدام Draw.io. راجعي اتجاه تدفق البيانات ونقاط الاتصال والحدود الأمنية.",
            },
            {
              id: "sales-engineer-production-6",
              title: "Technical Handover Documentation",
              url: "https://www.atlassian.com/software/confluence",
              note: "استخدمي AI لإعداد Handover Document لفريق Delivery، يشمل Customer Requirements، Approved Architecture، Integrations، Configurations، Assumptions، Risks، Scope، والالتزامات الفنية المعتمدة.",
            },
          ],
        },

        automation: {
          title: "AI Workflow Automation for Sales Engineering",
          description:
            "أتمتة الأعمال المتكررة بين اجتماعات العملاء والـ CRM والوثائق الفنية وأنظمة الاختبار، مع إبقاء القرارات والالتزامات الفنية تحت المراجعة البشرية.",
          days: [
            {
              id: "sales-engineer-automation-1",
              title: "Automated Meeting Notes & Action Items",
              url: "https://fireflies.ai/",
              note: "استخدمي Fireflies لتسجيل وتلخيص الاجتماعات وفق سياسة الشركة وموافقة المشاركين. استخرجي Technical Questions وCustomer Requirements وAction Items وOwners وDeadlines، ثم راجعي الملخص قبل مشاركته.",
            },
            {
              id: "sales-engineer-automation-2",
              title: "CRM Opportunity Update Workflow",
              url: "https://n8n.io/",
              note: "أنشئي Workflow باستخدام n8n يلتقط ملخص الاجتماع بعد مراجعته، ثم يجهز تحديثًا للـ CRM يتضمن Technical Status وOpen Questions وNext Steps. اجعلي تحديث البيانات الحساسة أو تغيير حالة الفرصة يحتاج إلى موافقة.",
            },
            {
              id: "sales-engineer-automation-3",
              title: "RFP Requirement Extraction Workflow",
              url: "https://n8n.io/",
              note: "أنشئي Workflow يستقبل مستند RFP، ويستخرج البنود الفنية، ويصنفها حسب المجال والمسؤول، ثم ينشئ Compliance Matrix أولية. يجب التحقق من اكتمال الاستخراج ومراجعة كل إجابة قبل اعتمادها.",
            },
            {
              id: "sales-engineer-automation-4",
              title: "PoC Test Reporting Automation",
              url: "https://www.postman.com/",
              note: "اربطي نتائج اختبارات API أو PoC بمسار تقارير آلي. استخدمي AI لتلخيص حالات النجاح والفشل والـ Errors، وإعداد تقرير واضح للفريق. لا تعتبري الاختبار ناجحًا إلا بناءً على النتيجة الفعلية ومعايير النجاح المتفق عليها.",
            },
            {
              id: "sales-engineer-automation-5",
              title: "Technical Knowledge Base Updates",
              url: "https://www.atlassian.com/software/confluence",
              note: "أنشئي Workflow يحول الأسئلة المتكررة والمشكلات التي تم حلها إلى Knowledge Base Articles مقترحة. أضيفي المنتج والإصدار والمشكلة والحل والمصدر، مع مراجعة Engineering قبل نشر المعلومات.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building for Sales Engineering",
          description:
            "بناء أدوات داخلية صغيرة تساعد Sales Engineer على تقييم المتطلبات، وتحضير العروض، ومتابعة التكاملات، وإدارة اختبارات PoC.",
          days: [
            {
              id: "sales-engineer-app-1",
              title: "Technical Requirements Assessment App",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا يستقبل متطلبات العميل ويصنفها إلى Functional وNon-Functional وInfrastructure وSecurity وIntegrations. يعرض الأسئلة الناقصة والافتراضات والمخاطر، ويصدر Requirements Summary للمراجعة.",
            },
            {
              id: "sales-engineer-app-2",
              title: "Solution Fit Assessment Tool",
              url: "https://bolt.new/",
              note: "ابني أداة تقارن متطلبات العميل بكتالوج قدرات المنتج المعتمد. تعرض Supported وPartially Supported وUnsupported وNeeds Validation، مع إظهار المرجع الذي استند إليه كل تقييم.",
            },
            {
              id: "sales-engineer-app-3",
              title: "RFP Response Assistant",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا يرفع مستند RFP ويستخرج الأسئلة ويعرضها في جدول قابل للمراجعة. يربط كل سؤال بإجابة معتمدة ومصدرها والمسؤول عنها، ويمنع توليد إجابات نهائية عند غياب دليل موثوق.",
            },
            {
              id: "sales-engineer-app-4",
              title: "PoC Tracking Dashboard",
              url: "https://retool.com/",
              note: "ابني Dashboard لمتابعة PoC Projects، يعرض Test Cases وExpected Results وActual Results وPass Rate وBlockers وOwners وDeadlines. اربطي النتائج ببيانات الاختبار الفعلية بدل الاعتماد على إدخال AI.",
            },
            {
              id: "sales-engineer-app-5",
              title: "Technical Demo Preparation Tool",
              url: "https://bolt.new/",
              note: "ابني أداة تحول بيانات العميل ومتطلباته إلى Demo Plan، وتربط كل احتياج بالـ Feature المناسبة وسيناريو العرض والأسئلة المتوقعة. يراجع Sales Engineer الخطة قبل الاجتماع.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Sales Engineering Assistant",
          description:
            "مساعد ذكي يعمل مع Sales Engineer على مستوى الفرصة الواحدة، ويستفيد من وثائق المنتج وقاعدة المعرفة ومعلومات العميل المصرح بها لمساعدته في التحضير والتحليل والتوثيق.",
          days: [
            {
              id: "sales-engineer-agent-single-1",
              title: "Customer Discovery Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يستقبل ملاحظات Discovery ويحولها إلى ملخص للعميل، ومتطلبات فنية، وأسئلة غير محسومة، ومخاطر أولية. يميز بوضوح بين ما قاله العميل وما استنتجه النموذج.",
            },
            {
              id: "sales-engineer-agent-single-2",
              title: "Product Knowledge Assistant",
              url: "https://platform.openai.com/docs/guides/retrieval",
              note: "يبحث داخل الوثائق الفنية المعتمدة للمنتج ويجيب عن أسئلة Sales Engineer مع إظهار المصادر والإصدارات. إذا لم يجد إجابة موثقة، يوضح أن المعلومة غير متاحة بدل اختراع إجابة.",
            },
            {
              id: "sales-engineer-agent-single-3",
              title: "Solution Design Assistant",
              url: "https://learn.microsoft.com/en-us/azure/architecture/",
              note: "يساعد في إعداد تصور أولي للحل، وتحديد المكونات والتكاملات والاعتماديات والأسئلة الفنية. لا يعتمد Architecture ولا يؤكد Feasibility دون مراجعة المختصين.",
            },
            {
              id: "sales-engineer-agent-single-4",
              title: "Technical Demo Coach",
              url: "https://platform.openai.com/docs/",
              note: "يجهز Demo Script مخصصًا للعميل، ويقترح ترتيب السيناريوهات ويولد أسئلة تدريبية متوقعة من الفريق التقني والإدارة. يقارن العرض باحتياجات العميل بدل الاكتفاء بشرح خصائص المنتج.",
            },
            {
              id: "sales-engineer-agent-single-5",
              title: "Technical Proposal Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يجمع المتطلبات والقرارات الفنية المعتمدة ويحولها إلى مسودة Technical Proposal. يتحقق من وجود مصادر لكل ادعاء فني، ويترك البنود غير المؤكدة للمراجعة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Sales Engineering System",
          description:
            "فريق من AI Agents متخصصين يعملون معًا على دعم الفرصة الفنية، من البحث الأولي وحتى تسليم الحل إلى فريق التنفيذ. كل Agent له نطاق واضح ومصادر محددة، مع مراجعة بشرية للقرارات والالتزامات.",
          agents: {
            customerResearchAgent: {
              title: "Customer Research Agent",
              description:
                "يجمع المعلومات المتاحة عن العميل والقطاع والتقنيات المستخدمة، ويعد ملفًا تحضيريًا للاجتماعات.",
              days: [
                {
                  id: "sales-engineer-agent-research-1",
                  title: "Build Customer Technical Profile",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات موثوقة عن نشاط العميل وحجمه وقطاعه والتقنيات المعلنة التي يستخدمها. يضع رابط المصدر وتاريخ المعلومة، ويفصل بين الحقائق والافتراضات.",
                },
              ],
            },

            discoveryAgent: {
              title: "Technical Discovery Agent",
              description:
                "يحلل اجتماعات Discovery ويستخرج احتياجات العميل والفجوات والأسئلة التي تحتاج إلى إجابة.",
              days: [
                {
                  id: "sales-engineer-agent-discovery-1",
                  title: "Extract Requirements & Open Questions",
                  url: "https://platform.openai.com/docs/",
                  note: "يحول ملاحظات الاجتماعات إلى متطلبات منظمة، ويحدد التناقضات والمعلومات الناقصة والأسئلة التي يجب طرحها في الاجتماع التالي.",
                },
              ],
            },

            productKnowledgeAgent: {
              title: "Product Knowledge Agent",
              description:
                "يبحث في الوثائق المعتمدة عن خصائص المنتج وحدوده ومتطلبات التشغيل والتوافق.",
              days: [
                {
                  id: "sales-engineer-agent-knowledge-1",
                  title: "Verify Product Capabilities",
                  url: "https://platform.openai.com/docs/guides/retrieval",
                  note: "يبحث في Product Documentation وRelease Notes وAPI References، ويربط كل إجابة بالمصدر والإصدار. يصنف المعلومات غير المؤكدة لإحالتها إلى Product أو Engineering.",
                },
              ],
            },

            solutionArchitectAgent: {
              title: "Solution Architecture Agent",
              description:
                "يساعد في إعداد ومراجعة التصورات الأولية للمعمارية والتكاملات والاعتماديات الفنية.",
              days: [
                {
                  id: "sales-engineer-agent-architecture-1",
                  title: "Draft Solution Architecture",
                  url: "https://learn.microsoft.com/en-us/azure/architecture/",
                  note: "ينظم مكونات الحل المقترح وتدفق البيانات والتكاملات والاعتماديات، ويقترح أسئلة مراجعة تتعلق بالأمان والأداء والتوسع. لا يعتمد التصميم بنفسه.",
                },
              ],
            },

            integrationAgent: {
              title: "API & Integration Agent",
              description:
                "يساعد في تحليل متطلبات التكامل ومراجعة API Documentation وتجهيز حالات الاختبار.",
              days: [
                {
                  id: "sales-engineer-agent-integration-1",
                  title: "Analyze API Integration Requirements",
                  url: "https://learning.postman.com/docs/introduction/overview/",
                  note: "يقرأ API Documentation المتاحة ويستخرج Endpoints وAuthentication وRequest/Response Schemas والاعتماديات. يقترح Test Cases، ولا ينفذ اتصالات على أنظمة العميل دون صلاحية صريحة.",
                },
              ],
            },

            rfpAgent: {
              title: "RFP & Compliance Agent",
              description:
                "يستخرج بنود RFP وRFI وينظم الإجابات والأدلة والمسؤوليات.",
              days: [
                {
                  id: "sales-engineer-agent-rfp-1",
                  title: "Manage RFP Response Evidence",
                  url: "https://www.presales-handbook.com/playbook",
                  note: "يصنف بنود المنافسة إلى Technical وSecurity وIntegration وPerformance وCommercial Dependencies. يبحث عن إجابات معتمدة، ويحدد البنود التي تحتاج إلى موافقة الفريق المختص.",
                },
              ],
            },

            demoAgent: {
              title: "Product Demo Agent",
              description:
                "يجهز سيناريوهات العرض الفني ويربط كل سيناريو بمشكلة حقيقية لدى العميل.",
              days: [
                {
                  id: "sales-engineer-agent-demo-1",
                  title: "Generate Personalized Demo Plan",
                  url: "https://platform.openai.com/docs/",
                  note: "ينشئ Demo Agenda وScenario Steps وExpected Outcomes وPotential Questions بناءً على متطلبات العميل، ويشير إلى الوظائف التي تحتاج إلى تجهيز مسبق أو تحقق.",
                },
              ],
            },

            pocAgent: {
              title: "Proof of Concept Agent",
              description:
                "يتابع خطة PoC ومعايير النجاح والاختبارات والنتائج والمشكلات.",
              days: [
                {
                  id: "sales-engineer-agent-poc-1",
                  title: "Monitor PoC Progress",
                  url: "https://www.atlassian.com/agile/product-management/proof-of-concept",
                  note: "يتابع Test Cases وOwners وDeadlines وActual Results، ويقارن النتائج بمعايير النجاح المتفق عليها. ينبه إلى الاختبارات الفاشلة والبيانات الناقصة دون إعلان نجاح PoC من تلقاء نفسه.",
                },
              ],
            },

            securityAgent: {
              title: "Security & Compliance Agent",
              description:
                "يساعد في تنظيم أسئلة الأمن والامتثال والبحث عن الإجابات من الوثائق المعتمدة.",
              days: [
                {
                  id: "sales-engineer-agent-security-1",
                  title: "Prepare Security Questionnaire",
                  url: "https://www.nist.gov/cyberframework",
                  note: "يصنف أسئلة العميل المتعلقة بالهوية والتشفير وإدارة الوصول والنسخ الاحتياطي والخصوصية والامتثال. يربط الإجابات بالأدلة الرسمية ويحيل البنود الحساسة إلى Security Team.",
                },
              ],
            },

            handoverAgent: {
              title: "Technical Handover Agent",
              description:
                "يجمع المعلومات والقرارات الفنية المعتمدة ويجهز حزمة التسليم لفريق Delivery.",
              days: [
                {
                  id: "sales-engineer-agent-handover-1",
                  title: "Prepare Delivery Handover Package",
                  url: "https://www.atlassian.com/software/confluence",
                  note: "يجمع Requirements وApproved Architecture وIntegration Details وAssumptions وRisks وScope وOpen Items والوعود الفنية المعتمدة، ثم ينشئ Handover Checklist للمراجعة قبل بدء التنفيذ.",
                },
              ],
            },

            orchestrationAgent: {
              title: "Sales Engineering Orchestrator",
              description:
                "ينسق عمل الوكلاء المتخصصين ويربط مخرجاتهم بسياق الفرصة الفنية، مع إدارة الموافقات ونقاط التصعيد.",
              days: [
                {
                  id: "sales-engineer-agent-orchestrator-1",
                  title: "Coordinate the Technical Opportunity Workflow",
                  url: "https://docs.n8n.io/",
                  note: "يستقبل بيانات الفرصة، ويحدد الوكلاء المطلوبين حسب المرحلة، ثم يجمع نتائج Research وDiscovery وArchitecture وRFP وPoC وDemo. يتابع المهام الناقصة ويطلب موافقة Sales Engineer قبل إرسال أي التزام أو مستند للعميل.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Sales Engineer
     * ----------------------------------------------------- */

    skills: [
      "Sales Engineering",
      "Technical Sales",
      "Pre-Sales Engineering",
      "Solution Consulting",
      "Solution Engineering",
      "Technical Discovery",
      "Requirements Gathering",
      "Business Needs Analysis",
      "Technical Requirements Analysis",
      "Solution Fit Assessment",
      "Product Knowledge",
      "Technical Product Demonstration",
      "Enterprise Product Demonstrations",
      "Proof of Concept (PoC)",
      "PoC Planning and Execution",
      "Proof of Value (PoV)",
      "Solution Architecture",
      "Technical Solution Design",
      "System Architecture",
      "Integration Architecture",
      "API Fundamentals",
      "REST APIs",
      "API Testing",
      "Postman",
      "Swagger / OpenAPI",
      "Webhooks",
      "Third-Party Integrations",
      "Database Fundamentals",
      "SQL Fundamentals",
      "Data Mapping",
      "Data Migration Awareness",
      "Cloud Computing Fundamentals",
      "AWS Fundamentals",
      "Microsoft Azure Fundamentals",
      "Google Cloud Fundamentals",
      "Networking Fundamentals",
      "TCP/IP Fundamentals",
      "DNS and HTTP/HTTPS",
      "Firewalls and Network Security",
      "Authentication and Authorization",
      "OAuth 2.0",
      "SSO and Identity Management",
      "Cybersecurity Fundamentals",
      "Data Privacy and Compliance Awareness",
      "Scalability Assessment",
      "Performance Evaluation",
      "Technical Feasibility Assessment",
      "Technical Risk Assessment",
      "RFP Response",
      "RFI Response",
      "Request for Proposal Analysis",
      "Compliance Matrix Preparation",
      "Technical Documentation",
      "Architecture Diagrams",
      "Technical Whiteboarding",
      "Solution Presentations",
      "Technical Storytelling",
      "Customer Workshops",
      "Technical Stakeholder Communication",
      "Executive-Level Presentations",
      "Business Value Communication",
      "Value Proposition Development",
      "ROI Analysis",
      "Total Cost of Ownership (TCO)",
      "Competitive Technical Analysis",
      "Technical Objection Handling",
      "Technical Negotiation Support",
      "Sales Collaboration",
      "Account Executive Collaboration",
      "Product Team Collaboration",
      "Engineering Collaboration",
      "Implementation Team Coordination",
      "Technical Handover",
      "Customer Requirements Documentation",
      "CRM Management",
      "Salesforce",
      "HubSpot",
      "Microsoft Dynamics 365",
      "LinkedIn Sales Navigator",
      "Apollo.io",
      "Microsoft PowerPoint",
      "Google Slides",
      "Microsoft Visio",
      "Lucidchart",
      "Draw.io",
      "Miro",
      "GitHub",
      "Visual Studio Code",
      "Docker Fundamentals",
      "AWS Management Console",
      "Microsoft Azure Portal",
      "Google Cloud Console",
      "Microsoft Excel",
      "Power BI",
      "Gong",
      "Loopio",
      "Responsive",
      "PandaDoc",
      "DocuSign",
      "Zoom",
      "Microsoft Teams",
      "Loom",
      "Confluence",
      "Notion",
      "Analytical Thinking",
      "Problem Solving",
      "Customer-Centric Thinking",
      "Active Listening",
      "Cross-Functional Collaboration",
      "Time Management",
      "Prioritization",
      "Presentation Skills",
      "Adaptability",
      "Technical Curiosity",
      "Attention to Detail",
      "Commercial Awareness",
      "Continuous Learning",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Sales Engineer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / الهندسة البيعية",
      level: "المستوى المهني",
      title: "Sales Engineer",
      arabicTitle: "مهندس مبيعات",
      intro:
        "مهندس المبيعات هو حلقة الوصل بين احتياجات العميل الفنية والحلول التقنية التي تقدمها الشركة. يفهم المشكلة، ويحلل المتطلبات، ويصمم الحل المناسب، ويشرح طريقة عمله من خلال العروض الفنية والاختبارات العملية وإثبات المفهوم (PoC)، بالتعاون مع فرق المبيعات والهندسة والمنتج.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "ماذا يفعل مهندس المبيعات؟",
      roleSummaryText:
        "يعمل مهندس المبيعات على فهم المتطلبات الفنية والتجارية للعملاء، وتقييم مدى توافق المنتج أو الخدمة معها، ثم إعداد الحل التقني المناسب وشرحه للعميل. تشمل مسؤولياته جلسات الاكتشاف الفني، وتصميم الحلول، والعروض التوضيحية، واختبارات التكامل، وإدارة تجارب إثبات المفهوم، والإجابة عن الاستفسارات الفنية في المناقصات والعروض التجارية. يختلف العمق التقني المطلوب حسب المجال؛ فقد يعمل في البرمجيات أو الحوسبة السحابية أو الشبكات أو الأمن السيبراني أو أنظمة المؤسسات.",
      focus: "المحاور الأساسية للدور",
      focusItems: [
        "فهم احتياجات العميل وتحويلها إلى متطلبات فنية واضحة.",
        "تقييم توافق المنتج مع بيئة العميل وأنظمته الحالية.",
        "تصميم الحلول التقنية وشرح مكوناتها وتكاملاتها.",
        "تقديم عروض تقنية وتجارب عملية توضح قيمة الحل.",
        "إعداد وإدارة اختبارات إثبات المفهوم (PoC).",
        "دعم الردود الفنية على RFP وRFI ومتطلبات الامتثال.",
        "تقييم المخاطر الفنية والأداء والأمان وقابلية التوسع.",
        "التعاون مع المبيعات والهندسة والمنتج وفرق التنفيذ.",
      ],
      organize: "الفرق بين الأدوار القريبة",
      organizeText:
        "مهندس المبيعات يركز على الجانب الفني للحل خلال رحلة البيع، بما يشمل تحليل المتطلبات وتصميم الحل والعروض الفنية والاختبارات. أما Sales Executive فيقود الجانب التجاري وإدارة الصفقة والتفاوض والإغلاق. وقد يكون Pre-Sales Consultant أوسع في استشارات الحلول وربطها باحتياجات الأعمال، بينما قد يتعمق Solution Architect أكثر في التصميم المعماري والتفاصيل التقنية. تتداخل المسؤوليات والمسميات من شركة إلى أخرى.",
      sourceTitle: "مصادر التعلم والمتابعة",
      sourceHelp:
        "قنوات ومجتمعات ومصادر تساعدك على فهم المنتجات والتقنيات وممارسات الهندسة البيعية.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل مهندس المبيعات",
      dayIntro:
        "تختلف تفاصيل اليوم حسب طبيعة المنتج وحجم العملاء والصفقات، لكن العمل يجمع عادةً بين التحضير الفني واجتماعات العملاء وتصميم الحلول والتنسيق الداخلي.",
      junior: "مستوى مبتدئ",
      senior: "مستوى خبير",
      noDaysJunior: "لا توجد مهام يومية مضافة للمستوى المبتدئ حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى الخبير حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "هذا التخصص مناسب لمن يجمع بين الفهم التقني والقدرة على التواصل مع العملاء وشرح الحلول. لا يشترط أن يكتب مهندس المبيعات الكود في كل الوظائف؛ يعتمد ذلك على المنتج والصناعة ومستوى التعقيد التقني.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم حفظ تقدمك في هذا التخصص من خلال المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Sales Engineering",
      level: "Professional Level",
      title: "Sales Engineer",
      arabicTitle: "Sales Engineer",
      intro:
        "A Sales Engineer connects customer requirements with the technical solutions offered by a company. The role involves understanding customer problems, analyzing requirements, designing suitable solutions, and explaining their value through technical demonstrations and proof-of-concept activities in collaboration with Sales, Engineering, and Product teams.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge & Learning",
      tools: "Tools",
      practice: "Practical Training",
      dayTab: "A Day in the Role",
      roleSummary: "What Does a Sales Engineer Do?",
      roleSummaryText:
        "A Sales Engineer identifies customer technical and business requirements, evaluates product fit, and designs and explains appropriate technical solutions. Responsibilities may include technical discovery, solution design, product demonstrations, integration testing, proof-of-concept management, and responding to technical requirements in RFPs and RFIs. Required technical depth varies by industry, including software, cloud computing, networking, cybersecurity, and enterprise systems.",
      focus: "Core Areas of Responsibility",
      focusItems: [
        "Understand customer needs and translate them into clear technical requirements.",
        "Evaluate product compatibility with customer environments and existing systems.",
        "Design technical solutions and explain their components and integrations.",
        "Deliver technical demonstrations that communicate the solution's value.",
        "Plan and manage Proof of Concept (PoC) activities.",
        "Support technical responses to RFPs, RFIs, and compliance requirements.",
        "Evaluate technical risks, performance, security, and scalability.",
        "Collaborate with Sales, Engineering, Product, and Implementation teams.",
      ],
      organize: "How This Role Differs from Related Roles",
      organizeText:
        "A Sales Engineer focuses on the technical side of the sales journey, including requirements analysis, solution design, technical demonstrations, and testing. A Sales Executive leads the commercial process, manages opportunities, negotiates, and closes deals. A Pre-Sales Consultant may take a broader solution-consulting approach, connecting solutions to business needs, while a Solution Architect may focus more deeply on architecture and technical design. Responsibilities and titles vary across companies.",
      sourceTitle: "Learning & Reference Sources",
      sourceHelp:
        "Channels, communities, and learning resources for understanding products, technologies, and sales engineering practices.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Sales Engineer",
      dayIntro:
        "Daily responsibilities vary according to the product, customer size, and sales opportunities, but typically combine technical preparation, customer meetings, solution design, and internal coordination.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the junior level yet.",
      noDaysSenior: "No daily tasks have been added for the senior level yet.",
      dayNumber: "Day",
      profileNote:
        "This role suits people who combine technical understanding with strong communication and customer-facing skills. Coding is not required in every Sales Engineer position; the technical depth depends on the product, industry, and complexity of the solution.",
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
      "[Sales Engineer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-sales-engineer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Sales Engineer] Failed to register profile.");
    return;
  }

  console.info("[Sales Engineer] Profile registered successfully.");
})();
