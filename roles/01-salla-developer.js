(() => {
  "use strict";

  /* =========================================================
   * 1. QA Engineer DATA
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

    tools: [
      {
        id: "tool-salla-1",
        title: "Salla Partners Portal",
        url: "https://portal.salla.partners",
        note: "المنصة الأساسية لإدارة حساب المطور، إنشاء التطبيقات، الحصول على Client ID وSecret، وإدارة المتاجر التجريبية [citation:5].",
      },
      {
        id: "tool-salla-2",
        title: "Salla CLI",
        note: "أداة سطر الأوامر لإنشاء وإدارة الثيمات (خصوصاً ثيمات Twilight القديمة) ومعاينتها محلياً عبر أمر salla theme preview [citation:6].",
      },
      {
        id: "tool-salla-3",
        title: "Salla Next SDK",
        note: "حزمة التطوير الرسمية لبناء ثيمات Next.js؛ تُوفر Hooks ومكونات للتعامل مع بيانات المتجر والتوجيه (Routing) [citation:1].",
      },
      {
        id: "tool-salla-4",
        title: "React Developer Tools",
        url: "https://react.dev/learn/react-developer-tools",
        note: "أداة لا غنى عنها لفحص شجرة مكونات (Component Tree) ثيمات React المبنية على Next.js وتحليل الـ Props والـ State.",
      },
      {
        id: "tool-salla-5",
        title: "Twilight SDK (Legacy)",
        note: "مكتبة JavaScript الخاصة بالثيمات التقليدية (Twig)؛ لا تزال مستخدمة في بعض الأكواد المخصصة للتعامل مع أحداث مثل page::view [citation:15].",
      },
      {
        id: "tool-salla-6",
        title: "Postman / Insomnia",
        note: "أدوات أساسية لاختبار Salla REST APIs (مثل /products أو /orders) باستخدام رأس Authorization: Bearer [citation:3].",
      },
      {
        id: "tool-salla-7",
        title: "Salla Demo Store",
        note: "متجر تجريبي (Test Store) يُنشأ من بوابة الشركاء لاختبار التطبيقات والثيمات دون التأثير على بيانات إنتاج حقيقية [citation:5].",
      },
      {
        id: "tool-salla-8",
        title: "Ngrok / LocalTunnel",
        note: "أداة نفق (Tunneling) ضرورية لتوجيه Webhooks من خوادم سلة إلى بيئة التطوير المحلية (localhost) أثناء الاختبار [citation:5].",
      },
      {
        id: "tool-salla-9",
        title: "Next.js",
        url: "https://nextjs.org/",
        note: "إطار العمل المعتمد لثيمات سلة الجديدة؛ يُستخدم للاستفادة من Server-Side Rendering (SSR) لتحسين أداء المتجر وSEO [citation:1].",
      },
      {
        id: "tool-salla-10",
        title: "GitHub",
        note: "المنصة التي تعتمد عليها سلة لمزامنة أكواد الثيمات (Themes) بين بوابة الشركاء وبيئة التطوير المحلية [citation:6].",
      },
    ],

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
