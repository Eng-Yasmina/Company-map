(() => {
  "use strict";

  /* =========================================================
   * 1. Salla Developer DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "source-salla-yt-1",
          title: "Salla Developers (YouTube)",
          url: "https://www.youtube.com/@SallaDevelopers",
          note: "القناة الرسمية للمطورين؛ تغطي تحديثات منصة سلة، وبناء التطبيقات، وانتقال الثيمات إلى React وNext.js.",
        },
        {
          id: "source-salla-yt-2",
          title: "Salla Platform Updates",
          url: "https://www.youtube.com/playlist?list=PLD6ilV8p0p1NzeSZUqXOkQoqlAVY_PmTr",
          note: "قائمة تشغيل رسمية تشرح ميزات المنصة الجديدة وتحديثات لوحة التحكم والأدوات المساندة للتجار والمطورين [citation:7][citation:25].",
        },
      ],

      facebook: [
        {
          id: "source-salla-fb-1",
          title: "Salla",
          url: "https://www.facebook.com/SallaApp",
          note: "الصفحة الرسمية لمنصة سلة؛ تُنشر فيها أخبار المنصة والتحديثات التقنية الكبرى الخاصة بالتجارة الإلكترونية في المنطقة.",
        },
      ],

      instagram: [
        {
          id: "source-salla-ig-1",
          title: "Salla | سلة",
          url: "https://www.instagram.com/sallaapp/",
          note: "محتوى مرئي سريع حول ميزات المتاجر، قصص نجاح التجار، ولمحات عن التحديثات التقنية والخدمية.",
        },
      ],

      tiktok: [
        {
          id: "source-salla-tt-1",
          title: "Salla",
          url: "https://www.tiktok.com/@sallaapp",
          note: "مقاطع قصيرة تشرح نصائح التجارة الإلكترونية وكيفية استخدام أدوات سلة لتحسين المبيعات.",
        },
      ],

      communities: [
        {
          id: "source-salla-community-1",
          title: "Salla Developers Community (Telegram)",
          url: "https://t.me/salladev",
          note: "المجتمع الرسمي والأساسي للمطورين؛ المكان الأسرع للدعم الفني المباشر، ومناقشة مشاكل التكامل، ومتابعة إعلانات التحديثات التقنية [citation:16][citation:30].",
        },
        {
          id: "source-salla-community-2",
          title: "Salla Partners Portal",
          url: "https://portal.salla.partners",
          note: "البوابة الرسمية لإنشاء التطبيقات، إدارة الثيمات، الحصول على مفاتيح API، وتجربة المتاجر التجريبية [citation:5][citation:8].",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمفاهيم والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-salla-1",
        title: "Salla Themes: React Migration Guide",
        url: "https://salla.dev/blog/salla-themes-react/",
        note: "فهم الانتقال من Twilight/Twig إلى React.js وNext.js؛ يشمل مفاهيم إعادة بناء المكونات (Components)، وإدارة الحالة، والفرق بين Server وClient Rendering لضمان تحسين محركات البحث (SEO) [citation:1].",
      },
      {
        id: "knowledge-salla-2",
        title: "Salla Apps Fundamentals",
        url: "https://docs.salla.dev/playbook/building/dev-preparation.md",
        note: "شرح آلية عمل تطبيقات سلة: المصادقة عبر OAuth، استقبال الأحداث عبر Webhooks، والوصول إلى بيانات المتجر عبر REST APIs [citation:5].",
      },
      {
        id: "knowledge-salla-3",
        title: "Storefront Events & React Lifecycle",
        url: "https://salla.dev/blog/keep-your-theme-in-sync-with-storefront-events/",
        note: "دليل التعامل مع أحداث التنقل في ثيمات React (مثل route::changing وpage::view) لإدارة الودجات (Widgets) وتنظيف الموارد عند الانتقال بين الصفحات [citation:15].",
      },
      {
        id: "knowledge-salla-4",
        title: "Salla Next SDK",
        url: "https://docs.salla.dev/",
        note: "المكتبة الرسمية للتعامل مع ثيمات Next.js؛ توفر أدوات للتعامل مع الإعدادات، التنقل، وبيانات المتجر داخل بيئة React [citation:1].",
      },
      {
        id: "knowledge-salla-5",
        title: "Private Apps Development",
        url: "https://salla.dev/tutorial/all-about-private-app-arabic/",
        note: "تعلم إنشاء ونشر التطبيقات الخاصة لمتجر محدد دون الحاجة لمراجعة منصة سلة، مع تحمل المسؤولية الكاملة عن التشغيل والصيانة [citation:4].",
      },
      {
        id: "knowledge-salla-6",
        title: "Checkout & Cart APIs",
        url: "https://docs.salla.dev/checkout-apis/overview",
        note: "فهم واجهات برمجة التطبيقات الخاصة بسلة المشتريات (Cart)؛ إدارة العناصر، تطبيق الكوبونات، وتحويل السلة من زائر (Guest) إلى مستخدم مسجل [citation:10].",
      },
      {
        id: "knowledge-salla-7",
        title: "Products API",
        url: "https://docs.salla.dev/product/list-product",
        note: "التعامل مع بيانات المنتجات (جلب، فلترة، حالة المخزون) عبر واجهة برمجة التطبيقات الرسمية لسلة [citation:3].",
      },
      {
        id: "knowledge-salla-8",
        title: "Webhook Security & Signature",
        note: "فهم أهمية التحقق من توقيع الـ Webhook (Signature) قبل معالجة البيانات (مثل أحداث الطلبات) لمنع الطلبات المزيفة وتأمين التكامل [citation:17].",
      },
      {
        id: "knowledge-salla-9",
        title: "App Functions & Triggers",
        url: "https://docs.salla.dev/1726815m0",
        note: "تعلم كتابة دوال التطبيق (App Functions) التي تستجيب لأحداث مثل order.created أو product.updated وتمرير البيانات إلى خدمات خارجية [citation:12].",
      },
      {
        id: "knowledge-salla-10",
        title: "Conversion Tracking via Webhooks",
        note: "آلية بناء تتبع تحويلات من جانب الخادم (Server-Side) باستخدام Webhooks الخاصة بطلبات سلة وتمريرها إلى Meta CAPI أو TikTok Events API [citation:17].",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Paper-Based Product Catalogs",
          period: "Before E-commerce Platforms",
          url: "https://www.si.edu/",
          note: "قبل منصات التجارة الإلكترونية، كانت المتاجر تعتمد على كتالوجات ورقية لعرض المنتجات والأسعار والمواصفات، وكان العميل يختار المنتج من الكتالوج ثم يتواصل مع المتجر لإتمام الطلب.",
        },
        {
          id: "before-2",
          title: "Manual Order Registration",
          period: "Before E-commerce Platforms",
          url: "https://www.si.edu/",
          note: "تسجيل طلبات العملاء يدويًا في دفاتر أو ملفات ورقية، مع كتابة بيانات العميل والمنتجات والكميات والأسعار وعنوان التوصيل ومتابعة حالة الطلب.",
        },
        {
          id: "before-3",
          title: "Manual Inventory Management",
          period: "Before E-commerce Platforms",
          url: "https://www.si.edu/",
          note: "متابعة المخزون باستخدام دفاتر وجداول يدوية، وتسجيل الكميات الواردة والمباعة والمرتجعات ومراجعة الرصيد المتاح قبل تأكيد طلب العميل.",
        },
        {
          id: "before-4",
          title: "Manual Customer Communication",
          period: "Before E-commerce Platforms",
          url: "https://www.si.edu/",
          note: "التواصل مع العملاء عبر الهاتف والرسائل لتأكيد الطلبات والإجابة عن استفسارات المنتجات ومتابعة الشحن والاستبدال والاسترجاع دون نظام موحد لإدارة المحادثات.",
        },
        {
          id: "before-5",
          title: "Manual Sales and Accounting Records",
          period: "Before E-commerce Platforms",
          url: "https://www.si.edu/",
          note: "تسجيل المبيعات والمصروفات والمدفوعات والعمولات يدويًا، ثم إعداد تقارير الإيرادات والأرباح ومراجعة الحسابات في نهاية اليوم أو الشهر.",
        },
        {
          id: "before-6",
          title: "Traditional Storefront Design",
          period: "Before Modern Store Builders",
          url: "https://www.si.edu/",
          note: "تصميم واجهات المتاجر واللافتات والملصقات والعروض الترويجية يدويًا، وتحديد طريقة عرض المنتجات والأسعار قبل ظهور أدوات تصميم المتاجر الإلكترونية.",
        },
      ],

      beforeAI: [
        {
          id: "tool-salla-1",
          title: "Salla Partners Portal",
          year: 2017,
          url: "https://salla.partners/",
          note: "بوابة المطورين والشركاء لإدارة حساب المطور وإنشاء Salla Apps وإعداد Client ID وClient Secret وApp Scopes وWebhooks، وإنشاء Demo Stores واختبار التطبيقات وإدارة النشر في Salla App Store.",
        },
        {
          id: "tool-salla-2",
          title: "Salla Merchant APIs",
          year: 2017,
          url: "https://docs.salla.dev/",
          note: "واجهات REST APIs للتعامل مع بيانات المتاجر والمنتجات والطلبات والعملاء والشحن والإعدادات، باستخدام OAuth 2.0 وصلاحيات App Scopes للوصول إلى بيانات المتجر بعد موافقة صاحبه.",
        },
        {
          id: "tool-salla-3",
          title: "Twilight Engine",
          year: 2018,
          url: "https://docs.salla.dev/twilight",
          note: "محرك تطوير ثيمات متاجر سلة، ويشمل منظومة بناء وتخصيص واجهات المتاجر. يجب التمييز بين الثيمات التقليدية المعتمدة على Twig والثيمات الحديثة المعتمدة على React.",
        },
        {
          id: "tool-salla-4",
          title: "Twilight SDK (Legacy)",
          year: 2018,
          url: "https://docs.salla.dev/twilight",
          note: "مكتبة JavaScript مرتبطة بالثيمات التقليدية، وتوفر وظائف للتعامل مع المتجر وأحداث الواجهة. تظل مهمة عند صيانة وتطوير ثيمات Twig القديمة، ولا ينبغي افتراض أنها نفس واجهات SDK المستخدمة في ثيمات React الحديثة.",
        },
        {
          id: "tool-salla-5",
          title: "Salla CLI",
          year: 2019,
          url: "https://docs.salla.dev/",
          note: "أداة Command Line رسمية لإنشاء وإدارة واختبار ونشر تطبيقات وثيمات سلة. في مسار React الحديث تُستخدم أوامر مثل salla theme create وsalla theme dev وsalla theme preview وsalla theme publish.",
        },
        {
          id: "tool-salla-6",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات أكواد التطبيقات والثيمات وتتبع التعديلات وإنشاء Branches وMerges والرجوع إلى نسخ سابقة عند حدوث مشكلات.",
        },
        {
          id: "tool-salla-7",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة Source Code وإدارة Repositories وBranches وPull Requests والتعاون بين المطورين، ويمكن استخدامه ضمن Workflow مزامنة وتطوير الثيمات والتطبيقات.",
        },
        {
          id: "tool-salla-8",
          title: "Node.js",
          year: 2009,
          url: "https://nodejs.org/",
          note: "بيئة التشغيل الأساسية لأدوات JavaScript المستخدمة في تطوير تطبيقات وثيمات سلة، وتشغيل Development Servers وBuild Scripts وإدارة حزم المشروع.",
        },
        {
          id: "tool-salla-9",
          title: "npm",
          year: 2010,
          url: "https://www.npmjs.com/",
          note: "إدارة وتثبيت JavaScript Packages وتشغيل Scripts الخاصة بمشروعات التطبيقات والثيمات، ويُستخدم أيضًا لتثبيت Salla CLI.",
        },
        {
          id: "tool-salla-10",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار Salla REST APIs وإرسال HTTP Requests وفحص Responses وتجربة OAuth Authorization وAccess Tokens وإدارة API Collections وEnvironments.",
        },
        {
          id: "tool-salla-11",
          title: "Insomnia",
          year: 2014,
          url: "https://insomnia.rest/",
          note: "بديل لاختبار REST وGraphQL APIs، يساعد في تنظيم Requests وإدارة Headers وAuthentication وEnvironment Variables أثناء تطوير تكاملات سلة.",
        },
        {
          id: "tool-salla-12",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "محرر الأكواد الأساسي لتطوير تطبيقات سلة وثيمات React وJavaScript وTypeScript، مع دعم Extensions وDebugging وTerminal وGit Integration.",
        },
        {
          id: "tool-salla-13",
          title: "Next.js",
          year: 2016,
          url: "https://nextjs.org/",
          note: "إطار عمل React لتطوير تطبيقات الويب باستخدام Server Components وRouting وRendering Strategies. يمكن استخدامه في تطبيقات مخصصة وتكاملات سلة، لكنه ليس المتطلب الأساسي للثيمات الحديثة وفق مسار Twilight React الحالي.",
        },
        {
          id: "tool-salla-14",
          title: "React",
          year: 2013,
          url: "https://react.dev/",
          note: "مكتبة JavaScript لبناء واجهات المستخدم باستخدام Components وHooks وState Management، وتُستخدم في تطوير ثيمات سلة الحديثة المعتمدة على React.",
        },
        {
          id: "tool-salla-15",
          title: "React Developer Tools",
          year: 2015,
          url: "https://react.dev/learn/react-developer-tools",
          note: "أداة لفحص Component Tree في ثيمات React ومراجعة Props وState وتحليل إعادة Rendering والمساعدة في اكتشاف مشكلات أداء الواجهة.",
        },
        {
          id: "tool-salla-16",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم واجهات المتاجر وتجهيز UI Components وDesign Systems وResponsive Layouts قبل تحويل التصميمات إلى React Components داخل الثيم.",
        },
        {
          id: "tool-salla-17",
          title: "Vite",
          year: 2020,
          url: "https://vite.dev/",
          note: "أداة Development Server وBuild Tool المستخدمة في مسار Twilight React الحديث، وتوفر Hot Module Replacement وتشغيل المشروع محليًا وتجهيز Production Builds.",
        },
        {
          id: "tool-salla-18",
          title: "pnpm",
          year: 2017,
          url: "https://pnpm.io/",
          note: "Package Manager لإدارة Dependencies الخاصة بثيمات React الحديثة. توثيق Twilight الحالي يعتمد pnpm ويحدد إصدارًا متوافقًا معه لتجنب تكرار الحزم ومشكلات تشغيل الثيم.",
        },
        {
          id: "tool-salla-19",
          title: "Twilight React SDK",
          year: 2025,
          url: "https://docs.salla.dev/twilight/react/sdk",
          note: "مجموعة واجهات SDK الخاصة بثيمات React الحديثة للتعامل مع وظائف المتجر من المتصفح، مثل السلة والمفضلة وتسجيل الدخول وبعض تفاعلات العميل. يتم تحميل SDK بواسطة محرك الثيم، لذلك يجب استخدامه وفق قواعد التشغيل في المتصفح وعدم افتراض توفر window.salla على الخادم.",
        },
        {
          id: "tool-salla-20",
          title: "Salla React Theme Development",
          year: 2025,
          url: "https://docs.salla.dev/twilight/react/start/quick-start",
          note: "مسار تطوير الثيمات الحديثة باستخدام React وVite وSalla CLI. يبدأ بإنشاء Theme Project ثم تشغيله محليًا ومعاينته وربطه بمتجر ونشره بعد اكتمال التطوير.",
        },
        {
          id: "tool-salla-21",
          title: "Chrome DevTools",
          year: 2009,
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص واجهات المتجر وتصحيح JavaScript وCSS ومراجعة Network Requests وAPI Responses وتحليل الأداء والذاكرة ومشكلات المتصفح.",
        },
        {
          id: "tool-salla-22",
          title: "ngrok",
          year: 2015,
          url: "https://ngrok.com/",
          note: "إنشاء Public URL مؤقت يوجّه إلى Localhost لاستقبال Webhooks من سلة أثناء التطوير المحلي، واختبار الأحداث دون الحاجة إلى نشر Backend على خادم إنتاج.",
        },
        {
          id: "tool-salla-23",
          title: "LocalTunnel",
          year: 2015,
          url: "https://localtunnel.github.io/www/",
          note: "بديل بسيط لإنشاء Public URL مؤقت لبيئة التطوير المحلية واختبار Webhook Endpoints، مع مراعاة اختلاف الاستقرار والقيود عن خدمات Tunneling المدارة.",
        },
        {
          id: "tool-salla-24",
          title: "Salla Demo Store",
          year: 2017,
          url: "https://docs.salla.dev/create-app",
          note: "متجر تجريبي يتم إنشاؤه أو ربطه من بيئة المطور لاختبار التطبيقات والتكاملات وتجربة المنتجات والطلبات والأحداث قبل التعامل مع متجر حقيقي. استخدمي بيانات تجريبية ولا تضعي بيانات عملاء حقيقيين في الاختبارات.",
        },
        {
          id: "tool-salla-25",
          title: "Webhook.site",
          year: 2017,
          url: "https://webhook.site/",
          note: "أداة لمعاينة Webhook Requests وفحص Headers وPayloads والتأكد من أن أحداث سلة تصل إلى Endpoint المتوقع أثناء إعداد التكاملات وتصحيح الأخطاء.",
        },
      ],

      ai: [
        {
          id: "ai-salla-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد AI لفهم Salla APIs وOAuth 2.0 وWebhooks، وكتابة JavaScript وReact وBackend Integrations، وتحليل API Responses وDebugging أخطاء التطبيقات والثيمات. يجب مراجعة الكود والصلاحيات قبل استخدامه مع متجر حقيقي.",
        },
        {
          id: "ai-salla-2",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "مساعد AI لتحليل ملفات مشاريع Salla الكبيرة ومراجعة Architecture وكتابة React Components وAPI Integrations وشرح أكواد Twilight القديمة والجديدة.",
        },
        {
          id: "ai-salla-3",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي داخل IDE لاقتراح JavaScript وTypeScript وReact Code وإكمال الدوال وكتابة Tests وشرح الأكواد أثناء تطوير تطبيقات وثيمات سلة.",
        },
        {
          id: "ai-salla-4",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "مساعد AI لتحليل متطلبات تطبيقات سلة وشرح التوثيق البرمجي وتوليد أكواد React وAPI Requests والمساعدة في اكتشاف أخطاء التكاملات.",
        },
        {
          id: "ai-salla-5",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "AI Code Editor يستطيع تحليل ملفات المشروع وسياقها وتعديل عدة ملفات في وقت واحد، والمساعدة في بناء Salla App Features وReact Themes وتشغيل أوامر الاختبار ومراجعة الأخطاء.",
        },
        {
          id: "ai-salla-6",
          title: "Windsurf",
          year: 2024,
          url: "https://windsurf.com/",
          note: "بيئة تطوير مدعومة بـAI Agents لفهم Codebase وتنفيذ مهام متعددة الخطوات وتعديل الملفات وتشغيل أوامر المشروع، ويمكن استخدامها في تطوير React Themes وSalla Integrations مع مراجعة التغييرات قبل اعتمادها.",
        },
        {
          id: "ai-salla-7",
          title: "v0 by Vercel",
          year: 2023,
          url: "https://v0.app/",
          note: "توليد واجهات React من وصف نصي أو صور مرجعية، ويساعد في بناء صفحات المتجر وProduct Cards وNavigation وResponsive Sections، ثم يمكن نقل الكود وتكييفه مع بنية Twilight React.",
        },
        {
          id: "ai-salla-8",
          title: "Bolt.new",
          year: 2024,
          url: "https://bolt.new/",
          note: "بيئة AI داخل المتصفح لإنشاء وتشغيل تطبيقات React وJavaScript من وصف نصي، وتجربة نماذج أولية لواجهات المتاجر ولوحات التحكم قبل دمج الكود في مشروع سلة الفعلي.",
        },
        {
          id: "ai-salla-9",
          title: "Lovable",
          year: 2024,
          url: "https://lovable.dev/",
          note: "منصة AI لبناء تطبيقات ويب وواجهات React وربطها بقواعد البيانات والخدمات الخارجية، ويمكن استخدامها لتجهيز Prototype لتطبيق أو لوحة تحكم مرتبطة بتكاملات سلة.",
        },
        {
          id: "ai-salla-10",
          title: "Replit Agent",
          year: 2024,
          url: "https://replit.com/ai",
          note: "AI Agent لإنشاء تطبيقات ويب من وصف طبيعي وكتابة الكود وتشغيله ومعاينة النتيجة، ويمكن الاستفادة منه في بناء نماذج أولية لتطبيقات وخدمات تتكامل مع Salla APIs.",
        },
        {
          id: "ai-salla-11",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "Coding Agent يعمل من Terminal وIDE لفهم Repository كامل وتنفيذ مهام متعددة الملفات، مثل بناء Salla API Integration وإضافة Webhook Handlers وكتابة Tests وتشغيل أوامر التطوير.",
        },
        {
          id: "ai-salla-12",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "Coding Agent لتنفيذ مهام برمجية داخل Codebase، مثل إنشاء Features لتطبيقات سلة وإصلاح Bugs وكتابة Tests ومراجعة التغييرات وتشغيل أوامر المشروع ضمن بيئة العمل المتاحة.",
        },
        {
          id: "ai-salla-13",
          title: "Gemini CLI",
          year: 2025,
          url: "https://github.com/google-gemini/gemini-cli",
          note: "Terminal AI Agent يساعد في فهم ملفات المشروع وكتابة وتعديل الأكواد وتشغيل Scripts وتحليل Logs، ويمكن توجيهه لمهام React وNode.js وSalla API Development.",
        },
        {
          id: "ai-salla-14",
          title: "GitHub Copilot Coding Agent",
          year: 2025,
          url: "https://github.com/features/copilot",
          note: "Agent يستقبل مهام من GitHub Issues ويحلل Repository ويقترح تغييرات على الملفات ويضيف Tests ويجهز Pull Requests لمراجعة المطور قبل الدمج.",
        },
        {
          id: "ai-salla-15",
          title: "Model Context Protocol (MCP)",
          year: 2024,
          url: "https://modelcontextprotocol.io/",
          note: "بروتوكول لربط AI Agents بالأدوات والملفات والتوثيق والخدمات الخارجية من خلال MCP Servers. يمكن استخدامه لربط بيئة التطوير بمصادر توثيق سلة وأدوات البرمجة بدل الاعتماد على نسخ المعلومات يدويًا.",
        },
        {
          id: "ai-salla-16",
          title: "Salla Partners AI Agent Kit",
          year: 2026,
          url: "https://docs.salla.dev/2228615m0",
          note: "مجموعة موارد وأدوات موجهة لمساعدة المطورين وAI Agents أثناء بناء تطبيقات سلة، وتدعم الاستفادة من سياق وتوثيق Salla Partners ضمن Workflow التطوير. راجعي متطلبات وإعدادات الربط الرسمية قبل توصيله ببيئة العمل.",
        },
        {
          id: "ai-salla-17",
          title: "Salla Documentation with AI Agents",
          year: 2026,
          url: "https://docs.salla.dev/",
          note: "استخدام توثيق سلة الرسمي كمصدر سياق للـAI Agent عند بناء Apps وThemes، خصوصًا تفاصيل OAuth وApp Scopes وWebhooks وTwilight React SDK وSalla CLI. يجب التأكد من أن الإجابة تتبع أحدث إصدار من التوثيق.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Salla Developer Fundamentals",
        url: "https://docs.salla.dev/",
        note: "فهم بنية منصة سلة والفرق بين Salla Apps وSalla Themes وMerchant APIs وTwilight Engine والتعرف على بيئة تطوير المنصة.",
      },
      {
        id: "practice-2",
        title: "Salla Partner Account Setup",
        url: "https://salla.partners/",
        note: "إنشاء حساب مطور على Salla Partners والتعرف على لوحة المطورين وإعداد Demo Store وتجهيز بيئة اختبار للمشاريع.",
      },
      {
        id: "practice-3",
        title: "Salla Theme Development",
        url: "https://docs.salla.dev/",
        note: "إنشاء وتطوير Theme لمتجر سلة باستخدام Twilight Engine والتعامل مع ملفات القالب والمكونات والصفحات وتخصيص تجربة المتجر.",
      },
      {
        id: "practice-4",
        title: "Twilight Engine & SDK",
        url: "https://docs.salla.dev/",
        note: "تطبيق مفاهيم Twilight Engine وTwilight SDK والتعامل مع مكونات الواجهة وبيانات المتجر وسلوك العناصر داخل Storefront.",
      },
      {
        id: "practice-5",
        title: "Storefront UI Customization",
        url: "https://salla.dev/",
        note: "تخصيص واجهة متجر تجريبي باستخدام HTML وCSS وJavaScript وإنشاء Sections وComponents وتطوير تجربة المستخدم على صفحات المتجر.",
      },
      {
        id: "practice-6",
        title: "Responsive Salla Themes",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "تطوير واختبار Theme متجاوب مع الهواتف والأجهزة اللوحية والشاشات المختلفة ومراجعة RTL وتجربة اللغة العربية.",
      },
      {
        id: "practice-7",
        title: "Salla Merchant API",
        url: "https://docs.salla.dev/",
        note: "استهلاك REST APIs للتعامل مع Products وOrders وCustomers وCategories والتحقق من Requests وResponses وJSON.",
      },
      {
        id: "practice-8",
        title: "Salla OAuth 2.0 Integration",
        url: "https://docs.salla.dev/doc-421118",
        note: "تنفيذ OAuth 2.0 Authorization وربط التطبيق بمتجر التاجر والتعامل مع Client ID وClient Secret وAccess Tokens وRefresh Tokens.",
      },
      {
        id: "practice-9",
        title: "Salla App Development",
        url: "https://docs.salla.dev/create-app",
        note: "بناء تطبيق Salla App من خلال Partners Portal وإعداد App Credentials وScopes وRedirect URLs وتجربة تثبيت التطبيق على Demo Store.",
      },
      {
        id: "practice-10",
        title: "Products & Orders API Integration",
        url: "https://docs.salla.dev/",
        note: "إنشاء تكامل برمجي يسترجع بيانات المنتجات والطلبات ويعرضها داخل تطبيق خارجي مع التعامل مع Pagination وAPI Responses.",
      },
      {
        id: "practice-11",
        title: "Salla Webhooks Integration",
        url: "https://docs.salla.dev/",
        note: "إعداد Webhook Endpoint لاستقبال أحداث مثل order.created وproduct.updated ومعالجة Event Payloads وتحديث البيانات تلقائيًا.",
      },
      {
        id: "practice-12",
        title: "Webhook Event Processing",
        url: "https://docs.salla.dev/2316085m0",
        note: "تنفيذ Webhook Signature Verification وEvent Acknowledgment وBackground Jobs وIdempotency لمنع تكرار معالجة الأحداث.",
      },
      {
        id: "practice-13",
        title: "Salla Embedded Apps",
        url: "https://docs.salla.dev/",
        note: "إنشاء واجهة Embedded App تظهر داخل لوحة تحكم التاجر والتعامل مع Embedded SDK وربط واجهة التطبيق بخدمات Backend.",
      },
      {
        id: "practice-14",
        title: "Salla App Settings",
        url: "https://docs.salla.dev/",
        note: "إنشاء Settings Forms لتطبيق سلة تسمح للتاجر بإعداد خصائص التطبيق وربطها بمنطق التطبيق والتحقق من صحة المدخلات.",
      },
      {
        id: "practice-15",
        title: "Shipping API Integration",
        url: "https://docs.salla.dev/",
        note: "بناء تكامل مع خدمات الشحن والتعامل مع بيانات الشحنات ومناطق التوصيل وتحديث حالات الطلبات والشحن.",
      },
      {
        id: "practice-16",
        title: "Payment Integration Concepts",
        url: "https://docs.salla.dev/",
        note: "دراسة آلية تكامل بوابات الدفع مع المتاجر والتعامل مع Payment Statuses وCallbacks وTransaction Data وفق واجهات التكامل المتاحة.",
      },
      {
        id: "practice-17",
        title: "Salla App Functions",
        url: "https://docs.salla.dev/",
        note: "إنشاء Serverless Functions لتنفيذ منطق برمجي استجابة لأحداث المنصة دون الحاجة إلى تشغيل جميع العمليات داخل Web Server الرئيسي.",
      },
      {
        id: "practice-18",
        title: "Postman API Testing",
        url: "https://learning.postman.com/",
        note: "اختبار Salla APIs باستخدام Postman وإعداد Collections وEnvironment Variables والتحقق من Authorization وHeaders وStatus Codes.",
      },
      {
        id: "practice-19",
        title: "Salla CLI Workflow",
        url: "https://docs.salla.dev/",
        note: "استخدام Salla CLI في إنشاء وإدارة واختبار مشاريع التطبيقات والقوالب وتنظيم عملية التطوير محليًا.",
      },
      {
        id: "practice-20",
        title: "Git & Version Control",
        url: "https://git-scm.com/doc",
        note: "إدارة ملفات Themes وApps باستخدام Git وإنشاء Branches وتنظيم Commits ومراجعة التغييرات والتعاون مع فريق التطوير.",
      },
      {
        id: "practice-21",
        title: "Salla Theme Performance",
        url: "https://web.dev/learn/performance/",
        note: "تحسين سرعة المتجر من خلال مراجعة الصور وJavaScript وCSS وNetwork Requests وتقليل الموارد غير الضرورية.",
      },
      {
        id: "practice-22",
        title: "E-commerce Tracking Integration",
        url: "https://developers.google.com/analytics/devguides/collection/ga4/ecommerce",
        note: "تنفيذ وتتبع أحداث التجارة الإلكترونية مثل view_item وadd_to_cart وbegin_checkout وpurchase وربط بيانات المتجر بـ GA4.",
      },
      {
        id: "practice-23",
        title: "Third-Party Services Integration",
        url: "https://learning.postman.com/",
        note: "ربط متجر سلة بخدمات خارجية مثل CRM وERP وأنظمة التسويق والمخزون من خلال APIs وتنظيم تبادل البيانات بينها.",
      },
      {
        id: "practice-24",
        title: "Salla App Security",
        url: "https://owasp.org/www-project-api-security/",
        note: "تطبيق أساسيات API Security وحماية Credentials والتحقق من صلاحيات الوصول وتأمين Webhooks والتعامل الآمن مع بيانات التجار.",
      },
      {
        id: "practice-25",
        title: "Salla App Testing",
        url: "https://playwright.dev/docs/intro",
        note: "اختبار وظائف التطبيق وتدفقات التثبيت والصلاحيات والإعدادات والتكاملات الخارجية والتأكد من استقرار السيناريوهات الأساسية.",
      },
      {
        id: "practice-26",
        title: "Complete Salla Developer Project",
        url: "https://github.com/",
        note: "تنفيذ مشروع متكامل يشمل Theme مخصص لمتجر سلة أو App يقدم وظيفة فعلية للتاجر مع API Integration وWebhooks وTesting وDocumentation ورفع المشروع على GitHub.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "OAuth Authorization Failures",
        url: "https://docs.salla.dev/doc-421118",
        note: "تحليل فشل ربط التطبيق بمتجر التاجر ومراجعة Redirect URLs وAuthorization Codes وClient Credentials وOAuth Scopes.",
      },
      {
        id: "troubleshooting-2",
        title: "Expired Access Tokens",
        url: "https://docs.salla.dev/doc-421118",
        note: "تشخيص أخطاء Authentication الناتجة عن انتهاء صلاحية Access Token ومراجعة Refresh Token وآلية تجديد صلاحيات الوصول.",
      },
      {
        id: "troubleshooting-3",
        title: "Insufficient API Scopes",
        url: "https://docs.salla.dev/",
        note: "تحليل أخطاء رفض الوصول إلى بيانات المنتجات أو الطلبات ومراجعة الصلاحيات المطلوبة وموافقة التاجر على App Scopes.",
      },
      {
        id: "troubleshooting-4",
        title: "API 401 Unauthorized",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/401",
        note: "فحص Authorization Header وBearer Token وصلاحية بيانات المصادقة والتأكد من إرسال Access Token الصحيح.",
      },
      {
        id: "troubleshooting-5",
        title: "API 403 Forbidden",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403",
        note: "تحديد سبب رفض الوصول إلى Endpoint معين والتحقق من Scopes وصلاحيات التطبيق وحالة تثبيته لدى التاجر.",
      },
      {
        id: "troubleshooting-6",
        title: "API 429 Rate Limit",
        url: "https://docs.salla.dev/",
        note: "تحليل تجاوز عدد API Requests المسموح بها ومراجعة معدل إرسال الطلبات وتنفيذ Retry Strategy مناسبة.",
      },
      {
        id: "troubleshooting-7",
        title: "API Response Data Mismatch",
        url: "https://docs.salla.dev/",
        note: "مراجعة JSON Response وData Structure وField Names والتأكد من التعامل الصحيح مع القيم الاختيارية والبيانات غير الموجودة.",
      },
      {
        id: "troubleshooting-8",
        title: "Webhook Delivery Failures",
        url: "https://docs.salla.dev/2316085m0",
        note: "تحليل فشل وصول Webhook إلى التطبيق ومراجعة Endpoint Availability وHTTP Response Codes وServer Logs.",
      },
      {
        id: "troubleshooting-9",
        title: "Webhook Signature Verification Errors",
        url: "https://docs.salla.dev/2316085m0",
        note: "فحص Webhook Secret وآلية التحقق من Signature ومراجعة Headers وRaw Request Body للتأكد من صحة مصدر الحدث.",
      },
      {
        id: "troubleshooting-10",
        title: "Duplicate Webhook Events",
        url: "https://docs.salla.dev/2316085m0",
        note: "تحليل تكرار معالجة الأحداث وتنفيذ Idempotency باستخدام Event Identifiers أو آلية مناسبة لمنع تكرار تنفيذ العمليات.",
      },
      {
        id: "troubleshooting-11",
        title: "Salla Theme Rendering Errors",
        url: "https://docs.salla.dev/",
        note: "فحص ملفات Theme ومراجعة بنية القالب والمكونات والمتغيرات المستخدمة لتحديد أسباب عدم ظهور عناصر المتجر.",
      },
      {
        id: "troubleshooting-12",
        title: "Twilight Component Issues",
        url: "https://docs.salla.dev/",
        note: "تحليل مشكلات تحميل أو عمل Components داخل Theme ومراجعة استخدام Twilight Engine وTwilight SDK.",
      },
      {
        id: "troubleshooting-13",
        title: "JavaScript Errors in Storefront",
        url: "https://developer.chrome.com/docs/devtools/console/",
        note: "فحص Console Errors وJavaScript Exceptions وتعارض Scripts وتحديد سبب توقف التفاعلات داخل واجهة المتجر.",
      },
      {
        id: "troubleshooting-14",
        title: "CSS & RTL Layout Issues",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "تحليل مشكلات اتجاه الصفحة RTL واختلال المحاذاة وMedia Queries وتعارض CSS بين مكونات القالب.",
      },
      {
        id: "troubleshooting-15",
        title: "Mobile Responsive Problems",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "فحص مشكلات ظهور المتجر على الهواتف ومراجعة Overflow وأبعاد العناصر والصور والقوائم وسلوك المكونات.",
      },
      {
        id: "troubleshooting-16",
        title: "Theme Assets Not Loading",
        url: "https://developer.chrome.com/docs/devtools/network/",
        note: "تحليل فشل تحميل الصور وCSS وJavaScript ومراجعة Asset Paths وHTTP Status Codes وNetwork Requests.",
      },
      {
        id: "troubleshooting-17",
        title: "Product Data Not Updating",
        url: "https://docs.salla.dev/",
        note: "التحقق من Product API وWebhook Events ومراجعة Caching وData Synchronization لتحديد سبب ظهور بيانات قديمة.",
      },
      {
        id: "troubleshooting-18",
        title: "Order Status Synchronization Errors",
        url: "https://docs.salla.dev/",
        note: "تحليل اختلاف حالة الطلب بين متجر سلة والنظام الخارجي ومراجعة Order Events وAPI Responses وآلية تحديث البيانات.",
      },
      {
        id: "troubleshooting-19",
        title: "Third-Party API Integration Failures",
        url: "https://learning.postman.com/",
        note: "فحص External API Requests وCredentials وPayload Structure وTimeouts وتحليل أخطاء الاتصال بين الأنظمة.",
      },
      {
        id: "troubleshooting-20",
        title: "Shipping Integration Errors",
        url: "https://docs.salla.dev/",
        note: "تحليل مشكلات إنشاء الشحنات أو تحديث بيانات التوصيل ومراجعة Shipping API وShipment Statuses واستجابات مزود الخدمة.",
      },
      {
        id: "troubleshooting-21",
        title: "Payment Callback Issues",
        url: "https://docs.salla.dev/",
        note: "تحليل عدم تحديث حالة الدفع بعد إتمام المعاملة ومراجعة Callback Responses وTransaction References وتكامل بوابة الدفع.",
      },
      {
        id: "troubleshooting-22",
        title: "Embedded App Loading Failures",
        url: "https://docs.salla.dev/",
        note: "تشخيص عدم ظهور التطبيق داخل لوحة تحكم التاجر ومراجعة Embedded Pages وIframe Configuration وURLs وAuthentication.",
      },
      {
        id: "troubleshooting-23",
        title: "App Installation & Uninstallation Issues",
        url: "https://docs.salla.dev/2316085m0",
        note: "مراجعة App Lifecycle Events وتشخيص فشل التثبيت أو عدم تنظيف بيانات التطبيق وصلاحياته بعد إلغاء التثبيت.",
      },
      {
        id: "troubleshooting-24",
        title: "App Settings Validation Errors",
        url: "https://docs.salla.dev/",
        note: "تحليل رفض إعدادات التطبيق ومراجعة Settings Schema وValidation Endpoint وأنواع البيانات والقيم المطلوبة.",
      },
      {
        id: "troubleshooting-25",
        title: "Salla CLI Development Errors",
        url: "https://docs.salla.dev/",
        note: "تحليل أخطاء تشغيل أو بناء المشروع محليًا ومراجعة CLI Configuration والاعتماديات وإصدارات الأدوات.",
      },
      {
        id: "troubleshooting-26",
        title: "Salla Theme Performance Issues",
        url: "https://web.dev/learn/performance/",
        note: "تحليل بطء تحميل المتجر ومراجعة الصور والـ JavaScript وCSS وNetwork Waterfall وتحديد الموارد التي تؤثر على الأداء.",
      },
      {
        id: "troubleshooting-27",
        title: "CORS & Cross-Origin Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
        note: "تشخيص مشكلات Cross-Origin Requests ومراجعة Origin وCORS Headers وطريقة الاتصال بين Frontend وBackend.",
      },
      {
        id: "troubleshooting-28",
        title: "Database & Data Synchronization Issues",
        url: "https://www.postgresql.org/docs/",
        note: "مراجعة عمليات تخزين ومزامنة بيانات المتجر داخل قاعدة بيانات التطبيق واكتشاف البيانات المكررة أو غير المتطابقة.",
      },
      {
        id: "troubleshooting-29",
        title: "Production App Errors",
        url: "https://sentry.io/",
        note: "تحليل Production Logs وStack Traces وFailed Requests ومعلومات الإصدار لتحديد أسباب الأعطال التي تواجه التجار.",
      },
      {
        id: "troubleshooting-30",
        title: "Salla API Version & Changelog Issues",
        url: "https://docs.salla.dev/",
        note: "مراجعة تغييرات API وChangelog واكتشاف التعديلات التي قد تؤثر على التكاملات الحالية وتحديث الكود وفق التغييرات المعلنة.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "فهم متطلبات متجر العميل",
          url: "https://docs.salla.dev/",
          note: "مراجعة متطلبات العميل وفهم طبيعة المتجر والمنتجات والصفحات المطلوبة وتحديد ما يمكن تنفيذه من خلال إعدادات سلة وما يحتاج إلى Theme Customization أو App Integration.",
        },
        {
          id: "junior-day-2",
          title: "تجهيز بيئة التطوير",
          url: "https://docs.salla.dev/",
          note: "تجهيز Demo Store وحساب Salla Partners ومراجعة ملفات المشروع وإعداد Salla CLI وGit وتجهيز بيئة الاختبار.",
        },
        {
          id: "junior-day-3",
          title: "تخصيص واجهة المتجر",
          url: "https://docs.salla.dev/",
          note: "تنفيذ تعديلات على Storefront باستخدام HTML وCSS وJavaScript وتخصيص Header وFooter وProduct Cards والأقسام الرئيسية.",
        },
        {
          id: "junior-day-4",
          title: "تطوير صفحات المتجر",
          url: "https://docs.salla.dev/",
          note: "تخصيص صفحات Home وProduct Details وCategory وCart وتحسين طريقة عرض المنتجات والمعلومات وتفاعلات المستخدم.",
        },
        {
          id: "junior-day-5",
          title: "تطوير Responsive Design",
          url: "https://developer.chrome.com/docs/devtools/device-mode/",
          note: "اختبار تصميم المتجر على الهواتف والأجهزة اللوحية ومراجعة RTL وCSS Breakpoints وإصلاح مشكلات العرض.",
        },
        {
          id: "junior-day-6",
          title: "التعامل مع Twilight Components",
          url: "https://docs.salla.dev/",
          note: "استخدام مكونات Twilight المتاحة داخل Theme وتخصيص طريقة ظهورها والتعامل مع البيانات والتفاعلات المرتبطة بها.",
        },
        {
          id: "junior-day-7",
          title: "تنفيذ API Requests",
          url: "https://docs.salla.dev/",
          note: "تنفيذ طلبات بسيطة إلى Salla Merchant API باستخدام Postman وفهم Authorization Headers وJSON Responses والتعامل مع بيانات المنتجات والطلبات.",
        },
        {
          id: "junior-day-8",
          title: "اختبار Webhooks",
          url: "https://docs.salla.dev/2316085m0",
          note: "تجربة استقبال Webhook Events على بيئة الاختبار وفهم Payload Structure والتأكد من وصول الأحداث إلى Endpoint الخاص بالتطبيق.",
        },
        {
          id: "junior-day-9",
          title: "إصلاح أخطاء واجهة المتجر",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص Console وNetwork وElements لاكتشاف أخطاء JavaScript وCSS ومشكلات تحميل الصور والملفات وإصلاحها.",
        },
        {
          id: "junior-day-10",
          title: "اختبار وظائف المتجر",
          url: "https://playwright.dev/docs/intro",
          note: "اختبار التنقل والبحث وعرض المنتجات وإضافة المنتجات إلى السلة وسيناريوهات الاستخدام الأساسية والتأكد من سلامة تجربة العميل.",
        },
        {
          id: "junior-day-11",
          title: "مراجعة Git Changes",
          url: "https://git-scm.com/doc",
          note: "مراجعة التعديلات البرمجية وتنظيم Commits والعمل على Branch الخاص بالمهمة وتجهيز التغييرات للمراجعة من Senior Developer.",
        },
        {
          id: "junior-day-12",
          title: "إعداد Daily Development Report",
          url: "https://www.atlassian.com/software/jira",
          note: "تحديث حالة المهام على Jira وتوثيق التعديلات المنفذة والأخطاء التي تم حلها والمشكلات التي تحتاج إلى مساعدة من الفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تحليل متطلبات مشروع التجارة الإلكترونية",
          url: "https://docs.salla.dev/",
          note: "الاجتماع مع العميل أو Product Manager لتحليل Business Requirements وتحديد نطاق المشروع واختيار الحلول المناسبة بين Theme Development وApp Development وAPI Integrations.",
        },
        {
          id: "senior-day-2",
          title: "تصميم Technical Architecture",
          url: "https://docs.salla.dev/2316085m0",
          note: "تصميم بنية الحل التقني وتحديد Frontend وBackend Components وAPI Connections وWebhook Events وDatabase Structure والاعتماديات الخارجية.",
        },
        {
          id: "senior-day-3",
          title: "قيادة Salla Theme Development",
          url: "https://docs.salla.dev/",
          note: "تحديد هيكل Theme وتوزيع مهام تطوير الصفحات والمكونات ومراجعة جودة الكود والتأكد من توافق التعديلات مع Twilight Engine.",
        },
        {
          id: "senior-day-4",
          title: "إدارة Advanced Storefront Customization",
          url: "https://salla.dev/",
          note: "مراجعة الحلول الخاصة بتخصيص واجهة المتجر وتنفيذ الوظائف المعقدة وتحسين تجربة المستخدم والتأكد من قابلية إعادة استخدام Components.",
        },
        {
          id: "senior-day-5",
          title: "تصميم Salla App Integration",
          url: "https://docs.salla.dev/create-app",
          note: "تحديد App Requirements وOAuth Flow وRequired Scopes وRedirect URLs وتصميم طريقة اتصال التطبيق بمتاجر التجار.",
        },
        {
          id: "senior-day-6",
          title: "إدارة OAuth & Authentication",
          url: "https://docs.salla.dev/doc-421118",
          note: "مراجعة OAuth 2.0 Implementation وإدارة Access Tokens وRefresh Tokens وتأمين بيانات الاعتماد ومعالجة حالات إلغاء صلاحيات التطبيق.",
        },
        {
          id: "senior-day-7",
          title: "مراجعة API Architecture",
          url: "https://docs.salla.dev/",
          note: "مراجعة تكاملات Merchant APIs وتحديد طريقة جلب البيانات وتحديثها والتعامل مع Pagination وRate Limits وError Handling.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Webhook Architecture",
          url: "https://docs.salla.dev/2316085m0",
          note: "مراجعة Webhook Subscriptions وتصميم آلية Signature Verification وEvent Processing وQueues وIdempotency وضمان موثوقية استقبال الأحداث.",
        },
        {
          id: "senior-day-9",
          title: "قيادة Third-Party Integrations",
          url: "https://learning.postman.com/",
          note: "الإشراف على تكاملات CRM وERP وShipping Providers وPayment Services ومراجعة Data Mapping وAPI Contracts وآليات مزامنة البيانات.",
        },
        {
          id: "senior-day-10",
          title: "إدارة Production Troubleshooting",
          url: "https://sentry.io/",
          note: "تحليل Production Errors وLogs وFailed API Requests وتحديد Root Causes وتنسيق الإصلاحات ذات الأولوية مع فريق التطوير.",
        },
        {
          id: "senior-day-11",
          title: "مراجعة Security & Data Protection",
          url: "https://owasp.org/www-project-api-security/",
          note: "مراجعة Authentication وAuthorization وWebhook Security وحماية Merchant Credentials والتحقق من عدم كشف بيانات التجار أو تجاوز الصلاحيات.",
        },
        {
          id: "senior-day-12",
          title: "إدارة Performance Optimization",
          url: "https://web.dev/learn/performance/",
          note: "تحليل أداء المتاجر والتطبيقات ومراجعة Asset Loading وAPI Response Times وJavaScript Execution وتحديد Bottlenecks ووضع خطط التحسين.",
        },
        {
          id: "senior-day-13",
          title: "قيادة Code Review",
          url: "https://git-scm.com/doc",
          note: "مراجعة Pull Requests وتقييم Code Quality وArchitecture Decisions وError Handling وSecurity Practices والتأكد من الالتزام بمعايير الفريق.",
        },
        {
          id: "senior-day-14",
          title: "إدارة Release & Deployment",
          url: "https://docs.github.com/en/actions",
          note: "مراجعة Build Results وTest Results وتجهيز إصدارات التطبيقات والقوالب ومتابعة Deployment والتأكد من جاهزية الإصدار قبل إطلاقه.",
        },
        {
          id: "senior-day-15",
          title: "متابعة Salla App Publishing",
          url: "https://docs.salla.dev/2316085m0",
          note: "مراجعة متطلبات نشر التطبيق وإعداد App Information وScopes وTesting وDocumentation ومتابعة إجراءات المراجعة والنشر على Salla App Store.",
        },
        {
          id: "senior-day-16",
          title: "إدارة Technical Roadmap",
          url: "https://www.atlassian.com/agile/project-management/roadmaps",
          note: "تحديد أولويات تطوير Themes وApps والتكاملات الجديدة ومراجعة Technical Debt وتوزيع المهام ومتابعة أداء الفريق وخطط التطوير المستقبلية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "Salla Development Research",
          description:
            "استخدام AI للبحث في Salla Ecosystem وفهم Twilight Themes وMerchant APIs وOAuth وWebhooks واختيار الحلول المناسبة لمتطلبات المتجر أوالتطبيق.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Salla Development Architecture",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لتحليل متطلبات المشروع وتحديد هل الحل يحتاج إلى Salla Theme Customization أوSalla App Development أوExternal API Integration، مع توضيح الأجزاء التي تحتاج إلى Frontend وBackend.",
            },
            {
              id: "ai-research-2",
              title: "Research Twilight React Themes",
              url: "https://docs.salla.dev/twilight/react/start/quick-start",
              note: "يستخدم AI لفهم Twilight React Themes وComponent Structure وTheme Settings وLocales وStore Data، والبحث عن الطريقة الصحيحة لتنفيذ التخصيصات وفقًا لإصدار Twilight المستخدم في المشروع.",
            },
            {
              id: "ai-research-3",
              title: "Research Salla Merchant APIs",
              url: "https://docs.salla.dev/",
              note: "يستخدم Perplexity أوChatGPT للبحث في Merchant APIs الخاصة بالمنتجات والطلبات والعملاء والشحن والمدفوعات، ومراجعة Endpoints وRequest Parameters وResponse Schemas وRequired Scopes.",
            },
            {
              id: "ai-research-4",
              title: "Research Salla OAuth & Permissions",
              url: "https://docs.salla.dev/421118m0",
              note: "يستخدم AI لفهم OAuth 2.0 Flow وAuthorization Code وAccess Tokens وRefresh Tokens وApp Scopes، وتحديد الصلاحيات المطلوبة لكل وظيفة داخل التطبيق.",
            },
            {
              id: "ai-research-5",
              title: "Research Salla Webhooks",
              url: "https://docs.salla.dev/2316085m0",
              note: "يستخدم AI للبحث عن Webhook Events الخاصة بالطلبات والمنتجات والعملاء والشحن، وفهم Event Payloads وSignature Verification وRetry Handling وIdempotency.",
            },
            {
              id: "ai-research-6",
              title: "Research Salla App Development",
              url: "https://docs.salla.dev/create-app",
              note: "يستخدم AI لتحليل خطوات إنشاء Salla Apps ومراجعة App Configuration وClient Credentials وScopes وRedirect URLs وApp Settings ومتطلبات النشر في Salla App Store.",
            },
            {
              id: "ai-research-7",
              title: "Research Salla Theme Development Tools",
              url: "https://docs.salla.dev/twilight/react/local-development",
              note: "يستخدم AI لمقارنة أدوات تطوير القوالب مثل Salla CLI وNode.js وpnpm وVite وGit، وفهم خطوات إنشاء Theme وتشغيله محليًا وربطه بمتجر تجريبي.",
            },
            {
              id: "ai-research-8",
              title: "Research E-commerce Integrations",
              url: "https://www.perplexity.ai/",
              note: "يستخدم AI للبحث عن طرق ربط Salla مع CRM وERP وShipping Providers وPayment Services وMarketing Platforms، ومقارنة REST APIs وWebhooks وIntegration Middleware حسب احتياجات المشروع.",
            },
          ],
        },

        analysis: {
          title: "AI-Powered Salla Development Analysis",
          description:
            "استخدام AI لتحليل Salla Themes وApps وAPI Integrations واكتشاف مشكلات الواجهات والتكاملات والأمان والأداء.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Salla Theme Codebase",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor لفحص ملفات Twilight Theme وتحليل Components وPages وHooks وTheme Settings وLocales وDependencies، وتحديد الملفات المرتبطة بالتعديلات المطلوبة.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Twilight Components",
              url: "https://docs.salla.dev/twilight/react",
              note: "يستخدم AI لمراجعة Twilight Components وStore Data وTheme Configuration، وتحليل طريقة تمرير البيانات بين المكونات وتحديد مدى توافق التخصيصات مع Twilight APIs.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Storefront UI & UX",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لتحليل صور صفحات المتجر ومقارنتها بالتصميمات المطلوبة، واكتشاف مشكلات Product Cards وNavigation وCart وResponsive Layout وRTL وVisual Consistency.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Salla API Responses",
              url: "https://www.postman.com/",
              note: "يستخدم AI لتحليل JSON Responses وAPI Requests ومراجعة Pagination وHTTP Status Codes وValidation Errors وData Mapping، وتحديد أسباب فشل التكامل بين التطبيق وSalla.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze OAuth & Token Handling",
              url: "https://docs.salla.dev/421118m0",
              note: "يستخدم AI لمراجعة OAuth Implementation وToken Refresh Logic وRequired Scopes وAuthorization Failures، واكتشاف احتمالات تسريب Credentials أوالتعامل غير الصحيح مع انتهاء صلاحية Access Tokens.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Webhook Processing",
              url: "https://docs.salla.dev/2316085m0",
              note: "يستخدم AI لتحليل Webhook Payloads وServer Logs وEvent Processing، واكتشاف Duplicate Events وFailed Deliveries وMissing Signature Verification ومشكلات Idempotency.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyze Salla Integration Errors",
              url: "https://sentry.io/",
              note: "يستخدم Sentry مع AI لتحليل Backend Exceptions وFailed API Requests وStack Traces ومشكلات تكامل التطبيقات، وتحديد الأخطاء الأكثر تكرارًا وتأثيرًا على التجار.",
            },
            {
              id: "ai-analysis-8",
              title: "Analyze Storefront Performance",
              url: "https://pagespeed.web.dev/",
              note: "يستخدم AI لتحليل Lighthouse Reports وCore Web Vitals وJavaScript Bundle وImage Loading وAPI Response Times، وتحديد أسباب بطء المتجر واقتراح تحسينات قابلة للقياس.",
            },
            {
              id: "ai-analysis-9",
              title: "Analyze Salla App Security",
              url: "https://owasp.org/www-project-api-security/",
              note: "يستخدم AI لمراجعة API Security وAuthorization وMerchant Data Access وSecrets Management وWebhook Validation، واكتشاف مخاطر Broken Access Control وSensitive Data Exposure.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Salla Development",
          description:
            "استخدام AI للمساعدة في تطوير Twilight Themes وSalla Apps وAPI Integrations وBackend Logic والاختبارات والتوثيق.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Twilight React Components",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوGitHub Copilot لإنشاء React Components داخل Twilight Theme باستخدام TypeScript وCSS، وتنفيذ Header وFooter وProduct Cards وCustom Sections وفقًا لبنية القالب وتوثيق Salla.",
            },
            {
              id: "ai-production-2",
              title: "Generate Salla Theme Customizations",
              url: "https://docs.salla.dev/twilight/react",
              note: "يستخدم AI لتطوير Theme Settings وCustom Components وHomepage Sections وProduct Page Layouts، مع مراعاة طريقة إعداد البيانات والخصائص التي يتيحها Twilight Engine.",
            },
            {
              id: "ai-production-3",
              title: "Generate Responsive RTL Storefront",
              url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
              note: "يستخدم AI لإنشاء CSS وResponsive Layouts تدعم العربية والإنجليزية وRTL وLTR، وتخصيص Typography وSpacing وNavigation وMobile Product Cards مع اختبار المظهر على أحجام الشاشات المختلفة.",
            },
            {
              id: "ai-production-4",
              title: "Generate Salla Merchant API Integration",
              url: "https://docs.salla.dev/",
              note: "يستخدم Claude Code أوCursor لإنشاء Backend Services تتعامل مع Merchant APIs، وتنفيذ Requests وResponse Mapping وPagination وError Handling وفقًا للتوثيق والصلاحيات المطلوبة.",
            },
            {
              id: "ai-production-5",
              title: "Generate Salla OAuth Implementation",
              url: "https://docs.salla.dev/421118m0",
              note: "يستخدم AI للمساعدة في كتابة OAuth Authorization Flow وCallback Endpoints وToken Exchange وRefresh Logic، مع حفظ Client Secret وTokens في Backend آمن وعدم كشفها داخل Frontend Code.",
            },
            {
              id: "ai-production-6",
              title: "Generate Webhook Handlers",
              url: "https://docs.salla.dev/2316085m0",
              note: "يستخدم AI لإنشاء Backend Webhook Endpoints لمعالجة Order Events وProduct Events وStore Events، والتحقق من صحة الطلبات وتسجيل الأحداث وتنفيذ Idempotency وQueue Processing.",
            },
            {
              id: "ai-production-7",
              title: "Generate Salla App Backend",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوClaude Code لإنشاء Backend Modules لإدارة Merchant Connections وOAuth Tokens وAPI Requests وBusiness Logic وDatabase Models وBackground Jobs الخاصة بتطبيق Salla.",
            },
            {
              id: "ai-production-8",
              title: "Generate Salla Embedded App Interfaces",
              url: "https://docs.salla.dev/",
              note: "يستخدم AI لتطوير Dashboard Interfaces وMerchant Settings وReports وConfiguration Forms داخل Salla App، مع الالتزام بمتطلبات Embedded App Integration وطرق عرض التطبيق داخل لوحة التاجر.",
            },
            {
              id: "ai-production-9",
              title: "Generate Salla API Tests",
              url: "https://www.postman.com/",
              note: "يستخدم AI لإنشاء Postman Collections وAPI Test Cases لاختبار Authentication وProducts وOrders وWebhook Endpoints وError Responses، والتأكد من توافق Requests مع Salla API Contracts.",
            },
            {
              id: "ai-production-10",
              title: "Generate Theme & App Documentation",
              url: "https://docs.salla.dev/",
              note: "يستخدم AI لتجهيز Technical Documentation تشمل Theme Components وApp Configuration وAPI Integrations وOAuth Scopes وWebhook Events وInstallation Instructions، مع مراجعة التوثيق مقابل التنفيذ الفعلي.",
            },
          ],
        },

        automation: {
          title: "Salla Development Automation",
          description:
            "ربط AI مع Salla APIs وGitHub وCI/CD وMonitoring Tools لأتمتة الاختبارات ومراجعة الكود ومزامنة البيانات ومتابعة الأحداث.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Salla Theme Code Reviews",
              url: "https://www.coderabbit.ai/",
              note: "يستخدم CodeRabbit لمراجعة Pull Requests الخاصة بـTwilight Themes وتحليل React Components وTypeScript وCSS وCode Quality، واكتشاف Bugs المحتملة قبل دمج التعديلات.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Salla Theme Testing",
              url: "https://playwright.dev/",
              note: "يربط Playwright مع GitHub Actions لاختبار صفحات المتجر وسيناريوهات Navigation وProduct Details وCart وSearch وRTL، وتشغيل الاختبارات تلقائيًا عند تحديث القالب.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Theme Build & Preview",
              url: "https://docs.salla.dev/twilight/react/local-development",
              note: "يستخدم Salla CLI مع GitHub Workflows لتنظيم عمليات Build وCode Checks وTheme Preview، وتجهيز التعديلات للاختبار قبل تنفيذ Publish من خلال Salla CLI.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Salla API Testing",
              url: "https://learning.postman.com/",
              note: "يستخدم Postman وNewman لتشغيل API Collections تلقائيًا واختبار Authentication وProducts وOrders وError Handling، وإرسال نتائج الاختبارات إلى CI/CD Pipeline.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Salla Webhook Workflows",
              url: "https://n8n.io/",
              note: "يربط Salla Webhooks مع n8n لاستقبال الأحداث وتشغيل Workflows مثل إرسال إشعارات الطلبات وتحديث CRM ومزامنة بيانات الشحن، مع استخدام Backend للتحقق من الأحداث وتنفيذ العمليات الحساسة.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Order & Inventory Synchronization",
              url: "https://docs.salla.dev/",
              note: "يستخدم n8n أوBackend Workers مع Salla APIs وWebhooks لمزامنة Orders وProducts وInventory بين Salla وأنظمة ERP وCRM، مع تسجيل Sync Status ومعالجة التكرار وفشل المزامنة.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Salla App Error Monitoring",
              url: "https://sentry.io/",
              note: "يربط Sentry مع Backend Application لمراقبة OAuth Failures وAPI Errors وWebhook Processing Failures وBackground Jobs، وإرسال Alerts عند حدوث أخطاء مؤثرة.",
            },
            {
              id: "ai-automation-8",
              title: "Automate Dependency Security Checks",
              url: "https://github.com/features/security",
              note: "يستخدم Dependabot وGitHub Code Security لمراجعة Dependencies الخاصة بـTheme وApp Backend، واكتشاف Vulnerabilities وتجهيز تحديثات أمنية لمراجعتها قبل الدمج.",
            },
            {
              id: "ai-automation-9",
              title: "Automate Merchant Notifications",
              url: "https://n8n.io/",
              note: "يستخدم n8n مع Salla Webhooks وEmail أوSlack أوWhatsApp Business Integrations لتشغيل إشعارات مخصصة عند حدوث أحداث معينة داخل المتجر، حسب الصلاحيات وسياسات الخدمات المتصلة.",
            },
            {
              id: "ai-automation-10",
              title: "Automate Release Documentation",
              url: "https://github.com/features/actions",
              note: "يربط GitHub Actions مع GitHub API وLLM APIs لتجميع Pull Requests والتغييرات وإعداد Release Notes وDeployment Reports، مع مراجعة المطور قبل اعتماد الإصدار.",
            },
          ],
        },

        appBuilder: {
          title: "AI Salla Theme & App Builders",
          description:
            "استخدام AI Builders لإنشاء واجهات المتاجر والقوالب وتطبيقات التجار وواجهات الإدارة، ثم تخصيص الكود وتنفيذ تكاملات Salla الرسمية واختبارها.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build Storefront UI with v0",
              url: "https://v0.app/",
              note: "يستخدم v0 لتوليد React وNext.js UI Designs مثل Home Pages وProduct Cards وCategory Pages وCart Interfaces وMerchant Dashboards، ثم ينقل الكود إلى Twilight Theme ويعيد تكييفه مع بنية Salla وبيانات المتجر.",
            },
            {
              id: "ai-builder-2",
              title: "Build React Interfaces with Lovable",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لبناء Prototypes وReact Interfaces لتطبيقات التجار، مثل Settings Pages وReports وAdmin Dashboards، ويمكن استخدام Supabase لخدمات Backend الخاصة بالتطبيق، مع تنفيذ Salla OAuth وMerchant API Integration بشكل مستقل.",
            },
            {
              id: "ai-builder-3",
              title: "Build Full Stack Prototypes with Bolt",
              url: "https://bolt.new/",
              note: "يستخدم Bolt.new لتوليد React Frontend وBackend Prototypes من وصف المشروع، وتجربة واجهات إدارة المنتجات والطلبات والتقارير، ثم يخصص المطور Backend Integration ليتعامل مع Salla APIs وOAuth بطريقة آمنة.",
            },
            {
              id: "ai-builder-4",
              title: "Build Merchant Applications with Replit Agent",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لبناء تطبيقات ويب أولية للتجار تشمل React Dashboard وBackend Services وDatabase Models، ثم يضيف المطور Salla App Credentials وOAuth Flow وWebhook Endpoints ويختبر التطبيق على Demo Store.",
            },
            {
              id: "ai-builder-5",
              title: "Generate Storefront Designs from Figma",
              url: "https://www.builder.io/",
              note: "يستخدم Builder.io Visual Copilot لتحويل Figma Designs إلى React Components، ثم يعيد تنظيم المكونات لتناسب Twilight Theme ويضبط Store Data وProduct Components وRTL وResponsive Behavior.",
            },
            {
              id: "ai-builder-6",
              title: "Generate Theme Components with AI",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor لإنشاء وتعديل Twilight React Components من خلال Prompts مرتبطة بملفات المشروع وتوثيق Salla، وتنفيذ Sections وProduct Cards وNavigation وTheme Settings مع تشغيل المشروع محليًا لمراجعة النتائج.",
            },
            {
              id: "ai-builder-7",
              title: "Build Salla App Admin Dashboards",
              url: "https://v0.app/",
              note: "يستخدم v0 أوLovable لتوليد Merchant Dashboard يتضمن Analytics وOrder Reports وIntegration Settings وConfiguration Forms، ثم يربط الواجهات بالـBackend الخاص بالتطبيق ويطبق صلاحيات الوصول.",
            },
            {
              id: "ai-builder-8",
              title: "Build Salla Integration Workflows",
              url: "https://n8n.io/",
              note: "يستخدم n8n لبناء Integration Workflows تربط Salla Webhooks وMerchant APIs مع CRM وERP وShipping Services وNotification Systems، مع وضع OAuth Token Management وSignature Verification والعمليات الحساسة داخل Backend آمن.",
            },
            {
              id: "ai-builder-9",
              title: "Generate Salla App Backend Modules",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوClaude Code لتوليد Backend Modules الخاصة بـOAuth وMerchant Connections وAPI Clients وWebhook Handlers وQueue Jobs وDatabase Operations، وفقًا لمتطلبات Salla الرسمية.",
            },
            {
              id: "ai-builder-10",
              title: "Test AI-Generated Salla Applications",
              url: "https://playwright.dev/",
              note: "يستخدم Playwright لاختبار Merchant Dashboard وStorefront UI وAuthentication Screens وApp Workflows، بالإضافة إلى Postman لاختبار API Requests وWebhook Processing قبل تسليم التطبيق.",
            },
            {
              id: "ai-builder-11",
              title: "Prepare Salla Theme for Publishing",
              url: "https://docs.salla.dev/twilight/react/local-development/publish",
              note: "يستخدم AI لمراجعة Theme Structure وComponents وLocales وTheme Settings وDocumentation، ثم يستخدم المطور Salla CLI لتنفيذ Publish وإرسال القالب لمراجعة Salla قبل إتاحته للتجار.",
            },
            {
              id: "ai-builder-12",
              title: "Prepare Salla App for Publishing",
              url: "https://docs.salla.dev/create-app",
              note: "يستخدم AI لمراجعة App Description وRequired Scopes وOAuth Flow وWebhook Configuration وTesting Documentation، ثم يتابع المطور خطوات App Testing وApp Publishing من خلال Salla Partners Portal.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Salla Development Agent",
          description:
            "استخدام Coding Agent لديه صلاحية قراءة ملفات المشروع وتعديلها وتشغيل Terminal وTests لتنفيذ مهام تطوير Twilight Themes وSalla Apps متعددة الخطوات.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Delegate Twilight Theme Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code أوCursor Agent بقراءة ملفات Twilight Theme وتحليل Components وPages وTheme Settings وDependencies، وتجهيز خريطة للملفات التي تحتاج إلى تعديل لتنفيذ متطلبات المتجر.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate Complete Theme Customization",
              url: "https://www.cursor.com/",
              note: "يطلب من Cursor Agent تنفيذ Theme Customization تشمل React Components وResponsive CSS وRTL وHomepage Sections وProduct Layouts، مع الالتزام ببنية Twilight وتشغيل القالب محليًا للتحقق من النتائج.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate Salla API Integration",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code بإنشاء API Client وBackend Services للتعامل مع Merchant APIs، وتنفيذ Requests وPagination وResponse Mapping وError Handling، مع مراجعة Scopes المطلوبة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate OAuth Implementation",
              url: "https://www.cursor.com/",
              note: "يطلب من Coding Agent تنفيذ OAuth Authorization Flow وCallback Routes وToken Exchange وRefresh Logic وMerchant Connection Storage، مع التأكد من عدم وضع Client Secret أوAccess Tokens في Frontend.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate Webhook Development",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Agent بإنشاء Webhook Endpoints لمعالجة Salla Events وكتابة Event Handlers وQueue Jobs وLogging وIdempotency، ثم اختبار الحالات المختلفة باستخدام Payload Samples.",
            },
            {
              id: "ai-agent-single-6",
              title: "Delegate Salla App Development",
              url: "https://www.cursor.com/",
              note: "يطلب من Cursor Agent تطوير Feature متكاملة داخل Salla App تشمل Merchant Dashboard وBackend Logic وDatabase Operations وSalla API Integration، مع تشغيل الاختبارات ومراجعة الملفات المتأثرة.",
            },
            {
              id: "ai-agent-single-7",
              title: "Delegate Theme & App Debugging",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code بتحليل Build Errors وBrowser Console وBackend Logs وFailed API Requests، وتحديد Root Cause وتنفيذ الإصلاحات وتشغيل Regression Tests للتحقق من عدم ظهور مشكلات جديدة.",
            },
            {
              id: "ai-agent-single-8",
              title: "Delegate Salla Integration Testing",
              url: "https://playwright.dev/",
              note: "يطلب من Coding Agent إعداد Playwright وPostman Tests لاختبار Storefront Workflows وMerchant Dashboard وOAuth وWebhook Processing وAPI Responses، وتحليل النتائج وتجهيز Test Report.",
            },
            {
              id: "ai-agent-single-9",
              title: "Delegate Release Preparation",
              url: "https://docs.salla.dev/twilight/react/local-development",
              note: "يفوض Agent بمراجعة Project Structure وDependencies وBuild Configuration وDocumentation وGit Changes، وتجهيز Release Checklist دون تنفيذ نشر أوتغيير Production Credentials إلا بعد موافقة المطور.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Salla Development Team",
          description:
            "تقسيم تطوير Salla Themes وApps بين Agents متخصصة في البحث والتحليل والتنفيذ والمراجعة، وتنسيق عملها باستخدام LangGraph أوOrchestration Framework مشابه.",
          agents: {
            researchAgent: {
              title: "Salla Research Agent",
              description:
                "مسؤول عن فهم متطلبات المشروع والبحث في توثيق Salla وTwilight وMerchant APIs وOAuth وWebhooks قبل بدء التنفيذ.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research Salla Project Requirements",
                  url: "https://www.perplexity.ai/",
                  note: "يحلل متطلبات العميل ويحدد هل المشروع يحتاج إلى Theme أوApp أوExternal Integration، ويجمع المعلومات المتعلقة بخصائص المتجر والوظائف المطلوبة والقيود التقنية.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Twilight Theme Capabilities",
                  url: "https://docs.salla.dev/twilight/react",
                  note: "يبحث في Twilight Documentation عن Components وTheme Settings وStore Data وCLI Commands، ويحدد الإمكانيات المتاحة لتنفيذ التخصيصات المطلوبة.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Merchant APIs & Webhooks",
                  url: "https://docs.salla.dev/",
                  note: "يجمع API Endpoints وOAuth Scopes وWebhook Events وPayload Schemas المطلوبة، ويجهز References موثقة لفريق التنفيذ بدلًا من الاعتماد على تخمين أسماء Endpoints أوParameters.",
                },
              ],
            },

            analysisAgent: {
              title: "Salla Analysis Agent",
              description:
                "مسؤول عن تحليل ملفات المشروع والمتطلبات والتصميمات وتحديد Architecture وDependencies ومخاطر التكامل.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Salla Theme Structure",
                  url: "https://www.cursor.com/",
                  note: "يفحص Twilight Theme Files وReact Components وHooks وSettings وLocales، ويحدد الملفات والمكونات التي ستتأثر بالتعديلات المطلوبة.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze App Architecture",
                  url: "https://chatgpt.com/",
                  note: "يحلل Salla App Requirements ويحدد Backend Modules وDatabase Models وMerchant Connections وOAuth Flow وWebhook Processing وExternal Integrations.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze API Contracts & Permissions",
                  url: "https://docs.salla.dev/",
                  note: "يراجع API Schemas وRequired Scopes وAuthentication Requirements وRate Limits وError Responses، ويتأكد من أن التطبيق يطلب أقل صلاحيات لازمة لتنفيذ وظائفه.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Analyze Security & Performance Risks",
                  url: "https://owasp.org/www-project-api-security/",
                  note: "يحلل مخاطر OAuth وToken Storage وWebhook Processing وMerchant Data Access، بالإضافة إلى Storefront Performance وAPI Latency، ويجهز قائمة بالمخاطر والأولويات.",
                },
              ],
            },

            executionAgent: {
              title: "Salla Execution Agent",
              description:
                "مسؤول عن تنفيذ Twilight Theme Customization وSalla App Features وAPI Integrations وAutomated Tests بناءً على نتائج البحث والتحليل.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Build Twilight Theme Components",
                  url: "https://www.cursor.com/",
                  note: "ينفذ React Components وStorefront Sections وProduct Layouts وResponsive Styles وفقًا لتصميمات المشروع وبنية Twilight المعتمدة.",
                },
                {
                  id: "multi-execution-2",
                  title: "Implement Salla App Backend",
                  url: "https://www.anthropic.com/claude-code",
                  note: "ينفذ Backend Services وDatabase Models وBusiness Logic وMerchant Connection Management، ويربط الوظائف المطلوبة بـSalla Merchant APIs.",
                },
                {
                  id: "multi-execution-3",
                  title: "Implement OAuth & Webhooks",
                  url: "https://docs.salla.dev/421118m0",
                  note: "ينفذ OAuth Flow وToken Management وWebhook Endpoints وEvent Processing وIdempotency، مع حفظ Credentials بصورة آمنة واختبار جميع حالات التكامل.",
                },
                {
                  id: "multi-execution-4",
                  title: "Build External Service Integrations",
                  url: "https://n8n.io/",
                  note: "ينفذ التكامل مع CRM وERP وShipping Providers وNotification Services باستخدام Backend APIs أوn8n Workflows، ويجهز آليات Data Mapping وRetries وSync Monitoring.",
                },
                {
                  id: "multi-execution-5",
                  title: "Implement Automated Tests",
                  url: "https://playwright.dev/",
                  note: "ينشئ Playwright Tests للواجهات وPostman أوNewman Tests للتكاملات، ويختبر Theme Behavior وAPI Responses وOAuth وWebhook Events قبل تسليم التنفيذ.",
                },
              ],
            },

            supervisorAgent: {
              title: "Salla Development Supervisor Agent",
              description:
                "مسؤول عن تنسيق Agents ومراجعة توافق التنفيذ مع Salla Documentation ومتطلبات المشروع ومعايير الأمان والجودة قبل اعتماد التعديلات.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Salla Multi-Agent Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنسيق Research وAnalysis وExecution Agents، وتمرير المتطلبات والنتائج بين المراحل ومتابعة Dependencies وحالة كل مهمة.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Review Twilight Theme Implementation",
                  url: "https://docs.salla.dev/twilight/react",
                  note: "يراجع React Components وTheme Settings وStore Data وRTL وResponsive Behavior، ويتأكد من توافق التنفيذ مع Twilight Documentation وعدم الاعتماد على APIs أوProperties غير موثقة.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review Salla API & OAuth Security",
                  url: "https://owasp.org/www-project-api-security/",
                  note: "يراجع OAuth Flow وScopes وToken Storage وAPI Permissions وWebhook Validation، ويتأكد من حماية Merchant Credentials وعدم إتاحة بيانات متجر لتطبيق أوتاجر غير مصرح له.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Validate Webhook Processing",
                  url: "https://docs.salla.dev/2316085m0",
                  note: "يراجع Webhook Event Handling وSignature Verification وIdempotency وRetry Logic وQueue Processing، ويتأكد من أن معالجة الأحداث لا تؤدي إلى تنفيذ عمليات مكررة أوفقد البيانات.",
                },
                {
                  id: "multi-supervisor-5",
                  title: "Review Integration & Test Results",
                  url: "https://www.postman.com/",
                  note: "يراجع Postman Collections وPlaywright Reports وBackend Logs وAPI Responses، ويتحقق من نجاح السيناريوهات الأساسية وتوثيق حالات الفشل والمشكلات المتبقية.",
                },
                {
                  id: "multi-supervisor-6",
                  title: "Approve Salla Release Readiness",
                  url: "https://docs.salla.dev/create-app",
                  note: "يجمع نتائج الاختبارات ومراجعات الأمان والأداء والتوثيق، ويجهز Release Checklist للقالب أوالتطبيق، ثم يرفع توصية للمطور المسؤول لاتخاذ قرار النشر النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Salla Developer
     * ----------------------------------------------------- */

    skills: [
      "Salla Platform Development",
      "Salla Store Development",
      "Salla Theme Development",
      "Salla Customization",
      "Salla Store Architecture",
      "E-Commerce Development",
      "E-Commerce Business Logic",
      "Salla Dashboard",
      "Salla Theme Structure",
      "Salla Theme Components",
      "Salla Theme Settings",
      "Salla Theme Configuration",
      "Salla Theme CLI",
      "Salla CLI",
      "Salla Developer Documentation",
      "Salla APIs",
      "Salla REST API",
      "API Integration",
      "API Authentication",
      "OAuth 2.0",
      "API Requests & Responses",
      "Webhooks",
      "Webhook Integration",
      "Event Handling",
      "Salla Apps Development",
      "Salla App Marketplace",
      "Custom App Development",
      "App Permissions & Scopes",
      "Storefront Customization",
      "Product Page Customization",
      "Product Listing Development",
      "Category Page Customization",
      "Shopping Cart Customization",
      "Checkout Customization",
      "Order Management Integration",
      "Customer Account Integration",
      "Payment Gateway Integration",
      "Shipping Provider Integration",
      "Third-Party Services Integration",
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "Responsive Web Design",
      "Mobile-First Development",
      "DOM Manipulation",
      "Asynchronous JavaScript",
      "Fetch API",
      "JSON",
      "AJAX",
      "Frontend Development",
      "UI Customization",
      "User Experience Optimization",
      "Tailwind CSS",
      "Bootstrap",
      "Twig Templating",
      "Template Customization",
      "Reusable Components",
      "Dynamic Content Rendering",
      "Git & GitHub",
      "Version Control",
      "Browser DevTools",
      "Chrome DevTools",
      "Debugging",
      "Performance Optimization",
      "Website Speed Optimization",
      "SEO Fundamentals",
      "Technical SEO",
      "Accessibility Fundamentals",
      "Cross-Browser Testing",
      "Responsive Testing",
      "API Testing",
      "Postman",
      "Security Fundamentals",
      "Data Validation",
      "Error Handling",
      "Deployment & Publishing",
      "Development Environment Setup",
      "Problem Solving",
      "Analytical Thinking",
      "Technical Documentation",
      "Client Requirements Analysis",
      "E-Commerce Troubleshooting",
      "Continuous Learning",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Salla Developer
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التكنولوجيا والهندسة / تطوير منصات التجارة الإلكترونية",

      level: "الدور الوظيفي",

      title: "Salla Developer",

      arabicTitle: "مطوّر منصة سلة",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية وأدلة حل المشكلات وأمثلة المهام اليومية لفهم تطوير متاجر سلة وتخصيص القوالب والتطبيقات وربط المنصة بالخدمات والأنظمة الخارجية.",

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
        "يتولى مطوّر منصة سلة بناء وتخصيص المتاجر الإلكترونية باستخدام إمكانيات منصة سلة وأدواتها التقنية. يعمل على تطوير واجهات المتاجر وتخصيص القوالب والمكونات وتحسين تجربة المستخدم، بالإضافة إلى تطوير التطبيقات والتكامل مع واجهات API والـ Webhooks وربط المتجر بخدمات الدفع والشحن والأنظمة الخارجية. كما يتعامل مع المشكلات التقنية ويحسّن أداء المتجر واستقراره بما يتوافق مع احتياجات النشاط التجاري.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "فهم بنية منصة سلة وإمكانياتها التقنية",

        "إنشاء وتخصيص متاجر سلة وفق متطلبات النشاط التجاري",

        "تطوير وتخصيص Salla Themes",

        "التعامل مع بنية القوالب والمكونات وإعداداتها",

        "تطوير واجهات المتاجر باستخدام HTML وCSS وJavaScript",

        "بناء واجهات متجاوبة ومتوافقة مع الأجهزة المختلفة",

        "تخصيص صفحات المنتجات والتصنيفات والسلة",

        "تحسين تجربة المستخدم ورحلة الشراء داخل المتجر",

        "استخدام Salla CLI في بيئة التطوير",

        "التعامل مع Salla APIs وربط الخدمات الخارجية",

        "تطوير التكاملات باستخدام Webhooks",

        "تطوير تطبيقات مخصصة لمنصة سلة",

        "فهم OAuth والصلاحيات المطلوبة للتطبيقات",

        "ربط بوابات الدفع وخدمات الشحن والأنظمة الخارجية",

        "اختبار التكاملات ومعالجة أخطاء API",

        "تحسين سرعة المتجر وأدائه",

        "مراعاة أساسيات SEO وTechnical SEO",

        "اختبار المتجر على المتصفحات والأجهزة المختلفة",

        "استخدام Git وGitHub لإدارة إصدارات المشروع",

        "نشر التعديلات ومتابعة المشكلات بعد الإطلاق",

        "تحليل احتياجات أصحاب المتاجر وتحويلها إلى حلول تقنية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية وأدلة لحل المشكلات وأمثلة للمهام اليومية حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل ويمكن تطويرها وإضافة مصادر وأدوات ومشروعات جديدة إليها.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على التوثيق الرسمي لمنصة سلة والمصادر التعليمية وقنوات الخبراء والمجتمعات المتخصصة في تطوير المتاجر والقوالب والتطبيقات والتكاملات البرمجية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Salla Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطوّر منصة سلة حسب مستوى الخبرة، بداية من تخصيص المتاجر والقوالب وتنفيذ التعديلات البرمجية وصولًا إلى تطوير التطبيقات والتكاملات وإدارة الحلول التقنية وتحسين أداء المتاجر.",

      junior: "Junior Salla Developer",

      senior: "Senior Salla Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية الخاصة بمنصة سلة وأدوات التطوير والمشروعات التطبيقية والتكاملات البرمجية ومشكلات المتاجر وحلولها وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Technology & Engineering / E-Commerce Platform Development",

      level: "ROLE PROFILE",

      title: "Salla Developer",

      arabicTitle: "Salla Platform Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and daily responsibilities for developing Salla stores, customizing themes and apps, and integrating the platform with external services.",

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
        "A Salla Developer builds and customizes e-commerce stores using the technical capabilities and development tools provided by the Salla platform. The role includes developing storefront interfaces, customizing themes and components, improving user experience, building applications, integrating APIs and Webhooks, and connecting stores with payment, shipping, and external services. Salla Developers also troubleshoot technical issues and optimize store performance and stability according to business requirements.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Understanding Salla platform architecture and capabilities",

        "Building and customizing Salla stores",

        "Salla Theme Development and Customization",

        "Working with theme structures, components, and settings",

        "Storefront development using HTML, CSS, and JavaScript",

        "Responsive and mobile-first development",

        "Customizing product, category, and cart pages",

        "Improving storefront user experience and checkout journeys",

        "Using Salla CLI in development workflows",

        "Working with Salla APIs and external integrations",

        "Building integrations using Webhooks",

        "Developing custom applications for Salla",

        "Understanding OAuth and application permissions",

        "Integrating payment gateways and shipping providers",

        "Testing API integrations and troubleshooting errors",

        "Store performance and speed optimization",

        "SEO and Technical SEO fundamentals",

        "Cross-browser and responsive testing",

        "Using Git and GitHub for version control",

        "Publishing updates and monitoring post-launch issues",

        "Analyzing store requirements and translating them into technical solutions",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file that can be extended with additional resources, tools, and projects.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official Salla documentation, educational resources, expert channels, and professional communities covering store development, theme customization, app development, and software integrations.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Salla Developer",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from customizing stores and themes to developing applications, building integrations, managing technical solutions, and optimizing e-commerce performance.",

      junior: "Junior Salla Developer",

      senior: "Senior Salla Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines Salla platform knowledge, development tools, practical projects, software integrations, troubleshooting guides, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Salla Developer داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Salla Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-salla-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Salla Developer] Failed to register profile.");

    return;
  }

  console.info("[Salla Developer] Profile registered successfully.");
})();
