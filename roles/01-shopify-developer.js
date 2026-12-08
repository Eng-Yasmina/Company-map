(() => {
  "use strict";

  /* =========================================================
   * 1. Shopify Developer DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "source-yt-1",
          title: "Shopify",
          url: "https://www.youtube.com/@shopify",
          note: "المصدر الرسمي لتعلم Shopify وإدارة المتاجر الإلكترونية والتعرف على المميزات والتحديثات الجديدة.",
        },
        {
          id: "source-yt-2",
          title: "Shopify Developers",
          url: "https://www.youtube.com/@ShopifyDevs",
          note: "شروحات تقنية للمطورين حول Shopify APIs وLiquid وTheme Development وApp Development.",
        },
        {
          id: "source-yt-3",
          title: "Coding with Jan",
          url: "https://www.youtube.com/@CodingWithJan",
          note: "شروحات عملية لتطوير تطبيقات Shopify باستخدام APIs وNode.js وReact.",
        },
        {
          id: "source-yt-4",
          title: "Learn with Shopify",
          url: "https://www.youtube.com/@LearnWithShopify",
          note: "محتوى تعليمي حول إنشاء المتاجر الإلكترونية وإدارتها وتطوير تجربة التجارة الإلكترونية.",
        },
        {
          id: "source-yt-5",
          title: "Web Dev Simplified",
          url: "https://www.youtube.com/@WebDevSimplified",
          note: "شرح JavaScript وReact وواجهات الويب ومفاهيم تطوير الواجهات المفيدة لمطوري Shopify.",
        },
        {
          id: "source-yt-6",
          title: "Traversy Media",
          url: "https://www.youtube.com/@TraversyMedia",
          note: "دروس عملية في HTML وCSS وJavaScript وReact وNode.js وتطوير تطبيقات الويب.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Shopify",
          url: "https://www.facebook.com/shopify/",
          note: "متابعة أخبار Shopify والمنتجات والتحديثات المتعلقة بالتجارة الإلكترونية.",
        },
        {
          id: "source-fb-2",
          title: "Shopify Partners",
          url: "https://www.facebook.com/shopify/",
          note: "متابعة أخبار منظومة Shopify وفرص العمل والشراكات الخاصة بالمطورين.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Shopify",
          url: "https://www.instagram.com/shopify/",
          note: "متابعة أخبار المنصة وأفكار التجارة الإلكترونية وقصص نجاح المتاجر.",
        },
        {
          id: "source-ig-2",
          title: "Shopify Developers",
          url: "https://www.instagram.com/shopify/",
          note: "متابعة المحتوى المتعلق بتطوير المتاجر والتطبيقات والتقنيات الجديدة.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "Shopify",
          url: "https://www.tiktok.com/@shopify",
          note: "محتوى قصير حول التجارة الإلكترونية وأدوات Shopify وتجارب أصحاب المتاجر.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Shopify Community",
          url: "https://community.shopify.com/",
          note: "المجتمع الرسمي لمناقشة مشكلات Shopify والمتاجر والتطبيقات والتطوير التقني.",
        },
        {
          id: "source-community-2",
          title: "Shopify Partners",
          url: "https://www.shopify.com/partners",
          note: "منظومة الشركاء والمطورين والعمل مع العملاء وبناء تطبيقات ومتاجر Shopify.",
        },
        {
          id: "source-community-3",
          title: "Shopify Dev Discord",
          url: "https://discord.gg/shopifydevs",
          note: "مجتمع للمطورين لتبادل الخبرات ومناقشة مشروعات Shopify والتحديات التقنية.",
        },
        {
          id: "source-community-4",
          title: "Reddit Shopify",
          url: "https://www.reddit.com/r/shopify/",
          note: "مناقشات وتجارب عملية حول تطوير المتاجر والتطبيقات والمشكلات التقنية.",
        },
        {
          id: "source-community-5",
          title: "Reddit Shopify Developers",
          url: "https://www.reddit.com/r/shopifydev/",
          note: "مجتمع متخصص في Shopify Development وLiquid وAPIs وتطوير التطبيقات.",
        },
        {
          id: "source-community-6",
          title: "Stack Overflow Shopify",
          url: "https://stackoverflow.com/questions/tagged/shopify",
          note: "حل المشكلات البرمجية المتعلقة بـ Shopify وLiquid وGraphQL وAPIs.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمفاهيم والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Shopify Fundamentals",
        url: "https://help.shopify.com/",
        note: "فهم منصة Shopify وطريقة عمل المتاجر والمنتجات والطلبات والعملاء وإعدادات التجارة الإلكترونية.",
      },

      {
        id: "knowledge-2",
        title: "Shopify Theme Development",
        url: "https://shopify.dev/docs/storefronts/themes",
        note: "فهم بنية Shopify Themes وكيفية إنشاء وتخصيص وتطوير قوالب المتاجر الإلكترونية.",
      },

      {
        id: "knowledge-3",
        title: "Liquid Template Language",
        url: "https://shopify.dev/docs/api/liquid",
        note: "تعلم Liquid واستخدام Objects وTags وFilters وControl Flow لبناء صفحات Shopify الديناميكية.",
      },

      {
        id: "knowledge-4",
        title: "Shopify CLI",
        url: "https://shopify.dev/docs/api/shopify-cli",
        note: "استخدام Shopify CLI لإنشاء المشروعات وتشغيل بيئات التطوير واختبار القوالب والتطبيقات.",
      },

      {
        id: "knowledge-5",
        title: "Shopify Theme Architecture",
        url: "https://shopify.dev/docs/storefronts/themes/architecture",
        note: "فهم Sections وBlocks وTemplates وSnippets وAssets وConfig داخل بنية القالب.",
      },

      {
        id: "knowledge-6",
        title: "JSON Templates",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/templates/json-templates",
        note: "إنشاء وإدارة JSON Templates لتنظيم أقسام صفحات المتجر وتخصيصها من Theme Editor.",
      },

      {
        id: "knowledge-7",
        title: "Shopify Sections & Blocks",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/sections",
        note: "بناء أقسام مرنة وBlocks قابلة للتخصيص والتحكم من لوحة إدارة القالب.",
      },

      {
        id: "knowledge-8",
        title: "Shopify Metafields",
        url: "https://shopify.dev/docs/apps/build/metafields",
        note: "استخدام Metafields لتخزين وعرض بيانات إضافية للمنتجات والعملاء والطلبات والمتاجر.",
      },

      {
        id: "knowledge-9",
        title: "Shopify Metaobjects",
        url: "https://shopify.dev/docs/apps/build/metaobjects",
        note: "إنشاء هياكل بيانات مخصصة لإدارة المحتوى والعناصر المتكررة داخل المتجر.",
      },

      {
        id: "knowledge-10",
        title: "Shopify Storefront API",
        url: "https://shopify.dev/docs/api/storefront",
        note: "التعامل مع Storefront API لعرض المنتجات والمجموعات والسلة وبيانات المتجر في واجهات مخصصة.",
      },

      {
        id: "knowledge-11",
        title: "Shopify Admin API",
        url: "https://shopify.dev/docs/api/admin-graphql",
        note: "فهم Admin GraphQL API لإدارة المنتجات والطلبات والعملاء والمخزون والموارد المختلفة.",
      },

      {
        id: "knowledge-12",
        title: "GraphQL Fundamentals",
        url: "https://graphql.org/learn/",
        note: "تعلم Queries وMutations وSchemas وTypes وFragments للتعامل مع Shopify GraphQL APIs.",
      },

      {
        id: "knowledge-13",
        title: "REST API Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
        note: "فهم HTTP Methods وStatus Codes وHeaders وRequests وResponses والتعامل مع REST APIs.",
      },

      {
        id: "knowledge-14",
        title: "Shopify App Development",
        url: "https://shopify.dev/docs/apps",
        note: "فهم كيفية إنشاء تطبيقات Shopify وتوسيع وظائف المتاجر وربطها بالخدمات الخارجية.",
      },

      {
        id: "knowledge-15",
        title: "Shopify Embedded Apps",
        url: "https://shopify.dev/docs/apps/build/app-home",
        note: "تطوير التطبيقات المدمجة داخل Shopify Admin باستخدام التقنيات والأدوات الرسمية.",
      },

      {
        id: "knowledge-16",
        title: "Shopify App Bridge",
        url: "https://shopify.dev/docs/api/app-bridge",
        note: "ربط التطبيقات بواجهة Shopify Admin وتوفير تجربة متكاملة داخل لوحة التحكم.",
      },

      {
        id: "knowledge-17",
        title: "Polaris Design System",
        url: "https://polaris.shopify.com/",
        note: "استخدام مكونات وتصميمات Polaris لبناء واجهات تطبيقات متوافقة مع تجربة Shopify.",
      },

      {
        id: "knowledge-18",
        title: "Shopify Checkout Customization",
        url: "https://shopify.dev/docs/apps/build/checkout",
        note: "فهم إمكانيات تخصيص Checkout باستخدام Checkout Extensibility وفق صلاحيات وخطة المتجر.",
      },

      {
        id: "knowledge-19",
        title: "Shopify Functions",
        url: "https://shopify.dev/docs/api/functions",
        note: "توسيع منطق التجارة الإلكترونية باستخدام Shopify Functions في حالات مثل الخصومات والشحن والتحقق من الطلبات.",
      },

      {
        id: "knowledge-20",
        title: "Shopify Webhooks",
        url: "https://shopify.dev/docs/apps/build/webhooks",
        note: "استقبال الأحداث والتغييرات التي تحدث داخل المتجر وربطها بالأنظمة الخارجية.",
      },

      {
        id: "knowledge-21",
        title: "Shopify Hydrogen",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
        note: "تطوير واجهات تجارة إلكترونية مخصصة باستخدام React وHydrogen وShopify Storefront API.",
      },

      {
        id: "knowledge-22",
        title: "Shopify Oxygen",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen/deployments",
        note: "فهم استضافة ونشر متاجر Hydrogen باستخدام منصة Oxygen.",
      },

      {
        id: "knowledge-23",
        title: "Headless Commerce",
        url: "https://shopify.dev/docs/storefronts/headless",
        note: "فهم فصل واجهة المتجر عن Backend واستخدام APIs لبناء تجارب تجارة إلكترونية مخصصة.",
      },

      {
        id: "knowledge-24",
        title: "JavaScript for Shopify Development",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "إتقان JavaScript للتعامل مع التفاعلات والواجهات والبيانات والطلبات البرمجية داخل المتجر.",
      },

      {
        id: "knowledge-25",
        title: "React Fundamentals",
        url: "https://react.dev/learn",
        note: "تعلم Components وProps وState وHooks لبناء واجهات تطبيقات Shopify.",
      },

      {
        id: "knowledge-26",
        title: "HTML & CSS",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        note: "فهم هيكلة صفحات الويب وتنسيقها وإنشاء تصميمات متجاوبة للمتاجر الإلكترونية.",
      },

      {
        id: "knowledge-27",
        title: "Responsive Web Design",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
        note: "تطوير واجهات متاجر تعمل بكفاءة على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر.",
      },

      {
        id: "knowledge-28",
        title: "Shopify Storefront Performance",
        url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance",
        note: "تحسين أداء القوالب وتقليل JavaScript وCSS غير الضروري وتحسين تحميل الصور والموارد.",
      },

      {
        id: "knowledge-29",
        title: "Shopify SEO",
        url: "https://help.shopify.com/en/manual/promoting-marketing/seo",
        note: "فهم إعدادات SEO للمنتجات والتصنيفات والصفحات والروابط والبيانات المنظمة داخل Shopify.",
      },

      {
        id: "knowledge-30",
        title: "Shopify Internationalization",
        url: "https://shopify.dev/docs/storefronts/themes/markets",
        note: "إدارة الأسواق واللغات والعملات وتجارب التسوق المختلفة للدول المستهدفة.",
      },

      {
        id: "knowledge-31",
        title: "Shopify Markets",
        url: "https://help.shopify.com/en/manual/international",
        note: "فهم إعداد الأسواق الدولية والعملات المحلية واللغات والتسعير حسب الدولة.",
      },

      {
        id: "knowledge-32",
        title: "Shopify Inventory Management",
        url: "https://help.shopify.com/en/manual/products/inventory",
        note: "فهم إدارة المخزون والمواقع والكميات وتتبع توفر المنتجات.",
      },

      {
        id: "knowledge-33",
        title: "Shopify Product Variants",
        url: "https://help.shopify.com/en/manual/products/variants",
        note: "إدارة خيارات المنتجات مثل المقاسات والألوان والأنواع وربطها بالمخزون والأسعار.",
      },

      {
        id: "knowledge-34",
        title: "Shopify Payments & Payment Integrations",
        url: "https://help.shopify.com/en/manual/payments",
        note: "فهم بوابات الدفع وإعدادات الدفع والتكامل مع مزودي خدمات الدفع حسب الدولة.",
      },

      {
        id: "knowledge-35",
        title: "Shopify Shipping & Fulfillment",
        url: "https://help.shopify.com/en/manual/shipping",
        note: "فهم إعدادات الشحن ومناطق التوصيل وأسعار الشحن وتنفيذ الطلبات.",
      },

      {
        id: "knowledge-36",
        title: "Shopify App Extensions",
        url: "https://shopify.dev/docs/apps/build/extensions",
        note: "توسيع وظائف Shopify باستخدام App Extensions وإضافة مميزات إلى نقاط التكامل المختلفة.",
      },

      {
        id: "knowledge-37",
        title: "Shopify Theme App Extensions",
        url: "https://shopify.dev/docs/apps/build/online-store/theme-app-extensions",
        note: "إنشاء App Blocks وApp Embeds لإضافة وظائف التطبيقات إلى واجهة المتجر دون تعديل ملفات القالب مباشرة.",
      },

      {
        id: "knowledge-38",
        title: "Shopify Security",
        url: "https://shopify.dev/docs/apps/build/security",
        note: "فهم حماية التطبيقات وإدارة الصلاحيات والتحقق من الطلبات وحماية بيانات المتاجر والعملاء.",
      },

      {
        id: "knowledge-39",
        title: "OAuth Authentication",
        url: "https://shopify.dev/docs/apps/build/authentication-authorization",
        note: "فهم المصادقة والتفويض وإدارة صلاحيات التطبيقات والوصول إلى بيانات المتاجر.",
      },

      {
        id: "knowledge-40",
        title: "Shopify App Distribution",
        url: "https://shopify.dev/docs/apps/launch/distribution",
        note: "فهم طرق توزيع تطبيقات Shopify ونشرها وإتاحتها للمتاجر المستهدفة.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Shopify Admin",
        url: "https://admin.shopify.com/",
        note: "لوحة التحكم الأساسية لإدارة المتاجر والمنتجات والطلبات والعملاء والمخزون والإعدادات.",
      },

      {
        id: "tool-2",
        title: "Shopify Partners Dashboard",
        url: "https://www.shopify.com/partners",
        note: "إدارة التطبيقات والمتاجر التجريبية ومشروعات العملاء وأعمال تطوير Shopify.",
      },

      {
        id: "tool-3",
        title: "Shopify Dev Dashboard",
        url: "https://dev.shopify.com/dashboard",
        note: "إدارة تطبيقات Shopify وإعداداتها وعمليات التطوير والنشر.",
      },

      {
        id: "tool-4",
        title: "Shopify CLI",
        url: "https://shopify.dev/docs/api/shopify-cli",
        note: "أداة سطر الأوامر لإنشاء وتشغيل واختبار مشروعات Shopify Themes وApps.",
      },

      {
        id: "tool-5",
        title: "Shopify Theme Check",
        url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
        note: "فحص ملفات القوالب واكتشاف أخطاء Liquid والمشكلات البرمجية وممارسات التطوير غير الموصى بها.",
      },

      {
        id: "tool-6",
        title: "Shopify Liquid Documentation",
        url: "https://shopify.dev/docs/api/liquid",
        note: "المرجع الرسمي للغة Liquid المستخدمة في تطوير وتخصيص Shopify Themes.",
      },

      {
        id: "tool-7",
        title: "Shopify API Explorer",
        url: "https://shopify.dev/docs/api",
        note: "استكشاف توثيق APIs وتجربة وفهم إمكانيات التكامل البرمجي مع Shopify.",
      },

      {
        id: "tool-8",
        title: "Shopify GraphiQL App",
        url: "https://shopify.dev/docs/apps/build/graphql/basics",
        note: "استكشاف GraphQL Queries وMutations واختبار عمليات التكامل مع Shopify APIs باستخدام الأدوات المدعومة.",
      },

      {
        id: "tool-9",
        title: "Shopify Polaris",
        url: "https://polaris.shopify.com/",
        note: "مكتبة التصميم والمكونات المستخدمة لبناء واجهات تطبيقات Shopify.",
      },

      {
        id: "tool-10",
        title: "Shopify Theme Store",
        url: "https://themes.shopify.com/",
        note: "استكشاف قوالب Shopify الرسمية والتعرف على إمكانيات التصميم والتخصيص.",
      },

      {
        id: "tool-11",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "محرر الأكواد المستخدم في تطوير ملفات Liquid وHTML وCSS وJavaScript ومشروعات Shopify.",
      },

      {
        id: "tool-12",
        title: "GitHub",
        url: "https://github.com/",
        note: "إدارة الأكواد والإصدارات والتعاون مع المطورين ومتابعة التعديلات البرمجية.",
      },

      {
        id: "tool-13",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات ملفات القوالب والتطبيقات ومتابعة التغييرات والرجوع إلى الإصدارات السابقة.",
      },

      {
        id: "tool-14",
        title: "Node.js",
        url: "https://nodejs.org/",
        note: "بيئة تشغيل JavaScript المستخدمة في تطوير تطبيقات Shopify وأدوات التطوير الخلفية.",
      },

      {
        id: "tool-15",
        title: "React",
        url: "https://react.dev/",
        note: "مكتبة JavaScript لبناء واجهات تطبيقات Shopify والتطبيقات المخصصة.",
      },

      {
        id: "tool-16",
        title: "Remix",
        url: "https://remix.run/",
        note: "إطار عمل لتطوير تطبيقات الويب باستخدام React، ويمكن استخدامه ضمن مشروعات Shopify المدعومة.",
      },

      {
        id: "tool-17",
        title: "Hydrogen",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
        note: "إطار Shopify الرسمي لبناء واجهات Headless Commerce باستخدام React.",
      },

      {
        id: "tool-18",
        title: "Oxygen",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen/deployments",
        note: "منصة Shopify لاستضافة ونشر واجهات المتاجر المبنية باستخدام Hydrogen.",
      },

      {
        id: "tool-19",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار طلبات APIs ومراجعة Responses وإدارة عمليات التكامل مع الخدمات الخارجية.",
      },

      {
        id: "tool-20",
        title: "Insomnia",
        url: "https://insomnia.rest/",
        note: "أداة لاختبار REST وGraphQL APIs ومراجعة طلبات وبيانات التكامل.",
      },

      {
        id: "tool-21",
        title: "Chrome DevTools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص عناصر المتجر وCSS وJavaScript وNetwork Requests ومشكلات الأداء.",
      },

      {
        id: "tool-22",
        title: "Google PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة صفحات المتجر ومؤشرات Core Web Vitals وتحديد فرص تحسين الأداء.",
      },

      {
        id: "tool-23",
        title: "Google Lighthouse",
        url: "https://developer.chrome.com/docs/lighthouse/",
        note: "تدقيق أداء صفحات المتجر وإمكانية الوصول وأفضل الممارسات وSEO.",
      },

      {
        id: "tool-24",
        title: "GTmetrix",
        url: "https://gtmetrix.com/",
        note: "تحليل سرعة تحميل صفحات Shopify وتحديد الملفات والعناصر التي تؤثر على الأداء.",
      },

      {
        id: "tool-25",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "تصميم واجهات المتاجر وصفحات المنتجات وتجهيز النماذج الأولية قبل تنفيذها برمجيًا.",
      },

      {
        id: "tool-26",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "إعداد بعض العناصر البصرية والصور والمواد المستخدمة في تصميم المتاجر الإلكترونية.",
      },

      {
        id: "tool-27",
        title: "Shopify App Store",
        url: "https://apps.shopify.com/",
        note: "استكشاف تطبيقات Shopify والتكاملات المتاحة ومقارنة الوظائف التي يمكن إضافتها للمتاجر.",
      },

      {
        id: "tool-28",
        title: "Shopify Theme Store",
        url: "https://themes.shopify.com/",
        note: "استكشاف القوالب التجارية ومراجعة إمكانيات التخصيص وبنية التصميم.",
      },

      {
        id: "tool-29",
        title: "Google Search Console",
        url: "https://search.google.com/search-console/",
        note: "متابعة ظهور متجر Shopify في نتائج البحث ومراجعة الفهرسة والزحف ومشكلات الصفحات.",
      },

      {
        id: "tool-30",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل زيارات المتجر وسلوك المستخدمين ومصادر الزيارات وعمليات الشراء.",
      },

      {
        id: "tool-31",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع وأحداث التجارة الإلكترونية وربط أدوات التحليل والتسويق.",
      },

      {
        id: "tool-32",
        title: "Google Merchant Center",
        url: "https://merchants.google.com/",
        note: "إدارة بيانات المنتجات ومزامنتها مع خدمات Google Shopping وفق متطلبات المنصة.",
      },

      {
        id: "tool-33",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        note: "استخدام خدمات DNS والأمان والأداء في حالات التكامل المناسبة مع البنية التقنية للمتجر.",
      },

      {
        id: "tool-34",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "إنشاء بيئات تطوير واختبار معزولة لمشروعات التطبيقات والخدمات المرتبطة بـ Shopify.",
      },

      {
        id: "tool-35",
        title: "Vercel",
        url: "https://vercel.com/",
        note: "نشر واستضافة تطبيقات الويب والواجهات المخصصة ومشروعات Headless Commerce.",
      },

      {
        id: "tool-36",
        title: "Netlify",
        url: "https://www.netlify.com/",
        note: "نشر واستضافة واجهات الويب والمواقع المخصصة ومشروعات التجارة الإلكترونية.",
      },

      {
        id: "tool-37",
        title: "Sentry",
        url: "https://sentry.io/",
        note: "مراقبة أخطاء JavaScript والتطبيقات واكتشاف المشكلات البرمجية بعد النشر.",
      },

      {
        id: "tool-38",
        title: "Jest",
        url: "https://jestjs.io/",
        note: "اختبار وظائف JavaScript والتحقق من صحة منطق التطبيقات والمكونات البرمجية.",
      },

      {
        id: "tool-39",
        title: "Playwright",
        url: "https://playwright.dev/",
        note: "تنفيذ اختبارات End-to-End للتأكد من عمل صفحات المتجر وسيناريوهات الشراء والتنقل.",
      },

      {
        id: "tool-40",
        title: "Shopify Changelog",
        url: "https://shopify.dev/changelog",
        note: "متابعة تحديثات Shopify APIs وميزات المنصة والتغييرات التي قد تؤثر على مشروعات التطوير.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Build a Complete Shopify Store",
        url: "https://shopify.dev/docs/storefronts/themes",
        note: "إنشاء متجر Shopify متكامل من الصفر يشمل الصفحة الرئيسية وصفحات المنتجات والتصنيفات والسلة وصفحات المعلومات، مع تصميم متجاوب.",
      },

      {
        id: "practice-2",
        title: "Shopify Theme Customization",
        url: "https://shopify.dev/docs/storefronts/themes",
        note: "تخصيص قالب Shopify موجود وتعديل الألوان والخطوط والتخطيطات والأقسام بما يتناسب مع هوية النشاط التجاري.",
      },

      {
        id: "practice-3",
        title: "Custom Shopify Theme Development",
        url: "https://shopify.dev/docs/storefronts/themes/tools/cli",
        note: "إنشاء Theme مخصص باستخدام Liquid وHTML وCSS وJavaScript وShopify CLI وتنظيم ملفات المشروع.",
      },

      {
        id: "practice-4",
        title: "Liquid Programming Practice",
        url: "https://shopify.dev/docs/api/liquid",
        note: "إنشاء صفحات ومكونات ديناميكية باستخدام Liquid Objects وTags وFilters وLoops وConditional Statements.",
      },

      {
        id: "practice-5",
        title: "Custom Shopify Sections",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/sections",
        note: "إنشاء Sections مخصصة للصفحة الرئيسية وصفحات المنتجات مع إعدادات قابلة للتعديل من Theme Editor.",
      },

      {
        id: "practice-6",
        title: "Shopify Theme Blocks",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/blocks",
        note: "إنشاء Blocks قابلة لإعادة الاستخدام داخل Sections مع دعم إعدادات النصوص والصور والأزرار.",
      },

      {
        id: "practice-7",
        title: "Custom Product Page Development",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/templates/product",
        note: "تصميم صفحة منتج احترافية تشمل الصور والوصف والسعر والمتغيرات والتقييمات ومعلومات الشحن وأزرار الشراء.",
      },

      {
        id: "practice-8",
        title: "Product Variants Implementation",
        url: "https://shopify.dev/docs/storefronts/themes/product-merchandising/variants",
        note: "تنفيذ اختيارات المنتجات مثل اللون والمقاس مع تحديث الصور والأسعار وحالة التوفر حسب المتغير المحدد.",
      },

      {
        id: "practice-9",
        title: "Ajax Cart Development",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/templates/cart",
        note: "إنشاء سلة مشتريات تفاعلية تسمح بإضافة المنتجات وتعديل الكميات وحذف العناصر وتحديث إجمالي السعر دون إعادة تحميل الصفحة.",
      },

      {
        id: "practice-10",
        title: "Custom Shopping Cart Drawer",
        url: "https://shopify.dev/docs/storefronts/themes",
        note: "تطوير Mini Cart أو Cart Drawer يعرض المنتجات والكميات والإجمالي مع تحديث المحتوى بشكل ديناميكي.",
      },

      {
        id: "practice-11",
        title: "Shopify Search & Filtering",
        url: "https://shopify.dev/docs/storefronts/themes/navigation-search",
        note: "تنفيذ البحث داخل المتجر وفلاتر المنتجات حسب السعر واللون والمقاس والتوفر باستخدام إمكانيات Shopify Search & Discovery.",
      },

      {
        id: "practice-12",
        title: "Shopify Metafields Implementation",
        url: "https://shopify.dev/docs/apps/build/metafields",
        note: "إنشاء Metafields للمنتجات لعرض معلومات إضافية مثل المواصفات والأبعاد والخامات ومدة الضمان.",
      },

      {
        id: "practice-13",
        title: "Shopify Metaobjects Project",
        url: "https://shopify.dev/docs/apps/build/metaobjects",
        note: "إنشاء Metaobjects لإدارة بيانات قابلة لإعادة الاستخدام مثل أعضاء الفريق والأسئلة الشائعة ومعلومات الفروع.",
      },

      {
        id: "practice-14",
        title: "Shopify Storefront API Integration",
        url: "https://shopify.dev/docs/api/storefront",
        note: "بناء واجهة متجر مخصصة تتصل بـ Storefront API لعرض المنتجات والتصنيفات وإدارة السلة.",
      },

      {
        id: "practice-15",
        title: "Custom Shopify App Development",
        url: "https://shopify.dev/docs/apps",
        note: "إنشاء تطبيق Shopify باستخدام Node.js أو React وواجهات Shopify APIs لإضافة وظائف غير متوفرة افتراضيًا.",
      },

      {
        id: "practice-16",
        title: "Shopify Admin API Integration",
        url: "https://shopify.dev/docs/api/admin-graphql",
        note: "إنشاء تكامل برمجي لإدارة المنتجات والطلبات والعملاء والمخزون باستخدام Admin GraphQL API والصلاحيات المناسبة.",
      },

      {
        id: "practice-17",
        title: "Shopify Webhooks Integration",
        url: "https://shopify.dev/docs/apps/build/webhooks",
        note: "إنشاء نظام يستقبل Webhooks عند إنشاء الطلبات أو تحديث المنتجات أو تغيير بيانات العملاء ويربطها بخدمات خارجية.",
      },

      {
        id: "practice-18",
        title: "Shopify Embedded App Development",
        url: "https://shopify.dev/docs/apps/build/app-home",
        note: "تطوير تطبيق مدمج داخل Shopify Admin باستخدام React وPolaris لتوفير واجهة إدارة مخصصة.",
      },

      {
        id: "practice-19",
        title: "Shopify App Bridge Integration",
        url: "https://shopify.dev/docs/api/app-bridge",
        note: "ربط التطبيق المخصص بواجهة Shopify Admin وتنفيذ التفاعلات والتنقل والإمكانيات المدعومة.",
      },

      {
        id: "practice-20",
        title: "Shopify Checkout Extensibility",
        url: "https://shopify.dev/docs/apps/build/checkout",
        note: "تطوير Checkout Extensions لإضافة وظائف مخصصة إلى تجربة إتمام الشراء وفق إمكانيات Shopify والخطة المستخدمة.",
      },

      {
        id: "practice-21",
        title: "Shopify Functions Development",
        url: "https://shopify.dev/docs/api/functions",
        note: "تطوير وظائف مخصصة للتجارة الإلكترونية مثل قواعد الخصومات والتحقق من السلة والشحن باستخدام Shopify Functions.",
      },

      {
        id: "practice-22",
        title: "Shopify Theme App Extension",
        url: "https://shopify.dev/docs/apps/build/online-store/theme-app-extensions",
        note: "إنشاء App Blocks وApp Embeds لإضافة مميزات إلى المتجر من خلال التطبيقات دون تعديل ملفات القالب مباشرة.",
      },

      {
        id: "practice-23",
        title: "Shopify Hydrogen Storefront",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
        note: "إنشاء واجهة Headless Commerce باستخدام React وHydrogen وربطها بـ Shopify Storefront API.",
      },

      {
        id: "practice-24",
        title: "Shopify Oxygen Deployment",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen/deployments",
        note: "نشر مشروع Hydrogen على Oxygen وإعداد بيئات التشغيل ومراجعة عملية النشر.",
      },

      {
        id: "practice-25",
        title: "Shopify Multi-language Store",
        url: "https://help.shopify.com/en/manual/international/languages",
        note: "إنشاء متجر يدعم العربية والإنجليزية مع مراجعة اتجاه RTL وترجمة المحتوى والمنتجات وتجربة المستخدم.",
      },

      {
        id: "practice-26",
        title: "Shopify Markets Configuration",
        url: "https://help.shopify.com/en/manual/international",
        note: "إعداد متجر يستهدف مصر والسعودية والإمارات مع ضبط الأسواق واللغات والعملات والأسعار حسب الإمكانيات المتاحة.",
      },

      {
        id: "practice-27",
        title: "Shopify Payment Gateway Integration",
        url: "https://help.shopify.com/en/manual/payments",
        note: "إعداد واختبار وسائل الدفع المناسبة للسوق المستهدف، والتعامل مع مزودي الدفع المدعومين في الدولة.",
      },

      {
        id: "practice-28",
        title: "Shopify Shipping Integration",
        url: "https://help.shopify.com/en/manual/shipping",
        note: "إعداد مناطق الشحن وأسعاره وربط المتجر بخدمات الشحن والتوصيل المتاحة.",
      },

      {
        id: "practice-29",
        title: "Shopify SEO Implementation",
        url: "https://help.shopify.com/en/manual/promoting-marketing/seo",
        note: "تحسين عناوين الصفحات وMeta Descriptions والروابط والصور والبيانات المنظمة وبنية الروابط الداخلية.",
      },

      {
        id: "practice-30",
        title: "Shopify Performance Optimization",
        url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance",
        note: "تحسين سرعة المتجر وتقليل JavaScript وCSS غير الضروري وتحسين الصور والخطوط والموارد.",
      },

      {
        id: "practice-31",
        title: "Shopify App Performance Audit",
        url: "https://shopify.dev/docs/apps",
        note: "تحليل تأثير التطبيقات المثبتة على أداء المتجر وتقليل الأكواد والطلبات غير الضرورية.",
      },

      {
        id: "practice-32",
        title: "Shopify Theme Accessibility",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        note: "تحسين إمكانية الوصول باستخدام Semantic HTML وARIA Labels ودعم لوحة المفاتيح والتباين المناسب للألوان.",
      },

      {
        id: "practice-33",
        title: "Shopify Store Migration",
        url: "https://help.shopify.com/en/manual/migrating-to-shopify",
        note: "تنفيذ خطة نقل متجر من منصة أخرى إلى Shopify تشمل المنتجات والعملاء والطلبات والروابط والبيانات.",
      },

      {
        id: "practice-34",
        title: "Shopify Third-Party API Integration",
        url: "https://shopify.dev/docs/apps/build",
        note: "ربط المتجر بأنظمة خارجية مثل CRM وERP وخدمات الشحن والمحاسبة وإدارة المخزون.",
      },

      {
        id: "practice-35",
        title: "Shopify Automated Testing",
        url: "https://playwright.dev/",
        note: "كتابة اختبارات آلية لصفحات المنتجات والسلة والبحث وسيناريوهات إتمام الشراء.",
      },

      {
        id: "practice-36",
        title: "Shopify Developer Portfolio",
        url: "https://github.com/",
        note: "إنشاء Portfolio يضم متجرًا مخصصًا وتطبيق Shopify ومشروع Headless Commerce مع توثيق التقنيات والتحديات والنتائج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Liquid Syntax Errors",
        url: "https://shopify.dev/docs/api/liquid",
        note: "مراجعة صياغة Liquid Tags وObjects وFilters والتأكد من إغلاق الشروط والحلقات بشكل صحيح.",
      },

      {
        id: "troubleshooting-2",
        title: "Theme Sections Not Displaying",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/sections",
        note: "مراجعة إعدادات Sections وSchema وJSON Templates والتأكد من تسجيل القسم واستخدامه في القالب الصحيح.",
      },

      {
        id: "troubleshooting-3",
        title: "Theme Editor Changes Not Appearing",
        url: "https://shopify.dev/docs/storefronts/themes/tools/online-editor",
        note: "مراجعة القالب النشط والملفات المرتبطة بالقسم وإعدادات Theme Editor والتأكد من حفظ التعديلات.",
      },

      {
        id: "troubleshooting-4",
        title: "Product Variants Not Updating",
        url: "https://shopify.dev/docs/storefronts/themes/product-merchandising/variants",
        note: "مراجعة JavaScript المسؤول عن اختيار المتغيرات والتأكد من تحديث السعر والصورة والتوفر وVariant ID.",
      },

      {
        id: "troubleshooting-5",
        title: "Add to Cart Not Working",
        url: "https://shopify.dev/docs/api/ajax/reference/cart",
        note: "مراجعة طلبات Cart API وبيانات المنتج وVariant ID ورسائل الاستجابة وأخطاء JavaScript.",
      },

      {
        id: "troubleshooting-6",
        title: "Cart Drawer Not Updating",
        url: "https://shopify.dev/docs/api/ajax/reference/cart",
        note: "فحص Cart Sections وطلبات AJAX وآلية تحديث DOM والتأكد من مزامنة محتويات السلة مع بيانات Shopify.",
      },

      {
        id: "troubleshooting-7",
        title: "Incorrect Product Prices",
        url: "https://shopify.dev/docs/api/liquid/objects/product",
        note: "مراجعة بيانات المنتج والمتغير المحدد وعملة المتجر وطريقة تنسيق الأسعار واستخدام السعر الصحيح داخل Liquid.",
      },

      {
        id: "troubleshooting-8",
        title: "Product Images Not Loading",
        url: "https://shopify.dev/docs/api/liquid/filters/image_url",
        note: "مراجعة روابط الصور وLiquid Image Filters وأبعاد الصور وتحميل الملفات من Shopify CDN.",
      },

      {
        id: "troubleshooting-9",
        title: "Metafields Not Displaying",
        url: "https://shopify.dev/docs/apps/build/metafields",
        note: "التأكد من Namespace وKey ونوع البيانات وصلاحيات الوصول وطريقة استدعاء Metafields داخل Liquid.",
      },

      {
        id: "troubleshooting-10",
        title: "Metaobjects Data Missing",
        url: "https://shopify.dev/docs/apps/build/metaobjects",
        note: "مراجعة تعريف Metaobject والحقول والـ Handles وطريقة الربط بالمنتجات أو الصفحات.",
      },

      {
        id: "troubleshooting-11",
        title: "Shopify API Authentication Errors",
        url: "https://shopify.dev/docs/apps/build/authentication-authorization",
        note: "مراجعة آلية المصادقة والتوكن وصلاحيات الوصول ونطاقات Scopes وإعدادات التطبيق.",
      },

      {
        id: "troubleshooting-12",
        title: "GraphQL API Errors",
        url: "https://shopify.dev/docs/api/admin-graphql",
        note: "مراجعة GraphQL Query وMutation وVariables وScopes ورسائل User Errors وGraphQL Errors.",
      },

      {
        id: "troubleshooting-13",
        title: "REST API Request Failures",
        url: "https://shopify.dev/docs/api",
        note: "مراجعة HTTP Status Codes وHeaders وRequest Parameters وآلية المصادقة وصحة Endpoint المستخدم.",
      },

      {
        id: "troubleshooting-14",
        title: "Shopify API Rate Limits",
        url: "https://shopify.dev/docs/api/usage/limits",
        note: "مراجعة حدود الطلبات واستخدام Pagination وRetry Strategies وGraphQL Cost وإدارة معدل إرسال الطلبات.",
      },

      {
        id: "troubleshooting-15",
        title: "Webhook Delivery Failures",
        url: "https://shopify.dev/docs/apps/build/webhooks",
        note: "مراجعة عنوان الاستقبال واستجابة الخادم والتحقق من توقيع Webhook ومعالجة إعادة المحاولة.",
      },

      {
        id: "troubleshooting-16",
        title: "Shopify App Installation Errors",
        url: "https://shopify.dev/docs/apps/build/authentication-authorization",
        note: "مراجعة إعدادات التطبيق وOAuth Redirect URLs وScopes وبيانات المتجر ومراحل التثبيت.",
      },

      {
        id: "troubleshooting-17",
        title: "Embedded App Loading Issues",
        url: "https://shopify.dev/docs/apps/build/app-home",
        note: "فحص إعدادات Embedded App وApp Bridge وHeaders وسياسات المتصفح وأخطاء تحميل الواجهة.",
      },

      {
        id: "troubleshooting-18",
        title: "Shopify CLI Authentication Issues",
        url: "https://shopify.dev/docs/api/shopify-cli",
        note: "مراجعة تسجيل الدخول وصلاحيات حساب المطور وبيانات المتجر وإعدادات بيئة التطوير.",
      },

      {
        id: "troubleshooting-19",
        title: "Theme Check Errors",
        url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
        note: "تحليل تقارير Theme Check وإصلاح أخطاء Liquid ومشكلات الأداء وممارسات تطوير القوالب.",
      },

      {
        id: "troubleshooting-20",
        title: "JavaScript Conflicts Between Apps",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "استخدام Chrome DevTools لتحديد الأخطاء وتعارض الأحداث والملفات البرمجية الناتجة عن التطبيقات المختلفة.",
      },

      {
        id: "troubleshooting-21",
        title: "Slow Shopify Store",
        url: "https://pagespeed.web.dev/",
        note: "تحليل الصور والسكريبتات والتطبيقات والخطوط والطلبات الخارجية وتحديد أسباب بطء تحميل المتجر.",
      },

      {
        id: "troubleshooting-22",
        title: "Poor Core Web Vitals",
        url: "https://web.dev/articles/vitals",
        note: "تحليل LCP وINP وCLS وتحسين تحميل المحتوى الرئيسي واستجابة التفاعلات وثبات تخطيط الصفحة.",
      },

      {
        id: "troubleshooting-23",
        title: "Mobile Responsive Design Issues",
        url: "https://developer.chrome.com/docs/devtools/device-mode/",
        note: "مراجعة Media Queries وCSS Layout وأحجام الصور والعناصر التفاعلية على شاشات الهواتف.",
      },

      {
        id: "troubleshooting-24",
        title: "Shopify Search Not Working",
        url: "https://shopify.dev/docs/storefronts/themes/navigation-search",
        note: "مراجعة إعدادات البحث وSearch Routes وLiquid Search Objects وطريقة عرض نتائج البحث.",
      },

      {
        id: "troubleshooting-25",
        title: "Product Filters Not Working",
        url: "https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-filters",
        note: "مراجعة إعدادات Search & Discovery وبيانات المنتجات وMetafields وخيارات الفلترة.",
      },

      {
        id: "troubleshooting-26",
        title: "Checkout Customization Problems",
        url: "https://shopify.dev/docs/apps/build/checkout",
        note: "مراجعة توافق Checkout Extensions والصلاحيات وإعدادات التطبيق وإمكانيات التخصيص المتاحة للخطة.",
      },

      {
        id: "troubleshooting-27",
        title: "Payment Gateway Integration Errors",
        url: "https://help.shopify.com/en/manual/payments",
        note: "مراجعة إعدادات مزود الدفع وحالة الحساب وبيانات الاتصال ورسائل الرفض والتوافق الجغرافي.",
      },

      {
        id: "troubleshooting-28",
        title: "Shipping Rates Not Calculating",
        url: "https://help.shopify.com/en/manual/shipping",
        note: "مراجعة Shipping Zones وShipping Profiles وأوزان المنتجات وقواعد الشحن وإعدادات مزود الخدمة.",
      },

      {
        id: "troubleshooting-29",
        title: "Multi-language Store Translation Issues",
        url: "https://help.shopify.com/en/manual/international/languages",
        note: "مراجعة إعدادات اللغات والترجمات وروابط الأسواق ومحتوى المنتجات والقوالب.",
      },

      {
        id: "troubleshooting-30",
        title: "Arabic RTL Layout Problems",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values",
        note: "مراجعة اتجاه الصفحة وخصائص CSS Logical Properties والخطوط والمحاذاة وترتيب العناصر في الواجهة العربية.",
      },

      {
        id: "troubleshooting-31",
        title: "Shopify SEO Metadata Problems",
        url: "https://help.shopify.com/en/manual/promoting-marketing/seo",
        note: "مراجعة Title Tags وMeta Descriptions وCanonical URLs والروابط الداخلية وإعدادات الفهرسة.",
      },

      {
        id: "troubleshooting-32",
        title: "Duplicate Product URLs",
        url: "https://shopify.dev/docs/storefronts/themes/seo",
        note: "مراجعة بنية روابط المنتجات والتصنيفات وCanonical Tags وتوحيد الإشارات إلى النسخة الأساسية.",
      },

      {
        id: "troubleshooting-33",
        title: "Theme Deployment Problems",
        url: "https://shopify.dev/docs/storefronts/themes/tools/cli",
        note: "مراجعة إعدادات النشر وملفات القالب ونتائج التحقق والتأكد من رفع التغييرات إلى القالب الصحيح.",
      },

      {
        id: "troubleshooting-34",
        title: "Shopify Store Migration Issues",
        url: "https://help.shopify.com/en/manual/migrating-to-shopify",
        note: "مراجعة نقل المنتجات والعملاء والطلبات والروابط وإعدادات التحويلات والبيانات بعد الانتقال.",
      },

      {
        id: "troubleshooting-35",
        title: "Headless Storefront API Errors",
        url: "https://shopify.dev/docs/api/storefront",
        note: "مراجعة إعدادات Storefront API والتوكن والطلبات والـ GraphQL Responses وطريقة معالجة البيانات.",
      },

      {
        id: "troubleshooting-36",
        title: "Hydrogen Deployment Failures",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen/deployments",
        note: "مراجعة إعدادات البيئة ومتغيرات Environment Variables وعمليات Build وDeployment وأخطاء التشغيل.",
      },

      {
        id: "troubleshooting-37",
        title: "Shopify App Security Issues",
        url: "https://shopify.dev/docs/apps/build/security",
        note: "مراجعة صلاحيات الوصول والتحقق من الطلبات وحماية بيانات العملاء وإدارة الأسرار والتوكنات.",
      },

      {
        id: "troubleshooting-38",
        title: "Broken Third-Party Integrations",
        url: "https://shopify.dev/docs/apps/build",
        note: "فحص API Credentials وWebhooks وطلبات الشبكة وسجلات الأخطاء والتوافق بين الأنظمة المرتبطة.",
      },

      {
        id: "troubleshooting-39",
        title: "Inventory Synchronization Errors",
        url: "https://shopify.dev/docs/api/admin-graphql",
        note: "مراجعة Inventory Items وInventory Levels وLocation IDs وتدفق البيانات بين Shopify ونظام إدارة المخزون.",
      },

      {
        id: "troubleshooting-40",
        title: "Unexpected Storefront Errors After Updates",
        url: "https://shopify.dev/changelog",
        note: "مراجعة التغييرات البرمجية والتطبيقات والتحديثات وإصدارات APIs وسجلات الأخطاء لتحديد سبب المشكلة.",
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
          title: "مراجعة مهام تطوير المتجر",
          url: "https://admin.shopify.com/",
          note: "مراجعة المتجر والمهام المطلوبة من الفريق وتحديد الصفحات والمكونات التي تحتاج إلى تعديل أو تطوير.",
        },

        {
          id: "junior-day-2",
          title: "تعديل Shopify Theme",
          url: "https://shopify.dev/docs/storefronts/themes",
          note: "تنفيذ تعديلات على تصميم القالب مثل الألوان والخطوط والمسافات وترتيب العناصر.",
        },

        {
          id: "junior-day-3",
          title: "كتابة Liquid Code",
          url: "https://shopify.dev/docs/api/liquid",
          note: "كتابة وتعديل Liquid لعرض بيانات المنتجات والمجموعات والأسعار والمحتوى الديناميكي.",
        },

        {
          id: "junior-day-4",
          title: "إنشاء Custom Sections",
          url: "https://shopify.dev/docs/storefronts/themes/architecture/sections",
          note: "إنشاء Sections جديدة للصفحة الرئيسية وصفحات المنتجات مع إضافة إعدادات التحكم من Theme Editor.",
        },

        {
          id: "junior-day-5",
          title: "تطوير Product Page",
          url: "https://shopify.dev/docs/storefronts/themes/architecture/templates/product",
          note: "تحسين صفحة المنتج ومراجعة الصور والوصف والسعر والمتغيرات وأزرار الشراء.",
        },

        {
          id: "junior-day-6",
          title: "تطوير واجهة Shopping Cart",
          url: "https://shopify.dev/docs/api/ajax/reference/cart",
          note: "إضافة وتعديل وظائف السلة باستخدام JavaScript وShopify Cart API.",
        },

        {
          id: "junior-day-7",
          title: "تعديل HTML وCSS",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
          note: "تنفيذ تعديلات الواجهة وتحسين ترتيب العناصر والتصميم المتجاوب على الأجهزة المختلفة.",
        },

        {
          id: "junior-day-8",
          title: "اختبار JavaScript Functionality",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "اختبار التفاعلات والأزرار والقوائم واختيارات المنتجات وفحص Console لاكتشاف الأخطاء.",
        },

        {
          id: "junior-day-9",
          title: "إدارة Metafields",
          url: "https://shopify.dev/docs/apps/build/metafields",
          note: "إنشاء وربط Metafields بالمنتجات وعرض البيانات الإضافية داخل صفحات المتجر.",
        },

        {
          id: "junior-day-10",
          title: "فحص أداء المتجر",
          url: "https://pagespeed.web.dev/",
          note: "تشغيل اختبارات الأداء ومراجعة الصور والسكريبتات والعناصر التي تؤثر على سرعة الصفحات.",
        },

        {
          id: "junior-day-11",
          title: "اختبار تجربة الموبايل",
          url: "https://developer.chrome.com/docs/devtools/device-mode/",
          note: "فحص صفحات المتجر على أحجام شاشات مختلفة والتأكد من سهولة التصفح والشراء.",
        },

        {
          id: "junior-day-12",
          title: "استخدام Shopify CLI",
          url: "https://shopify.dev/docs/api/shopify-cli",
          note: "تشغيل مشروع Theme محليًا ومراجعة الملفات وتجربة التعديلات قبل نشرها.",
        },

        {
          id: "junior-day-13",
          title: "إصلاح Liquid Errors",
          url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
          note: "مراجعة أخطاء القوالب وإصلاح المشكلات التي تظهر في Theme Check.",
        },

        {
          id: "junior-day-14",
          title: "إدارة Git Changes",
          url: "https://github.com/",
          note: "رفع التعديلات البرمجية ومتابعة Commits والعمل مع أعضاء فريق التطوير.",
        },

        {
          id: "junior-day-15",
          title: "اختبار المتجر قبل التسليم",
          url: "https://playwright.dev/",
          note: "اختبار التنقل والبحث والمنتجات والسلة والتأكد من عمل الوظائف الأساسية قبل تسليم المهمة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إدارة Shopify Development Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "تحديد أولويات التطوير ومراجعة متطلبات العملاء وتوزيع المهام على فريق المطورين ومتابعة التنفيذ.",
        },

        {
          id: "senior-day-2",
          title: "تصميم Shopify Store Architecture",
          url: "https://shopify.dev/docs/storefronts/themes/architecture",
          note: "تخطيط بنية المتجر والقوالب والمكونات والبيانات والتكاملات بما يضمن سهولة التطوير والتوسع.",
        },

        {
          id: "senior-day-3",
          title: "قيادة Custom Theme Development",
          url: "https://shopify.dev/docs/storefronts/themes",
          note: "الإشراف على تطوير Theme مخصص ومراجعة Liquid وSections وTemplates وJavaScript وجودة الكود.",
        },

        {
          id: "senior-day-4",
          title: "مراجعة Shopify App Architecture",
          url: "https://shopify.dev/docs/apps",
          note: "تصميم بنية التطبيقات والتكاملات وتحديد آليات المصادقة وإدارة البيانات والواجهات البرمجية.",
        },

        {
          id: "senior-day-5",
          title: "قيادة API Integrations",
          url: "https://shopify.dev/docs/api/admin-graphql",
          note: "مراجعة تكامل Shopify مع الأنظمة الخارجية مثل ERP وCRM والمخزون والشحن والدفع.",
        },

        {
          id: "senior-day-6",
          title: "إدارة Headless Commerce Projects",
          url: "https://shopify.dev/docs/storefronts/headless",
          note: "تخطيط وتنفيذ واجهات Headless باستخدام Hydrogen وReact وStorefront API ومراجعة الأداء وتجربة المستخدم.",
        },

        {
          id: "senior-day-7",
          title: "مراجعة Shopify Performance",
          url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance",
          note: "تحليل أداء المتجر ومراجعة تأثير التطبيقات والسكريبتات والصور والموارد الخارجية وتحديد أولويات التحسين.",
        },

        {
          id: "senior-day-8",
          title: "إدارة Checkout Customization",
          url: "https://shopify.dev/docs/apps/build/checkout",
          note: "مراجعة متطلبات تخصيص Checkout وتحديد الحلول المتوافقة مع Shopify Checkout Extensibility.",
        },

        {
          id: "senior-day-9",
          title: "الإشراف على Shopify Functions",
          url: "https://shopify.dev/docs/api/functions",
          note: "مراجعة منطق الخصومات والشحن والتحقق من الطلبات وتطوير وظائف مخصصة حسب متطلبات النشاط التجاري.",
        },

        {
          id: "senior-day-10",
          title: "مراجعة Security & Authentication",
          url: "https://shopify.dev/docs/apps/build/security",
          note: "مراجعة صلاحيات التطبيقات والتوكنات وآليات المصادقة وحماية بيانات العملاء والتكاملات الخارجية.",
        },

        {
          id: "senior-day-11",
          title: "إدارة Shopify Deployment",
          url: "https://shopify.dev/docs/storefronts/themes/tools/cli",
          note: "مراجعة التغييرات قبل النشر والتأكد من سلامة القالب والتطبيقات ومتابعة عملية Deployment.",
        },

        {
          id: "senior-day-12",
          title: "Code Review & Technical Standards",
          url: "https://github.com/",
          note: "مراجعة Pull Requests وجودة الكود وتنظيم الملفات وقابلية الصيانة والالتزام بمعايير التطوير.",
        },

        {
          id: "senior-day-13",
          title: "قيادة Technical Troubleshooting",
          url: "https://developer.chrome.com/docs/devtools/",
          note: "تحليل المشكلات المعقدة في المتجر والتطبيقات وواجهات APIs وتحديد الأسباب الجذرية ووضع حلول مستدامة.",
        },

        {
          id: "senior-day-14",
          title: "إدارة Shopify Store Migration",
          url: "https://help.shopify.com/en/manual/migrating-to-shopify",
          note: "قيادة نقل المتاجر من منصات التجارة الإلكترونية الأخرى إلى Shopify ومراجعة البيانات والروابط والتكاملات.",
        },

        {
          id: "senior-day-15",
          title: "إدارة International Shopify Stores",
          url: "https://help.shopify.com/en/manual/international",
          note: "إدارة المتاجر متعددة الأسواق واللغات والعملات ومراجعة إعدادات الترجمة وتجربة التسوق لكل دولة.",
        },

        {
          id: "senior-day-16",
          title: "تحسين Shopify SEO & Technical Health",
          url: "https://help.shopify.com/en/manual/promoting-marketing/seo",
          note: "مراجعة بنية المتجر والروابط والبيانات المنظمة والفهرسة والأداء بالتعاون مع فريق SEO.",
        },

        {
          id: "senior-day-17",
          title: "إدارة Third-Party Integrations",
          url: "https://shopify.dev/docs/apps/build",
          note: "الإشراف على ربط Shopify بالأنظمة الخارجية ومراجعة تدفق البيانات والاعتمادية وآليات معالجة الأخطاء.",
        },

        {
          id: "senior-day-18",
          title: "بناء Automated Testing Strategy",
          url: "https://playwright.dev/",
          note: "وضع استراتيجية اختبارات Unit وIntegration وEnd-to-End لضمان جودة المتجر والتطبيقات قبل الإطلاق.",
        },

        {
          id: "senior-day-19",
          title: "مراجعة Shopify Monitoring & Logging",
          url: "https://sentry.io/",
          note: "متابعة الأخطاء البرمجية ومراقبة التطبيقات وتحليل Logs ومؤشرات الأداء بعد النشر.",
        },

        {
          id: "senior-day-20",
          title: "التنسيق مع فرق التصميم والتجارة الإلكترونية",
          url: "https://www.figma.com/",
          note: "مراجعة التصميمات والمتطلبات التجارية وتحويلها إلى حلول تقنية قابلة للتنفيذ مع فرق UX/UI وMarketing وE-commerce.",
        },

        {
          id: "senior-day-21",
          title: "إدارة فريق Shopify Developers",
          url: "https://www.atlassian.com/software/jira",
          note: "توزيع المهام ومراجعة الأداء الفني وتوجيه المطورين ومتابعة تسليم المشروعات.",
        },

        {
          id: "senior-day-22",
          title: "تقييم Shopify Apps & Technology Stack",
          url: "https://apps.shopify.com/",
          note: "تقييم التطبيقات والمكتبات والخدمات الخارجية واختيار الحلول الأنسب من حيث الأداء والتكلفة وقابلية التوسع.",
        },

        {
          id: "senior-day-23",
          title: "مراجعة Shopify Platform Updates",
          url: "https://shopify.dev/changelog",
          note: "متابعة تحديثات Shopify APIs وHydrogen وCheckout Extensibility وتأثيرها على المشروعات الحالية.",
        },

        {
          id: "senior-day-24",
          title: "إعداد Technical Documentation",
          url: "https://www.notion.so/",
          note: "توثيق بنية المشروعات والتكاملات وإجراءات النشر وحلول المشكلات لتسهيل الصيانة ونقل المعرفة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Shopify Developer
     * ----------------------------------------------------- */

    skills: [
      "Shopify Development",

      "Shopify Admin",

      "Shopify Theme Development",

      "Liquid Template Language",

      "Shopify CLI",

      "Shopify Theme Kit",

      "Shopify Online Store 2.0",

      "Shopify Sections & Blocks",

      "JSON Templates",

      "Shopify Theme Architecture",

      "HTML5",

      "CSS3",

      "JavaScript",

      "TypeScript",

      "Responsive Web Design",

      "Mobile-First Development",

      "Shopify App Development",

      "Shopify App Extensions",

      "Shopify Functions",

      "Shopify Admin API",

      "Shopify Storefront API",

      "GraphQL",

      "REST API",

      "Webhooks",

      "Node.js",

      "React",

      "Remix",

      "Hydrogen",

      "Oxygen",

      "Shopify Checkout Customization",

      "Checkout UI Extensions",

      "Shopify Payments Integration",

      "Third-Party Integrations",

      "Payment Gateway Integration",

      "Shipping Integration",

      "Inventory Management",

      "Product & Collection Management",

      "Metafields & Metaobjects",

      "Shopify Markets",

      "Multi-Currency Stores",

      "Multi-Language Stores",

      "Shopify Plus",

      "Store Migration",

      "Performance Optimization",

      "Core Web Vitals",

      "Technical SEO",

      "Schema Markup",

      "Website Security",

      "Git & GitHub",

      "Debugging & Troubleshooting",

      "Cross-Browser Testing",

      "API Integration",

      "Database Fundamentals",

      "Version Control",

      "Deployment & Hosting",

      "E-commerce Architecture",

      "Conversion Rate Optimization",

      "Technical Documentation",

      "Problem Solving",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Shopify Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "البرمجة والتطوير / تطوير متاجر Shopify",

      level: "الدور الوظيفي",

      title: "Shopify Developer",

      arabicTitle: "مطور متاجر شوبيفاي",

      intro:
        "ملف متخصص يجمع مصادر التعلم والأدوات والمشاريع العملية والمشكلات التقنية والمهارات المطلوبة لتطوير وتخصيص متاجر Shopify وبناء تطبيقات وحلول متكاملة للتجارة الإلكترونية.",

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
        "يتولى تطوير وتخصيص متاجر التجارة الإلكترونية باستخدام منصة Shopify، من خلال بناء وتعديل القوالب باستخدام Liquid وHTML وCSS وJavaScript، وتطوير تطبيقات Shopify والتكامل مع واجهات API والخدمات الخارجية، وتحسين أداء المتاجر وتجربة المستخدم، وتنفيذ الحلول التقنية التي تدعم عمليات البيع وإدارة المنتجات والطلبات والمدفوعات.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير وتخصيص Shopify Themes باستخدام Liquid",

        "إنشاء وتعديل Sections وBlocks وJSON Templates",

        "تطوير متاجر Online Store 2.0",

        "بناء Shopify Apps وتطوير App Extensions",

        "التعامل مع Shopify Admin API وStorefront API",

        "استخدام GraphQL وREST API وWebhooks",

        "تخصيص تجربة Checkout باستخدام الأدوات والإضافات المتاحة",

        "تطوير المتاجر باستخدام React وNode.js وRemix",

        "إنشاء متاجر Headless Commerce باستخدام Hydrogen",

        "إدارة Metafields وMetaobjects",

        "تكامل بوابات الدفع والشحن والخدمات الخارجية",

        "تحسين سرعة المتجر وCore Web Vitals",

        "تحسين SEO والبنية التقنية للمتاجر",

        "تطوير المتاجر متعددة اللغات والعملات باستخدام Shopify Markets",

        "تنفيذ عمليات نقل المتاجر والتكامل مع الأنظمة الخارجية",

        "اختبار المتاجر ومعالجة المشكلات التقنية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة عملية ليوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل يسهل تحديثه وإضافة محتوى جديد إليه.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Shopify Development وLiquid وShopify Apps وتقنيات التجارة الإلكترونية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Shopify Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور Shopify حسب مستوى الخبرة، بداية من تعديل القوالب وإنشاء المتاجر وحتى تطوير التطبيقات وقيادة الحلول التقنية المتقدمة للتجارة الإلكترونية.",

      junior: "Junior Shopify Developer",

      senior: "Senior Shopify Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية والأدوات والتطبيقات والمشكلات والمهارات المطلوبة وأمثلة يوم العمل لمطور Shopify في مكان واحد.",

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

      crumb: "Software Development / Shopify Development",

      level: "ROLE PROFILE",

      title: "Shopify Developer",

      arabicTitle: "Shopify E-commerce Developer",

      intro:
        "A professional resource library covering learning materials, development tools, practical projects, troubleshooting, and essential skills for building, customizing, and maintaining Shopify stores, applications, and e-commerce solutions.",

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
        "Develops and customizes e-commerce stores using the Shopify platform. Builds and modifies themes using Liquid, HTML, CSS, and JavaScript, develops Shopify applications, integrates APIs and third-party services, optimizes store performance and user experience, and implements technical solutions that support product management, orders, payments, and online sales operations.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Shopify Theme Development using Liquid",

        "Sections, Blocks, and JSON Templates",

        "Shopify Online Store 2.0 Development",

        "Shopify App Development and App Extensions",

        "Shopify Admin API and Storefront API",

        "GraphQL, REST API, and Webhooks",

        "Checkout Customization using supported extensions and tools",

        "React, Node.js, and Remix Development",

        "Headless Commerce with Shopify Hydrogen",

        "Metafields and Metaobjects Management",

        "Payment, Shipping, and Third-Party Integrations",

        "Store Performance and Core Web Vitals Optimization",

        "Technical SEO for Shopify Stores",

        "Multi-Language and Multi-Currency Stores with Shopify Markets",

        "Store Migration and External System Integrations",

        "Store Testing, Debugging, and Troubleshooting",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file that can be extended and maintained easily.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering Shopify Development, Liquid, Shopify Apps, and modern e-commerce technologies.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Shopify Developer",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from theme customization and store development to advanced application development and e-commerce architecture.",

      junior: "Junior Shopify Developer",

      senior: "Senior Shopify Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines technical knowledge, professional tools, practical projects, troubleshooting, essential skills, and daily work examples for Shopify Developers in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Shopify Developer داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Shopify Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-shopify-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Shopify Developer] Failed to register profile.");

    return;
  }

  console.info("[Shopify Developer] Profile registered successfully.");
})();
