(() => {
  "use strict";

  /* =========================================================
   * 1. N8n Developer DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والتعليمية لتخصص n8n Developer
     * ----------------------------------------------------- */

    sources: [
      {
        id: "source-1",
        title: "n8n Official Documentation",
        url: "https://docs.n8n.io/",
        type: "Official Documentation",
        note: "المرجع الرسمي لتعلم n8n وفهم Workflows وNodes وCredentials وExpressions وIntegrations وإدارة الأتمتة.",
      },
      {
        id: "source-2",
        title: "n8n Official YouTube Channel",
        url: "https://www.youtube.com/@n8n-io",
        type: "YouTube",
        note: "شروحات مرئية وتطبيقات عملية لبناء Workflows وأتمتة العمليات وربط التطبيقات والخدمات.",
      },
      {
        id: "source-3",
        title: "n8n Official Blog",
        url: "https://blog.n8n.io/",
        type: "Blog",
        note: "مقالات تعليمية ودراسات تطبيقية وأمثلة عن Workflow Automation وAI Automation والتكاملات.",
      },
      {
        id: "source-4",
        title: "n8n Templates Library",
        url: "https://n8n.io/workflows/",
        type: "Workflow Examples",
        note: "مكتبة تحتوي على Workflows جاهزة يمكن دراستها وتخصيصها وفهم طريقة بناء الأتمتة من خلالها.",
      },
      {
        id: "source-5",
        title: "n8n Community Forum",
        url: "https://community.n8n.io/",
        type: "Community",
        note: "مجتمع متخصص لمناقشة المشكلات التقنية وتبادل الحلول والأفكار ومشاركة Workflows.",
      },
      {
        id: "source-6",
        title: "n8n GitHub Repository",
        url: "https://github.com/n8n-io/n8n",
        type: "GitHub",
        note: "الاطلاع على الكود المصدري والبنية الداخلية والمكونات والتحديثات والمساهمات المجتمعية.",
      },
      {
        id: "source-7",
        title: "n8n Academy",
        url: "https://academy.n8n.io/",
        type: "Learning Platform",
        note: "مواد تعليمية منظمة لتعلم أساسيات n8n وتطوير مهارات بناء الأتمتة.",
      },
      {
        id: "source-8",
        title: "JavaScript Official Documentation",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        type: "Documentation",
        note: "تعلم JavaScript واستخدامها في Code Nodes وExpressions ومعالجة البيانات داخل Workflows.",
      },
      {
        id: "source-9",
        title: "Node.js Official Documentation",
        url: "https://nodejs.org/docs/latest/api/",
        type: "Documentation",
        note: "فهم بيئة Node.js والوحدات البرمجية والتعامل مع APIs والعمليات غير المتزامنة.",
      },
      {
        id: "source-10",
        title: "REST API Tutorial",
        url: "https://restfulapi.net/",
        type: "Tutorial",
        note: "تعلم مفاهيم REST APIs وHTTP Methods وStatus Codes وRequest وResponse.",
      },
      {
        id: "source-11",
        title: "Postman Learning Center",
        url: "https://learning.postman.com/",
        type: "Learning Platform",
        note: "تعلم اختبار APIs وإرسال الطلبات وتحليل الاستجابات والتحقق من التكاملات.",
      },
      {
        id: "source-12",
        title: "Webhook Documentation",
        url: "https://webhooks.fyi/",
        type: "Technical Reference",
        note: "فهم Webhooks وآليات إرسال واستقبال الأحداث وربط الأنظمة بشكل لحظي.",
      },
      {
        id: "source-13",
        title: "JSON Official Introduction",
        url: "https://www.json.org/json-en.html",
        type: "Technical Reference",
        note: "فهم بنية JSON المستخدمة في نقل البيانات بين Nodes والتطبيقات والخدمات.",
      },
      {
        id: "source-14",
        title: "HTTP MDN Guide",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        type: "Documentation",
        note: "مرجع لفهم HTTP وHeaders وAuthentication وRequests وResponses.",
      },
      {
        id: "source-15",
        title: "OpenAI API Documentation",
        url: "https://platform.openai.com/docs/",
        type: "AI Documentation",
        note: "تعلم ربط نماذج الذكاء الاصطناعي مع n8n وبناء AI Workflows والتطبيقات الذكية.",
      },
      {
        id: "source-16",
        title: "LangChain Documentation",
        url: "https://python.langchain.com/docs/",
        type: "AI Documentation",
        note: "التعرف على مفهوم AI Agents وLLM Applications وRAG والتكاملات الذكية.",
      },
      {
        id: "source-17",
        title: "Supabase Documentation",
        url: "https://supabase.com/docs",
        type: "Documentation",
        note: "تعلم ربط n8n بقواعد البيانات وAuthentication وStorage وAPIs.",
      },
      {
        id: "source-18",
        title: "PostgreSQL Documentation",
        url: "https://www.postgresql.org/docs/",
        type: "Documentation",
        note: "تعلم SQL وإدارة البيانات وإنشاء الاستعلامات وربط قواعد البيانات مع Workflows.",
      },
      {
        id: "source-19",
        title: "Docker Documentation",
        url: "https://docs.docker.com/",
        type: "Documentation",
        note: "تعلم تشغيل n8n باستخدام Docker وإدارة Containers وVolumes وEnvironment Variables.",
      },
      {
        id: "source-20",
        title: "DigitalOcean Tutorials",
        url: "https://www.digitalocean.com/community/tutorials",
        type: "Tutorials",
        note: "شروحات عملية عن Linux Servers وDocker وCloud Hosting وتشغيل خدمات الأتمتة.",
      },
      {
        id: "source-21",
        title: "GitHub Actions Documentation",
        url: "https://docs.github.com/en/actions",
        type: "Documentation",
        note: "تعلم أتمتة عمليات التطوير والاختبار والنشر وربطها مع أنظمة Workflow Automation.",
      },
      {
        id: "source-22",
        title: "Make Academy",
        url: "https://www.make.com/en/academy",
        type: "Learning Platform",
        note: "دراسة مفاهيم Automation Scenarios وData Mapping وIntegration Design ومقارنتها بأساليب n8n.",
      },
      {
        id: "source-23",
        title: "Zapier Learn",
        url: "https://zapier.com/learn",
        type: "Learning Platform",
        note: "فهم أساسيات Business Automation وApp Integrations وتصميم العمليات الآلية.",
      },
      {
        id: "source-24",
        title: "YouTube n8n Workflow Tutorials",
        url: "https://www.youtube.com/results?search_query=n8n+workflow+tutorial",
        type: "Video Tutorials",
        note: "فيديوهات تطبيقية لبناء Workflows وربط التطبيقات وحل مشكلات التنفيذ.",
      },
      {
        id: "source-25",
        title: "YouTube n8n AI Automation Tutorials",
        url: "https://www.youtube.com/results?search_query=n8n+AI+automation+tutorial",
        type: "Video Tutorials",
        note: "شروحات لبناء AI Agents وربط LLMs وAutomated AI Workflows.",
      },
    ],

    /* -------------------------------------------------------
     * KNOWLEDGE
     * المعرفة التقنية لتخصص n8n Developer
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Workflow Automation Fundamentals",
        url: "https://docs.n8n.io/workflows/",
        note: "فهم أساسيات Workflow Automation وكيفية تحويل العمليات اليدوية إلى عمليات آلية مترابطة.",
      },
      {
        id: "knowledge-2",
        title: "n8n Architecture",
        url: "https://docs.n8n.io/hosting/",
        note: "فهم البنية الأساسية لـ n8n وطريقة تشغيله وإدارة مكوناته وبيئات الاستضافة.",
      },
      {
        id: "knowledge-3",
        title: "Nodes and Connections",
        url: "https://docs.n8n.io/workflows/components/",
        note: "فهم Nodes وConnections وطريقة انتقال البيانات بين خطوات Workflow.",
      },
      {
        id: "knowledge-4",
        title: "Triggers and Events",
        url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/",
        note: "فهم Trigger Nodes وتشغيل Workflows بناءً على أحداث أو مواعيد محددة.",
      },
      {
        id: "knowledge-5",
        title: "Webhook Architecture",
        url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/",
        note: "فهم استقبال البيانات الخارجية وتشغيل Workflows من خلال Webhooks.",
      },
      {
        id: "knowledge-6",
        title: "HTTP Request and REST APIs",
        url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
        note: "إتقان الاتصال بخدمات REST APIs باستخدام GET وPOST وPUT وPATCH وDELETE.",
      },
      {
        id: "knowledge-7",
        title: "JSON Data Structures",
        url: "https://docs.n8n.io/data/data-structure/",
        note: "فهم Objects وArrays وJSON Data Structures وكيفية التعامل مع البيانات داخل Nodes.",
      },
      {
        id: "knowledge-8",
        title: "Data Mapping",
        url: "https://docs.n8n.io/data/",
        note: "تعلم نقل البيانات بين Nodes وربط الحقول واستخدام البيانات الناتجة من الخطوات السابقة.",
      },
      {
        id: "knowledge-9",
        title: "Expressions",
        url: "https://docs.n8n.io/code/expressions/",
        note: "استخدام Expressions للوصول إلى البيانات وتحويل القيم وإنشاء Dynamic Parameters.",
      },
      {
        id: "knowledge-10",
        title: "JavaScript in n8n",
        url: "https://docs.n8n.io/code/code-node/",
        note: "استخدام JavaScript في Code Node لتنفيذ عمليات معالجة البيانات والمنطق البرمجي المخصص.",
      },
      {
        id: "knowledge-11",
        title: "Data Transformation",
        url: "https://docs.n8n.io/data/transforming-data/",
        note: "تعلم تنظيف البيانات وتحويلها ودمجها وإعادة تشكيلها بما يناسب التطبيقات المتصلة.",
      },
      {
        id: "knowledge-12",
        title: "Looping and Iteration",
        url: "https://docs.n8n.io/flow-logic/looping/",
        note: "فهم معالجة مجموعات البيانات وتكرار العمليات والتعامل مع العناصر المتعددة.",
      },
      {
        id: "knowledge-13",
        title: "Conditional Logic",
        url: "https://docs.n8n.io/flow-logic/",
        note: "إنشاء مسارات تنفيذ مختلفة باستخدام IF وSwitch وMerge والتحكم في سير العمليات.",
      },
      {
        id: "knowledge-14",
        title: "Error Handling",
        url: "https://docs.n8n.io/flow-logic/error-handling/",
        note: "تصميم آليات معالجة الأخطاء والتعامل مع حالات فشل Nodes وتنفيذ Error Workflows.",
      },
      {
        id: "knowledge-15",
        title: "Credentials and Authentication",
        url: "https://docs.n8n.io/credentials/",
        note: "فهم إدارة Credentials وربط الحسابات والخدمات الخارجية باستخدام آليات Authentication.",
      },
      {
        id: "knowledge-16",
        title: "OAuth2 Authentication",
        url: "https://docs.n8n.io/integrations/builtin/credentials/",
        note: "فهم OAuth2 وAccess Tokens وRefresh Tokens ومتطلبات الربط الآمن مع الخدمات.",
      },
      {
        id: "knowledge-17",
        title: "Database Integration",
        url: "https://docs.n8n.io/integrations/builtin/app-nodes/",
        note: "ربط قواعد البيانات وإجراء عمليات القراءة والكتابة والتحديث وحذف البيانات.",
      },
      {
        id: "knowledge-18",
        title: "SQL Fundamentals",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
        note: "إتقان أساسيات SQL والاستعلامات وJoins وFiltering وData Manipulation.",
      },
      {
        id: "knowledge-19",
        title: "Google Workspace Automation",
        url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/",
        note: "أتمتة Google Sheets وGoogle Drive وGmail وربطها مع أنظمة الأعمال.",
      },
      {
        id: "knowledge-20",
        title: "CRM Automation",
        url: "https://docs.n8n.io/integrations/",
        note: "فهم ربط أنظمة CRM وإدارة العملاء وتحديث بيانات Leads وأتمتة عمليات المبيعات.",
      },
      {
        id: "knowledge-21",
        title: "E-commerce Automation",
        url: "https://docs.n8n.io/integrations/",
        note: "تصميم Workflows لإدارة الطلبات والعملاء والمخزون والإشعارات وأنظمة التجارة الإلكترونية.",
      },
      {
        id: "knowledge-22",
        title: "Email Automation",
        url: "https://docs.n8n.io/integrations/builtin/app-nodes/",
        note: "إنشاء أنظمة إرسال واستقبال البريد الإلكتروني وتصنيف الرسائل وتنفيذ إجراءات تلقائية.",
      },
      {
        id: "knowledge-23",
        title: "AI Integration Fundamentals",
        url: "https://docs.n8n.io/advanced-ai/",
        note: "فهم ربط خدمات الذكاء الاصطناعي مع Workflows وإنشاء تطبيقات تعتمد على LLMs.",
      },
      {
        id: "knowledge-24",
        title: "AI Agents",
        url: "https://docs.n8n.io/advanced-ai/intro-tutorial/",
        note: "فهم AI Agents وTools وMemory وModel Integration وتصميم أنظمة تنفذ مهام متعددة الخطوات.",
      },
      {
        id: "knowledge-25",
        title: "Retrieval-Augmented Generation",
        url: "https://docs.n8n.io/advanced-ai/",
        note: "فهم RAG وربط المستندات وقواعد المعرفة مع النماذج اللغوية لتوفير إجابات مبنية على البيانات.",
      },
      {
        id: "knowledge-26",
        title: "Vector Databases",
        url: "https://docs.n8n.io/advanced-ai/",
        note: "فهم Embeddings وVector Search وتخزين واسترجاع المعلومات لدعم تطبيقات AI.",
      },
      {
        id: "knowledge-27",
        title: "API Integration Design",
        url: "https://docs.n8n.io/integrations/custom-operations/",
        note: "تصميم تكاملات مرنة مع الخدمات الخارجية والتعامل مع API Parameters وHeaders وResponses.",
      },
      {
        id: "knowledge-28",
        title: "Custom Node Development",
        url: "https://docs.n8n.io/integrations/creating-nodes/overview/",
        note: "فهم كيفية إنشاء Custom Nodes وإضافة تكاملات مخصصة إلى منصة n8n.",
      },
      {
        id: "knowledge-29",
        title: "Self-Hosting n8n",
        url: "https://docs.n8n.io/hosting/installation/",
        note: "تعلم استضافة n8n وإعداده على الخوادم وإدارة متغيرات البيئة وبيئة التشغيل.",
      },
      {
        id: "knowledge-30",
        title: "Docker Deployment",
        url: "https://docs.n8n.io/hosting/installation/docker/",
        note: "فهم تشغيل n8n باستخدام Docker وإدارة Containers وPersistent Storage.",
      },
      {
        id: "knowledge-31",
        title: "Queue Mode and Scaling",
        url: "https://docs.n8n.io/hosting/scaling/queue-mode/",
        note: "فهم Queue Mode وRedis وWorkers وتوزيع تنفيذ Workflows على عدة عمليات.",
      },
      {
        id: "knowledge-32",
        title: "Workflow Performance Optimization",
        url: "https://docs.n8n.io/hosting/scaling/",
        note: "تحسين أداء Workflows وتقليل استهلاك الموارد وإدارة تنفيذ العمليات الكبيرة.",
      },
      {
        id: "knowledge-33",
        title: "Workflow Testing and Debugging",
        url: "https://docs.n8n.io/workflows/executions/",
        note: "تحليل Execution Data ومراجعة الأخطاء واختبار خطوات Workflow والتأكد من صحة النتائج.",
      },
      {
        id: "knowledge-34",
        title: "Workflow Versioning",
        url: "https://docs.n8n.io/source-control-environments/",
        note: "إدارة إصدارات Workflows ومزامنة التعديلات وتنظيم بيئات التطوير والإنتاج.",
      },
      {
        id: "knowledge-35",
        title: "Security Best Practices",
        url: "https://docs.n8n.io/hosting/securing/",
        note: "تأمين حسابات n8n وCredentials وWebhooks وبيئة التشغيل وحماية البيانات الحساسة.",
      },
      {
        id: "knowledge-36",
        title: "Execution Monitoring",
        url: "https://docs.n8n.io/workflows/executions/",
        note: "مراقبة عمليات التنفيذ ومراجعة حالات النجاح والفشل وتحليل سجلات التشغيل.",
      },
      {
        id: "knowledge-37",
        title: "Environment Configuration",
        url: "https://docs.n8n.io/hosting/configuration/environment-variables/",
        note: "إدارة Environment Variables وإعدادات التشغيل والاتصال بالخدمات المختلفة.",
      },
      {
        id: "knowledge-38",
        title: "DevOps Fundamentals for n8n",
        url: "https://docs.docker.com/",
        note: "فهم أساسيات Linux وDocker وNetworking وDeployment اللازمة لتشغيل وإدارة أنظمة الأتمتة.",
      },
      {
        id: "knowledge-39",
        title: "Business Process Automation",
        url: "https://n8n.io/",
        note: "تحليل العمليات التجارية وتحويلها إلى Workflows قابلة للقياس والتطوير والصيانة.",
      },
      {
        id: "knowledge-40",
        title: "Production Workflow Architecture",
        url: "https://docs.n8n.io/hosting/",
        note: "تصميم Workflows مستقرة وقابلة للتوسع مع مراعاة الأداء والأمان وإدارة الأخطاء والصيانة.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات المستخدمة بواسطة n8n Developer
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Manual Process Mapping",
          year: "قبل انتشار الحوسبة",
          url: "",
          note: "رسم خطوات العمليات التجارية يدويًا باستخدام الورق والمخططات لتحديد نقطة البداية والقرارات والمدخلات والمخرجات قبل تحويل العملية إلى Workflow آلي.",
        },
        {
          id: "before-2",
          title: "Paper-Based Data Entry",
          year: "قبل انتشار الحوسبة",
          url: "",
          note: "تسجيل بيانات العملاء والطلبات والمخزون والمعاملات يدويًا في السجلات والنماذج الورقية، وهي العمليات التي يسعى Automation Developer إلى تقليل العمل اليدوي فيها.",
        },
        {
          id: "before-3",
          title: "Standard Operating Procedures (SOPs)",
          year: "القرن العشرين",
          url: "",
          note: "توثيق خطوات العمل والسياسات والاستثناءات التي يتبعها الموظفون، حتى يستطيع المطور تحويل الإجراءات المتكررة إلى Workflows واضحة وقابلة للاختبار.",
        },
        {
          id: "before-4",
          title: "Flowcharts and Decision Trees",
          year: "القرن العشرين",
          url: "",
          note: "استخدام المخططات الانسيابية وشجرات القرارات لتوضيح مسارات العمليات وشروط If/Else والحالات الاستثنائية قبل تنفيذها داخل أدوات الأتمتة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "JavaScript",
          year: 1995,
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
          note: "لغة البرمجة المستخدمة لكتابة Expressions ومعالجة البيانات داخل n8n، وإنشاء Code Nodes وتطوير Custom Nodes والتعامل مع JSON.",
        },
        {
          id: "tool-2",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "قاعدة بيانات علائقية لتخزين بيانات التطبيقات والعملاء والطلبات وتنفيذ SQL Queries وربط قواعد البيانات بالـ Workflows.",
        },
        {
          id: "tool-3",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات ملفات المشروع وتتبع التعديلات وإنشاء Branches والرجوع إلى نسخ سابقة من الكود والإعدادات.",
        },
        {
          id: "tool-4",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "تخزين البيانات وتنظيمها وتحديث الصفوف تلقائيًا وإنشاء تقارير وربط العمليات التجارية بالجداول من خلال n8n.",
        },
        {
          id: "tool-5",
          title: "AWS",
          year: 2006,
          url: "https://aws.amazon.com/",
          note: "استخدام خدمات Amazon Web Services لاستضافة وتشغيل وتوسيع أنظمة الأتمتة والتكاملات وقواعد البيانات والخدمات السحابية.",
        },
        {
          id: "tool-6",
          title: "Google Cloud",
          year: 2008,
          url: "https://cloud.google.com/",
          note: "استخدام البنية السحابية لتشغيل التطبيقات والخدمات وقواعد البيانات والتكامل مع خدمات Google المختلفة.",
        },
        {
          id: "tool-7",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة الأكواد وإدارة المستودعات وPull Requests والتعاون مع المطورين وحفظ ملفات Custom Nodes وإعدادات المشروع.",
        },
        {
          id: "tool-8",
          title: "Node.js",
          year: 2009,
          url: "https://nodejs.org/",
          note: "بيئة تشغيل JavaScript خارج المتصفح، وتُستخدم في بيئة n8n وفي تطوير وتشغيل المكونات البرمجية وCustom Nodes.",
        },
        {
          id: "tool-9",
          title: "Redis",
          year: 2009,
          url: "https://redis.io/",
          note: "تخزين البيانات المؤقتة وإدارة Queues، ويُستخدم مع n8n في Queue Mode لتوزيع تنفيذ المهام بين Main Instance وWorkers.",
        },
        {
          id: "tool-10",
          title: "Cloudflare",
          year: 2010,
          url: "https://www.cloudflare.com/",
          note: "إدارة DNS وReverse Proxy وSSL وحماية الخدمات المستضافة، وتحسين الوصول إلى خدمات n8n المنشورة على الإنترنت.",
        },
        {
          id: "tool-11",
          title: "DigitalOcean",
          year: 2011,
          url: "https://www.digitalocean.com/",
          note: "استضافة n8n على VPS وإدارة الخوادم والتطبيقات وقواعد البيانات، مع إمكانية إعداد بيئة Self-Hosted.",
        },
        {
          id: "tool-12",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وإرسال HTTP Requests وفحص Responses وHeaders وAuthentication قبل بناء التكامل داخل n8n.",
        },
        {
          id: "tool-13",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "تنظيم البيانات داخل جداول مترابطة واستخدامها كمساحة لإدارة العمليات والعملاء والمهام وربطها بالـ Workflows.",
        },
        {
          id: "tool-14",
          title: "Google Drive",
          year: 2012,
          url: "https://drive.google.com/",
          note: "إدارة الملفات والمستندات ورفعها وتحميلها ومشاركتها تلقائيًا، وربط عمليات التخزين السحابي بباقي التطبيقات.",
        },
        {
          id: "tool-15",
          title: "Prometheus",
          year: 2012,
          url: "https://prometheus.io/",
          note: "جمع Metrics من الخدمات والبنية التحتية لمراقبة استهلاك الموارد وأداء الأنظمة واكتشاف المشكلات التشغيلية.",
        },
        {
          id: "tool-16",
          title: "Sentry",
          year: 2012,
          url: "https://sentry.io/",
          note: "تتبع Exceptions والأخطاء البرمجية ومراجعة تفاصيل حدوثها لمساعدة المطور على تشخيص مشكلات التكاملات والخدمات.",
        },
        {
          id: "tool-17",
          title: "Slack",
          year: 2013,
          url: "https://slack.com/",
          note: "إرسال الإشعارات والرسائل الآلية إلى قنوات الفريق وربط أنظمة الأعمال والتنبيهات التشغيلية بمساحات التواصل.",
        },
        {
          id: "tool-18",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "تشغيل n8n والتطبيقات وقواعد البيانات داخل Containers، وتوحيد بيئة التشغيل وتسهيل نشر الخدمات ونقلها.",
        },
        {
          id: "tool-19",
          title: "ngrok",
          year: 2013,
          url: "https://ngrok.com/",
          note: "إنشاء Public Endpoints للوصول إلى خدمات تعمل محليًا، واختبار Webhooks والتكاملات الخارجية قبل نشر المشروع على خادم فعلي.",
        },
        {
          id: "tool-20",
          title: "Grafana",
          year: 2014,
          url: "https://grafana.com/",
          note: "إنشاء Dashboards لمتابعة Metrics واستهلاك الموارد وأداء الخدمات، وعرض بيانات المراقبة القادمة من Prometheus ومصادر أخرى.",
        },
        {
          id: "tool-21",
          title: "Insomnia",
          year: 2014,
          url: "https://insomnia.rest/",
          note: "اختبار APIs وإدارة Requests وتجربة Authentication وHeaders وPayloads قبل ربط الخدمات الخارجية بالـ Workflows.",
        },
        {
          id: "tool-22",
          title: "Telegram Bot API",
          year: 2015,
          url: "https://core.telegram.org/bots/api",
          note: "إنشاء Telegram Bots واستقبال الرسائل وإرسال الإشعارات وتنفيذ الأوامر وربط المحادثات بالعمليات الآلية.",
        },
        {
          id: "tool-23",
          title: "Docker Compose",
          year: 2015,
          url: "https://docs.docker.com/compose/",
          note: "تشغيل n8n وPostgreSQL وRedis والخدمات المساعدة معًا باستخدام ملف Compose واحد لإدارة إعدادات وبيئات التشغيل.",
        },
        {
          id: "tool-24",
          title: "WhatsApp Business Platform",
          year: 2018,
          url: "https://developers.facebook.com/docs/whatsapp/",
          note: "ربط WhatsApp Business بالأنظمة الخارجية لاستقبال وإرسال الرسائل وإدارة قوالب الرسائل والإشعارات والمحادثات الآلية.",
        },
        {
          id: "tool-25",
          title: "Cloudflare Tunnel",
          year: 2018,
          url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/",
          note: "إتاحة الوصول إلى خدمات n8n أو التطبيقات المحلية من خلال اتصال آمن دون الحاجة إلى فتح Port مباشر على الخادم.",
        },
        {
          id: "tool-26",
          title: "n8n",
          year: 2019,
          url: "https://n8n.io/",
          note: "المنصة الأساسية لبناء Workflows وربط التطبيقات والخدمات وقواعد البيانات وواجهات APIs، باستخدام Visual Nodes وExpressions وCustom Code.",
        },
        {
          id: "tool-27",
          title: "n8n CLI",
          year: 2019,
          url: "https://docs.n8n.io/hosting/cli-commands/",
          note: "تنفيذ أوامر إدارة n8n من خلال Command Line Interface، مثل إدارة المستخدمين والبيانات وبعض عمليات الاستيراد والتصدير حسب الأمر المدعوم.",
        },
        {
          id: "tool-28",
          title: "Supabase",
          year: 2020,
          url: "https://supabase.com/",
          note: "استخدام PostgreSQL وAuthentication وStorage وAPIs الجاهزة لبناء Backend وربطه بالعمليات الآلية داخل n8n.",
        },
        {
          id: "tool-29",
          title: "n8n Cloud",
          year: 2020,
          url: "https://n8n.io/cloud/",
          note: "تشغيل وإدارة Workflows على استضافة n8n السحابية دون الحاجة إلى إعداد VPS أو إدارة البنية التحتية بنفسك.",
        },
        {
          id: "tool-30",
          title: "Uptime Kuma",
          year: 2021,
          url: "https://github.com/louislam/uptime-kuma",
          note: "مراقبة توافر خدمات n8n وواجهات APIs والخوادم وإرسال تنبيهات عند توقف الخدمات أو فشل الوصول إليها.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Pinecone",
          year: 2019,
          url: "https://www.pinecone.io/",
          note: "Vector Database لتخزين Embeddings وتنفيذ عمليات Semantic Search واسترجاع المعلومات، وتُستخدم في بناء أنظمة RAG وربط النماذج بمصادر المعرفة.",
        },
        {
          id: "ai-2",
          title: "Weaviate",
          year: 2019,
          url: "https://weaviate.io/",
          note: "قاعدة بيانات متجهية لإدارة Embeddings والبيانات المرتبطة بها، وتنفيذ عمليات Vector Search وHybrid Search في تطبيقات AI.",
        },
        {
          id: "ai-3",
          title: "OpenAI API",
          year: 2020,
          url: "https://platform.openai.com/",
          note: "دمج نماذج OpenAI في Workflows لتوليد المحتوى وتحليل النصوص والصور والصوت وتصنيف البيانات وتنفيذ المهام المعتمدة على النماذج.",
        },
        {
          id: "ai-4",
          title: "Qdrant",
          year: 2021,
          url: "https://qdrant.tech/",
          note: "Vector Database لتخزين وإدارة Embeddings وتنفيذ Similarity Search مع Filtering، وتُستخدم في تطبيقات RAG والبحث الدلالي.",
        },
        {
          id: "ai-5",
          title: "LangChain",
          year: 2022,
          url: "https://www.langchain.com/",
          note: "إطار عمل لبناء تطبيقات LLM وربط النماذج بالأدوات وواجهات APIs ومصادر البيانات، وتنظيم خطوات تنفيذ تطبيقات AI.",
        },
        {
          id: "ai-6",
          title: "LlamaIndex",
          year: 2022,
          url: "https://www.llamaindex.ai/",
          note: "إطار عمل لبناء تطبيقات RAG وربط النماذج اللغوية بالمستندات وقواعد المعرفة ومصادر البيانات الخارجية.",
        },
        {
          id: "ai-7",
          title: "Anthropic Claude API",
          year: 2023,
          url: "https://docs.anthropic.com/",
          note: "دمج نماذج Claude داخل Workflows لتحليل المستندات والنصوص وتلخيص المحتوى واستخدام Tool Calling في تطبيقات LLM.",
        },
        {
          id: "ai-8",
          title: "Google Gemini API",
          year: 2023,
          url: "https://ai.google.dev/",
          note: "استخدام نماذج Gemini في معالجة النصوص والصور والوسائط وتنفيذ مهام الذكاء الاصطناعي وربطها بالتطبيقات من خلال API.",
        },
        {
          id: "ai-9",
          title: "Ollama",
          year: 2023,
          url: "https://ollama.com/",
          note: "تشغيل نماذج لغوية محليًا على الأجهزة أو الخوادم وربطها بـ n8n لتجربة AI Workflows وتقليل الاعتماد على APIs الخارجية.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * المشروعات والتطبيقات العملية لتخصص n8n Developer
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Basic Workflow Automation",
        level: "Beginner",
        objective: "فهم أساسيات بناء Workflows وربط Nodes ببعضها.",
        tasks: [
          "إنشاء أول Workflow باستخدام Manual Trigger.",
          "إضافة Set Node لإنشاء بيانات تجريبية.",
          "ربط Nodes باستخدام Connections.",
          "تنفيذ Workflow ومراجعة النتائج.",
          "حفظ Workflow وتنظيم أسماء Nodes.",
        ],
        deliverable: "Basic automated workflow.",
      },
      {
        id: "practice-2",
        title: "Scheduled Email Automation",
        level: "Beginner",
        objective: "إنشاء نظام إرسال رسائل تلقائية وفق جدول زمني.",
        tasks: [
          "استخدام Schedule Trigger.",
          "تجهيز بيانات الرسالة.",
          "ربط Gmail أو Email Node.",
          "إضافة Dynamic Expressions.",
          "اختبار عملية الإرسال.",
        ],
        deliverable: "Scheduled email automation system.",
      },
      {
        id: "practice-3",
        title: "Google Sheets Automation",
        level: "Beginner",
        objective: "أتمتة عمليات قراءة وإضافة وتحديث البيانات.",
        tasks: [
          "الاتصال بحساب Google Sheets.",
          "قراءة بيانات الصفوف.",
          "إضافة بيانات جديدة.",
          "تحديث بيانات موجودة.",
          "تطبيق شروط IF لمعالجة البيانات.",
        ],
        deliverable: "Automated spreadsheet management workflow.",
      },
      {
        id: "practice-4",
        title: "Webhook Integration",
        level: "Beginner",
        objective: "إنشاء Workflow يستقبل بيانات من تطبيق خارجي.",
        tasks: [
          "إنشاء Webhook Node.",
          "استقبال JSON Payload.",
          "فحص Request Headers.",
          "استخراج البيانات باستخدام Expressions.",
          "إرجاع Response مناسب.",
        ],
        deliverable: "Webhook-based integration.",
      },
      {
        id: "practice-5",
        title: "REST API Integration",
        level: "Intermediate",
        objective: "ربط n8n بخدمات خارجية باستخدام HTTP Request.",
        tasks: [
          "اختيار Public REST API للتجربة.",
          "تنفيذ GET Request.",
          "تنفيذ POST Request.",
          "إعداد Headers وQuery Parameters.",
          "معالجة API Responses.",
          "التعامل مع Status Codes.",
        ],
        deliverable: "Reusable REST API integration.",
      },
      {
        id: "practice-6",
        title: "Lead Management Automation",
        level: "Intermediate",
        objective: "إنشاء نظام آلي لاستقبال وتنظيم العملاء المحتملين.",
        tasks: [
          "استقبال Lead من Webhook.",
          "التحقق من صحة البيانات.",
          "تحديد مصدر العميل.",
          "حفظ البيانات في Google Sheets أو CRM.",
          "إرسال إشعار إلى فريق المبيعات.",
          "إرسال رسالة تأكيد للعميل.",
        ],
        deliverable: "Automated lead management system.",
      },
      {
        id: "practice-7",
        title: "CRM Automation",
        level: "Intermediate",
        objective: "أتمتة عمليات إدارة العملاء والمبيعات.",
        tasks: [
          "ربط CRM باستخدام API أو Integration Node.",
          "إنشاء Contact جديد.",
          "تحديث بيانات العملاء.",
          "متابعة مراحل Sales Pipeline.",
          "إرسال تنبيهات عند تغير حالة العميل.",
          "منع تكرار تسجيل العملاء.",
        ],
        deliverable: "CRM automation workflow.",
      },
      {
        id: "practice-8",
        title: "E-commerce Order Automation",
        level: "Intermediate",
        objective: "أتمتة عمليات الطلبات والتجارة الإلكترونية.",
        tasks: [
          "استقبال Order Webhook.",
          "قراءة بيانات الطلب.",
          "التحقق من المنتجات والكميات.",
          "تحديث سجل الطلبات.",
          "إرسال إشعار للعميل.",
          "إبلاغ فريق تنفيذ الطلب.",
        ],
        deliverable: "E-commerce order processing workflow.",
      },
      {
        id: "practice-9",
        title: "Telegram Bot Automation",
        level: "Intermediate",
        objective: "بناء Telegram Bot متصل بأنظمة الأعمال.",
        tasks: [
          "إنشاء Telegram Bot.",
          "ربطه مع Telegram Trigger.",
          "استقبال الرسائل.",
          "تحديد نوع الأمر.",
          "تنفيذ عمليات البحث أو الاستعلام.",
          "إرسال ردود ديناميكية.",
        ],
        deliverable: "Interactive Telegram automation bot.",
      },
      {
        id: "practice-10",
        title: "JavaScript Data Processing",
        level: "Intermediate",
        objective: "تطوير مهارات معالجة البيانات باستخدام Code Node.",
        tasks: [
          "إنشاء Code Node.",
          "التعامل مع Arrays وObjects.",
          "استخدام Map وFilter وReduce.",
          "تنظيف البيانات غير الصحيحة.",
          "دمج البيانات من عدة Nodes.",
          "إرجاع البيانات بالصيغة المطلوبة.",
        ],
        deliverable: "Reusable data transformation workflow.",
      },
      {
        id: "practice-11",
        title: "Multi-API Integration",
        level: "Advanced",
        objective: "بناء نظام يجمع بيانات من عدة APIs.",
        tasks: [
          "الاتصال بأكثر من API.",
          "تنظيم API Authentication.",
          "توحيد Data Structures.",
          "دمج النتائج باستخدام Merge Node.",
          "معالجة الاختلافات بين البيانات.",
          "إنشاء Final Output موحد.",
        ],
        deliverable: "Multi-source API integration system.",
      },
      {
        id: "practice-12",
        title: "AI Content Generation",
        level: "Advanced",
        objective: "بناء نظام لإنشاء المحتوى باستخدام الذكاء الاصطناعي.",
        tasks: [
          "استقبال Topic من Google Sheets.",
          "إرسال البيانات إلى LLM.",
          "توليد المحتوى باستخدام Prompt Template.",
          "التحقق من جودة المخرجات.",
          "حفظ النتائج في قاعدة بيانات.",
          "إرسال المحتوى للمراجعة البشرية.",
        ],
        deliverable: "AI-powered content generation workflow.",
      },
      {
        id: "practice-13",
        title: "AI Customer Support Agent",
        level: "Advanced",
        objective: "إنشاء نظام دعم عملاء باستخدام AI Agent.",
        tasks: [
          "ربط Chat Model.",
          "إنشاء AI Agent.",
          "إضافة Knowledge Base.",
          "ربط أدوات البحث والاستعلام.",
          "إعداد Memory عند الحاجة.",
          "إضافة Human Handoff للحالات المعقدة.",
        ],
        deliverable: "AI customer support automation.",
      },
      {
        id: "practice-14",
        title: "RAG Knowledge Assistant",
        level: "Advanced",
        objective: "إنشاء مساعد ذكي يعتمد على مستندات الشركة.",
        tasks: [
          "تحميل المستندات.",
          "استخراج النصوص.",
          "تقسيم المحتوى إلى Chunks.",
          "إنشاء Embeddings.",
          "تخزين المتجهات في Vector Database.",
          "استرجاع المعلومات المناسبة.",
          "توليد إجابات مبنية على المصادر.",
        ],
        deliverable: "Document-based RAG assistant.",
      },
      {
        id: "practice-15",
        title: "AI Email Classification",
        level: "Advanced",
        objective: "تصنيف الرسائل الإلكترونية وتنفيذ إجراءات تلقائية.",
        tasks: [
          "استقبال رسائل البريد الإلكتروني.",
          "استخراج Subject وBody.",
          "تصنيف الرسائل باستخدام AI.",
          "تحديد الأولوية.",
          "توجيه الرسائل إلى الفريق المناسب.",
          "تسجيل التصنيفات والنتائج.",
        ],
        deliverable: "AI-powered email classification system.",
      },
      {
        id: "practice-16",
        title: "Custom n8n Node Development",
        level: "Advanced",
        objective: "تطوير Node مخصص للتكامل مع خدمة خارجية.",
        tasks: [
          "دراسة n8n Node Development.",
          "إنشاء Node Structure.",
          "تعريف Node Properties.",
          "إعداد API Operations.",
          "تنفيذ Authentication.",
          "إضافة Error Handling.",
          "اختبار Node محليًا.",
        ],
        deliverable: "Custom n8n integration node.",
      },
      {
        id: "practice-17",
        title: "Self-Hosted n8n Deployment",
        level: "Advanced",
        objective: "تشغيل n8n على خادم مستقل.",
        tasks: [
          "إعداد Linux Server.",
          "تثبيت Docker.",
          "إعداد Docker Compose.",
          "ربط PostgreSQL.",
          "إعداد Environment Variables.",
          "تفعيل HTTPS.",
          "إعداد النسخ الاحتياطي.",
        ],
        deliverable: "Production-ready self-hosted n8n environment.",
      },
      {
        id: "practice-18",
        title: "Workflow Error Handling System",
        level: "Advanced",
        objective: "إنشاء نظام مركزي لمتابعة أخطاء Workflows.",
        tasks: [
          "إنشاء Error Trigger Workflow.",
          "استقبال تفاصيل الأخطاء.",
          "تحديد Workflow المتأثر.",
          "تسجيل Execution Details.",
          "إرسال تنبيهات للفريق.",
          "إنشاء Error Reports.",
        ],
        deliverable: "Centralized workflow error monitoring.",
      },
      {
        id: "practice-19",
        title: "Business Process Automation",
        level: "Expert",
        objective: "أتمتة عملية أعمال متكاملة من البداية للنهاية.",
        tasks: [
          "تحليل Business Requirements.",
          "رسم Process Flow.",
          "تقسيم العملية إلى Sub-workflows.",
          "ربط CRM وEmail وDatabase.",
          "إضافة Business Rules.",
          "إضافة Monitoring وLogging.",
          "قياس الوقت والتكلفة قبل وبعد الأتمتة.",
        ],
        deliverable: "End-to-end business automation platform.",
      },
      {
        id: "practice-20",
        title: "Enterprise AI Automation Platform",
        level: "Expert",
        objective: "تصميم نظام أتمتة متكامل يجمع AI وAPIs وقواعد البيانات.",
        tasks: [
          "تصميم System Architecture.",
          "بناء Modular Workflows.",
          "دمج LLMs وAI Agents.",
          "إنشاء RAG Knowledge System.",
          "ربط عدة Business Applications.",
          "تطبيق Authentication وAccess Control.",
          "إعداد Queue Mode عند الحاجة.",
          "إضافة Monitoring وAlerting.",
          "اختبار الأداء والاعتمادية.",
          "إعداد Documentation.",
        ],
        deliverable: "Enterprise-grade AI automation platform.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات التقنية وحلولها لتخصص n8n Developer
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Workflow is not executing",
        note: `
        cause:
          "قد يكون Workflow غير مفعل أو Trigger غير مضبوط أو توجد مشكلة في إعدادات التنفيذ.",
        solution: [
          "مراجعة Workflow Activation Status.",
          "فحص Trigger Configuration.",
          "مراجعة Executions.",
          "التحقق من Schedule وTimezone.",
          "تجربة Manual Execution.",
        ],
        prevention: "اختبار Workflow قبل تفعيله ومراقبة عمليات التنفيذ.",`,
      },
      {
        id: "troubleshooting-2",
        title: "Webhook is not receiving requests",
        note: `
        cause:
          "مشكلة في Webhook URL أو طريقة HTTP Method أو إعدادات الوصول إلى الخادم.",
        solution: [
          "التحقق من Webhook URL.",
          "مراجعة HTTP Method.",
          "التأكد من استخدام Test URL أو Production URL الصحيح.",
          "مراجعة إعدادات Reverse Proxy.",
          "فحص Webhook Response.",
        ],
        prevention:
          "توثيق Webhook Endpoints واختبارها قبل ربط الأنظمة الخارجية.",`,
      },
      {
        id: "troubleshooting-3",
        title: "Invalid JSON Data",
        note: `
        cause: "وجود JSON غير صالح أو اختلاف في بنية البيانات المستقبلة.",
        solution: [
          "مراجعة JSON Syntax.",
          "التحقق من الأقواس والفواصل.",
          "فحص Data Types.",
          "استخدام JSON Parser عند الحاجة.",
          "اختبار Payload باستخدام بيانات صحيحة.",
        ],
        prevention: "التحقق من البيانات قبل إرسالها إلى الخطوات التالية.",`,
      },
      {
        id: "troubleshooting-4",
        title: "Expression Returns Undefined",
        note: `
        cause:
          "قد يكون اسم الحقل خاطئًا أو أن البيانات غير موجودة في Node المرجعي.",
        solution: [
          "مراجعة Input Data.",
          "التحقق من اسم Property.",
          "مراجعة Node References.",
          "استخدام Optional Chaining عند الحاجة.",
          "اختبار Expression باستخدام بيانات فعلية.",
        ],
        prevention: "التحقق من Data Structure قبل كتابة Expressions.",`,
      },
      {
        id: "troubleshooting-5",
        title: "HTTP 401 Unauthorized",
        note: `
        cause: "مشكلة في Authentication أو انتهاء صلاحية Access Token.",
        solution: [
          "مراجعة API Credentials.",
          "التحقق من Authorization Header.",
          "تحديث Access Token.",
          "مراجعة OAuth2 Configuration.",
          "التأكد من صلاحيات الحساب.",
        ],
        prevention: "إدارة Credentials ومتابعة صلاحية Tokens.",`,
      },
      {
        id: "troubleshooting-6",
        title: "HTTP 403 Forbidden",
        note: `
        cause:
          "الحساب أو التطبيق لا يمتلك الصلاحيات المطلوبة للوصول إلى المورد.",
        solution: [
          "مراجعة API Permissions.",
          "التحقق من Account Roles.",
          "مراجعة OAuth Scopes.",
          "التأكد من صلاحية الوصول للمورد.",
          "مراجعة قيود الخدمة الخارجية.",
        ],
        prevention: "تحديد الصلاحيات المطلوبة أثناء تصميم التكامل.",`,
      },
      {
        id: "troubleshooting-7",
        title: "HTTP 404 Not Found",
        note: `
        cause: "عنوان API أو Endpoint غير صحيح أو أن المورد المطلوب غير موجود.",
        solution: [
          "مراجعة Base URL.",
          "التحقق من Endpoint Path.",
          "مراجعة Resource ID.",
          "التأكد من API Version.",
          "اختبار الطلب باستخدام Postman.",
        ],
        prevention: "الاعتماد على API Documentation الرسمية.",`,
      },
      {
        id: "troubleshooting-8",
        title: "HTTP 429 Too Many Requests",
        note: `
        cause: "تجاوز عدد الطلبات المسموح به من API Provider.",
        solution: [
          "مراجعة API Rate Limits.",
          "تطبيق Wait أو Delay.",
          "استخدام Batching.",
          "تطبيق Retry Strategy مع Exponential Backoff.",
          "تقليل الطلبات المتكررة.",
        ],
        prevention: "تصميم Workflows تراعي حدود استخدام APIs.",`,
      },
      {
        id: "troubleshooting-9",
        title: "API Request Timeout",
        note: `
        cause:
          "استغراق API وقتًا أطول من المهلة المحددة أو وجود مشكلة في الاتصال.",
        solution: [
          "مراجعة API Response Time.",
          "فحص Network Connectivity.",
          "ضبط Timeout بما يناسب الخدمة.",
          "تقسيم العمليات الكبيرة.",
          "تطبيق Retry عند ملاءمته.",
        ],
        prevention:
          "مراقبة زمن الاستجابة وتصميم العمليات الطويلة بصورة مناسبة.",`,
      },
      {
        id: "troubleshooting-10",
        title: "Google Sheets Node Error",
        note: `
        cause:
          "قد تكون المشكلة في Credentials أو Spreadsheet ID أو أسماء الأعمدة أو صلاحيات الملف.",
        solution: [
          "إعادة فحص Google Credentials.",
          "مراجعة Spreadsheet ID.",
          "التحقق من Sheet Name.",
          "مراجعة Column Mapping.",
          "التأكد من صلاحيات الحساب المتصل.",
        ],
        prevention: "توحيد أسماء الأعمدة وتوثيق بنية الجداول.",`,
      },
      {
        id: "troubleshooting-11",
        title: "Duplicate Records",
        note: `
        cause: "تنفيذ Workflow أكثر من مرة دون التحقق من وجود السجل مسبقًا.",
        solution: [
          "إنشاء Unique Identifier.",
          "البحث عن السجل قبل الإضافة.",
          "استخدام Upsert عند توفره.",
          "إضافة Duplicate Detection.",
          "مراجعة Trigger Events.",
        ],
        prevention: "تصميم Idempotent Workflows.",`,
      },
      {
        id: "troubleshooting-12",
        title: "Incorrect Data Mapping",
        note: `
        cause: "اختلاف أسماء الحقول أو ترتيب البيانات أو أنواعها بين Nodes.",
        solution: [
          "مراجعة Input وOutput لكل Node.",
          "التحقق من Field Names.",
          "مراجعة Data Types.",
          "استخدام Edit Fields Node.",
          "اختبار Mapping ببيانات متعددة.",
        ],
        prevention: "اعتماد Data Schema موحد لكل تكامل.",`,
      },
      {
        id: "troubleshooting-13",
        title: "Code Node Execution Error",
        note: `
        cause:
          "وجود خطأ JavaScript أو مشكلة في التعامل مع Items أو Data Structure.",
        solution: [
          "مراجعة JavaScript Syntax.",
          "التحقق من Input Items.",
          "مراجعة Return Structure.",
          "فحص Null وUndefined Values.",
          "اختبار الكود على بيانات صغيرة.",
        ],
        prevention: "كتابة كود واضح واختبار الحالات المختلفة.",`,
      },
      {
        id: "troubleshooting-14",
        title: "Merge Node Produces Unexpected Results",
        note: `
        cause: "اختلاف البيانات أو طريقة الدمج أو عدم تطابق المفاتيح.",
        solution: [
          "مراجعة Merge Mode.",
          "فحص Input Streams.",
          "التحقق من Matching Fields.",
          "مراجعة عدد Items.",
          "اختبار كل مسار بصورة منفصلة.",
        ],
        prevention: "تحديد استراتيجية دمج البيانات قبل بناء Workflow.",`,
      },
      {
        id: "troubleshooting-15",
        title: "Workflow Runs Slowly",
        note: `
        cause:
          "كثرة API Requests أو معالجة بيانات كبيرة أو وجود عمليات غير ضرورية.",
        solution: [
          "تحليل Execution Time.",
          "تقليل Nodes غير الضرورية.",
          "استخدام Batch Processing.",
          "تحسين API Calls.",
          "مراجعة حجم البيانات.",
          "تقييم Queue Mode عند الحاجة.",
        ],
        prevention: "قياس الأداء بانتظام وتحسين Workflow Architecture.",`,
      },
      {
        id: "troubleshooting-16",
        title: "AI Agent Returns Incorrect Results",
        note: `
        cause:
          "ضعف Prompt أو نقص Context أو عدم وضوح الأدوات المتاحة للـ Agent.",
        solution: [
          "مراجعة System Prompt.",
          "توفير Context مناسب.",
          "تحديد مسؤوليات Agent.",
          "مراجعة Tool Descriptions.",
          "إضافة Output Validation.",
          "اختبار حالات الاستخدام المختلفة.",
        ],
        prevention: "تقييم مخرجات AI باستخدام Test Cases واضحة.",`,
      },
      {
        id: "troubleshooting-17",
        title: "RAG Returns Irrelevant Information",
        note: `
        cause:
          "مشكلة في Document Chunking أو Embeddings أو Retrieval Configuration.",
        solution: [
          "مراجعة جودة المستندات.",
          "تحسين Chunk Size.",
          "فحص Embedding Model.",
          "مراجعة Similarity Search.",
          "تحسين Retrieval Parameters.",
          "إضافة Source References.",
        ],
        prevention: "اختبار جودة الاسترجاع باستخدام مجموعة أسئلة مرجعية.",`,
      },
      {
        id: "troubleshooting-18",
        title: "AI Token Limit Exceeded",
        note: `
        cause: "تجاوز حجم Context أو Input Tokens الحدود المسموح بها للنموذج.",
        solution: [
          "تقليل حجم Prompt.",
          "تحديد Context Length.",
          "استخدام Summarization.",
          "تقسيم البيانات الكبيرة.",
          "اختيار نموذج مناسب.",
        ],
        prevention: "إدارة Token Usage ومراقبة أحجام الطلبات.",`,
      },
      {
        id: "troubleshooting-19",
        title: "Docker Container Keeps Restarting",
        note: `
        cause:
          "مشكلة في Environment Variables أو Database Connection أو موارد الخادم.",
        solution: [
          "مراجعة Docker Logs.",
          "التحقق من Environment Variables.",
          "فحص Database Connectivity.",
          "مراجعة Container Health.",
          "التحقق من موارد الخادم.",
        ],
        prevention: "اختبار إعدادات Docker ومراقبة صحة الخدمات.",`,
      },
      {
        id: "troubleshooting-20",
        title: "PostgreSQL Connection Failed",
        note: `
        cause:
          "خطأ في Connection Credentials أو Network Configuration أو Database Availability.",
        solution: [
          "مراجعة Database Host.",
          "التحقق من Port.",
          "مراجعة Username وPassword.",
          "التأكد من Database Availability.",
          "فحص Network Access.",
        ],
        prevention:
          "مراقبة اتصالات قواعد البيانات وإدارة Credentials بشكل آمن.",`,
      },
      {
        id: "troubleshooting-21",
        title: "Workflow Execution Data Missing",
        note: `
        cause:
          "إعدادات حفظ Execution Data أو سياسات تنظيف البيانات أو حدود الاحتفاظ.",
        solution: [
          "مراجعة Execution Data Settings.",
          "فحص Workflow Configuration.",
          "مراجعة Data Pruning.",
          "التحقق من Storage Capacity.",
          "مراجعة سياسات الاحتفاظ بالبيانات.",
        ],
        prevention: "إعداد سياسة واضحة لتخزين وتنظيف بيانات التنفيذ.",`,
      },
      {
        id: "troubleshooting-22",
        title: "Credentials Not Working After Deployment",
        note: `
        cause:
          "اختلاف إعدادات Encryption أو Environment Variables بين بيئات التشغيل.",
        solution: [
          "مراجعة N8N_ENCRYPTION_KEY.",
          "فحص Environment Configuration.",
          "التحقق من Credentials Storage.",
          "مراجعة إعدادات Deployment.",
          "اتباع إجراءات الاستعادة الرسمية.",
        ],
        prevention: "إدارة مفاتيح التشفير والنسخ الاحتياطية بطريقة آمنة.",`,
      },
      {
        id: "troubleshooting-23",
        title: "Workflow Executes Multiple Times",
        note: `
        cause:
          "وجود Duplicate Triggers أو إعادة إرسال Events أو تكرار Webhook Requests.",
        solution: [
          "مراجعة Trigger Configuration.",
          "فحص Event Sources.",
          "استخدام Unique Event IDs.",
          "تطبيق Idempotency Checks.",
          "مراجعة Retry Behavior.",
        ],
        prevention: "تصميم نظام يمنع تكرار تنفيذ الأحداث.",`,
      },
      {
        id: "troubleshooting-24",
        title: "Timezone and Scheduling Issues",
        note: `
        cause: "عدم تطابق Timezone بين n8n والخادم ومصادر البيانات.",
        solution: [
          "مراجعة Workflow Timezone.",
          "فحص Server Timezone.",
          "مراجعة Environment Variables.",
          "استخدام UTC عند تبادل التوقيتات.",
          "اختبار Schedule Trigger.",
        ],
        prevention: "اعتماد Timezone موحد وتوثيق إعدادات التوقيت.",`,
      },
      {
        id: "troubleshooting-25",
        title: "Production Workflow Fails Unexpectedly",
        note: `
        cause:
          "تغير API Responses أو انتهاء Credentials أو تغير بنية البيانات أو نقص الموارد.",
        solution: [
          "مراجعة Execution Logs.",
          "تحديد آخر تغيير ناجح.",
          "فحص Dependencies.",
          "مراجعة API Status.",
          "التحقق من Credentials.",
          "تفعيل Error Notifications.",
          "اختبار الإصلاح قبل إعادة النشر.",
        ],
        prevention:
          "استخدام Monitoring وTesting وVersion Control وخطة Rollback.",`,
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم العمل لمطور n8n
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Understanding Existing Workflows",
          url: "https://docs.n8n.io/workflows/",
          note: `Tasks:
            - مراجعة Workflows الموجودة داخل المشروع.
            - فهم Nodes وConnections.   
            - التعرف على Triggers المستخدمة.
            - مراجعة Input وOutput Data.
            - كتابة ملاحظات عن بنية النظام.

            Outcome:
              فهم بنية الأتمتة الحالية.`,
        },
        {
          id: "junior-day-2",
          title: "Building Basic Workflows",
          url: "https://docs.n8n.io/try-it-out/",
          note: `Tasks:
            - إنشاء Workflow جديد.
            - إضافة Manual Trigger.
            - استخدام Set وIF Nodes.
            - ربط خطوات التنفيذ.
            - اختبار النتائج.

            Outcome:
              إنشاء Workflows بسيطة.`,
        },
        {
          id: "junior-day-3",
          title: "Working with APIs",
          url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
          note: `Tasks:
            - مراجعة API Documentation.
            - اختبار GET وPOST Requests.
            - إعداد HTTP Request Node.
            - التعامل مع JSON Responses.
            - تسجيل نتائج الاختبارات.

            Outcome:
              القدرة على ربط الخدمات الخارجية.`,
        },
        {
          id: "junior-day-4",
          title: "Data Processing",
          url: "https://docs.n8n.io/data/data-structure/",
          note: `Tasks:
            - فهم JSON Objects وArrays.
            - استخدام Expressions.
            - تجربة Edit Fields Node.
            - معالجة البيانات باستخدام Code Node.
            - اختبار الحالات المختلفة.

            Outcome:
              معالجة البيانات داخل Workflows.`,
        },
        {
          id: "junior-day-5",
          title: "Webhook Development",
          url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/",
          note: `Tasks:
- إنشاء Webhook.
- استقبال External Requests.
- فحص Payload.
- إضافة Validation.
- اختبار Webhook Responses.

Outcome:
بناء Webhook Integrations.`,
        },
        {
          id: "junior-day-6",
          title: "Database Integration",
          url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.postgres/",
          note: `Tasks:
- التعرف على Database Nodes.
- الاتصال بقاعدة بيانات تجريبية.
- تنفيذ SELECT Queries.
- إضافة وتحديث السجلات.
- اختبار Database Responses.

Outcome:
تنفيذ عمليات قواعد البيانات.`,
        },
        {
          id: "junior-day-7",
          title: "Workflow Testing",
          url: "https://docs.n8n.io/workflows/executions/",
          note: `Tasks:
- تنفيذ Workflows باستخدام Test Data.
- مراجعة Execution History.
- تحديد الأخطاء.
- إصلاح Expressions.
- توثيق النتائج.

Outcome:
اكتساب مهارات اختبار الأتمتة.`,
        },
        {
          id: "junior-day-8",
          title: "Error Handling",
          url: "https://docs.n8n.io/flow-logic/error-handling/",
          note: `Tasks:
- دراسة Error Workflows.
- التعرف على Error Trigger.
- إضافة Error Notifications.
- اختبار سيناريوهات الفشل.
- مراجعة Execution Logs.

Outcome:
إنشاء Workflows أكثر اعتمادية.`,
        },
        {
          id: "junior-day-9",
          title: "Application Integrations",
          url: "https://docs.n8n.io/integrations/",
          note: `Tasks:
- ربط Google Sheets.
- ربط Gmail.
- ربط Telegram.
- تنفيذ عمليات نقل البيانات.
- اختبار التكاملات.

Outcome:
إنشاء تطبيقات Automation متعددة التكاملات.`,
        },
        {
          id: "junior-day-10",
          title: "Mini Automation Project",
          url: "https://n8n.io/workflows/",
          note: `Tasks:
- اختيار عملية أعمال بسيطة.
- تحليل خطوات العملية.
- تصميم Workflow.
- تنفيذ التكاملات.
- اختبار Workflow.
- كتابة Documentation.

Outcome:
إنجاز مشروع عملي متكامل للمبتدئين.`,
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Automation Architecture Planning",
          url: "https://docs.n8n.io/workflows/",
          note: `Tasks:
- مراجعة Business Requirements.
- تحليل العمليات الحالية.
- تحديد Automation Opportunities.
- تصميم Workflow Architecture.
- تحديد التكاملات والاعتماديات.
- مراجعة خطة التنفيذ مع الفريق.

Outcome:
خطة تقنية واضحة لمشروع الأتمتة.`,
        },
        {
          id: "senior-day-2",
          title: "Enterprise API Integrations",
          url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
          note: `Tasks:
- مراجعة API Contracts.
- تصميم Authentication Strategy.
- تنفيذ Multi-API Workflows.
- إدارة Rate Limits.
- توحيد Data Schemas.
- اختبار تكاملات الأنظمة.

Outcome:
بناء تكاملات مستقرة وقابلة للصيانة.`,
        },
        {
          id: "senior-day-3",
          title: "Advanced Workflow Engineering",
          url: "https://docs.n8n.io/flow-logic/subworkflows/",
          note: `Tasks:
- تصميم Modular Workflows.
- إنشاء Reusable Sub-workflows.
- تنفيذ Complex Conditional Logic.
- تحسين Data Processing.
- تطبيق Idempotency.
- مراجعة Workflow Dependencies.

Outcome:
بنية أتمتة قابلة لإعادة الاستخدام والتوسع.`,
        },
        {
          id: "senior-day-4",
          title: "AI Agents and LLM Integration",
          url: "https://docs.n8n.io/advanced-ai/",
          note: `Tasks:
- مراجعة AI Architecture.
- تطوير AI Agent Workflows.
- ربط LLM Providers.
- تصميم Agent Tools.
- إعداد Output Validation.
- تقييم جودة المخرجات.

Outcome:
أنظمة AI Automation موثوقة.`,
        },
        {
          id: "senior-day-5",
          title: "RAG and Knowledge Automation",
          url: "https://docs.n8n.io/advanced-ai/rag-in-n8n/",
          note: `Tasks:
- مراجعة Document Processing Pipeline.
- تحسين Chunking Strategy.
- اختبار Embedding Models.
- مراجعة Vector Database.
- تحسين Retrieval Quality.
- قياس دقة الإجابات.

Outcome:
تحسين أنظمة RAG والبحث الذكي.`,
        },
        {
          id: "senior-day-6",
          title: "Infrastructure and Deployment",
          url: "https://docs.n8n.io/hosting/installation/docker/",
          note: `Tasks:
- مراجعة Server Health.
- فحص Docker Containers.
- مراجعة PostgreSQL.
- إدارة Environment Variables.
- مراجعة HTTPS وReverse Proxy.
- التحقق من Backup Strategy.

Outcome:
بيئة تشغيل مستقرة وآمنة.`,
        },
        {
          id: "senior-day-7",
          title: "Scaling and Performance",
          url: "https://docs.n8n.io/hosting/scaling/queue-mode/",
          note: `Tasks:
- تحليل Workflow Execution Times.
- مراجعة Resource Utilization.
- تحسين Database Queries.
- تقييم Queue Mode.
- مراجعة Redis وWorkers.
- اختبار أحمال التشغيل.

Outcome:
تحسين قابلية التوسع والأداء.`,
        },
        {
          id: "senior-day-8",
          title: "Monitoring and Reliability",
          url: "https://docs.n8n.io/hosting/logging-monitoring/monitoring/",
          note: `Tasks:
- مراجعة Execution Failures.
- تحليل Error Logs.
- تطوير Alerting Workflows.
- مراجعة Retry Strategies.
- قياس Workflow Success Rate.
- تحديث Incident Documentation.

Outcome:
تحسين الاعتمادية وتقليل الأعطال.`,
        },
        {
          id: "senior-day-9",
          title: "Security and Governance",
          url: "https://docs.n8n.io/hosting/securing/security-audit/",
          note: `Tasks:
- مراجعة Credentials Management.
- تقييم Access Control.
- مراجعة Webhook Security.
- فحص Data Retention Policies.
- مراجعة Encryption Configuration.
- تقييم مخاطر التكاملات الخارجية.

Outcome:
تحسين أمان وحوكمة منصة الأتمتة.`,
        },
        {
          id: "senior-day-10",
          title: "Technical Leadership and Delivery",
          url: "https://docs.n8n.io/workflows/sharing/",
          note: `Tasks:
- مراجعة Architecture Decisions.
- توزيع المهام على المطورين.
- إجراء Code Reviews.
- مراجعة Workflow Standards.
- متابعة Project Milestones.
- تقديم Technical Documentation.
- عرض نتائج المشروع على أصحاب المصلحة.

Outcome:
قيادة تسليم مشروعات Automation متكاملة.`,
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Research",
          description:
            "استخدام AI في البحث عن حلول الأتمتة والتكاملات وفهم APIs وتحليل متطلبات العمليات قبل بناء Workflows على n8n.",
          days: [
            {
              id: "ai-research-1",
              title: "Researching API Integrations",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لفهم API Documentation واستخراج Authentication Methods وEndpoints وRequest Parameters وResponse Schemas، ثم يراجع المعلومات مع التوثيق الرسمي قبل بناء التكامل.",
            },
            {
              id: "ai-research-2",
              title: "Finding Automation Opportunities",
              url: "https://www.perplexity.ai/",
              note: "يحلل عمليات الأعمال ويبحث عن فرص الأتمتة، ويقارن بين طرق تنفيذ العملية باستخدام n8n أو APIs مباشرة أو Integrations جاهزة.",
            },
            {
              id: "ai-research-3",
              title: "Researching n8n Nodes",
              url: "https://docs.n8n.io/integrations/",
              note: "يستخدم AI للبحث عن Nodes المناسبة للمهمة وفهم إعداداتها وقيودها، ومقارنة استخدام Built-in Nodes مع HTTP Request وCode Node.",
            },
            {
              id: "ai-research-4",
              title: "Debugging Workflow Errors",
              url: "https://docs.n8n.io/workflows/executions/",
              note: "يعرض Execution Errors وبيانات التنفيذ على AI بعد إزالة البيانات الحساسة، للحصول على احتمالات أسباب المشكلة وخطوات إصلاحها، ثم يختبر الحل داخل n8n.",
            },
            {
              id: "ai-research-5",
              title: "Researching AI Automation Architecture",
              url: "https://docs.n8n.io/advanced-ai/",
              note: "يقارن بين استخدام LLM Chain وAI Agent وInformation Retrieval وStructured Output، ويحدد التصميم الأنسب لطبيعة العملية ودرجة التحكم المطلوبة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Analysis",
          description:
            "استخدام AI لتحليل بيانات التنفيذ وسلوك Workflows وأخطاء التكاملات وتقييم جودة AI Automation قبل اعتمادها.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyzing Workflow Execution Data",
              url: "https://docs.n8n.io/workflows/executions/",
              note: "يستخدم AI لتحليل Execution History وتلخيص أوقات التنفيذ ومعدلات الفشل والـ Nodes التي تتسبب في التأخير، مع التحقق من النتائج من بيانات n8n الفعلية.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyzing API Responses",
              url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
              note: "يستخدم LLM لفهم JSON Responses ومقارنة الاستجابات الناجحة والفاشلة واكتشاف اختلافات Schema وحقول البيانات المفقودة.",
            },
            {
              id: "ai-analysis-3",
              title: "Evaluating AI Agent Outputs",
              url: "https://docs.n8n.io/advanced-ai/evaluations/",
              note: "يختبر مخرجات AI Agents باستخدام Test Cases ومعايير محددة مثل Accuracy وRelevance وTool Selection، ويحلل الحالات التي اختار فيها Agent أداة غير مناسبة.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyzing RAG Retrieval Quality",
              url: "https://docs.ragas.io/",
              note: "يستخدم أدوات تقييم RAG لتحليل جودة المستندات المسترجعة ومدى ارتباط الإجابات بالسياق، ويحدد مشكلات Chunking وEmbeddings وRetrieval.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyzing Automation Performance",
              url: "https://docs.n8n.io/hosting/logging-monitoring/monitoring/",
              note: "يحلل بيانات التشغيل واستهلاك الموارد وزمن تنفيذ Workflows باستخدام AI للمساعدة في اكتشاف الاختناقات واقتراح تحسينات على بنية الأتمتة.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyzing Business Process Results",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يربط نتائج عمليات الأتمتة بتقارير Business Intelligence ويستخدم AI للمساعدة في تحليل عدد العمليات المكتملة والطلبات المتأخرة والأخطاء والوقت الذي تم توفيره.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Production",
          description:
            "استخدام AI لتسريع تصميم وكتابة واختبار وصيانة n8n Workflows، وتطوير JavaScript Expressions وAPI Integrations وAI Automation.",
          days: [
            {
              id: "ai-production-1",
              title: "Generating Workflow Logic",
              url: "https://github.com/features/copilot",
              note: "يستخدم GitHub Copilot للمساعدة في كتابة Workflow Logic وJavaScript Functions وData Transformations وExpressions، ثم يختبرها باستخدام بيانات فعلية أو Test Data.",
            },
            {
              id: "ai-production-2",
              title: "Building API Integration Code",
              url: "https://cursor.com/",
              note: "يستخدم Cursor لفهم API Documentation وإنشاء HTTP Requests وAuthentication Logic وResponse Handling، ومراجعة الكود المستخدم داخل Code Nodes.",
            },
            {
              id: "ai-production-3",
              title: "Generating JavaScript Code Nodes",
              url: "https://docs.n8n.io/code/code-node/",
              note: "يستخدم AI لكتابة JavaScript لمعالجة Arrays وObjects وتحويل JSON Data وتنفيذ Conditional Logic، مع اختبار الحالات الفارغة والقيم غير المتوقعة.",
            },
            {
              id: "ai-production-4",
              title: "Building AI Agent Workflows",
              url: "https://docs.n8n.io/advanced-ai/intro-tutorial/",
              note: "يستخدم AI للمساعدة في إعداد Agent Workflows وربط Chat Model وMemory وTools، وتحديد System Instructions والـ Inputs والـ Outputs.",
            },
            {
              id: "ai-production-5",
              title: "Generating Structured AI Outputs",
              url: "https://docs.n8n.io/advanced-ai/examples/using-the-structured-output-parser/",
              note: "يطور AI Workflows تنتج JSON منظمًا وفق Schema محدد، ويستخدم Structured Output Parser للتحقق من شكل البيانات قبل إرسالها إلى الأنظمة الأخرى.",
            },
            {
              id: "ai-production-6",
              title: "Developing RAG Automation",
              url: "https://docs.n8n.io/advanced-ai/rag-in-n8n/",
              note: "يستخدم AI للمساعدة في بناء Document Ingestion وText Splitting وEmbeddings وVector Store Retrieval وربطها بـ Question Answering Workflow.",
            },
            {
              id: "ai-production-7",
              title: "Generating Workflow Documentation",
              url: "https://docs.n8n.io/workflows/",
              note: "يستخدم AI لتحويل بنية Workflow واسماء Nodes وConnections إلى Documentation توضح الهدف والمدخلات والمخرجات وشروط التنفيذ وآليات معالجة الأخطاء.",
            },
            {
              id: "ai-production-8",
              title: "Creating Workflow Test Cases",
              url: "https://docs.n8n.io/advanced-ai/evaluations/",
              note: "يستخدم AI لإنشاء Test Cases لسيناريوهات النجاح والفشل والبيانات غير المكتملة، ويجهز Evaluation Datasets لاختبار سلوك AI Workflows بصورة متكررة.",
            },
          ],
        },

        automation: {
          title: "AI Workflow Automation",
          description:
            "إنشاء عمليات أتمتة تجمع بين n8n وLLM APIs وBusiness Applications لتنفيذ مهام متكررة، وتحويل البيانات إلى قرارات أو إجراءات قابلة للمراجعة.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automating Business Request Classification",
              url: "https://n8n.io/",
              note: "يبني Workflow يستقبل طلبات العملاء من Forms أو Email، ويرسل النص إلى LLM لتصنيف نوع الطلب وأولويته واستخراج بياناته، ثم يوجهه إلى الفريق المناسب.",
            },
            {
              id: "ai-automation-2",
              title: "Automating Email Processing",
              url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail/",
              note: "ينشئ Workflow يقرأ الرسائل الواردة ويستخدم AI لاستخراج الموضوع والمرسل والطلب والبيانات المهمة، ثم يصنف الرسائل ويجهز Draft Replies للمراجعة قبل الإرسال.",
            },
            {
              id: "ai-automation-3",
              title: "Automating Document Processing",
              url: "https://docs.n8n.io/",
              note: "يربط مصادر الملفات بخدمات OCR وLLM لاستخراج البيانات من الفواتير والعقود والمستندات، ثم يتحقق من الحقول المطلوبة ويحفظ النتائج في Database أو Google Sheets.",
            },
            {
              id: "ai-automation-4",
              title: "Automating CRM Updates",
              url: "https://docs.n8n.io/integrations/",
              note: "يستقبل بيانات العملاء والمحادثات ويستخدم AI لتلخيص التفاعلات واستخراج Lead Information وتحديث CRM بعد التحقق من البيانات.",
            },
            {
              id: "ai-automation-5",
              title: "Automating Customer Support Routing",
              url: "https://docs.n8n.io/advanced-ai/",
              note: "يبني Workflow يصنف رسائل الدعم ويحدد القسم المختص ويستخرج درجة الاستعجال، ثم يوجه التذكرة إلى الفريق المناسب مع الاحتفاظ بإمكانية التحويل إلى موظف.",
            },
            {
              id: "ai-automation-6",
              title: "Automating Content Production",
              url: "https://n8n.io/workflows/",
              note: "يربط Content Briefs بأدوات LLM لتوليد مسودات المحتوى وتحويلها إلى صيغ مختلفة وإرسالها إلى نظام إدارة المحتوى للمراجعة قبل النشر.",
            },
            {
              id: "ai-automation-7",
              title: "Automating Database Intelligence",
              url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.postgres/",
              note: "ينفذ Workflow يستقبل سؤالًا باللغة الطبيعية ويستخدم AI لتحويله إلى Query مقيد وآمن وفق Schema معتمد، ثم يعرض النتائج دون السماح بتنفيذ عمليات تعديل غير مصرح بها.",
            },
            {
              id: "ai-automation-8",
              title: "Automating Workflow Incident Reports",
              url: "https://docs.n8n.io/flow-logic/error-handling/",
              note: "يربط Error Trigger مع LLM لتحليل تفاصيل الأعطال وتلخيص اسم Workflow والـ Node المتأثرة وسبب الفشل المحتمل، ثم يرسل Incident Report إلى Slack أو Email.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building",
          description:
            "استخدام منصات AI لبناء تطبيقات مرتبطة بـ n8n، وتحويل Workflows إلى خدمات داخلية وواجهات استخدام ومنتجات Automation قابلة للتجربة.",
          days: [
            {
              id: "ai-app-1",
              title: "Building AI Chat Interfaces",
              url: "https://docs.n8n.io/advanced-ai/chatbot/",
              note: "يستخدم n8n Chat Trigger أو Chat Interface لربط واجهة محادثة بـ AI Workflow، ويجهز تجربة تسمح للمستخدم بإرسال الأسئلة واستقبال الإجابات.",
            },
            {
              id: "ai-app-2",
              title: "Building Internal Automation Apps",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لبناء واجهة داخلية لإدارة طلبات الأتمتة ومتابعة حالتها، ويربط الواجهة بـ n8n Webhooks من خلال Backend آمن.",
            },
            {
              id: "ai-app-3",
              title: "Building AI Workflow Prototypes",
              url: "https://www.dify.ai/",
              note: "يستخدم Dify لبناء وتجربة تطبيقات LLM وRAG، ويقارن بين تنفيذ بعض المكونات داخل Dify وبين بناء Workflow مماثل باستخدام n8n.",
            },
            {
              id: "ai-app-4",
              title: "Building Automation Dashboards",
              url: "https://retool.com/",
              note: "يبني Dashboard لمتابعة تنفيذ Workflows وعرض الطلبات والأخطاء والنتائج، ويربط الواجهة بخدمات Backend وبيانات n8n من خلال صلاحيات آمنة.",
            },
            {
              id: "ai-app-5",
              title: "Building AI-Powered Business Tools",
              url: "https://bolt.new/",
              note: "يستخدم Bolt لإنشاء Prototype لتطبيق أعمال يستدعي n8n Webhooks لتنفيذ مهام مثل معالجة الطلبات أو تصنيف العملاء أو إنشاء التقارير.",
            },
            {
              id: "ai-app-6",
              title: "Building Automation Client Portals",
              url: "https://www.framer.com/ai/",
              note: "يستخدم Framer AI لبناء واجهة Portal أو Landing Page لعرض خدمة Automation، مع توصيل نماذج الطلبات إلى n8n Webhooks من خلال إعدادات مناسبة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "n8n Developer Single Agent",
          description:
            "وكيل AI متخصص في مساعدة n8n Developer على فهم وبناء واختبار وصيانة Workflows، ويمكنه استخدام أدوات وواجهات API محددة لتنفيذ المهام المصرح بها.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Workflow Analysis Agent",
              url: "https://docs.n8n.io/workflows/",
              note: "يستقبل Workflow JSON أو بيانات Workflow المتاحة له، ويحلل Nodes وConnections وTriggers ويشرح مسار البيانات والاعتماديات ونقاط الضعف المحتملة.",
            },
            {
              id: "ai-agent-single-2",
              title: "Workflow Builder Agent",
              url: "https://docs.n8n.io/api/",
              note: "يحول وصف العملية إلى Workflow Design يحدد Nodes وConnections وExpressions والـ Credentials المطلوبة، ويمكنه إنشاء أو تحديث Workflows باستخدام n8n API ضمن صلاحيات محددة وبعد الموافقة.",
            },
            {
              id: "ai-agent-single-3",
              title: "API Integration Agent",
              url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
              note: "يقرأ API Documentation ويجهز إعدادات HTTP Request وAuthentication وHeaders وParameters وResponse Mapping، ثم ينفذ اختبارات على بيئة تجريبية.",
            },
            {
              id: "ai-agent-single-4",
              title: "JavaScript Code Agent",
              url: "https://docs.n8n.io/code/code-node/",
              note: "يكتب ويعدل JavaScript داخل Code Nodes لمعالجة البيانات وتنفيذ Business Logic، ويختبر النتائج باستخدام Test Inputs وEdge Cases.",
            },
            {
              id: "ai-agent-single-5",
              title: "Workflow Debugging Agent",
              url: "https://docs.n8n.io/workflows/executions/",
              note: "يفحص Execution Errors والـ Node Inputs وOutputs ويحدد الأسباب المحتملة ويقترح إصلاحات، ثم يتحقق من نجاحها في Test Execution.",
            },
            {
              id: "ai-agent-single-6",
              title: "AI Agent Workflow Builder",
              url: "https://docs.n8n.io/advanced-ai/intro-tutorial/",
              note: "يجهز Agent Workflow ويحدد Chat Model وTools وSystem Instructions وOutput Format، ويختبر قدرة Agent على اختيار الأدوات المناسبة.",
            },
            {
              id: "ai-agent-single-7",
              title: "Automation Documentation Agent",
              url: "https://docs.n8n.io/",
              note: "يفحص Workflow Configuration ويكتب Documentation تشمل الغرض من الأتمتة ومصادر البيانات والـ Triggers والاعتماديات وطرق التعامل مع الأخطاء.",
            },
            {
              id: "ai-agent-single-8",
              title: "Workflow Monitoring Agent",
              url: "https://docs.n8n.io/hosting/logging-monitoring/monitoring/",
              note: "يراقب Execution Metrics والتنبيهات المتاحة له ويصدر ملخصًا عن Workflows المتعثرة ومعدلات الفشل والتأخير، ويقترح أولويات الصيانة.",
            },
          ],
        },

        multiAgent: {
          title: "n8n Developer Multi-Agent System",
          description:
            "نظام من Agents متخصصة تتعاون لبناء وإدارة Automation Projects؛ يبدأ بتحليل العملية ثم تصميم Workflow وتنفيذ التكاملات واختبارها ومراقبتها. يظل المطور مسؤولًا عن مراجعة الصلاحيات والتغييرات قبل تشغيلها على الأنظمة الفعلية.",
          agents: {
            businessAnalysisAgent: {
              title: "Business Process Analysis Agent",
              description:
                "يحلل احتياجات الأعمال والعمليات اليدوية ويحولها إلى متطلبات Automation واضحة.",
              days: [
                {
                  id: "ai-agent-business-1",
                  title: "Analyzing Business Processes",
                  url: "https://www.n8n.io/",
                  note: "يستقبل وصف العملية ويحدد خطواتها الحالية والمدخلات والمخرجات والأطراف المشاركة ونقاط التأخير وفرص الأتمتة.",
                },
                {
                  id: "ai-agent-business-2",
                  title: "Defining Automation Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحول متطلبات العميل إلى Functional Requirements وBusiness Rules وAcceptance Criteria وسيناريوهات النجاح والفشل.",
                },
              ],
            },

            architectureAgent: {
              title: "Workflow Architecture Agent",
              description:
                "يصمم البنية العامة للـ Workflows ويحدد طريقة تقسيم العمليات والتكاملات والاعتماديات.",
              days: [
                {
                  id: "ai-agent-architecture-1",
                  title: "Designing Workflow Architecture",
                  url: "https://docs.n8n.io/workflows/",
                  note: "يحدد Triggers وCore Nodes وSub-workflows وData Flow ويقترح تقسيم النظام إلى وحدات مستقلة قابلة لإعادة الاستخدام.",
                },
                {
                  id: "ai-agent-architecture-2",
                  title: "Defining Reliability Strategy",
                  url: "https://docs.n8n.io/flow-logic/error-handling/",
                  note: "يقترح Retry Policies وError Workflows وIdempotency وTimeout Handling وطرق استعادة التنفيذ عند فشل الخدمات الخارجية.",
                },
              ],
            },

            integrationAgent: {
              title: "API Integration Agent",
              description:
                "مسؤول عن تجهيز التكاملات بين n8n والتطبيقات الخارجية وقواعد البيانات وخدمات الويب.",
              days: [
                {
                  id: "ai-agent-integration-1",
                  title: "Building API Connections",
                  url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
                  note: "يحلل API Specifications ويجهز HTTP Requests وAuthentication وHeaders وPagination وResponse Handling.",
                },
                {
                  id: "ai-agent-integration-2",
                  title: "Validating Integration Responses",
                  url: "https://docs.n8n.io/data/data-structure/",
                  note: "يقارن JSON Responses بالـ Expected Schema ويكتشف الحقول الناقصة واختلاف أنواع البيانات ومشكلات Mapping.",
                },
              ],
            },

            workflowDevelopmentAgent: {
              title: "Workflow Development Agent",
              description:
                "ينفذ منطق الأتمتة ويربط Nodes ويجهز Data Transformations وConditional Logic.",
              days: [
                {
                  id: "ai-agent-development-1",
                  title: "Generating Workflow Configurations",
                  url: "https://docs.n8n.io/api/",
                  note: "يحول التصميم المعتمد إلى Workflow Configuration ويجهز Nodes وConnections والإعدادات المطلوبة، مع اختبار التوافق قبل الاستيراد أو التحديث.",
                },
                {
                  id: "ai-agent-development-2",
                  title: "Writing Code Node Logic",
                  url: "https://docs.n8n.io/code/code-node/",
                  note: "ينشئ JavaScript Logic لمعالجة البيانات وتنفيذ التحويلات والعمليات الشرطية التي لا تغطيها Nodes الجاهزة.",
                },
              ],
            },

            aiAgentDevelopmentAgent: {
              title: "AI Agent Development Agent",
              description:
                "متخصص في بناء AI Agents داخل n8n وتوصيلها بالنماذج والأدوات ومصادر المعرفة.",
              days: [
                {
                  id: "ai-agent-ai-dev-1",
                  title: "Configuring AI Agent Tools",
                  url: "https://docs.n8n.io/advanced-ai/",
                  note: "يحدد الأدوات التي يحتاجها Agent ويربطها بالـ Workflow المناسب، ويجهز أوصاف Tools وحدود استخدامها.",
                },
                {
                  id: "ai-agent-ai-dev-2",
                  title: "Building Knowledge-Based Agents",
                  url: "https://docs.n8n.io/advanced-ai/rag-in-n8n/",
                  note: "يربط Agent بمصادر المعرفة وVector Store وRetrieval Pipeline ليجيب عن الأسئلة اعتمادًا على المستندات المتاحة.",
                },
              ],
            },

            testingAgent: {
              title: "Workflow Testing Agent",
              description:
                "يختبر صحة Workflows والتكاملات وسلوك AI Agents في حالات التشغيل المختلفة.",
              days: [
                {
                  id: "ai-agent-testing-1",
                  title: "Creating Workflow Test Scenarios",
                  url: "https://docs.n8n.io/advanced-ai/evaluations/",
                  note: "ينشئ Test Cases لمدخلات صحيحة وخاطئة وفارغة وحالات API Failures ويتحقق من النتائج المتوقعة لكل سيناريو.",
                },
                {
                  id: "ai-agent-testing-2",
                  title: "Evaluating AI Agent Decisions",
                  url: "https://docs.n8n.io/advanced-ai/evaluations/",
                  note: "يختبر اختيار Agent للأدوات وترتيب الخطوات وجودة المخرجات، ويجمع الحالات التي تحتاج إلى تحسين في Instructions أو Tool Configuration.",
                },
              ],
            },

            monitoringAgent: {
              title: "Automation Monitoring Agent",
              description:
                "يتابع صحة Workflows ويحلل Execution Failures ومؤشرات الأداء والتشغيل.",
              days: [
                {
                  id: "ai-agent-monitoring-1",
                  title: "Monitoring Workflow Executions",
                  url: "https://docs.n8n.io/hosting/logging-monitoring/monitoring/",
                  note: "يراجع Execution Metrics وHealth Indicators ويحدد Workflows التي تتكرر فيها الأخطاء أو تتجاوز أوقات التنفيذ المتوقعة.",
                },
                {
                  id: "ai-agent-monitoring-2",
                  title: "Generating Incident Reports",
                  url: "https://docs.n8n.io/flow-logic/error-handling/",
                  note: "يجمع تفاصيل الأعطال ويصنفها حسب نوع المشكلة والخدمة المتأثرة والأولوية، ثم يجهز تقريرًا للفريق المسؤول.",
                },
              ],
            },

            supervisorAgent: {
              title: "Automation Supervisor Agent",
              description:
                "ينسق بين الوكلاء المتخصصين ويتابع انتقال المشروع من تحليل المتطلبات إلى التصميم والتنفيذ والاختبار والتشغيل.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Coordinating Automation Tasks",
                  url: "https://docs.n8n.io/advanced-ai/",
                  note: "يقسم المشروع إلى مهام تحليل وتصميم وتكامل وتطوير واختبار، ويوجه كل مهمة إلى Agent المتخصص ويتابع اعتماديات التنفيذ.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Reviewing Agent Deliverables",
                  url: "https://docs.n8n.io/workflows/",
                  note: "يجمع تصميمات Workflows ونتائج الاختبارات وتقارير التكاملات، ويتحقق من اكتمال المتطلبات وعدم وجود تعارضات بين مخرجات الوكلاء.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Preparing Automation Delivery Reports",
                  url: "https://docs.n8n.io/workflows/executions/",
                  note: "ينشئ تقرير تسليم يشمل Workflows المنفذة والتكاملات والاختبارات والأخطاء المعروفة ومتطلبات التشغيل والصيانة، ويحدد النقاط التي تحتاج موافقة المطور.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص n8n Developer
     * ----------------------------------------------------- */

    skills: [
      "n8n Fundamentals",
      "Workflow Automation",
      "Workflow Architecture",
      "Workflow Development",
      "Workflow Execution",
      "Node Configuration",
      "Trigger Configuration",
      "Manual Trigger",
      "Schedule Trigger",
      "Webhook Trigger",
      "Error Trigger",
      "Sub-workflows",
      "Workflow Templates",
      "Workflow Reusability",
      "Conditional Logic",
      "IF Node",
      "Switch Node",
      "Merge Node",
      "Loop Over Items",
      "Split Out",
      "Edit Fields",
      "Code Node",
      "JavaScript Programming",
      "Node.js",
      "TypeScript",
      "ES6+",
      "Async/Await",
      "Data Transformation",
      "JSON Processing",
      "Expressions",
      "REST APIs",
      "HTTP Request Node",
      "API Integration",
      "Webhook Development",
      "API Authentication",
      "OAuth2",
      "API Keys",
      "API Rate Limiting",
      "API Pagination",
      "API Error Handling",
      "Google Sheets Integration",
      "Gmail Integration",
      "Slack Integration",
      "Telegram Integration",
      "Discord Integration",
      "Notion Integration",
      "HubSpot Integration",
      "Salesforce Integration",
      "Shopify Integration",
      "WordPress Integration",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "SQL Queries",
      "Database Integration",
      "Data Synchronization",
      "Data Validation",
      "Data Mapping",
      "Duplicate Detection",
      "OpenAI API",
      "LLM Integration",
      "Generative AI",
      "AI Agents",
      "AI Agent Tools",
      "Prompt Engineering",
      "Structured Output",
      "Retrieval-Augmented Generation (RAG)",
      "Vector Databases",
      "Embeddings",
      "Semantic Search",
      "LangChain",
      "Human-in-the-loop",
      "AI Workflow Automation",
      "Custom n8n Nodes",
      "Node Development",
      "Package Development",
      "Workflow Testing",
      "Workflow Debugging",
      "Error Handling",
      "Retry Mechanisms",
      "Execution Monitoring",
      "Workflow Logging",
      "Performance Optimization",
      "Idempotency",
      "Docker",
      "Docker Compose",
      "Linux Administration",
      "Self-hosted n8n",
      "Nginx",
      "Reverse Proxy",
      "SSL Configuration",
      "Environment Variables",
      "PostgreSQL Administration",
      "Queue Mode",
      "Redis Workers",
      "Deployment Management",
      "Backup and Recovery",
      "Git & GitHub",
      "CI/CD Fundamentals",
      "Workflow Security",
      "Credentials Management",
      "Access Control",
      "API Security",
      "Data Privacy",
      "Technical Documentation",
      "Business Process Analysis",
      "Automation Strategy",
      "System Integration",
      "Problem Solving",
      "Analytical Thinking",
      "Logical Thinking",
      "Technical Communication",
      "Time Management",
      "Team Collaboration",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص n8n Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "الأتمتة والذكاء الاصطناعي / تطوير n8n",

      level: "الدور الوظيفي",

      title: "n8n Developer",

      arabicTitle: "مطور n8n وأتمتة العمليات",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات الاحترافية والمشروعات التطبيقية والمشكلات والحلول ومؤشرات الأداء اللازمة لتصميم وتطوير وإدارة أنظمة الأتمتة باستخدام n8n، وربط التطبيقات وواجهات API وقواعد البيانات وخدمات الذكاء الاصطناعي.",

      /* Tabs */

      overview: "نظرة عامة",

      visual: "المصادر المرئية",

      knowledge: "المعرفة",

      tools: "الأدوات",

      practice: "التطبيق العملي",

      dayTab: "يوم في حياته",

      /* Overview */

      roleSummary: "ماذا يفعل؟",

      roleSummaryText:
        "يقوم مطور n8n بتصميم وتطوير وتنفيذ مسارات العمل الآلية باستخدام منصة n8n، بهدف ربط التطبيقات والخدمات المختلفة وأتمتة العمليات التجارية والتشغيلية. يعمل على بناء Workflows باستخدام Nodes وTriggers وWebhooks، والتكامل مع REST APIs وقواعد البيانات، ومعالجة البيانات باستخدام JavaScript، بالإضافة إلى تطوير أنظمة AI Automation وAI Agents وRAG. كما يتولى اختبار مسارات العمل ومراقبة تنفيذها ومعالجة الأخطاء وتحسين الأداء والاعتمادية ونشر الأنظمة على بيئات التشغيل المختلفة.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تصميم وتطوير Workflow Automation باستخدام n8n",

        "إنشاء وربط Nodes وTriggers وSub-workflows",

        "تطوير أنظمة الأتمتة المعتمدة على Webhooks",

        "التكامل مع REST APIs والخدمات الخارجية",

        "معالجة وتحويل البيانات باستخدام JSON وJavaScript",

        "ربط التطبيقات والخدمات مثل Google Sheets وGmail وSlack وTelegram",

        "التكامل مع قواعد البيانات مثل PostgreSQL وMySQL وMongoDB",

        "تطوير أنظمة Business Process Automation",

        "إنشاء AI Automation Workflows باستخدام LLMs",

        "تطوير AI Agents وربطها بالأدوات والخدمات الخارجية",

        "تصميم أنظمة RAG وربط Vector Databases",

        "تطوير Custom n8n Nodes والتكاملات المخصصة",

        "اختبار Workflows ومعالجة الأخطاء وتحسين الاعتمادية",

        "إدارة Credentials وAPI Authentication وأمن البيانات",

        "نشر وإدارة n8n باستخدام Docker وLinux",

        "تحسين الأداء وقابلية التوسع باستخدام Queue Mode وRedis",

        "مراقبة عمليات التنفيذ وإعداد Logging وError Notifications",

        "تحليل العمليات التجارية وتحويلها إلى حلول أتمتة قابلة للتوسع",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع رسمية ومعرفة تقنية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في n8n وWorkflow Automation وAPI Integration وJavaScript وAI Automation وAI Agents وDocker.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة n8n Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور n8n حسب مستوى الخبرة، بداية من بناء Workflows بسيطة وربط APIs ومعالجة البيانات وحتى تصميم أنظمة الأتمتة المؤسسية وتطوير AI Agents وإدارة بيئات التشغيل المتقدمة.",

      junior: "Junior n8n Developer",

      senior: "Senior n8n Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية ومهارات تطوير Workflows والأدوات الاحترافية والتكاملات البرمجية والمشروعات التطبيقية والمشكلات التقنية ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    /* -------------------------------------------------------
     * ENGLISH
     * ----------------------------------------------------- */

    en: {
      library: "Role library",

      close: "Close profile",

      crumb: "Automation & AI / n8n Development",

      level: "ROLE PROFILE",

      title: "n8n Developer",

      arabicTitle: "n8n Automation Developer",

      intro:
        "A professional resource library covering learning materials, technical references, automation tools, practical projects, troubleshooting guides, and performance metrics for designing, developing, deploying, and maintaining automated workflows using n8n, APIs, databases, and AI services.",

      /* Tabs */

      overview: "Overview",

      visual: "Visual sources",

      knowledge: "Knowledge",

      tools: "Tools",

      practice: "Practice",

      dayTab: "A day in the role",

      /* Overview */

      roleSummary: "What does this role do?",

      roleSummaryText:
        "An n8n Developer designs, develops, and implements automated workflows using the n8n automation platform. The role focuses on connecting applications, services, APIs, and databases to automate business and operational processes. Responsibilities include building workflows using nodes, triggers, and webhooks, integrating REST APIs, processing data with JavaScript, and developing AI-powered automation solutions, AI agents, and RAG pipelines. n8n Developers also test workflows, monitor executions, troubleshoot errors, optimize performance, and maintain reliable automation environments.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "n8n workflow automation development",

        "Node, trigger, and sub-workflow configuration",

        "Webhook-based automation systems",

        "REST API and third-party service integration",

        "JSON processing and JavaScript data transformation",

        "Application integrations including Google Sheets, Gmail, Slack, and Telegram",

        "Database integration with PostgreSQL, MySQL, and MongoDB",

        "Business process automation",

        "LLM-powered AI automation workflows",

        "AI agent development and external tool integration",

        "RAG systems and vector database integration",

        "Custom n8n node development",

        "Workflow testing, debugging, and error handling",

        "Credentials management, API authentication, and data security",

        "n8n deployment and management using Docker and Linux",

        "Performance optimization and scaling with Queue Mode and Redis",

        "Execution monitoring, logging, and error notifications",

        "Business process analysis and scalable automation solutions",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official documentation, technical knowledge, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering n8n, workflow automation, API integration, JavaScript, AI automation, AI agents, and Docker.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an n8n Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of an n8n Developer at different experience levels, from building basic workflows and integrating APIs to designing enterprise automation systems, developing AI agents, and managing advanced deployment environments.",

      junior: "Junior n8n Developer",

      senior: "Senior n8n Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines technical knowledge, workflow development skills, professional tools, software integrations, practical projects, technical troubleshooting, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[n8n Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "03-n8n-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[n8n Developer] Failed to register profile.");

    return;
  }

  console.info("[n8n Developer] Profile registered successfully.");
})();
