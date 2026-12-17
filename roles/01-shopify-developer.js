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

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Paper-Based Inventory Records",
          year: 1950,
          url: "https://www.shopify.com/retail/inventory-management",
          note: "قبل أنظمة التجارة الإلكترونية، كانت المتاجر تسجل المنتجات والكميات والمخزون يدويًا في دفاتر وجداول ورقية، وتراجع الكميات المتاحة وحركة البيع وإعادة الطلب بنفسها.",
        },
        {
          id: "before-2",
          title: "Handwritten Sales and Order Records",
          year: 1960,
          url: "https://www.shopify.com/retail",
          note: "تسجيل طلبات العملاء والمبيعات والمدفوعات يدويًا في سجلات المتجر، ومتابعة حالة كل طلب والتأكد من تسليمه وتحصيل قيمته دون نظام إلكتروني لإدارة الطلبات.",
        },
        {
          id: "before-3",
          title: "Paper Store Layout Sketches",
          year: 1970,
          url: "https://www.figma.com/",
          note: "رسم تخطيطات واجهات العرض وترتيب المنتجات والأقسام على الورق قبل ظهور أدوات UI Design، وهي ممارسة تشبه رسم Wireframes الأولية لتحديد شكل تجربة التسوق.",
        },
        {
          id: "before-4",
          title: "Manual HTML and CSS Coding",
          year: 1995,
          url: "https://developer.mozilla.org/en-US/docs/Web",
          note: "إنشاء صفحات المتاجر يدويًا باستخدام HTML وCSS وJavaScript، وكتابة كل صفحة وتنسيقاتها وسلوكها دون الاعتماد على منصات جاهزة مثل Shopify أو أدوات إدارة المتاجر.",
        },
        {
          id: "before-5",
          title: "FTP-Based Website Publishing",
          year: 1996,
          url: "https://filezilla-project.org/",
          note: "رفع ملفات المواقع إلى خادم الاستضافة باستخدام FTP، واستبدال ملفات المتجر يدويًا عند إجراء التعديلات بدلًا من استخدام Theme Deployment وCI/CD Workflows.",
        },
        {
          id: "before-6",
          title: "Manual Browser Compatibility Testing",
          year: 1998,
          url: "https://developer.mozilla.org/en-US/docs/Web",
          note: "فتح صفحات المتجر يدويًا على متصفحات وإصدارات مختلفة للتحقق من ظهور المنتجات والقوائم والصور والنماذج بصورة صحيحة، واكتشاف اختلافات HTML وCSS وJavaScript.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "HTML",
          year: 1991,
          url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
          note: "لغة بناء هيكل صفحات المتجر، وتُستخدم داخل Shopify Themes لإنشاء أقسام المنتجات والقوائم والنماذج والمحتوى والعناصر التي يتعامل معها المستخدم.",
        },
        {
          id: "tool-2",
          title: "CSS",
          year: 1996,
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
          note: "تنسيق واجهات Shopify Themes والتحكم في الألوان والخطوط والمسافات والتخطيطات وResponsive Design، مع تخصيص شكل صفحات المنتجات والسلة والـ Checkout حسب الإمكانيات المتاحة.",
        },
        {
          id: "tool-3",
          title: "JavaScript",
          year: 1995,
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
          note: "إضافة التفاعلات إلى Shopify Themes مثل Product Variants وCart Drawers وImage Galleries وDynamic Filters والتعامل مع Storefront APIs.",
        },
        {
          id: "tool-4",
          title: "Shopify Admin",
          year: 2006,
          url: "https://admin.shopify.com/",
          note: "لوحة التحكم الأساسية لإدارة المتاجر والمنتجات والطلبات والعملاء والمخزون والخصومات والإعدادات، ومراجعة إعدادات المتجر قبل وبعد تنفيذ التعديلات البرمجية.",
        },
        {
          id: "tool-5",
          title: "Shopify Liquid",
          year: 2006,
          url: "https://shopify.dev/docs/api/liquid",
          note: "لغة القوالب الأساسية في Shopify Themes، وتُستخدم لعرض بيانات المنتجات والمجموعات والعملاء والسلة، وإنشاء Sections وSnippets وTemplates باستخدام Objects وTags وFilters.",
        },
        {
          id: "tool-6",
          title: "Shopify Theme Store",
          year: 2009,
          url: "https://themes.shopify.com/",
          note: "استكشاف قوالب Shopify ومراجعة تصميماتها وإمكانيات التخصيص وطريقة تنظيم صفحات المنتجات والمجموعات والصفحة الرئيسية، والاستفادة منها كمراجع قبل تطوير Theme مخصص.",
        },
        {
          id: "tool-7",
          title: "Shopify Partners Dashboard",
          year: 2010,
          url: "https://www.shopify.com/partners",
          note: "إدارة أعمال المطورين والشركاء ومشروعات العملاء والمتاجر التجريبية والتطبيقات، ومتابعة الجوانب المرتبطة بتطوير حلول Shopify للعملاء.",
        },
        {
          id: "tool-8",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات ملفات Themes وApps وتتبع التغييرات وإنشاء Branches وMerges والرجوع إلى إصدارات سابقة عند حدوث مشكلة.",
        },
        {
          id: "tool-9",
          title: "Shopify GraphiQL App",
          year: 2015,
          url: "https://shopify.dev/docs/apps/build/graphql/basics",
          note: "استكشاف GraphQL Queries وMutations وتجربة عمليات القراءة والتعديل على بيانات Shopify APIs، مع استخدام صلاحيات الوصول المناسبة للتطبيق.",
        },
        {
          id: "tool-10",
          title: "Shopify Polaris",
          year: 2017,
          url: "https://polaris.shopify.com/",
          note: "نظام تصميم ومكونات لبناء واجهات تطبيقات Shopify، مع أنماط UI ومكونات تساعد في إنشاء تجربة متناسقة مع Shopify Admin.",
        },
        {
          id: "tool-11",
          title: "Node.js",
          year: 2009,
          url: "https://nodejs.org/",
          note: "بيئة تشغيل JavaScript المستخدمة في Shopify CLI وتطوير التطبيقات والخدمات الخلفية وأدوات البناء وإدارة Dependencies.",
        },
        {
          id: "tool-12",
          title: "npm",
          year: 2010,
          url: "https://www.npmjs.com/",
          note: "إدارة وتثبيت JavaScript Packages وDependencies المستخدمة في تطوير Shopify Apps وThemes وHydrogen Storefronts.",
        },
        {
          id: "tool-13",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة أكواد Shopify Themes وApps وإدارة Repositories وPull Requests ومراجعة التعديلات والتعاون مع المطورين.",
        },
        {
          id: "tool-14",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "محرر الأكواد الأساسي لتطوير Liquid وHTML وCSS وJavaScript وReact، مع دعم Terminal وGit وExtensions وتصحيح الأخطاء.",
        },
        {
          id: "tool-15",
          title: "Shopify Liquid VS Code Extension",
          year: 2020,
          url: "https://marketplace.visualstudio.com/items?itemName=Shopify.theme-check-vscode",
          note: "إضافة VS Code لتحسين تجربة كتابة Liquid، وتوفير Syntax Highlighting وفحص ملفات القوالب والتنبيه إلى بعض الأخطاء أثناء التطوير.",
        },
        {
          id: "tool-16",
          title: "Shopify CLI",
          year: 2019,
          url: "https://shopify.dev/docs/api/shopify-cli",
          note: "أداة سطر الأوامر الرسمية لإنشاء وتشغيل واختبار وإدارة Shopify Themes وApps وHydrogen Storefronts، مع معاينة التعديلات محليًا ورفعها إلى متاجر التطوير.",
        },
        {
          id: "tool-17",
          title: "Shopify Theme Check",
          year: 2020,
          url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
          note: "أداة Static Analysis لفحص ملفات Shopify Themes واكتشاف أخطاء Liquid ومشكلات الأداء والممارسات البرمجية غير الموصى بها قبل نشر القالب.",
        },
        {
          id: "tool-18",
          title: "React",
          year: 2013,
          url: "https://react.dev/",
          note: "مكتبة JavaScript لبناء واجهات Shopify Apps وHeadless Storefronts باستخدام Components وHooks وState Management.",
        },
        {
          id: "tool-19",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار Shopify REST وGraphQL APIs وإرسال Requests ومراجعة Responses وإدارة Collections وAuthentication وEnvironments أثناء تطوير التكاملات.",
        },
        {
          id: "tool-20",
          title: "Insomnia",
          year: 2014,
          url: "https://insomnia.rest/",
          note: "اختبار REST وGraphQL APIs ومراجعة Requests وResponses وتجربة التكامل مع Shopify APIs والخدمات الخارجية.",
        },
        {
          id: "tool-21",
          title: "Shopify App Store",
          year: 2009,
          url: "https://apps.shopify.com/",
          note: "استكشاف تطبيقات Shopify ومراجعة الوظائف والتكاملات المتاحة، وتحديد ما إذا كانت احتياجات العميل يمكن تنفيذها بتطبيق جاهز أو تحتاج إلى تطوير مخصص.",
        },
        {
          id: "tool-22",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم واجهات المتاجر وصفحات المنتجات وتجهيز Wireframes وPrototypes وDesign Systems قبل تحويل التصميم إلى Shopify Theme أو Headless Storefront.",
        },
        {
          id: "tool-23",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إعداد بعض العناصر البصرية وصور الحملات والمواد التسويقية المستخدمة في المتاجر الإلكترونية، وتجهيز أصول التصميم قبل إضافتها إلى صفحات المتجر.",
        },
        {
          id: "tool-24",
          title: "Chrome DevTools",
          year: 2008,
          url: "https://developer.chrome.com/docs/devtools/",
          note: "فحص عناصر المتجر وCSS وJavaScript وNetwork Requests، وتصحيح الأخطاء وتحليل تحميل الصور والملفات ومشكلات Rendering والأداء.",
        },
        {
          id: "tool-25",
          title: "Google Lighthouse",
          year: 2016,
          url: "https://developer.chrome.com/docs/lighthouse/",
          note: "تدقيق أداء صفحات المتجر وإمكانية الوصول وSEO وأفضل الممارسات، وتحديد المشكلات التي تؤثر على سرعة التحميل وتجربة المستخدم.",
        },
        {
          id: "tool-26",
          title: "Google PageSpeed Insights",
          year: 2013,
          url: "https://pagespeed.web.dev/",
          note: "تحليل سرعة صفحات المتجر ومؤشرات Core Web Vitals باستخدام بيانات المستخدمين الفعلية وبيانات الاختبار المعملي، وتحديد فرص تحسين الأداء.",
        },
        {
          id: "tool-27",
          title: "GTmetrix",
          year: 2010,
          url: "https://gtmetrix.com/",
          note: "تحليل سرعة تحميل صفحات Shopify ومراجعة Waterfall وملفات الصور والسكريبتات والعناصر التي تؤثر على أداء المتجر.",
        },
        {
          id: "tool-28",
          title: "Google Search Console",
          year: 2006,
          url: "https://search.google.com/search-console/",
          note: "متابعة ظهور متجر Shopify في نتائج البحث ومراجعة الفهرسة والزحف وتقارير Core Web Vitals ومشكلات الصفحات وبيانات Sitemap.",
        },
        {
          id: "tool-29",
          title: "Google Analytics 4",
          year: 2020,
          url: "https://analytics.google.com/",
          note: "تحليل زيارات المتجر وسلوك المستخدمين ومصادر الزيارات وعمليات الشراء، ومراجعة Ecommerce Events لفهم أداء صفحات المنتجات ومسار التحويل.",
        },
        {
          id: "tool-30",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة أكواد التتبع وأحداث التجارة الإلكترونية وربط أدوات التحليل والتسويق، مع اختبار Tags وTriggers وData Layer قبل نشر التعديلات.",
        },
        {
          id: "tool-31",
          title: "Google Merchant Center",
          year: 2010,
          url: "https://merchants.google.com/",
          note: "إدارة بيانات المنتجات ومزامنتها مع خدمات Google Shopping، ومراجعة Product Feeds والأسعار والتوفر وسياسات عرض المنتجات.",
        },
        {
          id: "tool-32",
          title: "Shopify Dev Dashboard",
          year: 2024,
          url: "https://dev.shopify.com/dashboard",
          note: "لوحة المطورين الحالية لإدارة تطبيقات Shopify وإعداداتها وبيئات التطوير وعمليات التطوير والنشر، ومتابعة إعدادات التطبيق بدل الاعتماد على واجهات الشركاء القديمة لكل المهام.",
        },
        {
          id: "tool-33",
          title: "Shopify API Documentation",
          year: 2009,
          url: "https://shopify.dev/docs/api",
          note: "المرجع الرسمي لفهم Shopify Admin API وStorefront API وGraphQL وREST والمصادقة والصلاحيات والموارد المتاحة للتطبيقات.",
        },
        {
          id: "tool-34",
          title: "Shopify Liquid Documentation",
          year: 2006,
          url: "https://shopify.dev/docs/api/liquid",
          note: "المرجع الرسمي للغة Liquid، ويُستخدم لفهم Objects وTags وFilters وTheme Architecture وطرق عرض بيانات المتجر داخل القوالب.",
        },
        {
          id: "tool-35",
          title: "Shopify Hydrogen",
          year: 2021,
          url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
          note: "إطار Shopify لبناء Headless Commerce Storefronts باستخدام React، مع مكونات وأدوات للتعامل مع بيانات المنتجات والسلة والـ Storefront API.",
        },
        {
          id: "tool-36",
          title: "Shopify Oxygen",
          year: 2022,
          url: "https://shopify.dev/docs/storefronts/headless/hydrogen/deployments",
          note: "منصة Shopify لاستضافة ونشر Hydrogen Storefronts وإدارة بيئات النشر المرتبطة بتطبيقات Headless Commerce.",
        },
        {
          id: "tool-37",
          title: "Remix",
          year: 2021,
          url: "https://remix.run/",
          note: "إطار React ارتبط بتطوير Shopify Apps، لكن المسار الحديث للمشروعات الجديدة يعتمد على React Router Framework Mode؛ لذلك يُهم فهم Remix عند صيانة المشروعات القائمة ومراجعة القوالب القديمة.",
        },
        {
          id: "tool-38",
          title: "React Router",
          year: 2014,
          url: "https://reactrouter.com/",
          note: "إدارة Routing والتنقل والـ Loaders وActions داخل تطبيقات React، ويُستخدم في قوالب Shopify App الحديثة المبنية على React Router.",
        },
        {
          id: "tool-39",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "إنشاء بيئات تطوير واختبار معزولة لمشروعات Shopify Apps والخدمات الخلفية، وتوحيد إعدادات التشغيل بين أجهزة المطورين وبيئات النشر.",
        },
        {
          id: "tool-40",
          title: "Cloudflare",
          year: 2009,
          url: "https://www.cloudflare.com/",
          note: "استخدام خدمات DNS والأمان والأداء في البنية التقنية المناسبة، خصوصًا للخدمات الخارجية وواجهات التطبيقات والنطاقات المخصصة. لا يحل محل استضافة Shopify الأساسية للمتجر.",
        },
        {
          id: "tool-41",
          title: "Vercel",
          year: 2015,
          url: "https://vercel.com/",
          note: "نشر واستضافة تطبيقات الويب والواجهات المخصصة وHeadless Commerce، مع Preview Deployments وEnvironment Variables وربط Git Repositories.",
        },
        {
          id: "tool-42",
          title: "Netlify",
          year: 2014,
          url: "https://www.netlify.com/",
          note: "نشر واستضافة واجهات الويب والمواقع المخصصة ومشروعات التجارة الإلكترونية، مع Build Pipelines وDeploy Previews وإدارة Environment Variables.",
        },
        {
          id: "tool-43",
          title: "Sentry",
          year: 2012,
          url: "https://sentry.io/",
          note: "مراقبة أخطاء JavaScript والتطبيقات واكتشاف Exceptions ومشكلات الأداء بعد النشر، مع تتبع تفاصيل الخطأ والبيئة التي ظهر فيها.",
        },
        {
          id: "tool-44",
          title: "Jest",
          year: 2014,
          url: "https://jestjs.io/",
          note: "اختبار وظائف JavaScript والتحقق من صحة منطق التطبيقات والمكونات البرمجية، وكتابة Unit Tests وIntegration Tests.",
        },
        {
          id: "tool-45",
          title: "Playwright",
          year: 2020,
          url: "https://playwright.dev/",
          note: "تنفيذ اختبارات End-to-End للتأكد من عمل صفحات المتجر وسيناريوهات البحث والتنقل واختيار المنتجات وإضافتها إلى السلة، مع دعم متصفحات متعددة.",
        },
        {
          id: "tool-46",
          title: "Shopify CLI Theme Development",
          year: 2020,
          url: "https://shopify.dev/docs/storefronts/themes/tools/cli",
          note: "استخدام Shopify CLI لتشغيل Theme محليًا ومعاينة التغييرات على Development Theme واختبار التعديلات ورفع القالب إلى المتجر دون نشره مباشرة على العملاء.",
        },
        {
          id: "tool-47",
          title: "Shopify Changelog",
          year: 2020,
          url: "https://shopify.dev/changelog",
          note: "متابعة تحديثات Shopify APIs وميزات المنصة والتغييرات التي قد تؤثر على مشروعات Themes وApps وHydrogen، ومراجعة التغييرات قبل تحديث التطبيقات.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد AI لتحليل متطلبات المتجر وكتابة Liquid وJavaScript وCSS وGraphQL، وشرح Shopify APIs واقتراح حلول لمشكلات Themes وApps، وإنشاء Test Cases لسيناريوهات الشراء. يجب مراجعة الكود واختباره على Development Store قبل نشره.",
        },
        {
          id: "ai-2",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل ملفات Shopify Theme وLiquid وJavaScript، ومراجعة بنية المشروعات الكبيرة واقتراح تعديلات على Sections وSnippets وAPI Integrations، وشرح الأخطاء البرمجية وتوثيق الحلول.",
        },
        {
          id: "ai-3",
          title: "Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "مساعد AI لتحليل توثيق Shopify وLiquid وواجهات APIs، وكتابة الأكواد وتوليد أفكار لتحسين تجربة المتجر ومراجعة مشكلات الأداء والـ SEO.",
        },
        {
          id: "ai-4",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي داخل IDE لاقتراح Liquid وJavaScript وReact وGraphQL، وكتابة Functions وTests وشرح الأكواد وإكمال التعديلات أثناء تطوير Themes وApps.",
        },
        {
          id: "ai-5",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "AI Code Editor يفهم ملفات Shopify Project ويبحث داخل Theme أو App Repository ويقترح تعديلات متعددة الملفات، ويساعد في بناء Sections وSnippets وAPI Integrations وتشغيل أوامر الاختبار.",
        },
        {
          id: "ai-6",
          title: "Shopify Magic",
          year: 2023,
          url: "https://www.shopify.com/magic",
          note: "مجموعة إمكانيات AI مدمجة في Shopify تساعد في إنشاء محتوى المنتجات والصور وبعض عناصر المتجر والتسويق، وتفيد المطور في فهم الإمكانيات التي يمكن أن يستفيد منها التاجر داخل لوحة التحكم.",
        },
        {
          id: "ai-7",
          title: "Shopify Sidekick",
          year: 2024,
          url: "https://help.shopify.com/en/manual/ai-powered-tools/sidekick",
          note: "مساعد AI مدمج في Shopify Admin لفهم بيانات المتجر والإجابة عن الأسئلة ومساعدة التاجر في تنفيذ مهام إدارية وإنشاء بعض التطبيقات والـ Workflows. هو بالأساس مساعد للتاجر وليس بديلًا عن بيئة تطوير Shopify Themes.",
        },
        {
          id: "ai-8",
          title: "Shopify AI Toolkit",
          year: 2026,
          url: "https://shopify.dev/docs/api/ai-toolkit",
          note: "أداة Shopify الرسمية لربط AI Coding Agents بتوثيق المطورين وAPI Schemas وShopify CLI وعمليات التحقق من Liquid وGraphQL وExtensions. تساعد الـAgent على كتابة كود متوافق مع Shopify بدل الاعتماد على معلومات قديمة أو تخمينات.",
        },
        {
          id: "ai-9",
          title: "Claude Code + Shopify AI Toolkit",
          year: 2026,
          url: "https://code.claude.com/",
          note: "Coding Agent يعمل من Terminal ويفهم Shopify Repository، ويمكن ربطه بـ Shopify AI Toolkit للوصول إلى التوثيق الرسمي وAPI Schemas والتحقق من الكود، وتنفيذ تعديلات على Themes وApps وتشغيل أوامر الاختبار.",
        },
        {
          id: "ai-10",
          title: "OpenAI Codex + Shopify AI Toolkit",
          year: 2026,
          url: "https://openai.com/codex/",
          note: "Coding Agent لتنفيذ مهام تطوير Shopify داخل Codebase، مثل إنشاء Theme Sections وكتابة Liquid وGraphQL وتعديل ملفات التطبيقات وتشغيل الاختبارات. يمكن ربطه بـ Shopify AI Toolkit للحصول على سياق Shopify الرسمي والتحقق من التنفيذ.",
        },
        {
          id: "ai-11",
          title: "Cursor + Shopify AI Toolkit",
          year: 2026,
          url: "https://cursor.com/",
          note: "استخدام Cursor مع Shopify AI Toolkit لفهم المشروع والوصول إلى وثائق Shopify وAPI Schemas والتحقق من Liquid وGraphQL، ثم تنفيذ التعديلات ومراجعتها داخل IDE.",
        },
        {
          id: "ai-12",
          title: "Antigravity + Shopify AI Toolkit",
          year: 2026,
          url: "https://antigravity.google/",
          note: "بيئة تطوير مدعومة بـAI Agents يمكن ربطها بـShopify AI Toolkit لمساعدة المطور في بناء Shopify Apps وThemes، وفهم توثيق المنصة وتشغيل مهام التطوير والتحقق من النتائج.",
        },
        {
          id: "ai-13",
          title: "Visual Studio Code Agent Mode + Shopify AI Toolkit",
          year: 2026,
          url: "https://code.visualstudio.com/",
          note: "استخدام Agent Mode داخل VS Code مع Shopify AI Toolkit لتحليل ملفات المشروع وتنفيذ تغييرات متعددة الملفات وكتابة الأكواد والبحث في توثيق Shopify والتحقق من بعض أخطاء التنفيذ.",
        },
        {
          id: "ai-14",
          title: "Shopify AI Toolkit Skills",
          year: 2026,
          url: "https://github.com/Shopify/shopify-ai-toolkit",
          note: "مجموعة Shopify-specific Skills تساعد Coding Agents على اتباع إرشادات تطوير Themes وApps واستخدام APIs وCLI بصورة صحيحة. تُستخدم مع أدوات AI المدعومة بدل كتابة تعليمات Shopify من الصفر في كل مهمة.",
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

      aiAssisted: {
        research: {
          title: "AI Shopify Development Research",
          description:
            "استخدام AI للبحث في Shopify Ecosystem وفهم Themes وLiquid وApps وAdmin GraphQL API وHydrogen وCheckout Extensibility وShopify Functions واختيار الحلول المناسبة للمشروع.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Shopify Development Architecture",
              url: "https://chatgpt.com/",
              note: "يستخدم ChatGPT أوClaude لتحليل متطلبات المشروع وتحديد هل الحل يحتاج إلى Shopify Theme Customization أوCustom App أوThird-Party App Integration أوHeadless Commerce، مع تحديد المكونات التقنية المطلوبة.",
            },
            {
              id: "ai-research-2",
              title: "Research Shopify Liquid & Theme Architecture",
              url: "https://shopify.dev/docs/api/liquid",
              note: "يستخدم AI لفهم Liquid Objects وTags وFilters وSections وBlocks وTemplates وJSON Templates، والبحث عن الطرق الصحيحة لعرض بيانات المنتجات والمجموعات والصفحات داخل Shopify Theme.",
            },
            {
              id: "ai-research-3",
              title: "Research Shopify Theme Development",
              url: "https://shopify.dev/docs/storefronts/themes",
              note: "يستخدم AI للبحث في Theme Architecture وDawn Theme وTheme Editor وSection Schema وTheme Settings وShopify CLI، وتحديد أفضل طريقة لتنفيذ التخصيصات المطلوبة.",
            },
            {
              id: "ai-research-4",
              title: "Research Shopify Admin GraphQL API",
              url: "https://shopify.dev/docs/api/admin-graphql",
              note: "يستخدم AI للبحث في Admin GraphQL API وQueries وMutations وWebhooks وPagination وRate Limits، وفهم كيفية إدارة Products وOrders وCustomers وInventory وMetafields.",
            },
            {
              id: "ai-research-5",
              title: "Research Shopify App Development",
              url: "https://shopify.dev/docs/apps",
              note: "يستخدم Perplexity أوChatGPT للبحث في Shopify App Architecture وApp Extensions وEmbedded Apps وApp Configuration وOAuth، ومقارنة طرق بناء Custom Apps حسب احتياجات التاجر.",
            },
            {
              id: "ai-research-6",
              title: "Research Hydrogen & Headless Commerce",
              url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
              note: "يستخدم AI لفهم Hydrogen وReact Router وStorefront API وOxygen وHeadless Architecture، ومقارنة بناء Storefront باستخدام Shopify Themes مقابل واجهة Frontend مستقلة.",
            },
            {
              id: "ai-research-7",
              title: "Research Shopify Checkout Extensibility",
              url: "https://shopify.dev/docs/apps/build/checkout",
              note: "يستخدم AI للبحث في Checkout UI Extensions وCheckout Branding وCustomer Account Extensions والقيود الخاصة بتخصيص Checkout، واختيار الحلول المتوافقة مع Shopify Platform.",
            },
            {
              id: "ai-research-8",
              title: "Research Shopify Functions",
              url: "https://shopify.dev/docs/api/functions",
              note: "يستخدم AI لفهم Shopify Functions واستخداماتها في Discounts وDelivery Customization وCart and Checkout Validation وPayment Customization، وتحديد متى تكون Function مناسبة بدلًا من App Backend Logic.",
            },
            {
              id: "ai-research-9",
              title: "Research Shopify AI Development Tools",
              url: "https://shopify.dev/docs/api/ai-toolkit",
              note: "يستخدم AI للبحث في Shopify AI Toolkit وDev MCP Server وAgent Skills، وفهم كيفية ربط Coding Agents بوثائق Shopify وAPI Schemas وCLI وCode Validation.",
            },
            {
              id: "ai-research-10",
              title: "Research AI-Powered Shopify Store Management",
              url: "https://help.shopify.com/en/manual/ai-powered-tools/sidekick",
              note: "يبحث في Shopify Sidekick وShopify Magic لفهم إمكانيات إنشاء المحتوى وتحليل بيانات المتجر وتنفيذ المهام الإدارية وتخصيص بعض إعدادات المتجر باستخدام اللغة الطبيعية، مع التمييز بين أدوات التاجر وأدوات تطوير البرمجيات.",
            },
          ],
        },

        analysis: {
          title: "AI-Powered Shopify Development Analysis",
          description:
            "استخدام AI لتحليل Shopify Themes وLiquid Code وApps وGraphQL Requests وCheckout Extensions وPerformance وSecurity واكتشاف المشكلات التقنية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Shopify Theme Codebase",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor لتحليل ملفات Shopify Theme وفهم Liquid Templates وSections وSnippets وAssets وJSON Templates وTheme Settings، وتحديد الملفات المرتبطة بالوظائف المطلوب تعديلها.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Liquid Code & Theme Errors",
              url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
              note: "يستخدم AI لتحليل Liquid Code وTheme Check Results واكتشاف أخطاء Syntax وDeprecated Patterns ومشكلات Theme Architecture، واقتراح إصلاحات متوافقة مع Shopify Theme Standards.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Storefront UI & UX",
              url: "https://chatgpt.com/",
              note: "يستخدم AI لتحليل صور صفحات المتجر ومقارنتها بتصميمات Figma، واكتشاف مشكلات Product Cards وNavigation وCollection Pages وCart وResponsive Layout وRTL وVisual Consistency.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Shopify GraphQL Requests",
              url: "https://shopify.dev/docs/api/admin-graphql",
              note: "يستخدم AI لتحليل GraphQL Queries وMutations وVariables وResponse Errors، واكتشاف مشكلات Invalid Fields وMissing Scopes وPagination وRate Limits وData Mapping.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Shopify App Architecture",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor لتحليل App Routes وBackend Services وDatabase Models وApp Extensions وAuthentication Flow وDependencies، وتحديد نقاط الضعف في Architecture وMaintainability.",
            },
            {
              id: "ai-analysis-6",
              title: "Analyze Shopify App Security",
              url: "https://shopify.dev/docs/apps/build/security",
              note: "يستخدم AI لمراجعة OAuth وSession Tokens وAccess Scopes وWebhook Verification وCustomer Data Access وSecrets Management، واكتشاف مخاطر Authentication وAuthorization وSensitive Data Exposure.",
            },
            {
              id: "ai-analysis-7",
              title: "Analyze Checkout Extension Behavior",
              url: "https://shopify.dev/docs/apps/build/checkout",
              note: "يستخدم AI لتحليل Checkout UI Extension Code وExtension Targets وAPI Availability وValidation Rules، والتأكد من أن الوظائف المطلوبة متوافقة مع Checkout Extensibility.",
            },
            {
              id: "ai-analysis-8",
              title: "Analyze Shopify Store Performance",
              url: "https://pagespeed.web.dev/",
              note: "يستخدم AI لتحليل Lighthouse Reports وCore Web Vitals وJavaScript Execution وImage Loading وThird-Party Scripts وApp Impact، وتحديد أسباب بطء المتجر وأولويات التحسين.",
            },
            {
              id: "ai-analysis-9",
              title: "Analyze Hydrogen Storefront",
              url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
              note: "يستخدم AI لتحليل React Components وLoaders وActions وStorefront API Requests وCaching وRendering، واكتشاف مشكلات الأداء والبيانات والتنقل في Headless Storefront.",
            },
            {
              id: "ai-analysis-10",
              title: "Analyze Shopify Production Errors",
              url: "https://sentry.io/",
              note: "يستخدم Sentry مع AI لتحليل JavaScript Exceptions وBackend Errors وFailed API Requests وStack Traces، وتحديد Root Causes وتأثير الأخطاء على تجربة التسوق.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Shopify Development",
          description:
            "استخدام AI لتطوير Shopify Themes وLiquid Components وCustom Apps وGraphQL Integrations وHydrogen Storefronts وCheckout Extensions والاختبارات.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Shopify Liquid Sections",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor أوGitHub Copilot لإنشاء Liquid Sections وBlocks وSchema Settings قابلة للتحكم من Shopify Theme Editor، مثل Hero Banners وProduct Grids وTestimonials وCustom Content Sections.",
            },
            {
              id: "ai-production-2",
              title: "Generate Shopify Theme Components",
              url: "https://shopify.dev/docs/storefronts/themes",
              note: "يستخدم AI لتطوير Snippets وTemplates وJSON Templates وTheme Assets وReusable Components، مع الالتزام ببنية Shopify Theme وتنظيم الكود بطريقة تسهل صيانته.",
            },
            {
              id: "ai-production-3",
              title: "Generate Product Page Customizations",
              url: "https://shopify.dev/docs/storefronts/themes/architecture/templates/product",
              note: "يستخدم AI لإنشاء Product Page Components لعرض Product Media وVariants وPricing وMetafields وProduct Recommendations وPurchase Controls، مع مراعاة Shopify Product Data Structure.",
            },
            {
              id: "ai-production-4",
              title: "Generate Shopify Cart Functionality",
              url: "https://shopify.dev/docs/api/ajax/reference/cart",
              note: "يستخدم AI لكتابة JavaScript وLiquid Code للتعامل مع Cart Operations مثل Add to Cart وUpdate Quantity وRemove Items وCart Drawer وCart Notifications باستخدام Shopify Cart API.",
            },
            {
              id: "ai-production-5",
              title: "Generate Shopify Admin GraphQL Integrations",
              url: "https://shopify.dev/docs/api/admin-graphql",
              note: "يستخدم Claude Code أوCursor لإنشاء GraphQL Queries وMutations للتعامل مع Products وOrders وCustomers وInventory وMetafields، مع مراجعة API Version وScopes وResponse Handling.",
            },
            {
              id: "ai-production-6",
              title: "Generate Shopify Custom App Backend",
              url: "https://shopify.dev/docs/apps",
              note: "يستخدم AI لإنشاء Backend Modules لإدارة Shopify Sessions وAuthentication وDatabase Models وBusiness Logic وAdmin API Clients وWebhook Processing داخل Custom App.",
            },
            {
              id: "ai-production-7",
              title: "Generate Shopify App Extensions",
              url: "https://shopify.dev/docs/apps/build",
              note: "يستخدم AI لإنشاء App Extensions حسب نوع الوظيفة المطلوبة، مثل Admin UI Extensions وCustomer Account Extensions وCheckout UI Extensions وTheme App Extensions، مع الالتزام بواجهات Shopify Extension APIs.",
            },
            {
              id: "ai-production-8",
              title: "Generate Shopify Functions Logic",
              url: "https://shopify.dev/docs/api/functions",
              note: "يستخدم AI للمساعدة في كتابة Shopify Functions لمنطق Discounts وCart and Checkout Validation وDelivery Customization، مع مراجعة Function Input وOutput Schemas واختبار النتائج قبل النشر.",
            },
            {
              id: "ai-production-9",
              title: "Generate Hydrogen React Components",
              url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
              note: "يستخدم AI لتطوير React Components وRoutes وLoaders وActions وStorefront API Integrations لبناء Headless Storefronts باستخدام Hydrogen وReact Router.",
            },
            {
              id: "ai-production-10",
              title: "Generate Shopify Checkout Extensions",
              url: "https://shopify.dev/docs/apps/build/checkout",
              note: "يستخدم AI لإنشاء Checkout UI Extensions وواجهة تفاعلية للوظائف المسموح بها داخل Checkout، مع مراجعة Extension Targets وAvailable APIs وCompatibility Requirements.",
            },
            {
              id: "ai-production-11",
              title: "Generate Shopify Automated Tests",
              url: "https://playwright.dev/",
              note: "يستخدم AI لإنشاء Playwright Tests لاختبار Storefront Navigation وProduct Variants وCart وCheckout Entry Points وSearch وUser Journeys، مع استخدام Test Store وبيانات اختبار مناسبة.",
            },
            {
              id: "ai-production-12",
              title: "Generate Shopify App Documentation",
              url: "https://shopify.dev/docs/apps",
              note: "يستخدم AI لإعداد Technical Documentation تشمل App Architecture وAPI Integrations وOAuth Scopes وWebhook Events وExtension Configuration وDeployment Instructions، مع مراجعة المعلومات مقابل التنفيذ الفعلي.",
            },
          ],
        },

        automation: {
          title: "Shopify Development Automation",
          description:
            "ربط AI مع Shopify CLI وGitHub وCI/CD وGraphQL وWebhooks وMonitoring Tools لأتمتة الاختبارات ومراجعة الكود وإدارة الإصدارات والتكاملات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Shopify Code Reviews",
              url: "https://www.coderabbit.ai/",
              note: "يستخدم CodeRabbit لمراجعة Pull Requests الخاصة بـLiquid وJavaScript وTypeScript وReact وGraphQL، واكتشاف Bugs وSecurity Issues وCode Duplication ومشكلات Maintainability قبل دمج التعديلات.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Shopify Theme Validation",
              url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
              note: "يربط Theme Check مع GitHub Actions لفحص Liquid Templates وTheme Files تلقائيًا عند كل Pull Request، واكتشاف أخطاء القوالب والممارسات غير المتوافقة قبل النشر.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Shopify Theme Deployment",
              url: "https://shopify.dev/docs/storefronts/themes/tools/cli",
              note: "يستخدم Shopify CLI وGitHub Actions لتنظيم Theme Validation وBuild Checks وDevelopment Theme Previews، وتجهيز نشر التعديلات بعد موافقة الفريق.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Shopify App Testing",
              url: "https://docs.github.com/en/actions",
              note: "يربط GitHub Actions مع Unit Tests وIntegration Tests وPlaywright Tests لتشغيل الاختبارات تلقائيًا عند تحديث App Code أوExtensions أوBackend Services.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Shopify GraphQL Testing",
              url: "https://www.postman.com/",
              note: "يستخدم Postman أوGraphQL Test Scripts لتشغيل Queries وMutations واختبار Authentication وScopes وResponse Schemas وPagination وError Handling بصورة متكررة.",
            },
            {
              id: "ai-automation-6",
              title: "Automate Shopify Webhook Workflows",
              url: "https://shopify.dev/docs/apps/build/webhooks",
              note: "يربط Shopify Webhooks مع Backend Workers أوn8n لتنفيذ Workflows عند حدوث Order Events وProduct Updates وCustomer Events، مع التحقق من Webhook Signatures وتنفيذ Idempotency ومعالجة Retries.",
            },
            {
              id: "ai-automation-7",
              title: "Automate Shopify Store Integrations",
              url: "https://n8n.io/",
              note: "يستخدم n8n لربط Shopify مع CRM وERP وEmail Marketing وShipping Systems وInventory Platforms، ومزامنة البيانات باستخدام APIs وWebhooks ومراقبة فشل عمليات التكامل.",
            },
            {
              id: "ai-automation-8",
              title: "Automate Shopify Performance Monitoring",
              url: "https://sentry.io/",
              note: "يربط Sentry وPerformance Monitoring مع Shopify Apps وHeadless Storefronts لمتابعة Errors وSlow Transactions وFailed API Requests، وإرسال تنبيهات عند ظهور مشكلات مؤثرة.",
            },
            {
              id: "ai-automation-9",
              title: "Automate Shopify App Security Checks",
              url: "https://github.com/features/security",
              note: "يستخدم Dependabot وGitHub Code Security لمراجعة Dependencies وVulnerabilities داخل Shopify App وHydrogen Projects، وتجهيز Security Updates لمراجعتها قبل الدمج.",
            },
            {
              id: "ai-automation-10",
              title: "Automate Shopify Release Documentation",
              url: "https://github.com/features/actions",
              note: "يربط GitHub Actions مع GitHub API وLLM APIs لتجميع Commits وPull Requests وTest Results وإعداد Release Notes وDeployment Reports، مع مراجعة المطور قبل اعتمادها.",
            },
            {
              id: "ai-automation-11",
              title: "Automate Shopify App Quality Review",
              url: "https://shopify.dev/docs/api/ai-toolkit",
              note: "يستخدم Shopify AI Toolkit لمساعدة Coding Agents في مراجعة Shopify App Code مقابل متطلبات App Store، والتحقق من بعض إعدادات Extensions وAPI Schemas قبل إرسال التطبيق للمراجعة الرسمية.",
            },
            {
              id: "ai-automation-12",
              title: "Automate Shopify Merchant Workflows",
              url: "https://help.shopify.com/en/manual/shopify-flow",
              note: "يستخدم Shopify Flow وSidekick لبناء Workflows لأتمتة عمليات المتجر مثل Order Tagging وNotifications وFulfillment Tasks، مع اختبار الشروط والإجراءات قبل تفعيلها.",
            },
          ],
        },

        appBuilder: {
          title: "AI Shopify Store & App Builders",
          description:
            "استخدام AI Builders لإنشاء Shopify Storefronts وReact Interfaces وCustom Apps وAdmin Dashboards وHeadless Commerce Prototypes، ثم ربطها رسميًا بمنصة Shopify.",
          days: [
            {
              id: "ai-builder-1",
              title: "Build Shopify Storefront UI with v0",
              url: "https://v0.app/",
              note: "يستخدم v0 لتوليد React وNext.js Interfaces مثل Homepage وProduct Details وCollection Pages وCart Interfaces، ثم يحول المطور التصميم إلى Shopify Theme باستخدام Liquid أويبني Headless Storefront وفقًا للمشروع.",
            },
            {
              id: "ai-builder-2",
              title: "Build Shopify Companion Apps with Lovable",
              url: "https://lovable.dev/",
              note: "يستخدم Lovable لإنشاء React Applications وMerchant Dashboards وAdmin Interfaces وIntegration Prototypes، ويمكن ربط التطبيق بـShopify باستخدام Backend APIs وOAuth وAdmin GraphQL API بعد مراجعة الأمان والصلاحيات.",
            },
            {
              id: "ai-builder-3",
              title: "Build Shopify Apps with Bolt",
              url: "https://bolt.new/",
              note: "يستخدم Bolt.new لتوليد Full Stack Web App Prototypes تشمل React UI وBackend Logic وDatabase Models، ثم يخصص المطور Shopify App Configuration وOAuth وAdmin API Integrations وWebhook Processing.",
            },
            {
              id: "ai-builder-4",
              title: "Build Shopify Apps with Replit Agent",
              url: "https://replit.com/ai",
              note: "يستخدم Replit Agent لإنشاء تطبيقات ويب أولية تشمل Merchant Dashboards وProduct Management Interfaces وReporting Tools وBackend Services، ثم يضيف المطور Shopify Authentication وGraphQL Integrations ويختبر التطبيق على Development Store.",
            },
            {
              id: "ai-builder-5",
              title: "Build Shopify Themes with Cursor",
              url: "https://www.cursor.com/",
              note: "يستخدم Cursor Agent لإنشاء وتعديل Shopify Theme Files من خلال Prompts مرتبطة بملفات المشروع، وتنفيذ Liquid Sections وSnippets وTheme Settings وJavaScript Interactions مع تشغيل Theme Locally ومراجعة النتائج.",
            },
            {
              id: "ai-builder-6",
              title: "Build Shopify Projects with Shopify AI Toolkit",
              url: "https://shopify.dev/docs/api/ai-toolkit",
              note: "يربط Shopify AI Toolkit أدوات مثل Claude Code وCodex وCursor بوثائق Shopify وAPI Schemas وCLI وValidation Tools، ويستخدمها لإنشاء Themes وApps وExtensions وGraphQL Integrations مع مراجعة الكود والنتائج.",
            },
            {
              id: "ai-builder-7",
              title: "Build Hydrogen Headless Storefronts",
              url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
              note: "يستخدم Claude Code أوCursor مع Shopify AI Toolkit لإنشاء Hydrogen Storefronts باستخدام React وReact Router وStorefront API، وبناء Product Pages وCollections وCart وCustomer Experiences.",
            },
            {
              id: "ai-builder-8",
              title: "Build Shopify Merchant Admin Dashboards",
              url: "https://polaris.shopify.com/",
              note: "يستخدم AI Coding Agents مع Shopify Polaris لبناء Embedded Admin Interfaces وSettings Pages وReports وMerchant Tools، مع استخدام Polaris Components وShopify App Bridge بما يتوافق مع تجربة Shopify Admin.",
            },
            {
              id: "ai-builder-9",
              title: "Build Shopify Checkout Extensions",
              url: "https://shopify.dev/docs/apps/build/checkout",
              note: "يستخدم Shopify AI Toolkit مع Coding Agents لتوليد Checkout UI Extension Prototypes، وتنفيذ الوظائف المسموح بها داخل Checkout باستخدام Extension APIs وReact، ثم اختبارها على Development Store.",
            },
            {
              id: "ai-builder-10",
              title: "Build Shopify Integration Workflows",
              url: "https://n8n.io/",
              note: "يستخدم n8n لبناء Integration Workflows تربط Shopify مع CRM وERP وShipping وMarketing Services، وتنفذ عمليات Data Synchronization وNotifications وOrder Processing باستخدام APIs وWebhooks.",
            },
            {
              id: "ai-builder-11",
              title: "Build Shopify Store Management Workflows with Sidekick",
              url: "https://help.shopify.com/en/manual/ai-powered-tools/sidekick",
              note: "يستخدم التاجر Sidekick للمساعدة في إدارة المتجر وتحليل بياناته وإنشاء محتوى وتنفيذ بعض التعديلات والمهام الإدارية باللغة الطبيعية، بينما يحدد Shopify Developer متى يحتاج الطلب إلى Theme Code أوCustom App بدلًا من إعداد إداري.",
            },
            {
              id: "ai-builder-12",
              title: "Test AI-Generated Shopify Applications",
              url: "https://playwright.dev/",
              note: "يستخدم Playwright لاختبار Storefront UI وMerchant Dashboards وProduct Workflows وCart وNavigation وEmbedded App Interfaces، بالإضافة إلى Postman لاختبار GraphQL وREST Integrations قبل تسليم التطبيق.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Shopify Development Agent",
          description:
            "استخدام Coding Agent لديه صلاحية قراءة ملفات المشروع وتعديلها وتشغيل Terminal وShopify CLI وTests، مع Shopify AI Toolkit لتوفير سياق موثوق حول Shopify APIs وLiquid وExtensions.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Configure Shopify AI Coding Agent",
              url: "https://shopify.dev/docs/api/ai-toolkit",
              note: "يثبت Shopify AI Toolkit داخل Claude Code أوCodex أوCursor، ويربط Coding Agent بوثائق Shopify وAPI Schemas وCLI وCode Validation، ثم يختبر قدرته على البحث في التوثيق قبل تنفيذ المهام.",
            },
            {
              id: "ai-agent-single-2",
              title: "Delegate Shopify Theme Analysis",
              url: "https://www.anthropic.com/claude-code",
              note: "يفوض Claude Code أوCursor Agent بقراءة Theme Files وتحليل Liquid Templates وSections وSnippets وAssets وTheme Settings، وتجهيز قائمة بالملفات والتبعيات المتأثرة بالمهمة.",
            },
            {
              id: "ai-agent-single-3",
              title: "Delegate Complete Shopify Theme Customization",
              url: "https://www.cursor.com/",
              note: "يطلب من Coding Agent تنفيذ Theme Customization تشمل Liquid Sections وJSON Templates وCSS وJavaScript وProduct Page Components، ثم تشغيل Shopify CLI لمراجعة القالب محليًا واختبار التعديلات.",
            },
            {
              id: "ai-agent-single-4",
              title: "Delegate Shopify App Development",
              url: "https://shopify.dev/docs/apps",
              note: "يفوض Claude Code أوCodex بإنشاء Shopify App باستخدام Shopify CLI، وتنفيذ App Routes وBackend Services وDatabase Models وAdmin API Clients وEmbedded Admin UI.",
            },
            {
              id: "ai-agent-single-5",
              title: "Delegate Admin GraphQL Integration",
              url: "https://shopify.dev/docs/api/admin-graphql",
              note: "يطلب من Agent إنشاء GraphQL Queries وMutations لإدارة Products وOrders وCustomers وInventory وMetafields، مع التحقق من Schema وAPI Version وRequired Scopes.",
            },
            {
              id: "ai-agent-single-6",
              title: "Delegate OAuth & Webhook Implementation",
              url: "https://shopify.dev/docs/apps/build/security",
              note: "يفوض Coding Agent بتنفيذ Authentication وSession Management وWebhook Handlers وSignature Verification وIdempotency، مع حفظ Credentials بصورة آمنة واختبار حالات فشل الاتصال.",
            },
            {
              id: "ai-agent-single-7",
              title: "Delegate Shopify Functions Development",
              url: "https://shopify.dev/docs/api/functions",
              note: "يطلب من Agent إنشاء Shopify Functions للخصومات أوالشحن أوالتحقق من الطلبات، ومراجعة Input وOutput Schemas وتشغيل الاختبارات المحلية قبل نشر الوظائف.",
            },
            {
              id: "ai-agent-single-8",
              title: "Delegate Hydrogen Storefront Development",
              url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
              note: "يفوض Agent بإنشاء Hydrogen Routes وReact Components وLoaders وActions وStorefront API Integrations، ثم تشغيل الاختبارات وتحليل Rendering وCaching وPerformance.",
            },
            {
              id: "ai-agent-single-9",
              title: "Delegate Shopify App Extensions",
              url: "https://shopify.dev/docs/apps/build",
              note: "يطلب من Agent إنشاء Extension Scaffolding وExtension Components وConfiguration Files حسب نوع Extension المطلوب، والتحقق من توافق التنفيذ مع Shopify Extension APIs.",
            },
            {
              id: "ai-agent-single-10",
              title: "Delegate Shopify Testing & Debugging",
              url: "https://playwright.dev/",
              note: "يفوض Agent بتحليل Browser Errors وLiquid Errors وGraphQL Responses وBackend Logs، وإصلاح المشكلات وإنشاء Playwright Tests وUnit Tests وتشغيل Regression Testing.",
            },
            {
              id: "ai-agent-single-11",
              title: "Delegate Shopify Release Preparation",
              url: "https://shopify.dev/docs/api/shopify-cli",
              note: "يطلب من Coding Agent مراجعة Theme Check وApp Configuration وExtension Builds وTests وDocumentation وGit Changes، وتجهيز Release Checklist دون تنفيذ Production Deployment أوتغيير بيانات حساسة دون موافقة المطور.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Shopify Development Team",
          description:
            "تقسيم Shopify Development بين Agents متخصصة في البحث والتحليل والتنفيذ والمراجعة، وتنسيق العمل باستخدام LangGraph أوOrchestration Framework مشابه، مع الاستفادة من Shopify AI Toolkit لتقليل أخطاء التنفيذ الناتجة عن نقص معلومات المنصة.",
          agents: {
            researchAgent: {
              title: "Shopify Research Agent",
              description:
                "مسؤول عن تحليل متطلبات المشروع والبحث في Shopify Documentation وAPI Schemas وTheme Architecture وApp Extensions وتجهيز المراجع التقنية لفريق التنفيذ.",
              days: [
                {
                  id: "multi-research-1",
                  title: "Research Shopify Project Requirements",
                  url: "https://www.perplexity.ai/",
                  note: "يحلل متطلبات العميل ويحدد هل الحل يحتاج إلى Theme Customization أوCustom App أوHydrogen Storefront أوThird-Party Integration، ويجهز قائمة بالوظائف والقيود التقنية.",
                },
                {
                  id: "multi-research-2",
                  title: "Research Shopify Theme Architecture",
                  url: "https://shopify.dev/docs/storefronts/themes",
                  note: "يبحث في Shopify Documentation عن Liquid وSections وSnippets وTemplates وTheme Settings وTheme Check، ويحدد طرق التنفيذ المتوافقة مع بنية القالب.",
                },
                {
                  id: "multi-research-3",
                  title: "Research Shopify Apps & APIs",
                  url: "https://shopify.dev/docs/api",
                  note: "يجمع المعلومات المتعلقة بـAdmin GraphQL API وStorefront API وOAuth وWebhooks وScopes وRate Limits، ويحدد الـAPI Surfaces المناسبة لكل وظيفة.",
                },
                {
                  id: "multi-research-4",
                  title: "Research Hydrogen & Extensions",
                  url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
                  note: "يبحث في Hydrogen وCheckout Extensibility وShopify Functions وApp Extensions، ويجهز Technical References توضح متطلبات التنفيذ والقيود الخاصة بكل مسار.",
                },
                {
                  id: "multi-research-5",
                  title: "Research Shopify AI Toolkit",
                  url: "https://shopify.dev/docs/api/ai-toolkit",
                  note: "يحدد كيفية استخدام Shopify AI Toolkit وDev MCP Server وAgent Skills داخل بيئة التطوير، ويجهز تعليمات للـCoding Agents لاستخدام Shopify Documentation وSchema Validation.",
                },
              ],
            },

            analysisAgent: {
              title: "Shopify Analysis Agent",
              description:
                "مسؤول عن تحليل Source Code وAPI Contracts وTheme Architecture وSecurity وPerformance وتحديد Dependencies والمخاطر قبل تنفيذ التعديلات.",
              days: [
                {
                  id: "multi-analysis-1",
                  title: "Analyze Shopify Theme Codebase",
                  url: "https://www.cursor.com/",
                  note: "يفحص Liquid Templates وSections وSnippets وAssets وJSON Templates وTheme Settings، ويحدد التغييرات المطلوبة والملفات المتأثرة ومخاطر التعديل.",
                },
                {
                  id: "multi-analysis-2",
                  title: "Analyze Shopify App Architecture",
                  url: "https://shopify.dev/docs/apps",
                  note: "يحلل App Structure وBackend Modules وDatabase Models وAuthentication وApp Extensions وExternal Dependencies، ويجهز Architecture Recommendations قبل بدء التنفيذ.",
                },
                {
                  id: "multi-analysis-3",
                  title: "Analyze GraphQL Contracts & Scopes",
                  url: "https://shopify.dev/docs/api/admin-graphql",
                  note: "يراجع Queries وMutations وGraphQL Schemas وRequired Scopes وAPI Version وRate Limits، ويحدد أخطاء التصميم أوالصلاحيات أوالبيانات المتوقعة.",
                },
                {
                  id: "multi-analysis-4",
                  title: "Analyze Checkout & Functions Requirements",
                  url: "https://shopify.dev/docs/apps/build/checkout",
                  note: "يحلل متطلبات Checkout Customization وShopify Functions وExtension Targets، ويتأكد من أن الوظائف المطلوبة متاحة ضمن Shopify Extensibility Model.",
                },
                {
                  id: "multi-analysis-5",
                  title: "Analyze Security & Performance Risks",
                  url: "https://owasp.org/www-project-api-security/",
                  note: "يحلل OAuth وWebhook Verification وCustomer Data Access وThird-Party Scripts وStorefront Performance، ويحدد المخاطر والأولويات التي تحتاج إلى معالجة.",
                },
              ],
            },

            executionAgent: {
              title: "Shopify Execution Agent",
              description:
                "مسؤول عن تنفيذ Theme Customization وCustom Apps وGraphQL Integrations وHydrogen Storefronts وExtensions والاختبارات بناءً على نتائج البحث والتحليل.",
              days: [
                {
                  id: "multi-execution-1",
                  title: "Build Shopify Theme Components",
                  url: "https://www.cursor.com/",
                  note: "ينفذ Liquid Sections وSnippets وJSON Templates وTheme Settings وJavaScript Interactions، ويختبر المكونات داخل Shopify Development Theme.",
                },
                {
                  id: "multi-execution-2",
                  title: "Build Shopify Custom App",
                  url: "https://shopify.dev/docs/apps",
                  note: "ينشئ App Structure وBackend Services وDatabase Models وEmbedded Admin UI وMerchant Workflows باستخدام Shopify CLI والتقنيات المعتمدة للمشروع.",
                },
                {
                  id: "multi-execution-3",
                  title: "Implement GraphQL & Webhook Integrations",
                  url: "https://shopify.dev/docs/api/admin-graphql",
                  note: "ينفذ GraphQL Queries وMutations وWebhook Handlers للتعامل مع Products وOrders وCustomers وInventory، مع التحقق من الصلاحيات وصحة الأحداث ومنع تكرار المعالجة.",
                },
                {
                  id: "multi-execution-4",
                  title: "Build Shopify Checkout Extensions",
                  url: "https://shopify.dev/docs/apps/build/checkout",
                  note: "ينفذ Checkout UI Extensions وCustomer Account Extensions حسب متطلبات المشروع، ويختبر المكونات باستخدام Extension Development Environment.",
                },
                {
                  id: "multi-execution-5",
                  title: "Build Hydrogen Storefront",
                  url: "https://shopify.dev/docs/storefronts/headless/hydrogen",
                  note: "ينفذ React Routes وStorefront API Integrations وProduct Pages وCart Workflows وCaching Strategies داخل Hydrogen Headless Storefront.",
                },
                {
                  id: "multi-execution-6",
                  title: "Implement Automated Tests",
                  url: "https://playwright.dev/",
                  note: "ينشئ Playwright وUnit وIntegration Tests لاختبار Storefront وApp Interfaces وAPI Integrations وCritical User Journeys، ويجهز Test Reports للمرحلة التالية.",
                },
              ],
            },

            supervisorAgent: {
              title: "Shopify Development Supervisor Agent",
              description:
                "مسؤول عن تنسيق Agents ومراجعة توافق التنفيذ مع Shopify Documentation وAPI Schemas وSecurity Requirements وTest Results قبل اعتماد التعديلات.",
              days: [
                {
                  id: "multi-supervisor-1",
                  title: "Coordinate Multi-Agent Shopify Workflow",
                  url: "https://www.langchain.com/langgraph",
                  note: "يستخدم LangGraph لتنسيق Research وAnalysis وExecution Agents، وتمرير Technical Requirements وAPI References وImplementation Tasks وTest Results بين المراحل.",
                },
                {
                  id: "multi-supervisor-2",
                  title: "Validate Shopify Documentation Compliance",
                  url: "https://shopify.dev/docs/api/ai-toolkit",
                  note: "يراجع تنفيذ Agents باستخدام Shopify AI Toolkit وDeveloper Documentation وAPI Schema Validation، ويتأكد من عدم الاعتماد على Liquid Features أوGraphQL Fields أوExtension APIs غير مدعومة.",
                },
                {
                  id: "multi-supervisor-3",
                  title: "Review Shopify Theme Implementation",
                  url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
                  note: "يراجع Liquid Code وSections وTemplates وTheme Settings وTheme Check Results وResponsive Behavior، ويطلب إصلاح المخالفات قبل دمج التغييرات.",
                },
                {
                  id: "multi-supervisor-4",
                  title: "Review Shopify App Security",
                  url: "https://shopify.dev/docs/apps/build/security",
                  note: "يراجع OAuth وSession Management وAccess Scopes وWebhook Verification وCustomer Data Handling، ويتأكد من عدم كشف Secrets أوالسماح بوصول غير مصرح به.",
                },
                {
                  id: "multi-supervisor-5",
                  title: "Validate Shopify API Integrations",
                  url: "https://shopify.dev/docs/api/admin-graphql",
                  note: "يراجع GraphQL Requests وMutations وWebhook Events وAPI Responses وError Handling، ويتأكد من أن عمليات قراءة وتحديث بيانات المتاجر تنفذ وفقًا للصلاحيات المطلوبة.",
                },
                {
                  id: "multi-supervisor-6",
                  title: "Review Automated Test Results",
                  url: "https://playwright.dev/",
                  note: "يراجع Unit وIntegration وPlaywright Reports وScreenshots وLogs، ويتأكد من تغطية الوظائف الأساسية وعدم وجود Regression Failures غير معالجة.",
                },
                {
                  id: "multi-supervisor-7",
                  title: "Approve Shopify Release Readiness",
                  url: "https://shopify.dev/docs/api/shopify-cli",
                  note: "يجمع نتائج Theme Check وApp Build وAutomated Tests وSecurity Review وPerformance Analysis، ويجهز Release Checklist وتوصية للمطور المسؤول قبل تنفيذ النشر.",
                },
              ],
            },
          },
        },
      },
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
