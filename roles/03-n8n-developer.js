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

    tools: [
      {
        id: "tool-1",
        title: "n8n",
        url: "https://n8n.io/",
        category: "Workflow Automation",
        note: "المنصة الأساسية لبناء Workflows وربط التطبيقات والخدمات وقواعد البيانات وأتمتة العمليات.",
      },
      {
        id: "tool-2",
        title: "n8n Cloud",
        url: "https://n8n.io/cloud/",
        category: "Cloud Automation",
        note: "تشغيل وإدارة Workflows على البنية السحابية دون الحاجة إلى إدارة خادم n8n بنفسك.",
      },
      {
        id: "tool-3",
        title: "n8n CLI",
        url: "https://docs.n8n.io/hosting/cli-commands/",
        category: "Development",
        note: "إدارة وتشغيل بعض عمليات n8n من خلال Command Line Interface.",
      },
      {
        id: "tool-4",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        category: "Code Editor",
        note: "كتابة JavaScript وتطوير Custom Nodes وإدارة ملفات المشروع وتصحيح الأخطاء.",
      },
      {
        id: "tool-5",
        title: "Postman",
        url: "https://www.postman.com/",
        category: "API Testing",
        note: "اختبار REST APIs وإرسال HTTP Requests وفحص Responses قبل ربطها داخل Workflows.",
      },
      {
        id: "tool-6",
        title: "Insomnia",
        url: "https://insomnia.rest/",
        category: "API Client",
        note: "اختبار APIs وإدارة Requests وتجربة Authentication والتكاملات الخارجية.",
      },
      {
        id: "tool-7",
        title: "Git",
        url: "https://git-scm.com/",
        category: "Version Control",
        note: "إدارة الإصدارات وتتبع تغييرات ملفات المشروع وتنظيم العمل البرمجي.",
      },
      {
        id: "tool-8",
        title: "GitHub",
        url: "https://github.com/",
        category: "Code Repository",
        note: "حفظ الأكواد ومشاركة المشاريع وإدارة Custom Nodes والتعاون بين المطورين.",
      },
      {
        id: "tool-9",
        title: "JavaScript",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        category: "Programming Language",
        note: "لغة البرمجة المستخدمة لمعالجة البيانات وكتابة Expressions وCode Nodes.",
      },
      {
        id: "tool-10",
        title: "Node.js",
        url: "https://nodejs.org/",
        category: "Runtime Environment",
        note: "بيئة تشغيل JavaScript المستخدمة في تطوير وتشغيل المكونات البرمجية والتكاملات.",
      },
      {
        id: "tool-11",
        title: "Docker",
        url: "https://www.docker.com/",
        category: "Containerization",
        note: "تشغيل n8n والتطبيقات المرتبطة به داخل Containers وإدارة بيئات التشغيل.",
      },
      {
        id: "tool-12",
        title: "Docker Compose",
        url: "https://docs.docker.com/compose/",
        category: "Container Orchestration",
        note: "تشغيل n8n وRedis وقواعد البيانات والخدمات المساعدة باستخدام ملف إعداد موحد.",
      },
      {
        id: "tool-13",
        title: "PostgreSQL",
        url: "https://www.postgresql.org/",
        category: "Database",
        note: "تخزين البيانات وإدارة قواعد البيانات وتنفيذ SQL Queries وربطها بالـ Workflows.",
      },
      {
        id: "tool-14",
        title: "Redis",
        url: "https://redis.io/",
        category: "In-Memory Database",
        note: "استخدام Redis في Queue Mode وإدارة المهام والبيانات المؤقتة.",
      },
      {
        id: "tool-15",
        title: "Supabase",
        url: "https://supabase.com/",
        category: "Backend & Database",
        note: "إدارة قواعد البيانات وAuthentication وStorage وإنشاء تكاملات مع التطبيقات.",
      },
      {
        id: "tool-16",
        title: "Airtable",
        url: "https://www.airtable.com/",
        category: "Database & Workspace",
        note: "تنظيم البيانات وربط قواعد المعلومات والعمليات الإدارية مع n8n.",
      },
      {
        id: "tool-17",
        title: "Google Sheets",
        url: "https://workspace.google.com/products/sheets/",
        category: "Data Management",
        note: "تخزين البيانات وتحديث الجداول وتنفيذ عمليات التقارير والأتمتة.",
      },
      {
        id: "tool-18",
        title: "Google Drive",
        url: "https://drive.google.com/",
        category: "Cloud Storage",
        note: "إدارة الملفات والمستندات وتنفيذ عمليات رفع وتحميل ومشاركة الملفات تلقائيًا.",
      },
      {
        id: "tool-19",
        title: "Slack",
        url: "https://slack.com/",
        category: "Communication",
        note: "إرسال الإشعارات والرسائل الآلية وربط أنظمة الأعمال بقنوات التواصل.",
      },
      {
        id: "tool-20",
        title: "Telegram Bot API",
        url: "https://core.telegram.org/bots/api",
        category: "Messaging API",
        note: "إنشاء Bots وربطها مع n8n لتنفيذ عمليات الإشعارات والردود الآلية.",
      },
      {
        id: "tool-21",
        title: "WhatsApp Business Platform",
        url: "https://developers.facebook.com/docs/whatsapp/",
        category: "Messaging API",
        note: "ربط WhatsApp Business مع Workflows لإرسال واستقبال الرسائل وإدارة المحادثات.",
      },
      {
        id: "tool-22",
        title: "OpenAI API",
        url: "https://platform.openai.com/",
        category: "Artificial Intelligence",
        note: "دمج نماذج الذكاء الاصطناعي لتوليد المحتوى وتحليل النصوص وتطوير AI Workflows.",
      },
      {
        id: "tool-23",
        title: "Anthropic Claude API",
        url: "https://docs.anthropic.com/",
        category: "Artificial Intelligence",
        note: "دمج نماذج Claude في عمليات الأتمتة وتحليل البيانات وإنشاء تطبيقات LLM.",
      },
      {
        id: "tool-24",
        title: "Google Gemini API",
        url: "https://ai.google.dev/",
        category: "Artificial Intelligence",
        note: "استخدام نماذج Gemini في معالجة النصوص والوسائط وتنفيذ مهام الذكاء الاصطناعي.",
      },
      {
        id: "tool-25",
        title: "LangChain",
        url: "https://www.langchain.com/",
        category: "AI Framework",
        note: "تطوير تطبيقات LLM وربط النماذج بالأدوات ومصادر البيانات والأنظمة الخارجية.",
      },
      {
        id: "tool-26",
        title: "LlamaIndex",
        url: "https://www.llamaindex.ai/",
        category: "AI Framework",
        note: "بناء تطبيقات RAG وربط النماذج اللغوية بالمستندات وقواعد المعرفة.",
      },
      {
        id: "tool-27",
        title: "Pinecone",
        url: "https://www.pinecone.io/",
        category: "Vector Database",
        note: "تخزين Embeddings وتنفيذ عمليات Vector Search لتطبيقات البحث الدلالي وRAG.",
      },
      {
        id: "tool-28",
        title: "Qdrant",
        url: "https://qdrant.tech/",
        category: "Vector Database",
        note: "إدارة Vector Collections وتنفيذ عمليات Similarity Search لتطبيقات AI.",
      },
      {
        id: "tool-29",
        title: "Weaviate",
        url: "https://weaviate.io/",
        category: "Vector Database",
        note: "بناء أنظمة البحث الدلالي وإدارة المتجهات والبيانات المستخدمة في AI Applications.",
      },
      {
        id: "tool-30",
        title: "Ollama",
        url: "https://ollama.com/",
        category: "Local AI Models",
        note: "تشغيل نماذج لغوية محليًا وربطها بتطبيقات الأتمتة والاختبار.",
      },
      {
        id: "tool-31",
        title: "Cloudflare Tunnel",
        url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/",
        category: "Networking",
        note: "إتاحة الوصول إلى خدمات محلية من خلال اتصال آمن عند الحاجة إلى اختبار Webhooks والتكاملات.",
      },
      {
        id: "tool-32",
        title: "ngrok",
        url: "https://ngrok.com/",
        category: "Networking",
        note: "إنشاء Public Endpoints للاختبار وربط Webhooks بخدمات تعمل محليًا.",
      },
      {
        id: "tool-33",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        category: "Cloud & Security",
        note: "إدارة DNS وNetwork Security وReverse Proxy وحماية الخدمات المستضافة.",
      },
      {
        id: "tool-34",
        title: "DigitalOcean",
        url: "https://www.digitalocean.com/",
        category: "Cloud Hosting",
        note: "استضافة n8n على VPS وإدارة الخوادم وقواعد البيانات والخدمات السحابية.",
      },
      {
        id: "tool-35",
        title: "AWS",
        url: "https://aws.amazon.com/",
        category: "Cloud Infrastructure",
        note: "استخدام خدمات AWS لاستضافة وتشغيل وتوسيع أنظمة الأتمتة والتكاملات.",
      },
      {
        id: "tool-36",
        title: "Google Cloud",
        url: "https://cloud.google.com/",
        category: "Cloud Infrastructure",
        note: "تشغيل الخدمات السحابية وقواعد البيانات وتطبيقات الذكاء الاصطناعي.",
      },
      {
        id: "tool-37",
        title: "Grafana",
        url: "https://grafana.com/",
        category: "Monitoring",
        note: "إنشاء Dashboards لمتابعة أداء الخدمات والموارد ومؤشرات التشغيل.",
      },
      {
        id: "tool-38",
        title: "Prometheus",
        url: "https://prometheus.io/",
        category: "Monitoring",
        note: "جمع Metrics ومراقبة أداء الخدمات والبنية التحتية.",
      },
      {
        id: "tool-39",
        title: "Sentry",
        url: "https://sentry.io/",
        category: "Error Monitoring",
        note: "تتبع الأخطاء والاستثناءات ومراقبة المشكلات داخل التطبيقات والخدمات المتكاملة.",
      },
      {
        id: "tool-40",
        title: "Uptime Kuma",
        url: "https://github.com/louislam/uptime-kuma",
        category: "Uptime Monitoring",
        note: "مراقبة توافر خدمات n8n وواجهات APIs والخوادم والتنبيه عند توقف الخدمات.",
      },
    ],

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
          day: 1,
          title: "Understanding Existing Workflows",
          tasks: [
            "مراجعة Workflows الموجودة داخل المشروع.",
            "فهم Nodes وConnections.",
            "التعرف على Triggers المستخدمة.",
            "مراجعة Input وOutput Data.",
            "كتابة ملاحظات عن بنية النظام.",
          ],
          outcome: "فهم بنية الأتمتة الحالية.",
        },
        {
          id: "junior-day-2",
          day: 2,
          title: "Building Basic Workflows",
          tasks: [
            "إنشاء Workflow جديد.",
            "إضافة Manual Trigger.",
            "استخدام Set وIF Nodes.",
            "ربط خطوات التنفيذ.",
            "اختبار النتائج.",
          ],
          outcome: "إنشاء Workflows بسيطة.",
        },
        {
          id: "junior-day-3",
          day: 3,
          title: "Working with APIs",
          tasks: [
            "مراجعة API Documentation.",
            "اختبار GET وPOST Requests.",
            "إعداد HTTP Request Node.",
            "التعامل مع JSON Responses.",
            "تسجيل نتائج الاختبارات.",
          ],
          outcome: "القدرة على ربط الخدمات الخارجية.",
        },
        {
          id: "junior-day-4",
          day: 4,
          title: "Data Processing",
          tasks: [
            "فهم JSON Objects وArrays.",
            "استخدام Expressions.",
            "تجربة Edit Fields Node.",
            "معالجة البيانات باستخدام Code Node.",
            "اختبار الحالات المختلفة.",
          ],
          outcome: "معالجة البيانات داخل Workflows.",
        },
        {
          id: "junior-day-5",
          day: 5,
          title: "Webhook Development",
          tasks: [
            "إنشاء Webhook.",
            "استقبال External Requests.",
            "فحص Payload.",
            "إضافة Validation.",
            "اختبار Webhook Responses.",
          ],
          outcome: "بناء Webhook Integrations.",
        },
        {
          id: "junior-day-6",
          day: 6,
          title: "Database Integration",
          tasks: [
            "التعرف على Database Nodes.",
            "الاتصال بقاعدة بيانات تجريبية.",
            "تنفيذ SELECT Queries.",
            "إضافة وتحديث السجلات.",
            "اختبار Database Responses.",
          ],
          outcome: "تنفيذ عمليات قواعد البيانات.",
        },
        {
          id: "junior-day-7",
          day: 7,
          title: "Workflow Testing",
          tasks: [
            "تنفيذ Workflows باستخدام Test Data.",
            "مراجعة Execution History.",
            "تحديد الأخطاء.",
            "إصلاح Expressions.",
            "توثيق النتائج.",
          ],
          outcome: "اكتساب مهارات اختبار الأتمتة.",
        },
        {
          id: "junior-day-8",
          day: 8,
          title: "Error Handling",
          tasks: [
            "دراسة Error Workflows.",
            "التعرف على Error Trigger.",
            "إضافة Error Notifications.",
            "اختبار سيناريوهات الفشل.",
            "مراجعة Execution Logs.",
          ],
          outcome: "إنشاء Workflows أكثر اعتمادية.",
        },
        {
          id: "junior-day-9",
          day: 9,
          title: "Application Integrations",
          tasks: [
            "ربط Google Sheets.",
            "ربط Gmail.",
            "ربط Telegram.",
            "تنفيذ عمليات نقل البيانات.",
            "اختبار التكاملات.",
          ],
          outcome: "إنشاء تطبيقات Automation متعددة التكاملات.",
        },
        {
          id: "junior-day-10",
          day: 10,
          title: "Mini Automation Project",
          tasks: [
            "اختيار عملية أعمال بسيطة.",
            "تحليل خطوات العملية.",
            "تصميم Workflow.",
            "تنفيذ التكاملات.",
            "اختبار Workflow.",
            "كتابة Documentation.",
          ],
          outcome: "إنجاز مشروع عملي متكامل للمبتدئين.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          day: 1,
          title: "Automation Architecture Planning",
          tasks: [
            "مراجعة Business Requirements.",
            "تحليل العمليات الحالية.",
            "تحديد Automation Opportunities.",
            "تصميم Workflow Architecture.",
            "تحديد التكاملات والاعتماديات.",
            "مراجعة خطة التنفيذ مع الفريق.",
          ],
          outcome: "خطة تقنية واضحة لمشروع الأتمتة.",
        },
        {
          id: "senior-day-2",
          day: 2,
          title: "Enterprise API Integrations",
          tasks: [
            "مراجعة API Contracts.",
            "تصميم Authentication Strategy.",
            "تنفيذ Multi-API Workflows.",
            "إدارة Rate Limits.",
            "توحيد Data Schemas.",
            "اختبار تكاملات الأنظمة.",
          ],
          outcome: "بناء تكاملات مستقرة وقابلة للصيانة.",
        },
        {
          id: "senior-day-3",
          day: 3,
          title: "Advanced Workflow Engineering",
          tasks: [
            "تصميم Modular Workflows.",
            "إنشاء Reusable Sub-workflows.",
            "تنفيذ Complex Conditional Logic.",
            "تحسين Data Processing.",
            "تطبيق Idempotency.",
            "مراجعة Workflow Dependencies.",
          ],
          outcome: "بنية أتمتة قابلة لإعادة الاستخدام والتوسع.",
        },
        {
          id: "senior-day-4",
          day: 4,
          title: "AI Agents and LLM Integration",
          tasks: [
            "مراجعة AI Architecture.",
            "تطوير AI Agent Workflows.",
            "ربط LLM Providers.",
            "تصميم Agent Tools.",
            "إعداد Output Validation.",
            "تقييم جودة المخرجات.",
          ],
          outcome: "أنظمة AI Automation موثوقة.",
        },
        {
          id: "senior-day-5",
          day: 5,
          title: "RAG and Knowledge Automation",
          tasks: [
            "مراجعة Document Processing Pipeline.",
            "تحسين Chunking Strategy.",
            "اختبار Embedding Models.",
            "مراجعة Vector Database.",
            "تحسين Retrieval Quality.",
            "قياس دقة الإجابات.",
          ],
          outcome: "تحسين أنظمة RAG والبحث الذكي.",
        },
        {
          id: "senior-day-6",
          day: 6,
          title: "Infrastructure and Deployment",
          tasks: [
            "مراجعة Server Health.",
            "فحص Docker Containers.",
            "مراجعة PostgreSQL.",
            "إدارة Environment Variables.",
            "مراجعة HTTPS وReverse Proxy.",
            "التحقق من Backup Strategy.",
          ],
          outcome: "بيئة تشغيل مستقرة وآمنة.",
        },
        {
          id: "senior-day-7",
          day: 7,
          title: "Scaling and Performance",
          tasks: [
            "تحليل Workflow Execution Times.",
            "مراجعة Resource Utilization.",
            "تحسين Database Queries.",
            "تقييم Queue Mode.",
            "مراجعة Redis وWorkers.",
            "اختبار أحمال التشغيل.",
          ],
          outcome: "تحسين قابلية التوسع والأداء.",
        },
        {
          id: "senior-day-8",
          day: 8,
          title: "Monitoring and Reliability",
          tasks: [
            "مراجعة Execution Failures.",
            "تحليل Error Logs.",
            "تطوير Alerting Workflows.",
            "مراجعة Retry Strategies.",
            "قياس Workflow Success Rate.",
            "تحديث Incident Documentation.",
          ],
          outcome: "تحسين الاعتمادية وتقليل الأعطال.",
        },
        {
          id: "senior-day-9",
          day: 9,
          title: "Security and Governance",
          tasks: [
            "مراجعة Credentials Management.",
            "تقييم Access Control.",
            "مراجعة Webhook Security.",
            "فحص Data Retention Policies.",
            "مراجعة Encryption Configuration.",
            "تقييم مخاطر التكاملات الخارجية.",
          ],
          outcome: "تحسين أمان وحوكمة منصة الأتمتة.",
        },
        {
          id: "senior-day-10",
          day: 10,
          title: "Technical Leadership and Delivery",
          tasks: [
            "مراجعة Architecture Decisions.",
            "توزيع المهام على المطورين.",
            "إجراء Code Reviews.",
            "مراجعة Workflow Standards.",
            "متابعة Project Milestones.",
            "تقديم Technical Documentation.",
            "عرض نتائج المشروع على أصحاب المصلحة.",
          ],
          outcome: "قيادة تسليم مشروعات Automation متكاملة.",
        },
      ],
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
